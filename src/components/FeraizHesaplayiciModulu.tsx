import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeftRight,
  ArrowRight,
  Check,
  FilePlus2,
  Minus,
  Plus,
  RotateCcw,
  Scale,
} from 'lucide-react';
import {
  calculateFeraiz,
  EMPTY_HEIRS,
  FERAIZ_PRESETS,
  formatFrac,
  type FeraizHeirCounts,
  type FeraizInput,
  type FeraizResult,
} from '../data/feraizEngine';
import { FeraizPayPieChart, FERAIZ_CHART_PALETTE } from './FeraizPayPieChart';
import { GlossaryText } from './GlossaryText';

export interface ExternalFeraizScenario {
  input: FeraizInput;
  mode?: 'basit' | 'tafsili';
  token: number;
}

export interface FeraizHesaplayiciModuluProps {
  externalScenario?: ExternalFeraizScenario | null;
  mirasMeseleCount?: number;
  onOpenMeselelerTab?: () => void;
  onOpenKardeslerTab?: () => void;
  onSaveFeraizNote?: (title: string, citationRef: string, content: string) => void;
}

type CalculatorMode = 'basit' | 'tafsili';

const SIMPLE_PRESETS: { id: string; title: string; input: FeraizInput }[] = [
  {
    id: 'basit-cekirdek',
    title: 'Eş + 1 Oğul + 1 Kız',
    input: {
      deceasedGender: 'male',
      madhhabRule: 'hanefi',
      estateAmount: 1000000,
      funeralCost: 0,
      debts: 0,
      bequest: 0,
      heirs: {
        ...EMPTY_HEIRS,
        hasSpouse: true,
        sons: 1,
        daughters: 1,
      },
    },
  },
  {
    id: 'basit-kardesler',
    title: 'Anne + 1 Öz Erkek + 2 Öz Kız Kardeş',
    input: {
      deceasedGender: 'male',
      madhhabRule: 'hanefi',
      estateAmount: 1200000,
      funeralCost: 0,
      debts: 0,
      bequest: 0,
      heirs: {
        ...EMPTY_HEIRS,
        mother: true,
        fullBrothers: 1,
        fullSisters: 2,
      },
    },
  },
  {
    id: 'basit-kiz-ve-kiz-kardes',
    title: '1 Kız + 1 Öz Kız Kardeş',
    input: {
      deceasedGender: 'male',
      madhhabRule: 'hanefi',
      estateAmount: 1000000,
      funeralCost: 0,
      debts: 0,
      bequest: 0,
      heirs: {
        ...EMPTY_HEIRS,
        daughters: 1,
        fullSisters: 1,
      },
    },
  },
  {
    id: 'basit-koca-anne-baba',
    title: 'Koca + Anne + Baba',
    input: {
      deceasedGender: 'female',
      madhhabRule: 'hanefi',
      estateAmount: 600000,
      funeralCost: 0,
      debts: 0,
      bequest: 0,
      heirs: {
        ...EMPTY_HEIRS,
        hasSpouse: true,
        mother: true,
        father: true,
      },
    },
  },
  {
    id: 'basit-sadece-kiz',
    title: 'Anne + Tek Kız (Redd)',
    input: {
      deceasedGender: 'male',
      madhhabRule: 'hanefi',
      estateAmount: 400000,
      funeralCost: 0,
      debts: 0,
      bequest: 0,
      heirs: {
        ...EMPTY_HEIRS,
        mother: true,
        daughters: 1,
      },
    },
  },
];

function formatCurrency(val: number): string {
  return new Intl.NumberFormat('tr-TR', {
    maximumFractionDigits: 2,
  }).format(val);
}

function buildStepSummary(input: FeraizInput, result: FeraizResult): string[] {
  if (result.shares.length === 0) return [];
  const steps: string[] = [];

  if (result.isOmeriyyeteyn) {
    steps.push(
      'Eşin Kur’ânî sabit payı ayrıldıktan sonra kalan terekenin 1/3’ü anneye, 2/3’ü babaya tahsis edildi (Ömeriyyeteyn kuralı).',
    );
  } else if (result.isEkderiyye) {
    steps.push(
      'Koca (1/2), Anne (1/3), Dede (1/6) ve Tek Kız Kardeş (1/2) için önce Avl (6 → 9) yapıldı.',
    );
    steps.push(
      'Ardından Dede (1/9) ve Kız Kardeşin (3/9) toplam 4/9 hissesi birleştirilip 2:1 oranıyla taksim edilerek payda 27’ye çıkarıldı.',
    );
  } else if (result.isMusterake) {
    steps.push(
      'Koca (1/2) ve Anne/Nine (1/6) sabit payları ayrıldıktan sonra kalan 1/3 hissesi tespit edildi.',
    );
    steps.push(
      'Şâfiî ve Mâlikî (el-Müştereke / Hımâriyye) usûlü uyarınca anne bir kardeşler ile öz kardeşler bu 1/3 hisseye 1:1 eşit ortak edildi.',
    );
  } else {
    const fixedRows = result.shares.filter(
      (s) =>
        s.basis === 'Ashâbü’l-Ferâiz (Farz)' ||
        s.basis === 'Farz + Asabe' ||
        s.basis === 'Farz + Redd',
    );
    if (fixedRows.length > 0) {
      steps.push(
        `Önce Ashâbü’l-Ferâiz sabit payları belirlendi: ${fixedRows
          .map((r) => `${r.label} (${formatFrac(r.originalFraction)})`)
          .join(', ')}.`,
      );
    }

    const asabeRows = result.shares.filter(
      (s) =>
        s.basis === 'Asabe bi’n-Nefs' ||
        s.basis === 'Asabe bi’l-Gayr' ||
        s.basis === 'Asabe mea’l-Gayr' ||
        s.basis === 'Mukâseme (Cumhur Dede Usûlü)',
    );
    if (asabeRows.length > 0) {
      steps.push(
        `Kalan tereke asabe / mukâseme sırasına göre paylaştırıldı: ${asabeRows
          .map((r) => `${r.label} (${formatFrac(r.finalFraction)})`)
          .join(', ')}.`,
      );
    }
  }

  if (result.isAvl && !result.isEkderiyye) {
    steps.push(
      `Sabit payların toplamı 1’i aştığı için Avl uygulandı ve ortak payda ${result.aslMesela}’dan ${result.finalDenominator}’e yükseltildi.`,
    );
  } else if (result.isRedd) {
    steps.push(
      'Asabe bulunmadığından arta kalan kısım, eş dışındaki kan bağı taşıyan ashâbü’l-ferâize hisseleri oranında (Redd) iade edildi.',
    );
  } else {
    steps.push(
      `Ortak payda (Asl-ı Mes’ele) ${result.finalDenominator} üzerinden bütün paylar tam %100 oranında dengelendi.`,
    );
  }

  if (input.bequest > 0 && result.bequestExceedsOneThird) {
    steps.push(
      'Vasiyet tutarı 1/3 sınırını aştığı için borçlar sonrası terekenin yalnızca üçte biri düşüldü.',
    );
  }

  return steps;
}

