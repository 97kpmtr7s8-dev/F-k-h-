import type { FiqhMesele } from '../types/fiqh';
import { buildMesele } from './meseleBuilder';

export const MESELELER_MUAMELAT_EK: FiqhMesele[] = [
  buildMesele({
    id: 'satista-meclis-muhayyerligi',
    code: 'FIK-50',
    title: 'Satım Akdinde Meclis Muhayyerliği (Hıyârü’l-Meclis)',
    arabicTitle: 'خيار المجلس في عقد البيع',
    domain: 'Muamelat',
    summary:
      'İcap ve kabul tamamlandıktan sonra taraflar sözleşme meclisinden bedenen ayrılmadıkça akdi tek taraflı feshetme hakkının bulunup bulunmadığı.',
    introProse:
      'Alışverişte icap ve kabulün birleşmesiyle akit kurulur; ancak taraflar aynı mekânda bulunmaya devam ederken vazgeçme hakkının (hıyârü’l-meclis) sürüp sürmediği meselesi, "el-Beyyi‘âni bi’l-hıyâri mâ lem yeteferrekâ" hadisinin lafzî mi yoksa mecazî (sözle ayrılma) mi yorumlanacağına bağlı olarak iki ana ekol doğurmuştur.',
    quote: [
      'Alıcı ve satıcı birbirlerinden ayrılmadıkça muhayyerdirler (akdi feshedebilirler).',
      'Buhârî, Büyû‘, 42; Müslim, Büyû‘, 43',
    ],
    texts: [
      ['Ayet', 'Mâide Sûresi, 5/1', 'Ey iman edenler, akitleri (sözleşmeleri) yerine getirin.'],
      ['Hadis', 'Buhârî, Büyû‘, 42', 'Alıcı ile satıcı birbirlerinden ayrılmadıkça muhayyerdirler; dürüst olur ve kusuru açıklarlarsa alışverişleri bereketlenir.'],
    ],
    hanefi: [
      'Meclis muhayyerliği yoktur; icap ve kabul tamamlanınca akit bağlayıcı olur.',
      'Hanefîlere göre taraflar aynı mecliste icap ve kabulü gerçekleştirdikleri anda akit lüzum (bağlayıcılık) kazanır; ayrıca şart koşulmadıkça tek taraflı cayma hakkı yoktur.',
      'Mâide 5/1 ve Nisâ 4/29 ayetlerindeki karşılıklı rıza ve akitlere bağlılık emri.',
      'Hadisteki "ayrılma" bedenî ayrılma değil, icap-kabul sözleriyle pazarlık aşamasından ayrılmadır (teferruk bi’l-akvâl).',
      'Kâsânî, Bedâyiu’s-Sanâyi’, V, 229; Merğînânî, III, 21.',
    ],
    safii: [
      'Meclis muhayyerliği sabittir; taraflar bedenen ayrılıncaya kadar akdi feshedebilir.',
      'Şâfiî mezhebine göre icap ve kabulden sonra taraflar aynı mecliste bulundukları sürece her iki tarafın da akdi tek taraflı bozma hakkı vardır; bedenen ayrılmakla veya bu haktan feragat etmekle akit kesinleşir.',
      'İbn Ömer hadisinin zahirî ve sahih metni ile İbn Ömer’in akitten sonra birkaç adım yürüyerek ayrılması.',
      'Sahih hadis, Kur’ân’ın umumî akit hükmünü meclis süresiyle tahsis etmektedir.',
      'Nevevî, el-Mecmû’, IX, 169–178.',
    ],
    maliki: [
      'Meclis muhayyerliği yoktur; akit icap ve kabulle derhal bağlayıcı hâle gelir.',
      'Mâlikî mezhebi de Hanefîler gibi bedenî ayrılmaya bağlı bir meclis muhayyerliği tanımaz; akit sözleşmenin tamamlanmasıyla kesinleşir.',
      'Medine ehlinin ticarî ameli (İmam Mâlik: "Bizde bunun sabit bir sınırı ve uygulaması yoktur").',
      'Sözleşmelerde istikrar ve ticaret güvenliği, icap ve kabulün bağlayıcı olmasını gerektirir.',
      'Muvatta’, Büyû‘, 79; İbn Rüşd, II, 170.',
    ],
    hanbeli: [
      'Meclis muhayyerliği sabittir; bedenî ayrılığa kadar cayma hakkı devam eder.',
      'Hanbelî mezhebi de Şâfiîlerle aynı şekilde hadisin zahirini esas alarak taraflar bedenen ayrılmadıkça meclis muhayyerliğinin sürdüğünü hükme bağlar.',
      'Buhârî ve Müslim’de müteaddit sahâbîden nakledilen sahih hadisler.',
      'Alışverişte aceleyle verilen kararların meclis içinde gözden geçirilmesi alıcı ve satıcıyı korur.',
      'İbn Kudâme, el-Muğnî, VI, 11–20.',
    ],
    contemporaryNote:
      'Modern tüketici hukukunda çevrimiçi ve kapıdan satışlarda tanınan cayma hakkı, mantık olarak Şâfiî ve Hanbelî mezheplerindeki meclis muhayyerliğinin koruyucu ruhuyla örtüşmektedir.',
    kaideIds: ['kaide-3', 'kaide-67', 'kaide-36'],
  }),
  buildMesele({
    id: 'satista-sart-muhayyerligi-suresi',
    code: 'FIK-51',
    title: 'Şart Muhayyerliğinin (Hıyârü’ş-Şart) Azami Süresi',
    arabicTitle: 'مدة خيار الشرط في عقد البيع',
    domain: 'Muamelat',
    summary:
      'Satım akdinde tarafların belirli bir süre deneme ve cayma hakkı (şart muhayyerliği) kararlaştırmasının en fazla üç günle mi sınırlı olduğu yoksa malın niteliğine göre uzatılabileceği.',
    introProse:
      'Alıcı veya satıcının akdi belirli bir süre içinde onaylama yahut feshetme hakkını sözleşmeye eklemesi (hıyârü’ş-şart) dört mezhepte de meşrudur. İhtilaf, Habbân b. Münkız hadisinde geçen "üç gün" ifadesinin kesin bir üst sınır mı yoksa örnekleme mi olduğu üzerinedir.',
    quote: [
      'Alışveriş yaptığında "aldatma yok ve benim üç gün muhayyerliğim vardır" de.',
      'Buhârî, Büyû‘, 48; İbn Mâce, Ticârât, 47',
    ],
    texts: [
      ['Hadis', 'Buhârî, Büyû‘, 48', 'Habbân b. Münkız’a: "Alışveriş yaptığında aldatma yoktur de; ayrıca senin için üç gün muhayyerlik hakkı vardır."'],
      ['İcmâ / Eser', 'Mecelle, Madde 300', 'Bâyi’ veya müşteri veya ikisi birden bir müddet-i ma’lûme içinde bey’i feshetmek veya icazet vermek üzere muhayyer olmak şartıyla bey’ caiz olur.'],
    ],
    hanefi: [
      'Ebû Hanîfe’ye göre azami 3 gündür; İmâmeyn’e göre bilinen herhangi bir süre olabilir.',
      'İmam Ebû Hanîfe kıyas dışı ruhsat olduğu için şart muhayyerliğini 3 günle sınırlamış; Ebû Yûsuf, İmam Muhammed ve Mecelle (md. 300) ise tarafların belirlediği her makul süreyi (1 hafta, 1 ay vb.) geçerli saymıştır.',
      'Habbân b. Münkız hadisindeki üç gün kaydı (Ebû Hanîfe) ile İbn Ömer’in iki aylık muhayyerlik uygulaması (İmâmeyn).',
      'Üç gün ihtiyacı gidermek için asgari örnektir; karmaşık malların deneme süresi örfe göre belirlenir.',
      'Merğînânî, el-Hidâye, III, 27; Mecelle, md. 300.',
    ],
    safii: [
      'Azami 3 gündür; üç günü aşan şart muhayyerliği akdi batıl kılar.',
      'Şâfiî mezhebine göre şart muhayyerliği en fazla üç gün olarak kararlaştırılabilir; daha uzun bir süre konursa garar doğuracağı gerekçesiyle satış geçersiz olur.',
      'Hadisteki "üç gün" sınırının nassla tayin edilmiş olması.',
      'Şart muhayyerliği akit bağlayıcılığına istisna olarak getirilmiştir; istisna nassın sınırını aşamaz.',
      'Nevevî, el-Mecmû’, IX, 188–194.',
    ],
    maliki: [
      'Sabit gün sınırı yoktur; malın niteliğine ve deneme ihtiyacına göre örfen belirlenir.',
      'Mâlikî mezhebine göre süre malın cinsine göre değişir: basit eşyada 1–3 gün, binek veya teknik araçta 1 hafta, taşınmaz ve arazide 1 aya kadar şart muhayyerliği caizdir.',
      'İhtiyaç ve örf ölçüsü; hadisteki üç gün basit pazar eşyası içindir.',
      'Mülkiyet istikrarı ile alıcıyı koruma maslahatı, malın mahiyetine uygun makul süreyle dengelenir.',
      'Desûkî, Hâşiye, III, 91–94; İbn Rüşd, II, 174.',
    ],
    hanbeli: [
      'Bilinen herhangi bir süre (3 günden fazla da olsa) kararlaştırılabilir.',
      'Hanbelî mezhebine göre tarafların açıkça tayin ettiği her belirli süre (gün, hafta, ay) için şart muhayyerliği tamamen caizdir.',
      '"Müslümanlar şartlarına bağlıdır" hadisi ve İbn Ömer’in uzun süreli muhayyerlik fetvası.',
      'Süre belirli olduğu sürece belirsizlik (garar) oluşmaz; rıza esastır.',
      'İbn Kudâme, el-Muğnî, VI, 21–27.',
    ],
    contemporaryNote:
      'E-ticaretteki 14 günlük koşulsuz iade hakkı ile sanayi makinelerindeki 30 günlük deneme opsiyonları, Hanefî (İmâmeyn/Mecelle), Mâlikî ve Hanbelî görüşleriyle tam bir uyum içindedir.',
    kaideIds: ['kaide-36', 'kaide-43', 'kaide-83'],
  }),
  buildMesele({
    id: 'ribada-illet-ve-kagit-para',
    code: 'FIK-52',
    title: 'Ribâ (Faiz) İlletinin Tespiti ve Kâğıt/Dijital Paralarda Ribâ',
    arabicTitle: 'علة الربا في الأصناف الستة وجريانه في الأوراق النقدية',
    domain: 'Muamelat',
    summary:
      'Altın, gümüş, buğday, arpa, hurma ve tuzda ribâ yasağını doğuran aslî illetin ne olduğu (ölçü-tartı mı, semeniyyet ve temel gıda mı) ve günümüz itibârî paralarının hükmü.',
    introProse:
      'Ubâde b. Sâmit hadisinde sayılan altı mal (esnaf-ı sitte) dışındaki mallara ribâ hükümlerinin nasıl teşmil edileceği, kıyasın illeti (ta‘lîlü’r-ribâ) tartışmasının merkezidir. Dört mezhebin belirlediği farklı illetler, bugün kâğıt paraların, döviz değişiminin ve gıda ticaretinin fıkhî çerçevesini doğrudan tayin etmektedir.',
    quote: [
      'Altını altınla, gümüşü gümüşle, buğdayı buğdayla, arpayı arpayla, hurmayı hurmayla, tuzu tuzla misli misline ve peşin olarak satın.',
      'Müslim, Müsâkât, 81',
    ],
    texts: [
      ['Ayet', 'Bakara Sûresi, 2/275', 'Allah alışverişi helâl, ribâyı (faizi) ise haram kılmıştır.'],
      ['Hadis', 'Müslim, Müsâkât, 81', 'Cinsler farklılaştığında peşin olmak şartıyla dilediğiniz gibi satın.'],
    ],
    hanefi: [
      'İllet, ölçü/tartı ile satılmak (kadr) ve cins birliğidir; kâğıt paralar semen (para) hükmündedir.',
      'Hanefîlere göre altı malda ribânın illeti hacim (keyl) veya ağırlıkla (vezn) ölçülmek ve aynı cinsten olmaktır. İki vasıf birlikte bulunursa hem fazlalık hem vade ribâsı; yalnız biri bulunursa vade ribâsı haram olur.',
      'Hadisteki "misli misline" ve "el ele" (peşin) kayıtlarının ölçü-tartı mallarını hedef alması.',
      'Standart ölçülebilen mallarda eşitsizlik ve vadeli takas doğrudan sömürü ve faiz kapısı açar.',
      'Kâsânî, Bedâyiu’s-Sanâyi’, V, 183–187; Merğînânî, III, 61.',
    ],
    safii: [
      'Altın-gümüşte semeniyyet (değer ölçüsü), diğer dört malda gıda olma (ta‘m) vasfıdır.',
      'Şâfiî mezhebine göre altın ve gümüşte ribâ illeti bunların yaratılıştan değer ölçüsü olması; diğer dört malda ise insan gıdası (ta‘m) olmasıdır. Bu sebeple sebze ve meyvelerde de cins birliği varsa ribâ cereyan eder.',
      'Hadiste sayılan dört maddenin tamamının yenilebilir gıda maddesi olması.',
      'İnsanların temel geçim maddelerinde ve para birimlerinde adaleti sağlamak şer’î gayedir.',
      'Nevevî, el-Mecmû’, IX, 391–402.',
    ],
    maliki: [
      'Altın-gümüşte semeniyyet; diğer dört malda temel besin (kût) ve depolanabilirlik (iddihâr) vasfıdır.',
      'Mâlikîlere göre altın ve gümüşte değer ölçüsü olma vasfı, gıda mallarında ise temel besin maddesi olup saklanabilme özelliği ribânın illetidir; taze sebze ve meyvelerde ribâ yoktur.',
      'Altı maddenin Medine’deki iktisadî rolü ve saklanabilir temel gıda özelliği.',
      'Temel gıdaların stoklanıp vadeli takasla manipüle edilmesi toplumsal zarar doğurur.',
      'İbn Rüşd, Bidâyetü’l-Müctehid, II, 108–114; Desûkî, III, 46.',
    ],
    hanbeli: [
      'Meşhur görüş Hanefîler gibi ölçü-tartıdır; ancak semeniyyet ve gıda rivayetleri de mevcuttur.',
      'Hanbelî mezhebinde ağırlıklı görüş ölçü ve tartı vasfıdır; İmam Ahmed’den nakledilen diğer rivayetlerde Şâfiî ve Mâlikî illetlerine paralel yaklaşımlar da bulunur.',
      'Ubâde b. Sâmit hadisinin umumî takas kuralı.',
      'Miktar ölçüsüyle mübadele edilen mallar mislîdir ve fazlalık ribâsına elverişlidir.',
      'İbn Kudâme, el-Muğnî, VI, 55–66.',
    ],
    contemporaryNote:
      'İslam Fıkıh Akademisi’nin 1986 tarihli tarihî kararıyla bütün çağdaş fakihler, günümüz kâğıt ve dijital paralarının (TL, Dolar, Euro vb.) altın ve gümüş gibi müstakil "semen" (para birimi) hükmünde olduğu ve döviz bozdurma işlemlerinin (sarf) peşin yapılması gerektiği hususunda ittifak etmiştir.',
    kaideIds: ['kaide-3', 'kaide-19', 'kaide-36'],
  }),
  buildMesele({
    id: 'vakfin-baglayiciligi-ve-mulkiyeti',
    code: 'FIK-53',
    title: 'Vakfın Bağlayıcılığı (Lüzum) ve Vakıf Malının Mülkiyeti',
    arabicTitle: 'لزوم الوقف وانتقال الملكية في الموقوف',
    domain: 'Muamelat',
    summary:
      'Bir mal vakfedildiğinde vakıf kuranın (vâkıf) bundan geri dönüp dönemeyeceği, mülkiyetin kime ait olacağı ve menkul/para vakfının cevazı.',
    introProse:
      'İslam medeniyetinin eğitim, sağlık ve sosyal dayanışma omurgasını oluşturan vakıf kurumu, hukukî mahiyeti bakımından Ebû Hanîfe ile İmâmeyn ve cumhur arasında meşhur bir ihtilafa sahne olmuştur. Ayrıca taşınır malların ve Osmanlı döneminde yaygınlaşan para vakıflarının (nukûd vakfı) meşruiyeti de bu eksende tartışılmıştır.',
    quote: [
      'İstersen aslını (mülkiyetini) hapset, gelirini ise Allah yolunda tasadduk et.',
      'Buhârî, Şürût, 19; Müslim, Vasiyyet, 15 (Hz. Ömer’in Hayber arazisi vakfı)',
    ],
    texts: [
      ['Hadis', 'Müslim, Vasiyyet, 14', 'İnsanoğlu öldüğünde üç şey dışında ameli kesilir: Sadaka-i câriye (vakıf), faydalanılan ilim ve kendisine dua eden salih evlat.'],
      ['Hadis', 'Buhârî, Vesâyâ, 22', 'Hz. Ömer, Hayber’deki toprağını satılmamak, hibe edilmemek ve miras bırakılmamak şartıyla vakfetti.'],
    ],
    hanefi: [
      'İmâmeyn’e (müftâ bih) göre vakıf tek taraflı beyanla bağlayıcıdır; Ebû Hanîfe hâkim kararı veya vasiyet şartı arar.',
      'İmam Ebû Hanîfe vakfı âriyet (ödünç) gibi görerek hâkim tescili olmadıkça vâkıfın dönebileceğini söylemiştir. Ebû Yûsuf ve İmam Muhammed ise (fetva buna göredir) vakfın kurulmakla bağlayıcı hâle geldiğini ve mülkiyetin Allah’ın hükmî mülkiyetine geçtiğini kabul eder.',
      'Hz. Ömer’in Hayber vakfındaki "satılmaz, hibe edilmez, miras bırakılmaz" şartı.',
      'Vakfın toplumsal sürekliliği ve hayır güvencesi, tek taraflı geri dönmenin kapatılmasıyla sağlanır.',
      'Merğînânî, el-Hidâye, III, 13–17; Kâsânî, VI, 218.',
    ],
    safii: [
      'Sözlü beyanla derhal bağlayıcıdır; mülkiyet Allah’a intikal eder; menkul vakfı da caizdir.',
      'Şâfiî mezhebine göre vakıf lâzım bir akittir ve kurulduğu anda mülkiyet vâkıftan çıkıp Allah’ın mülkiyetine geçer; faydalanılabilir her taşınır mal (kitap, silah, binek) da vakfedilebilir.',
      'Hz. Ömer hadisi ve sahâbenin at ve silah vakfetmesi.',
      'Sadaka-i câriyenin devamlılığı mülkiyetin şahıslardan ayrılıp ebedî hayra tahsisini gerektirir.',
      'Nevevî, Ravdatü’t-Tâlibîn, V, 312–325.',
    ],
    maliki: [
      'Bağlayıcıdır ancak süreli (muvakkat) vakıf ve menkul/para vakfı da caizdir.',
      'Mâlikî mezhebine göre vakıf bağlayıcı olmakla birlikte mülkiyet hâlâ vâkıfın üzerinde kalır (yalnız menfaati hapsedilir). Bu nedenle süreli vakıf (ör. 10 yıllık ev vakfı) ve menkul/para vakfı Mâlikîlerde tamamen caizdir.',
      'Medine uygulaması ve vakfın "menfaati bağışlama" (habs) mahiyeti.',
      'Süreli vakfa ve para vakfına izin verilmesi hayır sahiplerinin katılımını kolaylaştırır.',
      'Desûkî, Hâşiye, IV, 75–82.',
    ],
    hanbeli: [
      'Sözle derhal bağlayıcıdır; mülkiyet vakıftan yararlananlara (mevkûfun aleyh) geçer.',
      'Hanbelî mezhebine göre vakıf lâzım bir tasarruftur ve satılamaz; ancak vakıf malı tamamen harap olup işe yaramaz hâle gelirse satılıp yerine benzeri alınabilir (istibdâl).',
      'Hz. Ömer’in vakfı ve Hz. Ömer’in Kûfe mescidini taşıtma uygulaması (istibdâl delili).',
      'Vakfın gayesi menfaatin sürmesidir; atıl kalan vakfın yenilenmesi bu gayeyi korur.',
      'İbn Kudâme, el-Muğnî, VIII, 184–204.',
    ],
    contemporaryNote:
      'Günümüzde burs, mikro kredi ve dijital eğitim vakıflarının hukukî altyapısında Osmanlı’nın İmam Züfer görüşüyle meşrulaştırdığı para vakıfları ile Mâlikî mezhebinin süreli vakıf ve Hanbelîlerin istibdâl (yenileme) ilkeleri geniş ölçüde kullanılmaktadır.',
    kaideIds: ['kaide-3', 'kaide-36', 'kaide-58'],
  }),
  buildMesele({
    id: 'kefalette-alacaklinin-tercihi',
    code: 'FIK-54',
    title: 'Kefalet Akdinde Alacaklının Asıl Borçlu ve Kefile Başvuru Sırası',
    arabicTitle: 'مطالبة الكفيل قبل الأصيل في عقد الكفالة',
    domain: 'Muamelat',
    summary:
      'Borca kefil olunduğunda alacaklının doğrudan kefile mi başvurabileceği yoksa önce asıl borçludan tahsilat deneyip aczi hâlinde mi kefile yönelebileceği.',
    introProse:
      'Kefalet, bir kimsenin zimmetini diğerinin zimmetine ekleyerek borç güvenliği sağlayan bir teminat akdidir. Alacaklının vadesi gelen borçta önce asıl borçluyu takip etme zorunluluğu (âdi kefalet) mu bulunduğu, yoksa dilediğine doğrudan başvurabileceği (müteselsil kefalet) mi sorusu dört mezhepte iki farklı borçlar hukuku yaklaşımı ortaya koymuştur.',
    quote: [
      'Kefil, borcu üstlenen ve sorumluluğu yüklenendir (ez-za‘îm gârim).',
      'Ebû Dâvûd, Büyû‘, 88; Tirmizî, Büyû‘, 39',
    ],
    texts: [
      ['Ayet', 'Yûsuf Sûresi, 12/72', 'Onu getirene bir deve yükü ödül vardır; ben de buna kefilim (za‘îm).'],
      ['Hadis', 'Tirmizî, Büyû‘, 39', 'Âriyet (ödünç eşya) iade edilir, kefil olan kişi ise borcu tazminle sorumludur.'],
    ],
    hanefi: [
      'Kefalet müteselsildir; alacaklı dilerse asıl borçludan, dilerse doğrudan kefilden isteyebilir.',
      'Hanefî mezhebine ve Mecelle’ye (md. 644) göre kefaletle kefilin zimmeti de borçla yükümlü olur; alacaklı vade dolduğunda tercih hakkına sahiptir, önce asıl borçluya başvurma şartı aranmaz (aksine şart koşulmadıkça).',
      '"Kefil gârimdir" hadisi ve kefaletin "zimmeti zimmete katma" (zamm-ı zimmet) tanımı.',
      'Alacaklıya doğrudan talep hakkı tanınması ticarette kredi güvenliğini ve tahsilat hızını güçlendirir.',
      'Kâsânî, Bedâyiu’s-Sanâyi’, VI, 10; Mecelle, md. 644.',
    ],
    safii: [
      'Alacaklı dilerse asıl borçludan, dilerse doğrudan kefilden talep edebilir.',
      'Şâfiî mezhebi de Hanefîler gibi vadesi gelen borçta alacaklının her iki tarafa da doğrudan başvurabileceğini kabul eder; ancak kefil ödediğinde asıl borçluya rücu eder (kefalet borçlunun izniyle olmuşsa).',
      '"ez-Za‘îm gârim" hadisi ve Hz. Peygamber’in borçlu ölen sahâbîye Ebû Katâde’nin kefil olmasını onaylaması.',
      'Kefalet borcun ödenmesini teminat altına alan müstakil bir taahhüttür.',
      'Nevevî, Ravdatü’t-Tâlibîn, IV, 250–258.',
    ],
    maliki: [
      'Asıl borçlu hazır ve ödeme gücüne sahipse önce asıl borçluya başvurulur.',
      'Mâlikî mezhebinde meşhur görüşe göre alacaklı önce asıl borçludan tahsilat ister; ancak borçlu iflas etmiş, gizlenmiş veya ödemeden aciz kalmışsa kefile başvurulur (ancak müteselsil şart konursa doğrudan kefile gidilebilir).',
      'Kefaletin "ihtiyat ve güvence" akdi olması, asıl borçlunun sorumluluğunu ikincilleştirmemesi.',
      'Asıl borçlu ödeyebilecek durumdayken kefili icraya vermek kefile gereksiz zarar doğurur.',
      'Desûkî, Hâşiye, III, 333–336.',
    ],
    hanbeli: [
      'Alacaklı asıl borçlu veya kefilden dilediğine başvurabilir; kefalet rıza ile kurulur.',
      'Hanbelî mezhebine göre de vade geldiğinde alacaklı ister asıl borçluya ister kefile müracaat edebilir; ancak borçlu iflas etmedikçe kefilin ödeme yapıp borçluya rücu hakkı saklıdır.',
      'Ebû Katâde’nin kefalet hadisi ve kefilin borcu doğrudan üzerine alması.',
      'Kefilin taahhüdü borcu bizzat ödemeyi kapsadığı için alacaklının seçim hakkı vardır.',
      'İbn Kudâme, el-Muğnî, VII, 71–85.',
    ],
    contemporaryNote:
      'Modern Türk Borçlar Kanunu’nda âdi kefaletin esas kabul edilip müteselsil kefaletin özel şarta bağlanması, Mâlikî mezhebinin kefili koruyucu içtihadıyla dikkat çekici bir paralellik taşır.',
    kaideIds: ['kaide-19', 'kaide-83', 'kaide-36'],
  }),
  buildMesele({
    id: 'kiracinin-kira-malini-baskasina-kiralamasi',
    code: 'FIK-55',
    title: 'Kiracının Kiraladığı Malı Başkasına Alt Kiraya Vermesi (İcâre-i Sâniye)',
    arabicTitle: 'إيجار المستأجر العين المؤجرة لغيره وربح الزيادة',
    domain: 'Muamelat',
    summary:
      'Kiracının ev, dükkân veya aracı mal sahibinin izni olmaksızın üçüncü kişiye alt kiraya verip veremeyeceği ve daha yüksek bedelle kiraladığında aradaki farkın helâl olup olmadığı.',
    introProse:
      'İcare (kira) akdiyle menfaat mülkiyetini kazanan kiracının, sözleşmede yasaklanmadıkça kiraladığı yeri başka birine kiraya vermesi (alt kira) klasik fıkıhta önemli bir tartışmadır. Özellikle aradaki kira farkının (fazla bedelin) kiracıya helâl olup olmayacağı, "harâc damân karşılığındadır" (Mecelle md. 85) kaidesiyle doğrudan bağlantılıdır.',
    quote: [
      'Bir şeyin nef‘i (geliri), damânı (risk ve sorumluluğu) mukabelesindedir.',
      'Ebû Dâvûd, Büyû‘, 71; Mecelle, Madde 85',
    ],
    texts: [
      ['Hadis', 'Ebû Dâvûd, Büyû‘, 71', 'Gelir/menfaat, tazmin sorumluluğu (damân) karşılığındadır (el-harâc bi’d-damân).'],
      ['İcmâ / Eser', 'Mecelle, Madde 586', 'Müstecir, me’cûr akar ise kabzından evvel dahi âhara îcâr edebilir; menkul ise kabzından sonra edebilir.'],
    ],
    hanefi: [
      'Benzer kullanım için alt kira caizdir; ancak aynı cins parayla elde edilen fazla kâr tasadduk edilir.',
      'Hanefîlere göre kiracı, malı kendisine eşdeğer veya daha az zarar verecek kullanım için başkasına kiralayabilir. Ancak malda hiçbir ek iyileştirme yapmadan aynı para cinsinden daha yüksek bedelle kiralamışsa, aradaki fazla farkı (damânsız kazanç şüphesiyle) tasadduk etmesi gerekir.',
      '"el-Harâc bi’d-damân" hadisi: Kiracı malın telef riskini (damân) üstlenmediği için ek kâr hakkı doğmaz.',
      'Malda tadilat, eşya ekleme veya farklı hizmet sunumu varsa aradaki kâr tamamen helâldir.',
      'Merğînânî, el-Hidâye, III, 234; Mecelle, md. 586–587.',
    ],
    safii: [
      'Aynı veya daha hafif kullanım için alt kira ve aradaki kâr mutlak olarak caizdir.',
      'Şâfiî mezhebine göre kiracı menfaatin maliki hâline geldiğinden, sözleşmede yasaklanmadıkça malı eşdeğer kullanım için başkasına aynı fiyata veya daha yüksek bedelle kiralayabilir; aradaki fark helâldir.',
      'Menfaatin kira akdiyle kiracının tam mülkiyetine geçmesi ve malikin mülkünde dilediği fiyata tasarruf hakkı.',
      'Kiracı kira bedelini ödeme yükümlülüğünü (menfaat riskini) üstlenmiştir; dolayısıyla kârı hak eder.',
      'Nevevî, Ravdatü’t-Tâlibîn, V, 194–198.',
    ],
    maliki: [
      'Sözleşmede engel yoksa alt kira ve kâr etmek caizdir (ancak kullanım zararı artmamalıdır).',
      'Mâlikî mezhebi de kiracının elde ettiği kullanım hakkını eşdeğer veya daha hafif bir kullanım için daha yüksek bedelle üçüncü kişiye kiralamasını ve kârını almasını caiz görür.',
      'Menfaat mülkiyetinin kira bedeli karşılığında kiracıya geçmesi.',
      'Kira hakkını devretmek, satın alınan malı kârla satmaya benzer.',
      'Desûkî, Hâşiye, IV, 22.',
    ],
    hanbeli: [
      'Eşdeğer kullanım şartıyla alt kira ve aradaki kâr caizdir.',
      'Hanbelî mezhebine göre de sözleşmede yasaklanmamışsa kiracı kiraladığı yeri aynı veya daha az yıpratıcı amaçla daha yüksek bedelle kiraya verebilir ve aradaki fark helâldir.',
      'İbn Abbas ve İbn Ömer’den nakledilen menfaat devri cevazı ve akit serbestisi.',
      'Kiracı kira borcunu üstlenerek menfaati satın almıştır; maliki olduğu menfaatten kâr etmesi meşrudur.',
      'İbn Kudâme, el-Muğnî, VIII, 48–52.',
    ],
    contemporaryNote:
      'Günümüz kira sözleşmelerinde "alt kira yasağı" şartı yaygın olduğundan, sözleşmede açıkça yasaklanmışsa hiçbir mezhebe göre alt kira yapılamaz (Mecelle md. 83); mal sahibinin izniyle yapılan mobilyalı veya kısa dönemli kiralamalarda ise elde edilen kâr bütün mezheplerde helâldir.',
    kaideIds: ['kaide-85', 'kaide-83', 'kaide-36'],
  }),
  buildMesele({
    id: 'icap-ve-kabulde-teati-satisi',
    code: 'FIK-56',
    title: 'Sözsüz Alışverişin (Bey‘ bi’t-Te‘âtî) Geçerliliği',
    arabicTitle: 'حكم بيع المعاطاة دون صيغة لفظية',
    domain: 'Muamelat',
    summary:
      'Alıcı ve satıcının "sattım–aldım" gibi sözlü bir beyan (sîga) kullanmadan, fiyatı belli malı alıp parasını ödeyerek yaptığı alışverişin (te‘âtî) hükmü.',
    introProse:
      'Klasik fıkıhta akdin temel rüknü tarafların rızasıdır. Bu rızanın mutlaka sözlü icap-kabulle mi açıklanması gerektiği, yoksa fiilî el değiştirmeyle (bey‘ bi’t-te‘âtî) de geçerli olup olmayacağı meselesi, bugün süpermarketlerden otomatlara ve tek tıkla e-ticaret alışverişlerine kadar modern ticaretin temel dayanağını oluşturur.',
    quote: [
      'Akitlerde itibar makâsıd ve meânîyedir; elfâz ve mebânîye değildir.',
      'Mecelle-i Ahkâm-ı Adliyye, Madde 3',
    ],
    texts: [
      ['Ayet', 'Nisâ Sûresi, 4/29', 'Ancak karşılıklı rızaya dayanan ticaret müstesnadır.'],
      ['İcmâ / Eser', 'Mecelle, Madde 175', 'İcap ve kabulden maksat tarafeynin rızasını göstermek olduğundan rızaya delâlet eden mübadele-i fi’liyye (te‘âtî) ile dahi bey’ mün’akit olur.'],
    ],
    hanefi: [
      'Küçük-büyük her türlü malda sözsüz alışveriş (te‘âtî) tamamen sahihtir.',
      'Hanefîlere göre (Kerhî ve müteahhirûn / Mecelle) değeri ister az ister çok olsun, tarafların rızasını açıkça gösteren fiilî el değiştirme ile satım akdi kurulur.',
      'Nisâ 4/29 ayetinde lafız değil "karşılıklı rıza" (terâdî) şart koşulması.',
      'Örfen satış rızasını gösteren fiil, sözlü beyan gibi kesin delâlet taşır.',
      'Kâsânî, Bedâyiu’s-Sanâyi’, V, 134; Mecelle, md. 175.',
    ],
    safii: [
      'Mezhebin meşhur görüşünde sözlü sîga şarttır; ancak Nevevî örfî te‘âtîyi sahih görmüştür.',
      'Klasik Şâfiî görüşü, rızanın gizli bir kalp fiili olduğunu ve kesinlikle sözlü icap-kabulle açıklanması gerektiğini savunur. Buna karşılık İmam Nevevî, İbn Süreyc ve Rûyânî, halkın örfen satış saydığı te‘âtînin sahih olduğunu tercih etmiştir.',
      'Rızanın zâhirî ve kesin bir beyanla (sîga) sabit olması gerekliliği.',
      'Şâfiî usûlünde şeklî hukuk güvenliği yüksek tutulur; Nevevî ise yaygın toplumsal zarureti dikkate almıştır.',
      'Nevevî, el-Mecmû’, IX, 162–166.',
    ],
    maliki: [
      'Örfen rızaya delâlet eden her türlü fiilî alışveriş (te‘âtî) sahihtir.',
      'Mâlikî mezhebine göre sözlü beyan şart değildir; fiyat etiketi, el hareketi veya parayı bırakıp malı almak suretiyle yapılan te‘âtî tüm mallarda geçerlidir.',
      'Medine çarşısındaki asırlık ticarî örf ve Nisâ 4/29 ayeti.',
      'Rızaya delâlet eden her söz, yazı veya fiil akdi kurar.',
      'Desûkî, Hâşiye, III, 3.',
    ],
    hanbeli: [
      'Küçük-büyük her malda sözsüz te‘âtî alışverişi sahih ve bağlayıcıdır.',
      'Hanbelî mezhebine göre de şeriat akdi belirli kalıp sözlere bağlamamış, örfe bırakmıştır; dolayısıyla te‘âtî her malda geçerlidir.',
      'Sahâbe ve tâbiîn döneminden itibaren çarşı-pazarlarda sözsüz alışverişin kesintisiz sürmesi.',
      'Muamelatta asıl olan kolaylık ve örfî delâlettir.',
      'İbn Kudâme, el-Muğnî, VI, 8–10.',
    ],
    contemporaryNote:
      'Barkodlu market kasaları, satış otomatları, temassız kart ödemeleri ve tek tıkla dijital satın alma işlemleri, Hanefî, Mâlikî, Hanbelî ve Şâfiîlerden İmam Nevevî’nin te‘âtî içtihadıyla eksiksiz meşruiyet kazanmaktadır.',
    kaideIds: ['kaide-3', 'kaide-36', 'kaide-43'],
  }),
  buildMesele({
    id: 'satista-zararli-ve-menfaatli-sartlar',
    code: 'FIK-57',
    title: 'Akitlerde Ek Şart Koşma Serbestisi (Sözleşme Özgürlüğü)',
    arabicTitle: 'الشروط المقترنة بالعقد وحرية التعاقد في الفقه الإسلامي',
    domain: 'Muamelat',
    summary:
      'Satım veya kira sözleşmelerine akdin aslî gereği dışında taraflardan birine ek menfaat sağlayan (ör. montaj, nakliye, bakım) şartlar koymanın geçerliliği.',
    introProse:
      'İslam borçlar hukukunda "sözleşme serbestisi"nin sınırları, klasik mezhepler arasındaki en derin teorik ayrımlardan biridir. Hanefî ve Şâfiîler akde eklenen şartları daraltarak (muktezâ-yı akit dışı menfaat şartı akdi fasit kılar) koruyucu bir çizgi izlerken, Hanbelî mezhebi (ve İbn Teymiyye) "akitlerde asıl olan serbestidir" ilkesiyle modern sözleşme hukukuna en yakın genişliği sunmuştur.',
    quote: [
      'Müslümanlar, helâli haram veya haramı helâl kılan şartlar dışında, aralarında kararlaştırdıkları şartlara bağlıdırlar.',
      'Tirmizî, Ahkâm, 17; Ebû Dâvûd, Akdiye, 12',
    ],
    texts: [
      ['Hadis', 'Buhârî, Şürût, 4', 'Câbir b. Abdullah devesini Hz. Peygamber’e Medine’ye kadar kendisi binmek şartıyla sattı ve Hz. Peygamber bu şartı kabul etti.'],
      ['Hadis', 'Tirmizî, Büyû‘, 19', 'Satış içinde (çelişkili/faizli) iki şart ve satışla birlikte selem/borç şartı helâl değildir.'],
    ],
    hanefi: [
      'Akdin gereği olan, akde uygun düşen veya örfte yerleşmiş (müte‘âref) şartlar sahihtir; diğer ek menfaat şartları akdi fasit kılar.',
      'Hanefîlere göre örfte yerleşmemiş ek bir menfaat şartı (ör. satıcının malı kullanmaya devam etmesi) ribâ şüphesi doğuracağından akdi fasit kılar; ancak örf hâline gelmiş şartlar (montaj, teslimat, garanti) istihsanla tamamen sahihtir.',
      '"Satış ve şartı yasakladı" rivayeti ile örfün istihsan yoluyla delil oluşu (Mecelle md. 188).',
      'Kıyas, akdin dengesini bozan karşılıksız ek şartı reddeder; örfî teamül ise nizâı önlediği için kabul edilir.',
      'Kâsânî, Bedâyiu’s-Sanâyi’, V, 168–174; Mecelle, md. 186–189.',
    ],
    safii: [
      'Akdin gereği (muktezâsı) ve yararına olan şartlar (rehin, kefil) sahihtir; bunun dışındaki ek menfaat şartları akdi bozar.',
      'Şâfiî mezhebine göre akdin mahiyetiyle bağdaşmayan veya taraflardan birine fazladan karşılıksız menfaat sağlayan şartlar akdi batıl kılar.',
      '"Allah’ın kitabında bulunmayan her şart batıldır" hadisi (Buhârî, Şürût, 13).',
      'Her akdin şer’an belirlenmiş bir yapısı vardır; dışarıdan eklenen şartlar belirsizlik ve garar doğurur.',
      'Nevevî, el-Mecmû’, IX, 365–373.',
    ],
    maliki: [
      'Akdin gayesine ters düşmeyen, ribâ ve garar içermeyen hafif ek menfaat şartları sahihtir.',
      'Mâlikî mezhebine göre satıcının sattığı evde kısa süre oturması veya binek üzerinde belli bir yere kadar gitmesi gibi Câbir hadisine uygun ek şartlar caizdir; ancak mülkiyet hakkını kökten engelleyen şartlar batıldır.',
      'Câbir b. Abdullah’ın devesini Medine’ye kadar binme şartıyla satması hadisi.',
      'Akdin özünü bozmayan sınırlı şartlar ticaretin tabii ihtiyacıdır.',
      'İbn Rüşd, Bidâyetü’l-Müctehid, II, 159–163.',
    ],
    hanbeli: [
      'En geniş serbesti: Şer’an yasaklanmadıkça ve akdin özüyle çelişmedikçe ek şartlar (nakliye, bakım, kullanım) sahihtir.',
      'Hanbelî mezhebine göre akit ve şartlarda asıl olan ibahadır (serbestlik); bir veya iki sahih şart (satıcının evi bir ay kullanması, nakliye/montaj yapması) tamamen geçerli ve bağlayıcıdır.',
      '"Müslümanlar şartlarına bağlıdır" hadisi ve Câbir b. Abdullah hadisi.',
      'Nassla yasaklanmayan (faiz, garar, zulüm içermeyen) her rızâî şart hukuken korunmalıdır.',
      'İbn Kudâme, el-Muğnî, VI, 320–329; İbn Teymiyye, Mecmû‘u’l-Fetâvâ, XXIX, 132.',
    ],
    contemporaryNote:
      'Çağdaş ticaret hukukundaki satış sonrası teknik servis, garanti, kurulum, yazılım güncellemesi ve esnek tedarik sözleşmeleri, Hanbelî mezhebinin şart serbestisi ve Hanefî mezhebinin örfî şart (istihsan) prensipleriyle tam bir fıkhî zemine kavuşmaktadır.',
    kaideIds: ['kaide-36', 'kaide-43', 'kaide-83'],
  }),
  buildMesele({
    id: 'karz-akdinde-vade-sarti',
    code: 'FIK-58',
    title: 'Karz-ı Hasen (Ödünç) Akdinde Vade Şartının Bağlayıcılığı',
    arabicTitle: 'إلزام الأجل في عقد القرض الحسن',
    domain: 'Muamelat',
    summary:
      'Faizsiz ödünç (karz) verilirken belirli bir geri ödeme vadesi (ör. 1 yıl) kararlaştırıldığında, alacaklının vade dolmadan parasını geri isteyip isteyemeyeceği.',
    introProse:
      'Karz-ı hasen (faizsiz ödünç), İslam iktisadının en faziletli yardımlaşma akitlerindendir. Ödünç veren kişi vade tanıdıktan sonra vade gelmeden borçludan parasını geri talep edebilir mi? Cumhur (Hanefî, Şâfiî, Hanbelî) karzı teberru sayarak vadenin bağlayıcı olmadığını savunurken, Mâlikî mezhebi vade şartının kesinlikle bağlayıcı olduğu içtihadını geliştirmiştir.',
    quote: [
      'Vade şartı, borçluya nefes aldırmak için konmuş bir vaattir; vadeden önce istemek borçluyu zarara sokmaktır.',
      'İbn Rüşd, Bidâyetü’l-Müctehid, II, 206',
    ],
    texts: [
      ['Ayet', 'Bakara Sûresi, 2/282', 'Belirli bir vadeye kadar birbirinize borçlandığınız zaman onu yazın.'],
      ['Hadis', 'Tirmizî, Ahkâm, 17', 'Müslümanlar aralarında kararlaştırdıkları şartlara bağlıdırlar.'],
    ],
    hanefi: [
      'Vade şartı kazaen (hukuken) bağlayıcı değildir; ancak diyaneten söze uymak gerekir.',
      'Hanefîlere göre karz bir teberru (yardım) akdidir ve vade bağlayıcı olmaz; alacaklı isterse vadeden önce isteyebilir. Ancak vasiyet veya havale yoluyla yapılan tehir bağlayıcı olur.',
      'Karzda vade bağlayıcı olursa bunun sarf/ribâ benzeri vadeli para mübadelesine benzemesi endişesi.',
      'Yardım akdinde teberru edeni zorlamak iyilik kapısını daraltır; fakat ahlâken söze sadakat esastır.',
      'Kâsânî, Bedâyiu’s-Sanâyi’, VII, 396; İbn Âbidîn, V, 161.',
    ],
    safii: [
      'Vade şartı bağlayıcı değildir; alacaklı dilediği zaman alacağını isteyebilir.',
      'Şâfiî mezhebi de karzda belirlenen vadenin hukuken ilzam edici olmadığını, alacaklının muaccel olarak geri talep hakkı bulunduğunu kabul eder.',
      'Karzın mislî bedel iadesi olması; para karşılığı vadenin bağlayıcılık doğurmaması.',
      'Karz akdinin özü karşılıksız ihsandır; ihsan edene bağlayıcı gecikme yüklenemez.',
      'Nevevî, Ravdatü’t-Tâlibîn, IV, 35.',
    ],
    maliki: [
      'Vade şartı tamamen bağlayıcıdır; alacaklı vade dolmadan borcu isteyemez.',
      'Mâlikî mezhebine göre karz akdinde belirli bir vade kararlaştırılmışsa veya örfen bir vade (ör. hasat zamanı) biliniyorsa bu vade hukuken bağlayıcıdır ve alacaklı vade gelmeden talepte bulunamaz.',
      '"Ey iman edenler, akitleri yerine getirin" (Mâide 5/1) ve "Müslümanlar şartlarına bağlıdır" hadisi.',
      'Borçlu, kendisine tanınan vadeye güvenerek ekonomik plan yapmıştır; vadeden önce istemek zarar (darar) doğurur.',
      'Desûkî, Hâşiye, III, 224; Sahnûn, el-Müdevvene, III, 114.',
    ],
    hanbeli: [
      'Meşhur görüşte bağlayıcı değildir; ancak İbn Teymiyye Mâlikî görüşünü tercih etmiştir.',
      'Hanbelî mezhebinin zâhir görüşü vadenin bağlayıcı olmadığı yönündedir; İbn Teymiyye ve İbn Kayyim ise şartlara bağlılık ilkesi gereği vadenin bağlayıcı olduğunu savunmuştur.',
      'Klasik karz tanımı (meşhur görüş) ile şartlara vefa hadisi (İbn Teymiyye).',
      'İhsan akdinde verilen sözün tutulması hem hukukî istikrar hem de adalet gereğidir.',
      'İbn Kudâme, el-Muğnî, VI, 434.',
    ],
    contemporaryNote:
      'Modern borçlar hukuku ve çağdaş İslamî finans standartları (AAOIFI), ticarî güvenlik ve borçluyu koruma amacıyla Mâlikî mezhebinin "karzda vade şartı bağlayıcıdır" içtihadını benimsemiştir.',
    kaideIds: ['kaide-19', 'kaide-83', 'kaide-36'],
  }),
  buildMesele({
    id: 'gasbedilen-malin-menfaat-tazmini',
    code: 'FIK-59',
    title: 'Gasp Edilen Malın Kullanım Menfaatinin (Ecr-i Misil) Tazmini',
    arabicTitle: 'ضمان منافع المغصوب وأجر المثل في الغصب',
    domain: 'Muamelat',
    summary:
      'Haksız yere el konulan (gasp edilen) ev, arazi veya aracın iadesi sırasında, gasp süresince elde edilen veya malikin mahrum kaldığı kira bedelinin (ecr-i misil) tazmin edilip edilmeyeceği.',
    introProse:
      'Gasp edilen malın aynen iadesi, telef olmuşsa bedelinin tazmini dört mezhepte ittifakla sabittir. Asıl ihtilaf, malın el konulmuş olduğu süredeki kullanım değerinin (menfaat / kira karşılığı) mal sayılıp tazmin edilip edilmeyeceğidir; bu mesele Hanefîler ile cumhur arasındaki "menfaat mal mıdır?" temel ayrımına dayanır.',
    quote: [
      'Zarar izale olunur; haksız el koyma (gasp) sahibine kâr ve karşılıksız yararlanma hakkı kazandırmaz.',
      'Mecelle, Madde 20; Nevevî, el-Mecmû’, XIV, 232',
    ],
    texts: [
      ['Hadis', 'Ebû Dâvûd, Büyû‘, 90', 'El, aldığını sahibine geri verinceye kadar (onun tazmininden) sorumludur.'],
      ['İcmâ / Eser', 'Mecelle, Madde 596', 'Bir kimse bir malı sahibinin izni olmaksızın istimal etse gasp hükmünde olup menafiini zâmin olmaz; meğerki vakıf, yetim malı veya kira için hazırlanmış olsun.'],
    ],
    hanefi: [
      'Klasik kuralda menfaat tazmin edilmez; ancak vakıf, yetim malı ve kiraya hazırlanmış mallarda ecr-i misil ödenir.',
      'Hanefî mütekaddimûna göre menfaat müstakil bir ayn (mal) olmadığı için gaspçı yalnız malı iade eder; ancak müteahhirûn ve Mecelle (md. 596) yetim malı, vakıf malı ve "muaddün li’l-istiğlâl" (kiraya verilmek üzere hazırlanmış ev/araç) gasbında ecr-i misil tazminini zorunlu kılmıştır.',
      'Menfaatin zamanla tükenen araz (cisimsiz hak) olması ile vakıf/yetim/ticaret mallarında maslahat istihsanı.',
      'Müteahhir Hanefîler, kötü niyetli gaspı önlemek için ticarî ve kamusal mallarda kira tazminini istihsanla kabul etmiştir.',
      'Merğînânî, el-Hidâye, III, 275; Mecelle, md. 596.',
    ],
    safii: [
      'Kullanılsın veya kullanılmasın, gasp süresinin tamamı için ecr-i misil (piyasa kirası) tazmini vaciptir.',
      'Şâfiî mezhebine göre menfaatler de tıpkı maddî eşyalar gibi hukuken korunan "mal"dır; gaspçı malı fiilen kullanmasa bile elinde tuttuğu bütün süre için piyasa kira bedelini ödemek zorundadır.',
      'Menfaatin kira akdine konu olabilen kıymetli bir mal olması ve malikin uğradığı zararın giderilmesi ilkesi.',
      'Gaspçının menfaat bedelinden kurtulması, haksız fiili ödüllendirmek anlamına gelir.',
      'Nevevî, Ravdatü’t-Tâlibîn, V, 18–24.',
    ],
    maliki: [
      'Gaspçı malı fiilen kullanmışsa veya kiraya vermişse ecr-i misil öder; atıl tutmuşsa meşhur görüşte ödemez.',
      'Mâlikî mezhebinde gaspçı maldan fiilen yararlandıysa veya gelir elde ettiyse bunu tazmin eder; ancak hiç kullanmadan elinde tuttuğu durumlarda vakıf/yetim malı hariç kira tazmini gerekmez.',
      'Fiilî istifade ile elde edilen haksız kazancın sahibine iadesi prensibi.',
      'Somut menfaat tahakkuk ettiğinde tazmin borcu doğar.',
      'Desûkî, Hâşiye, III, 449.',
    ],
    hanbeli: [
      'Gasp edilen malın tamamı için (fiilen kullanılmasa bile) gasp süresince ecr-i misil tazmini gerekir.',
      'Hanbelî mezhebi de Şâfiîler gibi menfaati mal kabul eder; gaspçı malı elinde tuttuğu süre boyunca maliki yararlanmaktan mahrum bıraktığı için piyasa kirasını ödemekle yükümlüdür.',
      'Malikin mülkiyet hakkının hem ayn’ı hem de menfaati kapsaması.',
      'Zararın tam olarak tazmini (lâ darara ve lâ dırâr) bunu gerektirir.',
      'İbn Kudâme, el-Muğnî, VII, 396–402.',
    ],
    contemporaryNote:
      'Modern hukuktaki "ecrimisil" (haksız işgal tazminatı) ve fikrî mülkiyet ihlallerindeki kullanım tazminatı, Şâfiî ve Hanbelî mezheplerinin menfaati tam mal sayan içtihadıyla doğrudan örtüşmektedir.',
    kaideIds: ['kaide-19', 'kaide-20', 'kaide-85'],
  }),
  buildMesele({
    id: 'hibeden-rucu-geri-donme',
    code: 'FIK-60',
    title: 'Hibeden (Bağıştan) Dönmenin Hükmü ve İstisnaları',
    arabicTitle: 'حكم الرجوع في الهبة بعد القبض',
    domain: 'Muamelat',
    summary:
      'Bir kimsenin bağışlayıp teslim ettiği (kabz) maldan sonradan vazgeçip geri isteyip isteyemeyeceği ve anne-babanın çocuğuna yaptığı bağış istisnası.',
    introProse:
      'Hibe (bağış), karşılıksız mülkiyet devridir ve teslim (kabz) ile tamamlanır. Teslimden sonra bağışlayanın hibeden geri dönmesinin (rücû) hukuken geçerli olup olmadığı konusunda Hanefî mezhebi ile diğer üç mezhep arasında, "hibesinden dönen kimseyi" kınayan hadisin haramlık/butlan mı yoksa tahrîmen kerâhet mi ifade ettiğine dayalı belirgin bir fark vardır.',
    quote: [
      'Hibesinden geri dönen kimse, kustuğunu tekrar yutan köpek gibidir (babanın çocuğuna verdiği müstesna).',
      'Buhârî, Hibe, 14; Ebû Dâvûd, Büyû‘, 81',
    ],
    texts: [
      ['Hadis', 'Buhârî, Hibe, 14', 'Kötü örnek bize yakışmaz; hibesinden dönen, kustuğuna dönen köpek gibidir.'],
      ['Hadis', 'Ebû Dâvûd, Büyû‘, 81', 'Bir kimsenin yaptığı bağıştan geri dönmesi helâl değildir; ancak babanın çocuğuna verdiği bağış bundan müstesnadır.'],
    ],
    hanefi: [
      'Akrabalık, karşılık, ölüm veya malda artış gibi engeller yoksa kazaen dönülebilir, ancak tahrîmen mekruhtur.',
      'Hanefîlere göre (ve Mecelle md. 862) kan hısmı mahrem akrabalar, eşler arası, ivazlı hibe veya malda artış/tüketim gibi yedi engel yoksa kişi bağıştan yargı/rıza yoluyla dönebilir; ancak yabancıya yapılan hibeden dönmek dinen ağır mekruhtur. Çocuğa verilen hibeden ise dönülemez.',
      'Hz. Ömer’in bazı bağışlarda rücûa dair uygulaması ve "babanın çocuğundan dönmesi" hadisinin farklı tevili.',
      'Yakın akrabaya yapılan hibe sıla-i rahim maksadını gerçekleştirdiği için geri alınamaz; yabancıya olanda ise rıza eksikliği varsa hukukî kapı kapatılmaz ama ahlâken kınanır.',
      'Merğînânî, el-Hidâye, III, 211–215; Mecelle, md. 862–876.',
    ],
    safii: [
      'Teslimden sonra hibeden dönmek haram ve batıldır; yalnız anne-baba (ve dede-nine) çocuğundan dönebilir.',
      'Şâfiî mezhebine göre kabz ile mülkiyet kesinleşir; yabancıya veya eşe yapılan bağıştan dönmek kesinlikle haram ve geçersizdir. Yalnız usûl (anne-baba/dede), çocuğa yaptığı bağıştan dönebilir.',
      '"Hibesinden dönmek helâl değildir; ancak babanın çocuğuna verdiği hariç" hadisinin zahiri.',
      'Bağışta hukukî kesinlik ve mülkiyet istikrarı esastır; ebeveynin çocuğunu terbiye veya adalet sağlama ihtiyacı hadisle istisna edilmiştir.',
      'Nevevî, Ravdatü’t-Tâlibîn, V, 381–387.',
    ],
    maliki: [
      'Teslimden sonra hibeden dönmek haramdır; yalnız baba (ve sınırlı hâlde anne) çocuğundan dönebilir.',
      'Mâlikî mezhebi de kabz sonrası rücûyu kesinlikle yasaklar; ancak baba, çocuğuna yaptığı hibeden (çocuk bunun üzerine evlenmemiş veya borçlanmamışsa) dönebilir.',
      'Ebû Dâvûd hadisi ve Medine uygulaması.',
      'Çocuğun evlilik veya kredi güveni bu mala bağlanmışsa artık geri alma hakkı da zararı önlemek için düşer.',
      'Desûkî, Hâşiye, IV, 108–112.',
    ],
    hanbeli: [
      'Kabzdan sonra hibeden dönmek haram ve batıldır; yalnız baba çocuğundan dönebilir.',
      'Hanbelî mezhebine göre hibe teslimle kesinleşir; babanın çocuğuna yaptığı bağış dışında hiçbir bağıştan dönülemez.',
      'Buhârî ve Ebû Dâvûd hadislerinin açık lafzı.',
      'Hadisteki "helâl değildir" ifadesi rücû tasarrufunun hem haram hem de hukuken geçersiz (batıl) olduğunu gösterir.',
      'İbn Kudâme, el-Muğnî, VIII, 266–274.',
    ],
    contemporaryNote:
      'Türk Borçlar Kanunu’nda bağışlamadan dönmenin ancak ağır nankörlük veya suç gibi dar sebeplere bağlanması, cumhurun (Şâfiî, Mâlikî, Hanbelî) mülkiyet istikrarını koruyan çizgisiyle büyük ölçüde örtüşmektedir.',
    kaideIds: ['kaide-19', 'kaide-51', 'kaide-83'],
  }),
  buildMesele({
    id: 'emanet-vediada-ucret-ve-tazmin',
    code: 'FIK-61',
    title: 'Ücretli Emanet (Vedîa) ve Kiralık Kasalarda Tazmin Sorumluluğu',
    arabicTitle: 'الوديعة بأجر وضمان الأمين عند التعدي أو التقصير',
    domain: 'Muamelat',
    summary:
      'Saklanması için bırakılan emanet (vedîa) karşılığında ücret alınması hâlinde, saklayanın (emîn) kusuru olmaksızın meydana gelen hırsızlık veya zarardan sorumlu olup olmayacağı.',
    introProse:
      'Klasik fıkıhta ücretsiz emanet (vedîa) bırakanın malı, emanetçinin kasıt (teaddî) veya ihmali (taksîr) olmadıkça telef olduğunda tazmin edilmez. Ancak emanetin muhafazası karşılığında ücret alındığında (günümüzdeki banka kiralık kasaları, antrepolar, otoparklar ve bulut veri depoları gibi) sorumluluk derecesinin artıp artmayacağı dört mezhepte dikkatle incelenmiştir.',
    quote: [
      'Emîn olan kimse, kasıt ve kusuru bulunmadıkça tazminle sorumlu tutulamaz.',
      'Mecelle, Madde 768 & 777',
    ],
    texts: [
      ['Ayet', 'Nisâ Sûresi, 4/58', 'Allah size emanetleri mutlaka ehline vermenizi emreder.'],
      ['Hadis', 'Dârekutnî, III, 41', 'İhanet etmeyen emanetçiye (müstevda‘) tazmin sorumluluğu yoktur.'],
    ],
    hanefi: [
      'Ücretli emanet "ecîr-i müşterek" (ortak işçi) hükmündedir; İmâmeyn’e göre sakınabileceği zararlardan sorumludur.',
      'Hanefî mezhebinde ücretsiz vedîada yalnız kasıt ve ihmalde tazmin vardır; fakat muhafaza için ücret alındığında akit icareye dönüşür. İmâmeyn’e (fetva buna göredir) göre ücretli saklayıcı (antrepo, emanetçi), kaçınılamayan mücbir sebep (yangın, genel afet) dışındaki hırsızlık ve kayıplardan sorumludur.',
      'Hz. Ali’nin sanatkâr ve emanetçileri halkın malını korumak için tazminle sorumlu tutan uygulaması (istihsan).',
      'Ücret karşılığı koruma taahhüdü veren kimse azami özeni göstermek ve önlenebilir riski üstlenmek zorundadır.',
      'Kâsânî, Bedâyiu’s-Sanâyi’, VI, 207; Mecelle, md. 610 & 777.',
    ],
    safii: [
      'Ücret alınsa bile kasıt veya koruma ihmali (taksîr) ispatlanmadıkça tazmin gerekmez.',
      'Şâfiî mezhebine göre ücretli muhafaza icare hükmünde olsa da saklayanın eli hâlâ emanet (yed-i emânet) niteliğindedir; örfe uygun tüm güvenlik tedbirleri alındığı hâlde gerçekleşen hırsızlık veya afetten sorumlu olmaz.',
      'Emanet hadisinin umumî hükmü ve kusursuz sorumluluğun kural dışı olması.',
      'Tazmin, ancak haksız fiil (teaddî) veya sözleşme ihmaline (taksîr) bağlı olarak doğar.',
      'Nevevî, Ravdatü’t-Tâlibîn, VI, 323–330.',
    ],
    maliki: [
      'Ücretli emanette koruma ihmali karinesi güçlüdür; mücbir sebep ispatlanmadıkça tazmin gerekir.',
      'Mâlikî mezhebinde ücret karşılığı mal saklayan kimse, saklayabileceği bir zarara karşı sorumludur; ancak gizlenemeyen açık mücbir sebep (büyük yangın, sel, silahlı baskın) ispatlanırsa tazminden kurtulur.',
      'Maslahat-ı mürsele ve ticaret güvenliğini koruma prensibi.',
      'Müşterinin malını profesyonel ücret karşılığı teslim alan kurumun yüksek özen yükümlülüğü vardır.',
      'Desûkî, Hâşiye, III, 421–424.',
    ],
    hanbeli: [
      'Ücretli emanette de esas olan kasıt ve ihmaldir; ihmal varsa (yetersiz güvenlik) tazmin vaciptir.',
      'Hanbelî mezhebine göre saklama ücreti alınması emaneti kiralama akdine çevirir; gerekli güvenlik tedbirlerinde (hırz-ı misil) en küçük eksiklik varsa tazmin gerekir, eksiksiz koruma hâlinde gerekmez.',
      'Emanette kasıtsız tazmin olmayacağına dair hadis ve hırz-ı misil (emsal koruma) ölçüsü.',
      'Emsal koruma standardı çağın güvenlik teknolojisine göre değerlendirilir.',
      'İbn Kudâme, el-Muğnî, IX, 250–262.',
    ],
    contemporaryNote:
      'Banka kiralık kasaları, kargo şirketleri, lojistik antrepolar ve bulut veri depolama hizmetlerinde İmâmeyn ve Mâlikîlerin "mücbir sebep dışındaki önlenebilir kayıplardan sorumluluk" ilkesi modern ticaret hukukuyla tam uyum içindedir.',
    kaideIds: ['kaide-19', 'kaide-85', 'kaide-91'],
  }),
  buildMesele({
    id: 'rehin-malindan-yararlanma',
    code: 'FIK-62',
    title: 'Rehin Verilen Maldan Alacaklının (Mürtehin) Yararlanması',
    arabicTitle: 'انتفاع المرتهن بالعين المرهونة بإذن الراهن',
    domain: 'Muamelat',
    summary:
      'Borca karşılık teminat (rehin) bırakılan ev, araç veya hayvandan alacaklının borçlunun izniyle dahi yararlanmasının faiz (menfaat sağlayan karz) sayılıp sayılmayacağı.',
    introProse:
      'Rehin, alacağı güvence altına alan bir teminat akdidir (Bakara 2/283). Rehin alınan malın mülkiyeti borçluda kalmaya devam eder; ancak alacaklının borçlunun rızasıyla dahi rehindeki evde oturması veya aracı kullanması, karz (ödünç) borcundan doğan bir menfaat yasağına girer mi? Bu mesele özellikle Hanbelîlerin binek/süt hayvanı istisnasıyla dikkat çeker.',
    quote: [
      'Rehin edilen hayvana (masrafını karşıladığı sürece) binilir ve sütü içilir; binen ve sütünü içen kimse bakım masrafını öder.',
      'Buhârî, Rehin, 4',
    ],
    texts: [
      ['Ayet', 'Bakara Sûresi, 2/283', 'Yolculukta olup yazıcı bulamazsanız, alınmış rehinler (yeterlidir).'],
      ['Hadis', 'Buhârî, Rehin, 4', 'Rehinli binek hayvanına masrafı karşılığında binilir, sütlü hayvanın sütü masrafı karşılığında içilir.'],
    ],
    hanefi: [
      'Borçlunun izni olsa bile karz (ödünç) karşılığı rehinden yararlanmak haramdır (ribâ şüphesi); satım borcunda izniyle caizdir.',
      'Hanefî mezhebinde fetvaya esas olan görüşe göre alacaklının, rehin maldan karşılıksız yararlanması (karz borcuysa borçlu izin verse bile) menfaat sağlayan borç hükmünde olup haramdır; yalnızca kira bedeli ödeyerek veya satış bedeli borcunda borçlunun saf izniyle yararlanabilir.',
      '"Menfaat sağlayan her karz ribâdır" ilkesi ve rehnin yalnızca teminat (tevsîk) gayesi.',
      'Borçlunun çaresizlik altında verdiği izin tam rıza sayılmaz; gizli faiz kapısı kapatılmalıdır.',
      'Kâsânî, Bedâyiu’s-Sanâyi’, VI, 146; İbn Âbidîn, VI, 482.',
    ],
    safii: [
      'Alacaklının rehinden yararlanması şart koşulursa rehin batıl olur; şartsız izinle de caiz değildir (karzda).',
      'Şâfiî mezhebine göre rehnin menfaatleri tamamen borçluya (râhin) aittir; alacaklının karşılıksız yararlanması menfaat getiren borç olduğu için haramdır. Buhârî hadisi ise borçlunun hayvanına bakıp masrafını üstlenen kimsenin hakkıyla tevil edilir.',
      'Rehnin mülkiyet ve nemâsının tamamen malikine ait olması ilkesi.',
      'Rehin akdi mülkiyet veya menfaat devri değil, yalnız borç tahsil teminatıdır.',
      'Nevevî, Ravdatü’t-Tâlibîn, IV, 77–81.',
    ],
    maliki: [
      'Karz borcu için alınan rehinden izinle bile yararlanmak haramdır; satım borcunda belirli süreyle şart koşulabilir.',
      'Mâlikî mezhebi borcun kaynağını ayırır: Ödünç (karz) borcunda rehinden yararlanmak kesinlikle ribâdır. Ancak vadeli satış (bey’) borcunda menfaat bedelin bir parçası gibi baştan belirlenirse caiz olabilir.',
      'Sedd-i zerâi’ (faize giden yolların kapatılması) prensibi.',
      'Karz iyilik akdidir, hiçbir ek menfaat kabul etmez; satım ise ivazlı ticaret akdidir.',
      'Desûkî, Hâşiye, III, 241–244.',
    ],
    hanbeli: [
      'Binek ve süt hayvanından masrafı (yem/bakım) karşılığında yararlanılabilir; diğer mallardan (ev vb.) karşılıksız yararlanılamaz.',
      'Hanbelî mezhebi Buhârî hadisinin zahirini esas alarak alacaklının, bakım masrafını karşılamak şartıyla rehinli hayvana binip sütünden yararlanabileceğini kabul eder; ev veya araba gibi masrafsız mallarda ise karz borcunda yararlanmak kesinlikle haramdır.',
      'Buhârî, Rehin, 4 hadisinin açık lafzı.',
      'Hayvanın bakımı canlı bir varlığı koruma zaruretidir; alacaklı bakım masrafı karşılığında ölçülü istifade eder.',
      'İbn Kudâme, el-Muğnî, VI, 505–510.',
    ],
    contemporaryNote:
      'Günümüzde halk arasında "rehinli ev" adıyla ev sahibine toplu nakit borç verip karşılığında kira ödemeden evde oturmak (antichresis), dört mezhebin tamamında menfaat sağlayan karz (faiz) kapsamında haram kabul edilmektedir.',
    kaideIds: ['kaide-3', 'kaide-19', 'kaide-85'],
  }),
  buildMesele({
    id: 'kapi-ve-kapora-urbun-satisi',
    code: 'FIK-63',
    title: 'Kapora (Bey‘ bi’l-Urbûn) Satışının Hükmü',
    arabicTitle: 'حكم بيع العربون في الفقه الإسلامي',
    domain: 'Muamelat',
    summary:
      'Alıcının malı alırsa bedelden düşülmek, vazgeçerse satıcıda kalmak üzere önceden ödediği kaporanın (urbûn) caiz olup olmadığı.',
    introProse:
      'Ticaret hayatında rezervasyon ve sözleşme ciddiyetini güvence altına almak için verilen kapora (bey‘ bi’l-urbûn), klasik fıkıhta cumhur (Hanefî, Şâfiî, Mâlikî) ile Hanbelî mezhebi arasında keskin bir ayrıma konu olmuştur. Günümüzde modern ticarette vazgeçilmez hâle gelen kapora, İslam Fıkıh Akademisi tarafından Hanbelî içtihadıyla yeniden değerlendirilmiştir.',
    quote: [
      'Nâfi’ b. Abdilhâris, Hz. Ömer adına Safvân b. Ümeyye’den dört bin dirheme bir ev satın aldı ve "Ömer razı olursa satış geçerlidir, olmazsa dört yüz dirhem senindir" diye şart koştu.',
      'Buhârî, Husûmât, 7 (Muallak); İbn Kudâme, el-Muğnî, VI, 331',
    ],
    texts: [
      ['Hadis', 'Muvatta’, Büyû‘, 1; Ebû Dâvûd, Büyû‘, 69', 'Resûlullah (s.a.v.) urbûn (kapora) satışını yasakladı. (Senedinde inkıtâ/zayıflık tartışması vardır.)'],
      ['İcmâ / Eser', 'Buhârî, Husûmât, 7', 'Hz. Ömer’in halifeliğinde vekili eliyle kaporalı alım yapması ve İbn Sîrîn ile Ahmed b. Hanbel’in buna cevaz vermesi.'],
    ],
    hanefi: [
      'Caiz değildir (fasittir); alıcı vazgeçerse kapora iade edilmelidir.',
      'Hanefî mezhebine göre alıcı vazgeçtiğinde kaporanın satıcıda kalması şartı akdi fasit kılar; zira karşılıksız mal yeme (ekl-i emvâl bi’l-bâtıl) ve garar içerir.',
      'Urbûn yasağına dair rivayet ve karşılıksız şartın akdi bozması kuralı.',
      'Satış gerçekleşmediğinde satıcının malı hâlâ kendisindedir; buna rağmen alıcının parasını alıkoyması karşılıksız kazançtır.',
      'Merğînânî, el-Hidâye, III, 54; Kâsânî, V, 174.',
    ],
    safii: [
      'Batıldır; kapora şartıyla kurulan satış geçersizdir.',
      'Şâfiî mezhebi de urbûn satışını yasaklayan hadisi ve karşılıksız şart/belirsizlik gerekçesini esas alarak kaporanın yanması şartını batıl sayar.',
      'Ebû Dâvûd ve Muvatta’daki urbûn yasağı rivayeti.',
      'Sözleşmede alıcıya süresi belirsiz cayma ve satıcıya karşılıksız mülkiyet geçişi garar oluşturur.',
      'Nevevî, el-Mecmû’, IX, 335–336.',
    ],
    maliki: [
      'Caiz değildir; ancak akdin tamamlanmaması sebebiyle doğan fiilî zarar tazmin edilebilir.',
      'Mâlikî mezhebi de klasik urbûn satışını garar ve karşılıksız kazanç sebebiyle geçersiz görür; alıcı cayarsa peşinatı geri almalıdır.',
      'İmam Mâlik’in Muvatta’da naklettiği yasak rivayeti.',
      'Bedelsiz mülkiyet nakli yalnız hibe ile olur; satış içine gizlenen cezaî yanma şartı sahih değildir.',
      'Desûkî, Hâşiye, III, 63; İbn Rüşd, II, 161.',
    ],
    hanbeli: [
      'Belirli bir süre tayin edilmek şartıyla kapora (urbûn) satışı tamamen caizdir.',
      'Hanbelî mezhebine göre alıcıya belirli bir düşünme süresi tanınarak alınan kapora, alıcı vazgeçerse satıcının malını piyasadan çekip başka alıcıları kaçırmasının (fırsat maliyeti) bedeli olarak satıcıya helâldir.',
      'Hz. Ömer’in uygulaması (Buhârî) ve yasak rivayetinin sened açısından zayıf olması.',
      'Satıcı malı bekletmekle bir taahhüt ve fırsat kaybı üstlenmiştir; kapora bu beklemenin meşru karşılığıdır.',
      'İbn Kudâme, el-Muğnî, VI, 331–333.',
    ],
    contemporaryNote:
      'İslam Fıkıh Akademisi (1993, 72 sayılı karar) ve Diyanet İşleri Yüksek Kurulu, belirli bir süre tayin edilmek kaydıyla Hanbelî mezhebinin görüşünü benimseyerek kapora (urbûn) uygulamasının hem satış hem de kira/hizmet sözleşmelerinde caiz olduğuna karar vermiştir.',
    kaideIds: ['kaide-19', 'kaide-36', 'kaide-83'],
  }),
  buildMesele({
    id: 'sermaye-ve-emek-sirketi-vucuh-abdan',
    code: 'FIK-64',
    title: 'Emek (Ebdân) ve İtibar (Vücûh) Şirketlerinin Meşruiyeti',
    arabicTitle: 'حكم شركة الأبدان (الأعمال) وشركة الوجوه',
    domain: 'Muamelat',
    summary:
      'Sermaye koymadan yalnızca ortak emek ve meslekî beceriyle kurulan iş ortaklıklarının (şirketü’l-ebdân) ve ticarî itibar üzerine kurulan kredi ortaklıklarının (şirketü’l-vücûh) hükmü.',
    introProse:
      'Bugün avukatlık büroları, mühendislik ortaklıkları, yazılım ekipleri ve doktor klinikleri gibi nakdî sermayeden çok uzmanlık emeğine dayanan ortaklıklar klasik fıkıhta "şirketü’l-ebdân / şirketü’l-a’mâl" adıyla incelenmiştir. Şâfiî mezhebi belirsizlik gerekçesiyle bu tür ortaklıkları reddederken, Hanefî, Mâlikî ve Hanbelîler ticarî hayatın ihtiyacı gereği bunları meşru saymıştır.',
    quote: [
      'İbn Mes’ûd, Ammâr b. Yâsir ve Sa’d b. Ebî Vakkâs Bedir günü elde edecekleri ganimet üzerinde ortaklık kurdular ve Hz. Peygamber bunu onayladı.',
      'Ebû Dâvûd, Büyû‘, 27; Nesâî, Eymân, 46',
    ],
    texts: [
      ['Ayet', 'Sâd Sûresi, 38/24', 'Doğrusu ortakların çoğu birbirine haksızlık eder; ancak iman edip salih amel işleyenler müstesna.'],
      ['Hadis', 'Ebû Dâvûd, Büyû‘, 27', 'İbn Mes’ûd: Ben, Ammâr ve Sa’d Bedir gününde ortak olduk; Sa’d iki esir getirdi, ben ve Ammâr bir şey getiremedik (ve paylaştık).'],
    ],
    hanefi: [
      'Hem emek (a’mâl/ebdân) hem de itibar (vücûh) şirketi tamamen sahihtir.',
      'Hanefîlere göre aynı veya farklı mesleklerden zanaatkârların (terzi, boyacı, mimar) işi birlikte üstlenip kazancı anlaşmaya göre paylaşmaları (şirketü’l-a’mâl) ile sermayesiz kimselerin ticarî itibarlarıyla vadeli mal alıp satarak kârı paylaşmaları (şirketü’l-vücûh) caizdir.',
      'İbn Mes’ûd’un ortaklık hadisi ve ortaklığın temelinde vekâletin bulunması.',
      'Her ortak diğerinin vekili sıfatıyla işi kabul eder; kazanç paylaşımı bu vekâlet ve sorumluluk birliğine dayanır.',
      'Kâsânî, Bedâyiu’s-Sanâyi’, VI, 56–64; Mecelle, md. 1385–1399.',
    ],
    safii: [
      'Hem emek (ebdân) hem itibar (vücûh) şirketi batıldır; yalnız sermaye şirketi (inân) sahihtir.',
      'Şâfiî mezhebine göre şirket ancak karışmış nakit sermaye üzerinde kurulabilir; kimin ne kadar çalışacağı ve ne kadar iş geleceği belirsiz olduğundan emek ve itibar ortaklıkları garar sebebiyle batıldır.',
      'Akdin konusunun (ortakların gelecek emeği) belirsiz ve ölçüsüz olması.',
      'Bir ortağın çok çalışıp diğerinin az çalışması hakkaniyet dengesini bozar ve niza doğurur.',
      'Nevevî, Ravdatü’t-Tâlibîn, IV, 281–285.',
    ],
    maliki: [
      'Emek şirketi (aynı meslek ve aynı/yakın mekân şartıyla) sahihtir; itibar şirketi (vücûh) batıldır.',
      'Mâlikî mezhebine göre meslekleri aynı veya birbirini tamamlayan ustaların emek ortaklığı kurması caizdir; ancak ortada ne mal ne de somut sanat emeği bulunmadan sırf itibar üzerine kurulan vücûh şirketi garar sebebiyle sahih görülmez.',
      'Medine çarşısında zanaatkâr ortaklıklarının uygulanması ve kârın emek oranına bağlılığı.',
      'Emek şirketinde somut üretim vardır; vücûh şirketinde ise borç üstlenip kâr paylaşma dengesi belirsizdir.',
      'Desûkî, Hâşiye, III, 355–358.',
    ],
    hanbeli: [
      'Hem emek (ebdân) hem de itibar (vücûh) şirketi sahihtir.',
      'Hanbelî mezhebi de Hanefîler gibi ortakların vekâlet ve kefalet esaslı emek veya ticarî itibar şirketleri kurmalarını meşru ve bağlayıcı kabul eder.',
      'İbn Mes’ûd hadisi ve muamelatta asıl olan serbestlik prensibi.',
      'İş birliği ve iş bölümü toplumsal refahı artırır; tarafların rızası gararı telafi eder.',
      'İbn Kudâme, el-Muğnî, VII, 118–125.',
    ],
    contemporaryNote:
      'Modern hukuk, tıp, mühendislik, danışmanlık ve yazılım şirketleri tamamen emek ve bilgi sermayesine dayandığından, Hanefî, Hanbelî ve Mâlikî mezheplerinin şirketü’l-a’mâl içtihadı çağdaş hizmet ekonomisinin temel fıkhî dayanağıdır.',
    kaideIds: ['kaide-36', 'kaide-85', 'kaide-83'],
  }),
  buildMesele({
    id: 'borcun-havalesinde-alacaklinin-rizasi',
    code: 'FIK-65',
    title: 'Borcun Havalesinde Alacaklının Rızası ve Muhâlün Aleyhin İflası',
    arabicTitle: 'رضا المحال في الحوالة والرجوع عند إفلاس المحال عليه',
    domain: 'Muamelat',
    summary:
      'Borçlunun borcunu üçüncü bir kişiye havale etmesinde alacaklının rızasının şart olup olmadığı ve havale edilen kişinin iflas etmesi hâlinde alacaklının ilk borçluya dönüp dönemeyeceği.',
    introProse:
      'Havale, borcun bir zimmetten başka bir zimmete nakledilmesidir (banka havaleleri, çek ve ödeme emirlerinin klasik kökü). Havale işleminin geçerliliği için alacaklının rızası şart mıdır? Ve havale kabul edildiği hâlde ödemeyi üstlenen kişi sonradan iflas ederse alacaklı ilk borçluya rücu edebilir mi? Bu sorular, ticarî alacak devrinin güvenliğini belirler.',
    quote: [
      'Zengin olan borçlunun borcunu geciktirmesi zulümdür; sizden biri ödeme gücü olan zengin birine havale edilirse bunu kabul etsin.',
      'Buhârî, Havâlât, 1; Müslim, Müsâkât, 33',
    ],
    texts: [
      ['Hadis', 'Buhârî, Havâlât, 1', 'Birinizin alacağı zengin (ödeme gücü olan) birine havale edildiğinde havale edileni takip etsin (kabul etsin).'],
      ['İcmâ / Eser', 'Mecelle, Madde 690', 'Havale sahih oldukta muhîl (ilk borçlu) borçtan beri olur ve alacaklı yalnız muhâlün aleyhten (havale edilenden) talep edebilir.'],
    ],
    hanefi: [
      'Alacaklının rızası şarttır; havale edilen iflas ederek ölür veya borcu inkâr edip yemin ederse ilk borçluya rücu edilir.',
      'Hanefîlere göre zimmetler ödeme ahlâkı ve güvenilirliği bakımından farklı olduğundan alacaklının rızası şarttır. Ebû Hanîfe’ye göre havale edilen iflas etmiş olarak ölür veya havaleyi yeminle inkâr ederse alacaklı ilk borçluya dönebilir (İmâmeyn’e göre dönemez).',
      'Kişilerin borç ödeme güvenilirliğinin (tefâvüt-i zimem) farklı olması.',
      'Ebû Hanîfe’nin teva (helâk) istisnası, alacaklının hakkının tamamen zayi olmasını önleyen adaletçi bir tedbirdir.',
      'Merğînânî, el-Hidâye, III, 98–102; Mecelle, md. 682, 690.',
    ],
    safii: [
      'Alacaklının rızası şarttır; havale kurulduktan sonra iflas olsa dahi ilk borçluya rücu edilemez.',
      'Şâfiî mezhebine göre havale satım benzeri bir alacak devri olduğundan alacaklının rızası gerekir; ancak havale tamamlandığında ilk borçlu kesin olarak ibra olur, sonradan iflas sebebiyle ona dönülemez.',
      'Havalenin borcu ilk zimmetten tamamen nakletmesi (nakl-i deyn) mahiyeti.',
      'Alacaklı kendi rızasıyla yeni borçluyu kabul etmekle onun ödeme riskini de üstlenmiştir.',
      'Nevevî, Ravdatü’t-Tâlibîn, IV, 232–239.',
    ],
    maliki: [
      'Alacaklının rızası şarttır; ancak ilk borçlu havale edilenin iflasını gizleyip aldatmışsa rücu hakkı doğar.',
      'Mâlikî mezhebine göre alacaklının rızası gereklidir ve normal şartlarda ilk borçluya dönülmez; fakat havale anında havale edilen zaten müflis olup ilk borçlu bunu bilerek alacaklıyı aldatmışsa (tağrîr) alacaklı ilk borçluya döner.',
      'Aldatmanın (ğış) hukukî koruma görmeyeceği ilkesi.',
      'İyi niyetli ticaret güvenliği ile hileye karşı alacaklıyı koruma dengesi gözetilir.',
      'Desûkî, Hâşiye, III, 325–327.',
    ],
    hanbeli: [
      'Havale edilen kişi zengin ve ödeme gücüne sahipse alacaklının rızası aranmaz (kabulü vaciptir); iflasta rücu yoktur.',
      'Hanbelî mezhebi Buhârî hadisindeki "kabul etsin" emrini vücub olarak yorumlar; havale edilen malî yönden güvenilir (melî’) ise alacaklının rızası şart değildir ve ilk borçlu kesinlikle ibra olur.',
      'Buhârî, Havâlât, 1 hadisindeki "felyetba‘" (uysun/kabul etsin) emri.',
      'Ödeme gücü kesin olan birine havalede alacaklıya zarar yoktur; borçluya kolaylık sağlamak esastır.',
      'İbn Kudâme, el-Muğnî, VII, 54–62.',
    ],
    contemporaryNote:
      'Çek ve banka havalesi uygulamalarında karşılıksız çek çıkması hâlinde ilk borçluya başvuru (rücu) hakkının korunması, Ebû Hanîfe ve Mâlikî mezheplerinin alacaklıyı koruyan yaklaşımlarıyla uyumludur.',
    kaideIds: ['kaide-19', 'kaide-20', 'kaide-83'],
  }),
  buildMesele({
    id: 'satista-ayip-muhayyerligi-ve-ers',
    code: 'FIK-66',
    title: 'Ayıplı Malda Alıcının İndirim (Erş) İsteyerek Malı Tutma Hakkı',
    arabicTitle: 'خيار العيب وطلب الأرش مع إمساك المبيع',
    domain: 'Muamelat',
    summary:
      'Satın alınan malda gizli bir ayıp (kusur) ortaya çıktığında alıcının malı iade etmek yerine elinde tutup ayıp oranında bedel indirimi (erş) talep edip edemeyeceği.',
    introProse:
      'Satın alınan malda satış anında mevcut olup alıcıdan gizlenmiş bir kusur çıktığında alıcının sözleşmeyi feshedip malı iade etme hakkı (hıyârü’l-ayb) dört mezhepte ittifakla sabittir. İhtilaf, alıcının malı iade etmeyip satıcının rızası olmadan tek taraflı olarak "bedel indirimi" (erş / noksan-ı semen) talep edip edemeyeceği noktasındadır.',
    quote: [
      'Müslüman müslümanın kardeşidir; bir müslümanın kusurlu bir malı kusurunu açıklamadan kardeşine satması helâl değildir.',
      'İbn Mâce, Ticârât, 45',
    ],
    texts: [
      ['Hadis', 'Buhârî, Büyû‘, 64', 'Hayvanın sütünü sağmadan biriktirip alıcıyı yanıltarak satan kimseye karşı alıcı üç gün muhayyerdir: Dilerse tutar, dilerse bir sâ’ hurma ile iade eder.'],
      ['İcmâ / Eser', 'Mecelle, Madde 337', 'Bey’-i mutlak ile satılan malda ayb-ı kadîm zahir oldukta müşteri muhayyerdir; dilerse reddeder, dilerse semen-i müsemmâ ile kabul eder. Yoksa malı alıkoyup da noksan-ı kıymetini alamaz.'],
    ],
    hanefi: [
      'Mal aynen duruyorsa indirim (erş) istenemez: Ya tamamen iade eder ya da tam bedelle tutar.',
      'Hanefîlere ve Mecelle’ye (md. 337) göre iadeye bir engel yoksa alıcı malı elinde tutup satıcıdan tek taraflı fiyat indirimi isteyemez. Ancak malda yeni bir kusur oluşması veya tüketilmesi gibi iade engeli doğmuşsa noksan-ı semen (erş) talep eder.',
      'Satıcının malı daha düşük fiyata satmaya rızasının bulunmaması ve vasıfların bedelden müstakil pay almaması.',
      'Tarafların rızası olmadan akdin bedelini yeniden yazmak sözleşme dengesini bozar.',
      'Merğînânî, el-Hidâye, III, 37; Mecelle, md. 337, 345.',
    ],
    safii: [
      'Mal iade edilebiliyorsa yalnız iade veya tam bedelle tutma hakkı vardır; tek taraflı indirim istenemez.',
      'Şâfiî mezhebi de Hanefîler gibi iade imkânı varken alıcının zorla erş (bedel indirimi) talep edemeyeceğini, ancak malın telef olması veya yeni kusur eklenmesi gibi iade engellerinde erş isteyebileceğini hükme bağlar.',
      'Sözleşmenin bütünlüğü ve satıcının rızası olmaksızın bedel tenzili yapılamayacağı kuralı.',
      'Alıcı ya akdi tamamen fesheder ya da mevcut bedelle razı olur.',
      'Nevevî, el-Mecmû’, XI, 180–188.',
    ],
    maliki: [
      'Hafif (yesîr) ayıplarda mal tutulup indirim (erş) istenebilir; ağır ayıplarda iade veya tam bedel seçilir.',
      'Mâlikî mezhebi aybın derecesini ayırır: Malın kullanımını kökten bozan büyük ayıpta iade veya tam bedelle tutma hakkı vardır; basit ve kolay telafi edilebilen ayıplarda ise alıcı malı elinde tutup ayıp farkını (erş) isteyebilir.',
      'Medine ticarî örfü ve zararın en pratik yolla giderilmesi prensibi.',
      'Küçük bir kusur için bütün satışı bozmak yerine bedel farkını ödemek her iki tarafın maslahatınadır.',
      'Desûkî, Hâşiye, III, 114–118.',
    ],
    hanbeli: [
      'Alıcı doğrudan seçim hakkına sahiptir: İster malı iade eder, ister elinde tutup ayıp oranında indirim (erş) ister.',
      'Hanbelî mezhebine göre malda gizli ayıp çıktığında alıcı, iade engeli olmasa bile doğrudan malı elinde tutarak kusurlu değer ile kusursuz değer arasındaki oran kadar bedel indirimi (erş) talep edebilir.',
      'Satıcının kusursuz mal teslim borcunu eksik ifa etmiş olması; eksik ifanın karşılığı orantılı bedel iadesidir.',
      'Alıcının mala acil ihtiyacı olabilir; onu yalnızca iadeye zorlamak ek mağduriyet doğurur.',
      'İbn Kudâme, el-Muğnî, VI, 219–226.',
    ],
    contemporaryNote:
      'Modern Tüketicinin Korunması Kanunu’nda ayıplı malda tüketiciye tanınan "sözleşmeden dönme, ayıp oranında bedel indirimi, ücretsiz onarım veya değişim" şeklindeki dört seçimlik hak, doğrudan Hanbelî mezhebinin tüketiciyi koruyan içtihadıyla paraleldir.',
    kaideIds: ['kaide-19', 'kaide-20', 'kaide-36'],
  }),
  buildMesele({
    id: 'satistan-once-kabz-sarti',
    code: 'FIK-67',
    title: 'Satın Alınan Malı Teslim Almadan (Kabz) Başkasına Satmak',
    arabicTitle: 'بيع المبيع قبل قبضه بين المنقول والعقار',
    domain: 'Muamelat',
    summary:
      'Henüz fiilen veya hükmen teslim alınmamış (kabzedilmemiş) bir malın üçüncü kişiye yeniden satılmasının gıda, diğer menkuller ve gayrimenkuller açısından hükmü.',
    introProse:
      'İslam ticaret hukuku, kâğıt üzerinde el değiştiren spekülatif zincirleme satışları (açığa satış ve sanal aracılık) önlemek için malın teslim alınmasını (kabz) önemser. Ancak "kabzdan önce satış yasağı" hadisinin yalnızca gıda maddelerine mi, bütün taşınır mallara mı yoksa gayrimenkullere de mi şâmil olduğu dört mezhepte farklı açılımlara yol açmıştır.',
    quote: [
      'Kim yiyecek (ta‘âm) satın alırsa, onu tam olarak teslim almadıkça (kabzetmedikçe) satmasın.',
      'Buhârî, Büyû‘, 54; Müslim, Büyû‘, 30',
    ],
    texts: [
      ['Hadis', 'Buhârî, Büyû‘, 55', 'İbn Abbas: Bu yasağın yalnız gıdaya değil, her türlü mala şâmil olduğunu düşünüyorum.'],
      ['Hadis', 'Ebû Dâvûd, Büyû‘, 68', 'Resûlullah (s.a.v.), malın satın alındığı yerde tüccarlar kendi yerlerine nakletmeden satılmasını yasakladı.'],
    ],
    hanefi: [
      'Taşınır (menkul) mallarda kabzdan önce satış fasittir; gayrimenkulde (akar) Ebû Hanîfe ve Ebû Yûsuf’a göre caizdir.',
      'Hanefîlere göre taşınır bir mal teslim alınmadan satıldığında telef riski (garar-ı infisâh) sebebiyle akit fasit olur; ancak taşınmaz (arsa, bina) telef ihtimali son derece düşük olduğundan teslimden önce de satılabilir (İmam Muhammed ise taşınmazda da kabzı şart koşar).',
      'Hadisteki telef ve garar illeti ile taşınmazların helâk nadirliği.',
      'Kabzdan önce malın telef olması ilk akdi bozacağından ikinci satışta ciddi hukukî risk (garar) doğar.',
      'Merğînânî, el-Hidâye, III, 57; Mecelle, md. 253.',
    ],
    safii: [
      'Gıda, menkul ve gayrimenkul fark etmeksizin hiçbir mal kabzedilmeden satılamaz.',
      'Şâfiî mezhebine göre kabz, mülkiyetin istikrarı ve riskin geçişi için zorunludur; ister gıda ister eşya ister taşınmaz olsun teslim alınmadan başkasına satılması batıldır.',
      'Hakîm b. Hizâm hadisi ("Bir şey satın aldığında onu teslim almadan satma") ve İbn Abbas’ın yorumu.',
      'Mülkiyet kabzla tam yerleşmeden devredilmesi halinde sorumluluk zinciri karışır ve spekülasyon doğar.',
      'Nevevî, el-Mecmû’, IX, 264–273.',
    ],
    maliki: [
      'Yalnızca gıda (ta‘âm) maddelerinde kabzdan önce satış haramdır; diğer menkul ve gayrimenkullerde caizdir.',
      'Mâlikî mezhebi hadis metnindeki "ta‘âm" (yiyecek) kaydına bağlı kalır; temel gıda maddeleri teslim alınmadan satılamaz (stokçuluk ve fiyat şişirmesini önlemek için), ancak kumaş, araç, makine ve gayrimenkul kabzdan önce satılabilir.',
      'Buhârî ve Müslim’deki "yiyecek satın alan kabzetmeden satmasın" hadisinin zahiri.',
      'Halkın temel geçimi olan gıdada sanal el değiştirmeler kıtlık ve pahalılık doğurur; diğer mallarda ise mülkiyet akitle geçmiştir.',
      'İbn Rüşd, Bidâyetü’l-Müctehid, II, 145–147; Desûkî, III, 130.',
    ],
    hanbeli: [
      'Ölçü, tartı ve sayımla satılan (mislî) mallarda kabz şarttır; götürü ve gayrimenkulde caizdir.',
      'Hanbelî mezhebinde meşhur görüşe göre tartılarak, ölçülerek veya sayılarak teslim edilecek mallar (miktar tayini tamamlanmadığı için) kabzdan önce satılamaz; ancak taşınmaz veya götürü (cüzâf) mallar teslimden önce satılabilir.',
      'İbn Ömer’in "Ölçüp teslim almadıkça satmazdık" rivayeti.',
      'Miktarı tartılarak kesinleşecek malda sorumluluk (damân) henüz alıcıya geçmemiştir.',
      'İbn Kudâme, el-Muğnî, VI, 186–192.',
    ],
    contemporaryNote:
      'Modern uluslararası ticarette konşimento, depo makbuzu (hükmî kabz) ve elektronik tapu devri bütün mezheplerde "kabz-ı hükmî" sayılmakta; borsalardaki fiziki karşılıksız açığa satışlar ise bu yasak çerçevesinde değerlendirilmektedir.',
    kaideIds: ['kaide-19', 'kaide-36', 'kaide-85'],
  }),
  buildMesele({
    id: 'satista-mechul-ve-magib-mal',
    code: 'FIK-68',
    title: 'Görmeden Satın Alınan Malın Hükmü ve Görme Muhayyerliği (Hıyârü’r-Rü’ye)',
    arabicTitle: 'بيع العين الغائبة وخيار الرؤية',
    domain: 'Muamelat',
    summary:
      'Alıcının sözleşme anında bizzat görmediği (uzaktaki veya katalogdaki) bir malı satın almasının geçerliliği ve malı gördüğünde tek taraflı vazgeçme hakkı (hıyârü’r-rü’ye).',
    introProse:
      'Katalog, fotoğraf veya teknik şartname üzerinden mal siparişi vermek çağdaş ticaretin omurgasıdır. Klasik fıkıhta sözleşme meclisinde hazır bulunmayan ve alıcının daha önce görmediği bir malın (bey‘u’l-gâib) satışı, garar (belirsizlik) ile ticaret kolaylığı arasındaki dengede dört mezhepte üç farklı çözüme kavuşmuştur.',
    quote: [
      'Kim görmediği bir şeyi satın alırsa, onu gördüğünde muhayyerdir: Dilerse kabul eder, dilerse iade eder.',
      'Dârekutnî, III, 4; Mecelle, Madde 320',
    ],
    texts: [
      ['Hadis', 'Dârekutnî, III, 4', 'Görmediği bir şeyi satın alan kimse, onu gördüğü zaman muhayyerlik hakkına sahiptir.'],
      ['İcmâ / Eser', 'Mecelle, Madde 320', 'Bir kimse bir malı görmeksizin iştirâ eylese, gördüğü vakit muhayyerdir; dilerse fesheder, dilerse kabul eder.'],
    ],
    hanefi: [
      'Görmeden satış (vasıfları sayılmasa bile) sahihtir; alıcı malı gördüğünde görme muhayyerliğine sahiptir.',
      'Hanefîlere göre görmediği bir malı satın alan kişinin akdi sahih olarak kurulur; ancak alıcı malı bizzat gördüğünde hiçbir kusur olmasa dahi beğenmeyip akdi feshetme hakkına (hıyârü’r-rü’ye) sahiptir.',
      'Dârekutnî hadisi ve Hz. Osman ile Talha b. Ubeydullah’ın görmeden arazi alıp satmaları.',
      'Görme muhayyerliği belirsizlikten doğabilecek zararı ve nizâı tamamen ortadan kaldırır.',
      'Merğînânî, el-Hidâye, III, 32–35; Mecelle, md. 320–335.',
    ],
    safii: [
      'Cedîd (meşhur) görüşe göre görülmemiş malın satışı batıldır; Kadîm görüşte vasıfla satılıp rü’yet hakkı vardır.',
      'Şâfiî mezhebinin cedîd görüşüne göre muayyen bir mal görülmeden satılamaz (vasıfla satış yalnız zimmette standart selem akdiyle olur). Ancak mezhebin kadîm görüşü vasıfları sayılan malda satışı sahih ve görme muhayyerliğini sabit sayar.',
      'Garar (belirsizlik) satışı yasağı hadisi (Müslim, Büyû‘, 4).',
      'Bizzat müşahede edilmeyen muayyen malda vasıf tarifi görsel hakikati tam yansıtmaz.',
      'Nevevî, el-Mecmû’, IX, 289–295.',
    ],
    maliki: [
      'Vasıfları açıkça tarif edilmek (bey‘ ale’s-sıfa) şartıyla sahihtir; vasfa uygunsa bağlayıcıdır.',
      'Mâlikî mezhebine göre uzaktaki malın vasıfları tam olarak bildirilirse satış sahih ve bağlayıcıdır; mal teslimde tarife uygun çıkarsa alıcı keyfî olarak dönemez, tarife aykırıysa fesheder.',
      'Medine ticaret uygulaması ve vasıf tarifinin cehâleti (gararı) gidermesi.',
      'Teknik tarifle cehâlet ortadan kalktığı için satıcı da keyfî iadelerden korunmuş olur.',
      'Desûkî, Hâşiye, III, 27–31.',
    ],
    hanbeli: [
      'Vasıfları tam tarif edilerek yapılan satış sahihtir; vasfa aykırı çıkarsa alıcı fesheder.',
      'Hanbelî mezhebi de Mâlikîler gibi görmeden satılan malda vasıfların (selemdeki kadar net) zikredilmesini şart koşar; mal tarife uygunsa satış bağlayıcıdır, değilse alıcı muhayyerdir.',
      'Sahâbenin başka şehirdeki taşınmazları vasıflarıyla satması ve gararın vasıfla kalkması.',
      'Hem uzaktan ticaret kolaylaştırılır hem de tarafların sözleşme güvenliği sağlanır.',
      'İbn Kudâme, el-Muğnî, VI, 292–297.',
    ],
    contemporaryNote:
      'İnternetten alışveriş, katalog siparişi ve uluslararası ihracat sözleşmeleri, Mâlikî-Hanbelî mezheplerinin "vasıfla satış" (bey‘ ale’s-sıfa) ilkesi ile Hanefî mezhebinin "görme muhayyerliği" (hıyârü’r-rü’ye) mekanizmasının sentezine dayanmaktadır.',
    kaideIds: ['kaide-36', 'kaide-19', 'kaide-83'],
  }),
  buildMesele({
    id: 'mubah-araziyi-ihya-etmek',
    code: 'FIK-69',
    title: 'Sahipsiz Ölü Toprağı İmar Etmenin (İhyâ-i Mevât) Mülkiyet Doğurması',
    arabicTitle: 'إحياء الموات واشتراط إذن الإمام في التملك',
    domain: 'Muamelat',
    summary:
      'Kimsenin mülkiyetinde olmayan tarıma elverişsiz ölü araziyi (mevât) işleyip verimli hâle getiren kimsenin mülkiyet kazanması için devlet izninin (izn-i imâm) şart olup olmadığı.',
    introProse:
      'İslam iktisat hukuku, toprakların atıl kalmasını önleyip üretimi teşvik etmek amacıyla "ihyâ-i mevât" (ölü toprağı diriltme) kurumunu getirmiştir. Ancak sahipsiz bir toprağı imar ederek mülkiyet kazanmada devlet otoritesinin önceden izni şart mıdır, yoksa doğrudan emekle mülkiyet doğar mı? Bu soru kamu otoritesi ile ferdî teşebbüs arasındaki dengeyi yansıtır.',
    quote: [
      'Kim kimseye ait olmayan ölü bir araziyi ihya ederse (işleyip canlandırırsa) o arazi onundur.',
      'Buhârî, Hars ve’l-Müzâraa, 15; Ebû Dâvûd, Harâc, 37',
    ],
    texts: [
      ['Hadis', 'Buhârî, Hars, 15', 'Kim kimsenin hakkı bulunmayan bir toprağı imar ederse ona herkesten daha fazla hak sahibidir.'],
      ['İcmâ / Eser', 'Mecelle, Madde 1272', 'Bir kimse izn-i sultânî ile mevâttan bir yeri ihya etse ona mâlik olur.'],
    ],
    hanefi: [
      'Ebû Hanîfe’ye (ve Mecelle’ye) göre devlet izni (izn-i imâm) şarttır; İmâmeyn’e göre izinsiz de mülkiyet doğar.',
      'İmam Ebû Hanîfe kamu düzenini ve arazi ihtilaflarını önlemek için devletin iznini şart koşmuş ve Mecelle (md. 1272) bu görüşü kanunlaştırmıştır. Ebû Yûsuf ve İmam Muhammed ise hadisin zahiri gereği izinsiz ihya ile de mülkiyetin doğacağını savunmuştur.',
      '"Kişi ancak devlet başkanının kendisine helâl kıldığına sahip olur" rivayeti (Ebû Hanîfe) ile Buhârî hadisi (İmâmeyn).',
      'Devlet izni şehir planlamasını, mera ve ormanların korunmasını ve vatandaşlar arası kavgaları önler.',
      'Merğînânî, el-Hidâye, IV, 102; Mecelle, md. 1272.',
    ],
    safii: [
      'Devlet izni şart değildir; sahipsiz ölü araziyi örfen ihya eden müslüman doğrudan mülkiyet kazanır.',
      'Şâfiî mezhebine göre ölü arazi tıpkı denizdeki balık ve dağdaki odun gibi mübah varlıktır; emek harcayıp tarım veya bina için elverişli kılan kimse devlet izni olmasa bile mülkiyetini kazanır.',
      'Buhârî’deki "Kim ölü toprağı ihya ederse onundur" hadisinin kayıtsız umumî ifadesi.',
      'Hz. Peygamber mülkiyeti doğrudan imar ve üretim fiiline bağlamıştır.',
      'Nevevî, Ravdatü’t-Tâlibîn, V, 279–285.',
    ],
    maliki: [
      'Yerleşim yerlerine yakın arazilerde devlet izni şarttır; uzak ve ıssız arazilerde izinsiz ihya ile mülkiyet doğar.',
      'Mâlikî mezhebi dengeli bir ayrım yapar: Şehir ve köylere bitişik olup halkın ortak menfaatine (mera, yol, genişleme alanı) dokunan yerlerde devlet izni şarttır; uzak çöl ve ıssız yerlerde izin aranmaz.',
      'Buhârî hadisi ile kamu maslahatının (mesâlih-i mürsele) birlikte işletilmesi.',
      'Yerleşim yakınındaki izinsiz işgal kamu zararı doğurur; uzak yerlerde ise üretim teşvik edilmelidir.',
      'Desûkî, Hâşiye, IV, 65–67.',
    ],
    hanbeli: [
      'Devlet izni şart değildir; ancak izin almak niza çıkmaması için müstehaptır.',
      'Hanbelî mezhebi de Şâfiîler gibi ihya yoluyla mülkiyet kazanımında devlet iznini şart koşmaz; ancak devletin kamu yararına ayırdığı (himâ) araziler ihya edilemez.',
      'Buhârî ve Ebû Dâvûd’daki ihya hadislerinin mutlak lafzı.',
      'Emek ve üretim, sahipsiz tabiî kaynaklar üzerinde doğrudan mülkiyet hakkı doğurur.',
      'İbn Kudâme, el-Muğnî, VIII, 144–152.',
    ],
    contemporaryNote:
      'Modern imar, tapu kadastro, orman ve hazine arazisi hukuku, Ebû Hanîfe’nin (Mecelle md. 1272) ve Mâlikîlerin kamu düzeni ile çevre korumasını önceleyen devlet izni şartıyla tam bir paralellik içindedir.',
    kaideIds: ['kaide-58', 'kaide-26', 'kaide-19'],
  }),
  buildMesele({
    id: 'muzaraa-ve-musakat-ortakligi',
    code: 'FIK-70',
    title: 'Ziraî Ortaklık Akitleri: Müzâraa (Yarıcılık) ve Müsâkâtın Hükmü',
    arabicTitle: 'حكم عقد المزارعة والمساقاة في الفقه المقارن',
    domain: 'Muamelat',
    summary:
      'Bir tarafın toprağını (veya bahçesini), diğer tarafın emeğini koyarak çıkacak ürünü belirli oranlarda (%50–%50 gibi) paylaşmak üzere kurduğu tarım ortaklığının meşruiyeti.',
    introProse:
      'Tarım ekonomisinin en yaygın ortaklık biçimi olan müzâraa (tarla yarıcılığı) ve müsâkât (meyve bahçesi bakım ortaklığı), "çıkacak ürün miktarının baştan bilinmemesi" (garar) ile "Hayber uygulaması" arasında dört mezhepte dikkat çekici yorum farkları doğurmuştur.',
    quote: [
      'Resûlullah (s.a.v.) Hayber arazisini, çıkacak meyve ve ekinin yarısı karşılığında işlemek üzere Hayber halkıyla anlaştı.',
      'Buhârî, Hars, 8; Müslim, Müsâkât, 1',
    ],
    texts: [
      ['Hadis', 'Buhârî, Hars, 8', 'Hz. Peygamber Hayber arazisini çıkacak ürünün yarısı karşılığında işletmeye verdi.'],
      ['Hadis', 'Buhârî, Hars, 19', 'Râfi’ b. Hadîc: "Tarlanın şu kısmındaki ürün benim, bu kısmındaki senin olsun" şeklindeki haksız ortaklığı Hz. Peygamber yasakladı.'],
    ],
    hanefi: [
      'İmâmeyn’e (müftâ bih) göre hem müzâraa hem müsâkât caizdir; Ebû Hanîfe garar sebebiyle caiz görmemiştir.',
      'İmam Ebû Hanîfe çıkacak üründen pay vermeyi ücretin belirsizliği (cehâlet) sebebiyle caiz görmezken, Ebû Yûsuf ve İmam Muhammed (ve Mecelle md. 1431) Hayber hadisi ve halkın yaygın ihtiyacına binaen müzâraa ve müsâkâtın tamamen sahih olduğuna hükmetmiştir.',
      'Hayber hadisi ve Hulefâ-i Râşidîn’in kesintisiz tarım ortaklığı uygulaması.',
      'Ürünün toplamından oransal (%50, %30) pay belirlemek riski adil paylaşır; yasak olan yalnız belirli tarla parseli ayırmaktır.',
      'Merğînânî, el-Hidâye, IV, 52–59; Mecelle, md. 1431–1448.',
    ],
    safii: [
      'Hurma ve üzüm bahçelerinde müsâkât caizdir; müstakil müzâraa batıldır (ancak ağaç altındaki tarlada tâbi olarak caizdir).',
      'Şâfiî mezhebine göre müsâkât yalnız Hayber hadisinde zikredilen hurma ve üzüm bağlarında geçerlidir; tek başına ekin ortaklığı (müzâraa) ise ücretin meçhul olması sebebiyle sahih görülmez (fakat ağaçlar arasındaki arazide müsâkâta tâbi olarak caizdir).',
      'Hayber uygulamasının hurma ve bağlara mahsus görülmesi ile Râfi’ b. Hadîc hadisi.',
      'Kıyasa aykırı ruhsat niteliğindeki bu akit yalnız nassın doğrudan kapsadığı alanda uygulanır.',
      'Nevevî, Ravdatü’t-Tâlibîn, V, 146–155.',
    ],
    maliki: [
      'Tüm meyve ağaçlarında müsâkât ve şartlarına uyulunca müzâraa (şirket olarak) caizdir.',
      'Mâlikî mezhebi müsâkâtı zeytin, incir ve bütün meyve ağaçlarına teşmil eder; müzâraayı da tarafların emek ve masraf oranında dengeli katıldığı bir tarım şirketi olarak sahih görür.',
      'Hayber hadisi ve Medine halkının ziraat teamülü.',
      'Tarım ortaklığı sermaye-emek ortaklığı (mudârebe) gibidir; kârın oransal paylaşımı adaletlidir.',
      'Desûkî, Hâşiye, III, 372–377.',
    ],
    hanbeli: [
      'Tüm ağaçlarda müsâkât ve her türlü tarım ürününde müzâraa tamamen caizdir.',
      'Hanbelî mezhebine göre hem müzâraa hem müsâkât tıpkı ticaretteki mudârebe ortaklığı gibi meşru, adil ve sabit akitlerdir; tohumu tarla sahibi de çiftçi de koyabilir.',
      'Hayber hadisindeki "meyve ve ekin" (semer ve zer’) ifadesi ve Hz. Peygamber’in vefatına kadar süren uygulama.',
      'Risk ve kazancın ürün oranıyla paylaşılması, sabit kira altında çiftçinin kuraklıkta ezilmesinden daha adildir.',
      'İbn Kudâme, el-Muğnî, VII, 555–572.',
    ],
    contemporaryNote:
      'Kuraklık ve piyasa dalgalanmalarında çiftçiyi tek başına borç yükü altında bırakmayan hasılat paylaşımlı tarım modelleri, Hanefî (İmâmeyn), Mâlikî ve Hanbelî mezheplerinin müzâraa ve müsâkât içtihadından beslenmektedir.',
    kaideIds: ['kaide-36', 'kaide-17', 'kaide-85'],
  }),
  buildMesele({
    id: 'borclunun-iflasinda-malin-geri-alinmasi',
    code: 'FIK-71',
    title: 'Alıcının İflası Hâlinde Satıcının Bedelini Alamadığı Malı Geri Alma Hakkı',
    arabicTitle: 'حق البائع في استرداد عين ماله عند إفلاس المشتري',
    domain: 'Muamelat',
    summary:
      'Vadeli mal satıp teslim ettikten sonra alıcı iflas ettiğinde, satıcının henüz tüketilmemiş olan malını diğer alacaklılardan önce aynen geri alıp alamayacağı (aynen istirdad).',
    introProse:
      'Ticarî iflas (teflîs) hâlinde müflisin tüm varlıkları alacaklılar arasında alacakları oranında (garâmeten) paylaştırılır. Ancak malını vadeli olarak satmış ve henüz parasını alamamış olan satıcının, malı müflisin deposunda aynen duruyorsa diğer alacaklılardan öncelikli olarak malını geri çekip çekemeyeceği konusunda Ebû Hanîfe ile cumhur arasında önemli bir iflas hukuku farkı vardır.',
    quote: [
      'Kim iflas eden bir adamın yanında kendi malını aynen (değişmemiş hâlde) bulursa, ona diğer alacaklılardan daha fazla hak sahibidir.',
      'Buhârî, İstikrâz, 14; Müslim, Müsâkât, 22',
    ],
    texts: [
      ['Hadis', 'Buhârî, İstikrâz, 14', 'Ebû Hüreyre’den: İflas eden kimsenin yanında kendi malını aynen bulan kişi, ona başkalarından daha layıktır.'],
      ['Hadis', 'Muvatta’, Büyû‘, 87', 'Müflis öldüğünde ise mal sahibi diğer alacaklılarla eşittir (İmam Mâlik ve Hanefîlerin naklettiği rivayet).'],
    ],
    hanefi: [
      'Satıcı malı geri alamaz; mal müflisin mülkiyetine geçtiğinden tüm alacaklılar arasında garâmeten paylaşılır.',
      'Hanefî mezhebine göre alıcı malı kabzettiği anda tam mülkiyet kazanmıştır; dolayısıyla satıcı diğer alacaklılar gibi müflisten sadece alacak oranında pay alır. Buhârî hadisi ise satılan mal değil, emanet (vedîa) veya kiralık mal şeklinde müflisin elinde bulunan mallar olarak tevil edilir.',
      'Satım akdiyle mülkiyetin kesin geçişi ve iflasta tüm alacaklıların eşitliği ilkesi.',
      'Bir alacaklıya diğerlerinin aleyhine imtiyaz tanımak garâmet adaletini zedeler.',
      'Kâsânî, Bedâyiu’s-Sanâyi’, VII, 173; İbn Âbidîn, VI, 145.',
    ],
    safii: [
      'Mal aynen duruyorsa ve bedelinden hiçbir şey ödenmemişse satıcı malını aynen geri alabilir.',
      'Şâfiî mezhebine göre alıcı iflas ettiğinde satıcı, bedelini alamadığı ve müflisin elinde değişmeden duran malını diğer alacaklılardan önce aynen geri alma (fesih ve istirdad) hakkına sahiptir; alıcı ölmüş olsa bile bu hak sürer.',
      'Buhârî ve Müslim’deki sahih Ebû Hüreyre hadisinin açık lafzı.',
      'Bedeli hiç ödenmemiş malın aynen durması hâlinde satıcının hakkı bu mal üzerinde doğrudan devam eder.',
      'Nevevî, Ravdatü’t-Tâlibîn, IV, 180–187.',
    ],
    maliki: [
      'Müflis hayattayken mal aynen duruyorsa satıcı geri alabilir; müflis ölmüşse diğer alacaklılarla eşittir.',
      'Mâlikî mezhebine göre alıcı sağ iken iflas (hacr) kararı verilirse satıcı aynen duran malını geri alabilir; ancak alıcı vefat etmişse artık bütün alacaklılar tereke üzerinde eşit (garâmet) ortak olur.',
      'Buhârî hadisi ile Muvatta’daki ölüm istisnasının birleştirilmesi.',
      'Hayatta olan müfliste rücu imkânı varken, vefatla birlikte tereke bütün borçluların ortak teminatına dönüşür.',
      'Desûkî, Hâşiye, III, 265–269.',
    ],
    hanbeli: [
      'Mal aynen duruyor ve bedelden kısmen de olsa ödeme yapılmamışsa satıcı malını geri alabilir.',
      'Hanbelî mezhebine göre satıcı altı şartla (malın aynen kalması, müflisin hayatta olması, bedelden hiçbir kısmın ödenmemiş olması vb.) malını diğer alacaklılardan önce geri alma hakkına sahiptir.',
      'Buhârî ve Müslim’deki sahih hadis ile sahâbe uygulaması.',
      'Satıcı malın karşılığını hiç tahsil etmeden mağdur edilmekten korunur.',
      'İbn Kudâme, el-Muğnî, VI, 560–570.',
    ],
    contemporaryNote:
      'Modern iflas hukukunda "mülkiyeti saklı tutma kaydı" (retention of title) ve satıcının iflas masasına girmeyen malı geri çekme (istihkak) davaları, cumhurun (Şâfiî, Mâlikî, Hanbelî) bu içtihadıyla paralel bir mantık taşır.',
    kaideIds: ['kaide-19', 'kaide-20', 'kaide-51'],
  }),
];
