import type { MadhhabId } from '../types/fiqh';

export type NisapCriterionMode = 'gold' | 'silver' | 'school-classic';
export type YearBasisMode = 'lunar' | 'solar';
export type TraderStyleMode = 'mudir' | 'muhtekir';
export type GoldKarat = 24 | 22 | 18 | 14;

export interface ZekatPrices {
  gold24PerGram: number; // TL per 1g 24K pure gold
  silverPerGram: number; // TL per 1g pure silver
}

export interface ZekatInput {
  prices: ZekatPrices;
  nisapCriterion: NisapCriterionMode;
  yearBasis: YearBasisMode;
  traderStyle: TraderStyleMode;
  /** Yatırım / külçe / nakit karşılığı altın (gram) */
  investmentGoldGrams: number;
  investmentGoldKarat: GoldKarat;
  /** Kadınların fiilen kullandığı mubah altın ziynet eşyası (gram) */
  jewelryGoldGrams: number;
  jewelryGoldKarat: GoldKarat;
  /** Yatırım / külçe gümüş (gram) */
  investmentSilverGrams: number;
  /** Kullanılan mubah gümüş ziynet eşyası (gram) */
  jewelrySilverGrams: number;
  /** Nakit TL, vadesiz/katılım hesabı ve döviz toplamı (TL) */
  cashAndBankTL: number;
  /** Ticaret malları (stok/emtia yıl sonu rayiç bedeli, TL) */
  tradeGoodsTL: number;
  /** Tahsili güçlü / sağlam alacaklar (TL) */
  strongReceivablesTL: number;
  /** Vadesi gelmiş kısa vadeli kul borçları ve 1 yıllık borç taksitleri (TL) */
  shortTermDebtsTL: number;
  /** Ödenmemiş geçmiş zekât, keffâret vb. Allah hakları borçları (TL) */
  religiousDebtsTL: number;
  /** Mâlikî mezhebi için: zekâta tabi olmayan satılabilir ilave mülk (ikinci ev, yatırım arsası vb., TL) */
  nonZakatableSurplusAssetsTL: number;
}

export interface SchoolZekatBreakdown {
  madhhab: MadhhabId;
  schoolName: string;
  arabicName: string;
  founder: string;
  goldNisapGrams: number;
  silverNisapGrams: number;
  appliedNisapLabel: string;
  appliedNisapTL: number;
  /** Breakdown components in TL */
  includedGoldTL: number;
  excludedJewelryTL: number;
  includedSilverTL: number;
  includedCashTL: number;
  includedTradeTL: number;
  includedReceivablesTL: number;
  grossZakatableTL: number;
  deductedDebtTL: number;
  ignoredDebtTL: number;
  netZakatableTL: number;
  isEligible: boolean;
  ratePercent: number;
  zekatDueTL: number;
  /** Detailed jurisprudential explanation steps */
  rulingSteps: string[];
  keyDifferenceNote: string;
  classicalSource: string;
}

export interface ZekatComparisonResult {
  pureInvestmentGoldGrams: number;
  pureJewelryGoldGrams: number;
  totalPureGoldGrams: number;
  totalSilverGrams: number;
  totalGrossAssetsTL: number;
  totalDebtsTL: number;
  ratePercent: number;
  schools: Record<MadhhabId, SchoolZekatBreakdown>;
  hasSchoolDifference: boolean;
  differenceSummary: string;
  minZekatTL: number;
  maxZekatTL: number;
}

export interface ZekatPresetScenario {
  id: string;
  label: string;
  shortTag: string;
  description: string;
  input: ZekatInput;
}

export interface ZekatRuleComparisonRow {
  id: string;
  topic: string;
  arabicTopic: string;
  hanefi: string;
  safii: string;
  maliki: string;
  hanbeli: string;
  pivotNote: string;
}

export const DEFAULT_PRICES: ZekatPrices = {
  gold24PerGram: 3450,
  silverPerGram: 42,
};

export const EMPTY_ZEKAT_INPUT: ZekatInput = {
  prices: { ...DEFAULT_PRICES },
  nisapCriterion: 'gold',
  yearBasis: 'lunar',
  traderStyle: 'mudir',
  investmentGoldGrams: 0,
  investmentGoldKarat: 24,
  jewelryGoldGrams: 0,
  jewelryGoldKarat: 22,
  investmentSilverGrams: 0,
  jewelrySilverGrams: 0,
  cashAndBankTL: 0,
  tradeGoodsTL: 0,
  strongReceivablesTL: 0,
  shortTermDebtsTL: 0,
  religiousDebtsTL: 0,
  nonZakatableSurplusAssetsTL: 0,
};

export const DEFAULT_ZEKAT_INPUT: ZekatInput = {
  prices: { ...DEFAULT_PRICES },
  nisapCriterion: 'gold',
  yearBasis: 'lunar',
  traderStyle: 'mudir',
  investmentGoldGrams: 50,
  investmentGoldKarat: 24,
  jewelryGoldGrams: 60,
  jewelryGoldKarat: 22,
  investmentSilverGrams: 200,
  jewelrySilverGrams: 0,
  cashAndBankTL: 180000,
  tradeGoodsTL: 250000,
  strongReceivablesTL: 40000,
  shortTermDebtsTL: 150000,
  religiousDebtsTL: 0,
  nonZakatableSurplusAssetsTL: 0,
};

const SCHOOL_CONFIG: Record<
  MadhhabId,
  {
    name: string;
    arabicName: string;
    founder: string;
    goldNisapGrams: number;
    silverNisapGrams: number;
    classicalSource: string;
  }
> = {
  hanefi: {
    name: 'Hanefî Mezhebi',
    arabicName: 'المذهب الحنفي',
    founder: 'İmâm Ebû Hanîfe (ö. 150/767)',
    goldNisapGrams: 80.18,
    silverNisapGrams: 561.2,
    classicalSource: 'Serahsî, el-Mebsût, II, 189–200; Kâsânî, Bedâyiu’s-Sanâyi’, II, 16–22.',
  },
  safii: {
    name: 'Şâfiî Mezhebi',
    arabicName: 'المذهب الشافعي',
    founder: 'İmâm eş-Şâfiî (ö. 204/820)',
    goldNisapGrams: 85.0,
    silverNisapGrams: 595.0,
    classicalSource: 'Nevevî, el-Mecmû’, V, 344–348; VI, 16–47.',
  },
  maliki: {
    name: 'Mâlikî Mezhebi',
    arabicName: 'المذهب المالكي',
    founder: 'İmâm Mâlik (ö. 179/795)',
    goldNisapGrams: 85.0,
    silverNisapGrams: 595.0,
    classicalSource: 'Sahnûn, el-Müdevvene, I, 286–315; Derdîr, eş-Şerhu’l-Kebîr, I, 456–482.',
  },
  hanbeli: {
    name: 'Hanbelî Mezhebi',
    arabicName: 'المذهب الحنبلي',
    founder: 'İmâm Ahmed b. Hanbel (ö. 241/855)',
    goldNisapGrams: 85.0,
    silverNisapGrams: 595.0,
    classicalSource: 'İbn Kudâme, el-Muğnî, IV, 180–268.',
  },
};

