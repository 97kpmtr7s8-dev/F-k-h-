import { FIQH_GLOSSARY } from './libraryAndGlossary';
import { SCHOLARLY_GLOSSARY_EK } from './scholarlyTermsEk';
import type { FiqhMesele, GlossaryTerm } from '../types/fiqh';

export interface ScholarlyGlossaryEntry extends GlossaryTerm {
  /** Normalized stems (lowercase, diacritic-folded) used for inline text matching */
  aliases: string[];
  /**
   * When true, aliases only match as standalone words (or followed by an apostrophe + suffix),
   * preventing accidental prefix matches on unrelated words (e.g. "cem" vs "cemaat").
   */
  strictBoundary?: boolean;
}

/**
 * Additional core fiqh & usul terms frequently appearing across MeseleDetailView
 * beyond the 24 archive glossary entries in FIQH_GLOSSARY.
 */
const EXTENDED_TERMS: ScholarlyGlossaryEntry[] = [
  {
    id: 'mefsedet',
    term: 'Mefsedet',
    arabic: 'المفسدة',
    root: 'f-s-d',
    domain: 'Usûl & Makâsıd',
    definition:
      'Din, can, akıl, nesil veya mal gibi şer’î gayelere zarar veren her türlü bozulma, kötülük ve toplumsal sakınca.',
    nuance:
      'Mecelle’nin 30. maddesi uyarınca "Def’-i mefâsid celb-i menâfi’den evlâdır" (zararın önlenmesi, menfaat elde etmekten önceliklidir).',
    aliases: ['mefsedet', 'mefasid'],
  },
  {
    id: 'maslahat',
    term: 'Maslahat / İstislâh',
    arabic: 'المصلحة المرسلة',
    root: 's-l-h',
    domain: 'Usûl & Makâsıd',
    definition:
      'Şeriatın temel gayelerine uygun düşen, toplum veya birey için gerçek fayda sağlayan yahut zararı gideren kamu yararı ölçütü.',
    nuance:
      'Mâlikî ve Hanbelî usûlünde hakkında özel bir nass bulunmayan alanlarda "maslahat-ı mürsele" müstakil bir ictihâd kaynağıdır.',
    aliases: ['maslahat-i mursele', 'maslahat', 'mesalih', 'istislah', 'istıslah'],
  },
  {
    id: 'sedd-i-zerai',
    term: 'Sedd-i Zerâi’',
    arabic: 'سد الذرائع',
    root: 'z-r-a',
    domain: 'Usûl',
    definition:
      'Aslen mubah görünse bile uygulamada kesin veya galip ihtimalle harama ve mefsedete yol açan vesilelerin önünü kapatma ilkesi.',
    nuance:
      'Mâlikî ve Hanbelî mezheplerinde özellikle ribâya kapı aralayan hileli işlemlere karşı temel koruma mekanizmasıdır.',
    aliases: ['sedd-i zerai', 'seddi zerai', 'zerai'],
  },
  {
    id: 'kiyas',
    term: 'Kıyâs',
    arabic: 'القياس',
    root: 'k-y-s',
    domain: 'Usûl',
    definition:
      'Hakkında açık nass bulunmayan yeni bir meselenin (fer’), aralarındaki ortak illet sebebiyle nassla sabit aslî meselenin (asl) hükmüne bağlanması.',
    nuance:
      'Ehl-i Sünnet fıkıh mezheplerinin ittifakla kabul ettiği dört aslî delilden biridir; Zâhirîler (İbn Hazm) kıyası reddeder.',
    aliases: ['kıyas', 'kiyas'],
  },
  {
    id: 'icma',
    term: 'İcmâ',
    arabic: 'الإجماع',
    root: 'c-m-a',
    domain: 'Usûl',
    definition:
      'Hz. Peygamber’in vefatından sonraki herhangi bir asırda İslam ümmetinin müçtehit âlimlerinin şer’î bir hüküm üzerinde görüş birliğine varması.',
    aliases: ['icma'],
  },
  {
    id: 'istishab',
    term: 'İstishâb',
    arabic: 'الاستصحاب',
    root: 's-h-b',
    domain: 'Usûl',
    definition:
      'Geçmişte varlığı kesin olarak sabit olan bir durumun veya hükmün, değiştiğine dair yeni bir delil bulunmadıkça mevcut hâlde de devam ettiğine hükmetmek.',
    nuance:
      'Şâfiî ve Hanbelî usûlünde geniş uygulama alanı bulur; "eşyada asıl olan ibâhadır" ilkesi istishâba dayanır.',
    aliases: ['istishab', 'istishap'],
  },
  {
    id: 'orf',
    term: 'Örf ve Âdet',
    arabic: 'العرف والعادة',
    root: 'a-r-f',
    domain: 'Usûl',
    definition:
      'Nasslara aykırı olmamak şartıyla toplumun veya ticaret çevrelerinin benimseyip sürekli uyguladığı, hukukî yorum ve akitlerde belirleyici kabul edilen yerleşik teamül.',
    nuance:
      'Mecelle md. 36: "Âdet muhakkemdir" ve md. 45: "Örf ile ta’yîn nass ile ta’yîn gibidir."',
    aliases: ['örf', 'teamül'],
  },
  {
    id: 'zaruret',
    term: 'Zarûret',
    arabic: 'الضرورة',
    root: 'd-r-r',
    domain: 'Usûl & Makâsıd',
    definition:
      'Kişinin din, can, akıl, nesil veya mal emniyetini ciddi tehlikeye sokan, giderilmediğinde helâke yahut ağır zarara yol açacak zorlayıcı hâl.',
    nuance:
      'Zaruretler memnu (yasak) olan şeyleri mubah kılar ancak kendi miktarıyla sınırlı kalır (Mecelle md. 21–22).',
    aliases: ['zaruret', 'ızdırar', 'izdirar'],
  },
  {
    id: 'hacet',
    term: 'Hâcet',
    arabic: 'الحاجة',
    root: 'h-v-c',
    domain: 'Usûl & Makâsıd',
    definition:
      'Zaruret derecesine varmamakla birlikte karşılanmadığında fert veya toplum için ciddi darlık ve meşakkat doğuran genel veya özel ihtiyaç hâli.',
    nuance:
      'Mecelle md. 32: "Hâcet umûmî olsun husûsî olsun zaruret menzilesine tenzil olunur." Selem ve istisnâ’ akitleri hâcet gerekçesiyle meşru kılınmıştır.',
    aliases: ['hacet'],
  },
  {
    id: 'mesakkat',
    term: 'Meşakkat ve Teysîr',
    arabic: 'المشقة والتيسير',
    root: 'ş-k-k',
    domain: 'Usûl & Kaideler',
    definition:
      'Mükellefin olağan takatini aşan güçlük (meşakkat) ve şeriatın bu güçlüğü gidermek üzere getirdiği kolaylaştırma (teysîr) prensibi.',
    nuance:
      'Mecelle md. 17: "Meşakkat teysîri celb eder." Yolculukta namazın kısaltılması ve teyemmüm bunun temel örnekleridir.',
    aliases: ['meşakkat', 'teysir', 'harac'],
  },
  {
    id: 'nass',
    term: 'Nass',
    arabic: 'النص',
    root: 'n-s-s',
    domain: 'Usûl',
    definition:
      'Kur’ân-ı Kerîm âyeti veya sahih Sünnet metni; usûlde ayrıca yalnızca tek bir mânaya açık ve kesin biçimde delâlet eden şer’î ifade.',
    aliases: ['nass', 'naslar', 'nasların', 'naslara', 'nasla', 'nasta'],
  },
  {
    id: 'muctehid',
    term: 'Müçtehit',
    arabic: 'المجتهد',
    root: 'c-h-d',
    domain: 'Usûl',
    definition:
      'Kur’ân, Sünnet, Arap dili ve usûl ilimlerinde yetkinleşerek şer’î delillerden doğrudan amelî hüküm istinbat edebilme ehliyetine sahip fakih.',
    aliases: ['müctehid', 'müçtehid', 'müçtehit', 'müctehit'],
  },
  {
    id: 'rukun',
    term: 'Rükün',
    arabic: 'الركن',
    root: 'r-k-n',
    domain: 'Usûl',
    definition:
      'Bir ibadet veya hukukî işlemin mahiyetine dâhil olan, yokluğu hâlinde o işlemin şer’an hiç vücut bulmadığı kurucu temel unsur.',
    nuance:
      'Şarttan farkı, rüknün işlemin bizzat iç yapısına ait olmasıdır (örneğin namazda kıyam ve secde rükün, abdest ise şarttır).',
    aliases: ['rükün', 'rükn', 'erkan'],
  },
  {
    id: 'sihhat',
    term: 'Sıhhat',
    arabic: 'الصحة',
    root: 's-h-h',
    domain: 'Usûl',
    definition:
      'Bir ibadetin veya hukukî sözleşmenin bütün rükün ve şartlarını eksiksiz taşıyarak şer’î sonuçlarını (borcun düşmesi veya mülkiyet devri) geçerli biçimde doğurması.',
    aliases: ['sıhhat'],
  },
  {
    id: 'beraet-i-asliyye',
    term: 'Berâet-i Asliyye',
    arabic: 'البراءة الأصلية',
    root: 'b-r-e',
    domain: 'Usûl & Kaideler',
    definition:
      'İnsanın doğuştan borçsuz, suçsuz ve yükümlülükten âri olması; aksine geçerli delil getirilmedikçe bu aslî masumiyetin korunması.',
    nuance: 'Mecelle md. 8: "Berâet-i zimmet asıldır."',
    aliases: ['beraet-i asliyye', 'beraet-i zimmet', 'beraet'],
  },
  {
    id: 'akit',
    term: 'Akit (Akd)',
    arabic: 'العقد',
    root: 'a-k-d',
    domain: 'Muamelat',
    definition:
      'İki tarafın karşılıklı ve birbirine uygun irade beyanlarının (îcab ve kabul) hukukî bir sonuç doğuracak biçimde bağlanması; sözleşme.',
    aliases: ['akit', 'akid', 'akd'],
  },
  {
    id: 'bey-bil-vefa',
    term: 'Bey’ bi’l-Vefâ',
    arabic: 'بيع الوفاء',
    root: 'v-f-y',
    domain: 'Muamelat',
    definition:
      'Satıcının bedeli geri ödediğinde malını geri alma şartıyla yaptığı satış işlemi; Hanefî geleneğinde faizsiz finansman ve teminat ihtiyacına çözüm olarak geliştirilmiştir.',
    nuance:
      'Hanefîler vefâ satışını satış ile rehin arasında mürekkep bir akit sayarken, cumhur faize vesile olma ihtimaliyle geçersiz görür.',
    aliases: ["bey' bi'l-vefa", 'bey bil-vefa', 'vefa satışı', 'vefaen'],
  },
  {
    id: 'bey',
    term: 'Bey’ (Satım Akdi)',
    arabic: 'البيع',
    root: 'b-y-a',
    domain: 'Muamelat',
    definition:
      'Malın mülkiyetini tarafların rızasıyla bedel karşılığında devretme sözleşmesi; İslam borçlar hukukunun en temel muamele modelidir.',
    aliases: ["bey'", 'bey-i'],
    strictBoundary: true,
  },
  {
    id: 'icare',
    term: 'İcâre',
    arabic: 'الإجارة',
    root: 'e-c-r',
    domain: 'Muamelat',
    definition:
      'Belirli ve meşru bir menfaati (konut, araç kullanımı veya işgücü) belirli bir bedel ve süre karşılığında temlik eden kira ve hizmet sözleşmesi.',
    aliases: ['icare', 'icar'],
  },
  {
    id: 'rehin',
    term: 'Rehin',
    arabic: 'الرهن',
    root: 'r-h-n',
    domain: 'Muamelat',
    definition:
      'Bir alacağın teminatı olarak malî değeri olan bir eşyanın alacaklı veya güvenilir üçüncü kişi (adl) nezdinde alıkonulması sözleşmesi.',
    aliases: ['rehin', 'rehn'],
  },
  {
    id: 'karz',
    term: 'Karz (Karz-ı Hasen)',
    arabic: 'القرض الحسن',
    root: 'k-r-d',
    domain: 'Muamelat',
    definition:
      'Mislî bir malı veya parayı, mislini geri almak üzere hiçbir fazlalık ve çıkar şartı koşmadan karşılıksız ödünç verme akdi.',
    nuance:
      'Karz ilişkisinde borç verene önceden şart koşulan her türlü menfaat fıkıhta ribâ sayılır.',
    aliases: ['karz-ı hasen', 'karz-i hasen', 'karz'],
  },
  {
    id: 'vedia',
    term: 'Vedîa',
    arabic: 'الوديعة',
    root: 'v-d-a',
    domain: 'Muamelat',
    definition:
      'Bir malın korunması amacıyla başka bir kimseye emanet olarak bırakılması sözleşmesi; kasır ve kusur bulunmadıkça emanetçi tazminle sorumlu tutulmaz.',
    aliases: ['vedia'],
  },
  {
    id: 'muhayyerlik',
    term: 'Muhayyerlik (Hıyâr)',
    arabic: 'الخيار',
    root: 'h-y-r',
    domain: 'Muamelat',
    definition:
      'Sözleşme taraflarından birine veya her ikisine akdi kesinleştirme yahut belirli şartlar altında tek taraflı feshetme (cayma) yetkisi veren hukukî hak.',
    nuance:
      'Meclis, şart, ayıp ve görme (rü’yet) muhayyerliği modern tüketici cayma haklarının klasik fıkıhtaki temel karşılıklarıdır.',
    aliases: ['muhayyerlik', 'muhayyer', 'hıyar', 'hiyar'],
  },
  {
    id: 'tazmin',
    term: 'Tazmîn (Damân)',
    arabic: 'الضمان والتضمين',
    root: 'd-m-n',
    domain: 'Muamelat',
    definition:
      'Haksız fiil, kusur veya sözleşmeye aykırılık sebebiyle başkasının malına yahut şahsına verilen zararın misli veya kıymetiyle telafi edilmesi yükümlülüğü.',
    aliases: ['tazmin', 'daman'],
  },
  {
    id: 'teverruk',
    term: 'Teverruk',
    arabic: 'التورق',
    root: 'v-r-k',
    domain: 'Muamelat',
    definition:
      'Nakit ihtiyacı olan kişinin bir malı vadeli olarak satın alıp, ilk satıcı dışındaki üçüncü bir tarafa peşin fiyatla satarak likidite sağlaması işlemi.',
    aliases: ['teverruk'],
  },
  {
    id: 'iyne',
    term: 'Îyne Satışı',
    arabic: 'بيع العينة',
    root: 'a-y-n',
    domain: 'Muamelat',
    definition:
      'Bir malı vadeli ve yüksek fiyatla satıp hemen ardından aynı malı aynı kişiden daha düşük peşin bedelle geri almak; cumhura göre ribâya hile olduğu için bâtıldır.',
    aliases: ['iyne', 'ine satışı'],
  },
  {
    id: 'mulkiyet',
    term: 'Mülkiyet (Milk)',
    arabic: 'الملكية',
    root: 'm-l-k',
    domain: 'Eşya Hukuku',
    definition:
      'Şer’î engel bulunmadıkça sahibine bir mal üzerinde tek başına tasarruf, faydalanma ve başkalarını engelleme yetkisi tanıyan aslî hak.',
    aliases: ['mülkiyet'],
  },
  {
    id: 'kasr',
    term: 'Kasr (Seferîlikte Kısaltma)',
    arabic: 'قصر الصلاة',
    root: 'k-s-r',
    domain: 'İbadet',
    definition:
      'Şer’î sefer mesafesine (~90 km) çıkan yolcunun dört rekâtlı farz namazları (öğle, ikindi, yatsı) iki rekât olarak kılması ruhsatı veya azîmeti.',
    aliases: ['kasr'],
  },
  {
    id: 'cem',
    term: 'Cem’ (Namazları Birleştirme)',
    arabic: 'الجمع بين الصلاتين',
    root: 'c-m-a',
    domain: 'İbadet',
    definition:
      'Yolculuk, yağmur veya şiddetli özür hâllerinde öğle ile ikindiyi yahut akşam ile yatsıyı birinin vaktinde (cem’-i takdîm veya cem’-i te’hîr) peş peşe kılmak.',
    aliases: ["cem'", 'cem-i takdim', 'cem-i tehir', 'cem etmek', 'cem edilmesi', 'cem'],
    strictBoundary: true,
  },
  {
    id: 'nisab',
    term: 'Nisâb',
    arabic: 'النصاب',
    root: 'n-s-b',
    domain: 'İbadet',
    definition:
      'Zekât, kurban ve fitre gibi malî yükümlülüklerin farz veya vâcip olabilmesi için temel ihtiyaçlar ve borçlar dışında ulaşılması gereken asgarî zenginlik ölçüsü (80,18–85 gr altın eşdeğeri).',
    aliases: ['nisab', 'nisap'],
  },
  {
    id: 'keffaret',
    term: 'Keffâret',
    arabic: 'الكفارة',
    root: 'k-f-r',
    domain: 'İbadet',
    definition:
      'Ramazan orucunu kasten bozma veya yeminini bozma gibi belirli ihlallerin mânevî ve hukukî telafisi için şeriatça tayin edilen ibadet ve infak yükümlülüğü.',
    aliases: ['keffaret', 'kefaret'],
  },
  {
    id: 'veli',
    term: 'Velî / Velâyet',
    arabic: 'الولي والولاية',
    root: 'v-l-y',
    domain: 'Aile Hukuku',
    definition:
      'Başkası adına hukukî işlem yapma veya nikâh akdine onay verme yetkisi ve bu yetkiyi taşıyan yakın akraba (baba vb.).',
    nuance:
      'Cumhura göre nikâhta velînin izni rükün/şart iken, Hanefî mezhebi akıllı ve bâliğ kadının kendi nikâhını akdedebileceğini kabul eder.',
    aliases: ['veli', 'velayet'],
  },
  {
    id: 'mehir',
    term: 'Mehir',
    arabic: 'المهر / الصداق',
    root: 'm-h-r',
    domain: 'Aile Hukuku',
    definition:
      'Evlilik akdiyle birlikte kocanın eşine vermekle yükümlü olduğu, tamamen kadının şahsî mülkiyetine geçen malî hak ve güvence.',
    aliases: ['mehir', 'mehr'],
  },
  {
    id: 'talak',
    term: 'Talâk',
    arabic: 'الطلاق',
    root: 't-l-k',
    domain: 'Aile Hukuku',
    definition:
      'Evlilik bağının şer’î usul ve sayılar çerçevesinde sona erdirilmesi (ric’î veya bâin boşama).',
    aliases: ['talak'],
  },
  {
    id: 'iddet',
    term: 'İddet',
    arabic: 'العدة',
    root: 'a-d-d',
    domain: 'Aile Hukuku',
    definition:
      'Boşanma veya eşin vefatı sonrasında kadının yeni bir evlilik yapmadan önce nesebin korunması ve evliliğe saygı gayesiyle beklemekle yükümlü olduğu şer’î süre.',
    aliases: ['iddet'],
  },
  {
    id: 'nafaka',
    term: 'Nafaka',
    arabic: 'النفقة',
    root: 'n-f-k',
    domain: 'Aile Hukuku',
    definition:
      'Evlilik, akrabalık veya velâyet bağı sebebiyle bir kimsenin bakmakla yükümlü olduğu kişilerin yiyecek, giyecek, barınma ve temel yaşam giderlerini karşılama sorumluluğu.',
    aliases: ['nafaka'],
  },
  {
    id: 'farz',
    term: 'Farz',
    arabic: 'الفرض',
    root: 'f-r-d',
    domain: 'Teklîfî Hüküm',
    definition:
      'Yapılması kat’î (kesin) şer’î delille emredilen yükümlülük; terk edilmesi sorumluluk doğurur, inkârı ise itikadî bakımdan ağır sonuç taşır.',
    aliases: ['farz'],
  },
  {
    id: 'vacip',
    term: 'Vâcip',
    arabic: 'الواجب',
    root: 'v-c-b',
    domain: 'Teklîfî Hüküm',
    definition:
      'Hanefî usûlünde zannî delille kesin olarak istenen yükümlülük (örneğin vitir namazı ve fitre); diğer üç mezhepte farz ile eşanlamlı kullanılır.',
    aliases: ['vacip', 'vacib'],
  },
  {
    id: 'mekruh',
    term: 'Mekrûh',
    arabic: 'المكروه',
    root: 'k-r-h',
    domain: 'Teklîfî Hüküm',
    definition:
      'Şâri’in kesin olmayan bir ifadeyle terk edilmesini istediği, yapılması hoş görülmeyen fiil (Hanefîlerde tahrîmen ve tenzîhen mekrûh şeklinde ikiye ayrılır).',
    aliases: ['mekruh'],
  },
  {
    id: 'mubah',
    term: 'Mübâh',
    arabic: 'المباح',
    root: 'b-v-h',
    domain: 'Teklîfî Hüküm',
    definition:
      'Mükellefin yapıp yapmamakta tamamen serbest bırakıldığı, şer’an yasaklanmamış ve emredilmemiş fiil.',
    aliases: ['mübah', 'mubah', 'ibaha'],
  },
  {
    id: 'haram',
    term: 'Haram (Tahrîm)',
    arabic: 'الحرام / التحريم',
    root: 'h-r-m',
    domain: 'Teklîfî Hüküm',
    definition:
      'Şâri’in kesin ve bağlayıcı bir hitapla (kat’î delille) terk edilmesini istediği fiil; işlenmesi günah ve hukukî müeyyide doğurur.',
    nuance:
      'Hanefî usûlünde haram yalnızca kat’î delille sabit olur; zannî delille kesin yasaklanan fiiller tahrîmen mekrûh sayılır.',
    aliases: ['haram', 'tahrim'],
  },
  {
    id: 'mendup',
    term: 'Mendûp (Müstehab)',
    arabic: 'المندوب / المستحب',
    root: 'n-d-b',
    domain: 'Teklîfî Hüküm',
    definition:
      'Şâri’in kesin ve bağlayıcı olmaksızın yapılmasını teşvik ettiği, yapıldığında sevap kazandıran ancak terkinde ceza bulunmayan fiil.',
    aliases: ['mendup', 'mendub', 'müstehab', 'müstehap', 'nedb'],
  },
  {
    id: 'tearuz',
    term: 'Teâruz (Teâruzü’l-Edille)',
    arabic: 'تعارض الأدلة',
    root: 'a-r-d',
    domain: 'Usûl',
    definition:
      'Aynı konuda ve aynı derecedeki iki şer’î delilin zahiren birbirine zıt hükümler gerektirir görünmesi hâli.',
    nuance:
      'Gerçek çelişki şeriatta muhaldir; zahirî teâruz cem’ ve te’lîf, tercih, nesih veya tesâkut sırasıyla giderilir.',
    aliases: ['tearuz'],
  },
  {
    id: 'nesih',
    term: 'Nesih (Nesh)',
    arabic: 'النسخ',
    root: 'n-s-h',
    domain: 'Usûl',
    definition:
      'Vahiy döneminde önce gelmiş bir şer’î hükmün, daha sonra nazil olan bir başka şer’î delille yürürlükten kaldırılması.',
    nuance:
      'Nesih iddiası için nassların tarihî sırasının kesin bilinmesi ve cem’ (uzlaştırma) imkânının bulunmaması şarttır.',
    aliases: ['nesih', 'nesh', 'mensuh', 'nasih'],
  },
  {
    id: 'delalet',
    term: 'Delâlet',
    arabic: 'الدلالة',
    root: 'd-l-l',
    domain: 'Usûl',
    definition:
      'Bir şer’î lafzın veya metnin, Arap dili ve usûl kuralları çerçevesinde işaret ettiği hukukî mâna ve hüküm çıkarma yolu.',
    nuance:
      'Hanefîler ibâre, işâret, delâletü’n-nass ve iktizâ; Mütekellimîn ise mantûk ve mefhûm tasnifini kullanır.',
    aliases: ['delalet'],
  },
  {
    id: 'tahsis',
    term: 'Tahsîs',
    arabic: 'التخصيص',
    root: 'h-s-s',
    domain: 'Usûl',
    definition:
      'Genel kapsamlı (âmm) bir şer’î lafzın uygulama alanının, başka bir sahih delille daraltılarak bazı fertlerinin hüküm dışına çıkarılması.',
    aliases: ['tahsis'],
  },
  {
    id: 'takyid',
    term: 'Takyîd (Mutlak–Mukayyed)',
    arabic: 'التقييد',
    root: 'k-y-d',
    domain: 'Usûl',
    definition:
      'Kayıtsız (mutlak) bir nass hükmünün, aynı konuda şart ve sınır koyan kayıtlı (mukayyed) bir başka nass ile sınırlandırılması.',
    aliases: ['takyid', 'mukayyed'],
  },
  {
    id: 'tahkikul-menat',
    term: 'Tahkîku’l-Menât',
    arabic: 'تحقيق المناط',
    root: 'n-v-t',
    domain: 'Usûl',
    definition:
      'Nass veya icmâ ile bilinen genel bir şer’î illetin ya da hükmün şartlarının, eldeki somut olayda fiilen mevcut olup olmadığını doğrulama işlemi.',
    nuance:
      'İmam Şâtıbî’ye göre kıyamete kadar sürecek olan en vazgeçilmez ictihad türüdür.',
    aliases: ["tahkiku'l-menat", "tahkikü'l-menat", 'tahkikul-menat', 'menat'],
  },
  {
    id: 'mealat',
    term: 'Meâlât (İ’tibârü’l-Meâl)',
    arabic: 'اعتبار المآلات',
    root: 'e-v-l',
    domain: 'Usûl & Makâsıd',
    definition:
      'Bir hüküm veya fiilin fiilen uygulanması hâlinde uzun vadede doğuracağı bireysel ve toplumsal sonuçları şer’î değerlendirmeye dâhil etme ilkesi.',
    nuance:
      'Sedd-i zerâi’, istihsan ve hiyel yasağı gibi ilkelerin makâsıd temelli üst çerçevesini oluşturur.',
    aliases: ['mealat', 'itibarü’l-meal', "itibaru'l-meal"],
  },
  {
    id: 'haber-i-vahid',
    term: 'Haber-i Vâhid',
    arabic: 'خبر الواحد',
    root: 'v-h-d',
    domain: 'Usûl',
    definition:
      'Tevâtür derecesine ulaşmayan, senedinin herhangi bir tabakasında bir veya birkaç sahih râvî tarafından nakledilen hadis rivayeti.',
    nuance:
      'Sübûtu zannî olmakla birlikte sahih olduğunda amelî hükümlerde hüccet kabul edilir; mezheplerin kabul şartlarında farklılıklar bulunur.',
    aliases: ['haber-i vahid', 'haberi vahid', 'ahad haber'],
  },
  {
    id: 'mutevatir',
    term: 'Mütevâtir',
    arabic: 'المتواتر',
    root: 'v-t-r',
    domain: 'Usûl',
    definition:
      'Yalan üzere birleşmeleri aklen mümkün olmayan kalabalık bir topluluğun, her nesilde aynı şekilde naklettiği ve kesin bilgi (kat’iyyü’s-sübût) ifade eden rivayet.',
    aliases: ['mütevatir', 'mutevatir', 'tevatur'],
  },
  {
    id: 'mefhum-i-muhalefet',
    term: 'Mefhûm-ı Muhâlefet',
    arabic: 'مفهوم المخالفة',
    root: 'h-l-f',
    domain: 'Usûl',
    definition:
      'Bir nassın belirli bir sıfat, şart veya sayı ile kayıtladığı hükmün, o kayıt bulunmayan durumlarda zıt hükme (aksine) işaret ettiğini kabul eden yorum yöntemi.',
    nuance:
      'Cumhur (Şâfiî, Mâlikî, Hanbelî) belirli şartlarla hüccet sayarken, Hanefî usûlü şer’î nasslarda mefhûm-ı muhâlefeti bağlayıcı delil kabul etmez.',
    aliases: ['mefhum-ı muhalefet', 'mefhum-i muhalefet', 'mefhumu muhalefet'],
  },
  {
    id: 'talil',
    term: 'Ta’lîl',
    arabic: 'التعليل',
    root: 'a-l-l',
    domain: 'Usûl',
    definition:
      'Şer’î hükümlerin dayandığı makul ve ölçülebilir gerekçeyi (illet) araştırarak yeni meselelere kıyas yoluyla hüküm üretme faaliyeti.',
    aliases: ["ta'lil", 'talil'],
  },
  {
    id: 'hikmet',
    term: 'Hikmet',
    arabic: 'الحكمة',
    root: 'h-k-m',
    domain: 'Usûl & Makâsıd',
    definition:
      'Şer’î bir hükmün konulmasıyla gözetilen nihai fayda ve maslahat; ölçülebilir olan illetten farklı olarak kişiye ve hâle göre değişebildiği için tek başına kıyasın dayanağı yapılmaz.',
    aliases: ['hikmet'],
  },
  {
    id: 'vazii-sebep',
    term: 'Sebep (Vaz’î Hüküm)',
    arabic: 'السبب',
    root: 's-b-b',
    domain: 'Vaz’î Hüküm',
    definition:
      'Şâri’in varlığını bir hükmün varlığına, yokluğunu da o hükmün yokluğuna alamet kıldığı açık ve ölçülebilir durum (örneğin vaktin girmesi namazın sebebidir).',
    aliases: ['sebeb-i nüzul', 'sebeb-i vürud'],
  },
  {
    id: 'vazii-mani',
    term: 'Mâni (Engel)',
    arabic: 'المانع',
    root: 'm-n-a',
    domain: 'Vaz’î Hüküm',
    definition:
      'Sebep ve şartlar mevcut olsa bile varlığı hâlinde şer’î hükmün doğmasını engelleyen hukukî durum (örneğin vârisin mûrisi öldürmesi mirasa mânidir).',
    aliases: ['mani', 'maniler', 'manisi'],
    strictBoundary: true,
  },
  {
    id: 'tevkifi',
    term: 'Tevkîfîlik',
    arabic: 'التوقيف',
    root: 'v-k-f',
    domain: 'Usûl',
    definition:
      'İbadetler gibi yalnızca vahiy ve Sünnetin bildirdiği şekil ve sınırlarla sabit olan, akıl veya örfle ekleme-çıkarma yapılamayan alan niteliği.',
    aliases: ['tevkifi', 'tevkifilik', 'taabbüdi', 'taabbudi'],
  },
  {
    id: 'mahall-i-niza',
    term: 'Tahrîrü Mahalli’n-Nizâ’',
    arabic: 'تحرير محل النزاع',
    root: 'n-z-a',
    domain: 'Usûl & Metodoloji',
    definition:
      'Bir fıkıh tartışmasında fakihlerin ittifak ettiği noktalarla ihtilafın tam olarak odaklandığı çekirdek meseleyi net biçimde ayrıştırma yöntemi.',
    aliases: ["mahall-i niza", "mahalli niza", "tahrirü'l-mahall", "tahriru'l-mahall"],
  },
  {
    id: 'zahirur-rivaye',
    term: 'Zâhirü’r-Rivâye',
    arabic: 'ظاهر الرواية',
    root: 'r-v-y',
    domain: 'Usûl & Metodoloji',
    definition:
      'Hanefî mezhebinin kurucu imamlarından (Ebû Hanîfe, Ebû Yûsuf, İmam Muhammed) mütevâtir veya meşhur yollarla İmam Muhammed’in altı temel eserinde aktarılan en sağlam rivayet tabakası.',
    aliases: ["zahirü'r-rivaye", "zahiru'r-rivaye", 'zahirur-rivaye'],
  },
  {
    id: 'osur',
    term: 'Öşür (Uşr)',
    arabic: 'العُشر',
    root: 'a-ş-r',
    domain: 'İbadet',
    definition:
      'Yağmur ve akarsu gibi tabiî yollarla sulanan tarım ürünlerinden onda bir (%10), emek ve masrafla sulananlardan ise yirmide bir (%5) oranında alınan toprak mahsulleri zekâtı.',
    nuance:
      'Ebû Hanîfe öşürde nisap şartı aramazken İmâmeyn ve Cumhur beş vesk (~653 kg) nisap şartı arar.',
    aliases: ['öşür', 'öşr', 'uşr'],
    strictBoundary: true,
  },
  {
    id: 'kefalet',
    term: 'Kefâlet',
    arabic: 'الكفالة',
    root: 'k-f-l',
    domain: 'Muamelat',
    definition:
      'Bir kimsenin başkasına ait bir borcun ödenmesini veya bir şahsın mahkemede hazır bulundurulmasını kendi zimmetini ekleyerek teminat altına alması akdi.',
    nuance:
      'Hanefîlerde alacaklı dilerse doğrudan kefile başvurabilir; Mâlikîlerde ise önce asıl borçluya müracaat esastır.',
    aliases: ['kefalet', 'kefil'],
  },
  {
    id: 'havale',
    term: 'Havâle',
    arabic: 'الحوالة',
    root: 'h-v-l',
    domain: 'Muamelat',
    definition:
      'Bir borcun, borçlunun (muhîl) zimmetinden üçüncü bir şahsın (muhâlün aleyh) zimmetine nakledilmesini sağlayan temlik/borç devri akdi.',
    nuance:
      'Hanefîlerde havale için alacaklının rızası şarttır; Hanbelîlerde ise borç ödeyebilecek durumdaki kişiye havalede alacaklının kabulü vacip görülür.',
    aliases: ['havale', 'muhalün aleyh', 'muhalun aleyh'],
  },
  {
    id: 'tefrik',
    term: 'Tefrîk (Kazâî Boşanma)',
    arabic: 'التفريق القضائي',
    root: 'f-r-k',
    domain: 'Aile',
    definition:
      'Şiddetli geçimsizlik, nafaka aczi, zarar (darar), gaiplik veya hastalık gibi meşru sebeplerle hâkimin evlilik birliğini sona erdirmesi.',
    aliases: ['tefrik', 'tefrîk'],
  },
  {
    id: 'hidane',
    term: 'Hidâne (Velâyet-i Terbiye)',
    arabic: 'الحضانة',
    root: 'h-d-n',
    domain: 'Aile',
    definition:
      'Boşanma veya ayrılık sonrasında küçük çocuğun bakım, gözetim ve temel terbiyesini üstlenme hakkı ve görevi.',
    nuance:
      'Dört mezhep de erken yaşlarda hidâne hakkının öncelikle anneye ait olduğu hususunda ittifak eder; yaş sınırı ve çocuğun tercih hakkı ihtilaflıdır.',
    aliases: ['hidane', 'hıdane'],
  },
  {
    id: 'lian',
    term: 'Liân (Mülâane)',
    arabic: 'اللعان',
    root: 'l-a-n',
    domain: 'Aile',
    definition:
      'Kocanın eşine zina isnat etmesi veya çocuğun nesebini reddetmesi hâlinde şahit getiremeyince, hâkim huzurunda eşlerin karşılıklı dört kez yemin ve beşincide lanet/gazap lafzıyla hükümleşmesi.',
    aliases: ['lian', 'mülaane', 'mulaane'],
    strictBoundary: true,
  },
  {
    id: 'nesep',
    term: 'Nesep (Soybağı)',
    arabic: 'النسب',
    root: 'n-s-b',
    domain: 'Aile',
    definition:
      'Çocuğun anne ve babasına olan hukukî soy bağı; miras, nafaka, velâyet ve evlenme engelleri bu bağa göre sabit olur.',
    nuance:
      'İslam hukukunda "el-Veledü li’l-firâş" (çocuk evlilik yatağına aittir) karinesi nesebin korunmasında esastır.',
    aliases: ['nesep', 'neseb'],
  },
  {
    id: 'ikrah',
    term: 'İkrâh (Zorlama) ve Mükreh',
    arabic: 'الإكراه',
    root: 'k-r-h',
    domain: 'Usûl & Aile',
    definition:
      'Bir kimseyi rızası olmadan, canına veya malına yönelik ciddi bir tehdit altında bir sözü söylemeye yahut bir fiili yapmaya mecbur bırakma durumu.',
    nuance:
      'Cumhur ikrâh altındaki (mükreh) kişinin boşamasını geçersiz sayarken Hanefîler talâk lafzının ciddiyeti sebebiyle geçerli kabul etmiştir.',
    aliases: ['ikrah', 'mükreh'],
  },
  {
    id: 'hul',
    term: 'Hul’ (Muhâlea)',
    arabic: 'الخلع',
    root: 'h-l-a',
    domain: 'Aile',
    definition:
      'Kadının genellikle aldığı mehri iade etmek veya bir bedel ödemek suretiyle kocasının rızasıyla yahut hâkim kararıyla evlilik birliğini sona erdirmesi.',
    aliases: ["hul'", 'muhalea', 'muhalaa'],
    strictBoundary: true,
  },
  {
    id: 'zevil-erham',
    term: 'Zevî’l-Erhâm',
    arabic: 'ذوو الأرحام',
    root: 'r-h-m',
    domain: 'Aile & Miras',
    definition:
      'Kur’ân’da hisseleri belirlenmiş (ashâbü’l-ferâiz) veya asabe sınıfından olmayan; teyze, hala, dayı ve kız çocuklarının evlatları gibi kan bağı bulunan yakın akrabalar.',
    aliases: ["zevi'l-erham", 'zevil-erham', 'ashabü’l-ferâiz', "ashabü'l-feraiz"],
  },
  {
    id: 'seru-men-kablena',
    term: 'Şer’u Men Kablenâ',
    arabic: 'شرع من قبلنا',
    root: 'ş-r-a',
    domain: 'Usûl',
    definition:
      'Önceki peygamberlere indirilip Kur’ân veya sahih Sünnet’te nesh edilmeksizin nakledilen şer’î hükümlerin Müslümanlar için de bağlayıcı olup olmadığı meselesi.',
    aliases: ["şer'u men kablena", 'şeru men kablena'],
  },
  {
    id: 'seferilik',
    term: 'Seferîlik (Yolculuk Hükmü)',
    arabic: 'السفر',
    root: 's-f-r',
    domain: 'İbadet',
    definition:
      'Belirli bir mesafeye (yaklaşık 80–90 km) yolculuk niyetiyle çıkan kişinin dört rekâtlı farz namazları iki rekât kılma ve orucu erteleme gibi ruhsatlardan faydalanma statüsü.',
    aliases: ['seferilik', 'seferi'],
  },
  {
    id: 'havl',
    term: 'Havl (Havelânü’l-Havl)',
    arabic: 'الحول',
    root: 'h-v-l',
    domain: 'İbadet',
    definition:
      'Zekâta tabi nisap miktarı malın üzerinden tam bir kamerî yılın (354 gün) geçmesi şartı.',
    aliases: ['havelan', 'havl'],
    strictBoundary: true,
  },
  {
    id: 'beyyine',
    term: 'Beyyine (İspat Delili)',
    arabic: 'البينة',
    root: 'b-y-n',
    domain: 'Usûl & Yargı',
    definition:
      'Yargılamada iddiasını ispat etmekle yükümlü olan davacının sunduğu şahitlik, ikrar, yazılı belge veya güçlü karine gibi hukukî delil.',
    nuance:
      'Mecelle md. 76: "Beyyine müddeî için ve yemin münkir üzerinedir."',
    aliases: ['beyyine'],
  },
  {
    id: 'mudarabe',
    term: 'Mudârabe (Emek-Sermaye Ortaklığı)',
    arabic: 'المضاربة',
    root: 'd-r-b',
    domain: 'Muamelat',
    definition:
      'Bir tarafın sermayesini, diğer tarafın ise işletme emeğini koyarak kârı anlaşılan oranda paylaştıkları, kusur olmaksızın oluşan malî zararın sermayedara ait olduğu İslamî ortaklık modeli.',
    aliases: ['mudarabe', 'mudaraba', 'kıraz'],
  },
  {
    id: 'musareke',
    term: 'Müşâreke (Şirket Ortaklığı)',
    arabic: 'المشاركة',
    root: 'ş-r-k',
    domain: 'Muamelat',
    definition:
      'Birden fazla ortağın sermaye ve/veya emek birleştirerek ticari faaliyette bulunduğu, kârın anlaşmaya, zararın ise sermaye payına göre paylaşıldığı ortaklık akdi.',
    aliases: ['müşareke', 'müşaraka'],
  },
];

