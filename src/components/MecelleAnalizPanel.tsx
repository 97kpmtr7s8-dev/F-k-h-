import { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  BookOpen,
  Check,
  ChevronDown,
  FilePlus2,
  GitBranch,
  Scale,
} from 'lucide-react';
import {
  buildMecelleKaideAnaliz,
  type ExampleRelationKind,
} from '../data/mecelleAnalizEngine';
import type { FiqhDomain, FiqhMesele, MadhhabId, MecelleKaide } from '../types/fiqh';
import { GlossaryText } from './GlossaryText';

export interface MecelleAnalizPanelProps {
  kaide: MecelleKaide;
  onSelectKaide: (kaideId: string) => void;
  onOpenMesele: (mesele: FiqhMesele) => void;
  onOpenUsulSource?: (sourceId: string) => void;
  onSaveAnalysisNote?: (title: string, citationRef: string, content: string) => void;
}

type AnalizTab = 'butuncul' | 'tanim' | 'usul' | 'misaller';

const MADHHAB_LABELS: Record<MadhhabId, string> = {
  hanefi: 'Hanefî',
  safii: 'Şâfiî',
  maliki: 'Mâlikî',
  hanbeli: 'Hanbelî',
};

const MADHHAB_KEYS: MadhhabId[] = ['hanefi', 'safii', 'maliki', 'hanbeli'];

function relationKindClass(kind: ExampleRelationKind): string {
  if (kind === 'Doğrudan Atıf') return 'text-[#14532D] font-semibold';
  if (kind === 'Mesele Atfı') return 'text-[#1E3A5F] font-semibold';
  return 'text-[#9A3412] font-medium';
}

