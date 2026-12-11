import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  Check,
  Copy,
  NotebookPen,
  RotateCcw,
  Scale,
  Search,
} from 'lucide-react';
import { FIQH_MESELELER } from '../data/meseleler';
import {
  DEFAULT_ZEKAT_INPUT,
  EMPTY_ZEKAT_INPUT,
  ZEKAT_FOUR_SCHOOL_RULES,
  ZEKAT_PRESET_SCENARIOS,
  calculateFourSchoolZekat,
  karatMultiplier,
  type GoldKarat,
  type NisapCriterionMode,
  type TraderStyleMode,
  type YearBasisMode,
  type ZekatInput,
} from '../data/zekatEngine';
import type { FiqhMesele, MadhhabId } from '../types/fiqh';
import { GlossaryText } from './GlossaryText';

export interface ZekatHesaplayiciViewProps {
  bookmarkedMeseleIds: string[];
  onToggleMeseleBookmark: (id: string) => void;
  onSelectMesele: (mesele: FiqhMesele) => void;
  onOpenMeseleInIstisare: (mesele: FiqhMesele) => void;
  onSaveZekatNote?: (title: string, citationRef: string, content: string) => void;
}

type ZekatSubTab = 'hesaplayici' | 'kurallar' | 'meseleler';

const SCHOOL_ORDER: MadhhabId[] = ['hanefi', 'safii', 'maliki', 'hanbeli'];
const KARAT_OPTIONS: GoldKarat[] = [24, 22, 18, 14];

function formatTL(amount: number): string {
  return `${new Intl.NumberFormat('tr-TR', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount)} TL`;
}

function formatGrams(grams: number): string {
  return `${new Intl.NumberFormat('tr-TR', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(grams)} gr`;
}

function parseNumericInput(value: string): number {
  const normalized = value.replace(',', '.').trim();
  if (!normalized) return 0;
  const parsed = Number(normalized);
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : 0;
}

