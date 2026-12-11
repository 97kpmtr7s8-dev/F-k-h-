export type HanimlarCategoryId =
  | 'ozel-haller'
  | 'ibadet-tesettur'
  | 'aile-mehir-nafaka'
  | 'mali-haklar-gunluk';

export interface HanimlarSpecialStateRule {
  id: string;
  stateName: string;
  arabicName: string;
  minDuration: string;
  maxDuration: string;
  purityCondition: string;
  prayerRuling: string;
  fastingRuling: string;
  quranAndMosque: string;
  ghuslRuling: string;
  keyHanefiNuance: string;
  classicalSource: string;
}

export interface HanimlarRightsCard {
  id: string;
  number: string;
  title: string;
  arabicTitle: string;
  summary: string;
  hanefiRule: string;
  practicalDetail: string;
  classicalSource: string;
  actionLink?: 'zekat' | 'miras';
}

export interface HanimlarFatwaItem {
  id: string;
  code: string;
  category: HanimlarCategoryId;
  categoryLabel: string;
  question: string;
  arabicTerm: string;
  hanefiVerdict: string;
  shortAnswer: string;
  detailedExplanation: string;
  practicalNote: string;
  classicalSource: string;
}

// ============================================================================
// 1. HAYIZ, NİFÂS VE İSTİHÂZE HANEFÎ TEMEL CETVELİ
// ============================================================================
export const HANIMLAR_SPECIAL_STATES: HanimlarSpecialStateRule[] = [
  {
    id: 'hanefi-hayiz',
    stateName: 'Hayız (Âdet Hâli)',
    arabicName: 'الحيض',
    minDuration: '3 gün 3 gece (72 saat)',
    maxDuration: '10 gün 10 gece (240 saat)',
    purityCondition: 'İki hayız arası en az 15 tam gün (360 saat) temizlik (tuhr-ı sahîh) şarttır.',
    prayerRuling:
      'Namaz kılınmaz ve sonradan kaza edilmez (tamamen düşer). Vakit sonuna yakın kesilirse, o vaktin namazını kılacak kadar gusül ve tekbir vakti varsa kaza/edâ edilir.',
    fastingRuling:
      'Ramazan orucu tutulmaz; temizlendikten sonra tutulmayan günler gününe gün kaza edilir.',
    quranAndMosque:
      'Kur’ân-ı Kerîm tilâveti yapılmaz, kılıfsız Mushaf’a dokunulmaz, mescide girilmez ve Kâbe tavaf edilmez. Dua, zikir, salavât ve dua niyetiyle Fâtiha/Âyetü’l-Kürsî okunabilir.',
    ghuslRuling:
      'Kanama tamamen kesildiğinde gusül (boy abdesti) farzdır. 10 tam gün dolup kesilirse gusül beklenmeden namaz vakti girer; 10 günden önce kesilirse gusül veya bir namaz vaktinin geçmesiyle helallik doğar.',
    keyHanefiNuance:
      'Siyah, kırmızı, sarı, bulanık ve yeşilimsi renklerin tamamı 3–10 gün aralığında hayızdır. Âdet gününün değişmesi (intikâl-i âdet) İmâm Ebû Yûsuf ve fetvaya göre tek bir sahîh döngü ile gerçekleşir.',
    classicalSource: 'Birgivî, Zuhrü’l-Müteehhilîn; İbn Âbidîn, Menhelü’l-Vâridîn & Reddü’l-Muhtâr, I, 283–304.',
  },
  {
    id: 'hanefi-nifas',
    stateName: 'Nifâs (Lohusalık)',
    arabicName: 'النفاس',
    minDuration: 'Alt sınırı yoktur (bir an bile olabilir)',
    maxDuration: '40 gün 40 gece',
    purityCondition:
      'Doğumdan sonra kanama 40 günden önce tamamen kesilirse gusledip namaz ve oruca başlanır; 40 gün içindeki ara kesilmeler (15 günden az) İmâm Ebû Hanîfe’ye göre tek nifâs sayılır.',
    prayerRuling: 'Nifâs süresince namaz düşer ve kaza edilmez.',
    fastingRuling: 'Nifâs süresince oruç tutulmaz; daha sonra gününe gün kaza edilir.',
    quranAndMosque:
      'Hayız hükümlerinin tamamı geçerlidir: Kur’ân tilâveti, Mushaf’a dokunmak, mescide girmek ve tavaf caiz değildir; zikir ve dua serbesttir.',
    ghuslRuling:
      'Kanama kesildiğinde veya 40. gün tamamlandığında gusül alınır. 40 günü aşan kanama istihâze (özür) hükmündedir.',
    keyHanefiNuance:
      'Düşük (sıkt) hâlinde bebeğin parmak, tırnak veya baş gibi herhangi bir uzvu belirmişse gelen kan nifâstır; hiçbir uzuv belirmemişse en az 3 gün sürerse ve öncesinde 15 gün temizlik varsa hayız, değilse istihâzedir.',
    classicalSource: 'Merğînânî, el-Hidâye, I, 35–36; İbn Âbidîn, Reddü’l-Muhtâr, I, 299–303.',
  },
  {
    id: 'hanefi-istihaze',
    stateName: 'İstihâze (Özür Kanaması)',
    arabicName: 'الاستحاضة',
    minDuration: '3 günden (72 saatten) az süren kanama',
    maxDuration: 'Hayızda 10 günü, nifâsta 40 günü aşan kanama',
    purityCondition:
      'İki hayız arasında 15 tam gün temizlik dolmadan gelen kanamalar da istihâze hükmündedir. Hamilelik sırasında gelen kan Hanefî mezhebine göre istihâzedir.',
    prayerRuling:
      'Namaz düşmez, mutlaka kılınır! Özür devam ediyorsa her namaz vakti girdikten sonra bir abdest alınır; o vakit çıkıncaya dek o abdestle farz, vacip ve nafile namazlar kılınabilir.',
    fastingRuling: 'Oruç tutulur; istihâze oruca engel değildir.',
    quranAndMosque:
      'Vakit için alınan özür abdestiyle Kur’ân okunabilir, Mushaf’a dokunulabilir ve Kâbe tavaf edilebilir.',
    ghuslRuling:
      'İstihâze gusül gerektirmez; yalnızca normal abdest (özür devam ediyorsa her namaz vakti için yeni abdest) gerekir.',
    keyHanefiNuance:
      'Bir kadının "sâhib-i özür" (özürlü) sayılabilmesi için kanamanın en az bir tam namaz vakti boyunca abdest alıp farzı kılacak kadar bile kesilmeden sürmesi gerekir; sonraki vakitlerde bir kez bile görülmesi özrün devamına yeterlidir.',
    classicalSource: 'el-Fetâva’l-Hindiyye, I, 39–41; Ömer Nasuhi Bilmen, Büyük İslam İlmihali, Tahâret Bölümü.',
  },
];

// ============================================================================
// 2. HANEFÎ HUKUKUNDA HANIMLARIN AİLE, MEHİR, NAFAKA VE MALÎ HAKLARI
// ============================================================================
export const HANIMLAR_HANEFI_RIGHTS: HanimlarRightsCard[] = [
  {
    id: 'hak-nikah-irade',
    number: '01',
    title: 'Nikâhta İrade Özgürlüğü ve Velâyet',
    arabicTitle: 'أهلية المرأة البالغة في النكاح',
    summary: 'Akıl-bâliğ (reşit) kadın kendi iradesiyle nikâh akdi yapabilir; rızası olmadan evlendirilemez.',
    hanefiRule:
      'Hanefî mezhebine göre ergenlik çağına ulaşmış ve aklı başında bir kadın, velisi olsun veya olmasın kendi hür iradesiyle nikâh akdini bizzat gerçekleştirebilir (velinin rızası müstehap ve aile uyumu açısından tavsiye edilir).',
    practicalDetail:
      'Kızın rızası alınmadan velisi tarafından zorla (icbarla) kıyılan nikâh geçersizdir. Kadın kendisine denk (küfüv) olmayan biriyle veya mehr-i misilden düşük bir mehirle evlenirse asabe velinin hâkime başvurarak itiraz hakkı doğar.',
    classicalSource: 'Merğînânî, el-Hidâye, I, 191; Kâsânî, Bedâyiu’s-Sanâyi’, II, 247.',
  },
  {
    id: 'hak-mehir',
    number: '02',
    title: 'Mehir Hakkı ve Tam Mülkiyet Koruması',
    arabicTitle: 'حق المهر وملكيته التامة',
    summary: 'Mehir nikâhın tabii sonucudur; kadının şahsî mülküdür ve kimse elinden alamaz.',
    hanefiRule:
      'Hanefî mezhebinde mehrin alt sınırı 10 dirhem gümüştür (yaklaşık 28–30 gr gümüş); üst sınırı yoktur. Nikâhta mehir hiç konuşulmasa bile kadına "mehr-i misil" (emsal mehir) vacip olur.',
    practicalDetail:
      'Zifaf, eşlerden birinin vefatı veya "halvet-i sahîha" (eşlerin baş başa kalmasına mani bulunmayan kapalı ortamda birleşmesi) ile mehrin tamamı kesinleşir. Zifaf/halvet öncesi boşanmada ise belirlenen mehrin yarısı kadının hakkıdır. Peşin mehir (mehr-i muaccel) ödenmeden kadın zifaftan imtina edebilir.',
    classicalSource: 'Serahsî, el-Mebsût, V, 62–76; İbn Âbidîn, Reddü’l-Muhtâr, III, 101–116.',
  },
  {
    id: 'hak-nafaka-mesken',
    number: '03',
    title: 'Nafaka, Müstakil Mesken ve İddet Koruması',
    arabicTitle: 'النفقة والسكنى ونفقة العدة',
    summary: 'Kadın ne kadar zengin olursa olsun evin geçimi, giyim ve mesken kocaya aittir.',
    hanefiRule:
      'Evlilik süresince kadının yiyecek, giyim, sağlık ve temel ihtiyaçları ile kocanın akrabalarının müdahalesinden uzak müstakil bir mesken (veya en azından ayrı kilitli yaşam bölümü) temini kocaya farzdır.',
    practicalDetail:
      'Hanefî mezhebinin en güçlü korumalarından biri: Kadın ric’î veya bâin (üçlü dahil) hangi boşanma türüyle boşanırsa boşansın, iddeti bitinceye kadar hem **nafaka** hem de **süknâ (barınma)** hakkı tam olarak devam eder.',
    classicalSource: 'Mevsılî, el-İhtiyâr, IV, 3–18; Kâsânî, Bedâyiu’s-Sanâyi’, IV, 15–29.',
  },
  {
    id: 'hak-tefviz-muhalaa',
    number: '04',
    title: 'Tefvîz-i Talak ve Muhâlaa (Anlaşmalı Ayrılık)',
    arabicTitle: 'تفويض الطلاق والمخالعة',
    summary: 'Kadına nikâh sırasında veya sonrasında boşanma yetkisi devredilebilir; geçimsizlikte muhâlaa yoluna gidilebilir.',
    hanefiRule:
      'Hanefî fıkhında koca, nikâh esnasında (kadının icabıyla şart koşulursa) veya evlilik içinde boşama yetkisini kadına devredebilir (*tefvîz-i talak*). Bu yetki verildikten sonra koca tek taraflı geri alamaz.',
    practicalDetail:
      'Ayrıca geçimsizlik hâlinde kadın, mehri veya kararlaştırılan bir bedel karşılığında anlaşarak evliliği sona erdirebilir (*muhâlaa / hul’*). Kocanın kusurlu olduğu durumlarda kadından bedel alması tahrîmen mekruhtur.',
    classicalSource: 'İbn Âbidîn, Reddü’l-Muhtâr, III, 315, 441–446.',
  },
  {
    id: 'hak-hidane',
    number: '05',
    title: 'Hidâne (Çocuğun Bakım ve Terbiye Önceliği)',
    arabicTitle: 'حق الحضانة للأم',
    summary: 'Ayrılık hâlinde küçük çocuğun bakım ve terbiye hakkı öncelikle annenindir.',
    hanefiRule:
      'Hanefî mezhebine göre anne, çocuğun şefkat ve bakıma en muhtaç olduğu dönemde hidâne hakkına herkesten önce sahiptir: erkek çocuk kendi yeme-giyinme ihtiyacını görene dek (fetva: 7 yaş), kız çocuk ise bulûğ çağına yaklaşana dek (fetva: 9 yaş) annede kalır.',
    practicalDetail:
      'Hidâne süresince çocuğun tüm geçim ve bakım masrafları (nafaka) babaya aittir; anne çocuğa bakmak için kendi malından harcama yapmak zorunda değildir.',
    classicalSource: 'Merğînânî, el-Hidâye, II, 37–39; el-Fetâva’l-Hindiyye, I, 541.',
  },
  {
    id: 'hak-mulkiyet-zekat-miras',
    number: '06',
    title: 'Malî Bağımsızlık, Ziynet Zekâtı ve Miras Payları',
    arabicTitle: 'الذمة المالية المستقلة وزكاة الحلي والميراث',
    summary: 'Kadının mal varlığı kocasından tamamen ayrıdır; kendi malında dilediği gibi tasarruf eder.',
    hanefiRule:
      'Hanefî hukukunda kadının evlilikle malî ehliyeti kısıtlanmaz: çalışarak kazandığı gelir, mirastan aldığı pay ve mehri tamamen kendisine aittir; kocasının izni olmadan alım-satım, bağış ve yatırım yapabilir.',
    practicalDetail:
      'Hanefî mezhebine göre kadınların kullandığı altın ve gümüş ziynet eşyaları 80,18 gr has altın nisabına ulaşırsa (borçlar düşüldükten sonra) %2,5 zekâta tabidir; zekâtı kocası değil, malın sahibi olan kadın (kendi malından veya rızasıyla kocasının ödemesiyle) verir. Mirasta ise eş (1/4–1/8), kız (1/2–2/3), anne (1/3–1/6) ve kız kardeş payları Kur’ân ile güvence altındadır.',
    classicalSource: 'Serahsî, el-Mebsût, II, 192; XXIX, 138; Kâsânî, Bedâyiu’s-Sanâyi’, II, 17.',
    actionLink: 'zekat',
  },
];

