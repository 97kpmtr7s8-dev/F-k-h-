import { FIQH_MESELELER, MADHHAB_META } from './meseleler';
import {
  EXTENDED_MADHHAB_META,
  EXTENDED_MADHHAB_ORDER,
  FOUR_SUNNI_IDS,
  MULTI_SCHOOL_ISSUES,
  type ExtendedMadhhabId,
  type MultiSchoolIssue,
  type RulingBadgeType,
} from './mezhepKarsilastirma';
import {
  analyzeComparativeMadhhabs,
  type EvidencePillar,
  type HukumPolarity,
} from './mukayeseliMezhepAnaliziEngine';
import type { FiqhDomain, FiqhMesele, MadhhabId } from '../types/fiqh';

export type UsulAxisStance =
  | 'Aslî Hüccet'
  | 'Geniş Kabul'
  | 'Şartlı / Sınırlı'
  | 'Farklı Tasnif / Red';

export interface UsulComparativeAxis {
  id: string;
  order: string;
  title: string;
  arabicTitle: string;
  category: 'Kaynak ve Delil' | 'İstinbat Metodu' | 'Hüküm ve Uygulama';
  agreementCore: string;
  divergenceAxis: string;
  schoolClusters: {
    label: string;
    schools: ExtendedMadhhabId[];
    summary: string;
  }[];
  stances: Record<
    ExtendedMadhhabId,
    {
      level: UsulAxisStance;
      note: string;
    }
  >;
  relatedIssueIds: string[];
}

export interface VerdictCluster {
  verdict: RulingBadgeType;
  schools: ExtendedMadhhabId[];
}

export interface MultiSchoolSimilarityAnalysis {
  selectedCount: number;
  dominantVerdict: RulingBadgeType;
  dominantSchools: ExtendedMadhhabId[];
  agreementRatio: number; // 0..100 based on largest agreeing cluster / selectedCount
  statusLabel: 'Tam İttifak · Usûlî Nüans' | 'Çoğunluk İttifakı · Kısmi Ayrışma' | 'Kutuplaşmış İhtilaf';
  clusters: VerdictCluster[];
  similarities: string[];
  differences: string[];
  sharedPillars: string[];
  distinctivePillars: { school: ExtendedMadhhabId; pillars: string[] }[];
}

export interface HeadToHeadAnalysis {
  schoolA: ExtendedMadhhabId;
  schoolB: ExtendedMadhhabId;
  isSameVerdict: boolean;
  alignmentLabel: 'Ana Hükümde Benzerlik · Gerekçede Nüans' | 'Hüküm Derecesinde Ayrışma';
  similarities: string[];
  differences: string[];
  sharedPillars: string[];
  onlyAPillars: string[];
  onlyBPillars: string[];
}

export interface FourSchoolRowComparison {
  statusLabel: 'Dört Mezhep Yakın / İttifak' | 'Çoğunluk Ortak · Kısmi Ayrışma' | 'Belirgin Mezhep Ayrışması';
  agreementSummary: string;
  divergenceSummary: string;
  sharedPillars: EvidencePillar[];
  distinctivePillars: EvidencePillar[];
}

export interface PairwiseMatrixCell {
  schoolA: ExtendedMadhhabId;
  schoolB: ExtendedMadhhabId;
  totalIssues: number;
  similarCount: number;
  partialCount: number;
  divergentCount: number;
  similarityPercent: number;
  proximityLabel: 'Yüksek Yakınlık' | 'Orta Yakınlık' | 'Belirgin Ayrışma';
}

export interface PairwiseIssueBreakdownItem {
  id: string;
  code: string;
  title: string;
  domain: FiqhDomain;
  relation: 'benzer' | 'kismi' | 'ayri';
  relationLabel: string;
  rulingA: string;
  rulingB: string;
  verdictA: string;
  verdictB: string;
  linkedMeseleId?: string;
}

export interface PairwiseMatrixResult {
  schools: ExtendedMadhhabId[];
  totalIssues: number;
  cells: Record<string, PairwiseMatrixCell>;
  closestPair: PairwiseMatrixCell | null;
  mostDivergentPair: PairwiseMatrixCell | null;
}

