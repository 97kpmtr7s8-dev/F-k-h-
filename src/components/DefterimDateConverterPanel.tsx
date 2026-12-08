import { useMemo, useState } from 'react';
import {
  ArrowLeftRight,
  BookmarkPlus,
  Calendar,
  Check,
  Copy,
  FilePlus2,
} from 'lucide-react';
import {
  convertHijriToSolar,
  convertSolarToHijri,
  getHijriMonthLength,
  getHijriYearSpan,
  getSolarMonthLength,
  getSolarYearSpan,
  HIJRI_MONTHS,
  SOLAR_MONTHS_TR,
} from '../data/hijriCalendarEngine';

export interface ConvertedDateNotePayload {
  title: string;
  citationRef: string;
  inlineStamp: string;
  fullContent: string;
}

interface DefterimDateConverterPanelProps {
  isEditingExistingNote: boolean;
  onInsertIntoActiveNote: (payload: ConvertedDateNotePayload) => void;
  onSaveAsNewNote: (payload: ConvertedDateNotePayload) => void;
}

type ConverterMode = 'full' | 'year';
type Direction = 'hijri-to-solar' | 'solar-to-hijri';

interface QuickPreset {
  id: string;
  label: string;
  noteTitle: string;
  hijri: { year: number; month: number; day: number };
}

const QUICK_PRESETS: QuickPreset[] = [
  {
    id: 'ebu-hanife',
    label: 'Ebû Hanîfe (150)',
    noteTitle: 'İmâm-ı Âzam Ebû Hanîfe’nin Vefatı',
    hijri: { year: 150, month: 7, day: 2 },
  },
  {
    id: 'imam-safii',
    label: 'İmâm Şâfiî (204)',
    noteTitle: 'İmâm Şâfiî’nin Vefatı (er-Risâle Müellifi)',
    hijri: { year: 204, month: 7, day: 29 },
  },
  {
    id: 'mecelle',
    label: 'Mecelle (1293)',
    noteTitle: 'Mecelle-i Ahkâm-ı Adliyye’nin Tamamlanması',
    hijri: { year: 1293, month: 8, day: 26 },
  },
];

function getTodaySolar(): { year: number; month: number; day: number } {
  const now = new Date();
  return {
    year: now.getFullYear(),
    month: now.getMonth() + 1,
    day: now.getDate(),
  };
}

