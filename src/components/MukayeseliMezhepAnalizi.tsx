import { useMemo, useState } from 'react';
import {
  BookmarkPlus,
  Check,
  ChevronDown,
  Copy,
  ExternalLink,
} from 'lucide-react';
import {
  analyzeComparativeMadhhabs,
  type AlignmentLevel,
  type NonHanefiMadhhabId,
} from '../data/mukayeseliMezhepAnaliziEngine';
import { resolveShamelaLinksForCitation } from '../data/shamelaCitations';
import type { FiqhMesele } from '../types/fiqh';
import { GlossaryText } from './GlossaryText';

interface MukayeseliMezhepAnaliziProps {
  mesele: FiqhMesele;
  glossaryEnabled: boolean;
  zenMode?: boolean;
  onOpenUsulSource: (sourceId: string) => void;
  onSaveAnalysisNote: (mesele: FiqhMesele, noteText: string) => void;
}

type AnalysisViewMode = 'cards' | 'table';
type SchoolFilter = 'all' | NonHanefiMadhhabId;

const ALIGNMENT_TEXT_CLASS: Record<AlignmentLevel, string> = {
  ittifak: 'text-[#14532D]',
  kismi: 'text-[#1E3A5F]',
  ayrisma: 'text-[#9A3412]',
};

const SCHOOL_FILTER_OPTIONS: { id: SchoolFilter; label: string }[] = [
  { id: 'all', label: 'Üç Mezhep' },
  { id: 'safii', label: 'Şâfiî' },
  { id: 'maliki', label: 'Mâlikî' },
  { id: 'hanbeli', label: 'Hanbelî' },
];

