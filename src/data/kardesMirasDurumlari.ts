import { EMPTY_HEIRS, type FeraizInput } from './feraizEngine';

export type SiblingCategoryId = 'oz-kardes' | 'baba-bir' | 'anne-bir';

export interface SiblingCaseState {
  step: string;
  title: string;
  shareLabel: string;
  condition: string;
  evidence: string;
  tryInput?: FeraizInput;
}

export interface SiblingHeirGuide {
  id: string;
  category: SiblingCategoryId;
  categoryLabel: string;
  title: string;
  arabicTitle: string;
  genderLabel: 'Erkek Kardeş' | 'Kız Kardeş' | 'Erkek & Kız Eşit';
  legalRole: string;
  summary: string;
  statesCountLabel: string;
  states: SiblingCaseState[];
  blockedBySummary: string;
}

export interface SiblingHacbMatrixRow {
  blocker: string;
  fullBrother: string;
  fullSister: string;
  paternalBrother: string;
  paternalSister: string;
  maternalSibling: string;
  note: string;
}

export interface SiblingSpecialDispute {
  id: string;
  code: string;
  title: string;
  arabicTitle: string;
  heirsSummary: string;
  hanefiRule: string;
  cumhurRule: string;
  classicalSource: string;
  linkedMeseleId?: string;
  tryHanefiInput: FeraizInput;
  tryCumhurInput: FeraizInput;
}

