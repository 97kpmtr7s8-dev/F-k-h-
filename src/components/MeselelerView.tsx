import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeftRight,
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  Check,
  RotateCcw,
  Scale,
  Search,
} from 'lucide-react';
import { FIQH_MESELELER, MADHHAB_META } from '../data/meseleler';
import { MULTI_SCHOOL_ISSUES } from '../data/mezhepKarsilastirma';
import { INDEPENDENT_SCHOLARS } from '../data/farkliAlimler';
import { MEZHEP_ICI_IHTILAFLAR } from '../data/mezhepIciIhtilaflar';
import { CLASSICAL_WORKS } from '../data/libraryAndGlossary';
import { SCHOLARLY_GLOSSARY } from '../data/scholarlyTerms';
import { MECELLE_KAIDELERI, USUL_SOURCES } from '../data/usulAndKaideler';
import type { CatalogTab, FiqhDomain, FiqhMesele, MadhhabId, NavSection } from '../types/fiqh';
import { EditorialImage } from './EditorialImage';
import { FarkliAlimlerView } from './FarkliAlimlerView';
import { FikhiKavramHaritasi } from './FikhiKavramHaritasi';
import { MezhepIciView } from './MezhepIciView';
import { MezhepKarsilastirmaView } from './MezhepKarsilastirmaView';
import { MukayeseliIhtilafHaritasi } from './MukayeseliIhtilafHaritasi';

interface MeselelerViewProps {
  bookmarkedIds: string[];
  catalogTab: CatalogTab;
  highlightedIntraId?: string | null;
  highlightedScholarOpinionId?: string | null;
  highlightedComparisonIssueId?: string | null;
  onCatalogTabChange: (tab: CatalogTab) => void;
  onSelectMesele: (mesele: FiqhMesele) => void;
  onOpenMeseleInIstisare: (mesele: FiqhMesele) => void;
  onToggleBookmark: (id: string) => void;
  onNavigateSection: (section: NavSection) => void;
  onSaveComparisonNote?: (
    title: string,
    domain: FiqhDomain | 'Genel Not',
    citationRef: string,
    content: string,
  ) => void;
  onOpenComparativeFramework?: () => void;
  onOpenContemporaryModel?: () => void;
  onOpenIntraDispute?: (disputeId: string) => void;
  onOpenKaide?: (kaideId: string) => void;
  scrollToHaritaSignal?: number;
  scrollToCatalogSignal?: number;
}

const DOMAIN_FILTERS: ('Tümü' | FiqhDomain)[] = [
  'Tümü',
  'İbadet',
  'Muamelat',
  'Aile Hukuku',
  'Miras Hukuku',
  'Usûl & Metodoloji',
  'Güncel Meseleler',
];

const MADHHAB_ORDER: MadhhabId[] = ['hanefi', 'maliki', 'safii', 'hanbeli'];

