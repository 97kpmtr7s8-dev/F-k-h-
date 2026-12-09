import { useMemo, useState } from 'react';
import { ArrowLeftRight, Calendar, Check, Copy, RotateCcw } from 'lucide-react';
import {
  addLunarDuration,
  convertHijriToSolar,
  convertSolarToHijri,
  FIQH_HISTORICAL_MILESTONES,
  getHijriMonthLength,
  getHijriYearSpan,
  getSolarMonthLength,
  getSolarYearSpan,
  HIJRI_MONTHS,
  SOLAR_MONTHS_TR,
  type FiqhMilestone,
  type HilalOffset,
} from '../data/hijriCalendarEngine';
import type { ClassicalWork } from '../types/fiqh';

type ConverterTab = 'tam-tarih' | 'yil' | 'sure';
type Direction = 'hijri-to-solar' | 'solar-to-hijri';

interface HijriGregorianConverterProps {
  works: ClassicalWork[];
  onOpenLibraryWithQuery?: (query: string) => void;
}

function getTodaySolar(): { year: number; month: number; day: number } {
  const now = new Date();
  return {
    year: now.getFullYear(),
    month: now.getMonth() + 1,
    day: now.getDate(),
  };
}

function parseClampedInt(raw: string, min: number, max: number, fallback: number): number {
  const trimmed = raw.trim();
  if (!trimmed) return fallback;
  const parsed = Number.parseInt(trimmed, 10);
  if (!Number.isFinite(parsed)) return fallback;
  return Math.max(min, Math.min(max, parsed));
}

function parseOptionalInt(raw: string): number | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;
  if (!/^-?\d+$/.test(trimmed)) return null;
  const parsed = Number.parseInt(trimmed, 10);
  return Number.isFinite(parsed) ? parsed : null;
}

const HILAL_OFFSET_OPTIONS: { value: HilalOffset; label: string; detail: string }[] = [
  {
    value: 0,
    label: 'Standart Medenî (16 Temmuz 622)',
    detail: '30 yıllık kamerî kebîse çevrimi (Cuma başlangıçlı klasik kronoloji)',
  },
  {
    value: 1,
    label: 'Astronomik / TDV (+1 gün)',
    detail: '15 Temmuz 622 Perşembe başlangıçlı astronomik / Diyanet-Ümmü’l-Kurâ hizası',
  },
  {
    value: -1,
    label: 'Rü’yet-i Hilâl (-1 gün)',
    detail: 'Yerel hilâl gözleminin bir gün geç başladığı bölgeler için',
  },
];