/** Map existing FIQH_GLOSSARY terms from libraryAndGlossary.ts to normalized aliases */
const BASE_ALIAS_MAP: Record<string, string[]> = {
  ictihad: ['ictihad', 'ictihat', 'içtihad', 'içtihat'],
  'istihsan-term': ['istihsan'],
  makasid: ["makasıdü'ş-şeria", "makasidü'ş-şeria", 'makasıd', 'makasid'],
  illet: ['illet'],
  azimet: ['azimet'],
  ruhsat: ['ruhsat'],
  garar: ['garar-ı fahiş', 'garar-ı yesir', 'garar'],
  riba: ['riba-yı nesie', 'riba-yı fadl', 'riba', 'ribevi'],
  temlik: ['temlik'],
  kabz: ['hükmi kabz', 'kabz'],
  fasid: ['fasid akit', 'fasid', 'fasit'],
  batil: ['batıl akit', 'batıl', 'batil'],
  'selem-term': ['selem'],
  'istisna-term': ["istisna'", 'istisna'],
  murabaha: ['murabaha'],
  vekalet: ['vekalet'],
  sufa: ["şuf'a", 'şufa'],
  kefaet: ['kefaet'],
  telfik: ['telfik'],
  'mufta-bih': ['müfta bih'],
  'teavun-vakif': ['vakıf', 'vakf'],
  'umumul-belva': ["umumü'l-belva", "umumu'l-belva", 'umum-i belva'],
  istihale: ['istihale'],
  'siyaset-i-seriyye': ["siyaset-i şer'iyye", 'siyaset-i şeriyye'],
};

