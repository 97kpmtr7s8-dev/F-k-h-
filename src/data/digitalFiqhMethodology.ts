export type DigitalCaseId = 'yapay-zeka' | 'kripto-paralar' | 'akilli-sozlesmeler';

export interface DigitalCaseProfile {
  id: DigitalCaseId;
  label: string;
  title: string;
  arabicTitle: string;
  domainContext: string;
  coreQuestion: string;
  conditionalVerdict: string;
}

export interface DigitalMethodStep {
  id: string;
  stepNumber: string;
  shortTitle: string;
  title: string;
  arabicTitle: string;
  usulBasis: string;
  classicalMaxim: {
    text: string;
    source: string;
  };
  summary: string;
  diagnosticChecklist: {
    id: string;
    label: string;
    guidance: string;
  }[];
  methodologicalPitfalls: string[];
  linkedUsulIds: string[];
  linkedKaideIds: string[];
  caseApplications: Record<
    DigitalCaseId,
    {
      analysis: string;
      verdictSignal: string;
    }
  >;
}

export const DIGITAL_CASE_PROFILES: DigitalCaseProfile[] = [
  {
    id: 'yapay-zeka',
    label: 'Yapay Zekâ',
    title: 'Yapay Zekâ, Üretken Modeller ve Otonom Karar Sistemleri',
    arabicTitle: 'الذكاء الاصطناعي والأنظمة ذاتية القرار',
    domainContext: 'Veri Mülkiyeti · Hukukî Sorumluluk · Dinî ve Meslekî İstişare',
    coreQuestion:
      'Üretken yapay zekânın hukukî niteliği nedir; veri eğitimi, telif, mahremiyet ve otonom hatalardan doğan tazmin sorumluluğu kime aittir?',
    conditionalVerdict:
      'Yapay zekâ müstakil mükellef değil insan iradesine bağlı bir âlettir; kul hakkı (telif/mahremiyet) ihlali, aldatma (deepfake) ve zarar taşımadığı sürece kullanımı mubahtır; dinî hükümde müftü değil yalnızca yardımcı araştırma vasıtasıdır.',
  },
  {
    id: 'kripto-paralar',
    label: 'Kripto Paralar',
    title: 'Kripto Paralar, Merkeziyetsiz Varlıklar ve Dijital Finans',
    arabicTitle: 'العملات المشفرة والأصول الرقمية',
    domainContext: 'Mal Niteliği · Semeniyet · Garar, Ribâ ve Regülasyon',
    coreQuestion:
      'Blokzincir tabanlı kripto varlıklar şer’an mütekavvim mal ve para (semen) sayılır mı; spot işlem, kaldıraç ve stablecoin modellerinin hükmü nedir?',
    conditionalVerdict:
      'Tek tip hüküm yerine varlık türüne göre ayrıştırma gerekir: Gerçek kullanım değeri veya şeffaf karşılığı bulunan, faiz/kaldıraç ve hile (garar-ı fâhiş) barındırmayan dijital varlıklar yasal denetim şartıyla değerlendirilebilir; karşılıksız spekülatif token ve kaldıraçlı türevler caiz değildir.',
  },
  {
    id: 'akilli-sozlesmeler',
    label: 'Akıllı Sözleşmeler & NFT',
    title: 'Akıllı Sözleşmeler (Smart Contracts) ve NFT Sahipliği',
    arabicTitle: 'العقود الذكية والرموز غير القابلة للاستبدال',
    domainContext: 'Akit İnşası · Hükmî Kabz · Ayıp Muhayyerliği ve Telif',
    coreQuestion:
      'Kodla otomatik icra edilen akıllı sözleşmeler şer’î icap-kabul ve teslim şartlarını karşılar mı; geri dönülmez kod yapısında ayıp ve hata nasıl telafi edilir?',
    conditionalVerdict:
      'Akıllı sözleşmeler tarafların rızasını icra eden dijital vekil/vasıta hükmündedir; konusu helâl, mülkiyet/telif hakkı sahih ve hata/mücbir sebep hâlinde tahkim (override) mekanizmasına açık olmak kaydıyla geçerlidir.',
  },
];

