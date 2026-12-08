import {
  buildMusannefShamelaSearchUrl,
  MUSANNEF_SHAMELA_BOOK_ID,
  MUSANNEF_SHAMELA_BOOK_URL,
} from './shamelaCitations';
import type { FiqhDomain, SahabeDebate, SahabeOpinion } from '../types/fiqh';

export interface MusannefEditionMeta {
  titleTr: string;
  titleAr: string;
  author: string;
  editor: string;
  publisherAndYear: string;
  volumes: string;
  approxNarrationCount: string;
  shamelaBookId: string;
  shamelaBookUrl: string;
  methodologyNote: string;
}

export const MUSANNEF_EDITION_META: MusannefEditionMeta = {
  titleTr: 'el-Kitâbü’l-Musannef fi’l-Ehâdîs ve’l-Âsâr (Musannef İbn Ebî Şeybe)',
  titleAr: 'الكتاب المصنف في الأحاديث والآثار',
  author: 'Ebû Bekir Abdullah b. Muhammed b. Ebî Şeybe el-Kûfî (v. 235/849)',
  editor: 'Kemâl Yûsuf el-Hût (ayrıca Şesrî ve Muhammed Avvâme tahkikleri mevcuttur)',
  publisherAndYear: 'Mektebetü’r-Rüşd (Riyad) / Dârü’t-Tâc (Beyrut), 1409/1989',
  volumes: '7 Cilt',
  approxNarrationCount: '37.943 rivâyet (merfû, mevkûf sahâbe kavli ve maktû tâbiûn fetvası)',
  shamelaBookId: MUSANNEF_SHAMELA_BOOK_ID,
  shamelaBookUrl: MUSANNEF_SHAMELA_BOOK_URL,
  methodologyNote:
    'İbn Ebî Şeybe, klasik fıkıh mezhepleri teşekkül ederken sahâbe ve tâbiûn kavillerini doğrudan isnadlarıyla konu bablarına ayırmıştır. Birçok meselede “Bunu câiz görenler” ve “Bunu kerih görenler” şeklinde karşılaştırmalı bablar açması, eseri sahâbe ihtilafları ve kavl-i sahâbî araştırmalarının ana müracaat kaynağı kılar.',
};

export type MusannefKitabId =
  | 'taharat'
  | 'salavat'
  | 'zekat'
  | 'siyam'
  | 'menasik'
  | 'nikah'
  | 'talak'
  | 'buyu-akdiye'
  | 'hudud-diyat'
  | 'feraiz';

export interface MusannefKitabGuide {
  id: MusannefKitabId;
  kitabTr: string;
  kitabAr: string;
  volumeHint: string;
  domain: FiqhDomain;
  highlightTopics: string;
  shamelaSearchUrl: string;
}

export const MUSANNEF_FIQH_BOOKS: MusannefKitabGuide[] = [
  {
    id: 'taharat',
    kitabTr: 'Kitâbü’t-Tahârât',
    kitabAr: 'كتاب الطهارات',
    volumeHint: 'C. I',
    domain: 'İbadet',
    highlightTopics: 'Abdest, mestler üzerine mesh, teyemmüm, sular ve necasetten temizlenme âsârı',
    shamelaSearchUrl: buildMusannefShamelaSearchUrl('كتاب الطهارات'),
  },
  {
    id: 'salavat',
    kitabTr: 'Kitâbü’s-Salavât',
    kitabAr: 'كتاب الصلوات',
    volumeHint: 'C. I–II',
    domain: 'İbadet',
    highlightTopics: 'Ref‘-i yedeyn, seferde kasr ve cem‘, teravih, vitir, mesbûk ve cenaze namazı',
    shamelaSearchUrl: buildMusannefShamelaSearchUrl('كتاب الصلوات'),
  },
  {
    id: 'zekat',
    kitabTr: 'Kitâbü’z-Zekât',
    kitabAr: 'كتاب الزكاة',
    volumeHint: 'C. II',
    domain: 'Muamelat',
    highlightTopics: 'Ziynet eşyası zekâtı, yetim malında zekât, kıymet/nakit ödemesi, ziraî öşür ve fitre',
    shamelaSearchUrl: buildMusannefShamelaSearchUrl('كتاب الزكاة'),
  },
  {
    id: 'siyam',
    kitabTr: 'Kitâbü’s-Sıyâm',
    kitabAr: 'كتاب الصيام',
    volumeHint: 'C. II',
    domain: 'İbadet',
    highlightTopics: 'İmsaka cünüp giren oruçlu, kaza-keffaret, fidye ve seferde oruç rivayetleri',
    shamelaSearchUrl: buildMusannefShamelaSearchUrl('كتاب الصيام'),
  },
  {
    id: 'menasik',
    kitabTr: 'Kitâbü’l-Menâsik',
    kitabAr: 'كتاب المناسك',
    volumeHint: 'C. III',
    domain: 'İbadet',
    highlightTopics: 'Temettu‘ haccı, ihram yasakları, Mina’da namazın itmâmı ve tavaf hükümleri',
    shamelaSearchUrl: buildMusannefShamelaSearchUrl('كتاب المناسك'),
  },
  {
    id: 'nikah',
    kitabTr: 'Kitâbü’n-Nikâh',
    kitabAr: 'كتاب النكاح',
    volumeHint: 'C. III',
    domain: 'Aile Hukuku',
    highlightTopics: 'Velî şartı, mehir (mefvûda/Berve‘ bint Vâşık), süt akrabalığı (radâ‘) ve nafaka',
    shamelaSearchUrl: buildMusannefShamelaSearchUrl('كتاب النكاح'),
  },
  {
    id: 'talak',
    kitabTr: 'Kitâbü’t-Talâk',
    kitabAr: 'كتاب الطلاق',
    volumeHint: 'C. IV',
    domain: 'Aile Hukuku',
    highlightTopics: 'Tek mecliste üç talâk, hul‘, îlâ, kurû‘ iddeti, hamile iddeti ve Fâtıma bint Kays münazarası',
    shamelaSearchUrl: buildMusannefShamelaSearchUrl('كتاب الطلاق'),
  },
  {
    id: 'buyu-akdiye',
    kitabTr: 'Kitâbü’l-Büyû‘ ve’l-Akdiye',
    kitabAr: 'كتاب البيوع والأقضية',
    volumeHint: 'C. IV',
    domain: 'Muamelat',
    highlightTopics: 'Hıyârü’l-meclis, îne satışı, sarf, şuf‘a, lukata/dâlletü’l-ibil, vakıf ve kazâ âdâbı',
    shamelaSearchUrl: buildMusannefShamelaSearchUrl('كتاب البيوع والأقضية'),
  },
  {
    id: 'hudud-diyat',
    kitabTr: 'Kitâbü’l-Hudûd ve’d-Diyât',
    kitabAr: 'كتاب الحدود والديات',
    volumeHint: 'C. V',
    domain: 'Usûl & Metodoloji',
    highlightTopics: 'Şüpheyle hadlerin düşmesi, kıtlıkta hırsızlık haddi, içki haddi (40/80) ve tazmin',
    shamelaSearchUrl: buildMusannefShamelaSearchUrl('كتاب الحدود'),
  },
  {
    id: 'feraiz',
    kitabTr: 'Kitâbü’l-Ferâiz',
    kitabAr: 'كتاب الفرائض',
    volumeHint: 'C. VI',
    domain: 'Miras Hukuku',
    highlightTopics: 'Dede-kardeşler, Avl, Ömeriyyeteyn, Müşereke, Redd, Zevü’l-erhâm ve talâk-ı fâr mirası',
    shamelaSearchUrl: buildMusannefShamelaSearchUrl('كتاب الفرائض'),
  },
];

