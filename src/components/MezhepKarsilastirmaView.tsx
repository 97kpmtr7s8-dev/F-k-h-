import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeftRight,
  ArrowRight,
  BookOpen,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Columns2,
  Copy,
  ExternalLink,
  LayoutGrid,
  NotebookPen,
  Plus,
  Scale,
  Search,
  Table2,
  X,
} from 'lucide-react';
import { FIQH_MESELELER, MADHHAB_META } from '../data/meseleler';
import {
  EXTENDED_MADHHAB_META,
  EXTENDED_MADHHAB_ORDER,
  FOUR_SUNNI_IDS,
  MULTI_SCHOOL_ISSUES,
  type ExtendedMadhhabId,
  type MultiSchoolIssue,
  type RulingBadgeType,
} from '../data/mezhepKarsilastirma';
import {
  analyzeHeadToHeadPair,
  analyzeMultiSchoolSimilarity,
  summarizeFourSchoolRow,
} from '../data/mukayeseliFikihEngine';
import { resolveShamelaLinksForCitation } from '../data/shamelaCitations';
import type { FiqhDomain, FiqhMesele, MadhhabId } from '../types/fiqh';
import { GlossaryText } from './GlossaryText';

interface MezhepKarsilastirmaViewProps {
  initialIssueId?: string | null;
  controlledMode?: WorkbenchMode;
  hideModeHeader?: boolean;
  onOpenMesele: (mesele: FiqhMesele) => void;
  onOpenMeseleInIstisare: (mesele: FiqhMesele) => void;
  onSaveComparisonNote?: (
    title: string,
    domain: FiqhDomain | 'Genel Not',
    citationRef: string,
    content: string,
  ) => void;
}

type WorkbenchMode = 'eight-schools' | 'all-200-matrix';
type EightSchoolLayout = 'matrix' | 'cards' | 'head-to-head';
type MatrixFieldKey = 'detailedRuling' | 'evidence' | 'reasoning' | 'classicalSource';

const DOMAIN_FILTERS: ('Tümü' | FiqhDomain)[] = [
  'Tümü',
  'İbadet',
  'Muamelat',
  'Aile Hukuku',
  'Miras Hukuku',
  'Usûl & Metodoloji',
  'Güncel Meseleler',
];

const SUNNI_FOUR_ORDER: MadhhabId[] = ['hanefi', 'safii', 'maliki', 'hanbeli'];

const OTHER_SCHOOL_IDS: ExtendedMadhhabId[] = ['zahiri', 'caferi', 'zeydi', 'ibazi'];

const SCHOOL_PRESETS: { label: string; schools: ExtendedMadhhabId[] }[] = [
  { label: 'Dört Sünnî (4)', schools: ['hanefi', 'safii', 'maliki', 'hanbeli'] },
  { label: 'Tüm Ekoller (8)', schools: [...EXTENDED_MADHHAB_ORDER] },
  { label: 'Hanefî ↔ Şâfiî', schools: ['hanefi', 'safii'] },
  { label: 'Hanefî ↔ Ca’ferî', schools: ['hanefi', 'caferi'] },
  { label: 'Sünnî + Zâhirî (5)', schools: ['hanefi', 'safii', 'maliki', 'hanbeli', 'zahiri'] },
];

const MATRIX_PRESET_BUNDLES: { label: string; domain?: FiqhDomain; ids?: string[] }[] = [
  {
    label: 'Temel Seçki (4)',
    ids: [
      'seferilik-ve-kasr',
      'nikahta-velinin-izni',
      'istisna-akdi',
      'uc-talakin-tek-lafizla-verilmesi',
    ],
  },
  { label: 'İbadet (4)', domain: 'İbadet' },
  { label: 'Muamelat (4)', domain: 'Muamelat' },
  { label: 'Aile Hukuku (4)', domain: 'Aile Hukuku' },
  { label: 'Miras Hukuku (4)', domain: 'Miras Hukuku' },
  { label: 'Güncel Meseleler (4)', domain: 'Güncel Meseleler' },
];

const MATRIX_OPTIONAL_FIELDS: { key: MatrixFieldKey; label: string }[] = [
  { key: 'detailedRuling', label: 'Detaylı Hüküm' },
  { key: 'evidence', label: 'Delil' },
  { key: 'reasoning', label: 'Gerekçe' },
  { key: 'classicalSource', label: 'Klasik Kaynak' },
];

function verdictTextColor(verdict: RulingBadgeType): string {
  switch (verdict) {
    case 'Farz / Vacip':
      return 'text-[#14532D]';
    case 'Sünnet / Müstehap':
      return 'text-[#1E3A5F]';
    case 'Caiz / Mübah':
      return 'text-[#166534]';
    case 'Şartlı / Tafsilatlı':
      return 'text-[#854D0E]';
    case 'Mekruh':
      return 'text-[#9A3412]';
    case 'Haram / Bâtıl':
      return 'text-[#991B1B]';
  }
}

function buildEightSchoolExportText(
  issue: MultiSchoolIssue,
  schools: ExtendedMadhhabId[],
): string {
  const lines: string[] = [
    `${issue.code} · ${issue.title} (${issue.arabicTitle})`,
    `Alan: ${issue.domain}`,
    `Temel Nass: ${issue.primaryText.reference} — ${issue.primaryText.text}`,
    `Menâtü’l-İhtilâf: ${issue.corePivot}`,
    '',
    'MEZHEPLER ARASI MUKAYESE:',
  ];
  for (const sId of schools) {
    const meta = EXTENDED_MADHHAB_META[sId];
    const op = issue.schools[sId];
    lines.push(
      `— ${meta.name} [${op.verdictType}]`,
      `  Hüküm: ${op.ruling}`,
      `  Delil: ${op.evidence}`,
      `  Gerekçe: ${op.reasoning}`,
      `  Kaynak: ${op.classicalSource}`,
      '',
    );
  }
  return lines.join('\n').trim();
}

function buildMatrixExportText(
  selectedIssues: FiqhMesele[],
  schools: MadhhabId[],
  fields: MatrixFieldKey[],
): string {
  const lines: string[] = [
    `DÖRT MEZHEP ÇOKLU MESELE KIYAS MATRİSİ (${selectedIssues.length} Mesele × ${schools.length} Mezhep)`,
    `Mezhepler: ${schools.map((m) => MADHHAB_META[m].name).join(' · ')}`,
    '',
  ];
  for (const m of selectedIssues) {
    lines.push(`${m.code} · ${m.title} (${m.domain})`);
    for (const sId of schools) {
      const op = m.opinions[sId];
      lines.push(`  • ${MADHHAB_META[sId].name}: ${op.rulingSummary}`);
      if (fields.includes('detailedRuling')) lines.push(`    Detay: ${op.detailedRuling}`);
      if (fields.includes('evidence')) lines.push(`    Delil: ${op.evidence}`);
      if (fields.includes('reasoning')) lines.push(`    Gerekçe: ${op.reasoning}`);
      if (fields.includes('classicalSource')) lines.push(`    Kaynak: ${op.classicalSource}`);
    }
    lines.push('');
  }
  return lines.join('\n').trim();
}

