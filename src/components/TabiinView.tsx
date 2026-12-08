import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Check,
  FilePlus2,
  Scale,
  Search,
  Users,
} from 'lucide-react';
import { FIQH_MESELELER } from '../data/meseleler';
import {
  FUKAHA_SEBA,
  TABIIN_CENTER_LINEAGES,
  TABIIN_DEBATES,
  TABIIN_PROFILES,
  TABIIN_USUL_MATRIX,
} from '../data/tabiinFikhi';
import type {
  FiqhDomain,
  FiqhMesele,
  TabiinOpinion,
  TabiinProfile,
  TabiinReceptionType,
  TabiinRegion,
  TabiinSchoolAxis,
} from '../types/fiqh';
import { GlossaryText } from './GlossaryText';

type TabiinSubTab = 'fetvalar' | 'ihtilaflar' | 'merkezler' | 'usul';

interface TabiinViewProps {
  initialTabiinId?: string | null;
  initialOpinionId?: string | null;
  onOpenMesele: (mesele: FiqhMesele) => void;
  onOpenKaide?: (kaideId: string) => void;
  onOpenUsulSource?: (sourceId: string) => void;
  onOpenSahabe?: (sahabeId: string) => void;
  onSaveTabiinNote?: (
    title: string,
    domain: FiqhDomain | 'Genel Not',
    citationRef: string,
    content: string,
  ) => void;
}

const REGION_FILTERS: ('Tümü' | TabiinRegion)[] = [
  'Tümü',
  'Medîne',
  'Kûfe',
  'Mekke',
  'Basra',
  'Yemen / Şam',
];

const AXIS_FILTERS: ('Tümü' | TabiinSchoolAxis)[] = [
  'Tümü',
  'Ehl-i Hadîs / Eser',
  'Ehl-i Re’y / Kıyas',
  'Denge / Cem Ekolü',
];

const DOMAIN_FILTERS: ('Tümü' | FiqhDomain)[] = [
  'Tümü',
  'İbadet',
  'Muamelat',
  'Aile Hukuku',
  'Miras Hukuku',
  'Usûl & Metodoloji',
];

function getReceptionColor(reception: TabiinReceptionType): string {
  switch (reception) {
    case 'Dört Mezhep Benimsedi':
      return 'text-[#14532D]';
    case 'Cumhur Benimsedi':
      return 'text-[#1E3A5F]';
    case 'Hanefî Çizgisi Benimsedi':
      return 'text-[#14532D]';
    case 'Mâlikî Çizgisi Benimsedi':
      return 'text-[#1E3A5F]';
    case 'Mezhepler Arası Bölünme':
      return 'text-[#78350F]';
    case 'Münferid Tâbiî İçtihadı':
      return 'text-[#9A3412]';
  }
}