export function DefterimDateConverterPanel({
  isEditingExistingNote,
  onInsertIntoActiveNote,
  onSaveAsNewNote,
}: DefterimDateConverterPanelProps) {
  const initialToday = useMemo(() => {
    const t = getTodaySolar();
    return convertSolarToHijri(t.year, t.month, t.day);
  }, []);

  const [mode, setMode] = useState<ConverterMode>('full');
  const [direction, setDirection] = useState<Direction>('hijri-to-solar');

  const [hYear, setHYear] = useState<number>(initialToday.hijri.year);
  const [hMonth, setHMonth] = useState<number>(initialToday.hijri.month);
  const [hDay, setHDay] = useState<number>(initialToday.hijri.day);

  const [sYear, setSYear] = useState<number>(initialToday.solar.year);
  const [sMonth, setSMonth] = useState<number>(initialToday.solar.month);
  const [sDay, setSDay] = useState<number>(initialToday.solar.day);

  const [yearInput, setYearInput] = useState<number>(150);
  const [customLabel, setCustomLabel] = useState<string>('');
  const [copied, setCopied] = useState<boolean>(false);
  const [feedback, setFeedback] = useState<string>('');

  const maxHDay = getHijriMonthLength(Math.max(1, hYear || 1), hMonth);
  const maxSDay = getSolarMonthLength(Math.max(622, sYear || 622), sMonth);

  const fullConversion = useMemo(() => {
    if (direction === 'hijri-to-solar') {
      const safeY = Math.max(1, Math.min(2000, Number.isFinite(hYear) ? hYear : 1));
      const clampedD = Math.max(1, Math.min(getHijriMonthLength(safeY, hMonth), hDay || 1));
      return convertHijriToSolar(safeY, hMonth, clampedD);
    }
    const safeY = Math.max(622, Math.min(2500, Number.isFinite(sYear) ? sYear : 622));
    const clampedD = Math.max(1, Math.min(getSolarMonthLength(safeY, sMonth), sDay || 1));
    return convertSolarToHijri(safeY, sMonth, clampedD);
  }, [direction, hYear, hMonth, hDay, sYear, sMonth, sDay]);

  const yearSpan = useMemo(() => {
    if (direction === 'hijri-to-solar') {
      const safeY = Math.max(1, Math.min(2000, Number.isFinite(yearInput) ? yearInput : 1));
      return { kind: 'hijri' as const, span: getHijriYearSpan(safeY) };
    }
    const safeY = Math.max(623, Math.min(2500, Number.isFinite(yearInput) ? yearInput : 623));
    return { kind: 'solar' as const, span: getSolarYearSpan(safeY) };
  }, [direction, yearInput]);

  const payload = useMemo<ConvertedDateNotePayload>(() => {
    const trimmedLabel = customLabel.trim();

    if (mode === 'full') {
      const dual = `${fullConversion.formattedHijri} / ${fullConversion.formattedSolar}`;
      const title = trimmedLabel
        ? `${trimmedLabel} (${fullConversion.isnadDualYear})`
        : `Tarih Kaydı: ${fullConversion.isnadDualYear}`;
      const inlineStamp = trimmedLabel
        ? `${trimmedLabel}: ${dual} (${fullConversion.weekdayTurkish}, ${fullConversion.isnadDualYear})`
        : `${dual} (${fullConversion.weekdayTurkish}, ${fullConversion.isnadDualYear})`;
      const fullContent = [
        trimmedLabel ? `Açıklama: ${trimmedLabel}` : null,
        `Hicrî Tarih: ${fullConversion.formattedHijri} (${fullConversion.hijriMonth.arabic}) · ${fullConversion.hijriCentury}`,
        `Miladî Karşılık: ${fullConversion.formattedSolar} · ${fullConversion.solarCalendarSystem} · ${fullConversion.solarCentury}`,
        `Haftanın Günü: ${fullConversion.weekdayTurkish} (${fullConversion.weekdayArabic})`,
        `İsnad / Akademik Çift Yıl Formatı: ${fullConversion.isnadDualYear}`,
      ]
        .filter(Boolean)
        .join('\n');

      return {
        title,
        citationRef: `${fullConversion.isnadDualYear} · ${fullConversion.formattedHijri} / ${fullConversion.formattedSolar}`,
        inlineStamp,
        fullContent,
      };
    }

    if (yearSpan.kind === 'hijri') {
      const s = yearSpan.span;
      const solarRange =
        s.startSolar.solar.year === s.endSolar.solar.year
          ? `M. ${s.startSolar.solar.year}`
          : `M. ${s.startSolar.solar.year}–${s.endSolar.solar.year}`;
      const isnad = `H. ${s.hijriYear} / ${solarRange}`;
      const title = trimmedLabel ? `${trimmedLabel} (${isnad})` : `Yıl Dönüşümü: ${isnad}`;
      const inlineStamp = trimmedLabel
        ? `${trimmedLabel}: ${isnad} (${s.startSolar.formattedSolar} – ${s.endSolar.formattedSolar})`
        : `${isnad} (${s.startSolar.formattedSolar} – ${s.endSolar.formattedSolar})`;
      const fullContent = [
        trimmedLabel ? `Açıklama: ${trimmedLabel}` : null,
        `Hicrî Yıl: H. ${s.hijriYear} (${s.totalDays} gün${s.isLeap ? ', artık yıl' : ''})`,
        `Miladî Başlangıç (1 Muharrem): ${s.startSolar.formattedSolar} (${s.startSolar.weekdayTurkish})`,
        `Miladî Bitiş (Son Gün): ${s.endSolar.formattedSolar} (${s.endSolar.weekdayTurkish})`,
        `Akademik Çift Yıl Karşılığı: ${isnad}`,
      ]
        .filter(Boolean)
        .join('\n');

      return {
        title,
        citationRef: isnad,
        inlineStamp,
        fullContent,
      };
    }

    const s = yearSpan.span;
    const title = trimmedLabel
      ? `${trimmedLabel} (${s.isnadFormat})`
      : `Yıl Dönüşümü: ${s.isnadFormat}`;
    const inlineStamp = trimmedLabel
      ? `${trimmedLabel}: ${s.isnadFormat} (${s.startHijri.formattedHijri} – ${s.endHijri.formattedHijri})`
      : `${s.isnadFormat} (${s.startHijri.formattedHijri} – ${s.endHijri.formattedHijri})`;
    const fullContent = [
      trimmedLabel ? `Açıklama: ${trimmedLabel}` : null,
      `Miladî Yıl: M. ${s.solarYear} (${s.calendarSystem}${s.isLeap ? ', artık yıl' : ''})`,
      `Hicrî Başlangıç (1 Ocak): ${s.startHijri.formattedHijri} (${s.startHijri.weekdayTurkish})`,
      `Hicrî Bitiş (31 Aralık): ${s.endHijri.formattedHijri} (${s.endHijri.weekdayTurkish})`,
      `Akademik Çift Yıl Karşılığı: ${s.isnadFormat}`,
    ]
      .filter(Boolean)
      .join('\n');

    return {
      title,
      citationRef: s.isnadFormat,
      inlineStamp,
      fullContent,
    };
  }, [mode, fullConversion, yearSpan, customLabel]);

  const showFeedback = (msg: string) => {
    setFeedback(msg);
    window.setTimeout(() => setFeedback(''), 2600);
  };

  const handleSwapDirection = () => {
    if (mode === 'full') {
      setHYear(fullConversion.hijri.year);
      setHMonth(fullConversion.hijri.month);
      setHDay(fullConversion.hijri.day);
      setSYear(fullConversion.solar.year);
      setSMonth(fullConversion.solar.month);
      setSDay(fullConversion.solar.day);
    } else if (yearSpan.kind === 'hijri') {
      setYearInput(yearSpan.span.dominantSolarYear);
    } else {
      setYearInput(yearSpan.span.startHijri.hijri.year);
    }
    setDirection((prev) => (prev === 'hijri-to-solar' ? 'solar-to-hijri' : 'hijri-to-solar'));
  };

  const handleLoadToday = () => {
    const t = getTodaySolar();
    const conv = convertSolarToHijri(t.year, t.month, t.day);
    setHYear(conv.hijri.year);
    setHMonth(conv.hijri.month);
    setHDay(conv.hijri.day);
    setSYear(conv.solar.year);
    setSMonth(conv.solar.month);
    setSDay(conv.solar.day);
    setYearInput(direction === 'hijri-to-solar' ? conv.hijri.year : conv.solar.year);
    setCustomLabel('');
  };

  const handleApplyPreset = (preset: QuickPreset) => {
    const conv = convertHijriToSolar(preset.hijri.year, preset.hijri.month, preset.hijri.day);
    setMode('full');
    setDirection('hijri-to-solar');
    setHYear(preset.hijri.year);
    setHMonth(preset.hijri.month);
    setHDay(preset.hijri.day);
    setSYear(conv.solar.year);
    setSMonth(conv.solar.month);
    setSDay(conv.solar.day);
    setYearInput(preset.hijri.year);
    setCustomLabel(preset.noteTitle);
  };

  const handleCopyCitation = async () => {
    try {
      await navigator.clipboard.writeText(payload.inlineStamp);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const handleInsertIntoNote = () => {
    onInsertIntoActiveNote(payload);
    showFeedback(
      isEditingExistingNote
        ? 'Tarih düzenlediğiniz nota eklendi.'
        : 'Tarih soldaki yeni not formuna eklendi.',
    );
  };

  const handleSaveNote = () => {
    onSaveAsNewNote(payload);
    setCustomLabel('');
    showFeedback('Dönüştürülen tarih yeni not olarak deftere kaydedildi.');
  };

  return (
    <section
      aria-label="Hicrî ve Miladî Tarih Dönüştürücü"
      className="bg-white border border-[#E3DDD1] rounded-md p-6 space-y-5"
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-3 pb-3.5 border-b border-[#EFEAE0]">
        <div>
          <p className="text-xs font-medium text-[#14532D]">Hicrî ↔ Miladî Takvim Aracı</p>
          <h2 className="mt-0.5 font-serif text-2xl font-semibold text-[#1C1917]">
            Tarih Dönüştürücü
          </h2>
        </div>

        <button
          type="button"
          onClick={handleLoadToday}
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[11px] font-medium text-[#44403C] bg-[#FAF8F3] hover:bg-[#F1EDE4] border border-[#D6CEBE] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Calendar className="w-3.5 h-3.5 text-[#14532D]" aria-hidden="true" />
          <span>Bugün</span>
        </button>
      </div>

      {/* Mode Switch + Direction Swap */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div
          role="tablist"
          aria-label="Tarih dönüştürme kipi"
          className="inline-flex items-center p-0.5 bg-[#F1EDE4] border border-[#E3DDD1] rounded-md"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'full'}
            onClick={() => setMode('full')}
            className={`px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              mode === 'full'
                ? 'bg-white text-[#1C1917] shadow-xs'
                : 'text-[#57534E] hover:text-[#1C1917]'
            }`}
          >
            Tam Tarih
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'year'}
            onClick={() => setMode('year')}
            className={`px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              mode === 'year'
                ? 'bg-white text-[#1C1917] shadow-xs'
                : 'text-[#57534E] hover:text-[#1C1917]'
            }`}
          >
            Yalnızca Yıl
          </button>
        </div>

        <button
          type="button"
          onClick={handleSwapDirection}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#1E3A5F] bg-[#F5F8FC] hover:bg-[#EBF2FA] border border-[#1E3A5F]/25 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <ArrowLeftRight className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{direction === 'hijri-to-solar' ? 'Hicrî → Miladî' : 'Miladî → Hicrî'}</span>
        </button>
      </div>

      {/* Date Inputs */}
      {mode === 'full' ? (
        direction === 'hijri-to-solar' ? (
          <div className="grid grid-cols-12 gap-2.5">
            <div className="col-span-3">
              <label htmlFor="def-h-day" className="block text-[11px] font-medium text-[#57534E] mb-1">
                Gün
              </label>
              <input
                id="def-h-day"
                type="number"
                min={1}
                max={maxHDay}
                value={hDay}
                onChange={(e) => setHDay(Math.max(1, Math.min(maxHDay, Number(e.target.value) || 1)))}
                className="w-full bg-[#F9F7F2] border border-[#D6CEBE] rounded-md px-2.5 py-2 text-sm font-mono tabular-nums text-[#1C1917] focus:outline-2 focus:outline-[#14532D]"
              />
            </div>

            <div className="col-span-5">
              <label htmlFor="def-h-month" className="block text-[11px] font-medium text-[#57534E] mb-1">
                Hicrî Ay
              </label>
              <select
                id="def-h-month"
                value={hMonth}
                onChange={(e) => {
                  const nextM = Number(e.target.value);
                  setHMonth(nextM);
                  const lim = getHijriMonthLength(Math.max(1, hYear || 1), nextM);
                  if (hDay > lim) setHDay(lim);
                }}
                className="w-full bg-[#F9F7F2] border border-[#D6CEBE] rounded-md px-2.5 py-2 text-sm text-[#1C1917] focus:outline-2 focus:outline-[#14532D]"
              >
                {HIJRI_MONTHS.map((m) => (
                  <option key={m.index} value={m.index}>
                    {m.index}. {m.turkish}
                  </option>
                ))}
              </select>
            </div>

            <div className="col-span-4">
              <label htmlFor="def-h-year" className="block text-[11px] font-medium text-[#57534E] mb-1">
                Hicrî Yıl
              </label>
              <input
                id="def-h-year"
                type="number"
                min={1}
                max={2000}
                value={hYear}
                onChange={(e) => setHYear(Number(e.target.value))}
                className="w-full bg-[#F9F7F2] border border-[#D6CEBE] rounded-md px-2.5 py-2 text-sm font-mono tabular-nums text-[#1C1917] focus:outline-2 focus:outline-[#14532D]"
              />
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-12 gap-2.5">
            <div className="col-span-3">
              <label htmlFor="def-s-day" className="block text-[11px] font-medium text-[#57534E] mb-1">
                Gün
              </label>
              <input
                id="def-s-day"
                type="number"
                min={1}
                max={maxSDay}
                value={sDay}
                onChange={(e) => setSDay(Math.max(1, Math.min(maxSDay, Number(e.target.value) || 1)))}
                className="w-full bg-[#F9F7F2] border border-[#D6CEBE] rounded-md px-2.5 py-2 text-sm font-mono tabular-nums text-[#1C1917] focus:outline-2 focus:outline-[#14532D]"
              />
            </div>

            <div className="col-span-5">
              <label htmlFor="def-s-month" className="block text-[11px] font-medium text-[#57534E] mb-1">
                Miladî Ay
              </label>
              <select
                id="def-s-month"
                value={sMonth}
                onChange={(e) => {
                  const nextM = Number(e.target.value);
                  setSMonth(nextM);
                  const lim = getSolarMonthLength(Math.max(622, sYear || 622), nextM);
                  if (sDay > lim) setSDay(lim);
                }}
                className="w-full bg-[#F9F7F2] border border-[#D6CEBE] rounded-md px-2.5 py-2 text-sm text-[#1C1917] focus:outline-2 focus:outline-[#14532D]"
              >
                {SOLAR_MONTHS_TR.map((label, idx) => (
                  <option key={label} value={idx + 1}>
                    {idx + 1}. {label}
                  </option>
                ))}
              </select>
            </div>

            <div className="col-span-4">
              <label htmlFor="def-s-year" className="block text-[11px] font-medium text-[#57534E] mb-1">
                Miladî Yıl
              </label>
              <input
                id="def-s-year"
                type="number"
                min={622}
                max={2500}
                value={sYear}
                onChange={(e) => setSYear(Number(e.target.value))}
                className="w-full bg-[#F9F7F2] border border-[#D6CEBE] rounded-md px-2.5 py-2 text-sm font-mono tabular-nums text-[#1C1917] focus:outline-2 focus:outline-[#14532D]"
              />
            </div>
          </div>
        )
      ) : (
        <div>
          <label htmlFor="def-only-year" className="block text-[11px] font-medium text-[#57534E] mb-1">
            {direction === 'hijri-to-solar'
              ? 'Hicrî Yıl Girin (1–2000)'
              : 'Miladî Yıl Girin (623–2500)'}
          </label>
          <input
            id="def-only-year"
            type="number"
            min={direction === 'hijri-to-solar' ? 1 : 623}
            max={direction === 'hijri-to-solar' ? 2000 : 2500}
            value={yearInput}
            onChange={(e) => setYearInput(Number(e.target.value))}
            className="w-full bg-[#F9F7F2] border border-[#D6CEBE] rounded-md px-3 py-2 text-sm font-mono tabular-nums text-[#1C1917] focus:outline-2 focus:outline-[#14532D]"
          />
        </div>
      )}

      {/* Conversion Result Display */}
      <div className="p-4 bg-[#FAF8F3] border border-[#E3DDD1] rounded-md space-y-2.5">
        {mode === 'full' ? (
          <>
            <div className="flex items-baseline justify-between gap-2 text-[11px] text-[#57534E]">
              <span>
                {direction === 'hijri-to-solar' ? 'Miladî Karşılık' : 'Hicrî Karşılık'}
              </span>
              <span className="font-mono text-[#14532D] font-medium tabular-nums">
                {fullConversion.isnadDualYear}
              </span>
            </div>

            <div className="flex items-baseline justify-between gap-3">
              <p className="font-serif text-2xl font-semibold text-[#1C1917] leading-tight">
                {direction === 'hijri-to-solar'
                  ? fullConversion.formattedSolar
                  : fullConversion.formattedHijri}
              </p>
              <span dir="rtl" lang="ar" className="font-serif text-base text-[#57534E] shrink-0">
                {fullConversion.hijriMonth.arabic}
              </span>
            </div>

            <div className="pt-2 border-t border-[#E8E2D6] flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#57534E]">
              <span>
                {fullConversion.weekdayTurkish} · {fullConversion.solarCalendarSystem}
              </span>
              <button
                type="button"
                onClick={handleCopyCitation}
                className="inline-flex items-center gap-1 font-medium text-[#1E3A5F] hover:text-[#14532D] cursor-pointer whitespace-nowrap"
              >
                {copied ? (
                  <>
                    <Check className="w-3 h-3 text-[#14532D]" aria-hidden="true" />
                    <span>Kopyalandı</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3" aria-hidden="true" />
                    <span>Tarihi Kopyala</span>
                  </>
                )}
              </button>
            </div>
          </>
        ) : yearSpan.kind === 'hijri' ? (
          <>
            <div className="flex items-baseline justify-between gap-2 text-[11px] text-[#57534E]">
              <span>H. {yearSpan.span.hijriYear} Yılı Miladî Aralığı</span>
              <span className="font-mono text-[#14532D] tabular-nums">
                {yearSpan.span.totalDays} gün
              </span>
            </div>
            <p className="font-serif text-xl font-semibold text-[#1C1917]">
              {yearSpan.span.startSolar.formattedSolar} — {yearSpan.span.endSolar.formattedSolar}
            </p>
            <div className="pt-2 border-t border-[#E8E2D6] flex items-center justify-between gap-2 text-[11px] text-[#57534E]">
              <span className="font-mono tabular-nums">{payload.citationRef}</span>
              <button
                type="button"
                onClick={handleCopyCitation}
                className="inline-flex items-center gap-1 font-medium text-[#1E3A5F] hover:text-[#14532D] cursor-pointer whitespace-nowrap"
              >
                {copied ? (
                  <>
                    <Check className="w-3 h-3 text-[#14532D]" aria-hidden="true" />
                    <span>Kopyalandı</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3" aria-hidden="true" />
                    <span>Kopyala</span>
                  </>
                )}
              </button>
            </div>
          </>
        ) : (
          <>
            <div className="flex items-baseline justify-between gap-2 text-[11px] text-[#57534E]">
              <span>M. {yearSpan.span.solarYear} Yılı Hicrî Aralığı</span>
              <span>{yearSpan.span.calendarSystem}</span>
            </div>
            <p className="font-serif text-xl font-semibold text-[#1C1917]">
              {yearSpan.span.startHijri.formattedHijri} — {yearSpan.span.endHijri.formattedHijri}
            </p>
            <div className="pt-2 border-t border-[#E8E2D6] flex items-center justify-between gap-2 text-[11px] text-[#57534E]">
              <span className="font-mono tabular-nums">{yearSpan.span.isnadFormat}</span>
              <button
                type="button"
                onClick={handleCopyCitation}
                className="inline-flex items-center gap-1 font-medium text-[#1E3A5F] hover:text-[#14532D] cursor-pointer whitespace-nowrap"
              >
                {copied ? (
                  <>
                    <Check className="w-3 h-3 text-[#14532D]" aria-hidden="true" />
                    <span>Kopyalandı</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3" aria-hidden="true" />
                    <span>Kopyala</span>
                  </>
                )}
              </button>
            </div>
          </>
        )}
      </div>

      {/* Historical Quick Presets */}
      <div className="flex flex-wrap items-center gap-1.5">
        <span className="text-[11px] text-[#78716C] mr-1">Hızlı Örnek:</span>
        {QUICK_PRESETS.map((preset) => (
          <button
            key={preset.id}
            type="button"
            onClick={() => handleApplyPreset(preset)}
            className="px-2 py-1 text-[11px] text-[#44403C] bg-[#FAF8F3] hover:bg-[#F1EDE4] border border-[#E3DDD1] rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {preset.label}
          </button>
        ))}
      </div>

      {/* Note Integration Block */}
      <div className="pt-4 border-t border-[#EFEAE0] space-y-3">
        <div>
          <label
            htmlFor="def-date-note-label"
            className="block text-[11px] font-medium text-[#57534E] mb-1"
          >
            Not Etiketi / Olay Açıklaması (İsteğe Bağlı)
          </label>
          <input
            id="def-date-note-label"
            type="text"
            value={customLabel}
            onChange={(e) => setCustomLabel(e.target.value)}
            placeholder="Örn: Zekât havl başlangıcı, vefat veya telif tarihi..."
            className="w-full bg-[#F9F7F2] border border-[#D6CEBE] rounded-md px-3 py-2 text-xs text-[#1C1917] placeholder:text-[#A8A29E] focus:outline-2 focus:outline-[#14532D]"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={handleInsertIntoNote}
            className="inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-medium text-[#1C1917] bg-[#F1EDE4] hover:bg-[#E5DEC9] border border-[#D6CEBE] rounded-md transition-colors whitespace-nowrap cursor-pointer"
          >
            <FilePlus2 className="w-3.5 h-3.5 text-[#1E3A5F]" aria-hidden="true" />
            <span>{isEditingExistingNote ? 'Düzenlenen Nota Ekle' : 'Aktif Nota Ekle'}</span>
          </button>

          <button
            type="button"
            onClick={handleSaveNote}
            className="inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-medium text-white bg-[#14532D] hover:bg-[#0F3F22] rounded-md transition-colors whitespace-nowrap cursor-pointer"
          >
            <BookmarkPlus className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Yeni Not Kaydet</span>
          </button>
        </div>

        {feedback && (
          <p role="status" className="text-xs text-[#14532D] font-medium">
            {feedback}
          </p>
        )}
      </div>
    </section>
  );
}
