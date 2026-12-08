import type { ClassicalWork, FihristChapter, WorkFihrist } from '../types/fiqh';

export const WORK_FIHRISTS: Record<string, WorkFihrist> = {
  'el-muvatta': {
    workId: 'el-muvatta',
    editionNote: 'Yahyâ b. Yahyâ el-Leysî rivayeti (M. Fuâd Abdülbâkî neşri) temel bab tertibi',
    chapters: [
      {
        number: '01',
        titleTr: 'Namaz Vakitleri (Vukûtü’s-Salât)',
        arabicTitle: 'كتاب وقوت الصلاة',
        volumeHint: 'Cilt 1',
        subtopics: ['Beş vakit namazın sınırları', 'Cuma ve bayram vakitleri', 'Vaktin çıkması ve kaza'],
      },
      {
        number: '02',
        titleTr: 'Temizlik ve Abdest Hükümleri (Kitâbü’t-Tahâre)',
        arabicTitle: 'كتاب الطهارة',
        volumeHint: 'Cilt 1',
        subtopics: ['Abdestin sıfatı ve farzları', 'Mestler üzerine mesh', 'Gusül, teyemmüm ve sular'],
      },
      {
        number: '03',
        titleTr: 'Namaz, Cemaat ve Seferîlik (Kitâbü’s-Salât ve’l-Cemâa)',
        arabicTitle: 'كتاب الصلاة',
        volumeHint: 'Cilt 1',
        subtopics: ['Seferde namazın kasrı ve cem’i', 'Cuma namazı şartları', 'Sehiv secdesi ve tilâvet secdesi'],
      },
      {
        number: '04',
        titleTr: 'Zekât, Oruç ve Hac İbadetleri',
        arabicTitle: 'كتاب الزكاة والصيام والحج',
        volumeHint: 'Cilt 1',
        subtopics: ['Altın, gümüş ve ziraî ürün zekâtı', 'Ramazan orucu ve i’tikâf', 'İhram, tavaf ve kurban'],
      },
      {
        number: '05',
        titleTr: 'Nikâh, Talâk ve Aile Hukuku',
        arabicTitle: 'كتاب النكاح والطلاق',
        volumeHint: 'Cilt 2',
        subtopics: ['Velî izni ve mehir', 'Süt akrabalığı (radâ’)', 'Ric’î ve bâin talâk ile iddet'],
      },
      {
        number: '06',
        titleTr: 'Alım-Satım, Selem ve Kırâd (Kitâbü’l-Büyû’)',
        arabicTitle: 'كتاب البيوع',
        volumeHint: 'Cilt 2',
        subtopics: ['Ribâ ve garar yasakları', 'Selem ve muhayyerlik', 'Kırâd (mudârebe) ortaklığı'],
      },
      {
        number: '07',
        titleTr: 'Yargı, Şuf’a, Vasiyet ve Ceza Hükümleri (Kitâbü’l-Akdıye)',
        arabicTitle: 'كتاب الأقضية',
        volumeHint: 'Cilt 2',
        subtopics: ['Şahitlik ve yemin usûlü', 'Şuf’a ve komşuluk hakları', 'Diyetler ve had cezaları'],
      },
    ],
  },

  'er-risale': {
    workId: 'er-risale',
    editionNote: 'Ahmed Muhammed Şâkir tahkiki (Fıkıh Usûlünün Kurucu Metni) bölüm tertibi',
    chapters: [
      {
        number: '01',
        titleTr: 'Beyân Kavramı ve Şer’î Beyânın Beş Mertebesi',
        arabicTitle: 'باب كيف البيان',
        volumeHint: 'Bölüm 1',
        subtopics: ['Kur’ân’ın müstakil beyânı', 'Sünnetin mücmeli açıklaması', 'İctihâd yoluyla hüküm tespiti'],
      },
      {
        number: '02',
        titleTr: 'Kur’ân’ın Arap Diliyle Nüzulü ve Lafız Delaletleri',
        arabicTitle: 'باب العام والخاص',
        volumeHint: 'Bölüm 2',
        subtopics: ['Âm ve hâs lafızlar', 'Zâhir ve müevvel ifadeler', 'Arap dilinin genişliği'],
      },
      {
        number: '03',
        titleTr: 'Sünnetin Hücciyeti ve Kur’ân ile İlişkisi',
        arabicTitle: 'باب فرض الله اتباع سنة نبيه',
        volumeHint: 'Bölüm 3',
        subtopics: ['Rasûlullah’a itaatin farziyeti', 'Sünnetin Kur’ân’ı tahsis ve tebyini', 'Hüküm koymada sünnetin bağımsızlığı'],
      },
      {
        number: '04',
        titleTr: 'Nâsih ve Mensûh Hükümleri',
        arabicTitle: 'باب الناسخ والمنسوخ',
        volumeHint: 'Bölüm 4',
        subtopics: ['Kur’ân’ın Kur’ân ile neshi', 'Sünnetin Sünnet ile neshi', 'Kıble ve vasiyet örnekleri'],
      },
      {
        number: '05',
        titleTr: 'Haber-i Vâhid’in Delil Değeri ve Ravî Şartları',
        arabicTitle: 'باب الحجة في تثبيت خبر الواحد',
        volumeHint: 'Bölüm 5',
        subtopics: ['Sika ravîde aranan vasıflar', 'Mürsel hadisin hükmü', 'Hadisler arası teâruzun giderilmesi'],
      },
      {
        number: '06',
        titleTr: 'İcmâ, Kıyâs ve İctihâd Metodolojisi',
        arabicTitle: 'باب الإجماع والقياس والاجتهاد',
        volumeHint: 'Bölüm 6',
        subtopics: ['Ümmetin icmâının bağlayıcılığı', 'Kıyasın türleri ve illet tespiti', 'İstihsân eleştirisi ve meşru ihtilaf sınırları'],
      },
    ],
  },

  'el-umm': {
    workId: 'el-umm',
    editionNote: 'İmâm Şâfiî’nin Mezheb-i Cedîd külliyatı ana kitap tertibi',
    chapters: [
      {
        number: '01',
        titleTr: 'Temizlik ve Namaz Bölümleri (Kitâbü’t-Tahâre ve’s-Salât)',
        arabicTitle: 'كتاب الطهارة والصلاة',
        volumeHint: 'Cilt 1',
        subtopics: ['Kulleteyn su ölçüsü', 'Namazın rükünleri ve kıraat', 'Sefer, cuma ve cenaze namazı'],
      },
      {
        number: '02',
        titleTr: 'Zekât, Oruç ve Hac Kitapları',
        arabicTitle: 'كتاب الزكاة والصيام والحج',
        volumeHint: 'Cilt 2',
        subtopics: ['Zekâtın sarf yerleri', 'Oruç ve keffâret hükümleri', 'Hac menâsiki ve muhsar'],
      },
      {
        number: '03',
        titleTr: 'Alım-Satım, Ribâ, Selem ve Rehin (Kitâbü’l-Büyû’)',
        arabicTitle: 'كتاب البيوع',
        volumeHint: 'Cilt 3',
        subtopics: ['Meclis muhayyerliği (hıyârü’l-meclis)', 'Ribevî mallar ve sarf', 'Rehin, teflis ve hacir'],
      },
      {
        number: '04',
        titleTr: 'İcâre, Şirket, Vakıf, Vasiyet ve Ferâiz',
        arabicTitle: 'كتاب الإجارات والوصايا والفرائض',
        volumeHint: 'Cilt 4',
        subtopics: ['Kira ve iş sözleşmeleri', 'Vakfın lüzumu ve yönetimi', 'Miras payları ve asabe'],
      },
      {
        number: '05',
        titleTr: 'Nikâh, Mehir, Talâk ve Nafaka (Kitâbü’n-Nikâh)',
        arabicTitle: 'كتاب النكاح والطلاق',
        volumeHint: 'Cilt 5',
        subtopics: ['Nikâhta velînin şart oluşu', 'Hul’ ve ric’î talâk', 'İddet ve çocuk bakımı (hıdâne)'],
      },
      {
        number: '06',
        titleTr: 'Cinâyât, Hudûd ve Yargılama Hukuku (Kitâbü’l-Akdıye)',
        arabicTitle: 'كتاب الجنايات والأقضية',
        volumeHint: 'Cilt 6',
        subtopics: ['Kısas ve diyet ölçüleri', 'Kadıların yargı usûlü', 'Şahitlik ve yeminle hüküm'],
      },
      {
        number: '07',
        titleTr: 'Mukayeseli Münazaralar ve İstihsânın İptali',
        arabicTitle: 'كتاب اختلاف العراقيين وإبطال الاستحسان',
        volumeHint: 'Cilt 7–8',
        subtopics: ['Ebû Hanîfe–İbn Ebî Leylâ ihtilafı', 'İmâm Mâlik’le fıkhî tartışmalar', 'Cimâu’l-İlm ve İbtâlü’l-İstihsân'],
      },
    ],
  },

  'el-mudevvene': {
    workId: 'el-mudevvene',
    editionNote: 'Sahnûn b. Saîd derlemesi (İbnü’l-Kâsım’ın İmâm Mâlik’ten mesâil rivayeti)',
    chapters: [
      {
        number: '01',
        titleTr: 'Tahâret, Namaz, Cenaze ve Zekât Mesâili',
        arabicTitle: 'كتاب الطهارة والصلاة والزكاة',
        volumeHint: 'Cilt 1',
        subtopics: ['Medine amelinde abdest ve namaz', 'Namazda irsâl (elleri salma)', 'Ticaret ve ziraat zekâtı'],
      },
      {
        number: '02',
        titleTr: 'Oruç, İ’tikâf, Hac, Kurban ve Cihad',
        arabicTitle: 'كتاب الصيام والحج والجهاد',
        volumeHint: 'Cilt 1–2',
        subtopics: ['Ramazan orucunu bozan hâller', 'Hacda ihram yasakları', 'Devletler hukuku ve eman'],
      },
      {
        number: '03',
        titleTr: 'Nikâh, Talâk, Muhâlea, Îlâ ve Radâ’',
        arabicTitle: 'كتاب النكاح والطلاق',
        volumeHint: 'Cilt 2',
        subtopics: ['Velî ve sadâk (mehir) hükümleri', 'Zarar sebebiyle tefrik (boşama)', 'Nafaka ve hıdâne'],
      },
      {
        number: '04',
        titleTr: 'Alım-Satım, Selem, Sarf ve Garar Yasakları',
        arabicTitle: 'كتاب البيوع والسلم والصرف',
        volumeHint: 'Cilt 3',
        subtopics: ['Büyû’u’l-âcâl ve sedd-i zerâi’', 'Vadeli satış ve selem', 'Ayıp muhayyerliği'],
      },
      {
        number: '05',
        titleTr: 'İcâre, Kırâd, Şirket, Rehin ve Vakıf',
        arabicTitle: 'كتاب الإجارة والقراض والشركة',
        volumeHint: 'Cilt 3–4',
        subtopics: ['Emeğe ve mala dayalı ortaklıklar', 'Rehinde kabz ve teminat', 'Habs (vakıf) hükümleri'],
      },
      {
        number: '06',
        titleTr: 'Yargı, Şahitlik, Gasb, Şuf’a ve Cinâyât',
        arabicTitle: 'كتاب الأقضية والشهادات والديات',
        volumeHint: 'Cilt 4',
        subtopics: ['Bir şahit ve yeminle hüküm', 'Komşuluk ve hissedarlık şuf’ası', 'Kısas ve diyet mesâili'],
      },
    ],
  },

  'el-mebsut': {
    workId: 'el-mebsut',
    editionNote: 'Şemsüleimme es-Serahsî’nin 30 ciltlik Zâhirü’r-Rivâye şerhi tertibi',
    chapters: [
      {
        number: '01',
        titleTr: 'Namaz, Tahâret, Zekât, Oruç ve Hac (İbâdât)',
        arabicTitle: 'كتاب الصلاة والزكاة والصوم والمناسك',
        volumeHint: 'Cilt 1–4',
        subtopics: ['Abdestin farzları ve mestlere mesh', 'Zekâtta temlîk ve kıymet', 'Hac ve kurban ibadetleri'],
      },
      {
        number: '02',
        titleTr: 'Nikâh, Talâk, Nafaka ve Aile Hukuku',
        arabicTitle: 'كتاب النكاح والطلاق',
        volumeHint: 'Cilt 4–7',
        subtopics: ['Kadının kendi nikâhını akdetmesi', 'Kefâet (denklik) ölçütleri', 'Talâk, iddet ve nesep'],
      },
      {
        number: '03',
        titleTr: 'Hudûd, Hırsızlık ve Devletler Hukuku (Kitâbü’s-Siyer)',
        arabicTitle: 'كتاب السير والحدود',
        volumeHint: 'Cilt 9–10',
        subtopics: ['Uluslararası anlaşmalar ve eman', 'Harb ve barış hukuku', 'İslam hukukunda kamu düzeni'],
      },
      {
        number: '04',
        titleTr: 'Alım-Satım, Selem, İstisnâ’, Sarf ve İcâre',
        arabicTitle: 'كتاب البيوع والصرف والإجارات',
        volumeHint: 'Cilt 12–16',
        subtopics: ['Sahih, fâsid ve bâtıl akit ayrımı', 'İstihsânla selem ve istisnâ’', 'Kira ve işçi hakları'],
      },
      {
        number: '05',
        titleTr: 'Yargı, Şahitlik, Vekâlet, Kefâlet ve Şirketler',
        arabicTitle: 'كتاب أدب القاضي والشهادات والشركة',
        volumeHint: 'Cilt 16–22',
        subtopics: ['Kadıların muhakeme etiği', 'Mudârebe ve inân ortaklığı', 'Kefâlet, havâle ve sulh'],
      },
      {
        number: '06',
        titleTr: 'Müzâraa, İkrâh, Hacr, Cinâyât ve Ferâiz',
        arabicTitle: 'كتاب المزارعة والإكراه والديات والفرائض',
        volumeHint: 'Cilt 23–30',
        subtopics: ['Ziraî ortaklık ve vakıf', 'İkrâhın hukukî işlemlere etkisi', 'Diyet, vasiyet ve miras'],
      },
    ],
  },

  'bedayius-sanayi': {
    workId: 'bedayius-sanayi',
    editionNote: 'Alâeddin el-Kâsânî’nin rükün-şart-hüküm sistematiğine göre 7 ciltlik tertibi',
    chapters: [
      {
        number: '01',
        titleTr: 'Tahâret, Namaz ve Cenaze Hükümleri',
        arabicTitle: 'كتاب الطهارة والصلاة',
        volumeHint: 'Cilt 1',
        subtopics: ['Temizliğin rükün ve şartları', 'Namazın rükün, vâcip ve müfsitleri', 'Sefer ve cuma namazı'],
      },
      {
        number: '02',
        titleTr: 'Zekât, Oruç, Hac ve Nikâh Kurumu',
        arabicTitle: 'كتاب الزكاة والصوم والحج والنكاح',
        volumeHint: 'Cilt 2',
        subtopics: ['Nisâb, havelân-ı havl ve temlîk', 'Nikâhın rüknü, şartları ve velâyet', 'Mehir ve kefâet'],
      },
      {
        number: '03',
        titleTr: 'Talâk, İddet, Nafaka ve Aile Çözülmesi',
        arabicTitle: 'كتاب الطلاق والنفقة',
        volumeHint: 'Cilt 3–4',
        subtopics: ['Sünnî ve bid’î talâk', 'Hul’ ve tefrik yolları', 'Nafaka ve hıdâne yükümlülüğü'],
      },
      {
        number: '04',
        titleTr: 'İcâre, Alım-Satım, Şuf’a ve Borçlar Hukuku',
        arabicTitle: 'كتاب البيوع والإجارة والشفعة',
        volumeHint: 'Cilt 4–5',
        subtopics: ['Akdin in’ikad, sıhhat, nefâz ve lüzum şartları', 'Fâsid ve bâtıl akit teorisi', 'Muhayyerlikler ve istisnâ’'],
      },
      {
        number: '05',
        titleTr: 'Şirketler, Vekâlet, Kefâlet, Rehin, Hibe ve Vakıf',
        arabicTitle: 'كتاب الشركة والوكالة والرهن والوقف',
        volumeHint: 'Cilt 6',
        subtopics: ['Ticaret ortaklıkları ve mudârebe', 'Rehin ve emanet sorumluluğu', 'Vakfın rükün ve şartları'],
      },
      {
        number: '06',
        titleTr: 'Yargı, Hudûd, Cinâyât, Gasb ve Vasiyet',
        arabicTitle: 'كتاب القضاء والحدود والجنايات والوصايا',
        volumeHint: 'Cilt 7',
        subtopics: ['Yargılama ve ispat hukuku', 'Tazmîn ve gasb sorumluluğu', 'Ceza ve vasiyet hükümleri'],
      },
    ],
  },

  'el-hidaye': {
    workId: 'el-hidaye',
    editionNote: 'Burhâneddin el-Merğînânî’nin klasik medrese müfredatı 4 ciltlik tertibi',
    chapters: [
      {
        number: '01',
        titleTr: 'Tahâret, Namaz, Zekât, Oruç ve Hac (İbâdât)',
        arabicTitle: 'كتاب الطهارة والصلاة والزكاة والصوم والحج',
        volumeHint: 'Cilt 1',
        subtopics: ['Abdest, gusül ve teyemmüm', 'Namazın rükünleri ve seferîlik', 'Zekât, oruç ve hac menâsiki'],
      },
      {
        number: '02',
        titleTr: 'Nikâh, Radâ’, Talâk, Nafaka, Yemin ve Hudûd',
        arabicTitle: 'كتاب النكاح والطلاق والأيمان والحدود',
        volumeHint: 'Cilt 1–2',
        subtopics: ['Nikâh akdi, mehir ve kefâet', 'Boşanma, iddet ve nafaka', 'Yemin keffâreti ve had cezaları'],
      },
      {
        number: '03',
        titleTr: 'Siyer, Vakıf, Alım-Satım, Sarf ve Kefâlet',
        arabicTitle: 'كتاب السير والوقف والبيوع والصرف',
        volumeHint: 'Cilt 2–3',
        subtopics: ['Devletler hukuku ve vakıf', 'Satım akdi, muhayyerlik ve fâsid satış', 'Selem, ribâ ve sarf hükümleri'],
      },
      {
        number: '04',
        titleTr: 'Yargı, Şahitlik, Vekâlet, Sulh, Mudârebe ve İcâre',
        arabicTitle: 'كتاب أدب القاضي والشهادات والوكالة والإجارة',
        volumeHint: 'Cilt 3',
        subtopics: ['Muhakeme usûlü ve beyyine', 'Vekâlet, havâle ve sulh', 'Kira, hibe ve vedîa'],
      },
      {
        number: '05',
        titleTr: 'Şuf’a, Taksim, Müzâraa, Gasb, İkrâh ve Hacr',
        arabicTitle: 'كتاب الشفعة والغصب والإكراه والحجر',
        volumeHint: 'Cilt 4',
        subtopics: ['Önalım hakkı (şuf’a)', 'Haksız fiil ve tazminat', 'Ehliyet kısıtlaması (hacr)'],
      },
      {
        number: '06',
        titleTr: 'Rehin, Cinâyât, Diyetler, Kerâhiyet ve Vasiyetler',
        arabicTitle: 'كتاب الرهن والجنايات والديات والوصايا',
        volumeHint: 'Cilt 4',
        subtopics: ['Rehin akdi ve helâk sorumluluğu', 'Kısas ve diyet hükümleri', 'Günlük helâl-haram (kerâhiyet) ve vasiyet'],
      },
    ],
  },

  'el-mugni': {
    workId: 'el-mugni',
    editionNote: 'İbn Kudâme el-Makdisî’nin 15 ciltlik mukayeseli Hanbelî fıkıh ansiklopedisi tertibi',
    chapters: [
      {
        number: '01',
        titleTr: 'Tahâret, Namaz ve Cenaze (Mukayeseli İbâdât)',
        arabicTitle: 'كتاب الطهارة والصلاة والجنائز',
        volumeHint: 'Cilt 1–3',
        subtopics: ['Sular, abdest ve mesh hükümleri', 'Cemaat, sefer ve cem’ namazı', 'Cenaze hükümleri'],
      },
      {
        number: '02',
        titleTr: 'Zekât, Oruç, İ’tikâf ve Hac Kitapları',
        arabicTitle: 'كتاب الزكاة والصيام والحج',
        volumeHint: 'Cilt 4–5',
        subtopics: ['Zekât malları ve taksimi', 'Oruç ruhsatları ve keffâret', 'Hac ve umre ihtilafları'],
      },
      {
        number: '03',
        titleTr: 'Alım-Satım, Selem, Karz, Rehin ve Şirketler',
        arabicTitle: 'كتاب البيوع والسلم والرهن والشركة',
        volumeHint: 'Cilt 6–7',
        subtopics: ['Akitlerde şart serbestisi teorisi', 'Ribâ, îyne ve garar tahlili', 'İflas, hacir, vekâlet ve ortaklıklar'],
      },
      {
        number: '04',
        titleTr: 'İcâre, Vakıf, Hibe, Vasiyet ve Ferâiz',
        arabicTitle: 'كتاب الإجارة والوقف والهبة والوصايا والفرائض',
        volumeHint: 'Cilt 8–9',
        subtopics: ['Kira ve iş sözleşmeleri', 'Vakıf ve hibe kuralları', 'Miras hukuku ve vasiyet sınırları'],
      },
      {
        number: '05',
        titleTr: 'Nikâh, Sadâk, Hul’, Talâk, İddet ve Nafaka',
        arabicTitle: 'كتاب النكاح والصداق والطلاق والنفقة',
        volumeHint: 'Cilt 9–11',
        subtopics: ['Nikâh şartları ve evlilik sözleşmesinde şartlar', 'Talâk türleri ve ric’at', 'Nafaka ve çocuk velâyeti'],
      },
      {
        number: '06',
        titleTr: 'Cinâyât, Hudûd, Cihad, Yargı ve Şahitlik',
        arabicTitle: 'كتاب الجنايات والحدود والقضاء والشهادات',
        volumeHint: 'Cilt 11–14',
        subtopics: ['Kısas, diyet ve ta’zîr', 'Yargılama usûlü ve ispat', 'Dört mezhep ve selef görüşleri mukayesesi'],
      },
    ],
  },

  'el-mecmu': {
    workId: 'el-mecmu',
    editionNote: 'İmâm en-Nevevî’nin Şerhu’l-Mühezzeb (Sübkî ve Mutîî tekmileleriyle) tertibi',
    chapters: [
      {
        number: '01',
        titleTr: 'İlim Âdâbı, Fetva Usûlü ve Tahâret Kitabı',
        arabicTitle: 'مقدمة المجموع وكتاب الطهارة',
        volumeHint: 'Cilt 1–2',
        subtopics: ['Müftî ve müsteftî âdâbı', 'Şâfiî mezhebi tercih ıstılahları', 'Sular, abdest, gusül ve teyemmüm'],
      },
      {
        number: '02',
        titleTr: 'Namaz, Seferîlik, Cuma ve Cenaze',
        arabicTitle: 'كتاب الصلاة والجنائز',
        volumeHint: 'Cilt 3–5',
        subtopics: ['Namaz vakitleri ve rükünleri', 'Seferde kasr ve cem’ hükümleri', 'Cemaat ve cuma namazı'],
      },
      {
        number: '03',
        titleTr: 'Zekât, Oruç, İ’tikâf ve Hac (Nevevî’nin Bizzat Şerhi)',
        arabicTitle: 'كتاب الزكاة والصيام والحج',
        volumeHint: 'Cilt 5–8',
        subtopics: ['Zekât nisâbı ve borçların etkisi', 'Oruç ve ramazan ahkâmı', 'Hac ve kurban mukayesesi'],
      },
      {
        number: '04',
        titleTr: 'Alım-Satım, Ribâ, Selem, Rehin ve İcâre',
        arabicTitle: 'كتاب البيوع والربا والسلم والإجارة',
        volumeHint: 'Cilt 9–15',
        subtopics: ['Meclis muhayyerliği ve ribâ illeti', 'Havaleler, kefâlet ve şirketler', 'Kira, âriyet ve şuf’a'],
      },
      {
        number: '05',
        titleTr: 'Nikâh, Talâk, Nafaka, Cinâyât ve Yargı',
        arabicTitle: 'كتاب النكاح والطلاق والجنايات والأقضية',
        volumeHint: 'Cilt 16–20',
        subtopics: ['Velî, mehir ve talâk bahisleri', 'Nafaka ve aile hukuku', 'Ceza ve yargılama usûlü'],
      },
    ],
  },

  'el-muvafakat': {
    workId: 'el-muvafakat',
    editionNote: 'Ebû İshâk eş-Şâtıbî’nin 5 ana kitaptan oluşan Makâsıd ve Usûl mimarisi',
    chapters: [
      {
        number: '01',
        titleTr: 'On Üç Metodolojik Mukaddime (Usûlün Kat’iyeti)',
        arabicTitle: 'المقدمات الثلاث عشرة',
        volumeHint: 'Cilt 1',
        subtopics: ['Fıkıh usûlünün kesinlik (kat’iyet) temeli', 'İstikrâ-i ma’nevî (tümevarım) metodu', 'İlmin amele yönelik gayesi'],
      },
      {
        number: '02',
        titleTr: 'Kitâbü’l-Ahkâm — Teklîfî ve Vaz’î Hükümler',
        arabicTitle: 'كتاب الأحكام',
        volumeHint: 'Cilt 1',
        subtopics: ['Azîmet ve ruhsat dengesi', 'Sebep, şart ve mâni teorisi', 'Sıhhat ve butlân'],
      },
      {
        number: '03',
        titleTr: 'Kitâbü’l-Makâsıd — Şâri’in Gayeleri (Zarûriyyât–Hâciyyât–Tahsîniyyât)',
        arabicTitle: 'كتاب المقاصد',
        volumeHint: 'Cilt 2',
        subtopics: ['Beş temel değerin (din, can, akıl, nesil, mal) korunması', 'Mükellefin maksatları ve hilelerin hükmü', 'Maslahat–mefsedet dengesi'],
      },
      {
        number: '04',
        titleTr: 'Kitâbü’l-Edille — Kur’ân ve Sünnet Bütünlüğü',
        arabicTitle: 'كتاب الأدلة الشرعية',
        volumeHint: 'Cilt 3',
        subtopics: ['Mekkî ve Medenî âyetlerin usûlî ilişkisi', 'Müteşâbih, nesh ve emir-nehiy', 'Sünnetin Kur’ân’a arzı'],
      },
      {
        number: '05',
        titleTr: 'Kitâbü’l-İctihâd ve’t-Taklîd — Tahkîku’l-Menât ve Fetva',
        arabicTitle: 'كتاب الاجتهاد والتقليد',
        volumeHint: 'Cilt 4',
        subtopics: ['Müçtehitte aranan makâsıd bilgisi', 'Tahkîku’l-menât (hükmün vâkıaya tatbiki)', 'Fetva âdâbı ve ihtilaf yönetimi'],
      },
    ],
  },

  'reddül-muhtar': {
    workId: 'reddül-muhtar',
    editionNote: 'İbn Âbidîn’in ed-Dürrü’l-Muhtâr üzerine 6 ciltlik hâşiye tertibi',
    chapters: [
      {
        number: '01',
        titleTr: 'Mukaddime (Mezhep Tabakaları ve Fetva Usûlü) ile Tahâret',
        arabicTitle: 'مقدمة رد المحتار وكتاب الطهارة',
        volumeHint: 'Cilt 1',
        subtopics: ['Hanefî fukahâ tabakaları ve tercih kuralları', 'Örfün değişmesiyle ahkâmın değişimi', 'Tahâret ve namazın şartları'],
      },
      {
        number: '02',
        titleTr: 'Namaz, Zekât, Oruç ve Hac Bölümleri',
        arabicTitle: 'كتاب الصلاة والزكاة والصوم والحج',
        volumeHint: 'Cilt 1–2',
        subtopics: ['Sefer, cuma ve vitir namazı', 'Zekâtta nisâb ve borç mahsubu', 'Oruç ve hac ahkâmı'],
      },
      {
        number: '03',
        titleTr: 'Nikâh, Talâk, Nafaka ve Aile Hukuku',
        arabicTitle: 'كتاب النكاح والطلاق',
        volumeHint: 'Cilt 3',
        subtopics: ['Nikâhta velâyet ve kefâet', 'Şarta bağlı talâk ve ric’at', 'Nafaka, iddet ve hıdâne'],
      },
      {
        number: '04',
        titleTr: 'Hudûd, Siyer, Vakıf ve Alım-Satım (Kitâbü’l-Büyû’)',
        arabicTitle: 'كتاب الوقف والبيوع',
        volumeHint: 'Cilt 4–5',
        subtopics: ['Para vakıfları ve Osmanlı uygulaması', 'Bey’ bi’l-vefâ, istisnâ’ ve selem', 'Kefâlet, havâle ve yargılama'],
      },
      {
        number: '05',
        titleTr: 'Vekâlet, Şirket, İcâre, Gasb, Şuf’a ve Hazr u İbâha',
        arabicTitle: 'كتاب الإجارة والغصب والحظر والإباحة',
        volumeHint: 'Cilt 5–6',
        subtopics: ['Kira sözleşmeleri ve tazmin', 'Helâl-haram ve günlük hayat âdâbı', 'Cinâyât, vasiyet ve ferâiz'],
      },
    ],
  },

  mecelle: {
    workId: 'mecelle',
    editionNote: '1869–1876 Osmanlı Medenî Kanunu — Mukaddime ve 16 Kitap (1851 Madde)',
    chapters: [
      {
        number: '00',
        titleTr: 'Mukaddime — Fıkıh İlminin Tarifi ve 99 Küllî Kaide',
        arabicTitle: 'المقدمة والقواعد الفقهية الكلية',
        volumeHint: 'Madde 1–100',
        subtopics: ['Umûr maksatlarına göredir (md. 2)', 'Meşakkat teysîri celb eder (md. 17)', 'Zarar izâle olunur ve âdet muhakkemdir'],
      },
      {
        number: '01',
        titleTr: 'Kitâbü’l-Büyû’ (Alım-Satım Hukuku)',
        arabicTitle: 'كتاب البيوع',
        volumeHint: 'Madde 101–403',
        subtopics: ['Îcab, kabul ve meclis şartları', 'Selem, istisnâ’ ve bey’ bi’l-vefâ', 'Şart, ayıp ve rü’yet muhayyerliği'],
      },
      {
        number: '02',
        titleTr: 'Kitâbü’l-İcârât (Kira ve İş Sözleşmeleri)',
        arabicTitle: 'كتاب الإجارات',
        volumeHint: 'Madde 404–611',
        subtopics: ['Mal ve emek kirası (ecîr-i hâs / müşterek)', 'Kira bedeli ve süre', 'Fesih ve tazmin sorumluluğu'],
      },
      {
        number: '03',
        titleTr: 'Kitâbü’l-Kefâle, Havâle, Rehn ve Emânât',
        arabicTitle: 'كتاب الكفالة والحوالة والرهن والأمانات',
        volumeHint: 'Madde 612–832',
        subtopics: ['Kişisel teminat ve borç nakli', 'Rehinde kabz ve teminat hakları', 'Vedîa ve âriyet sorumluluğu'],
      },
      {
        number: '04',
        titleTr: 'Kitâbü’l-Hibe, Gasb u İtlâf, Hacr, İkrâh ve Şuf’a',
        arabicTitle: 'كتاب الهبة والغصب والحجر والشفعة',
        volumeHint: 'Madde 833–1044',
        subtopics: ['Bağış ve rücû şartları', 'Haksız fiil ve doğrudan/dolaylı zarar tazmini', 'Ehliyet kısıtlaması ve önalım hakkı'],
      },
      {
        number: '05',
        titleTr: 'Kitâbü’ş-Şirket, Vekâlet, Sulh u İbrâ ve İkrâr',
        arabicTitle: 'كتاب الشركة والوكالة والصلح والإقرار',
        volumeHint: 'Madde 1045–1612',
        subtopics: ['Mülk ve akit şirketleri (mudârebe dâhil)', 'Temsil yetkisi ve vekilin sorumluluğu', 'Sulh, ibrâ ve ikrârın bağlayıcılığı'],
      },
      {
        number: '06',
        titleTr: 'Kitâbü’d-Da’vâ, Beyyinât ve Kazâ (Yargılama Usûlü)',
        arabicTitle: 'كتاب الدعوى والبينات والقضاء',
        volumeHint: 'Madde 1613–1851',
        subtopics: ['Dava şartları ve zamanaşımı', 'Şahitlik, yazılı belge ve yemin', 'Hâkimin vasıfları ve hüküm usûlü'],
      },
    ],
  },

  'bilmen-kamus': {
    workId: 'bilmen-kamus',
    editionNote: 'Ömer Nasuhi Bilmen’in 8 ciltlik Türkçe İslam Hukuku Ansiklopedisi tertibi',
    chapters: [
      {
        number: '01',
        titleTr: 'Fıkıh Usûlü, Hükümler ve Istılahlar Mukaddimesi',
        arabicTitle: 'مقدمة أصول الفقه والاصطلاحات',
        volumeHint: 'Cilt 1',
        subtopics: ['Edille-i şer’iyye ve ictihâd tabakaları', 'Fıkhî kavramlar sözlüğü', 'İslam hukukunun kaynakları'],
      },
      {
        number: '02',
        titleTr: 'Münâkehât ve Müfârakât (Aile Hukuku)',
        arabicTitle: 'كتاب المناكحات والمفارقات',
        volumeHint: 'Cilt 2',
        subtopics: ['Nikâh, velâyet, kefâet ve mehir', 'Talâk, hul’, tefrik ve iddet', 'Nesep, nafaka ve hıdâne'],
      },
      {
        number: '03',
        titleTr: 'Ukûbât — Ceza, Cinâyât ve Devletler Hukuku',
        arabicTitle: 'كتاب العقوبات والسير',
        volumeHint: 'Cilt 3',
        subtopics: ['Had, kısas, diyet ve ta’zîr', 'Harb ve barış hukuku', 'Kamu düzeni ve vatandaşlık'],
      },
      {
        number: '04',
        titleTr: 'Vesâyâ, Ferâiz ve Vakıf Hukuku',
        arabicTitle: 'كتاب الوصايا والفرائض والوقف',
        volumeHint: 'Cilt 4–5',
        subtopics: ['Vasiyetin üçte bir sınırı', 'Miras hukuku ve pay hesapları', 'Vakıf müessesesi ve türleri'],
      },
      {
        number: '05',
        titleTr: 'Muâmelât — Büyû’, İcâre, Şirket, Kefâlet ve Rehin',
        arabicTitle: 'كتاب المعاملات والبيوع والإجارة',
        volumeHint: 'Cilt 6–7',
        subtopics: ['Satım, selem, istisnâ’ ve sarf', 'Kira, ortaklık, vekâlet ve hibe', 'Gasb, itlâf ve şuf’a'],
      },
      {
        number: '06',
        titleTr: 'Muhâkemât — Dava, İspat ve Kazâ Hukuku',
        arabicTitle: 'كتاب الدعوى والبينات والقضاء',
        volumeHint: 'Cilt 8',
        subtopics: ['Yargı teşkilatı ve hâkimlik', 'Şahitlik, ikrâr ve yemin', 'Tahkim ve sulh usûlü'],
      },
    ],
  },

  'zerka-medhal': {
    workId: 'zerka-medhal',
    editionNote: 'Mustafa Ahmed ez-Zerkâ’nın 2 ciltlik genel fıkıh nazariyesi tertibi',
    chapters: [
      {
        number: '01',
        titleTr: 'İslam Fıkhının Tarihi, Kaynakları ve Edvârı',
        arabicTitle: 'تاريخ الفقه الإسلامي وأدواره',
        volumeHint: 'Cilt 1',
        subtopics: ['Teşrî, tedvin ve mezheplerin teşekkülü', 'Fıkıh ile kanunlaştırma ilişkisi', 'Örf ve maslahatın hukukî rolü'],
      },
      {
        number: '02',
        titleTr: 'Mülkiyet, Mal ve Hak Nazariyesi',
        arabicTitle: 'نظرية المال والملكية والحق',
        volumeHint: 'Cilt 1',
        subtopics: ['Mütekavvim ve gayrimütekavvim mal', 'Gayrimaddi haklar ve telif hakkı', 'Hakkın kötüye kullanılması yasağı'],
      },
      {
        number: '03',
        titleTr: 'Genel Akit ve İrade Beyanı Nazariyesi',
        arabicTitle: 'النظرية العامة للعقد',
        volumeHint: 'Cilt 1–2',
        subtopics: ['Akdin kuruluşu ve rıza bozuklukları', 'İktiran eden şartlar ve sözleşme serbestisi', 'Fesih, ikâle ve butlân'],
      },
      {
        number: '04',
        titleTr: 'Ehliyet, Temsil ve Hukukî Sorumluluk',
        arabicTitle: 'نظرية الأهلية والنيابة والضمان',
        volumeHint: 'Cilt 2',
        subtopics: ['Vücûb ve edâ ehliyeti', 'Tüzel kişilik (şahsiyet-i hükmiyye)', 'Haksız fiil ve akdî tazminat'],
      },
      {
        number: '05',
        titleTr: 'Küllî Fıkıh Kaideleri ve Modern Tatbikat',
        arabicTitle: 'القواعد الفقهية الكلية وتطبيقاتها',
        volumeHint: 'Cilt 2',
        subtopics: ['Mecelle kaidelerinin sistematik tahlili', 'Çağdaş sigorta ve ticaret değerlendirmesi', 'İçtihadın yenilenme ilkeleri'],
      },
    ],
  },

  'ebu-zehra-usul': {
    workId: 'ebu-zehra-usul',
    editionNote: 'Muhammed Ebû Zehra’nın çağdaş fıkıh usûlü ders tertibi',
    chapters: [
      {
        number: '01',
        titleTr: 'Fıkıh Usûlünün Konusu, Tarihçesi ve İki Ana Metot',
        arabicTitle: 'مقدمة في تاريخ علم أصول الفقه ومناهجه',
        volumeHint: 'Bölüm 1',
        subtopics: ['Mütekellimîn (Şâfiî) ve Fukahâ (Hanefî) metodu', 'Memzûc (karma) eserler geleneği'],
      },
      {
        number: '02',
        titleTr: 'Şer’î Hüküm, Hâkim, Mahkûmün Fîh ve Ehliyet',
        arabicTitle: 'الحكم الشرعي والأهلية',
        volumeHint: 'Bölüm 2',
        subtopics: ['Teklîfî ve vaz’î hükümler', 'Azîmet–ruhsat ayrımı', 'Ehliyet arızaları (semâvî ve mükteseb)'],
      },
      {
        number: '03',
        titleTr: 'Lafızların Mânaya Delaleti ve Yorum Kuralları',
        arabicTitle: 'دلالات الألفاظ على المعاني',
        volumeHint: 'Bölüm 3',
        subtopics: ['İbâre, işâre, delâlet ve iktizâ', 'Zâhir, nass, müfesser ve muhkem', 'Âm, hâs, mutlak ve mukayyed'],
      },
      {
        number: '04',
        titleTr: 'Aslî ve Fer’î Şer’î Deliller',
        arabicTitle: 'الأدلة الشرعية الأصلية والتبعية',
        volumeHint: 'Bölüm 4',
        subtopics: ['Kitap, Sünnet, İcmâ ve Kıyâs', 'İstihsân, Mesâlih-i Mürsele ve Sedd-i Zerâi’', 'Örf, İstishâb ve Sahâbe Kavli'],
      },
      {
        number: '05',
        titleTr: 'Makâsıdü’ş-Şerîa, Teâruz-Tercih ve İctihâd',
        arabicTitle: 'مقاصد الشريعة والتعارض والاجتهاد',
        volumeHint: 'Bölüm 5',
        subtopics: ['Deliller arası çatışmayı giderme', 'İctihâdın şartları ve bölünebilirliği', 'Taklid ve telfîk sınırları'],
      },
    ],
  },

  'karaman-mukayeseli': {
    workId: 'karaman-mukayeseli',
    editionNote: 'Hayrettin Karaman’ın 3 ciltlik Mukayeseli İslam Hukuku sistematik tertibi',
    chapters: [
      {
        number: '01',
        titleTr: 'İslam Hukukuna Giriş, Kaynaklar ve Kamu Hukuku',
        arabicTitle: 'المدخل إلى الفقه الإسلامي والقانون العام',
        volumeHint: 'Cilt 1',
        subtopics: ['İslam hukuku ekolleri ve kanunlaştırma', 'Anayasa, idare ve devletler hukuku', 'Ceza hukuku ilkeleri'],
      },
      {
        number: '02',
        titleTr: 'Şahıs ve Aile Hukuku (Mukayeseli)',
        arabicTitle: 'الأحوال الشخصية والأسرة',
        volumeHint: 'Cilt 1',
        subtopics: ['Gerçek ve tüzel kişilik', 'Nişan, evlenme, boşanma ve velâyet', 'Miras hukuku mukayesesi'],
      },
      {
        number: '03',
        titleTr: 'Borçlar Hukuku — Genel Hükümler ve Akit Nazariyesi',
        arabicTitle: 'النظرية العامة للالتزامات والعقود',
        volumeHint: 'Cilt 2',
        subtopics: ['Sözleşmenin kuruluşu ve geçersizlik halleri', 'Haksız fiil ve sebepsiz zenginleşme', 'Borçların ifası ve sona ermesi'],
      },
      {
        number: '04',
        titleTr: 'Özel Borç İlişkileri — Satım, Kira, Şirket ve Bankacılık',
        arabicTitle: 'العقود المسماة والمعاملات المالية المعاصرة',
        volumeHint: 'Cilt 2–3',
        subtopics: ['Satım, selem, istisnâ’ ve murâbaha', 'İslam ticaret ortaklıkları', 'Çağdaş finans ve sigorta uygulamaları'],
      },
      {
        number: '05',
        titleTr: 'Eşya Hukuku, Vakıf ve Yargılama Usûlü',
        arabicTitle: 'الأموال والملكية والوقف والقضاء',
        volumeHint: 'Cilt 3',
        subtopics: ['Mülkiyet, sınırlı aynî haklar ve rehin', 'Vakıf ve kamu malları', 'İspat, dava ve yargılama'],
      },
    ],
  },

  'zuhayli-fikih': {
    workId: 'zuhayli-fikih',
    editionNote: 'Vehbe ez-Zühaylî’nin 10 ciltlik el-Fıkhu’l-İslâmî ve Edilletüh tertibi',
    chapters: [
      {
        number: '01',
        titleTr: 'Fıkha Giriş, Tahâret ve Namaz (İbâdât I)',
        arabicTitle: 'القسم الأول: الطهارة والصلاة',
        volumeHint: 'Cilt 1–2',
        subtopics: ['Sekiz fıkıh ekolüne genel bakış', 'Temizlik ve namaz ahkâmı', 'Sefer, cuma ve cenaze'],
      },
      {
        number: '02',
        titleTr: 'Oruç, Zekât, Hac, Yemin ve Helâl-Haram (İbâdât II)',
        arabicTitle: 'الصيام والزكاة والحج والأيمان',
        volumeHint: 'Cilt 3–4',
        subtopics: ['Güncel zekât (hisse senedi, gelir) meseleleri', 'Oruç ve tıp uygulamaları', 'Hac ve kurban mukayesesi'],
      },
      {
        number: '03',
        titleTr: 'Genel Akit Nazariyesi ve Mali Muâmelât',
        arabicTitle: 'نظرية العقد والمعاملات المالية',
        volumeHint: 'Cilt 4–5',
        subtopics: ['Satım, selem, istisnâ’, icâre ve şirketler', 'Çağdaş faizsiz bankacılık ve murâbaha', 'Rehin, kefâlet, vekâlet ve sigorta'],
      },
      {
        number: '04',
        titleTr: 'Mülkiyet, Şuf’a, Vakıf, Ceza ve Yargı Hukuku',
        arabicTitle: 'الملكية والوقف والعقوبات والقضاء',
        volumeHint: 'Cilt 6–8',
        subtopics: ['Mülkiyet ve telif hakları', 'Hudûd, kısas ve ta’zîr', 'Devletler hukuku ve yargılama'],
      },
      {
        number: '05',
        titleTr: 'Aile Hukuku, Vasiyet ve Miras (el-Ahvâlü’ş-Şahsiyye)',
        arabicTitle: 'الأحوال الشخصية والوصايا والمواريث',
        volumeHint: 'Cilt 9–10',
        subtopics: ['Nikâh, mehir, talâk ve güncel aile kanunları', 'Nesep, nafaka ve hıdâne', 'Vasiyet ve miras taksimi'],
      },
    ],
  },

  'zeydan-veciz': {
    workId: 'zeydan-veciz',
    editionNote: 'Abdülkerîm Zeydân’ın dört bölümlü sistematik usûl tertibi',
    chapters: [
      {
        number: '01',
        titleTr: 'Birinci Kısım — Şer’î Hüküm, Hâkim ve Mükellef',
        arabicTitle: 'الباب الأول: الحكم الشرعي',
        volumeHint: 'Kısım 1',
        subtopics: ['Teklîfî ve vaz’î hükümler', 'Ehliyet ve ehliyet arızaları', 'Azîmet ve ruhsat'],
      },
      {
        number: '02',
        titleTr: 'İkinci Kısım — Şer’î Hükümlerin Kaynakları (Edille)',
        arabicTitle: 'الباب الثاني: مصادر الأحكام الشرعية',
        volumeHint: 'Kısım 2',
        subtopics: ['Kur’ân, Sünnet, İcmâ ve Kıyâs', 'İstihsân, Mesâlih-i Mürsele, Örf ve İstishâb', 'Sedd-i Zerâi’ ve Şer’u Men Kablenâ'],
      },
      {
        number: '03',
        titleTr: 'Üçüncü Kısım — Yorum Metodolojisi ve Makâsıd',
        arabicTitle: 'الباب الثالث: طرق استنباط الأحكام ومقاصد الشريعة',
        volumeHint: 'Kısım 3',
        subtopics: ['Lafızların açıklık-kapalılık dereceleri', 'Mefhûmü’l-muvâfaka ve muhâlefe', 'Makâsıd ve küllî kaideler'],
      },
      {
        number: '04',
        titleTr: 'Dördüncü Kısım — İctihâd, Taklid, Teâruz ve Tercih',
        arabicTitle: 'الباب الرابع: الاجتهاد والتقليد والتعارض والترجيح',
        volumeHint: 'Kısım 4',
        subtopics: ['Müçtehidin şartları ve ictihâdın alanı', 'Deliller arası teâruzun çözümü', 'Nesh ve tercih ölçütleri'],
      },
    ],
  },

  'akgunduz-osmanli': {
    workId: 'akgunduz-osmanli',
    editionNote: 'Ahmet Akgündüz’ün 11 ciltlik Osmanlı Kanunnâmeleri kronolojik tertibi',
    chapters: [
      {
        number: '01',
        titleTr: 'Osmanlı Hukukuna Giriş ve Fatih Devri Kanunnâmeleri',
        arabicTitle: 'القوانين العثمانية في عهد السلطان محمد الفاتح',
        volumeHint: 'Cilt 1',
        subtopics: ['Şer’î hukuk–örfî hukuk bütünlüğü', 'Teşkilât ve ceza kanunnâmeleri', 'Siyâset-i şer’iyye zemini'],
      },
      {
        number: '02',
        titleTr: 'II. Bayezid ve Yavuz Sultan Selim Devri Kanunnâmeleri',
        arabicTitle: 'قوانين السلطان بايزيد الثاني وسليم الأول',
        volumeHint: 'Cilt 2–3',
        subtopics: ['Eyalet ve sancak tahrir kanunnâmeleri', 'İhtisab (belediye ve piyasa) düzenlemeleri', 'Vergi ve tımar rejimi'],
      },
      {
        number: '03',
        titleTr: 'Kanûnî Sultan Süleyman Devri Umûmî Kanunnâmeleri',
        arabicTitle: 'القانون العام في عهد السلطان سليمان القانوني',
        volumeHint: 'Cilt 4–7',
        subtopics: ['Ebüssuûd Efendi fetvaları ve arazi hukuku', 'Mîrî arazi ve vakıf dengesi', 'Ta’zîr cezaları ve yargı usûlü'],
      },
      {
        number: '04',
        titleTr: 'II. Selim, III. Murad ve 17. Yüzyıl Kanunnâmeleri',
        arabicTitle: 'القوانين العثمانية في القرن الحادي عشر الهجري',
        volumeHint: 'Cilt 8–11',
        subtopics: ['Adaletnâmeler ve mali ıslahatlar', 'Eyalet kanunnâmeleri mukayesesi', 'Arşiv belgeleri ve hukukî tahliller'],
      },
    ],
  },

  'bardakoglu-arastirmalar': {
    workId: 'bardakoglu-arastirmalar',
    editionNote: 'Ali Bardakoğlu’nun fıkıh metodolojisi ve güncel meseleler seçkisi tertibi',
    chapters: [
      {
        number: '01',
        titleTr: 'Fıkıh İlminin Mahiyeti, Din–Hukuk ve Ahlak İlişkisi',
        arabicTitle: 'ماهية الفقه وعلاقة الدين بالقانون والأخلاق',
        volumeHint: 'Bölüm 1',
        subtopics: ['Fıkhın dinamik yapısı ve tarihsel bağlamı', 'Diyânet ve kazâ ayrımı', 'Mezhep geleneğinin işlevi'],
      },
      {
        number: '02',
        titleTr: 'Hanefî Usûlünde İstihsân, Örf ve Makâsıd',
        arabicTitle: 'الاستحسان والعرف والمقاصد عند الحنفية',
        volumeHint: 'Bölüm 2',
        subtopics: ['Hakkaniyet ölçütü olarak istihsân', 'Sosyal değişim ve örfün hükme etkisi', 'Teysîr (kolaylaştırma) ilkeleri'],
      },
      {
        number: '03',
        titleTr: 'Aile Hukuku, Kadın ve Toplumsal Hayat Değerlendirmeleri',
        arabicTitle: 'فقه الأسرة والمجتمع المعاصر',
        volumeHint: 'Bölüm 3',
        subtopics: ['Evlilik ve boşanmada hukukî güvenceler', 'Klasik fetvaların bağlam analizi'],
      },
      {
        number: '04',
        titleTr: 'Çağdaş İktisat, Finans ve Kurumsal Fetva Metodolojisi',
        arabicTitle: 'منهجية الفتوى في المعاملات المعاصرة',
        volumeHint: 'Bölüm 4',
        subtopics: ['Modern ticaret ve finans enstrümanları', 'Toplu ictihâd ve fetva kurulları'],
      },
    ],
  },

  'el-ihtiyar-mevsili': {
    workId: 'el-ihtiyar-mevsili',
    editionNote: 'Abdullah el-Mevsılî’nin Mütûn-i Erbaa’dan el-Muhtâr üzerine 5 ciltlik şerhi',
    chapters: [
      {
        number: '01',
        titleTr: 'Tahâret, Namaz, Zekât, Oruç ve Hac (İbâdât)',
        arabicTitle: 'كتاب الطهارة والصلاة والزكاة والصوم والحج',
        volumeHint: 'Cilt 1',
        subtopics: ['Ebû Hanîfe tercihlerinin aklî ve naklî ta’lîli', 'Abdest, namaz ve sefer hükümleri', 'Zekât, oruç ve hac'],
      },
      {
        number: '02',
        titleTr: 'Alım-Satım, Sarf, Kefâlet, Havâle ve Yargı (Muâmelât I)',
        arabicTitle: 'كتاب البيوع والصرف والكفالة والقضاء',
        volumeHint: 'Cilt 2',
        subtopics: ['Satım akdinin rükün ve şartları', 'Selem, istisnâ’ ve muhayyerlikler', 'Yargılama, şahitlik ve vekâlet'],
      },
      {
        number: '03',
        titleTr: 'İcâre, Şirket, Vakıf, Hibe, Gasb, Şuf’a ve Nikâh',
        arabicTitle: 'كتاب الإجارة والوقف والشفعة والنكاح',
        volumeHint: 'Cilt 3',
        subtopics: ['Kira, şirket ve vakıf hükümleri', 'Nikâh, mehir, talâk ve nafaka'],
      },
      {
        number: '04',
        titleTr: 'Yemin, Hudûd, Siyer, Kerâhiyet ve Kurban',
        arabicTitle: 'كتاب الأيمان والحدود والسير والكراهية',
        volumeHint: 'Cilt 4',
        subtopics: ['Yemin ve nezir keffâreti', 'Kamu hukuku ve siyer', 'Günlük helâl-haram (kerâhiyet)'],
      },
      {
        number: '05',
        titleTr: 'Rehin, Cinâyât, Diyetler, Vasiyet ve Ferâiz',
        arabicTitle: 'كتاب الرهن والجنايات والوصايا والفرائض',
        volumeHint: 'Cilt 5',
        subtopics: ['Rehin ve teminat hükümleri', 'Kısas ve diyet', 'Vasiyet ve miras taksimi'],
      },
    ],
  },

  'fethul-kadir': {
    workId: 'fethul-kadir',
    editionNote: 'İbnü’l-Hümâm’ın el-Hidâye şerhi (Kâdîzâde tekmilesiyle 10 ciltlik tertip)',
    chapters: [
      {
        number: '01',
        titleTr: 'Tahâret ve Namaz (Hadis Tahrici ve Eleştirel Tahkik)',
        arabicTitle: 'كتاب الطهارة والصلاة',
        volumeHint: 'Cilt 1–2',
        subtopics: ['el-Hidâye hadislerinin sened ve metin tenkidi', 'Seferîlik, cemaat ve cuma namazı'],
      },
      {
        number: '02',
        titleTr: 'Zekât, Oruç ve Hac Bahisleri',
        arabicTitle: 'كتاب الزكاة والصوم والحج',
        volumeHint: 'Cilt 2–3',
        subtopics: ['Zekât nisâbı ve sarf yerleri', 'Oruç keffâreti ve hac menâsiki'],
      },
      {
        number: '03',
        titleTr: 'Nikâh, Talâk, Nafaka, Yemin ve Hudûd',
        arabicTitle: 'كتاب النكاح والطلاق والأيمان والحدود',
        volumeHint: 'Cilt 3–5',
        subtopics: ['Evlilikte velâyet ve kefâet tartışmaları', 'Üç talâk ve iddet hükümleri', 'Had ve ta’zîr sınırları'],
      },
      {
        number: '04',
        titleTr: 'Siyer, Vakıf, Alım-Satım, Sarf ve Kefâlet',
        arabicTitle: 'كتاب السير والوقف والبيوع والصرف',
        volumeHint: 'Cilt 5–7',
        subtopics: ['Vakıf hukuku ve lüzumu', 'Satım, ribâ, selem ve bey’ bi’l-vefâ', 'Kefâlet ve havâle'],
      },
      {
        number: '05',
        titleTr: 'Yargı, Vekâlet, İcâre, Şuf’a, Cinâyât ve Vasiyet',
        arabicTitle: 'كتاب القضاء والوكالة والإجارة والجنايات',
        volumeHint: 'Cilt 7–10',
        subtopics: ['Kâdîzâde’nin Netâicü’l-Efkâr tekmilesi', 'Kira, gasb, şuf’a ve diyetler', 'Vasiyet ve ferâiz'],
      },
    ],
  },

  'el-bahrur-raik': {
    workId: 'el-bahrur-raik',
    editionNote: 'İbn Nüceym el-Mısrî’nin Kenzü’d-Dekâik üzerine 8 ciltlik şerhi',
    chapters: [
      {
        number: '01',
        titleTr: 'Tahâret ve Namaz Kitapları',
        arabicTitle: 'كتاب الطهارة والصلاة',
        volumeHint: 'Cilt 1–2',
        subtopics: ['Abdest, mesh ve gusül ayrıntıları', 'Cemaat, cuma ve sefer namazı'],
      },
      {
        number: '02',
        titleTr: 'Zekât, Oruç, Hac ve Nikâh',
        arabicTitle: 'كتاب الزكاة والصوم والحج والنكاح',
        volumeHint: 'Cilt 2–3',
        subtopics: ['Zekâtta niyet ve temlîk', 'Nikâh akdi, mehir ve velâyet'],
      },
      {
        number: '03',
        titleTr: 'Talâk, Nafaka, Yemin, Hudûd ve Vakıf',
        arabicTitle: 'كتاب الطلاق والوقف والحدود',
        volumeHint: 'Cilt 4–5',
        subtopics: ['Boşanma ve nafaka uygulamaları', 'Osmanlı Mısır vakıf hukuku'],
      },
      {
        number: '04',
        titleTr: 'Alım-Satım, Kefâlet, Yargı, Şahitlik ve Vekâlet',
        arabicTitle: 'كتاب البيوع والقضاء والشهادات والوكالة',
        volumeHint: 'Cilt 5–7',
        subtopics: ['Küllî kaideler ışığında satım ve sarf', 'Fetva mecmualarıyla destekli yargı usûlü'],
      },
      {
        number: '05',
        titleTr: 'İcâre, Gasb, Şuf’a, Rehin, Cinâyât ve Vasiyet',
        arabicTitle: 'كتاب الإجارة والغصب والرهن والجنايات',
        volumeHint: 'Cilt 8',
        subtopics: ['Tûrî tekmilesiyle tamamlanan icâre ve vasiyet', 'Kısas, diyet ve tazminat'],
      },
    ],
  },

  'el-havil-kebir': {
    workId: 'el-havil-kebir',
    editionNote: 'Ebü’l-Hasen el-Mâverdî’nin Müzenî Muhtasarı üzerine 19 ciltlik Irak Şâfiî ansiklopedisi',
    chapters: [
      {
        number: '01',
        titleTr: 'Tahâret, Namaz, Zekât, Oruç ve Hac (İbâdât)',
        arabicTitle: 'كتاب الطهارة والصلاة والزكاة والصيام والحج',
        volumeHint: 'Cilt 1–4',
        subtopics: ['Irak tarîki Şâfiî hilâf tahlilleri', 'İbadetlerde delil ve cedel mukayesesi'],
      },
      {
        number: '02',
        titleTr: 'Alım-Satım, Ribâ, Selem, Rehin, Şirket ve İcâre',
        arabicTitle: 'كتاب البيوع والرهن والشركة والإجارة',
        volumeHint: 'Cilt 5–7',
        subtopics: ['Ticaret hukuku ve sözleşme teorisi', 'Vakıf, hibe ve miras (ferâiz)'],
      },
      {
        number: '03',
        titleTr: 'Nikâh, Sadâk, Hul’, Talâk, İddet ve Nafaka',
        arabicTitle: 'كتاب النكاح والصداق والطلاق والنفقات',
        volumeHint: 'Cilt 9–11',
        subtopics: ['Aile hukukunda Şâfiî–Hanefî münazaraları', 'Nafaka ve çocuk bakımı'],
      },
      {
        number: '04',
        titleTr: 'Cinâyât, Hudûd ve Siyer (Kamu & Devletler Hukuku)',
        arabicTitle: 'كتاب الجنايات والحدود والسير',
        volumeHint: 'Cilt 12–14',
        subtopics: ['Kısas, diyet ve bağy (isyan) hukuku', 'Savaş, barış ve kamu yönetimi'],
      },
      {
        number: '05',
        titleTr: 'Edebü’l-Kâdî — Yargılama, İspat ve Şahitlik',
        arabicTitle: 'كتاب أدب القاضي والشهادات والدعاوى',
        volumeHint: 'Cilt 16–19',
        subtopics: ['Mâverdî’nin meşhur yargı ve devlet hukuku tahlili', 'İctihâd, fetva ve mahkeme usûlü'],
      },
    ],
  },

  'tuhfetul-muhtac': {
    workId: 'tuhfetul-muhtac',
    editionNote: 'İbn Hacer el-Heytemî’nin Minhâcü’t-Tâlibîn üzerine 10 ciltlik nihaî fetva şerhi',
    chapters: [
      {
        number: '01',
        titleTr: 'Tahâret ve Namaz (Mu’temed Şâfiî Fetvası)',
        arabicTitle: 'كتاب الطهارة والصلاة',
        volumeHint: 'Cilt 1–2',
        subtopics: ['Râfiî–Nevevî tercihleri ve esah/azhar ayrımı', 'Sefer, cuma ve cenaze hükümleri'],
      },
      {
        number: '02',
        titleTr: 'Zekât, Oruç ve Hac Kitapları',
        arabicTitle: 'كتاب الزكاة والصيام والحج',
        volumeHint: 'Cilt 3–4',
        subtopics: ['Zekâtın taksimi ve ticaret malları', 'Oruç ve hac menâsikinde fetva hükümleri'],
      },
      {
        number: '03',
        titleTr: 'Alım-Satım, Selem, Rehin, Şirket, İcâre ve Vakıf',
        arabicTitle: 'كتاب البيع والسلم والرهن والإجارة والوقف',
        volumeHint: 'Cilt 4–6',
        subtopics: ['Muâmelât ve borçlar hukuku', 'Vakıf, hibe, vasiyet ve ferâiz'],
      },
      {
        number: '04',
        titleTr: 'Nikâh, Sadâk, Hul’, Talâk ve Nafaka',
        arabicTitle: 'كتاب النكاح والصداق والطلاق والنفقات',
        volumeHint: 'Cilt 7–8',
        subtopics: ['Velî izni, kefâet ve evlilik şartları', 'Talâk, ric’at ve nafaka'],
      },
      {
        number: '05',
        titleTr: 'Cinâyât, Hudûd, Cihad, Yargı ve Şahitlik',
        arabicTitle: 'كتاب الجنايات والحدود والقضاء والشهادات',
        volumeHint: 'Cilt 8–10',
        subtopics: ['Kısas, diyet ve ceza hukuku', 'Kadıların yargı usûlü ve ispat'],
      },
    ],
  },

  'mugnil-muhtac': {
    workId: 'mugnil-muhtac',
    editionNote: 'Hatîb eş-Şirbînî’nin Minhâcü’t-Tâlibîn üzerine 6 ciltlik sistematik şerhi',
    chapters: [
      {
        number: '01',
        titleTr: 'Tahâret ve Namaz Bölümleri',
        arabicTitle: 'كتاب الطهارة والصلاة',
        volumeHint: 'Cilt 1',
        subtopics: ['Minhâc ibarelerinin açık dille şerhi', 'Abdest, namaz, sefer ve cuma'],
      },
      {
        number: '02',
        titleTr: 'Zekât, Oruç, Hac ve Alım-Satım (Kitâbü’l-Bey’)',
        arabicTitle: 'كتاب الزكاة والصيام والحج والبيع',
        volumeHint: 'Cilt 2',
        subtopics: ['İbadetlerin naklî delilleri', 'Satım, ribâ, selem ve muhayyerlik'],
      },
      {
        number: '03',
        titleTr: 'Rehin, Kefâlet, Şirket, Vekâlet, İcâre ve Vakıf',
        arabicTitle: 'كتاب الرهن والشركة والوكالة والإجارة والوقف',
        volumeHint: 'Cilt 3',
        subtopics: ['Borçlar ve ticaret hukuku', 'Vakıf, hibe, vasiyet ve miras'],
      },
      {
        number: '04',
        titleTr: 'Nikâh, Talâk, İddet ve Nafaka',
        arabicTitle: 'كتاب النكاح والطلاق والعدة والنفقات',
        volumeHint: 'Cilt 4–5',
        subtopics: ['Evlilik ve boşanmada mu’temed görüşler', 'Aile nafakası ve hıdâne'],
      },
      {
        number: '05',
        titleTr: 'Cinâyât, Hudûd, Yargı ve Şahitlik',
        arabicTitle: 'كتاب الجنايات والحدود والقضاء والشهادات',
        volumeHint: 'Cilt 5–6',
        subtopics: ['Ceza hukuku ve diyetler', 'Dava, beyyine ve yargılama usûlü'],
      },
    ],
  },

  'bidayetul-muctehid': {
    workId: 'bidayetul-muctehid',
    editionNote: 'İbn Rüşd el-Hafîd’in ihtilaf sebeplerini (esbâbü’l-hilâf) tahlil eden 4 ciltlik klasiği',
    chapters: [
      {
        number: '01',
        titleTr: 'Tahâret ve Namazda İhtilaf Sebepleri',
        arabicTitle: 'كتاب الطهارة والصلاة',
        volumeHint: 'Cilt 1',
        subtopics: ['Lafız, rivayet ve kıyas kaynaklı ihtilaflar', 'Abdest, mestlere mesh ve namaz rükünleri'],
      },
      {
        number: '02',
        titleTr: 'Zekât, Oruç, İ’tikâf, Hac ve Cihad',
        arabicTitle: 'كتاب الزكاة والصيام والحج والجهاد',
        volumeHint: 'Cilt 2',
        subtopics: ['Zekât nisâbı ve ticaret malları mukayesesi', 'Oruç ruhsatları ve hac ihtilafları'],
      },
      {
        number: '03',
        titleTr: 'Nikâh, Talâk ve Aile Hukuku Mukayesesi',
        arabicTitle: 'كتاب النكاح والطلاق',
        volumeHint: 'Cilt 3',
        subtopics: ['Velînin rükün olup olmaması tartışması', 'Üç talâk, hul’ ve iddet'],
      },
      {
        number: '04',
        titleTr: 'Alım-Satım, Ribâ, Selem, İcâre ve Kırâd',
        arabicTitle: 'كتاب البيوع والصرف والإجارات والقراض',
        volumeHint: 'Cilt 3–4',
        subtopics: ['Ribâ illeti ve garar ölçütü', 'Selem, şirket, şuf’a ve rehin'],
      },
      {
        number: '05',
        titleTr: 'Vasiyet, Ferâiz, Cinâyât, Hudûd ve Akdıye',
        arabicTitle: 'كتاب الوصايا والفرائض والجنايات والأقضية',
        volumeHint: 'Cilt 4',
        subtopics: ['Miras ve vasiyet ihtilafları', 'Kısas, hudûd ve yargılama esasları'],
      },
    ],
  },

  'mevahibul-celil': {
    workId: 'mevahibul-celil',
    editionNote: 'el-Hattâb er-Ruaynî’nin Muhtasaru Halîl üzerine 6 ciltlik Mâlikî şerhi',
    chapters: [
      {
        number: '01',
        titleTr: 'Tahâret ve Namaz (Muhtasaru Halîl Şerhi I)',
        arabicTitle: 'باب الطهارة والصلاة',
        volumeHint: 'Cilt 1–2',
        subtopics: ['Sular, abdest ve teyemmüm', 'Namaz vakitleri, sefer ve cuma'],
      },
      {
        number: '02',
        titleTr: 'Zekât, Oruç, Hac ve Cihad',
        arabicTitle: 'باب الزكاة والصيام والحج والجهاد',
        volumeHint: 'Cilt 2–3',
        subtopics: ['Mâlikî zekât ve ziraî ürün ahkâmı', 'Oruç ve hac menâsiki'],
      },
      {
        number: '03',
        titleTr: 'Nikâh, Hul’, Talâk ve Nafaka',
        arabicTitle: 'باب النكاح والخلع والطلاق والنفقة',
        volumeHint: 'Cilt 3–4',
        subtopics: ['Velî, sadâk ve nikâhta kusurlar', 'Zarar sebebiyle yargısal boşama'],
      },
      {
        number: '04',
        titleTr: 'Alım-Satım, Selem, Rehin, Şirket ve İcâre',
        arabicTitle: 'باب البيع والسلم والرهن والشركة والإجارة',
        volumeHint: 'Cilt 4–5',
        subtopics: ['Büyû’u’l-âcâl ve sedd-i zerâi’ uygulamaları', 'Kırâd, şuf’a ve vakıf (habs)'],
      },
      {
        number: '05',
        titleTr: 'Yargı, Şahitlik, Cinâyât, Hudûd ve Ferâiz',
        arabicTitle: 'باب القضاء والشهادات والجنايات والفرائض',
        volumeHint: 'Cilt 6',
        subtopics: ['Mâlikî mahkeme ve ispat usûlü', 'Kısas, diyet, vasiyet ve miras'],
      },
    ],
  },

  'hasiyetud-desuki': {
    workId: 'hasiyetud-desuki',
    editionNote: 'ed-Desûkî’nin Derdîr’in eş-Şerhu’l-Kebîr’i üzerine 4 ciltlik nihaî Mâlikî hâşiyesi',
    chapters: [
      {
        number: '01',
        titleTr: 'Tahâret, Namaz, Zekât ve Oruç (İbâdât)',
        arabicTitle: 'باب الطهارة والصلاة والزكاة والصوم',
        volumeHint: 'Cilt 1',
        subtopics: ['Meşhur ve râcih Mâlikî tercihleri', 'Abdest, namaz, zekât ve oruç fetvaları'],
      },
      {
        number: '02',
        titleTr: 'Hac, Kurban, Yemin, Cihad ve Nikâh',
        arabicTitle: 'باب الحج والأيمان والجهاد والنكاح',
        volumeHint: 'Cilt 2',
        subtopics: ['Hac menâsiki ve yeminler', 'Nikâh, mehir, talâk ve iddet'],
      },
      {
        number: '03',
        titleTr: 'Alım-Satım, Selem, Sarf, Rehin, Şirket ve Kırâd',
        arabicTitle: 'باب البيع والسلم والرهن والشركة والقراض',
        volumeHint: 'Cilt 3',
        subtopics: ['Ticaret ve borçlar hukukunda amel-i müteahhirîn', 'Kefâlet, havâle, vekâlet ve şuf’a'],
      },
      {
        number: '04',
        titleTr: 'İcâre, Vakıf, Yargı, Şahitlik, Cinâyât ve Ferâiz',
        arabicTitle: 'باب الإجارة والوقف والقضاء والجنايات والفرائض',
        volumeHint: 'Cilt 4',
        subtopics: ['Kira, vakıf ve hibe hükümleri', 'Ezher Mâlikî yargı ve fetva pratiği'],
      },
    ],
  },

  'el-furu-ibn-muflih': {
    workId: 'el-furu-ibn-muflih',
    editionNote: 'İbn Müflih’in "Miknesetü’l-Mezheb" (Mezhebin Süpürgesi) 11 ciltlik tertibi',
    chapters: [
      {
        number: '01',
        titleTr: 'Tahâret ve Namaz (Hanbelî Rivayetleri ve Rumuzlar)',
        arabicTitle: 'كتاب الطهارة والصلاة',
        volumeHint: 'Cilt 1–3',
        subtopics: ['Ahmed b. Hanbel’den gelen rivayetlerin tasnifi', 'Diğer üç mezhebin muvafakat rumuzları'],
      },
      {
        number: '02',
        titleTr: 'Zekât, Oruç, Hac ve Cihad',
        arabicTitle: 'كتاب الزكاة والصيام والحج والجهاد',
        volumeHint: 'Cilt 4–6',
        subtopics: ['İbadetlerde İbn Teymiyye tercihlerine atıflar', 'Zekât, oruç ve hac mesâili'],
      },
      {
        number: '03',
        titleTr: 'Alım-Satım, Şirket, İcâre, Vakıf ve Vasiyet',
        arabicTitle: 'كتاب البيع والشركة والإجارة والوقف والوصايا',
        volumeHint: 'Cilt 6–8',
        subtopics: ['Satım, selem, rehin ve muhayyerlik', 'Vakıf, hibe ve miras (ferâiz)'],
      },
      {
        number: '04',
        titleTr: 'Nikâh, Sadâk, Talâk, Nafaka ve Cinâyât',
        arabicTitle: 'كتاب النكاح والطلاق والنفقات والجنايات',
        volumeHint: 'Cilt 8–10',
        subtopics: ['Aile hukuku ve şartlı talâk rivayetleri', 'Kısas, diyet ve hudûd'],
      },
      {
        number: '05',
        titleTr: 'Yargı, Şahitlik ve İkrâr',
        arabicTitle: 'كتاب القضاء والشهادات والإقرار',
        volumeHint: 'Cilt 11',
        subtopics: ['Muhakeme usûlü ve hâkimlik', 'Dava, şahitlik ve yemin'],
      },
    ],
  },

  'el-insaf-merdavi': {
    workId: 'el-insaf-merdavi',
    editionNote: 'Alâeddin el-Merdâvî’nin el-Mukni’ üzerine 12 ciltlik tahrîr ve tercih külliyatı',
    chapters: [
      {
        number: '01',
        titleTr: 'Tahâret, Namaz ve Cenaze (Râcih Görüş Tespiti)',
        arabicTitle: 'كتاب الطهارة والصلاة والجنائز',
        volumeHint: 'Cilt 1–2',
        subtopics: ['Hanbelî mezhebinde sahih/mu’temed görüş tayini', 'Abdest, namaz ve sefer hükümleri'],
      },
      {
        number: '02',
        titleTr: 'Zekât, Oruç, Hac ve Cihad',
        arabicTitle: 'كتاب الزكاة والصيام والحج والجهاد',
        volumeHint: 'Cilt 3–4',
        subtopics: ['İbadetlerde mezhep içi rivayet tercihleri', 'Zekât, oruç ve hac ahkâmı'],
      },
      {
        number: '03',
        titleTr: 'Alım-Satım, Rehin, Şirket, İcâre ve Vakıf',
        arabicTitle: 'كتاب البيع والرهن والشركة والإجارة والوقف',
        volumeHint: 'Cilt 4–7',
        subtopics: ['Muâmelât ve sözleşme şartları', 'Vakıf, hibe, vasiyet ve ferâiz'],
      },
      {
        number: '04',
        titleTr: 'Nikâh, Talâk, İddet ve Nafaka',
        arabicTitle: 'كتاب النكاح والطلاق والعدد والنفقات',
        volumeHint: 'Cilt 8–9',
        subtopics: ['Nikâh şartları ve mehir', 'Boşanma, ric’at ve nafaka tercihleri'],
      },
      {
        number: '05',
        titleTr: 'Cinâyât, Hudûd, Yargı ve Şahitlik',
        arabicTitle: 'كتاب الجنايات والحدود والقضاء والشهادات',
        volumeHint: 'Cilt 9–12',
        subtopics: ['Kısas, diyet ve ceza hukuku', 'Yargı usûlü ve tenkîh ilkeleri'],
      },
    ],
  },

  'kessaful-kina': {
    workId: 'kessaful-kina',
    editionNote: 'Mansûr el-Buhûtî’nin el-İknâ’ metni üzerine 6 ciltlik müteahhirûn Hanbelî şerhi',
    chapters: [
      {
        number: '01',
        titleTr: 'Tahâret ve Namaz (Nihaî Hanbelî Fetva Metni)',
        arabicTitle: 'كتاب الطهارة والصلاة',
        volumeHint: 'Cilt 1',
        subtopics: ['Yerleşik Hanbelî ibadet hükümleri', 'Cemaat, sefer, cuma ve bayram'],
      },
      {
        number: '02',
        titleTr: 'Zekât, Oruç, Hac, Cihad ve Alım-Satım',
        arabicTitle: 'كتاب الزكاة والصيام والحج والبيع',
        volumeHint: 'Cilt 2–3',
        subtopics: ['Zekât, oruç ve hac fetvaları', 'Satım, ribâ, selem, rehin ve şirket'],
      },
      {
        number: '03',
        titleTr: 'İcâre, Şuf’a, Vakıf, Hibe, Vasiyet ve Ferâiz',
        arabicTitle: 'كتاب الإجارة والشفعة والوقف والوصايا والفرائض',
        volumeHint: 'Cilt 4',
        subtopics: ['Kira ve iş sözleşmeleri', 'Vakıf yönetimi ve miras taksimi'],
      },
      {
        number: '04',
        titleTr: 'Nikâh, Sadâk, Hul’, Talâk ve Nafaka',
        arabicTitle: 'كتاب النكاح والطلاق والنفقات',
        volumeHint: 'Cilt 5',
        subtopics: ['Evlilik sözleşmesi ve şartları', 'Talâk, iddet ve aile nafakası'],
      },
      {
        number: '05',
        titleTr: 'Cinâyât, Hudûd, Yargı, Şahitlik ve İkrâr',
        arabicTitle: 'كتاب الجنايات والحدود والقضاء والشهادات',
        volumeHint: 'Cilt 6',
        subtopics: ['Ceza hukuku ve diyetler', 'Hanbelî yargı teşkilatı ve ispat kuralları'],
      },
    ],
  },
};