export function MezhepKarsilastirmaView({
  initialIssueId,
  controlledMode,
  hideModeHeader = false,
  onOpenMesele,
  onOpenMeseleInIstisare,
  onSaveComparisonNote,
}: MezhepKarsilastirmaViewProps) {
  const [internalMode, setInternalMode] = useState<WorkbenchMode>(
    controlledMode ?? 'eight-schools',
  );
  const mode = controlledMode ?? internalMode;
  const setMode = (next: WorkbenchMode) => setInternalMode(next);

  // --- Mode 1 (8 Schools) State ---
  const [selectedSchools, setSelectedSchools] = useState<ExtendedMadhhabId[]>([
    ...FOUR_SUNNI_IDS,
  ]);
  const [layout, setLayout] = useState<EightSchoolLayout>('matrix');
  const [domainFilter, setDomainFilter] = useState<'Tümü' | FiqhDomain>('Tümü');
  const [issueQuery, setIssueQuery] = useState('');
  const [activeIssueId, setActiveIssueId] = useState<string>(
    initialIssueId && MULTI_SCHOOL_ISSUES.some((i) => i.id === initialIssueId)
      ? initialIssueId
      : MULTI_SCHOOL_ISSUES[0].id,
  );
  const [schoolA, setSchoolA] = useState<ExtendedMadhhabId>('hanefi');
  const [schoolB, setSchoolB] = useState<ExtendedMadhhabId>('safii');
  const [showSchoolGuide, setShowSchoolGuide] = useState(false);
  const [copiedEight, setCopiedEight] = useState(false);
  const [savedEight, setSavedEight] = useState(false);

  // --- Mode 2 (200 Issues × 4 Sunni Schools Matrix) State ---
  const [matrixSchools, setMatrixSchools] = useState<MadhhabId[]>([...SUNNI_FOUR_ORDER]);
  const [matrixDomain, setMatrixDomain] = useState<'Tümü' | FiqhDomain>('Tümü');
  const [matrixQuery, setMatrixQuery] = useState('');
  const [matrixSelectedIds, setMatrixSelectedIds] = useState<string[]>(() => {
    const preferred = [
      'seferilik-ve-kasr',
      'nikahta-velinin-izni',
      'istisna-akdi',
      'uc-talakin-tek-lafizla-verilmesi',
    ];
    const valid = preferred.filter((id) => FIQH_MESELELER.some((m) => m.id === id));
    return valid.length > 0 ? valid : FIQH_MESELELER.slice(0, 4).map((m) => m.id);
  });
  const [matrixFields, setMatrixFields] = useState<MatrixFieldKey[]>([
    'evidence',
    'classicalSource',
  ]);
  const [pickerExpanded, setPickerExpanded] = useState(true);
  const [copiedMatrix, setCopiedMatrix] = useState(false);
  const [savedMatrix, setSavedMatrix] = useState(false);

  useEffect(() => {
    if (!initialIssueId) return;
    if (MULTI_SCHOOL_ISSUES.some((i) => i.id === initialIssueId)) {
      setMode('eight-schools');
      setDomainFilter('Tümü');
      setIssueQuery('');
      setActiveIssueId(initialIssueId);
    }
  }, [initialIssueId]);

  const meseleById = useMemo(() => {
    const map = new Map<string, FiqhMesele>();
    for (const m of FIQH_MESELELER) {
      map.set(m.id, m);
    }
    return map;
  }, []);

  // --- Mode 1 Derived Data ---
  const eightDomainCounts = useMemo(() => {
    const counts: Record<'Tümü' | FiqhDomain, number> = {
      Tümü: MULTI_SCHOOL_ISSUES.length,
      İbadet: 0,
      Muamelat: 0,
      'Aile Hukuku': 0,
      'Miras Hukuku': 0,
      'Usûl & Metodoloji': 0,
      'Güncel Meseleler': 0,
    };
    for (const item of MULTI_SCHOOL_ISSUES) {
      counts[item.domain] = (counts[item.domain] ?? 0) + 1;
    }
    return counts;
  }, []);

  const filteredIssues = useMemo(() => {
    const q = issueQuery.trim().toLocaleLowerCase('tr');
    return MULTI_SCHOOL_ISSUES.filter((issue) => {
      if (domainFilter !== 'Tümü' && issue.domain !== domainFilter) return false;
      if (!q) return true;
      if (
        issue.title.toLocaleLowerCase('tr').includes(q) ||
        issue.code.toLocaleLowerCase('tr').includes(q) ||
        issue.domain.toLocaleLowerCase('tr').includes(q) ||
        issue.corePivot.toLocaleLowerCase('tr').includes(q) ||
        issue.primaryText.reference.toLocaleLowerCase('tr').includes(q) ||
        issue.primaryText.text.toLocaleLowerCase('tr').includes(q)
      ) {
        return true;
      }
      return EXTENDED_MADHHAB_ORDER.some((sId) => {
        const meta = EXTENDED_MADHHAB_META[sId];
        const op = issue.schools[sId];
        return (
          meta.name.toLocaleLowerCase('tr').includes(q) ||
          op.ruling.toLocaleLowerCase('tr').includes(q) ||
          op.evidence.toLocaleLowerCase('tr').includes(q) ||
          op.classicalSource.toLocaleLowerCase('tr').includes(q)
        );
      });
    });
  }, [domainFilter, issueQuery]);

  const activeIssue = useMemo(() => {
    const inFiltered = filteredIssues.find((i) => i.id === activeIssueId);
    if (inFiltered) return inFiltered;
    return filteredIssues[0] ?? MULTI_SCHOOL_ISSUES[0];
  }, [filteredIssues, activeIssueId]);

  const activeIssueIndex = useMemo(
    () => filteredIssues.findIndex((i) => i.id === activeIssue.id),
    [filteredIssues, activeIssue.id],
  );

  const linkedMesele = activeIssue.linkedMeseleId
    ? meseleById.get(activeIssue.linkedMeseleId) ?? null
    : null;

  const verdictDistribution = useMemo(() => {
    const map = new Map<RulingBadgeType, ExtendedMadhhabId[]>();
    for (const sId of selectedSchools) {
      const vt = activeIssue.schools[sId].verdictType;
      const list = map.get(vt) ?? [];
      list.push(sId);
      map.set(vt, list);
    }
    return Array.from(map.entries());
  }, [activeIssue, selectedSchools]);

  const handleToggleExtendedSchool = (schoolId: ExtendedMadhhabId) => {
    setSelectedSchools((prev) => {
      if (prev.includes(schoolId)) {
        if (prev.length <= 2) return prev;
        return prev.filter((id) => id !== schoolId);
      }
      const next = [...prev, schoolId];
      return EXTENDED_MADHHAB_ORDER.filter((id) => next.includes(id));
    });
  };

  const handleApplyPreset = (schools: ExtendedMadhhabId[]) => {
    setSelectedSchools(schools);
    if (schools.length === 2) {
      setSchoolA(schools[0]);
      setSchoolB(schools[1]);
    }
  };

  const handleStepIssue = (delta: -1 | 1) => {
    if (filteredIssues.length <= 1) return;
    const idx = activeIssueIndex < 0 ? 0 : activeIssueIndex;
    const nextIdx = (idx + delta + filteredIssues.length) % filteredIssues.length;
    setActiveIssueId(filteredIssues[nextIdx].id);
  };

  const handleCopyEightSchool = async () => {
    const text = buildEightSchoolExportText(
      activeIssue,
      layout === 'head-to-head' ? [schoolA, schoolB] : selectedSchools,
    );
    try {
      await navigator.clipboard.writeText(text);
      setCopiedEight(true);
      setTimeout(() => setCopiedEight(false), 1800);
    } catch {
      // Ignore clipboard failures
    }
  };

  const handleSaveEightSchoolNote = () => {
    if (!onSaveComparisonNote) return;
    const schoolsForNote = layout === 'head-to-head' ? [schoolA, schoolB] : selectedSchools;
    const schoolLabels = schoolsForNote.map((id) => EXTENDED_MADHHAB_META[id].shortName).join(', ');
    onSaveComparisonNote(
      `${activeIssue.code} Mukayese: ${activeIssue.title}`,
      activeIssue.domain,
      `${activeIssue.code} · ${schoolLabels}`,
      buildEightSchoolExportText(activeIssue, schoolsForNote),
    );
    setSavedEight(true);
    setTimeout(() => setSavedEight(false), 2000);
  };

  // --- Mode 2 Derived Data ---
  const filteredMatrixCatalog = useMemo(() => {
    const q = matrixQuery.trim().toLocaleLowerCase('tr');
    return FIQH_MESELELER.filter((m) => {
      if (matrixDomain !== 'Tümü' && m.domain !== matrixDomain) return false;
      if (!q) return true;
      return (
        m.title.toLocaleLowerCase('tr').includes(q) ||
        m.code.toLocaleLowerCase('tr').includes(q) ||
        m.summary.toLocaleLowerCase('tr').includes(q) ||
        m.domain.toLocaleLowerCase('tr').includes(q) ||
        SUNNI_FOUR_ORDER.some((sId) =>
          m.opinions[sId].rulingSummary.toLocaleLowerCase('tr').includes(q),
        )
      );
    });
  }, [matrixDomain, matrixQuery]);

  const selectedMatrixMeseleler = useMemo(() => {
    return matrixSelectedIds
      .map((id) => meseleById.get(id))
      .filter((m): m is FiqhMesele => Boolean(m));
  }, [matrixSelectedIds, meseleById]);

  const handleToggleMatrixSchool = (schoolId: MadhhabId) => {
    setMatrixSchools((prev) => {
      if (prev.includes(schoolId)) {
        if (prev.length <= 2) return prev;
        return prev.filter((id) => id !== schoolId);
      }
      const next = [...prev, schoolId];
      return SUNNI_FOUR_ORDER.filter((id) => next.includes(id));
    });
  };

  const handleToggleMatrixIssue = (id: string) => {
    setMatrixSelectedIds((prev) => {
      if (prev.includes(id)) {
        if (prev.length <= 1) return prev;
        return prev.filter((item) => item !== id);
      }
      if (prev.length >= 6) return prev;
      return [...prev, id];
    });
  };

  const handleApplyMatrixBundle = (bundle: (typeof MATRIX_PRESET_BUNDLES)[number]) => {
    if (bundle.ids) {
      const valid = bundle.ids.filter((id) => meseleById.has(id));
      if (valid.length > 0) setMatrixSelectedIds(valid);
      return;
    }
    if (bundle.domain) {
      const picks = FIQH_MESELELER.filter((m) => m.domain === bundle.domain)
        .slice(0, 4)
        .map((m) => m.id);
      if (picks.length > 0) setMatrixSelectedIds(picks);
    }
  };

  const handleToggleMatrixField = (field: MatrixFieldKey) => {
    setMatrixFields((prev) =>
      prev.includes(field) ? prev.filter((f) => f !== field) : [...prev, field],
    );
  };

  const handleCopyMatrix = async () => {
    const text = buildMatrixExportText(selectedMatrixMeseleler, matrixSchools, matrixFields);
    try {
      await navigator.clipboard.writeText(text);
      setCopiedMatrix(true);
      setTimeout(() => setCopiedMatrix(false), 1800);
    } catch {
      // Ignore clipboard failures
    }
  };

  const handleSaveMatrixNote = () => {
    if (!onSaveComparisonNote || selectedMatrixMeseleler.length === 0) return;
    const firstDomain = selectedMatrixMeseleler[0].domain;
    const allSameDomain = selectedMatrixMeseleler.every((m) => m.domain === firstDomain);
    onSaveComparisonNote(
      `Dört Mezhep Kıyas Matrisi (${selectedMatrixMeseleler.length} Mesele)`,
      allSameDomain ? firstDomain : 'Genel Not',
      selectedMatrixMeseleler.map((m) => m.code).join(', '),
      buildMatrixExportText(selectedMatrixMeseleler, matrixSchools, matrixFields),
    );
    setSavedMatrix(true);
    setTimeout(() => setSavedMatrix(false), 2000);
  };

  const opinionA = activeIssue.schools[schoolA];
  const opinionB = activeIssue.schools[schoolB];
  const metaA = EXTENDED_MADHHAB_META[schoolA];
  const metaB = EXTENDED_MADHHAB_META[schoolB];

  const similarityAnalysis = useMemo(
    () => analyzeMultiSchoolSimilarity(activeIssue, selectedSchools),
    [activeIssue, selectedSchools],
  );

  const headToHeadAnalysis = useMemo(
    () => analyzeHeadToHeadPair(activeIssue, schoolA, schoolB),
    [activeIssue, schoolA, schoolB],
  );

  return (
    <div className="space-y-6">
      {/* Mode Switcher Strip */}
      {!hideModeHeader && (
        <div className="bg-white border border-[#E3DDD1] rounded-md p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-[#14532D] tracking-wide">
            Karşılaştırmalı Fıkıh Masası · Dört Sünnî Mezhep ve Diğer İslam Hukuk Ekolleri
          </p>
          <p className="mt-1 text-sm text-[#44403C]">
            {mode === 'eight-schools'
              ? `Hanefî, Şâfiî, Mâlikî ve Hanbelî başta olmak üzere Zâhirî, Ca’ferî, Zeydî ve İbâzî ekollerini ${MULTI_SCHOOL_ISSUES.length} temel meselede delil ve gerekçeleriyle yan yana inceleyin.`
              : `Arşivdeki ${FIQH_MESELELER.length} fıkhî meseleden en fazla 6 tanesini aynı tabloda seçerek Dört Mezhebin hükümlerini yan yana kıyaslayın.`}
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Karşılaştırma masası modu"
          className="inline-flex items-center p-1 bg-[#F1EDE4] border border-[#E3DDD1] rounded-md self-start lg:self-auto shrink-0"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'eight-schools'}
            onClick={() => setMode('eight-schools')}
            className={`px-3.5 py-2 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              mode === 'eight-schools'
                ? 'bg-white text-[#1C1917] shadow-xs'
                : 'text-[#57534E] hover:text-[#1C1917]'
            }`}
          >
            8 Mezhep Derin Mukayese ({MULTI_SCHOOL_ISSUES.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'all-200-matrix'}
            onClick={() => setMode('all-200-matrix')}
            className={`px-3.5 py-2 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              mode === 'all-200-matrix'
                ? 'bg-white text-[#1C1917] shadow-xs'
                : 'text-[#57534E] hover:text-[#1C1917]'
            }`}
          >
            200 Mesele · Dört Mezhep Matrisi
          </button>
        </div>
      </div>
      )}

      {/* ===================================================================== */}
      {/* MODE 1: 8-SCHOOL DEEP COMPARISON WORKBENCH                            */}
      {/* ===================================================================== */}
      {mode === 'eight-schools' ? (
        <div className="space-y-6">
          {/* 8-School Selector Panel */}
          <div className="bg-white border border-[#E3DDD1] rounded-md p-4 sm:p-5 space-y-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
              <div>
                <h3 className="text-xs font-semibold text-[#1C1917]">
                  Karşılaştırılacak Mezhepleri Seçin
                </h3>
                <p className="mt-0.5 text-xs text-[#57534E]">
                  <span className="font-mono tabular-nums text-[#14532D] font-medium">
                    {selectedSchools.length} / {EXTENDED_MADHHAB_ORDER.length}
                  </span>{' '}
                  ekol seçili (en az 2 ekol aktif kalır).
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                {SCHOOL_PRESETS.map((preset) => {
                  const isExact =
                    preset.schools.length === selectedSchools.length &&
                    preset.schools.every((s) => selectedSchools.includes(s));
                  return (
                    <button
                      key={preset.label}
                      type="button"
                      onClick={() => handleApplyPreset(preset.schools)}
                      className={`px-2.5 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isExact
                          ? 'bg-[#14532D] text-white border-[#14532D]'
                          : 'bg-[#F9F7F2] text-[#44403C] border-[#E3DDD1] hover:border-[#14532D] hover:text-[#14532D]'
                      }`}
                    >
                      {preset.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 pt-2 border-t border-[#EFEAE0]">
              {/* Group 1: Four Sunni Schools */}
              <div>
                <p className="text-[11px] font-medium text-[#57534E] mb-2">
                  Dört Sünnî Mezhep (Ehl-i Sünnet Fıkıh Ekolleri)
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {FOUR_SUNNI_IDS.map((sId) => {
                    const meta = EXTENDED_MADHHAB_META[sId];
                    const active = selectedSchools.includes(sId);
                    const locked = active && selectedSchools.length <= 2;
                    return (
                      <button
                        key={sId}
                        type="button"
                        onClick={() => handleToggleExtendedSchool(sId)}
                        aria-pressed={active}
                        title={
                          locked
                            ? 'Karşılaştırma için en az 2 mezhep seçili kalmalıdır'
                            : `${meta.name} (${meta.founder})`
                        }
                        className={`text-left px-3 py-2.5 rounded-md border transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#1C1917] text-white border-[#1C1917]'
                            : 'bg-[#F9F7F2] text-[#57534E] border-[#E3DDD1] hover:border-[#14532D] hover:text-[#1C1917]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-1.5">
                          <span className="font-serif text-base font-semibold whitespace-nowrap">
                            {meta.shortName}
                          </span>
                          {active && (
                            <Check className="w-3.5 h-3.5 text-[#86EFAC] shrink-0" aria-hidden="true" />
                          )}
                        </div>
                        <span
                          className={`mt-0.5 block text-[11px] truncate ${
                            active ? 'text-[#D6CEBE]' : 'text-[#78716C]'
                          }`}
                        >
                          {meta.era}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Group 2: Other Islamic Legal Schools */}
              <div>
                <p className="text-[11px] font-medium text-[#57534E] mb-2">
                  Diğer Fıkıh Ekolleri (Mukayeseli Genişletme)
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {OTHER_SCHOOL_IDS.map((sId) => {
                    const meta = EXTENDED_MADHHAB_META[sId];
                    const active = selectedSchools.includes(sId);
                    const locked = active && selectedSchools.length <= 2;
                    return (
                      <button
                        key={sId}
                        type="button"
                        onClick={() => handleToggleExtendedSchool(sId)}
                        aria-pressed={active}
                        title={
                          locked
                            ? 'Karşılaştırma için en az 2 mezhep seçili kalmalıdır'
                            : `${meta.name} (${meta.founder})`
                        }
                        className={`text-left px-3 py-2.5 rounded-md border transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#1E3A5F] text-white border-[#1E3A5F]'
                            : 'bg-[#F9F7F2] text-[#57534E] border-[#E3DDD1] hover:border-[#1E3A5F] hover:text-[#1C1917]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-1.5">
                          <span className="font-serif text-base font-semibold whitespace-nowrap">
                            {meta.shortName}
                          </span>
                          {active && (
                            <Check className="w-3.5 h-3.5 text-[#BAE6FD] shrink-0" aria-hidden="true" />
                          )}
                        </div>
                        <span
                          className={`mt-0.5 block text-[11px] truncate ${
                            active ? 'text-[#CBD5E1]' : 'text-[#78716C]'
                          }`}
                        >
                          {meta.era}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Expandable 8-School Methodology Reference Strip */}
            <div className="pt-2 border-t border-[#EFEAE0]">
              <button
                type="button"
                onClick={() => setShowSchoolGuide((v) => !v)}
                aria-expanded={showSchoolGuide}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1E3A5F] hover:text-[#14532D] cursor-pointer"
              >
                <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                <span>8 Mezhebin Kurucu, Coğrafya ve Usûl Metodolojisi Rehberi</span>
                {showSchoolGuide ? (
                  <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
                ) : (
                  <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                )}
              </button>

              {showSchoolGuide && (
                <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4 pt-3 border-t border-[#EFEAE0]">
                  {EXTENDED_MADHHAB_ORDER.map((sId) => {
                    const meta = EXTENDED_MADHHAB_META[sId];
                    const isSelected = selectedSchools.includes(sId);
                    return (
                      <div
                        key={sId}
                        className={`p-3.5 rounded-md border ${
                          isSelected
                            ? 'bg-[#F9F7F2] border-[#D6CEBE]'
                            : 'bg-white border-[#EFEAE0]'
                        }`}
                      >
                        <div className="flex items-baseline justify-between gap-3">
                          <div>
                            <span className="font-serif text-lg font-semibold text-[#1C1917]">
                              {meta.name}
                            </span>
                            <span className="ml-2 text-[11px] text-[#57534E]">{meta.group}</span>
                          </div>
                          <span
                            dir="rtl"
                            lang="ar"
                            className="font-serif text-sm text-[#78716C] shrink-0"
                          >
                            {meta.arabicName}
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-[#44403C]">
                          <span className="font-medium text-[#1C1917]">{meta.founder}</span> (
                          {meta.era}) · {meta.region}
                        </p>
                        <p className="mt-1.5 text-xs text-[#57534E] leading-relaxed">
                          <span className="font-medium text-[#1C1917]">Usûl: </span>
                          {meta.usulSummary}
                        </p>
                        <p className="mt-1 font-serif italic text-xs text-[#78716C]">
                          Temel Kaynaklar: {meta.primaryTextbooks}
                        </p>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* Issue Picker + Filter + View Switcher */}
          <div className="bg-white border border-[#E3DDD1] rounded-md p-4 sm:p-5 space-y-4">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
                {DOMAIN_FILTERS.map((domain) => {
                  const active = domainFilter === domain;
                  return (
                    <button
                      key={domain}
                      type="button"
                      onClick={() => setDomainFilter(domain)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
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
                        ({eightDomainCounts[domain]})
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
                  value={issueQuery}
                  onChange={(e) => setIssueQuery(e.target.value)}
                  placeholder="Mesele, mezhep veya delil ara..."
                  aria-label="8 mezhep meselelerinde ara"
                  className="w-full bg-[#F9F7F2] border border-[#D6CEBE] rounded-md pl-9 pr-3 py-2 text-xs text-[#1C1917] placeholder:text-[#A8A29E] focus:outline-2 focus:outline-[#14532D]"
                />
              </div>
            </div>

            {filteredIssues.length === 0 ? (
              <div className="py-8 text-center border-t border-[#EFEAE0]">
                <p className="font-serif text-lg text-[#1C1917]">Eşleşen mesele bulunamadı</p>
                <button
                  type="button"
                  onClick={() => {
                    setDomainFilter('Tümü');
                    setIssueQuery('');
                  }}
                  className="mt-3 px-3.5 py-1.5 text-xs font-medium text-white bg-[#14532D] rounded-md hover:bg-[#0F3F22] cursor-pointer"
                >
                  Filtreyi Temizle
                </button>
              </div>
            ) : (
              <div className="pt-3 border-t border-[#EFEAE0] flex flex-col xl:flex-row xl:items-center justify-between gap-3">
                {/* Active Issue Dropdown + Prev/Next */}
                <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 flex-1 min-w-0">
                  <label htmlFor="mzk-issue-select" className="text-xs font-medium text-[#57534E] whitespace-nowrap shrink-0">
                    Mesele ({filteredIssues.length}):
                  </label>
                  <select
                    id="mzk-issue-select"
                    value={activeIssue.id}
                    onChange={(e) => setActiveIssueId(e.target.value)}
                    className="flex-1 min-w-[220px] bg-[#F9F7F2] border border-[#D6CEBE] rounded-md px-3 py-2 text-xs font-medium text-[#1C1917] focus:outline-2 focus:outline-[#14532D] cursor-pointer"
                  >
                    {filteredIssues.map((issue) => (
                      <option key={issue.id} value={issue.id}>
                        {issue.code} · {issue.title} ({issue.domain})
                      </option>
                    ))}
                  </select>
                  <div className="inline-flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleStepIssue(-1)}
                      disabled={filteredIssues.length <= 1}
                      aria-label="Önceki mesele"
                      className="p-2 bg-[#F9F7F2] border border-[#D6CEBE] rounded-md text-[#1C1917] hover:border-[#14532D] disabled:opacity-40 cursor-pointer"
                    >
                      <ChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleStepIssue(1)}
                      disabled={filteredIssues.length <= 1}
                      aria-label="Sonraki mesele"
                      className="p-2 bg-[#F9F7F2] border border-[#D6CEBE] rounded-md text-[#1C1917] hover:border-[#14532D] disabled:opacity-40 cursor-pointer"
                    >
                      <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                {/* 3 Layout Modes */}
                <div
                  role="tablist"
                  aria-label="Karşılaştırma düzeni"
                  className="inline-flex items-center p-1 bg-[#F1EDE4] border border-[#E3DDD1] rounded-md self-start xl:self-auto shrink-0"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={layout === 'matrix'}
                    onClick={() => setLayout('matrix')}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      layout === 'matrix'
                        ? 'bg-white text-[#1C1917] shadow-xs'
                        : 'text-[#57534E] hover:text-[#1C1917]'
                    }`}
                  >
                    <Table2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Tablo Matrisi</span>
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={layout === 'cards'}
                    onClick={() => setLayout('cards')}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      layout === 'cards'
                        ? 'bg-white text-[#1C1917] shadow-xs'
                        : 'text-[#57534E] hover:text-[#1C1917]'
                    }`}
                  >
                    <LayoutGrid className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Yan Yana Kartlar</span>
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={layout === 'head-to-head'}
                    onClick={() => setLayout('head-to-head')}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      layout === 'head-to-head'
                        ? 'bg-white text-[#1C1917] shadow-xs'
                        : 'text-[#57534E] hover:text-[#1C1917]'
                    }`}
                  >
                    <Columns2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>İkili Kıyas (A ↔ B)</span>
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Active Issue Editorial Header + Menâtü'l-İhtilâf + Verdict Distribution */}
          {filteredIssues.length > 0 && (
            <div className="bg-white border border-[#E3DDD1] rounded-md p-5 sm:p-7 space-y-5">
              <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#57534E]">
                    <span className="font-mono tabular-nums font-medium text-[#14532D]">
                      {activeIssue.code}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{activeIssue.domain}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">
                      {layout === 'head-to-head' ? '2 Ekol (İkili Kıyas)' : `${selectedSchools.length} Ekol Aktif`}
                    </span>
                  </div>

                  <h3 className="mt-2 font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917] leading-tight headline-balance">
                    {activeIssue.title}
                  </h3>
                  <p dir="rtl" lang="ar" className="mt-1 font-serif text-base text-[#78716C] text-left">
                    {activeIssue.arabicTitle}
                  </p>
                </div>

                {/* Action Controls */}
                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  {linkedMesele && (
                    <>
                      <button
                        type="button"
                        onClick={() => onOpenMesele(linkedMesele)}
                        className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#14532D] bg-[#F9F7F2] border border-[#14532D]/35 hover:bg-[#14532D] hover:text-white rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <span>Mesele Detayı</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onOpenMeseleInIstisare(linkedMesele)}
                        className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#1E3A5F] bg-[#F9F7F2] border border-[#1E3A5F]/35 hover:bg-[#1E3A5F] hover:text-white rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <Scale className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>İstişare</span>
                      </button>
                    </>
                  )}
                  <button
                    type="button"
                    onClick={handleCopyEightSchool}
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#44403C] bg-[#F9F7F2] border border-[#D6CEBE] hover:border-[#1C1917] hover:text-[#1C1917] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {copiedEight ? (
                      <Check className="w-3.5 h-3.5 text-[#14532D]" aria-hidden="true" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                    <span>{copiedEight ? 'Kopyalandı' : 'Kopyala'}</span>
                  </button>
                  {onSaveComparisonNote && (
                    <button
                      type="button"
                      onClick={handleSaveEightSchoolNote}
                      className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-white bg-[#14532D] hover:bg-[#0F3F22] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {savedEight ? (
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      ) : (
                        <NotebookPen className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                      <span>{savedEight ? 'Deftere Kaydedildi' : 'Defterime Kaydet'}</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Primary Nass & Menâtü'l-İhtilâf 2-column hairline block */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 pt-4 border-t border-[#EFEAE0]">
                <div className="lg:col-span-6">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#78716C]">
                    Temel Nass ({activeIssue.primaryText.reference})
                  </p>
                  <p className="mt-1.5 font-serif text-[15px] text-[#1C1917] leading-relaxed">
                    “{activeIssue.primaryText.text}”
                  </p>
                </div>
                <div className="lg:col-span-6 lg:border-l lg:border-[#EFEAE0] lg:pl-5">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#78716C]">
                    Menâtü’l-İhtilâf (Görüş Ayrılığının Ekseni)
                  </p>
                  <p className="mt-1.5 text-sm text-[#44403C] leading-relaxed">
                    <GlossaryText text={activeIssue.corePivot} />
                  </p>
                </div>
              </div>

              {/* Benzerlikler vs Ayrıldıkları Noktalar (Structured Convergence & Divergence Panel) */}
              {layout !== 'head-to-head' && (
                <div className="pt-4 border-t border-[#EFEAE0] space-y-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-3">
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 text-xs">
                      <span className="font-semibold text-[#1C1917]">
                        Benzerlik ve Ayrışma Analizi ({selectedSchools.length} Ekol)
                      </span>
                      <span aria-hidden="true" className="text-[#D6CEBE]">
                        ·
                      </span>
                      <span className="font-semibold text-[#14532D]">
                        {similarityAnalysis.statusLabel}
                      </span>
                      <span aria-hidden="true" className="text-[#D6CEBE]">
                        ·
                      </span>
                      <span className="font-mono tabular-nums text-[#57534E]">
                        En Geniş Ortak Küme: {similarityAnalysis.dominantSchools.length}/
                        {similarityAnalysis.selectedCount} (%{similarityAnalysis.agreementRatio})
                      </span>
                    </div>

                    <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 text-xs">
                      {verdictDistribution.map(([verdict, schoolIds]) => (
                        <span key={verdict} className="text-[#44403C]">
                          <span className={`font-semibold ${verdictTextColor(verdict)}`}>
                            {verdict}
                          </span>
                          <span className="mx-1 text-[#A8A29E]">:</span>
                          <span>
                            {schoolIds.map((id) => EXTENDED_MADHHAB_META[id].shortName).join(', ')}
                          </span>
                          <span className="ml-1 font-mono text-[11px] text-[#78716C] tabular-nums">
                            ({schoolIds.length})
                          </span>
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    <div className="p-4 bg-[#F9F7F2] border border-[#E3DDD1] rounded-md space-y-2">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#14532D]">
                        Benzerlikler ve Ortak Noktalar (İttifak Zemini)
                      </p>
                      <ul className="space-y-1.5 text-[13px] text-[#1C1917] leading-relaxed">
                        {similarityAnalysis.similarities.map((point, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <span
                              aria-hidden="true"
                              className="font-mono text-xs text-[#14532D] mt-0.5 shrink-0"
                            >
                              +
                            </span>
                            <span>
                              <GlossaryText text={point} />
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="p-4 bg-[#F9F7F2] border border-[#E3DDD1] rounded-md space-y-2">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#9A3412]">
                        Ayrıldıkları Noktalar ve İhtilâf Ekseni
                      </p>
                      <ul className="space-y-1.5 text-[13px] text-[#44403C] leading-relaxed">
                        {similarityAnalysis.differences.map((point, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <span
                              aria-hidden="true"
                              className="font-mono text-xs text-[#9A3412] mt-0.5 shrink-0"
                            >
                              ≠
                            </span>
                            <span>
                              <GlossaryText text={point} />
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ==================== LAYOUT A: MATRIX TABLE ==================== */}
          {filteredIssues.length > 0 && layout === 'matrix' && (
            <div className="bg-white border border-[#E3DDD1] rounded-md overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[720px]">
                  <thead>
                    <tr className="bg-[#F1EDE4]/80 border-b border-[#D6CEBE]">
                      <th
                        scope="col"
                        className="sticky left-0 z-10 bg-[#F1EDE4] w-40 px-4 py-3.5 text-xs font-semibold text-[#1C1917] border-r border-[#E3DDD1] align-bottom"
                      >
                        Mukayese Başlığı
                      </th>
                      {selectedSchools.map((sId) => {
                        const meta = EXTENDED_MADHHAB_META[sId];
                        return (
                          <th
                            key={sId}
                            scope="col"
                            className="px-4 py-3.5 border-r last:border-r-0 border-[#E3DDD1] align-top min-w-[230px]"
                          >
                            <div className="flex items-baseline justify-between gap-2">
                              <span className="font-serif text-lg font-semibold text-[#1C1917]">
                                {meta.shortName}
                              </span>
                              <span
                                dir="rtl"
                                lang="ar"
                                className="font-serif text-xs text-[#78716C]"
                              >
                                {meta.arabicName}
                              </span>
                            </div>
                            <span className="mt-0.5 block text-[11px] font-normal text-[#57534E]">
                              {meta.group === 'Dört Sünnî Mezhep' ? 'Sünnî Ekol' : 'Diğer Ekol'} ·{' '}
                              {meta.era}
                            </span>
                          </th>
                        );
                      })}
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-[#E3DDD1] text-sm">
                    {/* Row 1: Verdict Category */}
                    <tr className="bg-[#F9F7F2]/50">
                      <th
                        scope="row"
                        className="sticky left-0 z-10 bg-[#F9F7F2] px-4 py-3 text-xs font-semibold text-[#57534E] border-r border-[#E3DDD1] align-top"
                      >
                        Hüküm Kategorisi
                      </th>
                      {selectedSchools.map((sId) => {
                        const op = activeIssue.schools[sId];
                        return (
                          <td
                            key={sId}
                            className="px-4 py-3 border-r last:border-r-0 border-[#E3DDD1] align-top"
                          >
                            <span
                              className={`text-xs font-semibold tracking-wide ${verdictTextColor(
                                op.verdictType,
                              )}`}
                            >
                              {op.verdictType}
                            </span>
                          </td>
                        );
                      })}
                    </tr>

                    {/* Row 2: Ruling */}
                    <tr>
                      <th
                        scope="row"
                        className="sticky left-0 z-10 bg-white px-4 py-4 text-xs font-semibold text-[#1C1917] border-r border-[#E3DDD1] align-top"
                      >
                        Mezhep Görüşü
                      </th>
                      {selectedSchools.map((sId) => {
                        const op = activeIssue.schools[sId];
                        return (
                          <td
                            key={sId}
                            className="px-4 py-4 border-r last:border-r-0 border-[#E3DDD1] align-top text-[#1C1917] leading-relaxed"
                          >
                            <GlossaryText text={op.ruling} />
                          </td>
                        );
                      })}
                    </tr>

                    {/* Row 3: Evidence */}
                    <tr className="bg-[#F9F7F2]/35">
                      <th
                        scope="row"
                        className="sticky left-0 z-10 bg-[#F9F7F2] px-4 py-4 text-xs font-semibold text-[#57534E] border-r border-[#E3DDD1] align-top"
                      >
                        Temel Delil
                      </th>
                      {selectedSchools.map((sId) => {
                        const op = activeIssue.schools[sId];
                        return (
                          <td
                            key={sId}
                            className="px-4 py-4 border-r last:border-r-0 border-[#E3DDD1] align-top text-[13px] text-[#44403C] leading-relaxed"
                          >
                            <GlossaryText text={op.evidence} />
                          </td>
                        );
                      })}
                    </tr>

                    {/* Row 4: Reasoning */}
                    <tr>
                      <th
                        scope="row"
                        className="sticky left-0 z-10 bg-white px-4 py-4 text-xs font-semibold text-[#57534E] border-r border-[#E3DDD1] align-top"
                      >
                        İstinbat ve Gerekçe
                      </th>
                      {selectedSchools.map((sId) => {
                        const op = activeIssue.schools[sId];
                        return (
                          <td
                            key={sId}
                            className="px-4 py-4 border-r last:border-r-0 border-[#E3DDD1] align-top text-[13px] text-[#44403C] leading-relaxed"
                          >
                            <GlossaryText text={op.reasoning} />
                          </td>
                        );
                      })}
                    </tr>

                    {/* Row 5: Classical Source */}
                    <tr className="bg-[#F9F7F2]/50">
                      <th
                        scope="row"
                        className="sticky left-0 z-10 bg-[#F9F7F2] px-4 py-3.5 text-xs font-semibold text-[#57534E] border-r border-[#E3DDD1] align-top"
                      >
                        Klasik Kaynak
                      </th>
                      {selectedSchools.map((sId) => {
                        const op = activeIssue.schools[sId];
                        const shamelaLinks = resolveShamelaLinksForCitation(
                          op.classicalSource,
                          activeIssue.arabicTitle,
                        );
                        return (
                          <td
                            key={sId}
                            className="px-4 py-3.5 border-r last:border-r-0 border-[#E3DDD1] align-top"
                          >
                            <p className="font-serif italic text-xs text-[#57534E] leading-relaxed">
                              {op.classicalSource}
                            </p>
                            {shamelaLinks.length > 0 && (
                              <div className="mt-1.5 flex flex-wrap gap-x-3 gap-y-1">
                                {shamelaLinks.slice(0, 1).map((link) => (
                                  <a
                                    key={link.url}
                                    href={link.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1 text-[11px] font-medium text-[#1E3A5F] hover:text-[#14532D] underline underline-offset-2"
                                  >
                                    <span>{link.label}</span>
                                    <ExternalLink className="w-3 h-3" aria-hidden="true" />
                                  </a>
                                ))}
                              </div>
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ==================== LAYOUT B: SIDE-BY-SIDE CARDS ==================== */}
          {filteredIssues.length > 0 && layout === 'cards' && (
            <div
              className={`grid grid-cols-1 gap-5 ${
                selectedSchools.length === 2
                  ? 'md:grid-cols-2'
                  : selectedSchools.length === 3
                    ? 'md:grid-cols-3'
                    : 'md:grid-cols-2'
              }`}
            >
              {selectedSchools.map((sId) => {
                const meta = EXTENDED_MADHHAB_META[sId];
                const op = activeIssue.schools[sId];
                const shamelaLinks = resolveShamelaLinksForCitation(
                  op.classicalSource,
                  activeIssue.arabicTitle,
                );
                return (
                  <article
                    key={sId}
                    className="bg-white border border-[#E3DDD1] rounded-md p-5 sm:p-6 flex flex-col justify-between"
                  >
                    <div>
                      <div className="pb-3.5 border-b border-[#EFEAE0] flex items-start justify-between gap-3">
                        <div>
                          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] text-[#57534E]">
                            <span>{meta.group}</span>
                            <span aria-hidden="true">·</span>
                            <span className={`font-semibold ${verdictTextColor(op.verdictType)}`}>
                              {op.verdictType}
                            </span>
                          </div>
                          <h4 className="mt-1 font-serif text-2xl font-semibold text-[#1C1917]">
                            {meta.name}
                          </h4>
                          <p className="text-xs text-[#78716C]">
                            {meta.founder} ({meta.era})
                          </p>
                        </div>
                        <span
                          dir="rtl"
                          lang="ar"
                          className="font-serif text-sm text-[#78716C] shrink-0"
                        >
                          {meta.arabicName}
                        </span>
                      </div>

                      <div className="mt-4 space-y-3.5 text-sm">
                        <div>
                          <p className="text-[11px] font-semibold uppercase tracking-wider text-[#78716C]">
                            Hüküm
                          </p>
                          <p className="mt-1 text-[#1C1917] leading-relaxed">
                            <GlossaryText text={op.ruling} />
                          </p>
                        </div>

                        <div>
                          <p className="text-[11px] font-semibold uppercase tracking-wider text-[#78716C]">
                            Temel Delil
                          </p>
                          <p className="mt-1 text-[13px] text-[#44403C] leading-relaxed">
                            <GlossaryText text={op.evidence} />
                          </p>
                        </div>

                        <div>
                          <p className="text-[11px] font-semibold uppercase tracking-wider text-[#78716C]">
                            İstinbat ve Gerekçe
                          </p>
                          <p className="mt-1 text-[13px] text-[#44403C] leading-relaxed">
                            <GlossaryText text={op.reasoning} />
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="mt-5 pt-3.5 border-t border-[#EFEAE0] flex flex-wrap items-center justify-between gap-2">
                      <p className="font-serif italic text-xs text-[#57534E]">
                        Kaynak: {op.classicalSource}
                      </p>
                      {shamelaLinks[0] && (
                        <a
                          href={shamelaLinks[0].url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[11px] font-medium text-[#1E3A5F] hover:text-[#14532D] underline underline-offset-2 shrink-0"
                        >
                          <span>{shamelaLinks[0].label}</span>
                          <ExternalLink className="w-3 h-3" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          {/* ==================== LAYOUT C: HEAD-TO-HEAD (A ↔ B) ==================== */}
          {filteredIssues.length > 0 && layout === 'head-to-head' && (
            <div className="space-y-5">
              {/* Pair Picker Bar */}
              <div className="bg-white border border-[#E3DDD1] rounded-md p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex flex-col sm:flex-row sm:items-center gap-3 flex-1">
                  <div className="flex-1">
                    <label
                      htmlFor="h2h-school-a"
                      className="block text-[11px] font-medium text-[#57534E] mb-1"
                    >
                      Birinci Mezhep (A)
                    </label>
                    <select
                      id="h2h-school-a"
                      value={schoolA}
                      onChange={(e) => {
                        const next = e.target.value as ExtendedMadhhabId;
                        if (next === schoolB) setSchoolB(schoolA);
                        setSchoolA(next);
                      }}
                      className="w-full bg-[#F9F7F2] border border-[#D6CEBE] rounded-md px-3 py-2 text-sm font-medium text-[#1C1917] cursor-pointer"
                    >
                      {EXTENDED_MADHHAB_ORDER.map((sId) => (
                        <option key={sId} value={sId}>
                          {EXTENDED_MADHHAB_META[sId].name} ({EXTENDED_MADHHAB_META[sId].group})
                        </option>
                      ))}
                    </select>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setSchoolA(schoolB);
                      setSchoolB(schoolA);
                    }}
                    aria-label="İki mezhebi yer değiştir"
                    className="self-start sm:self-end p-2.5 bg-[#F1EDE4] border border-[#D6CEBE] rounded-md text-[#1C1917] hover:border-[#14532D] hover:text-[#14532D] transition-colors cursor-pointer shrink-0"
                  >
                    <ArrowLeftRight className="w-4 h-4" aria-hidden="true" />
                  </button>

                  <div className="flex-1">
                    <label
                      htmlFor="h2h-school-b"
                      className="block text-[11px] font-medium text-[#57534E] mb-1"
                    >
                      İkinci Mezhep (B)
                    </label>
                    <select
                      id="h2h-school-b"
                      value={schoolB}
                      onChange={(e) => {
                        const next = e.target.value as ExtendedMadhhabId;
                        if (next === schoolA) setSchoolA(schoolB);
                        setSchoolB(next);
                      }}
                      className="w-full bg-[#F9F7F2] border border-[#D6CEBE] rounded-md px-3 py-2 text-sm font-medium text-[#1C1917] cursor-pointer"
                    >
                      {EXTENDED_MADHHAB_ORDER.map((sId) => (
                        <option key={sId} value={sId}>
                          {EXTENDED_MADHHAB_META[sId].name} ({EXTENDED_MADHHAB_META[sId].group})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Structured Head-to-Head Similarities vs Differences Synthesis */}
              <div className="bg-white border border-[#E3DDD1] rounded-md p-5 space-y-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-[#EFEAE0]">
                  <p className="text-xs font-semibold text-[#1C1917]">
                    İkili Kıyas Analizi · {metaA.shortName} ↔ {metaB.shortName}
                  </p>
                  <span
                    className={`text-xs font-semibold ${
                      headToHeadAnalysis.isSameVerdict ? 'text-[#14532D]' : 'text-[#9A3412]'
                    }`}
                  >
                    {headToHeadAnalysis.alignmentLabel}
                  </span>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  <div className="p-4 bg-[#F9F7F2] border border-[#E3DDD1] rounded-md space-y-2">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#14532D]">
                      Benzerlikler ve Ortak Noktalar
                    </p>
                    <ul className="space-y-1.5 text-[13px] text-[#1C1917] leading-relaxed">
                      {headToHeadAnalysis.similarities.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span
                            aria-hidden="true"
                            className="font-mono text-xs text-[#14532D] mt-0.5 shrink-0"
                          >
                            +
                          </span>
                          <span>
                            <GlossaryText text={item} />
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-4 bg-[#F9F7F2] border border-[#E3DDD1] rounded-md space-y-2">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#9A3412]">
                      Ayrıldıkları Noktalar ve Farklılıklar
                    </p>
                    <ul className="space-y-1.5 text-[13px] text-[#44403C] leading-relaxed">
                      {headToHeadAnalysis.differences.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span
                            aria-hidden="true"
                            className="font-mono text-xs text-[#9A3412] mt-0.5 shrink-0"
                          >
                            ≠
                          </span>
                          <span>
                            <GlossaryText text={item} />
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Synchronized 2-Column Comparison Ledger */}
              <div className="bg-white border border-[#E3DDD1] rounded-md overflow-hidden">
                <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#E3DDD1] bg-[#F1EDE4]/60 border-b border-[#D6CEBE]">
                  {[
                    { meta: metaA, op: opinionA },
                    { meta: metaB, op: opinionB },
                  ].map(({ meta, op }) => (
                    <div key={meta.id} className="p-5">
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="text-[11px] font-medium text-[#57534E]">
                          {meta.group} · {meta.era}
                        </span>
                        <span className={`text-xs font-semibold ${verdictTextColor(op.verdictType)}`}>
                          {op.verdictType}
                        </span>
                      </div>
                      <h4 className="mt-1 font-serif text-2xl font-semibold text-[#1C1917]">
                        {meta.name}
                      </h4>
                      <p className="text-xs text-[#57534E]">{meta.founder}</p>
                    </div>
                  ))}
                </div>

                {[
                  {
                    label: 'Mezhep Hükmü',
                    valA: opinionA.ruling,
                    valB: opinionB.ruling,
                    isMain: true,
                  },
                  {
                    label: 'Temel Delil',
                    valA: opinionA.evidence,
                    valB: opinionB.evidence,
                    isMain: false,
                  },
                  {
                    label: 'İstinbat ve Gerekçe',
                    valA: opinionA.reasoning,
                    valB: opinionB.reasoning,
                    isMain: false,
                  },
                  {
                    label: 'Klasik Kaynak',
                    valA: opinionA.classicalSource,
                    valB: opinionB.classicalSource,
                    isItalic: true,
                  },
                  {
                    label: 'Genel Usûl Zemini',
                    valA: metaA.usulSummary,
                    valB: metaB.usulSummary,
                    isMain: false,
                  },
                ].map((row) => (
                  <div
                    key={row.label}
                    className="border-b last:border-b-0 border-[#E3DDD1]"
                  >
                    <div className="px-5 py-2 bg-[#F9F7F2] border-b border-[#EFEAE0]">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-[#78716C]">
                        {row.label}
                      </span>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#E3DDD1]">
                      {[row.valA, row.valB].map((val, idx) => (
                        <div
                          key={idx}
                          className={`p-5 leading-relaxed ${
                            row.isItalic
                              ? 'font-serif italic text-xs text-[#57534E]'
                              : row.isMain
                                ? 'text-sm text-[#1C1917]'
                                : 'text-[13px] text-[#44403C]'
                          }`}
                        >
                          {row.isItalic ? val : <GlossaryText text={val} />}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      ) : (
        /* =================================================================== */
        /* MODE 2: ALL 200 ISSUES × FOUR SUNNI SCHOOLS MATRIX                  */
        /* =================================================================== */
        <div className="space-y-6">
          {/* Matrix Controls Card */}
          <div className="bg-white border border-[#E3DDD1] rounded-md p-4 sm:p-5 space-y-4">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              {/* Sunni School Column Toggles */}
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#78716C] mb-2">
                  Tabloda Gösterilecek Mezhepler (En Az 2)
                </p>
                <div className="flex flex-wrap items-center gap-2">
                  {SUNNI_FOUR_ORDER.map((mId) => {
                    const active = matrixSchools.includes(mId);
                    return (
                      <button
                        key={mId}
                        type="button"
                        onClick={() => handleToggleMatrixSchool(mId)}
                        aria-pressed={active}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          active
                            ? 'bg-[#1C1917] text-white border-[#1C1917]'
                            : 'bg-[#F9F7F2] text-[#57534E] border-[#E3DDD1] hover:border-[#14532D]'
                        }`}
                      >
                        {active && <Check className="w-3 h-3 text-[#86EFAC]" aria-hidden="true" />}
                        <span>{MADHHAB_META[mId].name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Detail Layer Toggles */}
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#78716C] mb-2">
                  Hücre İçeriği Katmanları (Hüküm Özeti Sabit)
                </p>
                <div className="flex flex-wrap items-center gap-2">
                  {MATRIX_OPTIONAL_FIELDS.map((field) => {
                    const active = matrixFields.includes(field.key);
                    return (
                      <button
                        key={field.key}
                        type="button"
                        onClick={() => handleToggleMatrixField(field.key)}
                        aria-pressed={active}
                        className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          active
                            ? 'bg-[#14532D] text-white border-[#14532D]'
                            : 'bg-[#F9F7F2] text-[#57534E] border-[#E3DDD1] hover:border-[#14532D]'
                        }`}
                      >
                        {field.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Preset Bundles + Actions */}
            <div className="pt-3.5 border-t border-[#EFEAE0] flex flex-col lg:flex-row lg:items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-xs font-medium text-[#57534E] mr-1">Hazır Demetler:</span>
                {MATRIX_PRESET_BUNDLES.map((bundle) => (
                  <button
                    key={bundle.label}
                    type="button"
                    onClick={() => handleApplyMatrixBundle(bundle)}
                    className="px-2.5 py-1.5 text-xs font-medium bg-[#F9F7F2] text-[#44403C] border border-[#E3DDD1] hover:border-[#14532D] hover:text-[#14532D] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {bundle.label}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handleCopyMatrix}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#44403C] bg-[#F9F7F2] border border-[#D6CEBE] hover:border-[#1C1917] rounded-md whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copiedMatrix ? (
                    <Check className="w-3.5 h-3.5 text-[#14532D]" aria-hidden="true" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  )}
                  <span>{copiedMatrix ? 'Kopyalandı' : 'Matrisi Kopyala'}</span>
                </button>
                {onSaveComparisonNote && (
                  <button
                    type="button"
                    onClick={handleSaveMatrixNote}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-[#14532D] hover:bg-[#0F3F22] rounded-md whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {savedMatrix ? (
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    ) : (
                      <NotebookPen className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                    <span>{savedMatrix ? 'Deftere Kaydedildi' : 'Defterime Kaydet'}</span>
                  </button>
                )}
              </div>
            </div>

            {/* Expandable 200-Issue Picker */}
            <div className="pt-3.5 border-t border-[#EFEAE0]">
              <div className="flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setPickerExpanded((v) => !v)}
                  aria-expanded={pickerExpanded}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1C1917] hover:text-[#14532D] cursor-pointer"
                >
                  <span>
                    200 Mesele Arşivinden Mesele Seç / Çıkar (
                    <span className="font-mono tabular-nums text-[#14532D]">
                      {matrixSelectedIds.length} / 6
                    </span>{' '}
                    seçili)
                  </span>
                  {pickerExpanded ? (
                    <ChevronUp className="w-4 h-4" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="w-4 h-4" aria-hidden="true" />
                  )}
                </button>
              </div>

              {pickerExpanded && (
                <div className="mt-3 space-y-3">
                  {/* Selected Issues Bar */}
                  <div className="flex flex-wrap items-center gap-2">
                    {selectedMatrixMeseleler.map((m) => (
                      <span
                        key={m.id}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#F1EDE4] border border-[#D6CEBE] rounded-md text-xs text-[#1C1917]"
                      >
                        <span className="font-mono text-[11px] text-[#14532D] font-medium">
                          {m.code}
                        </span>
                        <span className="max-w-[200px] truncate">{m.title}</span>
                        {matrixSelectedIds.length > 1 && (
                          <button
                            type="button"
                            onClick={() => handleToggleMatrixIssue(m.id)}
                            aria-label={`${m.title} meselesini çıkar`}
                            className="text-[#78716C] hover:text-[#991B1B] cursor-pointer"
                          >
                            <X className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                        )}
                      </span>
                    ))}
                  </div>

                  {/* Filter + Search over 200 issues */}
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-2.5">
                    <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
                      {DOMAIN_FILTERS.map((domain) => {
                        const active = matrixDomain === domain;
                        return (
                          <button
                            key={domain}
                            type="button"
                            onClick={() => setMatrixDomain(domain)}
                            className={`px-2.5 py-1 text-xs font-medium rounded-md whitespace-nowrap shrink-0 cursor-pointer ${
                              active
                                ? 'bg-[#1C1917] text-white'
                                : 'bg-[#F9F7F2] text-[#57534E] border border-[#E3DDD1] hover:text-[#1C1917]'
                            }`}
                          >
                            {domain}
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
                        value={matrixQuery}
                        onChange={(e) => setMatrixQuery(e.target.value)}
                        placeholder="200 mesele içinde ara..."
                        aria-label="200 mesele içinde ara"
                        className="w-full bg-[#F9F7F2] border border-[#D6CEBE] rounded-md pl-8 pr-3 py-1.5 text-xs text-[#1C1917] placeholder:text-[#A8A29E] focus:outline-2 focus:outline-[#14532D]"
                      />
                    </div>
                  </div>

                  {/* Scrollable Compact Archive Selector */}
                  <div className="max-h-56 overflow-y-auto border border-[#E3DDD1] rounded-md divide-y divide-[#EFEAE0] bg-[#F9F7F2]/40">
                    {filteredMatrixCatalog.length === 0 ? (
                      <div className="p-6 text-center text-xs text-[#57534E]">
                        Aramanızla eşleşen mesele bulunamadı.
                      </div>
                    ) : (
                      filteredMatrixCatalog.map((m) => {
                        const checked = matrixSelectedIds.includes(m.id);
                        const atLimit = !checked && matrixSelectedIds.length >= 6;
                        return (
                          <button
                            key={m.id}
                            type="button"
                            onClick={() => handleToggleMatrixIssue(m.id)}
                            disabled={atLimit}
                            className={`w-full text-left px-3.5 py-2 flex items-center justify-between gap-3 text-xs transition-colors ${
                              checked
                                ? 'bg-[#14532D]/[0.06] text-[#1C1917]'
                                : atLimit
                                  ? 'text-[#A8A29E] cursor-not-allowed'
                                  : 'hover:bg-white text-[#44403C] cursor-pointer'
                            }`}
                          >
                            <div className="flex items-center gap-2.5 min-w-0">
                              <span className="font-mono text-[11px] tabular-nums text-[#14532D] font-medium shrink-0">
                                {m.code}
                              </span>
                              <span className="font-medium truncate">{m.title}</span>
                              <span className="hidden sm:inline text-[11px] text-[#78716C] shrink-0">
                                · {m.domain}
                              </span>
                            </div>
                            <span className="shrink-0">
                              {checked ? (
                                <Check className="w-3.5 h-3.5 text-[#14532D]" aria-hidden="true" />
                              ) : (
                                <Plus className="w-3.5 h-3.5 text-[#78716C]" aria-hidden="true" />
                              )}
                            </span>
                          </button>
                        );
                      })
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Multi-Issue × Four Sunni Schools Table */}
          <div className="bg-white border border-[#E3DDD1] rounded-md overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[780px]">
                <thead>
                  <tr className="bg-[#F1EDE4]/80 border-b border-[#D6CEBE]">
                    <th
                      scope="col"
                      className="sticky left-0 z-10 bg-[#F1EDE4] w-56 px-4 py-3.5 text-xs font-semibold text-[#1C1917] border-r border-[#E3DDD1] align-bottom"
                    >
                      Seçili Mesele ({selectedMatrixMeseleler.length})
                    </th>
                    {matrixSchools.map((mId) => (
                      <th
                        key={mId}
                        scope="col"
                        className="px-4 py-3.5 border-r last:border-r-0 border-[#E3DDD1] align-top min-w-[230px]"
                      >
                        <span className="font-serif text-lg font-semibold text-[#1C1917] block">
                          {MADHHAB_META[mId].name}
                        </span>
                        <span className="text-[11px] font-normal text-[#57534E]">
                          {MADHHAB_META[mId].founder}
                        </span>
                      </th>
                    ))}
                  </tr>
                </thead>

                <tbody className="divide-y divide-[#E3DDD1]">
                  {selectedMatrixMeseleler.map((m) => {
                    const rowSummary = summarizeFourSchoolRow(m);
                    return (
                    <tr key={m.id} className="align-top hover:bg-[#F9F7F2]/40">
                      <th
                        scope="row"
                        className="sticky left-0 z-10 bg-white px-4 py-4 border-r border-[#E3DDD1] font-normal"
                      >
                        <div className="flex items-center gap-1.5 text-[11px] text-[#57534E]">
                          <span className="font-mono tabular-nums font-medium text-[#14532D]">
                            {m.code}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{m.domain}</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => onOpenMesele(m)}
                          className="mt-1 text-left font-serif text-base font-semibold text-[#1C1917] hover:text-[#14532D] leading-snug cursor-pointer"
                        >
                          {m.title}
                        </button>
                        <p className="mt-1 text-[11px] font-medium text-[#1E3A5F]">
                          {rowSummary.statusLabel}
                        </p>
                        <div className="mt-2 pt-2 border-t border-[#EFEAE0] space-y-1 text-[11px] leading-relaxed">
                          <p className="text-[#14532D]">
                            <span className="font-semibold">Benzerlik: </span>
                            <span className="text-[#44403C]">{rowSummary.agreementSummary}</span>
                          </p>
                          <p className="text-[#9A3412]">
                            <span className="font-semibold">Ayrışma: </span>
                            <span className="text-[#57534E]">{rowSummary.divergenceSummary}</span>
                          </p>
                        </div>
                        <div className="mt-3 flex flex-wrap items-center gap-2.5 text-[11px]">
                          <button
                            type="button"
                            onClick={() => onOpenMesele(m)}
                            className="inline-flex items-center gap-1 font-semibold text-[#14532D] hover:text-[#0F3F22] cursor-pointer"
                          >
                            <span>Detay</span>
                            <ArrowRight className="w-3 h-3" aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            onClick={() => onOpenMeseleInIstisare(m)}
                            className="inline-flex items-center gap-1 font-medium text-[#1E3A5F] hover:text-[#14532D] cursor-pointer"
                          >
                            <Scale className="w-3 h-3" aria-hidden="true" />
                            <span>İstişare</span>
                          </button>
                        </div>
                      </th>

                      {matrixSchools.map((mId) => {
                        const op = m.opinions[mId];
                        return (
                          <td
                            key={mId}
                            className="px-4 py-4 border-r last:border-r-0 border-[#E3DDD1] text-xs space-y-2.5"
                          >
                            <p className="text-[13px] font-medium text-[#1C1917] leading-snug">
                              {op.rulingSummary}
                            </p>

                            {matrixFields.includes('detailedRuling') && (
                              <p className="text-[#44403C] leading-relaxed">
                                <GlossaryText text={op.detailedRuling} />
                              </p>
                            )}

                            {matrixFields.includes('evidence') && (
                              <p className="text-[#44403C] leading-relaxed">
                                <span className="font-semibold text-[#1C1917]">Delil: </span>
                                <GlossaryText text={op.evidence} />
                              </p>
                            )}

                            {matrixFields.includes('reasoning') && (
                              <p className="text-[#57534E] leading-relaxed">
                                <span className="font-semibold text-[#1C1917]">Gerekçe: </span>
                                <GlossaryText text={op.reasoning} />
                              </p>
                            )}

                            {matrixFields.includes('classicalSource') && (
                              <p className="font-serif italic text-[11px] text-[#78716C] pt-1 border-t border-[#EFEAE0]">
                                {op.classicalSource}
                              </p>
                            )}
                          </td>
                        );
                      })}
                    </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