export function MeselelerView({
  bookmarkedIds,
  catalogTab,
  highlightedIntraId,
  highlightedScholarOpinionId,
  highlightedComparisonIssueId,
  onCatalogTabChange,
  onSelectMesele,
  onOpenMeseleInIstisare,
  onToggleBookmark,
  onNavigateSection,
  onSaveComparisonNote,
  onOpenComparativeFramework,
  onOpenContemporaryModel,
  onOpenIntraDispute,
  onOpenKaide,
  scrollToHaritaSignal,
  scrollToCatalogSignal,
}: MeselelerViewProps) {
  const [selectedDomain, setSelectedDomain] = useState<'Tümü' | FiqhDomain>('Tümü');
  const [selectedSchools, setSelectedSchools] = useState<MadhhabId[]>(MADHHAB_ORDER);
  const [query, setQuery] = useState('');
  const catalogRef = useRef<HTMLElement | null>(null);
  const haritaRef = useRef<HTMLDivElement | null>(null);

  const isAllSchoolsSelected = selectedSchools.length === MADHHAB_ORDER.length;

  useEffect(() => {
    if (highlightedIntraId) {
      setSelectedSchools(MADHHAB_ORDER);
    }
  }, [highlightedIntraId]);

  useEffect(() => {
    if (!scrollToHaritaSignal) return;
    const timer = setTimeout(() => {
      haritaRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
    return () => clearTimeout(timer);
  }, [scrollToHaritaSignal]);

  useEffect(() => {
    if (!scrollToCatalogSignal) return;
    const timer = setTimeout(() => {
      catalogRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
    return () => clearTimeout(timer);
  }, [scrollToCatalogSignal]);

  const handleToggleSchool = (school: MadhhabId) => {
    setSelectedSchools((prev) => {
      if (prev.length === MADHHAB_ORDER.length) {
        return [school];
      }
      if (prev.includes(school)) {
        if (prev.length === 1) return MADHHAB_ORDER;
        return prev.filter((s) => s !== school);
      }
      const next = [...prev, school];
      return MADHHAB_ORDER.filter((m) => next.includes(m));
    });
  };

  const handleResetSchools = () => {
    setSelectedSchools(MADHHAB_ORDER);
  };

  const domainCounts = useMemo(() => {
    const counts: Record<'Tümü' | FiqhDomain, number> = {
      Tümü: FIQH_MESELELER.length,
      İbadet: 0,
      Muamelat: 0,
      'Aile Hukuku': 0,
      'Miras Hukuku': 0,
      'Usûl & Metodoloji': 0,
      'Güncel Meseleler': 0,
    };
    for (const item of FIQH_MESELELER) {
      counts[item.domain] = (counts[item.domain] ?? 0) + 1;
    }
    return counts;
  }, []);

  const filteredMeseleler = useMemo(() => {
    const q = query.trim().toLocaleLowerCase('tr');
    return FIQH_MESELELER.filter((item) => {
      const domainMatch = selectedDomain === 'Tümü' || item.domain === selectedDomain;
      if (!domainMatch) return false;
      if (!q) return true;
      return (
        item.title.toLocaleLowerCase('tr').includes(q) ||
        item.summary.toLocaleLowerCase('tr').includes(q) ||
        item.code.toLocaleLowerCase('tr').includes(q) ||
        item.domain.toLocaleLowerCase('tr').includes(q) ||
        selectedSchools.some((mId) => {
          const op = item.opinions[mId];
          return (
            op.rulingSummary.toLocaleLowerCase('tr').includes(q) ||
            op.detailedRuling.toLocaleLowerCase('tr').includes(q) ||
            op.classicalSource.toLocaleLowerCase('tr').includes(q)
          );
        })
      );
    });
  }, [selectedDomain, selectedSchools, query]);

  const leadStudy = filteredMeseleler[0] ?? null;
  const secondaryStudies = filteredMeseleler.slice(1, 5);
  const archiveLedger = filteredMeseleler.slice(5);

  const scrollToCatalog = () => {
    catalogRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="pb-20">
      {/* Institutional Hero Split (2-column balanced stretch) */}
      <section className="max-w-[1240px] mx-auto px-5 sm:px-8 pt-10 sm:pt-14 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Hero Editorial Column */}
          <div className="lg:col-span-7 flex flex-col justify-between py-1">
            <div>
              <p className="text-xs font-medium text-[#57534E] tracking-wide mb-4">
                İslam Hukuku Araştırma Arşivi · Dört Mezhep, Usûl ve Mecelle Külliyatı
              </p>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[56px] font-semibold text-[#1C1917] leading-[1.08] tracking-tight headline-balance">
                İslam Fıkhı Araştırmaları ve Mukayeseli İçtihat Arşivi
              </h1>

              <p className="mt-6 text-base sm:text-[17px] text-[#44403C] leading-[1.72] max-w-xl">
                Hanefî, Şâfiî, Mâlikî ve Hanbelî fakihlerinin nassî delillerini, usûlî istinbat
                metotlarını ve Mecelle küllî kaidelerini klasik kaynak tahriciyle bir arada
                inceleyin.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-[#E3DDD1] flex flex-wrap items-center gap-4 sm:gap-5">
              <button
                type="button"
                onClick={scrollToCatalog}
                className="inline-flex items-center gap-2.5 px-6 py-3 text-sm font-medium text-white bg-[#14532D] hover:bg-[#0F3F22] rounded-md transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Meseleleri İncele</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => {
                  onNavigateSection('mukayese');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-[#1C1917] bg-white border border-[#D6CEBE] hover:border-[#14532D] hover:text-[#14532D] rounded-md transition-colors cursor-pointer whitespace-nowrap"
              >
                <ArrowLeftRight className="w-4 h-4" aria-hidden="true" />
                <span>Mukayeseli Fıkıh Modülü</span>
              </button>

              <button
                type="button"
                onClick={() => onOpenMeseleInIstisare(leadStudy ?? FIQH_MESELELER[0])}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-white bg-[#1E3A5F] hover:bg-[#162D4B] rounded-md transition-colors cursor-pointer whitespace-nowrap"
              >
                <Scale className="w-4 h-4" aria-hidden="true" />
                <span>İstişare Modunu Aç</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  onNavigateSection('furuat');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="text-sm font-medium text-[#1C1917] hover:text-[#14532D] underline underline-offset-4 decoration-[#D6CEBE] hover:decoration-[#14532D] transition-colors cursor-pointer whitespace-nowrap"
              >
                Fürûât (20 Kitâb)
              </button>

              {onOpenComparativeFramework && (
                <button
                  type="button"
                  onClick={onOpenComparativeFramework}
                  className="text-sm font-medium text-[#14532D] hover:text-[#0F3F22] underline underline-offset-4 decoration-[#14532D]/40 hover:decoration-[#14532D] transition-colors cursor-pointer whitespace-nowrap"
                >
                  Karşılaştırmalı Çerçeve
                </button>
              )}

              {onOpenContemporaryModel && (
                <button
                  type="button"
                  onClick={onOpenContemporaryModel}
                  className="text-sm font-medium text-[#1C1917] hover:text-[#14532D] underline underline-offset-4 decoration-[#D6CEBE] hover:decoration-[#14532D] transition-colors cursor-pointer whitespace-nowrap"
                >
                  Çağdaş Analiz Modeli
                </button>
              )}
            </div>
          </div>

          {/* Right Archival Focal Visual */}
          <div className="lg:col-span-5 flex flex-col">
            <EditorialImage
              src="/src/assets/images/hero_fiqh_manuscripts_1796286269154.jpg"
              alt="Klasik dönem el yazması İslam fıkhı eserleri, pirinç hokka ve kamış kalem"
              figureLabel="Fig. 1"
              caption="Klasik fıkıh yazmaları ve hâşiye geleneği — arşiv inceleme masası."
              aspectClass="aspect-[4/3] lg:flex-1 lg:aspect-auto lg:min-h-[340px]"
              imgClassName="lg:h-full"
              className="h-full"
            />
          </div>
        </div>

        {/* Full-Width 4-Column Operational Research Strip below the Hero Split */}
        <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 border-y border-[#E3DDD1] divide-y lg:divide-y-0 lg:divide-x divide-[#E3DDD1]">
          <button
            type="button"
            onClick={() => {
              onCatalogTabChange('mukayese');
              scrollToCatalog();
            }}
            className="text-left py-5 pr-4 lg:px-5 first:lg:pl-0 hover:bg-[#F1EDE4]/60 transition-colors cursor-pointer"
          >
            <span className="block font-mono text-2xl font-medium text-[#1C1917] tabular-nums">
              {FIQH_MESELELER.length} / {MEZHEP_ICI_IHTILAFLAR.length}
            </span>
            <span className="mt-1 block text-xs text-[#57534E]">
              Mukayeseli Mesele · Mezhep İçi İhtilaf
            </span>
          </button>

          <button
            type="button"
            onClick={() => onNavigateSection('usul')}
            className="text-left py-5 pl-4 lg:px-5 hover:bg-[#F1EDE4]/60 transition-colors cursor-pointer"
          >
            <span className="block font-mono text-2xl font-medium text-[#1C1917] tabular-nums">
              {USUL_SOURCES.length}
            </span>
            <span className="mt-1 block text-xs text-[#57534E]">
              Usûl Delili · 8 Aşamalı Metodoloji Rehberi
            </span>
          </button>

          <button
            type="button"
            onClick={() => onNavigateSection('kaideler')}
            className="text-left py-5 pr-4 lg:px-5 hover:bg-[#F1EDE4]/60 transition-colors cursor-pointer"
          >
            <span className="block font-mono text-2xl font-medium text-[#1C1917] tabular-nums">
              {MECELLE_KAIDELERI.length}
            </span>
            <span className="mt-1 block text-xs text-[#57534E]">
              Mecelle Küllî Kaidesi · Şerh & Tatbikat
            </span>
          </button>

          <button
            type="button"
            onClick={() => onNavigateSection('kaynaklar')}
            className="text-left py-5 pl-4 lg:px-5 last:lg:pr-0 hover:bg-[#F1EDE4]/60 transition-colors cursor-pointer"
          >
            <span className="block font-mono text-2xl font-medium text-[#1C1917] tabular-nums">
              {CLASSICAL_WORKS.length} / {SCHOLARLY_GLOSSARY.length}
            </span>
            <span className="mt-1 block text-xs text-[#57534E]">
              Klasik &amp; Modern Eser · Fıkıh Istılahı
            </span>
          </button>
        </div>
      </section>

      {/* Main Comparative Fiqh Catalog */}
      <section ref={catalogRef} className="max-w-[1240px] mx-auto px-5 sm:px-8 pt-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 pb-6 border-b border-[#E3DDD1]">
          <div>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1C1917]">
              {catalogTab === 'mukayese'
                ? 'Mukayeseli Fıkıh Meseleleri'
                : catalogTab === 'mezhep-karsilastir'
                  ? 'Mezhep Karşılaştırma Masası'
                  : catalogTab === 'mezhep-ici'
                    ? 'Mezhep İçi İhtilaflı Hususlar'
                    : catalogTab === 'kavram-haritasi'
                      ? 'Fıkhî Kavram ve İlişki Haritası'
                      : 'Farklı Düşünen Âlimler'}
            </h2>
            <p className="mt-1.5 text-sm text-[#57534E]">
              {catalogTab === 'mukayese'
                ? 'Bir mesele seçerek dört mezhebin delil ve istidlâl tablosunu yan yana inceleyin.'
                : catalogTab === 'mezhep-karsilastir'
                  ? 'Dört Sünnî Mezhep (Hanefî, Şâfiî, Mâlikî, Hanbelî) ile Zâhirî, Ca’ferî, Zeydî ve İbâzî ekollerinin hükümlerini yan yana kıyaslayın.'
                  : catalogTab === 'mezhep-ici'
                    ? 'Aynı mezhep içindeki müçtehitler, dönemler (Kadîm–Cedîd) ve rivayetler arasındaki ihtilaflar ile müftâ bih tercihler.'
                    : catalogTab === 'kavram-haritasi'
                      ? 'Meseleler arasındaki delil paydaşlığı, sebep/illet benzerliği, ortak Mecelle kaidesi ve kavramsal kesişim ağını etkileşimli inceleyin.'
                      : 'Dört mezhep cumhurundan usûl ve furû bakımından ayrışan müstakil müçtehitler: İbn Hazm ve İbn Teymiyye’nin münferid içtihatları.'}
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Mesele görünüm modu"
            className="inline-flex items-center p-1 bg-[#F1EDE4] border border-[#E3DDD1] rounded-md self-start lg:self-auto shrink-0 overflow-x-auto max-w-full"
          >
            <button
              type="button"
              role="tab"
              aria-selected={catalogTab === 'mukayese'}
              onClick={() => onCatalogTabChange('mukayese')}
              className={`px-3.5 py-2 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                catalogTab === 'mukayese'
                  ? 'bg-white text-[#1C1917] shadow-xs'
                  : 'text-[#57534E] hover:text-[#1C1917]'
              }`}
            >
              Mezhepler Arası ({FIQH_MESELELER.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={catalogTab === 'mezhep-karsilastir'}
              onClick={() => onCatalogTabChange('mezhep-karsilastir')}
              className={`px-3.5 py-2 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                catalogTab === 'mezhep-karsilastir'
                  ? 'bg-white text-[#1C1917] shadow-xs'
                  : 'text-[#57534E] hover:text-[#1C1917]'
              }`}
            >
              Mezhep Karşılaştır (8 Ekol · {MULTI_SCHOOL_ISSUES.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={catalogTab === 'mezhep-ici'}
              onClick={() => onCatalogTabChange('mezhep-ici')}
              className={`px-3.5 py-2 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                catalogTab === 'mezhep-ici'
                  ? 'bg-white text-[#1C1917] shadow-xs'
                  : 'text-[#57534E] hover:text-[#1C1917]'
              }`}
            >
              Mezhep İçi İhtilaflar ({MEZHEP_ICI_IHTILAFLAR.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={catalogTab === 'farkli-alimler'}
              onClick={() => onCatalogTabChange('farkli-alimler')}
              className={`px-3.5 py-2 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                catalogTab === 'farkli-alimler'
                  ? 'bg-white text-[#1C1917] shadow-xs'
                  : 'text-[#57534E] hover:text-[#1C1917]'
              }`}
            >
              Farklı Düşünen Âlimler ({INDEPENDENT_SCHOLARS.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={catalogTab === 'kavram-haritasi'}
              onClick={() => onCatalogTabChange('kavram-haritasi')}
              className={`px-3.5 py-2 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                catalogTab === 'kavram-haritasi'
                  ? 'bg-white text-[#1C1917] shadow-xs'
                  : 'text-[#57534E] hover:text-[#1C1917]'
              }`}
            >
              Fıkhî Kavram Haritası
            </button>
          </div>
        </div>

        {/* Unified Ekol Filtreleme Panel (Hanefî, Mâlikî, Şâfiî, Hanbelî) */}
        {catalogTab !== 'farkli-alimler' &&
          catalogTab !== 'kavram-haritasi' &&
          catalogTab !== 'mezhep-karsilastir' && (
          <div
            role="region"
            aria-label="Ekol Filtreleme Paneli"
            className="mt-6 bg-white border border-[#E3DDD1] rounded-md p-4 sm:p-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="text-xs font-semibold text-[#1C1917]">Ekol Filtreleme</span>
                <span className="mx-2 text-[#D6CEBE]" aria-hidden="true">
                  ·
                </span>
                <span className="text-xs text-[#57534E]">
                  {isAllSchoolsSelected
                    ? 'Dört fıkıh ekolü birlikte görüntüleniyor; hızlı odaklanma için bir ekol seçin.'
                    : `Aktif filtre: ${selectedSchools.map((m) => MADHHAB_META[m].name).join(' · ')}`}
                </span>
              </div>

              <button
                type="button"
                onClick={handleResetSchools}
                disabled={isAllSchoolsSelected}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  isAllSchoolsSelected
                    ? 'bg-[#F1EDE4] text-[#78716C] cursor-default'
                    : 'bg-[#F1EDE4] text-[#14532D] hover:bg-[#E7E0D2] cursor-pointer'
                }`}
              >
                {!isAllSchoolsSelected && <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />}
                <span>Tümü (4 Ekol)</span>
              </button>
            </div>

            <div className="mt-3.5 grid grid-cols-2 lg:grid-cols-4 gap-2.5">
              {MADHHAB_ORDER.map((mId) => {
                const meta = MADHHAB_META[mId];
                const isSelected = selectedSchools.includes(mId);
                const isFocused = !isAllSchoolsSelected && isSelected;
                const isMuted = !isAllSchoolsSelected && !isSelected;
                const countLabel =
                  catalogTab === 'mezhep-ici'
                    ? `${MEZHEP_ICI_IHTILAFLAR.filter((d) => d.madhhab === mId).length} ihtilaf`
                    : `${FIQH_MESELELER.length} hüküm`;

                return (
                  <button
                    key={mId}
                    type="button"
                    onClick={() => handleToggleSchool(mId)}
                    aria-pressed={isFocused}
                    className={`text-left px-3.5 py-2.5 rounded-md border transition-colors cursor-pointer ${
                      isFocused
                        ? 'bg-[#1C1917] text-white border-[#1C1917]'
                        : isMuted
                          ? 'bg-[#F9F7F2]/60 text-[#78716C] border-[#EFEAE0] hover:border-[#C5BBA8] hover:text-[#1C1917]'
                          : 'bg-[#F9F7F2] text-[#1C1917] border-[#E3DDD1] hover:border-[#14532D] hover:bg-white'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-serif text-lg font-semibold leading-tight whitespace-nowrap">
                        {meta.name}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 font-mono text-[11px] tabular-nums whitespace-nowrap shrink-0 ${
                          isFocused ? 'text-[#D6CEBE]' : 'text-[#78716C]'
                        }`}
                      >
                        {isFocused && (
                          <Check className="w-3 h-3 text-[#86EFAC]" aria-hidden="true" />
                        )}
                        <span>{countLabel}</span>
                      </span>
                    </div>
                    <span
                      className={`mt-0.5 block text-[11px] truncate ${
                        isFocused ? 'text-[#D6CEBE]' : 'text-[#57534E]'
                      }`}
                    >
                      {meta.founder}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {catalogTab === 'mezhep-karsilastir' ? (
          <div className="pt-6">
            <MezhepKarsilastirmaView
              initialIssueId={highlightedComparisonIssueId}
              onOpenMesele={onSelectMesele}
              onOpenMeseleInIstisare={onOpenMeseleInIstisare}
              onSaveComparisonNote={onSaveComparisonNote}
            />
          </div>
        ) : catalogTab === 'farkli-alimler' ? (
          <div className="pt-6">
            <FarkliAlimlerView highlightedOpinionId={highlightedScholarOpinionId} />
          </div>
        ) : catalogTab === 'mezhep-ici' ? (
          <div className="pt-6">
            <MezhepIciView
              highlightedId={highlightedIntraId}
              selectedSchools={selectedSchools}
              onResetSchools={handleResetSchools}
            />
          </div>
        ) : catalogTab === 'kavram-haritasi' ? (
          <div className="pt-6">
            <FikhiKavramHaritasi
              mode="full"
              onSelectMesele={onSelectMesele}
              onOpenKaide={onOpenKaide}
            />
          </div>
        ) : (
          <>
        {/* Interactive Domain Filter Controls + Inline Search */}
        <div className="py-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
          {DOMAIN_FILTERS.map((domain) => {
            const active = selectedDomain === domain;
            return (
              <button
                key={domain}
                type="button"
                onClick={() => setSelectedDomain(domain)}
                className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#1C1917] text-white'
                    : 'bg-[#F1EDE4] text-[#57534E] hover:text-[#1C1917] hover:bg-[#E7E0D2]'
                }`}
              >
                <span>{domain}</span>
                <span
                  className={`ml-1.5 font-mono text-[11px] tabular-nums ${
                    active ? 'text-[#D6CEBE]' : 'text-[#78716C]'
                  }`}
                >
                  ({domainCounts[domain]})
                </span>
              </button>
            );
          })}
          </div>

          <div className="relative w-full lg:w-72 shrink-0">
            <Search
              className="w-4 h-4 text-[#78716C] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Mesele, kavram veya kaynak ara..."
              aria-label="Meseleler içinde ara"
              className="w-full bg-white border border-[#D6CEBE] rounded-md pl-9 pr-3 py-2 text-sm text-[#1C1917] placeholder:text-[#A8A29E] focus:outline-2 focus:outline-[#14532D]"
            />
          </div>
        </div>

        {filteredMeseleler.length === 0 ? (
          <div className="py-16 text-center border border-[#E3DDD1] bg-white rounded-md">
            <p className="font-serif text-2xl text-[#1C1917]">Eşleşen mesele bulunamadı</p>
            <p className="mt-2 text-sm text-[#57534E]">
              Farklı bir kavram deneyebilir veya fıkıh babı filtresini sıfırlayabilirsiniz.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedDomain('Tümü');
                handleResetSchools();
                setQuery('');
              }}
              className="mt-5 px-4 py-2 text-xs font-medium text-white bg-[#14532D] rounded-md hover:bg-[#0F3F22] cursor-pointer"
            >
              Filtreyi Sıfırla
            </button>
          </div>
        ) : (
          <div className="space-y-12 mt-2">
            {/* D3.js Interactive Mukayeseli İhtilaf Haritası */}
            <div ref={haritaRef} className="scroll-mt-24">
              <MukayeseliIhtilafHaritasi
                meseleler={filteredMeseleler}
                intraDisputes={
                  selectedDomain === 'Tümü'
                    ? MEZHEP_ICI_IHTILAFLAR
                    : MEZHEP_ICI_IHTILAFLAR.filter((d) => d.domain === selectedDomain)
                }
                activeDomain={selectedDomain}
                selectedSchools={selectedSchools}
                onSelectDomain={setSelectedDomain}
                onFocusSchools={(schools) => {
                  const ordered = MADHHAB_ORDER.filter((m) => schools.includes(m));
                  setSelectedSchools(ordered.length > 0 ? ordered : MADHHAB_ORDER);
                }}
                onSelectMesele={onSelectMesele}
                onOpenMeseleInIstisare={onOpenMeseleInIstisare}
                onOpenIntraDispute={onOpenIntraDispute}
              />
            </div>

            {/* Tier 1: Lead Featured Study */}
            {leadStudy && (
              <div className="bg-white border border-[#E3DDD1] rounded-md p-6 sm:p-9">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#57534E]">
                    <span className="font-mono tabular-nums text-[#14532D] font-medium">
                      {leadStudy.code}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{leadStudy.domain}</span>
                    <span aria-hidden="true">·</span>
                    <span>{leadStudy.consensusStatus}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{leadStudy.readMinutes} dk okuma</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onToggleBookmark(leadStudy.id)}
                    aria-label={
                      bookmarkedIds.includes(leadStudy.id)
                        ? 'Defterden çıkar'
                        : 'Deftere kaydet'
                    }
                    className="p-2 text-[#57534E] hover:text-[#14532D] rounded-md transition-colors cursor-pointer shrink-0"
                  >
                    {bookmarkedIds.includes(leadStudy.id) ? (
                      <BookmarkCheck className="w-4 h-4 text-[#14532D]" />
                    ) : (
                      <Bookmark className="w-4 h-4" />
                    )}
                  </button>
                </div>

                <div className="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  <div className="lg:col-span-6">
                    <button
                      type="button"
                      onClick={() => onSelectMesele(leadStudy)}
                      className="text-left group cursor-pointer"
                    >
                      <h3 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1C1917] group-hover:text-[#14532D] transition-colors leading-tight headline-balance">
                        {leadStudy.title}
                      </h3>
                    </button>
                    <p
                      dir="rtl"
                      lang="ar"
                      className="mt-2 font-serif text-lg text-[#78716C] text-left"
                    >
                      {leadStudy.arabicTitle}
                    </p>
                    <p className="mt-4 text-[15px] text-[#44403C] leading-relaxed">
                      {leadStudy.summary}
                    </p>
                    <div className="mt-6 flex flex-wrap items-center gap-4">
                      <button
                        type="button"
                        onClick={() => onSelectMesele(leadStudy)}
                        className="inline-flex items-center gap-2 text-sm font-semibold text-[#14532D] hover:text-[#0F3F22] cursor-pointer whitespace-nowrap"
                      >
                        <span>Tam Mukayeseyi ve Delilleri Oku</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onOpenMeseleInIstisare(leadStudy)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#1E3A5F] bg-[#1E3A5F]/[0.06] border border-[#1E3A5F]/30 hover:bg-[#1E3A5F] hover:text-white rounded-md transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <Scale className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>İstişare Modu</span>
                      </button>
                    </div>
                  </div>

                  {/* Quick Madhhab Synopsis Table (Filtered by Active Ekol Selection) */}
                  <div className="lg:col-span-6 border-t lg:border-t-0 lg:border-l border-[#EFEAE0] pt-5 lg:pt-0 lg:pl-8">
                    <p className="text-xs font-medium text-[#78716C] mb-3">
                      {isAllSchoolsSelected
                        ? 'Mezheplere Göre Hüküm Özeti'
                        : `Seçili ${selectedSchools.length === 1 ? 'Ekolün' : 'Ekollerin'} Hüküm Özeti`}
                    </p>
                    <dl className="divide-y divide-[#EFEAE0]">
                      {selectedSchools.map((mId) => {
                        const opinion = leadStudy.opinions[mId];
                        return (
                          <div key={mId} className="py-2.5 grid grid-cols-12 gap-3 text-sm">
                            <dt className="col-span-3 font-semibold text-[#1C1917]">
                              {MADHHAB_META[mId].name}
                            </dt>
                            <dd className="col-span-9 text-[#44403C] leading-snug">
                              <span>{opinion.rulingSummary}</span>
                              {selectedSchools.length === 1 && (
                                <>
                                  <span className="mt-2 block text-xs text-[#57534E] leading-relaxed">
                                    {opinion.evidence}
                                  </span>
                                  <span className="mt-1.5 block font-serif italic text-xs text-[#78716C]">
                                    Kaynak: {opinion.classicalSource}
                                  </span>
                                </>
                              )}
                            </dd>
                          </div>
                        );
                      })}
                    </dl>
                  </div>
                </div>
              </div>
            )}

            {/* Tier 2: Secondary Comparative Studies (2-Column Editorial Grid) */}
            {secondaryStudies.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {secondaryStudies.map((mesele) => {
                  const saved = bookmarkedIds.includes(mesele.id);
                  return (
                    <article
                      key={mesele.id}
                      className="bg-white border border-[#E3DDD1] rounded-md p-6 flex flex-col justify-between hover:border-[#C5BBA8] transition-colors"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#57534E]">
                            <span className="font-mono tabular-nums text-[#14532D] font-medium">
                              {mesele.code}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>{mesele.domain}</span>
                            <span aria-hidden="true">·</span>
                            <span>{mesele.consensusStatus}</span>
                          </div>
                          <button
                            type="button"
                            onClick={() => onToggleBookmark(mesele.id)}
                            aria-label={saved ? 'Defterden çıkar' : 'Deftere kaydet'}
                            className="p-1.5 -mt-1 -mr-1 text-[#78716C] hover:text-[#14532D] cursor-pointer"
                          >
                            {saved ? (
                              <BookmarkCheck className="w-4 h-4 text-[#14532D]" />
                            ) : (
                              <Bookmark className="w-4 h-4" />
                            )}
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => onSelectMesele(mesele)}
                          className="mt-3 text-left group block cursor-pointer"
                        >
                          <h3 className="font-serif text-2xl font-semibold text-[#1C1917] group-hover:text-[#14532D] transition-colors leading-snug">
                            {mesele.title}
                          </h3>
                        </button>

                        <p className="mt-2.5 text-sm text-[#44403C] leading-relaxed">
                          {mesele.summary}
                        </p>
                      </div>

                      {!isAllSchoolsSelected ? (
                        <div className="mt-5 pt-4 border-t border-[#EFEAE0] space-y-2.5">
                          {selectedSchools.map((mId) => (
                            <div key={mId} className="text-xs text-[#44403C] leading-relaxed">
                              <span className="font-semibold text-[#1C1917]">
                                {MADHHAB_META[mId].name}:{' '}
                              </span>
                              <span>{mesele.opinions[mId].rulingSummary}</span>
                              {selectedSchools.length === 1 && (
                                <span className="mt-1 block font-serif italic text-[11px] text-[#78716C]">
                                  {mesele.opinions[mId].classicalSource}
                                </span>
                              )}
                            </div>
                          ))}
                          <div className="pt-1 flex items-center justify-end gap-3">
                            <button
                              type="button"
                              onClick={() => onOpenMeseleInIstisare(mesele)}
                              className="inline-flex items-center gap-1 text-xs font-medium text-[#1E3A5F] hover:text-[#14532D] whitespace-nowrap shrink-0 cursor-pointer"
                            >
                              <Scale className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>İstişare</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => onSelectMesele(mesele)}
                              className="inline-flex items-center gap-1 text-xs font-semibold text-[#14532D] hover:text-[#0F3F22] whitespace-nowrap shrink-0 cursor-pointer"
                            >
                              <span>İncele</span>
                              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div className="mt-5 pt-4 border-t border-[#EFEAE0] flex items-center justify-between gap-3 text-xs text-[#57534E]">
                          <span className="truncate">
                            Hanefî: {mesele.opinions.hanefi.rulingSummary}
                          </span>
                          <div className="flex items-center gap-3 shrink-0">
                            <button
                              type="button"
                              onClick={() => onOpenMeseleInIstisare(mesele)}
                              className="inline-flex items-center gap-1 font-medium text-[#1E3A5F] hover:text-[#14532D] whitespace-nowrap shrink-0 cursor-pointer"
                            >
                              <Scale className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>İstişare</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => onSelectMesele(mesele)}
                              className="inline-flex items-center gap-1 font-semibold text-[#14532D] hover:text-[#0F3F22] whitespace-nowrap shrink-0 cursor-pointer"
                            >
                              <span>İncele</span>
                              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                            </button>
                          </div>
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>
            )}

            {/* Tier 3: Archival Index Ledger */}
            {archiveLedger.length > 0 && (
              <div className="pt-2">
                <div className="pb-3 border-b border-[#D6CEBE] flex items-baseline justify-between">
                  <h3 className="font-serif text-2xl font-semibold text-[#1C1917]">
                    Diğer Arşiv Dosyaları
                  </h3>
                  <span className="text-xs font-mono text-[#78716C] tabular-nums">
                    {archiveLedger.length} dosya
                  </span>
                </div>

                <div className="divide-y divide-[#E3DDD1]">
                  {archiveLedger.map((mesele) => {
                    const saved = bookmarkedIds.includes(mesele.id);
                    return (
                      <div
                        key={mesele.id}
                        className="py-5 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-baseline group"
                      >
                        <div className="md:col-span-2 flex items-center gap-2 text-xs text-[#57534E]">
                          <span className="font-mono tabular-nums text-[#14532D] font-medium">
                            {mesele.code}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{mesele.domain}</span>
                        </div>

                        <div className="md:col-span-7">
                          <button
                            type="button"
                            onClick={() => onSelectMesele(mesele)}
                            className="text-left cursor-pointer"
                          >
                            <h4 className="font-serif text-xl font-semibold text-[#1C1917] group-hover:text-[#14532D] transition-colors">
                              {mesele.title}
                            </h4>
                            <p className="mt-1 text-sm text-[#57534E] leading-relaxed">
                              {mesele.summary}
                            </p>
                            {!isAllSchoolsSelected && (
                              <div className="mt-2 space-y-1">
                                {selectedSchools.map((mId) => (
                                  <p key={mId} className="text-xs text-[#44403C] leading-snug">
                                    <span className="font-semibold text-[#14532D]">
                                      {MADHHAB_META[mId].name}:{' '}
                                    </span>
                                    {mesele.opinions[mId].rulingSummary}
                                  </p>
                                ))}
                              </div>
                            )}
                          </button>
                        </div>

                        <div className="md:col-span-3 flex items-center md:justify-end gap-4 text-xs text-[#57534E]">
                          <span className="tabular-nums">{mesele.readMinutes} dk</span>
                          <button
                            type="button"
                            onClick={() => onToggleBookmark(mesele.id)}
                            aria-label={saved ? 'Defterden çıkar' : 'Deftere kaydet'}
                            className="p-1.5 text-[#78716C] hover:text-[#14532D] cursor-pointer"
                          >
                            {saved ? (
                              <BookmarkCheck className="w-4 h-4 text-[#14532D]" />
                            ) : (
                              <Bookmark className="w-4 h-4" />
                            )}
                          </button>
                          <button
                            type="button"
                            onClick={() => onOpenMeseleInIstisare(mesele)}
                            className="inline-flex items-center gap-1 font-medium text-[#1E3A5F] hover:text-[#14532D] whitespace-nowrap cursor-pointer"
                          >
                            <Scale className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>İstişare</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => onSelectMesele(mesele)}
                            className="inline-flex items-center gap-1 font-semibold text-[#14532D] hover:text-[#0F3F22] whitespace-nowrap cursor-pointer"
                          >
                            <span>Aç</span>
                            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}
          </>
        )}
      </section>
    </div>
  );
}
