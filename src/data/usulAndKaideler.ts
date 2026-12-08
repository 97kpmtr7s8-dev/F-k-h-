import type { HukumItem, MecelleKaide, UsulSource } from '../types/fiqh';
import { MECELLE_1_50 } from './mecelleIlk50';
import { MECELLE_51_100 } from './mecelleSon50';

export const USUL_SOURCES: UsulSource[] = [
  {
    id: 'kitap',
    order: '01',
    name: 'Kitâb (Kur’ân-ı Kerîm)',
    arabicName: 'الكتاب',
    tier: 'Edille-i Asliyye',
    shortDefinition: 'Hz. Peygamber’e (s.a.v.) vahiy yoluyla indirilmiş, tevatürle nakledilmiş ilahî kelâm; bütün şer’î hükümlerin nihaî ve mutlak kaynağı.',
    detailedExplanation:
      'Fıkıh usûlünde Kur’an’ın sübûtu (bize ulaşması) kat’îdir. Hükümlere delaleti ise lafzın açıklık derecesine göre kat’î (tek anlama açıkça delalet eden) veya zannî (birden fazla yoruma elverişli) olabilir. Ahkâm ayetleri ibadetler, aile hukuku, miras, muamelat ve ceza hukukunun temel çerçevesini çizer; ayrıntılar çoğunlukla Sünnet ve içtihat ile beyan edilir.',
    pillars: [
      'Sübûtunun mütevâtir ve kat’î olması',
      'Delaletinin kat’î (muhkem, nass) ve zannî (müşterek, âm) kısımlara ayrılması',
      'Küllî esasları (adalet, şûra, akde vefa, zararın giderilmesi) vaz’ etmesi',
    ],
    classicalExample:
      'Bakara 2/275 ayetinde alışverişin helâl, faizin haram kılınması; Nisâ 4/11–12 ayetlerinde miras paylarının kesirli oranlarla kesin biçimde tayin edilmesi.',
    contemporaryExample:
      'Ticari sözleşmelerde yazılı belgelendirme (Bakara 2/282) ve karşılıklı rıza (Nisâ 4/29) ilkelerinin dijital sözleşme hukukuna uygulanması.',
    madhhabStance: {
      hanefi: { level: 'Aslî Hüccet', note: 'Birincil kaynak; âm lafızların delaleti kat’î kabul edilir.' },
      safii: { level: 'Aslî Hüccet', note: 'Birincil kaynak; âm lafızların delaleti tahsise açık olduğundan zannî sayılır.' },
      maliki: { level: 'Aslî Hüccet', note: 'Birincil kaynak; makâsıd ve küllî ilkeler bütüncül okunur.' },
      hanbeli: { level: 'Aslî Hüccet', note: 'Birincil kaynak; zahirî delalet ve selef tefsiri esas alınır.' },
    },
  },
  {
    id: 'sunnet',
    order: '02',
    name: 'Sünnet',
    arabicName: 'السنة النبوية',
    tier: 'Edille-i Asliyye',
    shortDefinition: 'Hz. Peygamber’in (s.a.v.) sözleri (kavlî), fiilleri (fiilî) ve onayları (takrîrî) yoluyla Kur’an’ı beyan eden veya müstakil hüküm koyan ikinci aslî delil.',
    detailedExplanation:
      'Sünnet, Kur’an’daki mücmel hükümleri açıklar (namazın rekâtları, zekât nisapları), mutlak ifadeleri kayıtlar, umûmî hükümleri tahsis eder veya Kur’an’da zikredilmeyen alanlarda hüküm vaz’ eder. Usûlcüler hadisleri senet bakımından mütevâtir, meşhur (Hanefî tasnifi) ve haber-i vâhid olarak değerlendirirler.',
    pillars: [
      'Kavlî, fiilî ve takrîrî olmak üzere üç kısma ayrılması',
      'Kur’an’ı te’kid, beyan (tefsir) veya müstakil teşrî’ görevi görmesi',
      'Haber-i vâhidin kabul şartlarında mezhep metodolojilerinin ayrışması',
    ],
    classicalExample:
      'Kur’an’da emredilen namazın vakit ve rekâtlarının, haccın menâsikinin ve selem akdinin şartlarının Sünnet ile açıklanması.',
    contemporaryExample:
      '"Zarar vermek de zarara zararla karşılık vermek de yoktur" (Lâ darara ve lâ dırâra) hadisinin çevre hukuku ve tüketici korumasına uygulanması.',
    madhhabStance: {
      hanefi: { level: 'Aslî Hüccet', note: 'Mütevâtir ve meşhur hadis esastır; umûmü’l-belvâda haber-i vâhid sıkı tenkide tabi tutulur.' },
      safii: { level: 'Aslî Hüccet', note: 'Senedi sahih her haber-i vâhid, kıyasa ve yerel amele takdim edilir.' },
      maliki: { level: 'Aslî Hüccet', note: 'Sahih hadis esastır; haber-i vâhid Medine halkının kesintisiz ameliyle birlikte değerlendirilir.' },
      hanbeli: { level: 'Aslî Hüccet', note: 'Zayıf olmayan (münker dışı) hadis ve mürsel rivayetler dahi kıyasa tercih edilir.' },
    },
  },
  {
    id: 'icma',
    order: '03',
    name: 'İcmâ',
    arabicName: 'الإجماع',
    tier: 'Edille-i Asliyye',
    shortDefinition: 'Hz. Peygamber’in vefatından sonraki herhangi bir devirde müçtehitlerin şer’î bir mesele üzerinde fikir birliğine varması.',
    detailedExplanation:
      'İcmâ, tekil içtihatlara bağlayıcı kesinlik kazandıran kolektif hukukî otoritedir. Sarîh icmâ (bütün müçtehitlerin açıkça görüş beyan etmesi) ve sükûtî icmâ (bazılarının görüş açıklayıp diğerlerinin itirazsız sükût etmesi) olmak üzere ikiye ayrılır. Her icmânın mutlaka bir Kitap veya Sünnet senedine (müstenid) dayanması gerekir.',
    pillars: [
      'İttifakın müçtehit vasıflı fakihler arasında gerçekleşmesi',
      'Şer’î-amelî bir hüküm üzerinde olması',
      'Sened-i icmâ denilen şer’î bir dayanağa istinat etmesi',
    ],
    classicalExample:
      'Ninenin mirastan altıda bir pay alması, Kur’an’ın mushaf hâlinde cem edilmesi ve beş vakit namazın farziyeti.',
    contemporaryExample:
      'Çağdaş fıkıh akademilerinin (İslam İşbirliği Teşkilatı Fıkıh Akademisi vb.) kolektif içtihat (ictihâd-ı cemâî) mekanizmasıyla güncel tıp ve finans kararları alması.',
    madhhabStance: {
      hanefi: { level: 'Aslî Hüccet', note: 'Hem sarîh hem sükûtî icmâyı bağlayıcı hüccet olarak kabul eder.' },
      safii: { level: 'Aslî Hüccet', note: 'Sarîh icmâyı kesin hüccet sayar; sükûtî icmâya ihtiyatlı yaklaşır.' },
      maliki: { level: 'Aslî Hüccet', note: 'Genel icmâ yanında Medine âlimlerinin icmâına özel kıymet atfeder.' },
      hanbeli: { level: 'Aslî Hüccet', note: 'Özellikle sahâbe devri icmâını kesin görür; sonraki dönemlerde tespit zorluğuna dikkat çeker.' },
    },
  },
  {
    id: 'kiyas',
    order: '04',
    name: 'Kıyas',
    arabicName: 'القياس',
    tier: 'Edille-i Asliyye',
    shortDefinition: 'Hakkında açık nass bulunmayan bir meselenin (fer’), ortak illet (hukukî gerekçe) sebebiyle nassla sabit bir meselenin (asl) hükmüne bağlanması.',
    detailedExplanation:
      'Kıyas, sınırlı sayıdaki nassların sınırsız sayıdaki yeni hadiseleri kuşatmasını sağlayan temel hukuk mantığıdır. Dört rüknü vardır: Asl (nassla hükmü sabit mesele), Fer’ (hükmü aranan yeni mesele), Aslın Hükmü ve İllet (hükmün konuluşuna esas olan açık, istikrarlı ve münasip vasıf).',
    pillars: [
      'Asl (makîsün aleyh) ve Fer’ (makîs)',
      'İlletin zâhir (açık), munzabit (ölçülebilir) ve münasip olması',
      'İbadetlerin taabbüdî yönlerinde kıyasın işletilmemesi',
    ],
    classicalExample:
      'Şarabın haram kılınma illeti olan "sarhoş edicilik" (iskâr) vasfının, üzüm dışı maddelerden üretilen bütün sarhoş edici içki ve uyuşturuculara teşmil edilmesi.',
    contemporaryExample:
      'Kâğıt paraların ve merkez bankası dijital paralarının mübadele aracı (semeniyet) illetiyle altın ve gümüşün sarf ve zekât hükümlerine kıyas edilmesi.',
    madhhabStance: {
      hanefi: { level: 'Aslî Hüccet', note: 'İllet tespiti (tahrîcü’l-menât) ve kıyasta son derece sistemli ve geniştir.' },
      safii: { level: 'Aslî Hüccet', note: 'İmâm Şâfiî er-Risâle’de kıyası içtihadın omurgası olarak kurallaştırmıştır.' },
      maliki: { level: 'Aslî Hüccet', note: 'Kıyası maslahat ve makâsıd dengesi içinde uygular.' },
      hanbeli: { level: 'Aslî Hüccet', note: 'Nass ve sahâbe kavli bulunmadığında başvurulan geçerli delildir.' },
    },
  },
  {
    id: 'istihsan',
    order: '05',
    name: 'İstihsan',
    arabicName: 'الاستحسان',
    tier: 'Edille-i Fer’iyye',
    shortDefinition: 'Özel bir nass, icmâ, zaruret, örf veya daha güçlü gizli bir kıyas (kıyas-ı hafî) sebebiyle genel kuraldan (kıyas-ı celî) adalet ve maslahat lehine istisna yapılması.',
    detailedExplanation:
      'İstihsan asla keyfî bir "hoş görme" değil, katı şekilciliğin (kıyas-ı celî) adaletsiz veya aşırı güçlük doğurucu bir sonuca yol açtığı durumlarda daha derin ve güçlü bir şer’î delile geçiştir. İmam Şâfiî’nin eleştirdiği istihsan, delilsiz şahsî beğeni anlamındaki istihsandır; Hanefî ve Mâlikîlerin uyguladığı delile dayalı istihsan, hukukî hakkaniyetin en ince mekanizmasıdır.',
    pillars: [
      'Zahirî kıyastan daha güçlü bir şer’î senede (nass, örf, zaruret, hafî kıyas) geçiş',
      'Genel kuralın istisnaî durumda doğuracağı haksızlığı veya darlığı giderme',
      'Akitlerde ve muamelatta pratik hayatın gereksinimlerini karşılama',
    ],
    classicalExample:
      'İstisnâ’ (siparişle imalat) akdinin mevcut olmayan şeyin satışı yasağına rağmen teamül ve ihtiyaç sebebiyle istihsanen caiz görülmesi.',
    contemporaryExample:
      'Tıbbî zorunluluklarda avret/mahremiyet kurallarının zaruret miktarınca istisna edilmesi ve karma finans sözleşmelerinde örfî kolaylıkların tanınması.',
    madhhabStance: {
      hanefi: { level: 'Geniş Kabul', note: 'Mezhebin en karakteristik ve güçlü hukukî hakkaniyet metodudur.' },
      safii: { level: 'Farklı Tasnif / Red', note: 'Delilsiz istihsanı şiddetle reddeder; delile dayalı istisnaları tahsis veya kıyas adıyla uygular.' },
      maliki: { level: 'Geniş Kabul', note: 'İmam Mâlik "İstihsan ilmin onda dokuzudur" diyerek maslahat merkezli istisnayı benimser.' },
      hanbeli: { level: 'Şartlı Kabul', note: 'Nass veya zaruret deliline dayanan istihsanı (özel delille hüküm tahsisi) kabul eder.' },
    },
  },
  {
    id: 'mesalih-i-mursele',
    order: '06',
    name: 'Mesâlih-i Mürsele (İstislah)',
    arabicName: 'المصالح المرسلة',
    tier: 'Edille-i Fer’iyye',
    shortDefinition: 'Şâri’ tarafından özel olarak muteber veya geçersiz sayıldığına dair açık nass bulunmayan, ancak dinin küllî maksatlarıyla uyumlu kamu yararının hükme esas alınması.',
    detailedExplanation:
      'İslam hukukunun nihai gayesi olan beş temel değeri (din, can, akıl, nesil, mal) koruyan ve şer’î nasslarla çelişmeyen kamusal yararlar (maslahat-ı mürsele), özellikle kamu hukuku, idare, vergi, şehirleşme ve yeni toplumsal düzenlemelerde hayati işlev görür. Maslahatın hakikî (vehme dayanmayan), umûmî ve nassla çelişmeyen nitelikte olması şarttır.',
    pillars: [
      'Maslahatın hakikî ve makul olması (şahsî veya hayalî olmaması)',
      'Bireysel değil umûmî (toplumsal) fayda sağlaması',
      'Kur’an, Sünnet veya icmâ ile sabit bir hükme aykırı düşmemesi',
    ],
    classicalExample:
      'Hz. Ebû Bekir döneminde Kur’an’ın tek mushaf hâlinde toplanması, Hz. Ömer’in divan (kayıt/maaş) teşkilatını kurması ve sanatkârların elindeki emanet malların tazmin ettirilmesi.',
    contemporaryExample:
      'Trafik kuralları, evliliklerin ve tapu işlemlerinin resmî sicile tescil zorunluluğu, gıda güvenliği ve veri mahremiyeti yönetmelikleri.',
    madhhabStance: {
      hanefi: { level: 'Şartlı Kabul', note: 'Müstakil adla değil, istihsan ve münasip illet (kıyas) çerçevesinde işletir.' },
      safii: { level: 'Şartlı Kabul', note: 'Sadece şer’î bir asla kıyasla bağlanabilen (mülâim) maslahatı kabul eder.' },
      maliki: { level: 'Geniş Kabul', note: 'İstislahı müstakil ve merkezi bir teşrî’ kaynağı olarak sistemleştirmiştir.' },
      hanbeli: { level: 'Geniş Kabul', note: 'Siyâset-i şer’iyye ve kamu düzeni alanında maslahata geniş yer verir.' },
    },
  },
  {
    id: 'orf',
    order: '07',
    name: 'Örf ve Âdet',
    arabicName: 'العرف والعادة',
    tier: 'Edille-i Fer’iyye',
    shortDefinition: 'Toplumun çoğunluğunun akıl ve selim tabiatla benimseyip söz veya fiilde süreklilik hâline getirdiği, nassla çelişmeyen yerleşik uygulama.',
    detailedExplanation:
      'Örf, kavli (sözlü) ve amelî (fiilî); âm (genel) ve hâs (bölgesel/meslekî); sahih (nassa uygun) ve fâsid (nassa aykırı) kısımlarına ayrılır. Yalnızca sahih örf hukukî sonuç doğurur. Akitlerin yorumlanmasında, ticarî teslim usullerinde ve şer’in mutlak bıraktığı ölçülerin tayininde belirleyicidir.',
    pillars: [
      'Toplumda yaygın (muttarid veya galip) olması',
      'Hukukî işlem esnasında hâlihazırda yürürlükte bulunması',
      'Kesin bir nassa veya tarafların açık farklı şartına aykırı olmaması',
    ],
    classicalExample:
      'Mobilya alımında nakliye ve kurulumun satıcıya ait olması, mehirde muaccel/müeccel ayrımı ve ticarette garanti uygulamaları.',
    contemporaryExample:
      'Elektronik sözleşmelerde onay butonunun irade beyanı sayılması, dijital banka havalesinin hukuken kabz (teslim) yerine geçmesi.',
    madhhabStance: {
      hanefi: { level: 'Geniş Kabul', note: 'Mecelle’nin 36–45. maddelerinde kanunlaşan güçlü bir içtihat ve yorum kaynağıdır.' },
      safii: { level: 'Şartlı Kabul', note: 'Müstakil delil saymaz ancak lafızların yorumu ve mutlak hükümlerin ölçülendirilmesinde esas alır.' },
      maliki: { level: 'Geniş Kabul', note: 'Medine ameli ve toplumsal teamülleri geniş ölçüde dikkate alır.' },
      hanbeli: { level: 'Geniş Kabul', note: 'Muamelat ve akit şartlarında nassa aykırı olmayan bütün örfleri geçerli sayar.' },
    },
  },
  {
    id: 'sedd-i-zerai',
    order: '08',
    name: 'Sedd-i Zerâi’',
    arabicName: 'سد الذرائع',
    tier: 'Edille-i Fer’iyye',
    shortDefinition: 'Aslen mubah olan bir fiil veya işlemin, kesin ya da kuvvetli ihtimalle harama ve toplumsal zarara (mefsedete) vesile olması hâlinde önleyici olarak yasaklanması.',
    detailedExplanation:
      'Sedd-i zerâi’ (vesilelerin kapatılması), hukukta önleyici tedbir (preventive jurisprudence) mantığıdır. Bunun zıddı olan "feth-i zerâi’" ise hayra ve maslahata götüren araçların açılmasıdır. Mâlikî ve Hanbelî mezhepleri bu ilkeyi hîle-i şer’iyyeye karşı en güçlü kalkan olarak kullanır.',
    pillars: [
      'Fiilin kendisinin görünüşte mubah olmakla birlikte zararlı bir sonuca köprü olması',
      'Zararın gerçekleşme ihtimalinin nadir değil galip veya kesin olması',
      'Hukukî biçimcilikle haramın etrafından dolanılmasını (hîle) engellemesi',
    ],
    classicalExample:
      'Borçlunun alacaklısına borç sebebiyle hediye vermesinin faize kapı açmamak için yasaklanması; bey’u’l-îne satışının engellenmesi.',
    contemporaryExample:
      'Kişisel verilerin kötüye kullanılmasına veya piyasa manipülasyonuna açık finansal türev araçlarının önleyici biçimde kısıtlanması.',
    madhhabStance: {
      hanefi: { level: 'Şartlı Kabul', note: 'Müstakil delil başlığı açmasa da istihsan ve mefsedetin def’i çerçevesinde uygular.' },
      safii: { level: 'Farklı Tasnif / Red', note: 'Zahirî akit geçerliliğini öne alır; niyet/sonuç varsayımıyla mubahı yasaklamakta temkinlidir.' },
      maliki: { level: 'Geniş Kabul', note: 'Mezhebin temel direklerinden biridir; Karâfî ve Şâtıbî genişçe teorileştirmiştir.' },
      hanbeli: { level: 'Geniş Kabul', note: 'İbn Kayyim bu ilkeye dair doksan dokuz şer’î örnek sıralamıştır.' },
    },
  },
  {
    id: 'istishab',
    order: '09',
    name: 'İstishâb',
    arabicName: 'الاستصحاب',
    tier: 'Edille-i Fer’iyye',
    shortDefinition: 'Geçmişte varlığı sabit olan bir durumun veya hukukî statünün, aksine geçerli bir delil ortaya çıkıncaya kadar devam ettiğine hükmedilmesi.',
    detailedExplanation:
      'İstishâb, hukuk güvenliğinin ve ispat hukukunun temelidir. "Berâet-i zimmet asıldır" (masumiyet ve borçsuzluk karinesi), "Eşyada aslolan ibahadır" (zararlı olmayan şeylerde serbestlik asıldır) ve "Yakîn şek ile zâil olmaz" küllî kaidelerinin tamamı istishâb deliline dayanır.',
    pillars: [
      'Önceki hâlin kesin bilgiyle (yakîn) sabit olması',
      'Değişikliğe dair geçerli bir delilin henüz bulunmaması',
      'Yeni bir hak ihdas etmeden mevcut hakkı koruma (def’î hüccet) işlevi görmesi',
    ],
    classicalExample:
      'Abdestli olduğunu kesin bilen kimsenin abdestinin bozulduğundan şüphe etmesi hâlinde abdestli sayılmaya devam etmesi; kayıp (mefkûd) kimsenin ölüm hükmü verilene kadar hayatta kabul edilmesi.',
    contemporaryExample:
      'Ceza hukukunda suçsuzluk karinesi; yeni teknolojik ürün ve sözleşmelerde haram olduğuna dair delil bulunmadıkça helâl (mubah) kabul edilmesi.',
    madhhabStance: {
      hanefi: { level: 'Şartlı Kabul', note: 'Mevcut hakkı savunmada (def’) geçerlidir; ancak yeni hak kazanımında (ispat) hüccet sayılmaz.' },
      safii: { level: 'Geniş Kabul', note: 'Hem mevcut hakkın korunmasında hem yeni hakların sübutunda geniş biçimde işletir.' },
      maliki: { level: 'Geniş Kabul', note: 'Aksine delil gelmedikçe aslî durumun devamını güçlü bir karine olarak kabul eder.' },
      hanbeli: { level: 'Geniş Kabul', note: 'Özellikle "eşyada ve akitlerde ibaha asıldır" ilkesiyle en geniş uygulayan mezheptir.' },
    },
  },
];