export const ZEKAT_PRESET_SCENARIOS: ZekatPresetScenario[] = [
  {
    id: 'preset-borclu-tuccar',
    label: 'Borçlu Tüccar (Şâfiî vs. Diğerleri)',
    shortTag: 'Borç İhtilafı',
    description:
      '450.000 TL nakit ve ticaret malına karşılık 320.000 TL ticari borcu bulunan mükellef: Şâfiî’de (Cedîd) borç zekâtı düşürmezken, diğer üç mezhepte net matrah nisabın altına iner.',
    input: {
      ...EMPTY_ZEKAT_INPUT,
      prices: { ...DEFAULT_PRICES },
      nisapCriterion: 'gold',
      cashAndBankTL: 150000,
      tradeGoodsTL: 300000,
      shortTermDebtsTL: 320000,
    },
  },
  {
    id: 'preset-ziynet-altini',
    label: 'Ziynet Altını Ağırlıklı Aile (Hanefî vs. Cumhur)',
    shortTag: 'Ziynet İhtilafı',
    description:
      '105 gr 22 ayar kullanılan ziynet altını ve 40.000 TL nakdi bulunan mükellef: Hanefî’de ziynet zekâta tabi olduğundan nisap aşılır; Şâfiî, Mâlikî ve Hanbelî’de mubah ziynet muaftır.',
    input: {
      ...EMPTY_ZEKAT_INPUT,
      prices: { ...DEFAULT_PRICES },
      nisapCriterion: 'gold',
      jewelryGoldGrams: 105,
      jewelryGoldKarat: 22,
      cashAndBankTL: 40000,
    },
  },
  {
    id: 'preset-altin-gumus-birlestirme',
    label: 'Altın + Gümüş Birleştirme (Şâfiî Damm Farkı)',
    shortTag: 'Dammü’l-Emvâl',
    description:
      '50 gr 24 ayar altın (nisabın ~%59’u) + 320 gr gümüş (~%54’ü) ve 120.000 TL nakit yoksa: Şâfiî altın ile gümüşü birleştirmediğinden nisap oluşmaz; Hanefî, Mâlikî ve Hanbelî birleştirir.',
    input: {
      ...EMPTY_ZEKAT_INPUT,
      prices: { ...DEFAULT_PRICES },
      nisapCriterion: 'school-classic',
      investmentGoldGrams: 50,
      investmentGoldKarat: 24,
      investmentSilverGrams: 320,
    },
  },
  {
    id: 'preset-maliki-ilave-mulk',
    label: 'İlave Arsa/Ev Sahibi Borçlu (Mâlikî Farkı)',
    shortTag: 'Mâlikî Urûz Mahsubu',
    description:
      '100 gr 24 ayar altın + 100.000 TL nakit + 250.000 TL borç; ancak borcu karşılayan 600.000 TL değerinde ikinci ev/arsa mevcut. Mâlikî’de borç ilave mülke mahsup edilir, matrahtan düşülmez.',
    input: {
      ...EMPTY_ZEKAT_INPUT,
      prices: { ...DEFAULT_PRICES },
      nisapCriterion: 'gold',
      investmentGoldGrams: 100,
      investmentGoldKarat: 24,
      cashAndBankTL: 100000,
      shortTermDebtsTL: 250000,
      nonZakatableSurplusAssetsTL: 600000,
    },
  },
  {
    id: 'preset-bekleten-tuccar',
    label: 'Bekleten Tüccar & Alacaklı (Mâlikî Muhtekir)',
    shortTag: 'Ticaret & Alacak',
    description:
      'Satış için uzun süre bekletilen 400.000 TL ticaret malı ve 120.000 TL sağlam alacağı olan mükellef: Mâlikî’de muhtekir tüccar malı ve alacak tahsil edilince tek yıl ödenir.',
    input: {
      ...EMPTY_ZEKAT_INPUT,
      prices: { ...DEFAULT_PRICES },
      nisapCriterion: 'gold',
      traderStyle: 'muhtekir',
      cashAndBankTL: 100000,
      tradeGoodsTL: 400000,
      strongReceivablesTL: 120000,
    },
  },
  {
    id: 'preset-standart-mukellef',
    label: 'Karma Varlık (Dört Mezhep Karşılaştırması)',
    shortTag: 'Kapsamlı Örnek',
    description:
      'Yatırım altını, ziynet takı, gümüş, nakit, ticaret stoğu, sağlam alacak ve kısa vadeli borcun birlikte bulunduğu kapsamlı portföy.',
    input: { ...DEFAULT_ZEKAT_INPUT },
  },
];