export const SCHOLARLY_GLOSSARY: ScholarlyGlossaryEntry[] = [
  ...FIQH_GLOSSARY.map((item) => ({
    ...item,
    aliases: BASE_ALIAS_MAP[item.id] ?? [normalizeString(item.term)],
  })),
  ...EXTENDED_TERMS,
  ...SCHOLARLY_GLOSSARY_EK,
];

/**
 * 1-to-1 character normalizer safe for Turkish dotted/dotless I (`İ`→`i`, `I`→`ı`)
 * and Arabic transliteration circumflexes (`â`→`a`, `î`→`i`, `û`→`u`).
 */
function normalizeChar(ch: string): string {
  switch (ch) {
    case 'İ':
    case 'Î':
    case 'î':
    case 'I':
      return ch === 'I' ? 'ı' : 'i';
    case 'Â':
    case 'â':
      return 'a';
    case 'Û':
    case 'û':
      return 'u';
    case 'Ş':
      return 'ş';
    case 'Ğ':
      return 'ğ';
    case 'Ü':
      return 'ü';
    case 'Ö':
      return 'ö';
    case 'Ç':
      return 'ç';
    case '’':
    case '‘':
    case 'ʼ':
      return "'";
    default:
      return ch.toLowerCase();
  }
}

export function normalizeString(input: string): string {
  let out = '';
  for (let i = 0; i < input.length; i += 1) {
    out += normalizeChar(input[i]);
  }
  return out;
}

