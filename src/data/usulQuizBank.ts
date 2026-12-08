export type UsulQuizTopic =
  | 'Edille-i Asliyye'
  | 'Kıyas Yöntemleri'
  | 'Edille-i Fer’iyye'
  | 'Mezhep Metodolojisi';

export type UsulQuizDifficulty = 'Temel' | 'Orta' | 'İleri';

export interface UsulQuizQuestion {
  id: string;
  topic: UsulQuizTopic;
  difficulty: UsulQuizDifficulty;
  prompt: string;
  arabicTerm?: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
  classicalReference: string;
  relatedSourceId?: string;
  relatedKaideId?: string;
}

export interface DrawnUsulQuestion {
  question: UsulQuizQuestion;
  shuffledOptions: string[];
  correctShuffledIndex: number;
}

export const USUL_QUIZ_TOPICS: ('Tümü' | UsulQuizTopic)[] = [
  'Tümü',
  'Edille-i Asliyye',
  'Kıyas Yöntemleri',
  'Edille-i Fer’iyye',
  'Mezhep Metodolojisi',
];

export const USUL_QUIZ_DIFFICULTIES: ('Tümü' | UsulQuizDifficulty)[] = [
  'Tümü',
  'Temel',
  'Orta',
  'İleri',
];

/**
 * Curated scholarly question bank on Edille-i Şer'iyye, Kıyas methodology
 * (erkân, şurût, mesâlikü'l-ille, kıyas türleri), and comparative madhhab usûl.
 */
