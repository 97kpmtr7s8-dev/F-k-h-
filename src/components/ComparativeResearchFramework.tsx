import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  BookmarkPlus,
  Check,
  Copy,
  Download,
  FilePlus2,
  Printer,
  RotateCcw,
  Save,
  Trash2,
} from 'lucide-react';
import {
  buildComparativeMarkdownReport,
  COMPARATIVE_FRAMEWORK_PILLARS,
  COMPARATIVE_TOPIC_DOSSIERS,
  createBlankComparativeDraft,
  createDraftFromDossier,
  createDraftFromMesele,
  type ComparativeTemplateDraft,
  type ComparativeTopicId,
  type ContinuityStatus,
  type FrameworkPillarId,
} from '../data/comparativeResearchFramework';
import { FIQH_MESELELER } from '../data/meseleler';
import { SAHABE_PROFILES } from '../data/sahabeGorusleri';
import { MECELLE_KAIDELERI, USUL_SOURCES } from '../data/usulAndKaideler';
import type { FiqhDomain, FiqhMesele } from '../types/fiqh';
import { GlossaryText } from './GlossaryText';

const ACTIVE_DRAFT_STORAGE_KEY = 'mizan_comparative_active_draft_v1';
const SAVED_DRAFTS_STORAGE_KEY = 'mizan_comparative_saved_drafts_v1';

const DOMAIN_OPTIONS: FiqhDomain[] = [
  'İbadet',
  'Muamelat',
  'Aile Hukuku',
  'Miras Hukuku',
  'Usûl & Metodoloji',
  'Güncel Meseleler',
];

function getContinuityTone(status: ContinuityStatus): string {
  switch (status) {
    case 'Sâbit İlke':
      return 'text-[#14532D] font-semibold';
    case 'Esnek / İçtihadî':
      return 'text-[#1E3A5F] font-semibold';
    case 'Örfe Bağlı Dönüşüm':
      return 'text-[#9A3412] font-semibold';
  }
}

function readStoredJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

interface ComparativeResearchFrameworkProps {
  initialTopicId?: ComparativeTopicId | null;
  onSelectUsulSource?: (sourceId: string) => void;
  onOpenKaide?: (kaideId: string) => void;
  onOpenMesele?: (mesele: FiqhMesele) => void;
  onOpenSahabe?: (sahabeId: string) => void;
  onSaveOutlineToDefterim?: (title: string, content: string) => void;
}

