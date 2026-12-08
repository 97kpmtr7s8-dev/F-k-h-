import { useEffect, useMemo, useState } from 'react';
import {
  ArrowUpRight,
  BookmarkPlus,
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  ExternalLink,
  RotateCcw,
  Scale,
  X,
} from 'lucide-react';
import { FIQH_MESELELER, MADHHAB_META } from '../data/meseleler';
import { resolveShamelaLinksForCitation } from '../data/shamelaCitations';
import { MECELLE_KAIDELERI } from '../data/usulAndKaideler';
import type { FiqhMesele, MadhhabId } from '../types/fiqh';
import { GlossaryText } from './GlossaryText';
import {
  IstisareRadialChart,
  type DeliberationTag,
} from './IstisareRadialChart';

interface IstisareModuViewProps {
  mesele: FiqhMesele;
  glossaryEnabled: boolean;
  onExit: () => void;
  onSwitchMesele?: (mesele: FiqhMesele) => void;
  onOpenKaide: (kaideId: string) => void;
  onSaveConsultationNote: (mesele: FiqhMesele, noteText: string) => void;
}

const ALL_SCHOOLS: MadhhabId[] = ['hanefi', 'safii', 'maliki', 'hanbeli'];
type ReasoningAxis =
  | 'Nassın Zâhiri'
  | 'İllet ve Kıyâs'
  | 'Teysîr ve Hâcet'
  | 'Makâsıd ve Maslahat'
  | 'Sedd-i Zerâi’ / İhtiyat';

const DELIBERATION_TAGS: {
  id: DeliberationTag;
  label: string;
  activeClass: string;
}[] = [
  {
    id: 'racih',
    label: 'Râcih / Tercih',
    activeClass: 'bg-[#14532D] text-white border-[#14532D]',
  },
  {
    id: 'ruhsat',
    label: 'Ruhsat / Kolaylık',
    activeClass: 'bg-[#1E3A5F] text-white border-[#1E3A5F]',
  },
  {
    id: 'ihtiyat',
    label: 'İhtiyat',
    activeClass: 'bg-[#854D0E] text-white border-[#854D0E]',
  },
];

const REASONING_AXES: ReasoningAxis[] = [
  'Nassın Zâhiri',
  'İllet ve Kıyâs',
  'Teysîr ve Hâcet',
  'Makâsıd ve Maslahat',
  'Sedd-i Zerâi’ / İhtiyat',
];

interface SavedDeliberationState {
  tags: Record<MadhhabId, DeliberationTag>;
  weights: Record<MadhhabId, number>;
  axis: ReasoningAxis;
  summaryNote: string;
}

const DEFAULT_TAGS: Record<MadhhabId, DeliberationTag> = {
  hanefi: 'none',
  safii: 'none',
  maliki: 'none',
  hanbeli: 'none',
};

const DEFAULT_WEIGHTS: Record<MadhhabId, number> = {
  hanefi: 5,
  safii: 5,
  maliki: 5,
  hanbeli: 5,
};

function getStorageKey(meseleId: string): string {
  return `mizan_istisare_v1_${meseleId}`;
}

function loadDeliberationState(meseleId: string): SavedDeliberationState {
  try {
    const raw = window.localStorage.getItem(getStorageKey(meseleId));
    if (!raw) {
      return {
        tags: { ...DEFAULT_TAGS },
        weights: { ...DEFAULT_WEIGHTS },
        axis: 'Makâsıd ve Maslahat',
        summaryNote: '',
      };
    }
    const parsed = JSON.parse(raw) as Partial<SavedDeliberationState>;
    return {
      tags: {
        hanefi: parsed.tags?.hanefi ?? 'none',
        safii: parsed.tags?.safii ?? 'none',
        maliki: parsed.tags?.maliki ?? 'none',
        hanbeli: parsed.tags?.hanbeli ?? 'none',
      },
      weights: {
        hanefi: typeof parsed.weights?.hanefi === 'number' ? parsed.weights.hanefi : 5,
        safii: typeof parsed.weights?.safii === 'number' ? parsed.weights.safii : 5,
        maliki: typeof parsed.weights?.maliki === 'number' ? parsed.weights.maliki : 5,
        hanbeli: typeof parsed.weights?.hanbeli === 'number' ? parsed.weights.hanbeli : 5,
      },
      axis: parsed.axis ?? 'Makâsıd ve Maslahat',
      summaryNote: typeof parsed.summaryNote === 'string' ? parsed.summaryNote : '',
    };
  } catch {
    return {
      tags: { ...DEFAULT_TAGS },
      weights: { ...DEFAULT_WEIGHTS },
      axis: 'Makâsıd ve Maslahat',
      summaryNote: '',
    };
  }
}