export const USUL_QUIZ_BANK: UsulQuizQuestion[] = [
  // ===================== EDİLLE-İ ASLİYYE =====================
  {
    id: 'ea-01',
    topic: 'Edille-i Asliyye',
    difficulty: 'Temel',
    arabicTerm: 'الثبوت والدلالة',
    prompt:
      'Fıkıh usûlünde Kur’ân-ı Kerîm’in sübûtu (bize ulaşması) ve ahkâma delaleti (anlam açıklığı) nasıl nitelendirilir?',
    options: [
      'Sübûtu kat’îdir; delaleti ise lafzın açıklığına göre kat’î veya zannî olabilir.',
      'Hem sübûtu hem de bütün ayetlerin delaleti mutlak surette kat’îdir.',
      'Sübûtu zannî, delaleti ise her zaman kat’îdir.',
      'Yalnızca ibadet ayetlerinin sübûtu kat’î, muamelat ayetlerinin sübûtu zannîdir.',
    ],
    correctIndex: 0,
    explanation:
      'Kur’ân mütevâtir yolla nakledildiği için sübûtu kesin (kat’î) kabul edilir. Ancak kelimelerin manaya delaleti, muhkem/nass gibi tek anlama açıkça delalet eden durumlarda kat’î; müşterek veya tahsise elverişli âm lafızlarda ise zannî olabilir.',
    classicalReference: 'Pezdevî, Kenzü’l-vusûl; Gazzâlî, el-Mustasfâ',
    relatedSourceId: 'kitap',
  },
  {
    id: 'ea-02',
    topic: 'Edille-i Asliyye',
    difficulty: 'Temel',
    arabicTerm: 'أقسام السنة',
    prompt:
      'Hz. Peygamber’in (s.a.v.) huzurunda yapılan bir davranışa veya söylenen bir söze itiraz etmeyip sessiz kalarak onaylamasına ne ad verilir?',
    options: [
      'Takrîrî Sünnet',
      'Kavlî Sünnet',
      'Fiilî Sünnet',
      'Sükûtî İcmâ',
    ],
    correctIndex: 0,
    explanation:
      'Sünnet, Peygamberimizin sözleri (kavlî), davranışları (fiilî) ve huzurunda vuku bulup da inkâr etmediği hususları onaylaması (takrîrî) olmak üzere üç kısımdır. Sükûtî icmâ ise Hz. Peygamber’den sonraki müçtehitlerin ittifakıyla ilgilidir.',
    classicalReference: 'İmâm Şâfiî, er-Risâle; Serahsî, Usûlü’s-Serahsî',
    relatedSourceId: 'sunnet',
  },
  {
    id: 'ea-03',
    topic: 'Edille-i Asliyye',
    difficulty: 'Orta',
    arabicTerm: 'مستند الإجماع',
    prompt:
      'Fıkıh usûlünde “sened-i icmâ” (müstenidü’l-icmâ) kavramı neyi ifade eder?',
    options: [
      'Müçtehitlerin üzerinde ittifak ettikleri hükmün dayandığı Kitap, Sünnet veya kıyas gibi şer’î dayanağı',
      'İcmâya katılan âlimlerin isimlerinin yazılı olduğu resmî tutanağı',
      'Sadece sahâbe neslinin üzerinde uzlaştığı örfî teamülleri',
      'İcmâ hükmünün yürürlükten kaldırılmasını sağlayan nesh delilini',
    ],
    correctIndex: 0,
    explanation:
      'İslam hukukunda müçtehitler vahiy olmaksızın müstakil hüküm icat etmezler; her icmânın doğrudan veya dolaylı olarak dayandığı bir şer’î delil (nass, kıyas veya maslahat) bulunur. Buna sened-i icmâ denir.',
    classicalReference: 'Âmidî, el-İhkâm fî usûli’l-ahkâm',
    relatedSourceId: 'icma',
  },
  {
    id: 'ea-04',
    topic: 'Edille-i Asliyye',
    difficulty: 'Orta',
    arabicTerm: 'السنة البيانية',
    prompt:
      'Kur’ân-ı Kerîm’de “namazı kılın, zekâtı verin” şeklinde mücmel (kapalı/özet) olarak emredilen ibadetlerin vakit, rekât ve nisap miktarlarının Sünnet tarafından açıklanması, Sünnetin Kur’ân karşısındaki hangi görevine örnektir?',
    options: [
      'Beyan (mücmeli tefsir ve tafsîl etme) görevi',
      'Te’kid (mevcut hükmü aynen pekiştirme) görevi',
      'Nesh (önceki hükmü yürürlükten kaldırma) görevi',
      'Müstakil teşrî’ (Kur’an’da hiç geçmeyen bir konuda hüküm koyma) görevi',
    ],
    correctIndex: 0,
    explanation:
      'Sünnetin Kur’an karşısında üç temel işlevi vardır: te’kid (pekiştirme), beyan (mücmeli açıklama, âmmı tahsis, mutlakı takyid) ve müstakil teşrî’. Namazın rekâtları ve zekâtın nisap ölçüleri beyan işlevinin en klasik örneğidir.',
    classicalReference: 'İmâm Şâfiî, er-Risâle; Şâtıbî, el-Muvâfakât',
    relatedSourceId: 'sunnet',
  },
  {
    id: 'ea-05',
    topic: 'Edille-i Asliyye',
    difficulty: 'İleri',
    arabicTerm: 'الحديث المشهور',
    prompt:
      'Hanefî usûlcülerin senet bakımından Sünneti mütevâtir ve haber-i vâhid yanında üçüncü bir kategori olarak “meşhur sünnet” şeklinde tasnif etmesinin başlıca fıkhî sonucu nedir?',
    options: [
      'Meşhur sünnetin tuma’nîne bilgisi vererek Kur’an’ın âmmını tahsis ve mutlakını takyid edebilmesi',
      'Meşhur sünneti inkâr edenin mütevâtir gibi doğrudan tekfir edilmesi',
      'Meşhur sünnetin sadece ahlakî faziletlerde geçerli olup ahkâmda kullanılamaması',
      'Meşhur sünnetin kıyas karşısında daima geri planda bırakılması',
    ],
    correctIndex: 0,
    explanation:
      'Hanefîlere göre meşhur hadis (ilk tabakada âhâd olup ikinci ve üçüncü tabakalarda tevatür derecesinde yaygınlaşan rivayet) ilm-i tuma’nîne doğurur; bu sayede Kur’an’ın kat’î kabul edilen âmmını tahsis ve mutlakını takyid edebilir.',
    classicalReference: 'Debûsî, Takvîmü’l-edille; Serahsî, Usûl',
    relatedSourceId: 'sunnet',
  },
  {
    id: 'ea-06',
    topic: 'Edille-i Asliyye',
    difficulty: 'Orta',
    arabicTerm: 'الإجماع السكوتي',
    prompt:
      'Bir asırda bazı müçtehitlerin bir mesele hakkında görüş beyan edip bu görüşün diğer müçtehitlere ulaşmasına rağmen onların hiçbir itirazda bulunmadan sessiz kalmasıyla oluşan icmâ türü hangisidir?',
    options: [
      'Sükûtî İcmâ',
      'Sarîh İcmâ',
      'İcmâ-ı Ümmet',
      'İctihâd-ı Cemâî',
    ],
    correctIndex: 0,
    explanation:
      'Sükûtî icmâ, görüşün yayılması ve inceleme süresinin geçmesine karşın diğer müçtehitlerin açık bir itiraz yöneltmemesidir. Hanefî ve Hanbelîler bunu hüccet kabul ederken İmâm Şâfiî ve bazı Mâlikîler sükûta ihtiyatla yaklaşır.',
    classicalReference: 'İbnü’l-Hümâm, et-Tahrîr; Zerkâ, el-Medhal',
    relatedSourceId: 'icma',
  },
  {
    id: 'ea-07',
    topic: 'Edille-i Asliyye',
    difficulty: 'Temel',
    arabicTerm: 'الأدلة الأصلية',
    prompt:
      'Cumhur-ı ulemânın üzerinde ittifak ettiği dört aslî delil (Edille-i Asliyye) hiyerarşik sırasıyla aşağıdakilerden hangisidir?',
    options: [
      'Kitâb — Sünnet — İcmâ — Kıyas',
      'Kitâb — İcmâ — Sünnet — İstihsan',
      'Kitâb — Sünnet — Örf — Kıyas',
      'Kitâb — Sünnet — Mesâlih-i Mürsele — İcmâ',
    ],
    correctIndex: 0,
    explanation:
      'Ehl-i Sünnet fıkıh mezheplerinin üzerinde ittifak ettiği dört temel şer’î delil sırasıyla Kitâb, Sünnet, İcmâ ve Kıyastır. İstihsan, mesâlih-i mürsele, örf, sedd-i zerâi’ ve istishâb ise fer’î (tâlî) deliller grubundadır.',
    classicalReference: 'Gazzâlî, el-Mustasfâ; Vehbe ez-Zuhaylî, Usûlü’l-fıkhi’l-İslâmî',
    relatedSourceId: 'kitap',
  },

  // ===================== KIYAS YÖNTEMLERİ =====================
  {
    id: 'ky-01',
    topic: 'Kıyas Yöntemleri',
    difficulty: 'Temel',
    arabicTerm: 'أركان القياس',
    prompt:
      'Şarabın haram kılınmasına kıyasla sentetik uyuşturucuların da haram sayıldığı bir kıyas işleminde, “sentetik uyuşturucular” ve “sarhoş edicilik (iskâr)” sırasıyla kıyasın hangi rükünleridir?',
    options: [
      'Fer’ (makîs) ve İllet',
      'Asl (makîsün aleyh) ve Aslın Hükmü',
      'Asl ve Fer’',
      'İllet ve Hikmet',
    ],
    correctIndex: 0,
    explanation:
      'Kıyasın dört rüknü vardır: Asl (şarap), Aslın Hükmü (haramlık), Fer’ (hükmü aranan yeni mesele: sentetik uyuşturucular) ve İllet (ortak hukukî gerekçe: sarhoş edicilik/iskâr).',
    classicalReference: 'Gazzâlî, el-Mustasfâ; Râzî, el-Mahsûl',
    relatedSourceId: 'kiyas',
  },
  {
    id: 'ky-02',
    topic: 'Kıyas Yöntemleri',
    difficulty: 'Temel',
    arabicTerm: 'العلة والحكمة',
    prompt:
      'Yolculukta namazların kısaltılması (kasr) ve orucun ertelenebilmesi ruhsatında “meşakkati gidermek” hikmet iken, şer’î hükmün kendisiyle sabit olduğu açık ve ölçülebilir illet hangisidir?',
    options: [
      'Belirli mesafedeki yolculuk (seferîlik)',
      'Yolcunun fiziksel yorgunluk hissetmesi',
      'Ulaşım aracının konforsuz olması',
      'Yolculuğun ticari amaçla yapılması',
    ],
    correctIndex: 0,
    explanation:
      'Usûl-i fıkıhta hüküm hikmete (kişiden kişiye değişen meşakkat hissine) değil, zâhir (açık) ve munzabit (ölçülebilir/istikrarlı) olan illete yani seferîlik vasfına bağlanır. Böylece hukukî istikrar korunur.',
    classicalReference: 'Şâtıbî, el-Muvâfakât; Zeydân, el-Vecîz',
    relatedSourceId: 'kiyas',
    relatedKaideId: 'kaide-17',
  },
  {
    id: 'ky-03',
    topic: 'Kıyas Yöntemleri',
    difficulty: 'Orta',
    arabicTerm: 'القياس الأولوي',
    prompt:
      'Kur’ân’da anne-babaya “öf bile deme” (İsrâ 17/23) buyurulmasından hareketle onlara hakaret etmenin veya fiziksel şiddet uygulamanın çok daha öncelikli olarak haram kılınması hangi kıyas türüne (veya delalet biçimine) örnektir?',
    options: [
      'Kıyas-ı Evlâ (evleviyet kıyası / mefhûm-ı muvâfakat)',
      'Kıyas-ı Ednâ (daha zayıf illetle kıyas)',
      'Kıyas-ı Şebeh (benzerlik kıyası)',
      'Kıyas maa’l-Fârik (farka rağmen yapılan fasit kıyas)',
    ],
    correctIndex: 0,
    explanation:
      'İlletin (eziyet verme) fer’de asıldan çok daha güçlü biçimde bulunması hâlinde yapılan kıyasa “kıyas-ı evlâ” denir. Şâfiîler bunu kıyas-ı celî sayarken Hanefîler doğrudan “delâletü’n-nass” kapsamında değerlendirir.',
    classicalReference: 'İmâm Şâfiî, er-Risâle; Pezdevî, Usûl',
    relatedSourceId: 'kiyas',
  },
  {
    id: 'ky-04',
    topic: 'Kıyas Yöntemleri',
    difficulty: 'Orta',
    arabicTerm: 'القياس المساوي',
    prompt:
      'Yetim malını haksız yere yemenin haramlığına dair ayetten (Nisâ 4/10) hareketle yetim malını kasten yakmanın veya telef etmenin de haram sayılması hangi kıyas derecesine örnektir?',
    options: [
      'Kıyas-ı Müsâvî (illetin asl ve fer’de eşit kuvvette bulunması)',
      'Kıyas-ı Ednâ (illetin fer’de daha zayıf bulunması)',
      'Kıyas-ı Hafî (gizli kıyas / istihsan)',
      'Kıyas-ı Tard (münasebetsiz tesadüfî beraberlik)',
    ],
    correctIndex: 0,
    explanation:
      'Yetim malını yemekle onu yakıp telef etmek arasında “yetimin malını zayi etme” illeti aynı kuvvette gerçekleştiği için bu akıl yürütme “kıyas-ı müsâvî” olarak adlandırılır.',
    classicalReference: 'Âmidî, el-İhkâm; İbn Kudâme, Ravzatü’n-nâzır',
    relatedSourceId: 'kiyas',
  },
  {
    id: 'ky-05',
    topic: 'Kıyas Yöntemleri',
    difficulty: 'İleri',
    arabicTerm: 'السبر والتقسيم',
    prompt:
      'İllet tespit yöntemlerinden (mesâlikü’l-ille) olan “sebr ve taksîm” (السبْر والتقسيم) metodunun işleyişi aşağıdakilerden hangisidir?',
    options: [
      'Asılda bulunan muhtemel vasıfları tek tek sıralayıp (taksîm) illet olamayacakları eleyerek (sebr) geriye tek geçerli illeti bırakmak',
      'Hükmün her zaman illetle birlikte var olup onun yokluğuyla yok olduğunu gözlemlemek',
      'Nassın açıkça belirttiği bir vasfı doğrudan illet olarak kabul etmek',
      'Fer’deki mevcut vasıfları ölçerek genel illeti yeni olaya tatbik etmek',
    ],
    correctIndex: 0,
    explanation:
      'Sebr ve taksîm, bir eleme metodudur: Önce hükme gerekçe olabilecek bütün aday vasıflar sayılır (taksîm), ardından şer’î ölçütlerle her biri sınanıp elverişsiz olanlar ayıklanır (sebr) ve tek uygun illet tespit edilir.',
    classicalReference: 'Gazzâlî, Şifâü’l-ğalîl; Râzî, el-Mahsûl',
    relatedSourceId: 'kiyas',
  },
  {
    id: 'ky-06',
    topic: 'Kıyas Yöntemleri',
    difficulty: 'İleri',
    arabicTerm: 'تحقيق المناط',
    prompt:
      'İlletin kendisi nass veya icmâ ile bilindiği hâlde, bu illetin somut yeni bir olayda veya güncel bir finansal üründe gerçekten bulunup bulunmadığını araştırma işlemine usûlde ne ad verilir?',
    options: [
      'Tahkîku’l-menât',
      'Tenkîhu’l-menât',
      'Tahrîcü’l-menât',
      'Tard ve Aks',
    ],
    correctIndex: 0,
    explanation:
      'Üç menât işlemi birbirinden farklıdır: Tahrîcü’l-menât nassın zikretmediği illeti içtihatla ortaya çıkarmak; Tenkîhu’l-menât nassta geçen vasıflar arasından ilgisiz olanları ayıklamak; Tahkîku’l-menât ise bilinen bir illetin somut hadisede gerçekleşip gerçekleşmediğini (örn. kripto varlıkta semeniyet vasfının bulunup bulunmadığını) doğrulamaktır.',
    classicalReference: 'Şâtıbî, el-Muvâfakât; Gazzâlî, el-Mustasfâ',
    relatedSourceId: 'kiyas',
  },
  {
    id: 'ky-07',
    topic: 'Kıyas Yöntemleri',
    difficulty: 'İleri',
    arabicTerm: 'تنقيح المناط',
    prompt:
      'Ramazan gündüzünde eşiyle ilişkiye giren bedevîye kefaret emredilen hadiste; failin “bedevî olması” veya “o günkü özel konumu” gibi ilgisiz vasıfları ayıklayıp hükmü “Ramazan orucunu kasten cima ile bozma” vasfına hasretmek hangi işlemdir?',
    options: [
      'Tenkîhu’l-menât',
      'Tahkîku’l-menât',
      'Kıyas-ı Şebeh',
      'İstishâb-ı Hâl',
    ],
    correctIndex: 0,
    explanation:
      'Tenkîhu’l-menât (illetin ayıklanması), olayla birlikte rivayette geçen tesadüfî ve hükme tesirsiz vasıfların (bedevîlik, şahsın kimliği vb.) ayıklanarak hükme gerçekten etkili olan çekirdek vasfın saflaştırılmasıdır.',
    classicalReference: 'Gazzâlî, el-Mustasfâ; İbn Kudâme, Ravzatü’n-nâzır',
    relatedSourceId: 'kiyas',
  },
  {
    id: 'ky-08',
    topic: 'Kıyas Yöntemleri',
    difficulty: 'Orta',
    arabicTerm: 'الدوران',
    prompt:
      'Üzüm suyunun sarhoş edici (şarap) hâle gelince haram olup, sirkeye dönüşüp sarhoş ediciliği kaybolunca yeniden helâl olması, mesâlikü’l-illeden hangisinin klasik örneğidir?',
    options: [
      'Deverân (illetin varlığıyla hükmün var, yokluğuyla yok olması)',
      'İmâ ve Tenbîh (nassın telmihi)',
      'Sükûtî İcmâ',
      'Sedd-i Zerâi’',
    ],
    correctIndex: 0,
    explanation:
      'Deverân (tard ve aks), bir vasfın bulunduğu yerde hükmün bulunması, ortadan kalktığı yerde hükmün de kalkmasıdır. Üzüm şırası → şarap (haram) → sirke (helâl) döngüsü, iskârın illet olduğuna dair en meşhur deverân örneğidir.',
    classicalReference: 'Râzî, el-Mahsûl; Âmidî, el-İhkâm',
    relatedSourceId: 'kiyas',
  },
  {
    id: 'ky-09',
    topic: 'Kıyas Yöntemleri',
    difficulty: 'Temel',
    arabicTerm: 'شروط العلة',
    prompt:
      'Bir vasfın kıyas işleminde geçerli bir “illet” olabilmesi için taşıması gereken temel şartlar arasında aşağıdakilerden hangisi YER ALMAZ?',
    options: [
      'Sadece asla mahsus olup başka hiçbir olaya geçemeyen (kâsır) bir vasıf olması',
      'Duyularla veya akılla algılanabilecek kadar açık (zâhir) olması',
      'Kişiden kişiye keyfî biçimde değişmeyen, ölçülebilir (munzabit) olması',
      'Hükmün gayesiyle aklen uyumlu (münasip) ve müteaddî (fer’e aktarılabilir) olması',
    ],
    correctIndex: 0,
    explanation:
      'Kıyasta illetin fer’e taşınabilmesi için “müteaddî” (başka meselelerde de bulunabilir) olması gerekir. Yalnızca asla özgü kalan (kâsır) bir vasıf üzerinden kıyas yürütülemez.',
    classicalReference: 'Serahsî, Usûl; Hallâf, İlmü Usûli’l-Fıkh',
    relatedSourceId: 'kiyas',
  },
  {
    id: 'ky-10',
    topic: 'Kıyas Yöntemleri',
    difficulty: 'Orta',
    arabicTerm: 'ما لا يجري فيه القياس',
    prompt:
      'Kıyasın işletilemeyeceği (taabbüdî / gayr-i ma’kûlü’l-ma’nâ) alanlara aşağıdakilerden hangisi örnek gösterilir?',
    options: [
      'Namaz rekât sayıları, haccın şavt adetleri ve miras paylarının kesirli oranları',
      'Yeni ortaya çıkan sarhoş edici maddelerin hükmü',
      'Kâğıt para ve dijital paraların sarf/zekât hükümleri',
      'Modern ticaret sözleşmelerinde gabin ve garar ölçütleri',
    ],
    correctIndex: 0,
    explanation:
      'Aklî illeti tam olarak kavranamayan taabbüdî ibadet ölçüleri (namaz rekâtları, tavaf şavtları) ile nassla kesin rakamlarla tayin edilen miras payları, kefaret ve had miktarlarında kıyas işletilmez.',
    classicalReference: 'İbn Rüşd, Bidâyetü’l-müctehid; Zerkâ, el-Medhal',
    relatedSourceId: 'kiyas',
  },
  {
    id: 'ky-11',
    topic: 'Kıyas Yöntemleri',
    difficulty: 'İleri',
    arabicTerm: 'القياس الجلي والقياس الخفي',
    prompt:
      'Hanefî usûlünde “kıyas-ı celî” (açık kıyas) ile “kıyas-ı hafî” (gizli kıyas) çatıştığında, daha derin hukukî gerekçeye sahip olan kıyas-ı hafînin tercih edilmesine ne ad verilir?',
    options: [
      'Kıyâsî İstihsan (istihsan bi’l-kıyas)',
      'Kıyas-ı Şebeh',
      'Mürsel Maslahat',
      'Delâletü’l-İktizâ',
    ],
    correctIndex: 0,
    explanation:
      'Hanefî metodolojisinde zâhirde göze çarpan fakat pratikte darlık veya çelişki doğuran kıyas-ı celî bırakılıp, daha ince ve güçlü tesire sahip kıyas-ı hafîye dönülmesine “kıyâsî istihsan” denir. Vakıf arazisindeki geçiş ve su haklarının bey’ yerine icâreye kıyasla vakfa dâhil edilmesi bunun klasik örneğidir.',
    classicalReference: 'Serahsî, el-Mebsût ve Usûl; Pezdevî, Kenzü’l-vusûl',
    relatedSourceId: 'istihsan',
  },
  {
    id: 'ky-12',
    topic: 'Kıyas Yöntemleri',
    difficulty: 'Orta',
    arabicTerm: 'قياس الشبه',
    prompt:
      'Bir fer’in hüküm bakımından iki farklı asla (örneğin bir yönüyle mülkiyete, diğer yönüyle şahsiyete) benzemesi durumunda, ortak illet kesinleşmese de daha çok benzediği asla ilhak edilmesine ne ad verilir?',
    options: [
      'Kıyas-ı Şebeh',
      'Kıyas-ı Evlâ',
      'Tenkîhu’l-menât',
      'Sened-i İcmâ',
    ],
    correctIndex: 0,
    explanation:
      'Kıyas-ı şebeh, iki farklı asıl arasında tereddüt edilen bir meselenin vasıf ve hükümler bakımından daha çok benzediği asla bağlanmasıdır. İmâm Şâfiî belirli şartlarla kıyas-ı şebehi kabul ederken Hanefîlerin çoğunluğu bunu zayıf bularak reddeder.',
    classicalReference: 'Şîrâzî, el-Lümâ; Gazzâlî, el-Mustasfâ',
    relatedSourceId: 'kiyas',
  },
  {
    id: 'ky-13',
    topic: 'Kıyas Yöntemleri',
    difficulty: 'Orta',
    arabicTerm: 'القياس مع الفارق',
    prompt:
      'Asıl ile fer’ arasında hükmü doğrudan etkileyen esaslı bir fark bulunmasına rağmen yapılan hatalı kıyas usûl literatüründe nasıl adlandırılır?',
    options: [
      'Kıyas maa’l-fârik (fasit kıyas)',
      'Kıyas-ı müsâvî',
      'Kıyas-ı celî',
      'Kıyas-ı aks',
    ],
    correctIndex: 0,
    explanation:
      'Asıl ile fer’ arasındaki illet ortaklığını bozan veya fer’de hükmü engelleyen köklü bir ayrım (fârik) varken yapılan kıyas geçersiz sayılır ve “kıyas maa’l-fârik” diye tenkit edilir.',
    classicalReference: 'İbn Kayyim, İ’lâmü’l-muvakkıîn; Âmidî, el-İhkâm',
    relatedSourceId: 'kiyas',
  },

  // ===================== EDİLLE-İ FER'İYYE =====================
  {
    id: 'ef-01',
    topic: 'Edille-i Fer’iyye',
    difficulty: 'Temel',
    arabicTerm: 'الاستحسان',
    prompt:
      'Genel kural (kıyas) gereği mevcut olmayan bir malın satışı geçersiz olduğu hâlde, siparişle imalat (istisnâ’) akdinin toplumun yerleşik teamülü ve ihtiyacı sebebiyle caiz görülmesi hangi fer’î delilin klasik tatbikatıdır?',
    options: [
      'İstihsan (örf ve zaruret sebebiyle genel kıyastan istisna)',
      'Sedd-i Zerâi’',
      'İstishâb',
      'Kıyas-ı Evlâ',
    ],
    correctIndex: 0,
    explanation:
      'İstisnâ’ (sipariş sözleşmesi), akit anında mal mevcut olmadığından genel kıyas kuralına aykırı görünür; ancak Hanefî fakihler kesintisiz teamül ve toplum ihtiyacını esas alarak istihsanen cevaz vermişlerdir.',
    classicalReference: 'Kâsânî, Bedâiu’s-sanâi’; Mecelle md. 388–392',
    relatedSourceId: 'istihsan',
    relatedKaideId: 'kaide-32',
  },
  {
    id: 'ef-02',
    topic: 'Edille-i Fer’iyye',
    difficulty: 'Temel',
    arabicTerm: 'المصالح المرسلة',
    prompt:
      'Mesâlih-i mürsele (istislah) yoluyla hüküm verebilmek için aranan üç temel şart aşağıdakilerden hangisinde doğru verilmiştir?',
    options: [
      'Maslahatın hakikî olması, umûmî (toplumsal) olması ve kat’î bir nass veya icmâ ile çelişmemesi',
      'Maslahatın sadece ibadet alanına ait olması, bireysel olması ve kıyasla desteklenmesi',
      'Maslahatın yalnızca savaş zamanında uygulanması ve örfe dayanması',
      'Maslahatın açık bir nass tarafından reddedilmiş (mülğâ) olması',
    ],
    correctIndex: 0,
    explanation:
      'Muteber bir mürsel maslahat; vehme değil gerçek bir fayda/zarar def’ine dayanmalı (hakikî), dar bir zümreye değil topluma fayda sağlamalı (umûmî) ve Kitap, Sünnet veya icmâ ile sabit bir hükme aykırı düşmemelidir.',
    classicalReference: 'Şâtıbî, el-İ’tisâm; Gazzâlî, el-Mustasfâ',
    relatedSourceId: 'mesalih-i-mursele',
    relatedKaideId: 'kaide-58',
  },
  {
    id: 'ef-03',
    topic: 'Edille-i Fer’iyye',
    difficulty: 'Temel',
    arabicTerm: 'العرف والعادة',
    prompt:
      'Mecelle’nin 36. maddesinde kanunlaşan “Âdet muhakkemdir” küllî kaidesi uyarınca bir örfün şer’î hükme esas olabilmesi için hangi niteliği taşıması şarttır?',
    options: [
      'Sahih olması (kesin bir nassa aykırı olmaması), yaygın ve işlem anında yürürlükte bulunması',
      'Sadece Arap yarımadasında uygulanıyor olması',
      'Tarafların açıkça aksini şart koşmuş olmalarına rağmen sözleşmeye üstün gelmesi',
      'Yalnızca yazılı kanunla ilan edilmiş olması',
    ],
    correctIndex: 0,
    explanation:
      'Yalnızca şer’î nasslara aykırı olmayan (sahih), toplumda yaygın (muttarid veya galip), akit anında fiilen mevcut ve tarafların açık farklı iradesiyle çelişmeyen örf hukuken bağlayıcı olur (Mecelle md. 36–45).',
    classicalReference: 'İbn Âbidîn, Neşrü’l-arf; Mecelle md. 36, 41, 45',
    relatedSourceId: 'orf',
    relatedKaideId: 'kaide-36',
  },
  {
    id: 'ef-04',
    topic: 'Edille-i Fer’iyye',
    difficulty: 'Orta',
    arabicTerm: 'سد الذرائع',
    prompt:
      'Görünüşte mubah olan bir işlemin (örneğin borçlunun alacaklısına borç sebebiyle hediye vermesi veya bey’u’l-îne satışı) kuvvetli ihtimalle faize/mefsedete kapı aralaması sebebiyle önleyici olarak yasaklanması hangi delile dayanır?',
    options: [
      'Sedd-i Zerâi’ (harama giden vesilelerin kapatılması)',
      'İstishâb (mevcut durumun devamı)',
      'Sükûtî İcmâ',
      'Kıyas-ı Müsâvî',
    ],
    correctIndex: 0,
    explanation:
      'Sedd-i zerâi’, şeklen meşru görünen ancak galip ihtimalle harama ve hîle-i şer’iyyeye araç olan yolları kapatmayı hedefleyen önleyici hukuk prensibidir. Mâlikî ve Hanbelî mezheplerinde müstakil bir delil olarak geniş yer tutar.',
    classicalReference: 'Karâfî, el-Furûk; İbn Kayyim, İ’lâmü’l-muvakkıîn',
    relatedSourceId: 'sedd-i-zerai',
    relatedKaideId: 'kaide-30',
  },
  {
    id: 'ef-05',
    topic: 'Edille-i Fer’iyye',
    difficulty: 'Temel',
    arabicTerm: 'الاستصحاب',
    prompt:
      '“Berâet-i zimmet asıldır” (suçsuzluk/borçsuzluk karinesi) ve “Yakîn şek ile zâil olmaz” küllî kaidelerinin doğrudan dayandığı fıkıh usûlü delili hangisidir?',
    options: [
      'İstishâb',
      'Sedd-i Zerâi’',
      'Mesâlih-i Mürsele',
      'İstihsan',
    ],
    correctIndex: 0,
    explanation:
      'İstishâb, geçmişte kesin olarak sabit olan bir hâlin aksine delil gelmedikçe devam ettiğine hükmetmektir. Abdestli olduğundan emin olan kimsenin şüpheyle abdestinin bozulmaması ve borçsuzluk karinesi istishâba dayanır.',
    classicalReference: 'Süyûtî, el-Eşbâh ve’n-nezâir; Mecelle md. 4, 8',
    relatedSourceId: 'istishab',
    relatedKaideId: 'kaide-4',
  },
  {
    id: 'ef-06',
    topic: 'Edille-i Fer’iyye',
    difficulty: 'Orta',
    arabicTerm: 'مقاصد الشريعة',
    prompt:
      'Klasik makâsıd ve mesâlih-i mürsele teorisinde (Gazzâlî ve Şâtıbî) şeriatın korumayı hedeflediği beş temel değer (Zarûriyyât-ı Hamse) aşağıdakilerden hangisidir?',
    options: [
      'Din, can (nefis), akıl, nesil ve malın korunması',
      'Devlet, vergi, ticaret, ordu ve örfün korunması',
      'İbadet, muamelat, ukûbât, münâkehât ve feraizin korunması',
      'Kitap, Sünnet, icmâ, kıyas ve istihsanın korunması',
    ],
    correctIndex: 0,
    explanation:
      'İmâm Gazzâlî’nin el-Mustasfâ’da çerçevesini çizdiği ve Şâtıbî’nin el-Muvâfakât’ta sistemleştirdiği zarûriyyât-ı hamse; dinin, canın, aklın, neslin (ırzın) ve malın muhafazasıdır.',
    classicalReference: 'Gazzâlî, el-Mustasfâ; Şâtıbî, el-Muvâfakât',
    relatedSourceId: 'mesalih-i-mursele',
  },

  // ===================== MEZHEP METODOLOJİSİ =====================
  {
    id: 'mm-01',
    topic: 'Mezhep Metodolojisi',
    difficulty: 'Orta',
    arabicTerm: 'موقف الشافعي من الاستحسان',
    prompt:
      'İmâm Şâfiî’nin er-Risâle’de “Kim istihsan yaparsa şeriat koymuş olur (Men istahsene fekad şerraa)” sözüyle reddettiği yaklaşım aşağıdakilerden hangisidir?',
    options: [
      'Şer’î bir nassa veya kıyasa dayanmaksızın şahsî beğeni ve hevâ ile hüküm verme anlamındaki keyfî istihsan',
      'Nassla sabit olan bütün ruhsat ve istisnaların uygulanması',
      'Kıyas-ı evlâ yoluyla hüküm istinbatı',
      'Sahih haber-i vâhid ile amel edilmesi',
    ],
    correctIndex: 0,
    explanation:
      'İmâm Şâfiî’nin şiddetle karşı çıktığı şey delilsiz ve keyfî beğeni anlamındaki istihsandır. Hanefî ve Mâlikîlerin uyguladığı “daha güçlü bir şer’î delile (nass, örf, zaruret veya hafî kıyas) geçiş” anlamındaki istihsan ise özünde delile dayalı istisnadır.',
    classicalReference: 'İmâm Şâfiî, er-Risâle ve el-Ümm; Serahsî, Usûl',
    relatedSourceId: 'istihsan',
  },
  {
    id: 'mm-02',
    topic: 'Mezhep Metodolojisi',
    difficulty: 'Orta',
    arabicTerm: 'عمل أهل المدينة',
    prompt:
      'Haber-i vâhid rivayetleri değerlendirirken “Medine halkının nesilden nesile kesintisiz süregelen amelini (Amel-i Ehl-i Medine)” özellikle merkeze alan fıkıh mezhebi hangisidir?',
    options: [
      'Mâlikî Mezhebi',
      'Şâfiî Mezhebi',
      'Hanefî Mezhebi',
      'Zâhirî Mezhebi',
    ],
    correctIndex: 0,
    explanation:
      'İmâm Mâlik, Medine halkının Hz. Peygamber döneminden beri topluca ve kesintisiz olarak naklettiği ameli (örneğin ezan lafızları, sâ’ ve müd ölçüleri) fiilî tevatür değerinde görerek tekil haber-i vâhid rivayetlere takdim etmiştir.',
    classicalReference: 'İmâm Mâlik, el-Muvatta’; Kâdî İyâz, Tertîbü’l-medârik',
    relatedSourceId: 'sunnet',
  },
  {
    id: 'mm-03',
    topic: 'Mezhep Metodolojisi',
    difficulty: 'İleri',
    arabicTerm: 'عموم البلوى',
    prompt:
      'Hanefî usûlünde “umûmü’l-belvâ” (herkesi ilgilendiren ve her gün sıkça tekrarlanan bir husus) alanında sadece tek bir râvî kanalıyla gelen haber-i vâhide ihtiyatlı yaklaşılmasının gerekçesi nedir?',
    options: [
      'Toplumun tamamının her gün bilmeye muhtaç olduğu bir hükmün tek kişiyle değil, meşhur veya mütevâtir yolla nakledilmiş olmasının beklenmesi',
      'Haber-i vâhidin Hanefî mezhebinde hiçbir alanda delil kabul edilmemesi',
      'Bu alanlarda yalnızca kıyas-ı şebehin geçerli sayılması',
      'Sünnetin ibadet konularında bağlayıcı kabul edilmemesi',
    ],
    correctIndex: 0,
    explanation:
      'Hanefîler haber-i vâhidi elbette delil kabul eder; ancak günde defalarca herkesin başına gelen bir meselede (örneğin namaz içinde elleri kaldırma veya abdesti bozan yaygın durumlar) rivayetin meşhur olmayıp tek kanalla gelmesini metin tenkidi açısından değerlendirirler.',
    classicalReference: 'Pezdevî, Kenzü’l-vusûl; Serahsî, Usûl',
    relatedSourceId: 'sunnet',
  },
  {
    id: 'mm-04',
    topic: 'Mezhep Metodolojisi',
    difficulty: 'İleri',
    arabicTerm: 'حجية الاستصحاب في الدفع والإثبات',
    prompt:
      'Hanefî mezhebi ile Şâfiî/Hanbelî mezhepleri arasında istishâb delilinin hüccet değeri konusundaki klasik ayrım (örn. kayıp/mefkûd kişinin mirasçılığı) hangisidir?',
    options: [
      'Hanefîler istishâbı yalnızca mevcut hakkı korumada (def’) hüccet sayıp yeni hak kazanımında (ispat) geçerli görmezken, Şâfiî ve Hanbelîler her ikisinde de işletir.',
      'Hanefîler istishâbı hem def’ hem ispatta kullanırken, Şâfiîler tamamen reddeder.',
      'Mâlikîler dışındaki bütün mezhepler istishâbı kesin icmâ ile reddetmiştir.',
      'İstishâb yalnızca ceza hukukunda uygulanır, miras ve muamelatta kullanılmaz.',
    ],
    correctIndex: 0,
    explanation:
      'Hanefîlere göre mefkûd (kayıp) kişinin hayatta olduğuna dair istishâb kendi malının başkasina geçmesini engeller (def’); fakat kayıp iken vefat eden yakınından yeni miras almasına (ispat) yetmez. Şâfiî ve Hanbelîler ise istishâbı mutlak hüccet sayar.',
    classicalReference: 'Debûsî, Te’sîsü’n-nazar; İbn Kudâme, el-Muğnî',
    relatedSourceId: 'istishab',
  },
  {
    id: 'mm-05',
    topic: 'Mezhep Metodolojisi',
    difficulty: 'İleri',
    arabicTerm: 'دلالة العام',
    prompt:
      'Kur’ân’daki tahsise uğramamış bir “âmm” (genel) lafzın fertlerinin tamamına delaleti konusunda Hanefîler ile Cumhur (Şâfiî, Mâlikî, Hanbelî) arasındaki temel usûl farkı nedir?',
    options: [
      'Hanefîler tahsise uğramamış âmmın delaletini kat’î sayarken, Cumhur tahsis ihtimali sebebiyle zannî kabul eder.',
      'Cumhur âmmın delaletini kat’î sayarken, Hanefîler zannî kabul eder.',
      'Her iki taraf da âmm lafzın hiçbir şekilde tahsis edilemeyeceğinde ittifak etmiştir.',
      'Hanefîler âmm lafzın haber-i vâhid ile doğrudan tahsis edilebileceğini savunur.',
    ],
    correctIndex: 0,
    explanation:
      'Hanefîler tahsise uğramamış âmmı kat’î kabul ettikleri için, ilk aşamada zannî olan haber-i vâhid veya kıyasla tahsis edilmesine izin vermezler. Cumhur ise âmmı zannî saydığından sahih haber-i vâhid veya kıyasla tahsisini caiz görür.',
    classicalReference: 'Pezdevî, Usûl; Gazzâlî, el-Mustasfâ',
    relatedSourceId: 'kitap',
  },
  {
    id: 'mm-06',
    topic: 'Mezhep Metodolojisi',
    difficulty: 'Orta',
    arabicTerm: 'الفرض والواجب',
    prompt:
      'Teklîfî hükümlerde “Farz” (kat’î delille sabit kesin emir) ile “Vâcip” (zannî delille sabit bağlayıcı emir) ayrımını sistemleştiren fıkıh mezhebi hangisidir?',
    options: [
      'Hanefî Mezhebi',
      'Şâfiî Mezhebi',
      'Mâlikî Mezhebi',
      'Hanbelî Mezhebi',
    ],
    correctIndex: 0,
    explanation:
      'Cumhur-ı ulemâ (Şâfiî, Mâlikî, Hanbelî) farz ile vacibi eş anlamlı kullanırken, Hanefîler delilin kat’î veya zannî oluşuna göre ikisini ayırır; bu ayrım vitir namazı, kurban ve namazda Fatiha okumak gibi fürû hükümlerine doğrudan yansır.',
    classicalReference: 'Serahsî, Usûl; İbnü’l-Hümâm, Fethü’l-kadîr',
    relatedSourceId: 'kitap',
  },
];

