import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookmarkPlus,
  Check,
  Copy,
  RotateCcw,
} from 'lucide-react';
import {
  DIGITAL_CASE_PROFILES,
  DIGITAL_FIQH_STEPS,
  type DigitalCaseId,
} from '../data/digitalFiqhMethodology';
import { MECELLE_KAIDELERI, USUL_SOURCES } from '../data/usulAndKaideler';
import { GlossaryText } from './GlossaryText';

const DIGITAL_CHECKLIST_KEY = 'mizan_digital_fiqh_checklist_v1';
const DIGITAL_TOPIC_KEY = 'mizan_digital_fiqh_topic_v1';

interface DigitalFiqhMethodologyProps {
  onSelectUsulSource?: (sourceId: string) => void;
  onOpenKaide?: (kaideId: string) => void;
  onSaveOutlineToDefterim?: (title: string, content: string) => void;
}

function loadCheckedIds(): string[] {
  try {
    const raw = window.localStorage.getItem(DIGITAL_CHECKLIST_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function loadCustomTopic(): string {
  try {
    return window.localStorage.getItem(DIGITAL_TOPIC_KEY) ?? '';
  } catch {
    return '';
  }
}

export function DigitalFiqhMethodology({
  onSelectUsulSource,
  onOpenKaide,
  onSaveOutlineToDefterim,
}: DigitalFiqhMethodologyProps) {
  const [activeStepIdx, setActiveStepIdx] = useState(0);
  const [selectedCaseId, setSelectedCaseId] = useState<DigitalCaseId>('yapay-zeka');
  const [checkedIds, setCheckedIds] = useState<string[]>(loadCheckedIds);
  const [customTopic, setCustomTopic] = useState<string>(loadCustomTopic);
  const [copied, setCopied] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(DIGITAL_CHECKLIST_KEY, JSON.stringify(checkedIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [checkedIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(DIGITAL_TOPIC_KEY, customTopic);
    } catch {
      // Ignore storage quota errors
    }
  }, [customTopic]);

  const activeStep = DIGITAL_FIQH_STEPS[activeStepIdx] ?? DIGITAL_FIQH_STEPS[0];
  const activeCase =
    DIGITAL_CASE_PROFILES.find((c) => c.id === selectedCaseId) ??
    DIGITAL_CASE_PROFILES[0];

  const totalCheckItems = useMemo(
    () =>
      DIGITAL_FIQH_STEPS.reduce((sum, s) => sum + s.diagnosticChecklist.length, 0),
    [],
  );

  const completedCheckCount = checkedIds.length;

  const toggleCheckItem = (id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const linkedUsul = useMemo(
    () => USUL_SOURCES.filter((u) => activeStep.linkedUsulIds.includes(u.id)),
    [activeStep],
  );

  const linkedKaideler = useMemo(
    () => MECELLE_KAIDELERI.filter((k) => activeStep.linkedKaideIds.includes(k.id)),
    [activeStep],
  );

  const buildAnalysisReport = () => {
    const subject = customTopic.trim() || activeCase.title;
    const lines: string[] = [
      `5 Adımlık Dijital Fıkıh Analiz Raporu — ${subject}`,
      `Örnek Vaka Referansı: ${activeCase.title}`,
      `Tamamlanan Kontrol Maddesi: ${completedCheckCount}/${totalCheckItems}`,
      '',
    ];

    for (const step of DIGITAL_FIQH_STEPS) {
      const doneInStep = step.diagnosticChecklist.filter((c) =>
        checkedIds.includes(c.id),
      ).length;
      const app = step.caseApplications[selectedCaseId];
      lines.push(
        `ADIM ${step.stepNumber} · ${step.title} (${doneInStep}/${step.diagnosticChecklist.length})`,
      );
      lines.push(`  Usûlî Temel: ${step.usulBasis}`);
      lines.push(`  Vaka Analizi (${activeCase.label}): ${app.analysis}`);
      lines.push(`  Sonuç İşareti: ${app.verdictSignal}`);
      lines.push('');
    }

    lines.push(`Nihai Şartlı Hüküm Çerçevesi (${activeCase.label}):`);
    lines.push(activeCase.conditionalVerdict);
    return lines.join('\n');
  };

  const handleCopyReport = async () => {
    try {
      await navigator.clipboard.writeText(buildAnalysisReport());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSaveReport = () => {
    if (!onSaveOutlineToDefterim) return;
    const subject = customTopic.trim() || activeCase.title;
    onSaveOutlineToDefterim(
      `Dijital Fıkıh 5 Adımlık Analiz: ${subject}`,
      buildAnalysisReport(),
    );
    setSaved(true);
    setTimeout(() => setSaved(false), 2400);
  };

  const activeCaseApp = activeStep.caseApplications[selectedCaseId];

  return (
    <div className="space-y-12">
      {/* Intro & Case Study / Custom Topic Control Band */}
      <section className="space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
          <div className="max-w-3xl">
            <p className="text-xs font-medium text-[#57534E] mb-2">
              Dijital Nevâzil Metodolojisi · 5 Adımlık Usûl-i Fıkıh Analiz Modeli ·{' '}
              <span className="font-mono text-[#14532D] tabular-nums">
                {completedCheckCount}/{totalCheckItems} kontrol
              </span>
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1C1917] leading-tight">
              Dijital Çağda Güncel Fıkhî Meselelerin 5 Adımlık Analizi
            </h2>
            <p className="mt-2.5 text-sm sm:text-[15.5px] text-[#44403C] leading-relaxed">
              Yapay zekâ, kripto paralar ve akıllı sözleşmeler gibi klasik fıkıh literatüründe
              doğrudan yer almayan yeni (nâzile) olguları teknik tasavvurdan kolektif şartlı
              hükme ulaştıran sistematik usûl çerçevesi.
            </p>
          </div>

          {/* Live Case Switcher */}
          <div className="space-y-1.5 shrink-0">
            <span className="block text-[11px] font-medium text-[#78716C]">
              Örnek Dijital Vaka Seçimi
            </span>
            <div
              role="tablist"
              aria-label="Dijital fıkıh örnek vakası"
              className="inline-flex items-center p-1 bg-[#F1EDE4] border border-[#E3DDD1] rounded-md overflow-x-auto max-w-full"
            >
              {DIGITAL_CASE_PROFILES.map((c) => {
                const active = selectedCaseId === c.id;
                return (
                  <button
                    key={c.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCaseId(c.id)}
                    className={`px-3.5 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-white text-[#14532D] shadow-xs font-semibold'
                        : 'text-[#57534E] hover:text-[#1C1917]'
                    }`}
                  >
                    {c.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Interactive 5-Step Horizontal Pipeline */}
        <nav
          aria-label="5 adımlık dijital fıkıh analiz akışı"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 bg-white border border-[#D6CEBE] rounded-md divide-y sm:divide-y-0 sm:divide-x divide-[#E3DDD1] overflow-hidden"
        >
          {DIGITAL_FIQH_STEPS.map((step, idx) => {
            const isActive = idx === activeStepIdx;
            const doneCount = step.diagnosticChecklist.filter((c) =>
              checkedIds.includes(c.id),
            ).length;
            const isComplete = doneCount === step.diagnosticChecklist.length;

            return (
              <button
                key={step.id}
                type="button"
                aria-current={isActive ? 'step' : undefined}
                onClick={() => setActiveStepIdx(idx)}
                className={`text-left p-4 sm:p-5 transition-colors cursor-pointer flex flex-col justify-between gap-2 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#14532D] ${
                  isActive
                    ? 'bg-[#14532D]/[0.06]'
                    : 'bg-white hover:bg-[#FAF8F3]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-[11px] font-mono tabular-nums mb-1.5">
                    <span
                      className={
                        isActive
                          ? 'text-[#14532D] font-semibold'
                          : 'text-[#78716C] font-medium'
                      }
                    >
                      ADIM {step.stepNumber}
                    </span>
                    <span
                      className={
                        isComplete
                          ? 'text-[#14532D] font-semibold'
                          : 'text-[#78716C]'
                      }
                    >
                      {doneCount}/{step.diagnosticChecklist.length}
                    </span>
                  </div>
                  <span
                    className={`block font-serif text-[17px] font-semibold leading-snug ${
                      isActive ? 'text-[#14532D]' : 'text-[#1C1917]'
                    }`}
                  >
                    {step.shortTitle}
                  </span>
                </div>
                <span className="block text-[11px] text-[#78716C] leading-snug line-clamp-2">
                  {step.usulBasis}
                </span>
              </button>
            );
          })}
        </nav>
      </section>

      {/* Active Step Study Folio */}
      <section
        aria-label={`Adım ${activeStep.stepNumber} inceleme alanı`}
        className="bg-white border border-[#E3DDD1] rounded-md p-6 sm:p-8 space-y-8"
      >
        {/* Step Header */}
        <div className="pb-6 border-b border-[#E3DDD1] flex flex-col lg:flex-row lg:items-start justify-between gap-4">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#57534E] mb-2">
              <span className="font-mono font-medium text-[#14532D] tabular-nums">
                Adım {activeStep.stepNumber} / 05
              </span>
              <span aria-hidden="true">·</span>
              <span>{activeStep.usulBasis}</span>
            </div>
            <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917] leading-tight">
              {activeStep.stepNumber}. {activeStep.title}
            </h3>
            <p
              dir="rtl"
              lang="ar"
              className="mt-1.5 font-serif text-lg sm:text-xl text-[#78716C] text-left"
            >
              {activeStep.arabicTitle}
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              disabled={activeStepIdx === 0}
              onClick={() => setActiveStepIdx((i) => Math.max(0, i - 1))}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#1C1917] bg-[#FAF8F3] border border-[#D6CEBE] hover:border-[#14532D] disabled:opacity-40 disabled:cursor-not-allowed rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Önceki</span>
            </button>
            <button
              type="button"
              disabled={activeStepIdx === DIGITAL_FIQH_STEPS.length - 1}
              onClick={() =>
                setActiveStepIdx((i) =>
                  Math.min(DIGITAL_FIQH_STEPS.length - 1, i + 1),
                )
              }
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-white bg-[#14532D] hover:bg-[#0F3F22] disabled:opacity-40 disabled:cursor-not-allowed rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>Sonraki Adım</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* 2-Column Balanced Folio Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left 7 Cols: Principle, Maxim & Interactive Diagnostic Checklist */}
          <div className="lg:col-span-7 space-y-7">
            <p className="text-[15.5px] text-[#292524] leading-[1.8]">
              <GlossaryText text={activeStep.summary} />
            </p>

            {/* Classical Maxim Pull Quote (Hairline top/bottom, zero thick left bar) */}
            <blockquote className="py-5 border-y border-[#D6CEBE]">
              <p className="font-serif italic text-xl text-[#1C1917] leading-snug">
                “<GlossaryText text={activeStep.classicalMaxim.text} />”
              </p>
              <footer className="mt-2 font-mono text-[11px] text-[#57534E]">
                — {activeStep.classicalMaxim.source}
              </footer>
            </blockquote>

            {/* Interactive Diagnostic Checklist */}
            <div className="space-y-3">
              <div className="flex items-baseline justify-between gap-2">
                <h4 className="font-serif text-xl font-semibold text-[#1C1917]">
                  Araştırmacı Kontrol Soruları
                </h4>
                <span className="text-xs text-[#78716C]">
                  Kendi meseleniz için işaretleyin
                </span>
              </div>

              <ul className="divide-y divide-[#EFEAE0] border-y border-[#E3DDD1]">
                {activeStep.diagnosticChecklist.map((item) => {
                  const checked = checkedIds.includes(item.id);
                  return (
                    <li key={item.id} className="py-3.5">
                      <button
                        type="button"
                        role="checkbox"
                        aria-checked={checked}
                        onClick={() => toggleCheckItem(item.id)}
                        className="w-full text-left flex items-start gap-3 group cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]"
                      >
                        <span
                          aria-hidden="true"
                          className={`mt-0.5 w-4 h-4 rounded border flex items-center justify-center shrink-0 transition-colors ${
                            checked
                              ? 'bg-[#14532D] border-[#14532D] text-white'
                              : 'bg-white border-[#C4B9A5] group-hover:border-[#14532D]'
                          }`}
                        >
                          {checked && <Check className="w-3 h-3" />}
                        </span>
                        <span className="min-w-0">
                          <span
                            className={`block text-sm font-semibold leading-snug ${
                              checked
                                ? 'text-[#14532D]'
                                : 'text-[#1C1917] group-hover:text-[#14532D]'
                            }`}
                          >
                            {item.label}
                          </span>
                          <span className="mt-1 block text-xs text-[#57534E] leading-relaxed">
                            <GlossaryText text={item.guidance} />
                          </span>
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          {/* Right 5 Cols: Live Digital Case Study Application + Pitfalls + Links */}
          <div className="lg:col-span-5 space-y-6">
            {/* Case Application Panel */}
            <div className="p-5 bg-[#FAF8F3] border border-[#E3DDD1] rounded-md space-y-3">
              <div className="flex items-baseline justify-between gap-2 pb-2.5 border-b border-[#E8E2D6]">
                <span className="text-xs font-semibold text-[#1E3A5F]">
                  Vaka Uygulaması · {activeCase.label}
                </span>
                <span className="font-mono text-[11px] text-[#78716C] tabular-nums">
                  Adım {activeStep.stepNumber}
                </span>
              </div>

              <p className="text-sm text-[#292524] leading-[1.72]">
                <GlossaryText text={activeCaseApp.analysis} />
              </p>

              <p className="pt-2.5 border-t border-[#E8E2D6] text-xs font-semibold text-[#14532D] leading-relaxed">
                {activeCaseApp.verdictSignal}
              </p>
            </div>

            {/* Methodological Pitfalls */}
            <div className="p-5 bg-white border border-[#E3DDD1] rounded-md space-y-2.5">
              <h4 className="text-xs font-semibold text-[#9A3412]">
                Kaçınılması Gereken Metodolojik Hatalar
              </h4>
              <ul className="space-y-2 text-xs text-[#44403C] leading-relaxed list-disc pl-4">
                {activeStep.methodologicalPitfalls.map((pitfall) => (
                  <li key={pitfall}>{pitfall}</li>
                ))}
              </ul>
            </div>

            {/* Direct Usûl & Kaide Cross-Links */}
            <div className="pt-2 space-y-3">
              <h4 className="text-xs font-semibold text-[#57534E]">
                Bu Adımın Dayandığı Usûl Delilleri ve Kaideler
              </h4>

              <div className="divide-y divide-[#EFEAE0] border-y border-[#EFEAE0]">
                {linkedUsul.map((src) => (
                  <button
                    key={src.id}
                    type="button"
                    onClick={() => onSelectUsulSource?.(src.id)}
                    className="w-full py-2.5 flex items-center justify-between gap-2 text-left group cursor-pointer"
                  >
                    <span className="text-xs font-medium text-[#1C1917] group-hover:text-[#14532D] transition-colors">
                      <span className="font-mono text-[11px] text-[#14532D] mr-2 tabular-nums">
                        Usûl {src.order}
                      </span>
                      {src.name}
                    </span>
                    <ArrowUpRight
                      className="w-3.5 h-3.5 text-[#78716C] group-hover:text-[#14532D] shrink-0"
                      aria-hidden="true"
                    />
                  </button>
                ))}

                {linkedKaideler.map((kaide) => (
                  <button
                    key={kaide.id}
                    type="button"
                    onClick={() => onOpenKaide?.(kaide.id)}
                    className="w-full py-2.5 flex items-start justify-between gap-2 text-left group cursor-pointer"
                  >
                    <span className="text-xs text-[#1C1917] group-hover:text-[#14532D] transition-colors leading-snug">
                      <span className="font-mono text-[11px] text-[#1E3A5F] mr-2 tabular-nums">
                        Mecelle md. {kaide.articleNumber}
                      </span>
                      {kaide.turkishText}
                    </span>
                    <ArrowUpRight
                      className="w-3.5 h-3.5 text-[#78716C] group-hover:text-[#14532D] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5-Step Summary Matrix + Custom Research Report Export */}
      <section className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917]">
              5 Adımlık Özet Analiz Matrisi · {activeCase.label}
            </h3>
            <p className="mt-1 text-sm text-[#57534E]">
              {activeCase.coreQuestion}
            </p>
          </div>
        </div>

        <div className="bg-white border border-[#E3DDD1] rounded-md overflow-x-auto">
          <table className="w-full min-w-[760px] border-collapse text-left">
            <thead>
              <tr className="bg-[#FAF8F3] border-b border-[#D6CEBE] text-xs font-semibold text-[#57534E]">
                <th scope="col" className="px-4 py-3.5 w-[90px]">
                  Adım
                </th>
                <th scope="col" className="px-4 py-3.5 w-[220px]">
                  Metodolojik Aşama
                </th>
                <th scope="col" className="px-4 py-3.5 w-[230px]">
                  Usûlî İlke
                </th>
                <th scope="col" className="px-4 py-3.5">
                  {activeCase.label} Uygulama Özeti
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EFEAE0]">
              {DIGITAL_FIQH_STEPS.map((step, idx) => {
                const isSelected = idx === activeStepIdx;
                return (
                  <tr
                    key={step.id}
                    onClick={() => setActiveStepIdx(idx)}
                    className={`cursor-pointer transition-colors ${
                      isSelected ? 'bg-[#14532D]/[0.04]' : 'hover:bg-[#FAF8F3]/70'
                    }`}
                  >
                    <td className="px-4 py-3.5 align-top font-mono text-xs font-semibold text-[#14532D] tabular-nums">
                      {step.stepNumber}
                    </td>
                    <td className="px-4 py-3.5 align-top">
                      <span className="block font-serif text-base font-semibold text-[#1C1917]">
                        {step.shortTitle}
                      </span>
                      <span
                        dir="rtl"
                        lang="ar"
                        className="block font-serif text-xs text-[#78716C] mt-0.5 text-left"
                      >
                        {step.arabicTitle}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 align-top text-xs text-[#44403C] leading-relaxed">
                      {step.usulBasis}
                    </td>
                    <td className="px-4 py-3.5 align-top text-xs text-[#292524] leading-relaxed">
                      {step.caseApplications[selectedCaseId].verdictSignal}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          {/* Conditional Verdict Footer */}
          <div className="px-5 py-4 bg-[#FAF8F3] border-t border-[#D6CEBE]">
            <span className="block text-xs font-semibold text-[#14532D] mb-1">
              Nihai Şartlı Hüküm Çerçevesi ({activeCase.title})
            </span>
            <p className="text-sm text-[#292524] leading-relaxed">
              <GlossaryText text={activeCase.conditionalVerdict} />
            </p>
          </div>
        </div>

        {/* Custom Topic Analysis Export Strip */}
        <div className="bg-white border border-[#E3DDD1] rounded-md p-5 sm:p-6 flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="flex-1 min-w-0">
            <label
              htmlFor="digital-fiqh-custom-topic"
              className="block text-xs font-semibold text-[#1C1917] mb-1.5"
            >
              Kendi Dijital Fıkıh Araştırma Başlığınız (İsteğe Bağlı)
            </label>
            <input
              id="digital-fiqh-custom-topic"
              type="text"
              value={customTopic}
              onChange={(e) => setCustomTopic(e.target.value)}
              placeholder="Örn: Yapay zekâ destekli fetva asistanları veya kripto staking gelirleri..."
              className="w-full bg-[#FAF8F3] border border-[#D6CEBE] rounded-md px-3.5 py-2 text-sm text-[#1C1917] placeholder:text-[#A8A29E] focus:outline-2 focus:outline-[#14532D]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {completedCheckCount > 0 && (
              <button
                type="button"
                onClick={() => setCheckedIds([])}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#57534E] hover:text-[#1C1917] rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Kontrolleri Sıfırla</span>
              </button>
            )}

            <button
              type="button"
              onClick={handleCopyReport}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#1C1917] bg-white border border-[#D6CEBE] hover:border-[#14532D] hover:text-[#14532D] rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#14532D]" aria-hidden="true" />
                  <span>Kopyalandı</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Analiz Raporunu Kopyala</span>
                </>
              )}
            </button>

            {onSaveOutlineToDefterim && (
              <button
                type="button"
                onClick={handleSaveReport}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-white bg-[#14532D] hover:bg-[#0F3F22] rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                {saved ? (
                  <>
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Deftere Aktarıldı</span>
                  </>
                ) : (
                  <>
                    <BookmarkPlus className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Defterime Aktar</span>
                  </>
                )}
              </button>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
