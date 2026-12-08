import { useEffect, useMemo, useState } from 'react';
import {
  ArrowDown,
  BookmarkPlus,
  Check,
  Copy,
  ExternalLink,
  Pin,
  RotateCcw,
  X,
} from 'lucide-react';
import { MADHHAB_META } from '../data/meseleler';
import { resolveShamelaLinksForCitation } from '../data/shamelaCitations';
import type { FiqhMesele, MadhhabId } from '../types/fiqh';
import { GlossaryText } from './GlossaryText';

interface MeseleComparisonMatrixProps {
  mesele: FiqhMesele;
  glossaryEnabled: boolean;
  onClose: () => void;
  onSaveComparisonNote: (mesele: FiqhMesele, noteText: string) => void;
  onJumpToDetails?: () => void;
}

const ALL_SCHOOLS: MadhhabId[] = ['hanefi', 'safii', 'maliki', 'hanbeli'];

type MatrixRowKey =
  | 'ruling'
  | 'detailed'
  | 'evidence'
  | 'reasoning'
  | 'source'
  | 'method';

interface MatrixRowConfig {
  key: MatrixRowKey;
  label: string;
  shortLabel: string;
  subtitle: string;
}

const MATRIX_ROWS: MatrixRowConfig[] = [
  {
    key: 'ruling',
    label: 'Hüküm Özeti',
    shortLabel: 'Hüküm',
    subtitle: 'Mezhebin temel fetva sonucu',
  },
  {
    key: 'detailed',
    label: 'Tafsîlî Hüküm',
    shortLabel: 'Tafsîlî',
    subtitle: 'Şartlar ve istisnai kayıtlar',
  },
  {
    key: 'evidence',
    label: 'Temel Delil',
    shortLabel: 'Delil',
    subtitle: 'Ayet, hadis veya eser dayanağı',
  },
  {
    key: 'reasoning',
    label: 'İstidlâl ve Usûl',
    shortLabel: 'İstidlâl',
    subtitle: 'Hükme ulaşma yöntemi ve illet',
  },
  {
    key: 'source',
    label: 'Klasik Kaynak',
    shortLabel: 'Kaynak',
    subtitle: 'Mûteber fıkıh metni ve tahriç',
  },
  {
    key: 'method',
    label: 'Mezhep Usûlü',
    shortLabel: 'Usûl Profili',
    subtitle: 'Ekolün genel istinbat karakteri',
  },
];

const QUICK_DEFAULT_ROWS: MatrixRowKey[] = ['ruling', 'evidence', 'reasoning', 'source'];
const ALL_ROW_KEYS: MatrixRowKey[] = MATRIX_ROWS.map((r) => r.key);

