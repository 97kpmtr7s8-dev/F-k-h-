import { useEffect, useMemo, useRef, useState } from 'react';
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
  CONTEMPORARY_CASE_MODELS,
  USUL_MODEL_NODES,
  type ContemporaryCaseId,
  type ContemporaryCategory,
  type MakasidStatus,
  type UsulModelNodeId,
} from '../data/contemporaryFiqhModel';
import { FIQH_MESELELER, MADHHAB_META } from '../data/meseleler';
import { MECELLE_KAIDELERI, USUL_SOURCES } from '../data/usulAndKaideler';
import type { FiqhMesele, MadhhabId } from '../types/fiqh';
import { GlossaryText } from './GlossaryText';
import { UsulTranslationDiagram } from './UsulTranslationDiagram';

interface ContemporaryFiqhFrameworkProps {
  initialCaseId?: ContemporaryCaseId | null;
  onSelectUsulSource?: (sourceId: string) => void;
  onOpenKaide?: (kaideId: string) => void;
  onOpenMesele?: (mesele: FiqhMesele) => void;
  onSaveOutlineToDefterim?: (title: string, content: string) => void;
}

const MADHHAB_IDS: MadhhabId[] = ['hanefi', 'safii', 'maliki', 'hanbeli'];

type KiyasMatchOption = 'tam' | 'kismi' | 'yeni';
type MaslahatLevelOption = 'zaruriyyat' | 'haciyyat' | 'tahsiniyyat' | 'mefsedet';
type OrfMaturityOption = 'sahih-denetimli' | 'gelismekte' | 'fasid-denetimsiz';

interface WorkbenchEvaluation {
  verdictClass: string;
  toneClass: string;
  primaryUsulInstrument: string;
  secondaryInstruments: string[];
  reasoning: string;
  conditions: string[];
  triggeredUsulIds: string[];
  triggeredKaideIds: string[];
}

function getMakasidStatusTone(status: MakasidStatus): string {
  switch (status) {
    case 'Koruyucu Maslahat':
      return 'text-[#14532D] font-semibold';
    case 'Koşullu Denge':
      return 'text-[#1E3A5F] font-semibold';
    case 'Yüksek Risk / Mefsedet':
      return 'text-[#9A3412] font-semibold';
    case 'Nötr / Dolaylı':
      return 'text-[#78716C] font-medium';
  }
}

