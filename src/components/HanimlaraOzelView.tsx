import { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  BookmarkPlus,
  BookOpen,
  Calculator,
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  FileText,
  Scale,
  Search,
  Sparkles,
} from 'lucide-react';
import {
  HANIMLAR_HANEFI_FATWAS,
  HANIMLAR_HANEFI_RIGHTS,
  HANIMLAR_SPECIAL_STATES,
  analyzeHanefiHayiz,
  analyzeHanefiNifas,
  calculateHanefiIddet,
  type HanefiIddetCase,
  type HanimlarCategoryId,
} from '../data/hanimlarHanefiFikhi';
import type { NavSection } from '../types/fiqh';
import { GlossaryText } from './GlossaryText';

export interface HanimlaraOzelViewProps {
  onNavigateSection: (section: NavSection) => void;
  onSaveHanimlarNote?: (title: string, citationRef: string, content: string) => void;
}

type HanimlarSubTab = 'ozel-haller' | 'hesaplayici' | 'haklar' | 'fetvalar';
type CalcMode = 'hayiz' | 'nifas' | 'iddet';

const SUB_TABS: { id: HanimlarSubTab; num: string; label: string }[] = [
  { id: 'ozel-haller', num: '01', label: 'Özel Hâller ve İbadet' },
  { id: 'hesaplayici', num: '02', label: 'Hayız, Nifâs & İddet Hesaplayıcı' },
  { id: 'haklar', num: '03', label: 'Aile, Mehir, Nafaka ve Malî Haklar' },
  { id: 'fetvalar', num: '04', label: `Hanefî Soru-Cevap Rehberi (${HANIMLAR_HANEFI_FATWAS.length})` },
];

const FATWA_CATEGORIES: { id: 'all' | HanimlarCategoryId; label: string }[] = [
  { id: 'all', label: 'Tümü' },
  { id: 'ozel-haller', label: 'Özel Hâller & Tahâret' },
  { id: 'ibadet-tesettur', label: 'Namaz, Oruç & Hac' },
  { id: 'aile-mehir-nafaka', label: 'Aile, Mehir & Nafaka' },
  { id: 'mali-haklar-gunluk', label: 'Malî Haklar & Günlük Hayat' },
];

const IDDET_OPTIONS: { id: HanefiIddetCase; label: string; shortNote: string }[] = [
  { id: 'talak-hayiz', label: 'Boşanma (Âdet Gören)', shortNote: '3 tam hayız' },
  { id: 'talak-ay', label: 'Boşanma (Âdetten Kesilmiş)', shortNote: '3 kamerî ay' },
  { id: 'vefat', label: 'Eşin Vefatı', shortNote: '4 ay 10 gün + ihdâd' },
  { id: 'hamile', label: 'Hamilelik Hâli', shortNote: 'Doğumla sona erer' },
  { id: 'zifaf-oncesi', label: 'Zifaf / Halvet Öncesi', shortNote: 'İddet gerekmez' },
];

function getTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function HanimlaraOzelView({
  onNavigateSection,
  onSaveHanimlarNote,
}: HanimlaraOzelViewProps) {
  const [activeTab, setActiveTab] = useState<HanimlarSubTab>('ozel-haller');
  const [calcMode, setCalcMode] = useState<CalcMode>('hayiz');

  // Hayız calculator state
  const [hayizDays, setHayizDays] = useState<number>(6);
  const [hayizHours, setHayizHours] = useState<number>(0);
  const [priorPurityDays, setPriorPurityDays] = useState<number>(22);
  const [isFirstTimeHayiz, setIsFirstTimeHayiz] = useState<boolean>(false);
  const [habitDays, setHabitDays] = useState<number>(6);

  // Nifâs calculator state
  const [nifasDays, setNifasDays] = useState<number>(32);
  const [isFirstBirth, setIsFirstBirth] = useState<boolean>(true);
  const [priorNifasHabit, setPriorNifasHabit] = useState<number>(30);

  // İddet calculator state
  const [iddetCase, setIddetCase] = useState<HanefiIddetCase>('talak-hayiz');
  const [iddetStartDate, setIddetStartDate] = useState<string>(() => getTodayIso());

  // Fatwa filter & expansion state
  const [fatwaCategory, setFatwaCategory] = useState<'all' | HanimlarCategoryId>('all');
  const [fatwaQuery, setFatwaQuery] = useState<string>('');
  const [expandedFatwaIds, setExpandedFatwaIds] = useState<string[]>(['hf-01', 'hf-09', 'hf-20']);

  // Feedback state
  const [savedNoticeId, setSavedNoticeId] = useState<string | null>(null);
  const [copiedCalc, setCopiedCalc] = useState<boolean>(false);

  const hayizResult = useMemo(
    () =>
      analyzeHanefiHayiz({
        bleedingDays: hayizDays,
        bleedingHours: hayizHours,
        priorPurityDays,
        isFirstTime: isFirstTimeHayiz,
        habitDays,
      }),
    [hayizDays, hayizHours, priorPurityDays, isFirstTimeHayiz, habitDays],
  );

  const nifasResult = useMemo(
    () =>
      analyzeHanefiNifas({
        bleedingDays: nifasDays,
        isFirstBirth,
        priorNifasHabitDays: priorNifasHabit,
      }),
    [nifasDays, isFirstBirth, priorNifasHabit],
  );

  const iddetResult = useMemo(
    () => calculateHanefiIddet(iddetCase, iddetStartDate),
    [iddetCase, iddetStartDate],
  );

  const filteredFatwas = useMemo(() => {
    const q = fatwaQuery.trim().toLocaleLowerCase('tr');
    return HANIMLAR_HANEFI_FATWAS.filter((item) => {
      if (fatwaCategory !== 'all' && item.category !== fatwaCategory) return false;
      if (!q) return true;
      const hay =
        `${item.code} ${item.question} ${item.hanefiVerdict} ${item.shortAnswer} ${item.detailedExplanation} ${item.practicalNote} ${item.classicalSource}`.toLocaleLowerCase(
          'tr',
        );
      return hay.includes(q);
    });
  }, [fatwaCategory, fatwaQuery]);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: HANIMLAR_HANEFI_FATWAS.length };
    for (const item of HANIMLAR_HANEFI_FATWAS) {
      counts[item.category] = (counts[item.category] ?? 0) + 1;
    }
    return counts;
  }, []);

  const triggerSaveNote = (noticeId: string, title: string, citationRef: string, content: string) => {
    if (!onSaveHanimlarNote) return;
    onSaveHanimlarNote(title, citationRef, content);
    setSavedNoticeId(noticeId);
    window.setTimeout(() => {
      setSavedNoticeId((prev) => (prev === noticeId ? null : prev));
    }, 2200);
  };

  const toggleFatwaExpand = (id: string) => {
    setExpandedFatwaIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const buildCurrentCalcSummaryText = (): string => {
    if (calcMode === 'hayiz') {
      return [
        `Hanefî Hayız & İstihâze Analizi — ${hayizResult.classification}`,
        `Toplam Süre: ${hayizResult.totalHours} saat · Hayız: ${hayizResult.hayizDaysCount} gün · İstihâze: ${hayizResult.istihazeDaysCount} gün`,
        `Gusül: ${hayizResult.requiresGhusl ? 'Kanama kesilince farzdır' : 'Gerekmez (abdest yeterlidir)'}`,
        `Namaz Hükmü: ${hayizResult.prayerGuidance}`,
        `Oruç Hükmü: ${hayizResult.fastingGuidance}`,
        `Gerekçe: ${hayizResult.explanation}`,
        `Kaynak: ${hayizResult.classicalBasis}`,
      ].join('\n');
    }
    if (calcMode === 'nifas') {
      return [
        `Hanefî Nifâs (Lohusalık) Analizi — ${nifasResult.classification}`,
        `Nifâs: ${nifasResult.nifasDays} gün · İstihâze: ${nifasResult.istihazeDays} gün`,
        `Gerekçe: ${nifasResult.explanation}`,
        `Uygulama: ${nifasResult.guidance}`,
        `Kaynak: ${nifasResult.classicalBasis}`,
      ].join('\n');
    }
    return [
      `Hanefî İddet Hesabı — ${iddetResult.title}`,
      `Süre: ${iddetResult.durationLabel}`,
      `Tahminî Bitiş: ${iddetResult.estimatedEndDateText}`,
      `Nafaka & Mesken: ${iddetResult.nafakaAndMesken}`,
      `İhdâd (Yas): ${iddetResult.ihdadRequired ? 'Vaciptir' : 'Vefat/bâin şartına bağlıdır'}`,
      `İzah: ${iddetResult.rulingDetail}`,
      `Kaynak: ${iddetResult.classicalBasis}`,
    ].join('\n');
  };

  const handleCopyCalcResult = async () => {
    try {
      await navigator.clipboard.writeText(buildCurrentCalcSummaryText());
      setCopiedCalc(true);
      window.setTimeout(() => setCopiedCalc(false), 1800);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  const handleSaveCalcToNotes = () => {
    const text = buildCurrentCalcSummaryText();
    if (calcMode === 'hayiz') {
      triggerSaveNote(
        'calc-save',
        `Hanefî Hayız Hesabı: ${hayizResult.classification} (${hayizResult.totalHours} saat)`,
        hayizResult.classicalBasis,
        text,
      );
    } else if (calcMode === 'nifas') {
      triggerSaveNote(
        'calc-save',
        `Hanefî Nifâs Hesabı: ${nifasResult.classification} (${nifasDays} gün)`,
        nifasResult.classicalBasis,
        text,
      );
    } else {
      triggerSaveNote(
        'calc-save',
        `Hanefî İddet Hesabı: ${iddetResult.title}`,
        iddetResult.classicalBasis,
        text,
      );
    }
  };

  return (
    <div className="max-w-[1240px] mx-auto px-5 sm:px-8 py-10 sm:py-14">
      {/* Editorial Section Header — Strictly Hanefî */}
      <header className="border-b border-[#E3DDD1] pb-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#14532D]">
            Hanımlara Özel Fıkıh Bölümü · Yalnızca Hanefî Mezhebi (Müftâ Bih)
          </p>
          <span
            dir="rtl"
            lang="ar"
            className="font-serif text-lg sm:text-xl text-[#78716C] tracking-normal"
          >
            فقه المرأة على المذهب الحنفي
          </span>
        </div>

        <h1 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-tight text-[#1C1917] leading-[1.15]">
          Hanımlara Özel Hanefî Fıkhı
        </h1>

        <p className="mt-4 max-w-3xl text-sm sm:text-base text-[#44403C] leading-relaxed">
          Bu bölümde yer alan tüm ibadet ölçüleri, özel hâl hesaplamaları, aile-mehir-nafaka
          güvenceleri ve günlük fıkıh cevapları <strong>yalnızca Hanefî mezhebinin</strong> fetvaya
          esas (müftâ bih) görüşlerine göre hazırlanmıştır. Başlıca kaynaklar:{' '}
          <em>Birgivî (Zuhrü’l-Müteehhilîn)</em>, <em>İbn Âbidîn (Menhelü’l-Vâridîn &amp; Reddü’l-Muhtâr)</em>,{' '}
          <em>Merğînânî (el-Hidâye)</em>, <em>Kâsânî (Bedâyiu’s-Sanâyi’)</em> ve{' '}
          <em>el-Fetâva’l-Hindiyye</em>.
        </p>

        {/* 4-Column Hairline Hanefî Operational Metrics Strip */}
        <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 border-t border-b border-[#E3DDD1] divide-y sm:divide-y-0 sm:divide-x divide-[#E3DDD1] bg-white">
          <div className="px-4 py-4">
            <span className="block text-[11px] uppercase tracking-[0.1em] text-[#57534E]">
              Hayız (Âdet) Sınırı
            </span>
            <span className="mt-1 block font-mono text-lg sm:text-xl font-semibold tabular-nums text-[#14532D]">
              3 – 10 Gün
            </span>
            <span className="mt-0.5 block text-xs text-[#57534E]">
              72 – 240 saat arası sahîh hayız
            </span>
          </div>

          <div className="px-4 py-4">
            <span className="block text-[11px] uppercase tracking-[0.1em] text-[#57534E]">
              İki Hayız Arası Temizlik
            </span>
            <span className="mt-1 block font-mono text-lg sm:text-xl font-semibold tabular-nums text-[#14532D]">
              En Az 15 Gün
            </span>
            <span className="mt-0.5 block text-xs text-[#57534E]">
              360 saat tuhr-ı sahîh şartı
            </span>
          </div>

          <div className="px-4 py-4">
            <span className="block text-[11px] uppercase tracking-[0.1em] text-[#57534E]">
              Nifâs (Lohusalık) Sınırı
            </span>
            <span className="mt-1 block font-mono text-lg sm:text-xl font-semibold tabular-nums text-[#1E3A5F]">
              En Çok 40 Gün
            </span>
            <span className="mt-0.5 block text-xs text-[#57534E]">
              Alt sınır yoktur; fazlası istihâzedir
            </span>
          </div>

          <div className="px-4 py-4">
            <span className="block text-[11px] uppercase tracking-[0.1em] text-[#57534E]">
              Ziynet Zekâtı &amp; Asgarî Mehir
            </span>
            <span className="mt-1 block font-mono text-lg sm:text-xl font-semibold tabular-nums text-[#1E3A5F]">
              80,18 gr · 10 Dirhem
            </span>
            <span className="mt-0.5 block text-xs text-[#57534E]">
              Hanefî altın nisabı ve mehir alt sınırı
            </span>
          </div>
        </div>
      </header>

      {/* Archival Underline Sub-Navigation */}
      <nav
        aria-label="Hanımlara özel Hanefî fıkhı sekmeleri"
        className="mt-6 border-b border-[#E3DDD1] flex items-center gap-6 overflow-x-auto"
      >
        {SUB_TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`relative pb-3.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                isActive ? 'text-[#14532D] font-semibold' : 'text-[#57534E] hover:text-[#1C1917]'
              }`}
            >
              <span className="font-mono text-xs mr-1.5 opacity-75">{tab.num}.</span>
              {tab.label}
              <span
                aria-hidden="true"
                className={`absolute left-0 right-0 bottom-0 h-[2px] bg-[#14532D] transition-opacity ${
                  isActive ? 'opacity-100' : 'opacity-0'
                }`}
              />
            </button>
          );
        })}
      </nav>

      {/* =================================================================== */}
      {/* TAB 01: ÖZEL HÂLLER VE İBADET CETVELİ                               */}
      {/* =================================================================== */}
      {activeTab === 'ozel-haller' && (
        <section className="mt-8 space-y-10">
          {/* Quick Ledger Comparison Table */}
          <div className="bg-white border border-[#E3DDD1] rounded-md overflow-hidden">
            <div className="px-5 py-4 border-b border-[#E3DDD1] flex flex-wrap items-center justify-between gap-3 bg-[#F9F7F2]/60">
              <div>
                <h2 className="font-serif text-xl font-semibold text-[#1C1917]">
                  Hanefî Mezhebinde Hayız, Nifâs ve İstihâze Özet Cetveli
                </h2>
                <p className="text-xs text-[#57534E] mt-0.5">
                  Süre sınırları, ibadet hükümleri ve gusül şartlarının tek bakışta Hanefî şeması
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setActiveTab('hesaplayici');
                  setCalcMode('hayiz');
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-white bg-[#14532D] hover:bg-[#0F3F22] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Calculator className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Süremi Hesapla</span>
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-[#E3DDD1] bg-[#F1EDE4]/50 text-[#44403C]">
                    <th className="py-3 px-4 font-semibold">Hâl</th>
                    <th className="py-3 px-4 font-semibold">En Az Süre</th>
                    <th className="py-3 px-4 font-semibold">En Çok Süre</th>
                    <th className="py-3 px-4 font-semibold">Namaz</th>
                    <th className="py-3 px-4 font-semibold">Ramazan Orucu</th>
                    <th className="py-3 px-4 font-semibold">Gusül</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E3DDD1] text-[#1C1917]">
                  <tr>
                    <td className="py-3.5 px-4 font-semibold text-[#14532D]">Hayız (Âdet)</td>
                    <td className="py-3.5 px-4 font-mono tabular-nums">3 gün (72 sa)</td>
                    <td className="py-3.5 px-4 font-mono tabular-nums">10 gün (240 sa)</td>
                    <td className="py-3.5 px-4">Kılınmaz, kaza edilmez</td>
                    <td className="py-3.5 px-4">Tutulmaz, kaza edilir</td>
                    <td className="py-3.5 px-4 font-medium">Bitince farz</td>
                  </tr>
                  <tr>
                    <td className="py-3.5 px-4 font-semibold text-[#1E3A5F]">Nifâs (Lohusalık)</td>
                    <td className="py-3.5 px-4 font-mono tabular-nums">Alt sınır yok</td>
                    <td className="py-3.5 px-4 font-mono tabular-nums">40 gün</td>
                    <td className="py-3.5 px-4">Kılınmaz, kaza edilmez</td>
                    <td className="py-3.5 px-4">Tutulmaz, kaza edilir</td>
                    <td className="py-3.5 px-4 font-medium">Kesilince farz</td>
                  </tr>
                  <tr>
                    <td className="py-3.5 px-4 font-semibold text-[#9A3412]">İstihâze (Özür)</td>
                    <td className="py-3.5 px-4 font-mono tabular-nums">&lt; 72 saat</td>
                    <td className="py-3.5 px-4 font-mono tabular-nums">&gt; 10 / 40 gün</td>
                    <td className="py-3.5 px-4 font-medium">Her vakit abdestle kılınır</td>
                    <td className="py-3.5 px-4 font-medium">Tutulur (engel değil)</td>
                    <td className="py-3.5 px-4">Gerekmez (abdest)</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* 3 Detailed Special State Cards */}
          <div className="space-y-6">
            {HANIMLAR_SPECIAL_STATES.map((rule, index) => (
              <article
                key={rule.id}
                className="bg-white border border-[#E3DDD1] rounded-md p-6 sm:p-7"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-[#E3DDD1] pb-4">
                  <div>
                    <span className="font-mono text-xs text-[#78716C] mr-2">
                      0{index + 1} · HANEFÎ HÜKMÜ
                    </span>
                    <h3 className="inline font-serif text-2xl font-semibold text-[#1C1917]">
                      {rule.stateName}
                    </h3>
                  </div>
                  <div className="flex items-center gap-4">
                    <span dir="rtl" lang="ar" className="font-serif text-xl text-[#14532D]">
                      {rule.arabicName}
                    </span>
                    {onSaveHanimlarNote && (
                      <button
                        type="button"
                        onClick={() =>
                          triggerSaveNote(
                            rule.id,
                            `Hanefî Fıkhı · ${rule.stateName}`,
                            rule.classicalSource,
                            `En Az: ${rule.minDuration}\nEn Çok: ${rule.maxDuration}\nTemizlik: ${rule.purityCondition}\nNamaz: ${rule.prayerRuling}\nOruç: ${rule.fastingRuling}\nKur’ân & Mescit: ${rule.quranAndMosque}\nGusül: ${rule.ghuslRuling}\nHanefî İnceliği: ${rule.keyHanefiNuance}`,
                          )
                        }
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-[#14532D] hover:text-[#0F3F22] cursor-pointer whitespace-nowrap"
                      >
                        {savedNoticeId === rule.id ? (
                          <>
                            <Check className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Kaydedildi</span>
                          </>
                        ) : (
                          <>
                            <BookmarkPlus className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Defterime Kaydet</span>
                          </>
                        )}
                      </button>
                    )}
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-4 border-b border-[#E3DDD1] pb-5 text-sm">
                  <div>
                    <span className="block text-[11px] font-semibold uppercase tracking-[0.08em] text-[#57534E]">
                      En Az Süre
                    </span>
                    <p className="mt-1 font-medium text-[#1C1917]">{rule.minDuration}</p>
                  </div>
                  <div>
                    <span className="block text-[11px] font-semibold uppercase tracking-[0.08em] text-[#57534E]">
                      En Çok Süre
                    </span>
                    <p className="mt-1 font-medium text-[#1C1917]">{rule.maxDuration}</p>
                  </div>
                  <div>
                    <span className="block text-[11px] font-semibold uppercase tracking-[0.08em] text-[#57534E]">
                      Temizlik &amp; Geçiş Şartı
                    </span>
                    <p className="mt-1 text-[#44403C] leading-relaxed">
                      <GlossaryText text={rule.purityCondition} />
                    </p>
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-6 text-sm leading-relaxed">
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-[0.08em] text-[#14532D]">
                      Namaz Hükmü
                    </h4>
                    <p className="mt-1.5 text-[#44403C]">
                      <GlossaryText text={rule.prayerRuling} />
                    </p>
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-[0.08em] text-[#14532D]">
                      Oruç Hükmü
                    </h4>
                    <p className="mt-1.5 text-[#44403C]">
                      <GlossaryText text={rule.fastingRuling} />
                    </p>
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-[0.08em] text-[#1E3A5F]">
                      Kur’ân, Dua, Mescit ve Tavaf
                    </h4>
                    <p className="mt-1.5 text-[#44403C]">
                      <GlossaryText text={rule.quranAndMosque} />
                    </p>
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-[0.08em] text-[#1E3A5F]">
                      Gusül ve Temizlenme
                    </h4>
                    <p className="mt-1.5 text-[#44403C]">
                      <GlossaryText text={rule.ghuslRuling} />
                    </p>
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-[#E3DDD1] flex flex-col sm:flex-row sm:items-start justify-between gap-4 bg-[#F9F7F2] -mx-6 sm:-mx-7 -mb-6 sm:-mb-7 px-6 sm:px-7 py-4 rounded-b-md">
                  <div className="text-sm text-[#1C1917] leading-relaxed max-w-3xl">
                    <span className="font-semibold text-[#9A3412] mr-1.5">Hanefî İnceliği:</span>
                    <GlossaryText text={rule.keyHanefiNuance} />
                  </div>
                  <div className="text-xs text-[#57534E] shrink-0 sm:text-right">
                    <span className="block font-semibold text-[#44403C]">Klasik Kaynak</span>
                    <span className="italic">{rule.classicalSource}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* =================================================================== */}
      {/* TAB 02: HANEFÎ HAYIZ, NİFÂS VE İDDET HESAPLAYICI                    */}
      {/* =================================================================== */}
      {activeTab === 'hesaplayici' && (
        <section className="mt-8 space-y-6">
          {/* Calculator Mode Selector */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E3DDD1] pb-5">
            <div className="flex flex-wrap items-center gap-2">
              {(
                [
                  { id: 'hayiz', label: 'Hayız & İstihâze Analizi' },
                  { id: 'nifas', label: 'Nifâs (Lohusalık) Analizi' },
                  { id: 'iddet', label: 'Hanefî İddet Süresi Hesabı' },
                ] as const
              ).map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setCalcMode(m.id)}
                  className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    calcMode === m.id
                      ? 'bg-[#14532D] text-white border-[#14532D]'
                      : 'bg-white text-[#44403C] border-[#D6CEBE] hover:border-[#14532D] hover:text-[#1C1917]'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
            <p className="text-xs text-[#57534E]">
              Tüm hesaplamalar <strong>yalnızca Hanefî mezhebi</strong> (Birgivî &amp; İbn Âbidîn
              usûlü) ile çalışır.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* LEFT PANEL: Inputs */}
            <div className="lg:col-span-5 bg-white border border-[#E3DDD1] rounded-md p-6 space-y-5">
              {calcMode === 'hayiz' && (
                <>
                  <div>
                    <h2 className="font-serif text-xl font-semibold text-[#1C1917]">
                      Hayız &amp; İstihâze Bilgileri
                    </h2>
                    <p className="text-xs text-[#57534E] mt-1">
                      Kanamanın toplam süresini ve bir önceki âdetten bu yana geçen temizlik gününü
                      girin.
                    </p>
                  </div>

                  {/* Quick Test Presets */}
                  <div className="space-y-1.5">
                    <span className="block text-[11px] font-semibold uppercase tracking-[0.08em] text-[#57534E]">
                      Hızlı Örnek Senaryolar
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          setHayizDays(6);
                          setHayizHours(0);
                          setPriorPurityDays(22);
                          setIsFirstTimeHayiz(false);
                          setHabitDays(6);
                        }}
                        className="px-2.5 py-1 text-xs border border-[#D6CEBE] rounded hover:border-[#14532D] text-[#44403C] cursor-pointer"
                      >
                        6 Gün (Normal)
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setHayizDays(2);
                          setHayizHours(12);
                          setPriorPurityDays(20);
                          setIsFirstTimeHayiz(false);
                          setHabitDays(6);
                        }}
                        className="px-2.5 py-1 text-xs border border-[#D6CEBE] rounded hover:border-[#14532D] text-[#44403C] cursor-pointer"
                      >
                        2 Gün 12 Saat (&lt;72 sa)
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setHayizDays(12);
                          setHayizHours(0);
                          setPriorPurityDays(20);
                          setIsFirstTimeHayiz(false);
                          setHabitDays(6);
                        }}
                        className="px-2.5 py-1 text-xs border border-[#D6CEBE] rounded hover:border-[#14532D] text-[#44403C] cursor-pointer"
                      >
                        12 Gün (6 Gün Âdetli)
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setHayizDays(12);
                          setHayizHours(0);
                          setPriorPurityDays(25);
                          setIsFirstTimeHayiz(true);
                          setHabitDays(6);
                        }}
                        className="px-2.5 py-1 text-xs border border-[#D6CEBE] rounded hover:border-[#14532D] text-[#44403C] cursor-pointer"
                      >
                        12 Gün (İlk Kez · Mübtedie)
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setHayizDays(5);
                          setHayizHours(0);
                          setPriorPurityDays(11);
                          setIsFirstTimeHayiz(false);
                          setHabitDays(5);
                        }}
                        className="px-2.5 py-1 text-xs border border-[#D6CEBE] rounded hover:border-[#14532D] text-[#44403C] cursor-pointer"
                      >
                        11 Gün Temizlik (&lt;15 gün)
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <label className="block">
                      <span className="block text-xs font-medium text-[#44403C]">
                        Kanama Süresi (Gün)
                      </span>
                      <input
                        type="number"
                        min={0}
                        max={60}
                        value={hayizDays}
                        onChange={(e) => setHayizDays(Math.max(0, Number(e.target.value) || 0))}
                        className="mt-1.5 w-full px-3 py-2 text-sm font-mono tabular-nums bg-[#F9F7F2] border border-[#D6CEBE] rounded-md text-[#1C1917] focus:outline-none focus:border-[#14532D]"
                      />
                    </label>
                    <label className="block">
                      <span className="block text-xs font-medium text-[#44403C]">
                        Ek Saat (0–23)
                      </span>
                      <input
                        type="number"
                        min={0}
                        max={23}
                        value={hayizHours}
                        onChange={(e) =>
                          setHayizHours(Math.max(0, Math.min(23, Number(e.target.value) || 0)))
                        }
                        className="mt-1.5 w-full px-3 py-2 text-sm font-mono tabular-nums bg-[#F9F7F2] border border-[#D6CEBE] rounded-md text-[#1C1917] focus:outline-none focus:border-[#14532D]"
                      />
                    </label>
                  </div>

                  <label className="block">
                    <span className="block text-xs font-medium text-[#44403C]">
                      Önceki Hayızdan Bu Yana Temizlik Süresi (Gün)
                    </span>
                    <input
                      type="number"
                      min={0}
                      max={180}
                      value={priorPurityDays}
                      onChange={(e) => setPriorPurityDays(Math.max(0, Number(e.target.value) || 0))}
                      className="mt-1.5 w-full px-3 py-2 text-sm font-mono tabular-nums bg-[#F9F7F2] border border-[#D6CEBE] rounded-md text-[#1C1917] focus:outline-none focus:border-[#14532D]"
                    />
                    <span className="mt-1 block text-[11px] text-[#78716C]">
                      Hanefî’de yeni hayız için en az 15 tam gün (360 saat) temizlik gerekir.
                    </span>
                  </label>

                  <div className="space-y-2">
                    <span className="block text-xs font-medium text-[#44403C]">
                      Âdet Durumu (10 Günü Aşan Kanamalar İçin)
                    </span>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setIsFirstTimeHayiz(false)}
                        className={`px-3 py-2 text-xs font-medium rounded-md border text-left cursor-pointer ${
                          !isFirstTimeHayiz
                            ? 'bg-[#14532D]/10 border-[#14532D] text-[#14532D]'
                            : 'bg-white border-[#D6CEBE] text-[#57534E]'
                        }`}
                      >
                        Yerleşik Âdeti Var (Mu’tâde)
                      </button>
                      <button
                        type="button"
                        onClick={() => setIsFirstTimeHayiz(true)}
                        className={`px-3 py-2 text-xs font-medium rounded-md border text-left cursor-pointer ${
                          isFirstTimeHayiz
                            ? 'bg-[#14532D]/10 border-[#14532D] text-[#14532D]'
                            : 'bg-white border-[#D6CEBE] text-[#57534E]'
                        }`}
                      >
                        İlk Kez Görüyor (Mübtedie)
                      </button>
                    </div>
                  </div>

                  {!isFirstTimeHayiz && (
                    <label className="block">
                      <span className="block text-xs font-medium text-[#44403C]">
                        Önceki Yerleşik Âdet Süresi (3–10 Gün)
                      </span>
                      <input
                        type="number"
                        min={3}
                        max={10}
                        value={habitDays}
                        onChange={(e) =>
                          setHabitDays(Math.max(3, Math.min(10, Number(e.target.value) || 6)))
                        }
                        className="mt-1.5 w-full px-3 py-2 text-sm font-mono tabular-nums bg-[#F9F7F2] border border-[#D6CEBE] rounded-md text-[#1C1917] focus:outline-none focus:border-[#14532D]"
                      />
                    </label>
                  )}
                </>
              )}

              {calcMode === 'nifas' && (
                <>
                  <div>
                    <h2 className="font-serif text-xl font-semibold text-[#1C1917]">
                      Nifâs (Lohusalık) Bilgileri
                    </h2>
                    <p className="text-xs text-[#57534E] mt-1">
                      Hanefî mezhebinde nifâsın alt sınırı yoktur; üst sınırı 40 tam gündür.
                    </p>
                  </div>

                  <div className="space-y-1.5">
                    <span className="block text-[11px] font-semibold uppercase tracking-[0.08em] text-[#57534E]">
                      Hızlı Örnek Senaryolar
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          setNifasDays(28);
                          setIsFirstBirth(true);
                          setPriorNifasHabit(30);
                        }}
                        className="px-2.5 py-1 text-xs border border-[#D6CEBE] rounded hover:border-[#14532D] text-[#44403C] cursor-pointer"
                      >
                        28 Gün (Normal Nifâs)
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setNifasDays(46);
                          setIsFirstBirth(true);
                          setPriorNifasHabit(30);
                        }}
                        className="px-2.5 py-1 text-xs border border-[#D6CEBE] rounded hover:border-[#14532D] text-[#44403C] cursor-pointer"
                      >
                        46 Gün (İlk Doğum)
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setNifasDays(46);
                          setIsFirstBirth(false);
                          setPriorNifasHabit(30);
                        }}
                        className="px-2.5 py-1 text-xs border border-[#D6CEBE] rounded hover:border-[#14532D] text-[#44403C] cursor-pointer"
                      >
                        46 Gün (Önceki Âdeti 30)
                      </button>
                    </div>
                  </div>

                  <label className="block">
                    <span className="block text-xs font-medium text-[#44403C]">
                      Doğum Sonrası Toplam Kanama Günü
                    </span>
                    <input
                      type="number"
                      min={1}
                      max={90}
                      value={nifasDays}
                      onChange={(e) => setNifasDays(Math.max(1, Number(e.target.value) || 1))}
                      className="mt-1.5 w-full px-3 py-2 text-sm font-mono tabular-nums bg-[#F9F7F2] border border-[#D6CEBE] rounded-md text-[#1C1917] focus:outline-none focus:border-[#14532D]"
                    />
                  </label>

                  <div className="space-y-2">
                    <span className="block text-xs font-medium text-[#44403C]">
                      Doğum Geçmişi (40 Günü Aşan Kanamalar İçin)
                    </span>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setIsFirstBirth(true)}
                        className={`px-3 py-2 text-xs font-medium rounded-md border text-left cursor-pointer ${
                          isFirstBirth
                            ? 'bg-[#14532D]/10 border-[#14532D] text-[#14532D]'
                            : 'bg-white border-[#D6CEBE] text-[#57534E]'
                        }`}
                      >
                        İlk Doğum (Mübtedie)
                      </button>
                      <button
                        type="button"
                        onClick={() => setIsFirstBirth(false)}
                        className={`px-3 py-2 text-xs font-medium rounded-md border text-left cursor-pointer ${
                          !isFirstBirth
                            ? 'bg-[#14532D]/10 border-[#14532D] text-[#14532D]'
                            : 'bg-white border-[#D6CEBE] text-[#57534E]'
                        }`}
                      >
                        Önceki Lohusalık Âdeti Var
                      </button>
                    </div>
                  </div>

                  {!isFirstBirth && (
                    <label className="block">
                      <span className="block text-xs font-medium text-[#44403C]">
                        Önceki Lohusalık Âdet Günü (1–40)
                      </span>
                      <input
                        type="number"
                        min={1}
                        max={40}
                        value={priorNifasHabit}
                        onChange={(e) =>
                          setPriorNifasHabit(Math.max(1, Math.min(40, Number(e.target.value) || 30)))
                        }
                        className="mt-1.5 w-full px-3 py-2 text-sm font-mono tabular-nums bg-[#F9F7F2] border border-[#D6CEBE] rounded-md text-[#1C1917] focus:outline-none focus:border-[#14532D]"
                      />
                    </label>
                  )}
                </>
              )}

              {calcMode === 'iddet' && (
                <>
                  <div>
                    <h2 className="font-serif text-xl font-semibold text-[#1C1917]">
                      Hanefî İddet Durumu Seçimi
                    </h2>
                    <p className="text-xs text-[#57534E] mt-1">
                      Boşanma, vefat veya hamilelik durumuna göre Hanefî iddet süresini, nafaka ve
                      ihdâd hükümlerini hesaplayın.
                    </p>
                  </div>

                  <div className="space-y-2">
                    {IDDET_OPTIONS.map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setIddetCase(opt.id)}
                        className={`w-full px-3.5 py-2.5 text-left rounded-md border transition-colors flex items-center justify-between gap-2 cursor-pointer ${
                          iddetCase === opt.id
                            ? 'bg-[#14532D]/10 border-[#14532D] text-[#1C1917]'
                            : 'bg-white border-[#E3DDD1] text-[#44403C] hover:border-[#14532D]'
                        }`}
                      >
                        <span className="text-sm font-medium">{opt.label}</span>
                        <span className="text-xs font-mono text-[#57534E]">{opt.shortNote}</span>
                      </button>
                    ))}
                  </div>

                  <label className="block">
                    <span className="block text-xs font-medium text-[#44403C]">
                      Ayrılık / Vefat Başlangıç Tarihi
                    </span>
                    <input
                      type="date"
                      value={iddetStartDate}
                      onChange={(e) => setIddetStartDate(e.target.value)}
                      className="mt-1.5 w-full px-3 py-2 text-sm font-mono bg-[#F9F7F2] border border-[#D6CEBE] rounded-md text-[#1C1917] focus:outline-none focus:border-[#14532D]"
                    />
                  </label>
                </>
              )}
            </div>

            {/* RIGHT PANEL: Live Hanefî Ruling Output */}
            <div className="lg:col-span-7 bg-white border border-[#E3DDD1] rounded-md p-6 sm:p-7 space-y-6">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#E3DDD1] pb-4">
                <div>
                  <span className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-[#14532D]">
                    Hanefî Fıkhı Sonucu
                  </span>
                  <h3 className="mt-1 font-serif text-2xl font-semibold text-[#1C1917]">
                    {calcMode === 'hayiz' && hayizResult.classification}
                    {calcMode === 'nifas' && nifasResult.classification}
                    {calcMode === 'iddet' && iddetResult.title}
                  </h3>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleCopyCalcResult}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-[#D6CEBE] text-[#44403C] hover:border-[#14532D] hover:text-[#1C1917] rounded-md transition-colors cursor-pointer"
                  >
                    {copiedCalc ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#14532D]" aria-hidden="true" />
                        <span>Kopyalandı</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Kopyala</span>
                      </>
                    )}
                  </button>
                  {onSaveHanimlarNote && (
                    <button
                      type="button"
                      onClick={handleSaveCalcToNotes}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-[#14532D] hover:bg-[#0F3F22] rounded-md transition-colors cursor-pointer"
                    >
                      {savedNoticeId === 'calc-save' ? (
                        <>
                          <Check className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Defterime Kaydedildi</span>
                        </>
                      ) : (
                        <>
                          <BookmarkPlus className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Defterime Kaydet</span>
                        </>
                      )}
                    </button>
                  )}
                </div>
              </div>

              {calcMode === 'hayiz' && (
                <>
                  <div className="grid grid-cols-3 gap-4 border-b border-[#E3DDD1] pb-5">
                    <div>
                      <span className="block text-[11px] uppercase tracking-[0.08em] text-[#57534E]">
                        Toplam Süre
                      </span>
                      <span className="mt-1 block font-mono text-xl font-semibold tabular-nums text-[#1C1917]">
                        {hayizResult.totalHours} saat
                      </span>
                    </div>
                    <div>
                      <span className="block text-[11px] uppercase tracking-[0.08em] text-[#57534E]">
                        Hayız Sayılan
                      </span>
                      <span className="mt-1 block font-mono text-xl font-semibold tabular-nums text-[#14532D]">
                        {hayizResult.hayizDaysCount} gün
                      </span>
                    </div>
                    <div>
                      <span className="block text-[11px] uppercase tracking-[0.08em] text-[#57534E]">
                        İstihâze (Özür)
                      </span>
                      <span className="mt-1 block font-mono text-xl font-semibold tabular-nums text-[#9A3412]">
                        {hayizResult.istihazeDaysCount} gün
                      </span>
                    </div>
                  </div>

                  <div className="space-y-4 text-sm leading-relaxed">
                    <div>
                      <h4 className="text-xs font-semibold uppercase tracking-[0.08em] text-[#14532D]">
                        Hanefî Gerekçe ve Tespit
                      </h4>
                      <p className="mt-1.5 text-[#1C1917]">
                        <GlossaryText text={hayizResult.explanation} />
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                      <div className="p-4 bg-[#F9F7F2] border border-[#E3DDD1] rounded-md">
                        <span className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#1E3A5F]">
                          Namaz ve Gusül Hükmü
                        </span>
                        <p className="mt-1.5 text-[#44403C]">{hayizResult.prayerGuidance}</p>
                        <p className="mt-2 text-xs font-medium text-[#14532D]">
                          Gusül:{' '}
                          {hayizResult.requiresGhusl
                            ? 'Hayız bitiminde gusül farzdır.'
                            : 'Gusül gerekmez; abdest yeterlidir.'}
                        </p>
                      </div>
                      <div className="p-4 bg-[#F9F7F2] border border-[#E3DDD1] rounded-md">
                        <span className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#1E3A5F]">
                          Oruç Hükmü
                        </span>
                        <p className="mt-1.5 text-[#44403C]">{hayizResult.fastingGuidance}</p>
                      </div>
                    </div>

                    <p className="text-xs text-[#57534E] italic pt-2 border-t border-[#E3DDD1]">
                      Klasik Hanefî Kaynak: {hayizResult.classicalBasis}
                    </p>
                  </div>
                </>
              )}

              {calcMode === 'nifas' && (
                <>
                  <div className="grid grid-cols-2 gap-4 border-b border-[#E3DDD1] pb-5">
                    <div>
                      <span className="block text-[11px] uppercase tracking-[0.08em] text-[#57534E]">
                        Nifâs (Lohusalık)
                      </span>
                      <span className="mt-1 block font-mono text-2xl font-semibold tabular-nums text-[#14532D]">
                        {nifasResult.nifasDays} gün
                      </span>
                    </div>
                    <div>
                      <span className="block text-[11px] uppercase tracking-[0.08em] text-[#57534E]">
                        İstihâze (40 Günü / Âdeti Aşan)
                      </span>
                      <span className="mt-1 block font-mono text-2xl font-semibold tabular-nums text-[#9A3412]">
                        {nifasResult.istihazeDays} gün
                      </span>
                    </div>
                  </div>

                  <div className="space-y-4 text-sm leading-relaxed">
                    <div>
                      <h4 className="text-xs font-semibold uppercase tracking-[0.08em] text-[#14532D]">
                        Hanefî Gerekçe ve Tespit
                      </h4>
                      <p className="mt-1.5 text-[#1C1917]">
                        <GlossaryText text={nifasResult.explanation} />
                      </p>
                    </div>
                    <div className="p-4 bg-[#F9F7F2] border border-[#E3DDD1] rounded-md">
                      <span className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#1E3A5F]">
                        İbadet ve Gusül Rehberi
                      </span>
                      <p className="mt-1.5 text-[#44403C]">{nifasResult.guidance}</p>
                    </div>
                    <p className="text-xs text-[#57534E] italic pt-2 border-t border-[#E3DDD1]">
                      Klasik Hanefî Kaynak: {nifasResult.classicalBasis}
                    </p>
                  </div>
                </>
              )}

              {calcMode === 'iddet' && (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-b border-[#E3DDD1] pb-5">
                    <div>
                      <span className="block text-[11px] uppercase tracking-[0.08em] text-[#57534E]">
                        Hanefî İddet Süresi
                      </span>
                      <span className="mt-1 block font-serif text-lg font-semibold text-[#14532D]">
                        {iddetResult.durationLabel}
                      </span>
                    </div>
                    <div>
                      <span className="block text-[11px] uppercase tracking-[0.08em] text-[#57534E]">
                        Tahminî Bitiş
                      </span>
                      <span className="mt-1 block text-sm font-medium text-[#1C1917]">
                        {iddetResult.estimatedEndDateText}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-4 text-sm leading-relaxed">
                    <div>
                      <h4 className="text-xs font-semibold uppercase tracking-[0.08em] text-[#14532D]">
                        Hanefî Fıkıh İzahı
                      </h4>
                      <p className="mt-1.5 text-[#1C1917]">
                        <GlossaryText text={iddetResult.rulingDetail} />
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="p-4 bg-[#F9F7F2] border border-[#E3DDD1] rounded-md">
                        <span className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#1E3A5F]">
                          Nafaka ve Mesken Hakkı
                        </span>
                        <p className="mt-1.5 text-[#44403C]">{iddetResult.nafakaAndMesken}</p>
                      </div>
                      <div className="p-4 bg-[#F9F7F2] border border-[#E3DDD1] rounded-md">
                        <span className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#9A3412]">
                          İhdâd (Yas / Süslenmeyi Terk)
                        </span>
                        <p className="mt-1.5 text-[#44403C]">
                          {iddetResult.ihdadRequired
                            ? 'Vefat iddetinde koku, makyaj, ziynet ve gösterişli kıyafetlerden kaçınmak (ihdâd) vaciptir.'
                            : iddetCase === 'talak-hayiz' || iddetCase === 'talak-ay'
                              ? 'Bâin boşanmada ihdâd vaciptir; ric’î boşanmada ise barışmaya vesile olması için ihdâd gerekmez.'
                              : 'Bu durumda ihdâd yükümlülüğü uygulanmaz.'}
                        </p>
                      </div>
                    </div>

                    <p className="text-xs text-[#57534E] italic pt-2 border-t border-[#E3DDD1]">
                      Klasik Hanefî Kaynak: {iddetResult.classicalBasis}
                    </p>
                  </div>
                </>
              )}
            </div>
          </div>
        </section>
      )}

      {/* =================================================================== */}
      {/* TAB 03: AİLE, MEHİR, NAFAKA VE MALÎ HAKLAR (HANEFÎ)                 */}
      {/* =================================================================== */}
      {activeTab === 'haklar' && (
        <section className="mt-8 space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#E3DDD1] pb-5">
            <div className="max-w-3xl">
              <h2 className="font-serif text-2xl font-semibold text-[#1C1917]">
                Hanefî Hukukunda Hanımların Kişisel, Ailevî ve Malî Güvenceleri
              </h2>
              <p className="mt-1.5 text-sm text-[#44403C]">
                Hanefî mezhebi reşit kadının nikâh iradesini, tam mülkiyet bağımsızlığını, bâin
                boşanma dahil iddet nafakasını ve tefvîz-i talak hakkını açık usûl ilkeleriyle
                teminat altına alır.
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => onNavigateSection('zekat')}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#14532D] bg-white border border-[#D6CEBE] hover:border-[#14532D] rounded-md transition-colors cursor-pointer"
              >
                <Scale className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Ziynet Zekâtı Hesapla</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigateSection('miras')}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#1E3A5F] bg-white border border-[#D6CEBE] hover:border-[#1E3A5F] rounded-md transition-colors cursor-pointer"
              >
                <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Hanefî Miras Payları</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {HANIMLAR_HANEFI_RIGHTS.map((card) => (
              <article
                key={card.id}
                className="bg-white border border-[#E3DDD1] rounded-md p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-3 border-b border-[#E3DDD1] pb-3">
                    <span className="font-mono text-xs font-semibold text-[#14532D]">
                      {card.number} · HANEFÎ HAKKI
                    </span>
                    <span dir="rtl" lang="ar" className="font-serif text-base text-[#78716C]">
                      {card.arabicTitle}
                    </span>
                  </div>

                  <h3 className="mt-3 font-serif text-xl font-semibold text-[#1C1917]">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-sm font-medium text-[#14532D]">{card.summary}</p>

                  <div className="mt-4 space-y-3 text-sm text-[#44403C] leading-relaxed">
                    <div>
                      <span className="block text-[11px] font-semibold uppercase tracking-[0.08em] text-[#57534E]">
                        Hanefî Mezhebi Hükmü
                      </span>
                      <p className="mt-1">
                        <GlossaryText text={card.hanefiRule} />
                      </p>
                    </div>
                    <div>
                      <span className="block text-[11px] font-semibold uppercase tracking-[0.08em] text-[#57534E]">
                        Uygulama Detayı
                      </span>
                      <p className="mt-1">
                        <GlossaryText text={card.practicalDetail} />
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-5 pt-3.5 border-t border-[#E3DDD1] flex flex-wrap items-center justify-between gap-3 text-xs">
                  <span className="italic text-[#57534E]">{card.classicalSource}</span>
                  <div className="flex items-center gap-3 shrink-0">
                    {card.actionLink === 'zekat' && (
                      <button
                        type="button"
                        onClick={() => onNavigateSection('zekat')}
                        className="inline-flex items-center gap-1 font-medium text-[#1E3A5F] hover:underline cursor-pointer"
                      >
                        <span>Zekât Modülü</span>
                        <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                      </button>
                    )}
                    {onSaveHanimlarNote && (
                      <button
                        type="button"
                        onClick={() =>
                          triggerSaveNote(
                            card.id,
                            `Hanefî Hanımlar Hukuku · ${card.title}`,
                            card.classicalSource,
                            `${card.summary}\n\nHanefî Hükmü: ${card.hanefiRule}\n\nUygulama Detayı: ${card.practicalDetail}`,
                          )
                        }
                        className="inline-flex items-center gap-1 font-medium text-[#14532D] hover:underline cursor-pointer"
                      >
                        {savedNoticeId === card.id ? (
                          <>
                            <Check className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Kaydedildi</span>
                          </>
                        ) : (
                          <>
                            <BookmarkPlus className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Kaydet</span>
                          </>
                        )}
                      </button>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* =================================================================== */}
      {/* TAB 04: HANEFÎ SORU-CEVAP / FETVA REHBERİ (24 MESELE)               */}
      {/* =================================================================== */}
      {activeTab === 'fetvalar' && (
        <section className="mt-8 space-y-6">
          {/* Category Filter + Live Search */}
          <div className="bg-white border border-[#E3DDD1] rounded-md p-4 sm:p-5 space-y-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2">
                {FATWA_CATEGORIES.map((cat) => {
                  const active = fatwaCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setFatwaCategory(cat.id)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'bg-[#14532D] text-white border-[#14532D]'
                          : 'bg-[#F9F7F2] text-[#44403C] border-[#D6CEBE] hover:border-[#14532D]'
                      }`}
                    >
                      {cat.label}{' '}
                      <span className="font-mono opacity-80">({categoryCounts[cat.id] ?? 0})</span>
                    </button>
                  );
                })}
              </div>

              <div className="relative w-full md:w-72 shrink-0">
                <Search
                  className="w-4 h-4 text-[#78716C] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={fatwaQuery}
                  onChange={(e) => setFatwaQuery(e.target.value)}
                  placeholder="Oje, gusül, mehir, ziynet, iddet..."
                  className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm bg-[#F9F7F2] border border-[#D6CEBE] rounded-md text-[#1C1917] placeholder:text-[#A8A29E] focus:outline-none focus:border-[#14532D]"
                />
              </div>
            </div>

            <div className="flex items-center justify-between text-xs text-[#57534E] pt-2 border-t border-[#E3DDD1]">
              <span>
                Gösterilen Hanefî meselesi:{' '}
                <strong className="font-mono text-[#1C1917]">{filteredFatwas.length}</strong> /{' '}
                <span className="font-mono">{HANIMLAR_HANEFI_FATWAS.length}</span>
              </span>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setExpandedFatwaIds(filteredFatwas.map((f) => f.id))}
                  className="text-[#14532D] hover:underline cursor-pointer"
                >
                  Tümünü Aç
                </button>
                <span className="text-[#D6CEBE]">|</span>
                <button
                  type="button"
                  onClick={() => setExpandedFatwaIds([])}
                  className="text-[#57534E] hover:text-[#1C1917] hover:underline cursor-pointer"
                >
                  Tümünü Daralt
                </button>
              </div>
            </div>
          </div>

          {/* Fatwa Cards */}
          {filteredFatwas.length === 0 ? (
            <div className="bg-white border border-[#E3DDD1] rounded-md p-10 text-center text-sm text-[#57534E]">
              “{fatwaQuery}” aramasıyla eşleşen Hanefî meselesi bulunamadı.
            </div>
          ) : (
            <div className="space-y-4">
              {filteredFatwas.map((item) => {
                const isExpanded = expandedFatwaIds.includes(item.id);
                return (
                  <article
                    key={item.id}
                    className="bg-white border border-[#E3DDD1] rounded-md overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => toggleFatwaExpand(item.id)}
                      aria-expanded={isExpanded}
                      className="w-full text-left px-5 sm:px-6 py-4 sm:py-5 hover:bg-[#F9F7F2]/60 transition-colors cursor-pointer"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
                            <span className="font-mono font-semibold text-[#14532D]">
                              {item.code}
                            </span>
                            <span className="text-[#78716C]">{item.categoryLabel}</span>
                            <span dir="rtl" lang="ar" className="font-serif text-sm text-[#78716C]">
                              {item.arabicTerm}
                            </span>
                          </div>
                          <h3 className="mt-1.5 font-serif text-lg sm:text-xl font-semibold text-[#1C1917]">
                            {item.question}
                          </h3>
                          <p className="mt-1.5 text-xs sm:text-sm font-medium text-[#14532D]">
                            Hanefî Hükmü: {item.hanefiVerdict}
                          </p>
                          <p className="mt-1.5 text-sm text-[#44403C] leading-relaxed">
                            <GlossaryText text={item.shortAnswer} />
                          </p>
                        </div>

                        <span className="p-1.5 text-[#57534E] shrink-0 mt-1" aria-hidden="true">
                          {isExpanded ? (
                            <ChevronUp className="w-5 h-5" />
                          ) : (
                            <ChevronDown className="w-5 h-5" />
                          )}
                        </span>
                      </div>
                    </button>

                    {isExpanded && (
                      <div className="px-5 sm:px-6 pb-5 pt-4 border-t border-[#E3DDD1] bg-[#F9F7F2]/50 space-y-4 text-sm leading-relaxed">
                        <div>
                          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.08em] text-[#1E3A5F]">
                            <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                            Detaylı Hanefî İzahı
                          </span>
                          <p className="mt-1.5 text-[#1C1917]">
                            <GlossaryText text={item.detailedExplanation} />
                          </p>
                        </div>

                        <div className="p-3.5 bg-white border border-[#E3DDD1] rounded-md">
                          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.08em] text-[#9A3412]">
                            <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                            Pratik Uygulama Notu
                          </span>
                          <p className="mt-1 text-[#44403C]">
                            <GlossaryText text={item.practicalNote} />
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#E3DDD1] text-xs">
                          <span className="italic text-[#57534E]">
                            Klasik Hanefî Kaynak: {item.classicalSource}
                          </span>
                          {onSaveHanimlarNote && (
                            <button
                              type="button"
                              onClick={() =>
                                triggerSaveNote(
                                  item.id,
                                  `${item.code} · ${item.question}`,
                                  item.classicalSource,
                                  `Hanefî Hükmü: ${item.hanefiVerdict}\n\nKısa Cevap: ${item.shortAnswer}\n\nDetaylı İzah: ${item.detailedExplanation}\n\nPratik Not: ${item.practicalNote}`,
                                )
                              }
                              className="inline-flex items-center gap-1.5 font-medium text-[#14532D] hover:underline cursor-pointer"
                            >
                              {savedNoticeId === item.id ? (
                                <>
                                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                                  <span>Defterime Kaydedildi</span>
                                </>
                              ) : (
                                <>
                                  <BookmarkPlus className="w-3.5 h-3.5" aria-hidden="true" />
                                  <span>Defterime Kaydet</span>
                                </>
                              )}
                            </button>
                          )}
                        </div>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          )}
        </section>
      )}
    </div>
  );
}
