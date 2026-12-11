import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeftRight,
  ArrowRight,
  Check,
  NotebookPen,
  Scale,
  Search,
} from 'lucide-react';
import { FIQH_MESELELER } from '../data/meseleler';
import {
  EXTENDED_MADHHAB_META,
  EXTENDED_MADHHAB_ORDER,
  FOUR_SUNNI_IDS,
  MULTI_SCHOOL_ISSUES,
  type ExtendedMadhhabId,
} from '../data/mezhepKarsilastirma';
import {
  USUL_SIMILARITY_AXES,
  computePairwiseSimilarityMatrix,
  getPairwiseIssueBreakdown,
  pairKey,
  type UsulAxisStance,
} from '../data/mukayeseliFikihEngine';
import type { FiqhDomain, FiqhMesele } from '../types/fiqh';
import { GlossaryText } from './GlossaryText';
import { MezhepKarsilastirmaView } from './MezhepKarsilastirmaView';

export type MukayeseSubTab = 'inceleme' | 'matris' | 'usul' | 'coklu-matris';

interface MukayeseliFikihViewProps {
  initialSubTab?: MukayeseSubTab | null;
  initialIssueId?: string | null;
  onOpenMesele: (mesele: FiqhMesele) => void;
  onOpenMeseleInIstisare: (mesele: FiqhMesele) => void;
  onSaveComparisonNote?: (
    title: string,
    domain: FiqhDomain | 'Genel Not',
    citationRef: string,
    content: string,
  ) => void;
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

const USUL_CATEGORIES: ('Tümü' | 'Kaynak ve Delil' | 'İstinbat Metodu' | 'Hüküm ve Uygulama')[] = [
  'Tümü',
  'Kaynak ve Delil',
  'İstinbat Metodu',
  'Hüküm ve Uygulama',
];

function stanceTextColor(level: UsulAxisStance): string {
  switch (level) {
    case 'Aslî Hüccet':
      return 'text-[#14532D]';
    case 'Geniş Kabul':
      return 'text-[#1E3A5F]';
    case 'Şartlı / Sınırlı':
      return 'text-[#854D0E]';
    case 'Farklı Tasnif / Red':
      return 'text-[#9A3412]';
  }
}

function matrixCellBg(percent: number, isSelf: boolean, isSelected: boolean): string {
  if (isSelf) return 'bg-[#F1EDE4]/80 text-[#78716C]';
  if (isSelected) return 'bg-[#1C1917] text-white';
  if (percent >= 65) return 'bg-[#14532D]/[0.09] text-[#14532D] hover:bg-[#14532D]/[0.16]';
  if (percent >= 42) return 'bg-[#854D0E]/[0.08] text-[#78350F] hover:bg-[#854D0E]/[0.15]';
  return 'bg-[#9A3412]/[0.09] text-[#9A3412] hover:bg-[#9A3412]/[0.16]';
}

export function MukayeseliFikihView({
  initialSubTab,
  initialIssueId,
  onOpenMesele,
  onOpenMeseleInIstisare,
  onSaveComparisonNote,
}: MukayeseliFikihViewProps) {
  const [subTab, setSubTab] = useState<MukayeseSubTab>(initialSubTab ?? 'inceleme');
  const [focusedIssueId, setFocusedIssueId] = useState<string | null>(initialIssueId ?? null);

  // --- Tab 02: Pairwise Proximity Matrix State ---
  const [matrixDataset, setMatrixDataset] = useState<'four-200' | 'eight-21'>('four-200');
  const [matrixDomain, setMatrixDomain] = useState<'Tümü' | FiqhDomain>('Tümü');
  const [pairA, setPairA] = useState<ExtendedMadhhabId>('hanefi');
  const [pairB, setPairB] = useState<ExtendedMadhhabId>('safii');
  const [relationFilter, setRelationFilter] = useState<'Tümü' | 'benzer' | 'kismi' | 'ayri'>('Tümü');
  const [pairQuery, setPairQuery] = useState('');
  const [savedPairNote, setSavedPairNote] = useState(false);

  // --- Tab 03: Usûl & Metodoloji Axes State ---
  const [usulCategory, setUsulCategory] = useState<
    'Tümü' | 'Kaynak ve Delil' | 'İstinbat Metodu' | 'Hüküm ve Uygulama'
  >('Tümü');
  const [usulScope, setUsulScope] = useState<'four' | 'eight'>('four');
  const [expandedAxisId, setExpandedAxisId] = useState<string>(USUL_SIMILARITY_AXES[0].id);

  useEffect(() => {
    if (initialSubTab) {
      setSubTab(initialSubTab);
    }
  }, [initialSubTab]);

  useEffect(() => {
    if (initialIssueId) {
      setFocusedIssueId(initialIssueId);
      setSubTab('inceleme');
    }
  }, [initialIssueId]);

  // Keep pairA / pairB valid when switching between 4-school and 8-school matrix
  useEffect(() => {
    if (matrixDataset === 'four-200') {
      if (!FOUR_SUNNI_IDS.includes(pairA)) setPairA('hanefi');
      if (!FOUR_SUNNI_IDS.includes(pairB) || pairB === pairA) setPairB('safii');
    }
  }, [matrixDataset, pairA, pairB]);

  const meseleById = useMemo(() => {
    const map = new Map<string, FiqhMesele>();
    for (const m of FIQH_MESELELER) map.set(m.id, m);
    return map;
  }, []);

  const proximityMatrix = useMemo(
    () => computePairwiseSimilarityMatrix(matrixDataset, matrixDomain),
    [matrixDataset, matrixDomain],
  );

  const activePairCell = useMemo(() => {
    return proximityMatrix.cells[pairKey(pairA, pairB)] ?? null;
  }, [proximityMatrix, pairA, pairB]);

  const pairBreakdown = useMemo(() => {
    return getPairwiseIssueBreakdown(matrixDataset, matrixDomain, pairA, pairB);
  }, [matrixDataset, matrixDomain, pairA, pairB]);

  const filteredPairBreakdown = useMemo(() => {
    const q = pairQuery.trim().toLocaleLowerCase('tr');
    return pairBreakdown.filter((item) => {
      if (relationFilter !== 'Tümü' && item.relation !== relationFilter) return false;
      if (!q) return true;
      return (
        item.title.toLocaleLowerCase('tr').includes(q) ||
        item.code.toLocaleLowerCase('tr').includes(q) ||
        item.rulingA.toLocaleLowerCase('tr').includes(q) ||
        item.rulingB.toLocaleLowerCase('tr').includes(q)
      );
    });
  }, [pairBreakdown, relationFilter, pairQuery]);

  const filteredUsulAxes = useMemo(() => {
    return USUL_SIMILARITY_AXES.filter(
      (axis) => usulCategory === 'Tümü' || axis.category === usulCategory,
    );
  }, [usulCategory]);

  const usulSchools: ExtendedMadhhabId[] =
    usulScope === 'four' ? FOUR_SUNNI_IDS : EXTENDED_MADHHAB_ORDER;

  const handleJumpToEightSchoolIssue = (issueId: string) => {
    setFocusedIssueId(issueId);
    setSubTab('inceleme');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSavePairSummary = () => {
    if (!onSaveComparisonNote || !activePairCell) return;
    const nameA = EXTENDED_MADHHAB_META[pairA].name;
    const nameB = EXTENDED_MADHHAB_META[pairB].name;
    const similarSamples = pairBreakdown
      .filter((i) => i.relation === 'benzer')
      .slice(0, 5)
      .map((i) => `- ${i.code} ${i.title}`)
      .join('\n');
    const divergentSamples = pairBreakdown
      .filter((i) => i.relation === 'ayri')
      .slice(0, 5)
      .map((i) => `- ${i.code} ${i.title} (${EXTENDED_MADHHAB_META[pairA].shortName}: ${i.verdictA} / ${EXTENDED_MADHHAB_META[pairB].shortName}: ${i.verdictB})`)
      .join('\n');

    const content = [
      `${nameA} ↔ ${nameB} Mukayeseli Benzerlik ve Ayrışma Özeti`,
      `Veri Kümesi: ${matrixDataset === 'four-200' ? 'Dört Mezhep · 200 Mesele' : '8 Ekol · 21 Derin Mesele'} · Alan: ${matrixDomain}`,
      `Yakınlık Oranı: %${activePairCell.similarityPercent} (${activePairCell.similarCount} benzer, ${activePairCell.partialCount} kısmi nüans, ${activePairCell.divergentCount} ayrışma / toplam ${activePairCell.totalIssues} mesele)`,
      '',
      'Öne Çıkan Benzerlikler (Ortak Hükümler):',
      similarSamples || '- Kayıt yok',
      '',
      'Öne Çıkan Ayrıldıkları Noktalar (İhtilâflı Meseleler):',
      divergentSamples || '- Kayıt yok',
    ].join('\n');

    onSaveComparisonNote(
      `${EXTENDED_MADHHAB_META[pairA].shortName} ↔ ${EXTENDED_MADHHAB_META[pairB].shortName} Benzerlik ve Ayrışma Analizi`,
      matrixDomain === 'Tümü' ? 'Genel Not' : matrixDomain,
      `Mukayeseli Fıkıh · ${matrixDataset === 'four-200' ? '200 Mesele' : '8 Ekol'}`,
      content,
    );
    setSavedPairNote(true);
    setTimeout(() => setSavedPairNote(false), 2000);
  };

  return (
    <div className="pb-20">
      {/* Editorial Header */}
      <section className="max-w-[1240px] mx-auto px-5 sm:px-8 pt-10 sm:pt-12 pb-8">
        <p className="text-xs font-medium text-[#14532D] tracking-wide">
          İlm-i Hilâf ve Mukayeseli İslam Hukuku · Benzerlikler ve Ayrışma Eksenleri
        </p>

        <div className="mt-3 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl">
            <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#1C1917] leading-[1.08] tracking-tight headline-balance">
              Mukayeseli Fıkıh Modülü
            </h1>
            <p className="mt-4 text-base text-[#44403C] leading-[1.72]">
              Dört Sünnî Mezhep (Hanefî, Şâfiî, Mâlikî, Hanbelî) başta olmak üzere Zâhirî,
              Ca’ferî, Zeydî ve İbâzî ekollerinin ortak ittifak zeminlerini, hüküm yakınlık
              oranlarını, usûlî ayrışma sebeplerini (esbâbü’l-ihtilâf) ve delil farklılıklarını
              karşılaştırmalı olarak inceleyin.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0 text-xs text-[#57534E]">
            <span>Hanefî</span>
            <span aria-hidden="true">·</span>
            <span>Şâfiî</span>
            <span aria-hidden="true">·</span>
            <span>Mâlikî</span>
            <span aria-hidden="true">·</span>
            <span>Hanbelî</span>
            <span aria-hidden="true">/</span>
            <span className="text-[#1E3A5F] font-medium">Zâhirî · Ca’ferî · Zeydî · İbâzî</span>
          </div>
        </div>

        {/* 4-Column Operational Summary Strip */}
        <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 border-y border-[#E3DDD1] divide-y lg:divide-y-0 lg:divide-x divide-[#E3DDD1]">
          <button
            type="button"
            onClick={() => setSubTab('inceleme')}
            className="text-left py-4 pr-4 lg:px-5 first:lg:pl-0 hover:bg-[#F1EDE4]/60 transition-colors cursor-pointer"
          >
            <span className="block font-mono text-2xl font-medium text-[#1C1917] tabular-nums">
              4 + 4
            </span>
            <span className="mt-1 block text-xs text-[#57534E]">
              Dört Sünnî Mezhep + 4 Mukayeseli Ekol
            </span>
          </button>

          <button
            type="button"
            onClick={() => setSubTab('matris')}
            className="text-left py-4 pl-4 lg:px-5 hover:bg-[#F1EDE4]/60 transition-colors cursor-pointer"
          >
            <span className="block font-mono text-2xl font-medium text-[#1C1917] tabular-nums">
              {FIQH_MESELELER.length}
            </span>
            <span className="mt-1 block text-xs text-[#57534E]">
              Dört Mezhep Benzerlik &amp; Yakınlık Analizi
            </span>
          </button>

          <button
            type="button"
            onClick={() => setSubTab('usul')}
            className="text-left py-4 pr-4 lg:px-5 hover:bg-[#F1EDE4]/60 transition-colors cursor-pointer"
          >
            <span className="block font-mono text-2xl font-medium text-[#1C1917] tabular-nums">
              {USUL_SIMILARITY_AXES.length}
            </span>
            <span className="mt-1 block text-xs text-[#57534E]">
              Temel Usûl ve Esbâbü’l-İhtilâf Ekseni
            </span>
          </button>

          <button
            type="button"
            onClick={() => setSubTab('inceleme')}
            className="text-left py-4 pl-4 lg:px-5 last:lg:pr-0 hover:bg-[#F1EDE4]/60 transition-colors cursor-pointer"
          >
            <span className="block font-mono text-2xl font-medium text-[#1C1917] tabular-nums">
              {MULTI_SCHOOL_ISSUES.length}
            </span>
            <span className="mt-1 block text-xs text-[#57534E]">
              8 Ekol Derin Mukayese &amp; İkili Kıyas
            </span>
          </button>
        </div>

        {/* 4 Module Sub-Tabs */}
        <div
          role="tablist"
          aria-label="Mukayeseli fıkıh modülü sekmeleri"
          className="mt-7 flex items-center gap-1.5 overflow-x-auto pb-1 border-b border-[#E3DDD1]"
        >
          {(
            [
              {
                id: 'inceleme',
                label: '01. Benzerlik & Ayrışma (8 Ekol)',
              },
              {
                id: 'matris',
                label: '02. Yakınlık Matrisi ve İkili Döküm',
              },
              {
                id: 'usul',
                label: '03. Usûl & Metodoloji Mukayesesi',
              },
              {
                id: 'coklu-matris',
                label: `04. ${FIQH_MESELELER.length} Mesele · Dört Mezhep Matrisi`,
              },
            ] as { id: MukayeseSubTab; label: string }[]
          ).map((tab) => {
            const active = subTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSubTab(tab.id)}
                className={`relative px-4 py-3 text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  active
                    ? 'text-[#1C1917] font-semibold'
                    : 'text-[#57534E] hover:text-[#1C1917]'
                }`}
              >
                {tab.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 bottom-0 h-[2px] bg-[#14532D] transition-opacity ${
                    active ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </button>
            );
          })}
        </div>
      </section>

      {/* Main Content Container */}
      <section className="max-w-[1240px] mx-auto px-5 sm:px-8">
        {/* ================================================================= */}
        {/* TAB 01: 8-SCHOOL SIMILARITY & DIVERGENCE WORKBENCH                */}
        {/* ================================================================= */}
        {subTab === 'inceleme' && (
          <MezhepKarsilastirmaView
            initialIssueId={focusedIssueId}
            controlledMode="eight-schools"
            hideModeHeader
            onOpenMesele={onOpenMesele}
            onOpenMeseleInIstisare={onOpenMeseleInIstisare}
            onSaveComparisonNote={onSaveComparisonNote}
          />
        )}

        {/* ================================================================= */}
        {/* TAB 02: PAIRWISE PROXIMITY MATRIX & SIMILARITY/DIFFERENCE LEDGER  */}
        {/* ================================================================= */}
        {subTab === 'matris' && (
          <div className="space-y-6">
            {/* Controls Bar */}
            <div className="bg-white border border-[#E3DDD1] rounded-md p-5 space-y-4">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div>
                  <h2 className="font-serif text-2xl font-semibold text-[#1C1917]">
                    Mezhepler Arası Benzerlik ve Yakınlık Matrisi
                  </h2>
                  <p className="mt-1 text-sm text-[#57534E]">
                    İki mezhebin kesişim hücresine tıklayarak hangi meselelerde benzer hükümde
                    buluştuğunu, hangi meselelerde ayrıştığını anında listeleyin.
                  </p>
                </div>

                <div
                  role="tablist"
                  aria-label="Yakınlık matrisi veri kümesi"
                  className="inline-flex items-center p-1 bg-[#F1EDE4] border border-[#E3DDD1] rounded-md self-start lg:self-auto shrink-0"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={matrixDataset === 'four-200'}
                    onClick={() => setMatrixDataset('four-200')}
                    className={`px-3.5 py-2 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      matrixDataset === 'four-200'
                        ? 'bg-white text-[#1C1917] shadow-xs'
                        : 'text-[#57534E] hover:text-[#1C1917]'
                    }`}
                  >
                    Dört Mezhep · {FIQH_MESELELER.length} Mesele
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={matrixDataset === 'eight-21'}
                    onClick={() => setMatrixDataset('eight-21')}
                    className={`px-3.5 py-2 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      matrixDataset === 'eight-21'
                        ? 'bg-white text-[#1C1917] shadow-xs'
                        : 'text-[#57534E] hover:text-[#1C1917]'
                    }`}
                  >
                    8 Ekol · {MULTI_SCHOOL_ISSUES.length} Derin Mesele
                  </button>
                </div>
              </div>

              {/* Domain Filters */}
              <div className="pt-3 border-t border-[#EFEAE0] flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
                  {DOMAIN_FILTERS.map((domain) => {
                    const active = matrixDomain === domain;
                    return (
                      <button
                        key={domain}
                        type="button"
                        onClick={() => setMatrixDomain(domain)}
                        className={`px-3 py-1.5 text-xs font-medium rounded-md whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#1C1917] text-white'
                            : 'bg-[#F1EDE4] text-[#57534E] hover:text-[#1C1917] hover:bg-[#E7E0D2]'
                        }`}
                      >
                        {domain}
                      </button>
                    );
                  })}
                </div>

                <span className="text-xs text-[#57534E] font-mono tabular-nums shrink-0">
                  İncelenen kapsam: {proximityMatrix.totalIssues} mesele
                </span>
              </div>

              {/* Key Insights Bar (Closest vs Most Divergent Pair) */}
              {proximityMatrix.closestPair && proximityMatrix.mostDivergentPair && (
                <div className="pt-3.5 border-t border-[#EFEAE0] grid grid-cols-1 md:grid-cols-2 gap-4">
                  <button
                    type="button"
                    onClick={() => {
                      setPairA(proximityMatrix.closestPair!.schoolA);
                      setPairB(proximityMatrix.closestPair!.schoolB);
                    }}
                    className="text-left p-3.5 bg-[#F9F7F2] border border-[#E3DDD1] hover:border-[#14532D] rounded-md transition-colors cursor-pointer"
                  >
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#14532D]">
                      En Yüksek Benzerlik Çifti
                    </span>
                    <div className="mt-1 flex items-baseline justify-between gap-3">
                      <span className="font-serif text-lg font-semibold text-[#1C1917]">
                        {EXTENDED_MADHHAB_META[proximityMatrix.closestPair.schoolA].shortName} ↔{' '}
                        {EXTENDED_MADHHAB_META[proximityMatrix.closestPair.schoolB].shortName}
                      </span>
                      <span className="font-mono text-sm font-semibold text-[#14532D] tabular-nums">
                        %{proximityMatrix.closestPair.similarityPercent}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-[#57534E] tabular-nums">
                      {proximityMatrix.closestPair.similarCount} ortak hüküm ·{' '}
                      {proximityMatrix.closestPair.partialCount} derece nüansı ·{' '}
                      {proximityMatrix.closestPair.divergentCount} ayrışma
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setPairA(proximityMatrix.mostDivergentPair!.schoolA);
                      setPairB(proximityMatrix.mostDivergentPair!.schoolB);
                    }}
                    className="text-left p-3.5 bg-[#F9F7F2] border border-[#E3DDD1] hover:border-[#9A3412] rounded-md transition-colors cursor-pointer"
                  >
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#9A3412]">
                      En Belirgin Ayrışma Çifti
                    </span>
                    <div className="mt-1 flex items-baseline justify-between gap-3">
                      <span className="font-serif text-lg font-semibold text-[#1C1917]">
                        {EXTENDED_MADHHAB_META[proximityMatrix.mostDivergentPair.schoolA].shortName}{' '}
                        ↔{' '}
                        {EXTENDED_MADHHAB_META[proximityMatrix.mostDivergentPair.schoolB].shortName}
                      </span>
                      <span className="font-mono text-sm font-semibold text-[#9A3412] tabular-nums">
                        %{proximityMatrix.mostDivergentPair.similarityPercent}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-[#57534E] tabular-nums">
                      {proximityMatrix.mostDivergentPair.similarCount} ortak hüküm ·{' '}
                      {proximityMatrix.mostDivergentPair.partialCount} derece nüansı ·{' '}
                      {proximityMatrix.mostDivergentPair.divergentCount} ayrışma
                    </p>
                  </button>
                </div>
              )}
            </div>

            {/* Interactive Pairwise Proximity Grid */}
            <div className="bg-white border border-[#E3DDD1] rounded-md overflow-hidden">
              <div className="px-5 py-3.5 bg-[#F9F7F2] border-b border-[#E3DDD1] flex flex-wrap items-center justify-between gap-2 text-xs text-[#57534E]">
                <span className="font-medium text-[#1C1917]">
                  Çapraz Yakınlık Tablosu (Hücreye tıklayarak ikili dökümü açın)
                </span>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                  <span className="text-[#14532D] font-medium">≥%65 Yüksek Yakınlık</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#78350F] font-medium">%42–64 Orta Yakınlık</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#9A3412] font-medium">&lt;%42 Belirgin Ayrışma</span>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[620px]">
                  <thead>
                    <tr className="bg-[#F1EDE4]/70 border-b border-[#D6CEBE]">
                      <th
                        scope="col"
                        className="sticky left-0 z-10 bg-[#F1EDE4] px-4 py-3 text-xs font-semibold text-[#1C1917] border-r border-[#E3DDD1] w-36"
                      >
                        Mezhep / Ekol
                      </th>
                      {proximityMatrix.schools.map((colId) => (
                        <th
                          key={colId}
                          scope="col"
                          className="px-3 py-3 text-center text-xs font-semibold text-[#1C1917] border-r last:border-r-0 border-[#E3DDD1]"
                        >
                          <span className="font-serif text-base block">
                            {EXTENDED_MADHHAB_META[colId].shortName}
                          </span>
                          <span className="text-[10px] font-normal text-[#78716C]">
                            {EXTENDED_MADHHAB_META[colId].era}
                          </span>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E3DDD1]">
                    {proximityMatrix.schools.map((rowId) => (
                      <tr key={rowId}>
                        <th
                          scope="row"
                          className="sticky left-0 z-10 bg-white px-4 py-3.5 text-sm font-serif font-semibold text-[#1C1917] border-r border-[#E3DDD1] whitespace-nowrap"
                        >
                          {EXTENDED_MADHHAB_META[rowId].shortName}
                        </th>
                        {proximityMatrix.schools.map((colId) => {
                          const cell = proximityMatrix.cells[pairKey(rowId, colId)];
                          const isSelf = rowId === colId;
                          const isSelected =
                            !isSelf &&
                            ((pairA === rowId && pairB === colId) ||
                              (pairA === colId && pairB === rowId));
                          return (
                            <td
                              key={colId}
                              className="p-1.5 border-r last:border-r-0 border-[#E3DDD1] text-center align-middle"
                            >
                              {isSelf ? (
                                <div className="py-3 px-2 rounded bg-[#F1EDE4]/60 text-xs font-mono text-[#A8A29E] tabular-nums">
                                  —
                                </div>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() => {
                                    setPairA(rowId);
                                    setPairB(colId);
                                  }}
                                  aria-pressed={isSelected}
                                  className={`w-full py-2.5 px-2 rounded transition-colors cursor-pointer ${matrixCellBg(
                                    cell.similarityPercent,
                                    false,
                                    isSelected,
                                  )}`}
                                >
                                  <span className="block font-mono text-sm font-semibold tabular-nums">
                                    %{cell.similarityPercent}
                                  </span>
                                  <span
                                    className={`block text-[10px] font-mono tabular-nums mt-0.5 ${
                                      isSelected ? 'text-[#D6CEBE]' : 'opacity-80'
                                    }`}
                                  >
                                    {cell.similarCount}/{cell.totalIssues} ortak
                                  </span>
                                </button>
                              )}
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Selected Pair Breakdown Ledger */}
            {activePairCell && (
              <div className="bg-white border border-[#E3DDD1] rounded-md p-5 sm:p-6 space-y-5">
                <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 pb-4 border-b border-[#EFEAE0]">
                  <div>
                    <p className="text-xs font-medium text-[#14532D]">
                      Seçili İkili İnceleme · {activePairCell.proximityLabel}
                    </p>
                    <h3 className="mt-1 font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917]">
                      {EXTENDED_MADHHAB_META[pairA].name} ↔ {EXTENDED_MADHHAB_META[pairB].name}
                    </h3>
                    <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#44403C] font-mono tabular-nums">
                      <span className="text-[#14532D] font-semibold">
                        Benzer / Ortak: {activePairCell.similarCount}
                      </span>
                      <span aria-hidden="true" className="text-[#D6CEBE]">
                        ·
                      </span>
                      <span className="text-[#854D0E] font-semibold">
                        Derece / Şart Nüansı: {activePairCell.partialCount}
                      </span>
                      <span aria-hidden="true" className="text-[#D6CEBE]">
                        ·
                      </span>
                      <span className="text-[#9A3412] font-semibold">
                        Belirgin Ayrışma: {activePairCell.divergentCount}
                      </span>
                      <span aria-hidden="true" className="text-[#D6CEBE]">
                        ·
                      </span>
                      <span>Yakınlık Endeksi: %{activePairCell.similarityPercent}</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        setPairA(pairB);
                        setPairB(pairA);
                      }}
                      className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#44403C] bg-[#F9F7F2] border border-[#D6CEBE] hover:border-[#14532D] rounded-md whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <ArrowLeftRight className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Yön Değiştir</span>
                    </button>
                    {onSaveComparisonNote && (
                      <button
                        type="button"
                        onClick={handleSavePairSummary}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-white bg-[#14532D] hover:bg-[#0F3F22] rounded-md whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        {savedPairNote ? (
                          <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        ) : (
                          <NotebookPen className="w-3.5 h-3.5" aria-hidden="true" />
                        )}
                        <span>{savedPairNote ? 'Deftere Kaydedildi' : 'Özeti Defterime Kaydet'}</span>
                      </button>
                    )}
                  </div>
                </div>

                {/* Filter + Search on Pair Breakdown */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                  <div
                    role="tablist"
                    aria-label="İkili mesele ilişkisi filtresi"
                    className="inline-flex items-center p-1 bg-[#F1EDE4] border border-[#E3DDD1] rounded-md self-start overflow-x-auto max-w-full"
                  >
                    {(
                      [
                        { id: 'Tümü', label: `Tümü (${pairBreakdown.length})` },
                        {
                          id: 'benzer',
                          label: `Benzerlikler (${activePairCell.similarCount})`,
                        },
                        {
                          id: 'kismi',
                          label: `Nüanslar (${activePairCell.partialCount})`,
                        },
                        {
                          id: 'ayri',
                          label: `Ayrıldıkları (${activePairCell.divergentCount})`,
                        },
                      ] as const
                    ).map((f) => {
                      const active = relationFilter === f.id;
                      return (
                        <button
                          key={f.id}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          onClick={() => setRelationFilter(f.id)}
                          className={`px-3 py-1.5 text-xs font-medium rounded whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                            active
                              ? 'bg-white text-[#1C1917] shadow-xs'
                              : 'text-[#57534E] hover:text-[#1C1917]'
                          }`}
                        >
                          {f.label}
                        </button>
                      );
                    })}
                  </div>

                  <div className="relative w-full md:w-72 shrink-0">
                    <Search
                      className="w-3.5 h-3.5 text-[#78716C] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                      aria-hidden="true"
                    />
                    <input
                      type="search"
                      value={pairQuery}
                      onChange={(e) => setPairQuery(e.target.value)}
                      placeholder="Bu ikili içinde mesele ara..."
                      aria-label="İkili döküm içinde ara"
                      className="w-full bg-[#F9F7F2] border border-[#D6CEBE] rounded-md pl-8 pr-3 py-1.5 text-xs text-[#1C1917] placeholder:text-[#A8A29E] focus:outline-2 focus:outline-[#14532D]"
                    />
                  </div>
                </div>

                {/* Issue-by-Issue Pair Comparison List */}
                {filteredPairBreakdown.length === 0 ? (
                  <div className="py-10 text-center text-sm text-[#57534E] border-t border-[#EFEAE0]">
                    Seçili filtreye uyan mesele bulunamadı.
                  </div>
                ) : (
                  <div className="divide-y divide-[#E3DDD1] border-t border-[#E3DDD1]">
                    {filteredPairBreakdown.slice(0, 40).map((item) => {
                      const linked = item.linkedMeseleId
                        ? meseleById.get(item.linkedMeseleId) ?? null
                        : null;
                      const relColor =
                        item.relation === 'benzer'
                          ? 'text-[#14532D]'
                          : item.relation === 'kismi'
                            ? 'text-[#854D0E]'
                            : 'text-[#9A3412]';
                      return (
                        <article key={item.id} className="py-4 space-y-3">
                          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                            <div>
                              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#57534E]">
                                <span className="font-mono tabular-nums font-medium text-[#14532D]">
                                  {item.code}
                                </span>
                                <span aria-hidden="true">·</span>
                                <span>{item.domain}</span>
                                <span aria-hidden="true">·</span>
                                <span className={`font-semibold ${relColor}`}>
                                  {item.relationLabel}
                                </span>
                              </div>
                              <h4 className="mt-1 font-serif text-lg font-semibold text-[#1C1917]">
                                {item.title}
                              </h4>
                            </div>

                            <div className="flex items-center gap-3 shrink-0 text-xs">
                              {matrixDataset === 'eight-21' && (
                                <button
                                  type="button"
                                  onClick={() => handleJumpToEightSchoolIssue(item.id)}
                                  className="inline-flex items-center gap-1 font-medium text-[#1E3A5F] hover:text-[#14532D] cursor-pointer whitespace-nowrap"
                                >
                                  <span>8 Ekolde İncele</span>
                                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                                </button>
                              )}
                              {linked && (
                                <>
                                  <button
                                    type="button"
                                    onClick={() => onOpenMesele(linked)}
                                    className="inline-flex items-center gap-1 font-semibold text-[#14532D] hover:text-[#0F3F22] cursor-pointer whitespace-nowrap"
                                  >
                                    <span>Mesele Detayı</span>
                                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => onOpenMeseleInIstisare(linked)}
                                    className="inline-flex items-center gap-1 font-medium text-[#1E3A5F] hover:text-[#14532D] cursor-pointer whitespace-nowrap"
                                  >
                                    <Scale className="w-3.5 h-3.5" aria-hidden="true" />
                                    <span>İstişare</span>
                                  </button>
                                </>
                              )}
                            </div>
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
                            <div className="p-3.5 bg-[#F9F7F2] border border-[#EFEAE0] rounded-md">
                              <div className="flex items-baseline justify-between gap-2 text-xs">
                                <span className="font-semibold text-[#1C1917]">
                                  {EXTENDED_MADHHAB_META[pairA].name}
                                </span>
                                <span className="text-[11px] text-[#57534E]">{item.verdictA}</span>
                              </div>
                              <p className="mt-1.5 text-xs sm:text-[13px] text-[#44403C] leading-relaxed">
                                {item.rulingA}
                              </p>
                            </div>

                            <div className="p-3.5 bg-[#F9F7F2] border border-[#EFEAE0] rounded-md">
                              <div className="flex items-baseline justify-between gap-2 text-xs">
                                <span className="font-semibold text-[#1C1917]">
                                  {EXTENDED_MADHHAB_META[pairB].name}
                                </span>
                                <span className="text-[11px] text-[#57534E]">{item.verdictB}</span>
                              </div>
                              <p className="mt-1.5 text-xs sm:text-[13px] text-[#44403C] leading-relaxed">
                                {item.rulingB}
                              </p>
                            </div>
                          </div>
                        </article>
                      );
                    })}
                    {filteredPairBreakdown.length > 40 && (
                      <p className="pt-4 text-xs text-[#57534E]">
                        İlk 40 mesele gösteriliyor (toplam {filteredPairBreakdown.length} sonuç).
                        Belirli bir konuyu bulmak için yukarıdaki arama kutusunu kullanabilirsiniz.
                      </p>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* ================================================================= */}
        {/* TAB 03: USÛL & METHODOLOGY SIMILARITIES & ESBÂBÜ'L-İHTİLÂF        */}
        {/* ================================================================= */}
        {subTab === 'usul' && (
          <div className="space-y-6">
            {/* Filter & Scope Bar */}
            <div className="bg-white border border-[#E3DDD1] rounded-md p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div>
                <h2 className="font-serif text-2xl font-semibold text-[#1C1917]">
                  Usûl ve Metodoloji Benzerlikleri (Esbâbü’l-İhtilâf)
                </h2>
                <p className="mt-1 text-sm text-[#57534E]">
                  Fıkıh mezheplerinin füru meselelerde neden birleştiğini ve neden ayrıştığını 10
                  temel usûl ekseninde karşılaştırmalı olarak inceleyin.
                </p>
              </div>

              <div
                role="tablist"
                aria-label="Usûl tablosu ekol kapsamı"
                className="inline-flex items-center p-1 bg-[#F1EDE4] border border-[#E3DDD1] rounded-md self-start lg:self-auto shrink-0"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={usulScope === 'four'}
                  onClick={() => setUsulScope('four')}
                  className={`px-3.5 py-2 text-xs font-medium rounded whitespace-nowrap shrink-0 cursor-pointer ${
                    usulScope === 'four'
                      ? 'bg-white text-[#1C1917] shadow-xs'
                      : 'text-[#57534E] hover:text-[#1C1917]'
                  }`}
                >
                  Dört Sünnî Mezhep (4)
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={usulScope === 'eight'}
                  onClick={() => setUsulScope('eight')}
                  className={`px-3.5 py-2 text-xs font-medium rounded whitespace-nowrap shrink-0 cursor-pointer ${
                    usulScope === 'eight'
                      ? 'bg-white text-[#1C1917] shadow-xs'
                      : 'text-[#57534E] hover:text-[#1C1917]'
                  }`}
                >
                  Tüm Ekoller (8)
                </button>
              </div>
            </div>

            {/* Category Filter Strip */}
            <div className="flex flex-wrap items-center gap-2">
              {USUL_CATEGORIES.map((cat) => {
                const active = usulCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setUsulCategory(cat)}
                    className={`px-3.5 py-2 text-xs font-medium rounded-md whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#1C1917] text-white'
                        : 'bg-white border border-[#E3DDD1] text-[#57534E] hover:border-[#14532D] hover:text-[#1C1917]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            {/* 10 Foundational Axes Cards */}
            <div className="space-y-5">
              {filteredUsulAxes.map((axis) => {
                const isOpen = expandedAxisId === axis.id;
                return (
                  <article
                    key={axis.id}
                    className="bg-white border border-[#E3DDD1] rounded-md overflow-hidden"
                  >
                    {/* Header */}
                    <div className="p-5 sm:p-6">
                      <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                        <div>
                          <div className="flex flex-wrap items-center gap-x-2 text-xs text-[#57534E]">
                            <span className="font-mono tabular-nums font-semibold text-[#14532D]">
                              {axis.order}. Eksen
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>{axis.category}</span>
                          </div>
                          <h3 className="mt-1.5 font-serif text-xl sm:text-2xl font-semibold text-[#1C1917]">
                            {axis.title}
                          </h3>
                          <p dir="rtl" lang="ar" className="mt-1 font-serif text-sm text-[#78716C] text-left">
                            {axis.arabicTitle}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => setExpandedAxisId(isOpen ? '' : axis.id)}
                          aria-expanded={isOpen}
                          className="px-3.5 py-2 text-xs font-medium text-[#1C1917] bg-[#F9F7F2] border border-[#D6CEBE] hover:border-[#14532D] rounded-md whitespace-nowrap shrink-0 self-start cursor-pointer"
                        >
                          {isOpen ? 'Mezhep Dökümünü Gizle' : `${usulSchools.length} Mezhep Dökümünü Aç`}
                        </button>
                      </div>

                      {/* Two-Column Similarities vs Divergences */}
                      <div className="mt-5 pt-4 border-t border-[#EFEAE0] grid grid-cols-1 lg:grid-cols-2 gap-5">
                        <div>
                          <p className="text-[11px] font-semibold uppercase tracking-wider text-[#14532D]">
                            Ortak Zemin ve Benzerlikler (İttifak)
                          </p>
                          <p className="mt-1.5 text-sm text-[#1C1917] leading-relaxed">
                            <GlossaryText text={axis.agreementCore} />
                          </p>
                        </div>

                        <div className="lg:border-l lg:border-[#EFEAE0] lg:pl-5">
                          <p className="text-[11px] font-semibold uppercase tracking-wider text-[#9A3412]">
                            Ayrıldıkları Nokta (Sebeb-i İhtilâf)
                          </p>
                          <p className="mt-1.5 text-sm text-[#44403C] leading-relaxed">
                            <GlossaryText text={axis.divergenceAxis} />
                          </p>
                        </div>
                      </div>

                      {/* Methodological Clusters */}
                      <div className="mt-4 pt-4 border-t border-[#EFEAE0] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
                        {axis.schoolClusters.map((cluster) => (
                          <div
                            key={cluster.label}
                            className="p-3.5 bg-[#F9F7F2] border border-[#EFEAE0] rounded-md"
                          >
                            <p className="text-xs font-semibold text-[#1C1917]">{cluster.label}</p>
                            <p className="mt-1 text-[11px] font-medium text-[#1E3A5F]">
                              {cluster.schools
                                .map((id) => EXTENDED_MADHHAB_META[id].shortName)
                                .join(' · ')}
                            </p>
                            <p className="mt-1.5 text-xs text-[#57534E] leading-relaxed">
                              {cluster.summary}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Expandable Per-School Comparative Table */}
                    {isOpen && (
                      <div className="border-t border-[#E3DDD1] bg-[#F9F7F2]/40">
                        <div className="overflow-x-auto">
                          <table className="w-full text-left border-collapse min-w-[680px]">
                            <thead>
                              <tr className="bg-[#F1EDE4]/80 border-b border-[#E3DDD1]">
                                <th
                                  scope="col"
                                  className="px-5 py-3 text-xs font-semibold text-[#1C1917] w-44"
                                >
                                  Mezhep / Ekol
                                </th>
                                <th
                                  scope="col"
                                  className="px-4 py-3 text-xs font-semibold text-[#1C1917] w-44"
                                >
                                  Usûlî Konum
                                </th>
                                <th
                                  scope="col"
                                  className="px-5 py-3 text-xs font-semibold text-[#1C1917]"
                                >
                                  Metodolojik Yaklaşım ve Ayırt Edici İlke
                                </th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-[#E3DDD1] text-sm">
                              {usulSchools.map((sId) => {
                                const meta = EXTENDED_MADHHAB_META[sId];
                                const stance = axis.stances[sId];
                                return (
                                  <tr key={sId} className="bg-white/80">
                                    <th
                                      scope="row"
                                      className="px-5 py-3.5 font-serif font-semibold text-[#1C1917] align-top whitespace-nowrap"
                                    >
                                      {meta.name}
                                      <span className="block font-sans text-[11px] font-normal text-[#78716C]">
                                        {meta.group}
                                      </span>
                                    </th>
                                    <td className="px-4 py-3.5 align-top whitespace-nowrap">
                                      <span
                                        className={`text-xs font-semibold ${stanceTextColor(
                                          stance.level,
                                        )}`}
                                      >
                                        {stance.level}
                                      </span>
                                    </td>
                                    <td className="px-5 py-3.5 text-[13px] text-[#44403C] leading-relaxed align-top">
                                      <GlossaryText text={stance.note} />
                                    </td>
                                  </tr>
                                );
                              })}
                            </tbody>
                          </table>
                        </div>

                        {/* Related Practical Issues Footer */}
                        {axis.relatedIssueIds.length > 0 && (
                          <div className="px-5 py-3.5 border-t border-[#E3DDD1] flex flex-wrap items-center gap-3 text-xs bg-[#F1EDE4]/50">
                            <span className="font-medium text-[#57534E]">
                              Bu Usûl Farkının Yansıdığı Örnek Meseleler:
                            </span>
                            {axis.relatedIssueIds.map((issueId) => {
                              const found = MULTI_SCHOOL_ISSUES.find((i) => i.id === issueId);
                              if (!found) return null;
                              return (
                                <button
                                  key={issueId}
                                  type="button"
                                  onClick={() => handleJumpToEightSchoolIssue(issueId)}
                                  className="inline-flex items-center gap-1 font-medium text-[#14532D] hover:text-[#0F3F22] underline underline-offset-4 decoration-[#14532D]/40 cursor-pointer"
                                >
                                  <span>
                                    {found.code} · {found.title}
                                  </span>
                                  <ArrowRight className="w-3 h-3" aria-hidden="true" />
                                </button>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          </div>
        )}

        {/* ================================================================= */}
        {/* TAB 04: ALL 200 ISSUES × FOUR SUNNI SCHOOLS MATRIX                */}
        {/* ================================================================= */}
        {subTab === 'coklu-matris' && (
          <MezhepKarsilastirmaView
            controlledMode="all-200-matrix"
            hideModeHeader
            onOpenMesele={onOpenMesele}
            onOpenMeseleInIstisare={onOpenMeseleInIstisare}
            onSaveComparisonNote={onSaveComparisonNote}
          />
        )}
      </section>
    </div>
  );
}