export function MecelleAnalizPanel({
  kaide,
  onSelectKaide,
  onOpenMesele,
  onOpenUsulSource,
  onSaveAnalysisNote,
}: MecelleAnalizPanelProps) {
  const [activeTab, setActiveTab] = useState<AnalizTab>('butuncul');
  const [domainFilter, setDomainFilter] = useState<'Tümü' | FiqhDomain>('Tümü');
  const [expandedMeseleId, setExpandedMeseleId] = useState<string | null>(null);
  const [savedNotice, setSavedNotice] = useState(false);

  const analiz = useMemo(() => buildMecelleKaideAnaliz(kaide), [kaide]);

  const availableDomains = useMemo(() => {
    const domains = new Set<FiqhDomain>();
    for (const ex of analiz.exemplifications) {
      domains.add(ex.mesele.domain);
    }
    return Array.from(domains);
  }, [analiz.exemplifications]);

  const effectiveDomain: 'Tümü' | FiqhDomain =
    domainFilter !== 'Tümü' && !availableDomains.includes(domainFilter)
      ? 'Tümü'
      : domainFilter;

  const filteredExamples = useMemo(() => {
    if (effectiveDomain === 'Tümü') return analiz.exemplifications;
    return analiz.exemplifications.filter((ex) => ex.mesele.domain === effectiveDomain);
  }, [analiz.exemplifications, effectiveDomain]);

  const showTanim = activeTab === 'butuncul' || activeTab === 'tanim';
  const showUsul = activeTab === 'butuncul' || activeTab === 'usul';
  const showMisaller = activeTab === 'butuncul' || activeTab === 'misaller';

  const handleSaveToDefterim = () => {
    if (!onSaveAnalysisNote) return;
    const exampleLines = analiz.exemplifications
      .slice(0, 3)
      .map(
        (ex, idx) =>
          `${idx + 1}. ${ex.mesele.code} · ${ex.mesele.title}: ${ex.contemporarySnapshot}`,
      )
      .join('\n');

    const body = [
      `Kaide (Madde ${kaide.articleNumber}): "${kaide.turkishText}"`,
      `Arapça Aslı: ${kaide.arabicText}`,
      '',
      `Modern Tanım: ${kaide.modernMeaning}`,
      `Dayandığı Usûl Prensibi: ${analiz.usulPrincipleTitle} (${analiz.primaryUsulSource.name})`,
      `Şer’î Dayanak: ${analiz.textualAnchor.source} — ${analiz.textualAnchor.quote}`,
      '',
      'İlgili Fıkhî Meselelerden Güncel Örnekler:',
      exampleLines,
    ].join('\n');

    onSaveAnalysisNote(
      `Mecelle Md. ${kaide.articleNumber} Analiz ve Misallendirme`,
      `Mecelle-i Ahkâm-ı Adliyye, md. ${kaide.articleNumber} · ${analiz.primaryUsulSource.name}`,
      body,
    );
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 2400);
  };

  return (
    <div className="mt-6 pt-6 border-t border-[#E3DDD1] space-y-6">
      {/* Analiz ve Misallendirme Toolbar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#EFEAE0]">
        <div>
          <p className="text-xs font-medium text-[#57534E]">
            Analiz ve Misallendirme · {analiz.legalRoleLabel}
          </p>
          <p className="mt-0.5 text-xs text-[#78716C] tabular-nums">
            {analiz.primaryUsulSource.name} ekseni · {analiz.exemplifications.length} ilgili
            fıkhî mesele · {analiz.modernFieldCases.length} güncel hukuk senaryosu
          </p>
        </div>

        {onSaveAnalysisNote && (
          <button
            type="button"
            onClick={handleSaveToDefterim}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              savedNotice
                ? 'bg-[#14532D] text-white border-[#14532D]'
                : 'bg-[#FAF8F3] text-[#1C1917] border-[#D6CEBE] hover:border-[#14532D] hover:text-[#14532D]'
            }`}
          >
            {savedNotice ? (
              <>
                <Check className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Defterim’e Kaydedildi</span>
              </>
            ) : (
              <>
                <FilePlus2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Analizi Notlara Kaydet</span>
              </>
            )}
          </button>
        )}
      </div>

      {/* Interactive Panel Mode Tabs */}
      <div
        role="tablist"
        aria-label="Kaide analiz bölümleri"
        className="flex items-center gap-1.5 overflow-x-auto pb-1"
      >
        {(
          [
            { id: 'butuncul', label: 'Bütüncül Analiz' },
            { id: 'tanim', label: '01. Tanım ve Şerh' },
            { id: 'usul', label: '02. Usûl Prensibi' },
            {
              id: 'misaller',
              label: `03. Güncel Misaller (${analiz.exemplifications.length})`,
            },
          ] as { id: AnalizTab; label: string }[]
        ).map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveTab(tab.id)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums ${
                active
                  ? 'bg-[#14532D] text-white border-[#14532D]'
                  : 'bg-[#FAF8F3] text-[#44403C] border-[#E3DDD1] hover:border-[#14532D]/50 hover:text-[#1C1917]'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* SECTION 01: TANIM, ŞERH VE KAİDE SOYKÜTÜĞÜ */}
      {showTanim && (
        <section aria-label="Kaide Tanımı ve Kavramsal Çerçeve" className="space-y-5">
          <div className="flex items-baseline justify-between gap-3">
            <h3 className="font-serif text-xl font-semibold text-[#1C1917]">
              01. Tanım, Şerh ve Sınırlar
            </h3>
            <span className="text-xs text-[#78716C] whitespace-nowrap">
              {kaide.cluster}
            </span>
          </div>

          {/* Definition + Commentary */}
          <div className="bg-[#FAF8F3] border border-[#E3DDD1] rounded-md p-5 space-y-4">
            <div>
              <p className="text-xs font-semibold text-[#14532D] mb-1">
                Hukukî Tanım ve Modern Karşılık
              </p>
              <p className="text-[15px] font-medium text-[#1C1917] leading-relaxed">
                <GlossaryText text={kaide.modernMeaning} />
              </p>
            </div>

            <div className="pt-4 border-t border-[#E3DDD1]">
              <p className="text-xs font-semibold text-[#57534E] mb-1.5">
                Şerh ve Hukukî Gerekçe
              </p>
              <p className="text-[14.5px] text-[#44403C] leading-[1.78]">
                <GlossaryText text={kaide.commentary} />
              </p>
            </div>
          </div>

          {/* Kaide Lineage (Parent Grand Maxim + Sibling Articles) */}
          {(analiz.parentMaxim || analiz.siblingMaxims.length > 0) && (
            <div className="pt-1 space-y-3">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#57534E]">
                <GitBranch className="w-3.5 h-3.5 text-[#14532D]" aria-hidden="true" />
                <span>Bağlı Olduğu Ana Kaide ve Kardeş Maddeler</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {analiz.parentMaxim && (
                  <button
                    type="button"
                    onClick={() => onSelectKaide(analiz.parentMaxim!.id)}
                    className="sm:col-span-2 text-left flex items-center justify-between gap-3 p-3.5 bg-white hover:bg-[#FAF8F3] border border-[#D6CEBE] hover:border-[#14532D] rounded-md transition-colors cursor-pointer"
                  >
                    <div className="min-w-0">
                      <p className="text-[11px] text-[#1E3A5F] font-semibold">
                        Üst Küllî Kaide · Mecelle Madde {analiz.parentMaxim.articleNumber}
                      </p>
                      <p className="font-serif text-base font-semibold text-[#1C1917] truncate mt-0.5">
                        “{analiz.parentMaxim.turkishText}”
                      </p>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-[#14532D] shrink-0" aria-hidden="true" />
                  </button>
                )}

                {analiz.siblingMaxims.map((sib) => (
                  <button
                    key={sib.id}
                    type="button"
                    onClick={() => onSelectKaide(sib.id)}
                    className="text-left flex items-start justify-between gap-2.5 p-3 bg-white hover:bg-[#FAF8F3] border border-[#E3DDD1] hover:border-[#14532D]/60 rounded-md transition-colors cursor-pointer"
                  >
                    <div className="min-w-0">
                      <p className="font-mono text-[11px] text-[#14532D] tabular-nums">
                        Madde {sib.articleNumber}
                      </p>
                      <p className="text-xs font-medium text-[#1C1917] line-clamp-2 mt-0.5 leading-snug">
                        {sib.turkishText}
                      </p>
                    </div>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#78716C] shrink-0 mt-0.5" aria-hidden="true" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Classical Applications & Exceptions */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-1">
            <div>
              <h4 className="text-xs font-semibold text-[#57534E] mb-2.5">
                Klasik Fıkıh Tatbikatı
              </h4>
              <dl className="space-y-2.5">
                {kaide.applications.map((app, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 bg-white border border-[#E3DDD1] rounded-md"
                  >
                    <dt className="text-xs font-semibold text-[#14532D] mb-1">
                      {app.context}
                    </dt>
                    <dd className="text-xs text-[#292524] leading-relaxed">
                      <GlossaryText text={app.detail} />
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div>
              <h4 className="text-xs font-semibold text-[#9A3412] mb-2.5">
                Sınırlar ve İstisnalar
              </h4>
              <ul className="space-y-2.5 bg-white border border-[#E3DDD1] rounded-md p-4">
                {kaide.exceptions.map((ex, idx) => (
                  <li key={idx} className="flex items-baseline gap-2 text-xs text-[#44403C]">
                    <span className="font-mono text-[11px] text-[#9A3412] tabular-nums shrink-0">
                      0{idx + 1}.
                    </span>
                    <span className="leading-relaxed">
                      <GlossaryText text={ex} />
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}

      {/* SECTION 02: DAYANDIĞI USÛL PRENSİBİ VE ŞER’Î SENED */}
      {showUsul && (
        <section
          aria-label="Dayandığı Usûl Prensibi ve Şer’î Dayanak"
          className={`space-y-5 ${showTanim ? 'pt-6 border-t border-[#E3DDD1]' : ''}`}
        >
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="font-serif text-xl font-semibold text-[#1C1917]">
              02. Dayandığı Usûl Prensibi ve Şer’î Sened
            </h3>
            <span className="text-xs text-[#1E3A5F] font-medium">
              {analiz.maqasidAxes.join(' · ')}
            </span>
          </div>

          {/* Core Usul Principle Card */}
          <div className="bg-[#FAF8F3] border border-[#E3DDD1] rounded-md p-5 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
              <div>
                <p className="text-xs font-medium text-[#1E3A5F]">
                  Temel Usûl Prensibi · {analiz.primaryUsulSource.tier}
                </p>
                <h4 className="mt-1 font-serif text-2xl font-semibold text-[#1C1917] leading-snug">
                  {analiz.usulPrincipleTitle}
                </h4>
              </div>
              <p
                dir="rtl"
                lang="ar"
                className="font-serif text-lg text-[#57534E] shrink-0 text-right"
              >
                {analiz.usulPrincipleArabic}
              </p>
            </div>

            <p className="text-[14.5px] text-[#292524] leading-[1.75]">
              <GlossaryText text={analiz.usulMechanism} />
            </p>

            {/* Scriptural / Classical Anchor */}
            <div className="pt-4 border-t border-[#E3DDD1]">
              <p className="text-xs font-semibold text-[#57534E] mb-1">
                Şer’î Sened ve Dayanak ({analiz.textualAnchor.source})
              </p>
              <p className="font-serif italic text-[16px] text-[#1C1917] leading-relaxed">
                {analiz.textualAnchor.quote}
              </p>
            </div>
          </div>

          {/* Linked Edille-i Şer’iyye Sources (Clickable into UsulView) */}
          <div className="space-y-2.5">
            <p className="text-xs font-semibold text-[#57534E]">
              Bağlı Olduğu Edille-i Şer’iyye Kaynakları
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[analiz.primaryUsulSource, ...analiz.secondaryUsulSources].map(
                (src, idx) => {
                  const isPrimary = idx === 0;
                  return (
                    <button
                      key={src.id}
                      type="button"
                      onClick={() => onOpenUsulSource?.(src.id)}
                      disabled={!onOpenUsulSource}
                      className={`text-left p-3.5 rounded-md border transition-colors ${
                        isPrimary
                          ? 'bg-white border-[#14532D]/50 hover:border-[#14532D]'
                          : 'bg-white border-[#E3DDD1] hover:border-[#14532D]/60'
                      } ${onOpenUsulSource ? 'cursor-pointer' : 'cursor-default'}`}
                    >
                      <div className="flex items-center justify-between gap-2 text-[11px] text-[#57534E]">
                        <span
                          className={
                            isPrimary
                              ? 'font-semibold text-[#14532D]'
                              : 'text-[#78716C]'
                          }
                        >
                          {isPrimary ? 'Birincil Delil' : 'Destekleyici Delil'}
                        </span>
                        {onOpenUsulSource && (
                          <ArrowUpRight className="w-3.5 h-3.5 text-[#14532D]" aria-hidden="true" />
                        )}
                      </div>
                      <p className="mt-1 font-serif text-base font-semibold text-[#1C1917]">
                        {src.name}
                      </p>
                      <p className="mt-1 text-xs text-[#57534E] line-clamp-2 leading-relaxed">
                        {src.shortDefinition}
                      </p>
                    </button>
                  );
                },
              )}
            </div>
          </div>

          {/* Comparative Madhhab Usul Stance */}
          <div className="bg-white border border-[#E3DDD1] rounded-md p-4 space-y-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#1C1917]">
              <Scale className="w-3.5 h-3.5 text-[#1E3A5F]" aria-hidden="true" />
              <span>Dört Mezhebin Bu Usûl Prensibine Yaklaşımı</span>
            </div>
            <p className="text-xs sm:text-[13.5px] text-[#44403C] leading-relaxed">
              <GlossaryText text={analiz.madhhabComparison} />
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2 border-t border-[#EFEAE0]">
              {MADHHAB_KEYS.map((mId) => {
                const stance = analiz.primaryUsulSource.madhhabStance[mId];
                return (
                  <div key={mId} className="text-xs">
                    <div className="flex items-center gap-1.5 text-[#1C1917]">
                      <span className="font-semibold">{MADHHAB_LABELS[mId]}</span>
                      <span aria-hidden="true" className="text-[#A8A29E]">·</span>
                      <span className="text-[#14532D] font-medium">{stance.level}</span>
                    </div>
                    <p className="mt-0.5 text-[#57534E] leading-relaxed">{stance.note}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* SECTION 03: İLGİLİ FIKHÎ MESELELERDEN GÜNCEL MİSALLENDİRME */}
      {showMisaller && (
        <section
          aria-label="İlgili Fıkhî Meselelerden Güncel Örnekler"
          className={`space-y-5 ${showTanim || showUsul ? 'pt-6 border-t border-[#E3DDD1]' : ''}`}
        >
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
            <div>
              <h3 className="font-serif text-xl font-semibold text-[#1C1917]">
                03. İlgili Fıkhî Meselelerden Güncel Misallendirme
              </h3>
              <p className="mt-0.5 text-xs text-[#57534E]">
                Bu kaidenin Mîzân fıkıh arşivindeki meselelerdeki somut tatbikatı ve çağdaş
                karşılıkları.
              </p>
            </div>
            <span className="font-mono text-xs text-[#78716C] tabular-nums whitespace-nowrap">
              {filteredExamples.length} / {analiz.exemplifications.length} mesele
            </span>
          </div>

          {/* Interactive Domain Filter for Mesele Examples */}
          {availableDomains.length > 1 && (
            <div
              role="group"
              aria-label="Örnek mesele alan filtresi"
              className="flex items-center gap-1.5 overflow-x-auto pb-1"
            >
              {(['Tümü', ...availableDomains] as ('Tümü' | FiqhDomain)[]).map((dom) => {
                const active = effectiveDomain === dom;
                return (
                  <button
                    key={dom}
                    type="button"
                    onClick={() => setDomainFilter(dom)}
                    className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[#1C1917] text-white'
                        : 'bg-[#F1EDE4] text-[#57534E] hover:text-[#1C1917] hover:bg-[#E7E0D2]'
                    }`}
                  >
                    {dom}
                  </button>
                );
              })}
            </div>
          )}

          {/* Exemplification Cards from FIQH_MESELELER */}
          <div className="space-y-3.5">
            {filteredExamples.map((ex) => {
              const isExpanded = expandedMeseleId === ex.mesele.id;
              return (
                <article
                  key={ex.mesele.id}
                  className="bg-white border border-[#E3DDD1] rounded-md overflow-hidden"
                >
                  <div className="p-4 sm:p-5 space-y-3">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] text-[#78716C]">
                          <span className="font-mono font-semibold text-[#14532D] tabular-nums">
                            {ex.mesele.code}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{ex.mesele.domain}</span>
                          <span aria-hidden="true">·</span>
                          <span className={relationKindClass(ex.relationKind)}>
                            {ex.relationKind}
                          </span>
                        </div>
                        <h4 className="mt-1 font-serif text-lg font-semibold text-[#1C1917] leading-snug">
                          {ex.mesele.title}
                        </h4>
                      </div>

                      <button
                        type="button"
                        onClick={() => onOpenMesele(ex.mesele)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium bg-[#FAF8F3] hover:bg-[#14532D] text-[#14532D] hover:text-white border border-[#D6CEBE] hover:border-[#14532D] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <span>Meseleyi İncele</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>

                    {/* How Maxim Operates */}
                    <p className="text-xs sm:text-[13.5px] text-[#44403C] leading-relaxed">
                      <GlossaryText text={ex.howMaximApplies} />
                    </p>

                    {/* Contemporary Application Block */}
                    <div className="p-3.5 bg-[#FAF8F3] border border-[#EAE4D8] rounded-md space-y-1">
                      <p className="text-[11px] font-semibold text-[#1E3A5F]">
                        Güncel Uygulama ve Çağdaş Boyut
                      </p>
                      <p className="text-xs sm:text-[13px] text-[#292524] leading-relaxed">
                        <GlossaryText text={ex.contemporarySnapshot} />
                      </p>
                    </div>

                    {/* Highlighted Madhhab + Expandable 4-Madhhab Strip */}
                    <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs">
                      <p className="text-[#57534E] min-w-0">
                        <span className="font-semibold text-[#1C1917]">
                          {MADHHAB_LABELS[ex.highlightMadhhab]} Tatbiki:{' '}
                        </span>
                        <span>{ex.highlightRuling}</span>
                      </p>

                      <button
                        type="button"
                        aria-expanded={isExpanded}
                        onClick={() =>
                          setExpandedMeseleId((prev) =>
                            prev === ex.mesele.id ? null : ex.mesele.id,
                          )
                        }
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#14532D] hover:text-[#0F3F22] whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <span>{isExpanded ? 'Mezhep Özetini Gizle' : 'Dört Mezhep Özeti'}</span>
                        <ChevronDown
                          className={`w-3.5 h-3.5 transition-transform duration-150 ${
                            isExpanded ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                  </div>

                  {isExpanded && (
                    <div className="px-4 sm:px-5 py-4 bg-[#FAF8F3] border-t border-[#EFEAE0] grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {MADHHAB_KEYS.map((mId) => {
                        const op = ex.mesele.opinions[mId];
                        return (
                          <div
                            key={mId}
                            className="p-3 bg-white border border-[#E3DDD1] rounded-md space-y-1"
                          >
                            <p className="text-xs font-semibold text-[#14532D]">
                              {MADHHAB_LABELS[mId]} Mezhebi
                            </p>
                            <p className="text-xs font-medium text-[#1C1917] leading-snug">
                              {op.rulingSummary}
                            </p>
                            <p className="text-[11px] text-[#57534E] leading-relaxed line-clamp-2">
                              <GlossaryText text={op.reasoning} />
                            </p>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </article>
              );
            })}
          </div>

          {/* Contemporary Legal & Practical Field Scenarios */}
          <div className="pt-2 space-y-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#57534E]">
              <BookOpen className="w-3.5 h-3.5 text-[#14532D]" aria-hidden="true" />
              <span>Çağdaş Hukuk ve Güncel Hayat Misalleri</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {analiz.modernFieldCases.map((fc, idx) => (
                <div
                  key={idx}
                  className="p-4 bg-[#FAF8F3] border border-[#E3DDD1] rounded-md space-y-2"
                >
                  <p className="text-[11px] font-semibold text-[#1E3A5F]">{fc.field}</p>
                  <h4 className="font-serif text-base font-semibold text-[#1C1917] leading-snug">
                    {fc.title}
                  </h4>
                  <p className="text-xs text-[#44403C] leading-relaxed">
                    <GlossaryText text={fc.analysis} />
                  </p>
                  <p className="pt-2 border-t border-[#E3DDD1] text-xs text-[#14532D] leading-relaxed">
                    <span className="font-semibold">Tatbik Sonucu: </span>
                    <GlossaryText text={fc.outcome} />
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