export const USUL_SIMILARITY_AXES: UsulComparativeAxis[] = [
  {
    id: 'axis-kitap-lafiz',
    order: '01',
    title: 'Kur’ân Nasslarının Lafzî Delâleti (Âmm–Hâs ve Mücmel)',
    arabicTitle: 'دلالة الألفاظ القرآنية (العام والخاص)',
    category: 'Kaynak ve Delil',
    agreementCore:
      'Tüm İslam hukuk ekolleri Kur’ân-ı Kerîm’in teşrîin birinci ve kat’î kaynağı olduğunda, sarih (muhkem) hükümlerin bağlayıcılığında ittifak eder.',
    divergenceAxis:
      'Âmm (genel) lafzın delâletinin kat’î mi zannî mi olduğu ve haber-i vâhid yahut kıyasla tahsis edilip edilemeyeceği konusunda Hanefîlerle Cumhur ayrılır.',
    schoolClusters: [
      {
        label: 'Âmm Lafzı Kat’î Gören Çizgi',
        schools: ['hanefi'],
        summary: 'Tahsis görmemiş âmm lafzı kat’î kabul eder; onu ilk aşamada haber-i vâhid veya kıyasla sınırlandırmaz.',
      },
      {
        label: 'Âmm Lafzı Zannî Gören Çizgi',
        schools: ['safii', 'maliki', 'hanbeli', 'caferi', 'zeydi', 'ibazi'],
        summary: 'Âmm lafzın delâletini zannî sayar; sahih haber-i vâhid ve kıyasla tahsisini caiz görür.',
      },
      {
        label: 'Zâhir Lafza Mutlak Bağlılık',
        schools: ['zahiri'],
        summary: 'Nassı yalnızca bir başka açık nass veya sahâbe icmâı tahsis edebilir; kıyasla tahsis kesinlikle reddedilir.',
      },
    ],
    stances: {
      hanefi: {
        level: 'Aslî Hüccet',
        note: 'Âmm lafız kat’îdir; delâlet dörtlü tasnifle (ibâre, işâre, delâlet, iktizâ) incelenir.',
      },
      safii: {
        level: 'Aslî Hüccet',
        note: 'Âmm lafız zannîdir; sahih sünnetle doğrudan tahsis edilir, mefhûm-ı muhâlefet hüccettir.',
      },
      maliki: {
        level: 'Aslî Hüccet',
        note: 'Âmm lafız haber-i vâhid, kıyas ve maslahat/Medine ameli ışığında tahsis edilebilir.',
      },
      hanbeli: {
        level: 'Aslî Hüccet',
        note: 'Âmm lafız zannîdir; sünnet ve sahâbe tefsiriyle tahsis edilir, mefhûm-ı muhâlefet geçerlidir.',
      },
      zahiri: {
        level: 'Aslî Hüccet',
        note: 'Lafzın zâhiri esas alınır; mefhûm-ı muhâlefet ve illet çıkarımıyla nass daraltılmaz.',
      },
      caferi: {
        level: 'Aslî Hüccet',
        note: 'Kur’ân’ın zahiri hüccettir; tahsis ve tebyîn Ehl-i Beyt imamlarından gelen sahih rivayetlerle yapılır.',
      },
      zeydi: {
        level: 'Aslî Hüccet',
        note: 'Lafzî delâlet ilkelerinde Cumhur ve Hanefî usûlü arasında dengeli bir çizgi izler.',
      },
      ibazi: {
        level: 'Aslî Hüccet',
        note: 'Kur’ân’ın zahiri ve muhkem nassları esas olup müteşâbih ifadeler muhkeme hamledilir.',
      },
    },
    relatedIssueIds: ['mzk-abdest-ayaklar-mesh', 'mzk-ehli-kitap-evlilik'],
  },
  {
    id: 'axis-haber-vahid',
    order: '02',
    title: 'Haber-i Vâhid ve Sünnetin Kabul Ölçütleri',
    arabicTitle: 'حجية خبر الواحد وشروط العمل بالسنة',
    category: 'Kaynak ve Delil',
    agreementCore:
      'Sünnetin teşrîde Kur’ân’dan sonra ikinci aslî kaynak olduğu ve amelî konularda sahih haber-i vâhidle amel edileceği konusunda sekiz ekol de hemfikirdir.',
    divergenceAxis:
      'Haber-i vâhidin kabulü için senedin sıhhati tek başına yeterli mi, yoksa umûmü’l-belvâ, Medine ameli, râtînin fakih olması veya kıyasla uyumluluk gibi ek tenkit şartları aranır mı?',
    schoolClusters: [
      {
        label: 'Metin & Umûmü’l-Belvâ / Amel Denetimi',
        schools: ['hanefi', 'maliki'],
        summary: 'Hanefîler umûmü’l-belvâ ve usûle arz şartını; Mâlikîler ise Medine ehlinin kesintisiz amelini ölçü alır.',
      },
      {
        label: 'Sahih Senede Doğrudan Öncelik',
        schools: ['safii', 'hanbeli', 'zahiri'],
        summary: 'Senedi sahih ve muttasıl olan haber-i vâhid hiçbir ek şart aranmadan kıyasa ve yerel amele takdim edilir.',
      },
      {
        label: 'Özel Rivayet Tarîki Ölçütü',
        schools: ['caferi', 'zeydi', 'ibazi'],
        summary: 'Senedin sıhhati yanında kendi hadis külliyatı (Ehl-i Beyt tarîki veya Müsnedü’r-Rebî’) esas alınır.',
      },
    ],
    stances: {
      hanefi: {
        level: 'Şartlı / Sınırlı',
        note: 'Sahih haber-i vâhid hüccettir; ancak umûmü’l-belvâ, Kur’ân’ın âmmı ve râtînin kendi rivayetine muhalefeti gibi tenkit süzgeçlerinden geçirilir.',
      },
      safii: {
        level: 'Aslî Hüccet',
        note: 'Senedi muttasıl ve sahih haber-i vâhid doğrudan bağlayıcıdır; mürsel hadisi ancak belirli şartlarla kabul eder.',
      },
      maliki: {
        level: 'Şartlı / Sınırlı',
        note: 'Amel-i Ehl-i Medîne’ye ve sabit küllî kaidelere aykırı düşmeyen haber-i vâhid ile amel edilir; mürsel hadis hüccettir.',
      },
      hanbeli: {
        level: 'Aslî Hüccet',
        note: 'Sahih hadis yanında mürsel ve isnadı çok zayıf olmayan eserleri dahi kıyasa takdim eder.',
      },
      zahiri: {
        level: 'Aslî Hüccet',
        note: 'Sahih haber-i vâhid kesin bilgi ve amel gerektirir; mürsel hadis ve kıyas kabul edilmez.',
      },
      caferi: {
        level: 'Şartlı / Sınırlı',
        note: 'Masum imamlar tarîkiyle gelen sika haber-i vâhid (haberü’l-âhâd) Kur’ân’a arz edilerek hüccet sayılır.',
      },
      zeydi: {
        level: 'Geniş Kabul',
        note: 'Ehl-i Beyt ve genel hadis müdevvenatındaki sahih rivayetleri Kur’ân ve akıl ilkeleriyle birlikte değerlendirir.',
      },
      ibazi: {
        level: 'Geniş Kabul',
        note: 'Müsnedü’r-Rebî’ başta olmak üzere sahih sünnetle amel edilir; mürsel rivayetler desteklenirse alınır.',
      },
    },
    relatedIssueIds: ['mzk-besmele-ve-ellerin-konumu', 'mzk-oructa-unutarak-yeme'],
  },
  {
    id: 'axis-kiyas',
    order: '03',
    title: 'Kıyas ve İllet Eksenli Hüküm Genişletme (Ta’lîl)',
    arabicTitle: 'القياس وتعليل الأحكام الشرعية',
    category: 'İstinbat Metodu',
    agreementCore:
      'Dört Sünnî mezhep ile Zeydî ve İbâzî ekolleri, nass bulunmayan yeni meselelerde ortak illete dayalı kıyasın geçerli bir şer’î delil olduğunda birleşir.',
    divergenceAxis:
      'Kıyasın meşruiyeti (Zâhirî ve Ca’ferî reddi) ile kıyasın kapsamı (ceza/kefaret/ruhsatlarda kıyas yapılıp yapılamayacağı) temel ayrışma eksenidir.',
    schoolClusters: [
      {
        label: 'Kıyası Aslî Delil Sayan Çoğunluk',
        schools: ['hanefi', 'safii', 'maliki', 'hanbeli', 'zeydi', 'ibazi'],
        summary: 'Nassların illetini tespit ederek yeni olaylara hüküm taşır; ancak Hanefîler had ve keffâretlerde kıyası sınırlar.',
      },
      {
        label: 'Kıyası Şer’î Delil Olarak Reddedenler',
        schools: ['zahiri', 'caferi'],
        summary: 'Zâhirîler nassın zâhirine ve istishâba; Ca’ferîler ise kıyas yerine kesin aklî delile (delîl-i aklî) ve mansûs illete dayanır.',
      },
    ],
    stances: {
      hanefi: {
        level: 'Aslî Hüccet',
        note: 'Kıyas çok güçlü bir araçtır; ancak hadler, keffâretler ve mukadderâtta kıyas işletilmez, gerektiğinde istihsanla aşılır.',
      },
      safii: {
        level: 'Aslî Hüccet',
        note: 'Sıkı usûl kurallarına bağlı kıyas tek meşru re’y yoludur; had ve ruhsatlarda dahi illeti sarihse uygulanabilir.',
      },
      maliki: {
        level: 'Aslî Hüccet',
        note: 'Kıyas makbuldür; ancak nassın ruhuna ve kamu yararına aykırı düşen katı kıyas maslahatla dengelenir.',
      },
      hanbeli: {
        level: 'Geniş Kabul',
        note: 'Nass ve sahâbe fetvası bulunmadığında zaruret ölçüsünde başvurulan dördüncü delildir.',
      },
      zahiri: {
        level: 'Farklı Tasnif / Red',
        note: 'Kıyas dinde zanna dayalı hüküm koymak sayılır ve kesin biçimde reddedilir.',
      },
      caferi: {
        level: 'Farklı Tasnif / Red',
        note: 'Zannî kıyas bâtıldır; yalnızca illeti nassla açıkça belirtilen (mansûsü’l-illet) ve evleviyet kıyasları kabul edilir.',
      },
      zeydi: {
        level: 'Aslî Hüccet',
        note: 'Kıyas şer’î hükümlerin genişletilmesinde temel usûl delillerindendir.',
      },
      ibazi: {
        level: 'Aslî Hüccet',
        note: 'Kıyas dört aslî delilden biri olarak işletilir.',
      },
    },
    relatedIssueIds: ['mzk-riba-illeti-ve-kapsami', 'mzk-usul-kiyas-istihsan-akil'],
  },
  {
    id: 'axis-istihsan-maslahat',
    order: '04',
    title: 'İstihsan ve Mesâlih-i Mürsele (Maslahat Delili)',
    arabicTitle: 'الاستحسان والمصالح المرسلة',
    category: 'İstinbat Metodu',
    agreementCore:
      'Tüm ekoller şeriatın genel gayesinin kulların maslahatını korumak ve meşakkati gidermek olduğunda müttefiktir; ihtilaf bunun müstakil bir delil adı altında kullanılıp kullanılmamasındadır.',
    divergenceAxis:
      'Hanefîler istihsanı, Mâlikîler mesâlih-i mürseleyi merkezî bir delil yaparken; Şâfiî ve Zâhirî ekolleri kuralsız re’y endişesiyle istihsanı reddeder.',
    schoolClusters: [
      {
        label: 'İstihsan ve Maslahatı Geniş İşletenler',
        schools: ['hanefi', 'maliki', 'hanbeli', 'zeydi'],
        summary: 'Katı kıyasın yol açtığı mağduriyeti gidermek için istihsan (Hanefî/Mâlikî/Hanbelî) ve maslahat (Mâlikî/Hanbelî) ilkelerini kullanır.',
      },
      {
        label: 'İstihsanı Reddedip Nass/Kıyasla Sınırlayanlar',
        schools: ['safii', 'zahiri', 'caferi'],
        summary: 'İmâm Şâfiî "Kim istihsan yaparsa şeriat koymuş olur" ilkesiyle müstakil istihsanı reddeder; Ca’ferîler ise aklî hüsün-kubuh ilkesiyle meseleyi çözer.',
      },
    ],
    stances: {
      hanefi: {
        level: 'Geniş Kabul',
        note: 'İstihsan (gizli kıyas, örf, zaruret veya eserle celî kıyastan dönme) Hanefî fıkhının en karakteristik esneklik aracıdır.',
      },
      safii: {
        level: 'Farklı Tasnif / Red',
        note: 'Müstakil delil olarak istihsan ve mesâlih-i mürseleyi reddeder; makbul maslahatları kıyasın münâsib vasfı içinde eritir.',
      },
      maliki: {
        level: 'Geniş Kabul',
        note: 'Mesâlih-i mürsele ve istihsan en geniş ve sistematik biçimde Mâlikî mezhebinde (İmâm Mâlik, Karâfî, Şâtıbî) uygulanır.',
      },
      hanbeli: {
        level: 'Geniş Kabul',
        note: 'Nassın ruhuna uygun maslahat ve istihsan uygulamalarını (özellikle siyâset-i şer’iyye ve muamelatta) kabul eder.',
      },
      zahiri: {
        level: 'Farklı Tasnif / Red',
        note: 'İstihsan ve maslahat nass dışı hüküm üretimi görülerek tamamen reddedilir.',
      },
      caferi: {
        level: 'Farklı Tasnif / Red',
        note: 'İstihsan reddedilir; ancak aklın kat’î olarak idrak ettiği adalet/maslahat hükümleri "delîl-i aklî" başlığı altında işlenir.',
      },
      zeydi: {
        level: 'Geniş Kabul',
        note: 'İstihsan ve maslahat prensiplerini Hanefî ve Mâlikî geleneğine paralel şekilde hüccet sayar.',
      },
      ibazi: {
        level: 'Şartlı / Sınırlı',
        note: 'İstidlâl ve kamu yararı (maslahat) nasslara aykırı olmamak kaydıyla gözetilir.',
      },
    },
    relatedIssueIds: ['mzk-usul-kiyas-istihsan-akil', 'mzk-kripto-ve-yeni-sozlesmeler'],
  },
  {
    id: 'axis-sedd-orf',
    order: '05',
    title: 'Sedd-i Zerâi’ (Önleyici Yasak) ve Örfün Hükme Etkisi',
    arabicTitle: 'سدّ الذرائع والعرف والعادة',
    category: 'İstinbat Metodu',
    agreementCore:
      'Örfün nassa aykırı olmadıkça özellikle akit lafızlarının yorumunda ve ticârî teamülde belirleyici olduğu ve harama kesin götüren yolların kapatılacağı genel kabul görür.',
    divergenceAxis:
      'Zâhiren mubah olup harama araç kılınabilecek sözleşmelerin (îne satışı, bey’ bi’l-vefâ vb.) niyet ve sonuç ihtimaline bakılarak bâtıl sayılıp sayılmayacağı Mâlikî–Hanbelî ile Hanefî–Şâfiî çizgilerini ayırır.',
    schoolClusters: [
      {
        label: 'Sedd-i Zerâi’i Güçlü İşletenler',
        schools: ['maliki', 'hanbeli'],
        summary: 'Harama vesile olma ihtimali yüksek işlemlerin (îne satışı gibi) şeklen sahih olsa bile kapatılmasını esas alır.',
      },
      {
        label: 'Zâhirî Akit Sıhhatini Önceleyenler',
        schools: ['hanefi', 'safii', 'zahiri'],
        summary: 'Şâfiî ve Zâhirîler akitlerde dış görünüşe (zâhire) hükmeder; Hanefîler örfe geniş alan açarken îne gibi işlemlerde kerahet/fesad dengesi kurar.',
      },
    ],
    stances: {
      hanefi: {
        level: 'Geniş Kabul',
        note: 'Örf (âdet muhakkemedir) çok geniş işler; sedd-i zerâi’ müstakil isimle anılmasa da istihsan içinde kısmen uygulanır.',
      },
      safii: {
        level: 'Şartlı / Sınırlı',
        note: 'Örf, şer’î sınır belirlenmeyen alanlarda geçerlidir; sedd-i zerâi’ adına zâhiren sahih akitler kolayca iptal edilmez.',
      },
      maliki: {
        level: 'Aslî Hüccet',
        note: 'Sedd-i zerâi’ (ve feth-i zerâi’) ile örf Mâlikî fıkhının en ayırt edici sütunlarındandır.',
      },
      hanbeli: {
        level: 'Geniş Kabul',
        note: 'İbn Teymiyye ve İbnü’l-Kayyim çizgisinde sedd-i zerâi’ ve örf akit hukukunda çok güçlü biçimde işletilir.',
      },
      zahiri: {
        level: 'Farklı Tasnif / Red',
        note: 'Sedd-i zerâi’ reddedilir; nassın helal kıldığı bir akit kötüye kullanım ihtimaliyle haram kılınamaz.',
      },
      caferi: {
        level: 'Şartlı / Sınırlı',
        note: 'Sîre-i ukalâ (akıl sahiplerinin yerleşik örfü) masumun takrîriyle birleştiğinde delil sayılır.',
      },
      zeydi: {
        level: 'Geniş Kabul',
        note: 'Örf ve maslahata dayalı önleyici tedbirler makbuldür.',
      },
      ibazi: {
        level: 'Geniş Kabul',
        note: 'Örf ve harama giden yolların kapatılması ictihatta dikkate alınır.',
      },
    },
    relatedIssueIds: ['mzk-olgunlasmamis-meyve-satisi', 'mzk-sufa-hakki-komsuluk'],
  },
  {
    id: 'axis-farz-vacip-fasid',
    order: '06',
    title: 'Teklîfî ve Vaz’î Hüküm Tasnifi (Farz–Vâcip · Fâsid–Bâtıl)',
    arabicTitle: 'الفرق بين الفرض والواجب والفاسد والباطل',
    category: 'Hüküm ve Uygulama',
    agreementCore:
      'Şer’î hükümlerin emir, yasak, ruhsat ve geçerlilik (sıhhat–butlân) derecelerine ayrıldığı ve kesin delille sabit emirlerin inkârının ağır sonuç doğurduğu ortaktır.',
    divergenceAxis:
      'Hanefîler kesin delille sabit olan "farz" ile zannî delille sabit olan "vâcip" arasında ve muamelatta "bâtıl" ile "fâsid" arasında ikili ayrım yaparken, Cumhur (Şâfiî, Mâlikî, Hanbelî) bunları tek kategoride toplar.',
    schoolClusters: [
      {
        label: 'Farz–Vâcip ve Fâsid–Bâtıl Ayrımı Yapan Çizgi',
        schools: ['hanefi'],
        summary: 'Delilin kat’î/zannî oluşunu hüküm adına yansıtır; fâsid akit fesad sebebi kaldırılınca ıslah edilebilir.',
      },
      {
        label: 'Farz = Vâcip ve Fâsid = Bâtıl Birliğini Savunan Çizgi',
        schools: ['safii', 'maliki', 'hanbeli', 'zahiri', 'caferi', 'zeydi', 'ibazi'],
        summary: 'Hac ibadetindeki bazı istisnalar dışında farz ile vâcip eş anlamlıdır; şartı eksik akit doğrudan geçersiz (bâtıl) sayılır.',
      },
    ],
    stances: {
      hanefi: {
        level: 'Aslî Hüccet',
        note: 'Yedili teklîfî tasnif (farz, vâcip, sünnet, müstehap, mübah, tenzîhen/tahrîmen mekruh, haram) ve fâsid–bâtıl ayrımı esastır.',
      },
      safii: {
        level: 'Farklı Tasnif / Red',
        note: 'Beşli teklîfî tasnif (vâcip, mendup, mübah, mekruh, haram); fâsid ile bâtıl (hac ve bazı istisnalar hariç) birdir.',
      },
      maliki: {
        level: 'Farklı Tasnif / Red',
        note: 'Cumhurun beşli teklîfî tasnifini benimser; muamelatta fâsid akit kural olarak feshedilir.',
      },
      hanbeli: {
        level: 'Farklı Tasnif / Red',
        note: 'Farz ve vâcip birdir; yalnızca namazdaki "rükün–vâcip" (sehiv secdesiyle telafi) ayrımı pratik önem taşır.',
      },
      zahiri: {
        level: 'Farklı Tasnif / Red',
        note: 'Farz–vâcip ayrımı yoktur; nassın yasakladığı her fiil ve akit mutlak bâtıldır.',
      },
      caferi: {
        level: 'Farklı Tasnif / Red',
        note: 'Beşli ahkâm-ı hamse esastır; ancak "ihtiyât-ı vâcip" kavramı özgün bir pratik ara katman oluşturur.',
      },
      zeydi: {
        level: 'Şartlı / Sınırlı',
        note: 'Genel olarak beşli tasnifi kullanmakla birlikte muamelat ayrıntılarında Hanefîlere yakın esneklikler barındırır.',
      },
      ibazi: {
        level: 'Farklı Tasnif / Red',
        note: 'Farz ve vâcip eş anlamlı kabul edilir; ibadetlerde şekil ve sıhhat titizliği yüksektir.',
      },
    },
    relatedIssueIds: ['mzk-besmele-ve-ellerin-konumu', 'mzk-hayizda-bidi-talak'],
  },
  {
    id: 'axis-sahabe-kavli',
    order: '07',
    title: 'Sahâbe Kavlinin ve Medine Amelinin Delil Değeri',
    arabicTitle: 'حجية قول الصحابي وعمل أهل المدينة',
    category: 'Kaynak ve Delil',
    agreementCore:
      'Sahâbenin ittifak ettiği (icmâ) meselelerin bağlayıcı olduğu ve onların nassları anlamadaki tarihî rehberliğinin yüksek ilmî değer taşıdığı (özellikle Ehl-i Sünnet, Zeydî ve İbâzî geleneğinde) müşterektir.',
    divergenceAxis:
      'Tek bir sahâbînin ictihadî görüşü (kavl-i sahâbî) sonraki müctehidleri ve kıyası bağlar mı? Ayrıca Medine ehlinin ameli müstakil bir hüccet midir?',
    schoolClusters: [
      {
        label: 'Sahâbe Kavline Yüksek Hüccet Verenler',
        schools: ['hanefi', 'maliki', 'hanbeli'],
        summary: 'Hanefîler ve Hanbelîler muhalifi bilinmeyen sahâbe kavlini kıyasa tercih eder; Mâlikîler buna Medine amelini ekler.',
      },
      {
        label: 'İctihadî Sahâbe Kavlini Bağlayıcı Saymayanlar',
        schools: ['safii', 'zahiri', 'caferi'],
        summary: 'İmâm Şâfiî (Cedîd) ve Zâhirîler sahâbe kavlini müstakil hüccet görmez; Ca’ferîler ise masum imamların beyanını esas alır.',
      },
    ],
    stances: {
      hanefi: {
        level: 'Geniş Kabul',
        note: 'Sahâbe ihtilaf etmemişse kavl-i sahâbî kıyasa takdim edilir; ihtilaf etmişlerse birinin görüşü seçilir.',
      },
      safii: {
        level: 'Şartlı / Sınırlı',
        note: 'Cedîd mezhepte sahâbînin ictihadî görüşü müstakil hüccet değildir; ancak tefsir ve tercihte dikkate alınır.',
      },
      maliki: {
        level: 'Aslî Hüccet',
        note: 'Sahâbe kavli ve özellikle tevkîfî nitelikli Amel-i Ehl-i Medîne haber-i vâhide dahi takdim edilebilir.',
      },
      hanbeli: {
        level: 'Aslî Hüccet',
        note: 'Muhalifi bilinmeyen sahâbe fetvası kıyasın önünde bağlayıcı bir delildir.',
      },
      zahiri: {
        level: 'Farklı Tasnif / Red',
        note: 'Yalnızca tüm sahâbenin kesin icmâı bağlayıcıdır; münferid sahâbe görüşü hüccet değildir.',
      },
      caferi: {
        level: 'Farklı Tasnif / Red',
        note: 'Sahâbe kavli müstakil hüccet değildir; bağlayıcı tefsir ve sünnet nakli Ehl-i Beyt imamlarına dayanır.',
      },
      zeydi: {
        level: 'Şartlı / Sınırlı',
        note: 'Özellikle Hz. Ali ve Ehl-i Beyt sahâbîlerinin icmâ ve görüşlerine yüksek öncelik verilir.',
      },
      ibazi: {
        level: 'Geniş Kabul',
        note: 'İlk dönem sahâbe ve tâbiîn (Câbir b. Zeyd) tatbikatı fıkhî istinbatta güçlü referanstır.',
      },
    },
    relatedIssueIds: ['mzk-uc-talak-ve-sahitlik', 'mzk-miras-avl-ve-tasib'],
  },
  {
    id: 'axis-ibadet-niyet-ruhsat',
    order: '08',
    title: 'İbadetlerde Niyet, Şekil Bütünlüğü ve Ruhsat Dengesi',
    arabicTitle: 'النية والرخص في العبادات',
    category: 'Hüküm ve Uygulama',
    agreementCore:
      'Namaz, oruç, hac ve zekât gibi maksûd (bizâtihî gaye) ibadetlerin niyetsiz sahih olmayacağı ve sefer, hastalık gibi hâllerde şer’î ruhsatların geçerli olduğu konusunda tam ittifak vardır.',
    divergenceAxis:
      'Abdest gibi vesile temizliklerde niyet şart mıdır? Seferde namazları cem’ ve kasr ruhsatının sınırları nedir?',
    schoolClusters: [
      {
        label: 'Vesile Temizlikte Kolaylık · Cem’de İhtiyat',
        schools: ['hanefi'],
        summary: 'Abdestte niyeti sünnet sayar (vesile ibadet), seferde kasrı azîmet görür fakat Arafat/Müzdelife dışında hakîkî cem’i kabul etmez.',
      },
      {
        label: 'Her Temizlikte Niyet · Seferde Cem’ Ruhsatı',
        schools: ['safii', 'maliki', 'hanbeli'],
        summary: 'Abdestte niyeti farz görür; sefer ve mazeret hâllerinde öğle–ikindi ile akşam–yatsıyı cem’ etmeyi caiz sayar.',
      },
      {
        label: 'Geniş Cem’ veya Özel İbadet Usûlü',
        schools: ['caferi', 'zahiri', 'zeydi', 'ibazi'],
        summary: 'Ca’ferîler hazerde dahi cem’i caiz görürken, İbâzî ve Zeydîler vakit ve şekil şartlarında kendi klasik rivayetlerine bağlıdır.',
      },
    ],
    stances: {
      hanefi: {
        level: 'Şartlı / Sınırlı',
        note: 'Abdestte niyet sünnet, teyemmümde farzdır; seferde kasr vâcip, hakîkî cem’ yalnızca hacda geçerlidir.',
      },
      safii: {
        level: 'Aslî Hüccet',
        note: 'Abdestte niyet farzdır; seferde kasr ruhsat, takdîm ve te’hîr cem’i caizdir.',
      },
      maliki: {
        level: 'Aslî Hüccet',
        note: 'Abdestte niyet, delk (ovalama) ve müvâlât farzdır; seferde ve yağmurda cem’ caizdir.',
      },
      hanbeli: {
        level: 'Aslî Hüccet',
        note: 'Abdestte niyet ve tertip farzdır; sefer, hastalık ve şiddetli meşakkatte cem’ caizdir.',
      },
      zahiri: {
        level: 'Aslî Hüccet',
        note: 'Her ibadette niyet şarttır; seferde kısaltma ve cem’ nassın zahirine göre uygulanır.',
      },
      caferi: {
        level: 'Geniş Kabul',
        note: 'Abdestte niyet şarttır; beş vakit namazı ayrı kılmak efdal olmakla birlikte öğle–ikindi ve akşam–yatsıyı birleştirmek hazerde de caizdir.',
      },
      zeydi: {
        level: 'Aslî Hüccet',
        note: 'Abdestte niyet şarttır; seferde kasr ve mazerette cem’ uygulanır.',
      },
      ibazi: {
        level: 'Aslî Hüccet',
        note: 'Abdestte niyet şarttır; seferde namazları kısaltmak azîmet olarak görülür.',
      },
    },
    relatedIssueIds: ['mzk-seferilik-kasr-ve-cem', 'mzk-cuma-namazi-sartlari'],
  },
  {
    id: 'axis-aile-velayet-talak',
    order: '09',
    title: 'Aile Hukukunda İrade Özerkliği, Velâyet ve Boşanma',
    arabicTitle: 'الولاية والطلاق في أحكام الأسرة',
    category: 'Hüküm ve Uygulama',
    agreementCore:
      'Nikâhın tarafların rızası ve mehirle kurulan güçlü bir misak (mîsâk-ı galîz) olduğu ve aile birliğinin korunmasının asli gaye olduğu tüm ekollerde ortaktır.',
    divergenceAxis:
      'Reşit kadının veli izni olmadan nikâh kıyabilmesi, tek mecliste üç talakın kaç talak sayılacağı ve boşamada şahit şartı mezhepleri belirgin kamplara ayırır.',
    schoolClusters: [
      {
        label: 'Reşit Kadına İrade Ehliyeti Tanıyan Çizgi',
        schools: ['hanefi', 'caferi'],
        summary: 'Hanefîler (kefâet kaydıyla) ve Ca’ferîler (özellikle dul/reşit kadın bakımından) kadının bizzat nikâh akdi yapabilmesine geniş alan tanır.',
      },
      {
        label: 'Nikahta Veli İznini Şart Kılan Cumhur',
        schools: ['safii', 'maliki', 'hanbeli', 'zahiri', 'zeydi', 'ibazi'],
        summary: '"Velisiz nikâh yoktur" hadisi gereği nikâhın sıhhatinde veli katılımını zorunlu kılar.',
      },
    ],
    stances: {
      hanefi: {
        level: 'Geniş Kabul',
        note: 'Akıl-bâliğ kadın velisiz nikâh yapabilir (denklik şartı); tek lafızla üç talak üç sayılır, boşamada şahit şart değildir.',
      },
      safii: {
        level: 'Şartlı / Sınırlı',
        note: 'Nikâhta veli ve iki adil şahit şarttır; tek mecliste üç talak üç olarak geçer.',
      },
      maliki: {
        level: 'Şartlı / Sınırlı',
        note: 'Nikâhta veli şarttır, ilan esastır; zarar ve şiddetli geçimsizlikte kadına kazâî boşanma (tefrîk) hakkı en geniş Mâlikîlerde tanınır.',
      },
      hanbeli: {
        level: 'Şartlı / Sınırlı',
        note: 'Veli şarttır; nikâh sözleşmesine kadının lehine şartlar eklenmesi en geniş Hanbelî mezhebinde geçerlidir.',
      },
      zahiri: {
        level: 'Şartlı / Sınırlı',
        note: 'Veli şarttır; tek mecliste üç talak konusunda klasik Zâhirî çizgi üç sayarken, şahit şartı nassa göre tartışılır.',
      },
      caferi: {
        level: 'Geniş Kabul',
        note: 'Boşanmada iki adil erkek şahit ve temizlik dönemi (sünnî talak) sıhhat şartıdır; tek mecliste üç talak tek talak sayılır.',
      },
      zeydi: {
        level: 'Şartlı / Sınırlı',
        note: 'Nikâhta veli ve şahit şarttır; aile uyuşmazlıklarında hakemlik mekanizması güçlüdür.',
      },
      ibazi: {
        level: 'Şartlı / Sınırlı',
        note: 'Nikâhta veli ve mehir şarttır; boşamada sünnî usûle riayet vurgulanır.',
      },
    },
    relatedIssueIds: ['mzk-nikahta-veli-ve-sahit', 'mzk-uc-talak-ve-sahitlik'],
  },
  {
    id: 'axis-muamelat-akit-ozgurlugu',
    order: '10',
    title: 'Muamelatta Akit Özgürlüğü ve Sözleşme Şartları',
    arabicTitle: 'حرية التعاقد والشروط في العقود',
    category: 'Hüküm ve Uygulama',
    agreementCore:
      'Faiz (ribâ), fahiş belirsizlik (garar), kumar (meysir) ve haksız kazancın haramlığı ile karşılıklı rızanın (terâzî) akitlerin temelini oluşturduğu sekiz mezhepte de tartışmasızdır.',
    divergenceAxis:
      'Akitlerde ve sözleşme şartlarında asıl olan "serbestlik (ibâha)" midir yoksa "nassla belirlenmiş tiplere bağlılık (tevkîfîlik)" midir?',
    schoolClusters: [
      {
        label: 'Geniş Akit ve Şart Özgürlüğü',
        schools: ['hanbeli', 'maliki'],
        summary: 'Nassa aykırı düşmedikçe tarafların yeni sözleşme tipleri ve ek şartlar koymasını kural olarak geçerli sayar.',
      },
      {
        label: 'Dengeli Tip ve İrade Çizgisi',
        schools: ['hanefi', 'safii', 'caferi', 'zeydi', 'ibazi'],
        summary: 'Hanefîler akdin muktezâsına ve örfe uygun şartları kabul eder; Şâfiîler şekil ve siga açıklarına, Ca’ferîler "evfû bi’l-ukûd" ilkesine dayanır.',
      },
      {
        label: 'Dar Şart Yorumu (Nassla Sınırlı)',
        schools: ['zahiri'],
        summary: 'Kur’ân ve Sünnette açıkça geçmeyen ek sözleşme şartlarını "Allah’ın kitabında olmayan her şart bâtıldır" hadisiyle reddeder.',
      },
    ],
    stances: {
      hanefi: {
        level: 'Geniş Kabul',
        note: 'İstisnâ’, muâtât ve örfî şartları istihsanla kabul eder; tek akitte iki şart gibi fâsid unsurları ayıklar.',
      },
      safii: {
        level: 'Şartlı / Sınırlı',
        note: 'Akitlerde açık icap-kabul (sîga) ve garardan uzaklık titizlikle aranır; istisnâ’ akdini selem şartlarına bağlar.',
      },
      maliki: {
        level: 'Geniş Kabul',
        note: 'Örf, maslahat ve muâtât geniş kabul görür; ancak faiz şüphesi taşıyan akitlerde sedd-i zerâi’ sert uygulanır.',
      },
      hanbeli: {
        level: 'Aslî Hüccet',
        note: 'Muamelatta asıl olan ibâha ve geçerliliktir; haram kılan açık nass olmadıkça yeni akitler ve şartlar sahihtir.',
      },
      zahiri: {
        level: 'Farklı Tasnif / Red',
        note: 'Nassla sabit olmayan tüm ilave şartlar geçersizdir; buna karşılık nassın yasaklamadığı zâhirî akitler geçerlidir.',
      },
      caferi: {
        level: 'Geniş Kabul',
        note: '"Akitlere vefa gösterin" (Mâide 5/1) ve "Müminler şartlarına bağlıdır" ilkeleriyle geniş akit ve şart özgürlüğü tanır.',
      },
      zeydi: {
        level: 'Geniş Kabul',
        note: 'Rıza ve adalet ekseninde akit şartlarına geniş geçerlilik verir.',
      },
      ibazi: {
        level: 'Geniş Kabul',
        note: 'Ribâ ve garardan arınmış ticârî teamülleri ve akit şartlarını geçerli sayar.',
      },
    },
    relatedIssueIds: ['mzk-meclis-muhayyerligi-ve-sartlar', 'mzk-kripto-ve-yeni-sozlesmeler'],
  },
];

