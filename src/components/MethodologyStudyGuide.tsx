import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookmarkPlus,
  Check,
  Copy,
  GitBranch,
  RotateCcw,
  Search,
} from 'lucide-react';
import {
  METHODOLOGY_WORKFLOW_STAGES,
  RESEARCH_CASE_STUDIES,
  USUL_METHODOLOGY_PRINCIPLES,
} from '../data/methodologyGuide';
import type { ResearchCaseId, UsulPrincipleGroup } from '../types/fiqh';
import { GlossaryText } from './GlossaryText';
import { MethodologyWorkflowDiagram } from './MethodologyWorkflowDiagram';

const CHECKLIST_STORAGE_KEY = 'mizan_methodology_checklist_v1';
const TOPIC_STORAGE_KEY = 'mizan_methodology_topic_v1';

const PRINCIPLE_GROUPS: ('Tümü' | UsulPrincipleGroup)[] = [
  'Tümü',
  'Lafzî Delâlet ve Yorum',
  'Teâruz ve Tercih',
  'Ta’lîl, Kıyas ve Makâsıd',
  'Akademik Etik ve Kaynak Kritiği',
];

interface MethodologyStudyGuideProps {
  onSaveOutlineToDefterim?: (title: string, content: string) => void;
}

function loadCheckedIds(): string[] {
  try {
    const raw = window.localStorage.getItem(CHECKLIST_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function loadSavedTopic(): string {
  try {
    return window.localStorage.getItem(TOPIC_STORAGE_KEY) ?? '';
  } catch {
    return '';
  }
}

export function MethodologyStudyGuide({
  onSaveOutlineToDefterim,
}: MethodologyStudyGuideProps) {
  const [activeStageId, setActiveStageId] = useState<string>(METHODOLOGY_WORKFLOW_STAGES[0].id);
  const [selectedCaseId, setSelectedCaseId] = useState<ResearchCaseId>('elektronik-akit');
  const [checkedItemIds, setCheckedItemIds] = useState<string[]>(loadCheckedIds);
  const [researchTopic, setResearchTopic] = useState<string>(loadSavedTopic);
  const [principleGroup, setPrincipleGroup] = useState<'Tümü' | UsulPrincipleGroup>('Tümü');
  const [principleQuery, setPrincipleQuery] = useState('');
  const [copiedOutline, setCopiedOutline] = useState(false);
  const [savedToDefterim, setSavedToDefterim] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(CHECKLIST_STORAGE_KEY, JSON.stringify(checkedItemIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [checkedItemIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(TOPIC_STORAGE_KEY, researchTopic);
    } catch {
      // Ignore storage quota errors
    }
  }, [researchTopic]);

  const activeStageIndex = useMemo(() => {
    const idx = METHODOLOGY_WORKFLOW_STAGES.findIndex((s) => s.id === activeStageId);
    return idx >= 0 ? idx : 0;
  }, [activeStageId]);

  const activeStage = METHODOLOGY_WORKFLOW_STAGES[activeStageIndex];
  const activeCase =
    RESEARCH_CASE_STUDIES.find((c) => c.id === selectedCaseId) ?? RESEARCH_CASE_STUDIES[0];

  const checkedSet = useMemo(() => new Set(checkedItemIds), [checkedItemIds]);

  const completedStageIds = useMemo(() => {
    const done = new Set<string>();
    for (const stage of METHODOLOGY_WORKFLOW_STAGES) {
      if (stage.checklistItems.every((item) => checkedSet.has(item.id))) {
        done.add(stage.id);
      }
    }
    return done;
  }, [checkedSet]);

  const totalChecklistCount = useMemo(
    () => METHODOLOGY_WORKFLOW_STAGES.reduce((sum, s) => sum + s.checklistItems.length, 0),
    [],
  );

  const filteredPrinciples = useMemo(() => {
    const q = principleQuery.trim().toLocaleLowerCase('tr');
    return USUL_METHODOLOGY_PRINCIPLES.filter((p) => {
      if (principleGroup !== 'Tümü' && p.group !== principleGroup) return false;
      if (!q) return true;
      return (
        p.title.toLocaleLowerCase('tr').includes(q) ||
        p.definition.toLocaleLowerCase('tr').includes(q) ||
        p.applicationRule.toLocaleLowerCase('tr').includes(q) ||
        p.example.toLocaleLowerCase('tr').includes(q) ||
        p.code.toLocaleLowerCase('tr').includes(q)
      );
    });
  }, [principleGroup, principleQuery]);

  const toggleChecklistItem = (id: string) => {
    setCheckedItemIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const toggleAllInActiveStage = () => {
    const stageItemIds = activeStage.checklistItems.map((i) => i.id);
    const allChecked = stageItemIds.every((id) => checkedSet.has(id));
    setCheckedItemIds((prev) => {
      if (allChecked) {
        return prev.filter((id) => !stageItemIds.includes(id));
      }
      return Array.from(new Set([...prev, ...stageItemIds]));
    });
  };

  const buildResearchOutlineText = () => {
    const title = researchTopic.trim() || 'Fıkıh Araştırması Çalışma Planı';
    const lines: string[] = [
      `ARAŞTIRMA KONUSU: ${title}`,
      `İLERLEME: ${completedStageIds.size}/${METHODOLOGY_WORKFLOW_STAGES.length} aşama · ${checkedItemIds.length}/${totalChecklistCount} kontrol adımı`,
      '',
    ];

    for (const stage of METHODOLOGY_WORKFLOW_STAGES) {
      const doneCount = stage.checklistItems.filter((i) => checkedSet.has(i.id)).length;
      lines.push(
        `${stage.stepNumber}. ${stage.title} (${doneCount}/${stage.checklistItems.length})`,
      );
      for (const item of stage.checklistItems) {
        const mark = checkedSet.has(item.id) ? '[x]' : '[ ]';
        lines.push(`   ${mark} ${item.label}`);
      }
    }
    return lines.join('\n');
  };

  const handleCopyOutline = async () => {
    try {
      await navigator.clipboard.writeText(buildResearchOutlineText());
      setCopiedOutline(true);
      window.setTimeout(() => setCopiedOutline(false), 2000);
    } catch {
      setCopiedOutline(false);
    }
  };

  const handleSaveToDefterim = () => {
    if (!onSaveOutlineToDefterim) return;
    const topicTitle = researchTopic.trim()
      ? `Metodoloji Planı: ${researchTopic.trim()}`
      : 'İslam Fıkhı 8 Aşamalı Araştırma Planı';
    onSaveOutlineToDefterim(topicTitle, buildResearchOutlineText());
    setSavedToDefterim(true);
    window.setTimeout(() => setSavedToDefterim(false), 2400);
  };

  const activeStageAllChecked = activeStage.checklistItems.every((i) => checkedSet.has(i.id));

  return (
    <div className="space-y-16">
      {/* Section 01: Interactive 8-Stage Workflow Flowchart + Stage Deep-Dive */}
      <section className="space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div>
            <h2 className="font-serif text-3xl font-semibold text-[#1C1917]">
              01. Konunun İncelenmesinden Hüküm Aşamasına İş Akış Şeması
            </h2>
            <p className="text-sm text-[#57534E] mt-1 max-w-3xl">
              Bir fıkıh meselesinin vakıa tasavvurundan başlayarak icmâ denetimi, nass tahrici,
              delâlet yorumu, kıyas/makâsıd kontrolü ve akademik hüküm inşasına kadar izlenmesi
              gereken 8 aşamalı istinbat akışı.
            </p>
          </div>
          <p className="font-mono text-xs text-[#57534E] tabular-nums shrink-0">
            {completedStageIds.size} / {METHODOLOGY_WORKFLOW_STAGES.length} aşama ·{' '}
            {checkedItemIds.length} / {totalChecklistCount} adım tamamlandı
          </p>
        </div>

        {/* Visual Interactive Diagram */}
        <MethodologyWorkflowDiagram
          stages={METHODOLOGY_WORKFLOW_STAGES}
          activeStageId={activeStage.id}
          completedStageIds={completedStageIds}
          onSelectStage={setActiveStageId}
        />

        {/* Selected Stage Detailed Reading Sheet */}
        <div className="bg-white border border-[#E3DDD1] rounded-md p-6 sm:p-8 space-y-6">
          {/* Stage Header */}
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-3 pb-5 border-b border-[#EFEAE0]">
            <div>
              <p className="text-xs text-[#57534E] mb-1.5">
                <span className="font-mono font-semibold text-[#14532D] mr-2 tabular-nums">
                  Aşama {activeStage.stepNumber} / 08
                </span>
                <span aria-hidden="true">·</span>
                <span className="ml-2">{activeStage.phase}</span>
              </p>
              <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917] leading-snug">
                {activeStage.title}
              </h3>
            </div>
            <span dir="rtl" lang="ar" className="font-serif text-xl sm:text-2xl text-[#57534E]">
              {activeStage.arabicTitle}
            </span>
          </div>

          {/* Editorial Classical Maxim Pull Quote (hairlines only, no left accent border) */}
          <blockquote className="py-4 border-y border-[#EFEAE0] bg-[#FAF8F3] px-5 rounded-md">
            <p dir="rtl" lang="ar" className="font-serif text-lg text-[#14532D] text-right">
              “{activeStage.classicalMaxim.text}”
            </p>
            <p className="mt-1.5 font-serif italic text-base sm:text-lg text-[#1C1917]">
              “{activeStage.classicalMaxim.meaning}”
            </p>
            <footer className="mt-1 text-xs text-[#78716C]">
              — {activeStage.classicalMaxim.source}
            </footer>
          </blockquote>

          {/* Two-Column Deep Dive: Left = Actionable Steps & Live Case Application; Right = Gate, Principles, Pitfalls, Sources */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column (7 cols) */}
            <div className="lg:col-span-7 space-y-6">
              <p className="text-[15px] text-[#292524] leading-[1.78]">
                <GlossaryText text={activeStage.summary} />
              </p>

              {/* Interactive Checklist for Current Stage */}
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#EFEAE0]">
                  <h4 className="font-serif text-xl font-semibold text-[#1C1917]">
                    Bu Aşamada Yapılacak İşlemler
                  </h4>
                  <button
                    type="button"
                    onClick={toggleAllInActiveStage}
                    className="text-xs font-medium text-[#14532D] hover:underline cursor-pointer whitespace-nowrap"
                  >
                    {activeStageAllChecked ? 'İşaretleri Kaldır' : 'Aşamayı Tamamla'}
                  </button>
                </div>

                <ul className="space-y-2.5">
                  {activeStage.checklistItems.map((item) => {
                    const checked = checkedSet.has(item.id);
                    return (
                      <li key={item.id}>
                        <label className="flex items-start gap-3 p-3.5 rounded-md border border-[#EFEAE0] hover:border-[#D6CEBE] bg-[#FAF8F3]/70 transition-colors cursor-pointer">
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleChecklistItem(item.id)}
                            className="mt-0.5 w-4 h-4 accent-[#14532D] rounded cursor-pointer shrink-0"
                          />
                          <span className="min-w-0">
                            <span
                              className={`block text-sm font-semibold ${
                                checked ? 'text-[#14532D] line-through' : 'text-[#1C1917]'
                              }`}
                            >
                              {item.label}
                            </span>
                            <span className="block text-xs text-[#57534E] leading-relaxed mt-1">
                              <GlossaryText text={item.detail} />
                            </span>
                          </span>
                        </label>
                      </li>
                    );
                  })}
                </ul>
              </div>

              {/* Worked Case Study Walkthrough */}
              <div className="pt-4 border-t border-[#EFEAE0] space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h4 className="font-serif text-xl font-semibold text-[#1C1917]">
                    Uygulamalı Örnek Mesele Üzerinde Takip
                  </h4>
                  <div
                    role="tablist"
                    aria-label="Örnek mesele seçimi"
                    className="inline-flex items-center p-1 bg-[#F1EDE4] border border-[#E3DDD1] rounded-md"
                  >
                    {RESEARCH_CASE_STUDIES.map((cs) => {
                      const active = cs.id === selectedCaseId;
                      return (
                        <button
                          key={cs.id}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          onClick={() => setSelectedCaseId(cs.id)}
                          className={`px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                            active
                              ? 'bg-white text-[#1C1917] shadow-xs'
                              : 'text-[#57534E] hover:text-[#1C1917]'
                          }`}
                        >
                          {cs.id === 'elektronik-akit' ? 'Elektronik Akit' : 'Organ Nakli'}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="p-4 bg-[#F9F7F2] border border-[#E3DDD1] rounded-md space-y-2.5">
                  <div className="text-xs text-[#57534E]">
                    <span className="font-semibold text-[#1C1917]">{activeCase.title}</span>
                    <span aria-hidden="true"> · </span>
                    <span>{activeCase.domain}</span>
                  </div>
                  <p className="text-sm text-[#292524] leading-relaxed">
                    <span className="font-semibold text-[#14532D]">
                      {activeStage.stepNumber}. Aşama Uygulaması:{' '}
                    </span>
                    <GlossaryText text={activeStage.caseApplications[activeCase.id].analysis} />
                  </p>
                  <p className="text-xs text-[#44403C] pt-2 border-t border-[#E3DDD1] leading-relaxed">
                    <span className="font-semibold text-[#1E3A5F]">Aşama Çıktısı: </span>
                    <GlossaryText text={activeStage.caseApplications[activeCase.id].outcome} />
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column (5 cols) */}
            <aside className="lg:col-span-5 space-y-5">
              {activeStage.decisionGate && (
                <div className="p-4 bg-[#FAF8F3] border border-[#D6CEBE] rounded-md space-y-2">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#78350F]">
                    <GitBranch className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Aşama Sonu Usûl Karar Kapısı</span>
                  </div>
                  <p className="text-sm font-medium text-[#1C1917] leading-snug">
                    {activeStage.decisionGate.question}
                  </p>
                  <div className="pt-2 border-t border-[#E3DDD1] space-y-1.5 text-xs text-[#44403C]">
                    <p>
                      <span className="font-semibold text-[#14532D]">Evet → </span>
                      {activeStage.decisionGate.yesPath}
                    </p>
                    <p>
                      <span className="font-semibold text-[#78350F]">Hayır → </span>
                      {activeStage.decisionGate.noPath}
                    </p>
                  </div>
                </div>
              )}

              <div className="pb-4 border-b border-[#EFEAE0]">
                <h4 className="text-xs font-semibold text-[#57534E] mb-2.5">
                  Bu Aşamada İşletilen Usûl İlkeleri
                </h4>
                <ul className="space-y-1.5 text-sm text-[#292524]">
                  {activeStage.usulPrinciples.map((item, i) => (
                    <li key={i} className="flex items-baseline gap-2.5">
                      <span className="font-mono text-[11px] text-[#14532D] tabular-nums">
                        0{i + 1}.
                      </span>
                      <span className="leading-relaxed">
                        <GlossaryText text={item} />
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pb-4 border-b border-[#EFEAE0]">
                <h4 className="text-xs font-semibold text-[#9A3412] mb-2.5">
                  Kaçınılması Gereken Metodolojik Hatalar
                </h4>
                <ul className="space-y-2 text-xs text-[#44403C] leading-relaxed">
                  {activeStage.pitfalls.map((pitfall, i) => (
                    <li key={i} className="flex items-baseline gap-2">
                      <span className="font-mono text-[#9A3412] shrink-0">×</span>
                      <span>
                        <GlossaryText text={pitfall} />
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-xs font-semibold text-[#57534E] mb-2">
                  Başvurulacak Temel Kaynaklar
                </h4>
                <ul className="space-y-1.5 text-xs text-[#44403C] font-serif italic leading-relaxed">
                  {activeStage.keyReferences.map((ref, i) => (
                    <li key={i}>• {ref}</li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>

          {/* Prev / Next Stage Navigation Bar */}
          <div className="pt-5 border-t border-[#EFEAE0] flex items-center justify-between gap-4">
            <button
              type="button"
              disabled={activeStageIndex === 0}
              onClick={() =>
                setActiveStageId(METHODOLOGY_WORKFLOW_STAGES[activeStageIndex - 1].id)
              }
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-[#1C1917] bg-[#F1EDE4] hover:bg-[#E5DEC9] disabled:opacity-40 disabled:cursor-not-allowed rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Önceki Aşama</span>
            </button>

            <span className="font-mono text-xs text-[#78716C] tabular-nums hidden sm:inline">
              {activeStage.stepNumber} / 08 · {activeStage.shortTitle}
            </span>

            <button
              type="button"
              disabled={activeStageIndex === METHODOLOGY_WORKFLOW_STAGES.length - 1}
              onClick={() =>
                setActiveStageId(METHODOLOGY_WORKFLOW_STAGES[activeStageIndex + 1].id)
              }
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-white bg-[#14532D] hover:bg-[#0F3F22] disabled:opacity-40 disabled:cursor-not-allowed rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Sonraki Aşama</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* Section 02: Interactive Research Planner & Defterim Export */}
      <section className="bg-white border border-[#E3DDD1] rounded-md p-6 sm:p-7 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-4 border-b border-[#EFEAE0]">
          <div>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917]">
              02. Kendi Araştırma Konunuz İçin Çalışma Planı
            </h2>
            <p className="text-xs sm:text-sm text-[#57534E] mt-1">
              Üzerinde çalıştığınız meseleyi girin, yukarıdaki 8 aşamada tamamladığınız adımları
              işaretleyin ve metodolojik taslağı kopyalayın veya Defterim’e kaydedin.
            </p>
          </div>

          {checkedItemIds.length > 0 && (
            <button
              type="button"
              onClick={() => setCheckedItemIds([])}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#57534E] hover:text-[#1C1917] cursor-pointer whitespace-nowrap self-start lg:self-auto"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>İlerlemeyi Sıfırla</span>
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-end">
          <div className="lg:col-span-6">
            <label
              htmlFor="methodology-topic-input"
              className="block text-xs font-medium text-[#57534E] mb-1.5"
            >
              Çalışılan Fıkıh Meselesi / Makale Başlığı
            </label>
            <input
              id="methodology-topic-input"
              type="text"
              value={researchTopic}
              onChange={(e) => setResearchTopic(e.target.value)}
              placeholder="Örn. Katılım Bankacılığında Teverruk İşlemlerinin Fıkhî Tahlili"
              className="w-full bg-[#F9F7F2] border border-[#D6CEBE] rounded-md px-3.5 py-2.5 text-sm text-[#1C1917] placeholder:text-[#A8A29E] focus:outline-2 focus:outline-[#14532D]"
            />
          </div>

          <div className="lg:col-span-6 flex flex-wrap items-center lg:justify-end gap-3">
            <button
              type="button"
              onClick={handleCopyOutline}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium text-[#1C1917] border border-[#D6CEBE] hover:bg-[#F1EDE4] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {copiedOutline ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#14532D]" aria-hidden="true" />
                  <span>Plan Kopyalandı</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Taslağı Kopyala</span>
                </>
              )}
            </button>

            {onSaveOutlineToDefterim && (
              <button
                type="button"
                onClick={handleSaveToDefterim}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium text-white bg-[#14532D] hover:bg-[#0F3F22] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {savedToDefterim ? (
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

        {/* Clean Progress Bar & 8-Stage Mini Status Strip */}
        <div className="pt-2 space-y-2.5">
          <svg
            viewBox="0 0 100 4"
            preserveAspectRatio="none"
            className="w-full h-2 rounded-full overflow-hidden block"
            role="progressbar"
            aria-label="Araştırma metodolojisi ilerleme durumu"
            aria-valuenow={checkedItemIds.length}
            aria-valuemin={0}
            aria-valuemax={totalChecklistCount}
          >
            <rect x="0" y="0" width="100" height="4" fill="#EFEAE0" />
            <rect
              x="0"
              y="0"
              width={
                totalChecklistCount > 0
                  ? Math.round((checkedItemIds.length / totalChecklistCount) * 100)
                  : 0
              }
              height="4"
              fill="#14532D"
            />
          </svg>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2">
            {METHODOLOGY_WORKFLOW_STAGES.map((stage) => {
              const doneCount = stage.checklistItems.filter((i) => checkedSet.has(i.id)).length;
              const isDone = doneCount === stage.checklistItems.length;
              const isSelected = stage.id === activeStage.id;
              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => setActiveStageId(stage.id)}
                  className={`text-left px-2.5 py-2 rounded border text-[11px] transition-colors cursor-pointer ${
                    isSelected
                      ? 'border-[#14532D] bg-[#14532D]/[0.07] text-[#1C1917]'
                      : isDone
                        ? 'border-[#14532D]/35 bg-[#FAF8F3] text-[#14532D]'
                        : 'border-[#EFEAE0] bg-[#FAF8F3]/60 text-[#57534E] hover:border-[#D6CEBE]'
                  }`}
                >
                  <span className="block font-mono font-semibold tabular-nums">
                    {stage.stepNumber} · {doneCount}/{stage.checklistItems.length}
                  </span>
                  <span className="block truncate mt-0.5">{stage.shortTitle}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 03: Academic Methodology & Usul Principles Reference */}
      <section className="space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-5 border-b border-[#E3DDD1]">
          <div>
            <h2 className="font-serif text-3xl font-semibold text-[#1C1917]">
              03. Fıkıh Usûlü ve Akademik Metodoloji Prensipleri
            </h2>
            <p className="text-sm text-[#57534E] mt-1 max-w-2xl">
              Lafzî delâlet, teâruz-tercih, ta’lîl/makâsıd dengesi ve akademik kaynak kritiğinde
              esas alınan {USUL_METHODOLOGY_PRINCIPLES.length} temel çalışma prensibi.
            </p>
          </div>

          <div className="relative w-full sm:w-72 shrink-0">
            <Search
              className="w-4 h-4 text-[#78716C] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={principleQuery}
              onChange={(e) => setPrincipleQuery(e.target.value)}
              placeholder="Prensip, ıstılah veya örnek ara..."
              aria-label="Usûl prensiplerinde ara"
              className="w-full bg-white border border-[#D6CEBE] rounded-md pl-9 pr-3 py-2 text-sm text-[#1C1917] placeholder:text-[#A8A29E] focus:outline-2 focus:outline-[#14532D]"
            />
          </div>
        </div>

        {/* Category Filter Controls */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
          {PRINCIPLE_GROUPS.map((group) => {
            const active = principleGroup === group;
            return (
              <button
                key={group}
                type="button"
                onClick={() => setPrincipleGroup(group)}
                className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#1C1917] text-white'
                    : 'bg-[#F1EDE4] text-[#57534E] hover:text-[#1C1917] hover:bg-[#E7E0D2]'
                }`}
              >
                {group}
              </button>
            );
          })}
        </div>

        {/* Principles 2-Column Editorial Grid */}
        {filteredPrinciples.length === 0 ? (
          <div className="py-12 text-center bg-white border border-[#E3DDD1] rounded-md">
            <p className="font-serif text-xl text-[#1C1917]">Eşleşen metodoloji prensibi bulunamadı</p>
            <button
              type="button"
              onClick={() => {
                setPrincipleGroup('Tümü');
                setPrincipleQuery('');
              }}
              className="mt-3 text-xs font-medium text-[#14532D] hover:underline cursor-pointer"
            >
              Tüm prensipleri göster
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredPrinciples.map((principle) => (
              <article
                key={principle.id}
                className="bg-white border border-[#E3DDD1] rounded-md p-6 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2 text-xs text-[#57534E] pb-2.5 border-b border-[#EFEAE0]">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="font-mono font-semibold text-[#14532D] tabular-nums">
                        {principle.code}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="truncate">{principle.group}</span>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#1C1917] leading-snug">
                      {principle.title}
                    </h3>
                    <p dir="rtl" lang="ar" className="mt-1 font-serif text-base text-[#78716C] text-left">
                      {principle.arabic}
                    </p>
                  </div>

                  <p className="text-sm text-[#292524] leading-relaxed">
                    <GlossaryText text={principle.definition} />
                  </p>
                </div>

                <div className="pt-4 border-t border-[#EFEAE0] space-y-2.5 text-xs leading-relaxed">
                  <p className="text-[#1C1917]">
                    <span className="font-semibold text-[#14532D]">Uygulama Kuralı: </span>
                    <GlossaryText text={principle.applicationRule} />
                  </p>
                  <p className="text-[#44403C]">
                    <span className="font-semibold text-[#1C1917]">Örnek: </span>
                    <GlossaryText text={principle.example} />
                  </p>
                  {principle.madhhabNote && (
                    <p className="text-[#57534E] pt-1.5 border-t border-[#F4F0E8]">
                      <span className="font-semibold text-[#1E3A5F]">Mezhepler Arası Nüans: </span>
                      <GlossaryText text={principle.madhhabNote} />
                    </p>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