function isTurkishLetter(ch: string | undefined): boolean {
  if (!ch) return false;
  return /[a-zçğıöşü]/.test(ch);
}

/**
 * Valid Turkish inflectional suffix pattern that may immediately follow a matched stem.
 * Allows optional apostrophe + standard nominal/case/plural/possessive/derivational endings.
 */
const TURKISH_SUFFIX_RE =
  /^'?(?:lar|ler)?(?:(?:sin|sın|sun|sün|in|ın|un|ün|nin|nın|nun|nün|e|a|ye|ya|i|ı|u|ü|yi|yı|yu|yü|de|da|te|ta|den|dan|ten|tan|le|la|yle|yla|si|sı|su|sü|li|lı|lu|lü|siz|sız|suz|süz|lik|lık|luk|lük|dir|dır|dur|dür|tir|tır|tur|tür|ce|ca|çe|ça|ci|cı|cu|cü|sel|sal|en|an|m|n)){1,3}(?=$|[^a-zçğıöşü])/;

const STRICT_SUFFIX_RE = /^'(?:[a-zçğıöşü]{1,6})(?=$|[^a-zçğıöşü])/;
const POST_APOSTROPHE_SUFFIX_RE = /^[a-zçğıöşü]{1,6}(?=$|[^a-zçğıöşü])/;