// ============================================================================
// 3. HANEFÎ HANIMLAR FIKHI PRATİK SORU-CEVAP / FETVA REHBERİ (50 MESELE)
// ============================================================================
export const HANIMLAR_HANEFI_FATWAS: HanimlarFatwaItem[] = [
  // --- TAHÂRET & ÖZEL HÂLLER ---
  {
    id: 'hf-01',
    code: 'HNF-01',
    category: 'ozel-haller',
    categoryLabel: 'Özel Hâller & Tahâret',
    question: 'Âdet kanı 3 günden (72 saatten) az sürerse veya 10 günü aşarsa hüküm nedir?',
    arabicTerm: 'أقل الحيض وأكثره',
    hanefiVerdict: '3 günden azı ve âdeti/10 günü aşan kısmı istihâzedir',
    shortAnswer:
      '72 saatten (3 tam günden) az süren kanama hayız değil istihâzedir; namaz düşmez. 10 günü aşan kanamada yerleşik âdeti varsa âdet günleri, yoksa 10 gün hayız sayılır; fazlası istihâzedir.',
    detailedExplanation:
      'Hanefî mezhebinde hayzın en az süresi 3 gün 3 gece (72 saat), en fazla süresi 10 gün 10 gecedir (240 saat). Kanama 72 saatten önce tamamen kesilirse (örneğin 2 gün 18 saat) bu kan istihâze olduğundan o süre içinde kılınmayan namazların kaza edilmesi gerekir. 10 günü aşan kanamada ise kadın daha önce düzenli bir âdete sahipse (örneğin 6 gün) ilk 6 gün hayız, 7. günden itibaren tüm günler istihâze hükmündedir.',
    practicalNote:
      'İstihâze olduğu anlaşılan günlerin kılınmamış namazları kaza edilir; 10 günün sonunda kanama hâlâ devam ediyorsa gusül alınıp özürlü abdestiyle namazlara başlanır.',
    classicalSource: 'İbn Âbidîn, Reddü’l-Muhtâr, I, 283–287; Menhelü’l-Vâridîn.',
  },
  {
    id: 'hf-02',
    code: 'HNF-02',
    category: 'ozel-haller',
    categoryLabel: 'Özel Hâller & Tahâret',
    question: 'Gusülde örgülü saçların çözülmesi şart mıdır?',
    arabicTerm: 'نقض الضفائر في الغسل',
    hanefiVerdict: 'Saç diplerine su ulaşıyorsa örgüleri çözmek farz değildir',
    shortAnswer:
      'Hanefî mezhebine göre kadının başındaki örgülü saçların diplerine su ulaşıyorsa örgüleri çözmesi ve örgülü saçın tamamını ıslatması gerekmez.',
    detailedExplanation:
      'Ümmü Seleme (r.a.) validemizin "Ey Allah’ın Resûlü! Ben saçları sık örgülü bir kadınım, cünüplük ve hayız guslünde onları çözeyim mi?" sorusuna Efendimiz’in (s.a.v.) "Hayır, başına üç avuç su dökmen yeterlidir" (Müslim, Hayız, 58) buyurması Hanefî fıkhında temel delildir. Ancak saçlar örülü değil serbest (salık) hâldeyse tüm saç tellerinin ıslanması gerekir.',
    practicalNote:
      'Saç dipleri yoğun toka veya aşırı sıkı örgü sebebiyle suya kapalı kalıyorsa yalnızca suyun deriye temas etmesi sağlanmalıdır.',
    classicalSource: 'Merğînânî, el-Hidâye, I, 17; el-Fetâva’l-Hindiyye, I, 13.',
  },
  {
    id: 'hf-03',
    code: 'HNF-03',
    category: 'ozel-haller',
    categoryLabel: 'Özel Hâller & Tahâret',
    question: 'Oje, kalıcı makyaj veya tırnak üzerinde tabaka oluşturan ürünler abdest ve gusle engel midir?',
    arabicTerm: 'حائل الماء على البشرة والظفر',
    hanefiVerdict: 'Su geçirmeyen tabaka abdest ve gusle engeldir',
    shortAnswer:
      'Tırnak veya cilt üzerinde suyun alta geçmesini engelleyen oje, jel tırnak ve su geçirmez kozmetik tabakalar abdest ve guslün sıhhatine engeldir; temizlenmeleri gerekir.',
    detailedExplanation:
      'Hanefî mezhebinde abdest ve gusülde yıkanması farz olan uzuvlarda iğne ucu kadar dahi kuru yer kalmaması şarttır. Kına gibi cilde/tırnağa yalnızca renk verip su geçişini engellemeyen maddeler abdeste mani değildir; ancak su geçirmez katman oluşturan oje ve protez tırnaklar suyun temasına engel olur.',
    practicalNote:
      'Gusül ve abdest öncesinde su geçirmeyen tabakalar mutlaka çıkarılmalıdır; krem ve yağ gibi cilt tarafından emilip su geçişini kesmeyen nemlendiriciler engel oluşturmaz.',
    classicalSource: 'İbn Âbidîn, Reddü’l-Muhtâr, I, 154; el-Fetâva’l-Hindiyye, I, 13.',
  },
  {
    id: 'hf-04',
    code: 'HNF-04',
    category: 'ozel-haller',
    categoryLabel: 'Özel Hâller & Tahâret',
    question: 'Namaz vakti girdikten sonra âdet gören veya vakit çıkmadan temizlenen kadın o namazı kaza eder mi?',
    arabicTerm: 'إدراك الوقت في الحيض والطهر',
    hanefiVerdict: 'Vakit sonuna itibar edilir',
    shortAnswer:
      'Namaz vaktinin sonuna yakın âdet gören kadın, o vaktin namazını henüz kılmamışsa sonradan kaza etmez. Vakit çıkmadan temizlenen kadın ise gusledip tekbir alacak kadar süre varsa o namazı kılar veya kaza eder.',
    detailedExplanation:
      'Hanefî usûlünde namazın vücûbiyetinde vaktin son cüzüne itibar edilir. Örneğin öğle vakti girdikten 2 saat sonra henüz öğleyi kılmadan âdet başlayan kadının üzerinden öğle namazı düşer, kaza gerekmez. Buna karşılık ikindi ezanına 10–15 dakika kala âdeti (10 günden önce) kesilen kadın, gusül alıp "Allahu Ekber" diyecek kadar vakit bulduğundan öğle namazıyla mükellef olur.',
    practicalNote:
      '10 tam gün dolduğunda kanama kesilmişse vakit sonuna yalnızca bir tekbirlik süre kalsa dahi o vaktin namazı vacip olur (çünkü 10 günün sonunda gusül vakti şartı aranmaz).',
    classicalSource: 'Kâsânî, Bedâyiu’s-Sanâyi’, I, 43; İbn Âbidîn, Reddü’l-Muhtâr, I, 294.',
  },
  {
    id: 'hf-05',
    code: 'HNF-05',
    category: 'ozel-haller',
    categoryLabel: 'Özel Hâller & Tahâret',
    question: 'İki hayız arasında 15 günden az temizlik olursa ne olur?',
    arabicTerm: 'أقل الطهر بين الحيضتين',
    hanefiVerdict: '15 tam gün dolmadan yeni hayız başlamaz',
    shortAnswer:
      'Hanefî mezhebine göre iki hayız arasında en az 15 tam gün (360 saat) temizlik bulunmalıdır; bu süre dolmadan gelen kanama istihâze sayılır.',
    detailedExplanation:
      'Örneğin 5 gün âdet görüp 12 gün temiz kaldıktan sonra tekrar kanama gören bir kadının 15 günlük temizlik süresi henüz tamamlanmadığından yeni gelen kanama hemen hayız sayılmaz; ilk 3 günü (15 günü tamamlayacak kısım) istihâze hükmünde değerlendirilir. 15 günlük temizlik dolduktan sonra kanama en az 3 gün daha devam ederse yeni hayız başlayabilir.',
    practicalNote:
      'Karmaşık düzensiz kanamalarda kanamanın başladığı ve kesildiği gün-saatlerin not alınması Hanefî hesabında büyük kolaylık sağlar.',
    classicalSource: 'Birgivî, Zuhrü’l-Müteehhilîn; İbn Âbidîn, Reddü’l-Muhtâr, I, 285.',
  },
  {
    id: 'hf-06',
    code: 'HNF-06',
    category: 'ozel-haller',
    categoryLabel: 'Özel Hâller & Tahâret',
    question: 'Hamilelik döneminde gelen kanamanın hükmü nedir?',
    arabicTerm: 'دم الحامل في المذهب الحنفي',
    hanefiVerdict: 'Hamilelikte gelen kanama istihâzedir',
    shortAnswer:
      'Hanefî mezhebine göre hamile bir kadının gördüğü kanama hayız değil, istihâze (özür kanı) hükmündedir; namaz ve oruç ibadetleri düşmez.',
    detailedExplanation:
      'Hanefî fıkhında gebelik rahim ağzının kapanmasıyla sabit kabul edildiğinden hamilelik süresince görülen kanamalar hayız sayılmaz. Bu durumda anne adayı tıbbî takibini yaparken ibadetlerini özürlü hükümlerine göre (abdest alarak, gerekirse oturarak/ima ile) yerine getirir.',
    practicalNote:
      'Doğum sancısıyla birlikte çocuğun yarısından fazlası doğmadan önce gelen kan da henüz nifâs başlamadığı için istihâze hükmündedir.',
    classicalSource: 'Merğînânî, el-Hidâye, I, 36; el-Fetâva’l-Hindiyye, I, 37.',
  },
  {
    id: 'hf-07',
    code: 'HNF-07',
    category: 'ozel-haller',
    categoryLabel: 'Özel Hâller & Tahâret',
    question: 'Beyaz/şeffaf normal kadın akıntısı (rutûbet-i ferc) abdesti bozar mı?',
    arabicTerm: 'رطوبة الفرج ونقض الوضوء',
    hanefiVerdict: 'Dışarı çıkınca abdesti bozar, necâset yönünden İmâm-ı A’zam’a göre temizdir',
    shortAnswer:
      'Normal şeffaf/beyaz akıntı dışarı çıktığında Hanefî mezhebinde abdesti bozar; ancak İmâm Ebû Hanîfe’ye göre (fetvaya esas görüş) bu şeffaf akıntı necis değildir, çamaşırı kirletmez.',
    detailedExplanation:
      'İmâm Ebû Hanîfe, kan veya iltihap karışmamış normal fıtrî rutubeti ter ve tükürük gibi temiz (tâhir) kabul eder; dolayısıyla çamaşır değiştirmek gerekmez. Ancak çıkış mahallinden geldiği için abdesti bozar. Eğer bu akıntı bir namaz vakti boyunca kesintisiz sürüp abdest alıp namaz kılacak kadar bile durmuyorsa kadın özürlü (sâhib-i özür) hükmüne girer.',
    practicalNote:
      'Sürekli akıntısı olan hanımlar özür şartı oluştuğunda her namaz vakti için bir abdest alarak o vakit boyunca diledikleri kadar namaz kılabilirler.',
    classicalSource: 'İbn Âbidîn, Reddü’l-Muhtâr, I, 313; el-Fetâva’l-Hindiyye, I, 41.',
  },
  {
    id: 'hf-08',
    code: 'HNF-08',
    category: 'ozel-haller',
    categoryLabel: 'Özel Hâller & Tahâret',
    question: 'Âdet ve lohusalık günlerinde Kur’ân dinlemek, dua ve zikir okumak caiz midir?',
    arabicTerm: 'الذكر والدعاء والاستماع للقرآن للحائض',
    hanefiVerdict: 'Dinlemek, zikir ve dua niyetiyle bazı âyetleri okumak caizdir',
    shortAnswer:
      'Hayızlı ve lohusa kadın Kur’ân tilâvet edemez ve Mushaf’a dokunamaz; ancak Kur’ân dinleyebilir, tesbih, istiğfar, salavât getirebilir ve dua/senâ niyetiyle Fâtiha, Rabbenâ ve Âyetü’l-Kürsî’yi okuyabilir.',
    detailedExplanation:
      'Hanefî fakihleri, içerisinde hamd ve dua anlamı bulunan âyetlerin Kur’ân tilâveti kastı olmaksızın sadece dua ve zikir niyetiyle okunmasına (örneğin yemek başlarken Besmele, dua ederken Fâtiha ve Rabbenâ âyetleri) ruhsat vermiştir. Kur’ân öğreticisi olan hanımlar ise zaruret hâlinde kelimeleri heceleyerek (harf harf / kelime kelime keserek) ders dinleyebilir.',
    practicalNote:
      'Tefsir veya meal kitaplarında âyet bulunmayan Türkçe açıklamaları okumak ve telefon ekranından dokunmadan takip ederek dinlemek caizdir.',
    classicalSource: 'İbn Âbidîn, Reddü’l-Muhtâr, I, 293; el-Fetâva’l-Hindiyye, I, 38.',
  },

  // --- NAMAZ & TESETTÜR ---
  {
    id: 'hf-09',
    code: 'HNF-09',
    category: 'ibadet-tesettur',
    categoryLabel: 'Namaz, Oruç & Hac',
    question: 'Hanefî mezhebinde kadının namazda ve yabancı erkekler yanında avret sınırı nedir?',
    arabicTerm: 'عورة المرأة في الصلاة وخارجها',
    hanefiVerdict: 'Yüz, eller ve namazda esah görüşe göre ayaklar avret dışıdır',
    shortAnswer:
      'Hanefî mezhebinde kadının yüzü ve bileklere kadar elleri avret değildir. Namazda ise İmâm Ebû Hanîfe’den gelen müftâ bih görüşe göre topukların altından ayaklar da avret sayılmaz; ancak çorap veya uzun elbise ile örtmek ihtiyata daha uygundur.',
    detailedExplanation:
      'Nur Sûresi 24/31’deki "kendiliğinden görünenler müstesna" istisnası Hanefî fakihlerince günlük ihtiyaç ve meşakkat gereği yüz, eller ve ayakların alt/üst kısmı (topuklar hariç) olarak yorumlanmıştır. Ancak elbisenin ince olup ten rengini göstermemesi ve saçların kulak/boyun dahil tamamen örtülü olması şarttır. Kolların bilekten yukarı dörtte biri bir rükün (3 tesbih) süresi kadar açılırsa namaz bozulur.',
    practicalNote:
      'İhtilaf alanından çıkmak ve ihtiyatı gözetmek amacıyla namazda ayakları örten uzun namaz elbisesi veya çorap giymek efdaldir.',
    classicalSource: 'Merğînânî, el-Hidâye, I, 45; İbn Âbidîn, Reddü’l-Muhtâr, I, 405–406.',
  },
  {
    id: 'hf-10',
    code: 'HNF-10',
    category: 'ibadet-tesettur',
    categoryLabel: 'Namaz, Oruç & Hac',
    question: 'Kadınların namaz kılışında erkeklerden ayrılan sünnet ve edepler nelerdir?',
    arabicTerm: 'هيئة صلاة المرأة في المذهب الحنفي',
    hanefiVerdict: 'Tesettür ve toplanma (tezammum) esastır',
    shortAnswer:
      'Hanefî mezhebinde kadınlar iftitah tekbirinde ellerini omuz hizasına kaldırır, kıyamda ellerini göğüsleri üzerinde bağlar, rükû ve secdede kollarını ve bedenlerini toparlayarak kılarlar.',
    detailedExplanation:
      'Hanefî fıkhında kadının namaz duruşunda en örtülü ve derli toplu hâl (tesettüre en uygun biçim) gözetilir: Kıyamda sağ el sol elin üzerine konularak göğüs üstüne bağlanır; rükûda sırt tam düzleşmeden hafif eğilir, eller dizlere parmaklar bitişik konur; secdede kollar yanlara açılmadan bedene yaklaştırılır ve karın uyluklara bitiştirilir; oturuşta (teşehhüd) ayakları sağ tarafa çıkararak sol kalça üzerine oturulur (teverrük).',
    practicalNote:
      'Bu farkların tamamı namazın sünnet ve âdâbına dairdir; rükün ve şartlarda kadın ile erkek tamamen eşittir.',
    classicalSource: 'Kâsânî, Bedâyiu’s-Sanâyi’, I, 198–212; Merğînânî, el-Hidâye, I, 50–52.',
  },
  {
    id: 'hf-11',
    code: 'HNF-11',
    category: 'ibadet-tesettur',
    categoryLabel: 'Namaz, Oruç & Hac',
    question: 'Hamile veya emzikli kadın Ramazan orucunu tutamadığında fidye vermesi gerekir mi?',
    arabicTerm: 'صوم الحامل والمرضع في المذهب الحنفي',
    hanefiVerdict: 'Yalnızca kaza gerekir; fidye gerekmez',
    shortAnswer:
      'Hanefî mezhebine göre kendisine veya bebeğine zarar gelmesinden endişe eden hamile ya da emzikli kadın orucunu erteleyebilir; daha sonra yalnızca gününe gün kaza eder, ayrıca fidye ödemesi gerekmez.',
    detailedExplanation:
      'Hanefî fakihleri hamilelik ve emzirme hâlini "geçici mazeret / hastalık" statüsünde değerlendirir. Bakara 2/184’teki hasta ruhsatı gereği mazeret kalktığında tutulamayan günlerin kazası yeterlidir; hem kaza hem fidye birlikte vacip olmaz.',
    practicalNote:
      'İki Ramazan arasına kaza sığdırılamasa dahi Hanefî mezhebinde kaza gecikmesi sebebiyle ekstra fidye cezası doğmaz; ilk uygun fırsatta kaza edilir.',
    classicalSource: 'Merğînânî, el-Hidâye, I, 126; İbn Âbidîn, Reddü’l-Muhtâr, II, 422.',
  },
  {
    id: 'hf-12',
    code: 'HNF-12',
    category: 'ibadet-tesettur',
    categoryLabel: 'Namaz, Oruç & Hac',
    question: 'Hanımların hac ve umre ihramında dikkat etmesi gereken Hanefî kuralları nelerdir?',
    arabicTerm: 'إحرام المرأة وحجها في المذهب الحنفي',
    hanefiVerdict: 'Normal dikişli elbise giyer, yüzüne örtü değdirmez',
    shortAnswer:
      'Kadınlar ihramda normal dikişli tesettür kıyafetlerini, çorap ve ayakkabılarını giyerler; ancak yüzlerini doğrudan temas eden peçe/maske ile örtmezler, telbiyeyi yüksek sesle okumazlar ve tavafta remel yapmazlar.',
    detailedExplanation:
      'Hanefî mezhebinde ihramlı kadının başını örtmesi farzdır, yalnızca yüzünün açık kalması (kumaşın yüze doğrudan değmemesi) gerekir. Tavaf ve sa’y esnasında erkeklere mahsus olan hızlı yürüyüş (remel ve hervele) kadınlar için sünnet değildir. İhramdan çıkarken saç uçlarından en az dörtte birinin ucundan bir parmak ucu (yaklaşık 1–2 cm) kesmesi (taksîr) yeterlidir.',
    practicalNote:
      'Hacda ziyaret tavafı öncesinde âdet gören kadın temizlenene kadar bekler; dönüş imkânı kesinlikle yoksa ve âdetli tavaf etmek zorunda kalırsa Hanefî mezhebinde tavafı sahih olur ancak ceza olarak bir büyükbaş (bedene) kurban gerekir.',
    classicalSource: 'Kâsânî, Bedâyiu’s-Sanâyi’, II, 130, 186; el-Fetâva’l-Hindiyye, I, 224–245.',
  },
  {
    id: 'hf-13',
    code: 'HNF-13',
    category: 'ibadet-tesettur',
    categoryLabel: 'Namaz, Oruç & Hac',
    question: 'Kadınların kendi aralarında cemaatle namaz kılmaları ve cuma namazının hükmü nedir?',
    arabicTerm: 'جماعة النساء وصلاة الجمعة',
    hanefiVerdict: 'Cuma farz değildir; kadınların tek başlarına cemaat olması tenzîhen mekruhtur',
    shortAnswer:
      'Cuma namazı kadınlara farz değildir; ancak camiye gidip kıldıklarında geçerlidir ve öğle namazı yerine geçer. Kadınların kendi aralarında bir kadının imamlığıyla cemaat yapmaları Hanefî’de tenzîhen mekruhtur; kılarlarsa imam olan kadın ön safta değil, ilk safın tam ortasında durur.',
    detailedExplanation:
      'Hanefî mezhebinde cemaatle namaz ve cuma namazı erkeklere has bir mükellefiyet olup kadınlar için evlerinde kıldıkları namaz daha faziletli görülür. Bununla birlikte kadınlar camide erkek cemaate uyarak cuma, bayram veya teravih namazı kılabilirler; kıldıkları cuma namazı o günün öğle namazı yerine geçer.',
    practicalNote:
      'Evin içinde eşiyle (kocasıyla) cemaat yaparak namaz kılmak ise son derece faziletli ve sünnete uygundur (kadın erkeğin hemen arkasındaki safta durur).',
    classicalSource: 'Merğînânî, el-Hidâye, I, 58, 82; İbn Âbidîn, Reddü’l-Muhtâr, I, 565.',
  },
  {
    id: 'hf-14',
    code: 'HNF-14',
    category: 'ibadet-tesettur',
    categoryLabel: 'Namaz, Oruç & Hac',
    question: 'Kadınların tek başına sefer mesafesine (90 km ve üzeri) yolculuk yapmasının hükmü nedir?',
    arabicTerm: 'سفر المرأة بغير محرم',
    hanefiVerdict: 'Klasik Hanefî’de 90 km üzeri yolculukta eş veya mahrem şartı aranır',
    shortAnswer:
      'Klasik Hanefî fıkhında bir kadının sefer mesafesi (yaklaşık 90 km / 3 günlük yürüyüş) ve üzerindeki yolculuklara yanında eşi veya evlenmesi ebediyen haram bir mahremi olmadan çıkması tahrîmen mekruh görülür.',
    detailedExplanation:
      'Bu hüküm "Allah’a ve âhiret gününe iman eden bir kadının yanında mahremi olmadan üç günlük yolculuğa çıkması helal olmaz" (Buhârî, Taksîr, 4) hadisine dayanır. Sefer mesafesinden kısa (90 km altı) şehir içi ve yakın mesafe yolculuklarda ise yol güvenliği bulundukça mahrem şartı aranmaz.',
    practicalNote:
      'Hanefî âlimleri bu hükmün asıl gayesinin yol güvenliği ve kadının korunması olduğunu belirtir; mecburi/zaruri durumlarda güvenlik tedbirleri gözetilir.',
    classicalSource: 'Kâsânî, Bedâyiu’s-Sanâyi’, II, 123; İbn Âbidîn, Reddü’l-Muhtâr, II, 464.',
  },

  // --- AİLE, MEHİR & NAFAKA ---
  {
    id: 'hf-15',
    code: 'HNF-15',
    category: 'aile-mehir-nafaka',
    categoryLabel: 'Aile, Mehir & Nafaka',
    question: 'Nikâhta belirlenen mehir yıllar sonra enflasyon nedeniyle değer kaybederse nasıl ödenir?',
    arabicTerm: 'تغير قيمة النقود في المهر المؤجل',
    hanefiVerdict: 'Altın/mal ise aynen; kâğıt parada İmâm Ebû Yûsuf’a göre alım gücü gözetilir',
    shortAnswer:
      'Mehir altın (örneğin 50 gr 22 ayar bilezik) olarak belirlenmişse aynı gram ve ayardan ödenir. Kâğıt para olarak belirlenip ciddi değer kaybına uğramışsa İmâm Ebû Yûsuf’un akdin yapıldığı günkü kıymet (alım gücü) ölçütü esas alınır.',
    detailedExplanation:
      'Hanefî mezhebinde mehir borcu kadının en güçlü alacaklarından biridir. Altın veya döviz cinsinden belirlenen mehirlerde enflasyon sorunu doğmaz ve aynen ödenir. İtibarî kâğıt parada aşırı değer kaybı (fahiş gabin) meydana geldiğinde İmâm Ebû Yûsuf’un fülûs (itibarî para) konusundaki içtihadıyla nikâh günündeki altın/alım gücü dengesi gözetilerek hak kaybı önlenir.',
    practicalNote:
      'Hak kaybı ve ihtilafı önlemek için mehrin gram altın gibi reel bir değer ölçütü üzerinden yazılı kayda bağlanması Hanefî fıkhına en uygun usuldür.',
    classicalSource: 'İbn Âbidîn, Tenbîhü’r-Rukûd alâ Mesâili’n-Nukûd; Reddü’l-Muhtâr, III, 102.',
  },
  {
    id: 'hf-16',
    code: 'HNF-16',
    category: 'aile-mehir-nafaka',
    categoryLabel: 'Aile, Mehir & Nafaka',
    question: 'Kocası vefat eden kadının iddet süresi ve ihdâd (yas) hükümleri nelerdir?',
    arabicTerm: 'عدة الوفاة والإحداد في المذهب الحنفي',
    hanefiVerdict: '4 kamerî ay 10 gün iddet ve süslenmeyi terk (ihdâd) vaciptir',
    shortAnswer:
      'Eşi vefat eden kadın hamile değilse 4 kamerî ay 10 gün iddet bekler; hamileyse iddet doğumla biter. Bu sürede koku, makyaj, süs takıları ve gösterişli kıyafetlerden kaçınması (ihdâd) vaciptir.',
    detailedExplanation:
      'Bakara 2/234 uyarınca vefat iddeti 4 ay 10 gündür (ay başından başlamışsa kamerî ay, ay ortasından başlamışsa 130 gün olarak hesaplanır). Kadın bu sürede zorunlu geçim, iş, alışveriş ve sağlık ihtiyaçları için gündüz dışarı çıkabilir; ancak geceyi kendi evinde geçirmesi gerekir. Evlilik teklifi kabul edemez ve nikâh kıyamaz.',
    practicalNote:
      'Vefat iddetinde kadın, ölen kocasının terekesinden miras payını (çocuk yoksa 1/4, çocuk varsa 1/8) ve ödenmemiş mehrini tereke borcu olarak tam alır.',
    classicalSource: 'Merğînânî, el-Hidâye, II, 27–31; el-Fetâva’l-Hindiyye, I, 529–534.',
  },
  {
    id: 'hf-17',
    code: 'HNF-17',
    category: 'aile-mehir-nafaka',
    categoryLabel: 'Aile, Mehir & Nafaka',
    question: 'Boşanan kadının iddet süresince nafaka ve barınma hakkı devam eder mi?',
    arabicTerm: 'نفقة المعتدة وسكناها',
    hanefiVerdict: 'Hem ric’î hem bâin boşanmada nafaka ve mesken tam olarak vaciptir',
    shortAnswer:
      'Evet. Hanefî mezhebine göre boşanma ister ric’î ister bâin (üç talak dahil) olsun, iddet süresi bitinceye kadar kadının geçim nafakası ve barınma (mesken) hakkı kocasına aittir.',
    detailedExplanation:
      'Hanefî mezhebi Talâk Sûresi 65/6’daki "Onları gücünüz ölçüsünde oturduğunuz yerin bir bölümünde oturtun" emrini umumi alarak iddet bekleyen kadının nafakasını barınma hakkına bağlı görür. Yalnızca kadının kendi kusuruyla (örneğin meşru mazeret olmaksızın iddet evini terk etmesi hâlinde) bu hak askıya alınır.',
    practicalNote:
      'Bu hüküm boşanma sonrasında kadının ekonomik olarak aniden mağdur edilmesini önleyen güçlü bir Hanefî güvencesidir.',
    classicalSource: 'Kâsânî, Bedâyiu’s-Sanâyi’, IV, 19–22; İbn Âbidîn, Reddü’l-Muhtâr, III, 609.',
  },
  {
    id: 'hf-18',
    code: 'HNF-18',
    category: 'aile-mehir-nafaka',
    categoryLabel: 'Aile, Mehir & Nafaka',
    question: 'Kadın kocasına haber vermeden evin zorunlu ihtiyaçları için onun parasından alabilir mi?',
    arabicTerm: 'أخذ الزوجة من مال زوجها بالمعروف',
    hanefiVerdict: 'Koca nafakayı aksatıyorsa örfe uygun temel ihtiyaç kadar alabilir',
    shortAnswer:
      'Koca evin temel geçim nafakasını vermiyorsa, kadının kendisi ve çocuklarının örfe uygun temel ihtiyaçlarını karşılayacak kadarını kocanın parasından alması caizdir (ancak israf ve fazlası helal değildir).',
    detailedExplanation:
      'Hz. Peygamber’in (s.a.v.) Ebû Süfyân’ın eşi Hind’e (r.a.) "Kendine ve çocuklarına yetecek kadarını örfe uygun biçimde al" (Buhârî, Nafakât, 9) buyruğu Hanefî fıkhında "zafer bi’l-hak" (hakkını bizzat alma) ilkesinin açık örneğidir. Ancak koca nafakayı zaten yeterince sağlıyorsa izinsiz para almak caiz olmaz.',
    practicalNote:
      'Koca nafakayı aksatıp borca girilmesine yol açarsa kadın hâkim kararıyla koca adına borçlanabilir ve bu borcu koca ödemekle yükümlü olur.',
    classicalSource: 'Merğînânî, el-Hidâye, II, 41; İbn Âbidîn, Reddü’l-Muhtâr, III, 578.',
  },
  {
    id: 'hf-19',
    code: 'HNF-19',
    category: 'aile-mehir-nafaka',
    categoryLabel: 'Aile, Mehir & Nafaka',
    question: 'Koca eşinin ev işlerini yapmasını hukuken zorlayabilir mi?',
    arabicTerm: 'خدمة الزوجة في البيت ديانة لا قضاءً',
    hanefiVerdict: 'Diyâneten (ahlaken/örfen) güzeldir, kazâen (hukuken) zorlanamaz',
    shortAnswer:
      'Hanefî mezhebine göre kadının yemek pişirme ve ev temizliği gibi hizmetleri örfen ve ahlaken (diyâneten) üstlenmesi evlilik ahenginin gereğidir; ancak hukuken (kazâen) buna cebren zorlanamaz.',
    detailedExplanation:
      'Hanefî fakihleri nikâh akdinin hizmet (icâre) akdi değil, ortak hayat ve ülfet akdi olduğunu vurgular. Hz. Fâtıma (r.a.) örneğinde olduğu gibi ev içi görev paylaşımı örf ve karşılıklı rıza ile yürür; kadının hastalığı veya imkânı varsa yardımcının temini kocaya aittir.',
    practicalNote:
      'Eşlerin ev içi sorumlulukları karşılıklı merhamet ve örfe uygun biçimde paylaşması Sünnetin ruhuna en uygun yaklaşımdır.',
    classicalSource: 'İbn Âbidîn, Reddü’l-Muhtâr, III, 579; el-Fetâva’l-Hindiyye, I, 548.',
  },

  // --- MALÎ HAKLAR & GÜNLÜK HAYAT ---
  {
    id: 'hf-20',
    code: 'HNF-20',
    category: 'mali-haklar-gunluk',
    categoryLabel: 'Malî Haklar & Günlük Hayat',
    question: 'Kadınların kullandığı altın takıların (bilezik, yüzük, kolye) zekâtı gerekir mi?',
    arabicTerm: 'زكاة الحلي المباح في المذهب الحنفي',
    hanefiVerdict: '80,18 gr has altın nisabına ulaşırsa %2,5 zekât farzdır',
    shortAnswer:
      'Evet. Hanefî mezhebine göre kadınların kullandığı altın ve gümüş ziynet eşyaları, borçlar düşüldükten sonra 80,18 gram has (24 ayar) altın değerine ulaşıp üzerinden bir kamerî yıl geçtiğinde %2,5 zekâta tabidir.',
    detailedExplanation:
      'Hanefî fakihleri altın ve gümüşün yaratılış itibarıyla kıymet ve servet aracı (semen) olduğunu, kullanılmasının bu vasfı ortadan kaldırmadığını belirtir. Takılar pırlanta/inci gibi taş içeriyorsa yalnızca altın/gümüş kısmının saf ağırlığı hesaplanır; inci, elmas ve değerli taşlar ticaret amaçlı değilse zekâttan muaftır.',
    practicalNote:
      'Takıların zekâtı nakit olarak ödenebileceği gibi, kadının izni ve vekâletiyle kocası tarafından da ödenebilir. Tam hesaplama için Zekât Modülünü kullanabilirsiniz.',
    classicalSource: 'Serahsî, el-Mebsût, II, 192; Kâsânî, Bedâyiu’s-Sanâyi’, II, 17.',
  },
  {
    id: 'hf-21',
    code: 'HNF-21',
    category: 'mali-haklar-gunluk',
    categoryLabel: 'Malî Haklar & Günlük Hayat',
    question: 'Varlıklı bir kadının kendi malından kurban kesmesi vacip midir?',
    arabicTerm: 'وجوب الأضحية على المرأة الموسرة',
    hanefiVerdict: 'Nisap miktarı malı olan kadına kurban kesmek vaciptir',
    shortAnswer:
      'Evet. Hanefî mezhebinde kurban aile reisine değil, temel ihtiyaçları ve borçları dışında 80,18 gram altın değerinde mala sahip olan her hür ve mukîm Müslümana (kadın veya erkek) ayrı ayrı vaciptir.',
    detailedExplanation:
      'Kurban nisabında zekâttan farklı olarak "üzerinden bir yıl geçmesi (havl)" ve "malın artıcı (nâmî) olması" şartı aranmaz. Dolayısıyla nisap miktarı altın ziynetine veya birikimine sahip bir hanımın kendi adına kurban kesmesi (veya kestirmesi) vaciptir; kocasının kestiği kurban onun borcunu düşürmez.',
    practicalNote:
      'Kurban kesiminde vekâlet caiz olduğundan kadın kendi kurbanını kesmek üzere eşine, bir yakınına veya güvenilir bir kuruma vekâlet verebilir.',
    classicalSource: 'Merğînânî, el-Hidâye, IV, 68; el-Fetâva’l-Hindiyye, V, 292.',
  },
  {
    id: 'hf-22',
    code: 'HNF-22',
    category: 'mali-haklar-gunluk',
    categoryLabel: 'Malî Haklar & Günlük Hayat',
    question: 'Zengin kadın fakir olan kocasına zekât verebilir mi?',
    arabicTerm: 'إعطاء الزوجة زكاتها لزوجها الفقير',
    hanefiVerdict: 'İmâm Ebû Hanîfe’ye göre caiz değil; İmâmeyn’e göre caizdir',
    shortAnswer:
      'İmâm Ebû Hanîfe’ye göre eşler arası menfaat birliği sebebiyle kadın kocasına zekât veremez; ancak İmâm Ebû Yûsuf ve İmâm Muhammed’e (İmâmeyn) göre fakir kocaya zekât vermek caizdir.',
    detailedExplanation:
      'Kocanın fakir eşine zekât veremeyeceği konusunda Hanefî imamları ittifak etmiştir (çünkü kadının nafakası zaten kocaya aittir). Kadının fakir kocasına zekât vermesinde ise kadının kocasına nafaka yükümlülüğü bulunmadığından İmâmeyn (Ebû Yûsuf ve Muhammed) bunu caiz görmüş, İbn Mes’ûd’un eşi Zeyneb (r.a.) hadisini delil getirmiştir.',
    practicalNote:
      'İhtiyaç hâlinde fakir kocaya zekât verilmesinde İmâmeyn’in görüşüyle amel edilebileceği pek çok sonraki Hanefî fakihi tarafından ifade edilmiştir.',
    classicalSource: 'Kâsânî, Bedâyiu’s-Sanâyi’, II, 49–50; İbn Âbidîn, Reddü’l-Muhtâr, II, 346.',
  },
  {
    id: 'hf-23',
    code: 'HNF-23',
    category: 'mali-haklar-gunluk',
    categoryLabel: 'Malî Haklar & Günlük Hayat',
    question: 'Düğünde takılan takılar (ziynet eşyaları) Hanefî hukukuna göre kime aittir?',
    arabicTerm: 'ملكية الهدايا والحلي في العرس',
    hanefiVerdict: 'Kadına özgü takılar örfen kadının şahsî mülküdür',
    shortAnswer:
      'Hanefî fıkhında "Örf ile tayin, nass ile tayin gibidir" (Mecelle, md. 45) kaidesi gereğince düğünde kadına takılan bilezik, kolye, küpe gibi kadın ziynetleri aksi açıkça şart koşulmadıkça kadının şahsî mülküdür.',
    detailedExplanation:
      'Hanefî fakihleri eşler arasındaki hediye ve çeyiz ihtilaflarında (cihâz/mütâ’ ihtilafı) eşyanın kullanım niteliğine ve beldenin yerleşik örfüne itibar eder. Yalnızca kadının kullanımına mahsus altın ve takılar kadına, erkeğe mahsus eşyalar erkeğe aittir; kadının rızası olmadan harcanan takılar koca üzerinde borç hükmüne geçer.',
    practicalNote:
      'Düğün öncesi takıların borç mu yoksa hediye/mehir mi olduğu konusunda açıklık olması sonradan doğabilecek anlaşmazlıkları önler.',
    classicalSource: 'İbn Âbidîn, Reddü’l-Muhtâr, III, 157–159; Mecelle-i Ahkâm-ı Adliyye, md. 36, 45.',
  },
  {
    id: 'hf-24',
    code: 'HNF-24',
    category: 'mali-haklar-gunluk',
    categoryLabel: 'Malî Haklar & Günlük Hayat',
    question: 'Kadın kendi şahsî malından veya kazancından kocasının izni olmadan sadaka ve yatırım yapabilir mi?',
    arabicTerm: 'تصرف المرأة في مالها الخاص',
    hanefiVerdict: 'Tamamen serbesttir; koca izni şart değildir',
    shortAnswer:
      'Evet. Hanefî hukukunda reşit kadının malî ehliyeti tamdır; kendi maaşı, mirası, mehri veya birikimi üzerinde kocasının izni olmaksızın dilediği gibi alım-satım, yatırım, bağış ve sadaka tasarrufu yapabilir.',
    detailedExplanation:
      'Hanefî mezhebi kadının mülkiyet hakkını erkekle birebir eşit ve bağımsız kabul eder. Kadının şahsî kazancını ev harcamalarına katması kendi gönüllü ikramıdır; koca eşini kendi malını harcamaya veya hesabını devretmeye zorlayamaz. Yalnızca kocanın şahsî malından örf dışında büyük bağış yaparken onun izni gerekir.',
    practicalNote:
      'Evlilikte aile bütçesine karşılıklı rıza ile destek olmak faziletli bir yardımlaşmadır; ancak bu destek hukuken zorunlu bir yükümlülük değil kadının ihsanıdır.',
    classicalSource: 'Serahsî, el-Mebsût, XXIV, 158; Kâsânî, Bedâyiu’s-Sanâyi’, VI, 118.',
  },

  // --- İLAVE TAHÂRET & ÖZEL HÂLLER (HNF-25 – HNF-30) ---
  {
    id: 'hf-25',
    code: 'HNF-25',
    category: 'ozel-haller',
    categoryLabel: 'Özel Hâller & Tahâret',
    question: 'Âdet günleri içinde kanamanın 1–2 gün kesilip tekrar gelmesinin (ara temizlik) hükmü nedir?',
    arabicTerm: 'الطهر المتخلل بين الدمين في الحيض',
    hanefiVerdict: '10 gün içindeki ara temizlik de tek hayız hükmündedir',
    shortAnswer:
      'Hanefî mezhebinde fetvaya esas olan İmâm Ebû Hanîfe’nin görüşüne göre, 10 gün içinde kanamanın 1–2 günlüğüne kesilip yeniden gelmesi hâlinde aradaki kuru günler de hayız sayılır.',
    detailedExplanation:
      'Örneğin 2 gün kanama görüp 2 gün tamamen temiz kaldıktan sonra 2 gün daha kanama gören bir kadının toplam süresi 6 gün olup 10 günü aşmadığından aradaki 2 kuru gün "tuhr-ı fâsid" (geçersiz temizlik) sayılır ve 6 günün tamamı tek bir sahîh hayız kabul edilir. İki hayzı ayırabilen temizlik en az 15 tam gün olmalıdır.',
    practicalNote:
      'Ara kesilme sırasında âdetinin tamamen bittiğini zannedip gusül alarak namaz kılan veya oruç tutan kadın, 10 gün dolmadan tekrar kanama görünce o günlerin de hayız olduğu ortaya çıkar; kıldığı namazlar için mesuliyet yoktur, tuttuğu Ramazan orucunu ise sonradan kaza eder.',
    classicalSource: 'Birgivî, Zuhrü’l-Müteehhilîn; İbn Âbidîn, Reddü’l-Muhtâr, I, 289–290.',
  },
  {
    id: 'hf-26',
    code: 'HNF-26',
    category: 'ozel-haller',
    categoryLabel: 'Özel Hâller & Tahâret',
    question: 'Ramazan veya Hac için âdeti geciktiren ilaç kullanmak Hanefî mezhebinde caiz midir?',
    arabicTerm: 'استعمال الدواء لتأخير الحيض',
    hanefiVerdict: 'Tıbben zarar vermiyorsa mübahtır; kan gelmedikçe ibadetler geçerlidir',
    shortAnswer:
      'Sağlığa zarar vermediği uzman hekimce belirlenen âdet geciktirici ilaçları kullanmak Hanefî fıkhında caizdir; kanama başlamadığı sürece kadın temiz sayılır ve tuttuğu oruç ile yaptığı tavaf sahih olur.',
    detailedExplanation:
      'Hanefî mezhebinde hayız hükmü kanın fiilen görülmesine bağlanmıştır. Dolayısıyla ilaç kullanılması sebebiyle kanama gerçekleşmemişse kadın hükmen tâhir (temiz) kabul edilir; namazını kılar, orucunu tutar ve ziyaret tavafını yapabilir. Ancak beden sağlığına kalıcı zarar verecek müdahaleler "zarar izale edilir" kaidesi gereği caiz görülmez.',
    practicalNote:
      'Hac ve umrede dönüş bileti kısıtlı olan hanımlar için doktor kontrolünde geciktirici kullanmak Hanefî âlimlerince ruhsat olarak değerlendirilmiştir; normal zamanlarda ise fıtrî döngüye müdahale etmemek daha uygundur.',
    classicalSource: 'İbn Âbidîn, Reddü’l-Muhtâr, I, 304; el-Fetâva’l-Hindiyye, I, 39.',
  },
  {
    id: 'hf-27',
    code: 'HNF-27',
    category: 'ozel-haller',
    categoryLabel: 'Özel Hâller & Tahâret',
    question: 'Düşük (sıkt) yapan kadının gördüğü kanama nifâs mı yoksa istihâze mi sayılır?',
    arabicTerm: 'دم السقط وأحكامه في المذهب الحنفي',
    hanefiVerdict: 'Bebeğin bir uzvu belirmişse nifâs, belirmemişse şartlarına göre hayız veya istihâzedir',
    shortAnswer:
      'Hanefî mezhebine göre düşen ceninin parmak, tırnak, el veya baş gibi herhangi bir uzvu belirmişse ardından gelen kan nifâstır. Hiçbir uzuv belirmemişse kanama en az 3 gün sürer ve öncesinde 15 gün temizlik bulunursa hayız, aksi hâlde istihâzedir.',
    detailedExplanation:
      'Hanefî fakihleri ceninde uzuvların teşekkülünü genellikle gebeliğin yaklaşık 80–120 günleri (4. ay civarı) ile ilişkilendirir; ultrason veya tıbbî gözlemle uzuv oluşumu sabit olan düşükten sonraki kanama en çok 40 güne kadar nifâs hükmündedir. Et parçası (mudğa) şeklinde uzuvsuz erken düşüklerde ise nifâs doğmaz; kanama hayız şartlarını taşıyorsa hayız, taşımıyorsa istihâze kabul edilir.',
    practicalNote:
      'Uzuvları belirmiş düşükle gelen nifâs hâlinde de normal doğumda olduğu gibi kan kesildiği gün gusül alınarak namazlara başlanır; 40 günü beklemek gerekmez.',
    classicalSource: 'Merğînânî, el-Hidâye, I, 36; İbn Âbidîn, Reddü’l-Muhtâr, I, 302.',
  },
  {
    id: 'hf-28',
    code: 'HNF-28',
    category: 'ozel-haller',
    categoryLabel: 'Özel Hâller & Tahâret',
    question: 'Menopoz (iyâs) yaşı Hanefî mezhebinde kaçtır ve sonrasında gelen kanamanın hükmü nedir?',
    arabicTerm: 'سن الإياس في المذهب الحنفي',
    hanefiVerdict: 'Fetvaya esas sınır 55 kamerî yaştır',
    shortAnswer:
      'Hanefî mezhebinde müftâ bih (fetvaya esas) görüşe göre âdetten kesilme (iyâs) yaşı 55 kamerî yıldır (yaklaşık 53,5 miladî yaş). Bu yaştan sonra görülen kanamalar kural olarak istihâze (özür) hükmündedir.',
    detailedExplanation:
      'İbn Âbidîn’in aktardığı Hanefî fetvasına göre 55 kamerî yaşını dolduran bir kadının gördüğü sarı, bulanık veya hafif lekelenmeler kesinlikle istihâzedir ve namazı düşürmez. Ancak bazı Hanefî fakihleri 55 yaşından sonra da tıpkı gençlikteki gibi saf koyu kırmızı veya siyah renkte ve 3–10 gün aralığında düzenli kanama gelmesi hâlinde bunun istisnaen hayız sayılabileceğini kaydetmiştir.',
    practicalNote:
      'Menopoz sonrası görülen her türlü kanama hem fıkhî hükmün tespiti hem de sağlık tedbiri açısından mutlaka kadın doğum uzmanınca değerlendirilmelidir.',
    classicalSource: 'İbn Âbidîn, Reddü’l-Muhtâr, I, 304; el-Fetâva’l-Hindiyye, I, 36.',
  },
  {
    id: 'hf-29',
    code: 'HNF-29',
    category: 'ozel-haller',
    categoryLabel: 'Özel Hâller & Tahâret',
    question: 'Diş dolgusu, kaplama veya sabit protez gusül ve abdestin sıhhatine engel midir?',
    arabicTerm: 'حشو الأسنان وتلبيسها في الغسل',
    hanefiVerdict: 'Tedavi amaçlı sabit dolgu ve kaplama gusle engel değildir',
    shortAnswer:
      'Hayır. Hanefî mezhebinde gusülde ağzın içini yıkamak (mazmaza) farz olmakla birlikte, tedavi amacıyla yapılan sabit diş dolgusu, kaplama ve implantlar zaruret ve ihtiyaç gereği bedenin bir parçası hükmündedir; gusül geçerlidir.',
    detailedExplanation:
      'Hanefî fıkhında "meşakkat teysîri celbeder" ve "zaruretler memnû olan şeyleri mubah kılar" kaideleri uyarınca çıkarılması mümkün olmayan tedavi amaçlı dolgu, kanal tedavisi, kaplama ve diş telleri yara üzerindeki sargı (cebîre) hükmünde kabul edilir. Gusül sırasında ağız iyice çalkalanıp su dolgu ve kaplamaların dış yüzeyine ulaştırıldığında farz yerine getirilmiş olur.',
    practicalNote:
      'Takıp çıkarılabilen hareketli protezlerin ise gusül esnasında çıkarılıp altındaki damak yüzeyine suyun ulaştırılması kolay olduğundan çıkarılarak yıkanması gerekir.',
    classicalSource: 'İbn Âbidîn, Reddü’l-Muhtâr, I, 154, 280; Mecelle-i Ahkâm-ı Adliyye, md. 17, 21.',
  },
  {
    id: 'hf-30',
    code: 'HNF-30',
    category: 'ozel-haller',
    categoryLabel: 'Özel Hâller & Tahâret',
    question: 'Doğum sonrası lohusalık (nifâs) kanaması 40 günden çok önce — örneğin 15. günde — biterse 40 günü beklemek gerekir mi?',
    arabicTerm: 'انقطاع دم النفاس قبل الأربعين',
    hanefiVerdict: '40 günü beklemek gerekmez; kan kesildiği an gusledilir',
    shortAnswer:
      'Hayır. Hanefî mezhebinde nifâsın alt sınırı yoktur; kanama 10, 15 veya 20. günde tamamen kesilirse 40 günü beklemeden derhâl gusül alınıp namaz kılmaya ve Ramazan ise oruç tutmaya başlanır.',
    detailedExplanation:
      'Halk arasında yaygın olan "lohusa kadın mutlaka 40 gün namaz kılmaz" anlayışı Hanefî fıkhına aykırıdır. 40 gün yalnızca nifâsın üst sınırıdır. Kanama daha erken kesilip temizlik hâli belirginleştiğinde ibadet mükellefiyeti hemen başlar. Ancak 40 gün dolmadan önce kanama yeniden başlarsa aradaki kesinti 15 günden az olduğu için İmâm Ebû Hanîfe’ye göre nifâsın devamı sayılır.',
    practicalNote:
      'Sezaryenle doğum yapan anne de normal doğum yapan anneyle aynı nifâs hükümlerine tabidir; kan geliyorsa nifâstır, hiç kan gelmezse gusül alıp (sağlık durumu elverdiğince ima/oturarak) namazlarını kılar.',
    classicalSource: 'Merğînânî, el-Hidâye, I, 35; el-Fetâva’l-Hindiyye, I, 37.',
  },

  // --- İLAVE NAMAZ, ORUÇ, TESETTÜR & HAC (HNF-31 – HNF-37) ---
  {
    id: 'hf-31',
    code: 'HNF-31',
    category: 'ibadet-tesettur',
    categoryLabel: 'Namaz, Oruç & Hac',
    question: 'Hanımların sabah, akşam ve yatsı gibi cehrî namazlarda kıraati sesli mi yoksa gizli mi olmalıdır?',
    arabicTerm: 'جهر المرأة وإخفاؤها في القراءة',
    hanefiVerdict: 'Hanefî mezhebinde kadın bütün namazlarda gizli (hafî) kıraatle okur',
    shortAnswer:
      'Hanefî mezhebine göre hanımlar sabah, akşam ve yatsı namazları dahil kıldıkları tüm farz, vacip ve nafile namazlarda kıraati gizli (yalnızca kendi kulaklarının duyabileceği fısıltı düzeyinde) yaparlar.',
    detailedExplanation:
      'Hanefî fıkhında cehrî (sesli) kıraat erkeklere has bir hükümdür. Kadın tek başına namaz kılarken de yüksek sesle kıraat etmez; harfleri mahreçlerinden çıkararak kendi duyacağı kadar hafif sesle okuması yeterlidir. Yalnızca dilini ve dudaklarını hiç kıpırdatmadan sadece kalpten geçirmek ise Hanefî mezhebinde kıraat sayılmaz.',
    practicalNote:
      'Vitir namazındaki Kunut duaları ile bayram/teravih namazları da hanımlar tarafından aynı şekilde gizli kıraatle kılınır.',
    classicalSource: 'Kâsânî, Bedâyiu’s-Sanâyi’, I, 160; İbn Âbidîn, Reddü’l-Muhtâr, I, 535.',
  },
  {
    id: 'hf-32',
    code: 'HNF-32',
    category: 'ibadet-tesettur',
    categoryLabel: 'Namaz, Oruç & Hac',
    question: 'Kadınların evde tek başlarına namaz kılarken ezan veya ikâmet (kamet) okumaları gerekir mi?',
    arabicTerm: 'أذان المرأة وإقامتها للصلاة',
    hanefiVerdict: 'Gerekmez; okumaları tenzîhen mekruhtur',
    shortAnswer:
      'Hayır. Hanefî mezhebine göre ezan ve ikâmet yalnızca erkekler için müekked sünnettir; kadınlar namaz kılarken ezan ve kamet getirmezler, doğrudan niyet edip iftitah tekbiriyle namaza başlarlar.',
    detailedExplanation:
      'Hanefî fakihleri ezanın yüksek sesle ilân ve cemaate davet mahiyeti taşıdığını, ikâmetin de ezana tâbi olduğunu belirterek kadınların gerek tek başına gerekse kendi aralarında ezan ve kamet okumalarını tenzîhen mekruh saymışlardır. Ancak bir kadın bilmeden kamet getirip namaz kılsa namazı yine de sahihtir.',
    practicalNote:
      'Ezan okunurken ezanı dinleyip müezzinin söylediklerini içinden tekrar etmek ve ardından ezan duasını okumak ise kadın-erkek herkes için müstehaptır.',
    classicalSource: 'Merğînânî, el-Hidâye, I, 43; el-Fetâva’l-Hindiyye, I, 54.',
  },
  {
    id: 'hf-33',
    code: 'HNF-33',
    category: 'ibadet-tesettur',
    categoryLabel: 'Namaz, Oruç & Hac',
    question: 'Hanımların nafile oruç (Pazartesi–Perşembe, Şevval vb.) tutarken eşinden izin alması gerekir mi?',
    arabicTerm: 'صوم المرأة التطوع بإذن الزوج',
    hanefiVerdict: 'Koca hazır bulunuyorsa nafile oruçta rıza/izin aranır; farz ve kaza orucunda aranmaz',
    shortAnswer:
      'Hanefî mezhebine göre evli kadın, kocası şehirde (evde hazır) iken nafile oruç tutacaksa eşinin rızasını gözetir. Buna karşılık Ramazan farz orucu ve vakti daralmış kaza oruçları için koca izni şart değildir.',
    detailedExplanation:
      'Buhârî ve Müslim’de yer alan "Hiçbir kadın, kocası yanında iken onun izni olmadan (nafile) oruç tutmasın" hadisi gereğince aile hukukunun korunması için nafile oruçlarda eşin rızası gözetilir. Kocanın yolculukta, hastalıkta veya kendisinin de oruçlu olması gibi hâllerde ise ayrıca izin aramaya gerek yoktur.',
    practicalNote:
      'Ramazan’dan kalan kaza oruçlarını bir sonraki Ramazan yaklaşmadan geniş zamanda tutmak isteyen hanım eşiyle istişare ederek uygun günleri belirler; vakit daralmışsa izin almadan kaza orucunu tutması farzdır.',
    classicalSource: 'Kâsânî, Bedâyiu’s-Sanâyi’, II, 106; İbn Âbidîn, Reddü’l-Muhtâr, II, 430.',
  },
  {
    id: 'hf-34',
    code: 'HNF-34',
    category: 'ibadet-tesettur',
    categoryLabel: 'Namaz, Oruç & Hac',
    question: 'Hanımlar Ramazan’ın son on gününde itikâfa nasıl girerler?',
    arabicTerm: 'اعتكاف المرأة في مسجد بيتها',
    hanefiVerdict: 'Evinde namaz için ayırdığı odada/köşede (mescid-i beyt) itikâf yapar',
    shortAnswer:
      'Hanefî mezhebine göre hanımlar camide değil, kendi evlerinde namaz kılmak için belirledikleri oda veya köşede (mescid-i beyt) itikâfa girerler; camide itikâf yapmaları Hanefî’de tahrîmen mekruhtur.',
    detailedExplanation:
      'Hanefî fıkhında kadının evinde namaz için ayırdığı yer itikâf açısından cami hükmündedir. Evli hanım itikâf için eşinin rızasını alır; itikâf süresince tuvalet, abdest ve yiyecek-içecek temin edecek kimse yoksa temel ihtiyaçlar dışında o bölmeden çıkmaz. Evde henüz belirlenmiş bir namaz köşesi yoksa itikâf niyetiyle bir oda veya köşe tayin edebilir.',
    practicalNote:
      'Sünnet olan 10 günlük itikâfa imkân bulamayan hanımlar, Hanefî mezhebinde İmâm Muhammed’in fetvaya esas görüşüne göre bir saatlik veya tek günlük "nafile itikâf" niyetiyle de itikâf sevabı kazanabilirler.',
    classicalSource: 'Merğînânî, el-Hidâye, I, 131; İbn Âbidîn, Reddü’l-Muhtâr, II, 441.',
  },
  {
    id: 'hf-35',
    code: 'HNF-35',
    category: 'ibadet-tesettur',
    categoryLabel: 'Namaz, Oruç & Hac',
    question: 'Abdest alırken başörtüsü üzerine mesh (alel-himâr) yapmak Hanefî mezhebinde geçerli midir?',
    arabicTerm: 'المسح على الخمار في الوضوء',
    hanefiVerdict: 'Su alta geçmiyorsa geçerli değildir; saçlara doğrudan mesh şarttır',
    shortAnswer:
      'Hayır. Hanefî mezhebinde abdestte başın en az dörtte birinin doğrudan ıslatılması farzdır; suyu alta geçirmeyen kalın başörtüsü veya bone üzerine yapılan meshle abdest sahih olmaz.',
    detailedExplanation:
      'Mâide 5/6’daki "başlarınızı meshedin" emri Hanefî fıkhında doğrudan başa/saçlara ıslaklığın temas etmesini gerektirir. Ancak başörtüsü ince olup ıslak el üzerinden sürüldüğünde su doğrudan saçların en az dörtte birini ıslatacak şekilde alta geçiyorsa bu durumda mesh geçerli olur.',
    practicalNote:
      'Dışarıda veya yolculukta tesettür hassasiyeti sebebiyle başörtüsünü tamamen açamayan hanımlar, yalnızca alın ve ön saç kısmından elini içeri sokarak başın dörtte birini doğrudan meshedebilirler.',
    classicalSource: 'Merğînânî, el-Hidâye, I, 14; el-Fetâva’l-Hindiyye, I, 6.',
  },
  {
    id: 'hf-36',
    code: 'HNF-36',
    category: 'ibadet-tesettur',
    categoryLabel: 'Namaz, Oruç & Hac',
    question: 'Kadınların cenaze namazına katılması ve kabir ziyaretinde bulunmasının Hanefî hükmü nedir?',
    arabicTerm: 'صلاة الجنازة وزيارة القبور للنساء',
    hanefiVerdict: 'Cenaze namazı kılmaları ve tesettür/edep içinde kabir ziyareti caizdir',
    shortAnswer:
      'Hanefî mezhebine göre hanımların cenaze namazı kılmaları caiz ve sahihtir. Ölümü hatırlamak, ibret almak ve dua etmek amacıyla tesettüre riayet edip feryat etmeksizin kabir ziyaretinde bulunmaları da esah görüşe göre caiz ve menduptur.',
    detailedExplanation:
      'Hz. Âişe (r.a.) validemizin kabir ziyaretinde bulunması ve Efendimiz’in (s.a.v.) "Size kabir ziyaretini yasaklamıştım, artık ziyaret edebilirsiniz; zira kabir ziyareti âhireti hatırlatır" (Müslim, Cenâiz, 106) hadisi Hanefî fakihlerince kadın-erkek umumi kabul edilmiştir. Yalnızca cenaze alayının peşinden gidip yüksek sesle ağıt yakmak ve izdiham oluşturmak mekruh görülür.',
    practicalNote:
      'Kadınlar cenaze namazında erkek cemaatin hemen arkasındaki safta durarak kılarlar; kendi başlarına da vefat eden yakınının cenaze namazını kılabilirler.',
    classicalSource: 'İbn Âbidîn, Reddü’l-Muhtâr, II, 242; el-Fetâva’l-Hindiyye, V, 350.',
  },
  {
    id: 'hf-37',
    code: 'HNF-37',
    category: 'ibadet-tesettur',
    categoryLabel: 'Namaz, Oruç & Hac',
    question: 'Âdetli veya lohusa olan bir hanım tilâvet secdesi âyetini dinlerse secde etmesi gerekir mi?',
    arabicTerm: 'سجدة التلاوة على الحائض والنفساء',
    hanefiVerdict: 'Gerekmez; temizlendikten sonra da kaza edilmez',
    shortAnswer:
      'Hayır. Hanefî mezhebinde tilâvet secdesinin vacip olması namaz kılma ehliyetine bağlıdır. Hayızlı veya nifâslı iken secde âyetini işiten kadına tilâvet secdesi vacip olmaz ve temizlendikten sonra kaza etmesi gerekmez.',
    detailedExplanation:
      'Hanefî fakihleri hayızlı kadının secde âyetini duymasını, cünüp kimsenin duymasından ayırır: Cünüp kimse gusledip namaz kılmakla mükellef olduğu için duyduğu secde âyetini temizlenince yapar; hayızlı ve lohusa kadın ise o hâlde namazla hiç mükellef olmadığından üzerinden namaz gibi tilâvet secdesi de tamamen düşer.',
    practicalNote:
      'Temiz hâlde iken (abdestsiz dahi olsa) secde âyetini okuyan veya dinleyen hanıma ise tilâvet secdesi vacip olur; abdestli olduğu en uygun vakitte kıbleye dönerek bir secde yapar.',
    classicalSource: 'Merğînânî, el-Hidâye, I, 79; İbn Âbidîn, Reddü’l-Muhtâr, II, 107.',
  },

  // --- İLAVE AİLE, MEHİR & NAFAKA (HNF-38 – HNF-44) ---
  {
    id: 'hf-38',
    code: 'HNF-38',
    category: 'aile-mehir-nafaka',
    categoryLabel: 'Aile, Mehir & Nafaka',
    question: 'Süt akrabalığı (radâ’) Hanefî mezhebinde kaç emzirme ile ve hangi yaş aralığında sabit olur?',
    arabicTerm: 'أحكام الرضاع ومدته في المذهب الحنفي',
    hanefiVerdict: 'Fetva 2 kamerî yıl (24 ay) içindeki tek bir yudum dahi süt akrabalığını doğurur',
    shortAnswer:
      'Hanefî mezhebinde fetvaya esas olan İmâmeyn’in (Ebû Yûsuf ve Muhammed) görüşüne göre emzirme süresi 2 kamerî yıldır (İmâm Ebû Hanîfe’ye göre 30 ay). Bu süre içinde miktarı ne kadar az olursa olsun sütün bebeğin midesine ulaşmasıyla süt akrabalığı kesin olarak sabit olur.',
    detailedExplanation:
      'Hanefî fıkhı süt akrabalığında sayı (örneğin 5 doyurucu emzirme) şartı aramaz; "Sizi emziren sütanneleriniz ve sütkızkardeşleriniz size haram kılındı" (Nisâ 4/23) ayetinin mutlak ifadesine dayanarak bir yudum sütün dahi 2 yaş içinde mideye ulaşmasını yeterli görür. İhtiyat açısından 24 ile 30 ay arasındaki emzirmelerde de nikâh engeli doğabileceği dikkate alınır.',
    practicalNote:
      'Süt kardeşliği ileride evlilik engeli doğurduğu için süt anne ve emzirilen bebeklerin kimlik bilgilerinin yazılı olarak ailece kayıt altına alınması son derece önemlidir.',
    classicalSource: 'Merğînânî, el-Hidâye, I, 217–218; İbn Âbidîn, Reddü’l-Muhtâr, III, 209–212.',
  },
  {
    id: 'hf-39',
    code: 'HNF-39',
    category: 'aile-mehir-nafaka',
    categoryLabel: 'Aile, Mehir & Nafaka',
    question: 'Koca, eşinin kendi anne-babasını ziyaret etmesine veya ailesini görmesine engel olabilir mi?',
    arabicTerm: 'حق الزوجة في زيارة والديها وصلة الرحم',
    hanefiVerdict: 'Anne-babasını haftada bir ziyaret etmekten ve onları ağırlamaktan men edemez',
    shortAnswer:
      'Hayır. Hanefî fıkhına göre koca, eşinin kendi anne-babasını haftada bir kez ziyaret etmesine veya anne-babasının kızlarını görmeye gelmesine engel olamaz; diğer mahrem akrabalar için de örfe uygun (yılda bir veya makul aralıklarla) ziyaret hakkı vardır.',
    detailedExplanation:
      'Hanefî fakihleri sıla-i rahmin ve ebeveyne iyiliğin Kur’ân emri olduğunu vurgulayarak evliliğin kadını ailesinden koparma hakkı vermediğini açıkça belirtir. Hatta kadının yaşlı, felçli veya bakıma muhtaç anne-babası varsa ve bakacak başka kimse bulunmuyorsa koca razı olmasa dahi kadının onlara bakmaya gitme hakkı saklıdır.',
    practicalNote:
      'Aynı şekilde kadının kendi evinde anne-babasıyla iletişim kurması ve meşru ihtiyaçlarını gözetmesi kocanın izniyle kısıtlanabilecek bir lütuf değil, fıkhen korunan temel bir haktır.',
    classicalSource: 'İbn Âbidîn, Reddü’l-Muhtâr, III, 603; el-Fetâva’l-Hindiyye, I, 556.',
  },
  {
    id: 'hf-40',
    code: 'HNF-40',
    category: 'aile-mehir-nafaka',
    categoryLabel: 'Aile, Mehir & Nafaka',
    question: 'Koca nafaka vermiyor, şiddet uyguluyor veya uzun süre kayıpsa kadının Hanefî hukukundaki çıkış yolu nedir?',
    arabicTerm: 'التفريق القضائي للضرر والإعسار',
    hanefiVerdict: 'Nafaka için koca adına borçlanma ve zararda hâkim kararıyla tefrîk (ayrılık)',
    shortAnswer:
      'Klasik Hanefî mezhebinde nafakasızlık hâlinde hâkim kadına koca hesabına borçlanma ve kocanın malından tahsil yetkisi verir; şiddetli geçimsizlik, uzun süre kaybolma (mefkûd) ve ağır mağduriyet hâllerinde ise müteahhir Hanefî hukuku (Osmanlı Hukuk-ı Aile Kararnamesi) hâkim kararıyla boşanma (tefrîk) yolunu açmıştır.',
    detailedExplanation:
      'Hanefî hukuk tarihinde kadının evlilik içinde sahipsiz ve zarara mahkûm bırakılmaması için zaruret hâllerinde adlî müdahale mekanizması geliştirilmiştir. Kocanın nafakayı kasden vermemesi hâlinde hapis ve malına haciz uygulanır; kocanın akıl hastalığı, cinsel iktidarsızlık (innîn), ağır şiddet veya terk nedeniyle evlilik çekilmez hâle gelmişse yetkili mahkeme nikâhı feshederek kadını mağduriyetten kurtarır.',
    practicalNote:
      'Nikâh sırasında kadına "tefvîz-i talak" (boşama yetkisi devri) tanınması da Hanefî mezhebinde kadını bu tür ağır mağduriyetlere karşı baştan güvenceye alan en pratik hukukî tedbirdir.',
    classicalSource: 'Mevsılî, el-İhtiyâr, IV, 14; İbn Âbidîn, Reddü’l-Muhtâr, III, 577; Hukuk-ı Aile Kararnamesi, md. 126–130.',
  },
  {
    id: 'hf-41',
    code: 'HNF-41',
    category: 'aile-mehir-nafaka',
    categoryLabel: 'Aile, Mehir & Nafaka',
    question: 'Aşırı öfke anında veya şaka ile söylenen boşama sözü Hanefî mezhebinde geçerli midir?',
    arabicTerm: 'طلاق الغضبان والهازل في المذهب الحنفي',
    hanefiVerdict: 'Şaka ve normal öfkede geçerlidir; şuurun kapandığı cinnet derecesi öfkede geçersizdir',
    shortAnswer:
      'Hanefî mezhebine göre evlilik ve boşama ciddiyet gerektirdiğinden şaka ile veya normal sinirlilik hâlinde söylenen açık (sarih) talâk geçerlidir. Ancak ne söylediğini ve ne yaptığını hiç bilmeyecek derecede aklı örten taşkın öfke (iğlâk / dehşet hâli) sırasında söylenen boşama vaki olmaz.',
    detailedExplanation:
      'İbn Âbidîn, öfkeyi üç dereceye ayırır: (1) Aklın tamamen yerinde olduğu başlangıç öfkesinde talâk kesinlikle vaki olur. (2) İnsanın şuurunu yitirip deli gibi ne dediğini bilmediği son derecede talâk kesinlikle vaki olmaz. (3) Bu ikisi arasındaki yoğun öfke hâlinde ise kişinin söz ve davranışlarında dengesizlik ve irade kaybı baskınsa fetvada talâkın düşmeyeceği yönünde ihtiyatlı inceleme yapılır.',
    practicalNote:
      'Öfke ve aile tartışması anlarında boşama kelimelerinin kesinlikle ağıza alınmaması gerekir; gerçekleşmiş somut olaylarda mutlaka ehl-i ilim bir müftüye iki taraf dinlenerek danışılmalıdır.',
    classicalSource: 'İbn Âbidîn, Reddü’l-Muhtâr, III, 244; el-Fetâva’l-Hindiyye, I, 353.',
  },
  {
    id: 'hf-42',
    code: 'HNF-42',
    category: 'aile-mehir-nafaka',
    categoryLabel: 'Aile, Mehir & Nafaka',
    question: 'Kayınpeder, üvey oğul ve kayınbirader karşısında tesettür ve mahremiyet sınırları nedir?',
    arabicTerm: 'المحارم بالمصاهرة وحدود الحجاب',
    hanefiVerdict: 'Kayınpeder ve üvey oğul ebedî mahremdir; kayınbirader ve enişte nâmahremdir',
    shortAnswer:
      'Hanefî mezhebine göre nikâh akdi yapıldığı andan itibaren kayınpeder (kocanın babası ve dedeleri) ile eşin önceki evliliğinden olan oğulları kadına ebediyen mahremdir; yanlarında başörtüsü ve dış kıyafet şartı aranmaz. Kayınbirader (eşin kardeşi), enişte ve kuzenler ise yabancı (nâmahrem) hükmündedir.',
    detailedExplanation:
      'Nisâ Sûresi 4/23 uyarınca sıhriyet (evlilik) yoluyla oluşan mahremiyetlerden kayınpederlik nikâh akdiyle derhâl ve ebedî olarak sabit olur; boşanma veya vefatla dahi bu mahremiyet kalkmaz. Buna karşılık eşin erkek kardeşi (kayınbirader), ablasının kocası (enişte) ve amca/dayı/hala/teyze oğulları ile tesettür ve halvet sınırlarına riayet etmek farzdır.',
    practicalNote:
      'Hanefî fıkhında kadının müstakil mesken hakkının temel hikmetlerinden biri de, eşinin nâmahrem akrabalarıyla aynı çatı altında sürekli tesettür zorluğu yaşamamasını sağlamaktır.',
    classicalSource: 'Merğînânî, el-Hidâye, I, 187–188; İbn Âbidîn, Reddü’l-Muhtâr, III, 29–34.',
  },
  {
    id: 'hf-43',
    code: 'HNF-43',
    category: 'aile-mehir-nafaka',
    categoryLabel: 'Aile, Mehir & Nafaka',
    question: 'Boşanma hâlinde çeyiz ve ev eşyalarının kime ait olduğu konusunda ihtilaf çıkarsa Hanefî hükmü nedir?',
    arabicTerm: 'الاختلاف في متاع البيت والجهاز',
    hanefiVerdict: 'Önce belge/şahit, yoksa eşyanın kullanım niteliği ve örfe itibar edilir',
    shortAnswer:
      'Hanefî mezhebine göre ev eşyalarında anlaşmazlık çıktığında öncelikle fatura veya şahit gibi kesin delillere bakılır. Delil yoksa yalnız kadının kullandığı eşyalar kadına, yalnız erkeğin kullandığı eşyalar erkeğe verilir; ortak ev eşyalarında ise beldenin çeyiz örfü ve yemin esası uygulanır.',
    detailedExplanation:
      'İmâm Ebû Hanîfe ve İmâm Ebû Yûsuf, ortak kullanılan ev eşyalarında delil bulunmadığında zilyetlik ve evin mesuliyeti karinesini esas alırken, İmâm Muhammed ve sonraki Hanefî fakihleri beldede kimin hangi eşyayı alma örfü varsa (örneğin gelin çeyizi listesi) ona göre hüküm verilmesini benimsemiştir. Kadının kendi parasıyla veya babasının hediyesiyle getirdiği tüm çeyiz kadının şahsî mülküdür.',
    practicalNote:
      'Evlilik öncesi veya esnasında alınan değerli ev eşyası ve ziynetlerin kime ait olduğunun makul bir liste veya fatura kaydıyla tutulması hak kaybını önler.',
    classicalSource: 'Kâsânî, Bedâyiu’s-Sanâyi’, II, 307; İbn Âbidîn, Reddü’l-Muhtâr, III, 158.',
  },
  {
    id: 'hf-44',
    code: 'HNF-44',
    category: 'aile-mehir-nafaka',
    categoryLabel: 'Aile, Mehir & Nafaka',
    question: 'Bebeği emzirmek (irzâ’) evlilik sürerken veya boşanma sonrası annenin hukukî zorunluluğu mudur?',
    arabicTerm: 'حكم إرضاع الأم لولدها وأجرة الرضاع',
    hanefiVerdict: 'Evlilikte diyâneten vazifedir; boşanmış anne emzirme ücreti talep edebilir',
    shortAnswer:
      'Hanefî mezhebine göre evlilik devam ederken annenin bebeğini emzirmesi dinen ve ahlaken (diyâneten) vazifesidir; ancak çocuk başka süt kabul etmediği zaruret hâli dışında hukuken zorlanamaz. Boşanmış (iddeti bitmiş) anne ise çocuğunu emzirmek için babadan emsal emzirme ücreti (ecir-i misil) talep edebilir.',
    detailedExplanation:
      'Bakara 2/233 ve Talâk 65/6 ayetleri ışığında Hanefî fakihleri bebeğin beslenme masrafını (nafakasını) tamamen babaya yüklemiştir. Evlilik sürerken annenin nafakasını koca zaten karşıladığı için anne ayrıca emzirme ücreti alamaz; fakat bâin boşanıp iddeti tamamlanan anne artık kocanın nafaka yükümlülüğünden çıktığından bebeği emzirmesi karşılığında emsal sütanne ücreti almaya herkesten önce hak sahibidir.',
    practicalNote:
      'Çocuğun sağlığı annenin sütüne bağlıysa ve başka beslenme/sütanne imkânı yoksa bebeğin hayatını korumak için annenin emzirmesi kazâen de vacip olur.',
    classicalSource: 'Merğînânî, el-Hidâye, II, 39; Kâsânî, Bedâyiu’s-Sanâyi’, IV, 40–41.',
  },

  // --- İLAVE MALÎ HAKLAR & GÜNLÜK HAYAT (HNF-45 – HNF-50) ---
  {
    id: 'hf-45',
    code: 'HNF-45',
    category: 'mali-haklar-gunluk',
    categoryLabel: 'Malî Haklar & Günlük Hayat',
    question: 'Kadınların kendi mesleklerini icra etmeleri ve gelir elde etmeleri Hanefî hukukunda caiz midir?',
    arabicTerm: 'عمل المرأة وكسبها المشروع',
    hanefiVerdict: 'Meşru sınırlar içinde çalışması caizdir; kazancı tamamen kendisine aittir',
    shortAnswer:
      'Evet. Hanefî hukukunda kadın meşru bir iş alanında, tesettür ve aile huzurunu gözeterek mesleğini icra edebilir ve gelir elde edebilir. Evlilik öncesi çalışma şartı konuşulmuşsa koca sonradan bunu tek taraflı engelleyemez; elde edilen kazancın tamamı kadının şahsî mülküdür.',
    detailedExplanation:
      'Klasik Hanefî kitaplarında kadınların tıp (ebelik/hekimlik), öğretmenlik, ticaret, terzilik, dokumacılık ve vakıf yöneticiliği gibi meslekleri icra etmesi tabii bir hak olarak ele alınır. İbn Âbidîn, kadının toplumun ihtiyaç duyduğu alanlarda (özellikle kadınlara yönelik sağlık ve eğitim hizmetlerinde) çalışmasının meşru olduğunu ve elde ettiği gelire kocanın müdahale edemeyeceğini vurgular.',
    practicalNote:
      'Çalışan hanımın maaşı ne kadar yüksek olursa olsun evin temel geçim sorumluluğu Hanefî hukukunda yine de kocaya aittir; kadının ev bütçesine katkısı tamamen gönüllü rızasına bağlıdır.',
    classicalSource: 'İbn Âbidîn, Reddü’l-Muhtâr, III, 577, 603; Serahsî, el-Mebsût, V, 185.',
  },
  {
    id: 'hf-46',
    code: 'HNF-46',
    category: 'mali-haklar-gunluk',
    categoryLabel: 'Malî Haklar & Günlük Hayat',
    question: 'Hanımların kaş düzeltmesi, saç boyaması ve estetik işlemlerinin Hanefî fıkhındaki ölçüsü nedir?',
    arabicTerm: 'الزينة والنمص والخضاب والجراحة التجميلية',
    hanefiVerdict: 'Fıtratı bozan aşırılıklar yasak; kusur giderme ve eş için meşru süslenme caizdir',
    shortAnswer:
      'Hanefî mezhebine göre kaşları doğal yapısından çıkarıp incelterek fıtratı değiştirmek (nems) caiz görülmez; ancak yüzdeki anormal kılları veya kaş ortasında birleşen aşırı tüyleri temizlemek caizdir. Kına ve siyah dışındaki renklerle saç boyamak caizdir; tıbbî kusur veya yanık/kaza izini gideren estetik operasyonlar caiz, sırf yaratılışı değiştirmeye yönelik keyfî cerrahî müdahaleler caiz değildir.',
    detailedExplanation:
      'İbn Âbidîn, hadiste yasaklanan "nems" (kaş yolma) fiilinin fıtratı bozma ve dışarıya teşhir/aldatma amacıyla yapılan aşırı inceltmeye yönelik olduğunu; buna karşılık kadının yüzünde normalin dışında çıkan sakal/bıyık tüylerini almasının ve eşine güzel görünmek için fıtratı bozmayan temizlik ve süslenme yapmasının müstehap olduğunu belirtir. Saçın simsiyah boyanması hadislerde hoş görülmediğinden kahverengi, kızıl, kına vb. tonlar tercih edilir.',
    practicalNote:
      'Cilt altına kalıcı mürekkep işlenen dövme (veşm) ve kalıcı kaş dövmesi caiz değildir; abdeste engel olmayan geçici kozmetik ve kına ise ev içinde ve mahremler yanında serbesttir.',
    classicalSource: 'İbn Âbidîn, Reddü’l-Muhtâr, VI, 373, 422; el-Fetâva’l-Hindiyye, V, 358–359.',
  },
  {
    id: 'hf-47',
    code: 'HNF-47',
    category: 'mali-haklar-gunluk',
    categoryLabel: 'Malî Haklar & Günlük Hayat',
    question: 'Kadınların ipek elbise giymesi ve altın-gümüş takı kullanmasının Hanefî hükmü nedir?',
    arabicTerm: 'لبس الحرير والتحلي بالذهب للنساء',
    hanefiVerdict: 'Hanımlar için tamamen helal ve mübahtır',
    shortAnswer:
      'Evet. Hanefî mezhebine göre saf ipek kıyafet giymek ve altın-gümüş ziynet eşyası kullanmak erkeklere haram, kadınlara ise hadis-i şerifle kesin olarak helal ve mübahtır.',
    detailedExplanation:
      'Hz. Peygamber’in (s.a.v.) bir eline ipek, diğer eline altın alarak "Şu ikisi ümmetimin erkeklerine haram, kadınlarına helal kılınmıştır" (Ebû Dâvûd, Libâs, 11) buyurması Hanefî fıkhında kesin delildir. Kadınlar altın ve gümüş takılarını diledikleri gibi takabilirler; ancak dışarıda yabancı bakışları tahrik edecek gösterişten kaçınmak ve nisap miktarına (80,18 gr has altın) ulaştığında yıllık %2,5 zekâtını vermek gerekir.',
    practicalNote:
      'Altın ve gümüş mutfak/yemek kaplarında (çatal, kaşık, tabak) yiyip içmek ise hem erkeklere hem kadınlara haramdır; ruhsat yalnızca takı ve ziynet kullanımına mahsustur.',
    classicalSource: 'Merğînânî, el-Hidâye, IV, 82–83; el-Fetâva’l-Hindiyye, V, 331–335.',
  },
  {
    id: 'hf-48',
    code: 'HNF-48',
    category: 'mali-haklar-gunluk',
    categoryLabel: 'Malî Haklar & Günlük Hayat',
    question: 'Kadının mirasta kocasından, babasından ve evlatlarından aldığı kesin Hanefî payları nelerdir?',
    arabicTerm: 'أنصبة المرأة في علم الفرائض الحنفي',
    hanefiVerdict: 'Kur’ân ile sabit mahfuz hisseler (ashâb-ı ferâiz); kimse mahrum edemez',
    shortAnswer:
      'Hanefî ferâiz hukukunda kadın asla mirastan dışlanamaz: Kocasından çocuk yoksa 1/4, varsa 1/8; tek kız evlat ise 1/2, iki veya daha fazla kız ise 2/3 (erkek kardeşle birlikte 1’e 2); anne olarak çocuk varsa 1/6, çocuk ve birden fazla kardeş yoksa 1/3 pay alır.',
    detailedExplanation:
      'Kadının mirastaki payı doğrudan Kur’ân ayetleriyle (Nisâ 4/11–12, 176) belirlenmiş "ashâb-ı ferâiz" payıdır. Üstelik Hanefî mezhebinde mirasta artan pay kaldığında (reddiye), kız evlat ve anne — eşler hariç — hisseleri oranında artan terekeyi de geri alır. Bir babanın "kızlarımı mirastan çıkarıyorum" şeklinde vasiyet yapması veya sağlığında kız çocuklarını maldan mahrum bırakması Hanefî hukukunda geçersiz ve zulümdür.',
    practicalNote:
      'Eşin, kızların, annenin ve kız kardeşlerin tam kesirli paylarını somut aile senaryonuza göre görmek için üst menüdeki Miras modülünü kullanabilirsiniz.',
    classicalSource: 'Secâvendî, es-Sirâciyye fi’l-Ferâiz; Kâsânî, Bedâyiu’s-Sanâyi’, VII, 396–412.',
  },
  {
    id: 'hf-49',
    code: 'HNF-49',
    category: 'mali-haklar-gunluk',
    categoryLabel: 'Malî Haklar & Günlük Hayat',
    question: 'Nisap miktarı malı bulunan bir hanımın Ramazan fitresini (sadaka-i fıtır) kim öder?',
    arabicTerm: 'صدقة الفطر على المرأة الموسرة',
    hanefiVerdict: 'Kendi malı nisaba ulaşıyorsa fitre bizzat kadına vaciptir',
    shortAnswer:
      'Hanefî mezhebine göre fıtır sadakası (fitre), temel ihtiyaçları ve borçları dışında 80,18 gram altın değerinde mala sahip her hür Müslümana bizzat vaciptir. Dolayısıyla nisap miktarı altın ziynetine veya birikime sahip kadının fitresini kendisi vermesi gerekir; kocası onun bilgisi ve rızasıyla öderse borcu düşer.',
    detailedExplanation:
      'Hanefî fıkhında koca yalnızca kendisinin ve küçük (baliğ olmamış) fakir çocuklarının fitresinden sorumludur; eşinin fitresini ödemekle hukuken yükümlü değildir. Bununla birlikte eşinin nisap miktarı malı yoksa ona zaten fitre vacip olmaz. Nisap miktarı malı olan hanım ise fitresini bizzat verebileceği gibi, eşinin "senin fitreni de veriyorum" diyerek rızasıyla ödemesi de geçerlidir.',
    practicalNote:
      'Kurban nisabında olduğu gibi fitre nisabında da malın üzerinden bir yıl geçmesi (havl) şartı aranmaz; Ramazan Bayramı’nın birinci günü fecir doğduğunda nisaba sahip olmak yeterlidir.',
    classicalSource: 'Merğînânî, el-Hidâye, I, 114–115; İbn Âbidîn, Reddü’l-Muhtâr, II, 359–362.',
  },
  {
    id: 'hf-50',
    code: 'HNF-50',
    category: 'mali-haklar-gunluk',
    categoryLabel: 'Malî Haklar & Günlük Hayat',
    question: 'Kadınların ticarî ortaklık, vakıf kurma, vekâlet ve şahitlik ehliyeti Hanefî hukukunda nasıldır?',
    arabicTerm: 'أهلية المرأة في العقود والوقف والشهادة',
    hanefiVerdict: 'Tüm malî akitlerde tam ve eşit ehliyet; kadınlara özel hâllerde tek kadın şahitliği yeterlidir',
    shortAnswer:
      'Hanefî hukukunda akıl-bâliğ kadın; alım-satım, şirket ortaklığı, vakıf kurma ve yönetme (mütevellilik), vekâlet, kefalet ve malî yargılamada erkekle birebir eşit sözleşme ehliyetine sahiptir. Malî davalarda iki kadının şahitliği bir erkeğe denk tutulurken, doğum ve kadınlara özgü durumlarda tek bir güvenilir kadının şahitliği dahi Hanefî mezhebinde kesin delil sayılır.',
    detailedExplanation:
      'Osmanlı ve İslam hukuku uygulamasında Hanefî mezhebinin bu tam ehliyet ilkesi sayesinde kadınlar binlerce vakıf kurmuş, mahkemelerde bizzat dava açmış ve ticarî ortaklıklarda tam yetkiyle yer almıştır. İmâm Ebû Hanîfe’ye göre had ve kısas dışındaki malî ve ailevî davalarda kadınların şahitliği (veya hakemliği) geçerlidir; erkeklerin muttali olamayacağı doğum, bekâret ve kadınlara mahsus tıbbî hususlarda ise tek kadının şehadetiyle hüküm verilir.',
    practicalNote:
      'Hanefî hukukunda kadının şirket kurması, gayrimenkul alıp satması veya vekâlet vermesi için kocasından ya da babasından hukukî onay alması gerekmez.',
    classicalSource: 'Merğînânî, el-Hidâye, III, 116–118; Mecelle-i Ahkâm-ı Adliyye, md. 1685; Kâsânî, Bedâyiu’s-Sanâyi’, VI, 277.',
  },
];