export function ZekatHesaplayiciView({
  bookmarkedMeseleIds,
  onToggleMeseleBookmark,
  onSelectMesele,
  onOpenMeseleInIstisare,
  onSaveZekatNote,
}: ZekatHesaplayiciViewProps) {
  const [subTab, setSubTab] = useState<ZekatSubTab>('hesaplayici');
  const [input, setInput] = useState<ZekatInput>({ ...DEFAULT_ZEKAT_INPUT });
  const [activePresetId, setActivePresetId] = useState<string>('preset-standart-mukellef');
  const [focusedSchool, setFocusedSchool] = useState<MadhhabId>('hanefi');
  const [copiedReport, setCopiedReport] = useState(false);
  const [savedReport, setSavedReport] = useState(false);
  const [meseleQuery, setMeseleQuery] = useState('');

  const result = useMemo(() => calculateFourSchoolZekat(input), [input]);

  const zekatMeseleler = useMemo(() => {
    return FIQH_MESELELER.filter((m) => {
      const hay = `${m.id} ${m.title} ${m.summary}`.toLocaleLowerCase('tr');
      return (
        hay.includes('zekât') ||
        hay.includes('zekat') ||
        hay.includes('nisap') ||
        hay.includes('nisâb') ||
        hay.includes('öşür') ||
        hay.includes('fitre')
      );
    });
  }, []);

  const filteredZekatMeseleler = useMemo(() => {
    const q = meseleQuery.trim().toLocaleLowerCase('tr');
    if (!q) return zekatMeseleler;
    return zekatMeseleler.filter(
      (m) =>
        m.title.toLocaleLowerCase('tr').includes(q) ||
        m.summary.toLocaleLowerCase('tr').includes(q) ||
        m.code.toLocaleLowerCase('tr').includes(q),
    );
  }, [zekatMeseleler, meseleQuery]);

  const updateField = <K extends keyof ZekatInput>(field: K, value: ZekatInput[K]) => {
    setActivePresetId('');
    setInput((prev) => ({ ...prev, [field]: value }));
  };

  const updatePrice = (field: keyof ZekatInput['prices'], value: number) => {
    setInput((prev) => ({
      ...prev,
      prices: { ...prev.prices, [field]: value },
    }));
  };

  const handleApplyPreset = (presetId: string) => {
    const preset = ZEKAT_PRESET_SCENARIOS.find((p) => p.id === presetId);
    if (!preset) return;
    setActivePresetId(preset.id);
    // Keep user's current metal prices while loading scenario quantities
    setInput({
      ...preset.input,
      prices: { ...input.prices },
    });
    setSubTab('hesaplayici');
  };

  const handleReset = () => {
    setActivePresetId('');
    setInput({
      ...EMPTY_ZEKAT_INPUT,
      prices: { ...input.prices },
    });
  };

  const buildReportText = (): string => {
    const lines: string[] = [
      'DÖRT MEZHEBE GÖRE ZEKÂT HESAPLAMA ÖZETİ',
      `Birim Fiyatlar: 24 Ayar Altın ${formatTL(input.prices.gold24PerGram)}/gr · Gümüş ${formatTL(input.prices.silverPerGram)}/gr`,
      `Toplam Brüt Varlık: ${formatTL(result.totalGrossAssetsTL)} · Toplam Borç: ${formatTL(result.totalDebtsTL)} · Oran: %${result.ratePercent}`,
      '',
    ];
    for (const sId of SCHOOL_ORDER) {
      const s = result.schools[sId];
      lines.push(
        `— ${s.schoolName}: ${s.isEligible ? formatTL(s.zekatDueTL) : '0 TL (Nisap Altında)'}`,
        `  Uygulanan Nisap: ${s.appliedNisapLabel} (${formatTL(s.appliedNisapTL)})`,
        `  Brüt Zekât Varlığı: ${formatTL(s.grossZakatableTL)} | Düşülen Borç: ${formatTL(s.deductedDebtTL)} | Net Matrah: ${formatTL(s.netZakatableTL)}`,
        `  Klasik Kaynak: ${s.classicalSource}`,
        '',
      );
    }
    return lines.join('\n').trim();
  };

  const handleCopyReport = async () => {
    try {
      await navigator.clipboard.writeText(buildReportText());
      setCopiedReport(true);
      setTimeout(() => setCopiedReport(false), 1800);
    } catch {
      // Ignore clipboard failures
    }
  };

  const handleSaveReport = () => {
    if (!onSaveZekatNote) return;
    const summaryRange =
      result.minZekatTL === result.maxZekatTL
        ? formatTL(result.minZekatTL)
        : `${formatTL(result.minZekatTL)} – ${formatTL(result.maxZekatTL)}`;
    onSaveZekatNote(
      `Dört Mezhep Zekât Hesabı (${summaryRange})`,
      `Zekât Modülü · Nisap: Altın 80,18g/85g · Gümüş 561,2g/595g`,
      buildReportText(),
    );
    setSavedReport(true);
    setTimeout(() => setSavedReport(false), 2000);
  };

  const hanefiGoldNisapTL = 80.18 * input.prices.gold24PerGram;
  const cumhurGoldNisapTL = 85.0 * input.prices.gold24PerGram;
  const hanefiSilverNisapTL = 561.2 * input.prices.silverPerGram;
  const cumhurSilverNisapTL = 595.0 * input.prices.silverPerGram;

  const activeSchoolDetail = result.schools[focusedSchool];

  return (
    <div className="max-w-[1240px] mx-auto px-5 sm:px-8 pt-10 pb-20 space-y-8">
      {/* Editorial Header */}
      <section className="pb-6 border-b border-[#E3DDD1] space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl">
            <p className="text-xs font-medium text-[#14532D] tracking-wide mb-3">
              Kitâbü’z-Zekât · Nisâb, Dammü’l-Emvâl, Ziynet, Ticaret Malları ve Borç Mahsubu
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#1C1917] leading-[1.08] tracking-tight headline-balance">
              Dört Mezhebe Göre Zekât Hesaplama
            </h1>
            <p className="mt-4 text-base text-[#44403C] leading-[1.72]">
              Altın, gümüş, ziynet eşyası, nakit, ticaret malları, sağlam alacaklar ve borçlarınızı
              girerek Hanefî, Şâfiî, Mâlikî ve Hanbelî mezheplerinin nisap standartlarına ve fıkhî
              ictihatlarına göre ödenecek zekât tutarlarını yan yana karşılaştırın.
            </p>
          </div>
        </div>

        {/* 4-Column Live Nisap Operational Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 border-y border-[#E3DDD1] divide-y lg:divide-y-0 lg:divide-x divide-[#E3DDD1]">
          <div className="py-4 pr-4 lg:px-5 first:lg:pl-0">
            <span className="block font-mono text-xl sm:text-2xl font-medium text-[#1C1917] tabular-nums">
              {formatTL(hanefiGoldNisapTL)}
            </span>
            <span className="mt-1 block text-xs text-[#57534E]">
              Hanefî Altın Nisâbı (80,18 gr · 20 Miskal)
            </span>
          </div>

          <div className="py-4 pl-4 lg:px-5">
            <span className="block font-mono text-xl sm:text-2xl font-medium text-[#1C1917] tabular-nums">
              {formatTL(cumhurGoldNisapTL)}
            </span>
            <span className="mt-1 block text-xs text-[#57534E]">
              Cumhur Altın Nisâbı (85,00 gr · Şâfiî/Mâlikî/Hanbelî)
            </span>
          </div>

          <div className="py-4 pr-4 lg:px-5">
            <span className="block font-mono text-xl sm:text-2xl font-medium text-[#1C1917] tabular-nums">
              {formatTL(hanefiSilverNisapTL)} / {formatTL(cumhurSilverNisapTL)}
            </span>
            <span className="mt-1 block text-xs text-[#57534E]">
              Gümüş Nisâbı (561,2 gr Hanefî · 595 gr Cumhur)
            </span>
          </div>

          <div className="py-4 pl-4 lg:px-5 last:lg:pr-0">
            <span className="block font-mono text-xl sm:text-2xl font-medium text-[#14532D] tabular-nums">
              %{result.ratePercent}
            </span>
            <span className="mt-1 block text-xs text-[#57534E]">
              {input.yearBasis === 'lunar'
                ? 'Kamerî Yıl Oranı (1/40 · Kırkta Bir)'
                : 'Şemsî / Miladî Yıl Düzeltilmiş Oran'}
            </span>
          </div>
        </div>

        {/* 3 Sub-Tabs */}
        <div
          role="tablist"
          aria-label="Zekât modülü sekmeleri"
          className="flex items-center gap-1.5 overflow-x-auto pb-1"
        >
          {(
            [
              { id: 'hesaplayici', label: '01. Dört Mezhep Zekât Hesaplayıcı' },
              { id: 'kurallar', label: '02. Dört Mezhep Zekât Kuralları ve İhtilaf Cetveli' },
              {
                id: 'meseleler',
                label: `03. İlgili Zekât Meseleleri (${zekatMeseleler.length})`,
              },
            ] as { id: ZekatSubTab; label: string }[]
          ).map((tab) => {
            const active = subTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSubTab(tab.id)}
                className={`relative px-4 py-2.5 text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  active
                    ? 'text-[#1C1917] font-semibold'
                    : 'text-[#57534E] hover:text-[#1C1917]'
                }`}
              >
                {tab.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 bottom-0 h-[2px] bg-[#14532D] transition-opacity ${
                    active ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </button>
            );
          })}
        </div>
      </section>

      {/* ================================================================= */}
      {/* TAB 01: INTERACTIVE FOUR-SCHOOL ZEKÂT CALCULATOR                  */}
      {/* ================================================================= */}
      {subTab === 'hesaplayici' && (
        <div className="space-y-6">
          {/* Quick Scenario Presets Strip */}
          <div className="bg-white border border-[#E3DDD1] rounded-md p-4 sm:p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs font-semibold text-[#1C1917]">
                  Hazır Fıkhî Senaryolar (Mezhep Farklarını Tek Tıkla Test Edin)
                </p>
                <p className="mt-0.5 text-xs text-[#57534E]">
                  Borç mahsubu, ziynet eşyası, altın–gümüş birleştirme ve Mâlikî ilave mülk
                  farklarını anında gözlemleyin.
                </p>
              </div>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#57534E] bg-[#F9F7F2] border border-[#D6CEBE] hover:border-[#1C1917] hover:text-[#1C1917] rounded-md whitespace-nowrap shrink-0 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Değerleri Sıfırla</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 pt-1">
              {ZEKAT_PRESET_SCENARIOS.map((scenario) => {
                const active = activePresetId === scenario.id;
                return (
                  <button
                    key={scenario.id}
                    type="button"
                    onClick={() => handleApplyPreset(scenario.id)}
                    className={`text-left p-3 rounded-md border transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#1C1917] text-white border-[#1C1917]'
                        : 'bg-[#F9F7F2] text-[#1C1917] border-[#E3DDD1] hover:border-[#14532D]'
                    }`}
                  >
                    <span
                      className={`text-[11px] font-medium block ${
                        active ? 'text-[#86EFAC]' : 'text-[#14532D]'
                      }`}
                    >
                      {scenario.shortTag}
                    </span>
                    <span className="mt-0.5 block text-xs font-semibold leading-snug">
                      {scenario.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Main 12-Column Split: Inputs (5 cols) | 4-School Results (7 cols) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* LEFT COLUMN: Asset, Price & Debt Inputs */}
            <div className="lg:col-span-5 space-y-5">
              {/* 1. Prices & Usûl Settings */}
              <div className="bg-white border border-[#E3DDD1] rounded-md p-5 space-y-4">
                <h2 className="font-serif text-xl font-semibold text-[#1C1917] pb-2.5 border-b border-[#EFEAE0]">
                  1. Birim Fiyatlar ve Hesap Ölçütü
                </h2>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="zekat-gold-price"
                      className="block text-xs font-medium text-[#44403C] mb-1"
                    >
                      24 Ayar Altın (TL/gr)
                    </label>
                    <input
                      id="zekat-gold-price"
                      type="number"
                      min={0}
                      step={10}
                      value={input.prices.gold24PerGram || ''}
                      onChange={(e) => updatePrice('gold24PerGram', parseNumericInput(e.target.value))}
                      className="w-full bg-[#F9F7F2] border border-[#D6CEBE] rounded-md px-3 py-2 text-sm font-mono tabular-nums text-[#1C1917] focus:outline-2 focus:outline-[#14532D]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="zekat-silver-price"
                      className="block text-xs font-medium text-[#44403C] mb-1"
                    >
                      Has Gümüş (TL/gr)
                    </label>
                    <input
                      id="zekat-silver-price"
                      type="number"
                      min={0}
                      step={1}
                      value={input.prices.silverPerGram || ''}
                      onChange={(e) => updatePrice('silverPerGram', parseNumericInput(e.target.value))}
                      className="w-full bg-[#F9F7F2] border border-[#D6CEBE] rounded-md px-3 py-2 text-sm font-mono tabular-nums text-[#1C1917] focus:outline-2 focus:outline-[#14532D]"
                    />
                  </div>
                </div>

                {/* Nisap Criterion Selector */}
                <div>
                  <span className="block text-xs font-medium text-[#44403C] mb-1.5">
                    Nakit &amp; Ticaret Malı Nisap Ölçütü
                  </span>
                  <div className="grid grid-cols-3 gap-1.5 p-1 bg-[#F1EDE4] border border-[#E3DDD1] rounded-md">
                    {(
                      [
                        { id: 'gold', label: 'Altın Nisâbı' },
                        { id: 'silver', label: 'Gümüş Nisâbı' },
                        { id: 'school-classic', label: 'Klasik Usûl' },
                      ] as { id: NisapCriterionMode; label: string }[]
                    ).map((opt) => {
                      const active = input.nisapCriterion === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => updateField('nisapCriterion', opt.id)}
                          className={`px-2 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap cursor-pointer ${
                            active
                              ? 'bg-white text-[#1C1917] shadow-xs'
                              : 'text-[#57534E] hover:text-[#1C1917]'
                          }`}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                  <p className="mt-1.5 text-[11px] text-[#78716C] leading-relaxed">
                    {input.nisapCriterion === 'gold'
                      ? 'Güncel Diyanet ve yaygın fetva: Hanefî 80,18 gr, Cumhur 85 gr altın esas alınır.'
                      : input.nisapCriterion === 'silver'
                        ? 'Fakirin lehine (ahaz li’l-fukarâ) 561,2 gr / 595 gr gümüş nisabı esas alınır.'
                        : 'Hanefî klasik gümüş (en düşük nisap), Şâfiî–Mâlikî–Hanbelî altın nisabı ile hesaplanır.'}
                  </p>
                </div>

                {/* Year Basis + Trader Style */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  <div>
                    <span className="block text-xs font-medium text-[#44403C] mb-1.5">
                      Havl (Yıl) Hesabı
                    </span>
                    <div className="grid grid-cols-2 gap-1 p-1 bg-[#F1EDE4] border border-[#E3DDD1] rounded-md">
                      {(
                        [
                          { id: 'lunar', label: 'Kamerî %2,5' },
                          { id: 'solar', label: 'Şemsî %2,577' },
                        ] as { id: YearBasisMode; label: string }[]
                      ).map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => updateField('yearBasis', opt.id)}
                          className={`px-2 py-1.5 text-[11px] font-medium rounded whitespace-nowrap cursor-pointer ${
                            input.yearBasis === opt.id
                              ? 'bg-white text-[#1C1917] shadow-xs'
                              : 'text-[#57534E] hover:text-[#1C1917]'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <span className="block text-xs font-medium text-[#44403C] mb-1.5">
                      Ticaret Tipi (Mâlikî Ayrımı)
                    </span>
                    <div className="grid grid-cols-2 gap-1 p-1 bg-[#F1EDE4] border border-[#E3DDD1] rounded-md">
                      {(
                        [
                          { id: 'mudir', label: 'Dönen (Müdir)' },
                          { id: 'muhtekir', label: 'Bekleten' },
                        ] as { id: TraderStyleMode; label: string }[]
                      ).map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => updateField('traderStyle', opt.id)}
                          className={`px-2 py-1.5 text-[11px] font-medium rounded whitespace-nowrap cursor-pointer ${
                            input.traderStyle === opt.id
                              ? 'bg-white text-[#1C1917] shadow-xs'
                              : 'text-[#57534E] hover:text-[#1C1917]'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* 2. Gold & Silver */}
              <div className="bg-white border border-[#E3DDD1] rounded-md p-5 space-y-4">
                <h2 className="font-serif text-xl font-semibold text-[#1C1917] pb-2.5 border-b border-[#EFEAE0]">
                  2. Altın ve Gümüş Varlıkları
                </h2>

                {/* Investment Gold */}
                <div className="space-y-1.5">
                  <div className="flex items-baseline justify-between gap-2">
                    <label
                      htmlFor="zekat-inv-gold"
                      className="text-xs font-medium text-[#1C1917]"
                    >
                      Yatırım / Külçe / Saklanan Altın (gram)
                    </label>
                    <span className="text-[11px] font-mono tabular-nums text-[#57534E]">
                      Saf: {formatGrams(result.pureInvestmentGoldGrams)}
                    </span>
                  </div>
                  <div className="grid grid-cols-12 gap-2">
                    <input
                      id="zekat-inv-gold"
                      type="number"
                      min={0}
                      step={1}
                      value={input.investmentGoldGrams || ''}
                      onChange={(e) =>
                        updateField('investmentGoldGrams', parseNumericInput(e.target.value))
                      }
                      placeholder="0"
                      className="col-span-8 bg-[#F9F7F2] border border-[#D6CEBE] rounded-md px-3 py-2 text-sm font-mono tabular-nums text-[#1C1917] focus:outline-2 focus:outline-[#14532D]"
                    />
                    <select
                      aria-label="Yatırım altını ayarı"
                      value={input.investmentGoldKarat}
                      onChange={(e) =>
                        updateField('investmentGoldKarat', Number(e.target.value) as GoldKarat)
                      }
                      className="col-span-4 bg-[#F9F7F2] border border-[#D6CEBE] rounded-md px-2 py-2 text-xs font-medium text-[#1C1917] cursor-pointer"
                    >
                      {KARAT_OPTIONS.map((k) => (
                        <option key={k} value={k}>
                          {k} Ayar
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Used Jewelry Gold */}
                <div className="space-y-1.5">
                  <div className="flex items-baseline justify-between gap-2">
                    <label
                      htmlFor="zekat-jew-gold"
                      className="text-xs font-medium text-[#1C1917]"
                    >
                      Kullanılan Ziynet Altını / Takı (gram)
                    </label>
                    <span className="text-[11px] font-mono tabular-nums text-[#9A3412]">
                      Hanefî: Dahil · Cumhur: Muaf
                    </span>
                  </div>
                  <div className="grid grid-cols-12 gap-2">
                    <input
                      id="zekat-jew-gold"
                      type="number"
                      min={0}
                      step={1}
                      value={input.jewelryGoldGrams || ''}
                      onChange={(e) =>
                        updateField('jewelryGoldGrams', parseNumericInput(e.target.value))
                      }
                      placeholder="0"
                      className="col-span-8 bg-[#F9F7F2] border border-[#D6CEBE] rounded-md px-3 py-2 text-sm font-mono tabular-nums text-[#1C1917] focus:outline-2 focus:outline-[#14532D]"
                    />
                    <select
                      aria-label="Ziynet altını ayarı"
                      value={input.jewelryGoldKarat}
                      onChange={(e) =>
                        updateField('jewelryGoldKarat', Number(e.target.value) as GoldKarat)
                      }
                      className="col-span-4 bg-[#F9F7F2] border border-[#D6CEBE] rounded-md px-2 py-2 text-xs font-medium text-[#1C1917] cursor-pointer"
                    >
                      {KARAT_OPTIONS.map((k) => (
                        <option key={k} value={k}>
                          {k} Ayar
                        </option>
                      ))}
                    </select>
                  </div>
                  {input.jewelryGoldGrams > 0 && (
                    <p className="text-[11px] text-[#78716C] font-mono tabular-nums">
                      Saf altın karşılığı: {formatGrams(input.jewelryGoldGrams * karatMultiplier(input.jewelryGoldKarat))} (
                      {formatTL(
                        input.jewelryGoldGrams *
                          karatMultiplier(input.jewelryGoldKarat) *
                          input.prices.gold24PerGram,
                      )}
                      )
                    </p>
                  )}
                </div>

                {/* Silver */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  <div>
                    <label
                      htmlFor="zekat-inv-silver"
                      className="block text-xs font-medium text-[#1C1917] mb-1"
                    >
                      Yatırım Gümüşü (gram)
                    </label>
                    <input
                      id="zekat-inv-silver"
                      type="number"
                      min={0}
                      step={10}
                      value={input.investmentSilverGrams || ''}
                      onChange={(e) =>
                        updateField('investmentSilverGrams', parseNumericInput(e.target.value))
                      }
                      placeholder="0"
                      className="w-full bg-[#F9F7F2] border border-[#D6CEBE] rounded-md px-3 py-2 text-sm font-mono tabular-nums text-[#1C1917] focus:outline-2 focus:outline-[#14532D]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="zekat-jew-silver"
                      className="block text-xs font-medium text-[#1C1917] mb-1"
                    >
                      Kullanılan Gümüş Ziynet (gr)
                    </label>
                    <input
                      id="zekat-jew-silver"
                      type="number"
                      min={0}
                      step={10}
                      value={input.jewelrySilverGrams || ''}
                      onChange={(e) =>
                        updateField('jewelrySilverGrams', parseNumericInput(e.target.value))
                      }
                      placeholder="0"
                      className="w-full bg-[#F9F7F2] border border-[#D6CEBE] rounded-md px-3 py-2 text-sm font-mono tabular-nums text-[#1C1917] focus:outline-2 focus:outline-[#14532D]"
                    />
                  </div>
                </div>
              </div>

              {/* 3. Cash, Trade Goods & Receivables */}
              <div className="bg-white border border-[#E3DDD1] rounded-md p-5 space-y-4">
                <h2 className="font-serif text-xl font-semibold text-[#1C1917] pb-2.5 border-b border-[#EFEAE0]">
                  3. Nakit, Ticaret Malları ve Alacaklar
                </h2>

                <div>
                  <label
                    htmlFor="zekat-cash"
                    className="block text-xs font-medium text-[#1C1917] mb-1"
                  >
                    Nakit, Banka Mevduatı ve Döviz Toplamı (TL)
                  </label>
                  <input
                    id="zekat-cash"
                    type="number"
                    min={0}
                    step={5000}
                    value={input.cashAndBankTL || ''}
                    onChange={(e) => updateField('cashAndBankTL', parseNumericInput(e.target.value))}
                    placeholder="0"
                    className="w-full bg-[#F9F7F2] border border-[#D6CEBE] rounded-md px-3 py-2 text-sm font-mono tabular-nums text-[#1C1917] focus:outline-2 focus:outline-[#14532D]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="zekat-trade"
                    className="block text-xs font-medium text-[#1C1917] mb-1"
                  >
                    Ticaret Malları — Yıl Sonu Rayiç Değeri (TL)
                  </label>
                  <input
                    id="zekat-trade"
                    type="number"
                    min={0}
                    step={10000}
                    value={input.tradeGoodsTL || ''}
                    onChange={(e) => updateField('tradeGoodsTL', parseNumericInput(e.target.value))}
                    placeholder="0"
                    className="w-full bg-[#F9F7F2] border border-[#D6CEBE] rounded-md px-3 py-2 text-sm font-mono tabular-nums text-[#1C1917] focus:outline-2 focus:outline-[#14532D]"
                  />
                  <p className="mt-1 text-[11px] text-[#78716C]">
                    Satış amaçlı stoklar, ham madde ve ticârî emtia (dükkan/demirbaş hariç).
                  </p>
                </div>

                <div>
                  <label
                    htmlFor="zekat-receivables"
                    className="block text-xs font-medium text-[#1C1917] mb-1"
                  >
                    Tahsili Güçlü / Sağlam Alacaklar (TL)
                  </label>
                  <input
                    id="zekat-receivables"
                    type="number"
                    min={0}
                    step={5000}
                    value={input.strongReceivablesTL || ''}
                    onChange={(e) =>
                      updateField('strongReceivablesTL', parseNumericInput(e.target.value))
                    }
                    placeholder="0"
                    className="w-full bg-[#F9F7F2] border border-[#D6CEBE] rounded-md px-3 py-2 text-sm font-mono tabular-nums text-[#1C1917] focus:outline-2 focus:outline-[#14532D]"
                  />
                </div>
              </div>

              {/* 4. Debts & Mâlikî Offset */}
              <div className="bg-white border border-[#E3DDD1] rounded-md p-5 space-y-4">
                <h2 className="font-serif text-xl font-semibold text-[#1C1917] pb-2.5 border-b border-[#EFEAE0]">
                  4. Borçlar ve Mahsup Kalemleri
                </h2>

                <div>
                  <div className="flex items-baseline justify-between gap-2 mb-1">
                    <label
                      htmlFor="zekat-debts"
                      className="text-xs font-medium text-[#1C1917]"
                    >
                      Kul Borçları / 1 Yıllık Borç Taksitleri (TL)
                    </label>
                    <span className="text-[11px] text-[#9A3412]">Şâfiî Cedîd: Düşmez</span>
                  </div>
                  <input
                    id="zekat-debts"
                    type="number"
                    min={0}
                    step={5000}
                    value={input.shortTermDebtsTL || ''}
                    onChange={(e) =>
                      updateField('shortTermDebtsTL', parseNumericInput(e.target.value))
                    }
                    placeholder="0"
                    className="w-full bg-[#F9F7F2] border border-[#D6CEBE] rounded-md px-3 py-2 text-sm font-mono tabular-nums text-[#1C1917] focus:outline-2 focus:outline-[#14532D]"
                  />
                </div>

                <div>
                  <div className="flex items-baseline justify-between gap-2 mb-1">
                    <label
                      htmlFor="zekat-rel-debts"
                      className="text-xs font-medium text-[#1C1917]"
                    >
                      Keffâret / Nezir / Geçmiş Zekât Borcu (TL)
                    </label>
                    <span className="text-[11px] text-[#1E3A5F]">Hanbelî: Düşer</span>
                  </div>
                  <input
                    id="zekat-rel-debts"
                    type="number"
                    min={0}
                    step={1000}
                    value={input.religiousDebtsTL || ''}
                    onChange={(e) =>
                      updateField('religiousDebtsTL', parseNumericInput(e.target.value))
                    }
                    placeholder="0"
                    className="w-full bg-[#F9F7F2] border border-[#D6CEBE] rounded-md px-3 py-2 text-sm font-mono tabular-nums text-[#1C1917] focus:outline-2 focus:outline-[#14532D]"
                  />
                </div>

                <div>
                  <div className="flex items-baseline justify-between gap-2 mb-1">
                    <label
                      htmlFor="zekat-surplus"
                      className="text-xs font-medium text-[#1C1917]"
                    >
                      Zekâta Tabi Olmayan İlave Mülk (İkinci Ev, Arsa vb.) (TL)
                    </label>
                    <span className="text-[11px] text-[#1E3A5F]">Mâlikî Mahsubu</span>
                  </div>
                  <input
                    id="zekat-surplus"
                    type="number"
                    min={0}
                    step={50000}
                    value={input.nonZakatableSurplusAssetsTL || ''}
                    onChange={(e) =>
                      updateField('nonZakatableSurplusAssetsTL', parseNumericInput(e.target.value))
                    }
                    placeholder="0"
                    className="w-full bg-[#F9F7F2] border border-[#D6CEBE] rounded-md px-3 py-2 text-sm font-mono tabular-nums text-[#1C1917] focus:outline-2 focus:outline-[#14532D]"
                  />
                  <p className="mt-1 text-[11px] text-[#78716C]">
                    Yalnızca Mâlikî mezhebinde borç öncelikle temel ihtiyaç fazlası bu mülklere
                    mahsup edilir.
                  </p>
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN: Live Four-School Comparison Results */}
            <div className="lg:col-span-7 space-y-5">
              {/* Comparative Summary Banner */}
              <div className="bg-white border border-[#E3DDD1] rounded-md p-5 space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs">
                      <span
                        className={`font-semibold ${
                          result.hasSchoolDifference ? 'text-[#9A3412]' : 'text-[#14532D]'
                        }`}
                      >
                        {result.hasSchoolDifference
                          ? 'Mezhepler Arası Fark Aktif'
                          : 'Dört Mezhep Sonuçta Mutabık'}
                      </span>
                      <span aria-hidden="true" className="text-[#D6CEBE]">
                        ·
                      </span>
                      <span className="font-mono tabular-nums text-[#57534E]">
                        Brüt Varlık: {formatTL(result.totalGrossAssetsTL)}
                      </span>
                      {result.totalDebtsTL > 0 && (
                        <>
                          <span aria-hidden="true" className="text-[#D6CEBE]">
                            ·
                          </span>
                          <span className="font-mono tabular-nums text-[#57534E]">
                            Borç: {formatTL(result.totalDebtsTL)}
                          </span>
                        </>
                      )}
                    </div>
                    <p className="mt-2 text-sm text-[#44403C] leading-relaxed">
                      <GlossaryText text={result.differenceSummary} />
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={handleCopyReport}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#44403C] bg-[#F9F7F2] border border-[#D6CEBE] hover:border-[#1C1917] rounded-md whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {copiedReport ? (
                        <Check className="w-3.5 h-3.5 text-[#14532D]" aria-hidden="true" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                      <span>{copiedReport ? 'Kopyalandı' : 'Kopyala'}</span>
                    </button>
                    {onSaveZekatNote && (
                      <button
                        type="button"
                        onClick={handleSaveReport}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-[#14532D] hover:bg-[#0F3F22] rounded-md whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        {savedReport ? (
                          <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        ) : (
                          <NotebookPen className="w-3.5 h-3.5" aria-hidden="true" />
                        )}
                        <span>{savedReport ? 'Kaydedildi' : 'Defterime Kaydet'}</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {/* 2x2 Four-School Result Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {SCHOOL_ORDER.map((sId) => {
                  const s = result.schools[sId];
                  const isFocused = focusedSchool === sId;
                  return (
                    <button
                      key={sId}
                      type="button"
                      onClick={() => setFocusedSchool(sId)}
                      aria-pressed={isFocused}
                      className={`text-left p-5 rounded-md border transition-colors cursor-pointer flex flex-col justify-between ${
                        isFocused
                          ? 'bg-white border-[#14532D] ring-1 ring-[#14532D]/25'
                          : 'bg-white border-[#E3DDD1] hover:border-[#14532D]/60'
                      }`}
                    >
                      <div>
                        <div className="flex items-baseline justify-between gap-2 pb-2.5 border-b border-[#EFEAE0]">
                          <div>
                            <h3 className="font-serif text-xl font-semibold text-[#1C1917]">
                              {s.schoolName}
                            </h3>
                            <p className="text-[11px] text-[#78716C]">{s.founder}</p>
                          </div>
                          <span
                            className={`text-xs font-semibold shrink-0 ${
                              s.isEligible ? 'text-[#14532D]' : 'text-[#78716C]'
                            }`}
                          >
                            {s.isEligible ? 'Zekât Farz' : 'Nisap Altında'}
                          </span>
                        </div>

                        <div className="mt-3.5">
                          <span className="text-[11px] font-medium text-[#57534E] block">
                            Ödenecek Zekât Tutarı (%{s.ratePercent})
                          </span>
                          <span
                            className={`mt-0.5 block font-mono text-2xl sm:text-[26px] font-semibold tabular-nums ${
                              s.isEligible ? 'text-[#14532D]' : 'text-[#78716C]'
                            }`}
                          >
                            {formatTL(s.zekatDueTL)}
                          </span>
                        </div>

                        <dl className="mt-3.5 pt-3 border-t border-[#EFEAE0] space-y-1.5 text-xs">
                          <div className="flex items-baseline justify-between gap-2">
                            <dt className="text-[#57534E]">Net Zekât Matrahı</dt>
                            <dd className="font-mono tabular-nums font-medium text-[#1C1917]">
                              {formatTL(s.netZakatableTL)}
                            </dd>
                          </div>
                          <div className="flex items-baseline justify-between gap-2">
                            <dt className="text-[#57534E]">Uygulanan Nisap</dt>
                            <dd className="font-mono tabular-nums text-[#44403C]">
                              {formatTL(s.appliedNisapTL)}
                            </dd>
                          </div>
                          <div className="flex items-baseline justify-between gap-2">
                            <dt className="text-[#57534E]">Düşülen Borç</dt>
                            <dd className="font-mono tabular-nums text-[#44403C]">
                              {s.deductedDebtTL > 0 ? `- ${formatTL(s.deductedDebtTL)}` : '0 TL'}
                            </dd>
                          </div>
                          {s.excludedJewelryTL > 0 && (
                            <div className="flex items-baseline justify-between gap-2">
                              <dt className="text-[#57534E]">Muaf Ziynet</dt>
                              <dd className="font-mono tabular-nums text-[#1E3A5F]">
                                {formatTL(s.excludedJewelryTL)}
                              </dd>
                            </div>
                          )}
                        </dl>
                      </div>

                      <p className="mt-3 pt-2.5 border-t border-[#EFEAE0] text-[11px] text-[#57534E] leading-relaxed">
                        {s.keyDifferenceNote}
                      </p>
                    </button>
                  );
                })}
              </div>

              {/* Focused School Step-by-Step Jurisprudential Trace */}
              <div className="bg-white border border-[#E3DDD1] rounded-md p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#EFEAE0]">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#14532D]">
                      Adım Adım Fıkhî Gerekçe ve Hesap İzi
                    </p>
                    <h3 className="mt-0.5 font-serif text-xl font-semibold text-[#1C1917]">
                      {activeSchoolDetail.schoolName} · {activeSchoolDetail.appliedNisapLabel}
                    </h3>
                  </div>

                  <div className="inline-flex items-center p-1 bg-[#F1EDE4] border border-[#E3DDD1] rounded-md">
                    {SCHOOL_ORDER.map((sId) => (
                      <button
                        key={sId}
                        type="button"
                        onClick={() => setFocusedSchool(sId)}
                        className={`px-2.5 py-1 text-xs font-medium rounded whitespace-nowrap cursor-pointer ${
                          focusedSchool === sId
                            ? 'bg-white text-[#1C1917] shadow-xs'
                            : 'text-[#57534E] hover:text-[#1C1917]'
                        }`}
                      >
                        {result.schools[sId].schoolName.replace(' Mezhebi', '')}
                      </button>
                    ))}
                  </div>
                </div>

                <ol className="space-y-2 text-sm text-[#44403C] leading-relaxed">
                  {activeSchoolDetail.rulingSteps.map((step, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="font-mono text-xs text-[#14532D] font-semibold mt-0.5 shrink-0 tabular-nums">
                        {String(idx + 1).padStart(2, '0')}.
                      </span>
                      <span>
                        <GlossaryText text={step} />
                      </span>
                    </li>
                  ))}
                </ol>

                <p className="pt-3 border-t border-[#EFEAE0] font-serif italic text-xs text-[#57534E]">
                  Klasik Kaynak: {activeSchoolDetail.classicalSource}
                </p>
              </div>

              {/* Full Side-by-Side Line-Item Ledger Table */}
              <div className="bg-white border border-[#E3DDD1] rounded-md overflow-hidden">
                <div className="px-5 py-3.5 bg-[#F9F7F2] border-b border-[#E3DDD1]">
                  <h3 className="text-xs font-semibold text-[#1C1917]">
                    Kalem Bazında Dört Mezhep Karşılaştırma Tablosu
                  </h3>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse min-w-[600px] text-xs">
                    <thead>
                      <tr className="bg-[#F1EDE4]/70 border-b border-[#D6CEBE]">
                        <th scope="col" className="px-4 py-3 font-semibold text-[#1C1917]">
                          Hesap Kalemi
                        </th>
                        {SCHOOL_ORDER.map((sId) => (
                          <th
                            key={sId}
                            scope="col"
                            className="px-3.5 py-3 text-right font-serif text-sm font-semibold text-[#1C1917]"
                          >
                            {result.schools[sId].schoolName.replace(' Mezhebi', '')}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#EFEAE0] font-mono tabular-nums">
                      {[
                        {
                          label: 'Dahil Edilen Altın',
                          get: (s: typeof activeSchoolDetail) => formatTL(s.includedGoldTL),
                        },
                        {
                          label: 'Muaf Tutulan Ziynet',
                          get: (s: typeof activeSchoolDetail) =>
                            s.excludedJewelryTL > 0 ? formatTL(s.excludedJewelryTL) : '—',
                        },
                        {
                          label: 'Dahil Edilen Gümüş',
                          get: (s: typeof activeSchoolDetail) => formatTL(s.includedSilverTL),
                        },
                        {
                          label: 'Nakit ve Banka',
                          get: (s: typeof activeSchoolDetail) => formatTL(s.includedCashTL),
                        },
                        {
                          label: 'Ticaret Malları',
                          get: (s: typeof activeSchoolDetail) => formatTL(s.includedTradeTL),
                        },
                        {
                          label: 'Sağlam Alacaklar',
                          get: (s: typeof activeSchoolDetail) => formatTL(s.includedReceivablesTL),
                        },
                        {
                          label: 'Brüt Zekât Varlığı',
                          get: (s: typeof activeSchoolDetail) => formatTL(s.grossZakatableTL),
                          bold: true,
                        },
                        {
                          label: 'Düşülen Borçlar',
                          get: (s: typeof activeSchoolDetail) =>
                            s.deductedDebtTL > 0 ? `- ${formatTL(s.deductedDebtTL)}` : '0 TL',
                        },
                        {
                          label: 'Net Zekât Matrahı',
                          get: (s: typeof activeSchoolDetail) => formatTL(s.netZakatableTL),
                          bold: true,
                        },
                        {
                          label: 'Nisap Eşiği',
                          get: (s: typeof activeSchoolDetail) => formatTL(s.appliedNisapTL),
                        },
                        {
                          label: `Ödenecek Zekât (%${result.ratePercent})`,
                          get: (s: typeof activeSchoolDetail) => formatTL(s.zekatDueTL),
                          highlight: true,
                        },
                      ].map((row) => (
                        <tr
                          key={row.label}
                          className={
                            row.highlight
                              ? 'bg-[#14532D]/[0.06]'
                              : row.bold
                                ? 'bg-[#F9F7F2]/60'
                                : 'bg-white'
                          }
                        >
                          <th
                            scope="row"
                            className={`px-4 py-2.5 font-sans font-medium ${
                              row.highlight
                                ? 'text-[#14532D] font-semibold'
                                : row.bold
                                  ? 'text-[#1C1917] font-semibold'
                                  : 'text-[#57534E]'
                            }`}
                          >
                            {row.label}
                          </th>
                          {SCHOOL_ORDER.map((sId) => (
                            <td
                              key={sId}
                              className={`px-3.5 py-2.5 text-right ${
                                row.highlight
                                  ? 'text-[#14532D] font-semibold text-[13px]'
                                  : row.bold
                                    ? 'text-[#1C1917] font-semibold'
                                    : 'text-[#44403C]'
                              }`}
                            >
                              {row.get(result.schools[sId])}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* TAB 02: FOUR-SCHOOL ZEKÂT RULES & DIVERGENCE MATRIX               */}
      {/* ================================================================= */}
      {subTab === 'kurallar' && (
        <div className="space-y-6">
          <div className="bg-white border border-[#E3DDD1] rounded-md p-5 sm:p-6">
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917]">
              Dört Mezhep Zekât Kuralları ve İhtilaf Cetveli
            </h2>
            <p className="mt-1.5 text-sm text-[#57534E] max-w-3xl leading-relaxed">
              Altın–gümüş nisabı, kadınların kullandığı mubah ziynet eşyası, malların birbirine
              eklenmesi (dammü’l-emvâl), ticaret malları, borç mahsubu ve havl şartındaki mezhep
              yaklaşımlarını tek tabloda inceleyin.
            </p>
          </div>

          <div className="bg-white border border-[#E3DDD1] rounded-md overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[900px]">
                <thead>
                  <tr className="bg-[#F1EDE4]/80 border-b border-[#D6CEBE]">
                    <th
                      scope="col"
                      className="px-4 py-3.5 text-xs font-semibold text-[#1C1917] w-52 border-r border-[#E3DDD1]"
                    >
                      Fıkhî Başlık
                    </th>
                    <th
                      scope="col"
                      className="px-4 py-3.5 font-serif text-base font-semibold text-[#1C1917] border-r border-[#E3DDD1]"
                    >
                      Hanefî
                    </th>
                    <th
                      scope="col"
                      className="px-4 py-3.5 font-serif text-base font-semibold text-[#1C1917] border-r border-[#E3DDD1]"
                    >
                      Şâfiî
                    </th>
                    <th
                      scope="col"
                      className="px-4 py-3.5 font-serif text-base font-semibold text-[#1C1917] border-r border-[#E3DDD1]"
                    >
                      Mâlikî
                    </th>
                    <th
                      scope="col"
                      className="px-4 py-3.5 font-serif text-base font-semibold text-[#1C1917]"
                    >
                      Hanbelî
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E3DDD1] text-xs sm:text-[13px]">
                  {ZEKAT_FOUR_SCHOOL_RULES.map((row) => (
                    <tr key={row.id} className="align-top hover:bg-[#F9F7F2]/40">
                      <th
                        scope="row"
                        className="px-4 py-4 border-r border-[#E3DDD1] bg-[#F9F7F2]/50 font-normal"
                      >
                        <span className="font-serif text-base font-semibold text-[#1C1917] block">
                          {row.topic}
                        </span>
                        <span
                          dir="rtl"
                          lang="ar"
                          className="mt-0.5 block font-serif text-xs text-[#78716C] text-left"
                        >
                          {row.arabicTopic}
                        </span>
                        <p className="mt-2 pt-2 border-t border-[#EFEAE0] text-[11px] text-[#57534E] leading-relaxed">
                          <span className="font-semibold text-[#9A3412]">İhtilaf Ekseni: </span>
                          {row.pivotNote}
                        </p>
                      </th>
                      <td className="px-4 py-4 border-r border-[#E3DDD1] text-[#44403C] leading-relaxed">
                        <GlossaryText text={row.hanefi} />
                      </td>
                      <td className="px-4 py-4 border-r border-[#E3DDD1] text-[#44403C] leading-relaxed">
                        <GlossaryText text={row.safii} />
                      </td>
                      <td className="px-4 py-4 border-r border-[#E3DDD1] text-[#44403C] leading-relaxed">
                        <GlossaryText text={row.maliki} />
                      </td>
                      <td className="px-4 py-4 text-[#44403C] leading-relaxed">
                        <GlossaryText text={row.hanbeli} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* TAB 03: RELATED ZEKÂT ISSUES FROM THE ARCHIVE                     */}
      {/* ================================================================= */}
      {subTab === 'meseleler' && (
        <div className="space-y-5">
          <div className="bg-white border border-[#E3DDD1] rounded-md p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h2 className="font-serif text-2xl font-semibold text-[#1C1917]">
                Arşivdeki Zekât Meseleleri ({zekatMeseleler.length})
              </h2>
              <p className="mt-1 text-sm text-[#57534E]">
                Ziynet altını, kripto varlıklar, temlik şartı, kıymet ödemesi ve nisap meselelerinin
                tam delil ve kaynak tahliline geçin.
              </p>
            </div>
            <div className="relative w-full md:w-72 shrink-0">
              <Search
                className="w-4 h-4 text-[#78716C] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={meseleQuery}
                onChange={(e) => setMeseleQuery(e.target.value)}
                placeholder="Zekât meselelerinde ara..."
                aria-label="Zekât meselelerinde ara"
                className="w-full bg-[#F9F7F2] border border-[#D6CEBE] rounded-md pl-9 pr-3 py-2 text-xs text-[#1C1917] placeholder:text-[#A8A29E] focus:outline-2 focus:outline-[#14532D]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredZekatMeseleler.map((m) => {
              const bookmarked = bookmarkedMeseleIds.includes(m.id);
              return (
                <article
                  key={m.id}
                  className="bg-white border border-[#E3DDD1] rounded-md p-5 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex flex-wrap items-center gap-x-2 text-xs text-[#57534E]">
                        <span className="font-mono tabular-nums font-medium text-[#14532D]">
                          {m.code}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{m.domain}</span>
                        <span aria-hidden="true">·</span>
                        <span>{m.consensusStatus}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => onToggleMeseleBookmark(m.id)}
                        aria-label={bookmarked ? 'Kaydı kaldır' : 'Defterime yer imi ekle'}
                        className="text-[#78716C] hover:text-[#14532D] cursor-pointer shrink-0"
                      >
                        {bookmarked ? (
                          <BookmarkCheck className="w-4 h-4 text-[#14532D]" aria-hidden="true" />
                        ) : (
                          <Bookmark className="w-4 h-4" aria-hidden="true" />
                        )}
                      </button>
                    </div>

                    <h3 className="mt-2 font-serif text-xl font-semibold text-[#1C1917] leading-snug">
                      {m.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#44403C] leading-relaxed">{m.summary}</p>
                  </div>

                  <div className="mt-4 pt-3.5 border-t border-[#EFEAE0] flex items-center justify-between gap-3 text-xs">
                    <button
                      type="button"
                      onClick={() => onSelectMesele(m)}
                      className="inline-flex items-center gap-1.5 font-semibold text-[#14532D] hover:text-[#0F3F22] cursor-pointer"
                    >
                      <span>Mesele Detayını Aç</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenMeseleInIstisare(m)}
                      className="inline-flex items-center gap-1.5 font-medium text-[#1E3A5F] hover:text-[#14532D] cursor-pointer"
                    >
                      <Scale className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>İstişare Modu</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