export function IstisareModuView({
  mesele,
  glossaryEnabled,
  onExit,
  onSwitchMesele,
  onOpenKaide,
  onSaveConsultationNote,
}: IstisareModuViewProps) {
  const [selectedSchools, setSelectedSchools] = useState<MadhhabId[]>(ALL_SCHOOLS);
  const [tableLayout, setTableLayout] = useState<'rows' | 'columns'>('rows');
  const [showDetailedInTable, setShowDetailedInTable] = useState(true);
  const [referencesOpen, setReferencesOpen] = useState(false);
  const [deliberation, setDeliberation] = useState<SavedDeliberationState>(() =>
    loadDeliberationState(mesele.id),
  );
  const [copied, setCopied] = useState(false);
  const [savedToDefter, setSavedToDefter] = useState(false);

  useEffect(() => {
    setDeliberation(loadDeliberationState(mesele.id));
    setSelectedSchools(ALL_SCHOOLS);
  }, [mesele.id]);

  useEffect(() => {
    try {
      window.localStorage.setItem(getStorageKey(mesele.id), JSON.stringify(deliberation));
    } catch {
      // Ignore storage quota errors
    }
  }, [mesele.id, deliberation]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onExit();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onExit]);

  const visibleSchools = useMemo(
    () => ALL_SCHOOLS.filter((id) => selectedSchools.includes(id)),
    [selectedSchools],
  );

  const relatedKaideler = useMemo(
    () => MECELLE_KAIDELERI.filter((k) => mesele.relatedKaideIds.includes(k.id)),
    [mesele.relatedKaideIds],
  );

  const taggedEntries = useMemo(() => {
    return ALL_SCHOOLS.filter((id) => deliberation.tags[id] !== 'none').map((id) => ({
      schoolId: id,
      name: MADHHAB_META[id].name,
      tag: deliberation.tags[id],
      tagLabel:
        DELIBERATION_TAGS.find((t) => t.id === deliberation.tags[id])?.label ?? '',
    }));
  }, [deliberation.tags]);

  const toggleSchool = (schoolId: MadhhabId) => {
    setSelectedSchools((prev) => {
      if (prev.includes(schoolId)) {
        if (prev.length <= 2) return prev;
        return prev.filter((id) => id !== schoolId);
      }
      return [...prev, schoolId];
    });
  };

  const setSchoolTag = (schoolId: MadhhabId, tag: DeliberationTag) => {
    setDeliberation((prev) => ({
      ...prev,
      tags: {
        ...prev.tags,
        [schoolId]: prev.tags[schoolId] === tag ? 'none' : tag,
      },
    }));
  };

  const handleChangeWeight = (schoolId: MadhhabId, value: number) => {
    setDeliberation((prev) => ({
      ...prev,
      weights: {
        ...prev.weights,
        [schoolId]: Math.min(10, Math.max(1, value)),
      },
    }));
  };

  const handleResetWeights = () => {
    setDeliberation((prev) => ({
      ...prev,
      weights: { ...DEFAULT_WEIGHTS },
    }));
  };

  const handleResetDeliberation = () => {
    setDeliberation({
      tags: { ...DEFAULT_TAGS },
      weights: { ...DEFAULT_WEIGHTS },
      axis: 'Makâsıd ve Maslahat',
      summaryNote: '',
    });
  };

  const buildConsultationReport = () => {
    const lines: string[] = [
      `İSTİŞARE TUTANAĞI · ${mesele.code} — ${mesele.title}`,
      `Fıkıh Babı: ${mesele.domain} · İttifak Durumu: ${mesele.consensusStatus}`,
      `Tercih / Değerlendirme Ekseni: ${deliberation.axis}`,
      '',
      '— MEZHEPLERİN KARŞILAŞTIRMALI GÖRÜŞLERİ —',
    ];

    for (const schoolId of visibleSchools) {
      const meta = MADHHAB_META[schoolId];
      const op = mesele.opinions[schoolId];
      const tag = deliberation.tags[schoolId];
      const tagLabel =
        tag !== 'none'
          ? ` [${DELIBERATION_TAGS.find((t) => t.id === tag)?.label ?? ''}]`
          : '';
      lines.push(`■ ${meta.name} Mezhebi${tagLabel}`);
      lines.push(`  Hüküm: ${op.rulingSummary}`);
      lines.push(`  Delil: ${op.evidence}`);
      lines.push(`  İstidlâl: ${op.reasoning}`);
      lines.push(`  Kaynak: ${op.classicalSource}`);
      lines.push('');
    }

    lines.push('— ÇAĞDAŞ TATBİKAT BAĞLAMI —');
    lines.push(mesele.contemporaryNote);

    if (deliberation.summaryNote.trim()) {
      lines.push('');
      lines.push('— MÜZAKERE VE TERCİH NOTU —');
      lines.push(deliberation.summaryNote.trim());
    }

    return lines.join('\n');
  };

  const handleCopyReport = async () => {
    try {
      await navigator.clipboard.writeText(buildConsultationReport());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSaveToDefter = () => {
    onSaveConsultationNote(mesele, buildConsultationReport());
    setSavedToDefter(true);
    setTimeout(() => setSavedToDefter(false), 2400);
  };

  return (
    <section
      aria-label="Fıkhî İstişare Modu"
      className="space-y-8 pb-12"
    >
      {/* Consultation Folio Header */}
      <header className="bg-white border border-[#D6CEBE] rounded-md p-6 sm:p-8 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 pb-5 border-b border-[#EFEAE0]">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#57534E] mb-2">
              <span className="inline-flex items-center gap-1.5 font-semibold text-[#1E3A5F]">
                <Scale className="w-3.5 h-3.5" aria-hidden="true" />
                İstişare Modu
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-mono text-[11px] text-[#14532D] font-medium tabular-nums">
                {mesele.code}
              </span>
              <span aria-hidden="true">·</span>
              <span>{mesele.domain}</span>
              <span aria-hidden="true">·</span>
              <span>{mesele.consensusStatus}</span>
            </div>

            <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1C1917] leading-tight">
              {mesele.title}
            </h1>
            <p dir="rtl" lang="ar" className="mt-1.5 font-serif text-xl text-[#57534E] text-left">
              {mesele.arabicTitle}
            </p>
            <p className="mt-3 text-sm text-[#44403C] leading-relaxed max-w-3xl">
              <GlossaryText text={mesele.summary} enabled={glossaryEnabled} />
            </p>

            {onSwitchMesele && (
              <div className="mt-4 flex flex-wrap items-center gap-2.5">
                <label
                  htmlFor="istisare-mesele-secici"
                  className="text-xs font-medium text-[#57534E] whitespace-nowrap"
                >
                  Mesele Değiştir:
                </label>
                <select
                  id="istisare-mesele-secici"
                  value={mesele.id}
                  onChange={(e) => {
                    const target = FIQH_MESELELER.find((m) => m.id === e.target.value);
                    if (target) onSwitchMesele(target);
                  }}
                  className="max-w-full sm:max-w-md bg-[#FAF8F3] border border-[#D6CEBE] rounded-md px-3 py-1.5 text-xs font-medium text-[#1C1917] focus:outline-2 focus:outline-[#1E3A5F] cursor-pointer"
                >
                  {FIQH_MESELELER.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.code} · {item.title}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleCopyReport}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#1C1917] bg-[#F9F7F2] border border-[#D6CEBE] hover:border-[#14532D] hover:text-[#14532D] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#14532D]" aria-hidden="true" />
                  <span>Tutanak Kopyalandı</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Tutanağı Kopyala</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleSaveToDefter}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-white bg-[#14532D] hover:bg-[#0F3F22] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {savedToDefter ? (
                <>
                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Deftere Kaydedildi</span>
                </>
              ) : (
                <>
                  <BookmarkPlus className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Tutanağı Deftere Aktar</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={onExit}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-white bg-[#1C1917] hover:bg-[#44403C] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" />
              <span>İstişareden Çık</span>
            </button>
          </div>
        </div>

        {/* Collapsible Primary Texts & Mecelle Maxims Reference Bar */}
        <div>
          <button
            type="button"
            aria-expanded={referencesOpen}
            onClick={() => setReferencesOpen((prev) => !prev)}
            className="w-full flex items-center justify-between gap-3 py-1 text-left text-xs font-medium text-[#1E3A5F] hover:text-[#14532D] transition-colors cursor-pointer"
          >
            <span>
              Dayanak Nasslar ({mesele.primaryTexts.length}) ve İlgili Mecelle Kaideleri (
              {relatedKaideler.length}) — İstişare Referans Çerçevesi
            </span>
            {referencesOpen ? (
              <ChevronUp className="w-4 h-4 shrink-0" aria-hidden="true" />
            ) : (
              <ChevronDown className="w-4 h-4 shrink-0" aria-hidden="true" />
            )}
          </button>

          {referencesOpen && (
            <div className="mt-4 pt-4 border-t border-[#EFEAE0] grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-7 space-y-3">
                <h2 className="text-xs font-semibold text-[#57534E]">Dayanak Nasslar ve Eserler</h2>
                <ul className="space-y-2.5">
                  {mesele.primaryTexts.map((src, idx) => (
                    <li
                      key={idx}
                      className="p-3 bg-[#F9F7F2] border border-[#E3DDD1] rounded text-xs"
                    >
                      <span className="font-semibold text-[#1E3A5F]">{src.type}</span>
                      <span className="mx-1.5 text-[#A8A29E]" aria-hidden="true">
                        ·
                      </span>
                      <span className="font-mono text-[11px] text-[#57534E]">{src.reference}</span>
                      <p className="mt-1 font-serif italic text-sm text-[#292524] leading-relaxed">
                        “<GlossaryText text={src.text} enabled={glossaryEnabled} />”
                      </p>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-5 space-y-3">
                <h2 className="text-xs font-semibold text-[#57534E]">İlgili Mecelle Kaideleri</h2>
                {relatedKaideler.length === 0 ? (
                  <p className="text-xs text-[#78716C]">
                    Bu meseleye doğrudan bağlanmış Mecelle maddesi bulunmamaktadır.
                  </p>
                ) : (
                  <div className="space-y-2">
                    {relatedKaideler.map((kaide) => (
                      <button
                        key={kaide.id}
                        type="button"
                        onClick={() => onOpenKaide(kaide.id)}
                        className="w-full text-left p-3 bg-[#F9F7F2] hover:bg-[#F1EDE4] border border-[#E3DDD1] rounded transition-colors flex items-start justify-between gap-3 cursor-pointer"
                      >
                        <div className="min-w-0">
                          <span className="block font-mono text-[11px] text-[#14532D] font-medium tabular-nums">
                            Mecelle Madde {kaide.articleNumber}
                          </span>
                          <span className="block font-serif text-sm font-medium text-[#1C1917] mt-0.5">
                            {kaide.turkishText}
                          </span>
                        </div>
                        <ArrowUpRight className="w-3.5 h-3.5 text-[#57534E] shrink-0 mt-1" aria-hidden="true" />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </header>

      {/* D3.js Interactive Radial Madhhab Weight Chart */}
      <IstisareRadialChart
        mesele={mesele}
        visibleSchools={visibleSchools}
        tags={deliberation.tags}
        customWeights={deliberation.weights}
        onChangeCustomWeight={handleChangeWeight}
        onResetCustomWeights={handleResetWeights}
        onSelectSchoolTag={setSchoolTag}
      />

      {/* Consultation Table Controls & Comparative Table */}
      <div className="bg-white border border-[#D6CEBE] rounded-md overflow-hidden">
        {/* Controls Bar */}
        <div className="px-5 py-3.5 bg-[#FAF8F3] border-b border-[#E3DDD1] flex flex-col xl:flex-row xl:items-center justify-between gap-3.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium text-[#57534E] mr-1 whitespace-nowrap">
              İstişare Masasındaki Mezhepler
            </span>
            <div
              role="group"
              aria-label="İstişare tablosu mezhep seçimi"
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#F1EDE4] border border-[#E3DDD1] rounded-md"
            >
              {ALL_SCHOOLS.map((schoolId) => {
                const active = selectedSchools.includes(schoolId);
                const minLocked = active && selectedSchools.length <= 2;
                return (
                  <button
                    key={schoolId}
                    type="button"
                    aria-pressed={active}
                    disabled={minLocked}
                    onClick={() => toggleSchool(schoolId)}
                    className={`px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-white text-[#14532D] font-semibold shadow-xs'
                        : 'text-[#57534E] hover:text-[#1C1917]'
                    } ${minLocked ? 'cursor-not-allowed opacity-85' : 'cursor-pointer'}`}
                  >
                    {MADHHAB_META[schoolId].name}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              aria-pressed={showDetailedInTable}
              onClick={() => setShowDetailedInTable((prev) => !prev)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                showDetailedInTable
                  ? 'bg-[#14532D]/[0.08] text-[#14532D] border-[#14532D]/35'
                  : 'bg-white text-[#57534E] border-[#D6CEBE] hover:text-[#1C1917]'
              }`}
            >
              {showDetailedInTable ? 'Tafsîlî Hüküm Açık' : 'Yalnızca Özet Hüküm'}
            </button>

            <div
              role="tablist"
              aria-label="Tablo yönelimi"
              className="inline-flex items-center p-1 bg-[#F1EDE4] border border-[#E3DDD1] rounded-md"
            >
              <button
                type="button"
                role="tab"
                aria-selected={tableLayout === 'rows'}
                onClick={() => setTableLayout('rows')}
                className={`px-3 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  tableLayout === 'rows'
                    ? 'bg-white text-[#1C1917] shadow-xs'
                    : 'text-[#57534E] hover:text-[#1C1917]'
                }`}
              >
                Satır Görünümü
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={tableLayout === 'columns'}
                onClick={() => setTableLayout('columns')}
                className={`px-3 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  tableLayout === 'columns'
                    ? 'bg-white text-[#1C1917] shadow-xs'
                    : 'text-[#57534E] hover:text-[#1C1917]'
                }`}
              >
                Sütun Görünümü
              </button>
            </div>
          </div>
        </div>

        {/* Comparative Consultation Table */}
        <div className="overflow-x-auto">
          {tableLayout === 'rows' ? (
            <table className="w-full text-left border-collapse min-w-[960px]">
              <thead>
                <tr className="border-b border-[#D6CEBE] bg-[#F1EDE4]/65 text-xs font-semibold text-[#57534E]">
                  <th scope="col" className="py-3.5 px-4 w-[195px]">
                    Mezhep & İstişare İşareti
                  </th>
                  <th scope="col" className="py-3.5 px-4 w-[27%]">
                    Hüküm Özeti {showDetailedInTable ? 've Tafsîlî Çerçeve' : ''}
                  </th>
                  <th scope="col" className="py-3.5 px-4 w-[22%]">
                    Temel Delil
                  </th>
                  <th scope="col" className="py-3.5 px-4 w-[22%]">
                    İstidlâl ve Usûlî Gerekçe
                  </th>
                  <th scope="col" className="py-3.5 px-4 w-[18%]">
                    Klasik Kaynak
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EFEAE0] align-top">
                {visibleSchools.map((schoolId) => {
                  const meta = MADHHAB_META[schoolId];
                  const op = mesele.opinions[schoolId];
                  const currentTag = deliberation.tags[schoolId];
                  const rowHighlight =
                    currentTag === 'racih'
                      ? 'bg-[#14532D]/[0.035]'
                      : currentTag === 'ruhsat'
                        ? 'bg-[#1E3A5F]/[0.03]'
                        : currentTag === 'ihtiyat'
                          ? 'bg-[#854D0E]/[0.03]'
                          : 'hover:bg-[#FAF8F3]/60';

                  return (
                    <tr key={schoolId} className={`transition-colors ${rowHighlight}`}>
                      <th
                        scope="row"
                        className="py-4 px-4 font-normal border-r border-[#EFEAE0]"
                      >
                        <div className="font-serif text-xl font-semibold text-[#1C1917] leading-tight">
                          {meta.name}
                        </div>
                        <div className="text-[11px] text-[#57534E] mt-0.5">{meta.founder}</div>
                        <div className="font-mono text-[10.5px] text-[#78716C] tabular-nums mt-0.5">
                          {meta.era}
                        </div>

                        {/* Deliberative Stance Marker Buttons */}
                        <div
                          role="group"
                          aria-label={`${meta.name} mezhebi istişare işareti`}
                          className="mt-3 flex flex-wrap gap-1"
                        >
                          {DELIBERATION_TAGS.map((tagOpt) => {
                            const isSelected = currentTag === tagOpt.id;
                            return (
                              <button
                                key={tagOpt.id}
                                type="button"
                                aria-pressed={isSelected}
                                onClick={() => setSchoolTag(schoolId, tagOpt.id)}
                                className={`px-2 py-1 text-[10.5px] font-medium rounded border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                                  isSelected
                                    ? tagOpt.activeClass
                                    : 'bg-white text-[#57534E] border-[#E3DDD1] hover:border-[#14532D]/50 hover:text-[#1C1917]'
                                }`}
                              >
                                {tagOpt.label}
                              </button>
                            );
                          })}
                        </div>
                      </th>

                      <td className="py-4 px-4 border-r border-[#EFEAE0] space-y-2">
                        <p className="text-sm font-semibold text-[#14532D] leading-snug">
                          <GlossaryText text={op.rulingSummary} enabled={glossaryEnabled} />
                        </p>
                        {showDetailedInTable && (
                          <p className="text-[13px] text-[#292524] leading-[1.68]">
                            <GlossaryText text={op.detailedRuling} enabled={glossaryEnabled} />
                          </p>
                        )}
                      </td>

                      <td className="py-4 px-4 border-r border-[#EFEAE0]">
                        <p className="text-[13px] text-[#292524] leading-[1.68]">
                          <GlossaryText text={op.evidence} enabled={glossaryEnabled} />
                        </p>
                      </td>

                      <td className="py-4 px-4 border-r border-[#EFEAE0]">
                        <p className="text-[13px] text-[#44403C] leading-[1.68]">
                          <GlossaryText text={op.reasoning} enabled={glossaryEnabled} />
                        </p>
                      </td>

                      <td className="py-4 px-4 space-y-2">
                        <p className="font-serif italic text-[13px] text-[#44403C] leading-relaxed">
                          {op.classicalSource}
                        </p>
                        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                          {resolveShamelaLinksForCitation(
                            op.classicalSource,
                            mesele.arabicTitle,
                          ).map((link) => (
                            <a
                              key={link.url}
                              href={link.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-[11px] font-medium text-[#14532D] hover:text-[#0F3F22] underline underline-offset-4 decoration-[#14532D]/35 hover:decoration-[#14532D] whitespace-nowrap"
                            >
                              <span>{link.label}</span>
                              <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
                            </a>
                          ))}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          ) : (
            <table className="w-full text-left border-collapse min-w-[900px]">
              <thead>
                <tr className="border-b border-[#D6CEBE] bg-[#F1EDE4]/65">
                  <th
                    scope="col"
                    className="py-3.5 px-4 w-[160px] text-xs font-semibold text-[#57534E] border-r border-[#E3DDD1]"
                  >
                    İstişare Başlığı
                  </th>
                  {visibleSchools.map((schoolId) => {
                    const meta = MADHHAB_META[schoolId];
                    const currentTag = deliberation.tags[schoolId];
                    return (
                      <th
                        key={schoolId}
                        scope="col"
                        className="py-3.5 px-4 align-top border-r last:border-r-0 border-[#EFEAE0]"
                      >
                        <div className="font-serif text-xl font-semibold text-[#1C1917]">
                          {meta.name} Mezhebi
                        </div>
                        <div className="text-[11px] font-normal text-[#57534E] mt-0.5">
                          {meta.founder} · <span className="font-mono">{meta.era}</span>
                        </div>
                        <div className="mt-2.5 flex flex-wrap gap-1">
                          {DELIBERATION_TAGS.map((tagOpt) => {
                            const isSelected = currentTag === tagOpt.id;
                            return (
                              <button
                                key={tagOpt.id}
                                type="button"
                                aria-pressed={isSelected}
                                onClick={() => setSchoolTag(schoolId, tagOpt.id)}
                                className={`px-2 py-0.5 text-[10.5px] font-medium rounded border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                                  isSelected
                                    ? tagOpt.activeClass
                                    : 'bg-white text-[#57534E] border-[#E3DDD1] hover:border-[#14532D]/50'
                                }`}
                              >
                                {tagOpt.label}
                              </button>
                            );
                          })}
                        </div>
                      </th>
                    );
                  })}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EFEAE0] align-top text-[13px]">
                <tr>
                  <th scope="row" className="py-4 px-4 text-xs font-semibold text-[#1E3A5F] bg-[#FAF8F3] border-r border-[#E3DDD1]">
                    Hüküm Özeti
                  </th>
                  {visibleSchools.map((schoolId) => (
                    <td key={schoolId} className="py-4 px-4 border-r last:border-r-0 border-[#EFEAE0]">
                      <p className="font-semibold text-[#14532D] leading-snug">
                        <GlossaryText text={mesele.opinions[schoolId].rulingSummary} enabled={glossaryEnabled} />
                      </p>
                      {showDetailedInTable && (
                        <p className="mt-2 text-[#292524] leading-[1.68]">
                          <GlossaryText text={mesele.opinions[schoolId].detailedRuling} enabled={glossaryEnabled} />
                        </p>
                      )}
                    </td>
                  ))}
                </tr>
                <tr>
                  <th scope="row" className="py-4 px-4 text-xs font-semibold text-[#1E3A5F] bg-[#FAF8F3] border-r border-[#E3DDD1]">
                    Temel Delil
                  </th>
                  {visibleSchools.map((schoolId) => (
                    <td key={schoolId} className="py-4 px-4 text-[#292524] leading-[1.68] border-r last:border-r-0 border-[#EFEAE0]">
                      <GlossaryText text={mesele.opinions[schoolId].evidence} enabled={glossaryEnabled} />
                    </td>
                  ))}
                </tr>
                <tr>
                  <th scope="row" className="py-4 px-4 text-xs font-semibold text-[#1E3A5F] bg-[#FAF8F3] border-r border-[#E3DDD1]">
                    İstidlâl ve Usûl
                  </th>
                  {visibleSchools.map((schoolId) => (
                    <td key={schoolId} className="py-4 px-4 text-[#44403C] leading-[1.68] border-r last:border-r-0 border-[#EFEAE0]">
                      <GlossaryText text={mesele.opinions[schoolId].reasoning} enabled={glossaryEnabled} />
                    </td>
                  ))}
                </tr>
                <tr>
                  <th scope="row" className="py-4 px-4 text-xs font-semibold text-[#1E3A5F] bg-[#FAF8F3] border-r border-[#E3DDD1]">
                    Klasik Kaynak
                  </th>
                  {visibleSchools.map((schoolId) => (
                    <td key={schoolId} className="py-4 px-4 font-serif italic text-[#44403C] leading-relaxed border-r last:border-r-0 border-[#EFEAE0]">
                      {mesele.opinions[schoolId].classicalSource}
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          )}
        </div>
      </div>

      {/* Contemporary Context + Deliberation Decision Sheet */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Contemporary Academy Context */}
        <div className="lg:col-span-5 bg-white border border-[#E3DDD1] rounded-md p-6 space-y-4">
          <div>
            <p className="text-xs font-medium text-[#1E3A5F] mb-1">Çağdaş Müzakere Zeminî</p>
            <h2 className="font-serif text-2xl font-semibold text-[#1C1917]">
              Güncel Tatbikat ve Kurul Yaklaşımları
            </h2>
          </div>
          <p className="text-sm text-[#292524] leading-[1.78]">
            <GlossaryText text={mesele.contemporaryNote} enabled={glossaryEnabled} />
          </p>
          <blockquote className="pt-4 border-t border-[#EFEAE0]">
            <p className="font-serif italic text-base text-[#1C1917] leading-snug">
              “<GlossaryText text={mesele.pullQuote.text} enabled={glossaryEnabled} />”
            </p>
            <footer className="mt-2 font-mono text-[11px] text-[#78716C]">
              — {mesele.pullQuote.attribution}
            </footer>
          </blockquote>
        </div>

        {/* Interactive Consultation Decision Pad */}
        <div className="lg:col-span-7 bg-white border border-[#E3DDD1] rounded-md p-6 space-y-5">
          <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-[#EFEAE0]">
            <div>
              <p className="text-xs font-medium text-[#14532D] mb-1">
                Araştırmacı / Heyet Kaydı
              </p>
              <h2 className="font-serif text-2xl font-semibold text-[#1C1917]">
                İstişare Değerlendirme ve Tercih Tutanağı
              </h2>
            </div>

            {(taggedEntries.length > 0 || deliberation.summaryNote.trim()) && (
              <button
                type="button"
                onClick={handleResetDeliberation}
                className="inline-flex items-center gap-1 text-xs text-[#78716C] hover:text-[#1C1917] transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Temizle</span>
              </button>
            )}
          </div>

          {/* Summary of Tagged Schools */}
          <div>
            <span className="block text-xs font-semibold text-[#57534E] mb-2">
              Tabloda İşaretlenen Mezhep Konumları
            </span>
            {taggedEntries.length === 0 ? (
              <p className="text-xs text-[#78716C]">
                Yukarıdaki tabloda her mezhep için <strong>Râcih / Tercih</strong>,{' '}
                <strong>Ruhsat / Kolaylık</strong> veya <strong>İhtiyat</strong> işareti
                ekleyerek istişare özetinizi oluşturabilirsiniz.
              </p>
            ) : (
              <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-[#292524]">
                {taggedEntries.map((item) => (
                  <span key={item.schoolId} className="inline-flex items-center gap-1.5">
                    <strong className="font-semibold text-[#1C1917]">{item.name}:</strong>
                    <span className="text-[#14532D] font-medium">{item.tagLabel}</span>
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Reasoning Axis Selector */}
          <div>
            <span className="block text-xs font-semibold text-[#57534E] mb-2">
              Ağırlıklı Tercih ve İstidlâl Ekseni
            </span>
            <div className="flex flex-wrap gap-1.5">
              {REASONING_AXES.map((axis) => {
                const active = deliberation.axis === axis;
                return (
                  <button
                    key={axis}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setDeliberation((prev) => ({ ...prev, axis }))}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[#1C1917] text-white border-[#1C1917]'
                        : 'bg-[#F9F7F2] text-[#44403C] border-[#E3DDD1] hover:border-[#14532D]/50 hover:text-[#1C1917]'
                    }`}
                  >
                    {axis}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Freeform Deliberation Note */}
          <div>
            <label
              htmlFor="istisare-tutanak-notu"
              className="block text-xs font-semibold text-[#57534E] mb-2"
            >
              Müzakere ve Tercih Notu
            </label>
            <textarea
              id="istisare-tutanak-notu"
              rows={4}
              value={deliberation.summaryNote}
              onChange={(e) =>
                setDeliberation((prev) => ({ ...prev, summaryNote: e.target.value }))
              }
              placeholder="Mezheplerin delil gücü, çağdaş şartlara uygunluk ve tercih gerekçenizi kaydedin..."
              className="w-full bg-[#F9F7F2] border border-[#D6CEBE] rounded-md px-3.5 py-2.5 text-sm text-[#1C1917] placeholder:text-[#A8A29E] focus:outline-2 focus:outline-[#14532D]"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <span className="text-[11px] text-[#78716C]">
              İşaretlemeleriniz bu tarayıcıda bu mesele için otomatik saklanır.
            </span>
            <button
              type="button"
              onClick={handleSaveToDefter}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-white bg-[#14532D] hover:bg-[#0F3F22] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {savedToDefter ? (
                <>
                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Defterime Kaydedildi</span>
                </>
              ) : (
                <>
                  <BookmarkPlus className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>İstişare Tutanağını Defterime Kaydet</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