// ============================================================================
// 4. HANEFÎ HAYIZ, NİFÂS VE İDDET HESAPLAMA MOTORU (SADECE HANEFÎ)
// ============================================================================

export interface HanefiHayizInput {
  bleedingDays: number;
  bleedingHours: number;
  priorPurityDays: number;
  isFirstTime: boolean; // Mübtedie vs Mu'tâde
  habitDays: number; // Yerleşik âdet (3-10 arası)
}

export interface HanefiHayizResult {
  classification: 'Sahîh Hayız' | 'İstihâze (Özür Kanaması)' | 'Kısmen Hayız · Kısmen İstihâze';
  totalHours: number;
  hayizDaysCount: number;
  istihazeDaysCount: number;
  requiresGhusl: boolean;
  prayerGuidance: string;
  fastingGuidance: string;
  explanation: string;
  classicalBasis: string;
}

export function analyzeHanefiHayiz(input: HanefiHayizInput): HanefiHayizResult {
  const days = Math.max(0, Number.isFinite(input.bleedingDays) ? input.bleedingDays : 0);
  const hours = Math.max(0, Math.min(23, Number.isFinite(input.bleedingHours) ? input.bleedingHours : 0));
  const totalHours = days * 24 + hours;
  const totalDays = Math.round((totalHours / 24) * 100) / 100;
  const purity = Math.max(0, Number.isFinite(input.priorPurityDays) ? input.priorPurityDays : 0);
  const habit = Math.max(3, Math.min(10, Number.isFinite(input.habitDays) ? input.habitDays : 6));

  // Rule 1: Prior purity less than 15 full days -> cannot initiate a new valid hayız yet
  if (purity < 15) {
    return {
      classification: 'İstihâze (Özür Kanaması)',
      totalHours,
      hayizDaysCount: 0,
      istihazeDaysCount: totalDays,
      requiresGhusl: false,
      prayerGuidance:
        'Namazlar düşmez; her namaz vakti için abdest alınarak kılınır. Kılınmayan namaz varsa kaza edilir.',
      fastingGuidance: 'Oruca engel değildir; Ramazan orucu tutulur.',
      explanation: `Hanefî mezhebine göre iki hayız arasında en az 15 tam gün (360 saat) temizlik bulunması şarttır. Önceki temizlik süresi (${purity} gün) 15 günü doldurmadığından bu kanama yeni bir hayız başlatmaz ve istihâze (özür) hükmündedir.`,
      classicalBasis: 'Birgivî, Zuhrü’l-Müteehhilîn; İbn Âbidîn, Reddü’l-Muhtâr, I, 285.',
    };
  }

  // Rule 2: Less than 72 hours (3 days 3 nights) -> İstihâze
  if (totalHours < 72) {
    return {
      classification: 'İstihâze (Özür Kanaması)',
      totalHours,
      hayizDaysCount: 0,
      istihazeDaysCount: totalDays,
      requiresGhusl: false,
      prayerGuidance:
        '72 saatten az süren kanama hayız olmadığı için bu sürede terk edilen namazlar mutlaka kaza edilir; gusül gerekmez, abdest yeterlidir.',
      fastingGuidance: 'Bu kanama orucu bozmaz; tutulmayan oruç varsa kaza edilir.',
      explanation: `Toplam kanama süresi ${totalHours} saat (${totalDays} gün) olup Hanefî mezhebindeki en az hayız sınırı olan 72 saatin (3 gün 3 gece) altındadır. Bu nedenle kanamanın tamamı istihâze (özür kanı) hükmündedir.`,
      classicalBasis: 'Merğînânî, el-Hidâye, I, 33; el-Fetâva’l-Hindiyye, I, 36.',
    };
  }

  // Rule 3: Between 72 and 240 hours (3 to 10 days) -> Pure Sahîh Hayız
  if (totalHours <= 240) {
    const habitNote =
      !input.isFirstTime && Math.abs(totalDays - habit) >= 0.5
        ? ` Önceki yerleşik âdetiniz (${habit} gün) yerine bu yeni süre (${totalDays} gün) İmâm Ebû Yûsuf ve fetvaya göre yeni âdetiniz olarak yerleşir (intikâl-i âdet).`
        : '';
    return {
      classification: 'Sahîh Hayız',
      totalHours,
      hayizDaysCount: totalDays,
      istihazeDaysCount: 0,
      requiresGhusl: true,
      prayerGuidance:
        'Bu sürenin tamamında namaz düşer ve kaza edilmez. Kanama kesilince gusledilip ibadetlere başlanır.',
      fastingGuidance: 'Bu günlerde oruç tutulmaz; Ramazan orucu sonradan gününe gün kaza edilir.',
      explanation: `Kanama süresi ${totalHours} saat (${totalDays} gün) ile Hanefî mezhebinin sahîh hayız aralığında (3–10 gün) ve öncesinde en az 15 gün temizlik mevcuttur. Kanamanın tamamı hayızdır.${habitNote}`,
      classicalBasis: 'İbn Âbidîn, Menhelü’l-Vâridîn & Reddü’l-Muhtâr, I, 283–288.',
    };
  }

  // Rule 4: Exceeds 240 hours (10 days) -> Partly Hayız, Partly İstihâze
  const hayizDays = input.isFirstTime ? 10 : habit;
  const istihazeDays = Math.round((totalDays - hayizDays) * 100) / 100;

  return {
    classification: 'Kısmen Hayız · Kısmen İstihâze',
    totalHours,
    hayizDaysCount: hayizDays,
    istihazeDaysCount: istihazeDays,
    requiresGhusl: true,
    prayerGuidance: `İlk ${hayizDays} günün namazları düşer (kaza edilmez). Ancak 10 günü aştığı ortaya çıktığında, ${hayizDays}. günden sonraki ${istihazeDays} günlük istihâze döneminin kılınmayan namazları kaza edilir; devam ediyorsa her vakit abdestle namaz kılınır.`,
    fastingGuidance: `İlk ${hayizDays} gün hayız sebebiyle oruç tutulmaz (sonradan kaza edilir). ${hayizDays}. günden sonraki ${istihazeDays} gün istihâze olduğundan oruç geçerlidir.`,
    explanation: input.isFirstTime
      ? `Kanama 10 tam günü (${totalDays} gün) aşmıştır. İlk kez âdet gören (mübtedie) bir hanım için Hanefî mezhebine göre ilk 10 gün hayız, 10 günü aşan ${istihazeDays} gün ise istihâze (özür) kabul edilir.`
      : `Kanama 10 tam günü (${totalDays} gün) aşmıştır. Yerleşik âdeti bulunan (mu’tâde) hanım Hanefî mezhebine göre bilinen âdetine (${habit} gün) döner: ilk ${habit} gün hayız, geri kalan ${istihazeDays} gün ise istihâze (özür) hükmündedir.`,
    classicalBasis: 'Birgivî, Zuhrü’l-Müteehhilîn; Kâsânî, Bedâyiu’s-Sanâyi’, I, 41–42.',
  };
}

