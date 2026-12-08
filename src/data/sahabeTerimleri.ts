export type SahabeTermCategory =
  | 'Sahâbe Tabakaları ve Vasıflar'
  | 'Fetvâ, Rivayet ve İstinbat'
  | 'Kamu Hukuku ve Malî Kurumlar'
  | 'Ferâiz ve Aile Istılahları'
  | 'İlim Merkezleri ve Tedris';

export interface SahabeTerm {
  id: string;
  term: string;
  arabic: string;
  root: string;
  category: SahabeTermCategory;
  shortDefinition: string;
  detailedExplanation: string;
  historicalContext: string;
  classicalExample: string;
  associatedSahabe: { id?: string; name: string }[];
  relatedTermIds: string[];
  source: string;
}

export const SAHABE_TERM_CATEGORIES: SahabeTermCategory[] = [
  'Sahâbe Tabakaları ve Vasıflar',
  'Fetvâ, Rivayet ve İstinbat',
  'Kamu Hukuku ve Malî Kurumlar',
  'Ferâiz ve Aile Istılahları',
  'İlim Merkezleri ve Tedris',
];

export const SAHABE_TERMS: SahabeTerm[] = [
  // 1. Sahâbe Tabakaları ve Vasıflar
  {
    id: 'muksirun-fil-fetva',
    term: 'Müksirûn fi’l-Fetvâ',
    arabic: 'المكثرون في الفتوى',
    root: 'ك-ث-ر / ف-ت-و',
    category: 'Sahâbe Tabakaları ve Vasıflar',
    shortDefinition:
      'Kendilerinden ciltler oluşturacak kadar çok sayıda fıkhî fetva ve içtihat nakledilen yedi büyük müctehid sahâbî.',
    detailedExplanation:
      'İbn Hazm ve İbn Kayyim el-Cevziyye’nin tasnifine göre fetva veren sahâbîler çok (müksirûn), orta (mütevassıtûn) ve az (mukıllûn) olmak üzere üç tabakaya ayrılır. Müksirûn zümresi Hz. Ömer, Hz. Ali, Abdullah b. Mes‘ûd, Hz. Âişe, Zeyd b. Sâbit, Abdullah b. Abbâs ve Abdullah b. Ömer’den oluşur.',
    historicalContext:
      'Hz. Peygamber’in vefatının ardından İslam coğrafyası hızla genişleyince ortaya çıkan yeni hukukî meselelere en yoğun biçimde cevap veren bu yedi sahâbî, dört Sünnî mezhebin temel fıkıh müktesebatını şekillendirmiştir.',
    classicalExample:
      'İbn Kayyim, yalnızca Abdullah b. Abbâs’ın fetvalarının toplandığı kitabın yirmi cilde ulaştığını nakleder.',
    associatedSahabe: [
      { id: 'hz-omer', name: 'Hz. Ömer' },
      { id: 'hz-ali', name: 'Hz. Ali' },
      { id: 'hz-aise', name: 'Hz. Âişe' },
      { id: 'ibn-mesud', name: 'Abdullah b. Mes‘ûd' },
      { id: 'ibn-omer', name: 'Abdullah b. Ömer' },
      { id: 'ibn-abbas', name: 'Abdullah b. Abbâs' },
      { id: 'zeyd-bin-sabit', name: 'Zeyd b. Sâbit' },
    ],
    relatedTermIds: ['abadile-i-erbaa', 'kavli-sahabi', 'icma-i-sahabe'],
    source: 'İbn Kayyim, İ‘lâmü’l-Muvakkiîn, I, 12–14; İbn Hazm, el-İhkâm, V, 92',
  },
  {
    id: 'abadile-i-erbaa',
    term: 'Abâdile-i Erbaa',
    arabic: 'العبادلة الأربعة',
    root: 'ع-ب-د',
    category: 'Sahâbe Tabakaları ve Vasıflar',
    shortDefinition:
      'Genç kuşak sahâbîler arasında ilimleri, uzun ömürleri ve fetva otoriteleriyle öne çıkan "Abdullah" isimli dört büyük fakih sahâbî.',
    detailedExplanation:
      'Hadis ve fıkıh ıstılahında Abâdile denildiğinde Abdullah b. Ömer, Abdullah b. Abbâs, Abdullah b. Zübeyr ve Abdullah b. Amr b. el-Âs kastedilir. Abdullah b. Mes‘ûd daha erken vefat ettiği (v. 32) için genellikle bu dörtlüye dâhil edilmez; bununla birlikte Kûfe fıkhının kurucusu olarak müstakil bir yere sahiptir.',
    historicalContext:
      'Hicrî birinci asrın ikinci yarısında büyük sahâbîlerin çoğu vefat edince, ümmetin fetva ve hadis müracaat mercii uzun süre yaşayan bu dört Abdullah olmuştur.',
    classicalExample:
      'Fıkıh kitaplarında “Bu hususta Abâdile ittifak etti” ifadesi, bu dört sahâbînin söz konusu meselede ortak fetva verdiğini belirtir.',
    associatedSahabe: [
      { id: 'ibn-omer', name: 'Abdullah b. Ömer' },
      { id: 'ibn-abbas', name: 'Abdullah b. Abbâs' },
    ],
    relatedTermIds: ['muksirun-fil-fetva', 'fukaha-i-seba', 'adaletus-sahabe'],
    source: 'İbnü’s-Salâh, Ulûmü’l-Hadîs, s. 299; Süyûtî, Tedrîbü’r-Râvî, II, 224',
  },
  {
    id: 'hulefa-i-rasidin',
    term: 'Hulefâ-i Râşidîn Sünneti',
    arabic: 'سنة الخلفاء الراشدين',
    root: 'خ-ل-ف / ر-ش-د',
    category: 'Sahâbe Tabakaları ve Vasıflar',
    shortDefinition:
      'Hz. Ebû Bekir, Hz. Ömer, Hz. Osman ve Hz. Ali’nin hilafet dönemlerinde şûrâ ve maslahat çerçevesinde tesis ettikleri kurumsal hukuk uygulamaları.',
    detailedExplanation:
      '“Benim sünnetime ve benden sonra gelecek râşid halifelerin sünnetine sarılın” hadisi doğrultusunda dört halifenin ortaklaşa veya ashâbın onayına mazhar olarak koyduğu uygulamalar, fıkıh usûlünde sıradan münferid içtihatlardan daha yüksek bir otorite taşır.',
    historicalContext:
      'Hicrî 11–40 yılları arasındaki otuz yıllık dönem, İslam devlet hukuku, yargı teşkilatı, vergi rejimi ve medenî uygulamaların temel kalıplarının oluştuğu kurucu devredir.',
    classicalExample:
      'Hz. Ebû Bekir’in mushafı toplaması, Hz. Ömer’in teravihi cemaatle kıldırması ve Hz. Osman’ın Cuma günü dış ezanı başlatması râşid halife sünnetinin klasik misalleridir.',
    associatedSahabe: [
      { id: 'hz-ebubekir', name: 'Hz. Ebû Bekir' },
      { id: 'hz-omer', name: 'Hz. Ömer' },
      { id: 'hz-osman', name: 'Hz. Osman' },
      { id: 'hz-ali', name: 'Hz. Ali' },
    ],
    relatedTermIds: ['sura-meclisi', 'icma-i-sahabe', 'divan-teskilati'],
    source: 'Ebû Dâvûd, Sünnet, 5; Tirmizî, İlim, 16; Şâtıbî, el-İ‘tisâm, I, 108',
  },
  {
    id: 'ehl-i-bedr',
    term: 'Ehl-i Bedr ve İstişare Kıdemi',
    arabic: 'أهل بدر',
    root: 'ب-د-ر',
    category: 'Sahâbe Tabakaları ve Vasıflar',
    shortDefinition:
      'Hicrî 2. yılda Bedir Gazvesi’ne katılan ve sahâbe döneminin en yüksek şûrâ ve hukuk meclisinde yer alan öncü sahâbî tabakası.',
    detailedExplanation:
      'Sahâbe tabakaları arasında en yüksek manevî ve idarî kıdeme sahip olan Bedir ehli, özellikle Hz. Ebû Bekir ve Hz. Ömer’in halifeliklerinde kanunî ve idarî meselelerin görüşüldüğü aslî istişare heyetini oluşturmuştur.',
    historicalContext:
      'Hz. Ömer’in genç yaştaki Abdullah b. Abbâs’ı Bedir ehlinin meclisine dâhil etmesi ve Nasr Sûresi’nin tefsiri üzerinden onun ilmî liyakatini göstermesi, kıdem ile ilmî ehliyetin dengelendiği meşhur tarihî vakadır.',
    classicalExample:
      'Hz. Ömer, dîvân maaş (atâ) cetvelini düzenlerken Bedir ehline en yüksek tahsisatı ayırmıştır.',
    associatedSahabe: [
      { id: 'hz-omer', name: 'Hz. Ömer' },
      { id: 'hz-ebubekir', name: 'Hz. Ebû Bekir' },
      { id: 'ibn-abbas', name: 'Abdullah b. Abbâs' },
    ],
    relatedTermIds: ['sabikun-i-evvelun', 'sura-meclisi', 'divan-teskilati'],
    source: 'Buhârî, Tefsîr (Nasr), 4; Ebû Ubeyd, Kitâbü’l-Emvâl, s. 241',
  },
  {
    id: 'sabikun-i-evvelun',
    term: 'Sâbikûn-ı Evvelûn',
    arabic: 'السابقون الأولون',
    root: 'س-ب-ق',
    category: 'Sahâbe Tabakaları ve Vasıflar',
    shortDefinition:
      'İslam’ı ilk kabul eden Muhâcir ve Ensâr öncüleri; vahyin tamamına yakın sürecine bizzat şahitlik eden ilk fıkıh kuşağı.',
    detailedExplanation:
      'Tevbe Sûresi 9/100 ayetinde övülen bu zümre, nesh (hükmün yürürlükten kalkması), esbâb-ı nüzûl ve nebevî tatbikatın bütün aşamalarına vakıf oldukları için fıkhî teâruz durumlarında rivayet ve fetvaları özel ağırlık taşır.',
    historicalContext:
      'Mekke’nin fethinden sonra Müslüman olan geç dönem sahâbîlerle kıyaslandığında, Sâbikûn-ı Evvelûn nassların tarihî bağlamını (Mekkî–Medenî geçişini) bilmede benzersiz bir avantaja sahipti.',
    classicalExample:
      'Abdullah b. Mes‘ûd’un Kûfe’de yetiştirdiği fıkıh halkası, onun Mekke’den itibaren vahyin her aşamasına şahitlik etmesi sebebiyle büyük itibar görmüştür.',
    associatedSahabe: [
      { id: 'hz-ebubekir', name: 'Hz. Ebû Bekir' },
      { id: 'hz-ali', name: 'Hz. Ali' },
      { id: 'ibn-mesud', name: 'Abdullah b. Mes‘ûd' },
    ],
    relatedTermIds: ['ehl-i-bedr', 'adaletus-sahabe', 'muhadram'],
    source: 'Tevbe 9/100; İbn Hacer, el-İsâbe, I, 18',
  },
  {
    id: 'muhadram',
    term: 'Muhadram (Muhadramûn)',
    arabic: 'المخضرمون',
    root: 'خ-ض-ر-م',
    category: 'Sahâbe Tabakaları ve Vasıflar',
    shortDefinition:
      'Hz. Peygamber hayattayken Müslüman olduğu hâlde kendisini bizzat göremeyen, sahâbe ile tâbiûn arasındaki köprü nesil.',
    detailedExplanation:
      'Muhadramlar sahâbî sayılmamakla birlikte büyük tâbiûnun en üst tabakasını teşkil ederler. Sahâbe fetvalarının sistemli biçimde kaydedilmesi, yargıda tatbik edilmesi ve bölge okullarına aktarılmasında kritik rol oynamışlardır.',
    historicalContext:
      'Yemen, Irak ve Şam gibi uzak bölgelerde İslam’ı kabul edip Medîne’ye ulaşamadan Hz. Peygamber’in vefatını haber alan âlimler bu tabakadandır.',
    classicalExample:
      'Altmış yıl Kûfe kadılığı yapan Şüreyh el-Kâdî, Alkame b. Kays ve Ebû Müslim el-Havlânî en meşhur muhadram fakihlerdendir.',
    associatedSahabe: [
      { id: 'hz-omer', name: 'Hz. Ömer' },
      { id: 'hz-ali', name: 'Hz. Ali' },
      { id: 'ibn-mesud', name: 'Abdullah b. Mes‘ûd' },
    ],
    relatedTermIds: ['ehl-i-rey-kufe', 'fukaha-i-seba', 'eser-asar'],
    source: 'İbnü’s-Salâh, Ulûmü’l-Hadîs, s. 304; Müslim, Mukaddime',
  },
  {
    id: 'adaletus-sahabe',
    term: 'Adâletü’s-Sahâbe',
    arabic: 'عدالة الصحابة',
    root: 'ع-د-ل',
    category: 'Sahâbe Tabakaları ve Vasıflar',
    shortDefinition:
      'Sahâbîlerin Hz. Peygamber adına kasten yalan söylemekten münezzeh kabul edilerek rivayet ehliyetlerinin toptan güvenilir sayılması ilkesi.',
    detailedExplanation:
      'Hadis ve fıkıh usûlünde adâlet, masumiyet (hiç hata yapmama) demek değildir; sahâbîlerin dinî nakilde kasıtlı tahriften uzak olduklarını ifade eder. Ancak yanılma, unutma veya içtihat farkı mümkün olduğundan sahâbîler birbirlerinin rivayet ve fetvalarını ilmî olarak tenkit (istidrâk) edebilmiştir.',
    historicalContext:
      'Hicrî birinci asır sonundaki siyasî fitne dönemlerinden sonra cerh-ta‘dîl ilmi sistemleşirken, sahâbe kuşağının nakil güvenilirliği ile içtihat farklılıkları birbirinden titizlikle ayrılmıştır.',
    classicalExample:
      'Hz. Âişe’nin İbn Ömer ve Ebû Hüreyre’ye yaptığı ilmî istidrâkler, adâletin mutlak hatasızlık değil nakil dürüstlüğü olduğunu gösterir.',
    associatedSahabe: [
      { id: 'hz-aise', name: 'Hz. Âişe' },
      { id: 'ibn-omer', name: 'Abdullah b. Ömer' },
    ],
    relatedTermIds: ['istidrakatus-sahabe', 'mevkuf-hadis', 'kavli-sahabi'],
    source: 'Hatîb el-Bağdâdî, el-Kifâye, s. 46; İbn Abdilber, el-İstîâb, I, 19',
  },

  // 2. Fetvâ, Rivayet ve İstinbat Kavramları
  {
    id: 'kavli-sahabi',
    term: 'Kavl-i Sahâbî (Mezhebü’s-Sahâbî)',
    arabic: 'قول الصحابي / مذهب الصحابي',
    root: 'ق-و-ل / ص-ح-ب',
    category: 'Fetvâ, Rivayet ve İstinbat',
    shortDefinition:
      'Hz. Peygamber’in vefatından sonra bir sahâbînin herhangi bir fıkhî meselede verdiği fetva, kazaî hüküm veya benimsediği şer‘î görüş.',
    detailedExplanation:
      'Usûl-i fıkıhta edille-i fer‘iyye arasında incelenir. Re’y ile bilinemeyecek taabbüdî konulardaki sahâbî kavli “hükmen merfû” sayılarak dört mezhepçe bağlayıcı kabul edilir. İçtihada açık münferid sahâbî görüşünü Hanefî, Mâlikî ve Hanbelîler kıyasa öncelerken, İmam Şâfiî cedîd kavlinde bağlayıcı hüccet saymamıştır.',
    historicalContext:
      'Mezhep imamları döneminde müstakil fıkıh sistemleri kurulurken, sahâbeden gelen binlerce fetvanın nass ve kıyas karşısındaki hiyerarşik konumunu tayin etmek için geliştirilmiş temel usûl kavramıdır.',
    classicalExample:
      'Ebû Hanîfe’nin dedenin kardeşleri hacbetmesi hususunda Hz. Ebû Bekir’in kavlini, İmam Şâfiî’nin ise mukâsemede Zeyd b. Sâbit’in kavlini esas alması.',
    associatedSahabe: [
      { id: 'hz-ebubekir', name: 'Hz. Ebû Bekir' },
      { id: 'hz-omer', name: 'Hz. Ömer' },
      { id: 'zeyd-bin-sabit', name: 'Zeyd b. Sâbit' },
    ],
    relatedTermIds: ['hukmen-merfu', 'mevkuf-hadis', 'icma-i-sukuti'],
    source: 'Serahsî, Usûl, II, 105; İbn Kayyim, İ‘lâmü’l-Muvakkiîn, IV, 118',
  },
  {
    id: 'mevkuf-hadis',
    term: 'Mevkûf Hadis (Haber)',
    arabic: 'الحديث الموقوف',
    root: 'و-ق-ف',
    category: 'Fetvâ, Rivayet ve İstinbat',
    shortDefinition:
      'Senedi Hz. Peygamber’e ulaştırılmayıp bir sahâbînin sözünde, fiilinde veya onayında duran (sahâbîye nispet edilen) rivayet.',
    detailedExplanation:
      'Sahâbe fetvalarının neredeyse tamamı hadis literatüründe “mevkûf” başlığıyla kaydedilmiştir. Musannef türü erken dönem kitaplar (Abdürrezzâk ve İbn Ebî Şeybe) merfû hadislerle birlikte binlerce mevkûf sahâbe kavli barındırır.',
    historicalContext:
      'Hicrî ilk iki asırda sahâbenin sözlü fetvaları ile kazaî kararları titiz isnadlarla toplanarak erken dönem fıkhının ana arşivini oluşturmuştur.',
    classicalExample:
      'İbn Mes‘ûd’un “Kocası ölen hamile kadının iddeti doğumla biter” sözü senet itibarıyla mevkûf bir sahâbî kavlidir.',
    associatedSahabe: [
      { id: 'ibn-mesud', name: 'Abdullah b. Mes‘ûd' },
      { id: 'ibn-omer', name: 'Abdullah b. Ömer' },
    ],
    relatedTermIds: ['hukmen-merfu', 'eser-asar', 'kavli-sahabi'],
    source: 'İbnü’s-Salâh, Ulûmü’l-Hadîs, s. 46; İbn Ebî Şeybe, el-Musannef',
  },
  {
    id: 'hukmen-merfu',
    term: 'Hükmen Merfû',
    arabic: 'المرفوع حكماً',
    root: 'ر-ف-ع',
    category: 'Fetvâ, Rivayet ve İstinbat',
    shortDefinition:
      'Zahirde bir sahâbînin sözü olmakla birlikte akıl ve içtihatla bilinemeyecek bir konuda söylendiği için Hz. Peygamber’den işitildiği kabul edilen rivayet.',
    detailedExplanation:
      'İbadetlerin kesin vakitleri, rekât/nisap miktarları, kefaret ölçüleri ve ahiret ahvali gibi re’ye kapalı alanlarda bir sahâbînin kesin ifadeyle verdiği bilgi, bizzat nebevî tevkîfe (merfû hadise) dayanıyor sayılır.',
    historicalContext:
      'Usûlcüler, sahâbînin şahsî içtihadı ile Hz. Peygamber’den öğrendiği ancak açıkça “Resûlullah dedi” lafzını kullanmadığı bilgileri ayırt etmek için bu ölçütü geliştirmiştir.',
    classicalExample:
      'Hz. Âişe’nin hayız ve hamilelik süreleri veya belirli ibadet miktarlarına dair kesin beyanları Hanefî usûlünde hükmen merfû değerlendirilir.',
    associatedSahabe: [
      { id: 'hz-aise', name: 'Hz. Âişe' },
      { id: 'ibn-mesud', name: 'Abdullah b. Mes‘ûd' },
    ],
    relatedTermIds: ['mevkuf-hadis', 'kavli-sahabi', 'adaletus-sahabe'],
    source: 'İbn Hacer, Nüzhetü’n-Nazar, s. 112; Cessâs, el-Fusûl, III, 363',
  },
  {
    id: 'eser-asar',
    term: 'Eser (Âsâr)',
    arabic: 'الأثر / الآثار',
    root: 'أ-ث-ر',
    category: 'Fetvâ, Rivayet ve İstinbat',
    shortDefinition:
      'Erken dönem fıkıh literatüründe özellikle sahâbe ve tâbiûndan nakledilen fetva, yargı kararı ve amelî uygulamaların ortak adı.',
    detailedExplanation:
      'Iraklı fakihler (Ebû Yûsuf ve İmam Muhammed’in Kitâbü’l-Âsâr eserleri gibi) hem merfû hem mevkûf rivayetlere “eser” adını verirken, Horasanlı hadisçiler “haber”i merfû, “eser”i ise sahâbîye ait mevkûf rivayet için tahsis etmiştir.',
    historicalContext:
      'Sahâbe fetvalarının nesilden nesle aktarılmasıyla oluşan âsâr birikimi, yazılı fıkıh kitaplarının ilk çekirdeğini meydana getirmiştir.',
    classicalExample:
      'İmam Muhammed’in Kitâbü’l-Âsâr’ı, İbn Mes‘ûd ve Hz. Ali’nin Kûfe’deki fetvalarını Ebû Hanîfe’nin isnadıyla derler.',
    associatedSahabe: [
      { id: 'ibn-mesud', name: 'Abdullah b. Mes‘ûd' },
      { id: 'hz-ali', name: 'Hz. Ali' },
      { id: 'ibn-omer', name: 'Abdullah b. Ömer' },
    ],
    relatedTermIds: ['mevkuf-hadis', 'ehl-i-rey-kufe', 'amel-i-ehl-i-medine'],
    source: 'İmam Muhammed, Kitâbü’l-Âsâr, I, 15; Nevevî, et-Takrîb, s. 34',
  },
  {
    id: 'istidrakatus-sahabe',
    term: 'İstidrâkâtü’s-Sahâbe',
    arabic: 'استدراكات الصحابة',
    root: 'د-ر-ك',
    category: 'Fetvâ, Rivayet ve İstinbat',
    shortDefinition:
      'Bir sahâbînin başka bir sahâbî tarafından eksik, bağlamından kopuk veya hatalı anlaşılarak aktarılan bir rivayeti Kur’ân ve vakıa ışığında tashih etmesi.',
    detailedExplanation:
      'Sahâbe kuşağı birbirlerinin rivayetlerini körü körüne kabul etmemiş; hadisin söylenme bağlamı (sebeb-i vürûd), Kur’ân’ın muhkem ilkeleri ve nebevî uygulamanın bütünü üzerinden yapıcı ilmî tenkit yapmıştır. Bu alanın en büyük temsilcisi Hz. Âişe’dir.',
    historicalContext:
      'Özellikle Medîne’de büyük sahâbîler arasındaki ilmî müzakereler, hadis metin tenkidinin (dirâyetü’l-hadîs) ilk ve en parlak örneklerini doğurmuştur.',
    classicalExample:
      'Hz. Âişe’nin, İbn Ömer’in “Ölü ailesinin ağlamasıyla azap görür” rivayetini En‘âm 6/164 ayetiyle tashih etmesi.',
    associatedSahabe: [
      { id: 'hz-aise', name: 'Hz. Âişe' },
      { id: 'ibn-omer', name: 'Abdullah b. Ömer' },
    ],
    relatedTermIds: ['adaletus-sahabe', 'kavli-sahabi', 'sura-meclisi'],
    source: 'Zerkeşî, el-İcâbe li-îrâdi mâ istedrekethü Âişe ale’s-Sahâbe, s. 58',
  },
  {
    id: 'icma-i-sahabe',
    term: 'İcmâ-i Sahâbe',
    arabic: 'إجماع الصحابة',
    root: 'ج-م-ع',
    category: 'Fetvâ, Rivayet ve İstinbat',
    shortDefinition:
      'Hz. Peygamber’in vefatından sonra müctehid sahâbîlerin tamamının şer‘î bir hüküm üzerinde görüş birliğine varması.',
    detailedExplanation:
      'Fıkıh usûlünde icmâın en sağlam, tarihî olarak tespiti en mümkün ve en bağlayıcı türü sahâbe icmâıdır. Zâhirîler (İbn Hazm) ve bazı Hanbelîler sahâbe dönemi dışındaki icmâı zor görürken sahâbe icmâını kesin delil kabul eder.',
    historicalContext:
      'Sahâbîlerin büyük çoğunluğunun Medîne’de bulunduğu ilk halifeler döneminde, devlet ve şeriat meselelerinin şûrâ meclisinde karara bağlanması sarih icmâın fiilen gerçekleşmesini mümkün kılmıştır.',
    classicalExample:
      'Kur’ân’ın mushaf hâlinde toplanması, ninenin mirastan 1/6 pay alması ve kelâlenin tanımı sahâbe icmâıyla kesinleşmiştir.',
    associatedSahabe: [
      { id: 'hz-ebubekir', name: 'Hz. Ebû Bekir' },
      { id: 'hz-omer', name: 'Hz. Ömer' },
      { id: 'hz-osman', name: 'Hz. Osman' },
      { id: 'hz-ali', name: 'Hz. Ali' },
    ],
    relatedTermIds: ['icma-i-sukuti', 'sura-meclisi', 'hulefa-i-rasidin'],
    source: 'Gazzâlî, el-Mustasfâ, I, 173; Âmidî, el-İhkâm, I, 225',
  },
  {
    id: 'icma-i-sukuti',
    term: 'İcmâ-i Sükûtî',
    arabic: 'الإجماع السكوتي',
    root: 'س-ك-ت',
    category: 'Fetvâ, Rivayet ve İstinbat',
    shortDefinition:
      'Bir sahâbînin açıkça beyan ettiği ve çevreye yayılan bir fetva veya uygulamasına, diğer müctehid sahâbîlerin haberdar oldukları hâlde itiraz etmeyip susmaları.',
    detailedExplanation:
      'Hanefîler ve Hanbelîler, gerekli düşünme süresi geçmesine rağmen hiçbir sahâbîden muhalefet gelmemesini zannî/bağlayıcı icmâ (icmâ-i sükûtî) sayar. İmam Şâfiî ve Mâlikîlerin bir kısmı ise susmanın her zaman rıza anlamına gelmeyeceğini belirterek bunu kesin icmâ değil kuvvetli hüccet görür.',
    historicalContext:
      'Hz. Ömer ve Hz. Osman dönemlerinde valilere ve halka ilan edilen hukukî düzenlemelerin (ör. Cuma dış ezanı) ashâb tarafından itirazsız benimsenmesi bu kavramla açıklanmıştır.',
    classicalExample:
      'Hz. Osman’ın Medîne çarşısında Cuma için ilk dış ezanı başlatmasına hiçbir sahâbînin karşı çıkmaması sükûtî icmâ örneğidir.',
    associatedSahabe: [
      { id: 'hz-osman', name: 'Hz. Osman' },
      { id: 'hz-omer', name: 'Hz. Ömer' },
    ],
    relatedTermIds: ['icma-i-sahabe', 'kavli-sahabi', 'hulefa-i-rasidin'],
    source: 'Pezdevî, Kenzü’l-Vüsûl, III, 240; İbn Kudâme, Ravzatü’n-Nâzır, I, 396',
  },
  {
    id: 'sura-meclisi',
    term: 'Şûrâ ve Cemâî İçtihat Meclisi',
    arabic: 'مجلس الشورى والاجتهاد الجماعي',
    root: 'ش-و-ر',
    category: 'Fetvâ, Rivayet ve İstinbat',
    shortDefinition:
      'Râşid halifelerin yeni hukukî ve siyasî meseleleri çözmek üzere önde gelen fakih sahâbîleri bir araya getirdiği istişare mekanizması.',
    detailedExplanation:
      'Hz. Ebû Bekir ve özellikle Hz. Ömer, hakkında açık nass bulunmayan bir mesele (nâzile) ortaya çıktığında tek başına karar vermek yerine Bedir ehli ve önde gelen fakih sahâbîleri mescitte toplayarak müzakere açardı. Bu usûl, çağdaş İslam fıkıh akademilerinin tarihî modelidir.',
    historicalContext:
      'Sevâd arazisinin statüsü, içki haddinin 80 değnek belirlenmesi ve ferâizde avl kuralının kabulü hep bu cemâî içtihat meclislerinde karara bağlanmıştır.',
    classicalExample:
      'Hz. Ömer’in ferâizde ilk avl vakası çıktığında sahâbeyi toplayıp “Bana bu konuda görüş bildirin” diyerek istişare açması.',
    associatedSahabe: [
      { id: 'hz-omer', name: 'Hz. Ömer' },
      { id: 'hz-ebubekir', name: 'Hz. Ebû Bekir' },
      { id: 'hz-ali', name: 'Hz. Ali' },
      { id: 'ibn-abbas', name: 'Abdullah b. Abbâs' },
    ],
    relatedTermIds: ['ehl-i-bedr', 'icma-i-sahabe', 'sevad-ve-harac'],
    source: 'Dârimî, Mukaddime, 20; İbn Kayyim, İ‘lâmü’l-Muvakkiîn, I, 62',
  },

  // 3. Kamu Hukuku ve Malî Kurumlar
  {
    id: 'fey',
    term: 'Fey Geliri',
    arabic: 'الفيء',
    root: 'ف-ي-أ',
    category: 'Kamu Hukuku ve Malî Kurumlar',
    shortDefinition:
      'Savaşsız (sulh yoluyla) elde edilen mallar ile harâc, cizye ve ticaret vergileri gibi tüm Müslüman nesillerin ortak kamu menfaatine tahsis edilen devlet gelirleri.',
    detailedExplanation:
      'Savaşla elde edilip beşte dördü gazilere dağıtılan ganimetten farklı olarak fey, doğrudan beytülmâle girer ve devletin savunma, yargı, maaş, altyapı ve sosyal yardım harcamalarında kullanılır.',
    historicalContext:
      'Hz. Ömer, Irak ve Şam topraklarını gazilere dağıtmak yerine Haşr Sûresi 59/7–10 ayetlerine dayanarak fey statüsüne almış ve İslam devletinin kalıcı maliye sistemini kurmuştur.',
    classicalExample:
      'Sevâd topraklarından alınan yıllık harâc gelirlerinin asker maaşları, yetimler ve sınır güvenliği için harcanması.',
    associatedSahabe: [
      { id: 'hz-omer', name: 'Hz. Ömer' },
      { id: 'hz-ali', name: 'Hz. Ali' },
    ],
    relatedTermIds: ['sevad-ve-harac', 'beytulmal', 'divan-teskilati'],
    source: 'Haşr 59/7–10; Ebû Yûsuf, Kitâbü’l-Harâc, s. 25',
  },
  {
    id: 'sevad-ve-harac',
    term: 'Sevâd Arazisi ve Harâc Rejimi',
    arabic: 'أرض السواد والخراج',
    root: 'س-و-د / خ-ر-ج',
    category: 'Kamu Hukuku ve Malî Kurumlar',
    shortDefinition:
      'Irak’ın Dicle–Fırat arasındaki verimli tarım bölgesinin (Sevâd) devlet mülkiyetinde (mîrî) bırakılıp yerli çiftçilerden toprak vergisi (harâc) alınması uygulaması.',
    detailedExplanation:
      'Hz. Ömer, fetih sonrası arazinin birkaç kişinin elinde toplanıp tekelleşmesini önlemek için rakabesini (çıplak mülkiyetini) İslam toplumuna vakfetmiş, işletme hakkını ise adil bir vergi (harâc-ı muvazzaf) karşılığında eski sahiplerinde bırakmıştır.',
    historicalContext:
      'Hicrî 16–20 yılları arasında Osman b. Huneyf ve Huzeyfe b. Yemân tarafından yapılan kadastro ölçümü, İslam tarihinin ilk sistematik arazi tahriri kabul edilir.',
    classicalExample:
      'Her bir cerîb (yaklaşık 1.366 m²) buğday, arpa veya hurmalık için toprak verimine göre farklı harâc tarifeleri belirlenmiştir.',
    associatedSahabe: [
      { id: 'hz-omer', name: 'Hz. Ömer' },
      { id: 'hz-ali', name: 'Hz. Ali' },
      { id: 'muaz-bin-cebel', name: 'Muâz b. Cebel' },
    ],
    relatedTermIds: ['fey', 'osur', 'sura-meclisi'],
    source: 'Ebû Yûsuf, Kitâbü’l-Harâc, s. 36; Yahyâ b. Âdem, el-Harâc, s. 41',
  },
  {
    id: 'divan-teskilati',
    term: 'Dîvân (Atâ ve Kayıt Defteri)',
    arabic: 'الديوان والعطاء',
    root: 'د-و-ن',
    category: 'Kamu Hukuku ve Malî Kurumlar',
    shortDefinition:
      'Hz. Ömer tarafından Hicrî 20. yılda kurulan; devlet gelirlerini, ordu mensuplarını ve vatandaşlara bağlanan yıllık maaşları (atâ) kaydeden resmî maliye kurumu.',
    detailedExplanation:
      'Fetihlerle hazine gelirleri muazzam ölçülere ulaşınca, geleneksel şifahî dağıtım yetersiz kaldı. Hz. Ömer, Velîd b. Hişâm ve Hâlid b. Velîd’in tavsiyesiyle Sâsânî ve Bizans malî kayıt yöntemlerinden maslahat gereği istifade ederek düzenli devlet defterlerini (dîvân) kurdu.',
    historicalContext:
      'Farklı medeniyetlerin şeriata aykırı olmayan idarî tecrübelerinden yararlanmanın (maslahat-ı mürsele) sahâbe dönemindeki en büyük kurumsal örneğidir.',
    classicalExample:
      'Hz. Ebû Bekir hazine dağıtımında herkesi eşit tutarken, Hz. Ömer dîvân defterinde İslam’a giriş kıdemi ve Bedir katılımına göre kademeli atâ sistemi uygulamıştır.',
    associatedSahabe: [
      { id: 'hz-omer', name: 'Hz. Ömer' },
      { id: 'hz-ebubekir', name: 'Hz. Ebû Bekir' },
    ],
    relatedTermIds: ['beytulmal', 'fey', 'ehl-i-bedr'],
    source: 'Belâzürî, Fütûhu’l-Büldân, s. 448; Mâverdî, el-Ahkâmü’s-Sultâniyye, s. 247',
  },
  {
    id: 'beytulmal',
    term: 'Beytülmâl (Kamu Hazinesi)',
    arabic: 'بيت المال',
    root: 'ب-ي-ت / م-و-ل',
    category: 'Kamu Hukuku ve Malî Kurumlar',
    shortDefinition:
      'Zekât, ganimet beşte biri (humus), fey, harâc ve vârisi bulunmayan terekelerin toplandığı ve kamu yararına harcandığı devlet hazinesi.',
    detailedExplanation:
      'Sahâbe döneminde beytülmâl, halifenin şahsî malvarlığından kesin çizgilerle ayrılmış tüzel bir kamu maliyesi hüviyeti kazanmıştır. Gelir kalemlerinin her biri (zekât fonu ile genel hazine gibi) kendi şer‘î harcama yerlerine göre ayrı muhasebeleştirilirdi.',
    historicalContext:
      'Hz. Ebû Bekir döneminde mütevazı bir hazine odası olarak başlayan kurum, Hz. Ömer döneminde tüm vilayetlerde şubeleri bulunan sistemli bir maliye teşkilatına dönüştü.',
    classicalExample:
      'Zeyd b. Sâbit ve erken dönem Medîne fakihleri, asabesi bulunmayan murisin arta kalan terekesinin (redd yapılmaksızın) düzenli beytülmâle devredileceğini savunmuştur.',
    associatedSahabe: [
      { id: 'hz-ebubekir', name: 'Hz. Ebû Bekir' },
      { id: 'hz-omer', name: 'Hz. Ömer' },
      { id: 'zeyd-bin-sabit', name: 'Zeyd b. Sâbit' },
    ],
    relatedTermIds: ['fey', 'divan-teskilati', 'sevad-ve-harac'],
    source: 'Ebû Ubeyd, Kitâbü’l-Emvâl, s. 295; Kâsânî, Bedâi‘u’s-Sanâi‘, II, 67',
  },
  {
    id: 'osur',
    term: 'Öşür ve Ticaret Gümrüğü (Uşûr)',
    arabic: 'العشر والعشور',
    root: 'ع-ش-ر',
    category: 'Kamu Hukuku ve Malî Kurumlar',
    shortDefinition:
      'Tarım ürünlerinden alınan onda bir (1/10) zekât ile Hz. Ömer döneminde uluslararası ticarette mütekabiliyet esasına göre ihdas edilen sınır gümrük vergisi.',
    detailedExplanation:
      'Ziraî öşür Kur’ân ve Sünnetle sabitken, yabancı tüccarlardan alınan ticaret gümrüğü (uşûr) Hz. Ömer’in devletler hukuku içtihadıyla başlatılmıştır. Müslüman tüccarlardan yabancı ülkelerde %10 vergi alındığı haberi gelince Hz. Ömer mütekabiliyet ilkesiyle yabancı harbî tüccarlardan %10, zimmîlerden %5, Müslüman tüccarlardan %2,5 (zekât mahsubuyla) alınmasını kararlaştırmıştır.',
    historicalContext:
      'Ebû Mûsâ el-Eş‘arî’nin Basra’dan yazdığı mektup üzerine Hz. Ömer’in verdiği bu karar, İslam devletler hukukunda karşılıklılık (mütekabiliyet) ilkesinin kurucu örneğidir.',
    classicalExample:
      'Dört mezhep fıkıh kitaplarının “Kitâbü’z-Zekât” bölümünde âşir (gümrük memuru) ahkâmı doğrudan Hz. Ömer’in bu tatbikatına dayandırılır.',
    associatedSahabe: [
      { id: 'hz-omer', name: 'Hz. Ömer' },
    ],
    relatedTermIds: ['sevad-ve-harac', 'beytulmal', 'fey'],
    source: 'Ebû Yûsuf, Kitâbü’l-Harâc, s. 135; Ebû Ubeyd, el-Emvâl, s. 528',
  },
  {
    id: 'muellefe-i-kulub',
    term: 'Müellefe-i Kulûb Hissesinin Durdurulması',
    arabic: 'سهم المؤلفة قلوبهم',
    root: 'أ-ل-ف / ق-ل-ب',
    category: 'Kamu Hukuku ve Malî Kurumlar',
    shortDefinition:
      'Tevbe 9/60 ayetinde sayılan zekât kalemlerinden "kalpleri İslam’a ısındırılacak kimseler" payının, illetinin ortadan kalktığı gerekçesiyle Hz. Ömer tarafından durdurulması.',
    detailedExplanation:
      'Hz. Ömer, İslam devletinin güçlenmesiyle artık belirli kabile reislerinin şerrinden korunmak veya gönüllerini kazanmak için zekât fonundan pay verme ihtiyacının kalmadığını belirterek “Allah İslam’ı aziz kıldı, artık size ihtiyacımız yok” demiş ve bu kalemi askıya almıştır.',
    historicalContext:
      'Bu uygulama nassın neshi değil, hükmün bağlandığı sebep/illet (menâtü’l-hükm) bulunmadığında uygulamanın durması ve şartlar tekrar doğduğunda yeniden yürürlüğe girebilmesi (tahkîku’l-menât) ilkesidir.',
    classicalExample:
      'Hanefîler bu payın Hz. Ömer dönemindeki sahâbe icmâıyla düştüğünü savunurken; Mâlikî, Şâfiî ve Hanbelîler ihtiyaç doğduğunda devlet başkanının yeniden verebileceğini belirtir.',
    associatedSahabe: [
      { id: 'hz-omer', name: 'Hz. Ömer' },
      { id: 'hz-ebubekir', name: 'Hz. Ebû Bekir' },
    ],
    relatedTermIds: ['amul-remade', 'hulefa-i-rasidin', 'sura-meclisi'],
    source: 'Serahsî, el-Mebsût, III, 9; İbn Kudâme, el-Muğnî, VI, 476',
  },
  {
    id: 'amul-remade',
    term: 'Âmü’r-Remâde (Kıtlık Yılı İçtihadı)',
    arabic: 'عام الرمادة',
    root: 'ر-م-د',
    category: 'Kamu Hukuku ve Malî Kurumlar',
    shortDefinition:
      'Hicrî 18. yılda Hicaz’da yaşanan şiddetli kuraklık ve kıtlık yılında Hz. Ömer’in hırsızlık haddini ve zekât tahsilini ertelediği olağanüstü hâl fıkhı.',
    detailedExplanation:
      'Toprağın kuraklıktan kül (remâd) rengini alması sebebiyle bu adla anılan yılda, hayati açlık ve zaruret sebebiyle yiyecek çalanlara şüphe ve ıztırar gereği el kesme cezası uygulanmamış; ayrıca malları telef olan kabilelerin zekâtı bir sonraki bereketli yıla tehir edilmiştir.',
    historicalContext:
      'İslam ceza ve maliye hukukunda zaruret, şüphe ve mücbir sebep şartlarının nassın tatbikine etkisini gösteren en önemli tarihî uygulamadır.',
    classicalExample:
      'Hâtıb b. Ebî Beltea’nın aç bırakılan köleleri bir deve çaldığında Hz. Ömer kölelere ceza vermemiş, aksine onları aç bırakan efendiyi iki kat tazminata mahkûm etmiştir.',
    associatedSahabe: [
      { id: 'hz-omer', name: 'Hz. Ömer' },
    ],
    relatedTermIds: ['muellefe-i-kulub', 'hulefa-i-rasidin', 'fey'],
    source: 'Mâlik, el-Muvatta’, Akdiye, 36; İbn Kayyim, İ‘lâmü’l-Muvakkiîn, III, 17',
  },

  // 4. Ferâiz ve Aile Hukuku Istılahları
  {
    id: 'omeriyyeteyn-terim',
    term: 'Ömeriyyeteyn (Garrâveyn)',
    arabic: 'العمريتان / الغراوان',
    root: 'ع-م-ر / غ-ر-ر',
    category: 'Ferâiz ve Aile Istılahları',
    shortDefinition:
      'Mirasçı olarak yalnızca eş (koca veya zevce), anne ve babanın kaldığı iki özel ferâiz vakasında anneye kalan terekenin üçte birinin (sülüs-i bâkî) verilmesi kuralı.',
    detailedExplanation:
      'İlk defa Hz. Ömer tarafından hükme bağlandığı için “Ömeriyyeteyn”, parlak yıldız gibi meşhur olduğu için “Garrâveyn” adını almıştır. Eşin payı çıktıktan sonra anne kalanın 1/3’ünü, baba kalanın 2/3’ünü alır; böylece aynı derecedeki erkek-kadın 2:1 dengesi korunur.',
    historicalContext:
      'Hz. Osman, Zeyd b. Sâbit ve İbn Mes‘ûd bu içtihadı onaylarken yalnızca İbn Abbâs ayetin zahirine dayanarak muhalefet etmiştir.',
    classicalExample:
      'Koca (1/2 = 3/6), anne (kalanın 1/3’ü = 1/6) ve baba (kalan = 2/6) şeklinde paylaştırılır.',
    associatedSahabe: [
      { id: 'hz-omer', name: 'Hz. Ömer' },
      { id: 'zeyd-bin-sabit', name: 'Zeyd b. Sâbit' },
      { id: 'ibn-abbas', name: 'Abdullah b. Abbâs' },
    ],
    relatedTermIds: ['musereke-terim', 'minberiyye-terim', 'kelale-terim'],
    source: 'Beyhakî, es-Sünenü’l-Kübrâ, VI, 228; Secâvendî, es-Sirâciyye, s. 19',
  },
  {
    id: 'musereke-terim',
    term: 'Müşereke (Himâriyye / Haceriyye)',
    arabic: 'المسألة المشتركة / الحمارية',
    root: 'ش-ر-ك',
    category: 'Ferâiz ve Aile Istılahları',
    shortDefinition:
      'Koca, anne, iki anne bir kardeş ve öz erkek kardeşler birlikte mirasçı olduğunda öz kardeşlerin 1/3 hissesine anne bir kardeşlerle ortak edilip edilmemesi meselesi.',
    detailedExplanation:
      'Sabit paylar (1/2 + 1/6 + 1/3 = 1) terekeyi tamamen tükettiği için asabe konumundaki öz erkek kardeşlere hiçbir şey kalmaz. Hz. Ömer ilk yıl onları düşürmüş, ertesi yıl ise “Babamızı bir taş farz et, annemiz bir değil mi?” itirazı üzerine onları 1/3 hissesine ortak etmiştir.',
    historicalContext:
      'Sahâbe arasında Mâlikî–Şâfiî (Hz. Ömer’in ikinci kararı, Hz. Osman, Zeyd b. Sâbit) ile Hanefî–Hanbelî (Hz. Ali, İbn Mes‘ûd) ayrışmasına yol açan en ünlü miras vakasıdır.',
    classicalExample:
      'Hz. Ömer’in “O gün o şekilde hükmettik, bugün böyle hükmediyoruz” sözü, önceki kesinleşmiş yargı kararlarının yeni içtihatla bozulmayacağı (Mecelle md. 16) ilkesine temel olmuştur.',
    associatedSahabe: [
      { id: 'hz-omer', name: 'Hz. Ömer' },
      { id: 'zeyd-bin-sabit', name: 'Zeyd b. Sâbit' },
      { id: 'hz-ali', name: 'Hz. Ali' },
      { id: 'ibn-mesud', name: 'Abdullah b. Mes‘ûd' },
    ],
    relatedTermIds: ['omeriyyeteyn-terim', 'avl-terim', 'kelale-terim'],
    source: 'Mâlik, el-Muvatta’, Ferâiz, 5; Serahsî, el-Mebsût, XXIX, 161',
  },
  {
    id: 'minberiyye-terim',
    term: 'Minberiyye Meselesi',
    arabic: 'المسألة المنبرية',
    root: 'ن-ب-ر',
    category: 'Ferâiz ve Aile Istılahları',
    shortDefinition:
      'Hz. Ali’nin Kûfe minberinde hutbe esnasında 24 paydalı terekeyi derhal 27’ye avl ederek çözdüğü meşhur miras vakası.',
    detailedExplanation:
      'Vârisler zevce (1/8 = 3/24), anne (1/6 = 4/24), baba (1/6 = 4/24) ve iki kız (2/3 = 16/24) olduğunda paylar toplamı 27/24 olur. Hz. Ali hiç tereddüt etmeden “Zevcenin sekizde biri dokuzda bir oldu (3/27 = 1/9)” buyurmuştur.',
    historicalContext:
      'Sahâbenin ferâiz ve matematikî muhakeme hızını belgeleyen en meşhur örnektir.',
    classicalExample:
      '24’ten 27’ye yapılan tek avl vakası olup tüm Sünnî ferâiz cetvellerinde standart örnek olarak yer alır.',
    associatedSahabe: [
      { id: 'hz-ali', name: 'Hz. Ali' },
    ],
    relatedTermIds: ['avl-terim', 'omeriyyeteyn-terim', 'musereke-terim'],
    source: 'İbn Ebî Şeybe, el-Musannef, VI, 250; İbn Kudâme, el-Muğnî, VI, 179',
  },
  {
    id: 'kelale-terim',
    term: 'Kelâle',
    arabic: 'الكلالة',
    root: 'ك-ل-ل',
    category: 'Ferâiz ve Aile Istılahları',
    shortDefinition:
      'Geriye ne altsoyu (çocuk/torun) ne de üstsoyu (baba) kalmadan vefat eden kimse; yan soy (kardeşler) mirasçılığının ön şartı.',
    detailedExplanation:
      'Nisâ Sûresi 4/12 ve 176 ayetlerinde geçen kelâle terimi Hz. Ebû Bekir’in isabetli dil ve bağlam içtihadıyla “çocuğu ve babası olmayan kimse” şeklinde tanımlanmış ve sahâbe icmâıyla sabit olmuştur.',
    historicalContext:
      'Hz. Ömer bu terimin netleşmesine büyük önem vermiş, nihayetinde Hz. Ebû Bekir’in tanımını benimseyerek “Ebû Bekir’in görüşüne muhalefet etmekten hayâ ederim” demiştir.',
    classicalExample:
      'Bir kimsenin babası veya oğlu hayatta ise kardeşleri kelâle şartı gerçekleşmediği için mirastan pay alamaz.',
    associatedSahabe: [
      { id: 'hz-ebubekir', name: 'Hz. Ebû Bekir' },
      { id: 'hz-omer', name: 'Hz. Ömer' },
    ],
    relatedTermIds: ['omeriyyeteyn-terim', 'musereke-terim', 'icma-i-sahabe'],
    source: 'Nisâ 4/12, 176; İbn Ebî Şeybe, el-Musannef, VI, 260',
  },
  {
    id: 'avl-terim',
    term: 'Avl (Ferâizde Payda Yükseltme)',
    arabic: 'العول في الفرائض',
    root: 'ع-و-ل',
    category: 'Ferâiz ve Aile Istılahları',
    shortDefinition:
      'Ashâbü’l-ferâizin sabit paylarının toplamı 1 tamı aştığında, ortak paydanın paylar toplamına eşitlenerek her hisseden orantılı kesinti yapılması.',
    detailedExplanation:
      'Hz. Peygamber ve Hz. Ebû Bekir dönemlerinde avl gerektiren bir tereke ortaya çıkmamış, ilk kez Hz. Ömer devrinde koca (1/2) ve iki kız kardeş (2/3) vakasıyla karşılaşılmıştır. Hz. Abbâs veya Zeyd b. Sâbit’in alacaklıların garâmet (orantılı paylaşım) kıyasıyla teklif ettiği avl usûlü ashâbın büyük çoğunluğunca kabul edilmiştir.',
    historicalContext:
      'Yalnızca Abdullah b. Abbâs avl yöntemine itiraz etmiş, ancak Sünnî mezheplerin tamamı sahâbe cumhurunun avl tatbikatında birleşmiştir.',
    classicalExample:
      'Payda 6’nın 7, 8, 9 veya 10’a; payda 12’nin 13, 15 veya 17’ye; payda 24’ün 27’ye yükseltilmesi.',
    associatedSahabe: [
      { id: 'hz-omer', name: 'Hz. Ömer' },
      { id: 'hz-ali', name: 'Hz. Ali' },
      { id: 'zeyd-bin-sabit', name: 'Zeyd b. Sâbit' },
      { id: 'ibn-abbas', name: 'Abdullah b. Abbâs' },
    ],
    relatedTermIds: ['minberiyye-terim', 'sura-meclisi', 'musereke-terim'],
    source: 'Beyhakî, es-Sünenü’l-Kübrâ, VI, 253; Secâvendî, es-Sirâciyye, s. 22',
  },
  {
    id: 'talak-i-far',
    term: 'Talâk-ı Fâr (Mirastan Kaçırma Boşaması)',
    arabic: 'طلاق الفارّ في مرض الموت',
    root: 'ف-ر-ر',
    category: 'Ferâiz ve Aile Istılahları',
    shortDefinition:
      'Ölüm döşeğindeki (maraz-ı mevt) kocanın eşini mirastan mahrum bırakmak kastıyla onu bâin talâkla boşaması.',
    detailedExplanation:
      'Kötü niyetle eşinin miras hakkını engellemeye çalışan kocaya “kötü kastının zıddıyla muamele” (muâmele bi-nakîdi’l-kasd) kuralı uygulanır ve kadın mirastan mahrum edilmez.',
    historicalContext:
      'Hz. Osman’ın, ölüm hastalığında eşini boşayan Abdurrahman b. Avf’ın hanımını (Tümâdır bint el-Esbağ) iddeti bitmiş olmasına rağmen mirasçı kılmasıyla fıkıh tarihine yerleşmiştir.',
    classicalExample:
      'Hanefîler iddet içinde ölüm hâlinde, Mâlikîler iddet bitse dahi, Hanbelîler ise kadın başkasıyla evlenmedikçe onu mirasçı kılar.',
    associatedSahabe: [
      { id: 'hz-osman', name: 'Hz. Osman' },
      { id: 'hz-omer', name: 'Hz. Ömer' },
    ],
    relatedTermIds: ['hulefa-i-rasidin', 'kavli-sahabi', 'kelale-terim'],
    source: 'Mâlik, el-Muvatta’, Talâk, 38; Kâsânî, Bedâi‘u’s-Sanâi‘, III, 222',
  },

  // 5. İlim Merkezleri ve Tedris
  {
    id: 'amel-i-ehl-i-medine',
    term: 'Amel-i Ehl-i Medîne',
    arabic: 'عمل أهل المدينة',
    root: 'ع-م-ل / م-د-ن',
    category: 'İlim Merkezleri ve Tedris',
    shortDefinition:
      'Hz. Peygamber’in şehrinde binlerce sahâbîden tâbiûna kesintisiz nesil aktarımıyla yaşatılan toplumsal ve fıkhî uygulama geleneği.',
    detailedExplanation:
      'Medîne’de yaşayan Hz. Ömer, Hz. Âişe, Zeyd b. Sâbit ve İbn Ömer’in fiilî tatbikatı, sonraki nesilde İmam Mâlik’in el-Muvatta’ eserinde fer‘î bir delil (hatta naklî konularda haber-i vâhide tercih edilen mütevâtir amel) olarak sistemleştirilmiştir.',
    historicalContext:
      'Ezanın lafızları, sâ‘ ve müdd ölçüleri, vakıf ve zekât tatbikatı gibi kamuya açık uygulamalarda Medîne geleneği canlı bir arşiv işlevi görmüştür.',
    classicalExample:
      'İmam Mâlik’in Leys b. Sa‘d’a yazdığı meşhur mektupta Medîne amelinin mütevâtir hüccet değerini savunması.',
    associatedSahabe: [
      { id: 'hz-omer', name: 'Hz. Ömer' },
      { id: 'zeyd-bin-sabit', name: 'Zeyd b. Sâbit' },
      { id: 'ibn-omer', name: 'Abdullah b. Ömer' },
      { id: 'hz-aise', name: 'Hz. Âişe' },
    ],
    relatedTermIds: ['fukaha-i-seba', 'silsiletuz-zeheb', 'ehl-i-rey-kufe'],
    source: 'Kâdî İyâz, Tertîbü’l-Medârik, I, 64; İbn Kayyim, İ‘lâmü’l-Muvakkiîn, II, 304',
  },
  {
    id: 'ehl-i-rey-kufe',
    term: 'Ehl-i Re’y (Kûfe Fıkıh Mektebi)',
    arabic: 'أهل الرأي ومدرسة الكوفة',
    root: 'ر-أ-ي',
    category: 'İlim Merkezleri ve Tedris',
    shortDefinition:
      'Abdullah b. Mes‘ûd ve Hz. Ali’nin Kûfe’de attığı temeller üzerinde yükselen, nassların illetlerini araştırarak kıyas ve istihsanı sistemli kullanan fıkıh ekolü.',
    detailedExplanation:
      'Kûfe, fetihler sonrası çok kültürlü ve karmaşık ticarî-idarî meselelerle hızla karşılaşan bir merkezdi. İbn Mes‘ûd’un nassları ta‘lîl eden yaklaşımı, Alkame ve İbrâhim en-Nehaî üzerinden Ebû Hanîfe’ye intikal ederek sistemli Irak fıkhını (Ehl-i Re’y) doğurdu.',
    historicalContext:
      'Re’y kelimesi burada keyfî görüş değil, Kitap ve Sünnet’in küllî ilkelerine dayalı ilmî muhakeme ve kıyas (Muâz b. Cebel hadisindeki re’y) anlamındadır.',
    classicalExample:
      'Zenaatkârların tazmin sorumluluğu ve zekâtta kıymet ödenmesi gibi illet-maslahat merkezli içtihatlar bu çizginin ürünüdür.',
    associatedSahabe: [
      { id: 'ibn-mesud', name: 'Abdullah b. Mes‘ûd' },
      { id: 'hz-ali', name: 'Hz. Ali' },
      { id: 'muaz-bin-cebel', name: 'Muâz b. Cebel' },
    ],
    relatedTermIds: ['amel-i-ehl-i-medine', 'eser-asar', 'muhadram'],
    source: 'Şehristânî, el-Milel ve’n-Nihal, II, 12; İbn Haldûn, Mukaddime, s. 448',
  },
  {
    id: 'fukaha-i-seba',
    term: 'Fukahâ-i Seb‘a (Medîne’nin Yedi Fakihi)',
    arabic: 'فقهاء المدينة السبعة',
    root: 'ف-ق-ه / س-ب-ع',
    category: 'İlim Merkezleri ve Tedris',
    shortDefinition:
      'Medîne’de büyük sahâbîlerin doğrudan rahle-i tedrisinden yetişerek sahâbe fıkhını sistemleştiren yedi büyük tâbiûn fakihi.',
    detailedExplanation:
      'Saîd b. el-Müseyyeb, Urve b. ez-Zübeyr, Kâsım b. Muhammed, Hârice b. Zeyd, Ebû Bekir b. Abdurrahman, Süleyman b. Yesâr ve Ubeydullah b. Abdullah b. Utbe’den oluşan bu heyet, Hz. Ömer, Hz. Âişe, Zeyd b. Sâbit ve İbn Ömer’in fıkhını bir sonraki asra aktarmıştır.',
    historicalContext:
      'Ömer b. Abdülazîz Medîne valiliği sırasında bu yedi fakihi resmî danışma meclisi olarak görevlendirmiş, istişaresiz hüküm vermemiştir.',
    classicalExample:
      'Saîd b. el-Müseyyeb, Hz. Ömer’in yargı kararlarını en iyi bilen âlim olduğu için “Râviyetü Ömer” (Ömer’in fıkıh râvisi) unvanıyla anılırdı.',
    associatedSahabe: [
      { id: 'hz-omer', name: 'Hz. Ömer' },
      { id: 'hz-aise', name: 'Hz. Âişe' },
      { id: 'zeyd-bin-sabit', name: 'Zeyd b. Sâbit' },
      { id: 'ibn-omer', name: 'Abdullah b. Ömer' },
    ],
    relatedTermIds: ['amel-i-ehl-i-medine', 'silsiletuz-zeheb', 'abadile-i-erbaa'],
    source: 'İbn Sa‘d, et-Tabakât, V, 119; İbn Kayyim, İ‘lâmü’l-Muvakkiîn, I, 24',
  },
  {
    id: 'silsiletuz-zeheb',
    term: 'Silsiletü’z-Zeheb (Altın İsnad Zinciri)',
    arabic: 'سلسلة الذهب',
    root: 'س-ل-س-ل / ذ-ه-ب',
    category: 'İlim Merkezleri ve Tedris',
    shortDefinition:
      'İmam Buhârî’nin en sahih isnad olarak nitelediği “İmam Mâlik ← Nâfi‘ ← Abdullah b. Ömer” rivayet ve fıkıh zinciri.',
    detailedExplanation:
      'Sahâbeden müctehid imamlara uzanan kesintisiz fıkıh aktarımının en güvenilir örneğidir. Nâfi‘ otuz yıl boyunca İbn Ömer’in yakınında bulunarak onun hadis ve fetvalarını hıfzetmiş, İmam Mâlik de gençliğinden itibaren Nâfi‘den bu birikimi devralarak el-Muvatta’a nakşetmiştir.',
    historicalContext:
      'İmam Şâfiî’nin bu zincire eklenmesiyle (Şâfiî ← Mâlik ← Nâfi‘ ← İbn Ömer) hadis ve fıkıh tarihinde “altın halka” dört büyük otoriteyi birleştirmiştir.',
    classicalExample:
      'Meclis muhayyerliği, bid‘î talâk ve fıtır sadakası rivayetlerinin pek çoğu bu altın zincirle günümüze ulaşmıştır.',
    associatedSahabe: [
      { id: 'ibn-omer', name: 'Abdullah b. Ömer' },
    ],
    relatedTermIds: ['amel-i-ehl-i-medine', 'fukaha-i-seba', 'eser-asar'],
    source: 'İbnü’s-Salâh, Ulûmü’l-Hadîs, s. 15; Süyûtî, Tedrîbü’r-Râvî, I, 84',
  },
];