export const SIBLING_HEIR_GUIDES: SiblingHeirGuide[] = [
  {
    id: 'oz-erkek-kardes',
    category: 'oz-kardes',
    categoryLabel: 'Öz Kardeşler (Ana-Baba Bir · Şakîk)',
    title: 'Öz Erkek Kardeş',
    arabicTitle: 'الأخ الشقيق',
    genderLabel: 'Erkek Kardeş',
    legalRole: 'Asabe bi’n-Nefs · (Müştereke’de 1/3 Ortak)',
    summary:
      'Hem anne hem baba tarafından murisle birleşen erkek kardeştir. Sabit farz payı yoktur; şartlar oluştuğunda arta kalan terekeyi asabe olarak alır ve öz kız kardeşini de asabe bi’l-gayr yapar.',
    statesCountLabel: '3 Temel Durum',
    blockedBySummary:
      'Oğul, oğlun oğlu (ve aşağısı), baba ve (Hanefî mezhebine göre) sahih dede tarafından hacbedilir.',
    states: [
      {
        step: '01',
        title: 'Asabe bi’n-Nefs (Tek Başına veya Kardeşlerle)',
        shareLabel: 'Kalan Tereke (2:1)',
        condition:
          'Oğul, oğlun oğlu, baba ve (Hanefî’de) dede yoksa ashâbü’l-ferâiz paylarından arta kalanın tamamını alır. Yanında öz kız kardeş varsa erkeğe 2, kıza 1 oranıyla paylaşırlar.',
        evidence: 'Nisâ Sûresi, 4/176 (“Erkek kardeş kız kardeşe mirasçı olur; erkek ve kadın bir aradaysa erkeğe iki kadın payı vardır.”)',
        tryInput: {
          deceasedGender: 'male',
          madhhabRule: 'hanefi',
          estateAmount: 1200000,
          funeralCost: 0,
          debts: 0,
          bequest: 0,
          heirs: { ...EMPTY_HEIRS, mother: true, fullBrothers: 1, fullSisters: 2 },
        },
      },
      {
        step: '02',
        title: 'Hacb-ı Hırmân ve İstiğrâk (Pay Alamama)',
        shareLabel: '0 (Hacb / İstiğrâk)',
        condition:
          'Oğul, oğlun oğlu, baba (ve Hanefî’de dede) varsa tamamen düşer. Ayrıca sabit paylar terekeyi doldurduğunda (istiğrâk) bakiye kalmaz. İstisna: Şâfiî ve Mâlikî usûlünde Müştereke (Hımâriyye) meselesinde anne bir kardeşlerle 1/3’e 1:1 eşit ortak edilir.',
        evidence: 'Buhârî, Ferâiz, 5; Kâsânî, Bedâyiu’s-Sanâyi’, VII, 396',
        tryInput: {
          deceasedGender: 'female',
          madhhabRule: 'cumhur',
          estateAmount: 1200000,
          funeralCost: 0,
          debts: 0,
          bequest: 0,
          heirs: {
            ...EMPTY_HEIRS,
            hasSpouse: true,
            mother: true,
            maternalBrothers: 1,
            maternalSisters: 1,
            fullBrothers: 2,
          },
        },
      },
      {
        step: '03',
        title: 'Dede ile Birlikte Mukâseme (Cumhur Usûlü)',
        shareLabel: 'Dede Sonrası Bakiye',
        condition:
          'Baba yokken sahih dede ile bir aradaysa Hanefî (Ebû Hanîfe) usûlünde düşer; Şâfiî, Mâlikî ve Hanbelî (Zeyd b. Sâbit) usûlünde dede ile paylaşır (dedeye mukâseme, 1/3 veya 1/6’dan en iyisi verildikten sonra kalan öz kardeşe kalır).',
        evidence: 'Hz. Zeyd b. Sâbit ve Hz. Ebû Bekir içtihatları; İbn Kudâme, el-Muğnî, VI, 219',
        tryInput: {
          deceasedGender: 'male',
          madhhabRule: 'cumhur',
          estateAmount: 900000,
          funeralCost: 0,
          debts: 0,
          bequest: 0,
          heirs: { ...EMPTY_HEIRS, grandfather: true, fullBrothers: 2 },
        },
      },
    ],
  },
  {
    id: 'oz-kiz-kardes',
    category: 'oz-kardes',
    categoryLabel: 'Öz Kardeşler (Ana-Baba Bir · Şakîk)',
    title: 'Öz Kız Kardeş',
    arabicTitle: 'الأخت الشقيقة',
    genderLabel: 'Kız Kardeş',
    legalRole: 'Ashâbü’l-Ferâiz · Asabe bi’l-Gayr · Asabe mea’l-Gayr',
    summary:
      'Klasik ferâiz kitaplarında beş ayrı hâli bulunan (Ahvâlü’l-Uhti’ş-Şakîka) öz kız kardeş, şartlara göre sabit 1/2 veya 2/3 pay alabilir ya da iki farklı asabe türüne geçebilir.',
    statesCountLabel: '5 Klasik Hâl',
    blockedBySummary:
      'Oğul, oğlun oğlu, baba ve (Hanefî’de) sahih dede tarafından hacbedilir. Kız çocuk öz kız kardeşi hacbetmez, aksine asabe mea’l-gayr yapar.',
    states: [
      {
        step: '01',
        title: 'Tek Başına Sabit 1/2 (Nısf)',
        shareLabel: '1/2 (Farz)',
        condition:
          'Murisin çocuğu/torunu, babası, (Hanefî’de) dedesi ve öz erkek kardeşi yokken tek öz kız kardeş terekenin yarısını (1/2) alır.',
        evidence: 'Nisâ Sûresi, 4/176 (“Çocuğu olmayan kişinin bir kız kardeşi varsa bıraktığının yarısı onundur.”)',
        tryInput: {
          deceasedGender: 'female',
          madhhabRule: 'hanefi',
          estateAmount: 1000000,
          funeralCost: 0,
          debts: 0,
          bequest: 0,
          heirs: { ...EMPTY_HEIRS, hasSpouse: true, fullSisters: 1 },
        },
      },
      {
        step: '02',
        title: 'İki veya Daha Fazla İse 2/3 (Sülüseyn)',
        shareLabel: '2/3 (Farz)',
        condition:
          'Aynı şartlarla iki veya daha fazla öz kız kardeş terekenin üçte ikisini (2/3) aralarında eşit paylaşır (eş/anne ile birleşince Avl oluşabilir).',
        evidence: 'Nisâ Sûresi, 4/176 (“Eğer iki kız kardeş iseler, bıraktığının üçte ikisi onlarındır.”)',
        tryInput: {
          deceasedGender: 'female',
          madhhabRule: 'hanefi',
          estateAmount: 800000,
          funeralCost: 0,
          debts: 0,
          bequest: 0,
          heirs: { ...EMPTY_HEIRS, hasSpouse: true, mother: true, fullSisters: 2 },
        },
      },
      {
        step: '03',
        title: 'Öz Erkek Kardeşle Asabe bi’l-Gayr (1:2)',
        shareLabel: 'Kalan Payda 1:2',
        condition:
          'Yanında bir veya daha fazla öz erkek kardeş bulunursa sabit farz payından çıkar; kalan terekeyi öz erkek kardeşiyle erkeğe 2, kıza 1 oranıyla paylaşır.',
        evidence: 'Nisâ Sûresi, 4/176 (“Kardeşler erkekli kızlı iseler erkeğe iki dişinin payı kadar vardır.”)',
        tryInput: {
          deceasedGender: 'male',
          madhhabRule: 'hanefi',
          estateAmount: 900000,
          funeralCost: 0,
          debts: 0,
          bequest: 0,
          heirs: { ...EMPTY_HEIRS, hasSpouse: true, fullBrothers: 1, fullSisters: 1 },
        },
      },
      {
        step: '04',
        title: 'Kız Çocuk / Kız Torunla Asabe mea’l-Gayr',
        shareLabel: 'Kızlardan Kalan',
        condition:
          'Oğul, baba ve öz erkek kardeş yokken murisin kızı veya oğlunun kızı varsa, kız(lar) sabit 1/2 veya 2/3 payını aldıktan sonra arta kalanı öz kız kardeş asabe olarak alır ve öz erkek kardeş gücüyle baba bir kardeşleri hacbeder!',
        evidence: 'Buhârî, Ferâiz, 12 (Hz. Peygamber ve İbn Mes’ûd kazası: “Kız kardeşleri kızlarla birlikte asabe kılın.”)',
        tryInput: {
          deceasedGender: 'male',
          madhhabRule: 'hanefi',
          estateAmount: 1000000,
          funeralCost: 0,
          debts: 0,
          bequest: 0,
          heirs: { ...EMPTY_HEIRS, daughters: 1, fullSisters: 1, paternalBrothers: 1 },
        },
      },
      {
        step: '05',
        title: 'Hacb-ı Hırmân · Cumhur’da Mukâseme ve el-Ekderiyye',
        shareLabel: '0 · Mukâseme · 4/27',
        condition:
          'Oğul, oğlun oğlu, baba (ve Hanefî’de dede) varsa düşer. Cumhur’da dede ile mukâsemeye girer; Koca + Anne + Dede + Tek Öz Kız Kardeş birleşiminde istisnaî Ekderiyye kuralıyla 4/27 alır.',
        evidence: 'Secâvendî, es-Sirâciyye, s. 34; Nevevî, Ravdatü’t-Tâlibîn, VI, 42',
        tryInput: {
          deceasedGender: 'female',
          madhhabRule: 'cumhur',
          estateAmount: 2700000,
          funeralCost: 0,
          debts: 0,
          bequest: 0,
          heirs: { ...EMPTY_HEIRS, hasSpouse: true, mother: true, grandfather: true, fullSisters: 1 },
        },
      },
    ],
  },
  {
    id: 'baba-bir-erkek-kardes',
    category: 'baba-bir',
    categoryLabel: 'Baba Bir Kardeşler (Üvey Baba Bir · Li-Eb)',
    title: 'Baba Bir Erkek Kardeş',
    arabicTitle: 'الأخ لأب',
    genderLabel: 'Erkek Kardeş',
    legalRole: 'Asabe bi’n-Nefs · el-Ahü’l-Mübârek (Kutlu Kardeş)',
    summary:
      'Murisle yalnızca babası ortak olan erkek kardeştir. Öz erkek kardeş ve kız çocukla asabe olmuş öz kız kardeş bulunmadığında asabe sırasını devralır.',
    statesCountLabel: '3 Temel Durum',
    blockedBySummary:
      'Oğul, oğlun oğlu, baba, (Hanefî’de) dede, öz erkek kardeş ve kız çocukla asabe mea’l-gayr olan öz kız kardeş tarafından hacbedilir.',
    states: [
      {
        step: '01',
        title: 'Asabe bi’n-Nefs (Öz Erkek Kardeş Yokken)',
        shareLabel: 'Kalan Tereke (2:1)',
        condition:
          'Erkek fürû, baba, (Hanefî’de) dede, öz erkek kardeş ve asabe mea’l-gayr öz kız kardeş yoksa sabit paylardan arta kalanı alır; yanında baba bir kız kardeş varsa 2:1 paylaşırlar.',
        evidence: 'Nisâ Sûresi, 4/176 ve asabe tertibi icmâı',
        tryInput: {
          deceasedGender: 'male',
          madhhabRule: 'hanefi',
          estateAmount: 1200000,
          funeralCost: 0,
          debts: 0,
          bequest: 0,
          heirs: { ...EMPTY_HEIRS, fullSisters: 1, paternalBrothers: 1, paternalSisters: 1 },
        },
      },
      {
        step: '02',
        title: 'el-Ahü’l-Mübârek (Kutlu Kardeş Rolü)',
        shareLabel: '2+ Öz Kız Sonrası Bakiye',
        condition:
          'İki veya daha fazla öz kız kardeş 2/3’ü doldurduğunda baba bir kız kardeş normalde düşer; fakat yanında baba bir erkek kardeş bulunursa onu asabe bi’l-gayr yaparak kalan 1/3’ü (2:1 oranıyla) kurtarır.',
        evidence: 'Klasik ferâiz ıstılahı (el-Ahü’l-Mübârek); Merğînânî, el-Hidâye, IV, 520',
        tryInput: {
          deceasedGender: 'male',
          madhhabRule: 'hanefi',
          estateAmount: 900000,
          funeralCost: 0,
          debts: 0,
          bequest: 0,
          heirs: { ...EMPTY_HEIRS, fullSisters: 2, paternalBrothers: 1, paternalSisters: 1 },
        },
      },
      {
        step: '03',
        title: 'Hacb-ı Hırmân ve Cumhur’da el-Muâdde',
        shareLabel: '0 (Hacb / Muâdde)',
        condition:
          'Öz erkek kardeş veya kız çocukla asabe olmuş öz kız kardeş varsa tamamen düşer. Cumhur’da dede ve öz kız kardeşlerle birlikte bulunduğunda dedenin payını azaltmak için sayıma (el-Muâdde) katılır, ancak öz kız kardeş 1/2 tavanını aldıktan sonra bakiye kalırsa pay alır.',
        evidence: 'İbn Kudâme, el-Muğnî, VI, 224; Şirbînî, Muğni’l-Muhtâc, IV, 25',
        tryInput: {
          deceasedGender: 'male',
          madhhabRule: 'cumhur',
          estateAmount: 1000000,
          funeralCost: 0,
          debts: 0,
          bequest: 0,
          heirs: { ...EMPTY_HEIRS, grandfather: true, fullSisters: 1, paternalBrothers: 1 },
        },
      },
    ],
  },
  {
    id: 'baba-bir-kiz-kardes',
    category: 'baba-bir',
    categoryLabel: 'Baba Bir Kardeşler (Üvey Baba Bir · Li-Eb)',
    title: 'Baba Bir Kız Kardeş',
    arabicTitle: 'الأخت لأب',
    genderLabel: 'Kız Kardeş',
    legalRole: 'Ashâbü’l-Ferâiz · Tekmile 1/6 · Asabe bi’l-Gayr · Asabe mea’l-Gayr',
    summary:
      'Klasik ferâizde altı hâliyle (Ahvâlü’l-Uhti li-Eb) en zengin kurallara sahip kız kardeş türüdür; öz kız kardeşlere göre konumu oğlun kızının öz kıza göre konumu gibidir.',
    statesCountLabel: '6 Klasik Hâl',
    blockedBySummary:
      'Oğul, oğlun oğlu, baba, (Hanefî’de) dede, öz erkek kardeş, kızla asabe olan öz kız kardeş ve (baba bir erkek kardeş yokken) 2+ öz kız kardeş tarafından hacbedilir.',
    states: [
      {
        step: '01',
        title: 'Tek Başına 1/2 · İki ve Üzeri 2/3 (Öz Kardeş Yokken)',
        shareLabel: '1/2 veya 2/3',
        condition:
          'Hiç öz kardeş, çocuk/torun, baba, (Hanefî’de) dede ve baba bir erkek kardeş bulunmadığında tek başına 1/2, iki veya daha fazla ise 2/3 alır.',
        evidence: 'Nisâ Sûresi, 4/176 (Öz kardeş yokken baba bir kardeşler onun yerine geçer)',
        tryInput: {
          deceasedGender: 'male',
          madhhabRule: 'hanefi',
          estateAmount: 1000000,
          funeralCost: 0,
          debts: 0,
          bequest: 0,
          heirs: { ...EMPTY_HEIRS, hasSpouse: true, paternalSisters: 2 },
        },
      },
      {
        step: '02',
        title: 'Tekmile-i Sülüseyn (Tek Öz Kız Kardeşin Yanında 1/6)',
        shareLabel: '1/6 (Tekmile)',
        condition:
          'Yanında yalnızca 1 öz kız kardeş (1/2) varsa ve öz erkek kardeş, baba bir erkek kardeş, çocuk ve baba yoksa, kadın kardeş payını 2/3’e tamamlamak üzere 1/6 alır (1/2 + 1/6 = 2/3).',
        evidence: 'Sahâbe icmâı ve oğlun kızı kıyası (Buhârî, Ferâiz, 12)',
        tryInput: {
          deceasedGender: 'male',
          madhhabRule: 'hanefi',
          estateAmount: 1200000,
          funeralCost: 0,
          debts: 0,
          bequest: 0,
          heirs: { ...EMPTY_HEIRS, mother: true, fullSisters: 1, paternalSisters: 1 },
        },
      },
      {
        step: '03',
        title: 'Baba Bir Erkek Kardeşle Asabe bi’l-Gayr (1:2)',
        shareLabel: 'Kalan Payda 1:2',
        condition:
          'Yanında baba bir erkek kardeş bulunursa sabit paydan çıkıp onunla kalan terekeyi 1:2 oranıyla paylaşır. Bu durum, 2+ öz kız kardeş varken onu düşmekten kurtarır (el-Ahü’l-Mübârek); ancak sabit paylar terekeyi doldurmuşsa bakiye kalmaz (el-Ahü’l-Meş’ûm).',
        evidence: 'Nisâ Sûresi, 4/176; Secâvendî, es-Sirâciyye, s. 24',
        tryInput: {
          deceasedGender: 'male',
          madhhabRule: 'hanefi',
          estateAmount: 900000,
          funeralCost: 0,
          debts: 0,
          bequest: 0,
          heirs: { ...EMPTY_HEIRS, fullSisters: 2, paternalBrothers: 1, paternalSisters: 1 },
        },
      },
      {
        step: '04',
        title: 'Kız Çocuk / Kız Torunla Asabe mea’l-Gayr',
        shareLabel: 'Kızlardan Kalan',
        condition:
          'Öz kardeşler, baba, oğul ve baba bir erkek kardeş yokken murisin kızı (veya oğlunun kızı) varsa, kızların sabit payından arta kalanı asabe mea’l-gayr olarak alır.',
        evidence: 'Buhârî, Ferâiz, 12 (Öz kız kardeş bulunmadığında baba bir kız kardeş aynı hükme tabidir)',
        tryInput: {
          deceasedGender: 'male',
          madhhabRule: 'hanefi',
          estateAmount: 1000000,
          funeralCost: 0,
          debts: 0,
          bequest: 0,
          heirs: { ...EMPTY_HEIRS, daughters: 1, paternalSisters: 1 },
        },
      },
      {
        step: '05',
        title: '2+ Öz Kız Kardeş veya Öz Erkek Kardeşle Hacb',
        shareLabel: '0 (Hacb-ı Hırmân)',
        condition:
          'İki veya daha fazla öz kız kardeş 2/3’ü doldurduğunda (yanında baba bir erkek kardeş yoksa) düşer. Öz erkek kardeş, baba, oğul veya kızlarla asabe olmuş öz kız kardeş varsa yine düşer.',
        evidence: 'İcmâ; Kâsânî, Bedâyiu’s-Sanâyi’, VII, 397',
        tryInput: {
          deceasedGender: 'male',
          madhhabRule: 'hanefi',
          estateAmount: 1200000,
          funeralCost: 0,
          debts: 0,
          bequest: 0,
          heirs: { ...EMPTY_HEIRS, mother: true, fullSisters: 2, paternalSisters: 1 },
        },
      },
    ],
  },
  {
    id: 'anne-bir-kardesler',
    category: 'anne-bir',
    categoryLabel: 'Anne Bir Kardeşler (Kelâle · Li-Ümm)',
    title: 'Anne Bir Erkek ve Kız Kardeşler',
    arabicTitle: 'الإخوة والأخوات لأم',
    genderLabel: 'Erkek & Kız Eşit',
    legalRole: 'Yalnızca Ashâbü’l-Ferâiz · Erkek–Kadın Tam Eşit (1:1)',
    summary:
      'Kur’ân-ı Kerîm’in açık hükmüyle (Nisâ 4/12) İslam miras hukukunda erkek ve kız kardeşin 2:1 yerine 1:1 tamamen eşit pay aldığı istisnaî kardeş grubudur. Hiçbir zaman asabe olmazlar.',
    statesCountLabel: '3 Temel Hâl (1:1 Eşit)',
    blockedBySummary:
      'Kız çocuk ve kız torun dâhil TÜM fürû (altsoy) ile baba ve sahih dede tarafından ittifakla hacbedilirler. Buna karşılık öz erkek veya öz kız kardeşler anne bir kardeşleri hacbetmez!',
    states: [
      {
        step: '01',
        title: 'Tek Kişi İse 1/6 (Erkek veya Kız Fark Etmez)',
        shareLabel: '1/6 (Farz)',
        condition:
          'Murisin hiçbir çocuğu/torunu, babası ve sahih dedesi yokken, yalnız 1 anne bir erkek kardeş veya yalnız 1 anne bir kız kardeş varsa 1/6 alır.',
        evidence: 'Nisâ Sûresi, 4/12 (“...bir erkek veya kız kardeşi varsa her birine altıda bir düşer.”)',
        tryInput: {
          deceasedGender: 'female',
          madhhabRule: 'hanefi',
          estateAmount: 1200000,
          funeralCost: 0,
          debts: 0,
          bequest: 0,
          heirs: { ...EMPTY_HEIRS, hasSpouse: true, maternalBrothers: 1, fullBrothers: 1 },
        },
      },
      {
        step: '02',
        title: 'İki veya Daha Fazla İse 1/3 (1:1 Tam Eşitlik)',
        shareLabel: '1/3 (Erkek = Kız)',
        condition:
          'İki veya daha fazla anne bir kardeş (erkek-kız karışık olabilir) bulunduğunda 1/3 hissesini aralarında erkek ve kadın tamamen eşit (1:1) bölüşürler. Öz kardeşler mevcut olsa bile anne bir kardeşler bu 1/3 haklarını korurlar.',
        evidence: 'Nisâ Sûresi, 4/12 (“Eğer bundan daha fazla iseler üçte birde ortaktırlar.”)',
        tryInput: {
          deceasedGender: 'male',
          madhhabRule: 'hanefi',
          estateAmount: 1200000,
          funeralCost: 0,
          debts: 0,
          bequest: 0,
          heirs: {
            ...EMPTY_HEIRS,
            hasSpouse: true,
            maternalBrothers: 1,
            maternalSisters: 2,
            fullBrothers: 1,
          },
        },
      },
      {
        step: '03',
        title: 'Kız Çocuk Dâhil Tüm Fürû ve Dede ile Hacb',
        shareLabel: '0 (Hacb-ı Hırmân)',
        condition:
          'Öz ve baba bir kardeşlerin aksine, murisin tek bir kızı veya oğlunun kızı bile bulunsa anne bir kardeşler tamamen düşer; sahih dede de Cumhur dâhil dört mezhep ittifakıyla anne bir kardeşleri hacbeder.',
        evidence: 'Nisâ Sûresi, 4/12 (“kelâle” şartı) ve dört mezhep icmâı',
        tryInput: {
          deceasedGender: 'male',
          madhhabRule: 'hanefi',
          estateAmount: 1000000,
          funeralCost: 0,
          debts: 0,
          bequest: 0,
          heirs: { ...EMPTY_HEIRS, daughters: 1, maternalBrothers: 1, maternalSisters: 1 },
        },
      },
    ],
  },
];

