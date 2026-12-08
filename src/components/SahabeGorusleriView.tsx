import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Check,
  ExternalLink,
  FilePlus2,
  Scale,
  Search,
} from 'lucide-react';
import { FIQH_MESELELER } from '../data/meseleler';
import {
  MUSANNEF_ASAR_SECKISI,
  MUSANNEF_FIQH_BOOKS,
  resolveMusannefRefForDebate,
  type MusannefKitabId,
} from '../data/musannefIbnEbiSeybe';
import {
  KAVLI_SAHABI_USUL_MATRIX,
  SAHABE_DEBATES,
  SAHABE_PROFILES,
  SAHABE_SCHOOL_LINEAGES,
} from '../data/sahabeGorusleri';
import { SAHABE_TERMS } from '../data/sahabeTerimleri';
import { MUSANNEF_SHAMELA_BOOK_URL } from '../data/shamelaCitations';
import {
  MusannefParser,
  type MusannefFilterMode,
  type ParsedMusannefOpinionItem,
} from '../services/musannefParser';
import type {
  FiqhDomain,
  FiqhMesele,
  SahabeOpinion,
  SahabeProfile,
  SahabeReceptionType,
  SahabeRegion,
} from '../types/fiqh';
import { GlossaryText } from './GlossaryText';
import { MusannefAsarPanel } from './MusannefAsarPanel';
import { SahabeAtifAgiGraph } from './SahabeAtifAgiGraph';
import { SahabeTerimleriSozluguPanel } from './SahabeTerimleriSozluguPanel';

export interface SahabeGorusleriViewProps {
  initialSahabeId?: string | null;
  initialOpinionId?: string | null;
  onOpenMesele: (mesele: FiqhMesele) => void;
  onOpenKaide?: (kaideId: string) => void;
  onOpenUsulSource?: (sourceId: string) => void;
  onSaveSahabeNote?: (
    title: string,
    domain: FiqhDomain | 'Genel Not',
    citationRef: string,
    content: string,
  ) => void;
}

type SahabeSubTab = 'fetvalar' | 'ihtilaflar' | 'ag' | 'musannef' | 'usul' | 'sozluk';

const REGION_FILTERS: ('Tümü' | SahabeRegion)[] = [
  'Tümü',
  'Medîne',
  'Kûfe',
  'Mekke',
  'Şam / Yemen',
];

const DOMAIN_FILTERS: ('Tümü' | FiqhDomain)[] = [
  'Tümü',
  'İbadet',
  'Muamelat',
  'Aile Hukuku',
  'Miras Hukuku',
  'Usûl & Metodoloji',
];

function getReceptionColor(reception: SahabeReceptionType): string {
  switch (reception) {
    case 'İcmâ ile Benimsendi':
      return 'text-[#14532D]';
    case 'Cumhur Benimsedi':
      return 'text-[#1E3A5F]';
    case 'Hanefîler Benimsedi':
      return 'text-[#14532D]';
    case 'Mezhepler Arası Bölünme':
      return 'text-[#78350F]';
    case 'Münferid Sahâbe İçtihadı':
      return 'text-[#9A3412]';
  }
}

