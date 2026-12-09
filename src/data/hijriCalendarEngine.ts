export interface HijriDate {
  year: number;
  month: number;
  day: number;
}

export interface SolarDate {
  year: number;
  month: number;
  day: number;
}

export interface HijriMonthInfo {
  index: number;
  turkish: string;
  arabic: string;
  isSacred: boolean;
  note: string;
}

export type HilalOffset = -1 | 0 | 1;

export interface DateConversionResult {
  hijri: HijriDate;
  solar: SolarDate;
  jdn: number;
  hijriMonth: HijriMonthInfo;
  hijriLeapYear: boolean;
  solarLeapYear: boolean;
  solarCalendarSystem: 'Miladî (Gregoryen)' | 'Miladî (Jülyen)';
  weekdayTurkish: string;
  weekdayArabic: string;
  formattedHijri: string;
  formattedSolar: string;
  hijriCentury: string;
  solarCentury: string;
  isnadDualYear: string;
  isPreHijra: boolean;
  reformGapAdjusted: boolean;
}

export interface HijriYearSpan {
  hijriYear: number;
  isLeap: boolean;
  totalDays: number;
  startSolar: DateConversionResult;
  endSolar: DateConversionResult;
  dominantSolarYear: number;
  daysInStartYear: number;
  daysInEndYear: number;
}

export interface SolarYearSpan {
  solarYear: number;
  isLeap: boolean;
  totalDays: number;
  calendarSystem:
    | 'Miladî (Gregoryen)'
    | 'Miladî (Jülyen)'
    | 'Jülyen → Gregoryen Geçişi';
  startHijri: DateConversionResult;
  endHijri: DateConversionResult;
  isnadFormat: string;
}

export interface FiqhMilestone {
  id: string;
  category: string;
  label: string;
  note: string;
  hijri: HijriDate;
}

export const HIJRI_MONTHS: HijriMonthInfo[] = [
  {
    index: 1,
    turkish: 'Muharrem',
    arabic: 'مُحَرَّم',
    isSacred: true,
    note: 'Hicrî yılın ilk ayı ve dört haram aydan biridir; Aşûre günü bu ayın 10. günüdür.',
  },
  {
    index: 2,
    turkish: 'Safer',
    arabic: 'صَفَر',
    isSacred: false,
    note: 'Hicrî kamerî takvimin ikinci ayıdır.',
  },
  {
    index: 3,
    turkish: 'Rebîülevvel',
    arabic: 'رَبِيع الأوَّل',
    isSacred: false,
    note: 'Hz. Peygamber’in (s.a.v.) velâdeti, Medine’ye hicreti ve vefatı bu ayda gerçekleşmiştir.',
  },
  {
    index: 4,
    turkish: 'Rebîülâhir',
    arabic: 'رَبِيع الآخِر',
    isSacred: false,
    note: 'Hicrî kamerî takvimin dördüncü ayıdır.',
  },
  {
    index: 5,
    turkish: 'Cemâziyelevvel',
    arabic: 'جُمَادَى الأُولَى',
    isSacred: false,
    note: 'Hicrî kamerî takvimin beşinci ayıdır.',
  },
  {
    index: 6,
    turkish: 'Cemâziyelâhir',
    arabic: 'جُمَادَى الآخِرَة',
    isSacred: false,
    note: 'Hicrî kamerî takvimin altıncı ayıdır.',
  },
  {
    index: 7,
    turkish: 'Receb',
    arabic: 'رَجَب',
    isSacred: true,
    note: 'Dört haram aydan biri (ferd/münferit haram ay); üç ayların başlangıcıdır.',
  },
  {
    index: 8,
    turkish: 'Şâban',
    arabic: 'شَعْبَان',
    isSacred: false,
    note: 'Ramazan’dan önceki hazırlık ayı; kıblenin tahvili ve orucun farz kılınması bu döneme rastlar.',
  },
  {
    index: 9,
    turkish: 'Ramazan',
    arabic: 'رَمَضَان',
    isSacred: false,
    note: 'Kur’ân-ı Kerîm’in indirilmeye başlandığı ve farz oruç ibadetinin eda edildiği mübarek aydır.',
  },
  {
    index: 10,
    turkish: 'Şevval',
    arabic: 'شَوَّال',
    isSacred: false,
    note: 'Ramazan Bayramı (1 Şevval) ve hac aylarının (eşhür-i hac) başlangıcıdır.',
  },
  {
    index: 11,
    turkish: 'Zilkade',
    arabic: 'ذُو القَعْدَة',
    isSacred: true,
    note: 'Dört haram aydan ve hac aylarından biridir.',
  },
  {
    index: 12,
    turkish: 'Zilhicce',
    arabic: 'ذُو الحِجَّة',
    isSacred: true,
    note: 'Hac menâsikinin ve Kurban Bayramı’nın eda edildiği haram aydır; artık yıllarda 30 gün çeker.',
  },
];