export interface HanefiNifasInput {
  bleedingDays: number;
  isFirstBirth: boolean;
  priorNifasHabitDays: number;
}

export interface HanefiNifasResult {
  classification: 'Sahîh Nifâs (Lohusalık)' | 'Kısmen Nifâs · Kısmen İstihâze';
  nifasDays: number;
  istihazeDays: number;
  explanation: string;
  guidance: string;
  classicalBasis: string;
}

export function analyzeHanefiNifas(input: HanefiNifasInput): HanefiNifasResult {
  const days = Math.max(0, Number.isFinite(input.bleedingDays) ? input.bleedingDays : 0);
  const habit = Math.max(
    1,
    Math.min(40, Number.isFinite(input.priorNifasHabitDays) ? input.priorNifasHabitDays : 30),
  );

  if (days <= 40) {
    return {
      classification: 'Sahîh Nifâs (Lohusalık)',
      nifasDays: days,
      istihazeDays: 0,
      explanation: `Doğum sonrası kanama ${days} gün sürdüğü ve Hanefî mezhebindeki en fazla nifâs sınırı olan 40 günü aşmadığı için tamamı nifâstır. Kan kesildiği gün (40 günü beklemeye gerek kalmadan) gusül alınır.`,
      guidance:
        'Bu günlerde namaz düşer (kaza edilmez); Ramazan orucu tutulmaz ve sonradan gününe gün kaza edilir.',
      classicalBasis: 'Merğînânî, el-Hidâye, I, 35; İbn Âbidîn, Reddü’l-Muhtâr, I, 299.',
    };
  }

  const nifasDays = input.isFirstBirth ? 40 : habit;
  const istihazeDays = Math.round((days - nifasDays) * 100) / 100;

  return {
    classification: 'Kısmen Nifâs · Kısmen İstihâze',
    nifasDays,
    istihazeDays,
    explanation: input.isFirstBirth
      ? `Kanama 40 günü (${days} gün) aşmıştır. İlk doğumda (mübtedie) Hanefî mezhebine göre 40 gün nifâs, 40 günü aşan ${istihazeDays} gün ise istihâze (özür) hükmündedir.`
      : `Kanama 40 günü (${days} gün) aşmıştır. Daha önceki doğumunda yerleşik lohusalık âdeti (${habit} gün) bulunan anne Hanefî mezhebine göre kendi âdetine döner: ilk ${habit} gün nifâs, geri kalan ${istihazeDays} gün istihâzedir.`,
    guidance: `40. gün sonunda (veya âdet aşımı kesinleştiğinde) gusül alınır; istihâze hükmüne giren ${istihazeDays} günlük dönemin kılınmayan namazları kaza edilir.`,
    classicalBasis: 'İbn Âbidîn, Reddü’l-Muhtâr, I, 300–301; el-Fetâva’l-Hindiyye, I, 37.',
  };
}