function evaluateWorkbench(params: {
  hasRiba: boolean;
  hasGararOrMeysir: boolean;
  hasLifeOrLineageHarm: boolean;
  kiyasMatch: KiyasMatchOption;
  maslahatLevel: MaslahatLevelOption;
  orfMaturity: OrfMaturityOption;
}): WorkbenchEvaluation {
  const {
    hasRiba,
    hasGararOrMeysir,
    hasLifeOrLineageHarm,
    kiyasMatch,
    maslahatLevel,
    orfMaturity,
  } = params;

  // Gate 1: Hard nass prohibitions
  if (hasRiba || hasLifeOrLineageHarm) {
    const reasons: string[] = [];
    if (hasRiba) reasons.push('ribâ (faizli borç menfaati)');
    if (hasLifeOrLineageHarm) reasons.push('can, nesil veya temel kul hakkı ihlali');
    if (hasGararOrMeysir) reasons.push('garar-ı fâhiş / meysir');

    return {
      verdictClass: 'Kat’î Nass Engeli — Mevcut Hâliyle Caiz Değildir',
      toneClass: 'text-[#9A3412]',
      primaryUsulInstrument: 'Kat’î Nass (Kitap & Sünnet) ve Sedd-i Zerâi’',
      secondaryInstruments: ['Def’-i Mefâsid (Mecelle md. 30)', 'Aslî Yasak Denetimi'],
      reasoning: `İncelenen yapı doğrudan ${reasons.join(' ve ')} barındırdığından maslahat veya yaygın piyasa örfü kat’î nass yasağını aşamaz. Öncelikle haram unsurun teknik mimariden ayıklanması (tenkîh) gerekir.`,
      conditions: [
        'Faizli kredi/kaldıraç veya can-nesil zararına yol açan bileşen sistemden tamamen çıkarılmalıdır.',
        'Sadece meşru alternatif yapı (örneğin kâr-zarar ortaklığı veya somatik tedavi sınırı) kurulursa yeniden değerlendirilebilir.',
      ],
      triggeredUsulIds: ['kitap', 'sunnet', 'sedd-i-zerai'],
      triggeredKaideIds: ['kaide-19', 'kaide-20', 'kaide-30'],
    };
  }

  // Gate 2: Systemic harm / unverified fasid custom / garar
  if (
    maslahatLevel === 'mefsedet' ||
    orfMaturity === 'fasid-denetimsiz' ||
    (hasGararOrMeysir && orfMaturity !== 'sahih-denetimli')
  ) {
    return {
      verdictClass: 'Sedd-i Zerâi’ Gereği Sınırlandırma / İhtiyatlı Men',
      toneClass: 'text-[#9A3412]',
      primaryUsulInstrument: 'Sedd-i Zerâi’ ve Def’-i Mefâsid',
      secondaryInstruments: ['Makâsıdu’ş-Şerîa (Hıfzü’l-Mâl / Nefs)', 'Fâsid Örfün Reddi'],
      reasoning:
        'Doğrudan faiz veya hayati ihlal bulunmasa da garar-ı fâhiş, denetimsiz piyasa alışkanlığı (fâsid örf) veya baskın toplumsal mefsedet sebebiyle zararların önlenmesi menfaatlerin celbine takdim edilir.',
      conditions: [
        'Bağımsız teknik/etik kurul denetimi ve şeffaf sözleşme standartları tesis edilmelidir.',
        'Aşırı belirsizlik (garar) ve manipülasyon kapıları kapatılmadıkça genel cevaz verilmez.',
      ],
      triggeredUsulIds: ['sedd-i-zerai', 'mesalih-i-mursele', 'orf'],
      triggeredKaideIds: ['kaide-19', 'kaide-30', 'kaide-58'],
    };
  }

  // Gate 3: Zaruriyyat override / Istihsan + Maslahat
  if (maslahatLevel === 'zaruriyyat') {
    const primary =
      kiyasMatch === 'tam'
        ? 'Analitik Kıyâs ve Zarûriyyât Maslahatı'
        : 'Mesâlih-i Mürsele (Zarûriyyât) ve İstihsan';
    return {
      verdictClass: 'Zarûriyyât / Güçlü Maslahat Kayıtlı Cevaz ve Teşvik',
      toneClass: 'text-[#14532D]',
      primaryUsulInstrument: primary,
      secondaryInstruments: ['İstihsan (Katı Şekilcilikten İstisna)', 'Sahih Örf / Ehl-i Hibre'],
      reasoning:
        'İncelenen uygulama din, can, akıl, nesil veya malın korunmasına doğrudan hizmet eden zarurî bir maslahat üretmektedir. Klasik kıyasın dar şekilciliği söz konusu olsa dahi istihsan ve maslahat-ı mürsele ile meşruiyet zemini güçlenir.',
      conditions: [
        'Müdahale veya uygulama zaruret/maslahat ölçüsüyle sınırlı tutulmalıdır (Mecelle md. 22).',
        'Bağımsız uzman kurul (ehl-i hibre) gözetimi ve aydınlatılmış rıza sağlanmalıdır.',
        'Teknoloji veya mevzuat değiştikçe kolektif içtihatla periyodik gözden geçirme yapılmalıdır.',
      ],
      triggeredUsulIds: ['mesalih-i-mursele', 'istihsan', 'kiyas', 'orf'],
      triggeredKaideIds: ['kaide-21', 'kaide-22', 'kaide-32', 'kaide-36'],
    };
  }

  // Gate 4: Clean Kiyas + Sahih Orf (Haciyyat / Tahsiniyyat)
  if (kiyasMatch === 'tam' && orfMaturity === 'sahih-denetimli') {
    return {
      verdictClass: 'Kıyâs ve Sahih Örf ile Meşru (Şartlı Cevaz)',
      toneClass: 'text-[#14532D]',
      primaryUsulInstrument: 'Analitik Kıyâs (Tahkîku’l-Menât) ve Sahih Örf',
      secondaryInstruments: ['Aslî İbâha (İstishâb)', 'Hâciyyât Maslahatı'],
      reasoning:
        'Kat’î nass ihlali bulunmadığından muamelatta aslî ibâha karinesi işler; klasik fıkıhtaki ilgili akdin veya hükmün illeti modern vakada aynen gerçekleşmiş ve şeffaf sahih örfle desteklenmiştir.',
      conditions: [
        'Tarafların hak ve yükümlülükleri şeffaf sözleşmeyle açıkça belirlenmelidir.',
        'Sözleşmenin fiilî işleyişinde gizli faiz veya haksız şart oluşmaması için denetim sürdürülmelidir.',
      ],
      triggeredUsulIds: ['kiyas', 'orf', 'istishab'],
      triggeredKaideIds: ['kaide-3', 'kaide-36', 'kaide-43'],
    };
  }

  // Gate 5: Developing or novel structure with legitimate utility
  return {
    verdictClass: 'Mukayyed (Şartlı) Cevaz — İstihsan ve Dinamik Takip Gerekir',
    toneClass: 'text-[#1E3A5F]',
    primaryUsulInstrument:
      kiyasMatch === 'yeni'
        ? 'Mesâlih-i Mürsele, Aslî İbâha ve Teğayyür-i Ezmân'
        : 'İstihsan (Kısmî Kıyâs) ve Gelişen Örf Denetimi',
    secondaryInstruments: ['Sedd-i Zerâi’ Sınırı', 'İctihâd-ı Cemâî (Kolektif Heyet)'],
    reasoning:
      'Yeni veya hibrit yapısından dolayı klasik tek bir kıyas kalıbına tam oturmayan bu meselede, aslî ibâha ile birlikte hâciyyât düzeyindeki fayda gözetilir; ancak örf ve yasal denetim henüz olgunlaşma aşamasında olduğundan sıkı şartlar (kayıtlar) konulur.',
    conditions: [
      'Belirsizlik (garar) doğuran teknik maddeler sadeleştirilmeli ve kullanıcıya açıkça bildirilmelidir.',
      'Uyuşmazlık ve hata hâlinde tarafsız tahkim/telafi mekanizması kurulmalıdır.',
      'Kamu regülasyonu ve yerleşik sahih örf olgunlaştıkça hüküm yeniden değerlendirilmelidir (Mecelle md. 39).',
    ],
    triggeredUsulIds: ['istihsan', 'mesalih-i-mursele', 'orf', 'sedd-i-zerai'],
    triggeredKaideIds: ['kaide-32', 'kaide-36', 'kaide-39', 'kaide-58'],
  };
}

