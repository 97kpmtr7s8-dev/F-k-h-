import type { MadhhabId } from '../types/fiqh';

export type ContemporaryCaseId =
  | 'kripto-paralar'
  | 'crispr-gen-duzenleme'
  | 'organ-nakli-beyin-olumu'
  | 'yapay-zeka-otonom'
  | 'islami-fintek-kitle-fonlama'
  | 'karbon-kredisi-yesil-finans';

export type ContemporaryCategory = 'Teknoloji & Ekonomi' | 'Biyoetik & Tıp';

export type UsulModelNodeId =
  | 'tasavvur'
  | 'kiyas'
  | 'maslahat'
  | 'orf'
  | 'denge'
  | 'hukum';

export type MakasidStatus =
  | 'Koruyucu Maslahat'
  | 'Koşullu Denge'
  | 'Yüksek Risk / Mefsedet'
  | 'Nötr / Dolaylı';

export interface MakasidDimensionImpact {
  pillar: 'Hıfzü’d-Dîn' | 'Hıfzü’n-Nefs' | 'Hıfzü’l-Akl' | 'Hıfzü’n-Nesl' | 'Hıfzü’l-Mâl';
  turkishLabel: string;
  status: MakasidStatus;
  note: string;
}

export interface ContemporaryCaseModel {
  id: ContemporaryCaseId;
  code: string;
  label: string;
  title: string;
  arabicTitle: string;
  category: ContemporaryCategory;
  coreQuestion: string;
  technicalSummary: string;
  tekyif: string;
  kiyas: {
    strength: 'Doğrudan Kıyâs' | 'Şartlı / Kısmî Kıyâs' | 'Kıyâs Dışı (Maslahat / İstihsan Ağırlıklı)';
    asl: string;
    illet: string;
    fer: string;
    tahkikResult: string;
    classicalRef: string;
  };
  maslahat: {
    tier: 'Zarûriyyât' | 'Hâciyyât' | 'Tahsîniyyât';
    summary: string;
    makasidImpact: MakasidDimensionImpact[];
    classicalRef: string;
  };
  orf: {
    sahihOrf: string;
    fasidOrf: string;
    zamanDegisimi: string;
    classicalRef: string;
  };
  denge: {
    istihsanRole: string;
    seddiZeraiRole: string;
    classicalRef: string;
  };
  madhhabLenses: Record<MadhhabId, string>;
  verdictBuckets: {
    tesvik: string;
    mukayyed: string;
    yasak: string;
  };
  institutionalRef: string;
  linkedUsulIds: string[];
  linkedKaideIds: string[];
  linkedMeseleIds: string[];
  workbenchDefaults: {
    hasRiba: boolean;
    hasGararOrMeysir: boolean;
    hasLifeOrLineageHarm: boolean;
    kiyasMatch: 'tam' | 'kismi' | 'yeni';
    maslahatLevel: 'zaruriyyat' | 'haciyyat' | 'tahsiniyyat' | 'mefsedet';
    orfMaturity: 'sahih-denetimli' | 'gelismekte' | 'fasid-denetimsiz';
  };
}

export interface UsulModelNodeMeta {
  id: UsulModelNodeId;
  order: string;
  shortTitle: string;
  title: string;
  arabic: string;
  role: string;
  question: string;
}

export const USUL_MODEL_NODES: UsulModelNodeMeta[] = [
  {
    id: 'tasavvur',
    order: '01',
    shortTitle: 'Tasavvur ve Tekyîf',
    title: 'Teknik Tasavvur ve Fıkhî Tekyîf',
    arabic: 'التصور والتكييف الفقهي',
    role: 'Giriş Kapısı · Disiplinlerarası Teşhis',
    question:
      'Modern olgunun teknik/tıbbî gerçekliği nedir ve klasik fıkhın hangi hukukî kategorisine (mâl, semen, akit, tedavi, vekâlet) tekabül eder?',
  },
  {
    id: 'kiyas',
    order: '02',
    shortTitle: 'Analitik Kıyâs',
    title: 'Kıyâs ve Tahkîku’l-Menât (İllet Eşleştirmesi)',
    arabic: 'القياس وتحقيق المناط',
    role: 'Klasik Usûl Aracı I · Analoji Köprüsü',
    question:
      'Nassla sabit klasik bir hükmün hukukî gerekçesi (illet) modern teknoloji veya ekonomi vakasında aynen gerçekleşiyor mu?',
  },
  {
    id: 'maslahat',
    order: '03',
    shortTitle: 'Maslahat ve Makâsıd',
    title: 'Mesâlih-i Mürsele ve Beş Zarûriyyât Terazisi',
    arabic: 'المصالح المرسلة ومقاصد الشريعة',
    role: 'Klasik Usûl Aracı II · Gaye Denetimi',
    question:
      'Olgu din, can, akıl, nesil ve malın korunması ekseninde kalıcı kamu yararı mı (maslahat) yoksa ağır toplumsal zarar mı (mefsedet) üretiyor?',
  },
  {
    id: 'orf',
    order: '04',
    shortTitle: 'Örf ve Teğayyür',
    title: 'Sahih Örf, Teamül ve Zamanın Değişimi',
    arabic: 'العرف الصحيح وتغيّر الأزمان',
    role: 'Klasik Usûl Aracı III · Sosyo-Ekonomik Gerçeklik',
    question:
      'Çağdaş piyasa veya tıp teamülü şer’î nassa aykırı olmayan yerleşik "sahih örf" mü, yoksa reddedilmesi gereken "fâsid örf" müdür?',
  },
  {
    id: 'denge',
    order: '05',
    shortTitle: 'İstihsan ve Sedd-i Zerâi’',
    title: 'İstihsan (Adalet İstisnası) ve Sedd-i Zerâi’ (Önleyici Kalkan)',
    arabic: 'الاستحسان وسدّ الذرائع',
    role: 'Klasik Usûl Aracı IV · İnce Ayar ve Risk Freni',
    question:
      'Katı şekilci kıyasın doğurduğu meşakkat istihsanla aşılmalı mı; yoksa harama ve sistemik mağduriyete açılan kapılar sedd-i zerâi’ ile kapatılmalı mı?',
  },
  {
    id: 'hukum',
    order: '06',
    shortTitle: 'Mukayyed Hüküm',
    title: 'Şartlı (Mukayyed) Hüküm ve Kolektif Revizyon',
    arabic: 'الحكم المقيّد والاجتهاد الجماعي',
    role: 'Çıkış Kapısı · Kademeli Hüküm Mimarisi',
    question:
      'Mesele tek cümleyle değil; teşvik edilen alan, şartlı cevaz sınırları ve kesin yasak çizgileri ayrıştırılarak nasıl hükme bağlanır?',
  },
];