export const SIBLING_HACB_MATRIX: SiblingHacbMatrixRow[] = [
  {
    blocker: 'Oğul / Oğlun Oğlu',
    fullBrother: 'Düşer (Hacb)',
    fullSister: 'Düşer (Hacb)',
    paternalBrother: 'Düşer (Hacb)',
    paternalSister: 'Düşer (Hacb)',
    maternalSibling: 'Düşer (Hacb)',
    note: 'Erkek fürû bütün kardeş türlerini dört mezhep ittifakıyla hacbeder.',
  },
  {
    blocker: 'Kız Çocuk / Oğlun Kızı',
    fullBrother: 'Düşmez (Asabe)',
    fullSister: 'Asabe mea’l-Gayr',
    paternalBrother: 'Düşmez (Asabe)',
    paternalSister: 'Asabe mea’l-Gayr',
    maternalSibling: 'Düşer (Hacb)',
    note: 'Kız fürû yalnızca anne bir kardeşleri hacbeder; öz/baba bir kız kardeşleri asabe mea’l-gayr yapar.',
  },
  {
    blocker: 'Baba (Eb)',
    fullBrother: 'Düşer (Hacb)',
    fullSister: 'Düşer (Hacb)',
    paternalBrother: 'Düşer (Hacb)',
    paternalSister: 'Düşer (Hacb)',
    maternalSibling: 'Düşer (Hacb)',
    note: 'Baba tüm kardeşleri hacbeder; ancak 2+ kardeş mevcutsa babanın yanında bile anneyi 1/3’ten 1/6’ya düşürürler.',
  },
  {
    blocker: 'Sahih Dede',
    fullBrother: 'Hanefî: Düşer · Cumhur: Mukâseme',
    fullSister: 'Hanefî: Düşer · Cumhur: Mukâseme',
    paternalBrother: 'Hanefî: Düşer · Cumhur: Mukâseme',
    paternalSister: 'Hanefî: Düşer · Cumhur: Mukâseme',
    maternalSibling: 'Düşer (İttifakla)',
    note: 'Sahih dede anne bir kardeşleri ittifakla hacbeder; öz ve baba bir kardeşlerde Hanefî vs. Cumhur ayrışır.',
  },
  {
    blocker: 'Öz Erkek Kardeş',
    fullBrother: 'Ortak (Asabe)',
    fullSister: 'Asabe bi’l-Gayr (1:2)',
    paternalBrother: 'Düşer (Hacb)',
    paternalSister: 'Düşer (Hacb)',
    maternalSibling: 'Düşmez (Farzını Alır)',
    note: 'Öz erkek kardeş baba bir kardeşleri hacbeder, fakat anne bir kardeşlere dokunamaz.',
  },
  {
    blocker: 'Öz Kız Kardeş (Kızla Asabe)',
    fullBrother: '—',
    fullSister: 'Ortak (Asabe)',
    paternalBrother: 'Düşer (Hacb)',
    paternalSister: 'Düşer (Hacb)',
    maternalSibling: 'Kız Çocuk Sebebiyle Düşer',
    note: 'Kız çocukla asabe mea’l-gayr olan öz kız kardeş, öz erkek kardeş gücüne ulaşıp baba bir kardeşleri düşürür.',
  },
  {
    blocker: '2+ Öz Kız Kardeş (Farz 2/3)',
    fullBrother: '—',
    fullSister: '2/3 Ortak',
    paternalBrother: 'Düşmez (Kalan Asabe)',
    paternalSister: 'Düşer (Baba bir erkek yoksa)',
    maternalSibling: 'Düşmez (Farzını Alır)',
    note: 'Yanında baba bir erkek kardeş (el-Ahü’l-Mübârek) bulunursa baba bir kız kardeş düşmeyip kalanı 1:2 paylaşır.',
  },
];