export interface MusannefAtharRecord {
  id: string;
  code: string;
  sahabeId: string;
  sahabeName: string;
  kitabId: MusannefKitabId;
  kitabTr: string;
  kitabAr: string;
  babTr: string;
  babAr: string;
  volumeRef: string;
  isnadSummary: string;
  arabicText: string;
  turkishTranslation: string;
  fiqhSignificance: string;
  linkedOpinionId?: string;
  linkedDebateCode?: string;
  shamelaSearchQuery: string;
}

/**
 * Curated selection of 24 foundational Sahâbe mevkûf narrations (âsâr) from
 * Ibn Abi Shaybah's al-Musannaf (thk. Kemâl Yûsuf el-Hût, Shamela.ws #9944).
 */
export const MUSANNEF_ASAR_SECKISI: MusannefAtharRecord[] = [
  {
    id: 'msn-01',
    code: 'MSN-01',
    sahabeId: 'hz-omer',
    sahabeName: 'Hz. Ömer b. el-Hattâb',
    kitabId: 'hudud-diyat',
    kitabTr: 'Kitâbü’l-Hudûd',
    kitabAr: 'كتاب الحدود',
    babTr: 'Kıtlık ve Zaruret Yılında Hırsızlık Haddinin Uygulanmaması',
    babAr: 'في الرجل يسرق في المجاعة',
    volumeRef: 'C. V, Kitâbü’l-Hudûd (thk. el-Hût)',
    isnadSummary: 'İbn Ebî Şeybe ← Vekî‘ ← Süfyân ← Hişâm b. Urve ← Yahya b. Abdirrahman b. Hâtıb ← Hz. Ömer',
    arabicText: 'لَا قَطْعَ فِي عِذْقٍ وَلَا فِي عَامِ سَنَةٍ.',
    turkishTranslation: '“Hurma salkımında (dalından yenende) ve kıtlık/kuraklık yılında el kesme cezası uygulanmaz.”',
    fiqhSignificance:
      'Hz. Ömer’in zaruret ve şüphe hâllerinde had cezasını askıya alan makâsıd içtihadının İbn Ebî Şeybe’deki en temel isnadlı naklidir.',
    linkedOpinionId: 'shb-omer-4',
    shamelaSearchQuery: 'لا قطع في عذق ولا في عام سنة',
  },
  {
    id: 'msn-02',
    code: 'MSN-02',
    sahabeId: 'hz-omer',
    sahabeName: 'Hz. Ömer b. el-Hattâb',
    kitabId: 'talak',
    kitabTr: 'Kitâbü’t-Talâk',
    kitabAr: 'كتاب الطلاق',
    babTr: 'Üç Talâkı Bir Defada Söyleyen Kimsenin Hükmü',
    babAr: 'في الرجل يطلق امرأته ثلاثاً في مجلس واحد',
    volumeRef: 'C. IV, Kitâbü’t-Talâk (thk. el-Hût)',
    isnadSummary: 'İbn Ebî Şeybe ← Abdülalâ ← Ma‘mer ← ez-Zührî ← Ebû Seleme ← Hz. Ömer',
    arabicText: 'إِنَّ النَّاسَ قَدِ اسْتَعْجَلُوا فِي أَمْرٍ قَدْ كَانَتْ لَهُمْ فِيهِ أَنَاةٌ، فَلَوْ أَمْضَيْنَاهُ عَلَيْهِمْ، فَأَمْضَاهُ عَلَيْهِمْ.',
    turkishTranslation:
      '“İnsanlar kendilerine teenni ve düşünme süresi tanınmış bir konuda acele etmeye başladılar; bunu aleyhlerine infaz etsek yeridir” dedi ve tek meclisteki üç talâkı üç olarak geçerli saydı.',
    fiqhSignificance:
      'İbn Ebî Şeybe bu babda Hz. Ömer, Hz. Osman, İbn Mes‘ûd ve İbn Ömer’in infaz yönündeki rivayetlerini İbn Abbâs’ın tek talâk rivayetiyle mukayeseli biçimde aktarır.',
    linkedOpinionId: 'shb-omer-2',
    linkedDebateCode: 'İHT-03',
    shamelaSearchQuery: 'في الرجل يطلق امرأته ثلاثا',
  },
  {
    id: 'msn-03',
    code: 'MSN-03',
    sahabeId: 'hz-omer',
    sahabeName: 'Hz. Ömer b. el-Hattâb',
    kitabId: 'feraiz',
    kitabTr: 'Kitâbü’l-Ferâiz',
    kitabAr: 'كتاب الفرائض',
    babTr: 'Müşereke (Himâriyye) Meselesinde Hz. Ömer’in İkinci Kararı',
    babAr: 'في المسألة المشتركة (الحمارية)',
    volumeRef: 'C. VI, Kitâbü’l-Ferâiz (thk. el-Hût)',
    isnadSummary: 'İbn Ebî Şeybe ← Ebû Muâviye ← el-A‘meş ← İbrâhîm ← Şüreyh ve Medîne âsârı ← Hz. Ömer',
    arabicText: 'تِلْكَ عَلَى مَا قَضَيْنَا، وَهَذِهِ عَلَى مَا نَقْضِي.',
    turkishTranslation: '“Önceki hüküm o günkü içtihadımıza göreydi; bu ise bugünkü içtihadımızdır (öz kardeşler anne bir kardeşlerle 1/3’te ortaktır).”',
    fiqhSignificance:
      'Hem Müşereke meselesinin hem de “içtihatla içtihadın geriye dönük bozulmayacağı” (Mecelle md. 16) küllî kaidesinin en meşhur sahâbe delilidir.',
    linkedDebateCode: 'İHT-07',
    shamelaSearchQuery: 'تلك على ما قضينا وهذه على ما نقضي',
  },
  {
    id: 'msn-04',
    code: 'MSN-04',
    sahabeId: 'hz-omer',
    sahabeName: 'Hz. Ömer b. el-Hattâb',
    kitabId: 'hudud-diyat',
    kitabTr: 'Kitâbü’l-Hudûd',
    kitabAr: 'كتاب الحدود',
    babTr: 'İçki İçme Haddinin Seksen Değneğe Çıkarılması Şûrâsı',
    babAr: 'ما قالوا في حد الخمر أربعين أو ثمانين',
    volumeRef: 'C. V, Kitâbü’l-Hudûd (thk. el-Hût)',
    isnadSummary: 'İbn Ebî Şeybe ← Hüşeym ← Husayn ← es-Sâib b. Yezîd ← Hz. Ömer ve Hz. Ali istişaresi',
    arabicText: 'إِذَا سَكِرَ هَذَى، وَإِذَا هَذَى افْتَرَى، وَحَدُّ الْمُفْتَرِي ثَمَانُونَ.',
    turkishTranslation: 'Hz. Ali’nin “Kişi sarhoş olunca hezeyan eder, hezeyan edince iftira atar; iftira haddi ise seksendir” kıyası üzerine Hz. Ömer içki haddini seksen değnek olarak uyguladı.',
    fiqhSignificance:
      'Sahâbe şûrâsında kıyas ve sedd-i zerâi işletilerek ceza miktarında icmâ-i sükûtî oluşturulmasının klasik örneğidir.',
    linkedDebateCode: 'İHT-28',
    shamelaSearchQuery: 'حد الخمر ثمانين عمر وعلي',
  },
  {
    id: 'msn-05',
    code: 'MSN-05',
    sahabeId: 'hz-ali',
    sahabeName: 'Hz. Ali b. Ebî Tâlib',
    kitabId: 'buyu-akdiye',
    kitabTr: 'Kitâbü’l-Büyû‘ ve’l-Akdiye',
    kitabAr: 'كتاب البيوع والأقضية',
    babTr: 'Zanaatkârların (Ecîr-i Müşterek) Müşteri Malını Tazmin Sorumluluğu',
    babAr: 'في تضمين الصناع والأجراء',
    volumeRef: 'C. IV, Kitâbü’l-Büyû‘ ve’l-Akdiye (thk. el-Hût)',
    isnadSummary: 'İbn Ebî Şeybe ← Vekî‘ ← Süfyân es-Sevrî ← Ca‘fer b. Muhammed ← Babası ← Hz. Ali',
    arabicText: 'لَا يُصْلِحُ النَّاسَ إِلَّا ذَاكَ.',
    turkishTranslation: 'Hz. Ali, terzi ve boyacı gibi ortak çalışan esnafı ellerinde telef olan mallardan sorumlu (zâmin) tutmuş ve “İnsanların işini (kamu güvenini) ancak bu ıslah eder” buyurmuştur.',
    fiqhSignificance:
      'İstihsân ve maslahat-ı âmme gereği emanet hükmündeki zanaatkâr elinin tazminle kayıtlanmasının (ecîr-i müşterek tazmini) kurucu delilidir.',
    linkedOpinionId: 'shb-ali-1',
    shamelaSearchQuery: 'تضمين الصناع لا يصلح الناس إلا ذاك',
  },
  {
    id: 'msn-06',
    code: 'MSN-06',
    sahabeId: 'hz-ali',
    sahabeName: 'Hz. Ali b. Ebî Tâlib',
    kitabId: 'buyu-akdiye',
    kitabTr: 'Kitâbü’l-Büyû‘ ve’l-Akdiye',
    kitabAr: 'كتاب البيوع والأقضية',
    babTr: 'Şüphe Bulunduğunda Had Cezalarının Düşürülmesi ve Yargı İhtiyatı',
    babAr: 'في درء الحدود بالشبهات',
    volumeRef: 'C. V, Kitâbü’l-Hudûd (thk. el-Hût)',
    isnadSummary: 'İbn Ebî Şeybe ← Ebû Üsâme ← Zâide ← İbrâhîm en-Nehaî ← Hz. Ömer ve Hz. Ali',
    arabicText: 'ادْرَءُوا الْحُدُودَ بِالشُّبُهَاتِ.',
    turkishTranslation: '“Şüpheli durumlar bulunduğunda had cezalarını düşürünüz (infaz etmeyiniz).”',
    fiqhSignificance:
      'İbn Ebî Şeybe bu kaideyi hem Hz. Ömer, Hz. Ali, İbn Mes‘ûd ve Hz. Âişe’den gelen sahâbe kavilleriyle belgeleyerek ceza hukukunda masumiyet karinesini temellendirir.',
    shamelaSearchQuery: 'ادرءوا الحدود بالشبهات',
  },
  {
    id: 'msn-07',
    code: 'MSN-07',
    sahabeId: 'hz-ali',
    sahabeName: 'Hz. Ali b. Ebî Tâlib',
    kitabId: 'feraiz',
    kitabTr: 'Kitâbü’l-Ferâiz',
    kitabAr: 'كتاب الفرائض',
    babTr: 'Minberiyye Meselesinde Avl Hesabı (1/8’in 1/9’a Dönüşmesi)',
    babAr: 'في العول في الفرائض',
    volumeRef: 'C. VI, Kitâbü’l-Ferâiz (thk. el-Hût)',
    isnadSummary: 'İbn Ebî Şeybe ← Vekî‘ ← Süfyân ← eş-Şa‘bî ← Hz. Ali',
    arabicText: 'صَارَ ثُمُنُهَا تُسُعًا.',
    turkishTranslation: 'Kûfe minberinde iken anne, baba, iki kız ve eşin kaldığı tereke sorulunca Hz. Ali derhâl “Eşin sekizde biri (avl ile 24’ten 27’ye çıkınca) dokuzda bire dönüştü” cevabını verdi.',
    fiqhSignificance:
      'Hz. Ali’nin ferâiz hesabındaki maharetini ve avl kuralının sahâbe arasında yerleştiğini gösteren meşhur Kûfe rivayetidir.',
    linkedOpinionId: 'shb-ali-3',
    linkedDebateCode: 'İHT-02',
    shamelaSearchQuery: 'صار ثمنها تسعا علي',
  },
  {
    id: 'msn-08',
    code: 'MSN-08',
    sahabeId: 'hz-aise',
    sahabeName: 'Hz. Âişe bint Ebî Bekir',
    kitabId: 'zekat',
    kitabTr: 'Kitâbü’z-Zekât',
    kitabAr: 'كتاب الزكاة',
    babTr: 'Kadınların Kullandığı Ziynet Eşyasından Zekât Gerekmediği Görüşü',
    babAr: 'من قال ليس في الحلي زكاة',
    volumeRef: 'C. II, Kitâbü’z-Zekât (thk. el-Hût)',
    isnadSummary: 'İbn Ebî Şeybe ← İbn Uleyye ← Eyyûb ← Kâsım b. Muhammed ← Hz. Âişe',
    arabicText: 'كَانَتْ عَائِشَةُ تَلِي بَنَاتِ أَخِيهَا يَتَامَى فِي حَجْرِهَا، لَهُنَّ الْحُلِيُّ، فَلَا تُخْرِجُ مِنْ حُلِيِّهِنَّ الزَّكَاةَ.',
    turkishTranslation: '“Hz. Âişe, himayesindeki yetim kardeş kızlarının vesayetini yürütürdü; onların altın takıları vardı ve Hz. Âişe bu takılardan zekât çıkarmazdı.”',
    fiqhSignificance:
      'İbn Ebî Şeybe, zekât babında bu rivayeti İbn Ömer ve Câbir ile birlikte “takıda zekât yoktur” cephesinde; Hz. Ömer ve İbn Mes‘ûd’u ise karşıt babda verir.',
    linkedOpinionId: 'shb-aise-7',
    linkedDebateCode: 'İHT-06',
    shamelaSearchQuery: 'من قال ليس في الحلي زكاة عائشة',
  },
  {
    id: 'msn-09',
    code: 'MSN-09',
    sahabeId: 'hz-aise',
    sahabeName: 'Hz. Âişe bint Ebî Bekir',
    kitabId: 'buyu-akdiye',
    kitabTr: 'Kitâbü’l-Büyû‘ ve’l-Akdiye',
    kitabAr: 'كتاب البيوع والأقضية',
    babTr: 'Îne Satışı (Vadeli Satıp Daha Ucuza Peşin Geri Alma) Yasağı',
    babAr: 'في الرجل يبيع السلعة بنسيئة ثم يشتريها بأقل منها نقداً',
    volumeRef: 'C. IV, Kitâbü’l-Büyû‘ (thk. el-Hût)',
    isnadSummary: 'İbn Ebî Şeybe ← Yezîd b. Hârûn ← Süfyân ← Ebû İshâk es-Sebîî ← el-Âliye bint Eyfa‘ ← Hz. Âişe',
    arabicText: 'بِئْسَ مَا شَرَيْتِ وَبِئْسَ مَا اشْتَرَيْتِ، أَبْلِغِي زَيْدَ بْنَ أَرْقَمَ أَنَّهُ قَدْ أَبْطَلَ جِهَادَهُ مَعَ رَسُولِ اللَّهِ ﷺ إِلَّا أَنْ يَتُوبَ.',
    turkishTranslation: 'Ümmü Veled’in Zeyd b. Erkam’a 800 dirheme vadeli satıp 600 dirheme peşin geri alması üzerine Hz. Âişe: “Ne kötü sattın ve ne kötü satın aldın! Zeyd’e haber ver; tövbe etmedikçe bu işlem ribâya kapı aralar” buyurdu.',
    fiqhSignificance:
      'Hanefî, Mâlikî ve Hanbelîlerin îne satışını faiz hilesi (sedd-i zerâi) sayarak geçersiz kılmasındaki bir numaralı sahâbe kavli delilidir.',
    linkedOpinionId: 'shb-aise-4',
    linkedDebateCode: 'İHT-20',
    shamelaSearchQuery: 'بئس ما شريت وبئس ما اشتريت عائشة زيد بن أرقم',
  },
  {
    id: 'msn-10',
    code: 'MSN-10',
    sahabeId: 'hz-aise',
    sahabeName: 'Hz. Âişe bint Ebî Bekir',
    kitabId: 'salavat',
    kitabTr: 'Kitâbü’l-Cenâiz',
    kitabAr: 'كتاب الجنائز',
    babTr: 'Ölünün Ailesinin Ağlamasıyla Azap Görmeyeceği (Kur’ân’a Arz İstidrakı)',
    babAr: 'في البكاء على الميت وتأويل عائشة',
    volumeRef: 'C. III, Kitâbü’l-Cenâiz (thk. el-Hût)',
    isnadSummary: 'İbn Ebî Şeybe ← Ebû Üsâme ← Hişâm b. Urve ← Babası Urve ← Hz. Âişe',
    arabicText: 'حَسْبُكُمُ الْقُرْآنُ: ﴿وَلَا تَزِرُ وَازِرَةٌ وِزْرَ أُخْرَى﴾.',
    turkishTranslation: '“Size Kur’ân’ın şu hükmü yeter: ‘Hiçbir günahkâr başkasının günah yükünü yüklenmez’ (En‘âm 6/164).”',
    fiqhSignificance:
      'Âhâd haberlerin Kur’ân’ın kesin küllî ilkeleri ışığında anlaşılması ve metin tenkidi (istidrak) usûlünün erken dönemdeki temel vesikasıdır.',
    linkedOpinionId: 'shb-aise-1',
    linkedDebateCode: 'İHT-30',
    shamelaSearchQuery: 'حسبكم القرآن ولا تزر وازرة وزر أخرى عائشة',
  },
  {
    id: 'msn-11',
    code: 'MSN-11',
    sahabeId: 'ibn-mesud',
    sahabeName: 'Abdullah b. Mes‘ûd',
    kitabId: 'nikah',
    kitabTr: 'Kitâbü’n-Nikâh',
    kitabAr: 'كتاب النكاح',
    babTr: 'Mehir Belirlenmeden Zifaf Öncesi Kocası Ölen Kadının Emsal Mehri (Berve‘ bint Vâşık)',
    babAr: 'في الرجل يتزوج المرأة ولم يفرض لها ثم يموت عنها',
    volumeRef: 'C. III, Kitâbü’n-Nikâh (thk. el-Hût)',
    isnadSummary: 'İbn Ebî Şeybe ← Ebû Muâviye ← el-A‘meş ← İbrâhîm ← Alkame ← Abdullah b. Mes‘ûd',
    arabicText: 'لَهَا مَهْرُ نِسَائِهَا لَا وَكْسَ وَلَا شَطَطَ، وَعَلَيْهَا الْعِدَّةُ، وَلَهَا الْمِيرَاثُ.',
    turkishTranslation: '“Ona kendi emsali kadınların mehri (mehr-i misil) ne eksik ne fazla olmaksızın tam verilir; üzerine vefat iddeti düşer ve kocasının mirasına hak kazanır.”',
    fiqhSignificance:
      'İbn Mes‘ûd’un bir ay düşünerek re’y ile verdiği ve ardından Hz. Peygamber’in Berve‘ bint Vâşık hükmüne muvafık çıkan meşhur Kûfe içtihadıdır.',
    linkedOpinionId: 'shb-mesud-5',
    linkedDebateCode: 'İHT-22',
    shamelaSearchQuery: 'لها مهر نسائها لا وكس ولا شطط ابن مسعود',
  },
  {
    id: 'msn-12',
    code: 'MSN-12',
    sahabeId: 'ibn-mesud',
    sahabeName: 'Abdullah b. Mes‘ûd',
    kitabId: 'salavat',
    kitabTr: 'Kitâbü’s-Salavât',
    kitabAr: 'كتاب الصلوات',
    babTr: 'Namazda Sadece İftitah Tekbirinde Ellerin Kaldırılması',
    babAr: 'من كان لا يرفع يديه إلا في أول تكبيرة',
    volumeRef: 'C. I, Kitâbü’s-Salavât (thk. el-Hût)',
    isnadSummary: 'İbn Ebî Şeybe ← Vekî‘ ← Süfyân ← Âsım b. Küleyb ← Abdurrahman b. el-Esved ← Alkame ← Abdullah b. Mes‘ûd',
    arabicText: 'أَلَا أُصَلِّي بِكُمْ صَلَاةَ رَسُولِ اللَّهِ ﷺ؟ فَصَلَّى فَلَمْ يَرْفَعْ يَدَيْهِ إِلَّا فِي أَوَّلِ مَرَّةٍ.',
    turkishTranslation: 'İbn Mes‘ûd: “Size Resûlullah’ın (s.a.v.) namazını kıldırayım mı?” dedi, namaz kıldırdı ve ellerini yalnızca ilk (iftitah) tekbirde kaldırdı.',
    fiqhSignificance:
      'İbn Ebî Şeybe bu rivayeti Kûfe geleneği (Hanefîler) adına kaydederken, hemen önceki babda İbn Ömer’in rükûda ref‘-i yedeyn rivayetini verir.',
    linkedOpinionId: 'shb-mesud-4',
    linkedDebateCode: 'İHT-15',
    shamelaSearchQuery: 'فلم يرفع يديه إلا في أول مرة ابن مسعود',
  },
  {
    id: 'msn-13',
    code: 'MSN-13',
    sahabeId: 'ibn-mesud',
    sahabeName: 'Abdullah b. Mes‘ûd',
    kitabId: 'talak',
    kitabTr: 'Kitâbü’t-Talâk',
    kitabAr: 'كتاب الطلاق',
    babTr: 'Kocası Ölen Hamile Kadının İddetinin Doğumla Sona Ermesi',
    babAr: 'في الحامل المتوفى عنها زوجها متى تحل',
    volumeRef: 'C. IV, Kitâbü’t-Talâk (thk. el-Hût)',
    isnadSummary: 'İbn Ebî Şeybe ← İbn İdrîs ← İsmâîl b. Ebî Hâlid ← eş-Şa‘bî ← Mesrûk ← Abdullah b. Mes‘ûd',
    arabicText: 'مَنْ شَاءَ بَاهَلْتُهُ أَنَّ سُورَةَ النِّسَاءِ الْقُصْرَى نَزَلَتْ بَعْدَ الْبَقَرَةِ: ﴿وَأُولَاتُ الْأَحْمَالِ أَجَلُهُنَّ أَنْ يَضَعْنَ حَمْلَهُنَّ﴾.',
    turkishTranslation: '“İsteyenle mübâhele ederim ki Kısa Nisâ (Talâk) Sûresi, Bakara’dan sonra inmiştir: ‘Hamile kadınların iddeti yüklerini bırakmaları (doğum yapmaları)dır.’”',
    fiqhSignificance:
      'Kur’ân ayetleri arasındaki kronolojik nüzul sırasının tahsis ve nesih tespiti için kullanıldığı klasik usûl delilidir.',
    linkedOpinionId: 'shb-mesud-2',
    linkedDebateCode: 'İHT-04',
    shamelaSearchQuery: 'سورة النساء القصرى نزلت بعد البقرة ابن مسعود',
  },
  {
    id: 'msn-14',
    code: 'MSN-14',
    sahabeId: 'ibn-mesud',
    sahabeName: 'Abdullah b. Mes‘ûd',
    kitabId: 'zekat',
    kitabTr: 'Kitâbü’z-Zekât',
    kitabAr: 'كتاب الزكاة',
    babTr: 'Kadınların Altın ve Gümüş Takılarından Zekât Verilmesi',
    babAr: 'من قال في الحلي زكاة',
    volumeRef: 'C. II, Kitâbü’z-Zekât (thk. el-Hût)',
    isnadSummary: 'İbn Ebî Şeybe ← Vekî‘ ← Süfyân ← Ebû İshâk ← Amr b. Meymûn ← Abdullah b. Mes‘ûd',
    arabicText: 'إِذَا بَلَغَ مِائَتَيْ دِرْهَمٍ فَفِيهِ الزَّكَاةُ.',
    turkishTranslation: 'Bir kadının takılarının zekâtını sorması üzerine İbn Mes‘ûd: “İki yüz dirhem (nisap) miktarına ulaşırsa onda zekât vardır” cevabını verdi.',
    fiqhSignificance:
      'Hanefî mezhebinin altın ve gümüş ziynette zekâtı vâcip gören görüşünün İbn Ebî Şeybe’deki ana sahâbe dayanağıdır.',
    linkedOpinionId: 'shb-mesud-3',
    linkedDebateCode: 'İHT-06',
    shamelaSearchQuery: 'من قال في الحلي زكاة ابن مسعود',
  },
  {
    id: 'msn-15',
    code: 'MSN-15',
    sahabeId: 'ibn-omer',
    sahabeName: 'Abdullah b. Ömer',
    kitabId: 'buyu-akdiye',
    kitabTr: 'Kitâbü’l-Büyû‘ ve’l-Akdiye',
    kitabAr: 'كتاب البيوع والأقضية',
    babTr: 'Alışverişte Meclis Muhayyerliği (Hıyârü’l-Meclis) Tatbikatı',
    babAr: 'في المتبايعين بالخيار ما لم يتفرقا',
    volumeRef: 'C. IV, Kitâbü’l-Büyû‘ (thk. el-Hût)',
    isnadSummary: 'İbn Ebî Şeybe ← Abdah b. Süleyman ← Ubeydullah b. Ömer ← Nâfi‘ ← İbn Ömer',
    arabicText: 'كَانَ ابْنُ عُمَرَ إِذَا اشْتَرَى شَيْئًا يُعْجِبُهُ فَارَقَ صَاحِبَهُ.',
    turkishTranslation: '“İbn Ömer hoşuna giden bir mal satın aldığında, satış kesinleşsin diye (birkaç adım yürüyerek) satıcının yanından ayrılırdı.”',
    fiqhSignificance:
      'Şâfiî ve Hanbelîlerin hıyârü’l-meclisi bedenen ayrılmaya bağlayan yorumunun sahâbe tatbikatındaki en belirgin örneğidir.',
    linkedOpinionId: 'shb-ibnomer-2',
    linkedDebateCode: 'İHT-17',
    shamelaSearchQuery: 'إذا اشترى شيئا يعجبه فارق صاحبه ابن عمر',
  },
  {
    id: 'msn-16',
    code: 'MSN-16',
    sahabeId: 'ibn-omer',
    sahabeName: 'Abdullah b. Ömer',
    kitabId: 'zekat',
    kitabTr: 'Kitâbü’z-Zekât',
    kitabAr: 'كتاب الزكاة',
    babTr: 'Yetim ve Küçük Çocukların Mallarından Zekât Çıkarılması',
    babAr: 'في مال اليتيم عليه زكاة',
    volumeRef: 'C. II, Kitâbü’z-Zekât (thk. el-Hût)',
    isnadSummary: 'İbn Ebî Şeybe ← Vekî‘ ← el-Umerî ← Nâfi‘ ← İbn Ömer',
    arabicText: 'كَانَ ابْنُ عُمَرَ يُخْرِجُ الزَّكَاةَ مِنْ مَالِ الْيَتِيمِ.',
    turkishTranslation: '“Abdullah b. Ömer, velisi olduğu yetim çocukların malından her yıl zekât çıkarırdı.”',
    fiqhSignificance:
      'Cumhurun zekâtı akıl-büluğ şartından bağımsız malî bir hak olarak temellendirmesinde Hz. Ömer, Hz. Âişe ve İbn Ömer rivayetleri merkezî rol oynar.',
    linkedOpinionId: 'shb-ibnomer-4',
    linkedDebateCode: 'İHT-21',
    shamelaSearchQuery: 'في مال اليتيم عليه زكاة ابن عمر',
  },
  {
    id: 'msn-17',
    code: 'MSN-17',
    sahabeId: 'ibn-abbas',
    sahabeName: 'Abdullah b. Abbâs',
    kitabId: 'talak',
    kitabTr: 'Kitâbü’t-Talâk',
    kitabAr: 'كتاب الطلاق',
    babTr: 'Hul‘ (Bedelli Boşanma) İşleminin Talâk Değil Fesih Sayılması',
    babAr: 'من قال الخلع تطليقة أو فسخ',
    volumeRef: 'C. IV, Kitâbü’t-Talâk (thk. el-Hût)',
    isnadSummary: 'İbn Ebî Şeybe ← Hüşeym ← Davûd b. Ebî Hind ← İkrime ← İbn Abbâs',
    arabicText: 'الْخُلْعُ فُرْقَةٌ وَلَيْسَ بِطَلَاقٍ.',
    turkishTranslation: '“Hul‘, (talâk sayısından düşmeyen) bir nikâh feshidir/ayrılığıdır; talâk değildir.”',
    fiqhSignificance:
      'Bakara 2/229 ayetindeki “iki talâk + fidye + üçüncü talâk” diziliminden İbn Abbâs’ın çıkardığı ince dilbilimsel istinbattır.',
    linkedOpinionId: 'shb-abbas-6',
    linkedDebateCode: 'İHT-23',
    shamelaSearchQuery: 'الخلع فرقة وليس بطلاق ابن عباس',
  },
  {
    id: 'msn-18',
    code: 'MSN-18',
    sahabeId: 'ibn-abbas',
    sahabeName: 'Abdullah b. Abbâs',
    kitabId: 'feraiz',
    kitabTr: 'Kitâbü’l-Ferâiz',
    kitabAr: 'كتاب الفرائض',
    babTr: 'Dede ile Kardeşler Meselesinde Dedenin Baba Hükmünde Olması',
    babAr: 'من قال الجد أب يحجب الإخوة',
    volumeRef: 'C. VI, Kitâbü’l-Ferâiz (thk. el-Hût)',
    isnadSummary: 'İbn Ebî Şeybe ← Yezîd b. Hârûn ← İbn Ebî Arûbe ← Katâde ← İkrime ← İbn Abbâs',
    arabicText: 'أَلَا يَتَّقِي اللَّهَ زَيْدُ بْنُ ثَابِتٍ؟ يَجْعَلُ ابْنَ الِابْنِ ابْنًا وَلَا يَجْعَلُ أَبَ الْأَبِ أَبًا!',
    turkishTranslation: '“Zeyd b. Sâbit Allah’tan sakınmaz mı? Oğlun oğlunu oğul yerine koyuyor da babanın babasını neden baba yerine koymuyor!”',
    fiqhSignificance:
      'Hz. Ebû Bekir ve İbn Abbâs’ın kıyas-ı celî ile dedeyi baba hükmünde sayan çizgisini ve Hanefî ferâiz usûlünün kökünü yansıtır.',
    linkedDebateCode: 'İHT-01',
    shamelaSearchQuery: 'يجعل ابن الابن ابنا ولا يجعل أب الأب أبا',
  },
  {
    id: 'msn-19',
    code: 'MSN-19',
    sahabeId: 'ibn-abbas',
    sahabeName: 'Abdullah b. Abbâs',
    kitabId: 'feraiz',
    kitabTr: 'Kitâbü’l-Ferâiz',
    kitabAr: 'كتاب الفرائض',
    babTr: 'Annenin Payını 1/3’ten 1/6’ya Düşüren Kardeş Sayısında Arapça Çoğul Tartışması',
    babAr: 'في الأم مع الأخوين هل يحجبانها',
    volumeRef: 'C. VI, Kitâbü’l-Ferâiz (thk. el-Hût)',
    isnadSummary: 'İbn Ebî Şeybe ← Vekî‘ ← Süfyân ← Amr b. Dînâr ← Şu‘be Mevla İbn Abbâs ← İbn Abbâs',
    arabicText: 'لَيْسَ الْأَخَوَانِ إِخْوَةً فِي لِسَانِ قَوْمِكَ.',
    turkishTranslation: 'İbn Abbâs, Hz. Osman’a: “Senin kavminin dilinde iki kardeş ‘ihve’ (çoğul) değildir; çoğul en az üçtür” diyerek iki kardeşin anneyi 1/6’ya düşürmeyeceğini savundu.',
    fiqhSignificance:
      'Usûl-i fıkıhta “çoğulun en az sınırı (ekallü’l-cem‘) iki midir, üç müdür?” tartışmasının klasik sahâbe kaynağıdır.',
    linkedOpinionId: 'shb-abbas-7',
    linkedDebateCode: 'İHT-26',
    shamelaSearchQuery: 'ليس الأخوان إخوة في لسان قومك',
  },
  {
    id: 'msn-20',
    code: 'MSN-20',
    sahabeId: 'zeyd-bin-sabit',
    sahabeName: 'Zeyd b. Sâbit',
    kitabId: 'feraiz',
    kitabTr: 'Kitâbü’l-Ferâiz',
    kitabAr: 'كتاب الفرائض',
    babTr: 'Zeyd b. Sâbit’in Dede ile Kardeşler Arasında Mukâseme ve Sülüs Cetveli',
    babAr: 'قول زيد بن ثابت في الجد مع الإخوة',
    volumeRef: 'C. VI, Kitâbü’l-Ferâiz (thk. el-Hût)',
    isnadSummary: 'İbn Ebî Şeybe ← Hüşeym ← Yahya b. Saîd el-Ensârî ← Saîd b. el-Müseyyeb ← Zeyd b. Sâbit',
    arabicText: 'يُقَاسِمُ الْجَدُّ الْإِخْوَةَ مَا كَانَتِ الْمُقَاسَمَةُ خَيْرًا لَهُ مِنَ الثُّلُثِ.',
    turkishTranslation: '“Mukâseme (kardeşlerle paylaşım) kendisi için üçte birden daha hayırlı olduğu sürece dede kardeşlerle paylaşır; aksi hâlde üçte bir alır.”',
    fiqhSignificance:
      'Mâlikî, Şâfiî, Hanbelî ve İmâmeyn’in benimsediği dede-kardeşler miras cetvelinin İbn Ebî Şeybe’deki ana kaynağıdır.',
    linkedOpinionId: 'shb-zeyd-1',
    linkedDebateCode: 'İHT-01',
    shamelaSearchQuery: 'قول زيد بن ثابت في الجد مع الإخوة',
  },
  {
    id: 'msn-21',
    code: 'MSN-21',
    sahabeId: 'zeyd-bin-sabit',
    sahabeName: 'Zeyd b. Sâbit',
    kitabId: 'talak',
    kitabTr: 'Kitâbü’t-Talâk',
    kitabAr: 'كتاب الطلاق',
    babTr: 'Kurû‘ (قروء) Lafzının Temizlik Dönemleri (Athâr) Olarak Tefsiri',
    babAr: 'من قال الأقراء الأطهار',
    volumeRef: 'C. IV, Kitâbü’t-Talâk (thk. el-Hût)',
    isnadSummary: 'İbn Ebî Şeybe ← İbn Uyeyne ← ez-Zührî ← Urve ← Zeyd b. Sâbit ve Hz. Âişe',
    arabicText: 'إِنَّمَا الْأَقْرَاءُ الْأَطْهَارُ، فَإِذَا طَعَنَتْ فِي الْحَيْضَةِ الثَّالِثَةِ فَقَدْ بَرِئَتْ مِنْهُ.',
    turkishTranslation: '“Şüphesiz kurû‘ temizlik dönemleridir; boşanan kadın üçüncü hayzına girdiği anda kocasından iddet bakımından ayrılmış (bâin) olur.”',
    fiqhSignificance:
      'Medîne fıkhının (Mâlikî ve Şâfiîler) kurû‘ yorumunun, Kûfe fıkhının (Hz. Ömer, Hz. Ali, İbn Mes‘ûd) hayız yorumuyla mukayesesini sunar.',
    linkedOpinionId: 'shb-zeyd-7',
    linkedDebateCode: 'İHT-09',
    shamelaSearchQuery: 'من قال الأقراء الأطهار زيد بن ثابت',
  },
  {
    id: 'msn-22',
    code: 'MSN-22',
    sahabeId: 'hz-ebubekir',
    sahabeName: 'Hz. Ebû Bekir es-Sıddîk',
    kitabId: 'feraiz',
    kitabTr: 'Kitâbü’l-Ferâiz',
    kitabAr: 'كتاب الفرائض',
    babTr: 'Kelâle Kavramının Çocuk ve Baba Olmaksızın Kalan Muris Olarak Tanımı',
    babAr: 'في الكلالة ما هي',
    volumeRef: 'C. VI, Kitâbü’l-Ferâiz (thk. el-Hût)',
    isnadSummary: 'İbn Ebî Şeybe ← Vekî‘ ← Süfyân ← Ebû İshâk ← eş-Şa‘bî ← Hz. Ebû Bekir',
    arabicText: 'أَقُولُ فِيهَا بِرَأْيِي، فَإِنْ كَانَ صَوَابًا فَمِنَ اللَّهِ، وَإِنْ كَانَ خَطَأً فَمِنِّي وَمِنَ الشَّيْطَانِ: الْكَلَالَةُ مَا خَلَا الْوَالِدَ وَالْوَلَدَ.',
    turkishTranslation: '“Bu konuda kendi re’yimle söylüyorum; isabet ederse Allah’tandır, hata ise benden ve şeytandandır: Kelâle, baba ve çocuğun dışındaki mirasçılık durumudur.”',
    fiqhSignificance:
      'İslam fıkıh tarihinde sahâbe re’y içtihadının ilmî tevazu ile formüle edildiği ve icmâya dönüşen en meşhur kelâle tarifidir.',
    linkedOpinionId: 'shb-ebubekir-4',
    shamelaSearchQuery: 'الكلالة ما خلا الوالد والولد أبو بكر',
  },
  {
    id: 'msn-23',
    code: 'MSN-23',
    sahabeId: 'hz-osman',
    sahabeName: 'Hz. Osman b. Affân',
    kitabId: 'feraiz',
    kitabTr: 'Kitâbü’l-Ferâiz',
    kitabAr: 'كتاب الفرائض',
    babTr: 'Ölüm Hastalığında (Talâk-ı Fâr) Boşanan Eşin Mirasçılığı',
    babAr: 'في الرجل يطلق امرأته في مرضه ثم يموت',
    volumeRef: 'C. VI, Kitâbü’l-Ferâiz (thk. el-Hût)',
    isnadSummary: 'İbn Ebî Şeybe ← İbn Uyeyne ← ez-Zührî ← Talha b. Abdillah b. Avf ← Hz. Osman',
    arabicText: 'وَرَّثَ عُثْمَانُ امْرَأَةَ عَبْدِ الرَّحْمَنِ بْنِ عَوْفٍ مِنْهُ بَعْدَ انْقِضَاءِ عِدَّتِهَا.',
    turkishTranslation: '“Hz. Osman, ölüm hastalığında eşini bâin talâkla boşayan Abdurrahman b. Avf’ın hanımı Tümâdır’ı, iddeti bittikten sonra dahi mirasına vâris kıldı.”',
    fiqhSignificance:
      'Kötü niyetle eşini mirastan mahrum bırakma girişiminin engellenmesi (muâmele bi-nakîdi’l-maksûd) prensibinin temel sahâbe kazâsıdır.',
    linkedOpinionId: 'shb-osman-2',
    linkedDebateCode: 'İHT-25',
    shamelaSearchQuery: 'ورث عثمان امرأة عبد الرحمن بن عوف',
  },
  {
    id: 'msn-24',
    code: 'MSN-24',
    sahabeId: 'muaz-bin-cebel',
    sahabeName: 'Muâz b. Cebel',
    kitabId: 'zekat',
    kitabTr: 'Kitâbü’z-Zekât',
    kitabAr: 'كتاب الزكاة',
    babTr: 'Zekâtta Tarım Ürünü Yerine Kumaş/Kıymet Alınması (Yemen Uygulaması)',
    babAr: 'في أخذ العروض والقيمة في الزكاة',
    volumeRef: 'C. II, Kitâbü’z-Zekât (thk. el-Hût)',
    isnadSummary: 'İbn Ebî Şeybe ← Vekî‘ ← Süfyân ← Tâvûs ← Muâz b. Cebel (Yemen tatbikatı)',
    arabicText: 'ائْتُونِي بِعَرْضٍ ثِيَابٍ خَمِيصٍ أَوْ لَبِيسٍ فِي الصَّدَقَةِ مَكَانَ الشَّعِيرِ وَالذُّرَةِ، أَهْوَنُ عَلَيْكُمْ وَخَيْرٌ لِأَصْحَابِ النَّبِيِّ ﷺ بِالْمَدِينَةِ.',
    turkishTranslation: '“Zekât olarak arpa ve darı yerine bana dokuma elbise veya kumaş getirin; bu sizin için daha kolay, Medîne’deki Peygamber ashabı için ise daha faydalıdır.”',
    fiqhSignificance:
      'Hanefî mezhebinin zekât ve fitrede kıymet/nakit ödemesini caiz gören ta‘lîl ve maslahat yaklaşımının birincil sahâbe dayanağıdır.',
    linkedOpinionId: 'shb-muaz-2',
    linkedDebateCode: 'İHT-08',
    shamelaSearchQuery: 'ائتوني بعرض ثياب خميص معاذ',
  },
  {
    id: 'msn-25',
    code: 'MSN-25',
    sahabeId: 'ebu-hureyre',
    sahabeName: 'Ebû Hüreyre ed-Devsî',
    kitabId: 'salavat',
    kitabTr: 'Kitâbü’s-Salavât',
    kitabAr: 'كتاب الصلوات',
    babTr: 'İmamın Arkasında Fâtiha Okunması (Kıraat Halfe’l-İmâm)',
    babAr: 'في القراءة خلف الإمام',
    volumeRef: 'C. I, Kitâbü’s-Salavât (thk. el-Hût)',
    isnadSummary: 'İbn Ebî Şeybe ← İbn Uyeyne ← el-Alâ b. Abdirrahmân ← babası ← Ebû Hüreyre',
    arabicText: 'اقْرَأْ بِهَا فِي نَفْسِكَ يَا فَارِسِيُّ؛ فَإِنِّي سَمِعْتُ رَسُولَ اللَّهِ ﷺ يَقُولُ: قَسَمْتُ الصَّلَاةَ بَيْنِي وَبَيْنَ عَبْدِي نِصْفَيْنِ.',
    turkishTranslation: '“Ey Fârisî! İmamın arkasında da olsa Fâtiha’yı kendi içinde oku; zira Resûlullah’ın (s.a.v.) ‘Namazı (Fâtiha’yı) kendimle kulum arasında ikiye böldüm’ buyurduğunu işittim.”',
    fiqhSignificance:
      'Şâfiî mezhebinin imamın arkasında hem cehrî hem sırrî namazlarda Fâtiha okumayı rükün saymasının en güçlü sahâbe fetvası ve merfû delilidir.',
    linkedOpinionId: 'shb-hureyre-1',
    linkedDebateCode: 'İHT-34',
    shamelaSearchQuery: 'اقرأ بها في نفسك يا فارسي أبو هريرة',
  },
  {
    id: 'msn-26',
    code: 'MSN-26',
    sahabeId: 'ebu-hureyre',
    sahabeName: 'Ebû Hüreyre ed-Devsî',
    kitabId: 'buyu-akdiye',
    kitabTr: 'Kitâbü’l-Büyû‘ ve’l-Akdıye',
    kitabAr: 'كتاب البيوع والأقضية',
    babTr: 'Sütü Memesinde Biriktirilmiş Hayvanın (Musarrât) İadesi ve Bir Sâ‘ Hurma Tazmini',
    babAr: 'في المصراة يشتريها الرجل فيردها',
    volumeRef: 'C. IV, Kitâbü’l-Büyû‘ ve’l-Akdıye (thk. el-Hût)',
    isnadSummary: 'İbn Ebî Şeybe ← Hüşeym / Vekî‘ ← İbn Sîrîn ← Ebû Hüreyre',
    arabicText: 'مَنِ اشْتَرَى شَاةً مُصَرَّاةً فَهُوَ بِخَيْرِ النَّظَرَيْنِ ثَلَاثَةَ أَيَّامٍ؛ إِنْ شَاءَ أَمْسَكَهَا وَإِنْ شَاءَ رَدَّهَا وَرَدَّ مَعَهَا صَاعًا مِنْ تَمْرٍ لَا سَمْرَاءَ.',
    turkishTranslation: '“Sütü memesinde biriktirilmiş (musarrât) bir koyun satın alan kimse üç gün boyunca iki seçenek arasında muhayyerdir: Dilerse onu tutar, dilerse buğday yerine bir sâ‘ hurma ile birlikte geri verir.”',
    fiqhSignificance:
      'Usûl-i fıkıhta “Ebû Hüreyre’nin fıkhî konumu ve haber-i vâhidin kıyasa takdimi” tartışmasının merkezinde yer alan klasik musarrât meselesidir; cumhur bu hadisle amel ederken Hanefîler kıyas-ı damân ilkesini tercih etmiştir.',
    linkedOpinionId: 'shb-hureyre-2',
    shamelaSearchQuery: 'اشترى شاة مصراة فهو بخير النظرين أبو هريرة',
  },
];