export const SOLAR_MONTHS_TR: string[] = [
  'Ocak',
  'Şubat',
  'Mart',
  'Nisan',
  'Mayıs',
  'Haziran',
  'Temmuz',
  'Ağustos',
  'Eylül',
  'Ekim',
  'Kasım',
  'Aralık',
];

const WEEKDAYS_TR = ['Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi', 'Pazar'];
const WEEKDAYS_AR = ['الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت', 'الأحد'];

// Kuwaiti / Islamic Civil (tabular 30-year cycle) leap years
const HIJRI_LEAP_YEARS_IN_30 = new Set([2, 5, 7, 10, 13, 16, 18, 21, 24, 26, 29]);

export function isHijriLeapYear(year: number): boolean {
  const mod = ((((year - 1) % 30) + 30) % 30) + 1;
  return HIJRI_LEAP_YEARS_IN_30.has(mod);
}

export function getHijriMonthLength(year: number, month: number): number {
  const safeMonth = Math.max(1, Math.min(12, month));
  if (safeMonth === 12) return isHijriLeapYear(year) ? 30 : 29;
  return safeMonth % 2 === 1 ? 30 : 29;
}

export function isGregorianReformGapDate(year: number, month: number, day: number): boolean {
  return year === 1582 && month === 10 && day >= 5 && day <= 14;
}

function isJulianDate(year: number, month: number, day: number): boolean {
  if (year < 1582) return true;
  if (year > 1582) return false;
  if (month < 10) return true;
  if (month > 10) return false;
  return day < 15;
}

