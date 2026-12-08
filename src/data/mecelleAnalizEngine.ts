import { FIQH_MESELELER } from './meseleler';
import { MECELLE_KAIDELERI, USUL_SOURCES } from './usulAndKaideler';
import type {
  FiqhDomain,
  FiqhMesele,
  KaideCluster,
  MadhhabId,
  MecelleKaide,
  UsulSource,
} from '../types/fiqh';

export type ExampleRelationKind = 'Doğrudan Atıf' | 'Mesele Atfı' | 'Usûlî Kesişim';

export interface KaideMeseleExample {
  mesele: FiqhMesele;
  relationKind: ExampleRelationKind;
  howMaximApplies: string;
  contemporarySnapshot: string;
  highlightMadhhab: MadhhabId;
  highlightRuling: string;
}

export interface ModernFieldCase {
  field: string;
  title: string;
  analysis: string;
  outcome: string;
}

export interface MecelleKaideAnaliz {
  kaide: MecelleKaide;
  legalRoleLabel: string;
  parentMaxim: MecelleKaide | null;
  siblingMaxims: MecelleKaide[];
  usulPrincipleTitle: string;
  usulPrincipleArabic: string;
  primaryUsulSource: UsulSource;
  secondaryUsulSources: UsulSource[];
  usulMechanism: string;
  textualAnchor: {
    source: string;
    quote: string;
  };
  maqasidAxes: string[];
  madhhabComparison: string;
  exemplifications: KaideMeseleExample[];
  modernFieldCases: ModernFieldCase[];
}

interface ClusterUsulBlueprint {
  parentArticle: number;
  legalRoleLabel: string;
  usulPrincipleTitle: string;
  usulPrincipleArabic: string;
  primaryUsulId: string;
  secondaryUsulIds: string[];
  usulMechanism: string;
  textualAnchor: {
    source: string;
    quote: string;
  };
  maqasidAxes: string[];
  madhhabComparison: string;
  semanticStems: string[];
  preferredDomains: FiqhDomain[];
  modernFieldCases: ModernFieldCase[];
}

interface ArticleOverride {
  usulPrincipleTitle?: string;
  usulPrincipleArabic?: string;
  primaryUsulId?: string;
  secondaryUsulIds?: string[];
  usulMechanism?: string;
  textualAnchor?: {
    source: string;
    quote: string;
  };
  maqasidAxes?: string[];
  madhhabComparison?: string;
  legalRoleLabel?: string;
  modernFieldCases?: ModernFieldCase[];
}

const USUL_BY_ID = new Map<string, UsulSource>(USUL_SOURCES.map((u) => [u.id, u]));
const KAIDE_BY_ARTICLE = new Map<number, MecelleKaide>(
  MECELLE_KAIDELERI.map((k) => [k.articleNumber, k]),
);

