import type { FiqhMesele } from '../types/fiqh';
import { buildMesele } from './meseleBuilder';

export const MESELELER_MUAMELAT_200: FiqhMesele[] = [
  buildMesele({
    id: 'ikale-fesih-mi-yeni-satis-mi',
    code: 'FIK-121',
    title: 'İkâle (Satım Akdinin Karşılıklı Rıza ile Bozulması): Fesih mi Yeni Satış mı?',
    arabicTitle: 'الإقالة هل هي فسخ أم بيع جديد',
    domain: 'Muamelat',
    summary:
      'Tarafların karşılıklı rıza ile satım akdinden dönmesinin (ikâle) hukukî mahiyeti: Önceki akdin feshi mi yoksa yeni bir satım akdi mi sayılacağı ve şuf’a/fiyat farkı sonuçları.',
    introProse:
      'Satım akdi bağlayıcı hâle geldikten sonra alıcı veya satıcının pişman olması üzerine tarafların anlaşarak sözleşmeyi bozmasına ikâle denir. İkâlenin hukukî niteliği, malı ilk fiyattan farklı bir bedelle geri alma, komşunun şuf’a (önalım) hakkının doğup doğmaması ve kabz şartı gibi hayati ticarî sonuçları doğrudan belirler.',
    quote: [
      'Kim pişman olan bir Müslümanın ikâle talebini kabul ederse, Allah da kıyamet gününde onun kusurunu bağışlar.',
      'Ebû Dâvûd, Büyû’, 52; İbn Mâce, Ticârât, 26',
    ],
    texts: [
      [
        'Hadis',
        'Ebû Dâvûd, Büyû’, 52',
        'Ebû Hüreyre (r.a.): “Kim pişman olan bir Müslümanla ikâle yaparsa, Allah da kıyamet günü onun sürçmesini affeder.”',
      ],
    ],
    hanefi: [
      'İkâle, akdin tarafları arasında fesih, üçüncü şahıslar bakımından yeni bir satım akdi hükmündedir (Ebû Hanîfe).',
      'Hanefî mezhebinde İmâm-ı A’zam’a göre ikâle taraflar arasında ilk satışı ortadan kaldıran bir fesih olduğu için ilk bedelden fazla veya eksik fiyat şartı geçersizdir. Üçüncü kişiler açısından yeni satış sayıldığından şuf’a hakkı doğar (İmâm Ebû Yûsuf tamamen yeni satış, İmâm Muhammed ise tamamen fesih sayar).',
      'İkâle kelimesinin lügatte “kaldırmak” (ref’) anlamına gelmesi ve üçüncü kişilerin haklarını koruma ilkesi.',
      'İki yönlü nitelendirme, hem ribâ/fiyat manipülasyonu kapısını kapatır hem de üçüncü kişilerin şuf’a hakkını gözetir.',
      'Merğînânî, el-Hidâye, III, 57–58; Mecelle, md. 190–196.',
    ],
    safii: [
      'İkâle her bakımdan akdin feshidir; yeni bir satış değildir.',
      'Şâfiî mezhebine göre ikâle ilk satışı tamamen hükümsüz kılar. Bu yüzden ilk bedelden farklı bir fiyatla ikâle yapılamaz, ikâle sebebiyle şuf’a hakkı doğmaz ve menkul mal kabzedilmeden önce de ikâle yapılabilir.',
      'İkâle hadisindeki “kaldırma/bozma” anlamı ve yeni bir ivaz yaratılmaması.',
      'Fesih, mevcut akdi geri sarar; yeni bir mülkiyet devri sebebi doğurmadığı için satışa mahsus şuf’a işlemez.',
      'Nevevî, Ravzatü’t-Tâlibîn, III, 495–498.',
    ],
    maliki: [
      'İkâle yeni bir satım akdi hükmündedir (taam/gıda satışı istisna tutulur).',
      'Mâlikî mezhebinde meşhur görüşe göre ikâle yeni bir satış sayılır; dolayısıyla şuf’a hakkı doğar ve taraflar ilk bedelden farklı bir fiyat üzerinde anlaşırlarsa geçerli bir yeni satış oluşur. Ancak ribâ şüphesi doğuran gıda maddelerinde kabzdan önce farklı bedelle ikâle yasaktır.',
      'Mülkiyet ilk satışla tamamen alıcıya geçmiştir; mülkiyetin bedel karşılığında satıcıya geri dönmesi yeni bir mübadeledir.',
      'Hukukî istikrar gereği tamamlanmış bir devrin tersine çevrilmesi yeni bir temlik işlemi olarak değerlendirilir.',
      'İbn Rüşd, Bidâyetü’l-Müctehid, II, 224–226; Desûkî, Hâşiye, III, 166.',
    ],
    hanbeli: [
      'İkâle her yönüyle fesihtir; yeni bir satış değildir.',
      'Hanbelî mezhebine göre ikâle önceki akdin bozulmasıdır; bu sebeple ilk bedelle aynı olmak zorundadır, kabzdan önce de yapılabilir ve şuf’a hakkı doğurmaz.',
      'İkâlenin mahiyetinin “ref’u’l-akd” (akdi kaldırma) olması ve yeni bir kâr/ticaret kastı taşımaması.',
      'Pişman olan tarafa yardım (ihsan) amacı taşıyan ikâlenin, yeni satış gibi ağır şartlara bağlanması hadisteki teşvik ruhuna aykırıdır.',
      'İbn Kudâme, el-Muğnî, VI, 214–219.',
    ],
    contemporaryNote:
      'Modern borçlar hukukunda “ikale sözleşmesi” ile tüketici hukukundaki karşılıklı rızaya dayalı iade uygulamaları, Mecelle’nin 190–196. maddelerindeki ikâle esaslarıyla doğrudan örtüşmektedir.',
    kaideIds: ['kaide-3', 'kaide-19', 'kaide-36'],
  }),

  buildMesele({
    id: 'beyul-ine-faiz-hilesi',
    code: 'FIK-122',
    title: 'Bey’ü’l-Îne (Vadeli Satıp Daha Düşük Peşin Bedelle Geri Alma)',
    arabicTitle: 'حكم بيع العينة',
    domain: 'Muamelat',
    summary:
      'Bir malı yüksek fiyatla vadeli olarak satıp ardından aynı malı aynı kişiden daha düşük bir bedelle peşin olarak geri almanın (bey’ü’l-îne) hükmü ve Şâfiî–cumhur ayrımı.',
    introProse:
      'İslam finans hukukunda şekil–öz (zâhir–makâsıd) çatışmasının en keskin örneği bey’ü’l-înedir. Görünüşte iki ayrı satım akdi yapılmakla birlikte sonuçta mal tekrar ilk sahibine dönmekte ve arada yalnızca vadeli fazla ödeme karşılığında peşin nakit temini gerçekleşmektedir.',
    quote: [
      'İne satışı ile alışveriş yaptığınızda Allah üzerinize öyle bir zillet musallat eder ki dininize dönmedikçe onu kaldırmaz.',
      'Ebû Dâvûd, Büyû’, 54',
    ],
    texts: [
      [
        'Hadis',
        'Ebû Dâvûd, Büyû’, 54',
        'İbn Ömer (r.a.): “İne ile alışveriş yapıp sığırların kuyruklarına yapıştığınızda...”',
      ],
      [
        'İcmâ / Eser',
        'Dârekutnî, III, 52; Abdürrezzâk, Musannef, VIII, 184',
        'Hz. Âişe (r.anha), Zeyd b. Erkam’ın 800 dirheme vadeli satıp 600 dirheme peşin geri aldığı cariye hakkında “Ne kötü satış yaptı!” diyerek bunu reddetmiştir.',
      ],
    ],
    hanefi: [
      'Bedel henüz ödenmeden satıcının malı daha düşük fiyata geri alması fâsiddir (caiz değildir).',
      'Hanefî mezhebine göre (Ebû Hanîfe ve İmâm Muhammed) vadeli satılan malın bedeli tahsil edilmeden satıcının onu daha düşük fiyata geri alması ribâ şüphesi sebebiyle fâsiddir. İmâm Ebû Yûsuf ise şeklî şartlar tamamsa mekruh olmakla birlikte geçerli saymıştır.',
      'Hz. Âişe’nin Zeyd b. Erkam hakkındaki tepkisi ve arada karşılıksız kalan fiyat farkının ribâ şüphesi doğurması.',
      'Mal satıcıya geri döndüğünde geriye sadece daha az nakit karşılığında daha fazla borç kalmaktadır.',
      'Kâsânî, Bedâyiu’s-Sanâyi’, V, 198–199.',
    ],
    safii: [
      'İki akit birbirine şart koşulmamışsa, zahiren rükünleri tam olduğu için caizdir (ancak ribâ kastı varsa mekruhtur).',
      'Şâfiî mezhebine göre akitlerde hüküm tarafların kalplerindeki gizli niyete değil zahirî söz ve rükünlere göre verilir. Birinci satış tamamlandıktan sonra ayrı bir akitle malın daha ucuza geri satılması kazaen sahihtir; fakat faiz hilesi amaçlanmışsa diyâneten mekruhtur.',
      '“Allah alışverişi helal kılmıştır” (Bakara, 2/275) ayetinin umumiliği ve gizli niyetlere dayanarak akit iptal edilemeyeceği ilkesi.',
      'Hukukî güvenliği korumak için hâkim zahire göre hükmeder; niyetlerin muhasebesi Allah’a aittir.',
      'Şâfiî, el-Ümm, III, 78; Nevevî, el-Mecmû’, IX, 427.',
    ],
    maliki: [
      'Sedd-i zerâi’ ilkesi gereği kesinlikle haram ve bâtıldır.',
      'Mâlikî mezhebi bey’ü’l-îneyi ve ona benzeyen bütün hileli satışları (büyûu’l-âcâl) ribâya açılan kapı olarak görür ve akdi tamamen geçersiz kılar.',
      'İbn Ömer’in îne hadisi, Hz. Âişe eseri ve “harama götüren vesileler de haramdır” kuralı.',
      'Akitlerde itibar şeklî lafızlara değil gerçek iktisadî maksada ve sonuca (meâl) göre yapılır.',
      'İbn Rüşd, Bidâyetü’l-Müctehid, II, 174–178.',
    ],
    hanbeli: [
      'Haram ve bâtıldır; faiz hilesi olarak geçersiz sayılır.',
      'Hanbelî mezhebine göre tarafların faiz elde etmek maksadıyla peş peşe yaptıkları geri alım satışları kesinlikle haramdır ve mülkiyet doğurmaz. İbn Teymiyye ve İbn Kayyim bu yasağı şiddetle savunmuştur.',
      'Ebû Dâvûd’daki îne hadisi, Hz. Âişe eseri ve “Ameller niyetlere göredir” hadisi.',
      'Şer’î yasaklar isim değiştirilerek veya şeklî iki sözleşme arkasına gizlenerek aşılamaz.',
      'İbn Kudâme, el-Muğnî, VI, 260–263.',
    ],
    contemporaryNote:
      'AAOIFI ve İslam Fıkıh Akademisi standartları, cumhurun (Hanefî, Mâlikî, Hanbelî) görüşünü benimseyerek katılım bankacılığında bey’ü’l-îneyi kesin olarak yasaklamıştır.',
    kaideIds: ['kaide-3', 'kaide-2', 'kaide-30'],
  }),

  buildMesele({
    id: 'beyateyn-fi-beya-tek-akitte-iki-satis',
    code: 'FIK-123',
    title: 'Bey’ateyn fî Bey’a (Tek Akitte İki Satış veya İki Farklı Fiyat)',
    arabicTitle: 'النهي عن بيعتين في بيعة',
    domain: 'Muamelat',
    summary:
      'Hz. Peygamber’in yasakladığı “bir satış içinde iki satış” (bey’ateyn fî bey’a) yasağının kapsamı: Fiyatı kesinleştirmeden peşin/vadeli iki fiyat bırakmak mı yoksa bir satışı başka bir akde bağlamak mı?',
    introProse:
      'Tirmizî, Ebû Dâvûd ve Nesâî’de yer alan “Resûlullah bir satış içinde iki satışı yasakladı” hadisi, İslam sözleşme hukukunda hem vade farkı hem de karma/bağlı sözleşmelerin (bundling) sınırını çizen en kritik nasslardan biridir.',
    quote: [
      'Peşin ve vadeli iki fiyat konuşulduktan sonra taraflar tek bir fiyat üzerinde kesinleşip ayrılırlarsa belirsizlik kalkar ve satış sahih olur.',
      'Tirmizî, Büyû’, 18',
    ],
    texts: [
      [
        'Hadis',
        'Tirmizî, Büyû’, 18; Nesâî, Büyû’, 73',
        'Ebû Hüreyre (r.a.): “Resûlullah (s.a.v.) bir satış içinde iki satışı yasakladı.”',
      ],
    ],
    hanefi: [
      'Fiyatı netleştirmeden iki bedelle akit kurmak veya satışı başka bir akde (karz/kira) şart bağlamak fâsiddir.',
      'Hanefî mezhebine göre taraflar “Peşin 100, vadeli 120’ye sattım” deyip hangisinde anlaştıklarını belirlemeden meclisten ayrılırlarsa belirsizlik (cehâlet) sebebiyle satış fâsiddir. Fakat mecliste birini seçip kesinleştirirlerse satış sahihtir.',
      'Bey’ateyn hadisi ve fiyat belirsizliğinin nizâa (anlaşmazlığa) yol açması.',
      'Akit anında bedel ve vadenin kesinleşmesi (kat’u’l-münâzaa) sözleşmenin sıhhat şartıdır.',
      'Kâsânî, Bedâyiu’s-Sanâyi’, V, 158; Serahsî, el-Mebsût, XIII, 7–8.',
    ],
    safii: [
      'İki farklı bedelden birini belirlemeden akit kurmak veya “evimi satarsan arabanı alırım” gibi iki satışı şart bağlamak bâtıldır.',
      'Şâfiî mezhebi hadisi iki şekilde yorumlar: Ya peşin/vadeli iki bedelden biri netleştirilmeden akdin bağlanması ya da bir satışın diğer bir satış veya ödünç akdine şart koşulması. İki fiyattan biri icap-kabulden önce kesinleştirilirse satış sahihtir.',
      'İmam Şâfiî’nin el-Ümm’de hadise getirdiği iki yönlü tefsir.',
      'Bedel belirsizliği veya karşılıklı şart bağı, garar ve mülkiyet istikrarsızlığı doğurur.',
      'Nevevî, el-Mecmû’, IX, 324–327.',
    ],
    maliki: [
      'Akit kesinleşmeden iki fiyatın muallak bırakılması ile bir satışın borç/îneye bağlanması yasaktır.',
      'Mâlikî mezhebine göre satıcı pazarlıkta iki alternatif sunabilir; ancak alıcı bunlardan birini net biçimde seçip iradesini bağladığında tek satış doğar ve sahih olur. Tercih edilmeden “ikisinden biriyle aldım” denirse fâsiddir.',
      'İmam Mâlik’in el-Muvatta’daki bey’ateyn yorumu ve gararın giderilmesi.',
      'Pazarlık aşamasındaki fiyat listesi akit değildir; yasak, akdin belirsiz kurulmasıdır.',
      'İbn Rüşd, Bidâyetü’l-Müctehid, II, 179–181.',
    ],
    hanbeli: [
      'Satışın başka bir satışa, kiraya veya karza şart bağlanması ya da iki fiyattan birini seçmeden akit yapılması bâtıldır.',
      'Hanbelî mezhebine göre hadisin en temel anlamı bir akdin başka bir akde (özellikle karz veya geri alıma) şart koşulmasıdır (İbn Teymiyye bunu îne satışıyla da irtibatlandırır). Pazarlıkta peşin ve vadeli fiyat sunulup birinde anlaşılması ise caizdir.',
      'İbn Mes’ûd ve Simâk rivayetleri ile “satış ve ödüncün birleştirilmesi” yasağı.',
      'İki akdin zorunlu şartla kenetlenmesi ya garar ya da örtülü ribâ doğurur.',
      'İbn Kudâme, el-Muğnî, VI, 332–335.',
    ],
    contemporaryNote:
      'Mağaza etiketlerinde peşin ve taksitli fiyatların birlikte ilan edilip müşterinin kasada birini seçmesi, dört mezhebe göre de hadisteki yasağın dışında kalır; ancak bir krediyi zorunlu sigorta veya başka bir satışa bağlayan paketler fıkhen incelenir.',
    kaideIds: ['kaide-3', 'kaide-19', 'kaide-36'],
  }),

  buildMesele({
    id: 'gabni-fahis-asiri-aldanma',
    code: 'FIK-124',
    title: 'Gabn-i Fâhiş (Aşırı Aldanma) Hâlinde Akdin Fesih Hakkı',
    arabicTitle: 'خيار الغبن الفاحش في البيوع',
    domain: 'Muamelat',
    summary:
      'Satım akdinde piyasa değerinin çok üstünde veya altında yapılan alışverişlerde (gabn-i fâhiş) mağdur tarafın tek başına aldanma sebebiyle mi yoksa ancak hile/aldatma (tağrîr) varsa mı sözleşmeyi feshedebileceği.',
    introProse:
      'Piyasa ekonomisinde makul fiyat farkları (gabn-i yesîr) ticaretin tabiatı gereği hoş görülür. Ancak malın rayiç değerinden fahiş biçimde sapması (gabn-i fâhiş) durumunda sözleşme güvenliği ile mağdurun korunması arasında hangi ilkenin ağır basacağı dört mezhepte farklı dengelere oturtulmuştur.',
    quote: [
      'Yalnız gabn-i fâhiş ile aldanan kimse satışı bozamaz; ancak aldatma (tağrîr) varsa fesih hakkı doğar.',
      'Mecelle-i Ahkâm-ı Adliyye, md. 356–357',
    ],
    texts: [
      [
        'Hadis',
        'Buhârî, Büyû’, 48; Müslim, Büyû’, 48',
        'Alışverişte sürekli aldanan Hibbân b. Münkız’a Resûlullah: “Alışveriş yaptığında ‘Aldatma yok (lâ hılâbe)’ de” buyurdu.',
      ],
      [
        'Hadis',
        'Buhârî, Büyû’, 71',
        '“Kervanları şehre girmeden yolda karşılamayın; kim böyle satın alırsa mal sahibi pazara geldiğinde muhayyerdir.”',
      ],
    ],
    hanefi: [
      'Tek başına gabn-i fâhiş fesih hakkı vermez; ancak hile/aldatma (tağrîr) bulunursa veya mal yetim/vakıf/beytülmâl malıysa fesih hakkı doğar.',
      'Hanefî mezhebinde (ve Mecelle md. 356–357’de) reşit kimsenin kendi ihmalinden kaynaklanan aşırı fiyat farkı sözleşmeyi bozmaz. Fakat karşı taraf yanlış beyanla aldatmışsa (tağrîr) veya yetim/vakıf malı söz konusuysa akit feshedilebilir.',
      'Karşılıklı rıza ile tamamlanan akitlerin bağlayıcılığı (lüzûm) ve aldatma hâlinde zararın izalesi.',
      'Her fiyat farkında fesih tanımak piyasada ticarî istikrarı yok eder; bu yüzden tağrîr (kusurlu aldatma) ölçütü konmuştur.',
      'İbn Âbidîn, Reddü’l-Muhtâr, V, 142–144; Mecelle, md. 165, 356–357.',
    ],
    safii: [
      'Alıcı veya satıcı fiyat araştırması yapma imkânına sahipse tek başına gabn fesih hakkı vermez; kervan karşılama ve açık hile istisnadır.',
      'Şâfiî mezhebine göre taraflar ehliyetli ise salt gabn sebebiyle satış bozulmaz. Ancak piyasayı bilmeyen satıcıyı yolda karşılamak (telakkî’r-rukbân) veya necs (danışıklı fiyat artırma) gibi hileli hâllerde muhayyerlik doğar.',
      'Buhârî’deki telakkî’r-rukbân hadisinde aldanan tarafa muhayyerlik tanınması; sair durumlarda akdin lüzûmu.',
      'Piyasa rayicini soruşturmamak kişinin kendi kusurudur; hukuk ancak aktif hile ve bilgi tekelini engeller.',
      'Nevevî, Ravzatü’t-Tâlibîn, III, 412.',
    ],
    maliki: [
      'Meşhur görüşte yalnızca gabn fesih vermez; ancak üçte biri aşan fahiş gabnde ve piyasayı bilmeyenin (müstersil) aldanmasında fesih tanıyan güçlü Mâlikî görüşü vardır.',
      'Mâlikî mezhebinde İbnü’l-Kâsım’ın görüşü aldanmaya değil hileye bağlarken, bazı Mâlikî fakihler rayiç bedelin 1/3’ünü aşan fahiş farkı ve bilgisiz müşterinin istismarını fesih sebebi kabul eder.',
      '“Zarar ve mukâbele bi’z-zarar yoktur” hadisi ile ticarette dürüstlük (nasîhat) ilkesi.',
      'Özellikle piyasa bilgisinden yoksun kimselerin aşırı zarara uğratılması adalet ve maslahatla bağdaşmaz.',
      'Desûkî, Hâşiye, III, 146; İbn Rüşd, Bidâyetü’l-Müctehid, II, 198.',
    ],
    hanbeli: [
      'Kervan karşılama, danışıklı artırma (necs) ve piyasayı bilmeyen müşterinin (müstersil) aldanmasında gabn-i fâhiş fesih hakkı verir.',
      'Hanbelî mezhebine göre özellikle satıcıya güvenip “piyasa fiyatından ver” diyen tecrübesiz kimse (müstersil) alışılmışın dışında aşırı aldatılırsa (genellikle 1/3 veya örfî fahiş oran) hile olmasa bile akdi feshedebilir.',
      'Hibbân b. Münkız hadisi ve “Müstersili (güvenip pazarlık bilmeyeni) aldatmak ribâdır” rivayeti.',
      'Bilgi asimetrisinin bulunduğu hâllerde zayıf tarafı korumak İslam sözleşme ahlakının gereğidir.',
      'İbn Kudâme, el-Muğnî, VI, 297–303.',
    ],
    contemporaryNote:
      'Modern Türk Borçlar Kanunu’ndaki “aşırı yararlanma (gabin)” maddesi (TBK md. 28), edimler arası açık oransızlık ile tecrübesizlik/düşkünlükten yararlanmayı birleştirerek Hanefî (tağrîr) ve Hanbelî (müstersil) doktrinleriyle dikkat çekici bir paralellik taşır.',
    kaideIds: ['kaide-19', 'kaide-20', 'kaide-36'],
  }),

  buildMesele({
    id: 'fuzulinin-yetkisiz-satimi',
    code: 'FIK-125',
    title: 'Fuzûlî’nin (Yetkisiz Temsilcinin) Yaptığı Satım Akdinin Geçerliliği',
    arabicTitle: 'تصرف الفضولي في البيع والشراء',
    domain: 'Muamelat',
    summary:
      'Mal sahibinin vekâleti veya izni olmaksızın başkasına ait malı satan yahut onun adına mal satın alan yetkisiz kimsenin (fuzûlî) akdinin mal sahibinin sonradan vereceği icazetle geçerli olup olmayacağı.',
    introProse:
      'Günlük ticarette bir yakının veya ortağın adına izinsiz ama faydalı bir fırsat yakalayarak işlem yapmak sık rastlanan bir durumdur. Mezhepler, yetkisiz yapılan bu akdin baştan itibaren yok (bâtıl) mu sayılacağı yoksa mal sahibinin onayına (icazet) bağlı olarak askıda (mevkûf) mı tutulacağı konusunda ikiye ayrılmıştır.',
    quote: [
      'Sonradan verilen icazet, önceden verilmiş vekâlet hükmündedir.',
      'Mecelle-i Ahkâm-ı Adliyye, md. 1453',
    ],
    texts: [
      [
        'Hadis',
        'Buhârî, Menâkıb, 28; Ebû Dâvûd, Büyû’, 27',
        'Urve el-Bârikî (r.a.), Hz. Peygamber’in bir dinarla kurbanlık alması için verdiği parayla iki koyun alıp birini bir dinara sattı; Resûlullah bu işlemi onaylayıp ona bereket duası etti.',
      ],
      [
        'Hadis',
        'Ebû Dâvûd, Büyû’, 68; Tirmizî, Büyû’, 19',
        'Hakîm b. Hizâm (r.a.): “Yanında (mülkiyetinde) olmayan şeyi satma.”',
      ],
    ],
    hanefi: [
      'Fuzûlî’nin akdi mevkûftur (askıda geçerlidir); mal sahibi sonradan icazet verirse baştan itibaren sahih olur.',
      'Hanefî mezhebine göre başkasının malını izinsiz satan kimsenin akdi doğrudan bâtıl olmaz; mal sahibinin onayına bağlı olarak askıda kalır. Mal sahibi onaylarsa akit yürürlüğe girer, reddederse bozulur.',
      'Urve el-Bârikî hadisi ile “el-icâzetü’l-lâhika ke’l-vekâleti’s-sâbıka” (sonraki icazet önceki vekâlet gibidir) kaidesi.',
      'Bu işlemde kimseye zarar yoktur; mal sahibi menfaatine görürse onaylar, görmezse reddeder.',
      'Merğînânî, el-Hidâye, III, 64–66; Mecelle, md. 368, 378.',
    ],
    safii: [
      'Yeni görüşe (cedîd) göre fuzûlî’nin satımı bâtıldır; mal sahibinin sonradan icazetiyle geçerli hâle gelmez.',
      'Şâfiî mezhebinin müftâ-bih görüşüne göre mülkiyet veya yetki bulunmadan kurulan satım akdi baştan geçersizdir. Mal sahibi onaylamak isterse alıcıyla yeniden icap ve kabul yapmalıdır.',
      '“Yanında (mülkiyetinde) olmayan şeyi satma” hadisi ve akdin kurulduğu anda tam velayet şartı.',
      'Kuruluş anında bâtıl olan bir akit sonradan verilen rıza ile sıhhat kazanamaz.',
      'Nevevî, el-Mecmû’, IX, 259–263.',
    ],
    maliki: [
      'Fuzûlî’nin akdi mevkûftur; mal sahibinin sonradan vereceği icazetle geçerli olur.',
      'Mâlikî mezhebi de Hanefîlerle aynı şekilde yetkisiz temsilcinin satımını mal sahibinin onayına bağlı olarak sahih görür. Ancak mal sahibi onay verinceye kadar malı teslim etmek caiz değildir.',
      'Urve el-Bârikî hadisi ve ticarette fırsatların korunması maslahatı.',
      'Mal sahibinin menfaatini koruyan ve onun rızasına tâbi kılınan bir tasarrufun iptal edilmesinde kamu yararı yoktur.',
      'İbn Rüşd, Bidâyetü’l-Müctehid, II, 195; Desûkî, Hâşiye, III, 13.',
    ],
    hanbeli: [
      'Meşhur görüşte bâtıldır; ancak İmam Ahmed’den gelen diğer rivayet ve İbn Teymiyye’nin tercihi mevkûf (icazete bağlı) olduğu yönündedir.',
      'Hanbelî mezhebinde zâhir görüş yetkisiz satışı geçersiz sayar. Bununla birlikte Urve el-Bârikî hadisini esas alan ikinci rivayet, mal sahibinin icazetiyle akdin geçerli olacağını kabul eder.',
      'Hakîm b. Hizâm hadisi (meşhur görüş) ile Urve el-Bârikî hadisi (ikinci rivayet).',
      'Yetkisiz tasarrufun mal sahibine zarar vermemesi için mülkiyet devri kesin biçimde rızaya bağlanır.',
      'İbn Kudâme, el-Muğnî, VI, 294–296.',
    ],
    contemporaryNote:
      'Çağdaş medenî hukuklardaki “yetkisiz temsil (askıda hükümsüzlük — onamayla geçerlilik)” kurumu, doğrudan Hanefî ve Mâlikî fıkhındaki mevkûf akit teorisiyle birebir örtüşmektedir.',
    kaideIds: ['kaide-30', 'kaide-19', 'kaide-96'],
  }),

  buildMesele({
    id: 'ayipli-malda-red-suresi-ve-fevrilik',
    code: 'FIK-126',
    title: 'Ayıplı Malı İade Hakkında Süre (Fevrîlik mi, Geniş Zaman mı?)',
    arabicTitle: 'مدة الرد بالعيب وهل خيار العيب على الفور أم على التراخي',
    domain: 'Muamelat',
    summary:
      'Satın alınan malda gizli ayıp fark edildiğinde alıcının iade (ayıp muhayyerliği) hakkını hemen derhal mi kullanması gerektiği yoksa açıkça rıza göstermedikçe hakkının devam mı edeceği.',
    introProse:
      'Alıcının kusurlu bir malı iade etme hakkı (hıyârü’l-ayb) bütün mezheplerce sabittir. Ancak ayıbı öğrendiği hâlde hemen iade etmeyen alıcının bu hakkının derhal düşüp düşmeyeceği, ticaret hayatında tüketici haklarıyla satıcının hukukî belirliliği arasında kritik bir çizgi oluşturur.',
    quote: [
      'Ayıp muhayyerliği zararı gidermek için konmuştur; alıcı açıkça veya fiilen rıza göstermedikçe hakkı düşmez.',
      'Serahsî, el-Mebsût, XIII, 108',
    ],
    texts: [
      [
        'Hadis',
        'İbn Mâce, Ticârât, 45',
        'Ukbe b. Âmir (r.a.): “Bir Müslümanın, kusurunu bildiği bir malı alıcıya açıklamadan satması helal değildir.”',
      ],
    ],
    hanefi: [
      'Ayıp muhayyerliği geniş zamanlıdır (terâhî); alıcı açıkça veya kullanım gibi fiilî rıza göstermedikçe hakkı düşmez.',
      'Hanefî mezhebine göre alıcı ayıbı öğrendikten sonra hemen satıcıya başvurmasa bile iade hakkı baki kalır. Yalnızca malı kusurlu olduğunu bile bile kullanması, satması veya rıza beyan etmesi hâlinde hak düşer.',
      'Ayıp sebebiyle doğan zararın giderilmesi esastır; sükût tek başına rıza sayılmaz.',
      'Alıcının düşünmeye, uzmana danışmaya veya satıcıya ulaşmak için vakit bulmaya ihtiyacı vardır.',
      'Merğînânî, el-Hidâye, III, 36; Mecelle, md. 344.',
    ],
    safii: [
      'Ayıp muhayyerliği fevrîdir; alıcı ayıbı öğrendiğinde örfen makul ilk fırsatta iade etmezse hakkı düşer.',
      'Şâfiî mezhebine göre alıcı ayıbı fark ettiğinde mazereti (namaz, yemek, gece olması vb.) olmaksızın derhal iade iradesini bildirmezse muhayyerlik hakkı sona erer.',
      'Şuf’a hakkına kıyas ve satıcıyı uzun süre belirsizlik içinde bırakmama ilkesi.',
      'Gecikme, malı mevcut hâliyle kabul etmeye delâlet eden zımnî rıza sayılır.',
      'Nevevî, Ravzatü’t-Tâlibîn, III, 469–472.',
    ],
    maliki: [
      'Alıcı ayıbı öğrendikten sonra bir-iki gün gibi örfen makul bir süre düşünme hakkına sahiptir; sebepsiz uzun gecikme hakkı düşürür.',
      'Mâlikî mezhebi iki uç arasında orta bir yol tutar: Hemen o anda bildirmek zorunlu değildir; alıcı istişare ve değerlendirme için örfen bir-iki gün bekleyebilir. Bundan uzun mazeretsiz gecikme ise rıza sayılır.',
      'Örfün hakem kılınması ve hem alıcıya düşünme payı hem satıcıya istikrar tanınması.',
      'Aşırı acelecilik alıcıya, sınırsız bekleme ise satıcıya zarar verir.',
      'Desûkî, Hâşiye, III, 134.',
    ],
    hanbeli: [
      'Ayıp muhayyerliği geniş zamanlıdır (terâhî); rızaya delâlet eden bir söz veya tasarruf olmadıkça düşmez.',
      'Hanbelî mezhebi de Hanefîlerle aynı görüştedir: Ayıp muhayyerliği zararı defetmek için sabit olduğundan, alıcı rıza göstermediği veya malda rızasını gösteren bir tasarrufta bulunmadığı sürece iade hakkı devam eder.',
      'Sabit bir hakkın kesin bir rıza veya ıskat delili olmaksızın düşmeyeceği (istishâb) kuralı.',
      'Şuf’a hakkı zararı defetmek için zorunlu olmayıp özel bir imtiyazken, ayıp muhayyerliği uğranılan gerçek zararın telafisidir.',
      'İbn Kudâme, el-Muğnî, VI, 240–242.',
    ],
    contemporaryNote:
      'Tüketici koruma yasalarının gizli ayıplarda makul ihbar ve garanti süreleri (6 ay – 2 yıl) tanıması, Şâfiîlerin katı fevrîliğinden ziyade Hanefî ve Hanbelîlerin alıcıyı koruyan geniş zamanlı doktrinine yakındır.',
    kaideIds: ['kaide-19', 'kaide-20', 'kaide-36'],
  }),

  buildMesele({
    id: 'icare-akdinde-taraflardan-birinin-vefati',
    code: 'FIK-127',
    title: 'İcâre (Kira) Akdinde Taraflardan Birinin Vefatının Akde Etkisi',
    arabicTitle: 'أثر موت أحد العاقدين على عقد الإجارة',
    domain: 'Muamelat',
    summary:
      'Kira sözleşmesi devam ederken kiraya verenin (mûcir) veya kiracının (müstecir) vefat etmesi hâlinde kira akdinin sona erip ermeyeceği hususunda Hanefîler ile cumhurun köklü ayrılığı.',
    introProse:
      'Konut, işyeri ve tarımsal arazi kiralamalarında en kritik hukukî sorulardan biri ölümün sözleşmeye etkisidir. Bu ihtilaf, kira akdinin konusunu oluşturan “menfaat”in mal sayılıp sayılmadığı ve miras yoluyla intikal edip edemeyeceği teorisine dayanır.',
    quote: [
      'Kira bağlayıcı bir ivazlı akittir; tıpkı satım akdi gibi taraflardan birinin ölümüyle kendiliğinden bozulmaz.',
      'İbn Rüşd, Bidâyetü’l-Müctehid, II, 232',
    ],
    texts: [
      ['Ayet', 'Mâide Sûresi, 5/1', 'Ey iman edenler, akitlerinizi yerine getirin.'],
      [
        'Hadis',
        'Buhârî, Ferâiz, 4; Müslim, Ferâiz, 14',
        '“Kim bir mal veya hak bırakırsa o mirasçılarına aittir.”',
      ],
    ],
    hanefi: [
      'Taraflardan birinin (kendi adına akdetmişse) vefatıyla kira akdi sona erer (ancak tarlada ekin olgunlaşmamışsa hasada kadar sürer).',
      'Hanefî mezhebine göre menfaatler akit anında mevcut olmayıp zamanla peyderpey doğar. Kiralayan öldüğünde mal mirasçılara geçer ve yeni doğacak menfaatler mirasçıların mülkü olduğundan murisin akdi onları bağlamaz; kiracı öldüğünde ise menfaat miras kalmaz.',
      'Menfaatin zaman içinde yenilenerek doğması ve başkasının (mirasçının) mülkü üzerinde murisin tasarruf edemeyeceği kıyas kuralı.',
      'Ancak tarım arazisinde ürün henüz yetişmemişse zararı önlemek için istihsanen hasada kadar kira uzatılır.',
      'Merğînânî, el-Hidâye, III, 249; Mecelle, md. 443.',
    ],
    safii: [
      'Kiraya verenin veya kiracının vefatıyla kira akdi bozulmaz; süre sonuna kadar mirasçılarla devam eder.',
      'Şâfiî mezhebine göre kira akdi menfaatlerin satışı hükmündedir ve akitle birlikte tüm süre boyunca kullanım hakkı kiracının mülkiyetine geçer. Dolayısıyla taraflardan biri ölse de akit bağlayıcı olarak mirasçılara intikal eder.',
      '“Akitlerinizi yerine getirin” ayeti ve “Kim bir hak bırakırsa mirasçılarına aittir” hadisi.',
      'Menfaatler hukuken maldır ve miras yoluyla geçer; akdin ölümle bozulması ticaret ve konut güvenliğini sarsar.',
      'Nevevî, Ravzatü’t-Tâlibîn, V, 250–252.',
    ],
    maliki: [
      'Taraflardan birinin vefatıyla kira akdi sona ermez; süre bitinceye kadar yürürlükte kalır.',
      'Mâlikî mezhebine göre kira bağlayıcı bir akittir; ancak kiracının bizzat şahsına bağlı bir hizmet/işçilik (icâre-i şahıs) söz konusuysa çalışanın ölümüyle sona erer. Ev ve arazi kirası ise mirasçılarla devam eder.',
      'Kira akdinin satım akdine benzeyen lüzum niteliği ve maslahat ilkesi.',
      'Kiracının ailesinin vefat günü evden çıkarılması ağır bir zarar (darar) doğurur.',
      'Sahnûn, el-Müdevvene, III, 424; Desûkî, Hâşiye, IV, 29.',
    ],
    hanbeli: [
      'Kira akdi ölümle münfesih olmaz; mirasçılar sözleşmenin tarafı olarak süreyi tamamlar.',
      'Hanbelî mezhebi de cumhurla birlikte kira akdinin miras yoluyla intikal edeceğini savunur. Yalnızca bizzat işçinin şahsına bağlı hizmet akdinde işçinin vefatıyla akit sona erer.',
      'Satım akdiyle kıyas: Kira belirli bir sürenin menfaatini satın almaktır ve ölümle bozulmaz.',
      'Mirasçılar, malı mevcut kira yükümlülüğüyle birlikte (terekenin borcu gibi) devralır.',
      'İbn Kudâme, el-Muğnî, VIII, 12–16.',
    ],
    contemporaryNote:
      'Modern kira hukuku ve uluslararası İslam finans standartları (icâre sukûku ve finansal kiralama), konut ve yatırım istikrarı açısından cumhurun “ölümle kira sona ermez” görüşünü esas almaktadır.',
    kaideIds: ['kaide-19', 'kaide-20', 'kaide-36'],
  }),

  buildMesele({
    id: 'irtifak-haklarinin-mustakil-satisi',
    code: 'FIK-128',
    title: 'İrtifâk Haklarının (Geçit, Su, Üst Kat / Hava Hakkı) Müstakil Satışı',
    arabicTitle: 'بيع حقوق الارتفاق (حق المرور والشرب والتعلي) استقلالاً',
    domain: 'Muamelat',
    summary:
      'Bir gayrimenkule bağlı geçit hakkı (hakk-ı mürûr), sulama hakkı (hakk-ı şirb) veya üst kat çıkma (hakk-ı teallî) gibi mücerred hakların taşınmazdan bağımsız olarak satılabilmesi.',
    introProse:
      'Klasik fıkıhta “mal” kavramının yalnız maddî cisimleri (a’yân) mi yoksa mücerred hak ve menfaatleri de mi kapsadığı sorusu, bugün imar haklarından fikrî mülkiyete kadar pek çok modern hukuk meselesinin temelini oluşturur. İrtifâk haklarının müstakil satışı bu teorik ayrımın klasik uygulama alanıdır.',
    quote: [
      'Mücerred hakların satışı Hanefîlerde asıl mülke tâbi olarak caizken, cumhurda malî değeri olan haklar müstakil satılabilir.',
      'Vehbe ez-Zühaylî, el-Fıkhu’l-İslâmî, IV, 42',
    ],
    texts: [
      [
        'Hadis',
        'Buhârî, Mezâlim, 20; Müslim, Müsâkât, 136',
        'Ebû Hüreyre (r.a.): “Komşu, komşusunun kendi duvarına kiriş/ağaç koymasına engel olmasın.”',
      ],
    ],
    hanefi: [
      'Mücerred haklar tek başına satılamaz; ancak taşınmazın satımına tâbi olarak devredilebilir veya sulh/kira konusu olabilir.',
      'Hanefî mezhebine göre mülkün aslı (rakabe) olmadan sırf geçit hakkı veya üst kat çıkma hakkı (hakk-ı teallî) müstakil satım akdine konu olamaz. Ancak sulh bedeli karşılığında feragat (ıskat) veya örfen yerleşmiş gedik/hava parası hakkı istihsanen muteber görülür.',
      'Hanefî doktrininde malın “ihtiyaç vaktinde biriktirilebilen maddî varlık” (ayn) olarak tanımlanması.',
      'Son dönem Hanefî fakihleri (özellikle İbn Âbidîn) örf sebebiyle ticarî/imar haklarının (gedik, hulüvv) malî değerini kabul etmiştir.',
      'İbn Âbidîn, Reddü’l-Muhtâr, IV, 518; Mecelle, md. 216, 1224.',
    ],
    safii: [
      'Belirli bir maddî dayanağa bağlı menfaat ve irtifâk haklarının kira ve bazılarının (mevcut duvar/su payı gibi) satışı caizdir.',
      'Şâfiî mezhebi menfaatleri mal saydığı için geçit ve sulama haklarını değerli birer malî unsur görür; su kaynağındaki belirli nöbet hakkının ve üst kat mülkiyetinin (alt kat mevcutsa) satışına belirli şartlarla cevaz verir.',
      'Mülkiyet ve menfaat bütünlüğü ile garardan arınmış belirli hakların mübadelesi.',
      'Hakkın sınırları (en, boy, nöbet süresi) açıkça bilindiğinde satışa engel olan belirsizlik kalmaz.',
      'Nevevî, el-Mecmû’, IX, 278; Şirbînî, Muğni’l-Muhtâc, II, 341.',
    ],
    maliki: [
      'Örfen malî değeri bulunan geçit, sulama ve üst kat çıkma (hakk-ı teallî) haklarının müstakil satışı caizdir.',
      'Mâlikî mezhebi menfaat ve hakları tam anlamıyla mal kabul ettiği için, bir binanın üzerine kat çıkma hakkının (hava hakkı), geçit hakkının ve su nöbetinin müstakil olarak satılmasını ve kiralanmasını caiz görür.',
      'Örfün ve maslahatın mal kavramını tayin etmesi; akitlerde asıl olanın ibaha olması.',
      'Şehirleşme ve tarımda bu hakların devri gerçek bir toplumsal ihtiyaç (hâcet) oluşturur.',
      'Desûkî, Hâşiye, III, 16; Karâfî, el-Furûk, III, 208.',
    ],
    hanbeli: [
      'Malî kıymeti olan ve sınırları belirlenen irtifâk hakları ile üst kat çıkma hakkının satışı ve devri caizdir.',
      'Hanbelî mezhebine göre menfaatler ve sabit haklar mal kapsamındadır. Komşunun arazisinden geçit hakkı veya mevcut binanın üstüne kat çıkma hakkı bedel karşılığında satılabilir ve miras kalır.',
      '“Akitlerde asıl olan sıhhat ve mübahlıktır” kaidesi ve hakların mirasçılara intikali hadisi.',
      'İki tarafın rızasıyla belirlenen ve garar taşımayan bir hakkın devrini yasaklayan hiçbir nass yoktur.',
      'İbn Kudâme, el-Muğnî, VI, 326–329.',
    ],
    contemporaryNote:
      'Kat mülkiyeti, imar transfer hakları, marka/isim hakkı ve dijital lisans devirlerinin fıkhî meşruiyeti, büyük ölçüde Mâlikî–Hanbelî–Şâfiî menfaat teorisi ile son dönem Hanefî örf yaklaşımına dayanır.',
    kaideIds: ['kaide-36', 'kaide-37', 'kaide-32'],
  }),

  buildMesele({
    id: 'sirketi-mufavada-genel-ortaklik',
    code: 'FIK-129',
    title: 'Şirket-i Mufâvada (Tam Eşitlikli Genel Ortaklık) Akdinin Meşruiyeti',
    arabicTitle: 'حكم شركة المفاوضة',
    domain: 'Muamelat',
    summary:
      'Ortakların sermaye, kâr, yetki ve borç sorumluluğunda (kefalet) tam eşit olduğu genel ticaret ortaklığı (şirket-i mufâvada) modelinin dört mezhepteki geçerliliği.',
    introProse:
      'Klasik şirketler hukukunun en iddialı ve en tartışmalı ortaklık biçimi şirket-i mufâvadadır. Ortakların birbirine hem vekil hem kefil olduğu bu geniş yetkili yapı, Hanefîlerce sınırlı şartlarla meşru görülürken Şâfiî mezhebi aşırı belirsizlik (garar) gerekçesiyle bunu reddetmiştir.',
    quote: [
      'Şirket-i mufâvada garar taşımayan bir model olsaydı elbette caiz olurdu; fakat ortakların her türlü iktisabını kapsayan mutlak ortaklıkta belirsizlik vardır.',
      'İmam Şâfiî, el-Ümm, III, 226',
    ],
    texts: [
      ['Ayet', 'Sâd Sûresi, 38/24', 'Ortakların çoğu birbirine haksızlık eder; ancak iman edip salih amel işleyenler müstesna.'],
      [
        'Hadis',
        'Ebû Dâvûd, Büyû’, 26',
        'Kudsî hadis: “İki ortaktan biri diğerine ihanet etmediği sürece ben onların üçüncüsüyüm.”',
      ],
    ],
    hanefi: [
      'Sermaye, kâr, ehliyet ve din birliği şartlarıyla şirket-i mufâvada caiz ve sahihtir.',
      'Hanefî mezhebine göre ortaklar şirkete elverişli tüm sermayelerinde, kâr paylarında ve tasarruf yetkisinde tam eşit iseler mufâvada ortaklığı kurulabilir; her ortak diğerinin hem vekili hem kefilidir (inân ortaklığında ise eşitlik şartı yoktur).',
      'İnsanların öteden beri teâmül hâlinde bu ortaklığı uygulamaları (örf) ve ortaklığın vekâlet ile kefalete dayanması.',
      'Hibe ve miras gibi tesadüfî kazançlar mufâvada dışında tutulduğundan garar giderilmiş olur.',
      'Merğînânî, el-Hidâye, III, 5–8; Mecelle, md. 1331.',
    ],
    safii: [
      'Şirket-i mufâvada aşırı belirsizlik (garar) sebebiyle bâtıldır; yalnız sermayeli inân ortaklığı caizdir.',
      'Şâfiî mezhebine göre ortakların ileride ne kazanacağı veya hangi borçlara kefil olacağı belirsiz olduğundan mufâvada ortaklığı geçersizdir. Sadece sermayelerin karıştırıldığı şirket-i inân meşrudur.',
      'Garar satışını ve belirsiz borçlanmayı yasaklayan genel hadisler.',
      'Ortaklığın sıhhati, sermayenin ve sorumluluğun baştan açıkça sınırlanmasına bağlıdır.',
      'Nevevî, Ravzatü’t-Tâlibîn, IV, 281.',
    ],
    maliki: [
      'Ortakların birbirine mutlak ticaret yetkisi (tefvîz) verdiği şirket-i mufâvada caizdir; ancak sermaye eşitliği şart değildir.',
      'Mâlikî mezhebinde mufâvada, Hanefîlerdeki gibi tüm varlıklarda mutlak eşitlik değil, her ortağın diğerine danışmadan ortaklık sermayesiyle serbestçe ticaret yapabilmesi anlamına gelir ve bu şekliyle sahihtir.',
      'Ticaretin hız ve esneklik gerektirmesi, vekâletin genişletilebilmesi.',
      'Sermaye oranında kâr-zarar bölüşümü korunduğu sürece geniş temsil yetkisi garar oluşturmaz.',
      'İbn Rüşd, Bidâyetü’l-Müctehid, II, 255; Desûkî, Hâşiye, III, 355.',
    ],
    hanbeli: [
      'Miras/buluntu mal gibi gayriticarî kazançları içermemek şartıyla tüm ticaret ve emek faaliyetlerini kapsayan mufâvada caizdir.',
      'Hanbelî mezhebine göre ortaklar hem sermaye hem emek hem itibar ortaklıklarını bir araya getirip geniş yetkili bir şirket kurabilirler; ancak tesadüfî kazançlar (miras, hibe, lukata) buna dâhil edilemez.',
      'Akitlerde ve ortaklıklarda asıl olanın cevaz olması ve bilinen ticaret sınırları içinde garar bulunmaması.',
      'Sorumluluğun ticari faaliyetlerle sınırlandırılması hukukî dengeyi korur.',
      'İbn Kudâme, el-Muğnî, VII, 118–121.',
    ],
    contemporaryNote:
      'Modern ticaret hukukundaki “kollektif şirket” (sınırsız müteselsil sorumluluk) Hanefîlerin şirket-i mufâvada modeline, “limited ve anonim şirket” (sermaye oranında sınırlı sorumluluk) ise dört mezhebin ittifakla kabul ettiği şirket-i inân modeline tekabül eder.',
    kaideIds: ['kaide-36', 'kaide-87', 'kaide-19'],
  }),

  buildMesele({
    id: 'vekilin-kendi-kendisiyle-islem-yapmasi',
    code: 'FIK-130',
    title: 'Vekâlet Akdinde Vekilin Kendi Kendisiyle İşlem Yapması',
    arabicTitle: 'شراء الوكيل لنفسه مما وُكّل في بيعه',
    domain: 'Muamelat',
    summary:
      'Bir malı satmakla görevlendirilen vekilin o malı bizzat kendisi için satın almasının (veya kendi malını müvekkiline satmasının) çıkar çatışması bakımından hükmü.',
    introProse:
      'Temsil hukukunun en hassas noktası çıkar çatışması (töhmet) riskidir. Müvekkil adına en yüksek fiyatı araması gereken satım vekili, alıcı konumuna geçtiğinde en düşük fiyatı ister; bu iki zıt menfaatin aynı kişide birleşmesinin akdi geçersiz kılıp kılmayacağı dört mezhepte tartışılmıştır.',
    quote: [
      'Bir kimse aynı satım akdinde hem satıcı hem alıcı olamaz; zira bu iki sıfatın menfaati birbiriyle çatışır.',
      'Kâsânî, Bedâyiu’s-Sanâyi’, VI, 28',
    ],
    texts: [
      [
        'Ayet',
        'Nisâ Sûresi, 4/58',
        'Allah size emanetleri mutlaka ehline vermenizi emreder.',
      ],
    ],
    hanefi: [
      'Müvekkilin açık izni yoksa vekil satmakla görevli olduğu malı kendisine satın alamaz; ancak baba ve vasî belirli şartlarla alabilir.',
      'Hanefî mezhebine göre vekil, aynı anda hem satıcı hem alıcı sıfatını üstlenemez ve satım hukuku (hukûku’l-akd) vekile raci olduğu için kendi kendine teslim ve tahsilat yapması imkânsızdır. Ancak müvekkil fiyat belirleyip açıkça izin verirse (veya üçüncü kişi aracılığıyla) caiz olabilir.',
      'Çıkar çatışması (töhmet) ve bir sözleşmede iki zıt tarafın aynı kişide birleşememesi kuralı.',
      'Vekil, müvekkilin çıkarını azamileştirmekle yükümlüdür; kendisi alıcı olunca bu görev zedelenir.',
      'Merğînânî, el-Hidâye, III, 145; Mecelle, md. 1488.',
    ],
    safii: [
      'Müvekkil izin verse bile vekilin kendi kendine satış yapması sahih değildir (fiyat tayin edilse dahi meşhur görüşte caiz değildir).',
      'Şâfiî mezhebinde esah görüşe göre vekil satmakla görevli olduğu malı kendisine, küçük çocuğuna veya velayeti altındakilere satamaz; zira örfen “sat” emri başkasına satmayı ifade eder ve tek kişi hem icap hem kabul yapamaz.',
      'Örfî delâlet ve töhmetin (çıkar çatışmasının) kesin biçimde önlenmesi.',
      'Akitlerde iki ayrı irade ve iki ayrı taraf bulunması asıldır.',
      'Nevevî, Ravzatü’t-Tâlibîn, IV, 319–321.',
    ],
    maliki: [
      'Müvekkilin açık rızasıyla veya malı piyasa rayicinden yüksek bedelle alacaksa vekilin kendisine alması caizdir.',
      'Mâlikî mezhebinde meşhur görüşe göre müvekkil fiyatı açıkça tayin etmişse veya vekil piyasadaki en yüksek teklifin üzerine çıkarak müvekkile açık fayda sağlıyorsa (töhmet ortadan kalktığı için) kendisine satın alması caizdir.',
      'Yasağın illeti töhmet ve zarardır; müvekkilin açık rızası veya menfaat garantisi bu illeti ortadan kaldırır.',
      'Emlakçı veya komisyoncu, piyasa fiyatının üzerinde açıkça alıcı olduğunda müvekkil zarar değil kâr eder.',
      'Desûkî, Hâşiye, III, 391–393.',
    ],
    hanbeli: [
      'İzinsiz alması caiz değildir; ancak müvekkil açıkça izin verirse vekilin malı kendisine alması caizdir.',
      'Hanbelî mezhebine göre vekil izinsiz olarak kendi kendisiyle işlem yapamaz. Fakat müvekkil buna açıkça rıza göstermişse (veya bedel önceden sabitlenmişse) İmam Ahmed’den gelen güçlü rivayete göre akit sahihtir.',
      'Töhmetin ancak müvekkilin bilgisi ve rızasıyla bertaraf edilmesi.',
      'Müvekkilin kendi hakkından bilerek rıza göstermesi hâlinde akdi yasaklamanın gerekçesi kalmaz.',
      'İbn Kudâme, el-Muğnî, VII, 232–235.',
    ],
    contemporaryNote:
      'Modern borçlar ve sermaye piyasası hukukunda “temsilcinin kendisiyle işlem yapma yasağı” (TBK md. 504; brokerların müşteri emriyle kendi portföyünü eşleştirmemesi) ancak açık izin veya borsada sabit rayiç varsa serbest bırakılarak Mâlikî ve Hanbelî dengesiyle örtüşür.',
    kaideIds: ['kaide-3', 'kaide-19', 'kaide-58'],
  }),

  buildMesele({
    id: 'sulh-an-inkar-inkar-uzerine-sulh',
    code: 'FIK-131',
    title: 'Sulh Akdinde İnkâr Üzerine Sulh (Sulh an İnkâr) Meselesi',
    arabicTitle: 'الصلح عن إنكار أو سكوت',
    domain: 'Muamelat',
    summary:
      'Davalının borcu veya malı inkâr etmesine (yahut susmasına) rağmen mahkeme ve husumetten kurtulmak için belirli bir bedel ödeyerek davacıyla anlaşmasının (sulh an inkâr) geçerliliği.',
    introProse:
      'Yargılamalarda davalı bazen borcu kabul etmediği hâlde uzun dava masraflarından, yemin etmekten veya itibar kaybından kaçınmak için belirli bir miktar ödeyerek anlaşma (sulh) yoluna gider. Bu uzlaşmanın haksız kazanç mı yoksa meşru bir sulh mu olduğu hususunda Şâfiî mezhebi cumhurdan ayrılır.',
    quote: [
      'Müslümanlar arasında sulh caizdir; ancak helali haram veya haramı helal kılan sulh müstesnadır.',
      'Ebû Dâvûd, Akdiye, 12; Tirmizî, Ahkâm, 17',
    ],
    texts: [
      ['Ayet', 'Nisâ Sûresi, 4/128', 'Sulh (anlaşma) daha hayırlıdır.'],
      [
        'Hadis',
        'Tirmizî, Ahkâm, 17',
        '“Müslümanlar arasında sulh caizdir; yalnız helali haram veya haramı helal kılan sulh bunun dışındadır.”',
      ],
    ],
    hanefi: [
      'İnkâr veya sükût üzerine yapılan sulh caiz ve bağlayıcıdır.',
      'Hanefî mezhebine göre inkâr üzerine sulh, davacı bakımından malını/hakkını kısmen tahsil, davalı bakımından ise husumeti kesip yemin yükünden kurtulmak (iftidâü’l-yemîn) hükmündedir. Dolayısıyla akit kazaen sahih ve bağlayıcıdır.',
      'Sulh ayetinin ve hadisinin umumiliği; toplumsal barış ve dava yükünün azaltılması.',
      'Davalı bu bedeli haksız bir borcu itiraf ederek değil, mahkeme meşakkatini ve husumeti sona erdirmek karşılığında ödemektedir.',
      'Merğînânî, el-Hidâye, III, 189; Mecelle, md. 1535, 1551.',
    ],
    safii: [
      'İnkâr ve sükût üzerine yapılan sulh bâtıldır; yalnız ikrar (kabul) üzerine sulh geçerlidir.',
      'Şâfiî mezhebine göre davalı borcu inkâr ettiği sürece ortada karşılıklı razı olunan bir hak yoktur. Davacı haklıysa davalının inkârı zulümdür; davalı haklıysa davacının aldığı para haksız kazançtır. Bu sebeple inkâr üzerine sulh geçersizdir.',
      '“Mallarınızı aranızda bâtıl yollarla yemeyin” (Bakara, 2/188) ayeti.',
      'Taraflardan biri mutlaka yalan söylemektedir; yalan ve haksız iddia üzerine meşru bir ivaz sözleşmesi kurulamaz.',
      'Nevevî, Ravzatü’t-Tâlibîn, IV, 198–200.',
    ],
    maliki: [
      'İnkâr üzerine sulh caiz ve bağlayıcıdır; ancak davacının iddiasında yalan söylediği kesinleşirse aldığı bedel helal olmaz.',
      'Mâlikî mezhebi kazaî geçerlilik ile diyânî sorumluluğu ayırır: Mahkeme önünde inkâr üzerine sulh geçerlidir ve husumeti bitirir; ancak davacı aslında alacağı olmadığını biliyorsa aldığı mal Allah katında kendisine haramdır.',
      'Nisâ 4/128’in mutlaklığı ve davalının zaman/itibarını korumak için malından fedakârlık yapabilmesi.',
      'Hukukî sulh kapısını kapatmak, delili eksik olan pek çok hak sahibini tamamen mağdur eder.',
      'İbn Rüşd, Bidâyetü’l-Müctehid, II, 304; Desûkî, Hâşiye, III, 322.',
    ],
    hanbeli: [
      'İnkâr üzerine sulh caizdir; taraflardan her biri kendi inancına göre muamele eder.',
      'Hanbelî mezhebine göre davalı inkâr etse de davacıyla sulh yapması sahihtir. Ancak davacı haksız yere dava açtığını biliyorsa aldığı bedel ona haramdır; davalı da gerçekten borçlu olduğunu bilerek inkâr edip eksik ödediyse kalan borç zimmetinde kalır.',
      '“Müslümanlar arasında sulh caizdir” hadisi ve yargısal çekişmelerin dostane çözümü maslahatı.',
      'İnsanların yeminden sakınmak ve huzuru sağlamak için mal ödemeleri meşru bir menfaattir.',
      'İbn Kudâme, el-Muğnî, VII, 6–10.',
    ],
    contemporaryNote:
      'Modern hukuktaki “arabuluculuk” ve “dava dışı uzlaşma (settlement without admission of liability)” mekanizmaları, cumhurun inkâr üzerine sulhu geçerli sayan doktriniyle tam bir uyum içindedir.',
    kaideIds: ['kaide-19', 'kaide-36', 'kaide-58'],
  }),

  buildMesele({
    id: 'ibrada-borclunun-kabulu-gerekir-mi',
    code: 'FIK-132',
    title: 'İbrâ (Alacaktan Feragat) İşleminde Borçlunun Kabulü Gerekir mi?',
    arabicTitle: 'هل يشترط قبول المدين في الإبراء من الدين',
    domain: 'Muamelat',
    summary:
      'Alacaklının borçluyu borcundan kurtarmasının (ibrâ) tek taraflı bir hak düşümü (ıskat) mü yoksa borçlunun kabulüne bağlı bir bağış/temlik mi olduğu ihtilafı.',
    introProse:
      'Bir kimsenin alacağından vazgeçtiğini beyan etmesi (ibrâ) hem borç ilişkilerinde hem miras tasfiyesinde sıkça uygulanır. Eğer borçlu “minnet altında kalmak istemiyorum, borcumu ödeyeceğim” diyerek ibrâyı reddederse borcun düşüp düşmeyeceği dört mezhebin hukuk teorisine göre farklı sonuçlanır.',
    quote: [
      'İbrâ tek taraflı bir ıskat olmakla birlikte temlik yönü de taşıdığından, borçlunun kabulüne muhtaç değildir fakat reddiyle reddedilir.',
      'Mecelle-i Ahkâm-ı Adliyye, md. 1568',
    ],
    texts: [
      [
        'Ayet',
        'Bakara Sûresi, 2/280',
        'Eğer borçlu darlık içindeyse genişliğe çıkıncaya kadar mühlet verin; alacağınızı bağışlamanız (sadaka saymanız) ise sizin için daha hayırlıdır.',
      ],
    ],
    hanefi: [
      'İbrâ borçlunun kabulüne bağlı değildir, tek taraflı beyanla geçerli olur; ancak borçlu reddederse (reddiyle) düşer.',
      'Hanefî mezhebine göre ibrâ hem ıskat (hak düşümü) hem temlik (bağış) özelliği taşır. Iskat yönü gereği borçlunun kabulü aranmaz ve gıyabında bile geçerlidir; temlik yönü gereği ise borçlu minnet yükü istemeyip reddederse ibrâ geri döner.',
      'İbrânın mahiyet itibarıyla borcu zimmetten düşürmesi ve kimseye istemediği bir minnetin zorla yüklenememesi.',
      'Bu ikili denge, hem alacaklının tek taraflı iyilik yapmasını kolaylaştırır hem borçlunun onurunu korur.',
      'İbn Âbidîn, Reddü’l-Muhtâr, V, 682; Mecelle, md. 1568.',
    ],
    safii: [
      'Esah görüşe göre ibrâ sırf ıskattır; borçlunun ne kabulü gerekir ne de reddiyle bozulur.',
      'Şâfiî mezhebinde müftâ-bih görüşe göre ibrâ, alacaklının zimmetteki hakkını tek taraflı olarak silmesidir. Bu nedenle borçlunun haberi veya kabulü şart olmadığı gibi, sonradan reddetmesiyle de düşen borç geri dönmez (ancak alacak miktarının bilinmesi şart koşulur).',
      'Kişinin kendi alacağı üzerinde tam tasarruf yetkisine sahip olması ve düşen hakkın (sâkıtın) geri dönmeyeceği (es-sâkıtu lâ yeûd) kaidesi.',
      'Bir hak bir kez sükût ettiğinde onu yeniden ihdas etmek için yeni bir borç sebebi gerekir.',
      'Nevevî, Ravzatü’t-Tâlibîn, IV, 224–227.',
    ],
    maliki: [
      'İbrâ tamamen tek taraflı ıskattır; borçlunun kabulü aranmaz ve reddiyle geçersiz olmaz.',
      'Mâlikî mezhebine göre alacaklı borcu affettiği anda borç kesin biçimde zimmetten düşer. Borçlunun kabul etmesi gerekmez ve reddetmesi hukukî bir sonuç doğurmaz (hatta bilinmeyen alacaktan ibrâ dahi caizdir).',
      'Bakara 2/280’de alacağı bağışlamanın tamamen alacaklının iradesine bağlanması.',
      'Alacaklı kendi malvarlığı üzerindeki hakkından feragat etmektedir; borçlunun burada yeni bir külfeti doğmamaktadır.',
      'Desûkî, Hâşiye, III, 326.',
    ],
    hanbeli: [
      'İbrâ sırf ıskattır; borçlunun kabulü gerekmez ve reddetmesiyle borç geri dönmez.',
      'Hanbelî mezhebine göre ibrâ, talâk ve köle azadı gibi tek taraflı bir hak düşümüdür. Alacaklı “alacağımdan vazgeçtim” dediği an borç sona erer; borçlu kabul etmese de hüküm değişmez.',
      'Düşen hakkın geri dönmemesi ilkesi ve hak sahibinin tek taraflı feragat yetkisi.',
      'İbrâ bir aynın teslimi değil, zimmette mevcut soyut bir hakkın ortadan kaldırılmasıdır.',
      'İbn Kudâme, el-Muğnî, VII, 18–21.',
    ],
    contemporaryNote:
      'Modern Türk Borçlar Kanunu’nda (TBK md. 132) ibra iki taraflı bir sözleşme sayılırken, İslam hukukunun çoğunluğu (Mâlikî, Şâfiî, Hanbelî) ibrayı tek taraflı hak düşümü, Hanefîler ise reddedilebilir tek taraflı işlem olarak yapılandırmıştır.',
    kaideIds: ['kaide-51', 'kaide-3', 'kaide-19'],
  }),

  buildMesele({
    id: 'lukata-buluntu-mal-ilan-ve-mulkiyet',
    code: 'FIK-133',
    title: 'Lukata (Buluntu Mal) İlan Süresi ve Bulan Kişinin Mülkiyetine Geçmesi',
    arabicTitle: 'أحكام اللقطة ومدة التعريف وتملكها',
    domain: 'Muamelat',
    summary:
      'Yolda veya kamusal alanda bulunan kıymetli eşyanın (lukata) ne kadar süre ilan edileceği ve sahibi çıkmadığında bulan kişinin (zengin olsa bile) bunu mülkiyetine geçirip geçiremeyeceği.',
    introProse:
      'Kaybolan malların zayi olmasını önlemek amacıyla İslam hukuku buluntu mal (lukata) konusunda titiz bir emanet ve ilan rejimi kurmuştur. Bir yıllık ilan süresinden sonra sahibi çıkmayan malın bulan kişiye mülk olup olmayacağı, özellikle bulanın zengin veya fakir olması bakımından Hanefîlerle cumhur arasında farklılaşır.',
    quote: [
      'Buluntu malın kabını ve bağını belle, sonra bir yıl boyunca ilan et; sahibi gelmezse senin tasarrufuna kalır (gelirse ödersin).',
      'Buhârî, Lukata, 1; Müslim, Lukata, 1',
    ],
    texts: [
      [
        'Hadis',
        'Buhârî, Lukata, 1; Müslim, Lukata, 1',
        'Zeyd b. Hâlid el-Cühenî (r.a.): “Kabını ve bağını tanı, sonra bir yıl ilan et; sahibi tanıyıp gelirse ver, gelmezse ondan yararlan.”',
      ],
    ],
    hanefi: [
      'Değerli mal bir yıl (az değerli mal örfe göre birkaç gün) ilan edilir; sahibi çıkmazsa fakir bulan kendisi kullanabilir, zengin ise tasadduk eder.',
      'Hanefî mezhebine göre bulan kişi buluntu malı bir yıl boyunca ilan ettikten sonra sahibi çıkmazsa, bulan fakirse kendisi harcayabilir; zenginse fakirlere sadaka olarak verir (sahibi sonradan gelirse sadakaya razı olur veya tazminini ister).',
      'Zeyd b. Hâlid hadisinin “sahibi çıkmazsa tasadduk et” rivayetleriyle birlikte değerlendirilmesi.',
      'Başkasının malı, zengin kimsenin mülkiyetine karşılıksız geçmez; sadaka vermek ise mal sahibine sevap kazandırır.',
      'Merğînânî, el-Hidâye, II, 412–414.',
    ],
    safii: [
      'Değerli mal bir yıl ilan edildikten sonra bulan kişi zengin de olsa fakir de olsa tazmin sorumluluğuyla mülkiyetine geçirebilir.',
      'Şâfiî mezhebine göre bir yıllık ilan sonunda sahibi çıkmazsa bulan kişi “temellük ettim” diyerek malı mülkiyetine alabilir ve kullanabilir. Ancak sahibi sonradan çıkıp ispat ederse mal duruyorsa aynını, harcandıysa bedelini ödemek zorundadır.',
      'Buhârî ve Müslim’deki “onunla dilediğini yap / harca (fe-şe’nüke bihâ)” hadisinin zengin-fakir ayrımı yapmaması.',
      'Buluntu malı koruma külfetine katlanan kişiye bu hakkın tanınması, insanların kayıp eşyayı koruyup ilan etmesini teşvik eder.',
      'Nevevî, el-Mecmû’, XV, 260–275.',
    ],
    maliki: [
      'Bir yıl ilan edilir; ardından bulan kişi ister muhafaza eder, ister tasadduk eder, ister zengin dahi olsa tazmin kaydıyla kendisine mal eder.',
      'Mâlikî mezhebine göre bir yıllık ilan sonrasında bulanın önünde üç seçenek vardır: Sahibi adına saklamaya devam etmek, sadaka vermek veya bedelini zimmetinde borç bilerek mülkiyetine geçirip kullanmak.',
      'Zeyd b. Hâlid hadisinin mutlak ifadeleri ve emanetlerin korunması maslahatı.',
      'Her üç seçenekte de asıl mal sahibinin sonradan ortaya çıkması hâlinde hakkı tazmin güvencesi altındadır.',
      'İbn Rüşd, Bidâyetü’l-Müctehid, II, 315–319.',
    ],
    hanbeli: [
      'Bir yıl ilan edildikten sonra mal doğrudan bulanın (zengin olsun fakir olsun) mülkiyetine geçer; ancak sahibi çıkarsa öder.',
      'Hanbelî mezhebine göre bir yıllık usulüne uygun ilan tamamlandığında, zengin veya fakir fark etmeksizin lukata bulanın mülkü olur; fakat sahibi ileride gelip vasıflarını doğru bildirirse bedelini ona iade etmesi gerekir (Mekke/Harem buluntusu hariç).',
      'Müslim’deki “sahibi gelirse ver, gelmezse harca; sonra bir gün gelirse öde” rivayeti.',
      'Sarih hadis, zengin ile fakir arasında bir ayrım gözetmemiştir.',
      'İbn Kudâme, el-Muğnî, VIII, 264–275.',
    ],
    contemporaryNote:
      'Günümüzde kayıp eşyaların belediye/polis kayıp eşya bürolarına teslim edilmesi ve dijital platformlarda ilan edilmesi klasik “ta’rîf” (ilan) görevini çok daha etkin biçimde yerine getirmektedir.',
    kaideIds: ['kaide-19', 'kaide-36', 'kaide-96'],
  }),

  buildMesele({
    id: 'ariyet-malin-kusursuz-telefinde-tazmin',
    code: 'FIK-134',
    title: 'Âriyet (Ödünç Kullanım) Malın Kusursuz Telef Olmasında Tazmin',
    arabicTitle: 'ضمان العارية إذا تلفت بغير تعدٍ ولا تفريط',
    domain: 'Muamelat',
    summary:
      'Ücretsiz olarak kullanılmak üzere ödünç alınan (âriyet) bir eşyanın ödünç alanın hiçbir kusuru veya ihmali olmaksızın telef olması hâlinde tazmin edilip edilmeyeceği.',
    introProse:
      'Komşuluk ve dayanışmanın temel araçlarından biri olan âriyet (karşılıksız kullanım ödüncü) akdinde ödünç alanın eli emanet eli (yed-i emânet) mi yoksa tazmin eli (yed-i damân) midir? Mezhepler, Hz. Peygamber’in Safvân b. Ümeyye’den zırh ödünç alırken söylediği hadisin yorumuna göre ayrışmıştır.',
    quote: [
      'Âriyet malda ödünç alan emîndir; kusuru ve haddi aşması yoksa tazminle sorumlu tutulamaz.',
      'Kâsânî, Bedâyiu’s-Sanâyi’, VI, 216',
    ],
    texts: [
      [
        'Hadis',
        'Ebû Dâvûd, Büyû’, 88; Tirmizî, Büyû’, 39',
        'Semüre b. Cündeb: “El, aldığını geri verinceye kadar sorumludur.” — Safvân’a: “Hayır, tazmin garantili ödünçtür (âriyetün madmûnetün).”',
      ],
      [
        'Hadis',
        'Dârekutnî, III, 41',
        '“Ödünç alana (müsteîre), hıyanet etmedikçe tazmin gerekmez.”',
      ],
    ],
    hanefi: [
      'Âriyet emanettir; ödünç alanın kasıt, ihmal veya sözleşmeye aykırı kullanımı yoksa tazmin gerekmez.',
      'Hanefî mezhebine göre ödünç alan kimse malı sahibinin rızasıyla elinde bulundurduğu için emîn hükmündedir. Mal doğal afet veya kusursuz kaza sonucu telef olursa ödemez; hatta tazmin şartı koşulsa bile bu şart geçersizdir.',
      '“Hıyanet etmedikçe ödünç alana tazmin yoktur” ilkesi ve mal sahibinin rızasıyla teslim (kabz bi-izni’l-mâlik).',
      'Kişiyi iyilik ve dayanışma akdinde kusursuz zarardan sorumlu tutmak yardımlaşmayı daraltır; Safvân hadisi ise mal sahibi henüz Müslüman olmadığı için ona özel verilmiş bir teminattır.',
      'Merğînânî, el-Hidâye, III, 212; Mecelle, md. 813.',
    ],
    safii: [
      'Ödünç mal mutad kullanım dışında telef olursa tazmin gerekir; mutad kullanım esnasında yıpranır veya telef olursa tazmin gerekmez.',
      'Şâfiî mezhebine göre âriyet, tazmin sorumluluğu (damân) doğurur. Ancak mal sahibinin izin verdiği normal kullanım sırasında mal eskir veya kırılırsa (örn. ödünç alınan elbisenin giyilirken yıpranması) ödünç alan sorumlu olmaz; bunun dışındaki kayıp ve telef hâllerinde kusursuz da olsa tazmin eder.',
      'Safvân b. Ümeyye hadisi (“tazmin garantili ödünç”) ve “El aldığından sorumludur” hadisi.',
      'Ödünç alan bu akitten tek taraflı menfaat sağladığı için malın korunma riskini de üstlenir.',
      'Nevevî, Ravzatü’t-Tâlibîn, IV, 405–408.',
    ],
    maliki: [
      'Gizlenebilen (taşınabilir) eşyalarda kusursuz telef iddia edilirse ispat edilmedikçe tazmin gerekir; gizlenemeyen büyük eşyalarda (hayvan, ev) kusursuz telef tazmin edilmez.',
      'Mâlikî mezhebi ince bir ayrım yapar: Ziynet, alet ve para gibi kolayca saklanabilecek şeylerde ödünç alan yangın/hırsızlık gibi açık bir delil getirmedikçe tazmin eder; ev, araba veya hayvan gibi telef olduğu gizlenemeyecek şeylerde ise kusuru yoksa tazmin etmez.',
      'Maslahat ve töhmetin (suiistimalin) önlenmesi prensibi.',
      'Bu ayrım hem ödünç vereni haksız “kayboldu” iddialarına karşı korur hem de açık felaketlerde ödünç alana adaletsizlik yapılmasını önler.',
      'İbn Rüşd, Bidâyetü’l-Müctehid, II, 310; Desûkî, Hâşiye, III, 444.',
    ],
    hanbeli: [
      'Âriyet mal her hâlükârda tazmine tâbidir; ödünç alanın kusuru olmasa bile telef olursa değerini öder.',
      'Hanbelî mezhebine göre âriyet akdi emanet değil damân (tazmin) doğurur. İster mutad kullanım esnasında ister mücbir sebeple telef olsun ödünç alan o malı sahibine tazmin etmekle yükümlüdür.',
      'Safvân b. Ümeyye’ye söylenen “âriyetün madmûnetün” hadisi ve Semüre b. Cündeb’in “El aldığını iade edinceye kadar sorumludur” hadisi.',
      'Karşılıksız olarak başkasının malından yalnız kendi menfaati için yararlanan kimse o malın riskini de yüklenmelidir.',
      'İbn Kudâme, el-Muğnî, VII, 344–349.',
    ],
    contemporaryNote:
      'Ödünç araç, profesyonel ekipman veya kütüphane materyali paylaşımında, tarafların önceden hasar sorumluluğunu sözleşmeyle belirlemesi ve sigorta mekanizması, klasik emanet–damân ihtilafından doğan uyuşmazlıkları ortadan kaldırmaktadır.',
    kaideIds: ['kaide-85', 'kaide-87', 'kaide-19'],
  }),

  buildMesele({
    id: 'cuale-odul-vaadi-akdi',
    code: 'FIK-135',
    title: 'Cuâle (Ödül Vaadi / Sonuca Bağlı Ücret) Akdinin Hükmü',
    arabicTitle: 'حكم عقد الجعالة وشروطها',
    domain: 'Muamelat',
    summary:
      'Belirli bir sonucu gerçekleştirene (kayıp eşyayı bulana, bir projeyi başarana veya şifa/çözüm üretene) önceden ilan edilen ödülü verme taahhüdünün (cuâle) meşruiyeti.',
    introProse:
      'Klasik kira/hizmet akdinde (icâre) işin süresi ve kapsamının baştan net olması şart koşulur. Oysa kayıp bir malı bulmak, bilimsel bir problemi çözmek veya satış/komisyon hedefine ulaşmak gibi işlerde süre ve emek önceden bilinemez. İşte bu ihtiyacı karşılayan “cuâle” akdi, cumhur ile Hanefîler arasında garar ölçüsü açısından farklı değerlendirilmiştir.',
    quote: [
      'Kralın su kabını kim getirirse ona bir deve yükü ödül vardır; ben buna kefilim.',
      'Yûsuf Sûresi, 12/72',
    ],
    texts: [
      [
        'Ayet',
        'Yûsuf Sûresi, 12/72',
        '“Kralın su tasını arıyoruz; onu getirene bir deve yükü (ödül) vardır; ben buna kefilim” dediler.',
      ],
      [
        'Hadis',
        'Buhârî, İcâre, 16',
        'Ebû Saîd el-Hudrî’nin bir kabile reisine rukye yapıp karşılığında sürü almasını Resûlullah onaylamıştır.',
      ],
    ],
    hanefi: [
      'Kıyasen işin belirsizliği (garar) sebebiyle caiz değildir; ancak kaçak köleyi getirme gibi nass/örf bulunan dar alanlarda istihsanen kabul edilir.',
      'Hanefî mezhebine göre cuâlede hem yapılacak işin miktarı hem kimin yapacağı belirsiz olduğundan icâre şartlarına uymaz ve kural olarak fâsiddir. Fakat son dönem Hanefî fakihleri toplumsal ihtiyaç sebebiyle komisyonculuk (simsârlık) ve belirli ödül vaatlerinde ecr-i misil veya örfe dayalı istihsana geniş yer vermiştir.',
      'İcâre akdinde işin ve sürenin bilinmesi şartı; garardan kaçınma ilkesi.',
      'Belirsiz iş üzerine kurulan sözleşme, işi yarıda bırakanların hak talebi gibi anlaşmazlıklara yol açabilir.',
      'Kâsânî, Bedâyiu’s-Sanâyi’, VI, 202; İbn Âbidîn, Reddü’l-Muhtâr, IV, 281.',
    ],
    safii: [
      'Cuâle caiz ve meşru bir akittir; iş tamamlanana kadar taraflar dönebilir, ancak işe başlandıktan sonra vaad eden dönerse ecr-i misil öder.',
      'Şâfiî mezhebine göre meşru ve faydalı bir sonucun elde edilmesi için belirli bir ödül vaat etmek sahihtir. Sonucu gerçekleştiren kişi ödüle hak kazanır; başaramazsa hiçbir ücret talep edemez.',
      'Yûsuf 12/72 ayeti ve Buhârî’deki Ebû Saîd el-Hudrî rukye hadisi.',
      'Kayıp eşyanın bulunması veya karmaşık bir sorunun çözülmesi gibi işlerde süreyi önceden belirlemek imkânsızdır; hâcet sebebiyle garar müsamaha edilir.',
      'Nevevî, Ravzatü’t-Tâlibîn, V, 267–274.',
    ],
    maliki: [
      'Cuâle caizdir; ancak işe başlanmadan önce vaad eden dönebilir, başlandıktan sonra vaad eden için bağlayıcı hâle gelir.',
      'Mâlikî mezhebine göre hem belirli bir kişiye hem de kamuya açık olarak (“şu işi kim yaparsa ona şu kadar ödül”) cuâle ilanı yapılabilir. İşe başlandıktan sonra ödül vaat eden tek taraflı vazgeçemez.',
      'Yûsuf 12/72 ayeti, rukye hadisi ve toplumsal ihtiyaç (hâcet) prensibi.',
      'İşe başlayan kişinin emeğinin boşa gitmemesi için vaad edenin keyfî cayması engellenir.',
      'İbn Rüşd, Bidâyetü’l-Müctehid, II, 240; Desûkî, Hâşiye, IV, 64.',
    ],
    hanbeli: [
      'Cuâle hem muayyen kişiye hem de umuma açık olarak caizdir; gayri lâzım (cayılabilir) bir akittir.',
      'Hanbelî mezhebine göre süresi veya emeği önceden kestirilemeyen her türlü meşru iş için sonuca bağlı ödül (cuâle) vaat edilebilir. Vaad eden, işi yapan kişi sonuca ulaşmadan dönerse harcanan emeğin ecr-i mislini tazmin eder.',
      'Yûsuf 12/72 ayeti ve Buhârî’deki rukye hadisi.',
      'İslam hukuku, toplumun gerçek ihtiyaç duyduğu faydalı sözleşmelere makul ölçülerle izin verir.',
      'İbn Kudâme, el-Muğnî, VIII, 323–330.',
    ],
    contemporaryNote:
      'Yazılım güvenlik açığı ödül programları (bug bounty), Ar-Ge yarışmaları, emlak/satış başarı komisyonları ve kitle kaynaklı (crowdsourcing) proje ödülleri, cumhurun meşru gördüğü cuâle akdinin doğrudan modern uygulamalarıdır.',
    kaideIds: ['kaide-32', 'kaide-36', 'kaide-19'],
  }),

  buildMesele({
    id: 'narh-koyma-fiyat-mudahalesi',
    code: 'FIK-136',
    title: 'Narh Koyma (Devletin Piyasa Fiyatlarına Müdahalesi)',
    arabicTitle: 'حكم التسعير وتدخل الدولة في الأسعار',
    domain: 'Muamelat',
    summary:
      'Kamu otoritesinin temel tüketim mallarında tavan fiyat belirlemesinin (tes’îr / narh) normal piyasa şartları ile tekelcilik ve kriz dönemlerindeki fıkhî hükmü.',
    introProse:
      'Medine’de fiyatların yükselmesi üzerine sahâbe Hz. Peygamber’den (s.a.v.) narh koymasını istemiş, o ise “Fiyatları tayin eden Allah’tır” diyerek bunu reddetmiştir. Fakihler, bu hadisin serbest piyasayı koruyan mutlak bir yasak mı yoksa tekelcilik ve fahiş kâr hâlinde kamu yararına istisna tanınabilen bir kural mı olduğunu tartışmıştır.',
    quote: [
      'Piyasa satıcıları zulüm ve fahiş fiyatla halka zarar verirse, devletin adil bir fiyat (narh) koyması sadece caiz değil vaciptir.',
      'İbn Teymiyye, el-Hisbe fi’l-İslâm, s. 24',
    ],
    texts: [
      [
        'Hadis',
        'Ebû Dâvûd, Büyû’, 49; Tirmizî, Büyû’, 73',
        'Enes b. Mâlik (r.a.): “Fiyatları tayin eden, daraltan, genişleten ve rızık veren şüphesiz Allah’tır. Ben Allah’a, hiçbirinizin benden kan veya mal hususunda hak talep etmeyeceği bir hâlde kavuşmayı arzu ederim.”',
      ],
    ],
    hanefi: [
      'Normal piyasa şartlarında narh koymak caiz değildir; ancak satıcılar fahiş zamla halka zulmederse bilirkişi görüşüyle narh konulabilir.',
      'Hanefî mezhebine göre fiyat artışı tabiî arz-talep darlığından kaynaklanıyorsa devlet müdahale edemez. Fakat esnaf anlaşarak veya fırsatçılıkla aşırı fiyat uygularsa yönetici, ehl-i hibre (uzmanlar) ile istişare ederek adil tavan fiyat belirleyebilir.',
      'Enes b. Mâlik hadisi (serbest piyasa aslı) ile “zarar-ı âmı def için zarar-ı hâs ihtiyar olunur” (Mecelle md. 26) ilkesi.',
      'Mülkiyet hakkına saygı asıldır; ancak toplumun temel gıdasını tehdit eden tekelcilik kamu düzeniyle önlenir.',
      'Merğînânî, el-Hidâye, IV, 93; İbn Âbidîn, Reddü’l-Muhtâr, VI, 399.',
    ],
    safii: [
      'Kural olarak narh koymak haramdır; ancak kıtlık ve tekelcilik gibi zaruret hâllerinde kamu maslahatı için izin veren görüşler mevcuttur.',
      'Şâfiî mezhebinin zâhir görüşüne göre devletin mal sahiplerini belirli bir fiyattan satmaya zorlaması caiz değildir; zira mülkiyet hakkı sahibine aittir. Bununla birlikte bazı Şâfiî fakihler kıtlık dönemlerinde temel gıda için müdahaleye cevaz vermiştir.',
      'Enes b. Mâlik hadisinin açık ifadesi ve Nisâ 4/29’daki “karşılıklı rızaya dayalı ticaret” ilkesi.',
      'Zoraki düşük fiyat koymak malların piyasadan çekilmesine ve karaborsanın büyümesine yol açabilir.',
      'Nevevî, el-Mecmû’, XIII, 39–42.',
    ],
    maliki: [
      'Normalde narh konulmaz; ancak satıcılar piyasa düzenini bozarsa veya tekel oluşturursa devletin narh koyması caiz ve gereklidir.',
      'Mâlikî mezhebinde İmam Mâlik, pazarda genel fiyatın çok altında satıp esnafı batıranlara veya aşırı fiyatla halkı ezenlere müdahale edilmesini (Hz. Ömer’in Hâtıb b. Ebî Beltea uygulaması gibi) meşru görür.',
      'Hz. Ömer’in pazarda fiyat dengesini bozan tüccara müdahalesi (Muvatta’, Büyû’, 56) ve mesâlih-i mürsele.',
      'Kamu menfaati (maslahat-ı âmme), ferdi mülkiyet serbestisini makul çerçevede sınırlayabilir.',
      'İbn Rüşd, Bidâyetü’l-Müctehid, II, 190; Bâcî, el-Müntekâ, V, 18.',
    ],
    hanbeli: [
      'Tabii fiyat artışında narh haramdır; fakat tekel, kartel veya acil ihtiyaç hâlinde adil narh koymak vaciptir.',
      'Hanbelî mezhebinde klasik metinler hadisin zahiriyle narhı yasaklarken, İbn Teymiyye ve İbn Kayyim hadisin arz darlığından doğan tabiî artışa mahsus olduğunu, kartel ve haksız fahiş fiyat hâlinde ise devletin adil fiyat (kıymet-i misil) belirlemesinin zorunlu olduğunu ortaya koymuştur.',
      'Hadisin tarihî bağlamı (Medine’de mal azlığı) ile adaletin ikamesi ve zulmün engellenmesi nasları.',
      'Adil narh satıcıya da zarar vermez; sadece haksız tekel kârını önler.',
      'İbn Kudâme, el-Muğnî, VI, 311; İbn Kayyim, et-Turuku’l-Hükmiyye, s. 244–256.',
    ],
    contemporaryNote:
      'Modern rekabet kurumlarının kartel ve tekelcilikle mücadelesi ile doğal afet dönemlerinde temel ihtiyaçlarda tavan fiyat uygulanması, İslam hukukundaki “serbest piyasa asıldır, tekel ve krizde adil müdahale meşrudur” dengesiyle birebir örtüşür.',
    kaideIds: ['kaide-26', 'kaide-58', 'kaide-19'],
  }),

  buildMesele({
    id: 'ihtikar-stokculuk-yasaginin-kapsami',
    code: 'FIK-137',
    title: 'İhtikâr (Karaborsacılık ve Stokçuluk) Yasağının Kapsamı',
    arabicTitle: 'نطاق تحريم الاحتكار في السلع',
    domain: 'Muamelat',
    summary:
      'Fiyatların yükselmesini bekleyerek malı piyasadan çekme (ihtikâr) yasağının yalnız temel gıda maddelerine mi yoksa halkın ihtiyaç duyduğu tüm mal ve hizmetlere mi şamil olduğu.',
    introProse:
      'Hz. Peygamber (s.a.v.) “İhtikâr yapan ancak günahkârdır” buyurarak karaborsacılığı kesin biçimde yasaklamıştır. Fakihler bu yasağın hükmünde ittifak etmekle birlikte, hangi malların ihtikâr kapsamına girdiği (yalnız gıda mı, yoksa ilaç, yakıt, giyim ve tüm ihtiyaçlar mı) konusunda farklı sınırlar çizmiştir.',
    quote: [
      'İhtikâr, halkın ihtiyaç duyduğu herhangi bir malı fiyatının artmasını bekleyerek piyasadan alıkoymaktır.',
      'İmam Ebû Yûsuf; İbn Âbidîn, Reddü’l-Muhtâr, VI, 398',
    ],
    texts: [
      [
        'Hadis',
        'Müslim, Müsâkât, 129',
        'Ma’mer b. Abdullah (r.a.): “Ancak günahkâr olan kimse ihtikâr yapar.”',
      ],
      [
        'Hadis',
        'İbn Mâce, Ticârât, 6; Ahmed b. Hanbel, Müsned, II, 33',
        '“Kim Müslümanlara karşı kırk gün gıda maddesini ihtikâr ederse Allah’tan uzaklaşmış olur.”',
      ],
    ],
    hanefi: [
      'Ebû Hanîfe ve İmâm Muhammed’e göre insan ve hayvan gıdalarında, İmâm Ebû Yûsuf’a göre halkın zarar göreceği her türlü malda haramdır.',
      'Hanefî mezhebinde fetvaya elverişli geniş yaklaşımı sunan İmâm Ebû Yûsuf, gıda olsun olmasın piyasadan çekildiğinde halka zarar veren (ilaç, giyim, yakıt vb.) bütün mallarda stokçuluğu tahrîmen mekruh/haram sayar. Kendi tarlasının ürününü bekletmek ise ihtikâr sayılmaz.',
      'Müslim hadisinin mutlaklığı ve kamu zararının giderilmesi ilkesi.',
      'Yasağın illeti insanlara zarar vermektir (ıdrâr bi’n-nâs); bu illet temel gıdalar kadar diğer hayati mallarda da gerçekleşir.',
      'Kâsânî, Bedâyiu’s-Sanâyi’, V, 129; İbn Âbidîn, Reddü’l-Muhtâr, VI, 398.',
    ],
    safii: [
      'Haram olan ihtikâr, darlık zamanında satın alınıp bekletilen temel gıda (kût) maddelerine mahsustur.',
      'Şâfiî mezhebine göre ihtikârın haram olması için üç şart gerekir: Malın temel gıda olması, darlık/pahalılık anında piyasadan satın alınması ve fiyat yükselsin diye hapsedilmesi. Bolluk zamanında alıp depolamak haram değildir.',
      'Hadislerde özellikle “ta’âm” (gıda) lafzının geçmesi ve mülkiyet serbestisinin dar yorumlanmaması.',
      'Temel gıda dışındaki mallarda halkın hayatî zorunluluğu aynı derecede doğmaz.',
      'Nevevî, el-Mecmû’, XIII, 43–45.',
    ],
    maliki: [
      'Gıda, giyim, ilaç ve halkın ihtiyaç duyduğu her türlü malda darlık oluşturacak şekilde stokçuluk haramdır.',
      'Mâlikî mezhebi en kapsamlı tanımı benimser: Bir şehrin piyasasında insanların ihtiyaç duyduğu herhangi bir emtiayı fiyat yükselsin diye piyasadan çekmek haramdır; devlet bu malları zorla piyasa fiyatından sattırır.',
      'Müslim’deki “Ancak günahkâr ihtikâr yapar” hadisinin mal türüyle kayıtlanmamış mutlak ifadesi.',
      'Kamunun genel zarara uğratılması hangi emtiada olursa olsun maslahat ve adaletle bağdaşmaz.',
      'Sahnûn, el-Müdevvene, III, 355; Bâcî, el-Müntekâ, V, 16.',
    ],
    hanbeli: [
      'Meşhur görüşte temel gıda maddelerinde haramdır; ancak genişletilmiş ictihada göre kamu zararına yol açan tüm zorunlu ihtiyaçlarda haramdır.',
      'Hanbelî mezhebinin klasik metinleri ihtikârı insanların ve hayvanların temel gıdalarıyla sınırlandırır; ancak İbn Teymiyye ve çağdaş Hanbelî fıkhı, tekel oluşturup halka zarar veren her mal ve hizmetin aynı yasağa girdiğini vurgular.',
      'Müslim hadisi ve zararın izalesi kaidesi.',
      'Hükümler illetleriyle döner; toplumun zorunlu ihtiyacı olan ilaç veya enerjiyi gizlemek gıdayı gizlemekten daha hafif değildir.',
      'İbn Kudâme, el-Muğnî, VI, 316–318.',
    ],
    contemporaryNote:
      'Salgın, deprem veya ekonomik dalgalanma dönemlerinde tıbbî malzeme, yakıt, otomotiv ve temel gıda stokçuluğu, İmâm Ebû Yûsuf ve Mâlikî mezhebinin geniş ihtikâr tanımı çerçevesinde kesin olarak haram ve kamu müdahalesine konu kabul edilir.',
    kaideIds: ['kaide-19', 'kaide-26', 'kaide-58'],
  }),

  buildMesele({
    id: 'musterek-malin-musa-hibesi',
    code: 'FIK-138',
    title: 'Müşterek Malın (Müşâ’) Hibesi ve Teslim (Kabz) Şartı',
    arabicTitle: 'هبة المشاع واشتراط القبض في تمام الهبة',
    domain: 'Muamelat',
    summary:
      'Paylı mülkiyetteki (müşâ’) bir taşınmaz veya malın taksim edilmeden hisse olarak bağışlanmasının (hibe) geçerliliği ve hibenin teslimle mi yoksa akitle mi tamamlanacağı.',
    introProse:
      'Hibe (bağış) karşılıksız bir teberru akdidir. Fakihler, bağışlanan mal teslim edilmeden (kabz) mülkiyetin geçip geçmeyeceği ve özellikle bölünebilen ortak bir maldaki hisseli payın (müşâ’) taksim edilmeden bağışlanıp bağışlanamayacağı hususunda belirgin biçimde ayrışmıştır.',
    quote: [
      'Bölünmesi mümkün olan ortak bir maldaki hissenin (müşâ’) ayrılıp teslim edilmeden hibesi Hanefîlere göre fâsid, cumhura göre sahihtir.',
      'İbn Rüşd, Bidâyetü’l-Müctehid, II, 326',
    ],
    texts: [
      [
        'İcmâ / Eser',
        'Muvatta’, Akdiye, 33',
        'Hz. Ebû Bekir (r.a.) vefat hastalığında Hz. Âişe’ye bağışladığı hurmalık hakkında: “Eğer onu toplayıp kabzetmiş olsaydın senin olurdu; şimdi ise mirasçıların malıdır” demiştir.',
      ],
    ],
    hanefi: [
      'Hibe ancak teslim (kabz) ile tamamlanır; bölünebilir ortak maldaki hissenin (müşâ’) taksim edilmeden hibesi geçersizdir.',
      'Hanefî mezhebine göre taksimi mümkün olan (ev, arsa, sürü gibi) ortak bir maldaki hissenin bağışlanması, hisse ayrılıp tam olarak teslim edilmedikçe (kabz-ı kâmil) sahih olmaz. Bölünemeyen (küçük bir oda veya araç gibi) malın hissesi ise hibe edilebilir.',
      'Hz. Ebû Bekir ve Hz. Ömer’in kabz olmadan hibenin tamamlanmayacağına dair eserleri.',
      'Hibe teberru akdi olduğundan tam teslim şarttır; taksim edilmemiş hisse üzerinde bağımsız tam teslim gerçekleşmez.',
      'Merğînânî, el-Hidâye, III, 219–221; Mecelle, md. 857–858.',
    ],
    safii: [
      'Hibe kabz ile tamamlanır; ancak ortak maldaki hissenin (müşâ’) bölünmeden hibesi ve hissedarın fiilen el koymasıyla teslimi sahihtir.',
      'Şâfiî mezhebine göre hisse satılabiliyorsa bağışlanabilir de. Müşâ’ hissenin teslimi, malın tamamının alıcı/bağışlanan ile diğer ortağın ortak zilyetliğine bırakılmasıyla gerçekleşir.',
      'Müşterek malın satımına kıyas ve bağışta kolaylaştırma ilkesi.',
      'Satışta geçerli olan hisseli teslim, hibede de geçerlidir; taksim şartı bağışı gereksiz yere zorlaştırır.',
      'Nevevî, Ravzatü’t-Tâlibîn, V, 366–369.',
    ],
    maliki: [
      'Hibe sadece icap ve kabulle (akitle) bağlayıcı olur; müşâ’ hissenin hibesi de kesinlikle sahihtir.',
      'Mâlikî mezhebi diğer üç mezhepten ayrılarak hibenin teslimden önce sırf sözleşmeyle mülkiyet doğurduğunu ve bağışlayanın bundan dönemeyeceğini kabul eder. Ortak maldaki hissenin hibesi de tam geçerlidir (ancak bağışlayan iflas eder veya ölürse henüz teslim edilmemiş hibe düşer).',
      '“Akitlerinizi yerine getirin” ayeti ve bağış sözünün bağlayıcılığı.',
      'Bağış yapan kişinin hür iradesiyle kurduğu akdi teslim gecikti diye iptal etmesi güven ilkesine aykırıdır.',
      'Desûkî, Hâşiye, IV, 102–106.',
    ],
    hanbeli: [
      'Ölçülen ve tartılan mallarda kabz şarttır (diğerlerinde akitle tamamlanır diyen rivayet vardır); müşâ’ hissenin hibesi sahihtir.',
      'Hanbelî mezhebine göre ortak bir maldaki hissenin (ister bölünebilir ister bölünemez olsun) taksim edilmeden hibesi sahihtir ve diğer ortağın izni gerekmez.',
      'Hz. Peygamber’in ve sahâbenin hisseli mallarda tasarruf ve bağış örnekleri.',
      'Hisse belirli bir oran olarak mülkiyete konu olabildiğine göre hibeye de konu olabilir.',
      'İbn Kudâme, el-Muğnî, VIII, 240–248.',
    ],
    contemporaryNote:
      'Tapuda hisseli gayrimenkul bağışı (hibe) işlemlerinde resmî tescil “hükmî kabz” yerine geçmekte olup, cumhurun müşâ’ hissenin hibesini geçerli sayan görüşü çağdaş hukuk uygulamalarıyla tam uyumludur.',
    kaideIds: ['kaide-3', 'kaide-19', 'kaide-36'],
  }),

  buildMesele({
    id: 'borclunun-iflasinda-hapis-ve-hacr',
    code: 'FIK-139',
    title: 'Borcunu Ödemeyen veya İflas Eden Borçlunun Hapsedilmesi ve Kısıtlanması (Hacr)',
    arabicTitle: 'حبس المدين المماطل والحجر على المفلس',
    domain: 'Muamelat',
    summary:
      'Ödeme gücü olduğu hâlde borcunu savsaklayan (mümâtil) kimseye uygulanacak yaptırımlar ile gerçekten iflas eden borçlunun mallarına el konulup (hacr) hapsedilmesinin sınırları.',
    introProse:
      'Alacaklıların hakkını korumak ile gerçekten ödeme gücünü yitirmiş (mu’sir) borçluya merhamet etmek İslam icra-iflas hukukunun iki temel direğidir. Mezhepler, borçlunun malvarlığının mahkeme kararıyla kısıtlanması (hacr) ve hapis cezasının hangi şartlarda uygulanacağı konusunda ince ayrımlar yapmıştır.',
    quote: [
      'Ödeme gücü olanın borcunu geciktirmesi zulümdür; namusunu (şikâyet edilmesini) ve cezalandırılmasını helal kılar.',
      'Ebû Dâvûd, Akdiye, 29; Nesâî, Büyû’, 100',
    ],
    texts: [
      [
        'Ayet',
        'Bakara Sûresi, 2/280',
        'Eğer borçlu darlık içindeyse, genişliğe çıkıncaya kadar ona mühlet verin.',
      ],
      [
        'Hadis',
        'Buhârî, İstikrâz, 12; Müslim, Müsâkât, 33',
        'Ebû Hüreyre (r.a.): “Zenginin borcunu geciktirmesi (matlü’l-ganî) zulümdür.”',
      ],
    ],
    hanefi: [
      'İmâm Ebû Hanîfe borç sebebiyle kısıtlamayı (hacr) kabul etmez, borçlu ödeyene kadar hapsedilir; İmâmeyn ise cumhur gibi kısıtlama (hacr) ve malların satılmasını benimser (fetva İmâmeyn’e göredir).',
      'Hanefî mezhebinde fetva, İmâm Ebû Yûsuf ve İmâm Muhammed’in görüşüne göredir: Borçlunun malı borcuna yetmiyorsa hâkim onu kısıtlar (hacr) ve mallarını satarak alacaklılar arasında garâmeten (oranlı) paylaştırır. Gerçekten fakir olduğu ispatlanırsa hapsedilemez.',
      'Bakara 2/280 ayeti (fakire mühlet) ve Hz. Peygamber’in Muâz b. Cebel’in mallarını satıp alacaklılarına paylaştırması (Dârekutnî, IV, 229).',
      'İmâmeyn’in hacr görüşü, borçlunun mal kaçırmasını önleyerek alacaklıların hakkını güvence altına alır.',
      'Merğînânî, el-Hidâye, III, 279–282; Mecelle, md. 998–1002.',
    ],
    safii: [
      'Borçları malvarlığını aşan kişi alacaklıların talebiyle kısıtlanır (hacr), malları satılır; yoksulluğu sabit olan kişi hapsedilemez.',
      'Şâfiî mezhebine göre iflas edenin malları hâkim kararıyla satılarak (aslî ihtiyaçları bırakılarak) alacaklılara orantılı dağıtılır. Ödeme gücü olup gizleyen hapsedilir; gerçekten mu’sir olan ise Bakara 2/280 gereği serbest bırakılır.',
      'Muâz b. Cebel’in mallarının satılması hadisi ve Bakara 2/280’in açık emri.',
      'Kişinin hürriyetini kısıtlamak ancak haksız direnme (mümâtale) hâlinde meşrudur.',
      'Nevevî, Ravzatü’t-Tâlibîn, IV, 165–176.',
    ],
    maliki: [
      'Borçlunun mal kaçırma tehlikesi varsa kısıtlanır, malları satılır; ödeme gücü şüpheliyse hali açığa çıkana kadar hapsedilir.',
      'Mâlikî mezhebine göre borçlunun malı olup olmadığı bilinmiyorsa gerçeği ortaya çıkarmak için makul süre hapsedilebilir. İflası ve yoksulluğu sabit olduğunda ise derhal salıverilir ve ödeme gücü oluşana dek beklenir.',
      '“Zenginin geciktirmesi zulümdür” hadisi ve alacaklıların zararını giderme maslahatı.',
      'Araştırma amaçlı kısa süreli tazyik hapsi, mal gizleme hilesini önler; yoksul olduğu anlaşılınca hapis zulme dönüşür.',
      'Desûkî, Hâşiye, III, 270–280.',
    ],
    hanbeli: [
      'Borçlu kısıtlanır, temel ihtiyaçları dışındaki malları satılıp paylaştırılır; fakirliği sabit olan kimse hapsedilemez.',
      'Hanbelî mezhebine göre ödeme gücü bulunanın hapsedilmesi ve mallarına el konulması vaciptir. Gerçek iflas (i’sâr) hâlinde ise hapis haramdır; alacaklıların ona mühlet vermesi farzdır.',
      'Bakara 2/280 ayeti ve Muâz b. Cebel hadisi.',
      'İslam icra hukuku borçlunun şahsiyetini ve ailesinin asgarî geçimini koruyarak malvarlığı üzerinde icra yürütür.',
      'İbn Kudâme, el-Muğnî, VI, 557–570.',
    ],
    contemporaryNote:
      'Çağdaş icra ve iflas hukukunda “borçtan dolayı hapis yasağı” (yalnızca mal beyanında bulunmama veya kasıtlı hileli iflasta tazyik hapsi) ve haczedilemez temel ev eşyası istisnası, klasik fıkhın “mu’sir–mümâtil” ayrımıyla tam paraleldir.',
    kaideIds: ['kaide-19', 'kaide-20', 'kaide-58'],
  }),

  buildMesele({
    id: 'meyvenin-agacta-olgunlasmadan-satisi',
    code: 'FIK-140',
    title: 'Meyve ve Ekinlerin Dalında Olgunlaşmadan Satışı (Büdüvvü’s-Salâh)',
    arabicTitle: 'بيع الثمار والزرع قبل بدو صلاحها',
    domain: 'Muamelat',
    summary:
      'Henüz olgunlaşmamış (afet riski taşıyan) meyve ve tarım ürünlerinin ağaç üzerinde satılmasının hükmü ve hemen kesim (kat’) şartıyla satışın dört mezhepteki sınırları.',
    introProse:
      'Tarım ticaretinde ürün henüz ham iken ağaç veya tarla üzerinde satıldığında, hasada kadar dolu, don veya böcek afetiyle ürünün yok olma riski (garar) yüksektir. Hz. Peygamber’in (s.a.v.) “meyveleri olgunlaşma belirtisi (büdüvvü’s-salâh) görülmeden satmayın” yasağı, hem klasik ziraî sözleşmelerin hem modern tarım vadeli işlemlerinin temel ölçütüdür.',
    quote: [
      'Allah meyveyi afetle yok ederse, kardeşinin malını hangi hakla almış olacaksın?',
      'Buhârî, Büyû’, 84; Müslim, Müsâkât, 54',
    ],
    texts: [
      [
        'Hadis',
        'Buhârî, Büyû’, 82; Müslim, Müsâkât, 49',
        'İbn Ömer (r.a.): “Resûlullah (s.a.v.), meyvelerin olgunlaşma emaresi (salâh) belirmeden satılmasını hem satıcıya hem alıcıya yasakladı.”',
      ],
    ],
    hanefi: [
      'Meyve tomurcuklanıp görünür hâle geldikten sonra hemen toplanmak (kat’) şartıyla veya şartsız satılması caizdir; olgunlaşana kadar ağaçta bırakma şartı ise fâsiddir.',
      'Hanefî mezhebine göre mevcut ve yararlanılabilir (hayvan yemi veya koruk olarak) ham meyvenin hemen koparılması şartıyla satışı sahihtir. Ancak “olgunlaşana kadar ağaçta kalsın” şartı konulursa akdin gereğine aykırı şart sebebiyle fâsid olur.',
      'Hadisteki yasağın, meyvenin olgunlaşana dek ağaçta bırakılması şartıyla yapılan satışa hamledilmesi.',
      'Alıcı ürünü mevcut hâliyle hemen teslim alırsa afet riski (garar) satıcıyla ihtilaf doğurmaz.',
      'Merğînânî, el-Hidâye, III, 32–33; Kâsânî, Bedâyiu’s-Sanâyi’, V, 174.',
    ],
    safii: [
      'Olgunlaşma belirtisi (kızarma, tatlanma) görülmeden ham meyvenin ağaçta bırakılmak üzere satışı bâtıldır; ancak hemen koparılmak şartıyla ve yararlanılabilirse caizdir.',
      'Şâfiî mezhebine göre meyve ancak renk değişimi veya tatlanma gibi olgunlaşma alâmeti (büdüvvü’s-salâh) belirdikten sonra şartsız veya ağaçta bırakılmak üzere satılabilir. Ondan önce yalnız hemen toplanma şartıyla caizdir.',
      'Buhârî ve Müslim’deki olgunlaşma şartı hadislerinin zahiri.',
      'Olgunlaşma öncesi afet ihtimali yüksek olduğundan alıcıyı karşılıksız zarara uğratacak garar önlenir.',
      'Nevevî, el-Mecmû’, XI, 412–428.',
    ],
    maliki: [
      'Olgunlaşma belirtisi görülmeden satışı yasaktır; olgunlaştıktan sonra satılıp ürünün 1/3’ünden fazlası doğal afetle (cevâih) yok olursa bedelden indirim yapılır.',
      'Mâlikî mezhebine göre olgunlaşmadan satış (hemen kesim ve yararlanma durumu hariç) geçersizdir. Ayrıca olgunlaştıktan sonra satılan meyveyi hasattan önce büyük bir doğal afet vurursa, “cevâih indirimi” ilkesiyle zarar satıcıya ait sayılır.',
      'Müslim’deki “Allah meyveyi yok ederse hangi hakla bedelini alacaksın?” ve “cevâih (afet indirimi)” hadisi.',
      'Tarım hukukunda hakkaniyet, mücbir sebep zararını yalnız alıcının omzuna yıkmamayı gerektirir.',
      'İbn Rüşd, Bidâyetü’l-Müctehid, II, 184–189.',
    ],
    hanbeli: [
      'Olgunlaşma emaresi belirmeden şartsız veya ağaçta bırakılmak üzere satışı bâtıldır; hemen koparma şartıyla yararlanılabiliyorsa caizdir; afet hâlinde (cevâih) zarar satıcıya aittir.',
      'Hanbelî mezhebi de Mâlikîler gibi hem olgunlaşma şartını hem de hasat öncesi semavî afetlerde (dolu, don, kuraklık) alıcının zararını tazmin eden “cevâih” kuralını uygular.',
      'Buhârî ve Müslim’deki yasak hadisleri ile Müslim’deki cevâih hadisi.',
      'Alıcının henüz tam kabzedemediği tarım ürünündeki afet riski satıcının sorumluluğundadır.',
      'İbn Kudâme, el-Muğnî, VI, 145–160.',
    ],
    contemporaryNote:
      'Tarım ürünlerinde erken finansman ihtiyacı, henüz oluşmamış ürünü tarlada satmak yerine dört mezhebin ittifakla meşru gördüğü “selem” (standart vasıf ve miktarda vadeli teslim) sözleşmesiyle ve TARSİM benzeri tekâfül sigortalarıyla karşılanır.',
    kaideIds: ['kaide-19', 'kaide-20', 'kaide-36'],
  }),
];