export interface ResolvedMusannefRef {
  kitabTr: string;
  kitabAr: string;
  volumeHint: string;
  babHint?: string;
  matchedAthar?: MusannefAtharRecord;
  shamelaBookUrl: string;
  shamelaSearchUrl: string;
}

function detectKitabFromText(domain: FiqhDomain, text: string): MusannefKitabGuide {
  const t = text.toLocaleLowerCase('tr');

  if (domain === 'Miras Hukuku' || /miras|ferâiz|dede|avl|redd|müşereke|kelâle|zevul|zevü|vasiyet|tereke/.test(t)) {
    return MUSANNEF_FIQH_BOOKS.find((b) => b.id === 'feraiz')!;
  }
  if (/talâk|boşa|iddet|hul|îlâ|kurû|fâtıma bint|ric‘î|bâin/.test(t)) {
    return MUSANNEF_FIQH_BOOKS.find((b) => b.id === 'talak')!;
  }
  if (domain === 'Aile Hukuku' || /nikâh|mehir|velî|radâ|süt|nafaka|evli|zina|nesep/.test(t)) {
    return MUSANNEF_FIQH_BOOKS.find((b) => b.id === 'nikah')!;
  }
  if (/zekât|öşür|fitre|ziynet|yetim.*mal|sadaka|müellefe/.test(t)) {
    return MUSANNEF_FIQH_BOOKS.find((b) => b.id === 'zekat')!;
  }
  if (/oruç|ramazan|imsak|cünüp|sahur|fidye|keffaret/.test(t)) {
    return MUSANNEF_FIQH_BOOKS.find((b) => b.id === 'siyam')!;
  }
  if (/hac|umre|ihram|mina|tavaf|temettu|kurban/.test(t)) {
    return MUSANNEF_FIQH_BOOKS.find((b) => b.id === 'menasik')!;
  }
  if (/abdest|gusül|mesh|teyemmüm|su|necaset|hayız|istihaze|taharet/.test(t)) {
    return MUSANNEF_FIQH_BOOKS.find((b) => b.id === 'taharat')!;
  }
  if (domain === 'İbadet' || /namaz|sefer|kasr|cem‘|teravih|vitir|rükû|secde|mesbûk|ezan|cuma|cenaze/.test(t)) {
    return MUSANNEF_FIQH_BOOKS.find((b) => b.id === 'salavat')!;
  }
  if (/had|hırsız|içki|kısas|diyet|şüphe|tazir|ridde|ceza/.test(t)) {
    return MUSANNEF_FIQH_BOOKS.find((b) => b.id === 'hudud-diyat')!;
  }
  return MUSANNEF_FIQH_BOOKS.find((b) => b.id === 'buyu-akdiye')!;
}