const CLUSTER_BLUEPRINTS: Record<KaideCluster, ClusterUsulBlueprint> = {
  'Mukaddime ve Tarif': {
    parentArticle: 1,
    legalRoleLabel: 'Kanunlaştırma Mukaddimesi ve Fıkıh Tanımı',
    usulPrincipleTitle: 'Amelî Ahkâmın Tafsîlî Delillerden İstinbatı',
    usulPrincipleArabic: 'استنباط الأحكام الشرعية العملية من أدلتها التفصيلية',
    primaryUsulId: 'kitap',
    secondaryUsulIds: ['sunnet', 'icma'],
    usulMechanism:
      'Usûl-i fıkıhta şer’î hükümlerin kaynağı Kitâb, Sünnet, İcmâ ve Kıyas iken; fürû-ı fıkıh bu delillerden elde edilen pratik (amelî) kuralları ibadet, aile, muamelat ve ceza sistematiğinde tasnif eder.',
    textualAnchor: {
      source: 'Tevbe 9/122 · Buhârî, İlim, 10',
      quote: '“Allah kime hayır dilerse onu dinde fakih (derin anlayış sahibi) kılar.”',
    },
    maqasidAxes: ['Hıfzü’d-Dîn', 'Adalet ve Hukuk Sistemi'],
    madhhabComparison:
      'Dört mezhep de fıkhın amelî-hukukî alanı kuşattığında hemfikirdir; Hanefî geleneği Ebû Hanîfe’nin "kişinin leh ve aleyhindeki hak ve ödevleri bilmesi" tarifinden hareketle hukukî hak-borç dengesini merkeze alır.',
    semanticStems: ['fıkıh', 'usûl', 'kanun', 'muamelat', 'teşri', 'delil', 'hüküm'],
    preferredDomains: ['Usûl & Metodoloji', 'Muamelat', 'Güncel Meseleler'],
    modernFieldCases: [
      {
        field: 'Modern Kanunlaştırma ve Kurul Fıkhı',
        title: 'İslam Borçlar Hukukunun Güncel Mevzuatla İlişkisi',
        analysis:
          'Mecelle’nin 1. maddesi fıkhı amelî-hukukî kurallar bütünü olarak tanımlayıp muamelatı bağımsız kanun maddeleri biçiminde tedvin etme metodunu kurmuştur.',
        outcome:
          'Çağdaş İslam finans standartları (AAOIFI) ve fıkıh akademileri, klasik fıkıh birikimini modern sözleşme ve ticaret hukukuna bu metodolojik ayrımla aktarmaktadır.',
      },
      {
        field: 'Hukuk ve Ahlâk Ayrımı',
        title: 'Kazâî Hüküm ile Diyânet Hükmünün Tefriki',
        analysis:
          'Fıkıh yalnızca vicdanî sorumluluğu (diyânet) değil, mahkeme önünde icra edilebilir dış hukuk düzenini (kazâ) de sistemleştirir.',
        outcome:
          'Sözleşme geçerliliği ile kul hakkı/helâllik boyutu birlikte değerlendirilerek kurumsal uyuşmazlıklarda öngörülebilir çözümler üretilir.',
      },
    ],
  },
  'Niyet ve Maksat': {
    parentArticle: 2,
    legalRoleLabel: 'Kavâid-i Hamse · Niyet ve İrade Ekseni',
    usulPrincipleTitle: 'Makâsıdü’l-Mükellefîn ve Niyetin Hükmü Tayini',
    usulPrincipleArabic: 'اعتبار النية ومقاصد المكلفين في التصرفات',
    primaryUsulId: 'sunnet',
    secondaryUsulIds: ['kitap', 'sedd-i-zerai'],
    usulMechanism:
      'Hukukî ve dinî fiillerin mahiyeti dış kalıptan önce failin irade yönelimine göre değerlendirilir; akitlerde lafız değil, tarafların kurduğu iktisadî ve hukukî maksat (meânî) esas alınır.',
    textualAnchor: {
      source: 'Buhârî, Bed’ü’l-Vahy, 1 · Müslim, İmâre, 155',
      quote: '“Ameller ancak niyetlere göredir; herkese ancak niyet ettiği şey vardır.”',
    },
    maqasidAxes: ['Hıfzü’d-Dîn', 'Hıfzü’l-Mâl'],
    madhhabComparison:
      'Hanefî, Mâlikî ve Hanbelîler akitlerde maksat ve mânayı öne çıkararak muvazaalı (hîleli) işlemleri gerçek niteliğine bağlar; Şâfiî mezhebi ise hukuk güvenliği adına zahirî lafız ve beyana daha fazla ağırlık tanır.',
    semanticStems: ['niyet', 'maksat', 'makâsıd', 'kasd', 'hile', 'sözleşme', 'akit', 'vefa', 'muvazaa'],
    preferredDomains: ['Muamelat', 'Aile Hukuku', 'İbadet'],
    modernFieldCases: [
      {
        field: 'Katılım Finansmanı ve Sözleşme Hukuku',
        title: 'Görünüşte Satım Olan Teminatlı Finansman Yapıları',
        analysis:
          'Sözleşmeye "satım" veya "hizmet bedeli" başlığı konulsa dahi gerçekte nakit karşılığı fazlalık hedefleniyorsa Mecelle md. 2–3 uyarınca hüküm dış etikete değil iktisadî maksada göre verilir.',
        outcome:
          'Katılım bankacılığı fetva kurulları, organize teverruk ve geri alım taahhütlü satışları şeklî isimlerinden ziyade gerçek mülkiyet devri ve risk taşıma maksadına göre denetler.',
      },
      {
        field: 'Dijital İşlemler ve Tüketici İradesi',
        title: 'Gizli Abonelik ve Yanıltıcı Sözleşme Başlıkları',
        analysis:
          'Kullanıcının "ücretsiz deneme" zannıyla onayladığı ancak fiilen bağlayıcı borç doğuran dijital formlarda gerçek rıza ve maksat belirleyicidir.',
        outcome:
          'Tarafların ortak iradesine uymayan sürpriz kayıtlar hükümsüz değerlendirilir ve sözleşme dürüstlük/maksat ekseninde yorumlanır.',
      },
    ],
  },
  'Yakîn ve Şek': {
    parentArticle: 4,
    legalRoleLabel: 'Kavâid-i Hamse · Hukuk Güvenliği ve İstishâb Ekseni',
    usulPrincipleTitle: 'İstishâb-ı Hâl ve Aslî Durumun Devamı',
    usulPrincipleArabic: 'استصحاب الحال وبقاء ما كان على ما كان',
    primaryUsulId: 'istishab',
    secondaryUsulIds: ['sunnet', 'kiyas'],
    usulMechanism:
      'İstishâb delili uyarınca, daha önce kesin bilgiyle (yakîn) sabit olmuş bir hak, statü veya borçsuzluk (berâet-i zimmet) hâli, aksini ispatlayan eşit kuvvette bir delil gelmedikçe geçerliliğini korur.',
    textualAnchor: {
      source: 'Yûnus 10/36 · Müslim, Hayız, 98',
      quote: '“Şüphesiz zan, hakikatten hiçbir şeyin yerini tutmaz.” · “Ses işitmedikçe veya koku duymadıkça namazdan ayrılmasın.”',
    },
    maqasidAxes: ['Adalet ve Hukuk Güvenliği', 'Hıfzü’l-Mâl'],
    madhhabComparison:
      'Şâfiî, Mâlikî ve Hanbelîler istishâbı hem mevcut hakkı savunmada hem yeni hak kazanımında geniş ölçüde işletirken; Hanefîler istishâbı esasen mevcut durumu koruyan savunma delili (hüccet-i dâfia) olarak sınırlar.',
    semanticStems: ['yakîn', 'şek', 'şüphe', 'istishâb', 'istishab', 'berâet', 'vesvese', 'ibaha', 'asıl', 'karine'],
    preferredDomains: ['İbadet', 'Usûl & Metodoloji', 'Muamelat'],
    modernFieldCases: [
      {
        field: 'Ceza ve Borçlar Hukuku',
        title: 'Masumiyet Karinesi ve İspat Edilmemiş Borç İddiaları',
        analysis:
          'Mecelle md. 4 ve md. 8 (Berâet-i zimmet asıldır) uyarınca hiç kimse kesin delil bulunmaksızın borçlu veya suçlu ilan edilemez.',
        outcome:
          'Bankacılık mutabakat uyuşmazlıklarında ve dijital ödeme itirazlarında, kesin kayıt sunulmadıkça tüketicinin ilave borç altında olmadığı asıl kabul edilir.',
      },
      {
        field: 'Yeni Teknolojiler ve Gıda/Ürün Değerlendirmesi',
        title: 'Helâl Gıda ve Dijital Araçlarda Eşyada İbaha Karinesi',
        analysis:
          'Haramlığına dair kesin bir nass veya tespit edilmiş zarar bulunmayan yeni teknolojik araçlar ve işlemler, aslî serbestlik (istishâbü’l-ibâha) çerçevesinde değerlendirilir.',
        outcome:
          'Sırf vehim ve kesinleşmemiş şüpheyle meşru ticari veya tıbbî araçlar yasaklanmaz; yasaklama için somut şer’î veya fennî delil aranır.',
      },
    ],
  },
  'Meşakkat ve Teysîr': {
    parentArticle: 17,
    legalRoleLabel: 'Kavâid-i Hamse · Ruhsat ve Kolaylaştırma Ekseni',
    usulPrincipleTitle: 'Ref’-i Harac (Güçlüğün Kaldırılması) ve İstihsan',
    usulPrincipleArabic: 'رفع الحرج والتيسير والاستحسان بالضرورة والحاجة',
    primaryUsulId: 'istihsan',
    secondaryUsulIds: ['kitap', 'mesalih-i-mursele'],
    usulMechanism:
      'Şâri’in mükelleflere güçlerini aşan yük yüklememe (ref’-i harac) esası gereği, olağanüstü zorluk (meşakkat) veya yaygın ihtiyaç (hâcet) doğduğunda genel azîmet kuralından ruhsat ve istihsana geçilir.',
    textualAnchor: {
      source: 'Bakara 2/185 · Hac 22/78',
      quote: '“Allah sizin için kolaylık diler, zorluk dilemez.” · “Dinde üzerinize hiçbir güçlük yüklemedi.”',
    },
    maqasidAxes: ['Hıfzü’n-Nefs', 'Hıfzü’d-Dîn'],
    madhhabComparison:
      'Dört mezhep de meşakkatin ruhsat sebebi olduğunda ittifak eder; Hanefîler umumî ihtiyacı (hâcet) istihsan yoluyla kurallaştırırken, Mâlikîler maslahat ve teysîr dengesini, Şâfiî ve Hanbelîler ise ruhsatların nassla belirlenen sınırlarını öne çıkarır.',
    semanticStems: ['meşakkat', 'teysîr', 'kolaylık', 'ruhsat', 'sefer', 'zorluk', 'hâcet', 'ihtiyaç', 'özür', 'hastalık', 'kutup'],
    preferredDomains: ['İbadet', 'Güncel Meseleler', 'Muamelat'],
    modernFieldCases: [
      {
        field: 'Modern Ulaşım, Sağlık ve Çalışma Hayatı',
        title: 'Kutup Bölgeleri, Kronik Hastalıklar ve Vardiya İbadetleri',
        analysis:
          'Aşırı uzun gündüzlerin yaşandığı yüksek enlemlerde oruç-namaz vakitlerinin takdiri veya ağır tıbbî tedavi gören hastaların ibadet ruhsatları doğrudan md. 17–18 ekseninde çözülür.',
        outcome:
          'Olağan dışı zorluk doğduğunda azîmet yerine takdir, cem veya fidye/kaza ruhsatları devreye alınarak dinî hayatın sürdürülebilirliği korunur.',
      },
      {
        field: 'Çağdaş Ticaret ve Umumî İhtiyaç (Hâcet)',
        title: 'Sipariş Üzerine Yazılım/İmalat ve Finansal Hizmetler',
        analysis:
          'Mecelle md. 32 uyarınca toplumun geneline yayılan iktisadî ihtiyaç (hâcet-i âmme), zaruret derecesine indirilerek istisnaî akitlere cevaz zemini sağlar.',
        outcome:
          'Henüz üretilmemiş özel yazılımların ve büyük altyapı projelerinin istisnâ’ akdiyle sözleşmeye bağlanması bu kaideyle meşruiyet kazanır.',
      },
    ],
  },
  'Zararın İzalesi': {
    parentArticle: 19,
    legalRoleLabel: 'Kavâid-i Hamse · Zarar Önleme ve Zaruret Ölçüsü',
    usulPrincipleTitle: 'Def’-i Mefâsid, Sedd-i Zerâi’ ve Zaruret Dengesi',
    usulPrincipleArabic: 'إزالة الضرر ودرء المفاسد وسد الذرائع',
    primaryUsulId: 'sedd-i-zerai',
    secondaryUsulIds: ['sunnet', 'mesalih-i-mursele'],
    usulMechanism:
      'İslam hukuku zararın doğmasını önlemeyi (sedd-i zerâi’), doğmuş zararı gidermeyi (izâletü’d-darar) ve iki zarar çatıştığında daha hafif olanı seçerek kamu yararını korumayı temel teşrî’ ilkesi sayar.',
    textualAnchor: {
      source: 'İbn Mâce, Ahkâm, 17 · Muvatta, Akdiye, 31',
      quote: '“Zarar vermek de zarara zararla karşılık vermek de yoktur (Lâ darara ve lâ dırâra).”',
    },
    maqasidAxes: ['Hıfzü’n-Nefs', 'Hıfzü’l-Mâl'],
    madhhabComparison:
      'Mâlikî ve Hanbelîler zarara yol açan vesileleri önceden kapatmada (sedd-i zerâi’) en geniş yaklaşımı benimser; Hanefîler zararın izalesini hakların kötüye kullanılmaması ve istihsan sınırlarıyla, Şâfiîler ise somut ve kesinleşmiş zarar ölçütüyle dengeler.',
    semanticStems: ['zarar', 'zaruret', 'mefsedet', 'organ', 'beyin', 'şiddet', 'tefrik', 'ehven', 'kamu', 'çevre', 'tehlike', 'tıp'],
    preferredDomains: ['Güncel Meseleler', 'Aile Hukuku', 'Muamelat'],
    modernFieldCases: [
      {
        field: 'Tıp Etiği ve Biyoetik',
        title: 'Organ Nakli, Yaşam Desteği ve Hayatî Tıbbî Müdahale',
        analysis:
          'Normal şartlarda insan bedenine müdahale yasakken, hayatî tehlike doğduğunda Mecelle md. 21–22 (zaruretler memnu şeyleri miktarınca mübah kılar) ve md. 27 (ağır zarar hafif zararla giderilir) işletilir.',
        outcome:
          'Tıbbî zorunluluk sınırları aşılmamak, ticarî istismara kapı aralamamak ve insan onurunu korumak şartıyla hayat kurtarıcı tedavilere ruhsat verilir.',
      },
      {
        field: 'Aile Hukuku ve Kamu Düzeni',
        title: 'Evlilik İçi Zarar (Şiddet) Sebebiyle Tefrik ve Kamu Regülasyonları',
        analysis:
          'Evlilikte ciddi maddî-manevî zarar oluştuğunda md. 19–20 gereği hâkim müdahalesiyle tefrik yoluna gidilir; toplum sağlığı veya tüketici güvenliği söz konusuysa md. 26 ile özel menfaat sınırlandırılabilir.',
        outcome:
          'Bireysel hak kullanımı başkasına veya topluma ağır zarar veremez; mefsedetin önlenmesi salt kazanç elde etmekten önceliklidir.',
      },
    ],
  },
  'Örf ve Âdet': {
    parentArticle: 36,
    legalRoleLabel: 'Kavâid-i Hamse · Örf ve Toplumsal Teamül Ekseni',
    usulPrincipleTitle: 'Tahkîmü’l-Örf ve Zamanla Değişen İçtihat',
    usulPrincipleArabic: 'تحكيم العرف وتغير الأحكام بتغير الأزمان',
    primaryUsulId: 'orf',
    secondaryUsulIds: ['istihsan', 'mesalih-i-mursele'],
    usulMechanism:
      'Nassla çelişmeyen, toplumda veya meslek erbabı arasında yaygınlaşmış sahih örf (âdet-i muttaride), sözleşmelerin boşluklarını dolduran ve zamana bağlı içtihadî hükümleri güncelleyen bağlayıcı hakemdir.',
    textualAnchor: {
      source: 'A’râf 7/199 · Ahmed b. Hanbel, Müsned, I, 379 (İbn Mes’ûd eseri)',
      quote: '“Müslümanların güzel gördüğü şey Allah katında da güzeldir.”',
    },
    maqasidAxes: ['Hıfzü’l-Mâl', 'Adalet ve Toplumsal İstikrar'],
    madhhabComparison:
      'Hanefî ve Mâlikî mezhepleri örfü bağımsız bir hukukî yorum ve tahsis kaynağı olarak en sistemli kullanan ekollerdir; Hanbelîler muamelatta sahih örfü genişçe tanırken, Şâfiîler örfü bilhassa mutlak nassların ve akit lafızlarının ölçülendirilmesinde işletir.',
    semanticStems: ['örf', 'âdet', 'adet', 'teamül', 'zaman', 'teğayyür', 'piyasa', 'ticaret', 'dijital', 'para', 'kripto', 'elektronik'],
    preferredDomains: ['Muamelat', 'Güncel Meseleler', 'Usûl & Metodoloji'],
    modernFieldCases: [
      {
        field: 'Dijital Ekonomi ve E-Ticaret',
        title: 'Dijital Ödemenin Kabz Sayılması ve Elektronik Sözleşme Teamülü',
        analysis:
          'Mecelle md. 36, 43 ve 44 uyarınca tüccar ve kullanıcılar arasında yerleşen anlık banka transferi (EFT/FAST) ve dijital onay mekanizmaları hukuken teslim (kabz) ve kabul yerine geçer.',
        outcome:
          'Klasik fiziki para değişimi şartı, çağdaş ticari örfün "hükmî kabz" ölçütüyle güncellenerek meşru dijital ticarete hukukî istikrar kazandırılır.',
      },
      {
        field: 'Fikrî Mülkiyet ve Yeni Mal Kategorileri',
        title: 'Telif, Patent ve Dijital Varlıkların Mütekavvim Mal Sayılması',
        analysis:
          'Eşyanın mal (mâliyet) niteliği toplumsal örf ve iktisadî kıymetle belirlendiğinden md. 36–39 ışığında yazılım, telif ve veri varlıkları korunan mal statüsü kazanır.',
        outcome:
          'İzinsiz dijital kopyalama ve telif ihlali, çağdaş örfte iktisadî değer taşıyan bir hakkın gaspı olarak değerlendirilir.',
      },
    ],
  },
  'Tasarruf ve Tâbiiyyet': {
    parentArticle: 2,
    legalRoleLabel: 'Mülkiyet, Tasarruf Yetkisi ve Tâbiiyyet Kuralı',
    usulPrincipleTitle: 'Velâyet, Tâbiiyyet ve Maslahata Bağlı Tasarruf',
    usulPrincipleArabic: 'التبعية الشرعية وتصرف الولي المنوط بالمصلحة',
    primaryUsulId: 'mesalih-i-mursele',
    secondaryUsulIds: ['kiyas', 'istihsan'],
    usulMechanism:
      'Mülkiyet ve tasarruf hukuku, asıl–fer’ bağlantısını (tâbi’ olanın asla uymasını), başkasının mülkünde izinsiz tasarruf yasağını ve kamu otoritesinin bütün işlemlerinin kamu yararına (maslahat) bağlı olmasını gerektirir.',
    textualAnchor: {
      source: 'Nisâ 4/29 · Ahmed b. Hanbel, Müsned, V, 72',
      quote: '“Bir Müslümanın malı ancak gönül rızasıyla helâl olur.”',
    },
    maqasidAxes: ['Hıfzü’l-Mâl', 'Adalet ve Kamu Düzeni'],
    madhhabComparison:
      'Hanefîler asıl–fer’ tâbiiyyetini (md. 47–54) ve hibede kabz şartını (md. 57) dakik kurallara bağlarken; Mâlikîler hibe ve kamu tasarruflarında irade ve maslahat bağını öne çıkarır; Şâfiî ve Hanbelîler mülkiyet dokunulmazlığı ve vekâlet sınırlarında sıkı denetim uygular.',
    semanticStems: ['mülkiyet', 'tasarruf', 'izin', 'vekâlet', 'kamu', 'devlet', 'velâyet', 'telif', 'hibe', 'kabz', 'tâbi', 'fuzûlî'],
    preferredDomains: ['Muamelat', 'Güncel Meseleler', 'Aile Hukuku'],
    modernFieldCases: [
      {
        field: 'Kamu Yönetimi ve Düzenleyici Hukuk',
        title: 'İdarî Tasarrufların Kamu Yararı (Maslahat) Denetimi',
        analysis:
          'Mecelle md. 58 (Ra’iyye üzerine tasarruf maslahata menuttur) uyarınca devletin ve kurum yöneticilerinin bütün kararları keyfî değil, ölçülebilir kamu yararına dayanmalıdır.',
        outcome:
          'Vergi, kamulaştırma, şehir planlaması ve veri güvenliği regülasyonları şeffaflık ve toplumsal fayda ölçütüyle meşruiyet kazanır.',
      },
      {
        field: 'Fikrî Mülkiyet ve Dijital Haklar',
        title: 'İzinsiz Veri/İçerik Kullanımı ve Eklenti Haklarının Devri',
        analysis:
          'Mecelle md. 96 başkasının mülkünde izinsiz tasarrufu yasaklarken, md. 47–49 bir dijital ürün veya taşınmaz satıldığında zorunlu eklentilerinin de devredildiğini hükme bağlar.',
        outcome:
          'Lisanssız yazılım kullanımı veya izinsiz kişisel veri ticareti hukuken geçersiz ve sorumluluk doğurucu tasarruf sayılır.',
      },
    ],
  },
  'Kelâm ve İrade Yorumu': {
    parentArticle: 2,
    legalRoleLabel: 'Lafzî Delâlet ve Hukukî Beyan Yorumu',
    usulPrincipleTitle: 'Delâletü’l-Elfâz (Hakikat, Mecaz, Mutlak ve Şart)',
    usulPrincipleArabic: 'دلالة الألفاظ وتفسير الإرادة والشروط',
    primaryUsulId: 'kitap',
    secondaryUsulIds: ['orf', 'kiyas'],
    usulMechanism:
      'Usûl-i fıkhın lafızlar bahsi (mebâhisü’l-elfâz) uyarınca hukukî beyanlarda önce gerçek anlam (hakikat) ve sözün geçerli kılınması (i’mâl) esas alınır; açık beyan varken zımnî delalete gidilmez, yazılı irade sözlü hitap gibi sonuç doğurur.',
    textualAnchor: {
      source: 'Mâide 5/1 · Ebû Dâvûd, Akdiye, 12',
      quote: '“Ey iman edenler! Akitlerinizi yerine getirin.” · “Müslümanlar koşmuş oldukları meşru şartlara bağlıdır.”',
    },
    maqasidAxes: ['Adalet ve Hukuk Güvenliği', 'Hıfzü’l-Mâl'],
    madhhabComparison:
      'Hanefî usûlü lafızların delalet derecelerini (ibare, işaret, delalet, iktiza) dörtlü sistemde dakik biçimde kurar; Hanbelîler sözleşme şartlarında (md. 83) en geniş serbestliği tanırken, Şâfiîler lafzın zahirine ve açık beyana sıkı bağlılık gösterir.',
    semanticStems: ['lafız', 'kelâm', 'şart', 'vaat', 'ta’lîk', 'talak', 'beyan', 'yazı', 'mefhum', 'sükût', 'elektronik', 'sözleşme'],
    preferredDomains: ['Aile Hukuku', 'Muamelat', 'Usûl & Metodoloji'],
    modernFieldCases: [
      {
        field: 'Elektronik Ticaret ve Uzaktan Sözleşmeler',
        title: 'E-Posta, Mesaj ve Dijital Yazışmanın Hukukî Beyan Değeri',
        analysis:
          'Mecelle md. 69 (Mükâtebe muhâtaba gibidir) yazılı iletişimi yüz yüze sözlü beyanla eş değer sayar; md. 60 ise sözleşme maddelerinin geçersiz kılınmak yerine geçerli anlamla yorumlanmasını emreder.',
        outcome:
          'Dijital ortamda kurulan ticari icap-kabul beyanları ve açık elektronik şartlar, tarafları bağlayan geçerli hukukî irade olarak hüküm doğurur.',
      },
      {
        field: 'Katılım Finansında Bağlayıcı Vaat (Va’d)',
        title: 'Murâbaha İşlemlerinde Şarta Bağlı Vaadin Bağlayıcılığı',
        analysis:
          'Mecelle md. 83–84 şarta bağlanan vaatlerin ve meşru sözleşme kayıtlarının imkân ölçüsünde yerine getirilmesi gerektiğini ortaya koyar.',
        outcome:
          'Çağdaş İslam finans kurumlarında müşterinin tek taraflı satın alma vaadi (el-va’dü’l-mülzim) bu usûlî çerçeve ve Mâlikî yaklaşımıyla birlikte değerlendirilir.',
      },
    ],
  },
  'İspat ve Yargılama': {
    parentArticle: 4,
    legalRoleLabel: 'Usûl-i Muhâkeme ve İspat Hukuku İlkesi',
    usulPrincipleTitle: 'Hücciyetü’l-Beyyine, İkrar ve İspat Yükü',
    usulPrincipleArabic: 'أصول الإثبات وحجية البينة والإقرار',
    primaryUsulId: 'sunnet',
    secondaryUsulIds: ['istishab', 'icma'],
    usulMechanism:
      'Yargılama hukuku, zâhirin aksini iddia edene somut delil (beyyine) yüklerken aslî durumu savunana yemin hakkı tanır; kesinleşmiş içtihadı yeni içtihatla geriye dönük bozmaz ve çelişkili beyanı (tenâkuz) delil olmaktan düşürür.',
    textualAnchor: {
      source: 'Tirmizî, Ahkâm, 12 · Beyhakî, es-Sünenü’l-Kübrâ, X, 252',
      quote: '“Delil (beyyine) iddia edene, yemin ise inkâr edene düşer.”',
    },
    maqasidAxes: ['Adalet ve Yargı Güvenliği', 'Hıfzü’l-Mâl'],
    madhhabComparison:
      'Dört mezhep ispat yükünün davacıya ait olduğunda hemfikirdir; Mâlikî ve Hanbelîler karineler, bilirkişi raporları ve yazılı belgelere geniş ispat gücü tanırken, klasik Hanefî ve Şâfiî usûlü şahitlik ve ikrarın sıhhat şartlarını sıkı denetime tabi tutar.',
    semanticStems: ['ispat', 'beyyine', 'şahit', 'yemin', 'ikrar', 'mahkeme', 'hâkim', 'dava', 'liân', 'nesep', 'tescil', 'içtihat'],
    preferredDomains: ['Aile Hukuku', 'Usûl & Metodoloji', 'Muamelat'],
    modernFieldCases: [
      {
        field: 'Modern Yargılama ve Dijital Deliller',
        title: 'E-İmza, Kamera Kaydı ve DNA Testinin Hüccet Değeri',
        analysis:
          'Mecelle md. 75 (Burhan ile sabit olan şey iyânen sabit gibidir) ve md. 76–79 uyarınca kesin bilimsel veriler, tahrif edilmemiş dijital kayıtlar ve ikrar, uyuşmazlıklarda güçlü ispat vasıtası işlevi görür.',
        outcome:
          'Aile, ticaret ve tazminat davalarında zan ve vehme (md. 74) değil, doğrulanabilir belge ve uzman raporuna göre hüküm verilir.',
      },
      {
        field: 'Hukukî İstikrar ve İçtihat Güvenliği',
        title: 'Kesinleşmiş Kararların Geriye Dönük Bozulmaması',
        analysis:
          'Mecelle md. 16 (İçtihat ile içtihat nakzolunmaz) hukukî kesinliği koruyarak bir hâkimin veya fetva kurulunun içtihadının sonradan değişmesinin geçmişteki kesinleşmiş hükümleri geçersiz kılmamasını sağlar.',
        outcome:
          'Kurumsal kararların ve kesinleşmiş yargı hükümlerinin güvenilirliği korunur; yeni içtihat yalnızca geleceğe dönük işlemlere uygulanır.',
      },
    ],
  },
  'Tazmin ve Sorumluluk': {
    parentArticle: 19,
    legalRoleLabel: 'Haksız Fiil, Risk ve Tazmin Sorumluluğu',
    usulPrincipleTitle: 'Damân, Mübâşeret–Tesebbüb ve Nimet–Külfet Dengesi',
    usulPrincipleArabic: 'الضمان الشرعي والمقابلة بين الغنم والغرم',
    primaryUsulId: 'sunnet',
    secondaryUsulIds: ['kiyas', 'sedd-i-zerai'],
    usulMechanism:
      'İslam borçlar hukukunda gelir ve fayda ancak risk ve sorumluluk üstlenmekle meşru olur (el-harâcü bi’d-damân); doğrudan zarar veren (mübâşir) kasıt aranmaksızın, dolaylı sebep olan (mütesebbib) ise kusur/taaddî hâlinde tazminle yükümlü tutulur.',
    textualAnchor: {
      source: 'Ebû Dâvûd, Büyû’, 71 · Tirmizî, Büyû’, 53',
      quote: '“Bir malın geliri (menfaati), onun tazmin sorumluluğunu üstlenme karşılığındadır (el-harâcü bi’d-damân).”',
    },
    maqasidAxes: ['Hıfzü’l-Mâl', 'Adalet ve Sorumluluk Dengesi'],
    madhhabComparison:
      'Hanefîler doğrudan fiil (mübâşir) ile dolaylı sebep (mütesebbib) ayrımını Mecelle md. 89–93’te kusursuz bir sistematiğe kavuşturmuştur; Mâlikî, Şâfiî ve Hanbelîler ise ağır kusur veya ihmalle zarara yol açan mütesebbibin sorumluluğunu hakkaniyet adına daha geniş tutar.',
    semanticStems: ['tazmin', 'zamân', 'sorumluluk', 'risk', 'kâr', 'mudârabe', 'mübâşir', 'otonom', 'yapay zekâ', 'garar', 'sigorta', 'kusur'],
    preferredDomains: ['Muamelat', 'Güncel Meseleler', 'Aile Hukuku'],
    modernFieldCases: [
      {
        field: 'Teknoloji Hukuku ve Yapay Zekâ',
        title: 'Otonom Araç ve Yapay Zekâ Kaynaklı Zararlarda Tazmin',
        analysis:
          'Mecelle md. 89–94’teki mübâşir–mütesebbib ve gözetim sorumluluğu ayrımı, otonom sistemlerin yol açtığı zararlarda üretici, yazılımcı ve işletenin hukukî sorumluluğunu belirlemede doğrudan referans oluşturur.',
        outcome:
          'Riski ve ticarî menfaati üstlenen işleten/üretici (md. 85 ve md. 88), algoritmik kusur veya öngörülebilir ihmal hâlinde tazmin yükümlülüğü taşır.',
      },
      {
        field: 'İslam Finansı ve Ortaklık Hukuku',
        title: 'Risksiz Getiri Yasağı ve Kâr-Zarar Paylaşımı',
        analysis:
          'Mecelle md. 85 ve md. 87–88 (Nimet külfete, mazarrat menfaate göredir) sermayenin risk taşımadan sabit getiri elde etmesini engelleyerek faizsiz finansın iktisadî temelini kurar.',
        outcome:
          'Mudârabe, müşâreke ve sukûk yapılarında yatırımcının getiri hakkı, varlık veya ticaret riskine gerçek katılımıyla meşruiyet kazanır.',
      },
    ],
  },
};