export function TabiinView({
  initialTabiinId,
  initialOpinionId,
  onOpenMesele,
  onOpenKaide,
  onOpenUsulSource,
  onOpenSahabe,
  onSaveTabiinNote,
}: TabiinViewProps) {
  const [subTab, setSubTab] = useState<TabiinSubTab>('fetvalar');
  const [selectedRegion, setSelectedRegion] = useState<'Tümü' | TabiinRegion>('Tümü');
  const [selectedAxis, setSelectedAxis] = useState<'Tümü' | TabiinSchoolAxis>('Tümü');
  const [selectedTabiinId, setSelectedTabiinId] = useState<'all' | string>(
    initialTabiinId ?? 'all',
  );
  const [selectedDomain, setSelectedDomain] = useState<'Tümü' | FiqhDomain>('Tümü');
  const [query, setQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(20);
  const [selectedDebateDomain, setSelectedDebateDomain] = useState<'Tümü' | FiqhDomain>('Tümü');
  const [debateQuery, setDebateQuery] = useState('');
  const [savedItemId, setSavedItemId] = useState<string | null>(null);

  useEffect(() => {
    setVisibleCount(selectedTabiinId !== 'all' ? 50 : 20);
  }, [selectedRegion, selectedAxis, selectedTabiinId, selectedDomain, query]);

  useEffect(() => {
    if (initialTabiinId) {
      setSubTab('fetvalar');
      setSelectedRegion('Tümü');
      setSelectedAxis('Tümü');
      setSelectedDomain('Tümü');
      setQuery('');
      setSelectedTabiinId(initialTabiinId);
      setVisibleCount(50);
    }
  }, [initialTabiinId]);

  useEffect(() => {
    if (!initialOpinionId) return;
    setSubTab('fetvalar');
    setSelectedRegion('Tümü');
    setSelectedAxis('Tümü');
    setSelectedDomain('Tümü');
    setQuery('');
    const owner = TABIIN_PROFILES.find((t) =>
      t.opinions.some((o) => o.id === initialOpinionId),
    );
    if (owner) {
      setSelectedTabiinId(owner.id);
      setVisibleCount(owner.opinions.length);
    } else {
      setVisibleCount(100);
    }
    const timer = window.setTimeout(() => {
      const el = document.getElementById(`tabiin-opinion-${initialOpinionId}`);
      if (el) {
        const y = el.getBoundingClientRect().top + window.scrollY - 104;
        window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
      }
    }, 80);
    return () => window.clearTimeout(timer);
  }, [initialOpinionId]);

  const totalOpinionsCount = useMemo(
    () => TABIIN_PROFILES.reduce((sum, t) => sum + t.opinions.length, 0),
    [],
  );

  const filteredTabiinProfiles = useMemo(() => {
    return TABIIN_PROFILES.filter((t) => {
      if (selectedRegion !== 'Tümü' && t.region !== selectedRegion) return false;
      if (selectedAxis !== 'Tümü' && t.schoolAxis !== selectedAxis) return false;
      return true;
    });
  }, [selectedRegion, selectedAxis]);

  const activeTabiinProfile = useMemo(() => {
    if (selectedTabiinId === 'all') return null;
    return filteredTabiinProfiles.find((t) => t.id === selectedTabiinId) ?? null;
  }, [filteredTabiinProfiles, selectedTabiinId]);

  const filteredOpinions = useMemo<{ tabiin: TabiinProfile; opinion: TabiinOpinion }[]>(() => {
    const q = query.trim().toLocaleLowerCase('tr');
    const sourceProfiles = activeTabiinProfile ? [activeTabiinProfile] : filteredTabiinProfiles;
    const list: { tabiin: TabiinProfile; opinion: TabiinOpinion }[] = [];

    for (const tabiin of sourceProfiles) {
      for (const opinion of tabiin.opinions) {
        if (selectedDomain !== 'Tümü' && opinion.domain !== selectedDomain) continue;
        if (q) {
          const hay = [
            tabiin.name,
            tabiin.fullName,
            tabiin.region,
            tabiin.schoolAxis,
            opinion.code,
            opinion.title,
            opinion.arabicTitle,
            opinion.ruling,
            opinion.evidenceAndMethod,
            opinion.madhhabReflection,
            opinion.classicalSource,
          ]
            .join(' ')
            .toLocaleLowerCase('tr');
          if (!hay.includes(q)) continue;
        }
        list.push({ tabiin, opinion });
      }
    }
    return list;
  }, [activeTabiinProfile, filteredTabiinProfiles, selectedDomain, query]);

  const displayedOpinions = useMemo(
    () => filteredOpinions.slice(0, visibleCount),
    [filteredOpinions, visibleCount],
  );

  const debateDomainCounts = useMemo(() => {
    const counts: Record<'Tümü' | FiqhDomain, number> = {
      Tümü: TABIIN_DEBATES.length,
      İbadet: 0,
      Muamelat: 0,
      'Aile Hukuku': 0,
      'Miras Hukuku': 0,
      'Usûl & Metodoloji': 0,
      'Güncel Meseleler': 0,
    };
    for (const d of TABIIN_DEBATES) {
      counts[d.domain] = (counts[d.domain] ?? 0) + 1;
    }
    return counts;
  }, []);

  const filteredDebates = useMemo(() => {
    const q = debateQuery.trim().toLocaleLowerCase('tr');
    return TABIIN_DEBATES.filter((d) => {
      if (selectedDebateDomain !== 'Tümü' && d.domain !== selectedDebateDomain) return false;
      if (!q) return true;
      const hay = [
        d.code,
        d.title,
        d.arabicTitle,
        d.domain,
        d.context,
        d.sideA.scholars,
        d.sideA.regionLabel,
        d.sideA.stance,
        d.sideA.evidence,
        d.sideA.adoptedBy,
        d.sideB.scholars,
        d.sideB.regionLabel,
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

  const meseleById = useMemo(() => {
    const map = new Map<string, FiqhMesele>();
    for (const m of FIQH_MESELELER) {
      map.set(m.id, m);
    }
    return map;
  }, []);

  const handleSaveOpinion = (tabiin: TabiinProfile, opinion: TabiinOpinion) => {
    if (!onSaveTabiinNote) return;
    onSaveTabiinNote(
      `${opinion.code} · ${tabiin.name}: ${opinion.title}`,
      opinion.domain,
      `${opinion.classicalSource} (${tabiin.region} Mektebi)`,
      `Tâbiî Hükmü: ${opinion.ruling}\n\nDelil ve Metodoloji: ${opinion.evidenceAndMethod}\n\nDört Mezhebe Yansıması: ${opinion.madhhabReflection}`,
    );
    setSavedItemId(opinion.id);
    window.setTimeout(() => setSavedItemId((prev) => (prev === opinion.id ? null : prev)), 2400);
  };

  const handleSaveDebate = (debateId: string) => {
    if (!onSaveTabiinNote) return;
    const d = TABIIN_DEBATES.find((item) => item.id === debateId);
    if (!d) return;
    onSaveTabiinNote(
      `${d.code} · Tâbiûn İhtilafı: ${d.title}`,
      d.domain,
      d.source,
      `Bağlam: ${d.context}\n\n1. Görüş (${d.sideA.scholars}): ${d.sideA.stance} [${d.sideA.adoptedBy}]\n\n2. Görüş (${d.sideB.scholars}): ${d.sideB.stance} [${d.sideB.adoptedBy}]\n\nTarihsel Sonuç: ${d.historicalOutcome}`,
    );
    setSavedItemId(d.id);
    window.setTimeout(() => setSavedItemId((prev) => (prev === d.id ? null : prev)), 2400);
  };

  return (
    <div className="max-w-[1240px] mx-auto px-5 sm:px-8 pt-10 sm:pt-14 pb-20 space-y-10">
      {/* Header */}
      <header className="space-y-4 border-b border-[#E3DDD1] pb-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2 max-w-3xl">
            <p className="text-xs font-medium text-[#57534E]">
              Fıkhın İkinci Kuşağı · Sahâbeden Mezheplere Tedris Köprüsü (H. 40–150)
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#1C1917] tracking-tight leading-tight">
              Tâbiûn Fıkhı ve İlim Ekolleri
            </h1>
            <p className="text-sm sm:text-base text-[#57534E] leading-relaxed">
              Sahâbe neslinden devraldıkları nebevî mirası Medîne, Kûfe, Mekke, Basra ve Yemen
              merkezlerinde kurumsal fıkıh ekollerine dönüştüren müctehid tâbiîlerin fetvaları,
              Fukahâ-i Seb‘a ve dört mezhebe uzanan tedris zinciri.
            </p>
          </div>
          <div className="text-left sm:text-right shrink-0">
            <p dir="rtl" lang="ar" className="font-serif text-2xl sm:text-3xl text-[#14532D]">
              فقه التابعين ومدارس الأمصار
            </p>
            <p className="mt-1 text-xs text-[#78716C] tabular-nums">
              {TABIIN_PROFILES.length} Müctehid Tâbiî · {totalOpinionsCount} Klasik Görüş ·{' '}
              {TABIIN_DEBATES.length} Tâbiûn İhtilafı · {FUKAHA_SEBA.length} Fukahâ-i Seb‘a
            </p>
          </div>
        </div>

        {/* Sub-navigation Tabs */}
        <div
          role="tablist"
          aria-label="Tâbiûn fıkhı sekmeleri"
          className="pt-2 flex items-center gap-1 overflow-x-auto"
        >
          {(
            [
              { id: 'fetvalar', label: `01. Tâbiûn Fetvaları (${totalOpinionsCount})` },
              { id: 'ihtilaflar', label: `02. Tâbiûn İhtilafları (${TABIIN_DEBATES.length})` },
              { id: 'merkezler', label: '03. Fukahâ-i Seb‘a & Merkezler' },
              { id: 'usul', label: '04. Kavl-i Tâbiî & Mürsel Usûlü' },
            ] as { id: TabiinSubTab; label: string }[]
          ).map((tab) => {
            const active = subTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setSubTab(tab.id)}
                className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#14532D] text-white'
                    : 'text-[#57534E] hover:bg-[#F1EDE4] hover:text-[#1C1917]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </header>

      {/* TAB 1: TABIIN OPINIONS & PROFILES */}
      {subTab === 'fetvalar' && (
        <section className="space-y-8">
          {/* Filter Bar */}
          <div className="bg-white border border-[#E3DDD1] rounded-md p-4 sm:p-5 space-y-4">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              {/* Region filter */}
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0">
                <span className="text-xs font-medium text-[#78716C] mr-1 whitespace-nowrap shrink-0">
                  İlim Merkezi:
                </span>
                {REGION_FILTERS.map((region) => {
                  const active = selectedRegion === region;
                  return (
                    <button
                      key={region}
                      type="button"
                      onClick={() => {
                        setSelectedRegion(region);
                        setSelectedTabiinId('all');
                      }}
                      className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'bg-[#14532D] text-white'
                          : 'bg-[#FAF8F3] text-[#57534E] hover:bg-[#F1EDE4] hover:text-[#1C1917]'
                      }`}
                    >
                      {region}
                    </button>
                  );
                })}
              </div>

              {/* Search */}
              <div className="relative w-full lg:w-72 shrink-0">
                <Search
                  className="w-4 h-4 text-[#78716C] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Tâbiî, hüküm veya kaynak ara..."
                  aria-label="Tâbiûn görüşleri içinde ara"
                  className="w-full bg-[#FAF8F3] border border-[#D6CEBE] rounded-md pl-9 pr-3 py-2 text-sm text-[#1C1917] placeholder:text-[#A8A29E] focus:bg-white focus:outline-2 focus:outline-[#14532D]"
                />
              </div>
            </div>

            {/* Methodology Axis + Domain Filter */}
            <div className="pt-3 border-t border-[#EFEAE0] flex flex-col gap-3">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-xs font-medium text-[#78716C] mr-1 whitespace-nowrap shrink-0">
                  Metodoloji Ekseni:
                </span>
                {AXIS_FILTERS.map((axis) => {
                  const active = selectedAxis === axis;
                  return (
                    <button
                      key={axis}
                      type="button"
                      onClick={() => {
                        setSelectedAxis(axis);
                        setSelectedTabiinId('all');
                      }}
                      className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'bg-[#1E3A5F] text-white'
                          : 'text-[#57534E] hover:bg-[#FAF8F3] hover:text-[#1C1917]'
                      }`}
                    >
                      {axis}
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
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
                  {filteredOpinions.length} / {totalOpinionsCount} görüş
                </p>
              </div>
            </div>
          </div>

          {/* Tâbiûn Jurist Selector Grid */}
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-xs font-semibold text-[#57534E]">
                Müctehid Tâbiî Seçimi ({filteredTabiinProfiles.length} Fakih)
              </h2>
              {selectedTabiinId !== 'all' && (
                <button
                  type="button"
                  onClick={() => setSelectedTabiinId('all')}
                  className="text-xs font-medium text-[#14532D] hover:underline cursor-pointer"
                >
                  Tüm Tâbiîleri Göster
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              {filteredTabiinProfiles.map((tabiin) => {
                const selected = selectedTabiinId === tabiin.id;
                return (
                  <button
                    key={tabiin.id}
                    type="button"
                    onClick={() =>
                      setSelectedTabiinId((prev) => (prev === tabiin.id ? 'all' : tabiin.id))
                    }
                    className={`text-left p-4 rounded-md border transition-colors cursor-pointer ${
                      selected
                        ? 'bg-[#14532D] text-white border-[#14532D]'
                        : 'bg-white text-[#1C1917] border-[#E3DDD1] hover:border-[#14532D]/50 hover:bg-[#FAF8F3]'
                    }`}
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <span
                        className={`text-[11px] font-medium ${
                          selected ? 'text-white/80' : 'text-[#78716C]'
                        }`}
                      >
                        {tabiin.region}
                      </span>
                      <span
                        className={`font-mono text-[11px] tabular-nums ${
                          selected ? 'text-white/85' : 'text-[#57534E]'
                        }`}
                      >
                        ö. {tabiin.deathHijri}/{tabiin.deathMiladi}
                      </span>
                    </div>
                    <p className="mt-1 font-serif text-base font-semibold leading-snug">
                      {tabiin.name}
                    </p>
                    <p
                      dir="rtl"
                      lang="ar"
                      className={`mt-0.5 font-serif text-xs ${
                        selected ? 'text-white/80' : 'text-[#78716C]'
                      }`}
                    >
                      {tabiin.arabicName}
                    </p>
                    <p
                      className={`mt-2 text-[11px] truncate ${
                        selected ? 'text-white/90' : 'text-[#57534E]'
                      }`}
                    >
                      {tabiin.schoolAxis} · {tabiin.opinions.length} görüş
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Tâbiî Biography & Lineage Panel */}
          {activeTabiinProfile && (
            <article className="bg-white border border-[#E3DDD1] rounded-md p-6 sm:p-8 space-y-6">
              <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 pb-5 border-b border-[#EFEAE0]">
                <div className="space-y-1.5">
                  <p className="text-xs text-[#57534E]">
                    {activeTabiinProfile.tabaka} · {activeTabiinProfile.region} Mektebi ·{' '}
                    {activeTabiinProfile.schoolAxis} ·{' '}
                    <span className="font-mono tabular-nums">
                      ö. H. {activeTabiinProfile.deathHijri} / M. {activeTabiinProfile.deathMiladi}
                    </span>
                  </p>
                  <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1C1917]">
                    {activeTabiinProfile.name}
                  </h2>
                  <p className="text-xs sm:text-sm text-[#57534E]">
                    {activeTabiinProfile.fullName} —{' '}
                    <span className="text-[#14532D] font-medium">
                      {activeTabiinProfile.epithet}
                    </span>
                  </p>
                </div>

                <div className="flex flex-col items-start lg:items-end gap-2 shrink-0">
                  <p dir="rtl" lang="ar" className="font-serif text-2xl text-[#57534E]">
                    {activeTabiinProfile.arabicName}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSelectedTabiinId('all')}
                    className="text-xs font-medium text-[#14532D] hover:underline cursor-pointer"
                  >
                    ← Tüm Tâbiîlere Dön
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-7 space-y-4">
                  <p className="text-sm sm:text-[15px] text-[#292524] leading-relaxed">
                    <GlossaryText text={activeTabiinProfile.biography} />
                  </p>
                  <div className="p-4 bg-[#FAF8F3] border border-[#E3DDD1] rounded-md space-y-2">
                    <p className="text-xs font-semibold text-[#14532D]">
                      İçtihat Metodolojisi ve Ayırt Edici İlkeleri
                    </p>
                    <p className="text-xs text-[#44403C] leading-relaxed">
                      {activeTabiinProfile.methodologySummary}
                    </p>
                    <ul className="pt-1 space-y-1.5 text-xs text-[#292524]">
                      {activeTabiinProfile.keyPrinciples.map((p, idx) => (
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
                  <div className="p-4 bg-[#FAF8F3] border border-[#E3DDD1] rounded-md space-y-2">
                    <p className="text-[11px] font-semibold text-[#57534E]">
                      Sahâbe Hocaları (İlim Senedi)
                    </p>
                    <div className="flex flex-wrap gap-x-3 gap-y-1.5 text-xs sm:text-sm">
                      {activeTabiinProfile.sahabeTeachers.map((teacher, idx) =>
                        teacher.sahabeId && onOpenSahabe ? (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => onOpenSahabe(teacher.sahabeId!)}
                            className="font-semibold text-[#14532D] hover:underline cursor-pointer"
                          >
                            {teacher.name}
                          </button>
                        ) : (
                          <span key={idx} className="text-[#44403C]">
                            {teacher.name}
                          </span>
                        ),
                      )}
                    </div>
                  </div>

                  <div className="p-4 bg-[#FAF8F3] border border-[#E3DDD1] rounded-md space-y-1.5">
                    <p className="text-[11px] font-semibold text-[#1E3A5F]">
                      Mezhep İmamlarına Uzanan Öğrencileri
                    </p>
                    <p className="text-xs sm:text-sm text-[#44403C] leading-relaxed">
                      {activeTabiinProfile.madhhabStudents}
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
              <p className="font-serif text-xl text-[#1C1917]">
                Eşleşen tâbiûn görüşü bulunamadı
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedRegion('Tümü');
                  setSelectedAxis('Tümü');
                  setSelectedTabiinId('all');
                  setSelectedDomain('Tümü');
                  setQuery('');
                }}
                className="mt-3 px-4 py-2 text-xs font-medium text-white bg-[#14532D] rounded-md cursor-pointer"
              >
                Filtreleri Temizle
              </button>
            </div>
          ) : (
            <div className="space-y-5">
              {displayedOpinions.map(({ tabiin, opinion }) => {
                const linkedMesele = opinion.linkedMeseleId
                  ? meseleById.get(opinion.linkedMeseleId)
                  : undefined;
                const isSaved = savedItemId === opinion.id;

                return (
                  <article
                    key={opinion.id}
                    id={`tabiin-opinion-${opinion.id}`}
                    className="bg-white border border-[#E3DDD1] rounded-md p-5 sm:p-6 space-y-4"
                  >
                    {/* Top Metadata */}
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#EFEAE0]">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#57534E]">
                        <span className="font-mono font-semibold text-[#14532D] tabular-nums">
                          {opinion.code}
                        </span>
                        <span aria-hidden="true">·</span>
                        <button
                          type="button"
                          onClick={() => setSelectedTabiinId(tabiin.id)}
                          className="font-semibold text-[#1C1917] hover:text-[#14532D] hover:underline cursor-pointer"
                        >
                          {tabiin.name}
                        </button>
                        <span aria-hidden="true">·</span>
                        <span>{tabiin.region}</span>
                        <span aria-hidden="true">·</span>
                        <span>{opinion.domain}</span>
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

                    {/* 2-Column Ruling vs Madhhab Reflection */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="p-4 bg-[#FAF8F3] border border-[#E3DDD1] rounded-md space-y-1.5">
                        <p className="text-[11px] font-semibold text-[#14532D]">
                          Tâbiî İçtihadı ve Fetvası
                        </p>
                        <p className="text-xs sm:text-[13.5px] text-[#1C1917] leading-relaxed">
                          <GlossaryText text={opinion.ruling} />
                        </p>
                      </div>

                      <div className="p-4 bg-[#FAF8F3] border border-[#E3DDD1] rounded-md space-y-1.5">
                        <p className="text-[11px] font-semibold text-[#1E3A5F]">
                          Dört Mezhebe İntikali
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

                    {/* Footer: Source + Cross-links + Save */}
                    <div className="pt-3 border-t border-[#EFEAE0] flex flex-wrap items-center justify-between gap-3 text-xs">
                      <p className="text-[#57534E] inline-flex items-center gap-1.5">
                        <BookOpen className="w-3.5 h-3.5 text-[#78716C] shrink-0" aria-hidden="true" />
                        <span>{opinion.classicalSource}</span>
                      </p>

                      <div className="flex flex-wrap items-center gap-3">
                        {opinion.linkedSahabeId && onOpenSahabe && (
                          <button
                            type="button"
                            onClick={() => onOpenSahabe(opinion.linkedSahabeId!)}
                            className="inline-flex items-center gap-1 font-semibold text-[#78350F] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            <span>Sahâbe Köküne Git</span>
                            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                        )}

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

                        {onSaveTabiinNote && (
                          <button
                            type="button"
                            onClick={() => handleSaveOpinion(tabiin, opinion)}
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
                    Toplam{' '}
                    <span className="font-semibold text-[#1C1917]">{filteredOpinions.length}</span>{' '}
                    görüşten{' '}
                    <span className="font-semibold text-[#14532D]">
                      {displayedOpinions.length}
                    </span>{' '}
                    tanesi görüntüleniyor
                  </p>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setVisibleCount((prev) => prev + 20)}
                      className="px-4 py-2 text-xs font-semibold text-white bg-[#14532D] hover:bg-[#114223] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Sonraki {Math.min(20, filteredOpinions.length - displayedOpinions.length)}{' '}
                      Görüşü Göster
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

      {/* TAB 2: TABIIN DEBATES */}
      {subTab === 'ihtilaflar' && (
        <section className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917]">
                Tâbiûn Dönemi İhtilafları ve Ekol Ayrışmaları
              </h2>
              <p className="mt-1 text-sm text-[#57534E]">
                Medîne Ehl-i Hadîs ve Kûfe Ehl-i Re’y ekollerini olgunlaştıran, doğrudan dört
                Sünnî mezhebe şekil veren temel tâbiûn münazaraları.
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
                placeholder="İhtilaf veya tâbiî ara..."
                aria-label="Tâbiûn ihtilafları içinde ara"
                className="w-full bg-white border border-[#D6CEBE] rounded-md pl-9 pr-3 py-2 text-sm text-[#1C1917] placeholder:text-[#A8A29E] focus:outline-2 focus:outline-[#14532D]"
              />
            </div>
          </div>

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
              {filteredDebates.length} / {TABIIN_DEBATES.length} ihtilaf listeleniyor
            </p>
          </div>

          {filteredDebates.length === 0 ? (
            <div className="py-12 text-center bg-white border border-[#E3DDD1] rounded-md px-5">
              <Scale className="w-6 h-6 text-[#78716C] mx-auto mb-2" aria-hidden="true" />
              <p className="font-serif text-xl text-[#1C1917]">
                Eşleşen tâbiûn ihtilafı bulunamadı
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
              {filteredDebates.map((debate) => {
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
                      <div className="p-4 bg-[#FAF8F3] border border-[#E3DDD1] rounded-md space-y-2">
                        <div className="flex flex-wrap items-baseline justify-between gap-1">
                          <p className="text-xs font-semibold text-[#14532D]">
                            1. Ekol · {debate.sideA.scholars}
                          </p>
                          <span className="text-[11px] text-[#78716C]">
                            {debate.sideA.regionLabel}
                          </span>
                        </div>
                        <p className="text-xs sm:text-[13.5px] text-[#1C1917] leading-relaxed">
                          {debate.sideA.stance}
                        </p>
                        <p className="text-xs text-[#57534E] leading-relaxed">
                          <span className="font-semibold text-[#292524]">Delil: </span>
                          {debate.sideA.evidence}
                        </p>
                        <p className="pt-1.5 border-t border-[#E3DDD1] text-[11px] text-[#14532D] font-medium">
                          Benimseyen Mezhep: {debate.sideA.adoptedBy}
                        </p>
                      </div>

                      <div className="p-4 bg-[#FAF8F3] border border-[#E3DDD1] rounded-md space-y-2">
                        <div className="flex flex-wrap items-baseline justify-between gap-1">
                          <p className="text-xs font-semibold text-[#1E3A5F]">
                            2. Ekol · {debate.sideB.scholars}
                          </p>
                          <span className="text-[11px] text-[#78716C]">
                            {debate.sideB.regionLabel}
                          </span>
                        </div>
                        <p className="text-xs sm:text-[13.5px] text-[#1C1917] leading-relaxed">
                          {debate.sideB.stance}
                        </p>
                        <p className="text-xs text-[#57534E] leading-relaxed">
                          <span className="font-semibold text-[#292524]">Delil: </span>
                          {debate.sideB.evidence}
                        </p>
                        <p className="pt-1.5 border-t border-[#E3DDD1] text-[11px] text-[#1E3A5F] font-medium">
                          Benimseyen Mezhep: {debate.sideB.adoptedBy}
                        </p>
                      </div>
                    </div>

                    <div className="text-xs sm:text-sm text-[#44403C] leading-relaxed">
                      <span className="font-semibold text-[#1C1917]">Tarihsel Sonuç: </span>
                      <GlossaryText text={debate.historicalOutcome} />
                    </div>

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

                        {onSaveTabiinNote && (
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
            </div>
          )}
        </section>
      )}

      {/* TAB 3: FUKAHA-I SEB'A & REGIONAL CENTERS */}
      {subTab === 'merkezler' && (
        <section className="space-y-12">
          {/* Section A: Fukahâ-i Seb'a */}
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
              <div>
                <p className="text-xs font-medium text-[#57534E]">
                  Hicrî I. Asrın Sonu · Medîne Fetva ve İlmiye Heyeti
                </p>
                <h2 className="mt-1 font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917]">
                  Medîne’nin Yedi Fakihi (Fukahâ-i Seb‘a)
                </h2>
              </div>
              <p dir="rtl" lang="ar" className="font-serif text-xl text-[#14532D]">
                فقهاء المدينة السبعة
              </p>
            </div>

            <div className="bg-white border border-[#E3DDD1] rounded-md overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#D6CEBE] bg-[#FAF8F3] text-xs font-semibold text-[#57534E]">
                    <th className="py-3 px-4 whitespace-nowrap">Sıra</th>
                    <th className="py-3 px-4 whitespace-nowrap">Fakih</th>
                    <th className="py-3 px-4 whitespace-nowrap">Vefat</th>
                    <th className="py-3 px-4">Başlıca Sahâbe Hocaları</th>
                    <th className="py-3 px-4">Fıkıhtaki Ayırt Edici Rolü</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EFEAE0] text-xs sm:text-sm">
                  {FUKAHA_SEBA.map((item) => (
                    <tr key={item.order} className="align-top">
                      <td className="py-3.5 px-4 font-mono text-xs text-[#14532D] tabular-nums">
                        0{item.order}.
                      </td>
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        {item.linkedTabiinId ? (
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedRegion('Tümü');
                              setSelectedAxis('Tümü');
                              setSelectedTabiinId(item.linkedTabiinId!);
                              setSubTab('fetvalar');
                              window.scrollTo({ top: 0, behavior: 'smooth' });
                            }}
                            className="font-serif font-semibold text-[#14532D] hover:underline cursor-pointer text-left"
                          >
                            {item.name}
                          </button>
                        ) : (
                          <span className="font-serif font-semibold text-[#1C1917]">
                            {item.name}
                          </span>
                        )}
                        <p dir="rtl" lang="ar" className="font-serif text-xs text-[#78716C] mt-0.5">
                          {item.arabicName}
                        </p>
                      </td>
                      <td className="py-3.5 px-4 font-mono text-xs text-[#57534E] whitespace-nowrap tabular-nums">
                        H. {item.deathHijri} / M. {item.deathMiladi}
                      </td>
                      <td className="py-3.5 px-4 text-[#44403C] leading-relaxed">
                        {item.primaryTeachers}
                      </td>
                      <td className="py-3.5 px-4 text-[#292524] leading-relaxed">
                        {item.distinctiveRole}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Section B: 5 Regional Centers */}
          <div className="pt-8 border-t border-[#E3DDD1] space-y-4">
            <div>
              <p className="text-xs font-medium text-[#57534E]">
                Üç Kuşak İntikal Haritası · Sahâbe → Tâbiûn → Mezhep İmamları
              </p>
              <h2 className="mt-1 font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917]">
                Beş Klasik Tâbiûn İlim Merkezi
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {TABIIN_CENTER_LINEAGES.map((center) => (
                <div
                  key={center.region}
                  className="bg-white border border-[#E3DDD1] rounded-md p-6 space-y-3"
                >
                  <div className="flex items-baseline justify-between gap-2 pb-2.5 border-b border-[#EFEAE0]">
                    <div>
                      <h3 className="font-serif text-xl font-semibold text-[#1C1917]">
                        {center.region} Mektebi
                      </h3>
                      <p className="text-[11px] font-medium text-[#1E3A5F] mt-0.5">
                        {center.axis}
                      </p>
                    </div>
                    <span dir="rtl" lang="ar" className="font-serif text-base text-[#78716C]">
                      {center.arabicRegion}
                    </span>
                  </div>

                  <dl className="space-y-2 text-xs sm:text-[13.5px]">
                    <div>
                      <dt className="font-semibold text-[#78350F]">Sahâbe Kökleri</dt>
                      <dd className="text-[#1C1917] mt-0.5">{center.sahabeRoots}</dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-[#14532D]">Öncü Tâbiûn Fakihleri</dt>
                      <dd className="text-[#44403C] mt-0.5">{center.keyTabiin}</dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-[#1E3A5F]">Mezhep ve Tedvîn Hasadı</dt>
                      <dd className="text-[#1C1917] mt-0.5">{center.madhhabHarvest}</dd>
                    </div>
                    <div className="pt-2 border-t border-[#EFEAE0]">
                      <dt className="font-semibold text-[#57534E]">Ayırt Edici Metodoloji</dt>
                      <dd className="text-[#44403C] mt-0.5 leading-relaxed">
                        {center.distinguishingTrait}
                      </dd>
                    </div>
                  </dl>

                  <button
                    type="button"
                    onClick={() => {
                      setSelectedRegion(center.region);
                      setSelectedAxis('Tümü');
                      setSelectedTabiinId('all');
                      setSubTab('fetvalar');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="pt-1 inline-flex items-center gap-1 text-xs font-semibold text-[#14532D] hover:underline cursor-pointer"
                  >
                    <span>{center.region} Tâbiîlerini Listele</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* TAB 4: USUL OF KAVL-I TABII & MURSEL HADITH */}
      {subTab === 'usul' && (
        <section className="space-y-10">
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-[#57534E]">
                  Fıkıh Usûlü · Kavl-i Tâbiî ve Mürsel Rivayetlerin Değerlendirilmesi
                </p>
                <h2 className="mt-1 font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917]">
                  Tâbiî Kavli ve Mürsel Hadisin Dört Mezhepteki Yeri
                </h2>
              </div>

              {onOpenUsulSource && (
                <button
                  type="button"
                  onClick={() => onOpenUsulSource('sunnet')}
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
                    <th className="py-3 px-4">Kavl-i Tâbiî (Tâbiî Görüşü) Tutumu</th>
                    <th className="py-3 px-4">Mürsel Hadis (Tâbiî Mürseli) Tutumu</th>
                    <th className="py-3 px-4">Usûlî Gerekçe</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EFEAE0] text-xs sm:text-sm">
                  {TABIIN_USUL_MATRIX.map((row) => (
                    <tr key={row.madhhab} className="align-top">
                      <td className="py-4 px-4 whitespace-nowrap font-serif font-semibold text-[#1C1917]">
                        {row.madhhabLabel}
                      </td>
                      <td className="py-4 px-4 text-[#44403C] leading-relaxed">
                        <GlossaryText text={row.kavlTabiiStance} />
                      </td>
                      <td className="py-4 px-4 text-[#1C1917] leading-relaxed">
                        <GlossaryText text={row.murselHadithStance} />
                      </td>
                      <td className="py-4 px-4 text-xs text-[#1E3A5F] italic leading-relaxed">
                        {row.keyReason}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* 3-Generation Bridge Callout */}
          <div className="bg-white border border-[#E3DDD1] rounded-md p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-2 text-[#14532D]">
              <Users className="w-4 h-4 shrink-0" aria-hidden="true" />
              <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#1C1917]">
                Klasik Fıkıhta Üç Kuşak İlim İntikali
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs sm:text-sm">
              <div className="p-4 bg-[#FAF8F3] border border-[#E3DDD1] rounded-md space-y-1.5">
                <p className="font-mono text-[11px] font-semibold text-[#78350F]">
                  01. SAHÂBE NESLİ (H. 11–110)
                </p>
                <p className="text-[#44403C] leading-relaxed">
                  Vahye ve nebevî tatbikata doğrudan tanıklık eden Hz. Ömer, Hz. Ali, Hz. Âişe,
                  İbn Mes‘ûd, İbn Ömer, İbn Abbâs ve Zeyd b. Sâbit fetih şehirlerinde ilk ilim
                  halkalarını kurdu.
                </p>
              </div>
              <div className="p-4 bg-[#FAF8F3] border border-[#E3DDD1] rounded-md space-y-1.5">
                <p className="font-mono text-[11px] font-semibold text-[#14532D]">
                  02. TÂBİÛN KÖPRÜSÜ (H. 40–150)
                </p>
                <p className="text-[#44403C] leading-relaxed">
                  Saîd b. el-Müseyyeb, İbrâhim en-Nehaî, Şüreyh, Atâ, Hasan-ı Basrî ve Zührî
                  sahâbe fetvalarını toplayıp tasnif etti, ilk hadis tedvînini ve bölgesel içtihat
                  usûllerini oluşturdu.
                </p>
              </div>
              <div className="p-4 bg-[#FAF8F3] border border-[#E3DDD1] rounded-md space-y-1.5">
                <p className="font-mono text-[11px] font-semibold text-[#1E3A5F]">
                  03. MÜCTEHİD MEZHEPLER (H. 120–241)
                </p>
                <p className="text-[#44403C] leading-relaxed">
                  İmam Ebû Hanîfe (Nehaî–Hammâd zinciri), İmam Mâlik (Fukahâ-i Seb‘a–Zührî), İmam
                  Şâfiî (Mekke–Medîne–Irak sentezi) ve İmam Ahmed bu birikimi sistematik mezhep
                  külliye ve usûllerine kavuşturdu.
                </p>
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