// --- Evidence Pillar Detection for 8-school opinions ---
const PILLAR_PATTERNS: { label: string; pattern: RegExp }[] = [
  {
    label: 'Kur’ân Nassı',
    pattern: /\b(ayet|âyet|kur['’]?[aâ]n|sûre|sure|nass|mâide|bakara|nisâ|talâk|nûr|en['’]?âm|tevbe|cum['’]?a|ahzâb)\b/i,
  },
  {
    label: 'Sünnet / Hadis',
    pattern: /\b(hadis|sünnet|res[uû]lullah|peygamber|nebî|rivayet|buhârî|müslim|tirmizî|ebû dâvûd|nesâî|ibn mâce|müsned|muvatta|tevatür|mütevâtir)\b/i,
  },
  {
    label: 'İcmâ / Sahâbe Eseri',
    pattern: /\b(icm[aâ]|sah[aâ]be|hulef[aâ]|hz\.\s*(ömer|ali|ebû bekir|osman|âişe)|ibn\s*(abbas|ömer|mes['’]?ud)|selef|ehl-i beyt|imam)\b/i,
  },
  {
    label: 'Kıyas / Ta’lîl',
    pattern: /\b(kıyas|illet|ta['’]?l[iî]l|benzerlik|makîs)\b/i,
  },
  {
    label: 'İstihsan / Kolaylık',
    pattern: /\b(istihsan|teysîr|kolaylık|umûmü['’]?l-belvâ|zaruret|hâcet|meşakkat)\b/i,
  },
  {
    label: 'Maslahat / Medine Ameli',
    pattern: /\b(maslahat|mesâlih|medine ehli|amel-i ehl-i medîne|kamu yararı|makâsıd)\b/i,
  },
  {
    label: 'Örf / Teamül',
    pattern: /\b(örf|âdet|teamül|piyasa|muâtât)\b/i,
  },
  {
    label: 'Sedd-i Zerâi’ / İhtiyat',
    pattern: /\b(sedd-i zerâi|ihtiyat|suistimal|hîle|vesile|önleyici)\b/i,
  },
  {
    label: 'Zâhir Lafız / İstishâb',
    pattern: /\b(zâhir|lafz|mutlak|istishâb|ibâha|asıl olan)\b/i,
  },
  {
    label: 'Aklî Delil / Usûlî Kural',
    pattern: /\b(aklî|akıl|usûl|kaide|delâlet|kıraat)\b/i,
  },
];

function detectMultiSchoolPillars(text: string): string[] {
  const found: string[] = [];
  for (const item of PILLAR_PATTERNS) {
    if (item.pattern.test(text)) {
      found.push(item.label);
    }
  }
  return found.length > 0 ? found.slice(0, 4) : ['Klasik İstidlâl'];
}

function formatSchoolNames(ids: ExtendedMadhhabId[]): string {
  const names = ids.map((id) => EXTENDED_MADHHAB_META[id].shortName);
  if (names.length === 0) return '';
  if (names.length === 1) return names[0];
  if (names.length === 2) return `${names[0]} ve ${names[1]}`;
  return `${names.slice(0, -1).join(', ')} ve ${names[names.length - 1]}`;
}

/**
 * Computes structured Similarities (Benzerlikler / İttifak Noktaları)
 * and Differences (Ayrıldıkları Noktalar / İhtilâf Eksenleri)
 * for any 8-school issue given the user's selected schools.
 */
export function analyzeMultiSchoolSimilarity(
  issue: MultiSchoolIssue,
  selectedSchools: ExtendedMadhhabId[],
): MultiSchoolSimilarityAnalysis {
  const schools = selectedSchools.length > 0 ? selectedSchools : [...FOUR_SUNNI_IDS];

  // Cluster by verdictType
  const clusterMap = new Map<RulingBadgeType, ExtendedMadhhabId[]>();
  for (const sId of schools) {
    const vt = issue.schools[sId].verdictType;
    const arr = clusterMap.get(vt) ?? [];
    arr.push(sId);
    clusterMap.set(vt, arr);
  }
  const clusters: VerdictCluster[] = Array.from(clusterMap.entries())
    .map(([verdict, list]) => ({ verdict, schools: list }))
    .sort((a, b) => b.schools.length - a.schools.length);

  const dominant = clusters[0];
  const agreementRatio = Math.round((dominant.schools.length / schools.length) * 100);

  const statusLabel: MultiSchoolSimilarityAnalysis['statusLabel'] =
    clusters.length === 1
      ? 'Tam İttifak · Usûlî Nüans'
      : dominant.schools.length >= Math.ceil(schools.length * 0.6)
        ? 'Çoğunluk İttifakı · Kısmi Ayrışma'
        : 'Kutuplaşmış İhtilaf';

  // Detect pillars per school
  const schoolPillarMap = new Map<ExtendedMadhhabId, string[]>();
  const pillarFrequency = new Map<string, number>();
  for (const sId of schools) {
    const op = issue.schools[sId];
    const pillars = detectMultiSchoolPillars(`${op.evidence} ${op.reasoning}`);
    schoolPillarMap.set(sId, pillars);
    for (const p of pillars) {
      pillarFrequency.set(p, (pillarFrequency.get(p) ?? 0) + 1);
    }
  }

  const sharedThreshold = Math.max(2, Math.ceil(schools.length * 0.5));
  const sharedPillars = Array.from(pillarFrequency.entries())
    .filter(([, count]) => count >= sharedThreshold)
    .sort((a, b) => b[1] - a[1])
    .map(([label]) => label);

  const distinctivePillars: { school: ExtendedMadhhabId; pillars: string[] }[] = [];
  for (const sId of schools) {
    const unique = (schoolPillarMap.get(sId) ?? []).filter((p) => !sharedPillars.includes(p));
    if (unique.length > 0) {
      distinctivePillars.push({ school: sId, pillars: unique.slice(0, 2) });
    }
  }

  // Build Similarities (Benzerlikler)
  const similarities: string[] = [];
  similarities.push(
    `Ortak Nass Zemini: Seçili ${schools.length} ekolün tamamı meseleyi temel kaynak (${issue.primaryText.reference}) üzerinden değerlendirir.`,
  );

  if (clusters.length === 1) {
    similarities.push(
      `Ana Hükümde Tam Birlik: ${formatSchoolNames(dominant.schools)} ekollerinin tamamı "${dominant.verdict}" kategorisinde birleşmektedir.`,
    );
  } else if (dominant.schools.length >= 2) {
    similarities.push(
      `En Geniş İttifak Kümesi (${dominant.schools.length}/${schools.length}): ${formatSchoolNames(
        dominant.schools,
      )} bu meselede "${dominant.verdict}" hükmünde ortaklaşır.`,
    );
  }

  // Check if all 4 Sunni schools are selected and whether they align
  const selectedSunni = FOUR_SUNNI_IDS.filter((id) => schools.includes(id));
  if (selectedSunni.length === 4) {
    const sunniVerdicts = new Set(selectedSunni.map((id) => issue.schools[id].verdictType));
    if (sunniVerdicts.size === 1) {
      const sunniV = issue.schools.hanefi.verdictType;
      similarities.push(
        `Dört Sünnî Mezhep Mutabakatı: Hanefî, Şâfiî, Mâlikî ve Hanbelî mezhepleri "${sunniV}" ana ekseninde hemfikirdir.`,
      );
    } else {
      // Find largest Sunni sub-cluster
      const sunniCounts = new Map<RulingBadgeType, ExtendedMadhhabId[]>();
      for (const id of selectedSunni) {
        const vt = issue.schools[id].verdictType;
        sunniCounts.set(vt, [...(sunniCounts.get(vt) ?? []), id]);
      }
      const topSunni = Array.from(sunniCounts.entries()).sort((a, b) => b[1].length - a[1].length)[0];
      if (topSunni && topSunni[1].length >= 2) {
        similarities.push(
          `Dört Mezhep İçi Yakınlık: ${formatSchoolNames(topSunni[1])} mezhepleri "${topSunni[0]}" çizgisinde birbirine paralel konum alır.`,
        );
      }
    }
  }

  if (sharedPillars.length > 0) {
    similarities.push(
      `Müşterek İstidlâl Dayanakları: Seçili ekoller ağırlıklı olarak ${sharedPillars.join(', ')} delil ekseninde buluşmaktadır.`,
    );
  }

  // Build Differences (Ayrıldıkları Noktalar)
  const differences: string[] = [];
  differences.push(`Temel İhtilâf Ekseni (Menâtü’l-İhtilâf): ${issue.corePivot}`);

  if (clusters.length > 1) {
    const campBreakdown = clusters
      .map((c) => `${formatSchoolNames(c.schools)} (${c.verdict})`)
      .join(' · ');
    differences.push(`Kutuplaşan Hüküm Kümeleri (${clusters.length} Farklı Çizgi): ${campBreakdown}.`);
  } else {
    differences.push(
      `Uygulama ve Şart Nüansları: Ana hüküm kategorisi ortak olsa da ekoller geçerlilik şartları, süre/kapsam sınırları ve delil önceliğinde birbirinden ayrılır.`,
    );
  }

  if (distinctivePillars.length > 0) {
    const highlight = distinctivePillars
      .slice(0, 3)
      .map((d) => `${EXTENDED_MADHHAB_META[d.school].shortName} (${d.pillars.join(', ')})`)
      .join('; ');
    differences.push(`Özgün Usûl ve Delil Farklılaşması: ${highlight} yaklaşımlarıyla diğer ekollerden ayrışır.`);
  }

  return {
    selectedCount: schools.length,
    dominantVerdict: dominant.verdict,
    dominantSchools: dominant.schools,
    agreementRatio,
    statusLabel,
    clusters,
    similarities,
    differences,
    sharedPillars,
    distinctivePillars,
  };
}

/**
 * Head-to-head A ↔ B similarity & divergence breakdown for an 8-school issue.
 */
export function analyzeHeadToHeadPair(
  issue: MultiSchoolIssue,
  schoolA: ExtendedMadhhabId,
  schoolB: ExtendedMadhhabId,
): HeadToHeadAnalysis {
  const opA = issue.schools[schoolA];
  const opB = issue.schools[schoolB];
  const metaA = EXTENDED_MADHHAB_META[schoolA];
  const metaB = EXTENDED_MADHHAB_META[schoolB];

  const pillarsA = detectMultiSchoolPillars(`${opA.evidence} ${opA.reasoning}`);
  const pillarsB = detectMultiSchoolPillars(`${opB.evidence} ${opB.reasoning}`);
  const setB = new Set(pillarsB);
  const setA = new Set(pillarsA);

  const sharedPillars = pillarsA.filter((p) => setB.has(p));
  const onlyAPillars = pillarsA.filter((p) => !setB.has(p));
  const onlyBPillars = pillarsB.filter((p) => !setA.has(p));

  const isSameVerdict = opA.verdictType === opB.verdictType;
  const similarities: string[] = [];
  const differences: string[] = [];

  similarities.push(
    `Müşterek Referans: Her iki ekol de tartışmayı "${issue.primaryText.reference}" nassı ekseninde yürütür.`,
  );

  if (isSameVerdict) {
    similarities.push(
      `Aynı Hüküm Kategorisi: ${metaA.shortName} ve ${metaB.shortName} temel sonuçta "${opA.verdictType}" hükmünde birleşir.`,
    );
  }

  if (metaA.group === metaB.group) {
    similarities.push(
      `Ortak Gelenek Zemini: Her iki ekol de "${metaA.group}" çatısı altında yer alır.`,
    );
  }

  if (sharedPillars.length > 0) {
    similarities.push(
      `Ortak Delil Dayanakları: ${sharedPillars.join(', ')} araçlarını müştereken kullanırlar.`,
    );
  }

  if (!isSameVerdict) {
    differences.push(
      `Doğrudan Hüküm Ayrışması: ${metaA.shortName} "${opA.verdictType}" sonucuna varırken, ${metaB.shortName} "${opB.verdictType}" hükmünü benimser.`,
    );
  } else {
    differences.push(
      `Şart ve Kapsam Nüansı: Aynı hüküm kategorisinde buluşsalar da uygulama şartları, istisnalar ve fıkhî gerekçelendirme bakımından ayrışırlar.`,
    );
  }

  differences.push(`İhtilâfın Kök Ekseni: ${issue.corePivot}`);

  if (onlyAPillars.length > 0 || onlyBPillars.length > 0) {
    const parts: string[] = [];
    if (onlyAPillars.length > 0) {
      parts.push(`${metaA.shortName} ekolünde ${onlyAPillars.join(', ')}`);
    }
    if (onlyBPillars.length > 0) {
      parts.push(`${metaB.shortName} ekolünde ${onlyBPillars.join(', ')}`);
    }
    differences.push(`Metodolojik Ağırlık Farkı: ${parts.join('; ')} öne çıkar.`);
  }

  return {
    schoolA,
    schoolB,
    isSameVerdict,
    alignmentLabel: isSameVerdict
      ? 'Ana Hükümde Benzerlik · Gerekçede Nüans'
      : 'Hüküm Derecesinde Ayrışma',
    similarities,
    differences,
    sharedPillars,
    onlyAPillars,
    onlyBPillars,
  };
}

/**
 * Compact similarity vs divergence summary for a single FiqhMesele row in the 200-mesele 4-school matrix.
 */
export function summarizeFourSchoolRow(mesele: FiqhMesele): FourSchoolRowComparison {
  const analysis = analyzeComparativeMadhhabs(mesele);
  const { synthesis, otherSchools, hanefi } = analysis;

  const sameAsHanefi = otherSchools.filter((s) => s.alignment === 'ittifak').map((s) => s.name);
  const partialFromHanefi = otherSchools.filter((s) => s.alignment === 'kismi').map((s) => s.name);
  const opposingHanefi = otherSchools.filter((s) => s.alignment === 'ayrisma').map((s) => s.name);

  let statusLabel: FourSchoolRowComparison['statusLabel'];
  if (synthesis.ittifakCount === 3 || mesele.consensusStatus === 'İttifakla Sabit') {
    statusLabel = 'Dört Mezhep Yakın / İttifak';
  } else if (synthesis.ayrismaCount >= 2) {
    statusLabel = 'Belirgin Mezhep Ayrışması';
  } else {
    statusLabel = 'Çoğunluk Ortak · Kısmi Ayrışma';
  }

  let agreementSummary: string;
  if (sameAsHanefi.length === 3) {
    agreementSummary = `Dört mezhep temel hüküm yönünde (${hanefi.hukumCategory}) buluşur.`;
  } else if (sameAsHanefi.length > 0) {
    agreementSummary = `Hanefî ile ${sameAsHanefi.join(' ve ')} temel hükümde yakın çizgide buluşur.`;
  } else {
    // Check if the other 3 share polarity among themselves
    const polSet = new Set(otherSchools.map((s) => s.polarity));
    if (polSet.size === 1) {
      agreementSummary = `Cumhur (Şâfiî, Mâlikî ve Hanbelî) ortak hüküm çizgisinde (${otherSchools[0].hukumCategory}) birleşir.`;
    } else {
      agreementSummary = `Ortak nass (${hanefi.primaryTextSummary}) üzerinde usûlî paylaşım mevcuttur.`;
    }
  }

  let divergenceSummary: string;
  if (opposingHanefi.length > 0) {
    divergenceSummary = `${opposingHanefi.join(', ')} temel hükümde Hanefî çizgisinden ayrılır${
      partialFromHanefi.length > 0 ? `; ${partialFromHanefi.join(', ')} şartlarda farklılaşır.` : '.'
    }`;
  } else if (partialFromHanefi.length > 0) {
    divergenceSummary = `${partialFromHanefi.join(', ')} derece, şart veya uygulama sınırlarında farklılaşır.`;
  } else {
    divergenceSummary = 'Temel hüküm ortak olup farklılaşma delil önceliği ve fer’î şartlardadır.';
  }

  return {
    statusLabel,
    agreementSummary,
    divergenceSummary,
    sharedPillars: synthesis.sharedEvidencePillars,
    distinctivePillars: synthesis.distinctiveOtherPillars,
  };
}

// --- Pairwise Polarity Helpers for the 200-Mesele 4-School Proximity Matrix ---
const SUMMARY_STOP_WORDS = new Set([
  've',
  'veya',
  'ile',
  'için',
  'göre',
  'olan',
  'olarak',
  'bir',
  'bu',
  'de',
  'da',
  'ancak',
  'fakat',
  'kabul',
  'edilir',
  'görülür',
  'sayılır',
  'hâlinde',
  'halinde',
]);

function summaryTokens(text: string): Set<string> {
  const words = text
    .toLocaleLowerCase('tr')
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .split(/\s+/)
    .filter((w) => w.length >= 4 && !SUMMARY_STOP_WORDS.has(w));
  return new Set(words);
}

function tokenOverlapRatio(a: string, b: string): number {
  const setA = summaryTokens(a);
  const setB = summaryTokens(b);
  if (setA.size === 0 || setB.size === 0) return 0;
  let shared = 0;
  for (const w of setA) {
    if (setB.has(w)) shared += 1;
  }
  const union = setA.size + setB.size - shared;
  return union === 0 ? 0 : shared / union;
}

function polarityRelation(
  polA: HukumPolarity,
  polB: HukumPolarity,
  summaryA?: string,
  summaryB?: string,
): 'benzer' | 'kismi' | 'ayri' {
  if (polA === polB) {
    if (polA === 'conditional' && summaryA && summaryB) {
      return tokenOverlapRatio(summaryA, summaryB) >= 0.16 ? 'benzer' : 'kismi';
    }
    return 'benzer';
  }
  const oppositePairs: [HukumPolarity, HukumPolarity][] = [
    ['permissive', 'prohibitive'],
    ['permissive', 'obligatory'],
    ['obligatory', 'prohibitive'],
    ['recommended', 'prohibitive'],
  ];
  for (const [x, y] of oppositePairs) {
    if ((polA === x && polB === y) || (polA === y && polB === x)) {
      return 'ayri';
    }
  }
  return 'kismi';
}

function verdictRelation(vA: RulingBadgeType, vB: RulingBadgeType): 'benzer' | 'kismi' | 'ayri' {
  if (vA === vB) return 'benzer';
  const adjacentGroups: [RulingBadgeType, RulingBadgeType][] = [
    ['Farz / Vacip', 'Sünnet / Müstehap'],
    ['Sünnet / Müstehap', 'Caiz / Mübah'],
    ['Caiz / Mübah', 'Şartlı / Tafsilatlı'],
    ['Farz / Vacip', 'Şartlı / Tafsilatlı'],
    ['Mekruh', 'Haram / Bâtıl'],
    ['Mekruh', 'Şartlı / Tafsilatlı'],
  ];
  for (const [x, y] of adjacentGroups) {
    if ((vA === x && vB === y) || (vA === y && vB === x)) {
      return 'kismi';
    }
  }
  return 'ayri';
}

function proximityLabelFor(percent: number): PairwiseMatrixCell['proximityLabel'] {
  if (percent >= 65) return 'Yüksek Yakınlık';
  if (percent >= 42) return 'Orta Yakınlık';
  return 'Belirgin Ayrışma';
}

export function pairKey(a: ExtendedMadhhabId, b: ExtendedMadhhabId): string {
  return `${a}__${b}`;
}

/**
 * Computes an empirical pairwise similarity matrix across either:
 * - 'four-200': All 200 FiqhMesele for Hanefî, Şâfiî, Mâlikî, Hanbelî
 * - 'eight-21': All 21 deep MultiSchoolIssue entries for all 8 schools
 */
export function computePairwiseSimilarityMatrix(
  dataset: 'four-200' | 'eight-21',
  domain: 'Tümü' | FiqhDomain,
): PairwiseMatrixResult {
  const schools: ExtendedMadhhabId[] =
    dataset === 'four-200' ? [...FOUR_SUNNI_IDS] : [...EXTENDED_MADHHAB_ORDER];

  const cells: Record<string, PairwiseMatrixCell> = {};
  let totalIssues = 0;

  if (dataset === 'four-200') {
    const subset = FIQH_MESELELER.filter((m) => domain === 'Tümü' || m.domain === domain);
    totalIssues = subset.length;

    // Pre-analyze each mesele once for speed
    const analyzed = subset.map((m) => {
      const res = analyzeComparativeMadhhabs(m);
      const polBySchool: Record<MadhhabId, HukumPolarity> = {
        hanefi: res.hanefi.polarity,
        safii: res.otherSchools.find((s) => s.madhhab === 'safii')!.polarity,
        maliki: res.otherSchools.find((s) => s.madhhab === 'maliki')!.polarity,
        hanbeli: res.otherSchools.find((s) => s.madhhab === 'hanbeli')!.polarity,
      };
      return { mesele: m, polBySchool };
    });

    for (const sA of schools as MadhhabId[]) {
      for (const sB of schools as MadhhabId[]) {
        if (sA === sB) {
          cells[pairKey(sA, sB)] = {
            schoolA: sA,
            schoolB: sB,
            totalIssues,
            similarCount: totalIssues,
            partialCount: 0,
            divergentCount: 0,
            similarityPercent: 100,
            proximityLabel: 'Yüksek Yakınlık',
          };
          continue;
        }
        let similarCount = 0;
        let partialCount = 0;
        let divergentCount = 0;
        for (const item of analyzed) {
          if (item.mesele.consensusStatus === 'İttifakla Sabit') {
            similarCount += 1;
            continue;
          }
          const rel = polarityRelation(
            item.polBySchool[sA],
            item.polBySchool[sB],
            item.mesele.opinions[sA].rulingSummary,
            item.mesele.opinions[sB].rulingSummary,
          );
          if (rel === 'benzer') similarCount += 1;
          else if (rel === 'kismi') partialCount += 1;
          else divergentCount += 1;
        }
        const weighted = totalIssues === 0 ? 0 : Math.round(((similarCount + partialCount * 0.45) / totalIssues) * 100);
        cells[pairKey(sA, sB)] = {
          schoolA: sA,
          schoolB: sB,
          totalIssues,
          similarCount,
          partialCount,
          divergentCount,
          similarityPercent: weighted,
          proximityLabel: proximityLabelFor(weighted),
        };
      }
    }
  } else {
    const subset = MULTI_SCHOOL_ISSUES.filter((i) => domain === 'Tümü' || i.domain === domain);
    totalIssues = subset.length;

    for (const sA of schools) {
      for (const sB of schools) {
        if (sA === sB) {
          cells[pairKey(sA, sB)] = {
            schoolA: sA,
            schoolB: sB,
            totalIssues,
            similarCount: totalIssues,
            partialCount: 0,
            divergentCount: 0,
            similarityPercent: 100,
            proximityLabel: 'Yüksek Yakınlık',
          };
          continue;
        }
        let similarCount = 0;
        let partialCount = 0;
        let divergentCount = 0;
        for (const issue of subset) {
          const rel = verdictRelation(issue.schools[sA].verdictType, issue.schools[sB].verdictType);
          if (rel === 'benzer') similarCount += 1;
          else if (rel === 'kismi') partialCount += 1;
          else divergentCount += 1;
        }
        const weighted = totalIssues === 0 ? 0 : Math.round(((similarCount + partialCount * 0.45) / totalIssues) * 100);
        cells[pairKey(sA, sB)] = {
          schoolA: sA,
          schoolB: sB,
          totalIssues,
          similarCount,
          partialCount,
          divergentCount,
          similarityPercent: weighted,
          proximityLabel: proximityLabelFor(weighted),
        };
      }
    }
  }

  let closestPair: PairwiseMatrixCell | null = null;
  let mostDivergentPair: PairwiseMatrixCell | null = null;
  for (let i = 0; i < schools.length; i += 1) {
    for (let j = i + 1; j < schools.length; j += 1) {
      const cell = cells[pairKey(schools[i], schools[j])];
      if (!cell || cell.totalIssues === 0) continue;
      if (!closestPair || cell.similarityPercent > closestPair.similarityPercent) {
        closestPair = cell;
      }
      if (!mostDivergentPair || cell.similarityPercent < mostDivergentPair.similarityPercent) {
        mostDivergentPair = cell;
      }
    }
  }

  return {
    schools,
    totalIssues,
    cells,
    closestPair,
    mostDivergentPair,
  };
}

/**
 * Returns the exact issue-by-issue list of Similarities vs Differences for a chosen pair (A, B).
 */
export function getPairwiseIssueBreakdown(
  dataset: 'four-200' | 'eight-21',
  domain: 'Tümü' | FiqhDomain,
  schoolA: ExtendedMadhhabId,
  schoolB: ExtendedMadhhabId,
): PairwiseIssueBreakdownItem[] {
  if (dataset === 'four-200') {
    const aId = (FOUR_SUNNI_IDS.includes(schoolA) ? schoolA : 'hanefi') as MadhhabId;
    const bId = (FOUR_SUNNI_IDS.includes(schoolB) ? schoolB : 'safii') as MadhhabId;
    const subset = FIQH_MESELELER.filter((m) => domain === 'Tümü' || m.domain === domain);

    return subset.map((m) => {
      const res = analyzeComparativeMadhhabs(m);
      const getInfo = (id: MadhhabId) => {
        if (id === 'hanefi') {
          return { pol: res.hanefi.polarity, cat: res.hanefi.hukumCategory };
        }
        const found = res.otherSchools.find((s) => s.madhhab === id)!;
        return { pol: found.polarity, cat: found.hukumCategory };
      };
      const infoA = getInfo(aId);
      const infoB = getInfo(bId);
      const rel: 'benzer' | 'kismi' | 'ayri' =
        m.consensusStatus === 'İttifakla Sabit'
          ? 'benzer'
          : polarityRelation(
              infoA.pol,
              infoB.pol,
              m.opinions[aId].rulingSummary,
              m.opinions[bId].rulingSummary,
            );

      return {
        id: m.id,
        code: m.code,
        title: m.title,
        domain: m.domain,
        relation: rel,
        relationLabel:
          rel === 'benzer'
            ? 'Ana Hükümde Benzer'
            : rel === 'kismi'
              ? 'Şart / Derecede Nüans'
              : 'Hükümde Ayrışma',
        rulingA: m.opinions[aId].rulingSummary,
        rulingB: m.opinions[bId].rulingSummary,
        verdictA: infoA.cat,
        verdictB: infoB.cat,
        linkedMeseleId: m.id,
      };
    });
  }

  const subset = MULTI_SCHOOL_ISSUES.filter((i) => domain === 'Tümü' || i.domain === domain);
  return subset.map((issue) => {
    const opA = issue.schools[schoolA];
    const opB = issue.schools[schoolB];
    const rel = verdictRelation(opA.verdictType, opB.verdictType);
    return {
      id: issue.id,
      code: issue.code,
      title: issue.title,
      domain: issue.domain,
      relation: rel,
      relationLabel:
        rel === 'benzer'
          ? 'Aynı Hüküm Kategorisi'
          : rel === 'kismi'
            ? 'Derece / Şart Farkı'
            : 'Zıt / Ayrışan Hüküm',
      rulingA: opA.ruling,
      rulingB: opB.ruling,
      verdictA: opA.verdictType,
      verdictB: opB.verdictType,
      linkedMeseleId: issue.linkedMeseleId,
    };
  });
}

export function getSchoolDisplayName(id: ExtendedMadhhabId): string {
  if (id === 'hanefi' || id === 'safii' || id === 'maliki' || id === 'hanbeli') {
    return MADHHAB_META[id].name;
  }
  return EXTENDED_MADHHAB_META[id].name;
}