export function MukayeseliMezhepAnalizi({
  mesele,
  glossaryEnabled,
  zenMode = false,
  onOpenUsulSource,
  onSaveAnalysisNote,
}: MukayeseliMezhepAnaliziProps) {
  const [viewMode, setViewMode] = useState<AnalysisViewMode>('cards');
  const [schoolFilter, setSchoolFilter] = useState<SchoolFilter>('all');
  const [expandedSchools, setExpandedSchools] = useState<Record<string, boolean>>({});
  const [copied, setCopied] = useState(false);
  const [saved, setSaved] = useState(false);

  const analysis = useMemo(() => analyzeComparativeMadhhabs(mesele), [mesele]);

  const visibleOtherSchools = useMemo(() => {
    if (schoolFilter === 'all') return analysis.otherSchools;
    return analysis.otherSchools.filter((s) => s.madhhab === schoolFilter);
  }, [analysis.otherSchools, schoolFilter]);

  const toggleSchoolDetail = (madhhab: NonHanefiMadhhabId) => {
    setExpandedSchools((prev) => ({
      ...prev,
      [madhhab]: !prev[madhhab],
    }));
  };

  const buildSummaryExportText = () => {
    const lines: string[] = [
      `${mesele.code} — ${mesele.title} (Mukayeseli Mezhep Analizi)`,
      `Sentez: ${analysis.synthesis.clusterLabel}`,
      analysis.synthesis.summarySentence,
      '',
      `■ Referans Eksen — Hanefî Mezhebi (${analysis.hanefi.hukumCategory})`,
      `  Temel Hüküm: ${analysis.hanefi.rulingSummary}`,
      `  Delil Dayanakları: ${analysis.hanefi.evidencePillars.map((p) => p.label).join(', ')}`,
      `  Delil Özeti: ${analysis.hanefi.evidenceText}`,
      `  Kaynak: ${analysis.hanefi.classicalSource}`,
      '',
      '■ Diğer Üç Mezhebin Karşılaştırmalı Yaklaşımları',
    ];

    for (const s of analysis.otherSchools) {
      lines.push(
        `• ${s.name} Mezhebi — ${s.alignmentLabel} (${s.hukumCategory})`,
        `  Temel Yaklaşım: ${s.rulingSummary}`,
        `  Mukayese Ekseni: ${s.contrastAxis}`,
        `  Deliller: ${s.evidencePillars.map((p) => p.label).join(', ')} — ${s.evidenceText}`,
        `  Kaynak: ${s.classicalSource}`,
        '',
      );
    }

    return lines.join('\n').trim();
  };

  const handleCopyAnalysis = async () => {
    try {
      await navigator.clipboard.writeText(buildSummaryExportText());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSaveAnalysis = () => {
    onSaveAnalysisNote(mesele, buildSummaryExportText());
    setSaved(true);
    setTimeout(() => setSaved(false), 2400);
  };

  return (
    <div className="bg-white border border-[#E3DDD1] rounded-md overflow-hidden">
      {/* Archival Top Strip: Synthesis Metadata + View & Export Controls */}
      <div className="px-5 sm:px-6 py-4 bg-[#FAF8F3] border-b border-[#E3DDD1] flex flex-col gap-4">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#57534E]">
              <span className="font-semibold text-[#14532D]">
                {analysis.synthesis.clusterLabel}
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-mono text-[11px] tabular-nums">
                {analysis.synthesis.ittifakCount} Paralel / {analysis.synthesis.kismiCount} Şartta
                Farklı / {analysis.synthesis.ayrismaCount} Ayrışma
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-mono text-[11px] tabular-nums">
                {analysis.hanefi.primaryTextSummary}
              </span>
            </div>
            <p className="mt-2 text-sm text-[#292524] leading-relaxed max-w-3xl">
              <GlossaryText text={analysis.synthesis.summarySentence} enabled={glossaryEnabled} />
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleCopyAnalysis}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#1C1917] bg-white border border-[#D6CEBE] hover:border-[#14532D] hover:text-[#14532D] rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#14532D]" aria-hidden="true" />
                  <span>Kopyalandı</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Analizi Kopyala</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleSaveAnalysis}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-[#14532D] hover:bg-[#0F3F22] rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]"
            >
              {saved ? (
                <>
                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Deftere Eklendi</span>
                </>
              ) : (
                <>
                  <BookmarkPlus className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Deftere Kaydet</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Interactive Filter & View Mode Toolbar */}
        <div className="pt-3 border-t border-[#EAE4D8] flex flex-wrap items-center justify-between gap-3">
          <div
            role="tablist"
            aria-label="Diğer mezhepler filtresi"
            className="inline-flex items-center p-0.5 bg-[#F1EDE4] border border-[#E3DDD1] rounded-md overflow-x-auto max-w-full"
          >
            {SCHOOL_FILTER_OPTIONS.map((opt) => {
              const active = schoolFilter === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSchoolFilter(opt.id)}
                  className={`px-3 py-1 text-xs font-medium rounded transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#14532D] ${
                    active
                      ? 'bg-white text-[#1C1917] shadow-xs font-semibold'
                      : 'text-[#57534E] hover:text-[#1C1917]'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          <div
            role="tablist"
            aria-label="Analiz görünüm biçimi"
            className="inline-flex items-center p-0.5 bg-[#F1EDE4] border border-[#E3DDD1] rounded-md shrink-0"
          >
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'cards'}
              onClick={() => setViewMode('cards')}
              className={`px-3 py-1 text-xs font-medium rounded transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#14532D] ${
                viewMode === 'cards'
                  ? 'bg-white text-[#1C1917] shadow-xs font-semibold'
                  : 'text-[#57534E] hover:text-[#1C1917]'
              }`}
            >
              Özet Analiz
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'table'}
              onClick={() => setViewMode('table')}
              className={`px-3 py-1 text-xs font-medium rounded transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#14532D] ${
                viewMode === 'table'
                  ? 'bg-white text-[#1C1917] shadow-xs font-semibold'
                  : 'text-[#57534E] hover:text-[#1C1917]'
              }`}
            >
              Mukayese Tablosu
            </button>
          </div>
        </div>
      </div>

      {/* Part 1: Hanefî Reference Baseline — Core Ruling & Evidence Pillars */}
      <div className="px-5 sm:px-6 py-5 border-b border-[#E3DDD1]">
        <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-[#EFEAE0]">
          <div>
            <span className="text-xs font-medium text-[#57534E]">
              Referans Eksen · Temel Fıkhî Hüküm ve Delil Dayanakları
            </span>
            <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#1C1917] mt-0.5">
              Hanefî Mezhebi Yaklaşımı
            </h3>
          </div>
          <span className="text-xs font-semibold text-[#14532D]">
            {analysis.hanefi.hukumCategory}
          </span>
        </div>

        <div
          className={`mt-4 grid grid-cols-1 ${
            zenMode ? '' : 'md:grid-cols-12'
          } gap-5 md:gap-7`}
        >
          {/* Core Legal Ruling */}
          <div className={zenMode ? '' : 'md:col-span-6'}>
            <span className="block text-xs font-semibold text-[#57534E] mb-1.5">
              Temel Hüküm Özeti
            </span>
            <p className="text-sm sm:text-[15px] font-semibold text-[#14532D] leading-snug">
              <GlossaryText text={analysis.hanefi.rulingSummary} enabled={glossaryEnabled} />
            </p>
            <p className="mt-2 text-sm text-[#292524] leading-relaxed">
              <GlossaryText text={analysis.hanefi.conciseRuling} enabled={glossaryEnabled} />
            </p>
            <p className="mt-2.5 text-xs text-[#57534E] leading-relaxed">
              <span className="font-semibold text-[#1C1917]">İstidlâl Ekseni: </span>
              <GlossaryText text={analysis.hanefi.reasoningText} enabled={glossaryEnabled} />
            </p>
          </div>

          {/* Evidence Pillars & Primary Source */}
          <div
            className={`${
              zenMode
                ? 'pt-4 border-t border-[#EFEAE0]'
                : 'md:col-span-6 md:border-l md:border-[#EFEAE0] md:pl-6'
            }`}
          >
            <span className="block text-xs font-semibold text-[#57534E] mb-1.5">
              Delil Dayanakları (Edille-i Şer’iyye)
            </span>
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#1E3A5F] mb-2">
              {analysis.hanefi.evidencePillars.map((pillar, idx) => (
                <span key={pillar.usulId} className="inline-flex items-center gap-2">
                  {idx > 0 && (
                    <span aria-hidden="true" className="text-[#A8A29E]">
                      ·
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={() => onOpenUsulSource(pillar.usulId)}
                    title={`${pillar.label} usûl delilini Usûl bölümünde incele`}
                    className="font-medium underline underline-offset-4 decoration-[#1E3A5F]/35 hover:text-[#14532D] hover:decoration-[#14532D] transition-colors cursor-pointer"
                  >
                    {pillar.label}
                  </button>
                </span>
              ))}
            </div>
            <p className="text-sm text-[#44403C] leading-relaxed">
              <GlossaryText text={analysis.hanefi.evidenceText} enabled={glossaryEnabled} />
            </p>
            <p className="mt-2.5 font-serif italic text-xs text-[#78716C]">
              Kaynak: {analysis.hanefi.classicalSource}
            </p>
          </div>
        </div>
      </div>

      {/* Part 2: Comparative Summary of the Other Three Schools (Şâfiî, Mâlikî, Hanbelî) */}
      <div className="px-5 sm:px-6 py-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
          <div>
            <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#1C1917]">
              Diğer Üç Mezhebin Karşılaştırmalı Yaklaşımları
            </h3>
            <p className="text-xs text-[#57534E] mt-0.5">
              Şâfiî, Mâlikî ve Hanbelî mezheplerinin Hanefî hükmüne göre konumları, temel yaklaşımları
              ve delil öncelikleri.
            </p>
          </div>
          <span className="font-mono text-[11px] text-[#78716C] tabular-nums">
            {visibleOtherSchools.length}/3 mezhep gösteriliyor
          </span>
        </div>

        {viewMode === 'cards' ? (
          <div
            className={`divide-y divide-[#EFEAE0] border-y border-[#EFEAE0]`}
          >
            {visibleOtherSchools.map((school) => {
              const isExpanded = Boolean(expandedSchools[school.madhhab]);
              const shamelaLinks = resolveShamelaLinksForCitation(
                school.classicalSource,
                mesele.arabicTitle,
              );

              return (
                <div key={school.madhhab} className="py-5 first:pt-4 last:pb-2">
                  {/* School Header Row */}
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                      <h4 className="font-serif text-xl font-semibold text-[#1C1917]">
                        {school.name} Mezhebi
                      </h4>
                      <span className="text-xs text-[#78716C]">{school.founder}</span>
                      <span aria-hidden="true" className="text-[#D6CEBE]">
                        ·
                      </span>
                      <span className="text-xs text-[#78716C]">{school.hukumCategory}</span>
                    </div>

                    <span
                      className={`text-xs font-semibold ${ALIGNMENT_TEXT_CLASS[school.alignment]}`}
                    >
                      {school.alignmentLabel}
                    </span>
                  </div>

                  {/* Core Approach & Hanefî Comparison */}
                  <p className="mt-2.5 text-sm sm:text-[15px] font-semibold text-[#1C1917] leading-snug">
                    <GlossaryText text={school.rulingSummary} enabled={glossaryEnabled} />
                  </p>

                  <p className="mt-2 text-sm text-[#44403C] leading-relaxed">
                    <GlossaryText text={school.contrastAxis} enabled={glossaryEnabled} />
                  </p>

                  {/* Evidence Pillars Inline Row + Expand Trigger */}
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-3 text-xs">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[#57534E]">
                      <span className="font-semibold text-[#1C1917]">Öne Çıkan Deliller:</span>
                      {school.evidencePillars.map((pillar, idx) => (
                        <span key={pillar.usulId} className="inline-flex items-center gap-2">
                          {idx > 0 && (
                            <span aria-hidden="true" className="text-[#A8A29E]">
                              ·
                            </span>
                          )}
                          <button
                            type="button"
                            onClick={() => onOpenUsulSource(pillar.usulId)}
                            className="text-[#1E3A5F] hover:text-[#14532D] underline underline-offset-4 decoration-[#1E3A5F]/30 hover:decoration-[#14532D] transition-colors cursor-pointer"
                          >
                            {pillar.label}
                          </button>
                        </span>
                      ))}
                    </div>

                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      onClick={() => toggleSchoolDetail(school.madhhab)}
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#14532D] hover:text-[#0F3F22] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]"
                    >
                      <span>{isExpanded ? 'Delil Ayrıntısını Gizle' : 'Delil ve Kaynak Detayı'}</span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-150 ${
                          isExpanded ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </div>

                  {/* Expandable Full Evidence, Detailed Ruling & Classical Citations */}
                  {isExpanded && (
                    <div className="mt-3.5 pt-3.5 border-t border-[#EFEAE0] bg-[#FAF8F3] px-4 py-3.5 rounded-md space-y-2.5 text-sm">
                      <div>
                        <span className="block text-xs font-semibold text-[#57534E] mb-0.5">
                          Tafsîlî Hüküm
                        </span>
                        <p className="text-[#292524] leading-relaxed">
                          <GlossaryText text={school.detailedRuling} enabled={glossaryEnabled} />
                        </p>
                      </div>
                      <div>
                        <span className="block text-xs font-semibold text-[#57534E] mb-0.5">
                          Dayandığı Temel Delil
                        </span>
                        <p className="text-[#44403C] leading-relaxed">
                          <GlossaryText text={school.evidenceText} enabled={glossaryEnabled} />
                        </p>
                      </div>
                      <div className="pt-1.5 border-t border-[#E8E2D6] flex flex-wrap items-center justify-between gap-2">
                        <span className="font-serif italic text-xs text-[#57534E]">
                          Kaynak: {school.classicalSource}
                        </span>
                        <div className="flex flex-wrap items-center gap-3">
                          {shamelaLinks.map((link) => (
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
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        ) : (
          /* Structured Comparative Summary Table: Hanefî vs Şâfiî · Mâlikî · Hanbelî */
          <div className="border border-[#E3DDD1] rounded-md overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[680px]">
                <thead>
                  <tr className="bg-[#F1EDE4]/70 border-b border-[#E3DDD1] text-xs font-semibold text-[#57534E]">
                    <th className="py-3 px-4 w-[18%]">Mezhep</th>
                    <th className="py-3 px-4 w-[19%]">Hanefî’ye Göre Konum</th>
                    <th className="py-3 px-4 w-[33%]">Temel Yaklaşım Özeti</th>
                    <th className="py-3 px-4 w-[30%]">Delil Dayanakları ve Kaynak</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EFEAE0] text-xs sm:text-[13px]">
                  {/* Reference Row: Hanefî */}
                  <tr className="align-top bg-[#FAF8F3]">
                    <td className="py-3.5 px-4">
                      <span className="block font-serif text-base font-semibold text-[#14532D]">
                        Hanefî
                      </span>
                      <span className="text-[11px] text-[#57534E]">Referans Eksen</span>
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="font-semibold text-[#14532D]">
                        {analysis.hanefi.hukumCategory}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-[#1C1917] leading-relaxed">
                      <GlossaryText text={analysis.hanefi.rulingSummary} enabled={glossaryEnabled} />
                    </td>
                    <td className="py-3.5 px-4 space-y-1.5">
                      <div className="text-[#1E3A5F] font-medium">
                        {analysis.hanefi.evidencePillars.map((p) => p.label).join(' · ')}
                      </div>
                      <div className="font-serif italic text-[11.5px] text-[#78716C]">
                        {analysis.hanefi.classicalSource}
                      </div>
                    </td>
                  </tr>

                  {/* Non-Hanefî Comparative Rows */}
                  {visibleOtherSchools.map((school) => (
                    <tr key={school.madhhab} className="align-top bg-white">
                      <td className="py-3.5 px-4">
                        <span className="block font-serif text-base font-semibold text-[#1C1917]">
                          {school.name}
                        </span>
                        <span className="text-[11px] text-[#78716C]">{school.hukumCategory}</span>
                      </td>
                      <td className="py-3.5 px-4">
                        <span
                          className={`font-semibold ${ALIGNMENT_TEXT_CLASS[school.alignment]}`}
                        >
                          {school.alignmentLabel}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-[#292524] leading-relaxed space-y-1.5">
                        <p className="font-medium text-[#1C1917]">
                          <GlossaryText text={school.rulingSummary} enabled={glossaryEnabled} />
                        </p>
                        <p className="text-[#57534E]">
                          <GlossaryText text={school.approachSummary} enabled={glossaryEnabled} />
                        </p>
                      </td>
                      <td className="py-3.5 px-4 space-y-1.5">
                        <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-[#1E3A5F]">
                          {school.evidencePillars.map((p, idx) => (
                            <span key={p.usulId} className="inline-flex items-center gap-1.5">
                              {idx > 0 && (
                                <span aria-hidden="true" className="text-[#A8A29E]">
                                  ·
                                </span>
                              )}
                              <button
                                type="button"
                                onClick={() => onOpenUsulSource(p.usulId)}
                                className="hover:text-[#14532D] underline underline-offset-2 decoration-[#1E3A5F]/30 cursor-pointer"
                              >
                                {p.label}
                              </button>
                            </span>
                          ))}
                        </div>
                        <div className="font-serif italic text-[11.5px] text-[#78716C]">
                          {school.classicalSource}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Shared vs. Differentiating Evidence Footer */}
        <div className="mt-4 pt-3.5 border-t border-[#EFEAE0] flex flex-wrap items-center justify-between gap-3 text-xs text-[#57534E]">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <span className="font-semibold text-[#1C1917]">Müşterek Delil Zemini:</span>
            {analysis.synthesis.sharedEvidencePillars.map((pillar, idx) => (
              <span key={pillar.usulId} className="inline-flex items-center gap-2">
                {idx > 0 && (
                  <span aria-hidden="true" className="text-[#A8A29E]">
                    ·
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => onOpenUsulSource(pillar.usulId)}
                  className="text-[#14532D] hover:underline underline-offset-4 cursor-pointer"
                >
                  {pillar.label}
                </button>
              </span>
            ))}
          </div>

          {analysis.synthesis.distinctiveOtherPillars.length > 0 && (
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <span className="font-semibold text-[#1C1917]">Diğer Mezheplerde Öne Çıkan:</span>
              {analysis.synthesis.distinctiveOtherPillars.map((pillar, idx) => (
                <span key={pillar.usulId} className="inline-flex items-center gap-2">
                  {idx > 0 && (
                    <span aria-hidden="true" className="text-[#A8A29E]">
                      ·
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={() => onOpenUsulSource(pillar.usulId)}
                    className="text-[#1E3A5F] hover:underline underline-offset-4 cursor-pointer"
                  >
                    {pillar.label}
                  </button>
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