export const HUKUM_TAXONOMY: HukumItem[] = [
  {
    id: 'farz',
    group: 'Teklîfî Hüküm',
    name: 'Farz',
    arabic: 'الفرض',
    definition: 'Yapılması kesin ve bağlayıcı bir delille emredilen fiil.',
    hanefiNuance: 'Hanefîler kat’î delille sabit olana Farz, zannî delille sabit olana Vacip der; Cumhur ikisini eş anlamlı kullanır.',
    example: 'Beş vakit namaz, Ramazan orucu, şartları oluşunca zekât ve hac.',
  },
  {
    id: 'vacip',
    group: 'Teklîfî Hüküm',
    name: 'Vâcip',
    arabic: 'الواجب',
    definition: 'Yapılması bağlayıcı biçimde istenen ancak delili zannî olan yükümlülük (Hanefî ıstılahı).',
    hanefiNuance: 'İnkârı küfür sayılmaz ancak kasten terki günah gerektirir; namazda sehiv secdesi vacibin terkinde gerekir.',
    example: 'Vitir namazı, bayram namazları, fıtır sadakası, namazda Fatiha okumak (Hanefîye göre).',
  },
  {
    id: 'mendup',
    group: 'Teklîfî Hüküm',
    name: 'Sünnet / Mendûp',
    arabic: 'المندوب / السنة',
    definition: 'Yapılması bağlayıcı olmaksızın teşvik edilen; yapıldığında sevap kazandıran, terkinde ceza gerektirmeyen fiil.',
    hanefiNuance: 'Sünnet-i müekkede (devamlı yapılan) ve gayr-i müekkede/müstehap olarak derecelendirilir.',
    example: 'Farz namazların revâtib sünnetleri, pazartesi-perşembe nafile orucu, borçları yazmak.',
  },
  {
    id: 'mubah',
    group: 'Teklîfî Hüküm',
    name: 'Mubâh',
    arabic: 'المباح',
    definition: 'Yapılıp yapılmamasında mükellefin serbest bırakıldığı fiil.',
    hanefiNuance: 'Güzel bir niyetle yapıldığında ibadet sevabı kazanabilir; zarara yol açarsa geçici olarak kısıtlanabilir.',
    example: 'Meşru ticaret türleri, helâl gıdalar, meşru seyahat ve sanat faaliyetleri.',
  },
  {
    id: 'mekruh',
    group: 'Teklîfî Hüküm',
    name: 'Mekrûh',
    arabic: 'المكروه',
    definition: 'Terk edilmesi emredilen ancak yasaklama delili zannî veya bağlayıcı olmayan fiil.',
    hanefiNuance: 'Hanefîlerde Tahrîmen Mekruh (harama yakın, zannî delille kesin yasak) ve Tenzîhen Mekruh (helâle yakın) diye ayrılır.',
    example: 'Başkasının pazarlığı üzerine pazarlık yapmak (tahrîmen); abdestte suyu israf etmek (tenzîhen/tahrîmen).',
  },
  {
    id: 'haram',
    group: 'Teklîfî Hüküm',
    name: 'Haram',
    arabic: 'الحرام',
    definition: 'Terk edilmesi kesin ve bağlayıcı delille istenen fiil.',
    hanefiNuance: 'Li-aynihî (zatından dolayı haram: zulüm, ribâ) ve li-gayrihî (dış sebeple haram: cuma ezanında satış) olarak ayrılır.',
    example: 'Faiz (ribâ), haksız kazanç, yalancı şahitlik, cana ve mala tecavüz.',
  },
  {
    id: 'sebep',
    group: 'Vaz’î Hüküm',
    name: 'Sebep',
    arabic: 'السبب',
    definition: 'Varlığı hükmün varlığına, yokluğu ise hükmün yokluğuna alâmet kılınan zâhir ve istikrarlı vasıf.',
    hanefiNuance: 'Hükmü bizzat doğuran değil, Şâri’in hükmü kendisine bağladığı hukukî tetikleyicidir.',
    example: 'Vaktin girmesi namazın, nisap miktarı mala sahip olmak zekâtın, evlilik akdi miras hakkının sebebidir.',
  },
  {
    id: 'sart',
    group: 'Vaz’î Hüküm',
    name: 'Şart',
    arabic: 'الشرط',
    definition: 'Yokluğu hükmün yokluğunu gerektiren, ancak varlığı tek başına hükmün varlığını gerektirmeyen dış unsur.',
    hanefiNuance: 'Rükün işlemin iç yapısından, şart ise işlemin dışından olan geçerlilik unsurudur.',
    example: 'Abdest namazın şartıdır (abdestsiz namaz olmaz, ama abdest alınca namaz hemen vacip olmaz); iki şahit nikâhın şartıdır.',
  },
  {
    id: 'mani',
    group: 'Vaz’î Hüküm',
    name: 'Mâni’',
    arabic: 'المانع',
    definition: 'Sebep ve şartlar tam olsa bile varlığıyla hükmün doğmasına engel olan hukukî durum.',
    hanefiNuance: 'Mâni’ ortadan kalktığında aslî hüküm tekrar yürürlüğe girer.',
    example: 'Mirasçının murisini kasten öldürmesi mirasa mânidir; borçluluk zekât nisabına mânidir.',
  },
  {
    id: 'sihhat-fesad-butlan',
    group: 'Vaz’î Hüküm',
    name: 'Sıhhat · Fesâd · Butlân',
    arabic: 'الصحة والفساد والبطلان',
    definition: 'Hukukî işlemin şer’î şartlara uygunluk ve sonuç doğurma derecesi.',
    hanefiNuance: 'Hanefîler muamelatta Bâtıl (rükün/asıl eksik, hiç hüküm doğurmaz) ile Fâsid (vasıf eksik, düzeltilebilir) ayrımı yapar; Cumhur ikisini bir tutar.',
    example: 'Meçhul fiyatla satış Hanefîde fâsiddir (fiyat belirlenince düzelebilir); meyyit (leş) satışı ise bâtıldır.',
  },
];

export const MECELLE_KAIDELERI: MecelleKaide[] = [
  ...MECELLE_1_50,
  ...MECELLE_51_100,
];
