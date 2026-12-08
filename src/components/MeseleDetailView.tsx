import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  BookText,
  Bookmark,
  BookmarkCheck,
  Check,
  ChevronDown,
  Copy,
  ExternalLink,
  Minimize2,
  PenLine,
  Scale,
  Table2,
} from 'lucide-react';
import { MADHHAB_META } from '../data/meseleler';
import { getTermDeepDive } from '../data/glossaryDeepDive';
import { extractMeseleTerms } from '../data/scholarlyTerms';
import {
  buildShamelaTopicUrl,
  resolveShamelaLinksForCitation,
} from '../data/shamelaCitations';
import type { FiqhMesele, MadhhabId } from '../types/fiqh';
import { DelilHiyerarsisiFlowchart } from './DelilHiyerarsisiFlowchart';
import { GlossaryText, OPEN_TERIMLER_SOZLUGU_EVENT } from './GlossaryText';
import { IstisareModuView } from './IstisareModuView';
import { MeseleComparisonMatrix } from './MeseleComparisonMatrix';
import { MeseleHistoricalTimeline } from './MeseleHistoricalTimeline';
import { MukayeseliMezhepAnalizi } from './MukayeseliMezhepAnalizi';
import { RelatedMecelleKaideleriPanel } from './RelatedMecelleKaideleriPanel';
import { RelatedMeselelerSection } from './RelatedMeselelerSection';
import { TarihselFetvaEgilimi } from './TarihselFetvaEgilimi';
import { TerimlerSozluguDrawer } from './TerimlerSozlugu';

interface MeseleDetailViewProps {
  mesele: FiqhMesele;
  initialIstisareMode?: boolean;
  onIstisareModeChange?: (active: boolean) => void;
  onSwitchMeseleInIstisare?: (mesele: FiqhMesele) => void;
  isBookmarked: boolean;
  onToggleBookmark: (id: string) => void;
  onBack: () => void;
  onSelectMesele: (mesele: FiqhMesele) => void;
  onOpenKaide: (kaideId: string) => void;
  onOpenUsulSource: (sourceId: string) => void;
  onSaveMarginNote: (mesele: FiqhMesele, noteText: string) => void;
}

const MADHHAB_IDS: MadhhabId[] = ['hanefi', 'safii', 'maliki', 'hanbeli'];

type ReadingFontSize = 'normal' | 'large' | 'xlarge';
type ReadingLineSpacing = 'balanced' | 'relaxed' | 'spacious';

const READING_PREFS_KEY = 'mizan_reading_prefs_v1';
const GLOSSARY_PREF_KEY = 'mizan_glossary_enabled_v1';

function readGlossaryPref(): boolean {
  try {
    const raw = window.localStorage.getItem(GLOSSARY_PREF_KEY);
    if (raw === 'false') return false;
    return true;
  } catch {
    return true;
  }
}

const FONT_SIZE_OPTIONS: { id: ReadingFontSize; label: string; ariaLabel: string }[] = [
  { id: 'normal', label: 'A-', ariaLabel: 'Normal metin boyutu' },
  { id: 'large', label: 'A', ariaLabel: 'Büyük metin boyutu' },
  { id: 'xlarge', label: 'A+', ariaLabel: 'Çok büyük metin boyutu' },
];

const LINE_SPACING_OPTIONS: { id: ReadingLineSpacing; label: string }[] = [
  { id: 'balanced', label: 'Dengeli' },
  { id: 'relaxed', label: 'Geniş' },
  { id: 'spacious', label: 'Ferah' },
];

const PROSE_SIZE_CLASS: Record<ReadingFontSize, string> = {
  normal: 'text-[16px]',
  large: 'text-[18px]',
  xlarge: 'text-[20px]',
};

const SUB_PROSE_SIZE_CLASS: Record<ReadingFontSize, string> = {
  normal: 'text-[14.5px]',
  large: 'text-[16px]',
  xlarge: 'text-[18px]',
};

const LINE_HEIGHT_CLASS: Record<ReadingLineSpacing, string> = {
  balanced: 'leading-[1.78]',
  relaxed: 'leading-[2.05]',
  spacious: 'leading-[2.3]',
};

function readReadingPrefs(): { fontSize: ReadingFontSize; lineSpacing: ReadingLineSpacing } {
  try {
    const raw = window.localStorage.getItem(READING_PREFS_KEY);
    if (!raw) return { fontSize: 'large', lineSpacing: 'relaxed' };
    const parsed = JSON.parse(raw) as Partial<{
      fontSize: ReadingFontSize;
      lineSpacing: ReadingLineSpacing;
    }>;
    return {
      fontSize:
        parsed.fontSize === 'normal' ||
        parsed.fontSize === 'large' ||
        parsed.fontSize === 'xlarge'
          ? parsed.fontSize
          : 'large',
      lineSpacing:
        parsed.lineSpacing === 'balanced' ||
        parsed.lineSpacing === 'relaxed' ||
        parsed.lineSpacing === 'spacious'
          ? parsed.lineSpacing
          : 'relaxed',
    };
  } catch {
    return { fontSize: 'large', lineSpacing: 'relaxed' };
  }
}