const ATHAR_BY_OPINION_ID = new Map<string, MusannefAtharRecord>();
const ATHAR_BY_DEBATE_CODE = new Map<string, MusannefAtharRecord>();

for (const athar of MUSANNEF_ASAR_SECKISI) {
  if (athar.linkedOpinionId && !ATHAR_BY_OPINION_ID.has(athar.linkedOpinionId)) {
    ATHAR_BY_OPINION_ID.set(athar.linkedOpinionId, athar);
  }
  if (athar.linkedDebateCode && !ATHAR_BY_DEBATE_CODE.has(athar.linkedDebateCode)) {
    ATHAR_BY_DEBATE_CODE.set(athar.linkedDebateCode, athar);
  }
}

/**
 * Resolves the exact Musannef Ibn Abi Shaybah (Shamela #9944) kitab/bab reference
 * and any curated verbatim Arabic athar for a given Sahâbe opinion.
 */
export function resolveMusannefRefForOpinion(opinion: SahabeOpinion): ResolvedMusannefRef {
  const matchedAthar = ATHAR_BY_OPINION_ID.get(opinion.id);
  if (matchedAthar) {
    return {
      kitabTr: matchedAthar.kitabTr,
      kitabAr: matchedAthar.kitabAr,
      volumeHint: matchedAthar.volumeRef,
      babHint: matchedAthar.babTr,
      matchedAthar,
      shamelaBookUrl: MUSANNEF_SHAMELA_BOOK_URL,
      shamelaSearchUrl: buildMusannefShamelaSearchUrl(matchedAthar.shamelaSearchQuery),
    };
  }

  const kitab = detectKitabFromText(
    opinion.domain,
    `${opinion.title} ${opinion.ruling} ${opinion.classicalSource}`,
  );
  // Extract concise 4-word Arabic query from arabicTitle for crisp Shamela.ws search
  const shortArabic = opinion.arabicTitle.split(/\s+/).slice(0, 5).join(' ');

  return {
    kitabTr: kitab.kitabTr,
    kitabAr: kitab.kitabAr,
    volumeHint: `${kitab.volumeHint} (thk. el-Hût)`,
    shamelaBookUrl: MUSANNEF_SHAMELA_BOOK_URL,
    shamelaSearchUrl: buildMusannefShamelaSearchUrl(`${kitab.kitabAr} ${shortArabic}`),
  };
}