export const ZEKAT_FOUR_SCHOOL_RULES: ZekatRuleComparisonRow[] = [
  {
    id: 'rule-altin-nisap',
    topic: 'Altın Nisâbı (20 Miskal)',
    arabicTopic: 'نصاب الذهب (عشرون مثقالاً)',
    hanefi: '80,18 gram saf (24 ayar) altın (Irak miskali: 20 × 4,009 gr; Diyanet standardı).',
    safii: '85,00 gram saf altın (Hicaz/Cumhur miskali: 20 × 4,25 gr).',
    maliki: '85,00 gram saf altın (20 şer’î dinar = 85 gr).',
    hanbeli: '85,00 gram saf altın (20 miskal = 85 gr).',
    pivotNote:
      'İhtilaf şer’î miskalin gram karşılığından (4,009 gr Irak vs. 4,25 gr Hicaz miskali) doğar; 20 miskal miktarında tam ittifak vardır.',
  },
  {
    id: 'rule-gumus-nisap',
    topic: 'Gümüş Nisâbı (200 Dirhem) ve Nisap Ölçütü',
    arabicTopic: 'نصاب الفضة ومعيار الأحظ للفقراء',
    hanefi:
      '561,20 gram gümüş. Klasik Hanefî fetvası nakit/ticaret malında "yoksulun lehine en düşük nisap" (ahaz li’l-fukarâ) ilkesiyle gümüşü esas alır; çağdaş Diyanet uygulaması alım gücü dengesiyle 80,18 gr altını tercih eder.',
    safii:
      '595,00 gram gümüş. Ticaret malları, kendisiyle satın alındığı nakit cinsine (altın veya gümüş) göre nisaplanır; günümüzde altın nisabı esas alınır.',
    maliki:
      '595,00 gram gümüş. Kâğıt para ve ticaret mallarında altın veya gümüş nisabı esas alınır; yaygın çağdaş Mâlikî fetvası 85 gr altındır.',
    hanbeli:
      '595,00 gram gümüş. Klasik Hanbelî kitaplarında nakit/ticarette yoksulun yararına olan en düşük nisap (gümüş) veya altın standardı tartışılır.',
    pivotNote:
      'Tarih boyunca 1 dinar ≈ 10 dirhem iken modern çağda gümüşün altına kıyasla çok değer kaybetmesi, nisap ölçütü tercihini güncel fıkhın ana konusu yapmıştır.',
  },
  {
    id: 'rule-ziynet',
    topic: 'Kadınların Kullandığı Mubah Ziynet Eşyası',
    arabicTopic: 'زكاة الحلي المباح للنساء',
    hanefi:
      'Zekâta tabidir. Altın ve gümüş bizâtihî kıymet ve nemâ (artış) vasfı taşıdığı için kullanım amaçlı takılar da saf gramı üzerinden nisaba eklenir.',
    safii:
      'Zekâttan muaftır. Örfe uygun, israf sınırını aşmayan ve fiilen kullanılan mubah kadın ziynetinden zekât gerekmez; saklama/yatırım niyetiyle alınanlar tabidir.',
    maliki:
      'Zekâttan muaftır. Mubah ve kullanılan takılar temel kişisel kullanım eşyası hükmündedir; kırılıp tamir edilmeyecek hâle gelirse zekâta girer.',
    hanbeli:
      'Zekâttan muaftır (meşhur görüş). Kullanım ve süslenme amaçlı mubah takılar ticarete/birikime konu edilmedikçe zekât dışındadır.',
    pivotNote:
      'Hanefîler "Altın ve gümüşü biriktirip infak etmeyenler" (Tevbe 9/34) ayetinin umumuna ve Hz. Ömer/İbn Mes’ûd eserlerine; Cumhur ise Hz. Âişe, İbn Ömer ve Câbir tatbikatına dayanır.',
  },
  {
    id: 'rule-damm',
    topic: 'Altın, Gümüş ve Ticaret Mallarının Birleştirilmesi (Damm)',
    arabicTopic: 'ضمّ الذهب إلى الفضة وعروض التجارة',
    hanefi:
      'Altın, gümüş, nakit ve ticaret malları "kıymet" (değer birimi) üzerinden birbirine eklenerek nisap tamamlanır.',
    safii:
      'Altın ile gümüş ayrı cins sayılır; tek başına nisaba ulaşmayan altın, gümüşle birleştirilerek nisaba tamamlanmaz! Ticaret malı ise satın alındığı sermaye cinsine eklenir.',
    maliki:
      'Altın ile gümüş "cüz/oran" üzerinden (örneğin yarım nisap altın + yarım nisap gümüş = tam nisap) birbirine eklenir; ticaret malı da nakde eklenir.',
    hanbeli:
      'Altın, gümüş ve ticaret malları birbirine eklenerek nisap tamamlanır (en meşhur rivayette oran veya kıymet üzerinden).',
    pivotNote:
      'Şâfiî mezhebi altın ve gümüşü koyun ile deve gibi müstakil iki ayrı cins sayarken, diğer üç mezhep her ikisinin de ortak "semaniyyet" (mübadele ölçüsü) vasfına bakar.',
  },
  {
    id: 'rule-ticaret',
    topic: 'Ticaret Malları (Urûz-ı Ticâret) Değerlemesi',
    arabicTopic: 'زكاة عروض التجارة',
    hanefi:
      'Ticaret niyetiyle elde tutulan mallar yıl sonu piyasa rayiç bedeliyle değerlenir ve %2,5 (kırkta bir) zekâta tabi tutulur.',
    safii:
      'Alım anında ticaret niyeti şarttır; yıl sonu piyasa değeri üzerinden (alış fiyatına değil güncel değerine göre) %2,5 zekât verilir.',
    maliki:
      'Sürekli alıp satan tüccar (müdir) her yıl tüm stoğunu piyasa değeriyle zekâtlar. Malı fiyat artışı için bekleten tüccar (muhtekir) ise malı sattığında yalnızca 1 yılın zekâtını öder.',
    hanbeli:
      'Ticaret niyetiyle edinilen her mal yıl sonu piyasa değerinden nakit/altınla birleştirilerek %2,5 zekâta tabi tutulur.',
    pivotNote:
      'Dört mezhep ticaret mallarının zekâta tabi olduğunda ittifak eder; yalnızca Zâhirî (İbn Hazm) ticaret mallarında zekât bulunmadığını savunur.',
  },
  {
    id: 'rule-borc',
    topic: 'Borçların Zekât Matrahından Düşülmesi (Deyn)',
    arabicTopic: 'أثر الدَّين في إسقاط الزكاة',
    hanefi:
      'Kul borçları tüm zekât mallarından düşülür (uzun vadeli borçlarda güncel fetvada 1 yıllık taksit düşülür). Allah hakları (geçmiş zekât hariç nezir/keffâret) kul borcu gibi düşülmez.',
    safii:
      'Cedîd (müftâ bih) görüşe göre borç, eldeki malın zekâtını düşürmez; mükellef elindeki nisaba ulaşan malın zekâtını tam öder. (Kadîm görüşte bâtın mallardan düşülürdü.)',
    maliki:
      'Borç yalnızca bâtın mallardan (altın, gümüş, nakit, ticaret) düşülür; ancak mükellefin borcunu karşılayacak zekâta tabi olmayan ilave mülkü (ikinci ev, arsa vb.) varsa borç ona mahsup edilir ve matrahtan düşülmez.',
    hanbeli:
      'Hem kul borçları hem de vadesi gelmiş Allah hakları borçları (ödenmemiş zekât, keffâret, nezir) zâhir ve bâtın tüm mallardan düşülür.',
    pivotNote:
      'Şâfiî (Cedîd) zekâtı "malın aynına taalluk eden hak" gördüğü için şahsî borcu zekâta engel saymaz; Hanefî, Mâlikî ve Hanbelî ise "gerçek zenginlik (gınâ)" şartını esas alır.',
  },
  {
    id: 'rule-alacak',
    topic: 'Alacakların Zekâtı (Düyûn-ı Matlûbe)',
    arabicTopic: 'زكاة الديون المطلوبة',
    hanefi:
      'Kavî (ticaret/ödünç) ve tahsili mümkün alacaklar zekât matrahına dahildir. Tahsili imkânsız/inkâr edilen (zımâr) alacaklarda ele geçmeden zekât gerekmez.',
    safii:
      'Sağlam (ödemeye muktedir borçludaki) alacaklar zekâta tabidir ve her yıl ödenir; tahsili gecikmeli/şüpheli alacaklarda tahsil anında geçmiş yıllarla birlikte ödenir.',
    maliki:
      'Sürekli dönen tüccarın (müdir) ticârî alacakları matraha girer; bunun dışındaki ödünç/normal alacaklar tahsil edilmeden yıllık matraha eklenmez, tahsil edilince 1 yılın zekâtı verilir.',
    hanbeli:
      'Ödeme gücüne sahip borçludaki sağlam alacaklar zekâta tabidir; tahsil edildiğinde ödenebileceği gibi her yıl diğer mallarla birlikte de ödenebilir.',
    pivotNote:
      'Mülkiyetin tam olması (mülk-i tâm) ile tasarruf gücü (kabz/kudret) arasındaki denge alacakların vergilendirme zamanını belirler.',
  },
  {
    id: 'rule-havl',
    topic: 'Havl (Üzerinden Bir Kamerî Yıl Geçmesi)',
    arabicTopic: 'شرط الحول واعتبار طرفيه',
    hanefi:
      'Yıl başı ve yıl sonunda nisap bulunması (tarafeyn-i havl) yeterlidir; yıl ortasında nisabın altına düşüp tekrar çıkması havli bozmaz (sıfırlanmadıkça).',
    safii:
      'Kamerî yılın her anında nisabın kesintisiz korunması şarttır; yıl içinde nisap bir an bile eksilirse havl kesilir ve yeniden başlar.',
    maliki:
      'Yıl boyunca nisabın korunması gerekir; ancak ticaret kârı ve yavru gelirleri ana malın havline tabi olur.',
    hanbeli:
      'Kamerî yılın tamamında nisabın kesintisiz sürmesi gerekir; yıl ortasında nisap düşerse havl yenilenir.',
    pivotNote:
      'Hanefî yaklaşımı yıl boyu günlük hesap takibini kolaylaştırdığı için ticaret erbabına pratik bir "zekât günü" standardı sunar.',
  },
];