export const DIGITAL_FIQH_STEPS: DigitalMethodStep[] = [
  {
    id: 'adim-1-tasavvur-tekyif',
    stepNumber: '01',
    shortTitle: 'Teknik Tasavvur ve Tekyîf',
    title: 'Teknik Tasavvur ve Fıkhî Tekyîf (Nitelendirme)',
    arabicTitle: 'التصور التقني الدقيق والتكييف الفقهي',
    usulBasis: 'Tasavvur İlkesi · Makâsıdü’l-Ukûd (Mecelle md. 3)',
    classicalMaxim: {
      text: 'Bir şey hakkında hüküm vermek, o şeyi tam olarak tasavvur etmenin fer’idir (el-Hükmü ale’ş-şey’i fer’un an tasavvurihî).',
      source: 'Klasik Mantık ve Fıkıh Usûlü Kaidesi; Mecelle, md. 3',
    },
    summary:
      'Dijital bir meselenin fıkhî tahlilinde ilk adım, olgunun pazarlama ve popüler terminolojisinden sıyrılarak gerçek teknik mimarisini uzmanlarla (yazılım, iktisat, hukuk) birlikte çözümlemek ve onu doğru klasik fıkıh kategorisine (mâl, menfaat, âlet, vekâlet, semen, emtia) yerleştirmektir.',
    diagnosticChecklist: [
      {
        id: 'df-1-arch',
        label: 'Teknik mimariyi ve tarafları netleştir',
        guidance:
          'Sistem merkezi bir kuruma mı yoksa merkeziyetsiz protokole mi dayanıyor? Değer akışı, veri kaynağı ve hukukî fail kim?',
      },
      {
        id: 'df-1-label',
        label: 'İsimlendirmeyi değil gerçek iktisadî/hukukî özü esas al',
        guidance:
          '“Staking”, “akıllı sözleşme” veya “otonom zekâ” gibi kavramların fiilî işleyişte karz, kira, vekâlet veya âlet olup olmadığını ayrıştır.',
      },
      {
        id: 'df-1-tekyif',
        label: 'Klasik fıkıh kategorisine (tekyîf) yerleştir',
        guidance:
          'Konunun ayn, menfaat, gayrimaddi hak, para (semen) yahut bir fiil vasıtası (âlet) olarak hukukî statüsünü belirle.',
      },
    ],
    methodologicalPitfalls: [
      'Teknik işleyişi anlamadan yalnızca popüler haber veya korku söylemleriyle acele fetva vermek.',
      'Dış etiketine bakıp özünde faizli borç veya kumar barındıran bir dijital ürünü yanlış akde benzetmek.',
    ],
    linkedUsulIds: ['kitap', 'orf'],
    linkedKaideIds: ['kaide-2', 'kaide-3'],
    caseApplications: {
      'yapay-zeka': {
        analysis:
          'Yapay zekâ irade, bilinç ve dinî sorumluluk (ehliyet-i edâ) sahibi bir hukukî şahıs değil; insan tarafından geliştirilen, veriyle eğitilen ve yönetilen gelişmiş bir âlettir (vasıta). Dolayısıyla hukukî ve ahlâkî muhatap algoritma değil, geliştirici, işletici ve kullanıcıdır.',
        verdictSignal: 'Tekyîf: Hukukî şahıs değil, insan iradesine tâbi gelişmiş âlet/vasıta.',
      },
      'kripto-paralar': {
        analysis:
          'Bütün kripto varlıklar aynı kategoride değildir: Ödeme amaçlı coin’ler, bir hizmete erişim sağlayan utility token’lar, itibari paraya endeksli stablecoin’ler ve teminatsız meme-coin’ler teknik olarak ayrıştırılmalıdır. Önce varlığın gerçek mütekavvim mâl niteliği ve karşılık yapısı tespit edilir.',
        verdictSignal: 'Tekyîf: Tek kategori değil; semen, dijital emtia veya hizmet hakkı ayrımı.',
      },
      'akilli-sozlesmeler': {
        analysis:
          'Akıllı sözleşme bağımsız irade üreten bir taraf değil, tarafların önceden anlaştığı şartları belirli bir koşul gerçekleştiğinde otomatik ifa eden kodlanmış icra mekanizmasıdır. NFT ise dijital eserin kendisinden ziyade blokzincir üzerindeki sahiplik/sertifika kaydıdır.',
        verdictSignal: 'Tekyîf: Otomatik ifa vasıtası (kodlanmış vekâlet/icra) ve dijital mülkiyet kaydı.',
      },
    },
  },
  {
    id: 'adim-2-ibaha-nass',
    stepNumber: '02',
    shortTitle: 'Aslî İbaha ve Nass Denetimi',
    title: 'Aslî İbaha Karinesi ve Kat’î Nass Denetimi',
    arabicTitle: 'الإباحة الأصلية وعرض النازلة على النصوص القطعية',
    usulBasis: 'İstishâb (Aslî İbaha) · Kat’î Yasak Kontrolü (Ribâ, Garar, Meysir, Gışş)',
    classicalMaxim: {
      text: 'Eşyada ve muamelat akitlerinde aslolan ibahadır (serbestliktir); haramlık ancak sahih bir şer’î delille sabit olur.',
      source: 'İstishâb Prensibi; Cumhûr-ı Usûliyyîn',
    },
    summary:
      'İslam hukuku yeni teknolojilere peşin yasakçılıkla değil, muamelatta aslî serbestlik (ibaha) karinesiyle yaklaşır. İkinci adımda dijital olgunun doğrudan Kitap, Sünnet ve İcmâ ile sabit yasakları (ribâ, garar-ı fâhiş, meysir/kumar, haksız kazanç, aldatma, kul hakkı ve mahremiyet ihlali) ihlal edip etmediği denetlenir.',
    diagnosticChecklist: [
      {
        id: 'df-2-riba',
        label: 'Ribâ (faiz) ve gizli borç menfaati taraması yap',
        guidance:
          'Kredi, kaldıraç, borç karşılığı sabit getiri veya gecikme faizi doğuran protokol bileşenlerini ayıkla.',
      },
      {
        id: 'df-2-garar',
        label: 'Garar-ı fâhiş (aşırı belirsizlik) ve meysir (kumar) kontrolü',
        guidance:
          'Karşılıksız şans, bilgi asimetrisi, sıfır toplamlı bahis veya gizli komisyon yapılarının varlığını incele.',
      },
      {
        id: 'df-2-rights',
        label: 'Kul hakkı, telif, mahremiyet (tecessüs) ve gışş denetimi',
        guidance:
          'Rızasız veri toplama, telif gaspı, sahte içerik (deepfake) veya kullanıcıyı yanıltan karanlık tasarım (dark pattern) olup olmadığını denetle.',
      },
    ],
    methodologicalPitfalls: [
      'Yeni bir teknolojiyi sırf klasik kaynaklarda adı geçmediği için haram saymak (ibaha aslını ihmal).',
      'Kullanım kolaylığına odaklanıp sistemin arka planındaki faizli likidite havuzlarını veya veri gaspını gözden kaçırmak.',
    ],
    linkedUsulIds: ['kitap', 'sunnet', 'istishab'],
    linkedKaideIds: ['kaide-4', 'kaide-8', 'kaide-19'],
    caseApplications: {
      'yapay-zeka': {
        analysis:
          'Yapay zekâ teknolojisi bizatihi mubahtır. Ancak başkalarının telifli eserlerini veya kişisel mahrem verilerini izinsiz kopyalamak kul hakkı (gasp/tecessüs), deepfake ile sahte ses/görüntü üretmek ise açık yalan, iftira ve aldatma (gışş) yasağının kapsamına girer.',
        verdictSignal: 'Denetim: Teknoloji mubah; rızasız veri gaspı ve deepfake aldatması haram.',
      },
      'kripto-paralar': {
        analysis:
          'Kaldıraçlı (margin/futures) işlemler faizli borç ve garar-ı fâhiş içerdiğinden, ödünç verme (lending) havuzlarındaki sabit faizli getiriler ise ribâ yasağından ötürü doğrudan nassa aykırıdır. Karşılıksız ve yalnızca fiyat tahminine dayalı meme-coin’ler ise meysir (kumar) sınırına girer.',
        verdictSignal: 'Denetim: Kaldıraç, faizli borçlanma ve kumar niteliğindeki token’lar haram.',
      },
      'akilli-sozlesmeler': {
        analysis:
          'Elektronik ortamda karşılıklı rıza ile sözleşme kurmak aslen mubahtır. Ancak konusu haram olan (faizli borç protokolü, izinsiz telif eseri NFT satımı) veya bedel/teslim şartları belirsiz (garar-ı fâhiş) kodlu sözleşmeler nassî yasak sebebiyle geçersiz olur.',
        verdictSignal: 'Denetim: Konu helâl ve rıza sahihse mubah; telif ihlali veya faiz kodu geçersiz.',
      },
    },
  },
  {
    id: 'adim-3-talil-kiyas-orf',
    stepNumber: '03',
    shortTitle: 'Ta’lîl, Kıyâs ve Dijital Örf',
    title: 'Ta’lîl, Kıyâs ve Dijital Örfün (Teamül) Ölçülmesi',
    arabicTitle: 'التعليل والقياس وتحقيق المناط واعتبار العرف الرقمي',
    usulBasis: 'Kıyâs · Tahkîku’l-Menât · İstihsan · Örf ve Âdet (Mecelle md. 36 & 43)',
    classicalMaxim: {
      text: 'Âdet muhakkemdir; örfen ma’rûf olan şey, sözleşmede açıkça şart kılınmış gibidir.',
      source: 'Mecelle-i Ahkâm-ı Adliyye, md. 36 & 43',
    },
    summary:
      'Açık nass bulunmayan teknik ayrıntılarda, klasik hükümlerin hukukî gerekçesi (illet) tespit edilip dijital olguda gerçekleşip gerçekleşmediği (tahkîku’l-menât) sınanır. Aynı zamanda dijital ticaretin yerleşik teamülleri (dijital kabz, elektronik onay, gayrimaddi mal değeri) sahih örf ölçütleriyle değerlendirilir.',
    diagnosticChecklist: [
      {
        id: 'df-3-illet',
        label: 'Klasik hükmün illetini dijital olguda doğrula (tahkîku’l-menât)',
        guidance:
          'Semeniyet (para olma), kabz (teslim), mal olma (temevvül) veya kusur sorumluluğu illetlerinin yeni ortamda mevcut olup olmadığını test et.',
      },
      {
        id: 'df-3-orf',
        label: 'Yerleşik dijital örfün (teamül) sahihlik şartlarını denetle',
        guidance:
          'Uygulamanın yaygın (muttarid), bilinir ve şer’î kesin bir nassa aykırı olmayan sahih örf vasfı taşıyıp taşımadığını incele.',
      },
      {
        id: 'df-3-istihsan',
        label: 'Katı şekilcilikten doğan darlıkta istihsan imkânını değerlendir',
        guidance:
          'Klasik fizikî şartların (örneğin elden fizikî teslim) dijital çağda hükmî kabz veya kayıt transferiyle karşılanıp karşılanamayacağını araştır.',
      },
    ],
    methodologicalPitfalls: [
      'İlleti değil yalnızca fizikî şekli (örneğin kâğıt/metal formunu) esas alarak dijital eşdeğerleri dışlamak (zahirî şekilcilik).',
      'Henüz oturmamış, geçici veya istismara açık piyasa alışkanlıklarını "sahih örf" kabul etmek.',
    ],
    linkedUsulIds: ['kiyas', 'istihsan', 'orf'],
    linkedKaideIds: ['kaide-32', 'kaide-36', 'kaide-43'],
    caseApplications: {
      'yapay-zeka': {
        analysis:
          'Otonom araç veya tıbbî yapay zekâ hatasında klasik "mübâşeret–tesebbüb" (doğrudan fail vs dolaylı sebep) ve "ehliyetsiz hekim / kusurlu imalatçı" kıyasları uygulanır: Yazılım hatasında geliştirici, denetim ihmali hâlinde işletici veya kullanıcı kusuru oranında tazminle (damân) sorumlu olur.',
        verdictSignal: 'Kıyâs: Tazmin sorumluluğu klasik tesebbüb, kusur ve imalatçı damânı kıyaslarıyla paylaştırılır.',
      },
      'kripto-paralar': {
        analysis:
          'Şâfiî, Mâlikî ve Hanbelîlerde menfaat ve hakların, müteahhirîn Hanefîlerde ise örfen değer atfedilen gayrimaddi varlıkların mâl sayılması ilkesi gereği dijital varlıkların mâl niteliği incelenir. Mübadele ve değer ölçüsü (semeniyet) kazanan varlıklarda sarf hükümleri ve anlık cüzdan aktarımı (hükmî kabz) kıyasen devreye girer.',
        verdictSignal: 'Kıyâs & Örf: Cüzdan transferi hükmî kabzdır; yaygın ödeme vasfı kazananlarda sarf illeti işler.',
      },
      'akilli-sozlesmeler': {
        analysis:
          'Tarafların kriptografik imza ile protokolü onaylaması dijital örfte icap-kabul ve "meclis-i akit" yerine geçer; varlığın alıcı cüzdanına kaydı ise hükmî kabz sayılır. Ancak malda gizli ayıp çıkması hâlinde klasik "hıyâr-ı ayb" (ayıp muhayyerliği) ilkesi kıyasen geçerliliğini korur.',
        verdictSignal: 'Kıyâs & Örf: Dijital imza geçerli irade beyanıdır; ancak ayıp muhayyerliği hakkı korunmalıdır.',
      },
    },
  },
  {
    id: 'adim-4-makasid-zerai',
    stepNumber: '04',
    shortTitle: 'Makâsıd ve Sedd-i Zerâi’',
    title: 'Makâsıdu’ş-Şerîa, Maslahat–Mefsedet ve Sedd-i Zerâi’ Dengesi',
    arabicTitle: 'مقاصد الشريعة والموازنة بين المصالح والمفاسد وسدّ الذرائع',
    usulBasis: 'Makâsıdu’ş-Şerîa · Mesâlih-i Mürsele · Sedd-i Zerâi’ · İ’tibârü’l-Meâl',
    classicalMaxim: {
      text: 'Mefsedetlerin (zararların) önlenmesi, menfaatlerin elde edilmesinden önceliklidir (Def’-i mefâsid celb-i menâfi’den evlâdır).',
      source: 'Şâtıbî, el-Muvâfakât; Mecelle, md. 19, 27 & 30',
    },
    summary:
      'Tekil bir dijital işlem biçimsel olarak sahih görünse bile toplumsal ölçekte doğuracağı uzun vadeli sonuçlar (meâlât) incelenir. Dinin beş temel gayesi (din, can, akıl, nesil, mal) ışığında gerçek kamu yararı (maslahat) ile sistemik zararlar (mefsedet) tartılır; harama veya büyük mağduriyete kapı aralayan mekanizmalar sedd-i zerâi’ ilkesiyle sınırlandırılır.',
    diagnosticChecklist: [
      {
        id: 'df-4-makasid',
        label: 'Beş temel makâsıd (din, can, akıl, nesil, mal) etki analizi yap',
        guidance:
          'Dijital araç hane halkı mal güvenliğini, insan aklını/dikkatini, nesil/aile mahremiyetini veya inanç bilincini nasıl etkiliyor?',
      },
      {
        id: 'df-4-mealat',
        label: 'Uzun vadeli ve toplu kullanım sonuçlarını (meâlât) öngör',
        guidance:
          'Bireysel düzeyde zararsız görünen bir uygulamanın milyonlarca kişiye yayıldığında yol açabileceği sistemik riskleri ölç.',
      },
      {
        id: 'df-4-zerai',
        label: 'Sedd-i zerâi’ (önleyici sınır) ile feth-i zerâi’ (faydayı açma) dengesi kur',
        guidance:
          'Yasaklayıcı tedbirin gerçekten galip bir zararı önlemesine, meşru yeniliği boğmamasına dikkat et.',
      },
    ],
    methodologicalPitfalls: [
      'Yalnızca mikro işlem şekline bakıp kara para aklama, bağımlılık veya kitlesel dolandırıcılık gibi makro mefsedetleri göz ardı etmek.',
      'Nadir ve zayıf ihtimallere dayanarak büyük toplumsal maslahat üreten (sağlık, eğitim, adalet) teknolojileri tümden yasaklamak.',
    ],
    linkedUsulIds: ['mesalih-i-mursele', 'sedd-i-zerai'],
    linkedKaideIds: ['kaide-19', 'kaide-20', 'kaide-27', 'kaide-58'],
    caseApplications: {
      'yapay-zeka': {
        analysis:
          'Tıbbî erken teşhis, engelli erişilebilirliği ve ilmî arşiv taramasında yapay zekâ güçlü bir maslahat (feth-i zerâi’) üretir. Buna karşılık algoritmik ayrımcılık, toplumsal manipülasyon, mahremiyet ihlali ve dinî metinlerde halüsinasyon kaynaklı tahrif riskine karşı sedd-i zerâi’ gereği insan denetimi ve şeffaflık şart koşulur.',
        verdictSignal: 'Makâsıd: Sağlık ve ilimde teşvik; gözetim, manipülasyon ve denetimsiz fetvada önleyici sınır.',
      },
      'kripto-paralar': {
        analysis:
          'Aşırı fiyat oynaklığı, anonimlik üzerinden dolandırıcılık ve kara para aklama riskleri "hıfzü’l-mâl" (malın korunması) ilkesini doğrudan tehdit eder. Bu nedenle düzenleyici kamu otoritesi gözetimi, rezerv şeffaflığı ve yatırımcı koruması bulunmayan mecralarda sedd-i zerâi’ ilkesi ağır basar.',
        verdictSignal: 'Makâsıd: Mal güvenliği (hıfzü’l-mâl) için regülasyon ve şeffaflık zorunludur.',
      },
      'akilli-sozlesmeler': {
        analysis:
          'Geri dönülmez (immutable) kod hataları ve "oracle" manipülasyonları tarafların telafisi imkânsız mal kaybına uğramasına yol açabilir. Makâsıd dengesi, otomasyon hızını korurken uyuşmazlık ve açık yazılım hatası hâlinde tarafsız tahkim ve durdurma (circuit breaker) kilidi konulmasını gerektirir.',
        verdictSignal: 'Makâsıd: Hız ve güven maslahatı, kod hatasına karşı tahkim güvencesiyle dengelenmelidir.',
      },
    },
  },
  {
    id: 'adim-5-kolektif-hukum',
    stepNumber: '05',
    shortTitle: 'Kolektif İçtihat ve Şartlı Hüküm',
    title: 'Kolektif İçtihat (İctihâd-ı Cemâî), Şartlı Hüküm ve Dinamik Revizyon',
    arabicTitle: 'الاجتهاد الجماعي وبناء الحكم المقيّد والمراجعة الدورية',
    usulBasis: 'İctihâd-ı Cemâî · Ezmânın Teğayyürü (Mecelle md. 39) · Maslahata Bağlı Kayıtlar',
    classicalMaxim: {
      text: 'Zamanın değişmesiyle örfe ve maslahata dayalı hükümlerin değişmesi inkâr olunamaz.',
      source: 'Mecelle-i Ahkâm-ı Adliyye, md. 39 & 58',
    },
    summary:
      'Dijital nevâzil, tek bir fakihin teknik uzmanlığını aşan çok katmanlı meselelerdir. Son adımda fıkıh âlimleri, teknoloji uzmanları, iktisatçılar ve hukukçuların ortak kurullarında (ictihâd-ı cemâî) toptancı yargılar yerine açık teknik ve hukukî şartlara bağlı (mukayyed) hükümler inşa edilir ve teknoloji/regülasyon dönüştükçe hüküm periyodik olarak güncellenir.',
    diagnosticChecklist: [
      {
        id: 'df-5-cemai',
        label: 'Disiplinlerarası heyet (ictihâd-ı cemâî) ve kurumsal kararları tara',
        guidance:
          'İİT İslam Fıkıh Akademisi, AAOIFI ve Din İşleri Yüksek Kurulu gibi heyetlerin mukayeseli kararlarını incele.',
      },
      {
        id: 'df-5-mukayyed',
        label: 'Toptancı yargı yerine şartlı (mukayyed) hüküm çerçevesi yaz',
        guidance:
          'Cevazın hangi teknik, ahlâkî ve hukukî kayıtlar (şeffaflık, insan gözetimi, faizsizlik, yasal denetim) altında geçerli olduğunu maddelendir.',
      },
      {
        id: 'df-5-revizyon',
        label: 'Teknoloji ve mevzuat değişimine göre revizyon kriterini belirle',
        guidance:
          'Hangi somut değişim gerçekleştiğinde (örneğin merkez bankası güvencesi veya yeni güvenlik standardı) hükmün yeniden ele alınacağını not et.',
      },
    ],
    methodologicalPitfalls: [
      'Hızla evrilen bir teknoloji hakkında bir kez verilen fetvayı ebedî nass gibi sabitlemek.',
      'Alt türleri ve kullanım bağlamlarını ayırmadan tek cümlelik mutlak "helâl" veya "haram" damgası vurmak.',
    ],
    linkedUsulIds: ['icma', 'mesalih-i-mursele', 'orf'],
    linkedKaideIds: ['kaide-39', 'kaide-58', 'kaide-32'],
    caseApplications: {
      'yapay-zeka': {
        analysis:
          'Kurumsal fıkıh heyetleri yapay zekâyı tek kalemde reddetmek yerine "insan gözetimi (human-in-the-loop), rızalı ve helâl veri, şeffaf kaynak bildirimi ve tazmin sorumluluğunun açık belirlenmesi" kayıtlarıyla meşru çerçeveye alır; dinî fetvada ise yapay zekâyı yalnızca uzman müftüye yardımcı tarama aracı olarak konumlandırır.',
        verdictSignal: 'Nihai Çerçeve: Şartlı cevaz + insan denetimi + dinî fetvada yardımcı araç sınırı.',
      },
      'kripto-paralar': {
        analysis:
          'Kolektif içtihat yaklaşımı, bütün dijital varlıkları aynı hükme bağlamak yerine üçlü tasnif uygular: (1) Resmî denetim ve gerçek iktisadî/rezerv karşılığı bulunan faizsiz dijital varlıklar (şartlı değerlendirme), (2) Yüksek garar ve manipülasyon içeren anonim/karşılıksız token’lar (sakıncalı/caiz değil), (3) Faizli/kaldıraçlı türevler (kesin haram). Regülasyon olgunlaştıkça hüküm revize edilir.',
        verdictSignal: 'Nihai Çerçeve: Varlık türüne göre kademeli hüküm ve mevzuata bağlı dinamik revizyon.',
      },
      'akilli-sozlesmeler': {
        analysis:
          'Teknoloji ve fıkıh uzmanlarının ortak standardı doğrultusunda; sözleşme metninin anlaşılır Türkçe/doğal dil özetinin taraflara sunulması, ayıp/mücbir sebep hâlinde yetkili tahkim müdahalesine açık mimari kurulması ve faiz/garar kodlarının denetlenmesi şartıyla akıllı sözleşmeler geçerli modern akit aracı kabul edilir.',
        verdictSignal: 'Nihai Çerçeve: Doğal dil şeffaflığı + tahkim kapısı + şer’î kod denetimi şartıyla cevaz.',
      },
    },
  },
];