interface CounterRowProps {
  label: string;
  sublabel?: string;
  value: number;
  max?: number;
  onChange: (next: number) => void;
}

function CounterRow({ label, sublabel, value, max = 12, onChange }: CounterRowProps) {
  return (
    <div className="flex items-center justify-between gap-3 py-2">
      <div className="min-w-0">
        <p className="text-sm font-medium text-[#1C1917] leading-snug">{label}</p>
        {sublabel && <p className="text-[11px] text-[#78716C]">{sublabel}</p>}
      </div>
      <div className="flex items-center gap-1.5 shrink-0">
        <button
          type="button"
          onClick={() => onChange(Math.max(0, value - 1))}
          disabled={value <= 0}
          aria-label={`${label} azalt`}
          className="w-7 h-7 inline-flex items-center justify-center rounded border border-[#D6CEBE] bg-white text-[#1C1917] hover:border-[#14532D] disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
        >
          <Minus className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
        <span className="w-7 text-center font-mono text-sm font-semibold text-[#1C1917] tabular-nums">
          {value}
        </span>
        <button
          type="button"
          onClick={() => onChange(Math.min(max, value + 1))}
          disabled={value >= max}
          aria-label={`${label} artır`}
          className="w-7 h-7 inline-flex items-center justify-center rounded border border-[#D6CEBE] bg-white text-[#1C1917] hover:border-[#14532D] disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

interface ToggleRowProps {
  label: string;
  sublabel?: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}

function ToggleRow({ label, sublabel, checked, onChange }: ToggleRowProps) {
  return (
    <div className="flex items-center justify-between gap-3 py-2">
      <div className="min-w-0">
        <p className="text-sm font-medium text-[#1C1917] leading-snug">{label}</p>
        {sublabel && <p className="text-[11px] text-[#78716C]">{sublabel}</p>}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`px-3 py-1 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
          checked
            ? 'bg-[#14532D] text-white border-[#14532D]'
            : 'bg-white text-[#57534E] border-[#D6CEBE] hover:border-[#14532D]/50 hover:text-[#1C1917]'
        }`}
      >
        {checked ? 'Mevcut' : 'Yok'}
      </button>
    </div>
  );
}

export function FeraizHesaplayiciModulu({
  externalScenario,
  mirasMeseleCount = 22,
  onOpenMeselelerTab,
  onOpenKardeslerTab,
  onSaveFeraizNote,
}: FeraizHesaplayiciModuluProps) {
  const [mode, setMode] = useState<CalculatorMode>('basit');
  const [input, setInput] = useState<FeraizInput>(SIMPLE_PRESETS[0].input);
  const [activePresetId, setActivePresetId] = useState<string | null>(SIMPLE_PRESETS[0].id);
  const [savedNotice, setSavedNotice] = useState(false);
  const [activeShareId, setActiveShareId] = useState<string | null>(null);

  useEffect(() => {
    if (!externalScenario) return;
    setMode(externalScenario.mode ?? 'tafsili');
    setInput(externalScenario.input);
    setActivePresetId(null);
  }, [externalScenario]);

  const effectiveInput = useMemo<FeraizInput>(() => {
    if (mode === 'tafsili') return input;
    return {
      ...input,
      funeralCost: 0,
      debts: 0,
      bequest: 0,
      heirs: {
        ...EMPTY_HEIRS,
        hasSpouse: input.heirs.hasSpouse,
        wifeCount: 1,
        sons: input.heirs.sons,
        daughters: input.heirs.daughters,
        father: input.heirs.father,
        mother: input.heirs.mother,
        fullBrothers: input.heirs.fullBrothers,
        fullSisters: input.heirs.fullSisters,
      },
    };
  }, [input, mode]);

  const result = useMemo(() => calculateFeraiz(effectiveInput), [effectiveInput]);
  const stepSummary = useMemo(
    () => buildStepSummary(effectiveInput, result),
    [effectiveInput, result],
  );

  const updateHeir = <K extends keyof FeraizHeirCounts>(
    key: K,
    value: FeraizHeirCounts[K],
  ) => {
    setActivePresetId(null);
    setInput((prev) => ({
      ...prev,
      heirs: { ...prev.heirs, [key]: value },
    }));
  };

  const handleSwitchMode = (nextMode: CalculatorMode) => {
    setMode(nextMode);
    if (nextMode === 'basit') {
      const hasOnlySimpleHeirs =
        input.heirs.sonSons === 0 &&
        input.heirs.sonDaughters === 0 &&
        !input.heirs.grandfather &&
        !input.heirs.grandmother &&
        input.heirs.paternalBrothers === 0 &&
        input.heirs.paternalSisters === 0 &&
        input.heirs.maternalBrothers === 0 &&
        input.heirs.maternalSisters === 0;
      if (!hasOnlySimpleHeirs) {
        setActivePresetId(SIMPLE_PRESETS[0].id);
        setInput(SIMPLE_PRESETS[0].input);
      }
    }
  };

  const applySimplePreset = (presetId: string) => {
    const found = SIMPLE_PRESETS.find((p) => p.id === presetId);
    if (!found) return;
    setActivePresetId(found.id);
    setInput(found.input);
  };

  const applyDetailedPreset = (presetId: string) => {
    const found = FERAIZ_PRESETS.find((p) => p.id === presetId);
    if (!found) return;
    setActivePresetId(found.id);
    setInput(found.input);
  };

  const handleReset = () => {
    setActivePresetId(null);
    setInput({
      deceasedGender: 'male',
      madhhabRule: 'hanefi',
      estateAmount: 0,
      funeralCost: 0,
      debts: 0,
      bequest: 0,
      heirs: { ...EMPTY_HEIRS },
    });
  };

  const handleSaveCalculation = () => {
    if (!onSaveFeraizNote) return;
    const shareLines = result.shares
      .map(
        (s) =>
          `- ${s.label}: ${formatFrac(s.finalFraction)} (%${s.percentage.toFixed(2)})${
            result.netEstate > 0 ? ` · ${formatCurrency(s.amount)} TL` : ''
          } [${s.basis}]`,
      )
      .join('\n');

    const blockedLines =
      result.blockedHeirs.length > 0
        ? `\nHacb Edilen / Pay Alamayan Vârisler:\n${result.blockedHeirs
            .map((b) => `- ${b.label} (${b.count}): ${b.blockedBy} — ${b.reason}`)
            .join('\n')}`
        : '';

    const content = [
      `Hesaplama Modu: ${mode === 'basit' ? 'Basit Ferâiz Hesaplayıcı' : 'Tafsîlî Ferâiz Cetveli'}`,
      `Mezhep Usûlü: ${effectiveInput.madhhabRule === 'hanefi' ? 'Hanefî (Ebû Hanîfe)' : 'Cumhur (Şâfiî / Mâlikî · Zeyd b. Sâbit)'}`,
      `Murisin Cinsiyeti: ${effectiveInput.deceasedGender === 'male' ? 'Erkek' : 'Kadın'}`,
      `Asl-ı Mes’ele: ${result.aslMesela}${result.isAvl ? ` → ${result.finalDenominator} (Avl)` : ''}${result.isRedd ? ' (Redd)' : ''}`,
      result.netEstate > 0 ? `Sâfî Tereke: ${formatCurrency(result.netEstate)} TL` : '',
      '',
      'Pay Oranları:',
      shareLines || '- Aktif vâris seçilmedi.',
      blockedLines,
    ]
      .filter(Boolean)
      .join('\n');

    onSaveFeraizNote(
      `Ferâiz Pay Hesabı (${mode === 'basit' ? 'Basit Mod' : effectiveInput.madhhabRule === 'hanefi' ? 'Hanefî' : 'Cumhur'})`,
      'Nisâ 4/11–12 & 176 · Secâvendî, es-Sirâciyye',
      content,
    );
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 2400);
  };

  const statusSummary = result.isEkderiyye
    ? 'el-Ekderiyye (6 → 9 → 27)'
    : result.isMusterake
      ? 'el-Müştereke (Hımâriyye)'
      : result.isAvl
        ? `Avl (${result.aslMesela} → ${result.finalDenominator})`
        : result.isRedd
          ? 'Redd Uygulaması'
          : result.isOmeriyyeteyn
            ? 'Ömeriyyeteyn'
            : result.isCumhurGrandfatherMode
              ? 'Cumhur Dede Mukâsemesi'
              : 'Standart Taksim';

  return (
    <section aria-label="Ferâiz Hesaplayıcı Modülü" className="space-y-6">
      {/* Mode Switcher + Quick Presets Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-[#E3DDD1]">
        {/* Basit vs Tafsîlî Mode Toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <div
            role="tablist"
            aria-label="Hesaplayıcı modu"
            className="inline-flex items-center p-1 bg-[#F1EDE4] rounded-md"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'basit'}
              onClick={() => handleSwitchMode('basit')}
              className={`px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                mode === 'basit'
                  ? 'bg-[#14532D] text-white'
                  : 'text-[#57534E] hover:text-[#1C1917]'
              }`}
            >
              Basit Hesaplayıcı
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'tafsili'}
              onClick={() => handleSwitchMode('tafsili')}
              className={`px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                mode === 'tafsili'
                  ? 'bg-[#14532D] text-white'
                  : 'text-[#57534E] hover:text-[#1C1917]'
              }`}
            >
              Tafsîlî Ferâiz (Tüm Vârisler &amp; 6 Kardeş Türü)
            </button>
          </div>
        </div>

        {/* Presets + Reset */}
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-xs font-medium text-[#78716C] mr-1 whitespace-nowrap">
            Hızlı Örnek:
          </span>
          {mode === 'basit'
            ? SIMPLE_PRESETS.map((preset) => {
                const active = activePresetId === preset.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => applySimplePreset(preset.id)}
                    className={`px-2.5 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[#1C1917] text-white border-[#1C1917]'
                        : 'bg-white text-[#44403C] border-[#E3DDD1] hover:border-[#14532D]/60 hover:text-[#1C1917]'
                    }`}
                  >
                    {preset.title}
                  </button>
                );
              })
            : FERAIZ_PRESETS.map((preset) => {
                const active = activePresetId === preset.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => applyDetailedPreset(preset.id)}
                    title={preset.subtitle}
                    className={`px-2.5 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[#1C1917] text-white border-[#1C1917]'
                        : 'bg-white text-[#44403C] border-[#E3DDD1] hover:border-[#14532D]/60 hover:text-[#1C1917]'
                    }`}
                  >
                    {preset.title}
                  </button>
                );
              })}

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-[#57534E] hover:text-[#1C1917] bg-[#F1EDE4] hover:bg-[#E7E0D2] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Sıfırla</span>
          </button>
        </div>
      </div>

      {/* Main 2-Column Calculator Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Input Controls (5 cols) */}
        <div className="lg:col-span-5 bg-white border border-[#E3DDD1] rounded-md p-5 sm:p-6 space-y-5">
          {/* Muris Gender (+ Madhhab toggle in Tafsîlî mode) */}
          <div
            className={`grid grid-cols-1 ${
              mode === 'tafsili' ? 'sm:grid-cols-2' : ''
            } gap-4 pb-4 border-b border-[#EFEAE0]`}
          >
            <div>
              <p className="text-xs font-semibold text-[#57534E] mb-2">Vefat Eden (Muris)</p>
              <div className="grid grid-cols-2 gap-1 p-1 bg-[#F1EDE4] rounded-md">
                <button
                  type="button"
                  onClick={() => {
                    setActivePresetId(null);
                    setInput((p) => ({ ...p, deceasedGender: 'male' }));
                  }}
                  className={`py-1.5 text-xs font-medium rounded transition-colors cursor-pointer whitespace-nowrap ${
                    input.deceasedGender === 'male'
                      ? 'bg-white text-[#1C1917] shadow-xs'
                      : 'text-[#57534E] hover:text-[#1C1917]'
                  }`}
                >
                  Erkek Muris
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setActivePresetId(null);
                    setInput((p) => ({ ...p, deceasedGender: 'female' }));
                  }}
                  className={`py-1.5 text-xs font-medium rounded transition-colors cursor-pointer whitespace-nowrap ${
                    input.deceasedGender === 'female'
                      ? 'bg-white text-[#1C1917] shadow-xs'
                      : 'text-[#57534E] hover:text-[#1C1917]'
                  }`}
                >
                  Kadın Muris
                </button>
              </div>
            </div>

            {mode === 'tafsili' && (
              <div>
                <p className="text-xs font-semibold text-[#57534E] mb-2">Ferâiz Mezhep Usûlü</p>
                <div className="grid grid-cols-2 gap-1 p-1 bg-[#F1EDE4] rounded-md">
                  <button
                    type="button"
                    onClick={() => {
                      setActivePresetId(null);
                      setInput((p) => ({ ...p, madhhabRule: 'hanefi' }));
                    }}
                    className={`py-1.5 text-xs font-medium rounded transition-colors cursor-pointer whitespace-nowrap ${
                      input.madhhabRule === 'hanefi'
                        ? 'bg-[#14532D] text-white'
                        : 'text-[#57534E] hover:text-[#1C1917]'
                    }`}
                  >
                    Hanefî
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setActivePresetId(null);
                      setInput((p) => ({ ...p, madhhabRule: 'cumhur' }));
                    }}
                    className={`py-1.5 text-xs font-medium rounded transition-colors cursor-pointer whitespace-nowrap ${
                      input.madhhabRule === 'cumhur'
                        ? 'bg-[#1E3A5F] text-white'
                        : 'text-[#57534E] hover:text-[#1C1917]'
                    }`}
                  >
                    Cumhur
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Core Family Heirs (Always visible in both Basit & Tafsîlî) */}
          <div className="space-y-1">
            <p className="text-xs font-semibold text-[#14532D] pb-1 border-b border-[#EFEAE0]">
              {mode === 'basit'
                ? 'Temel Vârisler (Eş, Anne-Baba, Çocuklar ve Öz Kardeşler)'
                : 'Eş ve Fürû (Çocuklar / Torunlar)'}
            </p>
            <div className="divide-y divide-[#F1EDE4]">
              <ToggleRow
                label={input.deceasedGender === 'male' ? 'Eş (Zevce)' : 'Koca (Zevc)'}
                sublabel={
                  input.deceasedGender === 'male'
                    ? 'Çocuk varsa 1/8 · yoksa 1/4'
                    : 'Çocuk varsa 1/4 · yoksa 1/2'
                }
                checked={input.heirs.hasSpouse}
                onChange={(v) => updateHeir('hasSpouse', v)}
              />

              {mode === 'tafsili' && input.deceasedGender === 'male' && input.heirs.hasSpouse && (
                <CounterRow
                  label="Eş Sayısı"
                  sublabel="1/8 veya 1/4 hissesi eşit paylaşılır"
                  value={input.heirs.wifeCount}
                  max={4}
                  onChange={(v) => updateHeir('wifeCount', Math.max(1, v))}
                />
              )}

              {mode === 'basit' && (
                <>
                  <ToggleRow
                    label="Anne (Ümm)"
                    sublabel="Çocuk veya 2+ kardeş varsa 1/6 · yoksa 1/3"
                    checked={input.heirs.mother}
                    onChange={(v) => updateHeir('mother', v)}
                  />
                  <ToggleRow
                    label="Baba (Eb)"
                    sublabel="Oğul varsa 1/6 · kız varsa 1/6 + kalan · çocuk yoksa asabe"
                    checked={input.heirs.father}
                    onChange={(v) => updateHeir('father', v)}
                  />
                </>
              )}

              <CounterRow
                label="Oğul (İbn)"
                sublabel="Asabe (kız kardeşiyle 2:1 oranı)"
                value={input.heirs.sons}
                onChange={(v) => updateHeir('sons', v)}
              />
              <CounterRow
                label="Kız Çocuk (Bint)"
                sublabel="Tek 1/2 · 2+ ise 2/3 · Oğulla 1:2"
                value={input.heirs.daughters}
                onChange={(v) => updateHeir('daughters', v)}
              />

              {mode === 'basit' && (
                <>
                  <CounterRow
                    label="Öz Erkek Kardeş"
                    sublabel="Baba ve oğul yoksa kalan asabe · 2+ kardeş anneyi 1/6’ya indirir"
                    value={input.heirs.fullBrothers}
                    onChange={(v) => updateHeir('fullBrothers', v)}
                  />
                  <CounterRow
                    label="Öz Kız Kardeş"
                    sublabel="Tek 1/2 · 2+ ise 2/3 · Kızla asabe mea’l-gayr · Erkekle 1:2"
                    value={input.heirs.fullSisters}
                    onChange={(v) => updateHeir('fullSisters', v)}
                  />
                </>
              )}

              {mode === 'tafsili' && (
                <>
                  <CounterRow
                    label="Oğlun Oğlu"
                    sublabel="Oğul yoksa yerine geçer"
                    value={input.heirs.sonSons}
                    onChange={(v) => updateHeir('sonSons', v)}
                  />
                  <CounterRow
                    label="Oğlun Kızı"
                    sublabel="Oğul yoksa farz / tekmile"
                    value={input.heirs.sonDaughters}
                    onChange={(v) => updateHeir('sonDaughters', v)}
                  />
                </>
              )}
            </div>
          </div>

          {/* Extended Heirs in Tafsîlî Mode */}
          {mode === 'tafsili' && (
            <>
              <div className="space-y-1">
                <p className="text-xs font-semibold text-[#14532D] pb-1 border-b border-[#EFEAE0]">
                  Usûl (Anne, Baba, Dede, Nine)
                </p>
                <div className="divide-y divide-[#F1EDE4]">
                  <ToggleRow
                    label="Anne (Ümm)"
                    sublabel="1/6 · 1/3 · Ömeriyyeteyn’de kalanın 1/3’ü"
                    checked={input.heirs.mother}
                    onChange={(v) => updateHeir('mother', v)}
                  />
                  <ToggleRow
                    label="Baba (Eb)"
                    sublabel="1/6 · 1/6+Asabe · Asabe"
                    checked={input.heirs.father}
                    onChange={(v) => updateHeir('father', v)}
                  />
                  <ToggleRow
                    label="Sahih Dede (Babanın Babası)"
                    sublabel="Hanefî: kardeşleri hacbeder · Cumhur: mukâseme / Ekderiyye"
                    checked={input.heirs.grandfather}
                    onChange={(v) => updateHeir('grandfather', v)}
                  />
                  <ToggleRow
                    label="Sahih Nine (Anneanne / Babaanne)"
                    sublabel="Anne yoksa 1/6"
                    checked={input.heirs.grandmother}
                    onChange={(v) => updateHeir('grandmother', v)}
                  />
                </div>
              </div>

              <div className="space-y-1">
                <div className="pb-1 border-b border-[#EFEAE0] flex items-center justify-between gap-2">
                  <p className="text-xs font-semibold text-[#14532D]">
                    Havâşî (Erkek ve Kız Kardeşler · 3 Tür)
                  </p>
                  {onOpenKardeslerTab && (
                    <button
                      type="button"
                      onClick={onOpenKardeslerTab}
                      className="text-[11px] font-medium text-[#1E3A5F] hover:text-[#14532D] hover:underline whitespace-nowrap cursor-pointer"
                    >
                      Kardeş Kuralları →
                    </button>
                  )}
                </div>
                <div className="divide-y divide-[#F1EDE4]">
                  <CounterRow
                    label="Öz Erkek Kardeş (Şakîk)"
                    sublabel="Baba ve erkek fürû yoksa asabe (kızla 2:1)"
                    value={input.heirs.fullBrothers}
                    onChange={(v) => updateHeir('fullBrothers', v)}
                  />
                  <CounterRow
                    label="Öz Kız Kardeş (Şakîka)"
                    sublabel="1/2 · 2/3 · Kız çocukla asabe mea’l-gayr"
                    value={input.heirs.fullSisters}
                    onChange={(v) => updateHeir('fullSisters', v)}
                  />
                  <CounterRow
                    label="Baba Bir Erkek Kardeş (Li-Eb)"
                    sublabel="Öz erkek kardeş yoksa asabe · Ahü’l-Mübârek"
                    value={input.heirs.paternalBrothers}
                    onChange={(v) => updateHeir('paternalBrothers', v)}
                  />
                  <CounterRow
                    label="Baba Bir Kız Kardeş (Li-Eb)"
                    sublabel="Tek öz kız kardeş yanında 1/6 tekmile · 1/2 · 2/3"
                    value={input.heirs.paternalSisters}
                    onChange={(v) => updateHeir('paternalSisters', v)}
                  />
                  <CounterRow
                    label="Anne Bir Erkek Kardeş (Li-Ümm)"
                    sublabel="Tek 1/6 · 2+ kişi 1/3 (kız kardeşle 1:1 eşit)"
                    value={input.heirs.maternalBrothers}
                    onChange={(v) => updateHeir('maternalBrothers', v)}
                  />
                  <CounterRow
                    label="Anne Bir Kız Kardeş (Li-Ümm)"
                    sublabel="Tek 1/6 · 2+ kişi 1/3 (erkek kardeşle 1:1 eşit)"
                    value={input.heirs.maternalSisters}
                    onChange={(v) => updateHeir('maternalSisters', v)}
                  />
                </div>
              </div>
            </>
          )}

          {/* Estate Amount (Simple: single field; Tafsîlî: 4 liquidation fields) */}
          <div className="pt-3 border-t border-[#EFEAE0] space-y-3">
            <p className="text-xs font-semibold text-[#57534E]">
              {mode === 'basit'
                ? 'Tereke Tutarı (İsteğe Bağlı · TL)'
                : 'Tereke Tasfiyesi (İsteğe Bağlı · TL)'}
            </p>

            {mode === 'basit' ? (
              <div className="space-y-2">
                <input
                  type="number"
                  min={0}
                  step={50000}
                  value={input.estateAmount || ''}
                  onChange={(e) => {
                    setActivePresetId(null);
                    setInput((p) => ({
                      ...p,
                      estateAmount: Math.max(0, Number(e.target.value) || 0),
                    }));
                  }}
                  aria-label="Toplam tereke tutarı"
                  placeholder="Boş bırakırsanız yalnızca kesir ve yüzde hesaplanır"
                  className="w-full bg-[#FAF8F3] border border-[#D6CEBE] rounded-md px-3 py-2 text-sm font-mono tabular-nums text-[#1C1917] placeholder:font-sans placeholder:text-xs placeholder:text-[#A8A29E] focus:outline-2 focus:outline-[#14532D]"
                />
                <p className="text-[11px] text-[#78716C] leading-relaxed">
                  Baba bir kardeşler, anne bir erkek/kız kardeşler, dede/nine, Müştereke veya
                  Ekderiyye için{' '}
                  <button
                    type="button"
                    onClick={() => handleSwitchMode('tafsili')}
                    className="font-semibold text-[#14532D] hover:underline cursor-pointer"
                  >
                    Tafsîlî Ferâiz
                  </button>{' '}
                  moduna geçebilirsiniz.
                </p>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-2 gap-3">
                  <label className="block">
                    <span className="text-[11px] text-[#57534E]">Toplam Tereke</span>
                    <input
                      type="number"
                      min={0}
                      step={10000}
                      value={input.estateAmount || ''}
                      onChange={(e) => {
                        setActivePresetId(null);
                        setInput((p) => ({
                          ...p,
                          estateAmount: Math.max(0, Number(e.target.value) || 0),
                        }));
                      }}
                      placeholder="Örn: 1200000"
                      className="mt-1 w-full bg-[#FAF8F3] border border-[#D6CEBE] rounded-md px-2.5 py-1.5 text-sm font-mono tabular-nums text-[#1C1917] focus:outline-2 focus:outline-[#14532D]"
                    />
                  </label>

                  <label className="block">
                    <span className="text-[11px] text-[#57534E]">Techîz ve Tekfîn</span>
                    <input
                      type="number"
                      min={0}
                      step={5000}
                      value={input.funeralCost || ''}
                      onChange={(e) => {
                        setActivePresetId(null);
                        setInput((p) => ({
                          ...p,
                          funeralCost: Math.max(0, Number(e.target.value) || 0),
                        }));
                      }}
                      placeholder="0"
                      className="mt-1 w-full bg-[#FAF8F3] border border-[#D6CEBE] rounded-md px-2.5 py-1.5 text-sm font-mono tabular-nums text-[#1C1917] focus:outline-2 focus:outline-[#14532D]"
                    />
                  </label>

                  <label className="block">
                    <span className="text-[11px] text-[#57534E]">Borçlar (Düyûn)</span>
                    <input
                      type="number"
                      min={0}
                      step={10000}
                      value={input.debts || ''}
                      onChange={(e) => {
                        setActivePresetId(null);
                        setInput((p) => ({
                          ...p,
                          debts: Math.max(0, Number(e.target.value) || 0),
                        }));
                      }}
                      placeholder="0"
                      className="mt-1 w-full bg-[#FAF8F3] border border-[#D6CEBE] rounded-md px-2.5 py-1.5 text-sm font-mono tabular-nums text-[#1C1917] focus:outline-2 focus:outline-[#14532D]"
                    />
                  </label>

                  <label className="block">
                    <span className="text-[11px] text-[#57534E]">Vasiyet (Azamî 1/3)</span>
                    <input
                      type="number"
                      min={0}
                      step={10000}
                      value={input.bequest || ''}
                      onChange={(e) => {
                        setActivePresetId(null);
                        setInput((p) => ({
                          ...p,
                          bequest: Math.max(0, Number(e.target.value) || 0),
                        }));
                      }}
                      placeholder="0"
                      className="mt-1 w-full bg-[#FAF8F3] border border-[#D6CEBE] rounded-md px-2.5 py-1.5 text-sm font-mono tabular-nums text-[#1C1917] focus:outline-2 focus:outline-[#14532D]"
                    />
                  </label>
                </div>

                {result.bequestExceedsOneThird && (
                  <p className="text-xs text-[#9A3412] bg-[#FAF8F3] border border-[#9A3412]/30 rounded-md p-3 leading-relaxed">
                    Girilen vasiyet tutarı borçlar sonrası terekenin üçte birini (
                    <span className="font-mono tabular-nums font-semibold">
                      {formatCurrency(result.maxAllowedBequest)} TL
                    </span>
                    ) aştığı için, diğer mirasçıların vefat sonrası izni olmadıkça yalnızca 1/3
                    kısmı tenfiz edilmiştir.
                  </p>
                )}
              </>
            )}
          </div>
        </div>

        {/* Right: Live Distribution Sheet (7 cols) */}
        <div className="lg:col-span-7 bg-white border border-[#E3DDD1] rounded-md p-6 sm:p-8 space-y-6 lg:sticky lg:top-24">
          {/* Top Result Header */}
          <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-[#EFEAE0]">
            <div>
              <p className="text-xs text-[#57534E] tabular-nums">
                {mode === 'basit'
                  ? 'Hızlı Pay Oranı Hesabı'
                  : effectiveInput.madhhabRule === 'hanefi'
                    ? 'Hanefî Usûlü (Ebû Hanîfe)'
                    : 'Cumhur Usûlü (Şâfiî / Mâlikî · Zeyd b. Sâbit)'}{' '}
                · {statusSummary}
              </p>
              <h2 className="mt-1 font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917]">
                Ferâiz Pay Oranları Cetveli
              </h2>
            </div>

            {onSaveFeraizNote && (
              <button
                type="button"
                onClick={handleSaveCalculation}
                disabled={result.shares.length === 0}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${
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
                    <span>Hesabı Notlara Kaydet</span>
                  </>
                )}
              </button>
            )}
          </div>

          {/* 4 Key Mathematical Summary Figures */}
          <dl className="grid grid-cols-2 sm:grid-cols-4 gap-4 pb-5 border-b border-[#EFEAE0]">
            <div>
              <dt className="text-[11px] text-[#78716C]">Asl-ı Mes’ele (Payda)</dt>
              <dd className="mt-0.5 font-mono text-xl font-semibold text-[#1C1917] tabular-nums">
                {result.aslMesela}
                {result.isAvl && (
                  <span className="text-[#9A3412]"> → {result.finalDenominator}</span>
                )}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] text-[#78716C]">Hak Sahibi Vâris</dt>
              <dd className="mt-0.5 font-mono text-xl font-semibold text-[#14532D] tabular-nums">
                {result.shares.reduce((s, r) => s + r.count, 0)} kişi
              </dd>
            </div>
            <div>
              <dt className="text-[11px] text-[#78716C]">Dağıtılan Oran</dt>
              <dd className="mt-0.5 font-mono text-xl font-semibold text-[#1C1917] tabular-nums">
                %
                {(
                  (result.totalDistributedFraction.n / result.totalDistributedFraction.d) *
                  100
                ).toFixed(1)}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] text-[#78716C]">Sâfî Tereke</dt>
              <dd className="mt-0.5 font-mono text-lg font-semibold text-[#1E3A5F] tabular-nums truncate">
                {result.netEstate > 0 ? `${formatCurrency(result.netEstate)} TL` : 'Oransal'}
              </dd>
            </div>
          </dl>

          {/* Live Hanefî ↔ Cumhur Difference Callout (for Müştereke, Ekderiyye, Dede+Kardeşler) */}
          {mode === 'tafsili' && result.hasMadhhabDifference && result.madhhabDifferenceHint && (
            <div className="p-4 bg-[#F1EDE4]/70 border border-[#D6CEBE] rounded-md flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <p className="text-xs text-[#292524] leading-relaxed">
                <span className="font-semibold text-[#1E3A5F]">Mezhep İhtilafı Aktif: </span>
                {result.madhhabDifferenceHint}
              </p>
              <button
                type="button"
                onClick={() => {
                  setActivePresetId(null);
                  setInput((p) => ({
                    ...p,
                    madhhabRule: p.madhhabRule === 'hanefi' ? 'cumhur' : 'hanefi',
                  }));
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-[#1E3A5F] hover:bg-[#162D4B] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <ArrowLeftRight className="w-3.5 h-3.5" aria-hidden="true" />
                <span>
                  {input.madhhabRule === 'hanefi' ? 'Cumhur Usûlüne Geç' : 'Hanefî Usûlüne Geç'}
                </span>
              </button>
            </div>
          )}

          {/* Special Case Notice */}
          {result.specialCaseBanner && (
            <div className="p-4 bg-[#FAF8F3] border border-[#D6CEBE] rounded-md text-xs sm:text-[13.5px] text-[#292524] leading-relaxed">
              <GlossaryText text={result.specialCaseBanner} />
            </div>
          )}

          {/* Interactive D3 Pie / Donut Chart */}
          {result.shares.length > 0 && (
            <FeraizPayPieChart
              shares={result.shares}
              aslMesela={result.aslMesela}
              finalDenominator={result.finalDenominator}
              isAvl={result.isAvl}
              isRedd={result.isRedd}
              netEstate={result.netEstate}
              totalDistributedPct={
                (result.totalDistributedFraction.n / result.totalDistributedFraction.d) * 100
              }
              activeShareId={activeShareId}
              onActiveShareChange={setActiveShareId}
            />
          )}

          {/* Main Distribution Ledger */}
          {result.shares.length === 0 ? (
            <div className="py-12 text-center bg-[#FAF8F3] border border-[#E3DDD1] rounded-md px-5">
              <Scale className="w-6 h-6 text-[#78716C] mx-auto mb-2" aria-hidden="true" />
              <p className="font-serif text-xl text-[#1C1917]">Vâris seçimi yapınız</p>
              <p className="mt-1 text-xs text-[#57534E] max-w-md mx-auto">
                Sol sütundan hayatta olan mirasçıları işaretleyin veya yukarıdaki hızlı örneklerden
                birini tek tıkla yükleyin.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#D6CEBE] text-[11px] font-semibold text-[#57534E]">
                    <th className="py-2.5 pr-3">Vâris ve Şer’î Dayanak</th>
                    <th className="py-2.5 px-3 text-right whitespace-nowrap">Pay (Kesir)</th>
                    <th className="py-2.5 px-3 text-right whitespace-nowrap">Oran</th>
                    {result.netEstate > 0 && (
                      <th className="py-2.5 pl-3 text-right whitespace-nowrap">Tutar (TL)</th>
                    )}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EFEAE0]">
                  {result.shares.map((row, idx) => {
                    const isRowHighlighted = activeShareId === row.id;
                    const swatchColor =
                      FERAIZ_CHART_PALETTE[idx % FERAIZ_CHART_PALETTE.length];
                    return (
                      <tr
                        key={row.id}
                        onMouseEnter={() => setActiveShareId(row.id)}
                        onMouseLeave={() => setActiveShareId(null)}
                        className={`align-top transition-colors ${
                          isRowHighlighted ? 'bg-[#FAF8F3]' : 'hover:bg-[#FAF8F3]/60'
                        }`}
                      >
                        <td className="py-3.5 pr-3">
                          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                            <span
                              className="w-2.5 h-2.5 rounded-[2px] shrink-0"
                              style={{ backgroundColor: swatchColor }}
                              aria-hidden="true"
                            />
                            <span className="font-serif text-base font-semibold text-[#1C1917]">
                              {row.label}
                            </span>
                            <span
                              dir="rtl"
                              lang="ar"
                              className="font-serif text-sm text-[#78716C]"
                            >
                              {row.arabicLabel}
                            </span>
                          </div>
                          <p className="mt-0.5 text-[11px] font-medium text-[#14532D]">
                            {row.basis}
                          </p>
                          <p className="mt-0.5 text-xs text-[#57534E] leading-relaxed">
                            {row.evidence}
                          </p>
                          {row.note && (
                            <p className="mt-1 text-[11.5px] text-[#1E3A5F] leading-relaxed">
                              {row.note}
                            </p>
                          )}
                        </td>

                        <td className="py-3.5 px-3 text-right whitespace-nowrap font-mono tabular-nums">
                          <span className="text-sm font-semibold text-[#1C1917]">
                            {formatFrac(row.finalFraction)}
                          </span>
                          {row.count > 1 && (
                            <span className="block text-[11px] text-[#78716C] mt-0.5">
                              Kişi başı: {formatFrac(row.perPersonFraction)}
                            </span>
                          )}
                        </td>

                        <td className="py-3.5 px-3 text-right whitespace-nowrap font-mono text-sm text-[#44403C] tabular-nums">
                          %{row.percentage.toFixed(2)}
                          {row.count > 1 && (
                            <span className="block text-[11px] text-[#78716C] mt-0.5">
                              %{(row.percentage / row.count).toFixed(2)} / kişi
                            </span>
                          )}
                        </td>

                        {result.netEstate > 0 && (
                          <td className="py-3.5 pl-3 text-right whitespace-nowrap font-mono text-sm font-semibold text-[#14532D] tabular-nums">
                            {formatCurrency(row.amount)}
                            {row.count > 1 && (
                              <span className="block text-[11px] font-normal text-[#78716C] mt-0.5">
                                {formatCurrency(row.perPersonAmount)} / kişi
                              </span>
                            )}
                          </td>
                        )}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}

          {/* Step-by-Step Calculation Logic */}
          {stepSummary.length > 0 && (
            <div className="pt-4 border-t border-[#EFEAE0] space-y-2">
              <p className="text-xs font-semibold text-[#57534E]">Adım Adım Hesap Özeti</p>
              <ol className="space-y-1.5 text-xs text-[#44403C] leading-relaxed">
                {stepSummary.map((line, i) => (
                  <li key={i} className="flex items-baseline gap-2">
                    <span className="font-mono text-[11px] text-[#14532D] tabular-nums shrink-0">
                      0{i + 1}.
                    </span>
                    <span>{line}</span>
                  </li>
                ))}
              </ol>
            </div>
          )}

          {/* Unallocated Remainder Note */}
          {result.unallocatedNote && result.shares.length > 0 && (
            <div className="p-4 bg-[#FAF8F3] border border-[#E3DDD1] rounded-md text-xs text-[#44403C] leading-relaxed">
              <span className="font-semibold text-[#1E3A5F]">Kalan Tereke Notu: </span>
              {result.unallocatedNote}
            </div>
          )}

          {/* Blocked Heirs (Hacb-ı Hırmân & İstiğrâk) */}
          {result.blockedHeirs.length > 0 && (
            <div className="pt-5 border-t border-[#EFEAE0] space-y-3">
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="font-serif text-lg font-semibold text-[#1C1917]">
                  Hacb-ı Hırmân veya İstiğrâk ile Pay Alamayan Vârisler
                </h3>
                <span className="font-mono text-xs text-[#9A3412] tabular-nums">
                  {result.blockedHeirs.length} grup
                </span>
              </div>
              <ul className="space-y-2.5">
                {result.blockedHeirs.map((b) => (
                  <li
                    key={b.id}
                    className="p-3.5 bg-[#FAF8F3] border border-[#E3DDD1] rounded-md text-xs"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-semibold text-[#1C1917]">
                        {b.label} ({b.count} kişi)
                      </span>
                      <span className="font-medium text-[#9A3412]">Hâcib: {b.blockedBy}</span>
                    </div>
                    <p className="mt-1 text-[#57534E] leading-relaxed">{b.reason}</p>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Footer Links to Kardeş Durumları & Miras Meseleler */}
          {(onOpenMeselelerTab || onOpenKardeslerTab) && (
            <div className="pt-4 border-t border-[#EFEAE0] flex flex-wrap items-center justify-between gap-3 text-xs">
              <span className="text-[#78716C]">
                Erkek ve kız kardeşlerin tüm hâllerini veya mukayeseli miras meselelerini inceleyin.
              </span>
              <div className="flex flex-wrap items-center gap-4">
                {onOpenKardeslerTab && (
                  <button
                    type="button"
                    onClick={onOpenKardeslerTab}
                    className="inline-flex items-center gap-1 font-semibold text-[#1E3A5F] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Kardeşlerin Miras Durumları</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                )}
                {onOpenMeselelerTab && (
                  <button
                    type="button"
                    onClick={onOpenMeselelerTab}
                    className="inline-flex items-center gap-1 font-semibold text-[#14532D] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>{mirasMeseleCount} Miras Meselesine Geç</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