export function SahabeGorusleriView({
  initialSahabeId,
  initialOpinionId,
  onOpenMesele,
  onOpenKaide,
  onOpenUsulSource,
  onSaveSahabeNote,
}: SahabeGorusleriViewProps) {
  const [subTab, setSubTab] = useState<SahabeSubTab>('fetvalar');
  const [selectedRegion, setSelectedRegion] = useState<'Tümü' | SahabeRegion>('Tümü');
  const [selectedSahabeId, setSelectedSahabeId] = useState<'all' | string>(
    initialSahabeId ?? 'all',
  );
  const [selectedDomain, setSelectedDomain] = useState<'Tümü' | FiqhDomain>('Tümü');
  const [musannefFilter, setMusannefFilter] = useState<MusannefFilterMode>('all');
  const [selectedMusannefKitab, setSelectedMusannefKitab] = useState<'all' | MusannefKitabId>('all');
  const [query, setQuery] = useState('');
  const [selectedDebateDomain, setSelectedDebateDomain] = useState<'Tümü' | FiqhDomain>('Tümü');
  const [debateQuery, setDebateQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(25);
  const [debateVisibleCount, setDebateVisibleCount] = useState(25);
  const [savedItemId, setSavedItemId] = useState<string | null>(null);

  useEffect(() => {
    setVisibleCount(selectedSahabeId !== 'all' ? 50 : 25);
  }, [
    selectedRegion,
    selectedSahabeId,
    selectedDomain,
    musannefFilter,
    selectedMusannefKitab,
    query,
  ]);

  useEffect(() => {
    setDebateVisibleCount(25);
  }, [selectedDebateDomain, debateQuery]);

  useEffect(() => {
    if (initialSahabeId) {
      setSubTab('fetvalar');
      setSelectedRegion('Tümü');
      setSelectedDomain('Tümü');
      setMusannefFilter('all');
      setSelectedMusannefKitab('all');
      setQuery('');
      setSelectedSahabeId(initialSahabeId);
      setVisibleCount(50);
    }
  }, [initialSahabeId]);

  useEffect(() => {
    if (!initialOpinionId) return;
    setSubTab('fetvalar');
    setSelectedRegion('Tümü');
    setSelectedDomain('Tümü');
    setMusannefFilter('all');
    setSelectedMusannefKitab('all');
    setQuery('');
    const owner = SAHABE_PROFILES.find((s) =>
      s.opinions.some((o) => o.id === initialOpinionId),
    );
    if (owner) {
      setSelectedSahabeId(owner.id);
      setVisibleCount(owner.opinions.length);
    } else {
      setVisibleCount(500);
    }
    const timer = window.setTimeout(() => {
      const el = document.getElementById(`sahabe-opinion-${initialOpinionId}`);
      if (el) {
        const y = el.getBoundingClientRect().top + window.scrollY - 104;
        window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
      }
    }, 80);
    return () => window.clearTimeout(timer);
  }, [initialOpinionId]);

  const totalOpinionsCount = useMemo(
    () => SAHABE_PROFILES.reduce((sum, s) => sum + s.opinions.length, 0),
    [],
  );

  const regionFilteredSahabe = useMemo(() => {
    if (selectedRegion === 'Tümü') return SAHABE_PROFILES;
    return SAHABE_PROFILES.filter((s) => s.region === selectedRegion);
  }, [selectedRegion]);

  const activeSahabeProfile = useMemo(() => {
    if (selectedSahabeId === 'all') return null;
    return regionFilteredSahabe.find((s) => s.id === selectedSahabeId) ?? null;
  }, [regionFilteredSahabe, selectedSahabeId]);

  const allParsedCatalog = useMemo(() => MusannefParser.extractCatalogOpinions(), []);
  const musannefStats = useMemo(
    () => MusannefParser.getStats(allParsedCatalog),
    [allParsedCatalog],
  );

  const filteredOpinions = useMemo<ParsedMusannefOpinionItem[]>(() => {
    const q = query.trim().toLocaleLowerCase('tr');
    const allowedSahabeIds = new Set(
      (activeSahabeProfile ? [activeSahabeProfile] : regionFilteredSahabe).map((s) => s.id),
    );

    const musannefScoped = MusannefParser.filterCatalog(
      allParsedCatalog,
      musannefFilter,
      selectedMusannefKitab,
    );

    return musannefScoped.filter((item) => {
      if (!allowedSahabeIds.has(item.sahabe.id)) return false;
      if (selectedDomain !== 'Tümü' && item.opinion.domain !== selectedDomain) return false;
      if (!q) return true;
      const hay = [
        item.sahabe.name,
        item.sahabe.fullName,
        item.sahabe.region,
        item.opinion.code,
        item.opinion.title,
        item.opinion.arabicTitle,
        item.opinion.ruling,
        item.opinion.evidenceAndMethod,
        item.opinion.madhhabReflection,
        item.opinion.classicalSource,
        item.musannefRef.kitabTr,
        item.musannefRef.babHint ?? '',
        item.parsedIsnad.join(' '),
      ]
        .join(' ')
        .toLocaleLowerCase('tr');
      return hay.includes(q);
    });
  }, [
    allParsedCatalog,
    activeSahabeProfile,
    regionFilteredSahabe,
    selectedDomain,
    musannefFilter,
    selectedMusannefKitab,
    query,
  ]);

  const displayedOpinions = useMemo(
    () => filteredOpinions.slice(0, visibleCount),
    [filteredOpinions, visibleCount],
  );

  const debateDomainCounts = useMemo(() => {
    const counts: Record<'Tümü' | FiqhDomain, number> = {
      Tümü: SAHABE_DEBATES.length,
      İbadet: 0,
      Muamelat: 0,
      'Aile Hukuku': 0,
      'Miras Hukuku': 0,
      'Usûl & Metodoloji': 0,
      'Güncel Meseleler': 0,
    };
    for (const d of SAHABE_DEBATES) {
      counts[d.domain] = (counts[d.domain] ?? 0) + 1;
    }
    return counts;
  }, []);

  const filteredDebates = useMemo(() => {
    const q = debateQuery.trim().toLocaleLowerCase('tr');
    return SAHABE_DEBATES.filter((d) => {
      if (selectedDebateDomain !== 'Tümü' && d.domain !== selectedDebateDomain) return false;
      if (!q) return true;
      const hay = [
        d.code,
        d.title,
        d.arabicTitle,
        d.domain,
        d.context,
        d.sideA.companions,
        d.sideA.stance,
        d.sideA.evidence,
        d.sideA.adoptedBy,
        d.sideB.companions,
        d.sideB.stance,
        d.sideB.evidence,
        d.sideB.adoptedBy,
        d.historicalOutcome,
        d.source,
      ]
        .join(' ')
        .toLocaleLowerCase('tr');
      return hay.includes(q);
    });
  }, [debateQuery, selectedDebateDomain]);

  const displayedDebates = useMemo(
    () => filteredDebates.slice(0, debateVisibleCount),
    [filteredDebates, debateVisibleCount],
  );

  const meseleById = useMemo(() => {
    const map = new Map<string, FiqhMesele>();
    for (const m of FIQH_MESELELER) {
      map.set(m.id, m);
    }
    return map;
  }, []);

  const handleRegionChange = (region: 'Tümü' | SahabeRegion) => {
    setSelectedRegion(region);
    if (
      selectedSahabeId !== 'all' &&
      region !== 'Tümü' &&
      SAHABE_PROFILES.find((s) => s.id === selectedSahabeId)?.region !== region
    ) {
      setSelectedSahabeId('all');
    }
  };

  const handleSaveOpinion = (sahabe: SahabeProfile, opinion: SahabeOpinion) => {
    if (!onSaveSahabeNote) return;
    const content = [
      `Sahâbî: ${sahabe.name} (${sahabe.deathHijri}/${sahabe.deathMiladi} · ${sahabe.region})`,
      `Kabul Durumu: ${opinion.reception}`,
      '',
      `İçtihat ve Hüküm:\n${opinion.ruling}`,
      '',
      `Delil ve İstinbat Yöntemi:\n${opinion.evidenceAndMethod}`,
      '',
      `Dört Mezhebe Yansıması:\n${opinion.madhhabReflection}`,
    ].join('\n');

    onSaveSahabeNote(
      `${opinion.code} · ${sahabe.name}: ${opinion.title}`,
      opinion.domain,
      opinion.classicalSource,
      content,
    );
    setSavedItemId(opinion.id);
    window.setTimeout(() => setSavedItemId(null), 2200);
  };

  const handleSaveDebate = (debateId: string) => {
    if (!onSaveSahabeNote) return;
    const d = SAHABE_DEBATES.find((item) => item.id === debateId);
    if (!d) return;
    const content = [
      `Bağlam:\n${d.context}`,
      '',
      `1. Görüş (${d.sideA.companions}):\n${d.sideA.stance}\nDelil: ${d.sideA.evidence}\nBenimseyenler: ${d.sideA.adoptedBy}`,
      '',
      `2. Görüş (${d.sideB.companions}):\n${d.sideB.stance}\nDelil: ${d.sideB.evidence}\nBenimseyenler: ${d.sideB.adoptedBy}`,
      '',
      `Tarihsel Sonuç:\n${d.historicalOutcome}`,
    ].join('\n');

    onSaveSahabeNote(
      `${d.code} · Sahâbe İhtilafı: ${d.title}`,
      d.domain,
      d.source,
      content,
    );
    setSavedItemId(d.id);
    window.setTimeout(() => setSavedItemId(null), 2200);
  };

  return (
    <div className="max-w-[1240px] mx-auto px-5 sm:px-8 pt-10 pb-20 space-y-10">
      {/* Editorial Header */}
      <section className="pb-8 border-b border-[#E3DDD1] space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#57534E] mb-3 flex flex-wrap items-center gap-x-1.5 gap-y-1">
              <span>Fıkhu’s-Sahâbe ve’l-Âsâr · İbn Ebî Şeybe,</span>
              <a
                href={MUSANNEF_SHAMELA_BOOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-0.5 font-semibold text-[#14532D] hover:underline"
              >
                <span>el-Musannef (Shamela #9944)</span>
                <ExternalLink className="w-3 h-3" aria-hidden="true" />
              </a>
              <span>· İbn Kayyim, İ‘lâmü’l-Muvakkiîn</span>
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#1C1917] leading-[1.08] headline-balance">
              Sahâbe Görüşleri ve Fetvâları
            </h1>
            <p className="mt-4 text-base text-[#44403C] leading-relaxed">
              Vahye doğrudan şahitlik eden müctehid sahâbîlerin ibadet, muamelat, aile, miras ve
              kamu hukukundaki kurucu içtihatlarını; İbn Ebî Şeybe’nin el-Musannef’indeki mevkûf
              rivayetleri, kendi aralarındaki ilmî müzakereleri ve dört Sünnî mezhebe uzanan tedris
              zincirini kaynaklarıyla inceleyin.
            </p>
          </div>

          <div className="text-left lg:text-right shrink-0">
            <p dir="rtl" lang="ar" className="font-serif text-3xl text-[#57534E]">
              فقه الصحابة وفتاواهم
            </p>
            <p className="mt-2 text-xs text-[#57534E] tabular-nums">
              {SAHABE_PROFILES.length} Müctehid Sahâbî · {totalOpinionsCount} Sahâbe İçtihadı ·{' '}
              {SAHABE_DEBATES.length} İhtilaf · {MUSANNEF_ASAR_SECKISI.length} el-Musannef Eseri
            </p>
          </div>
        </div>

        {/* Sub-Navigation Tabs */}
        <div
          role="tablist"
          aria-label="Sahâbe fıkhı bölümleri"
          className="flex items-center gap-2 overflow-x-auto pt-2"
        >
          {(
            [
              {
                id: 'fetvalar',
                label: `01. Müctehid Sahâbîler ve Fetvâları (${totalOpinionsCount})`,
              },
              {
                id: 'ihtilaflar',
                label: `02. Sahâbe İhtilafları (${SAHABE_DEBATES.length})`,
              },
              {
                id: 'ag',
                label: '03. Fikrî Akışkanlık ve Alıntı Ağı',
              },
              {
                id: 'musannef',
                label: `04. el-Musannef Âsârı (${MUSANNEF_ASAR_SECKISI.length})`,
              },
              {
                id: 'usul',
                label: '05. Kavl-i Sahâbî Usûlü ve İlim Merkezleri',
              },
              {
                id: 'sozluk',
                label: `06. Sahâbe Terimleri Sözlüğü (${SAHABE_TERMS.length})`,
              },
            ] as { id: SahabeSubTab; label: string }[]
          ).map((tab) => {
            const active = subTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSubTab(tab.id)}
                className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums ${
                  active
                    ? 'bg-[#14532D] text-white border-[#14532D]'
                    : 'bg-white text-[#44403C] border-[#E3DDD1] hover:border-[#14532D]/50 hover:text-[#1C1917]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* TAB 1: COMPANION PROFILES & FATWAS */}
      {subTab === 'fetvalar' && (
        <section className="space-y-8">
          {/* Filter Controls Bar */}
          <div className="bg-white border border-[#E3DDD1] rounded-md p-4 sm:p-5 space-y-4">
            {/* Row 1: Region Filter + Search */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0">
                <span className="text-xs font-medium text-[#78716C] mr-1 whitespace-nowrap shrink-0">
                  İlim Merkezi:
                </span>
                {REGION_FILTERS.map((region) => {
                  const active = selectedRegion === region;
                  return (
                    <button
                      key={region}
                      type="button"
                      onClick={() => handleRegionChange(region)}
                      className={`px-2.5 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'bg-[#1C1917] text-white border-[#1C1917]'
                          : 'bg-[#FAF8F3] text-[#44403C] border-[#E3DDD1] hover:border-[#14532D]/60 hover:text-[#1C1917]'
                      }`}
                    >
                      {region}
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
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Sahâbî, hüküm, delil veya kaynak ara..."
                  aria-label="Sahâbe görüşleri içinde ara"
                  className="w-full bg-[#FAF8F3] border border-[#D6CEBE] rounded-md pl-9 pr-3 py-1.5 text-sm text-[#1C1917] placeholder:text-[#A8A29E] focus:outline-2 focus:outline-[#14532D]"
                />
              </div>
            </div>

            {/* Row 2: Companion Selector Strip */}
            <div className="pt-3 border-t border-[#EFEAE0] flex items-center gap-1.5 overflow-x-auto pb-1">
              <button
                type="button"
                onClick={() => setSelectedSahabeId('all')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums ${
                  selectedSahabeId === 'all'
                    ? 'bg-[#14532D] text-white border-[#14532D]'
                    : 'bg-white text-[#44403C] border-[#E3DDD1] hover:border-[#14532D]/60 hover:text-[#1C1917]'
                }`}
              >
                Tüm Sahâbîler ({regionFilteredSahabe.length})
              </button>
              {regionFilteredSahabe.map((s) => {
                const active = selectedSahabeId === s.id;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setSelectedSahabeId(s.id)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums ${
                      active
                        ? 'bg-[#14532D] text-white border-[#14532D]'
                        : 'bg-white text-[#44403C] border-[#E3DDD1] hover:border-[#14532D]/60 hover:text-[#1C1917]'
                    }`}
                  >
                    {s.name} ({s.opinions.length})
                  </button>
                );
              })}
            </div>

            {/* Row 3: Domain Filter */}
            <div className="pt-3 border-t border-[#EFEAE0] flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
                <span className="text-xs font-medium text-[#78716C] mr-1 whitespace-nowrap shrink-0">
                  Fıkıh Alanı:
                </span>
                {DOMAIN_FILTERS.map((domain) => {
                  const active = selectedDomain === domain;
                  return (
                    <button
                      key={domain}
                      type="button"
                      onClick={() => setSelectedDomain(domain)}
                      className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'bg-[#F1EDE4] text-[#14532D] font-semibold'
                          : 'text-[#57534E] hover:bg-[#FAF8F3] hover:text-[#1C1917]'
                      }`}
                    >
                      {domain}
                    </button>
                  );
                })}
              </div>

              <p className="text-xs text-[#78716C] font-mono tabular-nums">
                {filteredOpinions.length} içtihat listeleniyor
              </p>
            </div>

            {/* Row 4: MusannefParser Source Filter */}
            <div className="pt-3 border-t border-[#EFEAE0] space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div
                  role="group"
                  aria-label="Musannef kaynak filtresi"
                  className="flex flex-wrap items-center gap-1.5"
                >
                  <span className="text-xs font-medium text-[#78716C] mr-1 whitespace-nowrap shrink-0">
                    Kaynak Filtresi:
                  </span>
                  {(
                    [
                      {
                        id: 'all',
                        label: `Tüm Kaynaklar (${musannefStats.totalOpinions})`,
                      },
                      {
                        id: 'musannef-all',
                        label: `Musannef · İbn Ebî Şeybe (${musannefStats.directMusannefCount})`,
                      },
                      {
                        id: 'musannef-verbatim',
                        label: `Musannef Mevkûf Metinli (${musannefStats.verbatimAtharCount})`,
                      },
                    ] as { id: MusannefFilterMode; label: string }[]
                  ).map((opt) => {
                    const active = musannefFilter === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => {
                          setMusannefFilter(opt.id);
                          if (opt.id === 'all') setSelectedMusannefKitab('all');
                        }}
                        className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums ${
                          active
                            ? 'bg-[#14532D] text-white border-[#14532D]'
                            : 'bg-[#FAF8F3] text-[#44403C] border-[#D6CEBE] hover:border-[#14532D] hover:text-[#1C1917]'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>

                {musannefFilter !== 'all' && (
                  <button
                    type="button"
                    onClick={() => setSubTab('musannef')}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#14532D] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>el-Musannef Âsâr ve Ayrıştırıcı Sekmesi</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>

              {musannefFilter !== 'all' && (
                <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
                  <span className="text-[11px] font-medium text-[#78716C] mr-1 whitespace-nowrap shrink-0">
                    el-Musannef Kitâbı:
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedMusannefKitab('all')}
                    className={`px-2 py-1 text-[11px] font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      selectedMusannefKitab === 'all'
                        ? 'bg-[#F1EDE4] text-[#14532D] font-semibold'
                        : 'text-[#57534E] hover:bg-[#FAF8F3]'
                    }`}
                  >
                    Tüm Kitâblar
                  </button>
                  {MUSANNEF_FIQH_BOOKS.filter((b) => (musannefStats.byKitab[b.id] ?? 0) > 0).map(
                    (book) => {
                      const active = selectedMusannefKitab === book.id;
                      return (
                        <button
                          key={book.id}
                          type="button"
                          onClick={() => setSelectedMusannefKitab(book.id)}
                          className={`px-2 py-1 text-[11px] font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums ${
                            active
                              ? 'bg-[#F1EDE4] text-[#14532D] font-semibold'
                              : 'text-[#57534E] hover:bg-[#FAF8F3]'
                          }`}
                        >
                          {book.kitabTr} ({musannefStats.byKitab[book.id]})
                        </button>
                      );
                    },
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Companion Directory Overview (when 'all' is active and no search query) */}
          {!activeSahabeProfile && !query.trim() && (
            <div className="space-y-3">
              <div className="flex items-baseline justify-between gap-3">
                <h2 className="font-serif text-2xl font-semibold text-[#1C1917]">
                  Müctehid Sahâbî Fihristi
                </h2>
                <span className="text-xs text-[#78716C]">
                  Biyografi ve usûl profilini açmak için bir sahâbî seçin
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
                {regionFilteredSahabe.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setSelectedSahabeId(s.id)}
                    className="text-left p-4 bg-white border border-[#E3DDD1] hover:border-[#14532D] rounded-md transition-colors flex flex-col justify-between gap-2.5 cursor-pointer"
                  >
                    <div>
                      <div className="flex items-baseline justify-between gap-2 text-[11px] text-[#78716C] font-mono tabular-nums">
                        <span>{s.region}</span>
                        <span>{s.deathHijri}</span>
                      </div>
                      <h3 className="mt-1 font-serif text-base font-semibold text-[#1C1917] leading-snug">
                        {s.name}
                      </h3>
                      <p dir="rtl" lang="ar" className="mt-0.5 font-serif text-xs text-[#78716C] text-left">
                        {s.arabicName}
                      </p>
                    </div>
                    <div className="pt-2 border-t border-[#EFEAE0] flex items-center justify-between text-[11px]">
                      <span className="text-[#57534E] truncate">{s.opinions.length} içtihat</span>
                      <span className="font-semibold text-[#14532D] shrink-0">Profil →</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Selected Companion Archival Dossier */}
          {activeSahabeProfile && (
            <article className="bg-white border border-[#E3DDD1] rounded-md p-6 sm:p-8 space-y-6">
              <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 pb-5 border-b border-[#EFEAE0]">
                <div className="space-y-1.5">
                  <p className="text-xs text-[#57534E]">
                    {activeSahabeProfile.fatwaRank} · {activeSahabeProfile.region} İlim Merkezi ·{' '}
                    <span className="font-mono tabular-nums">
                      {activeSahabeProfile.deathHijri} / {activeSahabeProfile.deathMiladi}
                    </span>
                  </p>
                  <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1C1917]">
                    {activeSahabeProfile.name}
                  </h2>
                  <p className="text-xs sm:text-sm text-[#57534E]">
                    {activeSahabeProfile.fullName} — <span className="text-[#14532D] font-medium">{activeSahabeProfile.epithet}</span>
                  </p>
                </div>

                <div className="flex flex-col items-start lg:items-end gap-2 shrink-0">
                  <p dir="rtl" lang="ar" className="font-serif text-2xl text-[#57534E]">
                    {activeSahabeProfile.arabicName}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSelectedSahabeId('all')}
                    className="text-xs font-medium text-[#14532D] hover:underline cursor-pointer"
                  >
                    ← Tüm Sahâbîlere Dön
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-7 space-y-4">
                  <p className="text-sm sm:text-[15px] text-[#292524] leading-relaxed">
                    <GlossaryText text={activeSahabeProfile.biography} />
                  </p>
                  <div className="p-4 bg-[#FAF8F3] border border-[#E3DDD1] rounded-md space-y-2">
                    <p className="text-xs font-semibold text-[#14532D]">
                      İçtihat Metodolojisi ve Öne Çıkan İlkeler
                    </p>
                    <p className="text-xs text-[#44403C] leading-relaxed">
                      {activeSahabeProfile.methodologySummary}
                    </p>
                    <ul className="pt-1 space-y-1.5 text-xs text-[#292524]">
                      {activeSahabeProfile.keyPrinciples.map((p, idx) => (
                        <li key={idx} className="flex items-baseline gap-2">
                          <span className="font-mono text-[11px] text-[#14532D] tabular-nums shrink-0">
                            0{idx + 1}.
                          </span>
                          <span>{p}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="lg:col-span-5 space-y-4">
                  <div className="p-4 bg-[#FAF8F3] border border-[#E3DDD1] rounded-md space-y-1.5">
                    <p className="text-[11px] font-semibold text-[#57534E]">
                      Tâbiûn Tedris Zinciri
                    </p>
                    <p className="text-xs sm:text-sm text-[#1C1917] leading-relaxed">
                      {activeSahabeProfile.tabiunChain}
                    </p>
                  </div>
                  <div className="p-4 bg-[#FAF8F3] border border-[#E3DDD1] rounded-md space-y-1.5">
                    <p className="text-[11px] font-semibold text-[#1E3A5F]">
                      Dört Sünnî Mezhebe Mirası
                    </p>
                    <p className="text-xs sm:text-sm text-[#44403C] leading-relaxed">
                      {activeSahabeProfile.madhhabLegacy}
                    </p>
                  </div>
                </div>
              </div>
            </article>
          )}

          {/* Opinions List */}
          {filteredOpinions.length === 0 ? (
            <div className="py-12 text-center bg-white border border-[#E3DDD1] rounded-md px-5">
              <Scale className="w-6 h-6 text-[#78716C] mx-auto mb-2" aria-hidden="true" />
              <p className="font-serif text-xl text-[#1C1917]">Eşleşen sahâbe görüşü bulunamadı</p>
              <button
                type="button"
                onClick={() => {
                  setSelectedRegion('Tümü');
                  setSelectedSahabeId('all');
                  setSelectedDomain('Tümü');
                  setMusannefFilter('all');
                  setSelectedMusannefKitab('all');
                  setQuery('');
                }}
                className="mt-3 px-4 py-2 text-xs font-medium text-white bg-[#14532D] rounded-md cursor-pointer"
              >
                Filtreleri Temizle
              </button>
            </div>
          ) : (
            <div className="space-y-5">
              {displayedOpinions.map((parsedItem) => {
                const { sahabe, opinion, musannefRef, hasDirectMusannefSource, parsedIsnad } =
                  parsedItem;
                const linkedMesele = opinion.linkedMeseleId
                  ? meseleById.get(opinion.linkedMeseleId)
                  : undefined;
                const isSaved = savedItemId === opinion.id;

                return (
                  <article
                    key={opinion.id}
                    id={`sahabe-opinion-${opinion.id}`}
                    className="bg-white border border-[#E3DDD1] rounded-md p-5 sm:p-6 space-y-4"
                  >
                    {/* Top Metadata Line */}
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#EFEAE0]">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#57534E]">
                        <span className="font-mono font-semibold text-[#14532D] tabular-nums">
                          {opinion.code}
                        </span>
                        <span aria-hidden="true">·</span>
                        <button
                          type="button"
                          onClick={() => setSelectedSahabeId(sahabe.id)}
                          className="font-semibold text-[#1C1917] hover:text-[#14532D] hover:underline cursor-pointer"
                        >
                          {sahabe.name}
                        </button>
                        <span aria-hidden="true">·</span>
                        <span>{sahabe.region}</span>
                        <span aria-hidden="true">·</span>
                        <span>{opinion.domain}</span>
                        {hasDirectMusannefSource && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="font-medium text-[#14532D]">el-Musannef</span>
                          </>
                        )}
                      </div>

                      <span
                        className={`text-xs font-semibold ${getReceptionColor(opinion.reception)}`}
                      >
                        {opinion.reception}
                      </span>
                    </div>

                    {/* Title + Arabic */}
                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                      <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#1C1917] leading-snug">
                        {opinion.title}
                      </h3>
                      <p
                        dir="rtl"
                        lang="ar"
                        className="font-serif text-base text-[#78716C] shrink-0"
                      >
                        {opinion.arabicTitle}
                      </p>
                    </div>

                    {/* 2-Column Core Ruling vs Madhhab Reflection */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="p-4 bg-[#FAF8F3] border border-[#E3DDD1] rounded-md space-y-1.5">
                        <p className="text-[11px] font-semibold text-[#14532D]">
                          Sahâbî İçtihadı ve Hükmü
                        </p>
                        <p className="text-xs sm:text-[13.5px] text-[#1C1917] leading-relaxed">
                          <GlossaryText text={opinion.ruling} />
                        </p>
                      </div>

                      <div className="p-4 bg-[#FAF8F3] border border-[#E3DDD1] rounded-md space-y-1.5">
                        <p className="text-[11px] font-semibold text-[#1E3A5F]">
                          Dört Mezhebe Yansıması
                        </p>
                        <p className="text-xs sm:text-[13.5px] text-[#44403C] leading-relaxed">
                          <GlossaryText text={opinion.madhhabReflection} />
                        </p>
                      </div>
                    </div>

                    {/* Evidence & Method */}
                    <div className="text-xs sm:text-[13.5px] text-[#44403C] leading-relaxed">
                      <span className="font-semibold text-[#1C1917]">
                        Delil ve İstinbat Yöntemi:{' '}
                      </span>
                      <GlossaryText text={opinion.evidenceAndMethod} />
                    </div>

                    {/* Musannef Ibn Abi Shaybah (Shamela #9944) Tahriç Strip */}
                    <div className="bg-[#FAF8F3] border border-[#E3DDD1] rounded-md px-4 py-3 space-y-2">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                        <p className="text-[#44403C]">
                          <span className="font-semibold text-[#14532D]">
                            İbn Ebî Şeybe, el-Musannef:{' '}
                          </span>
                          <span>
                            {musannefRef.kitabTr} ·{' '}
                            <span className="font-mono text-[11px] tabular-nums">
                              {musannefRef.volumeHint}
                            </span>
                            {musannefRef.babHint ? ` · ${musannefRef.babHint}` : ''}
                          </span>
                        </p>
                        <div className="flex flex-wrap items-center gap-3 shrink-0">
                          <a
                            href={musannefRef.shamelaSearchUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 font-semibold text-[#14532D] hover:underline whitespace-nowrap"
                          >
                            <span>Bâbı Shamela’da Ara</span>
                            <ExternalLink className="w-3 h-3" aria-hidden="true" />
                          </a>
                          <a
                            href={musannefRef.shamelaBookUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-[#57534E] hover:text-[#1C1917] hover:underline whitespace-nowrap"
                          >
                            <span>Kitap #9944</span>
                            <ExternalLink className="w-3 h-3" aria-hidden="true" />
                          </a>
                        </div>
                      </div>

                      {musannefRef.matchedAthar && (
                        <div className="pt-2 border-t border-[#E3DDD1] space-y-1.5">
                          <p
                            dir="rtl"
                            lang="ar"
                            className="font-serif text-base text-[#1C1917] leading-relaxed text-right"
                          >
                            {musannefRef.matchedAthar.arabicText}
                          </p>
                          <p className="text-[11.5px] text-[#57534E] leading-relaxed">
                            <span className="font-mono text-[#14532D] font-semibold mr-1.5">
                              {musannefRef.matchedAthar.code}
                            </span>
                            {musannefRef.matchedAthar.turkishTranslation}
                          </p>
                          {parsedIsnad.length > 0 && (
                            <p className="text-[11px] text-[#78716C] leading-relaxed">
                              <span className="font-semibold text-[#57534E]">İsnad: </span>
                              {parsedIsnad.join(' ← ')}
                            </p>
                          )}
                        </div>
                      )}
                    </div>

                    {/* Footer: Source + Cross-links + Save */}
                    <div className="pt-3 border-t border-[#EFEAE0] flex flex-wrap items-center justify-between gap-3 text-xs">
                      <p className="text-[#57534E] inline-flex items-center gap-1.5">
                        <BookOpen className="w-3.5 h-3.5 text-[#78716C] shrink-0" aria-hidden="true" />
                        <span>{opinion.classicalSource}</span>
                      </p>

                      <div className="flex flex-wrap items-center gap-3">
                        {linkedMesele && (
                          <button
                            type="button"
                            onClick={() => onOpenMesele(linkedMesele)}
                            className="inline-flex items-center gap-1 font-semibold text-[#14532D] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            <span>İlgili Meseleyi İncele</span>
                            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                        )}

                        {opinion.linkedKaideId && onOpenKaide && (
                          <button
                            type="button"
                            onClick={() => onOpenKaide(opinion.linkedKaideId!)}
                            className="inline-flex items-center gap-1 font-semibold text-[#1E3A5F] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            <span>Mecelle Kaidesi</span>
                            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                        )}

                        {onSaveSahabeNote && (
                          <button
                            type="button"
                            onClick={() => handleSaveOpinion(sahabe, opinion)}
                            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                              isSaved
                                ? 'bg-[#14532D] text-white border-[#14532D]'
                                : 'bg-[#FAF8F3] text-[#1C1917] border-[#D6CEBE] hover:border-[#14532D] hover:text-[#14532D]'
                            }`}
                          >
                            {isSaved ? (
                              <>
                                <Check className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>Defterim’e Kaydedildi</span>
                              </>
                            ) : (
                              <>
                                <FilePlus2 className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>Defterim’e Kaydet</span>
                              </>
                            )}
                          </button>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}

              {filteredOpinions.length > displayedOpinions.length && (
                <div className="bg-white border border-[#E3DDD1] rounded-md px-5 py-4 flex flex-col sm:flex-row items-center justify-between gap-3">
                  <p className="text-xs text-[#57534E] tabular-nums">
                    Toplam <span className="font-semibold text-[#1C1917]">{filteredOpinions.length}</span>{' '}
                    görüşten{' '}
                    <span className="font-semibold text-[#14532D]">{displayedOpinions.length}</span>{' '}
                    tanesi görüntüleniyor
                  </p>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setVisibleCount((prev) => prev + 25)}
                      className="px-4 py-2 text-xs font-semibold text-white bg-[#14532D] hover:bg-[#114223] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Sonraki {Math.min(25, filteredOpinions.length - displayedOpinions.length)} Görüşü Göster
                    </button>
                    <button
                      type="button"
                      onClick={() => setVisibleCount(filteredOpinions.length)}
                      className="px-3.5 py-2 text-xs font-medium text-[#1C1917] bg-[#FAF8F3] border border-[#D6CEBE] hover:border-[#14532D] hover:text-[#14532D] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Tümünü Göster ({filteredOpinions.length})
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </section>
      )}

      {/* TAB 2: COMPARATIVE SAHABE DEBATES */}
      {subTab === 'ihtilaflar' && (
        <section className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917]">
                Meşhur Sahâbe İhtilafları ve Müzakereleri
              </h2>
              <p className="mt-1 text-sm text-[#57534E]">
                Fıkıh mezheplerinin metodolojik ayrışma köklerini oluşturan tarihî sahâbe
                münazaraları ve delil eksenleri.
              </p>
            </div>

            <div className="relative w-full sm:w-72 shrink-0">
              <Search
                className="w-4 h-4 text-[#78716C] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={debateQuery}
                onChange={(e) => setDebateQuery(e.target.value)}
                placeholder="İhtilaf veya sahâbî ara..."
                aria-label="Sahâbe ihtilafları içinde ara"
                className="w-full bg-white border border-[#D6CEBE] rounded-md pl-9 pr-3 py-2 text-sm text-[#1C1917] placeholder:text-[#A8A29E] focus:outline-2 focus:outline-[#14532D]"
              />
            </div>
          </div>

          {/* Domain Filter Toolbar */}
          <div className="bg-white border border-[#E3DDD1] rounded-md px-4 py-3 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
              <span className="text-xs font-medium text-[#78716C] mr-1 whitespace-nowrap shrink-0">
                Fıkıh Alanı:
              </span>
              {DOMAIN_FILTERS.map((domain) => {
                const active = selectedDebateDomain === domain;
                const count = debateDomainCounts[domain];
                return (
                  <button
                    key={domain}
                    type="button"
                    onClick={() => setSelectedDebateDomain(domain)}
                    className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[#F1EDE4] text-[#14532D] font-semibold'
                        : 'text-[#57534E] hover:bg-[#FAF8F3] hover:text-[#1C1917]'
                    }`}
                  >
                    {domain}{' '}
                    <span className="font-mono text-[11px] tabular-nums opacity-75">
                      ({count})
                    </span>
                  </button>
                );
              })}
            </div>

            <p className="text-xs text-[#78716C] font-mono tabular-nums">
              {filteredDebates.length} / {SAHABE_DEBATES.length} ihtilaf listeleniyor
            </p>
          </div>

          {filteredDebates.length === 0 ? (
            <div className="py-12 text-center bg-white border border-[#E3DDD1] rounded-md px-5">
              <Scale className="w-6 h-6 text-[#78716C] mx-auto mb-2" aria-hidden="true" />
              <p className="font-serif text-xl text-[#1C1917]">
                Eşleşen sahâbe ihtilafı bulunamadı
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedDebateDomain('Tümü');
                  setDebateQuery('');
                }}
                className="mt-3 px-4 py-2 text-xs font-medium text-white bg-[#14532D] rounded-md cursor-pointer"
              >
                Filtreleri Temizle
              </button>
            </div>
          ) : (
          <div className="space-y-5">
            {displayedDebates.map((debate) => {
              const linkedMesele = debate.linkedMeseleId
                ? meseleById.get(debate.linkedMeseleId)
                : undefined;
              const isSaved = savedItemId === debate.id;

              return (
                <article
                  key={debate.id}
                  className="bg-white border border-[#E3DDD1] rounded-md p-6 space-y-5"
                >
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-3 border-b border-[#EFEAE0]">
                    <div>
                      <p className="text-xs text-[#57534E]">
                        <span className="font-mono font-semibold text-[#14532D] tabular-nums">
                          {debate.code}
                        </span>{' '}
                        · {debate.domain}
                      </p>
                      <h3 className="mt-1 font-serif text-xl sm:text-2xl font-semibold text-[#1C1917]">
                        {debate.title}
                      </h3>
                    </div>
                    <p dir="rtl" lang="ar" className="font-serif text-base text-[#78716C] shrink-0">
                      {debate.arabicTitle}
                    </p>
                  </div>

                  <p className="text-xs sm:text-sm text-[#44403C] leading-relaxed">
                    <GlossaryText text={debate.context} />
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Side A */}
                    <div className="p-4 bg-[#FAF8F3] border border-[#E3DDD1] rounded-md space-y-2">
                      <p className="text-xs font-semibold text-[#14532D]">
                        1. Görüş · {debate.sideA.companions}
                      </p>
                      <p className="text-xs sm:text-[13.5px] text-[#1C1917] leading-relaxed">
                        {debate.sideA.stance}
                      </p>
                      <p className="text-xs text-[#57534E] leading-relaxed">
                        <strong className="text-[#44403C]">Delil: </strong>
                        {debate.sideA.evidence}
                      </p>
                      <p className="pt-1.5 border-t border-[#E3DDD1] text-[11.5px] text-[#14532D]">
                        <strong>Benimseyenler: </strong>
                        {debate.sideA.adoptedBy}
                      </p>
                    </div>

                    {/* Side B */}
                    <div className="p-4 bg-[#FAF8F3] border border-[#E3DDD1] rounded-md space-y-2">
                      <p className="text-xs font-semibold text-[#1E3A5F]">
                        2. Görüş · {debate.sideB.companions}
                      </p>
                      <p className="text-xs sm:text-[13.5px] text-[#1C1917] leading-relaxed">
                        {debate.sideB.stance}
                      </p>
                      <p className="text-xs text-[#57534E] leading-relaxed">
                        <strong className="text-[#44403C]">Delil: </strong>
                        {debate.sideB.evidence}
                      </p>
                      <p className="pt-1.5 border-t border-[#E3DDD1] text-[11.5px] text-[#1E3A5F]">
                        <strong>Benimseyenler: </strong>
                        {debate.sideB.adoptedBy}
                      </p>
                    </div>
                  </div>

                  <p className="text-xs sm:text-[13.5px] text-[#292524] leading-relaxed">
                    <span className="font-semibold text-[#1C1917]">Tarihsel Sonuç: </span>
                    <GlossaryText text={debate.historicalOutcome} />
                  </p>

                  {/* Musannef Ibn Abi Shaybah (Shamela #9944) Reference for Debate */}
                  {(() => {
                    const musannef = resolveMusannefRefForDebate(debate);
                    return (
                      <div className="bg-[#FAF8F3] border border-[#E3DDD1] rounded-md px-4 py-2.5 space-y-1.5">
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                          <p className="text-[#44403C]">
                            <span className="font-semibold text-[#14532D]">
                              el-Musannef (İbn Ebî Şeybe):{' '}
                            </span>
                            <span>
                              {musannef.kitabTr} ·{' '}
                              <span className="font-mono text-[11px] tabular-nums">
                                {musannef.volumeHint}
                              </span>
                              {musannef.babHint ? ` · ${musannef.babHint}` : ''}
                            </span>
                          </p>
                          <div className="flex flex-wrap items-center gap-3 shrink-0">
                            <a
                              href={musannef.shamelaSearchUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 font-semibold text-[#14532D] hover:underline whitespace-nowrap"
                            >
                              <span>İhtilafı Shamela’da Ara</span>
                              <ExternalLink className="w-3 h-3" aria-hidden="true" />
                            </a>
                            <a
                              href={musannef.shamelaBookUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-[#57534E] hover:text-[#1C1917] hover:underline whitespace-nowrap"
                            >
                              <span>el-Musannef (#9944)</span>
                              <ExternalLink className="w-3 h-3" aria-hidden="true" />
                            </a>
                          </div>
                        </div>
                        {musannef.matchedAthar && (
                          <p
                            dir="rtl"
                            lang="ar"
                            className="pt-1.5 border-t border-[#E3DDD1] font-serif text-sm text-[#1C1917] text-right leading-relaxed"
                          >
                            {musannef.matchedAthar.arabicText}
                          </p>
                        )}
                      </div>
                    );
                  })()}

                  <div className="pt-3 border-t border-[#EFEAE0] flex flex-wrap items-center justify-between gap-3 text-xs">
                    <span className="text-[#57534E] inline-flex items-center gap-1.5">
                      <BookOpen className="w-3.5 h-3.5 text-[#78716C] shrink-0" aria-hidden="true" />
                      <span>{debate.source}</span>
                    </span>

                    <div className="flex flex-wrap items-center gap-3">
                      {linkedMesele && (
                        <button
                          type="button"
                          onClick={() => onOpenMesele(linkedMesele)}
                          className="inline-flex items-center gap-1 font-semibold text-[#14532D] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <span>Mukayeseli Meseleye Git</span>
                          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      )}

                      {onSaveSahabeNote && (
                        <button
                          type="button"
                          onClick={() => handleSaveDebate(debate.id)}
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                            isSaved
                              ? 'bg-[#14532D] text-white border-[#14532D]'
                              : 'bg-[#FAF8F3] text-[#1C1917] border-[#D6CEBE] hover:border-[#14532D] hover:text-[#14532D]'
                          }`}
                        >
                          {isSaved ? (
                            <>
                              <Check className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Defterim’e Kaydedildi</span>
                            </>
                          ) : (
                            <>
                              <FilePlus2 className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>İhtilafı Notlara Kaydet</span>
                            </>
                          )}
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}

            {filteredDebates.length > displayedDebates.length && (
              <div className="bg-white border border-[#E3DDD1] rounded-md px-5 py-4 flex flex-col sm:flex-row items-center justify-between gap-3">
                <p className="text-xs text-[#57534E] tabular-nums">
                  Toplam <span className="font-semibold text-[#1C1917]">{filteredDebates.length}</span>{' '}
                  ihtilaftan{' '}
                  <span className="font-semibold text-[#14532D]">{displayedDebates.length}</span>{' '}
                  tanesi görüntüleniyor
                </p>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setDebateVisibleCount((prev) => prev + 25)}
                    className="px-4 py-2 text-xs font-semibold text-white bg-[#14532D] hover:bg-[#114223] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Sonraki {Math.min(25, filteredDebates.length - displayedDebates.length)} İhtilafı Göster
                  </button>
                  <button
                    type="button"
                    onClick={() => setDebateVisibleCount(filteredDebates.length)}
                    className="px-3.5 py-2 text-xs font-medium text-[#1C1917] bg-[#FAF8F3] border border-[#D6CEBE] hover:border-[#14532D] hover:text-[#14532D] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Tümünü Göster ({filteredDebates.length})
                  </button>
                </div>
              </div>
            )}
          </div>
          )}
        </section>
      )}

      {/* TAB 3: INTERACTIVE D3 FORCE-DIRECTED INTELLECTUAL FLUIDITY & CITATION GRAPH */}
      {subTab === 'ag' && (
        <SahabeAtifAgiGraph
          onOpenSahabe={(sahabeId) => {
            setSelectedRegion('Tümü');
            setSelectedDomain('Tümü');
            setQuery('');
            setSelectedSahabeId(sahabeId);
            setSubTab('fetvalar');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onOpenOpinion={(sahabeId, opinionId) => {
            setSelectedRegion('Tümü');
            setSelectedDomain('Tümü');
            setMusannefFilter('all');
            setSelectedMusannefKitab('all');
            setQuery('');
            setSelectedSahabeId(sahabeId);
            setVisibleCount(50);
            setSubTab('fetvalar');
            window.setTimeout(() => {
              const el = document.getElementById(`sahabe-opinion-${opinionId}`);
              if (el) {
                const y = el.getBoundingClientRect().top + window.scrollY - 104;
                window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
              }
            }, 90);
          }}
          onOpenDebate={(debateCode) => {
            setSelectedDebateDomain('Tümü');
            setDebateQuery(debateCode);
            setSubTab('ihtilaflar');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onSaveNetworkNote={onSaveSahabeNote}
        />
      )}

      {/* TAB 4: MUSANNEF IBN ABI SHAYBAH (SHAMELA #9944) ASAR ARCHIVE */}
      {subTab === 'musannef' && (
        <MusannefAsarPanel
          onOpenSahabe={(sahabeId) => {
            setSelectedRegion('Tümü');
            setSelectedDomain('Tümü');
            setMusannefFilter('all');
            setSelectedMusannefKitab('all');
            setQuery('');
            setSelectedSahabeId(sahabeId);
            setVisibleCount(50);
            setSubTab('fetvalar');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onOpenOpinion={(sahabeId, opinionId) => {
            setSelectedRegion('Tümü');
            setSelectedDomain('Tümü');
            setMusannefFilter('all');
            setSelectedMusannefKitab('all');
            setQuery('');
            setSelectedSahabeId(sahabeId);
            setVisibleCount(50);
            setSubTab('fetvalar');
            window.setTimeout(() => {
              const el = document.getElementById(`sahabe-opinion-${opinionId}`);
              if (el) {
                const y = el.getBoundingClientRect().top + window.scrollY - 104;
                window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
              }
            }, 90);
          }}
          onOpenDebate={(debateCode) => {
            setSelectedDebateDomain('Tümü');
            setDebateQuery(debateCode);
            setSubTab('ihtilaflar');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onSaveAtharNote={onSaveSahabeNote}
        />
      )}

      {/* TAB 5: KAVL-I SAHABI USUL & REGIONAL LINEAGES */}
      {subTab === 'usul' && (
        <section className="space-y-12">
          {/* Section A: Kavl-i Sahâbî Authority Matrix */}
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-[#57534E]">
                  Fıkıh Usûlü · Fer‘î Delil Olarak Mezhebü’s-Sahâbî
                </p>
                <h2 className="mt-1 font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917]">
                  Sahâbî Kavlinin Dört Mezhepteki Hücciyet Değeri
                </h2>
              </div>

              {onOpenUsulSource && (
                <button
                  type="button"
                  onClick={() => onOpenUsulSource('icma')}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#14532D] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Usûl Delilleri Bölümüne Git</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              )}
            </div>

            <div className="bg-white border border-[#E3DDD1] rounded-md overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#D6CEBE] bg-[#FAF8F3] text-xs font-semibold text-[#57534E]">
                    <th className="py-3 px-4 whitespace-nowrap">Mezhep</th>
                    <th className="py-3 px-4 whitespace-nowrap">Genel Tutum</th>
                    <th className="py-3 px-4">Bağlayıcı / Öncelikli Alan</th>
                    <th className="py-3 px-4">Sınır ve Metodolojik Gerekçe</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EFEAE0] text-xs sm:text-sm">
                  {KAVLI_SAHABI_USUL_MATRIX.map((row) => (
                    <tr key={row.madhhab} className="align-top">
                      <td className="py-4 px-4 whitespace-nowrap font-serif font-semibold text-[#1C1917]">
                        {row.madhhabLabel}
                      </td>
                      <td className="py-4 px-4 font-medium text-[#14532D] whitespace-nowrap">
                        {row.stance}
                      </td>
                      <td className="py-4 px-4 text-[#44403C] leading-relaxed">
                        <GlossaryText text={row.bindingScope} />
                      </td>
                      <td className="py-4 px-4 text-[#44403C] leading-relaxed space-y-1.5">
                        <p>{row.nonBindingScope}</p>
                        <p className="text-xs text-[#1E3A5F] italic">{row.keyReason}</p>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Section B: 4 Regional Centers -> Tabiun -> Madhhabs */}
          <div className="pt-8 border-t border-[#E3DDD1] space-y-4">
            <div>
              <p className="text-xs font-medium text-[#57534E]">
                Tarihsel İntikal · Sahâbeden Tâbiûna ve Mezheplere
              </p>
              <h2 className="mt-1 font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917]">
                Dört Klasik İlim Merkezi ve Tedris Zinciri
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {SAHABE_SCHOOL_LINEAGES.map((item) => (
                <div
                  key={item.region}
                  className="bg-white border border-[#E3DDD1] rounded-md p-6 space-y-3"
                >
                  <div className="flex items-baseline justify-between gap-2 pb-2.5 border-b border-[#EFEAE0]">
                    <h3 className="font-serif text-xl font-semibold text-[#1C1917]">
                      {item.region} Mektebi
                    </h3>
                    <span dir="rtl" lang="ar" className="font-serif text-base text-[#78716C]">
                      {item.arabicRegion}
                    </span>
                  </div>

                  <dl className="space-y-2 text-xs sm:text-[13.5px]">
                    <div>
                      <dt className="font-semibold text-[#14532D]">Öncü Sahâbîler</dt>
                      <dd className="text-[#1C1917] mt-0.5">{item.leadingCompanions}</dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-[#57534E]">Tâbiûn Köprüsü</dt>
                      <dd className="text-[#44403C] mt-0.5">{item.tabiunBridge}</dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-[#1E3A5F]">Beslediği Mezhep Çizgisi</dt>
                      <dd className="text-[#1C1917] mt-0.5">{item.resultingMadhhab}</dd>
                    </div>
                    <div className="pt-2 border-t border-[#EFEAE0]">
                      <dt className="font-semibold text-[#57534E]">Ayırt Edici Metodoloji</dt>
                      <dd className="text-[#44403C] mt-0.5 leading-relaxed">
                        {item.characteristicMethod}
                      </dd>
                    </div>
                  </dl>

                  <button
                    type="button"
                    onClick={() => {
                      setSelectedRegion(item.region);
                      setSelectedSahabeId('all');
                      setSubTab('fetvalar');
                    }}
                    className="pt-1 inline-flex items-center gap-1 text-xs font-semibold text-[#14532D] hover:underline cursor-pointer"
                  >
                    <span>{item.region} Sahâbîlerini Listele</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* TAB 4: INTERACTIVE SAHABE-ERA GLOSSARY */}
      {subTab === 'sozluk' && (
        <SahabeTerimleriSozluguPanel
          onSelectSahabe={(sahabeId) => {
            setSelectedRegion('Tümü');
            setSelectedDomain('Tümü');
            setQuery('');
            setSelectedSahabeId(sahabeId);
            setSubTab('fetvalar');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onSaveTermNote={onSaveSahabeNote}
        />
      )}
    </div>
  );
}