export const SIBLING_SPECIAL_DISPUTES: SiblingSpecialDispute[] = [
  {
    id: 'dispute-musterake',
    code: 'KRD-01',
    title: 'el-Müştereke (el-Hımâriyye / el-Haceriyye) Meselesi',
    arabicTitle: 'المسألة المشتركة (الحمارية)',
    heirsSummary: 'Koca (1/2) + Anne veya Nine (1/6) + 2+ Anne Bir Kardeş (1/3) + Öz Erkek Kardeş(ler)',
    hanefiRule:
      'Hanefî ve Hanbelî usûlünde sabit paylar terekeyi tamamen doldurduğu (1/2 + 1/6 + 1/3 = 1) için öz erkek kardeşler asabe olarak 0 alır (istiğrâk).',
    cumhurRule:
      'Şâfiî ve Mâlikî usûlünde (Hz. Ömer’in ikinci kazası) öz kardeşler de aynı anneyi paylaştıklarından anne bir kardeşlerle 1/3’e erkek–kadın eşit (1:1) ortak edilir.',
    classicalSource: 'İbn Rüşd, Bidâyetü’l-Müctehid, II, 348; Serahsî, el-Mebsût, XXIX, 152',
    linkedMeseleId: 'musereke-himariyye-meselesi',
    tryHanefiInput: {
      deceasedGender: 'female',
      madhhabRule: 'hanefi',
      estateAmount: 1200000,
      funeralCost: 0,
      debts: 0,
      bequest: 0,
      heirs: {
        ...EMPTY_HEIRS,
        hasSpouse: true,
        mother: true,
        maternalBrothers: 1,
        maternalSisters: 1,
        fullBrothers: 2,
      },
    },
    tryCumhurInput: {
      deceasedGender: 'female',
      madhhabRule: 'cumhur',
      estateAmount: 1200000,
      funeralCost: 0,
      debts: 0,
      bequest: 0,
      heirs: {
        ...EMPTY_HEIRS,
        hasSpouse: true,
        mother: true,
        maternalBrothers: 1,
        maternalSisters: 1,
        fullBrothers: 2,
      },
    },
  },
  {
    id: 'dispute-ekderiyye',
    code: 'KRD-02',
    title: 'el-Ekderiyye Meselesi (27 Paydalı İstisna)',
    arabicTitle: 'المسألة الأكدرية',
    heirsSummary: 'Koca (1/2) + Anne (1/3) + Sahih Dede + 1 Öz (veya Baba Bir) Kız Kardeş',
    hanefiRule:
      'Hanefî usûlünde dede baba hükmünde olduğundan kız kardeşi tamamen hacbeder: Koca 1/2, Anne 1/3, Dede 1/6, Kız Kardeş 0.',
    cumhurRule:
      'Şâfiî, Mâlikî ve Hanbelî (Zeyd b. Sâbit) usûlünde kız kardeşe 1/2 farz verilerek Avl (6 → 9) yapılır; sonra Dede (1/9) + Kız Kardeş (3/9) = 4/9 toplanıp 2:1 bölüşülür: Koca 9/27, Anne 6/27, Dede 8/27, Kız Kardeş 4/27.',
    classicalSource: 'Nevevî, Ravdatü’t-Tâlibîn, VI, 42; İbn Kudâme, el-Muğnî, VI, 232',
    linkedMeseleId: 'ekderiyye-meselesi',
    tryHanefiInput: {
      deceasedGender: 'female',
      madhhabRule: 'hanefi',
      estateAmount: 2700000,
      funeralCost: 0,
      debts: 0,
      bequest: 0,
      heirs: { ...EMPTY_HEIRS, hasSpouse: true, mother: true, grandfather: true, fullSisters: 1 },
    },
    tryCumhurInput: {
      deceasedGender: 'female',
      madhhabRule: 'cumhur',
      estateAmount: 2700000,
      funeralCost: 0,
      debts: 0,
      bequest: 0,
      heirs: { ...EMPTY_HEIRS, hasSpouse: true, mother: true, grandfather: true, fullSisters: 1 },
    },
  },
  {
    id: 'dispute-dede-kardesler',
    code: 'KRD-03',
    title: 'Dede ile Öz / Baba Bir Kardeşler ve el-Muâdde',
    arabicTitle: 'الجد مع الإخوة ومسألة المعادة',
    heirsSummary: 'Sahih Dede + Öz Kardeşler (+ varsa Baba Bir Kardeşler)',
    hanefiRule:
      'İmâm-ı A’zam Ebû Hanîfe (ve Hz. Ebû Bekir) usûlünde sahih dede tıpkı baba gibi öz ve baba bir kardeşlerin tamamını hacbeder.',
    cumhurRule:
      'Şâfiî, Mâlikî, Hanbelî ve İmâmeyn (Ebû Yûsuf & Muhammed) usûlünde dede kardeşleri hacbetmez; mukâseme, 1/3 veya 1/6’dan en iyisini alır. Öz ve baba bir kardeşler birlikteyse el-Muâdde (sayım) uygulanır.',
    classicalSource: 'Secâvendî, es-Sirâciyye, s. 31–34; İbn Rüşd, Bidâyetü’l-Müctehid, II, 344',
    linkedMeseleId: 'dede-ile-birlikte-kardeslerin-mirasciligi',
    tryHanefiInput: {
      deceasedGender: 'male',
      madhhabRule: 'hanefi',
      estateAmount: 1000000,
      funeralCost: 0,
      debts: 0,
      bequest: 0,
      heirs: { ...EMPTY_HEIRS, grandfather: true, fullSisters: 1, paternalBrothers: 1 },
    },
    tryCumhurInput: {
      deceasedGender: 'male',
      madhhabRule: 'cumhur',
      estateAmount: 1000000,
      funeralCost: 0,
      debts: 0,
      bequest: 0,
      heirs: { ...EMPTY_HEIRS, grandfather: true, fullSisters: 1, paternalBrothers: 1 },
    },
  },
  {
    id: 'dispute-anne-hacb-noksan',
    code: 'KRD-04',
    title: 'Kardeşlerin Annenin Payını 1/3’ten 1/6’ya Düşürmesi (Hacb-ı Noksan)',
    arabicTitle: 'حجب الأم من الثلث إلى السدس بالإخوة',
    heirsSummary: 'Anne + Baba + 2 veya Daha Fazla Kardeş (Öz, Baba Bir veya Anne Bir)',
    hanefiRule:
      'Dört mezhep ittifakıyla 2 veya daha fazla kardeş (baba sebebiyle kendileri hiç miras alamasalar bile!) annenin payını 1/3’ten 1/6’ya indirir; kalan 5/6 babaya gider.',
    cumhurRule:
      'Şâfiî, Mâlikî ve Hanbelî de aynı görüştedir (Nisâ 4/11: “kardeşleri varsa”). Yalnızca Hz. İbn Abbâs çoğulun en az 3 kardeş gerektirdiğini savunmuştur.',
    classicalSource: 'Nisâ Sûresi, 4/11; İbn Kudâme, el-Muğnî, VI, 174',
    tryHanefiInput: {
      deceasedGender: 'male',
      madhhabRule: 'hanefi',
      estateAmount: 1200000,
      funeralCost: 0,
      debts: 0,
      bequest: 0,
      heirs: { ...EMPTY_HEIRS, mother: true, father: true, fullBrothers: 1, fullSisters: 1 },
    },
    tryCumhurInput: {
      deceasedGender: 'male',
      madhhabRule: 'cumhur',
      estateAmount: 1200000,
      funeralCost: 0,
      debts: 0,
      bequest: 0,
      heirs: { ...EMPTY_HEIRS, mother: true, father: true, fullBrothers: 1, fullSisters: 1 },
    },
  },
];