/**
 * Resolves the exact Musannef Ibn Abi Shaybah (Shamela #9944) kitab/bab reference
 * and any curated verbatim Arabic athar for a given Sahâbe debate.
 */
export function resolveMusannefRefForDebate(debate: SahabeDebate): ResolvedMusannefRef {
  const matchedAthar = ATHAR_BY_DEBATE_CODE.get(debate.code);
  if (matchedAthar) {
    return {
      kitabTr: matchedAthar.kitabTr,
      kitabAr: matchedAthar.kitabAr,
      volumeHint: matchedAthar.volumeRef,
      babHint: matchedAthar.babTr,
      matchedAthar,
      shamelaBookUrl: MUSANNEF_SHAMELA_BOOK_URL,
      shamelaSearchUrl: buildMusannefShamelaSearchUrl(matchedAthar.shamelaSearchQuery),
    };
  }

  const kitab = detectKitabFromText(
    debate.domain,
    `${debate.title} ${debate.context} ${debate.source}`,
  );
  const shortArabic = debate.arabicTitle.split(/\s+/).slice(0, 5).join(' ');

  return {
    kitabTr: kitab.kitabTr,
    kitabAr: kitab.kitabAr,
    volumeHint: `${kitab.volumeHint} (thk. el-Hût)`,
    shamelaBookUrl: MUSANNEF_SHAMELA_BOOK_URL,
    shamelaSearchUrl: buildMusannefShamelaSearchUrl(`${kitab.kitabAr} ${shortArabic}`),
  };
}