/**
 * Fisher-Yates shuffle returning a new array without mutating the input.
 */
function shuffleArray<T>(items: readonly T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/**
 * Shuffles the 4 answer choices of a question while preserving the accurate
 * index of the correct answer.
 */
export function prepareDrawnQuestion(question: UsulQuizQuestion): DrawnUsulQuestion {
  const indexed = question.options.map((text, idx) => ({
    text,
    isCorrect: idx === question.correctIndex,
  }));
  const mixed = shuffleArray(indexed);
  const correctShuffledIndex = mixed.findIndex((o) => o.isCorrect);
  return {
    question,
    shuffledOptions: mixed.map((o) => o.text),
    correctShuffledIndex: correctShuffledIndex >= 0 ? correctShuffledIndex : 0,
  };
}

/**
 * Draws a randomized round of Usûl questions filtered by topic and difficulty,
 * prioritizing unseen questions before recycling previously seen ones.
 */
export function drawRandomUsulQuestions(params: {
  topic: 'Tümü' | UsulQuizTopic;
  difficulty: 'Tümü' | UsulQuizDifficulty;
  count: number;
  excludeIds?: string[];
}): DrawnUsulQuestion[] {
  const pool = USUL_QUIZ_BANK.filter((q) => {
    if (params.topic !== 'Tümü' && q.topic !== params.topic) return false;
    if (params.difficulty !== 'Tümü' && q.difficulty !== params.difficulty) return false;
    return true;
  });

  if (pool.length === 0) return [];

  const excludeSet = new Set(params.excludeIds ?? []);
  const fresh = shuffleArray(pool.filter((q) => !excludeSet.has(q.id)));
  const seen = shuffleArray(pool.filter((q) => excludeSet.has(q.id)));

  const combined = [...fresh, ...seen].slice(0, Math.min(params.count, pool.length));
  return combined.map(prepareDrawnQuestion);
}