function sanitizeNonNegative(val: number): number {
  if (!Number.isFinite(val) || val < 0) return 0;
  return val;
}

export function karatMultiplier(karat: GoldKarat): number {
  return karat / 24;
}

function roundTL(val: number): number {
  return Math.round(val * 100) / 100;
}

function formatNum(val: number): string {
  return new Intl.NumberFormat('tr-TR', { maximumFractionDigits: 2 }).format(val);
}

/**
 * Pure, deterministic Four-School Zekât Calculation Engine.
 * Evaluates Gold (investment & jewelry with karat purity), Silver (investment & jewelry),
 * Cash/Bank, Trade Goods (Müdir vs. Muhtekir), Strong Receivables, Short-Term & Religious Debts,
 * and Non-Zakatable Surplus Assets (Mâlikî urûz-ı kınye offset) across Hanefî, Şâfiî, Mâlikî, and Hanbelî.
 */
export function calculateFourSchoolZekat(raw: ZekatInput): ZekatComparisonResult {
  const goldPrice = sanitizeNonNegative(raw.prices.gold24PerGram);
  const silverPrice = sanitizeNonNegative(raw.prices.silverPerGram);

  const invGoldPureG = sanitizeNonNegative(raw.investmentGoldGrams) * karatMultiplier(raw.investmentGoldKarat);
  const jewGoldPureG = sanitizeNonNegative(raw.jewelryGoldGrams) * karatMultiplier(raw.jewelryGoldKarat);
  const invSilverG = sanitizeNonNegative(raw.investmentSilverGrams);
  const jewSilverG = sanitizeNonNegative(raw.jewelrySilverGrams);

  const invGoldTL = invGoldPureG * goldPrice;
  const jewGoldTL = jewGoldPureG * goldPrice;
  const invSilverTL = invSilverG * silverPrice;
  const jewSilverTL = jewSilverG * silverPrice;

  const cashTL = sanitizeNonNegative(raw.cashAndBankTL);
  const tradeTL = sanitizeNonNegative(raw.tradeGoodsTL);
  const receivablesTL = sanitizeNonNegative(raw.strongReceivablesTL);
  const shortDebtsTL = sanitizeNonNegative(raw.shortTermDebtsTL);
  const relDebtsTL = sanitizeNonNegative(raw.religiousDebtsTL);
  const surplusAssetsTL = sanitizeNonNegative(raw.nonZakatableSurplusAssetsTL);

  const ratePercent = raw.yearBasis === 'solar' ? 2.577 : 2.5;
  const rateFactor = ratePercent / 100;

  const totalGrossAssetsTL = roundTL(
    invGoldTL + jewGoldTL + invSilverTL + jewSilverTL + cashTL + tradeTL + receivablesTL,
  );
  const totalDebtsTL = roundTL(shortDebtsTL + relDebtsTL);

  // Determine Nisap threshold per school based on selected criterion
  const resolveNisap = (
    madhhab: MadhhabId,
    opts: { hasOnlyGold: boolean; hasOnlySilver: boolean },
  ): { label: string; tl: number } => {
    const cfg = SCHOOL_CONFIG[madhhab];
    const goldNisapTL = cfg.goldNisapGrams * goldPrice;
    const silverNisapTL = cfg.silverNisapGrams * silverPrice;

    if (opts.hasOnlyGold && !opts.hasOnlySilver) {
      return {
        label: `Altın Nisâbı (${formatNum(cfg.goldNisapGrams)} gr has altın)`,
        tl: goldNisapTL,
      };
    }
    if (opts.hasOnlySilver && !opts.hasOnlyGold) {
      return {
        label: `Gümüş Nisâbı (${formatNum(cfg.silverNisapGrams)} gr gümüş)`,
        tl: silverNisapTL,
      };
    }

    if (raw.nisapCriterion === 'gold') {
      return {
        label: `Altın Nisâbı (${formatNum(cfg.goldNisapGrams)} gr has altın)`,
        tl: goldNisapTL,
      };
    }
    if (raw.nisapCriterion === 'silver') {
      return {
        label: `Gümüş Nisâbı (${formatNum(cfg.silverNisapGrams)} gr gümüş)`,
        tl: silverNisapTL,
      };
    }

    // 'school-classic': Hanefî uses Ahaz li'l-Fukarâ (lowest of gold/silver), Cumhur uses Gold (or lowest if only silver)
    if (madhhab === 'hanefi') {
      if (silverNisapTL > 0 && silverNisapTL < goldNisapTL) {
        return {
          label: `Ahaz li’l-Fukarâ · Gümüş Nisâbı (${formatNum(cfg.silverNisapGrams)} gr)`,
          tl: silverNisapTL,
        };
      }
      return {
        label: `Altın Nisâbı (${formatNum(cfg.goldNisapGrams)} gr has altın)`,
        tl: goldNisapTL,
      };
    }
    return {
      label: `Altın Nisâbı (${formatNum(cfg.goldNisapGrams)} gr has altın)`,
      tl: goldNisapTL,
    };
  };

  // =========================================================================
  // 1. HANEFÎ MEZHEBİ
  // =========================================================================
  const buildHanefi = (): SchoolZekatBreakdown => {
    const cfg = SCHOOL_CONFIG.hanefi;
    const includedGoldTL = invGoldTL + jewGoldTL;
    const includedSilverTL = invSilverTL + jewSilverTL;
    const gross = includedGoldTL + includedSilverTL + cashTL + tradeTL + receivablesTL;
    // Hanefî deducts kul borçları (shortTermDebtsTL); religious debts like past unpaid zekât are noted separately (not deducted as kul borcu in classical Hanefi except unpaid zekat on existing wealth — we deduct shortTermDebtsTL and note religiousDebtsTL)
    const deductedDebt = Math.min(gross, shortDebtsTL);
    const ignoredDebt = relDebtsTL;
    const net = Math.max(0, gross - shortDebtsTL);

    const onlyGold = includedGoldTL > 0 && includedSilverTL === 0 && cashTL === 0 && tradeTL === 0 && receivablesTL === 0;
    const onlySilver = includedSilverTL > 0 && includedGoldTL === 0 && cashTL === 0 && tradeTL === 0 && receivablesTL === 0;
    const nisap = resolveNisap('hanefi', { hasOnlyGold: onlyGold, hasOnlySilver: onlySilver });

    const isEligible = nisap.tl > 0 && net >= nisap.tl;
    const zekatDueTL = isEligible ? roundTL(net * rateFactor) : 0;

    const steps: string[] = [];
    if (jewGoldTL + jewSilverTL > 0) {
      steps.push(
        `Kullanılan ziynet eşyaları (${formatNum(jewGoldTL + jewSilverTL)} TL) Hanefî mezhebine göre zekât matrahına dahil edildi.`,
      );
    }
    if (includedGoldTL > 0 && includedSilverTL > 0) {
      steps.push(
        'Altın, gümüş, nakit ve ticaret malları kıymet üzerinden tek havuzda birleştirildi (dammü’l-emvâl).',
      );
    }
    if (shortDebtsTL > 0) {
      steps.push(
        `Kul borçları (${formatNum(shortDebtsTL)} TL) toplam zekât varlıklarından düşüldü.`,
      );
    }
    if (relDebtsTL > 0) {
      steps.push(
        `Keffâret/nezir gibi sırf Allah hakları borçları (${formatNum(relDebtsTL)} TL) klasik Hanefî görüşünde kul borcu gibi nisaptan düşülmez.`,
      );
    }
    steps.push(
      isEligible
        ? `Net matrah (${formatNum(net)} TL), ${nisap.label} sınırını (${formatNum(nisap.tl)} TL) aştığı için %${ratePercent} oranında zekât farzdır.`
        : `Net matrah (${formatNum(net)} TL), ${nisap.label} sınırının (${formatNum(nisap.tl)} TL) altında kaldığı için zekât gerekmez.`,
    );

    return {
      madhhab: 'hanefi',
      schoolName: cfg.name,
      arabicName: cfg.arabicName,
      founder: cfg.founder,
      goldNisapGrams: cfg.goldNisapGrams,
      silverNisapGrams: cfg.silverNisapGrams,
      appliedNisapLabel: nisap.label,
      appliedNisapTL: roundTL(nisap.tl),
      includedGoldTL: roundTL(includedGoldTL),
      excludedJewelryTL: 0,
      includedSilverTL: roundTL(includedSilverTL),
      includedCashTL: roundTL(cashTL),
      includedTradeTL: roundTL(tradeTL),
      includedReceivablesTL: roundTL(receivablesTL),
      grossZakatableTL: roundTL(gross),
      deductedDebtTL: roundTL(deductedDebt),
      ignoredDebtTL: roundTL(ignoredDebt),
      netZakatableTL: roundTL(net),
      isEligible,
      ratePercent,
      zekatDueTL,
      rulingSteps: steps,
      keyDifferenceNote:
        'Ziynet altını/gümüşü matraha girer; tüm zekât malları kıymetle birleşir; kul borçları düşülür; altın nisabı 80,18 gr (klasik gümüş nisabı 561,2 gr).',
      classicalSource: cfg.classicalSource,
    };
  };

  // =========================================================================
  // 2. ŞÂFİÎ MEZHEBİ (CEDÎD — MÜFTÂ BİH)
  // =========================================================================
  const buildSafii = (): SchoolZekatBreakdown => {
    const cfg = SCHOOL_CONFIG.safii;
    const goldNisapTL = cfg.goldNisapGrams * goldPrice;
    const silverNisapTL = cfg.silverNisapGrams * silverPrice;

    const excludedJewelryTL = jewGoldTL + jewSilverTL;
    const includedGoldTL = invGoldTL;
    const includedSilverTL = invSilverTL;
    const includedCashTL = cashTL;
    const includedTradeTL = tradeTL;
    const includedReceivablesTL = receivablesTL;

    const steps: string[] = [];
    if (excludedJewelryTL > 0) {
      steps.push(
        `Kullanılan mubah ziynet eşyaları (${formatNum(excludedJewelryTL)} TL) Şâfiî mezhebine göre zekâttan muaf tutuldu.`,
      );
    }

    // Şâfiî Damm rule: Gold & Silver CANNOT be combined with each other to reach nisap!
    // Cash + Trade + Receivables follow the selected monetary standard (gold or silver).
    const monetaryPoolTL = cashTL + tradeTL + receivablesTL;
    const onlyGoldAndSilver =
      monetaryPoolTL === 0 && includedGoldTL > 0 && includedSilverTL > 0;

    let appliedNisapLabel = '';
    let appliedNisapTL = 0;
    let effectiveEligibleBaseTL = 0;
    let isEligible = false;

    if (onlyGoldAndSilver) {
      // Evaluate Gold and Silver independently!
      const goldMeets = goldNisapTL > 0 && invGoldPureG >= cfg.goldNisapGrams;
      const silverMeets = silverNisapTL > 0 && invSilverG >= cfg.silverNisapGrams;
      if (goldMeets) effectiveEligibleBaseTL += includedGoldTL;
      if (silverMeets) effectiveEligibleBaseTL += includedSilverTL;
      isEligible = goldMeets || silverMeets;
      appliedNisapLabel = `Ayrı Cins Nisâbı (${cfg.goldNisapGrams} gr Altın / ${cfg.silverNisapGrams} gr Gümüş)`;
      appliedNisapTL = goldNisapTL;
      steps.push(
        'Şâfiî mezhebinde altın ile gümüş ayrı cinsler olduğundan birbirine eklenerek nisap tamamlanmaz; her biri kendi nisabına ayrı bakılır.',
      );
      if (!goldMeets && includedGoldTL > 0) {
        steps.push(
          `Yatırım altını (${formatNum(invGoldPureG)} gr) tek başına 85 gr nisabına ulaşmadı.`,
        );
      }
      if (!silverMeets && includedSilverTL > 0) {
        steps.push(
          `Yatırım gümüşü (${formatNum(invSilverG)} gr) tek başına 595 gr nisabına ulaşmadı.`,
        );
      }
    } else {
      const onlyGold = includedGoldTL > 0 && includedSilverTL === 0 && monetaryPoolTL === 0;
      const onlySilver = includedSilverTL > 0 && includedGoldTL === 0 && monetaryPoolTL === 0;
      const nisap = resolveNisap('safii', { hasOnlyGold: onlyGold, hasOnlySilver: onlySilver });
      appliedNisapLabel = nisap.label;
      appliedNisapTL = nisap.tl;

      // In Şâfiî: if monetary standard is Gold, gold + cash/trade/receivables combine, whereas separate silver is checked independently against 595g!
      if (raw.nisapCriterion === 'silver' && !onlyGold) {
        // Silver-based monetary pool
        const silverPool = includedSilverTL + monetaryPoolTL;
        const silverPoolMeets = silverNisapTL > 0 && silverPool >= silverNisapTL;
        const goldMeets = goldNisapTL > 0 && invGoldPureG >= cfg.goldNisapGrams;
        if (silverPoolMeets) effectiveEligibleBaseTL += silverPool;
        if (goldMeets) effectiveEligibleBaseTL += includedGoldTL;
        isEligible = silverPoolMeets || goldMeets;
        if (includedGoldTL > 0 && !goldMeets) {
          steps.push(
            `Şâfiî’de altın (${formatNum(invGoldPureG)} gr) gümüşle birleşmediği ve 85 gr’a ulaşmadığı için ayrı tutuldu.`,
          );
        }
      } else {
        // Gold-based monetary pool (standard)
        const goldPool = includedGoldTL + monetaryPoolTL;
        const goldPoolMeets = goldNisapTL > 0 && goldPool >= goldNisapTL;
        const silverMeets = silverNisapTL > 0 && invSilverG >= cfg.silverNisapGrams;
        if (goldPoolMeets) effectiveEligibleBaseTL += goldPool;
        if (silverMeets) effectiveEligibleBaseTL += includedSilverTL;
        isEligible = goldPoolMeets || silverMeets;
        if (includedSilverTL > 0 && !silverMeets && monetaryPoolTL > 0) {
          steps.push(
            `Şâfiî’de yatırım gümüşü (${formatNum(invSilverG)} gr) altın/nakit havuzuyla birleşmez; 595 gr’ın altında kaldığı için ayrı bırakıldı.`,
          );
        }
      }
    }

    const gross =
      includedGoldTL + includedSilverTL + includedCashTL + includedTradeTL + includedReceivablesTL;
    // Şâfiî (Cedîd): Debts DO NOT reduce zekât!
    const deductedDebt = 0;
    const ignoredDebt = shortDebtsTL + relDebtsTL;
    const net = isEligible ? effectiveEligibleBaseTL : gross;
    const zekatDueTL = isEligible ? roundTL(effectiveEligibleBaseTL * rateFactor) : 0;

    if (ignoredDebt > 0) {
      steps.push(
        `Şâfiî mezhebinin Cedîd (müftâ bih) görüşüne göre borçlar (${formatNum(ignoredDebt)} TL) eldeki malın zekâtını düşürmez; borç mahsubu yapılmadı.`,
      );
    }

    steps.push(
      isEligible
        ? `Nisaba ulaşan matrah (${formatNum(effectiveEligibleBaseTL)} TL) üzerinden %${ratePercent} zekât vaciptir.`
        : `Hiçbir müstakil zekât kalemi kendi nisabına (${formatNum(appliedNisapTL)} TL) ulaşmadığı için zekât gerekmez.`,
    );

    return {
      madhhab: 'safii',
      schoolName: cfg.name,
      arabicName: cfg.arabicName,
      founder: cfg.founder,
      goldNisapGrams: cfg.goldNisapGrams,
      silverNisapGrams: cfg.silverNisapGrams,
      appliedNisapLabel,
      appliedNisapTL: roundTL(appliedNisapTL),
      includedGoldTL: roundTL(includedGoldTL),
      excludedJewelryTL: roundTL(excludedJewelryTL),
      includedSilverTL: roundTL(includedSilverTL),
      includedCashTL: roundTL(includedCashTL),
      includedTradeTL: roundTL(includedTradeTL),
      includedReceivablesTL: roundTL(includedReceivablesTL),
      grossZakatableTL: roundTL(gross),
      deductedDebtTL: deductedDebt,
      ignoredDebtTL: roundTL(ignoredDebt),
      netZakatableTL: roundTL(net),
      isEligible,
      ratePercent,
      zekatDueTL,
      rulingSteps: steps,
      keyDifferenceNote:
        'Cedîd görüşte borç zekâtı düşürmez; mubah ziynet muaftır; altın ile gümüş nisap tamamlamak için birbirine eklenmez (85 gr altın / 595 gr gümüş).',
      classicalSource: cfg.classicalSource,
    };
  };

  // =========================================================================
  // 3. MÂLİKÎ MEZHEBİ
  // =========================================================================
  const buildMaliki = (): SchoolZekatBreakdown => {
    const cfg = SCHOOL_CONFIG.maliki;
    const excludedJewelryTL = jewGoldTL + jewSilverTL;
    const includedGoldTL = invGoldTL;
    const includedSilverTL = invSilverTL;
    const includedCashTL = cashTL;
    // Muhtekir (bekleten) tüccar: mal satılana dek yıllık zekât vermez, satınca 1 yıl verir
    const includedTradeTL = raw.traderStyle === 'mudir' ? tradeTL : 0;
    // Mâlikî: Müdir tüccarın ticârî alacakları yıllık matraha girer; muhtekir veya normal alacak tahsil edilince 1 yıl ödenir
    const includedReceivablesTL = raw.traderStyle === 'mudir' ? receivablesTL : 0;

    const gross =
      includedGoldTL + includedSilverTL + includedCashTL + includedTradeTL + includedReceivablesTL;

    // Mâlikî debt rule: Kul borcu (shortTermDebtsTL) is first offset against nonZakatableSurplusAssetsTL!
    // Only the remaining uncovered debt is deducted from bâtın (cash/gold/silver/trade) assets.
    const debtCoveredBySurplus = Math.min(shortDebtsTL, surplusAssetsTL);
    const deductibleDebt = Math.max(0, shortDebtsTL - debtCoveredBySurplus);
    const actualDeducted = Math.min(gross, deductibleDebt);
    const ignoredDebt = debtCoveredBySurplus + relDebtsTL;
    const net = Math.max(0, gross - deductibleDebt);

    const steps: string[] = [];
    if (excludedJewelryTL > 0) {
      steps.push(
        `Kullanılan mubah ziynet eşyaları (${formatNum(excludedJewelryTL)} TL) Mâlikî mezhebinde zekâttan muaftır.`,
      );
    }
    if (raw.traderStyle === 'muhtekir' && (tradeTL > 0 || receivablesTL > 0)) {
      steps.push(
        `Mâlikî mezhebinde bekleten tüccar (muhtekir) stoğu (${formatNum(tradeTL)} TL) ve tahsil edilmemiş alacak (${formatNum(receivablesTL)} TL) yıl sonunda değil, satış/tahsil gerçekleştiğinde tek bir yıl için zekâtlanır.`,
      );
    }
    if (shortDebtsTL > 0 && surplusAssetsTL > 0) {
      steps.push(
        `Mâlikî kuralı: ${formatNum(shortDebtsTL)} TL borcun ${formatNum(debtCoveredBySurplus)} TL’lik kısmı zekâta tabi olmayan ilave mülke (urûz-ı kınye) mahsup edildi; matrahtan yalnızca kalan ${formatNum(deductibleDebt)} TL düşüldü.`,
      );
    } else if (shortDebtsTL > 0) {
      steps.push(
        `Zekâta tabi olmayan fazlalık mülk bulunmadığından ${formatNum(shortDebtsTL)} TL borç bâtın mallardan düşüldü.`,
      );
    }

    // Mâlikî Damm (provisional cüz/oran combination for Gold + Silver!)
    const onlyGoldAndSilver =
      includedCashTL === 0 &&
      includedTradeTL === 0 &&
      includedReceivablesTL === 0 &&
      includedGoldTL > 0 &&
      includedSilverTL > 0;

    let appliedNisapLabel = '';
    let appliedNisapTL = 0;
    let isEligible = false;

    if (onlyGoldAndSilver) {
      // Mâlikî combines gold & silver by fraction (cüz) of their respective nisaps!
      const goldFraction = invGoldPureG / cfg.goldNisapGrams;
      const silverFraction = invSilverG / cfg.silverNisapGrams;
      const combinedRatio = goldFraction + silverFraction;
      const goldNisapTL = cfg.goldNisapGrams * goldPrice;
      // After debt deduction, scale eligibility proportionally
      const debtAdjustedRatio = gross > 0 ? combinedRatio * (net / gross) : 0;
      isEligible = debtAdjustedRatio >= 1;
      appliedNisapLabel = `Oran (Cüz) Birleştirmesi (${formatNum(goldFraction * 100)}% Altın + ${formatNum(silverFraction * 100)}% Gümüş)`;
      appliedNisapTL = goldNisapTL;
      steps.push(
        `Mâlikî’de altın ve gümüş cüz/oran üzerinden birleştirilir: %${formatNum(goldFraction * 100)} altın + %${formatNum(silverFraction * 100)} gümüş = %${formatNum(combinedRatio * 100)} nisap.`,
      );
    } else {
      const onlyGold =
        includedGoldTL > 0 &&
        includedSilverTL === 0 &&
        includedCashTL === 0 &&
        includedTradeTL === 0 &&
        includedReceivablesTL === 0;
      const onlySilver =
        includedSilverTL > 0 &&
        includedGoldTL === 0 &&
        includedCashTL === 0 &&
        includedTradeTL === 0 &&
        includedReceivablesTL === 0;
      const nisap = resolveNisap('maliki', { hasOnlyGold: onlyGold, hasOnlySilver: onlySilver });
      appliedNisapLabel = nisap.label;
      appliedNisapTL = nisap.tl;
      isEligible = nisap.tl > 0 && net >= nisap.tl;
    }

    const zekatDueTL = isEligible ? roundTL(net * rateFactor) : 0;
    steps.push(
      isEligible
        ? `Net matrah (${formatNum(net)} TL) nisabı aştığı için %${ratePercent} oranında zekât gerekir.`
        : `Net matrah (${formatNum(net)} TL) nisabın altında kaldığı için bu yıl zekât gerekmez.`,
    );

    return {
      madhhab: 'maliki',
      schoolName: cfg.name,
      arabicName: cfg.arabicName,
      founder: cfg.founder,
      goldNisapGrams: cfg.goldNisapGrams,
      silverNisapGrams: cfg.silverNisapGrams,
      appliedNisapLabel,
      appliedNisapTL: roundTL(appliedNisapTL),
      includedGoldTL: roundTL(includedGoldTL),
      excludedJewelryTL: roundTL(excludedJewelryTL),
      includedSilverTL: roundTL(includedSilverTL),
      includedCashTL: roundTL(includedCashTL),
      includedTradeTL: roundTL(includedTradeTL),
      includedReceivablesTL: roundTL(includedReceivablesTL),
      grossZakatableTL: roundTL(gross),
      deductedDebtTL: roundTL(actualDeducted),
      ignoredDebtTL: roundTL(ignoredDebt),
      netZakatableTL: roundTL(net),
      isEligible,
      ratePercent,
      zekatDueTL,
      rulingSteps: steps,
      keyDifferenceNote:
        'Mubah ziynet muaftır; borç önce zekâta tabi olmayan ilave mülklere mahsup edilir; altın–gümüş oranla birleşir; muhtekir tüccar satınca tek yıl öder.',
      classicalSource: cfg.classicalSource,
    };
  };

  // =========================================================================
  // 4. HANBELÎ MEZHEBİ
  // =========================================================================
  const buildHanbeli = (): SchoolZekatBreakdown => {
    const cfg = SCHOOL_CONFIG.hanbeli;
    const excludedJewelryTL = jewGoldTL + jewSilverTL;
    const includedGoldTL = invGoldTL;
    const includedSilverTL = invSilverTL;
    const includedCashTL = cashTL;
    const includedTradeTL = tradeTL;
    const includedReceivablesTL = receivablesTL;

    const gross =
      includedGoldTL + includedSilverTL + includedCashTL + includedTradeTL + includedReceivablesTL;
    // Hanbelî deducts BOTH kul borçları AND Allah hakları borçları (religiousDebtsTL)!
    const totalDeductibleDebts = shortDebtsTL + relDebtsTL;
    const deductedDebt = Math.min(gross, totalDeductibleDebts);
    const net = Math.max(0, gross - totalDeductibleDebts);

    const steps: string[] = [];
    if (excludedJewelryTL > 0) {
      steps.push(
        `Kullanılan mubah ziynet eşyaları (${formatNum(excludedJewelryTL)} TL) meşhur Hanbelî görüşüne göre zekâttan muaftır.`,
      );
    }
    if (shortDebtsTL > 0 || relDebtsTL > 0) {
      steps.push(
        `Hanbelî mezhebinde kul borçları (${formatNum(shortDebtsTL)} TL)${
          relDebtsTL > 0 ? ` ile birlikte Allah hakları borçları (${formatNum(relDebtsTL)} TL)` : ''
        } zekât matrahından tamamen düşülür.`,
      );
    }

    const onlyGoldAndSilver =
      includedCashTL === 0 &&
      includedTradeTL === 0 &&
      includedReceivablesTL === 0 &&
      includedGoldTL > 0 &&
      includedSilverTL > 0;

    let appliedNisapLabel = '';
    let appliedNisapTL = 0;
    let isEligible = false;

    if (onlyGoldAndSilver) {
      const goldFraction = invGoldPureG / cfg.goldNisapGrams;
      const silverFraction = invSilverG / cfg.silverNisapGrams;
      const combinedRatio = goldFraction + silverFraction;
      const debtAdjustedRatio = gross > 0 ? combinedRatio * (net / gross) : 0;
      const goldNisapTL = cfg.goldNisapGrams * goldPrice;
      const silverNisapTL = cfg.silverNisapGrams * silverPrice;
      // Hanbelî accepts combining gold and silver either by fraction or lowest value
      isEligible = debtAdjustedRatio >= 1 || (raw.nisapCriterion === 'silver' && silverNisapTL > 0 && net >= silverNisapTL);
      appliedNisapLabel = `Altın–Gümüş Birleştirmesi (${formatNum(goldFraction * 100)}% + ${formatNum(silverFraction * 100)}%)`;
      appliedNisapTL = raw.nisapCriterion === 'silver' ? silverNisapTL : goldNisapTL;
      steps.push(
        'Hanbelî mezhebinde altın ile gümüş aynı temel kıymet cinsinden sayıldığı için nisap tamamlamada birbirine eklenir.',
      );
    } else {
      const onlyGold =
        includedGoldTL > 0 &&
        includedSilverTL === 0 &&
        includedCashTL === 0 &&
        includedTradeTL === 0 &&
        includedReceivablesTL === 0;
      const onlySilver =
        includedSilverTL > 0 &&
        includedGoldTL === 0 &&
        includedCashTL === 0 &&
        includedTradeTL === 0 &&
        includedReceivablesTL === 0;
      const nisap = resolveNisap('hanbeli', { hasOnlyGold: onlyGold, hasOnlySilver: onlySilver });
      appliedNisapLabel = nisap.label;
      appliedNisapTL = nisap.tl;
      isEligible = nisap.tl > 0 && net >= nisap.tl;
    }

    const zekatDueTL = isEligible ? roundTL(net * rateFactor) : 0;
    steps.push(
      isEligible
        ? `Net matrah (${formatNum(net)} TL) nisap sınırını aştığı için %${ratePercent} oranında zekât vaciptir.`
        : `Net matrah (${formatNum(net)} TL) nisap sınırının altında kaldığı için zekât gerekmez.`,
    );

    return {
      madhhab: 'hanbeli',
      schoolName: cfg.name,
      arabicName: cfg.arabicName,
      founder: cfg.founder,
      goldNisapGrams: cfg.goldNisapGrams,
      silverNisapGrams: cfg.silverNisapGrams,
      appliedNisapLabel,
      appliedNisapTL: roundTL(appliedNisapTL),
      includedGoldTL: roundTL(includedGoldTL),
      excludedJewelryTL: roundTL(excludedJewelryTL),
      includedSilverTL: roundTL(includedSilverTL),
      includedCashTL: roundTL(includedCashTL),
      includedTradeTL: roundTL(includedTradeTL),
      includedReceivablesTL: roundTL(includedReceivablesTL),
      grossZakatableTL: roundTL(gross),
      deductedDebtTL: roundTL(deductedDebt),
      ignoredDebtTL: 0,
      netZakatableTL: roundTL(net),
      isEligible,
      ratePercent,
      zekatDueTL,
      rulingSteps: steps,
      keyDifferenceNote:
        'Mubah ziynet muaftır; hem kul borçları hem de Allah hakları borçları matrahtan düşülür; altın, gümüş ve ticaret malları birbirine eklenir (85 gr altın).',
      classicalSource: cfg.classicalSource,
    };
  };

  const hanefi = buildHanefi();
  const safii = buildSafii();
  const maliki = buildMaliki();
  const hanbeli = buildHanbeli();

  const allSchools = [hanefi, safii, maliki, hanbeli];
  const amounts = allSchools.map((s) => s.zekatDueTL);
  const minZekatTL = Math.min(...amounts);
  const maxZekatTL = Math.max(...amounts);

  const eligibleSchools = allSchools.filter((s) => s.isEligible);
  const hasSchoolDifference =
    maxZekatTL - minZekatTL >= 1 ||
    (eligibleSchools.length > 0 && eligibleSchools.length < 4);

  let differenceSummary: string;
  if (totalGrossAssetsTL === 0) {
    differenceSummary =
      'Hesaplama için altın, gümüş, nakit veya ticaret malı tutarlarından en az birini girin.';
  } else if (!hasSchoolDifference) {
    differenceSummary =
      eligibleSchools.length === 4
        ? 'Dört mezhep bu varlık profilinde hem zekât yükümlülüğünde hem de ödenecek zekât tutarında örtüşmektedir.'
        : 'Dört mezhebe göre de net zekât matrahı nisap sınırının altında kalmaktadır; zekât gerekmez.';
  } else {
    const reasons: string[] = [];
    if (jewGoldTL + jewSilverTL > 0) {
      reasons.push('ziynet eşyalarının zekâta tabi olup olmaması (Hanefî vs. Cumhur)');
    }
    if (shortDebtsTL > 0) {
      reasons.push('borçların matrahtan düşülmesi (Şâfiî Cedîd vs. diğer mezhepler)');
    }
    if (shortDebtsTL > 0 && surplusAssetsTL > 0) {
      reasons.push('Mâlikî’de borcun ilave mülke mahsubu');
    }
    if (relDebtsTL > 0) {
      reasons.push('Allah hakları borçlarının düşülmesi (Hanbelî farkı)');
    }
    if (raw.traderStyle === 'muhtekir' && (tradeTL > 0 || receivablesTL > 0)) {
      reasons.push('Mâlikî’de muhtekir tüccar ve alacakların tahsil şartı');
    }
    if (invGoldTL > 0 && invSilverTL > 0) {
      reasons.push('altın ve gümüşün nisap tamamlamada birleştirilmesi (Şâfiî damm farkı)');
    }
    if (reasons.length === 0) {
      reasons.push('altın/gümüş nisap gramajı farkı (Hanefî 80,18 gr vs. Cumhur 85 gr)');
    }
    differenceSummary = `Bu portföyde mezhepler arası fark ortaya çıkmaktadır (${formatNum(minZekatTL)} TL – ${formatNum(maxZekatTL)} TL aralığı). Temel etkenler: ${reasons.join('; ')}.`;
  }

  return {
    pureInvestmentGoldGrams: roundTL(invGoldPureG),
    pureJewelryGoldGrams: roundTL(jewGoldPureG),
    totalPureGoldGrams: roundTL(invGoldPureG + jewGoldPureG),
    totalSilverGrams: roundTL(invSilverG + jewSilverG),
    totalGrossAssetsTL,
    totalDebtsTL,
    ratePercent,
    schools: {
      hanefi,
      safii,
      maliki,
      hanbeli,
    },
    hasSchoolDifference,
    differenceSummary,
    minZekatTL,
    maxZekatTL,
  };
}