export function MeseleDetailView({
  mesele,
  initialIstisareMode = false,
  onIstisareModeChange,
  onSwitchMeseleInIstisare,
  isBookmarked,
  onToggleBookmark,
  onBack,
  onSelectMesele,
  onOpenKaide,
  onOpenUsulSource,
  onSaveMarginNote,
}: MeseleDetailViewProps) {
  const [viewMode, setViewMode] = useState<'all' | 'compare'>('all');
  const [leftSchool, setLeftSchool] = useState<MadhhabId>('hanefi');
  const [rightSchool, setRightSchool] = useState<MadhhabId>('safii');
  const [copied, setCopied] = useState(false);
  const [noteInput, setNoteInput] = useState('');
  const [noteSaved, setNoteSaved] = useState(false);
  const [readProgress, setReadProgress] = useState(0);
  const [zenMode, setZenMode] = useState(false);
  const [istisareMode, setIstisareMode] = useState(initialIstisareMode);
  const [quickCompareOpen, setQuickCompareOpen] = useState(false);
  const [glossaryEnabled, setGlossaryEnabled] = useState(readGlossaryPref);
  const [sozlukDrawerOpen, setSozlukDrawerOpen] = useState(false);
  const [sozlukTargetTermId, setSozlukTargetTermId] = useState<string | null>(null);
  const [expandedTermId, setExpandedTermId] = useState<string | null>(null);
  const [deepDiveTermId, setDeepDiveTermId] = useState<string | null>(null);
  const [readingPrefs, setReadingPrefs] = useState(readReadingPrefs);
  const [activeChapter, setActiveChapter] = useState<
    'giris' | 'tarihce' | 'analiz' | 'deliller' | 'mezhepler' | 'cagdas' | 'alakali'
  >('giris');
  const [isScrolled, setIsScrolled] = useState(false);

  const detectedTerms = useMemo(() => extractMeseleTerms(mesele), [mesele]);

  const articleRef = useRef<HTMLElement | null>(null);
  const matrixRef = useRef<HTMLDivElement | null>(null);
  const girisRef = useRef<HTMLElement | null>(null);
  const tarihceRef = useRef<HTMLElement | null>(null);
  const analizRef = useRef<HTMLElement | null>(null);
  const delillerRef = useRef<HTMLElement | null>(null);
  const mezheplerRef = useRef<HTMLElement | null>(null);
  const cagdasRef = useRef<HTMLElement | null>(null);
  const alakaliRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setExpandedTermId(null);
    setDeepDiveTermId(null);
    setQuickCompareOpen(false);
    setSozlukDrawerOpen(false);
    setSozlukTargetTermId(null);
    setIstisareMode(initialIstisareMode);
  }, [mesele.id, initialIstisareMode]);

  useEffect(() => {
    const handleOpenSozluk = (ev: Event) => {
      const custom = ev as CustomEvent<string>;
      setSozlukTargetTermId(custom.detail ?? null);
      setSozlukDrawerOpen(true);
    };
    window.addEventListener(OPEN_TERIMLER_SOZLUGU_EVENT, handleOpenSozluk);
    return () => window.removeEventListener(OPEN_TERIMLER_SOZLUGU_EVENT, handleOpenSozluk);
  }, []);

  useEffect(() => {
    onIstisareModeChange?.(istisareMode);
  }, [istisareMode, onIstisareModeChange]);

  useEffect(() => {
    try {
      window.localStorage.setItem(GLOSSARY_PREF_KEY, String(glossaryEnabled));
    } catch {
      // Ignore storage quota errors
    }
  }, [glossaryEnabled]);

  useEffect(() => {
    try {
      window.localStorage.setItem(READING_PREFS_KEY, JSON.stringify(readingPrefs));
    } catch {
      // Ignore storage quota errors
    }
  }, [readingPrefs]);

  useEffect(() => {
    if (!zenMode || quickCompareOpen || sozlukDrawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setZenMode(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [zenMode, quickCompareOpen, sozlukDrawerOpen]);

  useEffect(() => {
    let rafId = 0;

    const updateProgress = () => {
      const articleEl = articleRef.current;
      if (!articleEl) return;

      const rect = articleEl.getBoundingClientRect();
      const articleTop = rect.top + window.scrollY;
      const scrollableDistance = articleEl.offsetHeight - window.innerHeight;

      if (scrollableDistance <= 0) {
        setReadProgress(100);
      } else {
        const scrolled = window.scrollY - articleTop;
        const pct = Math.min(100, Math.max(0, (scrolled / scrollableDistance) * 100));
        setReadProgress(pct);
      }

      setIsScrolled(window.scrollY > 140);

      const threshold = 180;
      const alakaliTop = alakaliRef.current?.getBoundingClientRect().top ?? Infinity;
      const cagdasTop = cagdasRef.current?.getBoundingClientRect().top ?? Infinity;
      const mezheplerTop = mezheplerRef.current?.getBoundingClientRect().top ?? Infinity;
      const delillerTop = delillerRef.current?.getBoundingClientRect().top ?? Infinity;
      const analizTop = analizRef.current?.getBoundingClientRect().top ?? Infinity;
      const tarihceTop = tarihceRef.current?.getBoundingClientRect().top ?? Infinity;

      if (alakaliTop <= threshold) {
        setActiveChapter('alakali');
      } else if (cagdasTop <= threshold) {
        setActiveChapter('cagdas');
      } else if (mezheplerTop <= threshold) {
        setActiveChapter('mezhepler');
      } else if (delillerTop <= threshold) {
        setActiveChapter('deliller');
      } else if (analizTop <= threshold) {
        setActiveChapter('analiz');
      } else if (tarihceTop <= threshold) {
        setActiveChapter('tarihce');
      } else {
        setActiveChapter('giris');
      }
    };

    const scheduleUpdate = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate);

    const observer =
      typeof ResizeObserver !== 'undefined' && articleRef.current
        ? new ResizeObserver(scheduleUpdate)
        : null;
    if (observer && articleRef.current) {
      observer.observe(articleRef.current);
    }

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      observer?.disconnect();
    };
  }, [mesele.id, viewMode, zenMode, istisareMode, quickCompareOpen, readingPrefs.fontSize, readingPrefs.lineSpacing]);

  const handleToggleIstisareMode = () => {
    setIstisareMode((prev) => {
      const next = !prev;
      if (next) {
        setZenMode(false);
        setQuickCompareOpen(false);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return next;
    });
  };

  const handleToggleQuickCompare = (shouldScroll = false) => {
    setQuickCompareOpen((prev) => {
      const next = !prev;
      if (next) {
        setIstisareMode(false);
      }
      if (next && shouldScroll) {
        requestAnimationFrame(() => {
          const el = matrixRef.current;
          if (el) {
            const y = el.getBoundingClientRect().top + window.scrollY - 116;
            window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
          }
        });
      }
      return next;
    });
  };

  const scrollToChapter = (
    chapter:
      | 'giris'
      | 'tarihce'
      | 'analiz'
      | 'deliller'
      | 'mezhepler'
      | 'cagdas'
      | 'alakali',
  ) => {
    const target =
      chapter === 'giris'
        ? girisRef.current
        : chapter === 'tarihce'
          ? tarihceRef.current
          : chapter === 'analiz'
            ? analizRef.current
            : chapter === 'deliller'
              ? delillerRef.current
              : chapter === 'mezhepler'
                ? mezheplerRef.current
                : chapter === 'cagdas'
                  ? cagdasRef.current
                  : alakaliRef.current;
    if (!target) return;
    const y = target.getBoundingClientRect().top + window.scrollY - 124;
    window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
  };

  const handleCopyCitation = async () => {
    const citation = `Mîzân İslam Fıkhı Araştırmaları Arşivi, "${mesele.title}", Dosya No: ${mesele.code}, Alan: ${mesele.domain}.`;
    try {
      await navigator.clipboard.writeText(citation);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmitNote = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = noteInput.trim();
    if (!trimmed) return;
    onSaveMarginNote(mesele, trimmed);
    setNoteInput('');
    setNoteSaved(true);
    setTimeout(() => setNoteSaved(false), 2400);
  };

  const activeProseClass = zenMode
    ? `${PROSE_SIZE_CLASS[readingPrefs.fontSize]} ${LINE_HEIGHT_CLASS[readingPrefs.lineSpacing]}`
    : 'text-[16px] leading-[1.82]';

  const activeSubProseClass = zenMode
    ? `${SUB_PROSE_SIZE_CLASS[readingPrefs.fontSize]} ${LINE_HEIGHT_CLASS[readingPrefs.lineSpacing]}`
    : 'text-sm leading-relaxed';

  const activeRulingClass = zenMode
    ? `${PROSE_SIZE_CLASS[readingPrefs.fontSize]} ${LINE_HEIGHT_CLASS[readingPrefs.lineSpacing]}`
    : 'text-[15px] leading-[1.72]';

  const roundedProgress = Math.round(readProgress);
  const remainingMinutes = Math.max(
    1,
    Math.ceil(mesele.readMinutes * (1 - readProgress / 100)),
  );

  return (
    <article
      ref={articleRef}
      className={`pb-20 transition-colors duration-200 ${zenMode ? 'bg-[#FAF8F3]' : ''}`}
    >
      {/* Reading Progress Bar & Sticky Chapter Rail */}
      <div className="sticky top-16 z-30 bg-[#F9F7F2]/95 backdrop-blur-sm border-b border-[#E3DDD1]">
        <div
          role="progressbar"
          aria-label="Makale okuma ilerlemesi"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={roundedProgress}
          className="h-[3px] w-full bg-[#E3DDD1]"
        >
          <div
            className="h-full w-full bg-[#14532D] origin-left transition-transform duration-150 will-change-transform"
            style={{ transform: `scaleX(${readProgress / 100})` }}
          />
        </div>

        <div
          className={`mx-auto px-5 sm:px-8 h-9 flex items-center justify-between gap-4 text-xs ${
            zenMode ? 'max-w-[820px]' : 'max-w-[1240px]'
          }`}
        >
          <div className="flex items-center gap-4 min-w-0">
            <span className="font-mono text-[11px] text-[#14532D] font-medium tabular-nums shrink-0">
              {mesele.code}
            </span>

            {isScrolled ? (
              <span className="truncate font-medium text-[#1C1917] hidden sm:inline">
                {mesele.title}
              </span>
            ) : (
              <nav
                aria-label="Makale bölümleri"
                className="hidden sm:flex items-center gap-4 text-[#57534E]"
              >
                {(
                  [
                    { id: 'giris', label: '01. Giriş' },
                    { id: 'tarihce', label: '02. Kronoloji' },
                    { id: 'analiz', label: '03. Analiz' },
                    { id: 'deliller', label: '04. Delil Akışı' },
                    { id: 'mezhepler', label: '05. Dört Mezhep' },
                    { id: 'cagdas', label: '06. Fetva Eğilimi' },
                    { id: 'alakali', label: '07. Alakalı' },
                  ] as const
                ).map((ch) => (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => scrollToChapter(ch.id)}
                    className={`whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      activeChapter === ch.id
                        ? 'text-[#14532D] font-semibold'
                        : 'hover:text-[#1C1917]'
                    }`}
                  >
                    {ch.label}
                  </button>
                ))}
              </nav>
            )}

            {isScrolled && (
              <nav
                aria-label="Makale bölümleri"
                className="hidden xl:flex items-center gap-3 text-[#78716C] border-l border-[#D6CEBE] pl-4 shrink-0"
              >
                {(
                  [
                    { id: 'giris', label: '01. Giriş' },
                    { id: 'tarihce', label: '02. Kronoloji' },
                    { id: 'analiz', label: '03. Analiz' },
                    { id: 'deliller', label: '04. Deliller' },
                    { id: 'mezhepler', label: '05. Mezhepler' },
                    { id: 'cagdas', label: '06. Fetva Eğilimi' },
                    { id: 'alakali', label: '07. Alakalı' },
                  ] as const
                ).map((ch) => (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => scrollToChapter(ch.id)}
                    className={`whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      activeChapter === ch.id
                        ? 'text-[#14532D] font-semibold'
                        : 'hover:text-[#1C1917]'
                    }`}
                  >
                    {ch.label}
                  </button>
                ))}
              </nav>
            )}
          </div>

          <div className="flex items-center gap-3 text-[11px] text-[#57534E] font-mono tabular-nums whitespace-nowrap shrink-0">
            <button
              type="button"
              onClick={handleToggleIstisareMode}
              className={`font-sans inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-medium rounded border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                istisareMode
                  ? 'bg-[#1E3A5F] text-white border-[#1E3A5F]'
                  : 'bg-white text-[#1E3A5F] border-[#1E3A5F]/35 hover:bg-[#1E3A5F] hover:text-white'
              }`}
            >
              <Scale className="w-3 h-3" aria-hidden="true" />
              <span>{istisareMode ? 'İstişare Aktif' : 'İstişare Modu'}</span>
            </button>
            <span className="text-[#14532D] font-medium">%{roundedProgress}</span>
            <span aria-hidden="true" className="hidden sm:inline">
              ·
            </span>
            <span className="hidden sm:inline">
              {roundedProgress >= 98 ? 'Tamamlandı' : `~${remainingMinutes} dk kaldı`}
            </span>
          </div>
        </div>
      </div>

      <div
        className={`mx-auto px-5 sm:px-8 pt-8 sm:pt-10 ${
          zenMode && !quickCompareOpen ? 'max-w-[820px]' : 'max-w-[1240px]'
        }`}
      >
        {/* Top utility row: Return link + Okuma Modu (Zen Mode) toggle */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#57534E] hover:text-[#14532D] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Meseleler Arşivine Dön</span>
          </button>

          <div className="flex flex-wrap items-center gap-2.5">
            {zenMode && (
              <button
                type="button"
                onClick={() => onToggleBookmark(mesele.id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  isBookmarked
                    ? 'bg-[#14532D] text-white hover:bg-[#0F3F22]'
                    : 'bg-[#F1EDE4] text-[#1C1917] hover:bg-[#E5DEC9]'
                }`}
              >
                {isBookmarked ? (
                  <>
                    <BookmarkCheck className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Defterde Kayıtlı</span>
                  </>
                ) : (
                  <>
                    <Bookmark className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Deftere Kaydet</span>
                  </>
                )}
              </button>
            )}

            <button
              type="button"
              aria-pressed={istisareMode}
              onClick={handleToggleIstisareMode}
              title={
                istisareMode
                  ? 'İstişare modundan çıkıp normal okuma görünümüne dön'
                  : 'Dört mezhebi radyal grafik ve karşılaştırmalı tabloda müzakere et'
              }
              className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-md border transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A5F] ${
                istisareMode
                  ? 'bg-[#1C1917] text-white border-[#1C1917] hover:bg-[#44403C]'
                  : 'bg-[#1E3A5F] text-white border-[#1E3A5F] hover:bg-[#162D4B]'
              }`}
            >
              <Scale className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{istisareMode ? 'İstişare Modundan Çık' : 'İstişare Modu'}</span>
            </button>

            <button
              type="button"
              aria-pressed={quickCompareOpen}
              onClick={() => handleToggleQuickCompare(false)}
              title={
                quickCompareOpen
                  ? 'Yan yana mezhep karşılaştırma matrisini kapat'
                  : 'Dört mezhebin görüşlerini yan yana tabloda kıyasla'
              }
              className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-md border transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D] ${
                quickCompareOpen
                  ? 'bg-[#14532D] text-white border-[#14532D] hover:bg-[#0F3F22]'
                  : 'bg-white text-[#1C1917] border-[#D6CEBE] hover:border-[#14532D] hover:text-[#14532D]'
              }`}
            >
              <Table2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Hızlı Kıyaslama</span>
            </button>

            <button
              type="button"
              aria-expanded={sozlukDrawerOpen}
              onClick={() => {
                setSozlukTargetTermId(null);
                setSozlukDrawerOpen(true);
              }}
              title="Fıkıh Terimleri Sözlüğünü aç ve metin içi ipuçlarını yönet"
              className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-md border transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D] ${
                sozlukDrawerOpen
                  ? 'bg-[#14532D] text-white border-[#14532D]'
                  : 'bg-[#14532D]/[0.07] text-[#14532D] border-[#14532D]/35 hover:bg-[#14532D]/[0.14]'
              }`}
            >
              <BookText className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Terimler Sözlüğü</span>
            </button>

            <button
              type="button"
              aria-pressed={zenMode}
              onClick={() =>
                setZenMode((prev) => {
                  const next = !prev;
                  if (next) setIstisareMode(false);
                  return next;
                })
              }
              className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-md border transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D] ${
                zenMode
                  ? 'bg-[#1C1917] text-white border-[#1C1917] hover:bg-[#14532D] hover:border-[#14532D]'
                  : 'bg-white text-[#1C1917] border-[#D6CEBE] hover:border-[#14532D] hover:text-[#14532D]'
              }`}
            >
              {zenMode ? (
                <>
                  <Minimize2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Okuma Modundan Çık</span>
                </>
              ) : (
                <>
                  <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Okuma Modu</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Zen Mode Typography Control Strip */}
        {zenMode && (
          <div
            role="region"
            aria-label="Okuma modu metin ayarları"
            className="mb-10 px-5 py-3.5 bg-white border border-[#E3DDD1] rounded-md flex flex-wrap items-center justify-between gap-4"
          >
            <div className="flex items-center gap-3">
              <span className="text-xs font-medium text-[#57534E] whitespace-nowrap">
                Metin Boyutu
              </span>
              <div
                role="group"
                aria-label="Metin boyutu seçimi"
                className="inline-flex items-center p-0.5 bg-[#F1EDE4] border border-[#E3DDD1] rounded-md"
              >
                {FONT_SIZE_OPTIONS.map((opt) => {
                  const active = readingPrefs.fontSize === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      aria-label={opt.ariaLabel}
                      aria-pressed={active}
                      onClick={() =>
                        setReadingPrefs((prev) => ({ ...prev, fontSize: opt.id }))
                      }
                      className={`px-3 py-1 text-xs font-medium rounded transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        active
                          ? 'bg-white text-[#14532D] font-semibold shadow-xs'
                          : 'text-[#57534E] hover:text-[#1C1917]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-xs font-medium text-[#57534E] whitespace-nowrap">
                Satır Aralığı
              </span>
              <div
                role="group"
                aria-label="Satır aralığı seçimi"
                className="inline-flex items-center p-0.5 bg-[#F1EDE4] border border-[#E3DDD1] rounded-md"
              >
                {LINE_SPACING_OPTIONS.map((opt) => {
                  const active = readingPrefs.lineSpacing === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() =>
                        setReadingPrefs((prev) => ({ ...prev, lineSpacing: opt.id }))
                      }
                      className={`px-3 py-1 text-xs font-medium rounded transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        active
                          ? 'bg-white text-[#14532D] font-semibold shadow-xs'
                          : 'text-[#57534E] hover:text-[#1C1917]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Dynamic Full-Width Comparison Matrix (toggled via 'Hızlı Kıyaslama') */}
        <div ref={matrixRef}>
          {quickCompareOpen && !istisareMode && (
            <MeseleComparisonMatrix
              mesele={mesele}
              glossaryEnabled={glossaryEnabled}
              onClose={() => setQuickCompareOpen(false)}
              onSaveComparisonNote={onSaveMarginNote}
              onJumpToDetails={() => scrollToChapter('mezhepler')}
            />
          )}
        </div>

        {/* Full-Width İstişare Modu OR Pattern D 70/30 Reading Canvas */}
        {istisareMode ? (
          <IstisareModuView
            mesele={mesele}
            glossaryEnabled={glossaryEnabled}
            onExit={() => setIstisareMode(false)}
            onSwitchMesele={onSwitchMeseleInIstisare ?? onSelectMesele}
            onOpenKaide={onOpenKaide}
            onSaveConsultationNote={onSaveMarginNote}
          />
        ) : (
        <div
          className={
            zenMode
              ? 'max-w-[740px] mx-auto'
              : 'grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start'
          }
        >
          {/* Main Reading Canvas */}
          <div className={zenMode ? '' : 'lg:col-span-8'}>
            <header className="pb-8 border-b border-[#E3DDD1]">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#57534E] mb-4">
                <span className="font-mono tabular-nums text-[#14532D] font-medium">
                  {mesele.code}
                </span>
                <span aria-hidden="true">·</span>
                <span>{mesele.domain}</span>
                <span aria-hidden="true">·</span>
                <span>{mesele.consensusStatus}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{mesele.readMinutes} dk okuma</span>
              </div>

              <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-[#1C1917] leading-[1.12] tracking-tight headline-balance">
                {mesele.title}
              </h1>

              <div className="mt-3 flex flex-wrap items-baseline justify-between gap-3">
                <p
                  dir="rtl"
                  lang="ar"
                  className="font-serif text-xl sm:text-2xl text-[#57534E] text-left"
                >
                  {mesele.arabicTitle}
                </p>
                <a
                  href={buildShamelaTopicUrl(mesele.arabicTitle)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#14532D] hover:text-[#0F3F22] underline underline-offset-4 decoration-[#14532D]/35 hover:decoration-[#14532D] whitespace-nowrap shrink-0"
                >
                  <span>Shamela.ws’de Konuyu Ara</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>

              <p
                className={`mt-5 text-[#44403C] max-w-2xl ${
                  zenMode ? activeProseClass : 'text-base sm:text-lg leading-relaxed'
                }`}
              >
                <GlossaryText text={mesele.summary} enabled={glossaryEnabled} />
              </p>

              {detectedTerms.length > 0 && (
                <div className="mt-4 pt-3.5 border-t border-[#EFEAE0] flex flex-wrap items-center justify-between gap-3 text-xs text-[#57534E]">
                  <span className="leading-relaxed">
                    Metinde{' '}
                    <span className="font-mono font-semibold text-[#14532D] tabular-nums">
                      {detectedTerms.length}
                    </span>{' '}
                    fıkhî terim tespit edildi
                    <span className="mx-1.5" aria-hidden="true">·</span>
                    {glossaryEnabled
                      ? 'Altı noktalı terimlerin üzerine gelerek kısa tanımlarını görebilirsiniz.'
                      : 'Terim ipuçları şu an gizli.'}
                  </span>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={glossaryEnabled}
                    onClick={() => setGlossaryEnabled((prev) => !prev)}
                    className={`px-2.5 py-1 text-[11px] font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      glossaryEnabled
                        ? 'bg-[#14532D]/[0.07] text-[#14532D] border-[#14532D]/30 hover:bg-[#14532D]/[0.14]'
                        : 'bg-white text-[#57534E] border-[#D6CEBE] hover:border-[#14532D] hover:text-[#14532D]'
                    }`}
                  >
                    {glossaryEnabled ? 'Terim İpuçları: Açık' : 'Terim İpuçları: Kapalı'}
                  </button>
                </div>
              )}
            </header>

            {/* Opening Editorial Essay with Drop Cap */}
            <section ref={girisRef} id="bolum-giris" className="py-8 border-b border-[#E3DDD1]">
              <h2 className="font-serif text-2xl font-semibold text-[#1C1917] mb-4">
                01. Meseleye Giriş ve Tarihî Çerçeve
              </h2>
              <p
                className={`drop-cap text-[#292524] ${activeProseClass} ${
                  zenMode ? '' : 'max-w-prose'
                }`}
              >
                <GlossaryText
                  text={mesele.introProse}
                  enabled={glossaryEnabled}
                  preserveDropCap
                />
              </p>

              {/* Editorial Pull Quote (Top/Bottom hairlines, zero thick left bar) */}
              <blockquote className="my-9 py-6 border-y border-[#D6CEBE] max-w-2xl">
                <p
                  className={`font-serif italic text-[#1C1917] leading-snug ${
                    zenMode && readingPrefs.fontSize === 'xlarge'
                      ? 'text-[28px] sm:text-[32px]'
                      : 'text-2xl sm:text-[26px]'
                  }`}
                >
                  “<GlossaryText text={mesele.pullQuote.text} enabled={glossaryEnabled} />”
                </p>
                <footer className="mt-3 text-xs font-mono text-[#57534E]">
                  — {mesele.pullQuote.attribution}
                </footer>
              </blockquote>
            </section>

            {/* Interactive D3.js Hijri Chronological Historical Context Timeline */}
            <section ref={tarihceRef} id="bolum-tarihce" className="py-8 border-b border-[#E3DDD1]">
              <div className="mb-5">
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917]">
                  02. Tarihsel Bağlam Kronolojisi
                </h2>
                <p className="text-sm text-[#57534E] mt-1">
                  Seçili meselenin Asr-ı Saâdet’ten (H. I. asır) mezheplerin teşekkülüne, klasik
                  tedvîn ve Osmanlı Mecellesinden çağdaş fıkıh kurullarına (H. XV. asır) uzanan
                  Hicrî takvim kronolojisi.
                </p>
              </div>
              <MeseleHistoricalTimeline
                mesele={mesele}
                glossaryEnabled={glossaryEnabled}
                onOpenKaide={onOpenKaide}
                onSaveTimelineNote={onSaveMarginNote}
              />
            </section>

            {/* Comparative Madhhab Analysis (Hanefî Baseline vs. Şâfiî, Mâlikî, Hanbelî) */}
            <section ref={analizRef} id="bolum-analiz" className="py-8 border-b border-[#E3DDD1]">
              <div className="mb-5">
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917]">
                  03. Mukayeseli Mezhep Analizi
                </h2>
                <p className="text-sm text-[#57534E] mt-1">
                  Seçili meselenin Hanefî merkezli temel hükmü ve delil dayanakları ile Şâfiî,
                  Mâlikî ve Hanbelî mezheplerinin aynı konudaki karşılaştırmalı özet tahlili.
                </p>
              </div>
              <MukayeseliMezhepAnalizi
                key={mesele.id}
                mesele={mesele}
                glossaryEnabled={glossaryEnabled}
                zenMode={zenMode}
                onOpenUsulSource={onOpenUsulSource}
                onSaveAnalysisNote={onSaveMarginNote}
              />
            </section>

            {/* D3.js Dynamic Evidence Hierarchy Flowchart (Kitap -> Sünnet -> İcma -> Kıyas -> Hüküm) */}
            <section ref={delillerRef} id="bolum-deliller" className="py-8 border-b border-[#E3DDD1]">
              <div className="mb-5">
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917]">
                  04. Delil Hiyerarşisi Akış Şeması
                </h2>
                <p className="text-sm text-[#57534E] mt-1">
                  Seçili fıkhî hükmün Kitâb, Sünnet, İcmâ ve Kıyas tertibi üzerinden nasıl istinbat
                  edildiğini gösteren interaktif D3.js akış diyagramı.
                </p>
              </div>
              <DelilHiyerarsisiFlowchart
                key={mesele.id}
                mesele={mesele}
                glossaryEnabled={glossaryEnabled}
                onOpenUsulSource={onOpenUsulSource}
                onSaveFlowNote={onSaveMarginNote}
              />
            </section>

            {/* Comparative 4-Madhhab Matrix */}
            <section ref={mezheplerRef} id="bolum-mezhepler" className="py-8 border-b border-[#E3DDD1]">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
                <div>
                  <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917]">
                    05. Dört Mezhebin Tafsîlî Görüşleri
                  </h2>
                  <p className="text-sm text-[#57534E] mt-1">
                    Hüküm özeti, nassî delil, istidlâl gerekçesi ve klasik kaynak tahrici.
                  </p>
                </div>

                {/* Interactive Segmented Mode Toggle + İstişare / Quick Compare Shortcuts */}
                <div className="flex flex-wrap items-center gap-2 self-start sm:self-auto">
                  <button
                    type="button"
                    onClick={handleToggleIstisareMode}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border bg-white text-[#1E3A5F] border-[#1E3A5F]/35 hover:bg-[#1E3A5F]/[0.07] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A5F]"
                  >
                    <Scale className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>İstişare Modu</span>
                  </button>

                  <button
                    type="button"
                    aria-pressed={quickCompareOpen}
                    onClick={() => handleToggleQuickCompare(true)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D] ${
                      quickCompareOpen
                        ? 'bg-[#14532D] text-white border-[#14532D] hover:bg-[#0F3F22]'
                        : 'bg-white text-[#14532D] border-[#14532D]/35 hover:bg-[#14532D]/[0.07]'
                    }`}
                  >
                    <Table2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Hızlı Kıyaslama</span>
                  </button>

                  <div
                    role="tablist"
                    aria-label="Karşılaştırma görünümü"
                    className="inline-flex items-center p-1 bg-[#F1EDE4] rounded-md border border-[#E3DDD1]"
                  >
                    <button
                      type="button"
                      role="tab"
                      aria-selected={viewMode === 'all'}
                      onClick={() => setViewMode('all')}
                      className={`px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        viewMode === 'all'
                          ? 'bg-white text-[#1C1917] shadow-xs'
                          : 'text-[#57534E] hover:text-[#1C1917]'
                      }`}
                    >
                      Dört Mezhep
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={viewMode === 'compare'}
                      onClick={() => setViewMode('compare')}
                      className={`px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        viewMode === 'compare'
                          ? 'bg-white text-[#1C1917] shadow-xs'
                          : 'text-[#57534E] hover:text-[#1C1917]'
                      }`}
                    >
                      İkili Mukayese
                    </button>
                  </div>
                </div>
              </div>

              {viewMode === 'compare' && (
                <div className="mb-6 p-4 bg-[#F1EDE4]/70 border border-[#E3DDD1] rounded-md flex flex-col sm:flex-row items-start sm:items-center gap-4">
                  <div className="flex items-center gap-2.5 flex-1 w-full sm:w-auto">
                    <label
                      htmlFor="left-madhhab"
                      className="text-xs font-medium text-[#57534E] whitespace-nowrap"
                    >
                      Birinci Mezhep
                    </label>
                    <select
                      id="left-madhhab"
                      value={leftSchool}
                      onChange={(e) => setLeftSchool(e.target.value as MadhhabId)}
                      className="w-full sm:w-44 bg-white border border-[#D6CEBE] rounded-md px-3 py-2 text-sm text-[#1C1917] focus:outline-2 focus:outline-[#14532D]"
                    >
                      {MADHHAB_IDS.map((id) => (
                        <option key={id} value={id}>
                          {MADHHAB_META[id].name} Mezhebi
                        </option>
                      ))}
                    </select>
                  </div>

                  <span className="text-xs font-mono text-[#78716C] hidden sm:inline">vs</span>

                  <div className="flex items-center gap-2.5 flex-1 w-full sm:w-auto">
                    <label
                      htmlFor="right-madhhab"
                      className="text-xs font-medium text-[#57534E] whitespace-nowrap"
                    >
                      İkinci Mezhep
                    </label>
                    <select
                      id="right-madhhab"
                      value={rightSchool}
                      onChange={(e) => setRightSchool(e.target.value as MadhhabId)}
                      className="w-full sm:w-44 bg-white border border-[#D6CEBE] rounded-md px-3 py-2 text-sm text-[#1C1917] focus:outline-2 focus:outline-[#14532D]"
                    >
                      {MADHHAB_IDS.map((id) => (
                        <option key={id} value={id}>
                          {MADHHAB_META[id].name} Mezhebi
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              )}

              <div
                className={`grid gap-6 ${
                  viewMode === 'compare'
                    ? 'grid-cols-1 md:grid-cols-2'
                    : 'grid-cols-1'
                }`}
              >
                {(viewMode === 'compare' ? [leftSchool, rightSchool] : MADHHAB_IDS).map(
                  (schoolId, idx) => {
                    const op = mesele.opinions[schoolId];
                    const meta = MADHHAB_META[schoolId];
                    return (
                      <div
                        key={`${schoolId}-${idx}`}
                        className="bg-white border border-[#E3DDD1] rounded-md p-6"
                      >
                        <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-[#EFEAE0]">
                          <h3 className="font-serif text-2xl font-semibold text-[#1C1917]">
                            {meta.name} Mezhebi
                          </h3>
                          <span className="text-xs text-[#78716C]">{meta.era}</span>
                        </div>

                        <p className={`mt-4 font-semibold text-[#14532D] leading-snug ${zenMode ? 'text-base' : 'text-sm'}`}>
                          <GlossaryText text={op.rulingSummary} enabled={glossaryEnabled} />
                        </p>

                        <p className={`mt-3 text-[#292524] ${activeRulingClass}`}>
                          <GlossaryText text={op.detailedRuling} enabled={glossaryEnabled} />
                        </p>

                        <dl className="mt-5 pt-4 border-t border-[#EFEAE0] space-y-3.5">
                          <div>
                            <dt className="text-xs font-semibold text-[#57534E] mb-1">
                              Temel Delil
                            </dt>
                            <dd className={`text-[#44403C] ${activeSubProseClass}`}>
                              <GlossaryText text={op.evidence} enabled={glossaryEnabled} />
                            </dd>
                          </div>
                          <div>
                            <dt className="text-xs font-semibold text-[#57534E] mb-1">
                              İstidlâl ve Usûlî Gerekçe
                            </dt>
                            <dd className={`text-[#44403C] ${activeSubProseClass}`}>
                              <GlossaryText text={op.reasoning} enabled={glossaryEnabled} />
                            </dd>
                          </div>
                          <div>
                            <dt className="text-xs font-semibold text-[#57534E] mb-1">
                              Klasik Kaynak Referansı
                            </dt>
                            <dd className="space-y-1.5">
                              <span className="block font-serif italic text-sm text-[#57534E]">
                                {op.classicalSource}
                              </span>
                              <div className="flex flex-wrap items-center gap-x-3.5 gap-y-1">
                                {resolveShamelaLinksForCitation(
                                  op.classicalSource,
                                  mesele.arabicTitle,
                                ).map((link) => (
                                  <a
                                    key={link.url}
                                    href={link.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1 text-xs font-medium text-[#14532D] hover:text-[#0F3F22] underline underline-offset-4 decoration-[#14532D]/35 hover:decoration-[#14532D] whitespace-nowrap"
                                  >
                                    <span>{link.label}</span>
                                    <ExternalLink className="w-3 h-3" aria-hidden="true" />
                                  </a>
                                ))}
                              </div>
                            </dd>
                          </div>
                        </dl>
                      </div>
                    );
                  },
                )}
              </div>
            </section>

            {/* Historical Fatwa Inclination Timeline & Contemporary Application */}
            <section ref={cagdasRef} id="bolum-cagdas" className="pt-8 space-y-8">
              <div>
                <div className="mb-5">
                  <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917]">
                    06. Tarihsel Fetva Eğilimi
                  </h2>
                  <p className="text-sm text-[#57534E] mt-1">
                    Seçili meselenin Klasik, Orta Dönem, Osmanlı/Kanunlaştırma ve Modern dönemlerdeki
                    fetva meylinin azîmet–teysîr eksenindeki tarihsel seyri.
                  </p>
                </div>
                <TarihselFetvaEgilimi
                  key={mesele.id}
                  mesele={mesele}
                  glossaryEnabled={glossaryEnabled}
                  onSaveTrendNote={onSaveMarginNote}
                />
              </div>

              <div className="pt-6 border-t border-[#EFEAE0]">
                <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#1C1917] mb-3">
                  Çağdaş Tatbikat ve Kurul Yaklaşımları
                </h3>
                <p
                  className={`text-[#292524] ${
                    zenMode ? activeProseClass : 'text-[15.5px] leading-[1.8] max-w-prose'
                  }`}
                >
                  <GlossaryText text={mesele.contemporaryNote} enabled={glossaryEnabled} />
                </p>
              </div>
            </section>

            {/* In Zen Mode, render Dayanak Nasslar neatly at article base so footnotes remain reachable */}
            {zenMode && (
              <section className="mt-12 pt-8 border-t border-[#D6CEBE]">
                <h2 className="font-serif text-2xl font-semibold text-[#1C1917] mb-4">
                  Dayanak Nasslar ve Eserler
                </h2>
                <ul className="space-y-4">
                  {mesele.primaryTexts.map((src, idx) => (
                    <li
                      key={idx}
                      className="pb-4 border-b border-[#EFEAE0] last:border-b-0 last:pb-0"
                    >
                      <div className="text-xs text-[#57534E] mb-1.5">
                        <span className="font-semibold text-[#1E3A5F]">{src.type}</span>
                        <span className="mx-1.5" aria-hidden="true">·</span>
                        <span className="font-mono text-[11px]">{src.reference}</span>
                      </div>
                      <p className={`font-serif italic text-[#292524] ${activeSubProseClass}`}>
                        “<GlossaryText text={src.text} enabled={glossaryEnabled} />”
                      </p>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* Zen Mode Inline Related Mecelle Kaideleri Panel */}
            {zenMode && (
              <RelatedMecelleKaideleriPanel
                mesele={mesele}
                onOpenKaide={onOpenKaide}
                variant="inline"
                glossaryEnabled={glossaryEnabled}
              />
            )}
          </div>

          {/* Asymmetric Margin Rail (4 cols — hidden in Zen Mode for distraction-free reading) */}
          {!zenMode && (
          <aside className="lg:col-span-4 space-y-8 lg:sticky lg:top-24">
            {/* Actions & Accession Metadata */}
            <div className="bg-white border border-[#E3DDD1] rounded-md p-6">
              <div className="flex items-center gap-3 pb-5 border-b border-[#EFEAE0]">
                <button
                  type="button"
                  onClick={() => onToggleBookmark(mesele.id)}
                  className={`flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                    isBookmarked
                      ? 'bg-[#14532D] text-white hover:bg-[#0F3F22]'
                      : 'bg-[#F1EDE4] text-[#1C1917] hover:bg-[#E5DEC9]'
                  }`}
                >
                  {isBookmarked ? (
                    <>
                      <BookmarkCheck className="w-4 h-4" aria-hidden="true" />
                      <span>Defterde Kayıtlı</span>
                    </>
                  ) : (
                    <>
                      <Bookmark className="w-4 h-4" aria-hidden="true" />
                      <span>Deftere Kaydet</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleCopyCitation}
                  className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 text-xs font-medium text-[#1C1917] border border-[#D6CEBE] hover:bg-[#F1EDE4] rounded-md transition-colors cursor-pointer whitespace-nowrap"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#14532D]" aria-hidden="true" />
                      <span>Kopyalandı</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Atıf</span>
                    </>
                  )}
                </button>
              </div>

              {/* Accession Definition List */}
              <dl className="mt-5 divide-y divide-[#EFEAE0] text-sm">
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-[#78716C]">Arşiv Kodu</dt>
                  <dd className="font-mono text-xs text-[#1C1917] tabular-nums">{mesele.code}</dd>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-[#78716C]">Fıkıh Babı</dt>
                  <dd className="text-[#1C1917] font-medium">{mesele.domain}</dd>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-[#78716C]">İttifak Durumu</dt>
                  <dd className="text-[#1C1917]">{mesele.consensusStatus}</dd>
                </div>
              </dl>
            </div>

            {/* Automatic & Direct Related Mecelle Kaideleri Panel */}
            <RelatedMecelleKaideleriPanel
              mesele={mesele}
              onOpenKaide={onOpenKaide}
              variant="rail"
              glossaryEnabled={glossaryEnabled}
            />

            {/* Margin Footnotes: Primary Texts */}
            <div className="border-t border-[#D6CEBE] pt-5">
              <h3 className="font-serif text-xl font-semibold text-[#1C1917] mb-4">
                Dayanak Nasslar ve Eserler
              </h3>
              <ul className="space-y-4">
                {mesele.primaryTexts.map((src, idx) => (
                  <li key={idx} className="pb-4 border-b border-[#EFEAE0] last:border-b-0 last:pb-0">
                    <div className="text-xs text-[#57534E] mb-1.5">
                      <span className="font-semibold text-[#1E3A5F]">{src.type}</span>
                      <span className="mx-1.5" aria-hidden="true">·</span>
                      <span className="font-mono text-[11px]">{src.reference}</span>
                    </div>
                    <p className="text-sm font-serif italic text-[#292524] leading-relaxed">
                      “<GlossaryText text={src.text} enabled={glossaryEnabled} />”
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            {/* Inline Scholarly Glossary Index for Terms Detected in This Mesele */}
            {detectedTerms.length > 0 && (
              <div className="border-t border-[#D6CEBE] pt-5">
                <div className="flex items-baseline justify-between gap-2 mb-1.5">
                  <h3 className="font-serif text-xl font-semibold text-[#1C1917]">
                    Terimler Sözlüğü
                  </h3>
                  <div className="flex items-center gap-2.5 shrink-0">
                    <span className="font-mono text-[11px] text-[#78716C] tabular-nums">
                      {detectedTerms.length} terim
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setSozlukTargetTermId(null);
                        setSozlukDrawerOpen(true);
                      }}
                      className="text-[11px] font-medium text-[#14532D] hover:underline cursor-pointer whitespace-nowrap"
                    >
                      Tümünü Aç
                    </button>
                  </div>
                </div>
                <p className="text-xs text-[#57534E] leading-relaxed mb-3.5">
                  Metinde altı noktalı fıkhî terimlerin üzerine gelerek kısa tanımlarını anında görebilir, tıklayarak derinlemesine inceleyebilirsiniz.
                </p>

                <ul className="divide-y divide-[#EFEAE0] border-y border-[#EFEAE0]">
                  {detectedTerms.map((entry) => {
                    const isOpen = expandedTermId === entry.id;
                    return (
                      <li key={entry.id}>
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          onClick={() =>
                            setExpandedTermId((prev) => (prev === entry.id ? null : entry.id))
                          }
                          className="w-full py-2.5 flex items-center justify-between gap-3 text-left group cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#14532D]"
                        >
                          <div className="min-w-0 flex items-baseline gap-2.5">
                            <span className="font-serif text-[16px] font-semibold text-[#1C1917] group-hover:text-[#14532D] transition-colors truncate">
                              {entry.term}
                            </span>
                            <span
                              dir="rtl"
                              lang="ar"
                              className="font-serif text-sm text-[#78716C] shrink-0"
                            >
                              {entry.arabic}
                            </span>
                          </div>
                          <ChevronDown
                            className={`w-3.5 h-3.5 text-[#78716C] shrink-0 transition-transform duration-150 ${
                              isOpen ? 'rotate-180 text-[#14532D]' : ''
                            }`}
                            aria-hidden="true"
                          />
                        </button>

                        {isOpen && (() => {
                          const isDeepOpen = deepDiveTermId === entry.id;
                          const deepDive = isDeepOpen ? getTermDeepDive(entry) : null;
                          return (
                            <div className="pb-3.5 pt-0.5 text-xs text-[#292524] leading-relaxed space-y-2">
                              <div className="font-mono text-[11px] text-[#78716C]">
                                {entry.domain} · Kök: {entry.root}
                              </div>
                              <p>{entry.definition}</p>
                              {entry.nuance && (
                                <p className="text-[#14532D]">
                                  <span className="font-semibold">Not: </span>
                                  {entry.nuance}
                                </p>
                              )}

                              <div className="pt-2 border-t border-[#EFEAE0]">
                                <button
                                  type="button"
                                  aria-expanded={isDeepOpen}
                                  onClick={() =>
                                    setDeepDiveTermId((prev) =>
                                      prev === entry.id ? null : entry.id,
                                    )
                                  }
                                  className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#14532D] hover:text-[#0F3F22] cursor-pointer"
                                >
                                  <span>
                                    {isDeepOpen
                                      ? 'Derinlemesine Bakışı Gizle'
                                      : 'Derinlemesine Bakış (Tarih & Ekoller)'}
                                  </span>
                                  <ChevronDown
                                    className={`w-3 h-3 transition-transform duration-150 ${
                                      isDeepOpen ? 'rotate-180' : ''
                                    }`}
                                    aria-hidden="true"
                                  />
                                </button>

                                {isDeepOpen && deepDive && (
                                  <div className="mt-2.5 p-3 bg-[#FAF8F3] border border-[#E3DDD1] rounded-md space-y-2.5">
                                    <div>
                                      <span className="block text-[11px] font-semibold text-[#1C1917] mb-1">
                                        Tarihsel Gelişim
                                      </span>
                                      <p className="text-[11.5px] text-[#44403C] leading-relaxed">
                                        {deepDive.historicalEvolution}
                                      </p>
                                    </div>

                                    <div className="pt-2 border-t border-[#E8E2D6]">
                                      <span className="block text-[11px] font-semibold text-[#1C1917] mb-1.5">
                                        Ekoller Arası Tanımlama Farkları
                                      </span>
                                      <dl className="space-y-1.5">
                                        {deepDive.schoolDifferences.map((diff) => (
                                          <div key={diff.school}>
                                            <dt className="text-[11px] font-semibold text-[#1E3A5F]">
                                              {diff.school}
                                            </dt>
                                            <dd className="text-[11.5px] text-[#44403C] leading-relaxed">
                                              {diff.stance}
                                            </dd>
                                          </div>
                                        ))}
                                      </dl>
                                    </div>

                                    <p className="pt-2 border-t border-[#E8E2D6] font-serif italic text-[11px] text-[#78716C]">
                                      Kaynak: {deepDive.keyClassicalSource}
                                    </p>
                                  </div>
                                )}
                              </div>
                            </div>
                          );
                        })()}
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}

            {/* Personal Scholarly Annotation Box */}
            <form onSubmit={handleSubmitNote} className="border-t border-[#D6CEBE] pt-5">
              <div className="flex items-center justify-between mb-2.5">
                <h3 className="font-serif text-xl font-semibold text-[#1C1917]">
                  Mesele Üzerine Şerh Ekle
                </h3>
                <PenLine className="w-4 h-4 text-[#78716C]" aria-hidden="true" />
              </div>
              <textarea
                rows={3}
                value={noteInput}
                onChange={(e) => setNoteInput(e.target.value)}
                placeholder="Bu meseleye dair kendi mukayese veya kaynak notunuzu yazın..."
                className="w-full bg-white border border-[#D6CEBE] rounded-md p-3 text-sm text-[#1C1917] placeholder:text-[#A8A29E] focus:outline-2 focus:outline-[#14532D]"
              />
              <div className="mt-2.5 flex items-center justify-between gap-3">
                <span className="text-xs text-[#14532D] min-h-4">
                  {noteSaved ? 'Araştırma defterine kaydedildi.' : ''}
                </span>
                <button
                  type="submit"
                  disabled={!noteInput.trim()}
                  className="px-4 py-2 text-xs font-medium text-white bg-[#1C1917] hover:bg-[#14532D] disabled:opacity-40 rounded-md transition-colors cursor-pointer whitespace-nowrap"
                >
                  Deftere Ekle
                </button>
              </div>
            </form>
          </aside>
          )}
        </div>
        )}

        {/* Section 05: Conceptually Related Meseleler & Usul Kaideleri */}
        <div ref={alakaliRef} id="bolum-alakali" className={zenMode ? 'max-w-[740px] mx-auto' : ''}>
          <RelatedMeselelerSection
            mesele={mesele}
            zenMode={zenMode}
            onSelectMesele={onSelectMesele}
            onOpenKaide={onOpenKaide}
            onOpenUsulSource={onOpenUsulSource}
          />
        </div>
      </div>

      {/* Slide-over Terimler Sözlüğü Drawer */}
      <TerimlerSozluguDrawer
        open={sozlukDrawerOpen}
        meseleTerms={detectedTerms}
        meseleTitle={mesele.title}
        initialTermId={sozlukTargetTermId}
        tooltipsEnabled={glossaryEnabled}
        onToggleTooltips={() => setGlossaryEnabled((prev) => !prev)}
        onClose={() => {
          setSozlukDrawerOpen(false);
          setSozlukTargetTermId(null);
        }}
      />
    </article>
  );
}