export function MeseleComparisonMatrix({
  mesele,
  glossaryEnabled,
  onClose,
  onSaveComparisonNote,
  onJumpToDetails,
}: MeseleComparisonMatrixProps) {
  const [selectedSchools, setSelectedSchools] = useState<MadhhabId[]>(ALL_SCHOOLS);
  const [pinnedSchool, setPinnedSchool] = useState<MadhhabId | null>(null);
  const [visibleRows, setVisibleRows] = useState<MatrixRowKey[]>(QUICK_DEFAULT_ROWS);
  const [copied, setCopied] = useState(false);
  const [savedToNotes, setSavedToNotes] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const orderedSchools = useMemo(() => {
    const base = ALL_SCHOOLS.filter((id) => selectedSchools.includes(id));
    if (pinnedSchool && base.includes(pinnedSchool)) {
      return [pinnedSchool, ...base.filter((id) => id !== pinnedSchool)];
    }
    return base;
  }, [selectedSchools, pinnedSchool]);

  const activeRowConfigs = useMemo(
    () => MATRIX_ROWS.filter((row) => visibleRows.includes(row.key)),
    [visibleRows],
  );

  const isFullMatrix = visibleRows.length === ALL_ROW_KEYS.length;
  const isModified =
    selectedSchools.length !== ALL_SCHOOLS.length ||
    pinnedSchool !== null ||
    visibleRows.length !== QUICK_DEFAULT_ROWS.length ||
    QUICK_DEFAULT_ROWS.some((k) => !visibleRows.includes(k));

  const toggleSchool = (schoolId: MadhhabId) => {
    setSelectedSchools((prev) => {
      if (prev.includes(schoolId)) {
        if (prev.length <= 2) return prev;
        if (pinnedSchool === schoolId) setPinnedSchool(null);
        return prev.filter((id) => id !== schoolId);
      }
      return [...prev, schoolId];
    });
  };

  const toggleRow = (rowKey: MatrixRowKey) => {
    setVisibleRows((prev) => {
      if (prev.includes(rowKey)) {
        if (prev.length <= 1) return prev;
        return prev.filter((k) => k !== rowKey);
      }
      return [...prev, rowKey];
    });
  };

  const togglePinSchool = (schoolId: MadhhabId) => {
    setPinnedSchool((prev) => (prev === schoolId ? null : schoolId));
  };

  const handleReset = () => {
    setSelectedSchools(ALL_SCHOOLS);
    setPinnedSchool(null);
    setVisibleRows(QUICK_DEFAULT_ROWS);
  };

  const buildComparisonText = () => {
    const lines: string[] = [
      `${mesele.code} — ${mesele.title} (Hızlı Kıyaslama Özeti)`,
      `Alan: ${mesele.domain} · Durum: ${mesele.consensusStatus}`,
      '',
    ];

    for (const schoolId of orderedSchools) {
      const meta = MADHHAB_META[schoolId];
      const op = mesele.opinions[schoolId];
      const pinSuffix = pinnedSchool === schoolId ? ' [Referans]' : '';
      lines.push(`■ ${meta.name} Mezhebi${pinSuffix}`);
      if (visibleRows.includes('ruling')) lines.push(`  Hüküm: ${op.rulingSummary}`);
      if (visibleRows.includes('detailed')) lines.push(`  Tafsîlî: ${op.detailedRuling}`);
      if (visibleRows.includes('evidence')) lines.push(`  Delil: ${op.evidence}`);
      if (visibleRows.includes('reasoning')) lines.push(`  İstidlâl: ${op.reasoning}`);
      if (visibleRows.includes('source')) lines.push(`  Kaynak: ${op.classicalSource}`);
      if (visibleRows.includes('method')) lines.push(`  Usûl: ${meta.methodSummary}`);
      lines.push('');
    }

    return lines.join('\n').trim();
  };

  const handleCopyMatrix = async () => {
    try {
      await navigator.clipboard.writeText(buildComparisonText());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSaveToNotebook = () => {
    onSaveComparisonNote(mesele, buildComparisonText());
    setSavedToNotes(true);
    setTimeout(() => setSavedToNotes(false), 2400);
  };

  const tableMinWidthClass =
    orderedSchools.length === 2
      ? 'min-w-[660px]'
      : orderedSchools.length === 3
        ? 'min-w-[860px]'
        : 'min-w-[1060px]';

  return (
    <section
      aria-label="Hızlı kıyaslama matrisi"
      className="mb-10 bg-white border border-[#D6CEBE] rounded-md overflow-hidden"
    >
      {/* Matrix Archival Header */}
      <div className="px-5 sm:px-6 py-5 bg-[#FAF8F3] border-b border-[#E3DDD1] flex flex-col lg:flex-row lg:items-start justify-between gap-4">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#57534E] mb-1.5">
            <span className="font-mono text-[11px] font-medium text-[#14532D] tabular-nums">
              {mesele.code}
            </span>
            <span aria-hidden="true">·</span>
            <span>{mesele.domain}</span>
            <span aria-hidden="true">·</span>
            <span>{mesele.consensusStatus}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono text-[11px] tabular-nums">
              {orderedSchools.length}/4 Mezhep · {activeRowConfigs.length} Kriter
            </span>
          </div>
          <h2 className="font-serif text-2xl sm:text-[28px] font-semibold text-[#1C1917] leading-tight">
            Hızlı Kıyaslama Matrisi
          </h2>
          <p className="text-sm text-[#57534E] mt-1 max-w-2xl">
            Mezheplerin hüküm, delil, istidlâl ve klasik kaynak yaklaşımlarını tek tabloda yan yana karşılaştırın; sütunları gizleyebilir veya bir mezhebi sola sabitleyebilirsiniz.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleCopyMatrix}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#1C1917] bg-white border border-[#D6CEBE] hover:border-[#14532D] hover:text-[#14532D] rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-[#14532D]" aria-hidden="true" />
                <span>Kopyalandı</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Özeti Kopyala</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleSaveToNotebook}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#1C1917] bg-white border border-[#D6CEBE] hover:border-[#14532D] hover:text-[#14532D] rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]"
          >
            {savedToNotes ? (
              <>
                <Check className="w-3.5 h-3.5 text-[#14532D]" aria-hidden="true" />
                <span>Deftere Eklendi</span>
              </>
            ) : (
              <>
                <BookmarkPlus className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Deftere Aktar</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onClose}
            aria-label="Hızlı kıyaslama matrisini kapat"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-white bg-[#1C1917] hover:bg-[#14532D] rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]"
          >
            <X className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Kapat</span>
          </button>
        </div>
      </div>

      {/* Dynamic Controls Strip: School Columns + Comparison Rows */}
      <div className="px-5 sm:px-6 py-3.5 bg-white border-b border-[#E3DDD1] flex flex-col xl:flex-row xl:items-center justify-between gap-3.5">
        {/* School Selector */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-medium text-[#57534E] mr-1 whitespace-nowrap">
            Mezhepler
          </span>
          <div
            role="group"
            aria-label="Karşılaştırılacak mezhepleri seçin"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#F1EDE4] border border-[#E3DDD1] rounded-md"
          >
            {ALL_SCHOOLS.map((schoolId) => {
              const active = selectedSchools.includes(schoolId);
              const isMinLocked = active && selectedSchools.length <= 2;
              return (
                <button
                  key={schoolId}
                  type="button"
                  aria-pressed={active}
                  disabled={isMinLocked}
                  title={
                    isMinLocked
                      ? 'Karşılaştırma için en az iki mezhep seçili kalmalıdır'
                      : active
                        ? `${MADHHAB_META[schoolId].name} sütununu gizle`
                        : `${MADHHAB_META[schoolId].name} sütununu ekle`
                  }
                  onClick={() => toggleSchool(schoolId)}
                  className={`px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#14532D] ${
                    active
                      ? 'bg-white text-[#14532D] shadow-xs font-semibold'
                      : 'text-[#57534E] hover:text-[#1C1917]'
                  } ${isMinLocked ? 'cursor-not-allowed opacity-85' : 'cursor-pointer'}`}
                >
                  {MADHHAB_META[schoolId].name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Comparison Dimension Selector */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-medium text-[#57534E] mr-1 whitespace-nowrap">
            Satırlar
          </span>
          <div
            role="group"
            aria-label="Karşılaştırma satırlarını filtrele"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#F1EDE4] border border-[#E3DDD1] rounded-md"
          >
            {MATRIX_ROWS.map((row) => {
              const active = visibleRows.includes(row.key);
              const isMinLocked = active && visibleRows.length <= 1;
              return (
                <button
                  key={row.key}
                  type="button"
                  aria-pressed={active}
                  disabled={isMinLocked}
                  onClick={() => toggleRow(row.key)}
                  className={`px-2.5 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#14532D] ${
                    active
                      ? 'bg-white text-[#1C1917] shadow-xs font-semibold'
                      : 'text-[#57534E] hover:text-[#1C1917]'
                  } ${isMinLocked ? 'cursor-not-allowed opacity-85' : 'cursor-pointer'}`}
                >
                  {row.shortLabel}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() =>
              setVisibleRows(isFullMatrix ? QUICK_DEFAULT_ROWS : ALL_ROW_KEYS)
            }
            className="px-3 py-1.5 text-xs font-medium text-[#14532D] hover:bg-[#14532D]/[0.07] border border-[#14532D]/30 rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            {isFullMatrix ? 'Özet Matris' : 'Tam Matris'}
          </button>

          {isModified && (
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-[#57534E] hover:text-[#1C1917] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Sıfırla</span>
            </button>
          )}
        </div>
      </div>

      {/* Responsive Side-by-Side Comparison Matrix Table */}
      <div className="overflow-x-auto">
        <table className={`w-full border-collapse text-left ${tableMinWidthClass}`}>
          <thead>
            <tr className="border-b border-[#D6CEBE] bg-[#FAF8F3]">
              <th
                scope="col"
                className="w-[164px] sm:w-[184px] px-4 sm:px-5 py-4 align-bottom sticky left-0 z-10 bg-[#FAF8F3] border-r border-[#E3DDD1]"
              >
                <span className="block text-xs font-semibold text-[#57534E]">
                  Karşılaştırma Ekseni
                </span>
                <span className="block text-[11px] text-[#78716C] font-normal mt-0.5">
                  {activeRowConfigs.length} satır · {orderedSchools.length} ekol
                </span>
              </th>

              {orderedSchools.map((schoolId) => {
                const meta = MADHHAB_META[schoolId];
                const isPinned = pinnedSchool === schoolId;
                return (
                  <th
                    key={schoolId}
                    scope="col"
                    className={`px-4 sm:px-5 py-4 align-top border-r last:border-r-0 border-[#EFEAE0] transition-colors ${
                      isPinned ? 'bg-[#14532D]/[0.05]' : 'bg-[#FAF8F3]'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <div className="flex items-baseline gap-2">
                          <span className="font-serif text-xl font-semibold text-[#1C1917] leading-tight">
                            {meta.name} Mezhebi
                          </span>
                        </div>
                        <p className="text-[11.5px] text-[#57534E] font-normal mt-1 leading-snug">
                          {meta.founder}
                        </p>
                        <p className="text-[11px] text-[#78716C] font-mono font-normal tabular-nums mt-0.5">
                          {meta.era}
                        </p>
                      </div>

                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          onClick={() => togglePinSchool(schoolId)}
                          aria-pressed={isPinned}
                          title={
                            isPinned
                              ? 'Referans sabitlemesini kaldır'
                              : `${meta.name} mezhebini referans sütun olarak sola sabitle`
                          }
                          className={`inline-flex items-center gap-1 px-2 py-1 text-[11px] font-medium rounded border transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#14532D] ${
                            isPinned
                              ? 'bg-[#14532D] text-white border-[#14532D]'
                              : 'bg-white text-[#57534E] border-[#D6CEBE] hover:border-[#14532D] hover:text-[#14532D]'
                          }`}
                        >
                          <Pin className="w-3 h-3" aria-hidden="true" />
                          <span>{isPinned ? 'Referans' : 'Sabitle'}</span>
                        </button>

                        {selectedSchools.length > 2 && (
                          <button
                            type="button"
                            onClick={() => toggleSchool(schoolId)}
                            aria-label={`${meta.name} sütununu gizle`}
                            title={`${meta.name} sütununu gizle`}
                            className="p-1 text-[#78716C] hover:text-[#1C1917] rounded hover:bg-[#EFEAE0] transition-colors cursor-pointer shrink-0"
                          >
                            <X className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                        )}
                      </div>
                    </div>
                  </th>
                );
              })}
            </tr>
          </thead>

          <tbody className="divide-y divide-[#EFEAE0]">
            {activeRowConfigs.map((row) => (
              <tr
                key={row.key}
                className="group hover:bg-[#FAF8F3]/60 transition-colors"
              >
                <th
                  scope="row"
                  className="px-4 sm:px-5 py-4 align-top sticky left-0 z-10 bg-[#FAF8F3] group-hover:bg-[#F5F1E8] border-r border-[#E3DDD1] transition-colors"
                >
                  <span className="block text-xs font-semibold text-[#1E3A5F]">
                    {row.label}
                  </span>
                  <span className="block text-[11px] font-normal text-[#78716C] mt-1 leading-snug">
                    {row.subtitle}
                  </span>
                </th>

                {orderedSchools.map((schoolId) => {
                  const op = mesele.opinions[schoolId];
                  const meta = MADHHAB_META[schoolId];
                  const isPinned = pinnedSchool === schoolId;
                  const cellBg = isPinned ? 'bg-[#14532D]/[0.025]' : '';

                  return (
                    <td
                      key={`${row.key}-${schoolId}`}
                      className={`px-4 sm:px-5 py-4 align-top border-r last:border-r-0 border-[#EFEAE0] ${cellBg}`}
                    >
                      {row.key === 'ruling' && (
                        <p className="text-[14px] font-semibold text-[#14532D] leading-snug">
                          <GlossaryText
                            text={op.rulingSummary}
                            enabled={glossaryEnabled}
                          />
                        </p>
                      )}

                      {row.key === 'detailed' && (
                        <p className="text-[13.5px] text-[#292524] leading-[1.68]">
                          <GlossaryText
                            text={op.detailedRuling}
                            enabled={glossaryEnabled}
                          />
                        </p>
                      )}

                      {row.key === 'evidence' && (
                        <p className="text-[13.5px] text-[#292524] leading-[1.68]">
                          <GlossaryText
                            text={op.evidence}
                            enabled={glossaryEnabled}
                          />
                        </p>
                      )}

                      {row.key === 'reasoning' && (
                        <p className="text-[13.5px] text-[#44403C] leading-[1.68]">
                          <GlossaryText
                            text={op.reasoning}
                            enabled={glossaryEnabled}
                          />
                        </p>
                      )}

                      {row.key === 'source' && (
                        <div className="space-y-2">
                          <p className="font-serif italic text-[13.5px] text-[#44403C] leading-relaxed">
                            {op.classicalSource}
                          </p>
                          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                            {resolveShamelaLinksForCitation(
                              op.classicalSource,
                              mesele.arabicTitle,
                            ).map((link) => (
                              <a
                                key={link.url}
                                href={link.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 text-[11.5px] font-medium text-[#14532D] hover:text-[#0F3F22] underline underline-offset-4 decoration-[#14532D]/35 hover:decoration-[#14532D] whitespace-nowrap"
                              >
                                <span>{link.label}</span>
                                <ExternalLink
                                  className="w-3 h-3 shrink-0"
                                  aria-hidden="true"
                                />
                              </a>
                            ))}
                          </div>
                        </div>
                      )}

                      {row.key === 'method' && (
                        <p className="text-[13px] text-[#57534E] leading-relaxed">
                          <GlossaryText
                            text={meta.methodSummary}
                            enabled={glossaryEnabled}
                          />
                        </p>
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Subtle Editorial Footer Bar */}
      <div className="px-5 sm:px-6 py-3 bg-[#FAF8F3] border-t border-[#E3DDD1] flex flex-wrap items-center justify-between gap-3 text-xs text-[#78716C]">
        <span>
          Terimlerin üzerine gelerek sözlük ve derinlemesine bakış kartını açabilirsiniz · ESC ile kapatılır.
        </span>

        {onJumpToDetails && (
          <button
            type="button"
            onClick={onJumpToDetails}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#14532D] hover:text-[#0F3F22] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <span>Ayrıntılı Mezhep Kartlarına İn</span>
            <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        )}
      </div>
    </section>
  );
}