export function isSolarLeapYear(year: number): boolean {
  if (year <= 1582) return year % 4 === 0;
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

export function getSolarMonthLength(year: number, month: number): number {
  const days = [31, isSolarLeapYear(year) ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  return days[Math.max(1, Math.min(12, month)) - 1];
}

// Tabular Islamic Civil (epoch: 1 Muharram 1 AH = JDN 1948440 -> 16 July 622 Julian)
function hijriToJdn(year: number, month: number, day: number): number {
  return (
    day +
    Math.ceil(29.5 * (month - 1)) +
    (year - 1) * 354 +
    Math.floor((3 + 11 * year) / 30) +
    1948439
  );
}

function jdnToHijri(jdn: number): HijriDate {
  const l0 = jdn - 1948440 + 10632;
  const n = Math.floor((l0 - 1) / 10631);
  let l = l0 - 10631 * n + 354;
  const j =
    Math.floor((10985 - l) / 5316) * Math.floor((50 * l) / 17719) +
    Math.floor(l / 5670) * Math.floor((43 * l) / 15238);
  l =
    l -
    Math.floor((30 - j) / 15) * Math.floor((17719 * j) / 50) -
    Math.floor(j / 16) * Math.floor((15238 * j) / 43) +
    29;
  const month = Math.floor((24 * l) / 709);
  const day = l - Math.floor((709 * month) / 24);
  const year = 30 * n + j - 30;
  return { year, month, day };
}

function solarToJdn(year: number, month: number, day: number): number {
  const a = Math.floor((14 - month) / 12);
  const y = year + 4800 - a;
  const m = month + 12 * a - 3;
  if (isJulianDate(year, month, day)) {
    return day + Math.floor((153 * m + 2) / 5) + 365 * y + Math.floor(y / 4) - 32083;
  }
  return (
    day +
    Math.floor((153 * m + 2) / 5) +
    365 * y +
    Math.floor(y / 4) -
    Math.floor(y / 100) +
    Math.floor(y / 400) -
    32045
  );
}

function jdnToSolar(jdn: number): { date: SolarDate; isGregorian: boolean } {
  // Gregorian reform occurred on JDN 2299161 (15 October 1582)
  if (jdn >= 2299161) {
    const a = jdn + 32044;
    const b = Math.floor((4 * a + 3) / 146097);
    const c = a - Math.floor((146097 * b) / 4);
    const d = Math.floor((4 * c + 3) / 1461);
    const e = c - Math.floor((1461 * d) / 4);
    const m = Math.floor((5 * e + 2) / 153);
    const day = e - Math.floor((153 * m + 2) / 5) + 1;
    const month = m + 3 - 12 * Math.floor(m / 10);
    const year = 100 * b + d - 4800 + Math.floor(m / 10);
    return { date: { year, month, day }, isGregorian: true };
  }
  const c = jdn + 32082;
  const d = Math.floor((4 * c + 3) / 1461);
  const e = c - Math.floor((1461 * d) / 4);
  const m = Math.floor((5 * e + 2) / 153);
  const day = e - Math.floor((153 * m + 2) / 5) + 1;
  const month = m + 3 - 12 * Math.floor(m / 10);
  const year = d - 4800 + Math.floor(m / 10);
  return { date: { year, month, day }, isGregorian: false };
}

function buildResultFromJdn(
  jdn: number,
  options?: {
    hijriOverride?: HijriDate;
    hilalOffset?: HilalOffset;
    reformGapAdjusted?: boolean;
  },
): DateConversionResult {
  const hilalOffset = options?.hilalOffset ?? 0;
  const hijri = options?.hijriOverride ?? jdnToHijri(jdn + hilalOffset);
  const { date: solar, isGregorian } = jdnToSolar(jdn);
  const hijriMonth = HIJRI_MONTHS[Math.max(1, Math.min(12, hijri.month)) - 1];
  const weekdayIdx = ((jdn % 7) + 7) % 7;
  const isPreHijra = hijri.year <= 0;
  const preHijraYear = 1 - hijri.year;

  const formattedHijri = isPreHijra
    ? `${hijri.day} ${hijriMonth.turkish} H.Ö. ${preHijraYear}`
    : `${hijri.day} ${hijriMonth.turkish} ${hijri.year}`;

  const hijriCentury = isPreHijra
    ? 'Hicret Öncesi'
    : `H. ${Math.ceil(hijri.year / 100)}. Asır`;

  const solarCentury = `M. ${Math.max(1, Math.ceil(solar.year / 100))}. Yüzyıl`;

  const isnadDualYear = isPreHijra
    ? `H.Ö. ${preHijraYear}/${solar.year}`
    : `${hijri.year}/${solar.year}`;

  return {
    hijri,
    solar,
    jdn,
    hijriMonth,
    hijriLeapYear: isHijriLeapYear(hijri.year),
    solarLeapYear: isSolarLeapYear(solar.year),
    solarCalendarSystem: isGregorian ? 'Miladî (Gregoryen)' : 'Miladî (Jülyen)',
    weekdayTurkish: WEEKDAYS_TR[weekdayIdx],
    weekdayArabic: WEEKDAYS_AR[weekdayIdx],
    formattedHijri,
    formattedSolar: `${solar.day} ${SOLAR_MONTHS_TR[solar.month - 1]} ${solar.year}`,
    hijriCentury,
    solarCentury,
    isnadDualYear,
    isPreHijra,
    reformGapAdjusted: options?.reformGapAdjusted ?? false,
  };
}

export function convertHijriToSolar(
  year: number,
  month: number,
  day: number,
  hilalOffset: HilalOffset = 0,
): DateConversionResult {
  const safeYear = Math.max(1, Math.trunc(year));
  const safeMonth = Math.max(1, Math.min(12, Math.trunc(month)));
  const safeDay = Math.max(1, Math.min(getHijriMonthLength(safeYear, safeMonth), Math.trunc(day)));
  const jdn = hijriToJdn(safeYear, safeMonth, safeDay) - hilalOffset;
  return buildResultFromJdn(jdn, {
    hijriOverride: { year: safeYear, month: safeMonth, day: safeDay },
    hilalOffset,
  });
}

export function convertSolarToHijri(
  year: number,
  month: number,
  day: number,
  hilalOffset: HilalOffset = 0,
): DateConversionResult {
  const safeYear = Math.max(622, Math.trunc(year));
  const safeMonth = Math.max(1, Math.min(12, Math.trunc(month)));
  const safeDay = Math.max(1, Math.min(getSolarMonthLength(safeYear, safeMonth), Math.trunc(day)));

  if (isGregorianReformGapDate(safeYear, safeMonth, safeDay)) {
    // 5–14 Ekim 1582 tarihleri Gregoryen takvim reformu nedeniyle atlanmıştır;
    // 4 Ekim 1582 (Jülyen) gününü doğrudan 15 Ekim 1582 (Gregoryen, JDN 2299161) izler.
    return buildResultFromJdn(2299161, { hilalOffset, reformGapAdjusted: true });
  }

  const jdn = solarToJdn(safeYear, safeMonth, safeDay);
  return buildResultFromJdn(jdn, { hilalOffset });
}

export function getHijriYearSpan(
  hijriYear: number,
  hilalOffset: HilalOffset = 0,
): HijriYearSpan {
  const safeYear = Math.max(1, Math.trunc(hijriYear));
  const isLeap = isHijriLeapYear(safeYear);
  const totalDays = isLeap ? 355 : 354;
  const startSolar = convertHijriToSolar(safeYear, 1, 1, hilalOffset);
  const endSolar = convertHijriToSolar(safeYear, 12, isLeap ? 30 : 29, hilalOffset);

  if (startSolar.solar.year === endSolar.solar.year) {
    return {
      hijriYear: safeYear,
      isLeap,
      totalDays,
      startSolar,
      endSolar,
      dominantSolarYear: startSolar.solar.year,
      daysInStartYear: totalDays,
      daysInEndYear: 0,
    };
  }

  const dec31StartYearJdn = solarToJdn(startSolar.solar.year, 12, 31);
  const daysInStartYear = dec31StartYearJdn - startSolar.jdn + 1;
  const daysInEndYear = endSolar.jdn - dec31StartYearJdn;
  const dominantSolarYear =
    daysInStartYear >= daysInEndYear ? startSolar.solar.year : endSolar.solar.year;

  return {
    hijriYear: safeYear,
    isLeap,
    totalDays,
    startSolar,
    endSolar,
    dominantSolarYear,
    daysInStartYear,
    daysInEndYear,
  };
}

export function getSolarYearSpan(
  solarYear: number,
  hilalOffset: HilalOffset = 0,
): SolarYearSpan {
  const safeYear = Math.max(623, Math.trunc(solarYear));
  const isLeap = isSolarLeapYear(safeYear);
  const startHijri = convertSolarToHijri(safeYear, 1, 1, hilalOffset);
  const endHijri = convertSolarToHijri(safeYear, 12, 31, hilalOffset);
  const totalDays = endHijri.jdn - startHijri.jdn + 1;
  const calendarSystem =
    safeYear === 1582
      ? 'Jülyen → Gregoryen Geçişi'
      : safeYear > 1582
        ? 'Miladî (Gregoryen)'
        : 'Miladî (Jülyen)';
  const isnadFormat =
    startHijri.hijri.year === endHijri.hijri.year
      ? `${startHijri.hijri.year}/${safeYear}`
      : `${startHijri.hijri.year}–${endHijri.hijri.year}/${safeYear}`;

  return {
    solarYear: safeYear,
    isLeap,
    totalDays,
    calendarSystem,
    startHijri,
    endHijri,
    isnadFormat,
  };
}

export function addLunarDuration(
  start: HijriDate,
  addYears: number,
  addMonths: number,
  addDays: number,
  hilalOffset: HilalOffset = 0,
): DateConversionResult {
  let targetYear = start.year + addYears;
  let targetMonth = start.month + addMonths;
  while (targetMonth > 12) {
    targetMonth -= 12;
    targetYear += 1;
  }
  const clampedDay = Math.min(start.day, getHijriMonthLength(targetYear, targetMonth));
  const baseJdn = hijriToJdn(targetYear, targetMonth, clampedDay) - hilalOffset;
  return buildResultFromJdn(baseJdn + addDays, { hilalOffset });
}

export const FIQH_HISTORICAL_MILESTONES: FiqhMilestone[] = [
  {
    id: 'hicret',
    category: 'Takvim Başlangıcı',
    label: 'Hicrî Takvimin Başlangıcı (1 Muharrem 1)',
    note: 'Hz. Ömer döneminde kamerî takvimin başlangıcı olarak tespit edilen 1. Hicrî yıl.',
    hijri: { year: 1, month: 1, day: 1 },
  },
  {
    id: 'ebu-hanife-vefat',
    category: 'Mezhep İmamı',
    label: 'İmâm-ı Âzam Ebû Hanîfe’nin Vefatı',
    note: 'Kûfe fıkıh ekolünün ve re’y-istihsan metodolojisinin kurucusu (ö. 150/767).',
    hijri: { year: 150, month: 7, day: 2 },
  },
  {
    id: 'imam-malik-vefat',
    category: 'Mezhep İmamı',
    label: 'İmâm Mâlik b. Enes’in Vefatı',
    note: 'el-Muvatta’ müellifi ve Medine fıkıh ekolünün imamı (ö. 179/795).',
    hijri: { year: 179, month: 3, day: 14 },
  },
  {
    id: 'imam-safii-vefat',
    category: 'Usûl Tedvini',
    label: 'İmâm Şâfiî’nin Vefatı',
    note: 'İlk müstakil fıkıh usûlü eseri er-Risâle’nin müellifi (ö. 204/820).',
    hijri: { year: 204, month: 7, day: 29 },
  },
  {
    id: 'ahmed-b-hanbel-vefat',
    category: 'Mezhep İmamı',
    label: 'İmâm Ahmed b. Hanbel’in Vefatı',
    note: 'el-Müsned müellifi ve Hanbelî fıkıh geleneğinin kurucusu (ö. 241/855).',
    hijri: { year: 241, month: 3, day: 12 },
  },
  {
    id: 'serahsi-vefat',
    category: 'Klasik Fürû',
    label: 'Şemsüleimme es-Serahsî’nin Vefatı',
    note: 'Otuz ciltlik el-Mebsût ve Usûlü’s-Serahsî müellifi (ö. 483/1090).',
    hijri: { year: 483, month: 1, day: 1 },
  },
  {
    id: 'gazzali-vefat',
    category: 'Usûl-i Fıkıh',
    label: 'İmâm Gazzâlî’nin Vefatı',
    note: 'el-Mustasfâ ve makâsıd sistematiğinin öncü usûlcüsü (ö. 505/1111).',
    hijri: { year: 505, month: 6, day: 14 },
  },
  {
    id: 'ibn-rusd-vefat',
    category: 'Hilâfiyyat',
    label: 'İbn Rüşd el-Hafîd’in Vefatı',
    note: 'Mukayeseli fıkhın başyapıtı Bidâyetü’l-müctehid müellifi (ö. 595/1198).',
    hijri: { year: 595, month: 2, day: 9 },
  },
  {
    id: 'satibi-vefat',
    category: 'Makâsıd',
    label: 'Ebû İshâk eş-Şâtıbî’nin Vefatı',
    note: 'el-Muvâfakât ile makâsıdü’ş-şerîa ilmini sistemleştiren Mâlikî fakih (ö. 790/1388).',
    hijri: { year: 790, month: 8, day: 8 },
  },
  {
    id: 'mecelle-tedvin',
    category: 'Kanunlaştırma',
    label: 'Mecelle-i Ahkâm-ı Adliyye’nin Tamamlanması',
    note: 'Ahmed Cevdet Paşa riyasetinde 1851 maddelik ilk kapsamlı İslam medenî kanunu (1293/1876).',
    hijri: { year: 1293, month: 8, day: 26 },
  },
];