interface CompiledPattern {
  alias: string;
  entry: ScholarlyGlossaryEntry;
  strictBoundary: boolean;
}

const COMPILED_PATTERNS: CompiledPattern[] = SCHOLARLY_GLOSSARY.flatMap((entry) =>
  entry.aliases.map((rawAlias) => ({
    alias: normalizeString(rawAlias),
    entry,
    strictBoundary: Boolean(entry.strictBoundary),
  })),
).sort((a, b) => b.alias.length - a.alias.length);

// Index patterns by first character for O(1) lookup per word start
const PATTERNS_BY_FIRST_CHAR = new Map<string, CompiledPattern[]>();
for (const p of COMPILED_PATTERNS) {
  const first = p.alias[0];
  if (!first) continue;
  const bucket = PATTERNS_BY_FIRST_CHAR.get(first);
  if (bucket) {
    bucket.push(p);
  } else {
    PATTERNS_BY_FIRST_CHAR.set(first, [p]);
  }
}

export type GlossaryToken =
  | { kind: 'text'; text: string }
  | { kind: 'term'; text: string; entry: ScholarlyGlossaryEntry };

/**
 * Splits a Turkish scholarly text into plain strings and matched fiqh glossary tokens.
 * Preserves the original spelling, casing, and diacritics verbatim.
 */