export const CONTEMPORARY_CASE_MODELS: ContemporaryCaseModel[] = [
  {
    id: 'kripto-paralar',
    code: 'NVZ-01',
    label: 'Kripto Paralar & DeFi',
    title: 'Kripto Paralar, Stablecoin ve Merkeziyetsiz Finans (DeFi)',
    arabicTitle: 'العملات المشفرة والتمويل اللامركزي',
    category: 'Teknoloji & Ekonomi',
    coreQuestion:
      'Blokzincir tabanlı kripto varlıklar şer’an mâl ve para (semen) sayılır mı; klasik sarf, fülûs ve garar kuralları dijital varlıklara nasıl tatbik edilir?',
    technicalSummary:
      'Kriptografik dağıtık defter (blockchain) üzerinde özel anahtarla kontrol edilen dijital kayıtlar; ödeme aracı, hizmet erişim hakkı (utility), itibari para karşılıklı token (stablecoin) veya spekülatif yatırım aracı olarak farklı mimarilerde işlemektedir.',
    tekyif:
      'Tek bir fıkıh kalıbına sığdırılamaz: Altın/nakit rezervli şeffaf stablecoin’ler "itibarî para/semen", gerçek yazılım veya ağ hizmeti sunan token’lar "gayrimaddi hak / menfaat", karşılıksız ve yalnızca fiyat tahmini üretilen token’lar ise "yüksek gararlı spekülatif kayıt" olarak tekyîf edilir.',
    kiyas: {
      strength: 'Şartlı / Kısmî Kıyâs',
      asl: 'Klasik fıkıhta itibarî bakır paralar (fülûs) ile altın/gümüş mübadelesi (sarf akdi).',
      illet: 'Semeniyet-i örfiyye (toplumun genel kabulüyle değer ölçüsü ve değişim aracı olma) ve mâliyet (meşru yarar + elde tutulabilirlik).',
      fer: 'Yaygın mübadele kabulüne kavuşmuş kripto paralar ve nakit destekli dijital varlıklar.',
      tahkikResult:
        'Kripto varlık özel anahtarla tasarruf edilebildiğinden (hükmî kabz) gayrimaddi mâl niteliği taşır; ancak küresel ve istikrarlı ödeme kabulü (semeniyet) kazanmayan oynak varlıklara tam para kıyası yapılmaz. Para vasfı kazananlarda ise vadeli/kaldıraçlı takas ribâ-yı nesîe yasağına girer.',
      classicalRef: 'İbn Teymiyye, Mecmûu’l-Fetâvâ, XIX, 251; İbn Âbidîn, Tenbîhü’r-Rukûd, II, 58.',
    },
    maslahat: {
      tier: 'Hâciyyât',
      summary:
        'Sınır ötesi düşük maliyetli transfer, şeffaf kayıt ve finansal kapsayıcılık hâciyyât düzeyinde maslahat üretirken; aşırı oynaklık, anonim dolandırıcılık ve hane halkı servet erimesi "hıfzü’l-mâl" bakımından ciddi mefsedet doğurmaktadır.',
      makasidImpact: [
        {
          pillar: 'Hıfzü’d-Dîn',
          turkishLabel: 'Dinin Korunması',
          status: 'Koşullu Denge',
          note: 'Faizli DeFi borçlanma (lending) ve kumar niteliğindeki kaldıraçlı türevler dinî yasak sınırını ihlal eder.',
        },
        {
          pillar: 'Hıfzü’n-Nefs',
          turkishLabel: 'Canın Korunması',
          status: 'Nötr / Dolaylı',
          note: 'Doğrudan tıbbî etkisi yoktur; ancak spekülatif çöküşlerin yol açtığı ağır psikolojik/sosyal buhranlar dolaylı risk oluşturur.',
        },
        {
          pillar: 'Hıfzü’l-Akl',
          turkishLabel: 'Aklın Korunması',
          status: 'Koşullu Denge',
          note: '7/24 yüksek kaldıraçlı piyasa bağımlılığı kumar psikolojisiyle rasyonel muhakemeyi zedeleyebilir.',
        },
        {
          pillar: 'Hıfzü’n-Nesl',
          turkishLabel: 'Neslin Korunması',
          status: 'Nötr / Dolaylı',
          note: 'Aile geçim varlıklarının denetimsiz spekülasyonda kaybedilmesi aile istikrarını dolaylı olarak etkiler.',
        },
        {
          pillar: 'Hıfzü’l-Mâl',
          turkishLabel: 'Malın Korunması',
          status: 'Yüksek Risk / Mefsedet',
          note: 'Rezerv denetimi, kamu güvencesi ve şeffaflık bulunmayan mecralarda haksız servet kaybı ve kara para riski yüksektir.',
        },
      ],
      classicalRef: 'Şâtıbî, el-Muvâfakât, II, 17–25; Mecelle, md. 30 (Def’-i mefâsid).',
    },
    orf: {
      sahihOrf:
        'Blokzincir üzerinde özel anahtarla cüzdan transferinin "hükmî kabz" (teslim) sayılması ve lisanslı dijital saklama altyapılarının mülkiyet delili kabul edilmesi sahih dijital örftür.',
      fasidOrf:
        'Karşılıksız token ihraç ederek "pump-and-dump" manipülasyonu yapmak, anonim cüzdanlarla vergi/hak kaçırmak ve faizli likidite havuzlarını "ödül" adıyla sunmak fâsid örftür.',
      zamanDegisimi:
        'Mecelle md. 39 uyarınca kripto varlıklar üzerindeki hukukî değerlendirme sabite değil; devlet regülasyonu, merkez bankası güvencesi ve rezerv şeffaflığı olgunlaştıkça revize edilebilen dinamik bir örf/maslahat hükmüdür.',
      classicalRef: 'Mecelle, md. 36 (Âdet muhakkemdir), md. 39 (Teğayyür-i ezmân), md. 43.',
    },
    denge: {
      istihsanRole:
        'Fizikî altın/gümüş teslimi yerine anlık kriptografik blok onayının "peşin kabz" sayılması, dijital çağın ticaret ihtiyacını karşılayan istihsanî bir kolaylıktır.',
      seddiZeraiRole:
        'Denetimsiz, karşılıksız ve aşırı volatil token’ların bireysel tasarrufları eritme ve yasa dışı finansmana aracılık etme riski sebebiyle kamu otoritesi denetimi şartı sedd-i zerâi’ olarak işletilir.',
      classicalRef: 'Karâfî, el-Furûk, II, 33; İbn Kayyim, İ’lâmü’l-Muvakkiîn, III, 135.',
    },
    madhhabLenses: {
      hanefi:
        'Müteahhirûn Hanefîlerde örfen değer taşıyan gayrimaddi haklar mâl sayılabilir; ancak belirsizlik (garar) ve kamu düzeni (veliyyü’l-emr izni) sıkı denetlenir.',
      safii:
        'Menfaat ve haklar mâl kabul edildiğinden teknik karşılığı olan dijital varlık mâl sayılır; ancak sarf ve garar şartlarında zahirî kesinlik aranır.',
      maliki:
        'Örfî para kabulü (İmam Mâlik’in "deri bile para kabul edilse sarf hükmü işler" tespiti) geniş esneklik sunar; fakat sedd-i zerâi’ ve maslahat-ı âmme ile sıkı regülasyon ister.',
      hanbeli:
        'Muamelatta aslî ibâha ve akit serbestisi esastır; ribâ, meysir ve aldatma bulunmayan şeffaf dijital varlıklara en açık usûl çerçevesini sunar.',
    },
    verdictBuckets: {
      tesvik:
        'Şeffaf blokzincir kayıt teknolojisi, faizsiz ticaret tedarik zinciri takibi ve kamu güvenceli düşük maliyetli dijital ödeme altyapıları.',
      mukayyed:
        'Gerçek iktisadî/hizmet karşılığı veya tam denetimli rezervi bulunan, yasal regülasyona tabi spot dijital varlıkların faizsiz ve peşin alım-satımı.',
      yasak:
        'Kaldıraçlı (futures/margin) işlemler, faizli borç/staking havuzları, karşılıksız kumar niteliğindeki meme-coin’ler ve manipülatif anonim transferler.',
    },
    institutionalRef:
      'İİT İslam Fıkıh Akademisi (Mecma’u’l-Fıkhi’l-İslâmî) Çalıştayları; Din İşleri Yüksek Kurulu (2017/2021) Değerlendirmeleri; AAOIFI Dijital Varlık Taslakları.',
    linkedUsulIds: ['kiyas', 'orf', 'sedd-i-zerai', 'istihsan'],
    linkedKaideIds: ['kaide-3', 'kaide-30', 'kaide-36', 'kaide-39'],
    linkedMeseleIds: ['dijital-varliklar-ve-mal-kavrami', 'katilim-bankaciligi-murabaha-ve-teverruk'],
    workbenchDefaults: {
      hasRiba: false,
      hasGararOrMeysir: true,
      hasLifeOrLineageHarm: false,
      kiyasMatch: 'kismi',
      maslahatLevel: 'haciyyat',
      orfMaturity: 'gelismekte',
    },
  },
  {
    id: 'crispr-gen-duzenleme',
    code: 'NVZ-02',
    label: 'Biyoetik: CRISPR & Gen',
    title: 'Biyoetik: CRISPR Gen Düzenleme, Gen Terapisi ve Kök Hücre',
    arabicTitle: 'الهندسة الوراثية وتعديل الجينات والخلايا الجذعية',
    category: 'Biyoetik & Tıp',
    coreQuestion:
      'Genetik hastalıkların CRISPR-Cas9 ile tedavisi "fıtratı/yaratılışı değiştirme" (tağyîru halkillâh) yasağına girer mi; somatik tedavi ile embriyonik/estetik müdahale nasıl ayrıştırılır?',
    technicalSummary:
      'CRISPR-Cas9 ve baz düzenleme teknolojileri, insan DNA’sındaki hastalıklı gen dizilimlerini kesip onarmaya imkân tanır. Müdahale yalnızca hastanın kendi vücut hücrelerinde (somatik — sonraki nesle geçmez) veya üreme/embriyo hücrelerinde (germline — kalıtsal) yapılabilmektedir.',
    tekyif:
      'Klasik fıkıhtaki "tedâvî (tıbbî tedavi)" ile "tağyîru halkillâh (yaratılışı keyfî değiştirme)" ve "hıfzü’n-nesl (neslin/soyun korunması)" kavramları arasında konumlanır: Somatik gen onarımı "ileri düzey cerrahî/tıbbî tedavi", kalıtsal olmayan gen tasarım/geliştirme girişimleri ise "fıtrata keyfî müdahale" olarak tekyîf edilir.',
    kiyas: {
      strength: 'Doğrudan Kıyâs',
      asl: 'Doğuştan gelen bedensel kusurun (örneğin altıncı parmak, yarık damak veya ölümcül tümör) cerrahî müdahaleyle giderilmesi (tedâvî cevazı).',
      illet: 'Fıtratın aslî sağlıklı hâline döndürülmesi (izâletü’d-darar ve’l-ayb) ile keyfî süsleme/değiştirme (tağyîr) arasındaki fark.',
      fer: 'Orak hücreli anemi, talasemi veya kanser gibi ağır genetik hastalıkların somatik gen terapisiyle onarılması.',
      tahkikResult:
        'Somatik gen terapisi hastanın bozulmuş biyolojik yapısını aslî sağlıklı fıtrata iade ettiği için tedavi kıyasıyla caizdir. Ancak sağlıklı insanda boy, zekâ veya göz rengi tasarımı (genetik geliştirme) tedavi illetini taşımadığından kıyasa girmez ve yasak kapsamına düşer.',
      classicalRef: 'Nevevî, Şerhu Sahîhi Müslim, XIV, 106; İbn Kudâme, el-Muğnî, XIII, 340.',
    },
    maslahat: {
      tier: 'Zarûriyyât',
      summary:
        'Ölümcül ve kalıcı sakatlık doğuran genetik hastalıkların kökünden tedavisi "hıfzü’n-nefs" (canın korunması) bakımından zarurî maslahattır; buna karşılık öngörülemez kalıtsal mutasyonlar ve insan klonlama girişimleri "hıfzü’n-nesl" için ağır mefsedet taşır.',
      makasidImpact: [
        {
          pillar: 'Hıfzü’d-Dîn',
          turkishLabel: 'Dinin Korunması',
          status: 'Koşullu Denge',
          note: 'İnsan onurunu (tekrim-i benî Âdem) ve yaratılış emanetini koruyan tedavi sınırları içinde kalmak şarttır.',
        },
        {
          pillar: 'Hıfzü’n-Nefs',
          turkishLabel: 'Canın Korunması',
          status: 'Koruyucu Maslahat',
          note: 'Çaresiz kalıtsal kan, kas ve metabolizma hastalıklarında hayat kurtarıcı ve acıyı giderici güçlü maslahat üretir.',
        },
        {
          pillar: 'Hıfzü’l-Akl',
          turkishLabel: 'Aklın Korunması',
          status: 'Koruyucu Maslahat',
          note: 'Nörodejeneratif genetik hastalıkların önlenmesinde zihinsel sağlığı koruma potansiyeli taşır.',
        },
        {
          pillar: 'Hıfzü’n-Nesl',
          turkishLabel: 'Neslin Korunması',
          status: 'Yüksek Risk / Mefsedet',
          note: 'Üreme hücrelerinde (germline) denetimsiz düzenleme, insan klonlama ve nesep karışımı gelecek kuşaklara geri dönülmez zarar verir.',
        },
        {
          pillar: 'Hıfzü’l-Mâl',
          turkishLabel: 'Malın Korunması',
          status: 'Koşullu Denge',
          note: 'Gen tedavilerinin fahiş tekel fiyatlarıyla yalnızca zenginlere hasredilmesi sağlık adaletini zedeler.',
        },
      ],
      classicalRef: 'İzz b. Abdüsselâm, Kavâidü’l-Ahkâm, I, 84; Mecelle, md. 20 & 21.',
    },
    orf: {
      sahihOrf:
        'Uluslararası bağımsız biyoetik kurulları, faz-1/2/3 klinik güvenlik deneyleri, aydınlatılmış hasta rızası ve yetişkin/kordon kanı kök hücre bankacılığı sahih tıbbî örftür.',
      fasidOrf:
        'Sırf araştırma ve deney üretmek için insan embriyosu oluşturup imha etmek, "tasarım bebek" pazarı kurmak ve genetik verileri sigorta/istihdam ayrımcılığında kullanmak fâsid örftür.',
      zamanDegisimi:
        'Genetik düzenlemenin hedef-dışı (off-target) yan etki riski tıbbî teknolojiyle sıfıra yaklaştıkça, şu an ihtiyatla yasaklanan bazı kalıtsal hastalık önleme protokolleri gelecekte heyetlerce yeniden değerlendirilebilir.',
      classicalRef: 'Mecelle, md. 36; İslam Fıkıh Akademisi Genetik Mühendisliği Kararı No: 203 (21/9).',
    },
    denge: {
      istihsanRole:
        'Klasik dönemde bedene müdahale genel olarak sakıncalı görülürken, ağır kalıtsal hastalıklarda yetişkin/kordon kök hücresi ve somatik gen onarımına tedavi gayesiyle istihsanen ruhsat tanınır.',
      seddiZeraiRole:
        'Öjenik (üstün ırk/tasarım insan) girişimlere, nesep bozulmasına ve kalıcı DNA hasarına yol açma riski nedeniyle insan klonlama ve keyfî germline müdahaleleri sedd-i zerâi’ ile kesin olarak kapatılır.',
      classicalRef: 'Şâtıbî, el-Muvâfakât, IV, 198; Mecelle, md. 22 (Zaruretler kendi miktarlarınca takdir olunur).',
    },
    madhhabLenses: {
      hanefi:
        'Tedaviyi meşru gören genel ilke ve zaruret/hâcet ölçüsü (Mecelle md. 21–22) çerçevesinde somatik tedaviyi onaylar; embriyo tahribatında ve nesep güvenliğinde sıkı ihtiyat uygular.',
      safii:
        'Tedavi ve zararı giderme (izâletü’d-darar) prensibini esas alır; tıbbî gereklilik ispatlanmadan sağlıklı fıtrata müdahaleyi kesin yasak sayar.',
      maliki:
        'Makâsıd (hıfzü’n-nefs vs. hıfzü’n-nesl) terazisini ve sedd-i zerâi’ kalkanını merkezine alarak öjenik ve kalıtsal risklere karşı en güçlü önleyici sınırları çizer.',
      hanbeli:
        'Yararlı tıbbî araştırmalarda aslî ibâha ile birlikte "zarar vermeme" ve "yaratılışı değiştirmeme" hadislerinin zahirini dengeler; somatik tedaviyi mubah, klonlamayı haram görür.',
    },
    verdictBuckets: {
      tesvik:
        'Yetişkin ve göbek kordonu kök hücresi tedavileri ile ölümcül genetik hastalıkları iyileştiren, klinik güvenliği kanıtlanmış somatik gen terapileri.',
      mukayyed:
        'Tıbbî zorunluluk, bağımsız etik kurul onayı, genetik mahremiyet güvencesi ve düşük yan etki şartıyla uygulanan ileri hücresel tedaviler.',
      yasak:
        'İnsan klonlama, estetik/üstün özellik amaçlı "tasarım bebek" müdahaleleri, sırf deney için embriyo üretimi ve genetik ayrımcılık.',
    },
    institutionalRef:
      'İİT İslam Fıkıh Akademisi Karar No: 140 (15/3 — Kök Hücre) ve Karar No: 203 (21/9 — Genetik Mühendisliği); İslam Tıp Bilimleri Örgütü (IOMS).',
    linkedUsulIds: ['kiyas', 'mesalih-i-mursele', 'sedd-i-zerai', 'istihsan'],
    linkedKaideIds: ['kaide-20', 'kaide-21', 'kaide-22', 'kaide-30'],
    linkedMeseleIds: ['zaruret-ve-tibbi-mudahale', 'tup-bebek-ve-yardimci-ureme'],
    workbenchDefaults: {
      hasRiba: false,
      hasGararOrMeysir: false,
      hasLifeOrLineageHarm: false,
      kiyasMatch: 'tam',
      maslahatLevel: 'zaruriyyat',
      orfMaturity: 'sahih-denetimli',
    },
  },
  {
    id: 'organ-nakli-beyin-olumu',
    code: 'NVZ-03',
    label: 'Biyoetik: Organ & Beyin Ölümü',
    title: 'Biyoetik: Organ Nakli, Beyin Ölümü ve Yaşam Destek Üniteleri',
    arabicTitle: 'نقل الأعضاء وموت الدماغ ورفع أجهزة الإنعاش',
    category: 'Biyoetik & Tıp',
    coreQuestion:
      'Klasik fıkıhta kalp/nefes durmasıyla tanımlanan ölüm ölçütü modern yoğun bakımda "beyin ölümü"ne genişletilebilir mi; insan bedeninin dokunulmazlığı ile hayat kurtarma maslahatı nasıl dengelenir?',
    technicalSummary:
      'Modern yoğun bakım cihazları, beyin sapı dâhil tüm beyin fonksiyonları geri dönülmez biçimde durmuş bir hastanın kalp atışını ve solunumunu mekanik olarak sürdürebilmektedir. Bu durum organ bağışı ve yaşam destek cihazının kapatılması kararlarını doğurur.',
    tekyif:
      'İki temel şer’î değerin çatışması (teâruzü’l-masâlih ve’l-mefâsid) olarak tekyîf edilir: Vericinin beden dokunulmazlığı (hürmetü’l-âdemî) karşısında alıcının hayatını kurtarma (ihyâ-i nefs) ve beyin ölümünün "hükmî/tıbbî ölüm" kabul edilip edilemeyeceği.',
    kiyas: {
      strength: 'Kıyâs Dışı (Maslahat / İstihsan Ağırlıklı)',
      asl: 'Klasik fıkıhta ölen annenin karnındaki canlı bebeği kurtarmak için cerrahî müdahale (şakk-ı batn) yapılması veya boğulanı kurtarma zorunluluğu.',
      illet: 'Dirinin kesin hayat hakkının (hıfzü’n-nefs), ölünün veya vericinin telafi edilebilir beden bütünlüğü zararından üstün olması (ehven-i şer).',
      fer: 'Geri dönülmez beyin ölümü gerçekleşen bağışçıdan veya hayatî tehlikeye girmeden canlı vericiden organ nakli yapılması.',
      tahkikResult:
        'İnsan bedeni mal olmadığı için alım-satım kıyasına asla girmez (organ ticareti kesin haramdır). Ancak canlıyı kurtarma adına ölünün bedenine tıbbî müdahale kıyası ve "iki zarardan hafif olanı tercih" ilkesiyle karşılıksız bağış meşruiyet kazanır.',
      classicalRef: 'Nevevî, el-Mecmû’, V, 301; İbn Âbidîn, Reddü’l-Muhtâr, II, 238.',
    },
    maslahat: {
      tier: 'Zarûriyyât',
      summary:
        'Mâide 5/32 ("Kim bir canı kurtarırsa bütün insanlığı kurtarmış gibidir") ayeti ışığında, başka tedavisi kalmayan organ yetmezliği hastasının yaşatılması en üst düzey zarurî maslahattır.',
      makasidImpact: [
        {
          pillar: 'Hıfzü’d-Dîn',
          turkishLabel: 'Dinin Korunması',
          status: 'Koruyucu Maslahat',
          note: 'İnsan onurunu ve hayatı koruma buyruğu karşılıksız yardımlaşma (îsâr) ruhuyla örtüşür.',
        },
        {
          pillar: 'Hıfzü’n-Nefs',
          turkishLabel: 'Canın Korunması',
          status: 'Koruyucu Maslahat',
          note: 'Ölümcül organ yetmezliğinde hayat kurtarır; canlı vericide ise vericinin hayatını tehlikeye atmama şartı zorunludur.',
        },
        {
          pillar: 'Hıfzü’l-Akl',
          turkishLabel: 'Aklın Korunması',
          status: 'Nötr / Dolaylı',
          note: 'Üreme ve bilinç merkezli dokuların (beyin/üreme hücreleri) nakli kesin olarak dışlanır.',
        },
        {
          pillar: 'Hıfzü’n-Nesl',
          turkishLabel: 'Neslin Korunması',
          status: 'Yüksek Risk / Mefsedet',
          note: 'Genetik özellik taşıyan üreme organları ve gamet nakli nesep karışımına yol açtığından kesin haramdır.',
        },
        {
          pillar: 'Hıfzü’l-Mâl',
          turkishLabel: 'Malın Korunması',
          status: 'Yüksek Risk / Mefsedet',
          note: 'Organın parayla alınıp satılması yoksulların sömürülmesine ve organ mafyasına kapı açar.',
        },
      ],
      classicalRef: 'Mecelle, md. 21 (Zaruretler memnu’ olan şeyleri mubah kılar), md. 27 (Zarar-ı eşedd zarar-ı ehaf ile izale olunur).',
    },
    orf: {
      sahihOrf:
        'En az üç uzman hekimden (nöroloji/beyin cerrahisi/anestezi) oluşan bağımsız kurulun bilimsel testlerle "tüm beyin fonksiyonlarının geri dönülmez kaybını" raporlaması çağdaş tıbbî örf (ehl-i hibre) olarak ölüm alâmeti kabul edilir.',
      fasidOrf:
        'Organ bekleme listelerinde rüşvet/iltimas, yoksul kişilerden bedel karşılığı böbrek temini ve hasta/aile rızası olmadan organ alınması fâsid örftür.',
      zamanDegisimi:
        'Klasik fakihlerin "ölüm alâmeti" olarak zikrettiği göz bebeğinin sabitlenmesi, nabzın ve solunumun durması nassî değil o çağın tıbbî örfüne (ehl-i hibre) dayalı gözlemlerdi; çağdaş tıp beyin ölümü protokolüyle bu ölçütü güncellemiştir.',
      classicalRef: 'İİT İslam Fıkıh Akademisi Karar No: 17 (3/5 — Beyin Ölümü) ve Karar No: 26 (4/1 — Organ Nakli).',
    },
    denge: {
      istihsanRole:
        'Ölünün bedenine dokunulmazlık (kıyas) kuralından, yaşayan bir insanın kesin kurtuluşu ve vericinin/ailesinin rızası şartıyla istihsanen istisna tanınır.',
      seddiZeraiRole:
        'Organ ticaretinin kesin yasaklanması ve beyin ölümü kararını verecek hekim ekibinin organ nakli ekibinden tamamen bağımsız olması zorunluluğu, kötüye kullanımı önleyen sedd-i zerâi’ kalkanıdır.',
      classicalRef: 'Din İşleri Yüksek Kurulu 03.03.1980 tarihli Organ Nakli Kararı; Mecelle, md. 22.',
    },
    madhhabLenses: {
      hanefi:
        'İnsan bedeni mükerrem olduğundan satımını kesin yasaklar; ancak kesin tıbbî zaruret ve gönüllü bağış hâlinde hayat kurtarma önceliğini istihsanen esas alır.',
      safii:
        'İki zarardan hafif olanını seçme (ehven-i şer) ve dirinin hayat hakkının ölünün hürmetine takdimi ilkesiyle (şakk-ı batn örneği) karşılıksız organ nakline cevaz verir.',
      maliki:
        'Tıbbî ehl-i hibre (uzman heyet) şehadetini ve hıfzü’n-nefs maslahatını öne çıkararak bağımsız kurul denetiminde organ naklini ve yaşam desteğinin kesilmesini onaylar.',
      hanbeli:
        'Zaruret ve hâcet kayıtlarına sıkı bağlı kalır; vericiye ağır zarar gelmemesi, ticarî bedel olmaması ve üreme organlarının hariç tutulması şartıyla cevaz verir.',
    },
    verdictBuckets: {
      tesvik:
        'Sağlıklı vericinin hayatını tehlikeye atmadan yaptığı gönüllü kan, ilik, doku bağışı ve vefat sonrası rızalı organ bağışı vasiyeti.',
      mukayyed:
        'Bağımsız tıbbî kurulca kesin beyin ölümü tespiti sonrası mekanik yaşam desteğinin sonlandırılması ve aile rızasıyla organ nakli.',
      yasak:
        'Her türlü organ ticareti (alım-satım), canlı vericinin hayatını tehlikeye atan tekil organ alımı, aktif ötanazi ve üreme hücreleri/organları nakli.',
    },
    institutionalRef:
      'İİT İslam Fıkıh Akademisi Karar No: 17 (1986) & Karar No: 26 (1988); Din İşleri Yüksek Kurulu (1980 & 2006).',
    linkedUsulIds: ['mesalih-i-mursele', 'istihsan', 'orf', 'sedd-i-zerai'],
    linkedKaideIds: ['kaide-21', 'kaide-22', 'kaide-27', 'kaide-30'],
    linkedMeseleIds: ['organ-ve-doku-nakli', 'beyin-olumu-ve-yasam-destegi'],
    workbenchDefaults: {
      hasRiba: false,
      hasGararOrMeysir: false,
      hasLifeOrLineageHarm: false,
      kiyasMatch: 'kismi',
      maslahatLevel: 'zaruriyyat',
      orfMaturity: 'sahih-denetimli',
    },
  },
  {
    id: 'yapay-zeka-otonom',
    code: 'NVZ-04',
    label: 'Yapay Zekâ & Veri',
    title: 'Yapay Zekâ, Veri Mülkiyeti ve Otonom Karar Sistemleri',
    arabicTitle: 'الذكاء الاصطناعي وملكية البيانات والمسؤولية الذاتية',
    category: 'Teknoloji & Ekonomi',
    coreQuestion:
      'Otonom yapay zekânın yol açtığı zararlardan tazmin sorumluluğu kime aittir; büyük dil modellerinin veri eğitimi telif ve mahremiyet açısından nasıl değerlendirilir?',
    technicalSummary:
      'Üretken yapay zekâ ve otonom sistemler (sürücüsüz araç, tıbbî karar destek, kredi skorlama), devasa veri kümelerinden örüntü öğrenerek insan müdahalesi olmadan çıktı veya fizikî eylem üretmektedir.',
    tekyif:
      'Yapay zekâ akıl, irade ve teklîf sahibi bir "şahs-ı mükellef" değil; insan iradesi tarafından tasarlanan, işletilen ve yönlendirilen "gelişmiş âlet (vasıta)" olarak tekyîf edilir. Kişisel veriler ise kişilik ve mahremiyet hakkına bağlı "gayrimaddi hak"tır.',
    kiyas: {
      strength: 'Doğrudan Kıyâs',
      asl: 'Klasik fıkıhta mübâşeret–tesebbüb (doğrudan vs. dolaylı zarar), kusurlu zanaatkâr (ecîr-i müşterek) ve kontrolsüz bırakılan hayvanın (dâbbe) verdiği zararın tazmini.',
      illet: 'Zarara yol açan süreçte kusur (teaddî), ihmal (taksîr) ve kontrol hâkimiyeti (yed-i tasarruf).',
      fer: 'Otonom araç kazası, hatalı yapay zekâ tıbbî teşhisi veya algoritmik yanlış kredi/hukuk kararı.',
      tahkikResult:
        'Yazılım tasarım hatasında geliştirici/üretici (tesebbüb ve ayıplı imalat), bakım/denetim ihmalinde işletici kurum, kasıtlı kötüye kullanımda ise kullanıcı tazmin (damân) yükümlüsü olur; sorumluluk "algoritma yaptı" denilerek boşlukta bırakılamaz.',
      classicalRef: 'Serahsî, el-Mebsût, XXVI, 188; Mecelle, md. 887–888 ve md. 92–93.',
    },
    maslahat: {
      tier: 'Hâciyyât',
      summary:
        'Tıbbî erken teşhis, afet tahmini, engelli erişimi ve ilmî tahkik hızı yüksek kamu yararı üretirken; derin sahtekârlık (deepfake), kitlesel gözetim ve algoritmik adaletsizlik akıl, onur ve mal güvenliğini tehdit eder.',
      makasidImpact: [
        {
          pillar: 'Hıfzü’d-Dîn',
          turkishLabel: 'Dinin Korunması',
          status: 'Koşullu Denge',
          note: 'İlmî arşiv taramasında faydalıdır; ancak denetimsiz yapay zekâ fetvaları yanlış/uydurma atıf (halüsinasyon) riskiyle dini tahrif edebilir.',
        },
        {
          pillar: 'Hıfzü’n-Nefs',
          turkishLabel: 'Canın Korunması',
          status: 'Koruyucu Maslahat',
          note: 'Tıbbî teşhis, ilaç keşfi ve iş güvenliği sistemlerinde hayat koruyucu yüksek fayda sağlar (otonom silahlar hariç).',
        },
        {
          pillar: 'Hıfzü’l-Akl',
          turkishLabel: 'Aklın Korunması',
          status: 'Yüksek Risk / Mefsedet',
          note: 'Deepfake dezenformasyon ve kişiselleştirilmiş manipülasyon algoritmaları hakikat algısını aşındırır.',
        },
        {
          pillar: 'Hıfzü’n-Nesl',
          turkishLabel: 'Neslin Korunması',
          status: 'Koşullu Denge',
          note: 'Çocukların bilişsel gelişimini ve aile mahremiyetini koruyan içerik/veri kalkanları zorunludur.',
        },
        {
          pillar: 'Hıfzü’l-Mâl',
          turkishLabel: 'Malın Korunması',
          status: 'Koşullu Denge',
          note: 'Eser sahiplerinin izinsiz taranan telif hakları ve veri emeği korunmalıdır (kul hakkı).',
        },
      ],
      classicalRef: 'Mecelle, md. 19 (Zarar ve mukabele bi’z-zarar yoktur), md. 92–93.',
    },
    orf: {
      sahihOrf:
        'Açık rızaya dayalı veri lisanslama, yapay zekâ ile üretilen içeriklerin filigran/etiketle şeffaf biçimde belirtilmesi ve kritik kararlarda insan onayı (human-in-the-loop) sahih meslekî örftür.',
      fasidOrf:
        'Rızasız kişisel veri kazıma (scraping), telifli eserleri bedelsiz ve atıfsız kopyalama, şeffaf olmayan "kara kutu" ayrımcı puanlama sistemleri fâsid örftür.',
      zamanDegisimi:
        'Klasik dönemde yalnızca fizikî kitap ve somut eşya üzerinden tanımlanan mülkiyet hakkı, modern dijital ekonomide fikrî mülkiyet ve veri egemenliğini kapsayacak şekilde sahih örfle genişlemiştir.',
      classicalRef: 'İİT İslam Fıkıh Akademisi Karar No: 43 (5/5 — Manevî/Fikrî Haklar); Mecelle, md. 36.',
    },
    denge: {
      istihsanRole:
        'Tıbbî, bilimsel ve kamu yararına yönelik anonimleştirilmiş veri analizinde toplumsal maslahat için dar mülkiyet sınırları istihsanla dengelenir.',
      seddiZeraiRole:
        'Tam otonom öldürücü silah sistemleri, sahte kimlik/ses üretimi (deepfake) ve insan denetimsiz yargı/fetva otomasyonu ağır mefsedet riski sebebiyle sedd-i zerâi’ ile sınırlandırılır.',
      classicalRef: 'Karâfî, el-Furûk, II, 32; Şâtıbî, el-Muvâfakât, IV, 194.',
    },
    madhhabLenses: {
      hanefi:
        'Mübâşeret–tesebbüb ayrımı ve kusurlu sanatkâr tazmini (damân) üzerinden otonom sistemlerde net hukukî sorumluluk zinciri kurar.',
      safii:
        'Fikrî ve manevî hakları mâl/menfaat kapsamında korur; aldatma (gışş) ve gizli veri ihlalini akit ve kul hakkı bakımından reddeder.',
      maliki:
        'Mesâlih-i mürsele ve sedd-i zerâi’ ile yapay zekâ etiğinde kamu yararı, şeffaflık ve toplumsal gözetim standartlarını önceler.',
      hanbeli:
        'Teknolojide aslî ibâha ile birlikte "zarar vermeme" ve sözleşme şartlarına bağlılık (veri gizliliği taahhüdü) ilkelerini uygular.',
    },
    verdictBuckets: {
      tesvik:
        'Sağlık teşhisi, eğitim erişilebilirliği, ilmî arşiv taraması ve adil verimlilik üreten insan denetimli yapay zekâ araçları.',
      mukayyed:
        'Lisanslı/rızalı veriyle eğitilmiş, kaynak şeffaflığı sunan, tazmin sorumlusu belirli ve dinî/hukukî konularda yalnızca yardımcı rol üstlenen sistemler.',
      yasak:
        'Deepfake iftira ve dolandırıcılık, rızasız kişisel veri ticareti/tecessüs, insan denetimsiz otonom silahlar ve müftü yerine geçen kontrolsüz fetva botları.',
    },
    institutionalRef:
      'İİT İslam Fıkıh Akademisi Karar No: 43 (Fikrî Haklar) ve 26. Dönem Yapay Zekâ Fıkhı Müzakereleri (2025).',
    linkedUsulIds: ['kiyas', 'mesalih-i-mursele', 'orf', 'sedd-i-zerai'],
    linkedKaideIds: ['kaide-19', 'kaide-30', 'kaide-92', 'kaide-93'],
    linkedMeseleIds: ['fikri-mulkiyet-telif-ve-patent', 'yapay-zeka-otonom-sistemler-tazmin'],
    workbenchDefaults: {
      hasRiba: false,
      hasGararOrMeysir: false,
      hasLifeOrLineageHarm: false,
      kiyasMatch: 'tam',
      maslahatLevel: 'haciyyat',
      orfMaturity: 'gelismekte',
    },
  },
  {
    id: 'islami-fintek-kitle-fonlama',
    code: 'NVZ-05',
    label: 'Fintek & Kitle Fonlaması',
    title: 'Modern Ekonomi: İslâmî Fintek, Kitle Fonlaması (Crowdfunding) ve CBDC',
    arabicTitle: 'التقنية المالية الإسلامية والتمويل الجماعي والعملات الرقمية للبنوك المركزية',
    category: 'Teknoloji & Ekonomi',
    coreQuestion:
      'Dijital platformlar üzerinden binlerce küçük yatırımcının reel projelere ortak olması (kitle fonlaması) ve Merkez Bankası Dijital Parası (CBDC) klasik mudârebe, müşâreke ve nakit kurallarına nasıl uyarlanır?',
    technicalSummary:
      'Fintek platformları, banka aracılığı olmaksızın girişimcileri doğrudan küçük fon sahipleriyle buluşturmakta (paya dayalı veya ödüle dayalı crowdfunding); merkez bankaları ise kâğıt paranın dijital karşılığı olarak programlanabilir CBDC altyapıları geliştirmektedir.',
    tekyif:
      'Paya dayalı kitle fonlaması "çok ortaklı şeriket-i inan / mudârebe", ürün ön siparişli kitle fonlaması "istisnâ’ veya selem", platformun kendisi ise "ücretli vekil / simsâr (aracı)" olarak tekyîf edilir. CBDC ise doğrudan devlet garantili "itibarî para (semen)"dir.',
    kiyas: {
      strength: 'Doğrudan Kıyâs',
      asl: 'Klasik ticaret ortaklıkları (mudârebe, müşâreke), eser sözleşmesi (istisnâ’) ve devletin darphane yetkisiyle bastığı resmî paralar.',
      illet: 'Sermaye-emek birleşimiyle reel üretim riskine ortak olma (el-harâc bi’d-damân) ve devlet güvenceli mübadele aracı olma.',
      fer: 'Sermaye piyasası lisanslı paya dayalı İslâmî kitle fonlaması ve merkez bankası dijital parası.',
      tahkikResult:
        'Anapara ve sabit faiz garantisi verilmediği, kâr-zarar gerçek proje sonucuna bağlandığı ve proje konusu helâl olduğu sürece kitle fonlaması klasik mudârebe/müşâreke kıyasıyla tamamen sahihtir. Sabit faizli borç (P2P lending) modelleri ise doğrudan ribâ kıyasıyla haramdır.',
      classicalRef: 'Kâsânî, Bedâyiu’s-Sanâyi’, VI, 79–87; Mecelle, md. 85 (el-Harâc bi’d-damân).',
    },
    maslahat: {
      tier: 'Hâciyyât',
      summary:
        'KOBİ’lerin ve genç girişimcilerin faizli banka kredisine mecbur kalmadan ortaklık sermayesine ulaşması, servetin tabana yayılması (Haşr 59/7) ve faizsiz reel ekonomi inşası bakımından güçlü bir maslahattır.',
      makasidImpact: [
        {
          pillar: 'Hıfzü’d-Dîn',
          turkishLabel: 'Dinin Korunması',
          status: 'Koruyucu Maslahat',
          note: 'Faize (ribâ) alternatif helâl ortaklık ve üretim finansmanı kanalları açar (feth-i zerâi’).',
        },
        {
          pillar: 'Hıfzü’n-Nefs',
          turkishLabel: 'Canın Korunması',
          status: 'Nötr / Dolaylı',
          note: 'İstihdam ve geçim güvenliğini destekleyerek dolaylı sosyal refah üretir.',
        },
        {
          pillar: 'Hıfzü’l-Akl',
          turkishLabel: 'Aklın Korunması',
          status: 'Nötr / Dolaylı',
          note: 'Şeffaf proje raporlaması rasyonel yatırım kültürünü güçlendirir.',
        },
        {
          pillar: 'Hıfzü’n-Nesl',
          turkishLabel: 'Neslin Korunması',
          status: 'Nötr / Dolaylı',
          note: 'Aile işletmelerinin borç sarmalına girmeden büyümesini destekler.',
        },
        {
          pillar: 'Hıfzü’l-Mâl',
          turkishLabel: 'Malın Korunması',
          status: 'Koruyucu Maslahat',
          note: 'Lisanslı denetim, emanet (escrow) hesabı ve şeffaf fizibilite şartıyla sermayeyi reel üretime yönlendirir.',
        },
      ],
      classicalRef: 'Şâtıbî, el-Muvâfakât, II, 10–14; Mecelle, md. 32 (Hâcet zaruret menzilesine tenzil olunur).',
    },
    orf: {
      sahihOrf:
        'Elektronik pay defteri, emanet (escrow) hesapta fon toplama, dijital onaylı ortaklık sözleşmesi ve bağımsız şer’î danışma kurulu denetimi sahih finans örfüdür.',
      fasidOrf:
        'Girişimcinin yatırım sermayesine sabit getiri veya anapara garantisi taahhüt etmesi, gizli komisyon kesintisi veya CBDC üzerinden bireyin meşru harcama özgürlüğünü keyfî kısıtlama fâsid örftür.',
      zamanDegisimi:
        'Klasik dönemde sınırlı sayıda ortağın fiziken bir araya gelmesiyle kurulan mudârebe, dijital altyapı sayesinde binlerce küçük tasarruf sahibinin şeffaf biçimde katılabildiği ölçekli ortaklıklara dönüşmüştür.',
      classicalRef: 'Mecelle, md. 36, 39 & 43; AAOIFI Şer’î Standart No: 12 (Şirket) & 13 (Mudârebe).',
    },
    denge: {
      istihsanRole:
        'Çok ortaklı dijital kitle fonlamasında her ortağın tek tek imzası yerine platformun vekâletle toplu temsil yetkisi kullanması ve standartlaştırılmış elektronik çıkış (exit) mekanizmaları istihsanen caiz görülür.',
      seddiZeraiRole:
        'Sahte proje/saadet zinciri riskini önlemek için sermaye piyasası lisansı, fonların hedefe ulaşmazsa iadesi (escrow) ve CBDC’de finansal mahremiyet güvencesi sedd-i zerâi’ olarak zorunludur.',
      classicalRef: 'İbn Âbidîn, Reddü’l-Muhtâr, IV, 310; Karâfî, el-Furûk, II, 34.',
    },
    madhhabLenses: {
      hanefi:
        'İstisnâ’ ve mudârebe sistematiği ile platform aracılığını (simsarlık/vekâlet) net sözleşme kurallarına bağlar; sermaye garantisi şartını akdi ifsat edici görür.',
      safii:
        'Ortaklıkta kâr paylaşımının oransal açıklığına ve dijital vekâlet sınırlarının şeffaf beyanına (gararın giderilmesi) odaklanır.',
      maliki:
        'Toplumsal refah ve üretim finansmanı (feth-i zerâi’ & maslahat) gereği KOBİ destekli kitle fonlamasını teşvik eder; tekelci gözetim risklerine karşı sınır çizer.',
      hanbeli:
        'Akit ve şart serbestisi ilkesiyle karma fintek yapılarına (kâr-zarar + hizmet vekâleti + kademeli çıkış) en esnek ve kapsamlı meşruiyet zemini sağlar.',
    },
    verdictBuckets: {
      tesvik:
        'Helâl üretim ve teknoloji girişimlerini destekleyen paya/kâr-zarara dayalı kitle fonlaması, bağış (sadaka/vakıf) platformları ve faizsiz dijital ödeme sistemleri.',
      mukayyed:
        'Ön sipariş (selem/istisnâ’) tabanlı kitle fonlaması ile gizlilik ve mülkiyet hakkını koruyan faizsiz Merkez Bankası Dijital Parası (CBDC).',
      yasak:
        'Sabit faizli eşler arası borçlanma (P2P faizli kredi), anapara garantili mudârebe vaadi ve denetimsiz saadet zinciri fonlamaları.',
    },
    institutionalRef:
      'AAOIFI Standart No: 12 & 13; İİT İslam Fıkıh Akademisi Elektronik Akit ve Fintek Kararları; TKBB Danışma Kurulu.',
    linkedUsulIds: ['kiyas', 'istihsan', 'mesalih-i-mursele', 'orf'],
    linkedKaideIds: ['kaide-36', 'kaide-39', 'kaide-85', 'kaide-3'],
    linkedMeseleIds: ['dijital-varliklar-ve-mal-kavrami', 'katilim-bankaciligi-murabaha-ve-teverruk'],
    workbenchDefaults: {
      hasRiba: false,
      hasGararOrMeysir: false,
      hasLifeOrLineageHarm: false,
      kiyasMatch: 'tam',
      maslahatLevel: 'haciyyat',
      orfMaturity: 'sahih-denetimli',
    },
  },
  {
    id: 'karbon-kredisi-yesil-finans',
    code: 'NVZ-06',
    label: 'Karbon Kredisi & Yeşil Ekonomi',
    title: 'Modern Ekonomi: Karbon Kredisi, Çevre Hakkı ve Yeşil Sukûk',
    arabicTitle: 'أرصدة الكربون والتمويل الأخضر والصكوك البيئية',
    category: 'Teknoloji & Ekonomi',
    coreQuestion:
      'Sera gazı salımını azaltma karşılığı ihraç edilen karbon kredileri (sertifikaları) satılabilir şer’î bir hak (mâl) mıdır; ekolojik koruma klasik "himâ" ve "maslahat" ilkeleriyle nasıl temellendirilir?',
    technicalSummary:
      'Karbon piyasalarında yenilenebilir enerji veya ağaçlandırma projeleriyle azaltılan her bir ton CO₂ eşdeğeri gaz, bağımsız doğrulayıcılarca tescillenerek alınıp satılabilen bir "karbon kredisi" sertifikasına dönüştürülür. Yeşil sukûk ise doğrudan çevre dostu altyapı yatırımlarını finanse eder.',
    tekyif:
      'Karbon kredisi fiziken elle tutulan bir cisim değil, çevre kirliliğini önleme hizmetine ve kamu otoritesinin belirlediği emisyon kotasına bağlı "gayrimaddi malî hak (hakk-ı mâlî)" olarak tekyîf edilir. Yeşil sukûk ise reel yeşil varlıklara dayalı "icâre / istisnâ’ sukûku"dur.',
    kiyas: {
      strength: 'Şartlı / Kısmî Kıyâs',
      asl: 'Klasik fıkıhta devletin kamu yararına doğal alanları korumaya alması (himâ), su/otlak kullanım kotaları ve geçit/inşaat hakları (irtifak hakları).',
      illet: 'Sınırlı ortak kamusal kaynakların (hava, su, ekosistem) zarardan korunması ve ölçülebilir kamusal kullanım hakkının malî değer kazanması.',
      fer: 'Doğrulanmış karbon azaltım sertifikaları ve emisyon ticareti kotaları.',
      tahkikResult:
        'Cumhurun (Mâlikî, Şâfiî, Hanbelî ve müteahhirîn Hanefî) örfen değer taşıyan meşru gayrimaddi hakları mâl sayma ilkesi gereği, gerçek ve doğrulanmış bir emisyon azaltımına dayanan karbon kredisi satılabilir hak niteliği taşır. Ancak arkasında gerçek çevre projesi olmayan kâğıt üstü spekülatif türevler garar sebebiyle kıyasa girmez.',
      classicalRef: 'İbn Kudâme, el-Muğnî, VIII, 169 (Himâ); İİT İslam Fıkıh Akademisi Karar No: 43 (Manevî Haklar).',
    },
    maslahat: {
      tier: 'Zarûriyyât',
      summary:
        'İklim krizi, kuraklık ve hava kirliliği insan neslinin yaşam alanını ve gıda güvenliğini doğrudan tehdit ettiğinden, çevrenin korunması "hıfzü’n-nefs, hıfzü’n-nesl ve hıfzü’l-mâl" ekseninde küresel bir zarurî maslahattır.',
      makasidImpact: [
        {
          pillar: 'Hıfzü’d-Dîn',
          turkishLabel: 'Dinin Korunması',
          status: 'Koruyucu Maslahat',
          note: 'Yeryüzünde fesadı önleme (A’râf 7/56) ve halifelik/emanet bilincini iktisadî sisteme taşır.',
        },
        {
          pillar: 'Hıfzü’n-Nefs',
          turkishLabel: 'Canın Korunması',
          status: 'Koruyucu Maslahat',
          note: 'Hava kirliliği ve aşırı iklim olaylarından kaynaklanan sağlık ve yaşam kayıplarını azaltır.',
        },
        {
          pillar: 'Hıfzü’l-Akl',
          turkishLabel: 'Aklın Korunması',
          status: 'Nötr / Dolaylı',
          note: 'Sürdürülebilirlik bilinci ve uzun vadeli planlama sorumluluğunu destekler.',
        },
        {
          pillar: 'Hıfzü’n-Nesl',
          turkishLabel: 'Neslin Korunması',
          status: 'Koruyucu Maslahat',
          note: 'Gelecek nesillere yaşanabilir toprak, su ve ekosistem bırakma ödevini (kuşaklar arası adalet) korur.',
        },
        {
          pillar: 'Hıfzü’l-Mâl',
          turkishLabel: 'Malın Korunması',
          status: 'Koşullu Denge',
          note: 'Gerçek projeler malı korur; ancak "yeşil badana" (greenwashing) ve hayalî sertifika satışı aldatma (gışş) ve garar doğurur.',
        },
      ],
      classicalRef: 'Mecelle, md. 19, 20, 26 (Zarar-ı âmmı def’ için zarar-ı hâs ihtiyar olunur).',
    },
    orf: {
      sahihOrf:
        'Bağımsız akredite kuruluşlarca (MRV — Ölçme, Raporlama, Doğrulama) onaylanmış, çift sayımı önlenmiş karbon kayıtları ve reel güneş/rüzgâr yatırımlarına dayalı yeşil sukûk sahih örftür.',
      fasidOrf:
        'Kirletici şirketlerin gerçek azaltım yapmadan hayalî orman sertifikalarıyla kamuoyunu aldatması (greenwashing) ve karbon vadeli türev (futures) spekülasyonu fâsid örftür.',
      zamanDegisimi:
        'Klasik çağlarda atmosferin sınırsız olduğu varsayıldığından hava kirliliği kotası gündemde değildi; sanayileşmeyle temiz hava kıt ve korunması zorunlu kamusal varlığa dönüşünce hukukî koruma ve kota sistemi doğmuştur.',
      classicalRef: 'Mecelle, md. 39 & 58 (Raiyye üzerine tasarruf menûtun bi’l-maslahadır).',
    },
    denge: {
      istihsanRole:
        'Klasik aynî mülkiyet kalıbının dışındaki doğrulanmış karbon azaltım sertifikalarının, çevre projelerine faizsiz kaynak aktarımı sağlaması adına mâl/hak statüsünde değerlendirilmesi istihsanî bir yaklaşımdır.',
      seddiZeraiRole:
        'Karbon piyasasının "parasını ödeyip sınırsız kirletme ruhsatına" veya kaldıraçlı türev borsasına dönüşmesini önlemek için mutlak azaltım hedefi ve spot işlem sınırı sedd-i zerâi’ olarak uygulanır.',
      classicalRef: 'Şâtıbî, el-Muvâfakât, II, 178; Mecelle, md. 26 & 58.',
    },
    madhhabLenses: {
      hanefi:
        'Devletin (veliyyü’l-emr) kamu yararı için kota ve çevre düzenlemesi koymasını Mecelle md. 58 ile temellendirir; sertifikanın somut ve belirsizlikten uzak olmasını şart koşar.',
      safii:
        'Sertifikaların arkasında gerçek ölçülebilir bir hak ve menfaat bulunmasını (gararın giderilmesi) ve hayalî satış yapılmamasını önceler.',
      maliki:
        'Klasik "himâ" (korunan kamu alanı), komşuluk zararının men’i (darar-ı fâhiş) ve mesâlih-i mürsele ile çevre hukukuna en güçlü fıkhî zemini sunar.',
      hanbeli:
        'Kamu yararına dayalı yeni sözleşme ve yeşil sukûk modellerini aslî ibâha çerçevesinde onaylar; ancak faizli yeşil tahvilleri kesin reddeder.',
    },
    verdictBuckets: {
      tesvik:
        'Yenilenebilir enerji, ağaçlandırma, su verimliliği ve temiz teknoloji projelerini reel varlığa dayalı olarak finanse eden Yeşil Sukûk (icâre/istisnâ’/mudârebe).',
      mukayyed:
        'Bağımsız doğrulanmış gerçek emisyon azaltımına dayanan, çift sayım ve garar içermeyen karbon kredilerinin peşin (spot) devri.',
      yasak:
        'Faizli yeşil tahviller, arkasında gerçek proje bulunmayan sahte/yeşil badana (greenwashing) sertifikaları ve kaldıraçlı karbon vadeli (futures) spekülasyonu.',
    },
    institutionalRef:
      'AAOIFI Sukûk Standartları (No: 17 & 62 Taslak); İslam Kalkınma Bankası (IsDB) Yeşil Sukûk Çerçevesi.',
    linkedUsulIds: ['mesalih-i-mursele', 'kiyas', 'orf', 'sedd-i-zerai'],
    linkedKaideIds: ['kaide-19', 'kaide-26', 'kaide-39', 'kaide-58'],
    linkedMeseleIds: ['sigorta-garar-ve-tekaful', 'katilim-bankaciligi-murabaha-ve-teverruk'],
    workbenchDefaults: {
      hasRiba: false,
      hasGararOrMeysir: false,
      hasLifeOrLineageHarm: false,
      kiyasMatch: 'kismi',
      maslahatLevel: 'zaruriyyat',
      orfMaturity: 'gelismekte',
    },
  },
];