export function HijriGregorianConverter({
  works,
  onOpenLibraryWithQuery,
}: HijriGregorianConverterProps) {
  const initialToday = useMemo(() => {
    const t = getTodaySolar();
    return convertSolarToHijri(t.year, t.month, t.day, 0);
  }, []);

  const [tab, setTab] = useState<ConverterTab>('tam-tarih');
  const [direction, setDirection] = useState<Direction>('hijri-to-solar');
  const [hilalOffset, setHilalOffset] = useState<HilalOffset>(0);

  // Full-date inputs stored as strings so users can freely edit/clear without mid-typing snapping
  const [hYearStr, setHYearStr] = useState<string>(String(initialToday.hijri.year));
  const [hMonth, setHMonth] = useState<number>(initialToday.hijri.month);
  const [hDayStr, setHDayStr] = useState<string>(String(initialToday.hijri.day));

  const [sYearStr, setSYearStr] = useState<string>(String(initialToday.solar.year));
  const [sMonth, setSMonth] = useState<number>(initialToday.solar.month);
  const [sDayStr, setSDayStr] = useState<string>(String(initialToday.solar.day));

  // Year-only inputs (İSNAD / death date)
  const [yearModeDir, setYearModeDir] = useState<Direction>('hijri-to-solar');
  const [onlyHijriYearStr, setOnlyHijriYearStr] = useState<string>('150');
  const [onlySolarYearStr, setOnlySolarYearStr] = useState<string>('767');

  // Fiqh duration base date (solar input for practical contemporary use)
  const [baseSolarYearStr, setBaseSolarYearStr] = useState<string>(
    String(initialToday.solar.year),
  );
  const [baseSolarMonth, setBaseSolarMonth] = useState<number>(initialToday.solar.month);
  const [baseSolarDayStr, setBaseSolarDayStr] = useState<string>(String(initialToday.solar.day));
  const [driftYearsStr, setDriftYearsStr] = useState<string>('10');

  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [activeMilestoneId, setActiveMilestoneId] = useState<string | null>(null);

  // Resolved numeric values with clean bounds
  const hYearNum = parseClampedInt(hYearStr, 1, 2000, initialToday.hijri.year);
  const maxHDay = getHijriMonthLength(hYearNum, hMonth);
  const hDayNum = parseClampedInt(hDayStr, 1, maxHDay, 1);

  const sYearNum = parseClampedInt(sYearStr, 622, 2500, initialToday.solar.year);
  const maxSDay = getSolarMonthLength(sYearNum, sMonth);
  const sDayNum = parseClampedInt(sDayStr, 1, maxSDay, 1);

  const onlyHijriYearNum = parseClampedInt(onlyHijriYearStr, 1, 2000, 150);
  const onlySolarYearNum = parseClampedInt(onlySolarYearStr, 623, 2500, 767);

  const baseSolarYearNum = parseClampedInt(
    baseSolarYearStr,
    622,
    2500,
    initialToday.solar.year,
  );
  const maxBaseSDay = getSolarMonthLength(baseSolarYearNum, baseSolarMonth);
  const baseSolarDayNum = parseClampedInt(baseSolarDayStr, 1, maxBaseSDay, 1);
  const driftYearsNum = parseClampedInt(driftYearsStr, 1, 100, 10);

  // Inline range notices while user types out-of-range values
  const fullInputWarning = useMemo(() => {
    if (direction === 'hijri-to-solar') {
      const yRaw = parseOptionalInt(hYearStr);
      const dRaw = parseOptionalInt(hDayStr);
      if (yRaw !== null && (yRaw < 1 || yRaw > 2000)) {
        return 'Hicrî yıl 1 ile 2000 arasında olmalıdır; hesaplama sınır değerine uyarlandı.';
      }
      if (dRaw !== null && (dRaw < 1 || dRaw > maxHDay)) {
        return `Seçili hicrî ay ${maxHDay} gün çeker; gün değeri 1–${maxHDay} aralığına uyarlandı.`;
      }
      return null;
    }
    const yRaw = parseOptionalInt(sYearStr);
    const dRaw = parseOptionalInt(sDayStr);
    if (yRaw !== null && (yRaw < 622 || yRaw > 2500)) {
      return 'Miladî / Jülyen yıl 622 ile 2500 arasında olmalıdır; hesaplama sınır değerine uyarlandı.';
    }
    if (dRaw !== null && (dRaw < 1 || dRaw > maxSDay)) {
      return `Seçili miladî ay ${maxSDay} gün çeker; gün değeri 1–${maxSDay} aralığına uyarlandı.`;
    }
    return null;
  }, [direction, hYearStr, hDayStr, sYearStr, sDayStr, maxHDay, maxSDay]);

  const yearInputWarning = useMemo(() => {
    if (yearModeDir === 'hijri-to-solar') {
      const yRaw = parseOptionalInt(onlyHijriYearStr);
      if (yRaw !== null && (yRaw < 1 || yRaw > 2000)) {
        return 'Hicrî yıl 1 ile 2000 arasında olmalıdır.';
      }
      return null;
    }
    const yRaw = parseOptionalInt(onlySolarYearStr);
    if (yRaw !== null && (yRaw < 623 || yRaw > 2500)) {
      return 'Tam yıllık karşılık için Miladî / Jülyen yıl 623 ile 2500 arasında olmalıdır.';
    }
    return null;
  }, [yearModeDir, onlyHijriYearStr, onlySolarYearStr]);

  const fullResult = useMemo(() => {
    if (direction === 'hijri-to-solar') {
      return convertHijriToSolar(hYearNum, hMonth, hDayNum, hilalOffset);
    }
    return convertSolarToHijri(sYearNum, sMonth, sDayNum, hilalOffset);
  }, [direction, hYearNum, hMonth, hDayNum, sYearNum, sMonth, sDayNum, hilalOffset]);

  const hijriSpan = useMemo(
    () => getHijriYearSpan(onlyHijriYearNum, hilalOffset),
    [onlyHijriYearNum, hilalOffset],
  );

  const solarSpan = useMemo(
    () => getSolarYearSpan(onlySolarYearNum, hilalOffset),
    [onlySolarYearNum, hilalOffset],
  );

  const durationCalc = useMemo(() => {
    const start = convertSolarToHijri(
      baseSolarYearNum,
      baseSolarMonth,
      baseSolarDayNum,
      hilalOffset,
    );
    const havl = addLunarDuration(start.hijri, 1, 0, 0, hilalOffset);
    const vefatIddet = addLunarDuration(start.hijri, 0, 4, 10, hilalOffset);
    const ucAyIddet = addLunarDuration(start.hijri, 0, 3, 0, hilalOffset);
    const customLunarEnd = addLunarDuration(start.hijri, driftYearsNum, 0, 0, hilalOffset);
    const solarEquivalentDays = Math.round(driftYearsNum * 365.2425);
    const lunarTotalDays = customLunarEnd.jdn - start.jdn;

    return {
      start,
      havl,
      havlDays: havl.jdn - start.jdn,
      vefatIddet,
      vefatDays: vefatIddet.jdn - start.jdn,
      ucAyIddet,
      ucAyDays: ucAyIddet.jdn - start.jdn,
      customLunarEnd,
      lunarTotalDays,
      dayDrift: solarEquivalentDays - lunarTotalDays,
    };
  }, [baseSolarYearNum, baseSolarMonth, baseSolarDayNum, driftYearsNum, hilalOffset]);

  // Active Hijri year for matching contemporary works in the archive
  const contextHijriYear =
    tab === 'tam-tarih'
      ? Math.max(1, fullResult.hijri.year)
      : tab === 'yil'
        ? yearModeDir === 'hijri-to-solar'
          ? hijriSpan.hijriYear
          : Math.max(1, solarSpan.startHijri.hijri.year)
        : Math.max(1, durationCalc.start.hijri.year);

  const contemporaryWorks = useMemo(() => {
    return works
      .filter((w) => {
        if (w.deathHijri !== undefined) {
          return Math.abs(w.deathHijri - contextHijriYear) <= 75;
        }
        return false;
      })
      .sort(
        (a, b) =>
          Math.abs((a.deathHijri ?? 0) - contextHijriYear) -
          Math.abs((b.deathHijri ?? 0) - contextHijriYear),
      )
      .slice(0, 5);
  }, [works, contextHijriYear]);

  const syncInputsToResult = (targetDir: Direction) => {
    if (!fullResult.isPreHijra) {
      setHYearStr(String(fullResult.hijri.year));
      setHMonth(fullResult.hijri.month);
      setHDayStr(String(fullResult.hijri.day));
    }
    setSYearStr(String(fullResult.solar.year));
    setSMonth(fullResult.solar.month);
    setSDayStr(String(fullResult.solar.day));
    setDirection(targetDir);
  };

  const handleSwapDirection = () => {
    syncInputsToResult(direction === 'hijri-to-solar' ? 'solar-to-hijri' : 'hijri-to-solar');
  };

  const handleLoadToday = () => {
    const t = getTodaySolar();
    const conv = convertSolarToHijri(t.year, t.month, t.day, hilalOffset);
    setHYearStr(String(conv.hijri.year));
    setHMonth(conv.hijri.month);
    setHDayStr(String(conv.hijri.day));
    setSYearStr(String(conv.solar.year));
    setSMonth(conv.solar.month);
    setSDayStr(String(conv.solar.day));
    setBaseSolarYearStr(String(conv.solar.year));
    setBaseSolarMonth(conv.solar.month);
    setBaseSolarDayStr(String(conv.solar.day));
    setOnlyHijriYearStr(String(conv.hijri.year));
    setOnlySolarYearStr(String(conv.solar.year));
    setActiveMilestoneId(null);
  };

  const handleLoadMilestone = (m: FiqhMilestone) => {
    const conv = convertHijriToSolar(m.hijri.year, m.hijri.month, m.hijri.day, hilalOffset);
    setDirection('hijri-to-solar');
    setHYearStr(String(m.hijri.year));
    setHMonth(m.hijri.month);
    setHDayStr(String(m.hijri.day));
    setSYearStr(String(conv.solar.year));
    setSMonth(conv.solar.month);
    setSDayStr(String(conv.solar.day));
    setOnlyHijriYearStr(String(m.hijri.year));
    setOnlySolarYearStr(String(Math.max(623, conv.solar.year)));
    setActiveMilestoneId(m.id);
    if (tab === 'sure') {
      setTab('tam-tarih');
    }
  };

  const handleCopy = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  const fullCitationString = `${fullResult.formattedHijri} / ${fullResult.formattedSolar} (${fullResult.weekdayTurkish})`;
  const activeHilalOption =
    HILAL_OFFSET_OPTIONS.find((opt) => opt.value === hilalOffset) ?? HILAL_OFFSET_OPTIONS[0];

  return (
    <div className="space-y-10">
      {/* Main Converter Shell */}
      <section className="bg-white border border-[#E3DDD1] rounded-md p-6 sm:p-8">
        {/* Header & Mode Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-[#EFEAE0]">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#57534E]">
              Kronoloji ve Vakit Aracı · Hicrî (Kamerî) – Miladî / Jülyen Hesaplama
            </p>
            <h2 className="mt-1 font-serif text-3xl sm:text-4xl font-semibold text-[#1C1917] leading-tight headline-balance">
              Hicrî–Miladî Tarih Dönüştürücü
            </h2>
            <p className="mt-2 text-sm text-[#44403C] leading-relaxed">
              Klasik fıkıh kaynaklarındaki müellif vefat tarihlerini, telif yıllarını ve kamerî
              takvime bağlı fıkhî süreleri (zekât havli, iddet) 1582 Jülyen–Gregoryen geçişini
              gözeterek dönüştürün.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Tarih aracı modu"
            className="inline-flex items-center p-1 bg-[#F1EDE4] border border-[#E3DDD1] rounded-md self-start lg:self-auto shrink-0 overflow-x-auto max-w-full"
          >
            {(
              [
                { id: 'tam-tarih', label: 'Tam Tarih Dönüştür' },
                { id: 'yil', label: 'Sadece Yıl (İSNAD)' },
                { id: 'sure', label: 'Fıkhî Süreler (Havl & İddet)' },
              ] as const
            ).map((item) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={tab === item.id}
                onClick={() => setTab(item.id)}
                className={`px-3.5 py-2 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  tab === item.id
                    ? 'bg-white text-[#1C1917] shadow-xs'
                    : 'text-[#57534E] hover:text-[#1C1917]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* Shared Calendar Basis / Hilal Adjustment Strip */}
        <div className="pt-4 pb-5 border-b border-[#EFEAE0] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <label
              htmlFor="hilal-offset-select"
              className="text-xs font-medium text-[#57534E] whitespace-nowrap"
            >
              Takvim / Rü’yet Esası:
            </label>
            <select
              id="hilal-offset-select"
              value={hilalOffset}
              onChange={(e) => setHilalOffset(Number(e.target.value) as HilalOffset)}
              className="bg-[#F9F7F2] border border-[#D6CEBE] rounded-md px-3 py-1.5 text-xs font-medium text-[#1C1917] focus:outline-2 focus:outline-[#14532D]"
            >
              {HILAL_OFFSET_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
          <p className="text-xs text-[#78716C]">{activeHilalOption.detail}</p>
        </div>

        {/* ================================================================= */}
        {/* TAB 1: FULL DATE BIDIRECTIONAL CONVERTER                          */}
        {/* ================================================================= */}
        {tab === 'tam-tarih' && (
          <div className="pt-7 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Input Column */}
            <div className="lg:col-span-6 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div
                  role="group"
                  aria-label="Dönüştürme yönü"
                  className="inline-flex items-center p-1 bg-[#F9F7F2] border border-[#E3DDD1] rounded-md"
                >
                  <button
                    type="button"
                    onClick={() => syncInputsToResult('hijri-to-solar')}
                    className={`px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      direction === 'hijri-to-solar'
                        ? 'bg-[#14532D] text-white'
                        : 'text-[#57534E] hover:text-[#1C1917]'
                    }`}
                  >
                    Hicrî → Miladî
                  </button>
                  <button
                    type="button"
                    onClick={() => syncInputsToResult('solar-to-hijri')}
                    className={`px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      direction === 'solar-to-hijri'
                        ? 'bg-[#14532D] text-white'
                        : 'text-[#57534E] hover:text-[#1C1917]'
                    }`}
                  >
                    Miladî → Hicrî
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleSwapDirection}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#1C1917] bg-[#F1EDE4] hover:bg-[#E7E0D2] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <ArrowLeftRight className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Yönü Çevir</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleLoadToday}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#14532D] bg-[#F1EDE4] hover:bg-[#E7E0D2] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Bugün</span>
                  </button>
                </div>
              </div>

              {direction === 'hijri-to-solar' ? (
                <div className="space-y-4">
                  <p className="text-xs font-semibold text-[#57534E]">
                    Hicrî (Kamerî) Tarih Girişi · H. 1 – 2000
                  </p>
                  <div className="grid grid-cols-3 gap-3">
                    <div>
                      <label
                        htmlFor="hijri-day"
                        className="block text-xs font-medium text-[#57534E] mb-1.5"
                      >
                        Gün (1–{maxHDay})
                      </label>
                      <input
                        id="hijri-day"
                        type="text"
                        inputMode="numeric"
                        value={hDayStr}
                        onChange={(e) => {
                          setActiveMilestoneId(null);
                          setHDayStr(e.target.value.replace(/[^\d]/g, '').slice(0, 2));
                        }}
                        onBlur={() => setHDayStr(String(hDayNum))}
                        placeholder="1"
                        className="w-full bg-[#F9F7F2] border border-[#D6CEBE] rounded-md px-3 py-2.5 text-sm font-mono tabular-nums text-[#1C1917] focus:outline-2 focus:outline-[#14532D]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="hijri-month"
                        className="block text-xs font-medium text-[#57534E] mb-1.5"
                      >
                        Hicrî Ay
                      </label>
                      <select
                        id="hijri-month"
                        value={hMonth}
                        onChange={(e) => {
                          setActiveMilestoneId(null);
                          const nextM = Number(e.target.value);
                          setHMonth(nextM);
                          const lim = getHijriMonthLength(hYearNum, nextM);
                          if (hDayNum > lim) setHDayStr(String(lim));
                        }}
                        className="w-full bg-[#F9F7F2] border border-[#D6CEBE] rounded-md px-2.5 py-2.5 text-sm text-[#1C1917] focus:outline-2 focus:outline-[#14532D]"
                      >
                        {HIJRI_MONTHS.map((m) => (
                          <option key={m.index} value={m.index}>
                            {m.index}. {m.turkish}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="hijri-year"
                        className="block text-xs font-medium text-[#57534E] mb-1.5"
                      >
                        Hicrî Yıl
                      </label>
                      <input
                        id="hijri-year"
                        type="text"
                        inputMode="numeric"
                        value={hYearStr}
                        onChange={(e) => {
                          setActiveMilestoneId(null);
                          const cleaned = e.target.value.replace(/[^\d]/g, '').slice(0, 4);
                          setHYearStr(cleaned);
                          const parsed = parseOptionalInt(cleaned);
                          if (parsed !== null && parsed >= 1 && parsed <= 2000) {
                            const lim = getHijriMonthLength(parsed, hMonth);
                            if (hDayNum > lim) setHDayStr(String(lim));
                          }
                        }}
                        onBlur={() => {
                          setHYearStr(String(hYearNum));
                          const lim = getHijriMonthLength(hYearNum, hMonth);
                          if (hDayNum > lim) setHDayStr(String(lim));
                        }}
                        placeholder="1448"
                        className="w-full bg-[#F9F7F2] border border-[#D6CEBE] rounded-md px-3 py-2.5 text-sm font-mono tabular-nums text-[#1C1917] focus:outline-2 focus:outline-[#14532D]"
                      />
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <p className="text-xs font-semibold text-[#57534E]">
                    Miladî / Jülyen Tarih Girişi · M. 622 – 2500
                  </p>
                  <div className="grid grid-cols-3 gap-3">
                    <div>
                      <label
                        htmlFor="solar-day"
                        className="block text-xs font-medium text-[#57534E] mb-1.5"
                      >
                        Gün (1–{maxSDay})
                      </label>
                      <input
                        id="solar-day"
                        type="text"
                        inputMode="numeric"
                        value={sDayStr}
                        onChange={(e) => {
                          setActiveMilestoneId(null);
                          setSDayStr(e.target.value.replace(/[^\d]/g, '').slice(0, 2));
                        }}
                        onBlur={() => setSDayStr(String(sDayNum))}
                        placeholder="1"
                        className="w-full bg-[#F9F7F2] border border-[#D6CEBE] rounded-md px-3 py-2.5 text-sm font-mono tabular-nums text-[#1C1917] focus:outline-2 focus:outline-[#14532D]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="solar-month"
                        className="block text-xs font-medium text-[#57534E] mb-1.5"
                      >
                        Miladî Ay
                      </label>
                      <select
                        id="solar-month"
                        value={sMonth}
                        onChange={(e) => {
                          setActiveMilestoneId(null);
                          const nextM = Number(e.target.value);
                          setSMonth(nextM);
                          const lim = getSolarMonthLength(sYearNum, nextM);
                          if (sDayNum > lim) setSDayStr(String(lim));
                        }}
                        className="w-full bg-[#F9F7F2] border border-[#D6CEBE] rounded-md px-2.5 py-2.5 text-sm text-[#1C1917] focus:outline-2 focus:outline-[#14532D]"
                      >
                        {SOLAR_MONTHS_TR.map((label, idx) => (
                          <option key={label} value={idx + 1}>
                            {idx + 1}. {label}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="solar-year"
                        className="block text-xs font-medium text-[#57534E] mb-1.5"
                      >
                        Miladî Yıl
                      </label>
                      <input
                        id="solar-year"
                        type="text"
                        inputMode="numeric"
                        value={sYearStr}
                        onChange={(e) => {
                          setActiveMilestoneId(null);
                          const cleaned = e.target.value.replace(/[^\d]/g, '').slice(0, 4);
                          setSYearStr(cleaned);
                          const parsed = parseOptionalInt(cleaned);
                          if (parsed !== null && parsed >= 622 && parsed <= 2500) {
                            const lim = getSolarMonthLength(parsed, sMonth);
                            if (sDayNum > lim) setSDayStr(String(lim));
                          }
                        }}
                        onBlur={() => {
                          setSYearStr(String(sYearNum));
                          const lim = getSolarMonthLength(sYearNum, sMonth);
                          if (sDayNum > lim) setSDayStr(String(lim));
                        }}
                        placeholder="2026"
                        className="w-full bg-[#F9F7F2] border border-[#D6CEBE] rounded-md px-3 py-2.5 text-sm font-mono tabular-nums text-[#1C1917] focus:outline-2 focus:outline-[#14532D]"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Contextual Validation / Historical Transition Notices */}
              {(fullInputWarning || fullResult.reformGapAdjusted || fullResult.isPreHijra) && (
                <div
                  role="status"
                  className="p-3.5 bg-[#FAF8F3] border border-[#D6CEBE] rounded-md space-y-1 text-xs text-[#9A3412] leading-relaxed"
                >
                  {fullInputWarning && <p>{fullInputWarning}</p>}
                  {fullResult.reformGapAdjusted && (
                    <p>
                      5–14 Ekim 1582 tarihleri Gregoryen takvim reformu gereği tarihî olarak
                      atlanmıştır; 4 Ekim 1582 (Jülyen) gününü doğrudan 15 Ekim 1582 (Gregoryen)
                      izlediğinden sonuç 15 Ekim 1582 için gösterilmektedir.
                    </p>
                  )}
                  {fullResult.isPreHijra && (
                    <p>
                      Seçilen tarih Hicrî takvim başlangıcından (1 Muharrem 1 / 16 Temmuz 622)
                      öncesine düştüğünden Hicret Öncesi (H.Ö.) olarak gösterilmektedir.
                    </p>
                  )}
                </div>
              )}

              {/* Contextual Hijri Month & Calendar System Notes */}
              <div className="pt-4 border-t border-[#EFEAE0] space-y-2.5 text-xs text-[#44403C] leading-relaxed">
                <p>
                  <span className="font-semibold text-[#1C1917]">
                    {fullResult.hijriMonth.turkish} ({fullResult.hijriMonth.arabic}) Ayı Notu:{' '}
                  </span>
                  {fullResult.hijriMonth.note}
                </p>
                <p className="text-[#57534E]">
                  <span className="font-semibold text-[#1C1917]">Takvim Standardı: </span>
                  {fullResult.solarCalendarSystem} · Hicrî hesaplama 30 yıllık kamerî kebîse
                  çevrimiyle yapılır; yerel hilâl gözlemine (rü’yet-i hilâl) göre yukarıdaki
                  menüden ±1 gün hizalama yapılabilir.
                </p>
              </div>
            </div>

            {/* Right Reading Sheet Result */}
            <div className="lg:col-span-6 bg-[#F9F7F2] border border-[#E3DDD1] rounded-md p-6 space-y-5">
              <div className="flex items-start justify-between gap-3 pb-4 border-b border-[#E3DDD1]">
                <div>
                  <p className="text-xs font-medium text-[#14532D]">
                    {direction === 'hijri-to-solar'
                      ? 'Hesaplanan Miladî / Jülyen Karşılık'
                      : 'Hesaplanan Hicrî (Kamerî) Karşılık'}
                  </p>
                  <h3 className="mt-1 font-serif text-3xl sm:text-4xl font-semibold text-[#1C1917] leading-tight">
                    {direction === 'hijri-to-solar'
                      ? fullResult.formattedSolar
                      : fullResult.formattedHijri}
                  </h3>
                  <p className="mt-1 text-sm text-[#57534E]">
                    {fullResult.weekdayTurkish} ·{' '}
                    <span dir="rtl" lang="ar" className="font-serif text-base text-[#44403C]">
                      {fullResult.weekdayArabic}
                    </span>
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => handleCopy('full', fullCitationString)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#1C1917] bg-white border border-[#D6CEBE] hover:border-[#14532D] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copiedKey === 'full' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#14532D]" aria-hidden="true" />
                      <span>Kopyalandı</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Tarihi Kopyala</span>
                    </>
                  )}
                </button>
              </div>

              {/* Dual Date Comparison Ledger */}
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div>
                  <dt className="text-[11px] font-medium text-[#78716C]">Hicrî (Kamerî) Tarih</dt>
                  <dd className="mt-0.5 font-serif text-xl font-semibold text-[#1C1917]">
                    {fullResult.formattedHijri}
                  </dd>
                  <dd className="text-xs text-[#57534E] tabular-nums">
                    {fullResult.hijriCentury} ·{' '}
                    {fullResult.hijriLeapYear ? 'Kebîse Yıl (355 gün)' : 'Basit Yıl (354 gün)'}
                  </dd>
                </div>

                <div>
                  <dt className="text-[11px] font-medium text-[#78716C]">
                    {fullResult.solarCalendarSystem === 'Miladî (Jülyen)'
                      ? 'Jülyen (Tarihî) Karşılık'
                      : 'Miladî (Gregoryen) Karşılık'}
                  </dt>
                  <dd className="mt-0.5 font-serif text-xl font-semibold text-[#1C1917]">
                    {fullResult.formattedSolar}
                  </dd>
                  <dd className="text-xs text-[#57534E] tabular-nums">
                    {fullResult.solarCentury} ·{' '}
                    {fullResult.solarLeapYear ? 'Artık Yıl (366 gün)' : 'Normal Yıl (365 gün)'}
                  </dd>
                </div>
              </dl>

              {/* Academic Citation Strip */}
              <div className="pt-4 border-t border-[#E3DDD1] flex flex-wrap items-center justify-between gap-3">
                <div className="text-xs text-[#57534E]">
                  <span className="font-medium text-[#1C1917]">İSNAD / TDV Atıf Biçimi: </span>
                  <span className="font-mono text-[#14532D] tabular-nums">
                    ö. {fullResult.isnadDualYear}
                  </span>
                  <span className="mx-2 text-[#D6CEBE]" aria-hidden="true">
                    ·
                  </span>
                  <span className="font-mono text-[#78716C] tabular-nums">
                    JDN {fullResult.jdn}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => handleCopy('isnad-short', `ö. ${fullResult.isnadDualYear}`)}
                  className="text-xs font-medium text-[#14532D] hover:underline cursor-pointer whitespace-nowrap"
                >
                  {copiedKey === 'isnad-short' ? 'İSNAD Kopyalandı' : 'İSNAD Kopyala'}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ================================================================= */}
        {/* TAB 2: YEAR-ONLY ACADEMIC CONVERTER (İSNAD & VEFAT YILLARI)       */}
        {/* ================================================================= */}
        {tab === 'yil' && (
          <div className="pt-7 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-5">
              <div
                role="group"
                aria-label="Yıl dönüştürme yönü"
                className="inline-flex items-center p-1 bg-[#F9F7F2] border border-[#E3DDD1] rounded-md"
              >
                <button
                  type="button"
                  onClick={() => setYearModeDir('hijri-to-solar')}
                  className={`px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    yearModeDir === 'hijri-to-solar'
                      ? 'bg-[#14532D] text-white'
                      : 'text-[#57534E] hover:text-[#1C1917]'
                  }`}
                >
                  Hicrî Yıl → Miladî Aralık
                </button>
                <button
                  type="button"
                  onClick={() => setYearModeDir('solar-to-hijri')}
                  className={`px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    yearModeDir === 'solar-to-hijri'
                      ? 'bg-[#14532D] text-white'
                      : 'text-[#57534E] hover:text-[#1C1917]'
                  }`}
                >
                  Miladî Yıl → Hicrî Aralık
                </button>
              </div>

              {yearModeDir === 'hijri-to-solar' ? (
                <div>
                  <label
                    htmlFor="only-hijri-year"
                    className="block text-xs font-medium text-[#57534E] mb-1.5"
                  >
                    Hicrî Yıl (örn. Ebû Hanîfe 150, Serahsî 483, Şâtıbî 790)
                  </label>
                  <input
                    id="only-hijri-year"
                    type="text"
                    inputMode="numeric"
                    value={onlyHijriYearStr}
                    onChange={(e) =>
                      setOnlyHijriYearStr(e.target.value.replace(/[^\d]/g, '').slice(0, 4))
                    }
                    onBlur={() => setOnlyHijriYearStr(String(onlyHijriYearNum))}
                    placeholder="150"
                    className="w-full max-w-xs bg-[#F9F7F2] border border-[#D6CEBE] rounded-md px-3.5 py-2.5 text-base font-mono tabular-nums text-[#1C1917] focus:outline-2 focus:outline-[#14532D]"
                  />
                </div>
              ) : (
                <div>
                  <label
                    htmlFor="only-solar-year"
                    className="block text-xs font-medium text-[#57534E] mb-1.5"
                  >
                    Miladî / Jülyen Yıl (örn. 767, 1090, 1582, 1876, 2026)
                  </label>
                  <input
                    id="only-solar-year"
                    type="text"
                    inputMode="numeric"
                    value={onlySolarYearStr}
                    onChange={(e) =>
                      setOnlySolarYearStr(e.target.value.replace(/[^\d]/g, '').slice(0, 4))
                    }
                    onBlur={() => setOnlySolarYearStr(String(onlySolarYearNum))}
                    placeholder="767"
                    className="w-full max-w-xs bg-[#F9F7F2] border border-[#D6CEBE] rounded-md px-3.5 py-2.5 text-base font-mono tabular-nums text-[#1C1917] focus:outline-2 focus:outline-[#14532D]"
                  />
                </div>
              )}

              {yearInputWarning && (
                <p role="status" className="text-xs text-[#9A3412]">
                  {yearInputWarning}
                </p>
              )}

              <p className="text-xs text-[#57534E] leading-relaxed">
                Klasik fıkıh tabakât ve terâcim eserlerinde müellif vefatları çoğunlukla ay-gün
                belirtilmeksizin yalnızca hicrî yıl olarak verilir. Bir hicrî yıl iki miladî yıla
                taştığından, İSNAD ve TDV İslâm Ansiklopedisi daha fazla günün düştüğü baskın miladî
                yılı esas alır.
              </p>
            </div>

            <div className="lg:col-span-7 bg-[#F9F7F2] border border-[#E3DDD1] rounded-md p-6 space-y-5">
              {yearModeDir === 'hijri-to-solar' ? (
                <>
                  <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-[#E3DDD1]">
                    <div>
                      <p className="text-xs font-medium text-[#14532D]">
                        Hicrî {hijriSpan.hijriYear} Yılının Tam Miladî Karşılığı
                      </p>
                      <h3 className="mt-1 font-serif text-3xl font-semibold text-[#1C1917] tabular-nums">
                        {hijriSpan.startSolar.solar.year === hijriSpan.endSolar.solar.year
                          ? `M. ${hijriSpan.startSolar.solar.year}`
                          : `M. ${hijriSpan.startSolar.solar.year} – ${hijriSpan.endSolar.solar.year}`}
                      </h3>
                      <p className="mt-1 text-xs text-[#57534E] tabular-nums">
                        Baskın Miladî Yıl:{' '}
                        <strong className="font-mono text-[#1C1917]">
                          {hijriSpan.dominantSolarYear}
                        </strong>{' '}
                        · {hijriSpan.totalDays} gün (
                        {hijriSpan.isLeap ? 'Kebîse Yıl' : 'Basit Yıl'})
                        {hijriSpan.daysInEndYear > 0 && (
                          <>
                            {' '}
                            · M. {hijriSpan.startSolar.solar.year}: {hijriSpan.daysInStartYear} gün /
                            M. {hijriSpan.endSolar.solar.year}: {hijriSpan.daysInEndYear} gün
                          </>
                        )}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        handleCopy(
                          'isnad-year',
                          `${hijriSpan.hijriYear}/${hijriSpan.dominantSolarYear}`,
                        )
                      }
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#1C1917] bg-white border border-[#D6CEBE] hover:border-[#14532D] rounded-md cursor-pointer whitespace-nowrap shrink-0"
                    >
                      {copiedKey === 'isnad-year' ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#14532D]" aria-hidden="true" />
                          <span>Kopyalandı</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>
                            İSNAD ({hijriSpan.hijriYear}/{hijriSpan.dominantSolarYear})
                          </span>
                        </>
                      )}
                    </button>
                  </div>

                  <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                    <div>
                      <dt className="text-[11px] font-medium text-[#78716C]">
                        Yılbaşı (1 Muharrem {hijriSpan.hijriYear})
                      </dt>
                      <dd className="mt-0.5 font-serif text-xl font-semibold text-[#1C1917]">
                        {hijriSpan.startSolar.formattedSolar}
                      </dd>
                      <dd className="text-xs text-[#57534E]">
                        {hijriSpan.startSolar.weekdayTurkish} ·{' '}
                        {hijriSpan.startSolar.solarCalendarSystem}
                      </dd>
                    </div>

                    <div>
                      <dt className="text-[11px] font-medium text-[#78716C]">
                        Yıl Sonu ({hijriSpan.isLeap ? 30 : 29} Zilhicce {hijriSpan.hijriYear})
                      </dt>
                      <dd className="mt-0.5 font-serif text-xl font-semibold text-[#1C1917]">
                        {hijriSpan.endSolar.formattedSolar}
                      </dd>
                      <dd className="text-xs text-[#57534E]">
                        {hijriSpan.endSolar.weekdayTurkish} ·{' '}
                        {hijriSpan.endSolar.solarCalendarSystem}
                      </dd>
                    </div>
                  </dl>
                </>
              ) : (
                <>
                  <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-[#E3DDD1]">
                    <div>
                      <p className="text-xs font-medium text-[#14532D]">
                        M. {solarSpan.solarYear} Yılının Tam Hicrî Karşılığı
                      </p>
                      <h3 className="mt-1 font-serif text-3xl font-semibold text-[#1C1917] tabular-nums">
                        H. {solarSpan.startHijri.hijri.year}
                        {solarSpan.endHijri.hijri.year !== solarSpan.startHijri.hijri.year
                          ? ` – ${solarSpan.endHijri.hijri.year}`
                          : ''}
                      </h3>
                      <p className="mt-1 text-xs text-[#57534E] tabular-nums">
                        {solarSpan.calendarSystem} · {solarSpan.totalDays} gün
                        {solarSpan.solarYear === 1582 ? ' (5–14 Ekim atlandı)' : ''}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleCopy('solar-year', solarSpan.isnadFormat)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#1C1917] bg-white border border-[#D6CEBE] hover:border-[#14532D] rounded-md cursor-pointer whitespace-nowrap shrink-0"
                    >
                      {copiedKey === 'solar-year' ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#14532D]" aria-hidden="true" />
                          <span>Kopyalandı</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{solarSpan.isnadFormat} Kopyala</span>
                        </>
                      )}
                    </button>
                  </div>

                  <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                    <div>
                      <dt className="text-[11px] font-medium text-[#78716C]">
                        1 Ocak {solarSpan.solarYear}
                      </dt>
                      <dd className="mt-0.5 font-serif text-xl font-semibold text-[#1C1917]">
                        {solarSpan.startHijri.formattedHijri}
                      </dd>
                      <dd className="text-xs text-[#57534E]">
                        {solarSpan.startHijri.weekdayTurkish}
                      </dd>
                    </div>

                    <div>
                      <dt className="text-[11px] font-medium text-[#78716C]">
                        31 Aralık {solarSpan.solarYear}
                      </dt>
                      <dd className="mt-0.5 font-serif text-xl font-semibold text-[#1C1917]">
                        {solarSpan.endHijri.formattedHijri}
                      </dd>
                      <dd className="text-xs text-[#57534E]">
                        {solarSpan.endHijri.weekdayTurkish}
                      </dd>
                    </div>
                  </dl>
                </>
              )}
            </div>
          </div>
        )}

        {/* ================================================================= */}
        {/* TAB 3: FIQH LUNAR DURATION CALCULATOR (ZEKÂT HAVLİ & İDDET)       */}
        {/* ================================================================= */}
        {tab === 'sure' && (
          <div className="pt-7 space-y-6">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-5 border-b border-[#EFEAE0]">
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-3 max-w-2xl">
                <div>
                  <label
                    htmlFor="base-s-day"
                    className="block text-xs font-medium text-[#57534E] mb-1"
                  >
                    Başlangıç Günü (1–{maxBaseSDay})
                  </label>
                  <input
                    id="base-s-day"
                    type="text"
                    inputMode="numeric"
                    value={baseSolarDayStr}
                    onChange={(e) =>
                      setBaseSolarDayStr(e.target.value.replace(/[^\d]/g, '').slice(0, 2))
                    }
                    onBlur={() => setBaseSolarDayStr(String(baseSolarDayNum))}
                    className="w-full bg-[#F9F7F2] border border-[#D6CEBE] rounded-md px-3 py-2 text-sm font-mono tabular-nums text-[#1C1917] focus:outline-2 focus:outline-[#14532D]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="base-s-month"
                    className="block text-xs font-medium text-[#57534E] mb-1"
                  >
                    Ay
                  </label>
                  <select
                    id="base-s-month"
                    value={baseSolarMonth}
                    onChange={(e) => {
                      const nextM = Number(e.target.value);
                      setBaseSolarMonth(nextM);
                      const lim = getSolarMonthLength(baseSolarYearNum, nextM);
                      if (baseSolarDayNum > lim) setBaseSolarDayStr(String(lim));
                    }}
                    className="w-full bg-[#F9F7F2] border border-[#D6CEBE] rounded-md px-2.5 py-2 text-sm text-[#1C1917] focus:outline-2 focus:outline-[#14532D]"
                  >
                    {SOLAR_MONTHS_TR.map((m, i) => (
                      <option key={m} value={i + 1}>
                        {m}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="base-s-year"
                    className="block text-xs font-medium text-[#57534E] mb-1"
                  >
                    Miladî Yıl
                  </label>
                  <input
                    id="base-s-year"
                    type="text"
                    inputMode="numeric"
                    value={baseSolarYearStr}
                    onChange={(e) => {
                      const cleaned = e.target.value.replace(/[^\d]/g, '').slice(0, 4);
                      setBaseSolarYearStr(cleaned);
                      const parsed = parseOptionalInt(cleaned);
                      if (parsed !== null && parsed >= 622 && parsed <= 2500) {
                        const lim = getSolarMonthLength(parsed, baseSolarMonth);
                        if (baseSolarDayNum > lim) setBaseSolarDayStr(String(lim));
                      }
                    }}
                    onBlur={() => {
                      setBaseSolarYearStr(String(baseSolarYearNum));
                      const lim = getSolarMonthLength(baseSolarYearNum, baseSolarMonth);
                      if (baseSolarDayNum > lim) setBaseSolarDayStr(String(lim));
                    }}
                    className="w-full bg-[#F9F7F2] border border-[#D6CEBE] rounded-md px-3 py-2 text-sm font-mono tabular-nums text-[#1C1917] focus:outline-2 focus:outline-[#14532D]"
                  />
                </div>
                <div className="col-span-3 sm:col-span-1 flex items-end">
                  <button
                    type="button"
                    onClick={handleLoadToday}
                    className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-medium text-[#14532D] bg-[#F1EDE4] hover:bg-[#E7E0D2] rounded-md transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Bugüne Al</span>
                  </button>
                </div>
              </div>

              <p className="text-xs text-[#57534E] tabular-nums">
                Başlangıç Hicrî Karşılığı:{' '}
                <strong className="text-[#1C1917] font-semibold">
                  {durationCalc.start.formattedHijri} ({durationCalc.start.weekdayTurkish})
                </strong>
              </p>
            </div>

            {/* 3 Core Fiqh Lunar Duration Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="bg-[#F9F7F2] border border-[#E3DDD1] rounded-md p-5 space-y-2">
                <p className="text-[11px] font-medium text-[#14532D]">
                  Zekât Havli (Havelânü’l-Havl · 1 Kamerî Yıl)
                </p>
                <p className="font-serif text-2xl font-semibold text-[#1C1917]">
                  {durationCalc.havl.formattedSolar}
                </p>
                <p className="text-xs text-[#44403C]">
                  {durationCalc.havl.formattedHijri} ·{' '}
                  <span className="font-mono tabular-nums">{durationCalc.havlDays} gün</span>
                </p>
                <p className="pt-2 border-t border-[#E3DDD1] text-xs text-[#57534E] leading-relaxed">
                  Nisaba ulaşıldıktan bir kamerî yıl sonra zekât vacip olur. Miladî yıl (365 gün)
                  esas alınırsa çağdaş fıkıh kurullarına göre oran %2,5 yerine %2,577 olarak
                  uyarlanır.
                </p>
              </div>

              <div className="bg-[#F9F7F2] border border-[#E3DDD1] rounded-md p-5 space-y-2">
                <p className="text-[11px] font-medium text-[#1E3A5F]">
                  Vefat İddeti (4 Kamerî Ay 10 Gün · Bakara, 2/234)
                </p>
                <p className="font-serif text-2xl font-semibold text-[#1C1917]">
                  {durationCalc.vefatIddet.formattedSolar}
                </p>
                <p className="text-xs text-[#44403C]">
                  {durationCalc.vefatIddet.formattedHijri} ·{' '}
                  <span className="font-mono tabular-nums">{durationCalc.vefatDays} gün</span>
                </p>
                <p className="pt-2 border-t border-[#E3DDD1] text-xs text-[#57534E] leading-relaxed">
                  Kocası vefat eden hamile olmayan kadının iddeti kamerî takvime göre dört ay on
                  gündür (ay başı değilse cumhura göre 130 gün olarak da hesaplanır).
                </p>
              </div>

              <div className="bg-[#F9F7F2] border border-[#E3DDD1] rounded-md p-5 space-y-2">
                <p className="text-[11px] font-medium text-[#92400E]">
                  Üç Kamerî Ay İddeti (Talâk, 65/4)
                </p>
                <p className="font-serif text-2xl font-semibold text-[#1C1917]">
                  {durationCalc.ucAyIddet.formattedSolar}
                </p>
                <p className="text-xs text-[#44403C]">
                  {durationCalc.ucAyIddet.formattedHijri} ·{' '}
                  <span className="font-mono tabular-nums">{durationCalc.ucAyDays} gün</span>
                </p>
                <p className="pt-2 border-t border-[#E3DDD1] text-xs text-[#57534E] leading-relaxed">
                  Hayız görmeyen veya âdetten kesilmiş (âyise) kadınların boşanma iddeti kamerî üç
                  aydır; ay ortasında başlarsa Hanefîlerde 90 gün esas alınır.
                </p>
              </div>
            </div>

            {/* Long-term Lunar vs Solar Drift Strip */}
            <div className="pt-4 border-t border-[#EFEAE0] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <label
                  htmlFor="drift-years"
                  className="text-xs font-medium text-[#57534E] whitespace-nowrap"
                >
                  Kamerî–Şemsî Farkı Hesapla (Yıl):
                </label>
                <input
                  id="drift-years"
                  type="text"
                  inputMode="numeric"
                  value={driftYearsStr}
                  onChange={(e) =>
                    setDriftYearsStr(e.target.value.replace(/[^\d]/g, '').slice(0, 3))
                  }
                  onBlur={() => setDriftYearsStr(String(driftYearsNum))}
                  className="w-20 bg-[#F9F7F2] border border-[#D6CEBE] rounded-md px-2.5 py-1.5 text-sm font-mono tabular-nums text-[#1C1917] focus:outline-2 focus:outline-[#14532D]"
                />
              </div>

              <p className="text-xs text-[#44403C] tabular-nums">
                <strong className="text-[#1C1917]">{driftYearsNum} kamerî yıl</strong> ={' '}
                <span className="font-mono text-[#14532D]">
                  {durationCalc.lunarTotalDays} gün
                </span>{' '}
                (Bitiş: {durationCalc.customLunarEnd.formattedSolar}) · Aynı sayıda miladî yıldan
                yaklaşık{' '}
                <strong className="font-mono text-[#9A3412]">
                  {durationCalc.dayDrift} gün (~{(durationCalc.dayDrift / 30.44).toFixed(1)} ay)
                </strong>{' '}
                daha kısadır.
              </p>
            </div>
          </div>
        )}
      </section>

      {/* Bottom Split: Historical Fiqh Milestones + Archive Contemporary Works */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: 10 Historical Fiqh Chronology Milestones */}
        <section className="lg:col-span-7 bg-white border border-[#E3DDD1] rounded-md p-6">
          <div className="pb-4 border-b border-[#EFEAE0]">
            <p className="text-xs font-medium text-[#57534E]">Fıkıh Tarihi Kronolojisi</p>
            <h3 className="mt-0.5 font-serif text-2xl font-semibold text-[#1C1917]">
              Önemli Vefat ve Tedvin Tarihleri
            </h3>
            <p className="mt-1 text-xs text-[#57534E]">
              Herhangi bir satıra tıklayarak tarihi yukarıdaki dönüştürücüye yükleyebilirsiniz.
            </p>
          </div>

          <div className="divide-y divide-[#EFEAE0]">
            {FIQH_HISTORICAL_MILESTONES.map((m) => {
              const conv = convertHijriToSolar(
                m.hijri.year,
                m.hijri.month,
                m.hijri.day,
                hilalOffset,
              );
              const isSelected = activeMilestoneId === m.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => handleLoadMilestone(m)}
                  className={`w-full text-left py-3.5 px-2.5 -mx-2.5 rounded transition-colors cursor-pointer flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 ${
                    isSelected ? 'bg-[#14532D]/[0.06]' : 'hover:bg-[#F9F7F2]'
                  }`}
                >
                  <div className="min-w-0">
                    <span className="block text-[11px] font-medium text-[#78716C]">
                      {m.category}
                    </span>
                    <span className="block text-sm font-semibold text-[#1C1917]">{m.label}</span>
                    <span className="block text-xs text-[#57534E] mt-0.5 leading-relaxed">
                      {m.note}
                    </span>
                  </div>
                  <div className="sm:text-right shrink-0 font-mono text-xs tabular-nums">
                    <span className="block text-[#14532D] font-medium">{conv.formattedHijri}</span>
                    <span className="block text-[#78716C]">{conv.formattedSolar}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Right: Contemporary Library Works + 12 Hijri Months Reference */}
        <div className="lg:col-span-5 space-y-6">
          <section className="bg-white border border-[#E3DDD1] rounded-md p-6">
            <div className="pb-3.5 border-b border-[#EFEAE0]">
              <p className="text-xs font-medium text-[#14532D]">
                Kütüphane Kronoloji Eşleştirmesi · H. {contextHijriYear} (±75 Yıl)
              </p>
              <h3 className="mt-0.5 font-serif text-xl font-semibold text-[#1C1917]">
                Bu Döneme Yakın Arşiv Eserleri
              </h3>
            </div>

            {contemporaryWorks.length === 0 ? (
              <p className="pt-4 text-xs text-[#57534E] leading-relaxed">
                H. {contextHijriYear} (±75 yıl) aralığında vefat tarihi kayıtlı klasik eser
                bulunmamaktadır. Hicrî 150–1300 aralığında bir tarih seçerek klasik müelliflerle
                eşleştirme yapabilirsiniz.
              </p>
            ) : (
              <ul className="divide-y divide-[#EFEAE0] mt-1">
                {contemporaryWorks.map((w) => (
                  <li key={w.id} className="py-3 flex items-baseline justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-sm font-serif font-semibold text-[#1C1917] truncate">
                        {w.title}
                      </p>
                      <p className="text-xs text-[#57534E] truncate">
                        {w.author} · {w.madhhab}
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="block font-mono text-xs text-[#14532D] tabular-nums">
                        ö. {w.deathHijri}/{w.deathMiladi}
                      </span>
                      {onOpenLibraryWithQuery && (
                        <button
                          type="button"
                          onClick={() => onOpenLibraryWithQuery(w.author)}
                          className="text-[11px] font-medium text-[#1E3A5F] hover:underline cursor-pointer"
                        >
                          Kütüphanede Gör
                        </button>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section className="bg-white border border-[#E3DDD1] rounded-md p-6">
            <div className="pb-3.5 border-b border-[#EFEAE0]">
              <p className="text-xs font-medium text-[#57534E]">Kamerî Takvim Dizini</p>
              <h3 className="mt-0.5 font-serif text-xl font-semibold text-[#1C1917]">
                On İki Hicrî Ay
              </h3>
            </div>

            <ol className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 text-xs">
              {HIJRI_MONTHS.map((m) => (
                <li
                  key={m.index}
                  className="flex items-baseline justify-between gap-2 py-1 border-b border-[#F1EDE4]"
                >
                  <span className="text-[#1C1917] font-medium truncate">
                    <span className="font-mono text-[#78716C] mr-1.5 tabular-nums">
                      {String(m.index).padStart(2, '0')}.
                    </span>
                    {m.turkish}
                    {m.isSacred && (
                      <span className="ml-1 text-[10px] text-[#9A3412]" title="Haram Ay">
                        (Haram)
                      </span>
                    )}
                  </span>
                  <span dir="rtl" lang="ar" className="font-serif text-sm text-[#78716C] shrink-0">
                    {m.arabic}
                  </span>
                </li>
              ))}
            </ol>
          </section>
        </div>
      </div>
    </div>
  );
}
