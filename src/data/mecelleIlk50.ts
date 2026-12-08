import type { MecelleKaide } from '../types/fiqh';

export const MECELLE_1_50: MecelleKaide[] = [
  {
    id: 'kaide-1',
    articleNumber: 1,
    isGrandMaxim: false,
    cluster: 'Mukaddime ve Tarif',
    arabicText: 'الفقه علم بالمسائل الشرعية العملية',
    turkishText: 'İlm-i fıkıh, mesâil-i şer’iyye-i ameliyyeyi bilmektir.',
    modernMeaning:
      'Fıkıh ilmi, insanların ibadet, aile, borçlar ve ceza alanlarındaki pratik dinî-hukukî kuralları delilleriyle bilmektir.',
    commentary:
      'Mecelle’nin Makale-i Ûlâ’sını oluşturan 1. madde fıkhın tanımını ve klasik taksimini ortaya koyar. Buna göre fıkıh meseleleri ahiret işlerine dair olan "ibâdât" ile dünya işlerine dair olan "münâkehât" (aile), "muâmelât" (borçlar-ticaret) ve "ukûbât" (ceza) kısımlarına ayrılır; Mecelle’nin doğrudan muâmelât kısmını kanunlaştırdığı burada ilan edilir.',
    exceptions: [
      'İnanç esasları (kelâm/akaid) ve sırf ahlâkî iç hâller, amelî-hukukî fıkıh tanımının dışında tutulur.',
    ],
    applications: [
      {
        context: 'Kanunlaştırma Çerçevesi',
        detail:
          'İslam hukukunun medenî kanun ve borçlar hukuku boyutunun modern mahkemelerde uygulanabilir sistematik maddelere dönüştürülmesine zemin oluşturur.',
      },
    ],
    relatedMeseleIds: ['orf-ve-hukumlerin-degismesi', 'dijital-varliklar-ve-mal-kavrami'],
  },
  {
    id: 'kaide-2',
    articleNumber: 2,
    isGrandMaxim: true,
    cluster: 'Niyet ve Maksat',
    arabicText: 'الأمور بمقاصدها',
    turkishText: 'Bir işten maksat ne ise hüküm ona göredir.',
    modernMeaning:
      'İbadetlerde ve hukukî tasarruflarda sonuç, şeklî görüntüye değil failin gerçek niyet ve gayesine göre tayin edilir.',
    commentary:
      'Kavâid-i Hamse’nin (beş büyük küllî kaide) birincisidir ve doğrudan "Ameller ancak niyetlere göredir" hadisine dayanır. Bu kaide, adet ile ibadeti (örneğin serinlemek için yıkanmakla guslü), suçta kasıt ile taksiri ve haksız el koyma ile emanet korumayı birbirinden ayırır.',
    exceptions: [
      'Açıktan (sarih) yapılan bazı boşama ve ikrar lafızlarında hukuk güvenliği gereği zahirî beyan esas alınır.',
      'İyi niyet, haram olan bir fiili (örneğin faizli işlemi) helâl hâle getirmez.',
    ],
    applications: [
      {
        context: 'Buluntu Eşya (Lukata)',
        detail:
          'Yolda düşmüş bir eşyayı sahibine iade niyetiyle alan kişi emin (emanetçi) sayılır; kendine almak niyetiyle alan kişi ise gâsıp (tazminle sorumlu) olur.',
      },
      {
        context: 'İbadet Niyeti',
        detail:
          'Öğle vakti kılınan dört rekât namazın farz mı yoksa nafile mi olduğu yalnızca mükellefin niyetiyle ayrışır.',
      },
    ],
    relatedMeseleIds: ['bey-bil-vefa', 'sartli-ve-taliki-talak', 'zekatta-temlik-sarti'],
  },
  {
    id: 'kaide-3',
    articleNumber: 3,
    isGrandMaxim: false,
    cluster: 'Niyet ve Maksat',
    arabicText: 'العبرة في العقود للمقاصد والمعاني لا للألفاظ والمباني',
    turkishText: 'Ukûdda itibar makâsıd ve meânîyedir; elfâz ve mebânîye değildir.',
    modernMeaning:
      'Sözleşmelerin hukukî niteliği tarafların kullandığı başlıklara değil, sözleşmenin gerçek içeriğine ve güdülen iktisadî maksada göre belirlenir.',
    commentary:
      'İkinci maddenin borçlar ve sözleşmeler hukukundaki en önemli alt kaidesidir. Taraflar sözleşmeye "hibe" adını verse de karşılığında bedel şart koşulmuşsa bu işlem hukuken satım (bey’) hükümlerine tabi olur; "kefalet" denilip asıl borçlu ibra edilmişse işlem havale sayılır.',
    exceptions: [
      'Beyan açık ve çelişkisiz olduğunda gizli niyet iddiası üçüncü kişilerin haklarını zedeleyecek biçimde ileri sürülemez.',
    ],
    applications: [
      {
        context: 'Bey’ bi’l-Vefâ',
        detail:
          'Satım lafzıyla kurulsa da tarafların asıl maksadı teminatlı borçlanma olduğundan rehin hükümleri dikkate alınır.',
      },
      {
        context: 'Muvazaalı Sözleşmeler',
        detail:
          'Görünüşte satış olarak düzenlenen ancak bedelsiz mülkiyet devri amaçlayan işlem hibe hükümlerine tabi tutulur.',
      },
    ],
    relatedMeseleIds: ['bey-bil-vefa', 'vadeli-satis-fiyat-farki', 'sartli-ve-taliki-talak'],
  },
  {
    id: 'kaide-4',
    articleNumber: 4,
    isGrandMaxim: true,
    cluster: 'Yakîn ve Şek',
    arabicText: 'اليقين لا يزول بالشك',
    turkishText: 'Şek ile yakîn zâil olmaz.',
    modernMeaning:
      'Kesin bilgiyle (yakîn) sabit olmuş bir hukukî veya dinî durum, sonradan doğan sırf şüpheyle ortadan kalkmaz.',
    commentary:
      'Kavâid-i Hamse’nin ikincisidir. İnsan zihnini vesveseden, hukuk düzenini ise keyfî iddialardan koruyan temel istikrar prensibidir. İstishâb delilinin pratik yansımasıdır. Bir hakkın veya sorumluluğun değiştiğini iddia eden taraf, bunu şüpheyle değil eşit kuvvette bir delille ispatlamak zorundadır.',
    exceptions: [
      'Bazı ibadet ihtiyatlarında (örneğin namazın rekât sayısında şüphe edilince az olanı esas almak) özel nass gereği ihtiyatla amel edilir.',
    ],
    applications: [
      {
        context: 'Borç İlişkileri',
        detail:
          'Sabit bir borcun ödendiği konusunda şüphe doğarsa, ödeme kesin delille ispatlanmadıkça borç devam eder.',
      },
      {
        context: 'Taharet ve Abdest',
        detail:
          'Abdest aldığını kesin bilen bir kimse bozulduğundan şüphe etse abdestli kabul edilir.',
      },
    ],
    relatedMeseleIds: ['seferilik-ve-kasr'],
  },
  {
    id: 'kaide-5',
    articleNumber: 5,
    isGrandMaxim: false,
    cluster: 'Yakîn ve Şek',
    arabicText: 'الأصل بقاء ما كان على ما كان',
    turkishText: 'Bir şeyin bulunduğu hal üzere kalması asıldır.',
    modernMeaning:
      'Mevcut bir hukukî statünün veya fiilî durumun, değiştiğine dair geçerli bir delil gelmedikçe eskisi gibi sürdüğü kabul edilir.',
    commentary:
      'İstishâb-ı hâl kaidesinin doğrudan ifadesidir. Mülkiyetin devamı, evliliğin sürmesi veya bir borcun ödeninceye kadar baki kalması bu ilkeye dayanır.',
    exceptions: [
      'Durumun değiştiğini gösteren geçerli bir beyyine (şahit, yazılı belge veya ikrar) sunulduğunda eski hâl sona erer.',
    ],
    applications: [
      {
        context: 'Kayıp Kimse (Mefkûd)',
        detail:
          'Hayatta olduğu bilinen ancak kendisinden haber alınamayan kişi, ölümüne dair yargı kararı verilmedikçe mal varlığı bakımından sağ sayılır.',
      },
    ],
    relatedMeseleIds: [],
  },
  {
    id: 'kaide-6',
    articleNumber: 6,
    isGrandMaxim: false,
    cluster: 'Yakîn ve Şek',
    arabicText: 'القديم يترك على قدمه',
    turkishText: 'Kadîm kıdemi üzere terk olunur.',
    modernMeaning:
      'Başlangıcı hatırlanamayacak kadar eski zamandan beri süregelen meşru hak ve kullanımlar eski hâli üzere korunur.',
    commentary:
      'Komşuluk, geçit hakkı (hakk-ı mürûr), su arkı ve irtifak haklarında uzun süreli fiilî istikrarı korur. Başlangıcı bilinmeyen eski kullanımın meşru bir sebebe dayandığı varsayılır.',
    exceptions: [
      'Kadîm olan şeyin açıkça gayrimeşru ve ağır zarar verici olması hâlinde 7. madde gereği korunmaz.',
    ],
    applications: [
      {
        context: 'İrtifak ve Geçit Hakkı',
        detail:
          'Nesillerdir bir tarlanın kenarından geçen kadîm su kanalı veya yol, aksine belge olmadıkça kapatılamaz.',
      },
    ],
    relatedMeseleIds: [],
  },
  {
    id: 'kaide-7',
    articleNumber: 7,
    isGrandMaxim: false,
    cluster: 'Zararın İzalesi',
    arabicText: 'الضرر لا يكون قديما',
    turkishText: 'Zarar kadîm olmaz.',
    modernMeaning:
      'Haksız ve ağır zarar veren bir durum ne kadar uzun süredir devam ediyor olursa olsun meşruiyet ve kazanılmış hak doğurmaz.',
    commentary:
      'Altıncı maddenin sınırını çizer. Kamu sağlığına, çevreye veya komşunun temel mülkiyet güvenliğine ağır zarar (zarar-ı fâhiş) veren bir fiil, yıllardır yapılıyor olsa bile ortadan kaldırılır.',
    exceptions: [
      'Örfen katlanılabilir düzeydeki hafif rahatsızlıklar ağır zarar kapsamına girmez.',
    ],
    applications: [
      {
        context: 'Çevre ve Kamu Sağlığı',
        detail:
          'Eskiden beri umûmî yola veya içme suyu kaynağına akan kirli atık kanalı, "eski" olduğu gerekçesiyle devam ettirilemez.',
      },
    ],
    relatedMeseleIds: [],
  },
  {
    id: 'kaide-8',
    articleNumber: 8,
    isGrandMaxim: false,
    cluster: 'Yakîn ve Şek',
    arabicText: 'الأصل براءة الذمة',
    turkishText: 'Berâet-i zimmet asıldır.',
    modernMeaning:
      'Herkesin başlangıçta borçsuz ve suçsuz olması asıldır; aksini iddia eden ispatla yükümlüdür.',
    commentary:
      'Yakîn-şek kaidesinin yargılama ve ceza hukukundaki doğrudan sonucudur. Modern hukukta "masumiyet karinesi" ve "ispat yükü davacıya aittir" (el-beyyinetü ale’l-müddeî) ilkelerinin klasik fıkıhtaki temel formülüdür.',
    exceptions: [
      'Emanetçi veya vekilin kusursuzluğunu değil, malın kendi elinde telef olduğunu ispatlaması gereken özel tazmin hâlleri.',
    ],
    applications: [
      {
        context: 'Tazminat Miktarında İhtilaf',
        detail:
          'Bir kişi başkasının malına zarar verdiğinde miktar üzerinde anlaşamazlarsa, davalının kabul ettiği asgarî miktar esas alınır; fazlasını davacı ispatlar.',
      },
    ],
    relatedMeseleIds: ['dijital-varliklar-ve-mal-kavrami'],
  },
  {
    id: 'kaide-9',
    articleNumber: 9,
    isGrandMaxim: false,
    cluster: 'Yakîn ve Şek',
    arabicText: 'الأصل في الصفات العارضة العدم',
    turkishText: 'Sıfât-ı ârızada asl olan ademdir.',
    modernMeaning:
      'Sonradan ortaya çıkan geçici vasıfların (ayıp, kâr, hile, borç şartı gibi) başlangıçta bulunmadığı asıldır; varlığını iddia eden ispat eder.',
    commentary:
      'Hukukta "aslî sıfatlar" (sağlamlık, hürriyet, mülkiyet) mevcut kabul edilirken; "ârızî sıfatlar" (malın ayıplı çıkması, ortaklıkta kâr elde edilmesi, sözleşmede ek şart) yok kabul edilir.',
    exceptions: [
      'Alıcının malı teslim almadan önceki bariz ve eski ayıbı bilirkişiyle ispat etmesi hâlinde adem karinesi aşılır.',
    ],
    applications: [
      {
        context: 'Mudârebe Ortaklığı',
        detail:
          'Sermayedar kâr edildiğini iddia eder, işletmeci kâr olmadığını söylerse; kâr ârızî bir sıfat olduğundan yeminle birlikte işletmecinin sözüne itibar edilir.',
      },
    ],
    relatedMeseleIds: [],
  },
  {
    id: 'kaide-10',
    articleNumber: 10,
    isGrandMaxim: false,
    cluster: 'Yakîn ve Şek',
    arabicText: 'ما ثبت بزمان يحكم ببقائه ما لم يوجد دليل على خلافه',
    turkishText: 'Bir zamanda sabit olan şeyin hilafına delil olmadıkça bekâsıyla hükmolunur.',
    modernMeaning:
      'Belirli bir tarihte varlığı hukuken kesinleşmiş bir hak veya statü, sona erdiğine dair delil sunulmadıkça devam ediyor sayılır.',
    commentary:
      'Beşinci maddenin zaman boyutundaki pekiştirilmesidir. Tapu kaydı, şirket ortaklığı veya vekâlet yetkisi gibi bir tarihte sabit olmuş hukukî bağlar, azil veya devir ispatlanmadıkça yürürlükte kabul edilir.',
    exceptions: [
      'Belirli bir süreyle kayıtlı akitler (süreli kira gibi) o sürenin dolmasıyla kendiliğinden sona erer.',
    ],
    applications: [
      {
        context: 'Mülkiyet İspatı',
        detail:
          'Bir taşınmazın geçmişte bir kişiye ait olduğu kesin belgelenmişse, sattığına veya bağışladığına dair delil olmadıkça mülkiyeti sürer.',
      },
    ],
    relatedMeseleIds: [],
  },
  {
    id: 'kaide-11',
    articleNumber: 11,
    isGrandMaxim: false,
    cluster: 'Yakîn ve Şek',
    arabicText: 'الأصل إضافة الحادث إلى أقرب أوقاته',
    turkishText: 'Bir emr-i hâdisin akreb-i evkâtına izâfeti asıldır.',
    modernMeaning:
      'Sonradan meydana gelen bir olayın hangi zamanda gerçekleştiğinde ihtilaf çıkarsa, mevcut ana en yakın vakitte meydana geldiği kabul edilir.',
    commentary:
      'Çünkü en yakın vakitte olayın varlığı kesindir; daha önceki bir vakitte var olduğu ise şüphelidir ve şüphe ile hüküm kurulmaz. Ayıplı mal davalarında ve miras ihtilaflarında sıkça uygulanır.',
    exceptions: [
      'Bilirkişi raporu veya kesin belge, olayın daha eski bir tarihte meydana geldiğini ispatlarsa o tarih esas alınır.',
    ],
    applications: [
      {
        context: 'Satım Sonrası Ortaya Çıkan Ayıp',
        detail:
          'Alıcı teslim aldıktan sonra malda bir kusur tespit eder ve satıcı kusurun teslimden sonra oluştuğunu savunursa, kusur en yakın vakte (teslim sonrasına) nispet edilir.',
      },
    ],
    relatedMeseleIds: [],
  },
  {
    id: 'kaide-12',
    articleNumber: 12,
    isGrandMaxim: false,
    cluster: 'Kelâm ve İrade Yorumu',
    arabicText: 'الأصل في الكلام الحقيقة',
    turkishText: 'Kelâmda asl olan mânâ-yı hakîkîdir.',
    modernMeaning:
      'Sözleşmelerde ve hukukî beyanlarda kullanılan ifadeler, aksine güçlü bir karine olmadıkça sözlük ve hukukî gerçek anlamıyla anlaşılır.',
    commentary:
      'Hukukî belirlilik ve yorum disiplininin temelidir. Bir kimse açıkça "evladım" dediğinde ilk planda kendi öz çocukları anlaşılır; hakikî anlam mümkünken mecaza sapılmaz.',
    exceptions: [
      '40. madde gereği yerleşik örf hakikî anlamı terk ettirmişse veya 61. madde gereği hakikî anlam imkânsızsa mecaza gidilir.',
    ],
    applications: [
      {
        context: 'Vasiyet ve Vakıf Şartları',
        detail:
          'Vakıf senedinde geçen açık terimler, zorlama yorumlarla değil yerleşik gerçek anlamlarıyla uygulanır.',
      },
    ],
    relatedMeseleIds: [],
  },
  {
    id: 'kaide-13',
    articleNumber: 13,
    isGrandMaxim: false,
    cluster: 'Kelâm ve İrade Yorumu',
    arabicText: 'لا عبرة للدلالة في مقابلة التصريح',
    turkishText: 'Tasrîh mukâbelesinde delâlete itibar yoktur.',
    modernMeaning:
      'Açık ve net bir sözlü/yazılı beyan (tasrîh) varken, zımnî işaret veya dolaylı çıkarımlara (delâlet) itibar edilmez.',
    commentary:
      'Zımnî izin veya örtülü rıza, ancak açık bir yasaklama yahut farklı bir beyan bulunmadığında geçerlidir. Açık irade beyanı her türlü varsayımın önüne geçer.',
    exceptions: [
      'Açık beyanın şer’an geçersiz veya muvazaalı olması hâlinde gerçek maksat araştırılır.',
    ],
    applications: [
      {
        context: 'Açık Yasak ve Zımnî İzin',
        detail:
          'Bir ev sahibi misafirine su ikram etse ancak bardağı kullanmamasını açıkça söylese, ikramın zımnî izni açık yasağı aşamaz.',
      },
    ],
    relatedMeseleIds: [],
  },
  {
    id: 'kaide-14',
    articleNumber: 14,
    isGrandMaxim: false,
    cluster: 'Yakîn ve Şek',
    arabicText: 'لا مساغ للاجتهاد في مورد النص',
    turkishText: 'Mevrid-i nassda içtihada mesağ yoktur.',
    modernMeaning:
      'Hakkında açık, kesin ve yoruma kapalı bir nass (ayet veya mütevâtir/sahih açık hadis) bulunan meselede o nassı geçersiz kılacak içtihat yapılamaz.',
    commentary:
      'Usûl-i fıkhın en kritik hiyerarşi kaidesidir. İçtihat, nass bulunmayan veya nassın delaleti zannî olan sahalarda işler; kat’î nassın hükmünü ortadan kaldırmak için kullanılamaz.',
    exceptions: [
      'Nassın lafzının farklı anlamlara elverişli (zannî) olduğu veya yeni vakıaya tatbik (tahkîku’l-menât) gerektiği durumlarda içtihat meşrudur.',
    ],
    applications: [
      {
        context: 'Miras Payları ve Açık Yasaklar',
        detail:
          'Kur’an’da kesin kesirlerle belirlenmiş miras hisseleri veya kat’î faiz yasağı şahsî görüşle değiştirilemez.',
      },
    ],
    relatedMeseleIds: ['vadeli-satis-fiyat-farki', 'orf-ve-hukumlerin-degismesi'],
  },
  {
    id: 'kaide-15',
    articleNumber: 15,
    isGrandMaxim: false,
    cluster: 'Yakîn ve Şek',
    arabicText: 'ما ثبت على خلاف القياس فغيره لا يقاس عليه',
    turkishText: 'Alâ-hilâfi’l-kıyâs sabit olan şey sâire makîsün aleyh olamaz.',
    modernMeaning:
      'Genel kurala istisna olarak özel bir delille (nass, zaruret veya istihsanla) tanınmış hükümler, kıyas yoluyla başka alanlara genişletilemez.',
    commentary:
      'Modern hukuktaki "istisnalar dar yorumlanır ve kıyasla genişletilemez" ilkesinin fıkıhtaki karşılığıdır. İstisnanın aslî kuralı yutmasını önler.',
    exceptions: [
      'İstisnaî hükmün kendisi özel bir nassla değil de genel bir illetle genişletilmeye açık kılınmışsa durum farklı değerlendirilir.',
    ],
    applications: [
      {
        context: 'Selem ve İstisnâ’ İstisnası',
        detail:
          'Mevcut olmayan şeyin satışında selem akdine tanınan özel ruhsat, şartları taşımayan belirsiz ve spekülatif vadeli işlemlere kıyasla genişletilemez.',
      },
    ],
    relatedMeseleIds: ['selem-akdi-ve-standart-urun', 'istisna-akdi'],
  },
  {
    id: 'kaide-16',
    articleNumber: 16,
    isGrandMaxim: false,
    cluster: 'İspat ve Yargılama',
    arabicText: 'الاجتهاد لا ينقض بمثله',
    turkishText: 'İçtihat ile içtihat nakzolunmaz.',
    modernMeaning:
      'Geçerli bir hukukî içtihatla verilip kesinleşmiş bir yargı kararı, sonradan farklı bir içtihat benimsendi diye geriye dönük bozulamaz.',
    commentary:
      'Hukuk güvenliği ve kesin hüküm (kaziyye-i muhkeme) ilkesinin teminatıdır. Aksi takdirde davalar sonsuza dek yenilenir ve toplumsal güven çöker.',
    exceptions: [
      'İlk kararın açık bir nassa, kesin icmâya veya açık kıyasa aykırı olduğu tespit edilirse karar bozulabilir.',
    ],
    applications: [
      {
        context: 'Kesinleşmiş Mahkeme Kararları',
        detail:
          'Bir hâkimin içtihadî bir meselede verdiği hüküm, başka bir hâkimin farklı mezhep görüşünü benimsemesiyle iptal edilemez.',
      },
    ],
    relatedMeseleIds: [],
  },
  {
    id: 'kaide-17',
    articleNumber: 17,
    isGrandMaxim: true,
    cluster: 'Meşakkat ve Teysîr',
    arabicText: 'المشقة تجلب التيسير',
    turkishText: 'Meşakkat teysîri celb eder.',
    modernMeaning:
      'Alışılmışın üzerindeki olağanüstü zorluk ve darlık, şer’î hükümlerde kolaylık ve ruhsat doğurur.',
    commentary:
      'Kavâid-i Hamse’nin üçüncüsüdür. "Allah sizin için kolaylık ister, zorluk istemez" (Bakara 2/185) ayetine dayanır. Burada kastedilen, her sorumluluğun tabiatında bulunan olağan gayret değil; cana, mala veya ibadetin devamlılığına ağır zarar verecek olağanüstü meşakkattir.',
    exceptions: [
      'İbadetlerin tabiatında bulunan normal zorluklar (sıcak günde oruç tutmak veya sabah namazına kalkmak) ruhsat sebebi değildir.',
      'Başkasının canına veya temel haklarına tecavüzü meşrulaştıran bir kolaylık söz konusu olamaz.',
    ],
    applications: [
      {
        context: 'Sefer ve Hastalık Ruhsatları',
        detail:
          'Yolculukta namazların kısaltılması, hastalık hâlinde oturarak veya ima ile namaz kılınması ve teyemmüm ruhsatı.',
      },
      {
        context: 'Finansal Kolaylık',
        detail:
          'Ödeme güçlüğüne düşen borçluya (mü’sir) mühlet verilmesi ve selem/istisnâ’ akitlerine cevaz tanınması.',
      },
    ],
    relatedMeseleIds: ['seferilik-ve-kasr', 'cuma-namazi-sartlari', 'zekatta-temlik-sarti'],
  },
  {
    id: 'kaide-18',
    articleNumber: 18,
    isGrandMaxim: false,
    cluster: 'Meşakkat ve Teysîr',
    arabicText: 'الأمر إذا ضاق اتسع',
    turkishText: 'Bir iş dîk oldukta müttesi’ olur.',
    modernMeaning:
      'Bir meselede şartlar daralıp uygulanabilirlik zorlaştığında hukukî çerçeve genişletilir; darlık ortadan kalktığında ise aslî kurala dönülür.',
    commentary:
      'İmam Şâfiî’ye nispet edilen bu meşhur vecize, 17. maddenin dinamik tamamlamasıdır. Hukukî çözümler sabit şartlarda katı görünse de toplumsal veya bireysel sıkışma (dîk) hâlinde esneklik kazanır.',
    exceptions: [
      'Sıkışma ve özür ortadan kalktığında genişletilmiş ruhsat da sona erer (İzâ ittesea’l-emru dâka).',
    ],
    applications: [
      {
        context: 'Kayıp / Belge Eksikliği',
        detail:
          'Olağanüstü âfet dönemlerinde ispat vasıtalarının esnetilmesi ve taksitli ödeme kolaylıklarının tanınması.',
      },
    ],
    relatedMeseleIds: ['seferilik-ve-kasr', 'zaruret-ve-tibbi-mudahale'],
  },
  {
    id: 'kaide-19',
    articleNumber: 19,
    isGrandMaxim: true,
    cluster: 'Zararın İzalesi',
    arabicText: 'لا ضرر ولا ضرار',
    turkishText: 'Zarar ve mukâbele bi’z-zarar yoktur.',
    modernMeaning:
      'Başkasına zarar vermek de, uğranılan bir zarara yeni bir zararla karşılık vermek de hukuken yasaktır.',
    commentary:
      'Kavâid-i Hamse’nin dördüncüsü olan "Zarar izâle olunur" (md. 20) ilkesinin nebevî kaynağıdır. Bireysel hak kullanımının dahi komşuya veya topluma zarar veremeyeceğini (hakkın kötüye kullanılması yasağı) tesis eder.',
    exceptions: [
      'Meşru yargı kararlarıyla uygulanan haklı tazminat veya cezai müeyyideler haksız zarar sayılmaz.',
    ],
    applications: [
      {
        context: 'Komşuluk ve Çevre Hukuku',
        detail:
          'Kendi mülkü üzerinde olsa dahi komşusunun duvarına zarar verecek veya ağır kirlilik/gürültü doğuracak faaliyetin men edilmesi.',
      },
      {
        context: 'Ayıp Muhayyerliği',
        detail:
          'Kusurlu çıkan bir malı alıcının iade edebilmesi veya bedel indirimi talep edebilmesi.',
      },
    ],
    relatedMeseleIds: ['nikahta-velinin-izni', 'dijital-varliklar-ve-mal-kavrami', 'vadeli-satis-fiyat-farki'],
  },
  {
    id: 'kaide-20',
    articleNumber: 20,
    isGrandMaxim: true,
    cluster: 'Zararın İzalesi',
    arabicText: 'الضرر يزال',
    turkishText: 'Zarar izâle olunur.',
    modernMeaning:
      'Meydana gelen maddî veya hukukî zarar mutlaka telafi edilir veya ortadan kaldırılır.',
    commentary:
      'İslam haksız fiil (tazminat), şuf’a (önalım), hacir (kısıtlama) ve ayıp sebebiyle fesih hükümlerinin tamamı bu temel ilkeye dayanır. Amaç, mağduriyeti aynen tazmin veya misliyle telafi yoluyla gidermektir.',
    exceptions: [
      'Bir zararı gidermek için ona denk veya ondan daha büyük yeni bir zarar ihdas edilemez (md. 25).',
    ],
    applications: [
      {
        context: 'Fikrî Mülkiyet İhlali',
        detail:
          'Başkasının yazılımını veya eserini izinsiz çoğaltarak maddî zarara yol açan kişinin oluşan zararı tazmin etmesi.',
      },
    ],
    relatedMeseleIds: ['dijital-varliklar-ve-mal-kavrami', 'zaruret-ve-tibbi-mudahale'],
  },
  {
    id: 'kaide-21',
    articleNumber: 21,
    isGrandMaxim: false,
    cluster: 'Zararın İzalesi',
    arabicText: 'الضرورات تبيح المحظورات',
    turkishText: 'Zaruretler memnu olan şeyleri mübah kılar.',
    modernMeaning:
      'Hayatın, uzvun veya temel bir hakkın tehlikeye girdiği kaçınılmaz hâllerde, normalde yasak olan fiillere geçici olarak izin verilir.',
    commentary:
      'Fıkıhta zaruret, kişinin helâk olma veya ağır bir zarara uğrama sınırına gelmesi hâlidir. Bu kaide mutlaka 22. madde ile ("Zaruretler kendi miktarlarınca takdir olunur") birlikte okunur; zira zaruret sınırı aşılırsa yasak geri döner.',
    exceptions: [
      'Kendi canını kurtarmak için dahi olsa masum bir başkasının canına kıymak hiçbir zaruretle mubah olmaz.',
    ],
    applications: [
      {
        context: 'Acil Tıbbî Müdahale',
        detail:
          'Helâl alternatifi bulunmayan hayat kurtarıcı ilaçların veya cerrahi müdahalelerin uygulanması.',
      },
    ],
    relatedMeseleIds: ['zaruret-ve-tibbi-mudahale'],
  },
  {
    id: 'kaide-22',
    articleNumber: 22,
    isGrandMaxim: false,
    cluster: 'Zararın İzalesi',
    arabicText: 'الضرورات تقدر بقدرها',
    turkishText: 'Zaruretler kendi miktarlarınca takdir olunur.',
    modernMeaning:
      'Zaruret sebebiyle tanınan istisna, yalnızca tehlikeyi savuşturacak asgarî ölçü ve süreyle sınırlıdır.',
    commentary:
      'Hukukta ölçülülük (tenâsüp / orantılılık) ilkesinin en özlü ifadesidir. İstisnaî yetkilerin kalıcı kurala dönüşmesini veya gereğinden fazla kullanılmasını engeller.',
    exceptions: [
      'Zaruret sebebi tamamen ortadan kalktığında o sebebe bağlı geçici ruhsat da derhal sona erer (md. 23).',
    ],
    applications: [
      {
        context: 'Tıbbî Mahremiyet ve İlaç Dozu',
        detail:
          'Tıbbî muayenede yalnızca tedavi için gerekli olan bölgeye müdahale edilmesi; zarurî ilaçların tedavi süresiyle sınırlı tutulması.',
      },
    ],
    relatedMeseleIds: ['zaruret-ve-tibbi-mudahale'],
  },
  {
    id: 'kaide-23',
    articleNumber: 23,
    isGrandMaxim: false,
    cluster: 'Zararın İzalesi',
    arabicText: 'ما جاز لعذر بطل بزواله',
    turkishText: 'Bir özür için caiz olan şey ol özrün zevâliyle bâtıl olur.',
    modernMeaning:
      'Geçici bir mazeret veya zorunluluk sebebiyle tanınan izin, o mazeret ortadan kalktığında kendiliğinden sona erer.',
    commentary:
      'Ruhsatların kalıcı hâle getirilmesini engelleyen zamansal sınırlama kaidesidir. Teyemmümün su bulununca, hastalık ruhsatının şifa bulununca bitmesi bu kaideye dayanır.',
    exceptions: [
      'Özür devam ederken tamamlanmış ve hukukî sonucu kesinleşmiş önceki işlemler geriye dönük geçersiz olmaz.',
    ],
    applications: [
      {
        context: 'Teyemmüm ve Hastalık',
        detail:
          'Su bulamadığı için teyemmüm alan kimse namaza başlamadan önce suya kavuşursa teyemmümü geçersiz olur.',
      },
    ],
    relatedMeseleIds: ['zaruret-ve-tibbi-mudahale'],
  },
  {
    id: 'kaide-24',
    articleNumber: 24,
    isGrandMaxim: false,
    cluster: 'Zararın İzalesi',
    arabicText: 'إذا زال المانع عاد الممنوع',
    turkishText: 'Mâni’ zâil oldukta memnu avdet eder.',
    modernMeaning:
      'Bir hakkın veya işlemin önündeki geçici hukukî engel kalktığında, engellenmiş olan hak yeniden geçerlilik kazanır.',
    commentary:
      'Özellikle satım, ayıp muhayyerliği ve miras/velâyet engellerinde işler. Geçici bir mâni sebebiyle askıya alınan hak tamamen ölmez; mâni kalkınca geri döner.',
    exceptions: [
      'Hak sahibinin hakkından kesin olarak feragat (iskat) etmesi hâlinde 51. madde gereği sâkıt olan hak geri dönmez.',
    ],
    applications: [
      {
        context: 'Ayıplı Malın İadesi',
        detail:
          'Alıcı satın aldığı malı kusurlu bulup iade etmek isterken yeni bir geçici kusur engeli çıksa, bu geçici engel giderildiğinde iade hakkı geri döner.',
      },
    ],
    relatedMeseleIds: [],
  },
  {
    id: 'kaide-25',
    articleNumber: 25,
    isGrandMaxim: false,
    cluster: 'Zararın İzalesi',
    arabicText: 'الضرر لا يزال بمثله',
    turkishText: 'Bir zarar kendi misliyle izâle olunamaz.',
    modernMeaning:
      'Kişi kendi uğradığı veya uğrayacağı bir zararı, başkasına aynı ağırlıkta başka bir zarar vererek gideremez.',
    commentary:
      'Yirminci maddedeki "Zarar izâle olunur" ilkesinin adalet sınırıdır. Mağduriyetin bir başkasının sırtına yıkılması zararı yok etmez, yalnızca yerini değiştirir.',
    exceptions: [
      'Eşit zarar değil, çok daha büyük bir zararı önlemek için açıkça daha hafif bir zarar göze alınabilir (md. 27).',
    ],
    applications: [
      {
        context: 'Açlık ve Mülkiyet Sınırı',
        detail:
          'Açlıktan ölmek üzere olan kişi, kendisi gibi ölüm tehlikesindeki başka bir muhtacın tek lokma yiyeceğini zorla alamaz.',
      },
    ],
    relatedMeseleIds: [],
  },
  {
    id: 'kaide-26',
    articleNumber: 26,
    isGrandMaxim: false,
    cluster: 'Zararın İzalesi',
    arabicText: 'يتحمل الضرر الخاص لدفع ضرر عام',
    turkishText: 'Zarar-ı âmmı def’ için zarar-ı hâs ihtiyar olunur.',
    modernMeaning:
      'Toplumun geneline yönelecek büyük bir zararı önlemek amacıyla sınırlı ve bireysel bir zarar göze alınabilir.',
    commentary:
      'Kamu yararı ile bireysel hak çatıştığında kamusal güvenliğe öncelik tanıyan temel idare hukuku kaidesidir. Bireyin uğradığı maddî kayıp ise adalet gereği kamu tarafından tazmin edilir.',
    exceptions: [
      'Genel zararı önlemek için bireye gereksiz ve orantısız zarar verilemez; tazmin hakkı saklı tutulur.',
    ],
    applications: [
      {
        context: 'Ehliyetsiz Hekim ve Gıda Denetimi',
        detail:
          'Halk sağlığını tehdit eden ehliyetsiz hekimin veya bozuk ürün satan işletmenin faaliyetten men edilmesi.',
      },
    ],
    relatedMeseleIds: [],
  },
  {
    id: 'kaide-27',
    articleNumber: 27,
    isGrandMaxim: false,
    cluster: 'Zararın İzalesi',
    arabicText: 'الضرر الأشد يزال بالضرر الأخف',
    turkishText: 'Zarar-ı eşedd, zarar-ı ehaff ile izâle olunur.',
    modernMeaning:
      'İki zarar arasında seçim yapmak zorunlu olduğunda, daha ağır olan zararı önlemek için daha hafif olan zarar göze alınır.',
    commentary:
      'Çatışan hukukî menfaatler arasında denge kurma (tercih) kuralıdır. Modern hukukta "menfaatler dengesi" ve "ehven-i şer" prensibi olarak bilinir.',
    exceptions: [
      'Eşit derecedeki bir zarar, başka bir kişiye aynı ağırlıkta zarar verilerek giderilemez.',
    ],
    applications: [
      {
        context: 'Kamulaştırma ve Yangın Müdahalesi',
        detail:
          'Bütün mahalleye yayılacak bir yangını durdurmak için aradaki bir yapının yıkılması (sonrasında tazmin edilmek üzere); hayati risk taşıyan hastaya acil organ nakli.',
      },
    ],
    relatedMeseleIds: ['zaruret-ve-tibbi-mudahale'],
  },
  {
    id: 'kaide-28',
    articleNumber: 28,
    isGrandMaxim: false,
    cluster: 'Zararın İzalesi',
    arabicText: 'إذا تعارض مفسدتان روعي أعظمهما ضررا بارتكاب أخفهما',
    turkishText: 'İki fesat teâruz ettikte ehaffi irtikâb ile a’zamının çaresine bakılır.',
    modernMeaning:
      'İki kötülük veya zararlı durum aynı anda karşılaşıp birinden kaçınmak imkânsız hâle gelirse, büyük olanı önlemek için hafif olanı seçilir.',
    commentary:
      'Yirmi yedinci maddenin kaçınılmaz çatışma (teâruz) durumlarına tatbikidir. Hukukî ve tıbbî krizlerde karar vericiye makul tercih ölçütü sunar.',
    exceptions: [
      'Her iki mefsedetten de kaçınma imkânı varsa hafif olanı dahi işlemek caiz olmaz.',
    ],
    applications: [
      {
        context: 'Tıbbî Kriz Kararı',
        detail:
          'Kangren olmuş bir uzvun kesilmemesi hastanın ölümüne yol açacaksa, canı kurtarmak için uzvun alınması tercih edilir.',
      },
    ],
    relatedMeseleIds: ['zaruret-ve-tibbi-mudahale'],
  },
  {
    id: 'kaide-29',
    articleNumber: 29,
    isGrandMaxim: false,
    cluster: 'Zararın İzalesi',
    arabicText: 'يختار أهون الشرين',
    turkishText: 'Ehven-i şerreyn ihtiyar olunur.',
    modernMeaning:
      'Kaçınılmaz iki olumsuz seçenekten yalnızca biri seçilmek zorundaysa, zararı daha az olan (ehven-i şer) tercih edilir.',
    commentary:
      'Mecelle’nin 27 ve 28. maddelerinin veciz özetidir. Siyaset, ekonomi, tıp ve kişisel zorunluluk anlarında pratik hukuk mantığının pusulasıdır.',
    exceptions: [
      'Helâl ve zararsız üçüncü bir çıkış yolu varken "ehven-i şer" gerekçesine başvurulamaz.',
    ],
    applications: [
      {
        context: 'Sözleşme Feshi ve Tazmin',
        detail:
          'İflas tehlikesindeki bir işletmenin tamamen batması yerine alacaklıların uzlaşarak kısmi vade tanıması.',
      },
    ],
    relatedMeseleIds: [],
  },
  {
    id: 'kaide-30',
    articleNumber: 30,
    isGrandMaxim: false,
    cluster: 'Zararın İzalesi',
    arabicText: 'درء المفاسد أولى من جلب المنافع',
    turkishText: 'Def’-i mefâsid celb-i menâfi’den evlâdır.',
    modernMeaning:
      'Zarar ve kötülükleri önlemek, yeni fayda ve kazanç elde etmekten daha önceliklidir.',
    commentary:
      'Sedd-i zerâi’ ve önleyici hukuk düşüncesinin temel taşıdır. Bir işlemde elde edilecek fayda ile doğacak zarar eşit veya zarar ağır basıyorsa, zararı önlemek esas alınır.',
    exceptions: [
      'Çok küçük ve ihmal edilebilir bir sakınca yüzünden büyük ve kesin bir toplumsal fayda (maslahat-ı râciha) terk edilmez.',
    ],
    applications: [
      {
        context: 'Finansal ve Çevresel Denetim',
        detail:
          'Yüksek kâr vadeden ancak piyasayı manipüle eden veya çevreyi zehirleyen bir girişimin engellenmesi.',
      },
    ],
    relatedMeseleIds: ['dijital-varliklar-ve-mal-kavrami'],
  },
  {
    id: 'kaide-31',
    articleNumber: 31,
    isGrandMaxim: false,
    cluster: 'Zararın İzalesi',
    arabicText: 'الضرر يدفع بقدر الإمكان',
    turkishText: 'Zarar bi-kaderi’l-imkân def’ olunur.',
    modernMeaning:
      'Bir zararın tamamını önlemek mümkün olmasa dahi, imkân ölçüsünde azaltılması ve kısmen giderilmesi gerekir.',
    commentary:
      'Önleyici tedbir ve zarar azaltma (risk mitigasyonu) ilkesidir. Zarar meydana gelmeden önce tedbir almayı, meydana geldikten sonra da en aza indirmeyi emreder.',
    exceptions: [
      'Zararı önleme tedbiri, önlenmek istenen zarardan daha ağır bir sonuç doğurmamalıdır.',
    ],
    applications: [
      {
        context: 'Şuf’a (Önalım) ve Veri Güvenliği',
        detail:
          'Hisseli mülkiyette ortaklar arası muhtemel anlaşmazlığı önlemek için şuf’a hakkının tanınması; siber güvenlikte önleyici şifreleme.',
      },
    ],
    relatedMeseleIds: [],
  },
  {
    id: 'kaide-32',
    articleNumber: 32,
    isGrandMaxim: false,
    cluster: 'Meşakkat ve Teysîr',
    arabicText: 'الحاجة تنزل منزلة الضرورة عامة كانت أو خاصة',
    turkishText: 'Hâcet, umûmî olsun husûsî olsun zaruret menzilesine tenzil olunur.',
    modernMeaning:
      'Toplumun veya belirli bir meslek kesiminin işleyişini ciddi sıkıntıya sokan yaygın ihtiyaçlar (hâcet), istisnaî sözleşmelere cevaz verme bakımından zaruret hükmünde değerlendirilir.',
    commentary:
      'Zaruret can tehlikesi iken, hâcet toplumun iktisadî ve sosyal hayatını felç edecek düzeydeki sıkıntıdır. Kira (icâre), selem, istisnâ’ ve bey’ bi’l-vefâ gibi klasik kıyas dışı sözleşmelerin meşruiyet dayanağı bu kaidedir.',
    exceptions: [
      'Hâcet, kesin haramları (örneğin ribâyı) mubah kılmaz; yalnızca kıyas kurallarına esneklik getiren sözleşme kalıplarına izin verir.',
    ],
    applications: [
      {
        context: 'Siparişle İmalat ve Tarım Finansmanı',
        detail:
          'İstisnâ’ ve selem sözleşmelerinin toplumun yaygın üretim ihtiyacını karşılamak üzere meşru kılınması.',
      },
    ],
    relatedMeseleIds: ['bey-bil-vefa', 'istisna-akdi', 'selem-akdi-ve-standart-urun'],
  },
  {
    id: 'kaide-33',
    articleNumber: 33,
    isGrandMaxim: false,
    cluster: 'Meşakkat ve Teysîr',
    arabicText: 'الاضطرار لا يبطل حق الغير',
    turkishText: 'Iztırar gayrın hakkını ibtal etmez.',
    modernMeaning:
      'Zorunluluk hâli (ıztırar) fiilin günahını ve cezaî sorumluluğunu kaldırsa bile, başkasının malına verilen zararın tazmin yükümlülüğünü ortadan kaldırmaz.',
    commentary:
      'İslam borçlar hukukunun hakkaniyet dengesini gösterir. Açlıktan ölmemek için başkasının yiyeceğini yiyen kişi günahkâr ve hırsız sayılmaz; ancak sonradan imkân bulduğunda bedelini öder.',
    exceptions: [
      'Mal sahibinin kendi rızasıyla helâlleşmesi veya bedelden feragat etmesi hâlinde tazmin düşer.',
    ],
    applications: [
      {
        context: 'Acil Durumda Başkasının Malını Kullanma',
        detail:
          'Yangın söndürmek veya hastayı yetiştirmek için başkasının malına zorunlu olarak zarar verilmesi hâlinde ceza verilmez ama maddî bedel tazmin edilir.',
      },
    ],
    relatedMeseleIds: ['zaruret-ve-tibbi-mudahale'],
  },
  {
    id: 'kaide-34',
    articleNumber: 34,
    isGrandMaxim: false,
    cluster: 'Zararın İzalesi',
    arabicText: 'ما حرم أخذه حرم إعطاؤه',
    turkishText: 'Alınması memnu olan şeyin verilmesi dahi memnu olur.',
    modernMeaning:
      'Hukuken ve dinen alınması yasak olan bir menfaati veya bedeli karşı tarafa vermek de aynı şekilde yasaktır.',
    commentary:
      'Gayrimeşru işlemlere (rüşvet, faiz, kumar kazancı gibi) ortak olmayı engelleyen ahlâkî-hukukî simetri ilkesidir.',
    exceptions: [
      'Kişinin kendi meşru hakkını veya canını açık bir zulümden kurtarmak için başka çaresi kalmadığında zaruret ölçüsünde ödeme yapması (verene değil alana haram olması) istisna edilir.',
    ],
    applications: [
      {
        context: 'Rüşvet ve Faiz İşlemleri',
        detail:
          'Haksız menfaat sağlamak üzere rüşvet almak gibi vermek de, faiz almak gibi faizli sözleşmeye bilerek girmek de yasaktır.',
      },
    ],
    relatedMeseleIds: [],
  },
  {
    id: 'kaide-35',
    articleNumber: 35,
    isGrandMaxim: false,
    cluster: 'Zararın İzalesi',
    arabicText: 'ما حرم فعله حرم طلبه',
    turkishText: 'İşlenmesi memnu olan şeyin istenmesi dahi memnu olur.',
    modernMeaning:
      'Bizzat yapılması haram ve hukuka aykırı olan bir fiilin başkasından talep edilmesi, azmettirilmesi veya vekâletle yaptırılması da yasaktır.',
    commentary:
      'Hukukî sorumluluktan kaçmak için suçu veya haramı üçüncü bir kişi eliyle işletme yolunu kapatır.',
    exceptions: [
      'Meşru hukukî savunma veya yargı denetimi kapsamında bir hakkın tespitine yönelik talepler bu kapsama girmez.',
    ],
    applications: [
      {
        context: 'Yalancı Şahitlik ve Haksız Fiil Azmettirmesi',
        detail:
          'Yalan yere yemin etmek veya yalancı şahitlik yapmak gibi, başkasını buna yönlendirmek de haramdır.',
      },
    ],
    relatedMeseleIds: [],
  },
  {
    id: 'kaide-36',
    articleNumber: 36,
    isGrandMaxim: true,
    cluster: 'Örf ve Âdet',
    arabicText: 'العادة محكمة',
    turkishText: 'Âdet muhakkemdir.',
    modernMeaning:
      'Şer’î bir hükme aykırı olmayan yerleşik örf ve âdet, ihtilafların çözümünde hakem kılınır.',
    commentary:
      'Kavâid-i Hamse’nin beşincisidir. Şer’î nassın sınırını açıkça belirlemediği ticari teamüller, sözleşme ekleri, teslim biçimleri ve sosyal alışkanlıklarda toplumun yerleşik uygulaması hukuk kuralı gibi işler.',
    exceptions: [
      'Açık bir Kur’an veya Sünnet hükmüne aykırı olan yerleşik alışkanlıklar (fâsid örf) hiçbir zaman hukukî geçerlilik kazanamaz.',
    ],
    applications: [
      {
        context: 'Ticari Teamüller',
        detail:
          'Sözleşmede ayrıntılı yazılmasa bile bir ürünün tesliminde ambalaj ve standart aksesuarların satıcıya ait olması.',
      },
    ],
    relatedMeseleIds: ['orf-ve-hukumlerin-degismesi', 'istisna-akdi', 'dijital-varliklar-ve-mal-kavrami'],
  },
  {
    id: 'kaide-37',
    articleNumber: 37,
    isGrandMaxim: false,
    cluster: 'Örf ve Âdet',
    arabicText: 'استعمال الناس حجة يجب العمل بها',
    turkishText: 'Nâsın isti’mâli bir hüccettir ki anınla amel vâcip olur.',
    modernMeaning:
      'Toplumun yaygın ve meşru biçimde uyguladığı yerleşik teamül, yargıda ve akit yorumunda bağlayıcı bir delildir.',
    commentary:
      'Otuz altıncı maddenin ispat ve uygulama gücünü vurgular. Özellikle belirli bir belde veya meslek kolunda oturmuş teamüller, hâkimin kararında dikkate alması gereken hukukî delil sayılır.',
    exceptions: [
      'Nassla çatışan veya yalnızca dar bir grubun keyfî alışkanlığı olan uygulamalar hüccet olmaz.',
    ],
    applications: [
      {
        context: 'Meslekî Teamül',
        detail:
          'Esnaf ve ticaret çevrelerinde ödeme vadeleri ve teslim usullerinde herkesçe uygulanan meşru yöntemlerin geçerli sayılması.',
      },
    ],
    relatedMeseleIds: ['orf-ve-hukumlerin-degismesi'],
  },
  {
    id: 'kaide-38',
    articleNumber: 38,
    isGrandMaxim: false,
    cluster: 'Örf ve Âdet',
    arabicText: 'الممتنع عادة كالممتنع حقيقة',
    turkishText: 'Âdeten mümteni’ olan şey hakîkaten mümteni’ gibidir.',
    modernMeaning:
      'Hayatın olağan akışına ve yerleşik tecrübeye göre gerçekleşmesi imkânsız görülen bir iddia, fiilen imkânsız gibi reddedilir.',
    commentary:
      'Yargılamada akla ve tecrübeye aykırı gerçek dışı iddiaları eleyen mantık kaidesidir.',
    exceptions: [
      'Olağan dışı bir olayın kesin ve tartışmasız bilimsel/maddî delillerle ispatlanması hâlinde hakikat esas alınır.',
    ],
    applications: [
      {
        context: 'Gerçek Dışı Alacak İddiaları',
        detail:
          'Hiçbir maddî imkânı olmayan bir kimsenin, hayatın olağan akışına tamamen aykırı devasa bir nakit alacağı belgesiz iddia etmesinin reddi.',
      },
    ],
    relatedMeseleIds: [],
  },
  {
    id: 'kaide-39',
    articleNumber: 39,
    isGrandMaxim: false,
    cluster: 'Örf ve Âdet',
    arabicText: 'لا ينكر تغير الأحكام بتغير الأزمان',
    turkishText: 'Ezmânın teğayyürü ile ahkâmın teğayyürü inkâr olunamaz.',
    modernMeaning:
      'Zamanın ve toplumsal şartların değişmesiyle, örf ve maslahata dayanan içtihadî hükümlerin de değişmesi tabiidir.',
    commentary:
      'Mecelle şarihleri bu maddenin, nassla sabit ibadet ve itikat esaslarını değil; örfe ve maslahata bina edilmiş hukukî içtihatları kapsadığını önemle vurgular. Eskiden tek oda görmekle evin tamamını görmüş sayılan muhayyerlik kuralının, modern çok farklı planlı yapılarda her odanın görülmesi şeklinde değişmesi klasik örnektir.',
    exceptions: [
      'İbadetlerin asılları, helâl-haram sınırları ve kesin nasslarla belirlenmiş hükümler zamanla değişmez.',
    ],
    applications: [
      {
        context: 'Modern Ticaret ve İspat',
        detail:
          'Sadece şahitlerin şifahî beyanıyla yetinilen dönemden, yazılı belge ve dijital kayıtların esas alındığı yargılama usulüne geçiş.',
      },
    ],
    relatedMeseleIds: ['orf-ve-hukumlerin-degismesi'],
  },
  {
    id: 'kaide-40',
    articleNumber: 40,
    isGrandMaxim: false,
    cluster: 'Örf ve Âdet',
    arabicText: 'الحقيقة تترك بدلالة العادة',
    turkishText: 'Âdetin delâletiyle mânâ-yı hakîkî terk olunur.',
    modernMeaning:
      'Bir sözün sözlükteki gerçek anlamı yerine toplumun dilinde yerleşmiş örfî bir anlam kullanılıyorsa, hukukî yorumda örfî anlam esas alınır.',
    commentary:
      'On ikinci maddenin ("kelâmda asl olan hakikattir") istisnasıdır. İnsanların günlük ticaret ve konuşmalarında kullandıkları canlı anlamı korur.',
    exceptions: [
      'Konuşan kişi açıkça sözlük anlamını kastettiğini belirtmişse 13. madde gereği açık beyan öne geçer.',
    ],
    applications: [
      {
        context: 'Yemin ve Sözleşme İfadeleri',
        detail:
          'Bir yörede "et" denildiğinde örfen balık kastedilmiyorsa, "et yemeyeceğim" diye yemin eden kişinin balık yemesi yeminini bozmaz.',
      },
    ],
    relatedMeseleIds: ['orf-ve-hukumlerin-degismesi'],
  },
  {
    id: 'kaide-41',
    articleNumber: 41,
    isGrandMaxim: false,
    cluster: 'Örf ve Âdet',
    arabicText: 'إنما تعتبر العادة إذا اطردت أو غلبت',
    turkishText: 'Âdet ancak muttarid yahut galip oldukta muteber olur.',
    modernMeaning:
      'Bir örf ve âdetin hukuken geçerli sayılabilmesi için kesintisiz (muttarid) yahut toplumun ezici çoğunluğunda yaygın (galip) olması şarttır.',
    commentary:
      'Rastlantısal, geçici veya küçük bir çevreye mahsus uygulamaların bağlayıcı örf iddiasıyla başkalarına dayatılmasını engeller.',
    exceptions: [
      'Belirli bir meslek dalına özgü yaygın teamül (örf-i hâs), yalnızca o meslek mensupları arasında bağlayıcı olur.',
    ],
    applications: [
      {
        context: 'Para Birimi Yorumu',
        detail:
          'Bir ülkede birden fazla para birimi dolaşımda olsa bile, piyasada galip olan para birimi sözleşmede belirtilmediğinde esas alınır.',
      },
    ],
    relatedMeseleIds: ['orf-ve-hukumlerin-degismesi'],
  },
  {
    id: 'kaide-42',
    articleNumber: 42,
    isGrandMaxim: false,
    cluster: 'Örf ve Âdet',
    arabicText: 'العبرة للغالب الشائع لا للنادر',
    turkishText: 'İtibar galib-i şâyi’adır; nâdire değildir.',
    modernMeaning:
      'Hukukî hükümler ve genel değerlendirmeler istisnaî ve nadir olaylara değil, yaygın ve olağan durumlara göre kurulur.',
    commentary:
      'Kanun koyma ve içtihatta istikrarı sağlayan genel ölçüdür. Nadir ihtimaller yüzünden toplumun genelini ilgilendiren düzenlemeler bozulmaz.',
    exceptions: [
      'Nadir olan bir durumun belirli bir somut vakada gerçekleştiği kesin delille ispatlanırsa o vaka özelinde dikkate alınır.',
    ],
    applications: [
      {
        context: 'Bülûğ ve Rüşt Yaş Sınırları',
        detail:
          'Hukukî ehliyet ve ergenlik ölçüleri toplumun nadir uç örneklerine göre değil genel ortalamaya göre tayin edilir.',
      },
    ],
    relatedMeseleIds: [],
  },
  {
    id: 'kaide-43',
    articleNumber: 43,
    isGrandMaxim: false,
    cluster: 'Örf ve Âdet',
    arabicText: 'المعروف عرفا كالمشروط شرطا',
    turkishText: 'Örfen ma’rûf olan şey şart kılınmış gibidir.',
    modernMeaning:
      'Bir meslek veya ticaret alanında herkesçe bilinen yerleşik teamül, sözleşmeye açıkça yazılmasa bile tarafları bağlayan bir şart hükmündedir.',
    commentary:
      'Örf kaidesinin sözleşmeler hukukundaki doğrudan uygulamasıdır. Taraflar aksini açıkça kararlaştırmadıkları sürece, sektördeki yerleşik uygulama sözleşmenin zımnî (örtülü) maddesi sayılır.',
    exceptions: [
      'Taraflar sözleşmede örfün aksine açık bir madde koymuşlarsa açık irade beyanı önceliklidir.',
    ],
    applications: [
      {
        context: 'Kira ve Hizmet Sözleşmeleri',
        detail:
          'Bir ustanın veya yazılımcının teslim ettiği işte sektör standardı hata düzeltme desteğinin sözleşmede tek tek yazılmasa da kapsam dahilinde görülmesi.',
      },
    ],
    relatedMeseleIds: ['orf-ve-hukumlerin-degismesi', 'istisna-akdi'],
  },
  {
    id: 'kaide-44',
    articleNumber: 44,
    isGrandMaxim: false,
    cluster: 'Örf ve Âdet',
    arabicText: 'المعروف بين التجار كالمشروط بينهم',
    turkishText: 'Beyne’t-tüccâr ma’rûf olan şey beyinlerinde meşrut gibidir.',
    modernMeaning:
      'Tüccarlar ve sektör profesyonelleri arasında yerleşmiş ticari örf, aralarındaki sözleşmelerde yazılı bir şart gibi bağlayıcıdır.',
    commentary:
      'Kırk üçüncü maddenin ticaret hukukuna özel uygulamasıdır. Modern ticaret kanunlarındaki "ticarî örf ve âdet" kuralının klasik karşılığıdır.',
    exceptions: [
      'Tüccar olmayan tüketiciye, bilmediği dar bir meslekî teamül aleyhine olacak biçimde dayatılamaz.',
    ],
    applications: [
      {
        context: 'Toptan Ticaret ve Nakliye',
        detail:
          'Toptan mal alımlarında sevkiyat, sigorta veya vade teamüllerinin sözleşmede ayrıca zikredilmese de geçerli olması.',
      },
    ],
    relatedMeseleIds: ['orf-ve-hukumlerin-degismesi'],
  },
  {
    id: 'kaide-45',
    articleNumber: 45,
    isGrandMaxim: false,
    cluster: 'Örf ve Âdet',
    arabicText: 'التعيين بالعرف كالتعيين بالنص',
    turkishText: 'Örf ile tayin, nass ile tayin gibidir.',
    modernMeaning:
      'Sözleşmede tarafların açıkça belirtmediği bir sınır veya kullanım biçiminin örf tarafından belirlenmiş olması, sözleşmede açıkça yazılması gibidir.',
    commentary:
      'Kiralanan bir yerin kullanım amacı, ödünç (âriyet) alınan bir eşyanın kullanılma sınırı gibi hususlarda taraflar susmuşsa örf açık madde gibi hüküm doğurur.',
    exceptions: [
      'Tarafların sözleşmede açıkça farklı bir kullanım belirlemiş olması hâlinde açık hüküm geçerlidir.',
    ],
    applications: [
      {
        context: 'Kira Kullanım Amacı',
        detail:
          'Konut bölgesinde daire kiralayan kiracı, sözleşmede yazmasa da orayı örfe aykırı olarak gürültülü bir imalathaneye dönüştüremez.',
      },
    ],
    relatedMeseleIds: ['orf-ve-hukumlerin-degismesi'],
  },
  {
    id: 'kaide-46',
    articleNumber: 46,
    isGrandMaxim: false,
    cluster: 'Tasarruf ve Tâbiiyyet',
    arabicText: 'إذا تعارض المانع والمقتضي يقدم المانع',
    turkishText: 'Mâni’ ve muktezî teâruz ettikte mâni’ takdim olunur.',
    modernMeaning:
      'Bir işlemin yapılmasını gerektiren sebep (muktezî) ile onu yasaklayan engel (mâni’) çatıştığında, engelleyici kural öne alınır.',
    commentary:
      'İhtiyat ve hak koruma ilkesidir. Örneğin bir malın üzerinde hem mülkiyet hem de rehin hakkı bulunduğunda, rehin hakkı (mâni’) malikin satım tasarrufunu (muktezî) sınırlar.',
    exceptions: [
      'Mâni’ olan unsur hak sahibinin izniyle veya hukukî yollarla kaldırılırsa muktezî yeniden işler.',
    ],
    applications: [
      {
        context: 'Rehinli Malın Satışı',
        detail:
          'Borçlu rehin verdiği malın sahibi olsa da, alacaklının rehin hakkı (mâni’) sebebiyle izinsiz satış yapamaz.',
      },
    ],
    relatedMeseleIds: [],
  },
  {
    id: 'kaide-47',
    articleNumber: 47,
    isGrandMaxim: false,
    cluster: 'Tasarruf ve Tâbiiyyet',
    arabicText: 'التابع تابع',
    turkishText: 'Vücutta bir şeye tâbi’ olan hükümde dahi ona tâbi’ olur.',
    modernMeaning:
      'Maddî veya hukukî olarak bir asla bağlı bulunan eklenti ve fer’ler, o aslın tabi olduğu hukukî işleme kendiliğinden dâhil olur.',
    commentary:
      'Eşya hukukundaki "bütünleyici parça (mütemmim cüz)" ilkesinin özüdür. Bir evin satımında duvarları ve sabit kapıları, bir hayvanın satımında karnındaki yavrusu asla tabi olur.',
    exceptions: [
      'Asıldan ayrılabilen ve örfen eklenti sayılmayan bağımsız eşyalar (evdeki mobilya gibi) açıkça anılmadıkça satışa girmez.',
    ],
    applications: [
      {
        context: 'Gayrimenkul ve Yazılım Satışı',
        detail:
          'Bir arsa satıldığında üzerindeki kalıcı ağaçlar; bir cihaz satıldığında çalışması için ayrılmaz gömülü yazılımı satışa tabi olur.',
      },
    ],
    relatedMeseleIds: [],
  },
  {
    id: 'kaide-48',
    articleNumber: 48,
    isGrandMaxim: false,
    cluster: 'Tasarruf ve Tâbiiyyet',
    arabicText: 'التابع لا يفرد بالحكم',
    turkishText: 'Tâbi’ olan şeye ayrıca hüküm verilmez.',
    modernMeaning:
      'Asıldan ayrılması mümkün olmayan bağlı unsur, asıldan bağımsız olarak ayrı bir sözleşmeye veya hukukî işleme konu edilemez.',
    commentary:
      'Kırk yedinci maddenin doğrudan sonucudur. Bir yapının sabit kullanım hakkı veya bir canlının karnındaki cenin, asıldan ayrı tutularak tek başına satılamaz.',
    exceptions: [
      'Bağlı unsur asıldan fiilen ayrılıp müstakil bir mal hâline gelirse artık ayrı sözleşmeye konu olabilir.',
    ],
    applications: [
      {
        context: 'Ayrı Satılamayan Eklentiler',
        detail:
          'Bina mülkiyetinden bağımsız olarak yalnızca kapı kilidinin veya anne karnındaki yavrunun tek başına satım sözleşmesine konu edilememesi.',
      },
    ],
    relatedMeseleIds: [],
  },
  {
    id: 'kaide-49',
    articleNumber: 49,
    isGrandMaxim: false,
    cluster: 'Tasarruf ve Tâbiiyyet',
    arabicText: 'من ملك شيئا ملك ما هو من ضروراته',
    turkishText: 'Bir şeye mâlik olan kimse o şeyin zarûriyyâtından olan şeye dahi mâlik olur.',
    modernMeaning:
      'Bir malı edinen kişi, o maldan yararlanabilmek için zorunlu olan haklara ve erişim imkânlarına da sahip olur.',
    commentary:
      'Mülkiyetin işlevsiz kalmasını önler. Ev satın alan kişinin eve giden yoldan geçme hakkı veya kuyu alan kişinin suya erişim hakkı bu kaideyle güvence altındadır.',
    exceptions: [
      'Zorunlu olmayan lüks ek haklar ayrıca sözleşmeye yazılmadıkça bu kapsama girmez.',
    ],
    applications: [
      {
        context: 'Erişim ve Kullanım Hakları',
        detail:
          'Bir daire satın alındığında apartman merdiveni ve ortak girişten geçiş hakkının; bir dijital cihaz alındığında temel erişim anahtarının alıcıya geçmesi.',
      },
    ],
    relatedMeseleIds: [],
  },
  {
    id: 'kaide-50',
    articleNumber: 50,
    isGrandMaxim: false,
    cluster: 'Tasarruf ve Tâbiiyyet',
    arabicText: 'إذا سقط الأصل سقط الفرع',
    turkishText: 'Asıl sâkıt oldukta fer’ dahi sâkıt olur.',
    modernMeaning:
      'Asıl borç veya asıl hak sona erdiğinde, ona bağlı olarak kurulmuş fer’î haklar ve teminatlar da kendiliğinden düşer.',
    commentary:
      'Borçlar hukukunda fer’îlik ilkesidir. Asıl borç ödendiğinde veya alacaklı tarafından ibra edildiğinde, o borç için verilmiş kefalet ve rehin de sona erer.',
    exceptions: [
      '81. maddede işaret edildiği üzere, istisnaî olarak kefilin ikrarı gibi bazı durumlarda asıl ispatlanamasa da fer’î sorumluluk sürebilir.',
    ],
    applications: [
      {
        context: 'Borcun İbrası ve Kefalet',
        detail:
          'Alacaklı asıl borçluyu ibra ettiğinde (borcunu bağışladığında), kefilin de borç sorumluluğu kendiliğinden kalkar.',
      },
    ],
    relatedMeseleIds: [],
  },
];