export type HanefiIddetCase =
  | 'talak-hayiz'
  | 'talak-ay'
  | 'vefat'
  | 'hamile'
  | 'zifaf-oncesi';

export interface HanefiIddetResult {
  title: string;
  durationLabel: string;
  estimatedDays: number | null;
  estimatedEndDateText: string;
  nafakaAndMesken: string;
  ihdadRequired: boolean;
  rulingDetail: string;
  classicalBasis: string;
}

export function calculateHanefiIddet(
  caseType: HanefiIddetCase,
  startDateIso: string,
): HanefiIddetResult {
  const parsed = startDateIso ? new Date(`${startDateIso}T00:00:00`) : null;
  const validDate = parsed && !Number.isNaN(parsed.getTime()) ? parsed : null;

  const addDaysText = (days: number): string => {
    if (!validDate) return 'Başlangıç tarihi seçildiğinde tahmini bitiş hesaplanır';
    const end = new Date(validDate.getTime() + days * 86400000);
    return end.toLocaleDateString('tr-TR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  };

  switch (caseType) {
    case 'talak-hayiz':
      return {
        title: 'Boşanma İddeti (Âdet Gören Hanım)',
        durationLabel: '3 Tam Hayız Süresi (Selâsete Kurû’)',
        estimatedDays: 85,
        estimatedEndDateText: validDate
          ? `Yaklaşık ${addDaysText(85)} (3. hayız tamamen bittiği an; asgarî 60 gün)`
          : '3. hayız bittiğinde sona erer (Hanefî asgarî sınır: 60 gün)',
        nafakaAndMesken:
          'Hanefî mezhebine göre hem ric’î hem bâin boşanmada iddet süresince nafaka ve barınma (mesken) kocaya vaciptir.',
        ihdadRequired: false,
        rulingDetail:
          'Bakara 2/228’deki "selâsete kurû’" ifadesi Hanefî mezhebinde üç tam hayız süresi demektir. Boşanma hayız içindeyken gerçekleşmişse o hayız sayılmaz; sonrasında görülen 3 tam hayzın bitimiyle iddet tamamlanır. Bâin boşanmada ihdâd (süslenmeyi terk) vacip, ric’î boşanmada ise barışmaya teşvik için süslenmek müstehaptır.',
        classicalBasis: 'Merğînânî, el-Hidâye, II, 27; İbn Âbidîn, Reddü’l-Muhtâr, III, 504–510.',
      };
    case 'talak-ay':
      return {
        title: 'Boşanma İddeti (Âdetten Kesilmiş / Görmeyen Hanım)',
        durationLabel: '3 Kamerî Ay (Yaklaşık 89–90 Gün)',
        estimatedDays: 89,
        estimatedEndDateText: addDaysText(89),
        nafakaAndMesken:
          'İddet süresince geçim nafakası ve mesken (barınma) hakkı kocaya vaciptir.',
        ihdadRequired: false,
        rulingDetail:
          'Talâk 65/4 uyarınca yaş sebebiyle âdetten kesilmiş (âyise) veya hiç âdet görmeyen hanımların boşanma iddeti 3 kamerî aydır. Ay başından başlarsa hilâl esasıyla 3 kamerî ay, ay ortasından başlarsa 90 gün hesaplanır.',
        classicalBasis: 'Kâsânî, Bedâyiu’s-Sanâyi’, III, 193; el-Fetâva’l-Hindiyye, I, 526.',
      };
    case 'vefat':
      return {
        title: 'Vefat İddeti (Hamile Olmayan Hanım)',
        durationLabel: '4 Kamerî Ay 10 Gün (Yaklaşık 128–130 Gün)',
        estimatedDays: 129,
        estimatedEndDateText: addDaysText(129),
        nafakaAndMesken:
          'Vefat iddetinde ayrıca nafaka vacip değildir; ancak eşinin vefat ettiği evde iddetini tamamlaması ve tereke üzerinden miras + mehir hakkını alması esastır.',
        ihdadRequired: true,
        rulingDetail:
          'Bakara 2/234 uyarınca vefat iddeti 4 kamerî ay 10 gündür (ay ortasında başlamışsa 130 gün). Zifaf gerçekleşmemiş olsa dahi sahîh nikâhlı eş vefat iddeti bekler ve ihdâd (süslenme, koku ve ziyneti terk) hükümlerine riayet eder.',
        classicalBasis: 'Merğînânî, el-Hidâye, II, 28, 31; İbn Âbidîn, Reddü’l-Muhtâr, III, 510, 530.',
      };
    case 'hamile':
      return {
        title: 'Hamile Hanımın İddeti (Boşanma veya Vefat)',
        durationLabel: 'Doğumun Gerçekleşmesiyle Sona Erer',
        estimatedDays: null,
        estimatedEndDateText: 'Bebeğin doğumu gerçekleştiği an iddet tamamlanır',
        nafakaAndMesken:
          'Boşanmada doğuma kadar nafaka ve mesken tam olarak kocaya aittir; vefatta miras ve mehir hakları saklıdır.',
        ihdadRequired: false,
        rulingDetail:
          'Talâk 65/4 ("Hamile olanların bekleme süresi, yüklerini bırakmalarıdır") ayeti gereğince hem boşanma hem de eşin vefatı hâlinde hamile kadının iddeti — doğum ister birkaç gün sonra ister aylar sonra olsun — çocuğun doğumuyla kesin olarak sona erer.',
        classicalBasis: 'Kâsânî, Bedâyiu’s-Sanâyi’, III, 195; İbn Âbidîn, Reddü’l-Muhtâr, III, 511.',
      };
    case 'zifaf-oncesi':
      return {
        title: 'Zifaf ve Halvet-i Sahîha Öncesi Boşanma',
        durationLabel: 'İddet Gerekmez (0 Gün)',
        estimatedDays: 0,
        estimatedEndDateText: 'Bekleme süresi yoktur',
        nafakaAndMesken:
          'İddet nafakası gerekmez; ancak belirlenen mehrin yarısı (veya belirlenmemişse müt’a/giyim bedeli) kadının hakkıdır.',
        ihdadRequired: false,
        rulingDetail:
          'Ahzâb 33/49 ayeti uyarınca zifaf ve Hanefî’de zifaf hükmündeki "halvet-i sahîha" gerçekleşmeden önce boşanan kadının iddet beklemesi gerekmez. Ancak halvet-i sahîha yaşanmışsa Hanefî mezhebine göre ihtiyaten iddet beklemek vacip olur.',
        classicalBasis: 'Merğînânî, el-Hidâye, II, 27; el-Fetâva’l-Hindiyye, I, 526.',
      };
  }
}