export function ContemporaryFiqhFramework({
  initialCaseId,
  onSelectUsulSource,
  onOpenKaide,
  onOpenMesele,
  onSaveOutlineToDefterim,
}: ContemporaryFiqhFrameworkProps) {
  const [categoryFilter, setCategoryFilter] = useState<'Tümü' | ContemporaryCategory>('Tümü');
  const [selectedCaseId, setSelectedCaseId] = useState<ContemporaryCaseId>(
    initialCaseId ?? 'kripto-paralar',
  );
  const [activeNodeId, setActiveNodeId] = useState<UsulModelNodeId>('kiyas');

  // Interactive Researcher Workbench state
  const [customIssueTitle, setCustomIssueTitle] = useState('');
  const [hasRiba, setHasRiba] = useState(false);
  const [hasGararOrMeysir, setHasGararOrMeysir] = useState(true);
  const [hasLifeOrLineageHarm, setHasLifeOrLineageHarm] = useState(false);
  const [kiyasMatch, setKiyasMatch] = useState<KiyasMatchOption>('kismi');
  const [maslahatLevel, setMaslahatLevel] = useState<MaslahatLevelOption>('haciyyat');
  const [orfMaturity, setOrfMaturity] = useState<OrfMaturityOption>('gelismekte');
  const [copied, setCopied] = useState(false);
  const [saved, setSaved] = useState(false);

  const diagramSectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!initialCaseId) return;
    const target = CONTEMPORARY_CASE_MODELS.find((c) => c.id === initialCaseId);
    if (!target) return;
    setCategoryFilter('Tümü');
    setSelectedCaseId(target.id);
    setHasRiba(target.workbenchDefaults.hasRiba);
    setHasGararOrMeysir(target.workbenchDefaults.hasGararOrMeysir);
    setHasLifeOrLineageHarm(target.workbenchDefaults.hasLifeOrLineageHarm);
    setKiyasMatch(target.workbenchDefaults.kiyasMatch);
    setMaslahatLevel(target.workbenchDefaults.maslahatLevel);
    setOrfMaturity(target.workbenchDefaults.orfMaturity);
  }, [initialCaseId]);

  const visibleCases = useMemo(
    () =>
      categoryFilter === 'Tümü'
        ? CONTEMPORARY_CASE_MODELS
        : CONTEMPORARY_CASE_MODELS.filter((c) => c.category === categoryFilter),
    [categoryFilter],
  );

  const activeCase =
    CONTEMPORARY_CASE_MODELS.find((c) => c.id === selectedCaseId) ??
    CONTEMPORARY_CASE_MODELS[0];

  const activeNodeMeta =
    USUL_MODEL_NODES.find((n) => n.id === activeNodeId) ?? USUL_MODEL_NODES[1];

  const activeNodeIdx = USUL_MODEL_NODES.findIndex((n) => n.id === activeNodeId);

  const handleSelectCase = (id: ContemporaryCaseId) => {
    setSelectedCaseId(id);
    const target = CONTEMPORARY_CASE_MODELS.find((c) => c.id === id);
    if (target && !customIssueTitle.trim()) {
      setHasRiba(target.workbenchDefaults.hasRiba);
      setHasGararOrMeysir(target.workbenchDefaults.hasGararOrMeysir);
      setHasLifeOrLineageHarm(target.workbenchDefaults.hasLifeOrLineageHarm);
      setKiyasMatch(target.workbenchDefaults.kiyasMatch);
      setMaslahatLevel(target.workbenchDefaults.maslahatLevel);
      setOrfMaturity(target.workbenchDefaults.orfMaturity);
    }
  };

  const handleLoadActiveCaseIntoWorkbench = () => {
    setCustomIssueTitle(activeCase.title);
    setHasRiba(activeCase.workbenchDefaults.hasRiba);
    setHasGararOrMeysir(activeCase.workbenchDefaults.hasGararOrMeysir);
    setHasLifeOrLineageHarm(activeCase.workbenchDefaults.hasLifeOrLineageHarm);
    setKiyasMatch(activeCase.workbenchDefaults.kiyasMatch);
    setMaslahatLevel(activeCase.workbenchDefaults.maslahatLevel);
    setOrfMaturity(activeCase.workbenchDefaults.orfMaturity);
  };

  const handleResetWorkbench = () => {
    setCustomIssueTitle('');
    setHasRiba(false);
    setHasGararOrMeysir(false);
    setHasLifeOrLineageHarm(false);
    setKiyasMatch('tam');
    setMaslahatLevel('haciyyat');
    setOrfMaturity('sahih-denetimli');
  };

  const evaluation = useMemo(
    () =>
      evaluateWorkbench({
        hasRiba,
        hasGararOrMeysir,
        hasLifeOrLineageHarm,
        kiyasMatch,
        maslahatLevel,
        orfMaturity,
      }),
    [
      hasRiba,
      hasGararOrMeysir,
      hasLifeOrLineageHarm,
      kiyasMatch,
      maslahatLevel,
      orfMaturity,
    ],
  );

  const linkedUsulForCase = useMemo(
    () => USUL_SOURCES.filter((u) => activeCase.linkedUsulIds.includes(u.id)),
    [activeCase],
  );

  const linkedKaidelerForCase = useMemo(
    () => MECELLE_KAIDELERI.filter((k) => activeCase.linkedKaideIds.includes(k.id)),
    [activeCase],
  );

  const linkedMeselelerForCase = useMemo(
    () => FIQH_MESELELER.filter((m) => activeCase.linkedMeseleIds.includes(m.id)),
    [activeCase],
  );

  const workbenchUsulSources = useMemo(
    () => USUL_SOURCES.filter((u) => evaluation.triggeredUsulIds.includes(u.id)),
    [evaluation],
  );

  const workbenchKaideler = useMemo(
    () => MECELLE_KAIDELERI.filter((k) => evaluation.triggeredKaideIds.includes(k.id)),
    [evaluation],
  );

  const buildReportText = () => {
    const subject = customIssueTitle.trim() || activeCase.title;
    return [
      `Çağdaş Nevâzil Analiz Raporu — ${subject}`,
      `Model Referansı: ${activeCase.code} (${activeCase.category})`,
      '',
      `1. Hüküm Sınıfı: ${evaluation.verdictClass}`,
      `2. Baskın Klasik Usûl Mekanizması: ${evaluation.primaryUsulInstrument}`,
      `3. Destekleyici İlkeler: ${evaluation.secondaryInstruments.join(' · ')}`,
      '',
      '4. Usûlî Gerekçe:',
      evaluation.reasoning,
      '',
      '5. Uygulama ve İhtiyat Şartları:',
      ...evaluation.conditions.map((c, idx) => `   ${idx + 1}. ${c}`),
      '',
      `6. İlgili Kaideler: ${workbenchKaideler.map((k) => `Mecelle md. ${k.articleNumber}`).join(', ')}`,
    ].join('\n');
  };

  const handleCopyReport = async () => {
    try {
      await navigator.clipboard.writeText(buildReportText());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSaveReport = () => {
    if (!onSaveOutlineToDefterim) return;
    const subject = customIssueTitle.trim() || activeCase.title;
    onSaveOutlineToDefterim(`Çağdaş Usûl Analizi: ${subject}`, buildReportText());
    setSaved(true);
    setTimeout(() => setSaved(false), 2400);
  };

  const techCount = CONTEMPORARY_CASE_MODELS.filter(
    (c) => c.category === 'Teknoloji & Ekonomi',
  ).length;
  const bioCount = CONTEMPORARY_CASE_MODELS.filter(
    (c) => c.category === 'Biyoetik & Tıp',
  ).length;

  return (
    <div className="space-y-14">
      {/* Section 1: Framework Header, Case Selector & Interactive D3 Classical-to-Modern Model */}
      <section ref={diagramSectionRef} className="space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
          <div className="max-w-3xl">
            <p className="text-xs font-medium text-[#57534E] mb-2">
              Çağdaş Nevâzil Analiz Çerçevesi · Kıyâs, Maslahat, Örf, İstihsan ve Sedd-i Zerâi’ Modeli
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1C1917] leading-tight headline-balance">
              Modern Teknoloji, Ekonomi ve Biyoetik Meselelerinde Klasik Usûl Uygulama Modeli
            </h2>
            <p className="mt-2.5 text-sm sm:text-[15.5px] text-[#44403C] leading-relaxed">
              Kripto paralar, gen düzenleme (CRISPR), organ nakli, yapay zekâ ve modern finans gibi
              güncel olguların klasik fıkıh usûlünün dört ana köprüsü üzerinden nasıl tahlil edilip
              şartlı hükme bağlandığını canlı vaka örnekleriyle inceleyin.
            </p>
          </div>

          {/* Domain Filter */}
          <div className="space-y-1.5 shrink-0">
            <span className="block text-[11px] font-medium text-[#78716C]">Alan Filtresi</span>
            <div
              role="tablist"
              aria-label="Çağdaş mesele alanı"
              className="inline-flex items-center p-1 bg-[#F1EDE4] border border-[#E3DDD1] rounded-md"
            >
              {(
                [
                  { id: 'Tümü', count: CONTEMPORARY_CASE_MODELS.length },
                  { id: 'Teknoloji & Ekonomi', count: techCount },
                  { id: 'Biyoetik & Tıp', count: bioCount },
                ] as const
              ).map((item) => {
                const active = categoryFilter === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      setCategoryFilter(item.id);
                      if (item.id !== 'Tümü') {
                        const firstInCat = CONTEMPORARY_CASE_MODELS.find(
                          (c) => c.category === item.id,
                        );
                        if (firstInCat && activeCase.category !== item.id) {
                          handleSelectCase(firstInCat.id);
                        }
                      }
                    }}
                    className={`px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-white text-[#1C1917] shadow-xs font-semibold'
                        : 'text-[#57534E] hover:text-[#1C1917]'
                    }`}
                  >
                    <span>{item.id}</span>
                    <span className="ml-1 font-mono text-[11px] text-[#78716C] tabular-nums">
                      ({item.count})
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Case Selector Strip */}
        <div
          role="tablist"
          aria-label="Güncel vaka seçimi"
          className="flex items-center gap-1.5 overflow-x-auto pb-1"
        >
          {visibleCases.map((c) => {
            const active = c.id === activeCase.id;
            return (
              <button
                key={c.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleSelectCase(c.id)}
                className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#1C1917] text-white'
                    : 'bg-[#F1EDE4] text-[#57534E] hover:text-[#1C1917] hover:bg-[#E7E0D2]'
                }`}
              >
                <span
                  className={`font-mono text-[11px] mr-1.5 tabular-nums ${
                    active ? 'text-[#A7F3D0]' : 'text-[#14532D]'
                  }`}
                >
                  {c.code}
                </span>
                <span>{c.label}</span>
              </button>
            );
          })}
        </div>

        {/* Interactive D3.js Architecture Diagram */}
        <UsulTranslationDiagram
          activeCase={activeCase}
          activeNodeId={activeNodeId}
          onSelectNode={setActiveNodeId}
        />

        {/* Synchronized Stage Reading Sheet */}
        <div className="bg-white border border-[#E3DDD1] rounded-md p-6 sm:p-8 space-y-7">
          {/* Header of Selected Stage & Case */}
          <div className="pb-5 border-b border-[#EFEAE0] flex flex-col lg:flex-row lg:items-start justify-between gap-4">
            <div className="max-w-3xl">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#57534E] mb-2">
                <span className="font-mono font-semibold text-[#14532D] tabular-nums">
                  Aşama {activeNodeMeta.order} / 06
                </span>
                <span aria-hidden="true">·</span>
                <span>{activeNodeMeta.role}</span>
                <span aria-hidden="true">·</span>
                <span className="font-medium text-[#1E3A5F]">{activeCase.title}</span>
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917] leading-snug">
                {activeNodeMeta.title}
              </h3>
              <p
                dir="rtl"
                lang="ar"
                className="mt-1 font-serif text-lg text-[#78716C] text-left"
              >
                {activeNodeMeta.arabic} — {activeCase.arabicTitle}
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                disabled={activeNodeIdx <= 0}
                onClick={() =>
                  setActiveNodeId(USUL_MODEL_NODES[Math.max(0, activeNodeIdx - 1)].id)
                }
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#1C1917] bg-[#FAF8F3] border border-[#D6CEBE] hover:border-[#14532D] disabled:opacity-40 disabled:cursor-not-allowed rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Önceki Aşama</span>
              </button>
              <button
                type="button"
                disabled={activeNodeIdx >= USUL_MODEL_NODES.length - 1}
                onClick={() =>
                  setActiveNodeId(
                    USUL_MODEL_NODES[Math.min(USUL_MODEL_NODES.length - 1, activeNodeIdx + 1)].id,
                  )
                }
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-white bg-[#14532D] hover:bg-[#0F3F22] disabled:opacity-40 disabled:cursor-not-allowed rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>Sonraki Aşama</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Stage-Specific Deep Content */}
          {activeNodeId === 'tasavvur' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7 space-y-5">
                <div>
                  <h4 className="text-xs font-semibold text-[#57534E] mb-1.5">
                    Temel Fıkhî Mesele Sorusu
                  </h4>
                  <p className="font-serif text-xl font-semibold text-[#1C1917] leading-snug">
                    {activeCase.coreQuestion}
                  </p>
                </div>
                <div className="pt-4 border-t border-[#EFEAE0]">
                  <h4 className="text-xs font-semibold text-[#57534E] mb-1.5">
                    Teknik / Bilimsel Tasavvur (Gerçekliğin Tespiti)
                  </h4>
                  <p className="text-sm sm:text-[15px] text-[#292524] leading-[1.78]">
                    <GlossaryText text={activeCase.technicalSummary} />
                  </p>
                </div>
                <div className="pt-4 border-t border-[#EFEAE0]">
                  <h4 className="text-xs font-semibold text-[#14532D] mb-1.5">
                    Fıkhî Tekyîf (Klasik Kavramlara Yerleştirme)
                  </h4>
                  <p className="text-sm sm:text-[15px] text-[#292524] leading-[1.78]">
                    <GlossaryText text={activeCase.tekyif} />
                  </p>
                </div>
              </div>

              <div className="lg:col-span-5 space-y-3">
                <h4 className="text-xs font-semibold text-[#57534E]">
                  Dört Mezhebin Bu Meseledeki Usûl Refleksi
                </h4>
                <dl className="divide-y divide-[#EFEAE0] border-y border-[#E3DDD1]">
                  {MADHHAB_IDS.map((mId) => (
                    <div key={mId} className="py-3">
                      <dt className="text-xs font-semibold text-[#1C1917]">
                        {MADHHAB_META[mId].name} Ekolü
                      </dt>
                      <dd className="mt-1 text-xs text-[#44403C] leading-relaxed">
                        <GlossaryText text={activeCase.madhhabLenses[mId]} />
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          )}

          {activeNodeId === 'kiyas' && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs text-[#57534E]">
                <span>
                  Uygulama Derecesi:{' '}
                  <strong className="text-[#14532D]">{activeCase.kiyas.strength}</strong>
                </span>
                <span className="font-serif italic">Kaynak: {activeCase.kiyas.classicalRef}</span>
              </div>

              {/* 4-Pillar Kiyas Table (Asl -> Illet -> Fer' -> Tahkik) */}
              <div className="overflow-x-auto border border-[#E3DDD1] rounded-md">
                <table className="w-full min-w-[680px] text-left border-collapse">
                  <thead>
                    <tr className="bg-[#FAF8F3] border-b border-[#D6CEBE] text-xs font-semibold text-[#57534E]">
                      <th scope="col" className="px-4 py-3 w-[190px]">
                        Kıyâs Rükünleri
                      </th>
                      <th scope="col" className="px-4 py-3">
                        {activeCase.label} Uygulaması
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EFEAE0] text-sm">
                    <tr>
                      <td className="px-4 py-3.5 align-top font-semibold text-[#1C1917]">
                        01. Asl (Klasik Dayanak)
                      </td>
                      <td className="px-4 py-3.5 text-[#292524] leading-relaxed">
                        <GlossaryText text={activeCase.kiyas.asl} />
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3.5 align-top font-semibold text-[#14532D]">
                        02. İllet (Ortak Hukukî Gerekçe)
                      </td>
                      <td className="px-4 py-3.5 text-[#292524] leading-relaxed">
                        <GlossaryText text={activeCase.kiyas.illet} />
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3.5 align-top font-semibold text-[#1E3A5F]">
                        03. Fer’ (Modern Mesele)
                      </td>
                      <td className="px-4 py-3.5 text-[#292524] leading-relaxed">
                        <GlossaryText text={activeCase.kiyas.fer} />
                      </td>
                    </tr>
                    <tr className="bg-[#FAF8F3]/70">
                      <td className="px-4 py-3.5 align-top font-semibold text-[#1C1917]">
                        04. Tahkîku’l-Menât Sonucu
                      </td>
                      <td className="px-4 py-3.5 text-[#292524] leading-relaxed font-medium">
                        <GlossaryText text={activeCase.kiyas.tahkikResult} />
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeNodeId === 'maslahat' && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="text-sm sm:text-[15px] text-[#292524] leading-[1.78] max-w-3xl">
                  <span className="font-semibold text-[#14532D]">
                    [{activeCase.maslahat.tier} Basamağı]{' '}
                  </span>
                  <GlossaryText text={activeCase.maslahat.summary} />
                </p>
                <span className="font-serif italic text-xs text-[#57534E]">
                  {activeCase.maslahat.classicalRef}
                </span>
              </div>

              {/* 5 Fundamental Makasid Impact Matrix */}
              <div className="overflow-x-auto border border-[#E3DDD1] rounded-md">
                <table className="w-full min-w-[680px] text-left border-collapse">
                  <thead>
                    <tr className="bg-[#FAF8F3] border-b border-[#D6CEBE] text-xs font-semibold text-[#57534E]">
                      <th scope="col" className="px-4 py-3 w-[190px]">
                        Makâsıd İlkesi
                      </th>
                      <th scope="col" className="px-4 py-3 w-[195px]">
                        Etki Değerlendirmesi
                      </th>
                      <th scope="col" className="px-4 py-3">
                        Maslahat / Mefsedet Gerekçesi
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EFEAE0] text-sm">
                    {activeCase.maslahat.makasidImpact.map((row) => (
                      <tr key={row.pillar}>
                        <td className="px-4 py-3 align-top">
                          <span className="block font-semibold text-[#1C1917]">{row.pillar}</span>
                          <span className="text-xs text-[#78716C]">{row.turkishLabel}</span>
                        </td>
                        <td
                          className={`px-4 py-3 align-top text-xs ${getMakasidStatusTone(row.status)}`}
                        >
                          {row.status}
                        </td>
                        <td className="px-4 py-3 align-top text-xs sm:text-[13.5px] text-[#292524] leading-relaxed">
                          <GlossaryText text={row.note} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeNodeId === 'orf' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-5 bg-[#FAF8F3] border border-[#E3DDD1] rounded-md space-y-2">
                  <span className="block text-xs font-semibold text-[#14532D]">
                    Sahih Örf (Şer’an Muteber Modern Teamül)
                  </span>
                  <p className="text-sm text-[#292524] leading-[1.75]">
                    <GlossaryText text={activeCase.orf.sahihOrf} />
                  </p>
                </div>

                <div className="p-5 bg-[#FAF8F3] border border-[#E3DDD1] rounded-md space-y-2">
                  <span className="block text-xs font-semibold text-[#9A3412]">
                    Fâsid Örf (Nassa Aykırı Olduğu İçin Reddedilen Uygulama)
                  </span>
                  <p className="text-sm text-[#292524] leading-[1.75]">
                    <GlossaryText text={activeCase.orf.fasidOrf} />
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-[#EFEAE0] flex flex-col sm:flex-row sm:items-baseline justify-between gap-3">
                <div className="max-w-3xl">
                  <span className="block text-xs font-semibold text-[#1E3A5F] mb-1">
                    Teğayyür-i Ezmân (Zamanın ve Şartların Değişimiyle Hüküm Revizyonu)
                  </span>
                  <p className="text-sm text-[#44403C] leading-relaxed">
                    <GlossaryText text={activeCase.orf.zamanDegisimi} />
                  </p>
                </div>
                <span className="font-serif italic text-xs text-[#78716C] shrink-0">
                  {activeCase.orf.classicalRef}
                </span>
              </div>
            </div>
          )}

          {activeNodeId === 'denge' && (
            <div className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-5 bg-[#FAF8F3] border border-[#E3DDD1] rounded-md space-y-2">
                  <span className="block text-xs font-semibold text-[#14532D]">
                    İstihsan Kapısı · Adalet ve Kolaylık İstisnası
                  </span>
                  <p className="text-sm text-[#292524] leading-[1.75]">
                    <GlossaryText text={activeCase.denge.istihsanRole} />
                  </p>
                </div>

                <div className="p-5 bg-[#FAF8F3] border border-[#E3DDD1] rounded-md space-y-2">
                  <span className="block text-xs font-semibold text-[#9A3412]">
                    Sedd-i Zerâi’ Kalkanı · Sistemik Zarar ve İstismar Freni
                  </span>
                  <p className="text-sm text-[#292524] leading-[1.75]">
                    <GlossaryText text={activeCase.denge.seddiZeraiRole} />
                  </p>
                </div>
              </div>

              <p className="font-serif italic text-xs text-[#57534E]">
                Klasik Dayanak: {activeCase.denge.classicalRef}
              </p>
            </div>
          )}

          {activeNodeId === 'hukum' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <div className="p-5 bg-[#FAF8F3] border border-[#E3DDD1] rounded-md space-y-2">
                  <span className="block text-xs font-semibold text-[#14532D]">
                    01. Meşru ve Teşvik Edilen Alan
                  </span>
                  <p className="text-sm text-[#292524] leading-relaxed">
                    <GlossaryText text={activeCase.verdictBuckets.tesvik} />
                  </p>
                </div>

                <div className="p-5 bg-[#FAF8F3] border border-[#E3DDD1] rounded-md space-y-2">
                  <span className="block text-xs font-semibold text-[#1E3A5F]">
                    02. Şartlı Cevaz (Mukayyed Alan)
                  </span>
                  <p className="text-sm text-[#292524] leading-relaxed">
                    <GlossaryText text={activeCase.verdictBuckets.mukayyed} />
                  </p>
                </div>

                <div className="p-5 bg-[#FAF8F3] border border-[#E3DDD1] rounded-md space-y-2">
                  <span className="block text-xs font-semibold text-[#9A3412]">
                    03. Kat’î Yasak / Caiz Olmayan Alan
                  </span>
                  <p className="text-sm text-[#292524] leading-relaxed">
                    <GlossaryText text={activeCase.verdictBuckets.yasak} />
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-[#EFEAE0]">
                <span className="block text-xs font-semibold text-[#57534E] mb-1">
                  Kurumsal İçtihat ve Fıkıh Akademisi Referansları
                </span>
                <p className="text-sm text-[#292524] leading-relaxed">
                  {activeCase.institutionalRef}
                </p>
              </div>
            </div>
          )}

          {/* Cross-Links Bar to Usul Sources, Mecelle Maxims & Related Meseleler */}
          <div className="pt-5 border-t border-[#EFEAE0] grid grid-cols-1 md:grid-cols-3 gap-5 text-xs">
            <div>
              <span className="block font-semibold text-[#57534E] mb-2">
                İlgili Usûl Delilleri
              </span>
              <div className="flex flex-wrap gap-x-3 gap-y-1.5">
                {linkedUsulForCase.map((src) => (
                  <button
                    key={src.id}
                    type="button"
                    onClick={() => onSelectUsulSource?.(src.id)}
                    className="inline-flex items-center gap-1 text-[#14532D] hover:text-[#0F3F22] underline underline-offset-4 decoration-[#14532D]/35 hover:decoration-[#14532D] cursor-pointer"
                  >
                    <span>{src.name}</span>
                    <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="block font-semibold text-[#57534E] mb-2">
                İlgili Mecelle Kaideleri
              </span>
              <div className="flex flex-wrap gap-x-3 gap-y-1.5">
                {linkedKaidelerForCase.map((k) => (
                  <button
                    key={k.id}
                    type="button"
                    onClick={() => onOpenKaide?.(k.id)}
                    className="inline-flex items-center gap-1 text-[#1E3A5F] hover:text-[#14532D] underline underline-offset-4 decoration-[#1E3A5F]/35 hover:decoration-[#14532D] cursor-pointer"
                  >
                    <span className="font-mono tabular-nums">Md. {k.articleNumber}</span>
                    <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="block font-semibold text-[#57534E] mb-2">
                İlgili Mukayeseli Meseleler
              </span>
              <div className="flex flex-wrap gap-x-3 gap-y-1.5">
                {linkedMeselelerForCase.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => onOpenMesele?.(m)}
                    className="inline-flex items-center gap-1 text-[#1C1917] hover:text-[#14532D] underline underline-offset-4 decoration-[#C5BBA8] hover:decoration-[#14532D] cursor-pointer"
                  >
                    <span className="font-mono tabular-nums text-[#14532D]">{m.code}</span>
                    <span className="truncate max-w-[180px]">{m.title}</span>
                    <ArrowUpRight className="w-3 h-3 shrink-0" aria-hidden="true" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Interactive Nevazil Modeling Workbench */}
      <section className="space-y-6 pt-2 border-t border-[#D6CEBE]">
        <div className="pt-6 flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="max-w-3xl">
            <p className="text-xs font-medium text-[#57534E] mb-1.5">
              İnteraktif Uygulama Tezgâhı · Dört Klasik Kapıdan Geçen Usûl Sentezi
            </p>
            <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917]">
              Kendi Güncel Meseleni Klasik Usûlle Modelle
            </h3>
            <p className="mt-1.5 text-sm text-[#44403C] leading-relaxed">
              Herhangi bir yeni teknoloji, finans ürünü veya biyoetik uygulamanın teknik özelliklerini
              dört klasik kapıda işaretleyerek hangi usûl mekanizmasının (kıyâs, maslahat, örf,
              istihsan veya sedd-i zerâi’) baskın çıkacağını anlık olarak görün.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleLoadActiveCaseIntoWorkbench}
              className="px-3.5 py-2 text-xs font-medium text-[#1E3A5F] bg-[#F5F8FC] border border-[#1E3A5F]/25 hover:border-[#1E3A5F] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Aktif Vakayı Yükle ({activeCase.code})
            </button>
            <button
              type="button"
              onClick={handleResetWorkbench}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#57534E] hover:text-[#1C1917] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Sıfırla</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left 7 Cols: 4 Classical Diagnostic Gates */}
          <div className="lg:col-span-7 bg-white border border-[#E3DDD1] rounded-md p-6 space-y-6">
            <div>
              <label
                htmlFor="nevazil-workbench-title"
                className="block text-xs font-semibold text-[#1C1917] mb-1.5"
              >
                İncelenen Modern Mesele Başlığı
              </label>
              <input
                id="nevazil-workbench-title"
                type="text"
                value={customIssueTitle}
                onChange={(e) => setCustomIssueTitle(e.target.value)}
                placeholder={`Örn: ${activeCase.title}`}
                className="w-full bg-[#FAF8F3] border border-[#D6CEBE] rounded-md px-3.5 py-2 text-sm text-[#1C1917] placeholder:text-[#A8A29E] focus:outline-2 focus:outline-[#14532D]"
              />
            </div>

            {/* Gate 1: Nass Prohibitions */}
            <div className="pt-4 border-t border-[#EFEAE0] space-y-3">
              <span className="block text-xs font-semibold text-[#1C1917]">
                01. Kat’î Nass ve Aslî Yasak Taraması
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {[
                  {
                    id: 'riba',
                    label: 'Ribâ / Faiz Unsuru Var',
                    checked: hasRiba,
                    toggle: () => setHasRiba((v) => !v),
                  },
                  {
                    id: 'garar',
                    label: 'Garar-ı Fâhiş / Meysir',
                    checked: hasGararOrMeysir,
                    toggle: () => setHasGararOrMeysir((v) => !v),
                  },
                  {
                    id: 'life',
                    label: 'Can / Nesil / Kul Hakkı İhlali',
                    checked: hasLifeOrLineageHarm,
                    toggle: () => setHasLifeOrLineageHarm((v) => !v),
                  },
                ].map((flag) => (
                  <button
                    key={flag.id}
                    type="button"
                    role="checkbox"
                    aria-checked={flag.checked}
                    onClick={flag.toggle}
                    className={`px-3 py-2.5 text-left text-xs font-medium rounded-md border transition-colors flex items-center gap-2 cursor-pointer ${
                      flag.checked
                        ? 'bg-[#9A3412]/[0.07] border-[#9A3412] text-[#9A3412]'
                        : 'bg-[#FAF8F3] border-[#E3DDD1] text-[#44403C] hover:border-[#C5BBA8]'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 ${
                        flag.checked
                          ? 'bg-[#9A3412] border-[#9A3412] text-white'
                          : 'bg-white border-[#C4B9A5]'
                      }`}
                    >
                      {flag.checked && <Check className="w-3 h-3" />}
                    </span>
                    <span className="leading-snug">{flag.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Gate 2: Kiyas Match */}
            <div className="pt-4 border-t border-[#EFEAE0] space-y-2.5">
              <span className="block text-xs font-semibold text-[#1C1917]">
                02. Kıyâs ve Tahkîku’l-Menât (Klasik Asla İllet Uyumu)
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {(
                  [
                    { id: 'tam', label: 'Tam İllet Birliği', hint: 'Doğrudan Kıyâs' },
                    { id: 'kismi', label: 'Kısmî Benzerlik', hint: 'İstihsan / Tahkik' },
                    { id: 'yeni', label: 'Özgün Yeni Yapı', hint: 'Maslahat & İbâha' },
                  ] as const
                ).map((opt) => {
                  const active = kiyasMatch === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setKiyasMatch(opt.id)}
                      className={`p-3 text-left rounded-md border transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#14532D] border-[#14532D] text-white'
                          : 'bg-[#FAF8F3] border-[#E3DDD1] text-[#1C1917] hover:border-[#14532D]/50'
                      }`}
                    >
                      <span className="block text-xs font-semibold">{opt.label}</span>
                      <span
                        className={`block text-[11px] mt-0.5 ${
                          active ? 'text-[#D1FAE5]' : 'text-[#78716C]'
                        }`}
                      >
                        {opt.hint}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Gate 3: Maslahat Level */}
            <div className="pt-4 border-t border-[#EFEAE0] space-y-2.5">
              <span className="block text-xs font-semibold text-[#1C1917]">
                03. Makâsıdu’ş-Şerîa ve Maslahat Derecesi
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {(
                  [
                    { id: 'zaruriyyat', label: 'Zarûriyyât', hint: 'Hayatî Koruma' },
                    { id: 'haciyyat', label: 'Hâciyyât', hint: 'Yaygın İhtiyaç' },
                    { id: 'tahsiniyyat', label: 'Tahsîniyyât', hint: 'İyileştirme' },
                    { id: 'mefsedet', label: 'Mefsedet Baskın', hint: 'Ağır Zarar Riski' },
                  ] as const
                ).map((opt) => {
                  const active = maslahatLevel === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setMaslahatLevel(opt.id)}
                      className={`p-2.5 text-left rounded-md border transition-colors cursor-pointer ${
                        active
                          ? opt.id === 'mefsedet'
                            ? 'bg-[#9A3412] border-[#9A3412] text-white'
                            : 'bg-[#14532D] border-[#14532D] text-white'
                          : 'bg-[#FAF8F3] border-[#E3DDD1] text-[#1C1917] hover:border-[#14532D]/50'
                      }`}
                    >
                      <span className="block text-xs font-semibold">{opt.label}</span>
                      <span
                        className={`block text-[11px] mt-0.5 ${
                          active ? 'text-white/85' : 'text-[#78716C]'
                        }`}
                      >
                        {opt.hint}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Gate 4: Orf & Oversight */}
            <div className="pt-4 border-t border-[#EFEAE0] space-y-2.5">
              <span className="block text-xs font-semibold text-[#1C1917]">
                04. Örf Olgunluğu ve Kurumsal/Etik Denetim Durumu
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {(
                  [
                    { id: 'sahih-denetimli', label: 'Sahih Örf & Denetimli', hint: 'Şeffaf standart' },
                    { id: 'gelismekte', label: 'Gelişmekte / Kısmen', hint: 'Geçiş dönemi' },
                    { id: 'fasid-denetimsiz', label: 'Fâsid Örf / Denetimsiz', hint: 'İstismara açık' },
                  ] as const
                ).map((opt) => {
                  const active = orfMaturity === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setOrfMaturity(opt.id)}
                      className={`p-3 text-left rounded-md border transition-colors cursor-pointer ${
                        active
                          ? opt.id === 'fasid-denetimsiz'
                            ? 'bg-[#9A3412] border-[#9A3412] text-white'
                            : 'bg-[#1E3A5F] border-[#1E3A5F] text-white'
                          : 'bg-[#FAF8F3] border-[#E3DDD1] text-[#1C1917] hover:border-[#1E3A5F]/50'
                      }`}
                    >
                      <span className="block text-xs font-semibold">{opt.label}</span>
                      <span
                        className={`block text-[11px] mt-0.5 ${
                          active ? 'text-white/85' : 'text-[#78716C]'
                        }`}
                      >
                        {opt.hint}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right 5 Cols: Live Scholarly Synthesis Output */}
          <div className="lg:col-span-5 bg-white border border-[#E3DDD1] rounded-md p-6 space-y-5">
            <div className="pb-4 border-b border-[#EFEAE0]">
              <span className="block text-xs font-medium text-[#78716C] mb-1">
                Usûlî Sentez Çıktısı · {customIssueTitle.trim() || activeCase.label}
              </span>
              <h4 className={`font-serif text-2xl font-semibold leading-snug ${evaluation.toneClass}`}>
                {evaluation.verdictClass}
              </h4>
            </div>

            <div className="space-y-3">
              <div>
                <span className="block text-xs font-semibold text-[#57534E]">
                  Baskın Klasik Usûl Dayanağı
                </span>
                <p className="mt-0.5 text-sm font-semibold text-[#1C1917]">
                  {evaluation.primaryUsulInstrument}
                </p>
                <p className="mt-0.5 text-xs text-[#78716C]">
                  Destekleyici İlkeler: {evaluation.secondaryInstruments.join(' · ')}
                </p>
              </div>

              <div className="pt-3 border-t border-[#EFEAE0]">
                <span className="block text-xs font-semibold text-[#57534E] mb-1">
                  Metodolojik Gerekçe
                </span>
                <p className="text-xs sm:text-[13.5px] text-[#292524] leading-relaxed">
                  <GlossaryText text={evaluation.reasoning} />
                </p>
              </div>

              <div className="pt-3 border-t border-[#EFEAE0]">
                <span className="block text-xs font-semibold text-[#57534E] mb-1.5">
                  Hüküm ve İhtiyat Şartları
                </span>
                <ul className="space-y-1.5 text-xs text-[#44403C] leading-relaxed list-disc pl-4">
                  {evaluation.conditions.map((c, idx) => (
                    <li key={idx}>{c}</li>
                  ))}
                </ul>
              </div>

              <div className="pt-3 border-t border-[#EFEAE0] space-y-2">
                <span className="block text-xs font-semibold text-[#57534E]">
                  Tetiklenen Deliller ve Mecelle Kaideleri
                </span>
                <div className="flex flex-wrap gap-x-3 gap-y-1.5 text-xs">
                  {workbenchUsulSources.map((src) => (
                    <button
                      key={src.id}
                      type="button"
                      onClick={() => onSelectUsulSource?.(src.id)}
                      className="inline-flex items-center gap-1 text-[#14532D] hover:underline cursor-pointer"
                    >
                      <span>{src.name}</span>
                      <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                    </button>
                  ))}
                  {workbenchKaideler.map((k) => (
                    <button
                      key={k.id}
                      type="button"
                      onClick={() => onOpenKaide?.(k.id)}
                      className="inline-flex items-center gap-1 text-[#1E3A5F] hover:underline cursor-pointer"
                    >
                      <span className="font-mono tabular-nums">Mecelle md. {k.articleNumber}</span>
                      <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Export / Save Actions */}
            <div className="pt-4 border-t border-[#EFEAE0] flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleCopyReport}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#1C1917] bg-[#FAF8F3] border border-[#D6CEBE] hover:border-[#14532D] hover:text-[#14532D] rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#14532D]" aria-hidden="true" />
                    <span>Kopyalandı</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Raporu Kopyala</span>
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
        </div>
      </section>

      {/* Section 3: Comparative Atlas of All 6 Contemporary Domains */}
      <section className="space-y-5 pt-2 border-t border-[#D6CEBE]">
        <div className="pt-6">
          <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917]">
            6 Güncel Alanın Klasik Usûl Karşılaştırma Atlası
          </h3>
          <p className="mt-1 text-sm text-[#57534E]">
            Herhangi bir satıra tıklayarak o meseleyi yukarıdaki interaktif D3.js uygulama modeline
            yükleyebilirsiniz.
          </p>
        </div>

        <div className="bg-white border border-[#E3DDD1] rounded-md overflow-x-auto">
          <table className="w-full min-w-[860px] text-left border-collapse">
            <thead>
              <tr className="bg-[#FAF8F3] border-b border-[#D6CEBE] text-xs font-semibold text-[#57534E]">
                <th scope="col" className="px-4 py-3.5 w-[180px]">
                  Güncel Mesele
                </th>
                <th scope="col" className="px-4 py-3.5 w-[180px]">
                  Kıyâs İlleti
                </th>
                <th scope="col" className="px-4 py-3.5 w-[140px]">
                  Maslahat Düzeyi
                </th>
                <th scope="col" className="px-4 py-3.5">
                  Sahih Örf Sınırı
                </th>
                <th scope="col" className="px-4 py-3.5">
                  Şartlı Hüküm Özeti
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EFEAE0] text-xs">
              {CONTEMPORARY_CASE_MODELS.map((item) => {
                const isSelected = item.id === activeCase.id;
                return (
                  <tr
                    key={item.id}
                    onClick={() => {
                      handleSelectCase(item.id);
                      diagramSectionRef.current?.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start',
                      });
                    }}
                    className={`cursor-pointer transition-colors ${
                      isSelected ? 'bg-[#14532D]/[0.05]' : 'hover:bg-[#FAF8F3]'
                    }`}
                  >
                    <td className="px-4 py-3.5 align-top">
                      <span className="font-mono text-[11px] text-[#14532D] font-semibold tabular-nums block">
                        {item.code} · {item.category}
                      </span>
                      <span className="font-serif text-sm font-semibold text-[#1C1917] block mt-0.5">
                        {item.label}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 align-top text-[#292524] leading-relaxed">
                      <span className="block font-semibold text-[#1E3A5F] mb-0.5">
                        {item.kiyas.strength}
                      </span>
                      <span className="line-clamp-3">{item.kiyas.illet}</span>
                    </td>
                    <td className="px-4 py-3.5 align-top font-semibold text-[#14532D]">
                      {item.maslahat.tier}
                    </td>
                    <td className="px-4 py-3.5 align-top text-[#44403C] leading-relaxed">
                      <span className="line-clamp-3">{item.orf.sahihOrf}</span>
                    </td>
                    <td className="px-4 py-3.5 align-top text-[#292524] leading-relaxed">
                      <span className="line-clamp-3">{item.verdictBuckets.mukayyed}</span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