const ARTICLE_OVERRIDES: Partial<Record<number, ArticleOverride>> = {
  2: {
    legalRoleLabel: 'Kavâid-i Hamse (1. Ana Küllî Kaide)',
    usulPrincipleTitle: 'Niyetin Amel ve Tasarruflara Tesiri',
    usulPrincipleArabic: 'الأمور بمقاصدها · تأثير النية في الأحكام',
    primaryUsulId: 'sunnet',
    secondaryUsulIds: ['kitap', 'sedd-i-zerai'],
  },
  3: {
    legalRoleLabel: 'Sözleşme Yorumu · Niyet Kaidesinin Ana Fer’i',
    usulPrincipleTitle: 'Akitlerde İrade ve İktisadî Mânanın Lafza Takdimi',
    usulPrincipleArabic: 'العبرة في العقود للمقاصد والمعاني',
    primaryUsulId: 'istihsan',
    secondaryUsulIds: ['sunnet', 'sedd-i-zerai'],
    textualAnchor: {
      source: 'Buhârî, Bed’ü’l-Vahy, 1 · Nisâ 4/29',
      quote: '“Mallarınızı aranızda bâtıl yollarla değil, karşılıklı rızaya dayalı ticaretle yiyin.”',
    },
  },
  4: {
    legalRoleLabel: 'Kavâid-i Hamse (2. Ana Küllî Kaide)',
    usulPrincipleTitle: 'İstishâb ve Yakînin Kesinlik Önceliği',
    usulPrincipleArabic: 'اليقين لا يزول بالشك · أصل الاستصحاب',
    primaryUsulId: 'istishab',
    secondaryUsulIds: ['sunnet', 'kitap'],
  },
  8: {
    legalRoleLabel: 'Aslî Masumiyet ve Borçsuzluk Karinesi',
    usulPrincipleTitle: 'Berâet-i Asliyye (İstishâbü’l-Berâe)',
    usulPrincipleArabic: 'استصحاب البراءة الأصلية',
    primaryUsulId: 'istishab',
    secondaryUsulIds: ['sunnet', 'icma'],
    textualAnchor: {
      source: 'Tirmizî, Ahkâm, 12 · İcmâ',
      quote: '“İnsanlara sırf iddialarıyla hak verilseydi, kimileri başkalarının can ve mallarını iddia ederdi; ispat davacıya, yemin davalıya aittir.”',
    },
  },
  14: {
    legalRoleLabel: 'Usûlî İçtihat Sınırı ve Nassın Üstünlüğü',
    usulPrincipleTitle: 'Kat’î Nassın İçtihada Takdimi',
    usulPrincipleArabic: 'لا مساغ للاجتهاد في مورد النص',
    primaryUsulId: 'kitap',
    secondaryUsulIds: ['sunnet', 'icma'],
    usulMechanism:
      'Sübûtu ve delaleti kat’î olan açık bir Kur’an veya Sünnet hükmü mevcutken, bu nassı devre dışı bırakan kıyas veya şahsî içtihat yapılamaz; içtihat ancak nassın bulunmadığı veya delaletin yoruma açık (zannî) olduğu alanda işler.',
    textualAnchor: {
      source: 'Ahzâb 33/36 · Haşr 59/7',
      quote: '“Allah ve Resûlü bir işte hüküm verdiğinde, mümin erkek ve kadının o işte başka bir tercih hakkı yoktur.”',
    },
    maqasidAxes: ['Hıfzü’d-Dîn', 'Teşrîî Disiplin'],
  },
  15: {
    legalRoleLabel: 'Kıyas Metodolojisi ve İstisna Sınırı',
    usulPrincipleTitle: 'İstihsanen Sabit Hükmün Kıyasa Asıl Olamaması',
    usulPrincipleArabic: 'ما ثبت على خلاف القياس فغيره لا يقاس عليه',
    primaryUsulId: 'kiyas',
    secondaryUsulIds: ['istihsan', 'sunnet'],
    usulMechanism:
      'Genel kuraldan (kıyas-ı celî) özel bir nass, zaruret veya örf sebebiyle istisna edilerek kabul edilen hükümler (selem, istisnâ’, ruhsatlar) kendi sınırları içinde kalır; yeni istisnalar üretmek için genişletici kıyasa temel yapılamaz.',
    textualAnchor: {
      source: 'Usûl-i Fıkıh İttifakı (Serahsî, Usûl, II, 200)',
      quote: '“İstisnaî ruhsat, kendi gerekçesiyle (illet-i hâssa) sınırlıdır; aslî kuralın yerini alamaz.”',
    },
    maqasidAxes: ['Teşrîî Tutarlılık', 'Hıfzü’l-Mâl'],
  },
  16: {
    legalRoleLabel: 'Yargı Kesinliği ve İçtihat İstikrarı',
    usulPrincipleTitle: 'İçtihadî Hükümlerin Kesinliği (Hukukî İstikrar)',
    usulPrincipleArabic: 'الاجتهاد لا ينقض بمثله',
    primaryUsulId: 'icma',
    secondaryUsulIds: ['kiyas', 'mesalih-i-mursele'],
    usulMechanism:
      'İki geçerli içtihadın biri diğerine mutlak üstünlük sağlamadığından, bir müçtehit veya hâkimin içtihada dayalı kesinleşmiş kararı sonradan görüş değişse bile geriye dönük bozulmaz; bu ilke sahâbe icmâına dayanır.',
    textualAnchor: {
      source: 'Hz. Ömer’in (r.a.) Müşereke Miras Davası Tatbikatı (Sahâbe İcmâı)',
      quote: '“O hüküm o günkü içtihadımıza göredir, bu hüküm ise bugünkü içtihadımıza göredir.”',
    },
    maqasidAxes: ['Adalet ve Hukuk Güvenliği', 'Toplumsal İstikrar'],
  },
  17: {
    legalRoleLabel: 'Kavâid-i Hamse (3. Ana Küllî Kaide)',
    usulPrincipleTitle: 'Ref’-i Harac ve Şer’î Ruhsat İlkesi',
    usulPrincipleArabic: 'المشقة تجلب التيسير · رفع الحرج',
    primaryUsulId: 'kitap',
    secondaryUsulIds: ['istihsan', 'sunnet'],
  },
  19: {
    legalRoleLabel: 'Kavâid-i Hamse (4. Ana Küllî Kaide)',
    usulPrincipleTitle: 'Zararın Men’i ve Sedd-i Zerâi’',
    usulPrincipleArabic: 'لا ضرر ولا ضرار',
    primaryUsulId: 'sunnet',
    secondaryUsulIds: ['sedd-i-zerai', 'mesalih-i-mursele'],
  },
  20: {
    legalRoleLabel: 'Kavâid-i Hamse · Zararın İzalesi Ana İlkesi',
    usulPrincipleTitle: 'İzâletü’d-Darar ve Hakkaniyet Telafisi',
    usulPrincipleArabic: 'الضرر يزال',
    primaryUsulId: 'sunnet',
    secondaryUsulIds: ['mesalih-i-mursele', 'istihsan'],
  },
  21: {
    legalRoleLabel: 'Zaruret Ruhsatı İlkesi',
    usulPrincipleTitle: 'Iztırar Hâlinde Yasakların İstisna Edilmesi',
    usulPrincipleArabic: 'الضرورات تبيح المحظورات',
    primaryUsulId: 'kitap',
    secondaryUsulIds: ['istihsan', 'mesalih-i-mursele'],
    textualAnchor: {
      source: 'Bakara 2/173 · En’âm 6/119',
      quote: '“Kim başkasının hakkına saldırmadan ve sınırı aşmadan zorda kalırsa ona günah yoktur.”',
    },
    maqasidAxes: ['Hıfzü’n-Nefs', 'Hıfzü’d-Dîn'],
  },
  22: {
    legalRoleLabel: 'Zarurette Ölçülülük Sınırı',
    usulPrincipleTitle: 'Ruhsatın İhtiyaç Miktarıyla Takyîdi',
    usulPrincipleArabic: 'الضرورات تقدر بقدرها',
    primaryUsulId: 'kitap',
    secondaryUsulIds: ['sedd-i-zerai', 'istihsan'],
    textualAnchor: {
      source: 'Bakara 2/173',
      quote: '“...istismar etmeksizin ve ölçüyü aşmaksızın (gayra bâğin ve lâ âdin)...”',
    },
    maqasidAxes: ['Hıfzü’n-Nefs', 'Teşrîî Ölçülülük'],
  },
  30: {
    legalRoleLabel: 'Makâsıd ve Maslahat–Mefsedet Tercih Kuralı',
    usulPrincipleTitle: 'Sedd-i Zerâi’ ve Mefsedetin Def’inin Önceliği',
    usulPrincipleArabic: 'درء المفاسد أولى من جلب المصالح',
    primaryUsulId: 'sedd-i-zerai',
    secondaryUsulIds: ['mesalih-i-mursele', 'sunnet'],
    textualAnchor: {
      source: 'Bakara 2/219 · Buhârî, İ’tisâm, 2',
      quote: '“Size yasakladığım şeylerden bütünüyle kaçının; emrettiğim şeyleri ise gücünüz yettiğince yapın.”',
    },
    maqasidAxes: ['Hıfzü’n-Nefs', 'Hıfzü’l-Mâl'],
  },
  32: {
    legalRoleLabel: 'Umumî İhtiyaç (Hâciyyât) ve İstihsan Kuralı',
    usulPrincipleTitle: 'Hâcet-i Âmmenin İstihsanen Ruhsat Doğurması',
    usulPrincipleArabic: 'الحاجة تنزل منزلة الضرورة عامة كانت أو خاصة',
    primaryUsulId: 'istihsan',
    secondaryUsulIds: ['mesalih-i-mursele', 'orf'],
    maqasidAxes: ['Hıfzü’l-Mâl', 'Toplumsal Kolaylık'],
  },
  36: {
    legalRoleLabel: 'Kavâid-i Hamse (5. Ana Küllî Kaide)',
    usulPrincipleTitle: 'Tahkîmü’l-Örf (Sahih Örfün Hukukî Hakemliği)',
    usulPrincipleArabic: 'العادة محكمة · حجية العرف الصحيح',
    primaryUsulId: 'orf',
    secondaryUsulIds: ['istihsan', 'mesalih-i-mursele'],
  },
  39: {
    legalRoleLabel: 'Hukukî Dinamizm ve Örfe Bağlı İçtihat',
    usulPrincipleTitle: 'Örfe ve Maslahata Dayalı Hükümlerin Yenilenmesi',
    usulPrincipleArabic: 'تغير الأحكام بتغير الأزمان والأعراف',
    primaryUsulId: 'orf',
    secondaryUsulIds: ['mesalih-i-mursele', 'istihsan'],
    usulMechanism:
      'Kat’î nassla sabit ibadet ve itikat esasları değişmez; ancak örf, maslahat ve dönemsel sosyo-ekonomik şartlara bağlı içtihadî hükümler, dayandıkları örf ve şartlar değiştiğinde yeniden inşa edilir.',
    textualAnchor: {
      source: 'İbn Kayyim, İ’lâmü’l-Muvakkiîn, III, 14 · İbn Âbidîn, Neşrü’l-Arf',
      quote: '“Örf ve zamana bağlı fetvaların değişmesi, şeriatın sabit maksadı olan adaleti her çağda korumanın gereğidir.”',
    },
    maqasidAxes: ['Adalet ve Hukuk Dinamizmi', 'Hıfzü’l-Mâl'],
  },
  58: {
    legalRoleLabel: 'Kamu Hukuku ve Siyâset-i Şer’iyye İlkesi',
    usulPrincipleTitle: 'Mesâlih-i Mürsele ve Kamu Otoritesinin Sınırı',
    usulPrincipleArabic: 'تصرف الإمام على الرعية منوط بالمصلحة',
    primaryUsulId: 'mesalih-i-mursele',
    secondaryUsulIds: ['kitap', 'sunnet'],
    textualAnchor: {
      source: 'Nisâ 4/58 · Buhârî, Ahkâm, 1',
      quote: '“Hepiniz çobansınız ve hepiniz yönetiminiz altındakilerden sorumlusunuz.”',
    },
    maqasidAxes: ['Kamu Maslahatı', 'Adalet ve Emanet'],
  },
  69: {
    legalRoleLabel: 'Yazılı ve Dijital İrade Beyanı İlkesi',
    usulPrincipleTitle: 'Yazılı Beyanın Sözlü Hitapla Eş Değerliği',
    usulPrincipleArabic: 'الكتاب كالخطاب',
    primaryUsulId: 'orf',
    secondaryUsulIds: ['sunnet', 'kiyas'],
    textualAnchor: {
      source: 'Bakara 2/282 · Hz. Peygamber’in (s.a.v.) Valilere ve Hükümdarlara Mektupları',
      quote: '“Belirli bir vadeye kadar borçlandığınızda onu yazın.”',
    },
    maqasidAxes: ['Hıfzü’l-Mâl', 'Sözleşme Güvenliği'],
  },
  76: {
    legalRoleLabel: 'İspat Yükünün Temel Dağılım Kuralı',
    usulPrincipleTitle: 'Beyyine ve Yemin Dengesi',
    usulPrincipleArabic: 'البينة على المدعي واليمين على من أنكر',
    primaryUsulId: 'sunnet',
    secondaryUsulIds: ['istishab', 'icma'],
  },
  83: {
    legalRoleLabel: 'Sözleşme Serbestîsi ve Şartlara Vefa İlkesi',
    usulPrincipleTitle: 'Akde Vefa ve Meşru Şartların Bağlayıcılığı',
    usulPrincipleArabic: 'لزوم مراعاة الشرط بقدر الإمكان',
    primaryUsulId: 'kitap',
    secondaryUsulIds: ['sunnet', 'orf'],
    textualAnchor: {
      source: 'Mâide 5/1 · Buhârî, Şürût, 6',
      quote: '“Ey iman edenler! Akitlerinizi yerine getirin.”',
    },
    maqasidAxes: ['Hıfzü’l-Mâl', 'Sözleşme Güvenliği'],
  },
  85: {
    legalRoleLabel: 'İslam İktisadı · Risk ve Getiri Dengesi',
    usulPrincipleTitle: 'el-Harâcü bi’d-Damân (Menfaat–Risk Mütekabiliyeti)',
    usulPrincipleArabic: 'الخراج بالضمان',
    primaryUsulId: 'sunnet',
    secondaryUsulIds: ['kiyas', 'sedd-i-zerai'],
  },
  92: {
    legalRoleLabel: 'Doğrudan Fiil (Mübâşir) Kusursuz Sorumluluk İlkesi',
    usulPrincipleTitle: 'Mübâşirin İtlâf Tazminatı (Objektif Damân)',
    usulPrincipleArabic: 'المباشر ضامن وإن لم يتعمد',
    primaryUsulId: 'sunnet',
    secondaryUsulIds: ['kiyas', 'mesalih-i-mursele'],
    maqasidAxes: ['Hıfzü’l-Mâl', 'Hıfzü’n-Nefs'],
  },
  96: {
    legalRoleLabel: 'Mülkiyet Dokunulmazlığı İlkesi',
    usulPrincipleTitle: 'Başkasının Hakkında İzinsiz Tasarruf Yasağı',
    usulPrincipleArabic: 'حرمة مال المسلم وعدم جواز التصرف بغير إذن',
    primaryUsulId: 'kitap',
    secondaryUsulIds: ['sunnet', 'icma'],
    textualAnchor: {
      source: 'Nisâ 4/29 · Veda Hutbesi (Buhârî, İlim, 9)',
      quote: '“Kanlarınız, mallarınız ve ırzlarınız birbirinize haramdır (dokunulmazdır).”',
    },
    maqasidAxes: ['Hıfzü’l-Mâl', 'Kişisel Hakların Korunması'],
  },
};