export function ComparativeResearchFramework({
  initialTopicId,
  onSelectUsulSource,
  onOpenKaide,
  onOpenMesele,
  onOpenSahabe,
  onSaveOutlineToDefterim,
}: ComparativeResearchFrameworkProps) {
  const [activePillarId, setActivePillarId] = useState<FrameworkPillarId>('tasavvur');
  const [selectedTopicId, setSelectedTopicId] = useState<ComparativeTopicId>(
    initialTopicId ?? COMPARATIVE_TOPIC_DOSSIERS[0].id,
  );
  const [eraViewMode, setEraViewMode] = useState<'all' | 'focus'>('all');
  const [focusedEraIdx, setFocusedEraIdx] = useState<number>(0);

  const [draft, setDraft] = useState<ComparativeTemplateDraft>(() =>
    readStoredJson<ComparativeTemplateDraft>(
      ACTIVE_DRAFT_STORAGE_KEY,
      createDraftFromDossier(COMPARATIVE_TOPIC_DOSSIERS[0]),
    ),
  );
  const [savedDrafts, setSavedDrafts] = useState<ComparativeTemplateDraft[]>(() =>
    readStoredJson<ComparativeTemplateDraft[]>(SAVED_DRAFTS_STORAGE_KEY, []),
  );

  const [templateView, setTemplateView] = useState<'editor' | 'preview'>('editor');
  const [meselePickerQuery, setMeselePickerQuery] = useState('');
  const [selectedArchiveMeseleId, setSelectedArchiveMeseleId] = useState<string>(
    FIQH_MESELELER[0]?.id ?? '',
  );
  const [copiedReport, setCopiedReport] = useState(false);
  const [savedToDefterim, setSavedToDefterim] = useState(false);
  const [archivedFeedback, setArchivedFeedback] = useState(false);

  const studioRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!initialTopicId) return;
    if (COMPARATIVE_TOPIC_DOSSIERS.some((d) => d.id === initialTopicId)) {
      setSelectedTopicId(initialTopicId);
    }
  }, [initialTopicId]);

  useEffect(() => {
    try {
      window.localStorage.setItem(ACTIVE_DRAFT_STORAGE_KEY, JSON.stringify(draft));
    } catch {
      // Ignore storage quota errors
    }
  }, [draft]);

  useEffect(() => {
    try {
      window.localStorage.setItem(SAVED_DRAFTS_STORAGE_KEY, JSON.stringify(savedDrafts));
    } catch {
      // Ignore storage quota errors
    }
  }, [savedDrafts]);

  const activePillar =
    COMPARATIVE_FRAMEWORK_PILLARS.find((p) => p.id === activePillarId) ??
    COMPARATIVE_FRAMEWORK_PILLARS[0];

  const activeDossier =
    COMPARATIVE_TOPIC_DOSSIERS.find((d) => d.id === selectedTopicId) ??
    COMPARATIVE_TOPIC_DOSSIERS[0];

  const linkedMesele = useMemo(
    () => FIQH_MESELELER.find((m) => m.id === activeDossier.linkedMeseleId) ?? null,
    [activeDossier.linkedMeseleId],
  );

  const linkedSahabe = useMemo(
    () => SAHABE_PROFILES.find((s) => s.id === activeDossier.linkedSahabeId) ?? null,
    [activeDossier.linkedSahabeId],
  );

  const linkedKaideler = useMemo(
    () => MECELLE_KAIDELERI.filter((k) => activeDossier.linkedKaideIds.includes(k.id)),
    [activeDossier.linkedKaideIds],
  );

  const linkedUsulSources = useMemo(
    () => USUL_SOURCES.filter((u) => activeDossier.linkedUsulIds.includes(u.id)),
    [activeDossier.linkedUsulIds],
  );

  const filteredArchiveMeseleler = useMemo(() => {
    const q = meselePickerQuery.trim().toLocaleLowerCase('tr');
    if (!q) return FIQH_MESELELER.slice(0, 30);
    return FIQH_MESELELER.filter(
      (m) =>
        m.title.toLocaleLowerCase('tr').includes(q) ||
        m.code.toLocaleLowerCase('tr').includes(q) ||
        m.domain.toLocaleLowerCase('tr').includes(q),
    ).slice(0, 30);
  }, [meselePickerQuery]);

  const filledFieldCount = useMemo(() => {
    const fields = [
      draft.title,
      draft.researchQuestion,
      draft.classicalTerm,
      draft.contemporaryPhenomenon,
      draft.eraAsriSaadet,
      draft.eraTesekkul,
      draft.eraKlasikTedvin,
      draft.eraOsmanliMecelle,
      draft.eraCagdas,
      draft.compareTekyif,
      draft.compareIlletMakasid,
      draft.compareOrfKurum,
      draft.compareSabitMutegayyir,
      draft.classicalSources,
      draft.contemporaryDecisions,
      draft.synthesisAndRuling,
    ];
    return fields.filter((f) => f.trim().length > 0).length;
  }, [draft]);

  const markdownReport = useMemo(() => buildComparativeMarkdownReport(draft), [draft]);

  const updateDraftField = <K extends keyof ComparativeTemplateDraft>(
    field: K,
    value: ComparativeTemplateDraft[K],
  ) => {
    setDraft((prev) => ({
      ...prev,
      [field]: value,
      updatedAt: new Date().toLocaleDateString('tr-TR'),
    }));
  };

  const handleLoadDossierIntoStudio = (dossierId: ComparativeTopicId) => {
    const found = COMPARATIVE_TOPIC_DOSSIERS.find((d) => d.id === dossierId);
    if (!found) return;
    setDraft(createDraftFromDossier(found));
    setTemplateView('editor');
    studioRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSeedFromArchiveMesele = () => {
    const found = FIQH_MESELELER.find((m) => m.id === selectedArchiveMeseleId);
    if (!found) return;
    setDraft(createDraftFromMesele(found));
    setTemplateView('editor');
  };

  const handleStartBlank = () => {
    setDraft(createBlankComparativeDraft());
    setTemplateView('editor');
  };

  const handleArchiveDraft = () => {
    const titleSafe = draft.title.trim() || 'İsimsiz Karşılaştırmalı İnceleme';
    const entry: ComparativeTemplateDraft = {
      ...draft,
      title: titleSafe,
      id: `saved-${Date.now()}`,
      updatedAt: new Date().toLocaleDateString('tr-TR'),
    };
    setSavedDrafts((prev) => [entry, ...prev.slice(0, 11)]);
    setArchivedFeedback(true);
    setTimeout(() => setArchivedFeedback(false), 2000);
  };

  const handleDeleteSavedDraft = (id: string) => {
    setSavedDrafts((prev) => prev.filter((item) => item.id !== id));
  };

  const handleCopyMarkdown = async () => {
    try {
      await navigator.clipboard.writeText(markdownReport);
      setCopiedReport(true);
      setTimeout(() => setCopiedReport(false), 2000);
    } catch {
      // Fallback ignored if clipboard unavailable
    }
  };

  const handleDownloadMarkdown = () => {
    const slug = (draft.title || 'karsilastirmali-fikih-analizi')
      .toLocaleLowerCase('tr')
      .replace(/[^a-z0-9ğüşöçı\s-]/gi, '')
      .trim()
      .replace(/\s+/g, '-')
      .slice(0, 48);
    const blob = new Blob([markdownReport], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${slug || 'mizan-karsilastirmali-analiz'}.md`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleSaveToDefterim = () => {
    if (!onSaveOutlineToDefterim) return;
    const noteTitle = draft.title.trim()
      ? `Karşılaştırmalı Analiz: ${draft.title.trim()}`
      : 'Karşılaştırmalı Fıkıh Araştırma Şablonu';
    onSaveOutlineToDefterim(noteTitle, markdownReport);
    setSavedToDefterim(true);
    setTimeout(() => setSavedToDefterim(false), 2200);
  };

  return (
    <div className="space-y-16">
      {/* SECTION 01: 6-Pillar Comparative Research Framework */}
      <section aria-labelledby="framework-heading" className="space-y-7">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-[#E3DDD1]">
          <div>
            <p className="text-xs font-medium text-[#57534E] mb-2">
              Klasik Fıkıh Kaynakları ↔ Güncel Meseleler · 6 Aşamalı Metodoloji
            </p>
            <h2
              id="framework-heading"
              className="font-serif text-3xl sm:text-4xl font-semibold text-[#1C1917] leading-tight headline-balance"
            >
              01. Karşılaştırmalı Fıkıh Araştırma Çerçevesi
            </h2>
          </div>
          <p className="text-sm text-[#44403C] max-w-xl leading-relaxed">
            Bir fıkhî konuyu klasik kaynaklardan (Sahâbe âsârı, dört mezhep mutûn/şürûh ve Mecelle)
            alıp günümüz hukukî, iktisadî veya teknolojik yansımalarıyla mukayeseli biçimde
            incelemek için izlenen altı metodolojik katman.
          </p>
        </div>

        {/* 6-Pillar Interactive Rail */}
        <div
          role="tablist"
          aria-label="Karşılaştırmalı araştırma çerçevesi aşamaları"
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2"
        >
          {COMPARATIVE_FRAMEWORK_PILLARS.map((pillar) => {
            const active = pillar.id === activePillar.id;
            return (
              <button
                key={pillar.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActivePillarId(pillar.id)}
                className={`text-left px-3.5 py-3 rounded-md border transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#14532D] border-[#14532D] text-white'
                    : 'bg-white border-[#E3DDD1] text-[#1C1917] hover:bg-[#F1EDE4]'
                }`}
              >
                <span
                  className={`block font-mono text-[11px] tabular-nums ${
                    active ? 'text-white/75' : 'text-[#78716C]'
                  }`}
                >
                  {pillar.order}
                </span>
                <span className="mt-1 block text-xs font-semibold leading-snug">
                  {pillar.title}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Pillar Editorial Folio */}
        <article className="bg-white border border-[#E3DDD1] rounded-md p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-3 pb-5 border-b border-[#E3DDD1]">
            <div>
              <p className="text-xs text-[#57534E]">
                Aşama <span className="font-mono tabular-nums">{activePillar.order}</span>
                <span className="mx-2 text-[#D6CEBE]" aria-hidden="true">
                  ·
                </span>
                <span>{activePillar.axisLabel}</span>
              </p>
              <h3 className="mt-1.5 font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917]">
                {activePillar.title}
              </h3>
            </div>
            <p
              dir="rtl"
              lang="ar"
              className="font-arabic text-xl text-[#14532D] shrink-0"
            >
              {activePillar.arabicTitle}
            </p>
          </div>

          <p className="text-[15px] text-[#292524] leading-[1.75] max-w-3xl">
            <GlossaryText text={activePillar.summary} />
          </p>

          <div className="py-4 border-y border-[#E3DDD1]">
            <p className="text-xs font-medium text-[#78716C] mb-1">Merkezî Araştırma Sorusu</p>
            <p className="font-serif text-lg text-[#1C1917] italic leading-relaxed">
              “{activePillar.keyQuestion}”
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-2.5">
              <h4 className="text-xs font-semibold text-[#14532D] pb-2 border-b border-[#E3DDD1]">
                Klasik Fıkıh ve Usûl Araçları
              </h4>
              <ul className="space-y-2 text-sm text-[#44403C]">
                {activePillar.classicalTools.map((tool, i) => (
                  <li key={i} className="flex items-baseline gap-2.5 leading-relaxed">
                    <span className="font-mono text-[11px] text-[#78716C] tabular-nums shrink-0">
                      0{i + 1}.
                    </span>
                    <span>
                      <GlossaryText text={tool} />
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-2.5">
              <h4 className="text-xs font-semibold text-[#1E3A5F] pb-2 border-b border-[#E3DDD1]">
                Çağdaş Analiz ve Mukayese Araçları
              </h4>
              <ul className="space-y-2 text-sm text-[#44403C]">
                {activePillar.contemporaryTools.map((tool, i) => (
                  <li key={i} className="flex items-baseline gap-2.5 leading-relaxed">
                    <span className="font-mono text-[11px] text-[#78716C] tabular-nums shrink-0">
                      0{i + 1}.
                    </span>
                    <span>
                      <GlossaryText text={tool} />
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="pt-5 border-t border-[#E3DDD1] grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
            <div>
              <p className="text-xs font-medium text-[#57534E] mb-1">Aşama Çıktısı</p>
              <p className="text-[#1C1917] leading-relaxed">{activePillar.deliverable}</p>
            </div>
            <div>
              <p className="text-xs font-medium text-[#9A3412] mb-1">Metodolojik İhtiyat Notu</p>
              <p className="text-[#44403C] leading-relaxed">{activePillar.cautionNote}</p>
            </div>
          </div>
        </article>
      </section>

      {/* SECTION 02: Curated Comparative Topic Dossiers */}
      <section aria-labelledby="dossiers-heading" className="space-y-7 pt-6 border-t border-[#E3DDD1]">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-[#57534E] mb-2">
              Uygulamalı Örnek Dosyalar · 6 Temel Fıkıh Meselesi
            </p>
            <h2
              id="dossiers-heading"
              className="font-serif text-3xl sm:text-4xl font-semibold text-[#1C1917] leading-tight headline-balance"
            >
              02. Tarihsel Gelişim ve Güncel Yansıma Dosyaları
            </h2>
          </div>
          <p className="text-sm text-[#44403C] max-w-xl leading-relaxed">
            Aşağıdaki altı fıkhî konudan birini seçerek Asr-ı Saâdet’ten günümüze uzanan beş dönemli
            seyri, dört mezhep dayanaklarını ve klasik–güncel karşılaştırma matrisini inceleyin;
            tek tıkla kendi çalışma şablonunuza aktarın.
          </p>
        </div>

        {/* Topic Selector Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {COMPARATIVE_TOPIC_DOSSIERS.map((dossier) => {
            const active = dossier.id === activeDossier.id;
            return (
              <button
                key={dossier.id}
                type="button"
                onClick={() => {
                  setSelectedTopicId(dossier.id);
                  setFocusedEraIdx(0);
                }}
                className={`text-left px-4 py-3.5 rounded-md border transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#1C1917] border-[#1C1917] text-white'
                    : 'bg-white border-[#E3DDD1] text-[#1C1917] hover:bg-[#F1EDE4]'
                }`}
              >
                <div
                  className={`flex items-center gap-2 text-[11px] ${
                    active ? 'text-white/75' : 'text-[#78716C]'
                  }`}
                >
                  <span className="font-mono tabular-nums">{dossier.code}</span>
                  <span aria-hidden="true">·</span>
                  <span>{dossier.domain}</span>
                </div>
                <p className="mt-1 font-serif text-base font-semibold leading-snug">
                  {dossier.shortTitle}
                </p>
              </button>
            );
          })}
        </div>

        {/* Active Dossier Full Comparative Canvas */}
        <div className="bg-white border border-[#E3DDD1] rounded-md p-6 sm:p-8 space-y-10">
          {/* Dossier Lead Header */}
          <div className="space-y-5 pb-7 border-b border-[#E3DDD1]">
            <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
              <div className="space-y-2 max-w-3xl">
                <p className="text-xs text-[#57534E]">
                  <span className="font-mono tabular-nums">{activeDossier.code}</span>
                  <span className="mx-2 text-[#D6CEBE]" aria-hidden="true">
                    ·
                  </span>
                  <span>{activeDossier.domain}</span>
                  <span className="mx-2 text-[#D6CEBE]" aria-hidden="true">
                    ·
                  </span>
                  <span dir="rtl" lang="ar" className="font-arabic text-sm text-[#14532D]">
                    {activeDossier.arabicTitle}
                  </span>
                </p>
                <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917] leading-snug">
                  {activeDossier.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => handleLoadDossierIntoStudio(activeDossier.id)}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-medium text-white bg-[#14532D] hover:bg-[#0F3F22] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start"
              >
                <span>Bu Konuyu Şablona Aktar</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <p className="text-[15px] text-[#292524] leading-[1.75] max-w-4xl">
              <GlossaryText text={activeDossier.executiveSummary} />
            </p>

            {/* Classical ↔ Contemporary Axis Definition Strip */}
            <dl className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-5 border-t border-[#E3DDD1] text-sm">
              <div>
                <dt className="text-xs font-medium text-[#78716C] mb-1">Ana Araştırma Sorusu</dt>
                <dd className="text-[#1C1917] leading-relaxed">{activeDossier.researchQuestion}</dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-[#14532D] mb-1">Klasik Fıkıh Kurumu</dt>
                <dd className="text-[#292524] font-medium leading-relaxed">
                  {activeDossier.classicalConcept}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-[#1E3A5F] mb-1">Güncel Karşılık / Yansıma</dt>
                <dd className="text-[#292524] font-medium leading-relaxed">
                  {activeDossier.contemporaryCounterpart}
                </dd>
              </div>
            </dl>
          </div>

          {/* 5-Era Historical Trajectory */}
          <div className="space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h4 className="font-serif text-xl sm:text-2xl font-semibold text-[#1C1917]">
                  Beş Dönemli Tarihsel Gelişim İzleği
                </h4>
                <p className="text-xs text-[#57534E] mt-0.5">
                  Hükmün nassî çekirdekten çağdaş fıkıh kurullarına uzanan kronolojik dönüşümü
                </p>
              </div>

              <div className="flex items-center gap-1 p-1 bg-[#F1EDE4] border border-[#E3DDD1] rounded-md w-fit">
                <button
                  type="button"
                  onClick={() => setEraViewMode('all')}
                  className={`px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap cursor-pointer ${
                    eraViewMode === 'all'
                      ? 'bg-white text-[#1C1917] shadow-xs'
                      : 'text-[#57534E] hover:text-[#1C1917]'
                  }`}
                >
                  Tüm İzlek (5 Dönem)
                </button>
                <button
                  type="button"
                  onClick={() => setEraViewMode('focus')}
                  className={`px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap cursor-pointer ${
                    eraViewMode === 'focus'
                      ? 'bg-white text-[#1C1917] shadow-xs'
                      : 'text-[#57534E] hover:text-[#1C1917]'
                  }`}
                >
                  Dönem Odaklı İncele
                </button>
              </div>
            </div>

            {eraViewMode === 'focus' && (
              <div className="flex flex-wrap gap-1.5 pb-2">
                {activeDossier.historicalStages.map((stage, idx) => (
                  <button
                    key={stage.layer}
                    type="button"
                    onClick={() => setFocusedEraIdx(idx)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap cursor-pointer ${
                      focusedEraIdx === idx
                        ? 'bg-[#14532D] border-[#14532D] text-white'
                        : 'bg-[#FAF8F3] border-[#E3DDD1] text-[#44403C] hover:bg-[#F1EDE4]'
                    }`}
                  >
                    <span className="font-mono tabular-nums mr-1.5">0{idx + 1}.</span>
                    {stage.eraLabel}
                  </button>
                ))}
              </div>
            )}

            <ol className="divide-y divide-[#E3DDD1] border-y border-[#E3DDD1]">
              {(eraViewMode === 'all'
                ? activeDossier.historicalStages
                : [activeDossier.historicalStages[focusedEraIdx] ?? activeDossier.historicalStages[0]]
              ).map((stage) => {
                const idx = activeDossier.historicalStages.findIndex(
                  (s) => s.layer === stage.layer,
                );
                return (
                  <li
                    key={stage.layer}
                    className="py-5 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-start"
                  >
                    <div className="lg:col-span-3 space-y-1">
                      <p className="font-mono text-xs text-[#78716C] tabular-nums">
                        0{idx + 1} · {stage.periodSpan}
                      </p>
                      <h5 className="font-serif text-lg font-semibold text-[#1C1917]">
                        {stage.eraLabel}
                      </h5>
                      <p className="text-xs text-[#57534E]">{stage.keyActors}</p>
                    </div>
                    <div className="lg:col-span-6 space-y-2 text-sm text-[#292524] leading-relaxed">
                      <p>
                        <GlossaryText text={stage.coreDevelopment} />
                      </p>
                      <p className="text-xs text-[#14532D] font-medium">
                        Dönüm noktası: {stage.turningPoint}
                      </p>
                    </div>
                    <div className="lg:col-span-3 text-xs text-[#57534E] leading-relaxed">
                      <span className="block text-[11px] font-medium text-[#78716C] mb-0.5">
                        Temel Kaynak
                      </span>
                      <span>{stage.primarySource}</span>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>

          {/* Classical vs. Contemporary Comparative Matrix */}
          <div className="space-y-4">
            <div>
              <h4 className="font-serif text-xl sm:text-2xl font-semibold text-[#1C1917]">
                Klasik–Güncel Karşılaştırma Matrisi
              </h4>
              <p className="text-xs text-[#57534E] mt-0.5">
                Dört analitik eksende klasik fıkıh formu, güncel yansıma ve metodolojik köprü
              </p>
            </div>

            <div className="overflow-x-auto border-y border-[#E3DDD1]">
              <table className="w-full text-left border-collapse min-w-[760px]">
                <thead>
                  <tr className="border-b border-[#E3DDD1] text-xs font-semibold text-[#57534E] bg-[#FAF8F3]">
                    <th className="py-3 pr-4 w-[18%]">Analiz Boyutu</th>
                    <th className="py-3 px-4 w-[27%]">Klasik Fıkıh Formu</th>
                    <th className="py-3 px-4 w-[27%]">Güncel Yansıma</th>
                    <th className="py-3 pl-4 w-[28%]">Süreklilik & Metodolojik Köprü</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E3DDD1] text-sm align-top">
                  {activeDossier.comparativeMatrix.map((row) => (
                    <tr key={row.dimension}>
                      <td className="py-4 pr-4 font-medium text-[#1C1917]">
                        {row.dimension}
                        <span className={`mt-1.5 block text-xs ${getContinuityTone(row.continuity)}`}>
                          {row.continuity}
                        </span>
                      </td>
                      <td className="py-4 px-4 text-[#44403C] leading-relaxed">
                        <GlossaryText text={row.classicalForm} />
                      </td>
                      <td className="py-4 px-4 text-[#292524] leading-relaxed">
                        <GlossaryText text={row.contemporaryReflection} />
                      </td>
                      <td className="py-4 pl-4 text-[#44403C] leading-relaxed">
                        <GlossaryText text={row.analyticBridge} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* 4-Madhhab Classical Anchors */}
          <div className="space-y-4">
            <h4 className="font-serif text-xl sm:text-2xl font-semibold text-[#1C1917]">
              Dört Mezhep Klasik Dayanakları
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 pt-2 border-t border-[#E3DDD1]">
              {activeDossier.madhhabAnchors.map((anchor) => (
                <div key={anchor.madhhab} className="space-y-2 pt-3">
                  <p className="font-serif text-base font-semibold text-[#1C1917]">
                    {anchor.label}
                  </p>
                  <p className="text-xs font-medium text-[#14532D]">{anchor.usulBasis}</p>
                  <p className="text-sm text-[#44403C] leading-relaxed">
                    <GlossaryText text={anchor.classicalPosition} />
                  </p>
                  <p className="text-xs text-[#78716C] pt-1">{anchor.keyWork}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Sabitat vs Mutegayyirat + Contemporary Institutions */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pt-6 border-t border-[#E3DDD1]">
            <div className="space-y-5">
              <h4 className="font-serif text-xl font-semibold text-[#1C1917]">
                Sâbitât ve Müteğayyirât Ayrımı
              </h4>

              <div className="space-y-2">
                <p className="text-xs font-semibold text-[#14532D]">
                  Değişmeyen Şer‘î İlkeler (Sâbitât)
                </p>
                <ul className="space-y-1.5 text-sm text-[#292524] leading-relaxed">
                  {activeDossier.sabitler.map((item, i) => (
                    <li key={i} className="flex items-baseline gap-2.5">
                      <span className="font-mono text-[11px] text-[#14532D] tabular-nums shrink-0">
                        S{i + 1}.
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-2 pt-4 border-t border-[#E3DDD1]">
                <p className="text-xs font-semibold text-[#9A3412]">
                  Zaman ve Örfe Bağlı Dönüşen Unsurlar (Müteğayyirât)
                </p>
                <ul className="space-y-1.5 text-sm text-[#44403C] leading-relaxed">
                  {activeDossier.mutegayyirler.map((item, i) => (
                    <li key={i} className="flex items-baseline gap-2.5">
                      <span className="font-mono text-[11px] text-[#9A3412] tabular-nums shrink-0">
                        M{i + 1}.
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="space-y-5">
              <h4 className="font-serif text-xl font-semibold text-[#1C1917]">
                Çağdaş Fıkıh Kurulları ve Sentez
              </h4>

              <div className="divide-y divide-[#E3DDD1] border-y border-[#E3DDD1]">
                {activeDossier.contemporaryInstitutions.map((inst) => (
                  <div key={inst.institution} className="py-3.5 space-y-1">
                    <p className="text-xs text-[#57534E]">
                      <span className="font-semibold text-[#1C1917]">{inst.institution}</span>
                      <span className="mx-1.5 text-[#D6CEBE]" aria-hidden="true">
                        ·
                      </span>
                      <span>{inst.reference}</span>
                    </p>
                    <p className="text-sm text-[#44403C] leading-relaxed">{inst.stance}</p>
                  </div>
                ))}
              </div>

              <div className="space-y-1.5">
                <p className="text-xs font-medium text-[#1E3A5F]">Örnek Değerlendirme Sentezi</p>
                <p className="text-sm text-[#292524] leading-relaxed">
                  {activeDossier.synthesisPreview}
                </p>
              </div>
            </div>
          </div>

          {/* Connected Mîzân Archive Links */}
          <div className="pt-5 border-t border-[#E3DDD1] flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#57534E]">
            <span className="font-medium text-[#1C1917]">Bağlantılı Mîzân Arşivi:</span>
            {linkedMesele && onOpenMesele && (
              <button
                type="button"
                onClick={() => onOpenMesele(linkedMesele)}
                className="text-[#14532D] hover:underline underline-offset-4 cursor-pointer"
              >
                {linkedMesele.code} · {linkedMesele.title}
              </button>
            )}
            {linkedSahabe && onOpenSahabe && (
              <button
                type="button"
                onClick={() => onOpenSahabe(linkedSahabe.id)}
                className="text-[#1E3A5F] hover:underline underline-offset-4 cursor-pointer"
              >
                Sahâbe Kaynağı: {linkedSahabe.name}
              </button>
            )}
            {linkedKaideler.map((k) =>
              onOpenKaide ? (
                <button
                  key={k.id}
                  type="button"
                  onClick={() => onOpenKaide(k.id)}
                  className="text-[#9A3412] hover:underline underline-offset-4 cursor-pointer"
                >
                  Mecelle md. {k.articleNumber}
                </button>
              ) : null,
            )}
            {linkedUsulSources.map((u) =>
              onSelectUsulSource ? (
                <button
                  key={u.id}
                  type="button"
                  onClick={() => onSelectUsulSource(u.id)}
                  className="text-[#57534E] hover:text-[#1C1917] hover:underline underline-offset-4 cursor-pointer"
                >
                  Usûl: {u.name}
                </button>
              ) : null,
            )}
          </div>
        </div>
      </section>

      {/* SECTION 03: Interactive Editable Comparative Analysis Template Studio */}
      <section
        ref={studioRef}
        aria-labelledby="template-studio-heading"
        className="space-y-7 pt-6 border-t border-[#E3DDD1]"
      >
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-[#57534E] mb-2">
              İnteraktif Çalışma Şablonu · Otomatik Yerel Kayıt ve Rapor Dışa Aktarımı
            </p>
            <h2
              id="template-studio-heading"
              className="font-serif text-3xl sm:text-4xl font-semibold text-[#1C1917] leading-tight headline-balance"
            >
              03. Karşılaştırmalı Analiz Şablonu
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs text-[#57534E]">
            <span>
              Doldurulan alan:{' '}
              <strong className="font-mono text-[#1C1917] tabular-nums">
                {filledFieldCount} / 16
              </strong>
            </span>
            <span className="text-[#D6CEBE]" aria-hidden="true">
              ·
            </span>
            <span>{draft.sourceLabel}</span>
          </div>
        </div>

        {/* Seed & Mode Control Bar */}
        <div className="bg-[#FAF8F3] border border-[#E3DDD1] rounded-md p-5 space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-end">
            {/* Seed from Mîzân 112 Meseleler */}
            <div className="lg:col-span-6 space-y-1.5">
              <label
                htmlFor="archive-mesele-select"
                className="block text-xs font-medium text-[#57534E]"
              >
                Mîzân Arşivindeki {FIQH_MESELELER.length} Meseleden Birini Şablona Yükle
              </label>
              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  type="text"
                  value={meselePickerQuery}
                  onChange={(e) => setMeselePickerQuery(e.target.value)}
                  placeholder="Mesele ara (ör. ribâ, sigorta, vakıf)..."
                  aria-label="Arşiv meselesi filtrele"
                  className="sm:w-44 px-3 py-2 text-xs bg-white border border-[#D6CEBE] rounded-md text-[#1C1917] placeholder:text-[#A8A29E] focus:outline-none focus:border-[#14532D]"
                />
                <select
                  id="archive-mesele-select"
                  value={selectedArchiveMeseleId}
                  onChange={(e) => setSelectedArchiveMeseleId(e.target.value)}
                  className="flex-1 px-3 py-2 text-xs bg-white border border-[#D6CEBE] rounded-md text-[#1C1917] focus:outline-none focus:border-[#14532D] min-w-0"
                >
                  {filteredArchiveMeseleler.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.code} — {m.title} ({m.domain})
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={handleSeedFromArchiveMesele}
                  className="px-3.5 py-2 text-xs font-medium text-white bg-[#1E3A5F] hover:bg-[#162D4B] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Şablona Yükle
                </button>
              </div>
            </div>

            {/* Quick Template Actions */}
            <div className="lg:col-span-6 flex flex-wrap items-center lg:justify-end gap-2">
              <button
                type="button"
                onClick={handleStartBlank}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#1C1917] bg-white border border-[#D6CEBE] hover:bg-[#F1EDE4] rounded-md transition-colors whitespace-nowrap cursor-pointer"
              >
                <FilePlus2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Boş Şablon Başlat</span>
              </button>

              <div className="flex items-center gap-1 p-1 bg-[#F1EDE4] border border-[#E3DDD1] rounded-md">
                <button
                  type="button"
                  onClick={() => setTemplateView('editor')}
                  className={`px-3 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap cursor-pointer ${
                    templateView === 'editor'
                      ? 'bg-white text-[#1C1917] shadow-xs'
                      : 'text-[#57534E] hover:text-[#1C1917]'
                  }`}
                >
                  Düzenle
                </button>
                <button
                  type="button"
                  onClick={() => setTemplateView('preview')}
                  className={`px-3 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap cursor-pointer ${
                    templateView === 'preview'
                      ? 'bg-white text-[#1C1917] shadow-xs'
                      : 'text-[#57534E] hover:text-[#1C1917]'
                  }`}
                >
                  Rapor Önizleme
                </button>
              </div>
            </div>
          </div>

          {/* Hairline progress bar */}
          <div className="w-full h-1 bg-[#E3DDD1] rounded-full overflow-hidden">
            <div
              className="h-full bg-[#14532D] transition-all duration-200"
              style={{ width: `${Math.round((filledFieldCount / 16) * 100)}%` }}
            />
          </div>
        </div>

        {/* Main Studio Workspace: Editor or Preview */}
        {templateView === 'editor' ? (
          <div className="bg-white border border-[#E3DDD1] rounded-md p-6 sm:p-8 space-y-10">
            {/* Block I: Research Identity */}
            <div className="space-y-5">
              <div className="pb-3 border-b border-[#E3DDD1]">
                <h3 className="font-serif text-xl font-semibold text-[#1C1917]">
                  I. Araştırma Künyesi ve Kavramsal Tasavvur
                </h3>
                <p className="text-xs text-[#57534E] mt-0.5">
                  İncelediğiniz fıkhî konuyu, klasik karşılığını ve bugünkü uygulama alanını tanımlayın.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
                <div className="md:col-span-8 space-y-1.5">
                  <label htmlFor="tpl-title" className="block text-xs font-medium text-[#44403C]">
                    Araştırma Başlığı
                  </label>
                  <input
                    id="tpl-title"
                    type="text"
                    value={draft.title}
                    onChange={(e) => updateDraftField('title', e.target.value)}
                    placeholder="Örn. Klasik Fıkıhta Garar İlkesi ve Çağdaş Sigorta / Tekâfül Modelleri"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F3] border border-[#D6CEBE] rounded-md text-[#1C1917] focus:outline-none focus:border-[#14532D] focus:bg-white"
                  />
                </div>

                <div className="md:col-span-4 space-y-1.5">
                  <label htmlFor="tpl-domain" className="block text-xs font-medium text-[#44403C]">
                    Fıkıh Alanı
                  </label>
                  <select
                    id="tpl-domain"
                    value={draft.domain}
                    onChange={(e) => updateDraftField('domain', e.target.value as FiqhDomain)}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F3] border border-[#D6CEBE] rounded-md text-[#1C1917] focus:outline-none focus:border-[#14532D] focus:bg-white"
                  >
                    {DOMAIN_OPTIONS.map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="md:col-span-12 space-y-1.5">
                  <label htmlFor="tpl-question" className="block text-xs font-medium text-[#44403C]">
                    Ana Araştırma Sorusu
                  </label>
                  <textarea
                    id="tpl-question"
                    rows={2}
                    value={draft.researchQuestion}
                    onChange={(e) => updateDraftField('researchQuestion', e.target.value)}
                    placeholder="Bu çalışmada klasik fıkıh birikimi ile güncel uygulama arasındaki hangi temel gerilimi veya köprüyü test ediyorsunuz?"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F3] border border-[#D6CEBE] rounded-md text-[#1C1917] leading-relaxed focus:outline-none focus:border-[#14532D] focus:bg-white"
                  />
                </div>

                <div className="md:col-span-6 space-y-1.5">
                  <label htmlFor="tpl-classic" className="block text-xs font-medium text-[#14532D]">
                    Klasik Fıkıh Kavramı / Kurumu
                  </label>
                  <input
                    id="tpl-classic"
                    type="text"
                    value={draft.classicalTerm}
                    onChange={(e) => updateDraftField('classicalTerm', e.target.value)}
                    placeholder="Örn. Bey‘ bi’l-vefâ, vakfu’n-nukûd, ittihâdü’l-meclis..."
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F3] border border-[#D6CEBE] rounded-md text-[#1C1917] focus:outline-none focus:border-[#14532D] focus:bg-white"
                  />
                </div>

                <div className="md:col-span-6 space-y-1.5">
                  <label htmlFor="tpl-modern" className="block text-xs font-medium text-[#1E3A5F]">
                    Güncel Karşılık / Modern Olgu
                  </label>
                  <input
                    id="tpl-modern"
                    type="text"
                    value={draft.contemporaryPhenomenon}
                    onChange={(e) => updateDraftField('contemporaryPhenomenon', e.target.value)}
                    placeholder="Örn. Sukûk, akıllı sözleşme, nakit vakıf fonu..."
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F3] border border-[#D6CEBE] rounded-md text-[#1C1917] focus:outline-none focus:border-[#14532D] focus:bg-white"
                  />
                </div>
              </div>
            </div>

            {/* Block II: 5-Era Historical Trajectory */}
            <div className="space-y-5 pt-2 border-t border-[#E3DDD1]">
              <div className="pt-4 pb-3 border-b border-[#E3DDD1]">
                <h3 className="font-serif text-xl font-semibold text-[#1C1917]">
                  II. Beş Dönemli Tarihsel Gelişim İzleği
                </h3>
                <p className="text-xs text-[#57534E] mt-0.5">
                  Konunun tarihsel kırılma noktalarını, öne çıkan fakihlerini ve kaynaklarını sırasıyla işleyin.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label htmlFor="tpl-era-1" className="block text-xs font-medium text-[#44403C]">
                    01. Asr-ı Saâdet ve Sahâbe Dönemi (H. 1–100)
                  </label>
                  <textarea
                    id="tpl-era-1"
                    rows={3}
                    value={draft.eraAsriSaadet}
                    onChange={(e) => updateDraftField('eraAsriSaadet', e.target.value)}
                    placeholder="İlgili âyet, hadis ve sahâbe tatbikatı (el-Musannef, el-Muvatta’)..."
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F3] border border-[#D6CEBE] rounded-md text-[#1C1917] leading-relaxed focus:outline-none focus:border-[#14532D] focus:bg-white"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="tpl-era-2" className="block text-xs font-medium text-[#44403C]">
                    02. Teşekkül ve Dört Mezhep Dönemi (H. 100–300)
                  </label>
                  <textarea
                    id="tpl-era-2"
                    rows={3}
                    value={draft.eraTesekkul}
                    onChange={(e) => updateDraftField('eraTesekkul', e.target.value)}
                    placeholder="Hanefî, Mâlikî, Şâfiî ve Hanbelî yaklaşımlarının ayrıştığı temel eksen..."
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F3] border border-[#D6CEBE] rounded-md text-[#1C1917] leading-relaxed focus:outline-none focus:border-[#14532D] focus:bg-white"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="tpl-era-3" className="block text-xs font-medium text-[#44403C]">
                    03. Klasik Şerh, Hâşiye ve Fetâvâ Dönemi (H. 300–900)
                  </label>
                  <textarea
                    id="tpl-era-3"
                    rows={3}
                    value={draft.eraKlasikTedvin}
                    onChange={(e) => updateDraftField('eraKlasikTedvin', e.target.value)}
                    placeholder="Mezhep içi tercihler, bölgesel örf yansımaları ve şerhlerdeki istisnalar..."
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F3] border border-[#D6CEBE] rounded-md text-[#1C1917] leading-relaxed focus:outline-none focus:border-[#14532D] focus:bg-white"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="tpl-era-4" className="block text-xs font-medium text-[#44403C]">
                    04. Osmanlı ve Mecelle Kanunlaştırma Dönemi (H. 900–1340)
                  </label>
                  <textarea
                    id="tpl-era-4"
                    rows={3}
                    value={draft.eraOsmanliMecelle}
                    onChange={(e) => updateDraftField('eraOsmanliMecelle', e.target.value)}
                    placeholder="Mecelle maddeleri, 1917 HAK veya Osmanlı şeyhülislâm fetvaları..."
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F3] border border-[#D6CEBE] rounded-md text-[#1C1917] leading-relaxed focus:outline-none focus:border-[#14532D] focus:bg-white"
                  />
                </div>

                <div className="md:col-span-2 space-y-1.5">
                  <label htmlFor="tpl-era-5" className="block text-xs font-medium text-[#1E3A5F]">
                    05. Çağdaş Dönem, Fıkıh Akademileri ve Modern Hukuk (1950–Günümüz)
                  </label>
                  <textarea
                    id="tpl-era-5"
                    rows={3}
                    value={draft.eraCagdas}
                    onChange={(e) => updateDraftField('eraCagdas', e.target.value)}
                    placeholder="İİFA, AAOIFI, DİYK kararları ve günümüz hukuk/finans/tıp yansımaları..."
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F3] border border-[#D6CEBE] rounded-md text-[#1C1917] leading-relaxed focus:outline-none focus:border-[#14532D] focus:bg-white"
                  />
                </div>
              </div>
            </div>

            {/* Block III: Classical vs Contemporary Comparative Analysis */}
            <div className="space-y-5 pt-2 border-t border-[#E3DDD1]">
              <div className="pt-4 pb-3 border-b border-[#E3DDD1]">
                <h3 className="font-serif text-xl font-semibold text-[#1C1917]">
                  III. Klasik–Güncel Karşılaştırma ve Sâbitât–Müteğayyirât
                </h3>
                <p className="text-xs text-[#57534E] mt-0.5">
                  İlletin devam edip etmediğini (tahkîku’l-menât) ve hangi unsurların zamanla dönüştüğünü analiz edin.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label htmlFor="tpl-cmp-1" className="block text-xs font-medium text-[#44403C]">
                    Hukukî Nitelik (Tekyîf) Karşılaştırması
                  </label>
                  <textarea
                    id="tpl-cmp-1"
                    rows={4}
                    value={draft.compareTekyif}
                    onChange={(e) => updateDraftField('compareTekyif', e.target.value)}
                    placeholder="Klasik akit/hüküm kalıbı ile güncel yapının benzerlik ve farkları..."
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F3] border border-[#D6CEBE] rounded-md text-[#1C1917] leading-relaxed focus:outline-none focus:border-[#14532D] focus:bg-white"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="tpl-cmp-2" className="block text-xs font-medium text-[#44403C]">
                    İllet, Maslahat ve Makâsıd Terazisi
                  </label>
                  <textarea
                    id="tpl-cmp-2"
                    rows={4}
                    value={draft.compareIlletMakasid}
                    onChange={(e) => updateDraftField('compareIlletMakasid', e.target.value)}
                    placeholder="Klasik illet günümüzde aynen geçerli mi? Beş zarûriyyât açısından maslahat/mefsedet dengesi..."
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F3] border border-[#D6CEBE] rounded-md text-[#1C1917] leading-relaxed focus:outline-none focus:border-[#14532D] focus:bg-white"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="tpl-cmp-3" className="block text-xs font-medium text-[#44403C]">
                    Örf, Teknoloji ve Kurumsal Dönüşüm
                  </label>
                  <textarea
                    id="tpl-cmp-3"
                    rows={4}
                    value={draft.compareOrfKurum}
                    onChange={(e) => updateDraftField('compareOrfKurum', e.target.value)}
                    placeholder="Piyasa teamülü, kurumsal denetim, dijital altyapı veya enflasyonun hükme etkisi..."
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F3] border border-[#D6CEBE] rounded-md text-[#1C1917] leading-relaxed focus:outline-none focus:border-[#14532D] focus:bg-white"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="tpl-cmp-4" className="block text-xs font-medium text-[#9A3412]">
                    Sâbitât (Değişmeyenler) vs. Müteğayyirât (Dönüşenler)
                  </label>
                  <textarea
                    id="tpl-cmp-4"
                    rows={4}
                    value={draft.compareSabitMutegayyir}
                    onChange={(e) => updateDraftField('compareSabitMutegayyir', e.target.value)}
                    placeholder="Değişmeyen nassî ilkeleri ve zamanla değişebilen uygulama biçimlerini maddeler hâlinde ayırın..."
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F3] border border-[#D6CEBE] rounded-md text-[#1C1917] leading-relaxed focus:outline-none focus:border-[#14532D] focus:bg-white"
                  />
                </div>
              </div>
            </div>

            {/* Block IV: Sources & Synthesis */}
            <div className="space-y-5 pt-2 border-t border-[#E3DDD1]">
              <div className="pt-4 pb-3 border-b border-[#E3DDD1]">
                <h3 className="font-serif text-xl font-semibold text-[#1C1917]">
                  IV. Kaynakça, Çağdaş Kararlar ve Gerekçeli Sentez
                </h3>
                <p className="text-xs text-[#57534E] mt-0.5">
                  Birincil klasik kaynaklar, çağdaş kurul kararları ve kendi gerekçeli akademik değerlendirmeniz.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label htmlFor="tpl-src-classic" className="block text-xs font-medium text-[#44403C]">
                    Klasik Fıkıh Kaynakları (Cilt / Sayfa)
                  </label>
                  <textarea
                    id="tpl-src-classic"
                    rows={4}
                    value={draft.classicalSources}
                    onChange={(e) => updateDraftField('classicalSources', e.target.value)}
                    placeholder="Serahsî, el-Mebsût; İbn Rüşd, Bidâye; Nevevî, el-Mecmû‘; İbn Kudâme, el-Muğnî..."
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F3] border border-[#D6CEBE] rounded-md text-[#1C1917] leading-relaxed focus:outline-none focus:border-[#14532D] focus:bg-white"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="tpl-src-modern" className="block text-xs font-medium text-[#44403C]">
                    Çağdaş Fıkıh Kurulları ve Modern Hukuk Referansları
                  </label>
                  <textarea
                    id="tpl-src-modern"
                    rows={4}
                    value={draft.contemporaryDecisions}
                    onChange={(e) => updateDraftField('contemporaryDecisions', e.target.value)}
                    placeholder="İİFA kararları, AAOIFI standartları, Din İşleri Yüksek Kurulu kararları, ilgili kanun maddeleri..."
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F3] border border-[#D6CEBE] rounded-md text-[#1C1917] leading-relaxed focus:outline-none focus:border-[#14532D] focus:bg-white"
                  />
                </div>

                <div className="md:col-span-2 space-y-1.5">
                  <label htmlFor="tpl-synthesis" className="block text-xs font-medium text-[#14532D]">
                    Gerekçeli Sentez, Tercih ve Mukayyed Hüküm Sınırları
                  </label>
                  <textarea
                    id="tpl-synthesis"
                    rows={4}
                    value={draft.synthesisAndRuling}
                    onChange={(e) => updateDraftField('synthesisAndRuling', e.target.value)}
                    placeholder="Hangi görüşün usûlen ve makâsıd açısından daha tutarlı olduğunu, hangi şartlarla (mukayyed) uygulanabileceğini ve açık araştırma sorularını özetleyin..."
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F3] border border-[#D6CEBE] rounded-md text-[#1C1917] leading-relaxed focus:outline-none focus:border-[#14532D] focus:bg-white"
                  />
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* Clean Editorial Report Preview */
          <article className="bg-white border border-[#E3DDD1] rounded-md p-6 sm:p-10 space-y-6">
            <div className="pb-5 border-b border-[#E3DDD1]">
              <p className="text-xs text-[#57534E]">
                <span>{draft.sourceLabel}</span>
                <span className="mx-2 text-[#D6CEBE]" aria-hidden="true">
                  ·
                </span>
                <span>{draft.domain}</span>
                <span className="mx-2 text-[#D6CEBE]" aria-hidden="true">
                  ·
                </span>
                <span className="font-mono tabular-nums">{draft.updatedAt}</span>
              </p>
              <h3 className="mt-2 font-serif text-3xl font-semibold text-[#1C1917]">
                {draft.title.trim() || 'Klasik ve Güncel Fıkıh Karşılaştırmalı Araştırma Raporu'}
              </h3>
            </div>

            <pre className="whitespace-pre-wrap font-sans text-sm text-[#292524] leading-[1.8] max-w-3xl">
              {markdownReport}
            </pre>
          </article>
        )}

        {/* Export & Persistence Action Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#E3DDD1]">
          <div className="flex flex-wrap items-center gap-2.5">
            {onSaveOutlineToDefterim && (
              <button
                type="button"
                onClick={handleSaveToDefterim}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-medium text-white bg-[#14532D] hover:bg-[#0F3F22] rounded-md transition-colors whitespace-nowrap cursor-pointer"
              >
                {savedToDefterim ? (
                  <Check className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <BookmarkPlus className="w-4 h-4" aria-hidden="true" />
                )}
                <span>{savedToDefterim ? 'Defterime Kaydedildi' : 'Defterime Kaydet'}</span>
              </button>
            )}

            <button
              type="button"
              onClick={handleArchiveDraft}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-medium text-white bg-[#1E3A5F] hover:bg-[#162D4B] rounded-md transition-colors whitespace-nowrap cursor-pointer"
            >
              {archivedFeedback ? (
                <Check className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Save className="w-4 h-4" aria-hidden="true" />
              )}
              <span>{archivedFeedback ? 'Şablon Arşivlendi' : 'Şablonu Arşivle'}</span>
            </button>

            <button
              type="button"
              onClick={handleCopyMarkdown}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 text-xs sm:text-sm font-medium text-[#1C1917] bg-white border border-[#D6CEBE] hover:bg-[#F1EDE4] rounded-md transition-colors whitespace-nowrap cursor-pointer"
            >
              {copiedReport ? (
                <Check className="w-4 h-4 text-[#14532D]" aria-hidden="true" />
              ) : (
                <Copy className="w-4 h-4" aria-hidden="true" />
              )}
              <span>{copiedReport ? 'Kopyalandı' : 'Markdown Kopyala'}</span>
            </button>

            <button
              type="button"
              onClick={handleDownloadMarkdown}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 text-xs sm:text-sm font-medium text-[#1C1917] bg-white border border-[#D6CEBE] hover:bg-[#F1EDE4] rounded-md transition-colors whitespace-nowrap cursor-pointer"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              <span>Raporu İndir (.md)</span>
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 text-xs sm:text-sm font-medium text-[#1C1917] bg-white border border-[#D6CEBE] hover:bg-[#F1EDE4] rounded-md transition-colors whitespace-nowrap cursor-pointer"
            >
              <Printer className="w-4 h-4" aria-hidden="true" />
              <span>Yazdır</span>
            </button>
          </div>

          <button
            type="button"
            onClick={handleStartBlank}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#57534E] hover:text-[#9A3412] transition-colors whitespace-nowrap cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Şablonu Sıfırla</span>
          </button>
        </div>

        {/* Saved Local Research Sheets Ledger */}
        {savedDrafts.length > 0 && (
          <div className="pt-6 border-t border-[#E3DDD1] space-y-3">
            <div className="flex items-baseline justify-between">
              <h3 className="font-serif text-lg font-semibold text-[#1C1917]">
                Kayıtlı Çalışma Şablonlarınız ({savedDrafts.length})
              </h3>
              <span className="text-xs text-[#78716C]">Tarayıcınızda yerel olarak saklanır</span>
            </div>
            <ul className="divide-y divide-[#E3DDD1] border-y border-[#E3DDD1] bg-white">
              {savedDrafts.map((item) => (
                <li
                  key={item.id}
                  className="px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-[#1C1917] truncate">{item.title}</p>
                    <p className="text-xs text-[#78716C]">
                      <span>{item.domain}</span>
                      <span className="mx-1.5" aria-hidden="true">
                        ·
                      </span>
                      <span>{item.sourceLabel}</span>
                      <span className="mx-1.5" aria-hidden="true">
                        ·
                      </span>
                      <span className="font-mono tabular-nums">{item.updatedAt}</span>
                    </p>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        setDraft(item);
                        setTemplateView('editor');
                      }}
                      className="text-xs font-medium text-[#14532D] hover:underline underline-offset-4 cursor-pointer"
                    >
                      Şablonu Aç
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteSavedDraft(item.id)}
                      aria-label={`${item.title} şablonunu sil`}
                      className="text-[#78716C] hover:text-[#9A3412] transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>
    </div>
  );
}