export function tokenizeWithGlossary(rawText: string): GlossaryToken[] {
  if (!rawText) return [];

  const norm = normalizeString(rawText);
  const tokens: GlossaryToken[] = [];
  let cursor = 0;
  let plainStart = 0;

  while (cursor < norm.length) {
    const ch = norm[cursor];
    // Only attempt a match at the start of a word (left boundary is non-letter)
    const atWordStart =
      isTurkishLetter(ch) && (cursor === 0 || !isTurkishLetter(norm[cursor - 1]));

    if (!atWordStart) {
      cursor += 1;
      continue;
    }

    const candidates = PATTERNS_BY_FIRST_CHAR.get(ch);
    let matched: { end: number; entry: ScholarlyGlossaryEntry } | null = null;

    if (candidates) {
      for (const cand of candidates) {
        if (!norm.startsWith(cand.alias, cursor)) continue;

        const stemEnd = cursor + cand.alias.length;
        const afterStem = norm[stemEnd];

        // Case 1: exact word end (or trailing apostrophe like "istisnâ’", "cem’", "bey’")
        if (!isTurkishLetter(afterStem)) {
          let finalEnd = stemEnd;
          if (afterStem === "'" && !isTurkishLetter(norm[stemEnd + 1])) {
            finalEnd = stemEnd + 1;
          } else if (afterStem === "'" && isTurkishLetter(norm[stemEnd + 1])) {
            // Apostrophe followed by Turkish suffix (e.g. "istisnâ’nın", "cem’i")
            const rest = norm.slice(stemEnd);
            const m = rest.match(TURKISH_SUFFIX_RE);
            if (m && m[0].length > 1) {
              finalEnd = stemEnd + m[0].length;
            }
          }
          matched = { end: finalEnd, entry: cand.entry };
          break;
        }

        // Case 2: Turkish suffix directly attached
        if (cand.strictBoundary) {
          const rest = norm.slice(stemEnd);
          const re = cand.alias.endsWith("'") ? POST_APOSTROPHE_SUFFIX_RE : STRICT_SUFFIX_RE;
          const m = rest.match(re);
          if (m) {
            matched = { end: stemEnd + m[0].length, entry: cand.entry };
            break;
          }
          continue;
        }

        const rest = norm.slice(stemEnd);
        // Prevent matching very short stems into long unrelated words
        const nextBoundaryIdx = rest.search(/[^a-zçğıöşü]/);
        const tailLen = nextBoundaryIdx === -1 ? rest.length : nextBoundaryIdx;
        if (tailLen > 10) continue;

        const m = rest.match(TURKISH_SUFFIX_RE);
        if (m && m[0].length === tailLen) {
          matched = { end: stemEnd + m[0].length, entry: cand.entry };
          break;
        }
      }
    }

    if (matched) {
      if (cursor > plainStart) {
        tokens.push({ kind: 'text', text: rawText.slice(plainStart, cursor) });
      }
      tokens.push({
        kind: 'term',
        text: rawText.slice(cursor, matched.end),
        entry: matched.entry,
      });
      cursor = matched.end;
      plainStart = cursor;
    } else {
      // Advance to the end of the current non-matching word for speed
      cursor += 1;
    }
  }

  if (plainStart < rawText.length) {
    tokens.push({ kind: 'text', text: rawText.slice(plainStart) });
  }

  return tokens;
}

/**
 * Extracts all distinct scholarly glossary terms that appear across a given FiqhMesele,
 * ordered by first appearance in the article.
 */
export function extractMeseleTerms(mesele: FiqhMesele): ScholarlyGlossaryEntry[] {
  const blocks: string[] = [
    mesele.summary,
    mesele.introProse,
    mesele.pullQuote.text,
    ...(['hanefi', 'safii', 'maliki', 'hanbeli'] as const).flatMap((school) => {
      const op = mesele.opinions[school];
      return [op.rulingSummary, op.detailedRuling, op.evidence, op.reasoning];
    }),
    mesele.contemporaryNote,
    ...mesele.primaryTexts.map((p) => p.text),
  ];

  const seen = new Set<string>();
  const ordered: ScholarlyGlossaryEntry[] = [];

  for (const text of blocks) {
    const tokens = tokenizeWithGlossary(text);
    for (const token of tokens) {
      if (token.kind === 'term' && !seen.has(token.entry.id)) {
        seen.add(token.entry.id);
        ordered.push(token.entry);
      }
    }
  }

  return ordered;
}