const MADHHAB_ORDER: MadhhabId[] = ['hanefi', 'safii', 'maliki', 'hanbeli'];

function normalizeTr(text: string): string {
  return text.toLocaleLowerCase('tr');
}

function buildMeseleCorpus(mesele: FiqhMesele): string {
  return normalizeTr(
    [
      mesele.title,
      mesele.summary,
      mesele.introProse,
      mesele.contemporaryNote,
      ...Object.values(mesele.opinions).flatMap((op) => [
        op.rulingSummary,
        op.evidence,
        op.reasoning,
      ]),
    ].join(' '),
  );
}

function extractKaideKeywords(kaide: MecelleKaide): string[] {
  const stopWords = new Set([
    'bir',
    'olan',
    'olur',
    'olmaz',
    'olunur',
    'olunmaz',
    'için',
    'göre',
    'gore',
    'gibi',
    'gibidir',
    'dahi',
    'ancak',
    'fakat',
    'lâkin',
    'veya',
    'yahut',
    'şeyin',
    'şey',
    'kimse',
    'hâlde',
    'halde',
    'üzere',
    'uzere',
    'kendi',
    'değildir',
    'degildir',
    'ancak',
    'olarak',
    'ile',
    'ise',
    'hüküm',
    'hukum',
    'hukukî',
    'mecelle',
    'madde',
    'kaide',
    'küllî',
    'asıl',
    'asıldır',
  ]);

  const raw = normalizeTr(`${kaide.turkishText} ${kaide.modernMeaning}`);
  const tokens = raw
    .replace(/[.,;:!?“”"’'()—–\-/]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length >= 4 && !stopWords.has(w));

  return Array.from(new Set(tokens)).slice(0, 10);
}

function extractContemporarySnapshot(mesele: FiqhMesele): string {
  const clean = mesele.contemporaryNote.trim();
  if (clean.length <= 230) return clean;
  const firstBreak = clean.indexOf('.', 130);
  if (firstBreak > 0 && firstBreak < 245) {
    return clean.slice(0, firstBreak + 1);
  }
  return `${clean.slice(0, 224).trimEnd()}…`;
}

function pickHighlightMadhhab(
  kaide: MecelleKaide,
  mesele: FiqhMesele,
): { madhhab: MadhhabId; ruling: string } {
  const preferredByCluster: Record<KaideCluster, MadhhabId[]> = {
    'Mukaddime ve Tarif': ['hanefi', 'maliki', 'safii', 'hanbeli'],
    'Niyet ve Maksat': ['hanefi', 'maliki', 'hanbeli', 'safii'],
    'Yakîn ve Şek': ['safii', 'hanefi', 'maliki', 'hanbeli'],
    'Meşakkat ve Teysîr': ['hanefi', 'maliki', 'safii', 'hanbeli'],
    'Zararın İzalesi': ['maliki', 'hanbeli', 'hanefi', 'safii'],
    'Örf ve Âdet': ['hanefi', 'maliki', 'hanbeli', 'safii'],
    'Tasarruf ve Tâbiiyyet': ['hanefi', 'maliki', 'hanbeli', 'safii'],
    'Kelâm ve İrade Yorumu': ['hanefi', 'hanbeli', 'safii', 'maliki'],
    'İspat ve Yargılama': ['maliki', 'hanefi', 'hanbeli', 'safii'],
    'Tazmin ve Sorumluluk': ['hanefi', 'maliki', 'safii', 'hanbeli'],
  };

  const order = preferredByCluster[kaide.cluster] ?? MADHHAB_ORDER;
  const keywords = extractKaideKeywords(kaide);

  let best: MadhhabId = order[0];
  let bestScore = -1;
  for (let i = 0; i < order.length; i += 1) {
    const mId = order[i];
    const op = mesele.opinions[mId];
    const text = normalizeTr(`${op.rulingSummary} ${op.reasoning} ${op.evidence}`);
    let score = (4 - i) * 2;
    for (const kw of keywords) {
      if (text.includes(kw.slice(0, Math.max(4, kw.length - 1)))) score += 3;
    }
    if (score > bestScore) {
      bestScore = score;
      best = mId;
    }
  }

  return {
    madhhab: best,
    ruling: mesele.opinions[best].rulingSummary,
  };
}

function buildApplicationAngle(
  kaide: MecelleKaide,
  mesele: FiqhMesele,
  relationKind: ExampleRelationKind,
): string {
  const clusterLead: Record<KaideCluster, string> = {
    'Mukaddime ve Tarif': 'amelî fıkıh sistematiği ve delil-hüküm dengesi',
    'Niyet ve Maksat': 'şeklî görünüm yerine gerçek maksat ve iktisadî irade tahlili',
    'Yakîn ve Şek': 'kesin bilgi (yakîn) ve aslî durumun şüpheye karşı korunması',
    'Meşakkat ve Teysîr': 'olağanüstü zorluk veya yaygın ihtiyaç karşısında ruhsat ve teysîr işletimi',
    'Zararın İzalesi': 'mefsedetin önlenmesi, zararın giderilmesi ve ölçülü zaruret dengesi',
    'Örf ve Âdet': 'sahih toplumsal/ticari teamülün ve zamanın şartlarının hükme yansıtılması',
    'Tasarruf ve Tâbiiyyet': 'mülkiyet sınırları, asıl–fer’ tâbiiyyeti ve maslahata bağlı tasarruf denetimi',
    'Kelâm ve İrade Yorumu': 'hukukî beyanların, şartların ve irade ifadelerinin usûlî yorumu',
    'İspat ve Yargılama': 'delil (beyyine), karine, ikrar ve yargısal istikrar ölçütleri',
    'Tazmin ve Sorumluluk': 'risk–menfaat dengesi ve doğrudan/dolaylı zarar tazmini ilkeleri',
  };

  const prefix =
    relationKind === 'Doğrudan Atıf'
      ? `Mecelle md. ${kaide.articleNumber} şerhinde doğrudan örneklenen bu meselede kaide,`
      : relationKind === 'Mesele Atfı'
        ? `Bu meselenin istidlâl kurgusunda açıkça başvurulan Mecelle md. ${kaide.articleNumber},`
        : `“${kaide.turkishText}” kaidesi, bu meselede`;

  return `${prefix} ${clusterLead[kaide.cluster]} bakımından mezheplerin hüküm gerekçesini ve güncel uygulama sınırını tayin eder.`;
}

const MESELE_CORPUS_CACHE = new Map<string, string>(
  FIQH_MESELELER.map((m) => [m.id, buildMeseleCorpus(m)]),
);

function resolveExemplifications(
  kaide: MecelleKaide,
  blueprint: ClusterUsulBlueprint,
): KaideMeseleExample[] {
  const results = new Map<string, { mesele: FiqhMesele; relationKind: ExampleRelationKind; score: number }>();

  // Tier 1: Explicit relatedMeseleIds on the kaide
  for (const mId of kaide.relatedMeseleIds) {
    const mesele = FIQH_MESELELER.find((m) => m.id === mId);
    if (!mesele) continue;
    results.set(mesele.id, { mesele, relationKind: 'Doğrudan Atıf', score: 120 });
  }

  // Tier 2: Reverse links from FIQH_MESELELER.relatedKaideIds
  for (const mesele of FIQH_MESELELER) {
    if (results.has(mesele.id)) continue;
    if (mesele.relatedKaideIds.includes(kaide.id)) {
      results.set(mesele.id, { mesele, relationKind: 'Mesele Atfı', score: 105 });
    }
  }

  // Tier 3: Semantic & cluster-domain matching across all 100 FIQH_MESELELER
  const kaideKeywords = extractKaideKeywords(kaide);
  const articleRefA = `madde ${kaide.articleNumber}`;
  const articleRefB = `md. ${kaide.articleNumber}`;
  const parentKaide = KAIDE_BY_ARTICLE.get(blueprint.parentArticle);

  const semanticCandidates: { mesele: FiqhMesele; score: number }[] = [];

  for (const mesele of FIQH_MESELELER) {
    if (results.has(mesele.id)) continue;
    const corpus = MESELE_CORPUS_CACHE.get(mesele.id) ?? '';
    let score = 0;

    if (corpus.includes(articleRefA) || corpus.includes(articleRefB)) {
      score += 45;
    }

    if (parentKaide && mesele.relatedKaideIds.includes(parentKaide.id)) {
      score += 22;
    }

    for (const stem of blueprint.semanticStems) {
      if (corpus.includes(stem)) score += 9;
    }

    for (const kw of kaideKeywords) {
      const root = kw.slice(0, Math.min(kw.length, 6));
      if (root.length >= 4 && corpus.includes(root)) {
        score += 7;
      }
    }

    const domainIdx = blueprint.preferredDomains.indexOf(mesele.domain);
    if (domainIdx === 0) score += 10;
    else if (domainIdx === 1) score += 7;
    else if (domainIdx === 2) score += 4;

    // Slight boost for contemporary-focused meseleler when enriching modern examples
    if (mesele.domain === 'Güncel Meseleler') score += 4;

    if (score >= 16) {
      semanticCandidates.push({ mesele, score });
    }
  }

  semanticCandidates.sort((a, b) => b.score - a.score || a.mesele.code.localeCompare(b.mesele.code));

  // Ensure at least 4 rich examples (up to 5 total) with domain variety when possible
  const targetCount = 4;
  for (const cand of semanticCandidates) {
    if (results.size >= targetCount && results.size >= 5) break;
    if (results.size >= targetCount) break;
    results.set(cand.mesele.id, {
      mesele: cand.mesele,
      relationKind: 'Usûlî Kesişim',
      score: cand.score,
    });
  }

  // Fallback safeguard if a rare maxim scored under threshold
  if (results.size < 3) {
    for (const mesele of FIQH_MESELELER) {
      if (results.has(mesele.id)) continue;
      if (blueprint.preferredDomains.includes(mesele.domain)) {
        results.set(mesele.id, {
          mesele,
          relationKind: 'Usûlî Kesişim',
          score: 12,
        });
      }
      if (results.size >= 3) break;
    }
  }

  return Array.from(results.values())
    .sort((a, b) => b.score - a.score)
    .slice(0, 5)
    .map(({ mesele, relationKind }) => {
      const highlight = pickHighlightMadhhab(kaide, mesele);
      return {
        mesele,
        relationKind,
        howMaximApplies: buildApplicationAngle(kaide, mesele, relationKind),
        contemporarySnapshot: extractContemporarySnapshot(mesele),
        highlightMadhhab: highlight.madhhab,
        highlightRuling: highlight.ruling,
      };
    });
}

function resolveSiblingMaxims(kaide: MecelleKaide, parentMaxim: MecelleKaide | null): MecelleKaide[] {
  const sameCluster = MECELLE_KAIDELERI.filter(
    (k) => k.cluster === kaide.cluster && k.id !== kaide.id && k.id !== parentMaxim?.id,
  );
  // Sort by proximity in article number so closely related sub-rules appear first
  sameCluster.sort(
    (a, b) =>
      Math.abs(a.articleNumber - kaide.articleNumber) -
      Math.abs(b.articleNumber - kaide.articleNumber),
  );
  return sameCluster.slice(0, 4);
}

export function buildMecelleKaideAnaliz(kaide: MecelleKaide): MecelleKaideAnaliz {
  const blueprint = CLUSTER_BLUEPRINTS[kaide.cluster];
  const override = ARTICLE_OVERRIDES[kaide.articleNumber] ?? {};

  const parentMaxim =
    blueprint.parentArticle !== kaide.articleNumber
      ? (KAIDE_BY_ARTICLE.get(blueprint.parentArticle) ?? null)
      : null;

  const primaryUsulId = override.primaryUsulId ?? blueprint.primaryUsulId;
  const primaryUsulSource = USUL_BY_ID.get(primaryUsulId) ?? USUL_SOURCES[0];

  const secondaryIds = (override.secondaryUsulIds ?? blueprint.secondaryUsulIds).filter(
    (id) => id !== primaryUsulSource.id,
  );
  const secondaryUsulSources = secondaryIds
    .map((id) => USUL_BY_ID.get(id))
    .filter((u): u is UsulSource => Boolean(u));

  const siblingMaxims = resolveSiblingMaxims(kaide, parentMaxim);
  const exemplifications = resolveExemplifications(kaide, blueprint);

  return {
    kaide,
    legalRoleLabel:
      override.legalRoleLabel ??
      (kaide.isGrandMaxim ? 'Kavâid-i Hamse (Ana Küllî Kaide)' : blueprint.legalRoleLabel),
    parentMaxim,
    siblingMaxims,
    usulPrincipleTitle: override.usulPrincipleTitle ?? blueprint.usulPrincipleTitle,
    usulPrincipleArabic: override.usulPrincipleArabic ?? blueprint.usulPrincipleArabic,
    primaryUsulSource,
    secondaryUsulSources,
    usulMechanism: override.usulMechanism ?? blueprint.usulMechanism,
    textualAnchor: override.textualAnchor ?? blueprint.textualAnchor,
    maqasidAxes: override.maqasidAxes ?? blueprint.maqasidAxes,
    madhhabComparison: override.madhhabComparison ?? blueprint.madhhabComparison,
    exemplifications,
    modernFieldCases: override.modernFieldCases ?? blueprint.modernFieldCases,
  };
}