/**
 * Extracts the numeric Shamela.ws book ID from a URL like "https://shamela.ws/book/11820".
 */
export function extractShamelaBookId(url?: string): string | null {
  if (!url) return null;
  const match = url.match(/shamela\.ws\/book\/(\d+)/i);
  return match ? match[1] : null;
}

/**
 * Builds a live Shamela.ws search URL for a specific Arabic chapter title
 * so researchers can jump straight to that bab/kitab on Shamela.ws.
 */
export function buildShamelaChapterSearchUrl(chapter: FihristChapter): string {
  const query = chapter.arabicTitle.trim();
  return `https://shamela.ws/search?q=${encodeURIComponent(query)}`;
}

/**
 * Builds a live TDV İslâm Ansiklopedisi Turkish search URL for a chapter title
 * on Turkish/Ottoman-Turkish sources.
 */
export function buildTurkishChapterSearchUrl(chapter: FihristChapter): string {
  const cleaned = chapter.titleTr
    .replace(/\([^)]*\)/g, '')
    .split('—')[0]
    .trim();
  return `https://islamansiklopedisi.org.tr/arama/?q=${encodeURIComponent(cleaned || chapter.titleTr.trim())}`;
}

/**
 * Returns the authentic Turkish fihrist for any library work (with a clean topical
 * fallback for user-added custom works).
 */
export function getWorkFihrist(work: ClassicalWork): WorkFihrist {
  const existing = WORK_FIHRISTS[work.id];
  if (existing) return existing;

  return {
    workId: work.id,
    editionNote: `${work.author} — Konu başlıklarına göre oluşturulan fihrist özeti`,
    chapters: work.topics.map((topic, idx) => ({
      number: String(idx + 1).padStart(2, '0'),
      titleTr: topic,
      arabicTitle: work.title,
      volumeHint: work.volumes,
      subtopics: [work.genre, work.madhhab, work.era],
    })),
  };
}
