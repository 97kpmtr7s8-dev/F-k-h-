import type { FiqhMesele } from '../types/fiqh';
import { buildMesele } from './meseleBuilder';

export const MESELELER_GUNCEL_200: FiqhMesele[] = [
  buildMesele({
    id: 'kripto-paralar-ve-zekat-mukellefiyeti',
    code: 'FIK-167',
    title: 'Kripto Paralar, Blockchain Varlıkları ve Zekât Mükellefiyeti',
    arabicTitle: 'العملات الرقمية المشفرة وحكم تداولها وزكاتها',
    domain: 'Güncel Meseleler',
    summary:
      'Merkeziyetsiz kripto varlıkların İslam hukukunda "mâl-ı mütekavvim" (hukuken değerli mal) ve "semen" (para) sayılıp sayılamayacağı, spekülatif oynaklık/garar sınırı ve zekâta tabi olup olmadığı.',
    introProse:
      'Blokzincir (blockchain) teknolojisi üzerine kurulu kripto varlıklar, herhangi bir merkez bankası güvencesi veya fizikî karşılık taşımadan küresel ölçekte mübadele ve değer saklama aracı hâline gelmiştir. Çağdaş fıkıh kurulları bu varlıkları klasik fıkıhtaki "mâliyet" (mal olma vasfı), "semeniyet" (para hükmü), "garar" (aşırı belirsizlik) ve "veliyyü’l-emrin darphane yetkisi" ilkeleri ışığında tartışmaktadır.',
    quote: [
      'Bir şeyin mal (mâl-ı mütekavvim) sayılabilmesi, insanların ona örfen rağbet etmesine, meşru bir fayda sağlamasına ve tasarrufa elverişli olmasına bağlıdır.',
      'İbn Âbidîn, Reddü’l-Muhtâr, IV, 501 (Örfî Mâliyet İlkesi)',
    ],
    texts: [
      [
        'Ayet',
        'Nisâ Sûresi, 4/29',
        'Ey iman edenler! Mallarınızı aranızda bâtıl yollarla yemeyin; ancak karşılıklı rızaya dayanan ticaret müstesnadır.',
      ],
      [
        'İcmâ / Eser',
        'İmâm Mâlik, el-Müdevvene, III, 90',
        'İnsanlar deriyi aralarında para (sikke) olarak benimseyip tedavüle soksalar, onu altın ve gümüşle vadeli olarak satmayı (sarf hükümleri sebebiyle) mekruh görürdüm.',
      ],
    ],
    hanefi: [
      'Mâliyet örf ve teâmülle sabit olur; ancak aşırı belirsizlik, denetimsizlik ve spekülasyon nedeniyle ihtiyatlı/menfi yaklaşımlar ağırlıktadır.',
      'Hanefî fıkhında "mâl", insanların fıtraten meylettiği ve ihtiyaç anında saklanabilen şeydir; para olma (semeniyet) vasfı ise altın-gümüş dışında tamamen örf ve ıstılaha (fülûs teorisi) dayanır. Bu prensibe göre kripto varlıklar hukuken mal niteliği kazanabilir; ancak Din İşleri Yüksek Kurulu gibi çağdaş Hanefî ağırlıklı kurullar, yüksek spekülasyon, devlet güvencesinden yoksunluk ve kara para riski sebebiyle günümüz şartlarında yatırım aracı olarak kullanımını caiz görmemekte; fiilen elde tutulan ve nisaba ulaşan kripto varlıkların ise ticaret malı/nakit hükmünde %2,5 zekâta tabi olduğunu belirtmektedir.',
      'Örfün oluşturduğu mâliyet, zarar-ı âmm (genel toplumsal zarar) ve aşırı garar doğurduğunda sedd-i zerâi’ ve kamu yararı ilkesiyle sınırlandırılır.',
      'Haram veya mekruh yolla dahi elde edilse ekonomik değer taşıyan ve nisaba ulaşan varlıklarda fakirin hakkı (zekât) saklı tutulur.',
      'İbn Âbidîn, Tenbîhü’r-Rukûd alâ Mesâili’n-Nukûd; Din İşleri Yüksek Kurulu (2017) Kararı.',
    ],
    safii: [
      'Menfaat ve örfî mütekavvimlik kriteri esastır; kamu zararı ve aşırı garar varsa caiz değildir.',
      'Şâfiî fıkhında bir şeyin mal sayılması, şer’an mübah bir menfaate sahip olmasına ve örfen bedel karşılığı alınıp satılmasına bağlıdır. Çağdaş Şâfiî fakihlerinin bir kısmı (özellikle Malezya ve Endonezya fetva kurulları), gerçek bir teknolojik/finansal varlığa dayanan ve regüle edilen dijital varlıkları mâl-ı mütekavvim sayarak spot alım-satımına ve zekâtına cevaz verirken; tamamen karşılıksız, spekülatif ve yasal denetim dışı kripto paraları garar ve kumar şüphesi sebebiyle yasaklamaktadır.',
      'Şâfiî mezhebinde sarf (döviz) hükümleri yalnızca altın ve gümüşle sınırlı görüldüğünden, fülûs ve dijital varlıklar örfî ticaret malı statüsünde de değerlendirilebilmektedir.',
      'Ancak aldatma (tağrîr), belirsizlik (garar) ve kamu otoritesinin yasaklaması işlemleri gayrimeşru kılar.',
      'Nevevî, el-Mecmû’, IX, 249; Endonezya Ulemâ Meclisi (MUI) 2021 Kararı.',
    ],
    maliki: [
      'İmâm Mâlik’in "deri dahi para edinilse para hükmü alır" ilkesine göre semeniyet örfle oluşur; fakat sedd-i zerâi’ ile spekülasyon yasaklanır.',
      'Mâlikî fıkhının meşhur para teorisine göre toplumun genel kabulle değişim aracı kıldığı her varlık semen (para) hükmü kazanır ve sarf (peşin mübadele) kurallarına tabi olur. Bununla birlikte Mâlikî metodolojisindeki sedd-i zerâi’ ve maslahat-ı mürsele prensipleri, devlet otoritesinin (veliyyü’l-emr) para basma yetkisini zedeleyen ve yatırımcıyı aşırı oynaklıkla zarara uğratan spekülatif kripto işlemlerine karşı sıkı kısıtlamalar getirir.',
      'Para sisteminin istikrarı, malın korunması (hıfzu’l-mâl) makâsıdının temel direğidir.',
      'Varlık fiilen meşru bir ödeme veya saklama aracı hâline geldiğinde, üzerinden bir kamerî yıl geçince %2,5 oranında zekâta tabi olur.',
      'Sahnûn, el-Müdevvene, III, 90; İbn Rüşd, Bidâyetü’l-Müctehid, II, 134.',
    ],
    hanbeli: [
      'Eşyada ve akitlerde aslolan ibahadır; ancak garar, kumar ve kamu otoritesi yasağı bulunmaması şarttır.',
      'Hanbelî mezhebi ve İbn Teymiyye’nin para teorisine göre paranın sabit bir tabii maddesi yoktur; insanların örfü neyi ölçü ve mübadele aracı kabul ederse o para olur. Buna dayanarak çağdaş Hanbelî âlimlerinden bazıları regüle edilmiş ve gerçek kullanım değeri (utility/asset-backed) olan blokzincir varlıklarının spot ticaretini caiz görürken, kaldıraçlı (margin/futures) ve aşırı spekülatif meme-coin işlemlerini açık kumar ve garar gerekçesiyle haram sayar.',
      'İbn Teymiyye’nin "dirhem ve dinar bizatihi amaç değil, mübadele ölçüsüdür" tespiti dijital paraların fıkhî tahliline zemin sunar.',
      'Zekât bakımından ticaret veya para maksadıyla elde tutulan dijital varlıklar nisap ve havl şartlarıyla zekâta tabidir.',
      'İbn Teymiyye, Mecmûu’l-Fetâvâ, XIX, 251 & XXIX, 469.',
    ],
    contemporaryNote:
      'Kripto varlıklarda uluslararası fıkıh kurulları henüz tam ittifaka ulaşamamıştır: Spot alım-satım ile yüksek kaldıraçlı/vadeli türev işlemler mutlaka ayrılmakta; merkez bankası dijital paraları (CBDC) ile varlığa dayalı (altın/sukûk destekli) tokenlar ise genel olarak daha olumlu değerlendirilmektedir.',
    kaideIds: ['kaide-19', 'kaide-30', 'kaide-36'],
  }),

  buildMesele({
    id: 'borsa-hisse-senetleri-ve-karma-sirketler',
    code: 'FIK-168',
    title: 'Borsa Hisse Senetleri Alım Satımı ve Karma Faaliyetli Şirket Kriterleri',
    arabicTitle: 'تداول الأسهم في البورصة وضوابط الشركات المختلطة',
    domain: 'Güncel Meseleler',
    summary:
      'Anonim şirket hisselerinin ortaklık payı olarak alınıp satılmasının hükmü ve ana faaliyeti helâl olmakla birlikte kısmen faizli kredi/gelir barındıran karma şirketlere yatırımın fıkhî sınırları.',
    introProse:
      'Modern sermaye piyasalarının temel aracı olan hisse senetleri, klasik fıkıhtaki "şirket-i inân" (sermaye ortaklığı) akdinin kurumsal ve halka açık biçimidir. Ana faaliyeti tamamen helâl olan ve faizli işlem yapmayan şirketlerin hisselerini alıp satmanın caiz olduğu konusunda çağdaş fakihler ittifak etmiştir. Asıl tartışma, ana faaliyeti helâl (örneğin sanayi, teknoloji, gıda) olduğu hâlde modern finans sistemi içinde bir miktar faizli borç veya faiz geliri barındıran "karma (muhtelita) şirketler" etrafında yoğunlaşmaktadır.',
    quote: [
      'Az olan çok olana tâbidir; bununla birlikte arızi haram gelir payı tespit edilip kârdan arındırılarak (tathîr) hayır yollarına sarf edilir.',
      'AAOIFI Şer’î Standart No: 21 (Hisse Senetleri ve Menkul Kıymetler)',
    ],
    texts: [
      [
        'Ayet',
        'Bakara Sûresi, 2/275',
        'Allah alışverişi helâl, faizi ise haram kılmıştır.',
      ],
      [
        'Hadis',
        'Buhârî, Vesâyâ, 2; Müslim, Vasiyet, 5',
        'Üçte bir (sülüs) dahi çoktur. (Fıkıhta azlık–çokluk sınırında istinâs edilen hadis)',
      ],
    ],
    hanefi: [
      'Helâl faaliyetli şirket hisseleri caizdir; karma şirketlerde ihtiyatlı azîmet (uzak durma) ile hâcet/umûm-ı belvâ ruhsatı arasında iki yaklaşım vardır.',
      'Hanefî fıkhındaki "galip olanın hükmü geçerlidir" ve "azlık–çokluk" kuralları, çağdaş katılım endeksi (AAOIFI) standartlarının teorik zeminini oluşturur. Buna göre şirketin faizli borçları ve faizli mevduatı piyasa değerinin %30–33’ünü, arızi haram gelirleri ise toplam gelirin %5’ini aşmıyorsa, haram gelir oranını kârdan çıkarıp tasadduk etmek (arındırma) şartıyla hisse alımı caiz görülür. Buna karşılık bazı klasik eğilimli Hanefî âlimler (İslam Fıkıh Akademisi’nin 1992 kararı) az da olsa faizli işleme ortak olmanın caiz olmadığını savunmuştur.',
      'Hisse senedi, şirketin aktiflerindeki şâyi (müşterek) mülkiyet payını temsil eder; dolayısıyla şirketin işlemleri hissedara nispet edilir.',
      'Hâcet-i âmme ve umûm-ı belvâ kaidesi, tamamen faizsiz borsanın bulunmadığı piyasalarda sıkı eşik değerler ve arındırma şartıyla ruhsat üretir.',
      'İbn Nüceym, el-Eşbâh ve’n-Nezâir, s. 114; Takî Osmânî, Buhûs fî Kadâyâ Fıkhiyye Muâsıra.',
    ],
    safii: [
      'Şirket-i inân kıyaslarıyla helâl hisse ticareti caizdir; açığa satış ve marjinli işlemler haramdır.',
      'Şâfiî fıkhında ortaklıkta sermayenin belirli olması ve haram ticaretin bulunmaması şarttır. Çağdaş Şâfiî fakihleri (örneğin Malezya Sermaye Piyasası Şer’î Danışma Kurulu) helâl sektördeki şirket hisselerinin spot alım-satımını meşru görür; karma şirketlerde belirli finansal tarama oranlarını (%5 haram gelir, %33 borç/nakit sınırı) ve kâr arındırmasını şart koşar. Açığa satış (sahip olunmayan hisseyi satmak) ise "yanında olmayanı satma" yasağı gereği bâtıldır.',
      'Alacakların nakit karşılığı satışı (bey’u’d-deyn) Şâfiîlerde sıkı şartlara bağlı olduğundan, şirketin aktiflerinin en azından önemli bir kısmının aynî mal ve menfaatlerden oluşması aranır.',
      'Hisse senedi üzerinden kısa vadeli kumara dönüşen türev/opsiyon işlemleri garar sebebiyle yasaktır.',
      'Nevevî, Ravzatü’t-Tâlibîn, IV, 281; AAOIFI Standart No: 21.',
    ],
    maliki: [
      'Aynî varlık ağırlıklı helâl şirket hisseleri caizdir; faiz ve kumar şüphesi taşıyan karma yapılarda sedd-i zerâi’ gözetilir.',
      'Mâlikî mezhebindeki "çoğunluğa itibar edilir" ve "tâbi olan hükümde aslî gibi değildir" kaideleri, üretim ve hizmet ağırlıklı anonim şirket hisselerinin alım satımını kolaylaştırır. Şirketin varlıklarının büyük bölümü nakit veya alacaktan ibaretse sarf ve ribâ kuralları devreye girer; aksi hâlde ticaret malı gibi serbestçe alınıp satılır.',
      'Mâlikî fıkhındaki 1/3 (sülüs) ölçüsü, az ile çok arasındaki şer’î sınırın tespitinde (hadis-i Sa’d b. Ebî Vakkâs’a dayanarak) finansal tarama eşiklerinin dayanağı olmuştur.',
      'Ancak ana faaliyeti faizli bankacılık, alkol, kumar veya gayrimeşru medya olan şirketlerin hisseleri ittifakla haramdır.',
      'Karâfî, el-Furûk, II, 178; Şâtıbî, el-Muvâfakât, II, 134.',
    ],
    hanbeli: [
      'Ortaklık ve akit özgürlüğü gereği meşru hisseler caizdir; karma şirketlerde katı (men’) ve ruhsatlı (tarama kriterli) iki görüş mevcuttur.',
      'Hanbelî geleneğine bağlı çağdaş âlimlerden bir kısmı (Daimî Fetva Komisyonu gibi) faizli kredi kullanan karma şirketlerin hisselerini satın almayı harama ortaklık gerekçesiyle tamamen yasaklarken; İbn Menî’ ve el-Râcihî Şer’î Kurulu gibi diğer bir kesim %30–33 eşik ve %5 arındırma şartıyla caiz görmüştür.',
      'Ortaklıkta asıl olan helâl kazançtır; şirket yönetiminin faizli tasarrufuna küçük hissedarın fiilen müdahale edememesi hâcet ve maslahat çerçevesinde değerlendirilir.',
      'Hisse senetlerinin zekâtında ise: Al-sat (ticaret) amaçlı hisseler piyasa değeri üzerinden %2,5; uzun vadeli temettü/yatırım amaçlı hisseler ise şirketin zekâta tabi dönen varlıkları nispetinde zekâta tabi tutulur.',
      'İbn Kudâme, el-Muğnî, VII, 109; İslam Fıkıh Akademisi (1992) Karar No: 63/1/7.',
    ],
    contemporaryNote:
      'Türkiye’de Borsa İstanbul Katılım Endeksi (XKTUM) ve küresel ölçekte Dow Jones Islamic / AAOIFI standartları; faaliyet alanı taraması, %33 faizli borç ve nakit sınırı, %5 uygunsuz gelir tavanı ve temettü arındırması esaslarıyla uygulanmaktadır.',
    kaideIds: ['kaide-21', 'kaide-22', 'kaide-32'],
  }),

  buildMesele({
    id: 'sukuk-ihraci-ve-teminat-yapisi',
    code: 'FIK-169',
    title: 'Sukûk (Kira ve Varlık Sertifikaları) İhracı ve Teminat Yapısı',
    arabicTitle: 'الصكوك الإسلامية وضوابط ضمان رأس المال والربح',
    domain: 'Güncel Meseleler',
    summary:
      'Faizli tahvillere alternatif olarak geliştirilen varlığa dayalı kira sertifikalarının (sukûk) fıkhî mahiyeti, gerçek mülkiyet devri şartı ve ihraççının anapara garantisi vermesinin sınırı.',
    introProse:
      'Klasik İslam ticaret tarihindeki "sakk" (çoğulu sukûk: malî belge/sertifika) kavramından türeyen modern sukûk, yatırımcılara belirli bir varlık, menfaat, hizmet veya proje üzerinde şâyi (hisseli) ortaklık payı sağlayan kıymetli evraktır. Faizli tahvil bir borç senedi iken, sukûk gerçek bir varlığa veya ortaklığa dayanır. Bununla birlikte uygulamada "anapara garantisi" ve "sabit getiri vaadi" gibi yapıların sukûku şeklî bir tahvile dönüştürmemesi için dört mezhebin ortaklık ve icâre kuralları titizlikle işletilmektedir.',
    quote: [
      'Menfaat ve kâr, ancak risk ve tazmin sorumluluğu (damân) üstlenmekle meşru olur.',
      'Mecelle-i Ahkâm-ı Adliyye, Madde 85 (el-Harâcü bi’d-damân)',
    ],
    texts: [
      [
        'Hadis',
        'Ebû Dâvûd, Büyû’, 71; Tirmizî, Büyû’, 53',
        'Bir malın geliri (kârı), onun riskini üstlenmek (tazmin sorumluluğu) karşılığındadır. (el-Harâcü bi’d-damân)',
      ],
      [
        'İcmâ / Eser',
        'Mecelle, Madde 87',
        'Mazarrat menfaat mukâbelesindedir.',
      ],
    ],
    hanefi: [
      'Gerçek varlık mülkiyetine ve risk paylaşımına dayalı icâre/istisnâ’ sukûku caizdir; anapara garantisi verilemez.',
      'Hanefî akit teorisine göre icâre (kira) sukûkunda yatırımcılar kira konusu varlığın gerçek maliki olmalı, esaslı bakım ve helâk riskini üstlenmelidir. Mudârebe ve müşâreke sukûkunda ise işletmecinin (mudârib/vekil) kasıt ve kusuru (teaddî/taksîr) olmaksızın anaparayı veya belirli bir kârı garanti etmesi akdi fâsid kılar.',
      'Emek-sermaye ortaklığında mudârib emîn (güvenilir emanetçi) hükmündedir; emînin tazminle sorumlu tutulması akdin muktezâsına aykırıdır.',
      'Ancak sukûk varlığının vade sonunda piyasa değerinden (nominal değerden değil) geri alınması vaadi, bey’ bi’l-vefâ ve îne tuzağından korunmak şartıyla caiz görülür.',
      'Kâsânî, Bedâyiu’s-Sanâyi’, VI, 86; AAOIFI 2008 Sukûk Kararı.',
    ],
    safii: [
      'Şâyi hisse mülkiyeti ve menfaat devri sahihse caizdir; salt alacak (deyn) temsili sukûkların ikincil piyasada alım-satımı caiz değildir.',
      'Şâfiî mezhebinde bir varlığın şâyi hissesinin satışı ve kiraya verilmesi sahihtir; bu nedenle icâre sukûku ikincil piyasada piyasa değerinden el değiştirebilir. Buna karşılık murâbaha sukûku borç alacaklarını temsil ettiğinden, nakit karşılığı iskontolu satışı (bey’u’d-deyn bi’n-nakd) faiz şüphesi nedeniyle caiz görülmez.',
      'Kira sertifikası sahibinin varlık üzerindeki tasarruf ve tazmin sorumluluğu gerçek (hukukî) olmalıdır; sadece kâğıt üzerindeki şeklî devirler (asset-based) gerçek mülkiyet doğurmaz.',
      'Üçüncü bağımsız bir tarafın (örneğin devlet hazinesinin) gönüllü teberru olarak garanti sunması bazı çağdaş fakihlerce tartışılmışsa da doğrudan ihraççı garantisi reddedilir.',
      'Nevevî, el-Mecmû’, XV, 162; Şirbînî, Muğni’l-Muhtâc, II, 332.',
    ],
    maliki: [
      'Gerçek varlık ve iktisadî fayda üreten sukûk caizdir; bey’ü’l-îne benzeri geri alım yapıları sedd-i zerâi’ gereği yasaktır.',
      'Mâlikî mezhebinde bir varlığı yatırımcılara satıp hemen sabit kira ile geri kiralama ve vade sonunda aynı nominal fiyattan geri alma taahhüdü (sale-and-leaseback with nominal repurchase), özünde faizli krediye dönüşme riski taşıdığı için sıkı sedd-i zerâi’ denetimine tabidir.',
      'Akitlerde itibar şekle değil neticeye (meâlât) göredir; yatırımcı hiçbir mülkiyet riski taşımıyorsa elde ettiği getiri faiz benzeri olur.',
      'Buna karşılık gerçek mülkiyet transferi (asset-backed) ve piyasa değeri üzerinden çıkış sağlandığında Mâlikî icâre ve ortaklık kurallarıyla tam uyumludur.',
      'İbn Rüşd, Bidâyetü’l-Müctehid, II, 224; İslam Fıkıh Akademisi (2009) Karar No: 178.',
    ],
    hanbeli: [
      'Akit özgürlüğü ve şer’î şartlara riayet çerçevesinde varlığa dayalı sukûk caizdir; hîle-i şer’iyye içeren tahvil kopyaları haramdır.',
      'Hanbelî fakihlerinin (özellikle İbn Teymiyye) akitlerde hakiki maksat ilkesine göre sukûk, mutlaka gerçek bir ticaret, üretim veya kira ekonomisine dayanmalıdır. İhraççının mudârebe/vekâlet sukûkunda "hedeflenen kârın aşılması hâlinde fazlasını teşvik primi olarak kendine alması, eksik kalırsa faizsiz borç (karz) vererek tamamlaması" uygulaması, AAOIFI’nin 2008 bildirisiyle açıkça reddedilmiştir.',
      'Garanti edilmiş kâr ile risk üstlenmeyen sermaye, ribânın özünü teşkil eder.',
      'Şeffaf mülkiyet, adil risk dağılımı ve gerçek kira/kâr akışı sağlandığında sukûk, kamu altyapı finansmanı için en meşru araçtır.',
      'İbn Kudâme, el-Muğnî, VII, 145; Takî Osmânî, Sukûk ve Çağdaş Uygulamaları (2007).',
    ],
    contemporaryNote:
      'Türkiye’de Hazine ve katılım bankaları tarafından "Kira Sertifikası" adıyla ihraç edilen sukûkların fıkhî sıhhati, SPK tebliğleri ve TKBB Danışma Kurulu standartlarıyla (özellikle gerçek varlık/menfaat mülkiyeti ve nominal geri alım yasağı) denetlenmektedir.',
    kaideIds: ['kaide-3', 'kaide-85', 'kaide-87'],
  }),

  buildMesele({
    id: 'akilli-sozlesmeler-ve-otomatik-icab-kabul',
    code: 'FIK-170',
    title: 'Akıllı Sözleşmeler (Smart Contracts) ve Otomatik İcâb–Kabulün Sıhhati',
    arabicTitle: 'العقود الذكية وأثر التنفيذ التلقائي في الإيجاب والقبول',
    domain: 'Güncel Meseleler',
    summary:
      'Blokzincir üzerinde belirli şartlar gerçekleştiğinde insan müdahalesi olmadan kendiliğinden icra edilen yazılım protokollerinin (smart contracts) irade beyanı, meclis birliği ve fesih hakkı bakımından fıkhî geçerliliği.',
    introProse:
      'Akıllı sözleşmeler, tarafların üzerinde anlaştığı koşulların blokzincir ağına kodlanarak şart gerçekleştiğinde otomatik olarak ödemeyi veya hak devrini icra eden dijital protokollerdir. Klasik fıkıhtaki "irade beyanı (sîga)", "teâtî (fiilî alışveriş)", "kitâbet (yazışma ile akit)" ve "ayıp/fesih muhayyerliği" kavramları, geri döndürülemez (immutable) biçimde çalışan bu yeni sözleşme türünü değerlendirmede temel çerçeveyi sunar.',
    quote: [
      'Yazışma (kitâbet), karşılıklı sözlü hitap gibidir; irade beyanında asıl olan rızanın açıkça tezahür etmesidir.',
      'Mecelle-i Ahkâm-ı Adliyye, Madde 69',
    ],
    texts: [
      [
        'Ayet',
        'Mâide Sûresi, 5/1',
        'Ey iman edenler! Akitlerinizi (verdiğiniz söz ve sözleşmeleri) eksiksiz yerine getirin.',
      ],
      [
        'İcmâ / Eser',
        'Mecelle, Madde 3 & 175',
        'Ukûdda itibar makâsıd ve meânîyedir. Bey’in rükn-i aslîsi rıza olduğundan tarafeynin rızasını iş’âr eden her türlü teâtî ile dahi bey’ mün’akit olur.',
      ],
    ],
    hanefi: [
      'Kodlanmış irade beyanı ve otomatik icra, "kitâbet" ve "teâtî" hükümlerine kıyasla sahih akit kurar; ancak hata/ayıp hâlinde telafi mekanizması şarttır.',
      'Hanefî mezhebine göre sözleşme mutlaka sözlü lafızla kurulmak zorunda değildir; yazışma (kitâbet) ve karşılıklı fiilî teslim (teâtî) ile de rıza sabit olur. Bir tarafın akıllı sözleşmeyi blokzincire yüklemesi "icâb", diğer tarafın dijital imzayla tetiklemesi ise "kabul" ve "hükmî meclis birliği" sayılır. Ancak yazılım hatası, hile (tağrîr) veya malda gizli ayıp çıktığında şer’î fesih ve iade hakkını tamamen imkânsız kılan geri döndürülemez kodlar hukukî kusur taşır.',
      'İcâb ve kabulde esas olan, tarafların rızasını şüpheye yer bırakmayacak biçimde ortaya koymasıdır.',
      'Şarta bağlı icra, özellikle ödeme ve teslimin eşzamanlı sağlanması açısından garar ve vefasızlık riskini azaltır.',
      'Kâsânî, Bedâyiu’s-Sanâyi’, V, 134–138; Mecelle, md. 69 & 175.',
    ],
    safii: [
      'Sîga (açık irade beyanı) hassasiyeti sebebiyle tarafların dijital onayı açık metin/anlaşma ile desteklenmeli ve ayıp/garar riski giderilmelidir.',
      'Şâfiî mezhebinin klasik görüşü sözlü sîgaya büyük önem verse de Nevevî ve müteahhirûn âlimler örfen rızayı gösteren teâtî ve yazılı/elektronik onayları (kitâbet) geçerli saymıştır. Bununla birlikte Şâfiî fıkhında "akdin meclis muhayyerliği (hıyârü’l-meclis)" ve "şarta bağlı satış (ta’lîk)" kısıtlamaları olduğundan, akıllı sözleşmenin "şarta bağlı icra (tenfiz)" mı yoksa "şarta bağlı mülkiyet doğumu" mu olduğu titizlikle ayrılmalıdır.',
      'Mevcut bir sözleşmenin ifasını (ödemeyi veya teslimi) şarta bağlamak caizdir; ancak henüz kurulmamış bir satışı belirsiz geleceğe bağlamak garar doğurur.',
      'Yazılım kodunu anlamayan sıradan kullanıcının rızasının tam olması için anlaşılır doğal dilde sözleşme özeti sunulması gerekir.',
      'Nevevî, el-Mecmû’, IX, 162–167; İslam Fıkıh Akademisi (1990) Karar No: 52/3/6 (Modern İletişim Araçlarıyla Akit).',
    ],
    maliki: [
      'Rızayı gösteren her örfî vasıta ve dijital kodla akit geçerlidir; yeter ki belirsizlik (garar) ve haram unsur bulunmasın.',
      'Mâlikî mezhebi, akitlerin kuruluşunda en esnek ekollerden biridir: Örfen alım-satım veya hizmet anlaşması ifade eden her fiil, işaret veya dijital protokol geçerli bir akit doğurur. Ayrıca Mâlikîlerde şarta bağlı taahhütler ve teminat mekanizmaları geniştir; ancak kodun yanlış veri akışına (oracle hatası) dayanarak haksız kesinti yapması hâlinde yargısal düzeltme (tazmin) yolu açık bırakılmalıdır.',
      'Akıllı sözleşmenin otomatik emanet (escrow) işlevi görmesi, tarafların birbirini aldatmasını önlediği için maslahata uygundur.',
      'İnsanî iradeyi ve adalet denetimini tamamen devre dışı bırakan katı algoritmik sonuçlar, zarar hâlinde şer’î hakemliğe tabi olmalıdır.',
      'Desûkî, Hâşiye, III, 3; Hattâb, Mevâhibü’l-Celîl, IV, 228.',
    ],
    hanbeli: [
      'Akitlerde ve şartlarda aslolan sıhhat ve serbestîdir; dijital icra protokolü şer’î yasak içermedikçe geçerlidir.',
      'Hanbelî mezhebi hem teâtîyi hem de tarafların menfaatine uygun sözleşme şartlarını en geniş biçimde kabul eder. İbn Teymiyye’nin "şeriatta akitler için belirli kalıplar değil, insanların örfünde rızayı gösteren her vasıta geçerlidir" kaidesi, akıllı sözleşmelerin doğrudan meşruiyet zeminidir.',
      'Ancak akıllı sözleşme içine faizli borç, kumar (bahis), açığa satış veya aşırı garar içeren DeFi protokolleri yerleştirildiğinde, kodun şeffaf ve otomatik olması işlemi helâl kılmaz.',
      'Hata, siber saldırı veya mücbir sebep (âfet-i semâviyye) hâlinde tarafların adaletle zararı telafi yükümlülüğü devam eder.',
      'İbn Teymiyye, Mecmûu’l-Fetâvâ, XXIX, 15–20; İbn Kudâme, el-Muğnî, VI, 8.',
    ],
    contemporaryNote:
      'İslamî fintech ve tedarik zinciri finansmanında akıllı sözleşmeler; murâbaha mal teslim teyidinin otomatikleştirilmesi, zekât/vakıf dağıtımında şeffaflık ve tekâfül tazminatlarının hızlandırılması için güçlü bir araç olarak geliştirilmektedir.',
    kaideIds: ['kaide-3', 'kaide-36', 'kaide-69'],
  }),

  buildMesele({
    id: 'genetik-muhendislik-crispr-ve-fitrat-siniri',
    code: 'FIK-171',
    title: 'Genetik Mühendislik, CRISPR Gen Düzenleme ve Fıtrat Sınırı',
    arabicTitle: 'الهندسة الوراثية وتعديل الجينات وضوابط تغيير خلق الله',
    domain: 'Güncel Meseleler',
    summary:
      'Kalıtsal hastalıkların tedavisi amacıyla yapılan gen düzenleme (CRISPR/gen terapisi) ile insan fıtratını ve soyunu değiştirmeye yönelik genetik müdahaleler arasındaki fıkhî ayrım.',
    introProse:
      'CRISPR-Cas9 gibi hassas gen düzenleme teknolojileri, talasemi, kistik fibrozis veya orak hücreli anemi gibi ağır kalıtsal hastalıkları hücresel düzeyde tedavi etme imkânı sunarken; aynı zamanda "tasarım bebek", insan klonlama ve üreme hücrelerinde kalıcı genetik değişiklik gibi ciddi ahlâkî ve hukukî riskleri beraberinde getirmektedir. İslam biyoetiği bu alanı "tedavi ve zararın giderilmesi" ile "Allah’ın yaratışını (fıtratı) bozma yasağı" arasındaki ince çizgide konumlandırır.',
    quote: [
      'Tedavi ve hastalığı giderme amaçlı müdahale fıtratı değiştirmek değil, bozulan fıtratı aslî sağlığına iade etmektir.',
      'İslam Fıkıh Akademisi (Mekke) Genetik Mühendisliği Kararı',
    ],
    texts: [
      [
        'Ayet',
        'Nisâ Sûresi, 4/119',
        '(Şeytan dedi ki:) Onlara mutlaka emredeceğim de Allah’ın yarattığını değiştirecekler.',
      ],
      [
        'Hadis',
        'Ebû Dâvûd, Tıb, 1; Tirmizî, Tıb, 2',
        'Ey Allah’ın kulları, tedavi olun! Zira Allah, yaşlılık (ve ölüm) hariç şifasını yaratmadığı hiçbir hastalık yaratmamıştır.',
      ],
    ],
    hanefi: [
      'Kalıtsal hastalıkların somatik (vücut hücresi) tedavisi caizdir; insan klonlama ve keyfî özellik tasarımı kesinlikle haramdır.',
      'Hanefî fıkhındaki "zarar izâle olunur" ve "hâcet zaruret menzilesine iner" ilkeleri uyarınca, kişideki mevcut ve ağır bir genetik hastalığı gidermek için sadece o bireyi etkileyen somatik gen terapisi, daha büyük bir zarara yol açmaması ve bilimsel güvenliğin ispatlanması şartıyla meşru bir tedavi sayılır. Buna karşılık nesep karışıklığına ve insan onurunun zedelenmesine yol açan insan klonlama ile üreme hücrelerine (germline) yönelik deneysel müdahaleler haramdır.',
      'Tedavi maksatlı tıbbî müdahale, Nisâ 4/119’daki "yaratılışı bozma" yasağının değil, canı koruma (hıfzu’n-nefs) makâsıdının kapsamındadır.',
      'Ancak estetik veya üstün fiziksel/zihinsel vasıf (enhancement) kazandırma amaçlı genetik tasarım, fıtrata müdahale ve toplumsal eşitsizlik doğurur.',
      'Mecelle, md. 20 & 29; Din İşleri Yüksek Kurulu Biyoetik Değerlendirmeleri.',
    ],
    safii: [
      'Canı ve nesli koruma çerçevesinde tedavi amaçlı gen düzenleme caiz, fıtratı değiştirme ve nesep bozma haramdır.',
      'Şâfiî fıkhında tedavi (tedâvî) ağır hastalıklarda mendup veya vacip derecesine çıkabilir; ancak kullanılan yöntemden doğacak zararın mevcut hastalıktan büyük olmaması (def’-i mefâsid) şarttır. Hastalık teşhisi (PGD – preimplantasyon genetik tanı) evli çiftin kendi yumurta ve spermi arasında kalıtsal hastalığı önlemek amacıyla yapılırsa caiz görülür; fakat cinsiyet seçimi veya keyfî gen mühendisliği reddedilir.',
      'Neslin korunması (hıfzu’n-nesl) zarûriyyât-ı hamseden biridir; gelecek kuşaklara belirsiz mutasyonlar aktarabilecek üreme hattı değişiklikleri ağır mefsedet taşır.',
      'İnsan bedeni şahsın mutlak mülkü değil, Allah’ın emanetidir.',
      'İzz b. Abdüsselâm, Kavâidü’l-Ahkâm, I, 95; İslam Fıkıh Akademisi (Cidde, 1997) Karar No: 100/2/10.',
    ],
    maliki: [
      'Maslahat-ı zarûriyye (tedavi) kapsamında somatik gen terapisi caiz; sedd-i zerâi’ gereği üreme hücresi manipülasyonu yasaktır.',
      'Mâlikî usûlündeki sedd-i zerâi’ (kötülüğe giden kapıları kapatma) ve meâlât (sonuçları gözetme) ilkeleri genetik teknolojilerde belirleyicidir. Ağır genetik hastalıkların tedavisi zaruri maslahattır; fakat insanın genetik kodunun ticarîleştirilmesi, öjenik seçilim ve insan klonlaması telafisi imkânsız sosyal ve biyolojik yıkımlara kapı açacağı için kesinlikle engellenmelidir.',
      'Bitki ve hayvanlarda verimliliği artıran genetik çalışmalar ise insan sağlığına, çevre dengesine ve helâl gıda sınırlarına (haram gen nakli olmamasına) riayet etmek şartıyla değerlendirilebilir.',
      'Bilinmeyen uzun vadeli risklerde "def’-i mefâsid celb-i menâfi’den evlâdır" kuralı işletilir.',
      'Şâtıbî, el-Muvâfakât, II, 17–22; İslamî Tıp Bilimleri Örgütü (IOMS) Kararları.',
    ],
    hanbeli: [
      'Fıtratı koruyan tıbbî tedavi caiz; yaratılışı değiştirme, nesep karıştırma ve insan haysiyetini ihlal haramdır.',
      'Hanbelî mezhebine göre hastalığı gidermek amacıyla bedene yapılan müdahale (tıpkı doğuştan gelen anomali ve kusurların düzeltilmesi gibi) şer’an meşrudur. Ancak sağlam fıtratı değiştirmek, embriyoları ticari deney nesnesine dönüştürmek veya insan klonlamak kesin nasslar ve insan kerâmeti (İsrâ 17/70) gereği haramdır.',
      'Evlilik dışı üçüncü kişilere ait genetik materyal (mitokondriyal donasyon vb.) kullanımı nesep karışıklığı doğurduğundan caiz görülmez.',
      'Genetik tarama ve veri mahremiyeti, kişilerin damgalanmaması (sigorta/istihdam ayrımcılığı) için hukuken güvence altına alınmalıdır.',
      'İbn Kudâme, el-Muğnî, I, 134; İslam Fıkıh Akademisi (Mekke, 1998) 15. Dönem Kararı.',
    ],
    contemporaryNote:
      'Çağdaş İslam biyoetik kurulları, "somatik (tedavi amaçlı, kalıtsal olmayan) gen terapisi" ile "germline (gelecek nesillere geçen) gen düzenleme ve insan klonlama" arasında net bir kırmızı çizgi çizerek, yalnızca kanıtlanmış ve güvenli tıbbî tedavilere onay vermektedir.',
    kaideIds: ['kaide-20', 'kaide-22', 'kaide-30'],
  }),

  buildMesele({
    id: 'estetik-ve-rekonstruktif-cerrahi',
    code: 'FIK-172',
    title: 'Estetik ve Rekonstrüktif Cerrahinin Fıkhî Sınırları',
    arabicTitle: 'الجراحة التجميلية والترميمية وضوابطها الشرعية',
    domain: 'Güncel Meseleler',
    summary:
      'Doğuştan gelen veya kaza/hastalık sonucu oluşan şekil bozukluklarını gideren rekonstrüktif (onarıcı) cerrahi ile yalnızca güzelleşme ve yaşlanmayı gizleme amaçlı kozmetik cerrahinin hükmü.',
    introProse:
      'Tıp teknolojisinin gelişmesiyle estetik cerrahi müdahaleler son derece yaygınlaşmıştır. İslam hukukunda beden dokunulmazlığı ve "Allah’ın yaratışını değiştirme yasağı" (Nisâ 4/119) temel ilke olmakla birlikte, fıkıh literatürü çok erken dönemlerden itibaren "kusuru/ezayı giderme" (izâletü’l-ayb) ile "keyfî güzelleştirme ve aldatma" (tahsin-i zâid / tedlîs) arasında açık bir ayrım yapmıştır.',
    quote: [
      'Arfece b. Es’ad’ın savaşta burnu kopunca gümüşten burun taktı; koku yapınca Hz. Peygamber (s.a.v.) ona altından burun edinmesini emretti.',
      'Ebû Dâvûd, Hâtem, 7; Tirmizî, Libâs, 31',
    ],
    texts: [
      [
        'Hadis',
        'Buhârî, Libâs, 83; Müslim, Libâs, 120',
        'Güzellik maksadıyla Allah’ın yarattığını değiştirerek dövme yapan ve yaptıran, kaş incelten ve dişlerini seyrelten kimseler kınanmıştır.',
      ],
      [
        'Hadis',
        'Ebû Dâvûd, Hâtem, 7',
        'Resûlullah (s.a.v.), savaşta burnunu kaybeden sahâbî Arfece’ye altından protez burun taktırmasına izin vermiştir.',
      ],
    ],
    hanefi: [
      'Doğuştan gelen veya sonradan oluşan belirgin kusur ve psikolojik/fiziksel zararı gideren onarıcı cerrahi caiz; keyfî güzelleştirme haramdır.',
      'Hanefî fıkhına göre yarık dudak, yanık izi, kaza sonrası şekil bozukluğu, solunumu engelleyen burun eğriliği veya toplumda ciddi alay ve psikolojik ızdırap doğuran anormal uzuv fazlalıklarının düzeltilmesi tedavi kapsamında caizdir. Buna karşılık normal ve sağlıklı bir organın sırf moda, özentilik veya genç görünme amacıyla bıçak altına yatırılarak kalıcı biçimde değiştirilmesi caiz değildir.',
      'Hadiste yer alan "güzelleşmek için yaratılışı değiştirenler" (el-mütefellicât li’l-hüsn) kaydı, yasağın illeti olarak "hâcet ve kusur olmadan keyfî değişikliği" gösterir.',
      'Organın aslî işlevini veya normal insanî görünümünü iade etmek ise yaratılışı bozmak değil, zararı gidermektir.',
      'İbn Âbidîn, Reddü’l-Muhtâr, VI, 373; el-Fetâva’l-Hindiyye, V, 360.',
    ],
    safii: [
      'İşlevsel veya normalin dışındaki belirgin kusuru gidermek caizdir; salt güzelleştirme amaçlı kalıcı müdahale haramdır.',
      'Şâfiî mezhebinde Arfece hadisi kıyas alınarak, kaza, hastalık veya doğuştan kaynaklanan anormal şekil bozukluklarının (altıncı parmak, tavşan dudak, yanık skarı, kanser sonrası meme rekonstrüksiyonu gibi) ameliyatla düzeltilmesi meşrudur. Ancak sağlıklı ve normal sınırlardaki organların yalnızca estetik beğeni için kesilip değiştirilmesi haram kabul edilir.',
      'Beden üzerinde cerrahi yaralama ancak şer’î bir tedavi veya gerçek bir zarar giderme (hâcet) gerekçesiyle mübah olur.',
      'Geçici ve sağlığa zararsız dış bakım (örneğin tedavi amaçlı cilt bakımı) ile kalıcı doku/kemik değişikliği birbirinden ayrılır.',
      'Nevevî, Şerhu Sahîhi Müslim, XIV, 106–107; Şirbînî, Muğni’l-Muhtâc, I, 191.',
    ],
    maliki: [
      'Kusuru giderme ve psikolojik zararı kaldırma amaçlı rekonstrüktif cerrahi caiz; aldatma (tedlîs) ve keyfî değişiklik yasaktır.',
      'Mâlikî fıkhında "zarar izâle olunur" ilkesi sadece fiziksel ağrıyı değil, normalin dışındaki ağır şekil bozukluğunun doğurduğu ciddi manevi/sosyal zararı da kapsar. Buna karşılık yaşlanmayı gizleyerek evlilik veya sosyal ilişkilerde aldatmaya (tedlîs) yol açan yahut sağlıklı bedeni riske atan kozmetik ameliyatlar sedd-i zerâi’ ve fıtratın korunması gereği haram görülür.',
      'İmâm Taberî ve İbnü’l-Arabî’nin yorumuna göre, kadının veya erkeğin doğal yapısında olmayan ağır bir çirkinlik ve kusuru gidermek, yaratılışı değiştirme yasağının dışındadır.',
      'Gereksiz anestezi ve cerrahi komplikasyon riski, insanın kendi canını tehlikeye atmaması (Bakara 2/195) emrine aykırıdır.',
      'İbnü’l-Arabî, Ahkâmü’l-Kur’ân, I, 496; Karâfî, ez-Zahîra, XIII, 224.',
    ],
    hanbeli: [
      'Tıbbî zorunluluk ve belirgin kusur onarımı caiz; sırf güzellik amaçlı kalıcı ameliyat ve gereksiz botoks/dolgu haramdır.',
      'Hanbelî mezhebine göre doğuştan gelen deformasyonların, yanık ve travma izlerinin düzeltilmesi veya işlev kaybının giderilmesi Arfece hadisinin açık delâletiyle caizdir. Ancak sağlıklı bir uzvun sırf estetik standartlara uydurulmak için kalıcı değiştirilmesi ve zararlı kimyasal enjeksiyonlarla fıtrata müdahale edilmesi yasaktır.',
      'Tıbbî müdahalede hekimin uzmanlığı, hastanın aydınlatılmış rızası ve müdahalenin faydasının riskinden baskın olması şarttır.',
      'Evlilikte eşler arasında meşru süslenme, kalıcı cerrahi değişiklik değil fıtrata uygun geçici bakım yollarıyla gerçekleşir.',
      'İbn Kudâme, el-Muğnî, I, 134 & III, 44; İslam Fıkıh Akademisi (2007) Karar No: 173 (Estetik Cerrahi).',
    ],
    contemporaryNote:
      'İslam İşbirliği Teşkilatı İslam Fıkıh Akademisi (2007, Karar No: 173) rekonstrüktif/onarıcı cerrahiyi (kaza, yanık, doğumsal anomali, mastektomi sonrası onarım) caiz, salt güzelleşme ve yaşlılığı gizleme amaçlı estetik operasyonları ise haram olarak kayıt altına almıştır.',
    kaideIds: ['kaide-19', 'kaide-20', 'kaide-22'],
  }),

  buildMesele({
    id: 'otanazi-tedaviyi-red-ve-palyatif-bakim',
    code: 'FIK-173',
    title: 'Ötanazi, Tedaviyi Reddetme Hakkı ve Palyatif Bakım Sınırları',
    arabicTitle: 'القتل الرحيم وإيقاف أجهزة الإنعاش وحكم التداوي',
    domain: 'Güncel Meseleler',
    summary:
      'Ölümcül hastanın hayatına kasten son vermenin (aktif ötanazi) haramlığı ile beyin ölümü gerçekleşmiş veya tıbben ümitsiz hastada yaşam destek cihazlarının kapatılması ve tedaviyi reddetme hakkı arasındaki ince fıkhî fark.',
    introProse:
      'Modern yoğun bakım üniteleri ve yaşam destek cihazları, geçmişte kısa sürede ölümle sonuçlanan hastaların kalp ve solunum fonksiyonlarını aylarca sürdürebilmektedir. Bu tablo, aktif ötanazi (merhamet öldürmesi), pasif ötanazi (temel bakımın kesilmesi), beyin ölümü tespiti sonrası mekanik ventilatörün kapatılması ve bilinci yerinde hastanın ağır tıbbî tedaviyi reddetme hakkı gibi son derece hassas biyoetik soruları gündeme getirmiştir.',
    quote: [
      'İnsan hayatı kendi şahsî mülkiyeti değil, Allah’ın emanetidir; ancak faydası kesinleşmemiş ağır tıbbî müdahaleleri sürdürmemek ötanazi değildir.',
      'İslam Fıkıh Akademisi (1986) Yaşam Destek Cihazları Kararı',
    ],
    texts: [
      [
        'Ayet',
        'Nisâ Sûresi, 4/29',
        'Kendinizi öldürmeyin. Şüphesiz Allah size karşı çok merhametlidir.',
      ],
      [
        'Ayet',
        'İsrâ Sûresi, 17/33',
        'Haklı bir sebep olmadıkça Allah’ın haram kıldığı cana kıymayın.',
      ],
    ],
    hanefi: [
      'Aktif ötanazi kesinlikle haramdır (kasten öldürme/intihar); ancak beyin ölümü kesinleştiğinde yaşam destek cihazı kapatılabilir, hasta ağrılı ve faydasız tedaviyi reddedebilir.',
      'Hanefî mezhebinde tedavi (tedâvî) kesin kurtuluş umulan durumlarda vacip, faydası zannî olan ağır hastalıklarda ise mübah veya menduptur. Dolayısıyla hastaya öldürücü ilaç vermek (aktif ötanazi) yahut su ve gıda gibi temel yaşam bakımını kesmek kesinlikle haramdır. Buna karşılık üç uzman hekimin raporuyla geri dönüşsüz beyin ölümü kesinleşmiş hastanın sadece makineyle çalışan kalp-solunum desteğinin sonlandırılması öldürme değil, tabii ölüm sürecine müdahaleyi bırakmaktır.',
      'Hükmî ölüm (beyin fonksiyonlarının tamamen ve geri dönüşsüz durması) sabit olduğunda cihaz sadece yapay dolaşım sağlamaktadır.',
      'Palyatif bakım ve ağrı kesici (morfin vb.) kullanımı, hastayı öldürme kastı taşımadan acıyı dindirme amaçlı olduğu sürece caizdir.',
      'İbn Âbidîn, Reddü’l-Muhtâr, VI, 389; Din İşleri Yüksek Kurulu (2006) Ötanazi ve Beyin Ölümü Kararı.',
    ],
    safii: [
      'Aktif ötanazi mutlak haramdır; tedaviyi terk etmek Şâfiî’de kural olarak caiz olduğundan, faydasız yoğun bakım ısrarı zorunlu değildir.',
      'Şâfiî mezhebinde (özellikle Nevevî’nin kaydettiği meşhur görüşe göre) tedavinin kendisi kural olarak müstehap olup kesin sonuç vermeyen durumlarda terk edilmesi caizdir. Bu nedenle aktif ötanazi haram olmakla birlikte, tıbben iyileşme ümidi kalmayan son dönem hastasının ağır yan etkili kemoterapi veya suni solunum cihazına bağlanmayı reddetmesi (DNR) caiz görülebilir; ancak beslenme, sıvı ve ağrı palyasyonu kesilmez.',
      'Kasten hayatı sonlandırmak ile hastalığın tabii seyrine bırakmak arasında fiil ve kast açısından esaslı bir fark vardır.',
      'Canın korunması (hıfzu’n-nefs) emri, insan onurunu zedeleyen faydasız tıbbî eziyeti (tıbbî beyhudelik) zorunlu kılmaz.',
      'Nevevî, el-Mecmû’, V, 108; İslam Fıkıh Akademisi (Amman, 1986) Karar No: 17/5/3.',
    ],
    maliki: [
      'Aktif ve temel bakımı kesen pasif ötanazi haramdır; faydasız tıbbî cihazların kapatılması ise uzman hekim kurulu kararıyla caizdir.',
      'Mâlikî fıkhında tedavi kural olarak mübah/mendup kabul edilir; ancak kesin şifa vereceği bilinen müdahale (kanama durdurma gibi) vaciptir. İyileşme imkânı tamamen tükenmiş ve beyin sapı fonksiyonları geri dönülmez biçimde durmuş hastada cihazların kapatılması, ailenin ve kamu kaynaklarının da maslahatı gözetilerek caiz sayılır.',
      'Ağrıyı dindirmek için yapılan palyatif bakım şer’î rahmet ilkesinin gereğidir; zira "zarar izâle olunur".',
      'Hastanın ölümü temenni ederek ilaçla hayatına son verilmesini istemesi geçersiz bir rızadır; çünkü can üzerindeki hak Allah’a aittir.',
      'Karâfî, ez-Zahîra, XIII, 229; İbn Ferhûn, Tebsıratü’l-Hükkâm.',
    ],
    hanbeli: [
      'Aktif ötanazi büyük günahtır; beyin ölümü sonrası cihaz kapatma caiz, temel beslenme ve bakımın kesilmesi haramdır.',
      'Hanbelî mezhebi de tedavinin kural olarak mübah/müstehap (kesin kurtarıcıysa vacip) olduğu kanaatindedir. Bu çerçevede aktif ötanazi kat’î olarak haram kılınırken, tıbben geri dönüşü olmayan beyin ölümü vakalarında mekanik destek ünitesinin sonlandırılması İslam Fıkıh Akademisi kararları doğrultusunda caiz kabul edilir.',
      'Ölüm anındaki acıların hafifletilmesi (palyatif tıp) teşvik edilir; ancak kasıtlı aşırı dozla ölümü hızlandırmak katil hükmündedir.',
      'Vasiyet veya hasta onamı, haram olan bir fiili (canına kıymayı) meşru hâle getiremez.',
      'İbn Kudâme, el-Muğnî, III, 376; İslam Fıkıh Akademisi (Cidde, 1992) Karar No: 67/5/7.',
    ],
    contemporaryNote:
      'Uluslararası İslam Fıkıh Akademisi, beyin ölümünü (üç bağımsız uzman hekim onayıyla) şer’î ölüm ölçütü kabul ederek cihazların kapatılmasına izin vermiş; aktif ötanaziyi ise kesin bir dille haram ilan etmiştir.',
    kaideIds: ['kaide-19', 'kaide-20', 'kaide-29'],
  }),

  buildMesele({
    id: 'asilar-biyoteknolojik-ilaclar-ve-istihale',
    code: 'FIK-174',
    title: 'Aşılar, Biyoteknolojik İlaçlar ve İstihâle İlkesinin Uygulanması',
    arabicTitle: 'اللقاحات والأدوية الحيوية وتطبيق قاعدة الاستحالة',
    domain: 'Güncel Meseleler',
    summary:
      'Koruyucu aşıların ve biyoteknolojik ilaçların yapımında kullanılan katkı maddelerinin kimyasal dönüşüm (istihâle), istihlâk (eriyip yok olma) ve zaruret ilkeleri açısından fıkhî hükmü.',
    introProse:
      'Modern koruyucu hekimlikte aşılar ve biyoteknolojik ilaçlar (insülin, jelatin bazlı kapsüller, monoklonal antikorlar), bulaşıcı salgınları ve kronik hastalıkları önlemede hayati rol oynar. Bu ürünlerin üretim aşamalarında bazen domuz kaynaklı enzimler, jelatin veya alkol çözücüleri kullanılabilmektedir. Fıkıh âlimleri bu meseleyi klasik fıkıhtaki "istihâle" (bir maddenin kimyasal yapısının tamamen başka bir maddeye dönüşmesi), "istihlâk" (eser miktarda eriyip vasıflarını kaybetmesi) ve "zaruret/hâcet" kaideleri çerçevesinde çözüme kavuşturmaktadır.',
    quote: [
      'Necis bir madde kimyasal değişimle (istihâle) hakikatini ve bütün vasıflarını kaybedip yeni bir maddeye dönüştüğünde artık eski hükmü kalkar ve temiz sayılır.',
      'İbn Âbidîn, Reddü’l-Muhtâr, I, 316',
    ],
    texts: [
      [
        'Ayet',
        'Bakara Sûresi, 2/173',
        'Kim çaresiz kalırsa, başkasının hakkına saldırmamak ve haddi aşmamak şartıyla ona bir günah yoktur.',
      ],
      [
        'Hadis',
        'Buhârî, Tıb, 43; Müslim, Selâm, 98',
        'Bir yerde veba (salgın) çıktığını işittiğinizde oraya girmeyin; bulunduğunuz yerde çıkarsa oradan çıkmayın.',
      ],
    ],
    hanefi: [
      'İmâm Muhammed ve müteahhirûn Hanefîlerin fetvasına göre tam kimyasal dönüşüm (istihâle) maddeyi temizler; ayrıca koruyucu aşılar ve helâl alternatifi olmayan ilaçlar zaruret/hâcetle caizdir.',
      'Hanefî mezhebinde tuz gölüne düşüp tuza dönüşen hayvan veya sirkeye dönüşen şarap örneğinde olduğu gibi, istihâle (tam moleküler dönüşüm) necisliği ortadan kaldırır. Aşı ve biyoteknolojik ilaçlarda da helâl alternatif varsa o tercih edilir; yoksa salgın ve ölümcül hastalıktan korunma "umûmî zaruret ve hâcet" derecesinde olduğundan (koruyucu hekimlik tedavi hükmündedir) kullanılması caiz, hatta ağır salgınlarda kamu sağlığı açısından gerekli görülür.',
      'İlaç üretiminde çözücü olarak kullanılıp nihai üründe eser miktarda kalan veya tamamen buharlaşan maddeler "istihlâk" ilkesi gereği hükmünü kaybeder.',
      'Bulaşıcı hastalığa karşı aşılama, canın korunması (hıfzu’n-nefs) ve zararın def’i (kaide-20) ilkelerinin doğrudan tatbikidir.',
      'İbn Âbidîn, Reddü’l-Muhtâr, I, 316 & VI, 389; Din İşleri Yüksek Kurulu Aşı ve İlaç Fetvaları.',
    ],
    safii: [
      'İstihâleyi dar yorumlar (yalnızca şarap–sirke ve tabaklama); ancak helâl alternatifi bulunmayan aşı ve ilaçları zaruret prensibiyle caiz görür.',
      'Şâfiî mezhebinin klasik görüşü, istihâle ile temizlenmeyi sadece nassla sabit birkaç örnekle sınırlandırır. Bununla birlikte Şâfiî fıkhında hayatı veya uzvu kurtaracak başka temiz bir ilaç bulunmadığında, uzman ve güvenilir hekimin tavsiyesiyle necis/haram içerikli ilacın (saf şarap hariç) kullanılması zaruret kapsamında caizdir. Aşılar ise cana yönelen ağır salgın tehdidini önlediğinden bu ruhsatın içine girer.',
      'Temiz ve helâl biyoteknolojik alternatif üretilebiliyorsa (örneğin rekombinant DNA ile üretilen insan insülini veya helâl sığır jelatini) ona öncelik verilmesi zorunludur.',
      'Kamu sağlığını korumak için devletin salgın dönemlerinde koruyucu tedbirler alması maslahat-ı âmme gereğidir.',
      'Nevevî, el-Mecmû’, IX, 50–55; Şirbînî, Muğni’l-Muhtâc, IV, 307.',
    ],
    maliki: [
      'İstihâle (özellikle yanma, tuzlaşma ve tam kimyasal başkalaşım) temizleyici kabul edilir; koruyucu aşılar maslahat-ı zarûriyye ile meşrudur.',
      'Mâlikî mezhebi istihâle konusunda Hanefîlere yakın geniş bir perspektife sahiptir: Özü ve vasıfları tamamen değişerek yeni bir kimyasal kimliğe bürünen madde artık eski necis madde değildir. Ayrıca Mâlikîlerde salgın hastalıklardan korunma, zarûriyyât-ı hamseden olan canın muhafazası kapsamındadır.',
      'İslamî Tıp Bilimleri Örgütü’nün (IOMS, 1995) tam istihâle gören jelatin ve tıbbî enzimler hakkındaki kararı büyük ölçüde Mâlikî ve Hanefî istihâle anlayışına dayanır.',
      'Aşı karşıtlığının toplumda ağır salgınlara yol açma riski karşısında "zarar-ı âmmı def’ için zarar-ı hâs ihtiyar olunur" kaidesi işletilir.',
      'Desûkî, Hâşiye, I, 52; Karâfî, ez-Zahîra, I, 188.',
    ],
    hanbeli: [
      'İbn Teymiyye ve bir rivayete göre istihâle temizleyicidir; ayrıca salgın ve tedavi zaruretinde alternatif yoksa aşılar caizdir.',
      'Hanbelî mezhebinde klasik ağırlıklı görüş istihâleyi dar tutsa da İbn Teymiyye ve İbn Kayyim, şeriatın pisliği belirli bir hakikate ve vasfa bağladığını, kimyasal dönüşümle o hakikat ve vasıf tamamen yok olduğunda hükmün de kalkacağını güçlü biçimde savunmuştur. Salgın tehdidi altında koruyucu aşılama canı koruma emrinin gereği olarak teşvik edilir.',
      'Helâl farmasötik üretim teknolojilerinin geliştirilmesi ümmet için "farz-ı kifâye" düzeyinde ilmî bir görevdir.',
      'Mevcut durumda zaruret miktarınca ruhsat işletilir; helâl muadili çıktığında ruhsat sona erer.',
      'İbn Teymiyye, Mecmûu’l-Fetâvâ, XXI, 70–75; İslam Fıkıh Akademisi (2015) Tıbbî Ürünler Kararı.',
    ],
    contemporaryNote:
      'COVID-19 ve çocukluk çağı aşıları sürecinde hem İslam Fıkıh Akademisi hem de Din İşleri Yüksek Kurulu, bulaşıcı hastalıklardan korunma amaçlı aşıların caiz ve gerekli olduğunu, ayrıca orucu bozmadığını (besleyici gıda hükmünde olmadığını) karara bağlamıştır.',
    kaideIds: ['kaide-21', 'kaide-22', 'kaide-26'],
  }),

  buildMesele({
    id: 'kisisel-verilerin-korunmasi-ve-veri-ticareti',
    code: 'FIK-175',
    title: 'Kişisel Verilerin Korunması, Dijital Mahremiyet ve Veri Ticareti',
    arabicTitle: 'حماية البيانات الشخصية والخصوصية الرقمية وبيع المعلومات',
    domain: 'Güncel Meseleler',
    summary:
      'Bireylerin dijital izlerinin, sağlık ve konum bilgilerinin izinsiz toplanıp satılmasının İslam hukukundaki "tecessüs yasağı", "emanet" ve "mâlî hak (mülkiyet)" ilkeleri açısından hükmü.',
    introProse:
      'Dijital çağda kişisel veriler (biyometrik kayıtlar, sağlık geçmişi, finansal hareketler, özel yazışmalar) hem insan mahremiyetinin çekirdeğini hem de devasa bir ekonomik değeri temsil etmektedir. Klasik İslam hukukunda mesken dokunulmazlığı, mektup/sır mahremiyeti (tecessüs yasağı) ve başkasına ait mal/menfaatin izinsiz kullanımı (gasp) hakkındaki nasslar, modern kişisel veri koruma (KVKK/GDPR) hukukunun şer’î temelini oluşturur.',
    quote: [
      'Bir kimsenin izni olmaksızın mektubuna veya evinin içine bakan kimse, ateşin içine bakmış gibidir.',
      'Ebû Dâvûd, Salât, 357 (Özel Hayatın ve Yazışmaların Gizliliği)',
    ],
    texts: [
      [
        'Ayet',
        'Hucurât Sûresi, 49/12',
        'Birbirinizin kusurunu ve mahremiyetini araştırmayın (tecessüs etmeyin).',
      ],
      [
        'Ayet',
        'Nûr Sûresi, 24/27',
        'Ey iman edenler! Kendi evlerinizden başka evlere, izin alıp sahiplerine selam vermeden girmeyin.',
      ],
    ],
    hanefi: [
      'İzinsiz veri toplama ve satma haramdır; açık rıza ile paylaşılan anonimleştirilmiş veri setleri ise örfî mâliyet kazanabilir.',
      'Hanefî mezhebinde kişinin sırları ve özel kayıtları "emanet" ve "dokunulmaz şahsî hak" hükmündedir. Mecelle’nin "Bir kimsenin mülkünde izni olmaksızın tasarruf caiz değildir" (md. 96) ve "Zarar izâle olunur" kaideleri uyarınca, bireyin rızası olmadan kişisel verilerinin toplanması, profillenmesi veya üçüncü taraflara satılması hem haram (tecessüs) hem de tazmini gereken bir hak ihlalidir. Kişinin aydınlatılmış açık rızasıyla ve meşru amaçla paylaştığı anonim verilerin analiz edilmesi ise örfî menfaat kapsamında değerlendirilebilir.',
      'İzinsiz veri ticareti, satıcının malik olmadığı bir şahsî hakkı satması (bey’u mâ lâ yemlik) niteliğindedir.',
      'Veri ihlalinden doğan maddî zararlar doğrudan tazmin sorumluluğu (damân) doğurur.',
      'Mecelle, md. 96 & 97; İbn Âbidîn, Reddü’l-Muhtâr, IV, 501.',
    ],
    safii: [
      'Özel veriler kişinin münhasır hakkı ve menfaatidir; izinsiz erişim ve satış bâtıl ve haramdır.',
      'Şâfiî fıkhında "menfaatler" (el-menâfi’) hukuken mal hükmündedir; bu nedenle bireye ait dijital verilerin ekonomik değeri ve kullanım hakkı doğrudan veri sahibine aittir. Bir platformun kullanıcıya ücretsiz hizmet sunarken gizli/anlaşılmaz şartlarla kişisel verileri izinsiz pazarlaması "tağrîr" (aldatma) ve "cehâlet" (aşırı belirsizlik) sebebiyle şer’an geçersizdir.',
      'Hucurât 49/12 ayetindeki tecessüs yasağı, dijital takip ve gözetleme araçlarını da evleviyetle kapsar.',
      'Kişisel mahremiyeti ihlal ederek elde edilen kazanç, gayrimeşru (habîs) kazanç hükmündedir.',
      'Nevevî, el-Mecmû’, IX, 249; Şirbînî, Muğni’l-Muhtâc, II, 10.',
    ],
    maliki: [
      'Mahremiyet ırz ve şeref (hıfzu’l-ırz) kapsamında temel haktır; izinsiz veri ticareti hem tecessüs hem de zarardır.',
      'Mâlikî hukukunda kişinin itibarının, mahremiyetinin ve sırlarının korunması temel makâsıd ilkelerindendir. Dijital gözetleme ve veri simsarlığı (data brokerage), bireyleri manipülasyona, dolandırıcılığa ve şantaja açık hâle getirdiğinden sedd-i zerâi’ gereği devlet tarafından sıkı biçimde yasaklanmalı ve yaptırıma bağlanmalıdır.',
      'Ancak kamu güvenliği ve ağır suçların önlenmesi gibi zaruri hâllerde yargı kararıyla sınırlı ve orantılı veri incelemesi "zarar-ı âmmı def’" ilkesiyle istisna teşkil edebilir.',
      'Hizmet karşılığı veri paylaşımı yapılacaksa, hangi verinin hangi amaçla işleneceği tam şeffaflıkla belirlenmelidir.',
      'Karâfî, el-Furûk, IV, 219; Şâtıbî, el-Muvâfakât, II, 10.',
    ],
    hanbeli: [
      'Özel hayatın gizliliği dokunulmazdır; rıza dışı veri toplama ve satma haram olup tazmin ve tazir gerektirir.',
      'Hanbelî mezhebine göre bir kimsenin kapalı alanına, yazışmasına veya dijital hesabına izinsiz girmek mesken ihlali ve hıyanettir. İbn Teymiyye’nin siyaset-i şer’iyye ilkelerine göre veliyyü’l-emr, vatandaşların mahremiyetini ihlal eden şirket ve şahıslara caydırıcı tazir cezaları uygulamakla yükümlüdür.',
      'Kullanıcı sözleşmelerinde "onay kutusu" arkasına gizlenen fahiş veri toplama şartları, tarafların gerçek rızasına dayanmadığından geçersizdir.',
      'Veri güvenliğini ihmal ederek sızıntıya yol açan veri sorumlusu, emanette kusur (taksîr) sebebiyle sorumlu tutulur.',
      'İbn Kudâme, el-Muğnî, XII, 514; İbn Teymiyye, es-Siyâsetü’ş-Şer’iyye, s. 112.',
    ],
    contemporaryNote:
      'İslam hukukundaki "emanet", "tecessüs yasağı" ve "izinsiz tasarruf yasağı" ilkeleri, modern veri hukukundaki "açık rıza", "amaçla sınırlılık", "veri minimizasyonu" ve "unutulma hakkı" prensipleriyle güçlü bir normatif örtüşme göstermektedir.',
    kaideIds: ['kaide-19', 'kaide-20', 'kaide-96'],
  }),

  buildMesele({
    id: 'karbon-kredileri-yesil-finans-ve-cevre-tazmini',
    code: 'FIK-176',
    title: 'Karbon Kredileri, Yeşil Finans ve Çevre Zararlarında Fıkhî Tazmin',
    arabicTitle: 'أرصدة الكربون والتمويل الأخضر وضمان الأضرار البيئية',
    domain: 'Güncel Meseleler',
    summary:
      'Sera gazı emisyon haklarının (karbon kredileri) ticaretinin "mâlî hak" olarak caiz olup olmadığı, yeşil sukûk uygulamaları ve çevreye zarar veren tesislerin fıkhî tazmin sorumluluğu.',
    introProse:
      'İklim değişikliği ve çevre kirliliğiyle mücadele amacıyla oluşturulan karbon kredileri (emisyon azaltım sertifikaları) ve yeşil finans enstrümanları, çevre korumasını ekonomik mekanizmalarla teşvik etmeyi hedefler. Fıkıh açısından iki temel soru öne çıkar: Havayı, suyu ve ekosistemi kirleten işletmelerin hukukî tazmin sorumluluğu nedir ve belirli bir emisyon azaltımını temsil eden karbon sertifikalarının alınıp satılması meşru bir mal/hak ticareti sayılabilir mi?',
    quote: [
      'İnsanlar üç şeyde ortaktır: Su, mera (yeşil alan) ve ateş (enerji); ortak çevreye zarar vermek umûmî hakkın gaspıdır.',
      'Ebû Dâvûd, Büyû’, 60; İbn Mâce, Ruhûn, 16',
    ],
    texts: [
      [
        'Ayet',
        'Rûm Sûresi, 30/41',
        'İnsanların kendi elleriyle yapıp ettikleri yüzünden karada ve denizde fesad (ekolojik bozulma) ortaya çıktı.',
      ],
      [
        'Hadis',
        'İbn Mâce, Ahkâm, 17; Muvatta, Akdiye, 31',
        'Zarar vermek de yoktur, zarara zararla karşılık vermek de yoktur. (Lâ darara velâ dırâr)',
      ],
    ],
    hanefi: [
      'Çevreye verilen fahiş zarar kesinlikle yasaktır ve izâle/tazmin edilir; kamu otoritesince tanınmış karbon kredileri örfî "mâlî hak" olarak alınıp satılabilir.',
      'Hanefî fıkhında (Mecelle md. 1197–1200) bir kimse kendi mülkünde dahi komşularına ve topluma "zarar-ı fâhiş" (ağır duman, koku, atık) veremez; verirse bu zarar zorla giderilir. Karbon kredileri ise mücerred bir "kirletme ruhsatı" değil, devletler ve uluslararası hukukça tanımlanmış, ağaçlandırma veya temiz enerji yatırımıyla üretilen belirli bir emisyon azaltım hakkı (hakk-ı mâlî) olarak yapılandırıldığında, örf ve kamu maslahatı gereği alım-satıma konu edilebilir.',
      'Müteahhirûn Hanefîlerin "hukuk-ı mücerrede" (örfün değer biçtiği soyut haklar) konusundaki gelişimi, yasal sertifika ve kotaların ticaretine hukukî zemin sunar.',
      'Ancak gerçekte hiçbir emisyon azaltımı sağlamayan hayalî/spekülatif karbon türevleri garar ve aldatma nedeniyle caiz değildir.',
      'Mecelle, md. 1197–1200; İbn Âbidîn, Reddü’l-Muhtâr, IV, 518.',
    ],
    safii: [
      'Ortak doğal kaynakları kirletmek haramdır; gerçek ekolojik fayda (menfaat) üreten yeşil sukûk ve doğrulanmış karbon sertifikaları caizdir.',
      'Şâfiî mezhebinde meşru menfaatler ve şer’an tanınan haklar mülkiyete ve ticarete konu olabilir. Bu bakımdan yenilenebilir enerji projelerini finanse eden "yeşil sukûk" ile gerçek bir ormanlaştırma veya karbon yakalama hizmetinin karşılığı olan doğrulanmış karbon kredileri (VCS/Gold Standard) caiz görülür. Buna karşılık bir işletmenin çevreyi sınırsız kirletmesine meşruiyet kılıfı sağlayan uygulamalar reddedilir.',
      'Çevreye zarar veren kişi veya şirket, doğrudan fiiliyle (mübâşeret) veya ihmaliyle (tesebbüb) yol açtığı zararı tazmin ve temizleme maliyetini karşılamakla yükümlüdür.',
      'Doğanın ve canlıların korunması, emanet (hilâfet) sorumluluğunun ayrılmaz parçasıdır.',
      'Nevevî, Ravzatü’t-Tâlibîn, V, 260; İzz b. Abdüsselâm, Kavâidü’l-Ahkâm, I, 141.',
    ],
    maliki: [
      'Çevre kirliliğinin önlenmesi maslahat-ı âmme ve sedd-i zerâi’ gereğidir; kamu otoritesinin emisyon kotaları koyması meşrudur.',
      'Mâlikî mezhebi, komşuluk hukuku ve şehir/çevre nizamı (hisbe) konusunda en gelişmiş içtihatlara sahiptir: Atölye, fırın veya fabrikaların duman, gürültü ve atıkla çevreye zarar vermesi, önceden kurulmuş olsa bile "kadîm zarar izâle olunur" (zarar kadîm olmaz) prensibiyle menedilir. Devletin karbon emisyonuna üst sınır (kota) getirerek temiz teknolojiye geçişi teşvik etmesi tam bir maslahat-ı mürsele uygulamasıdır.',
      'Kirleten öder (tazmin) ilkesi, Mâlikîlerdeki "zararı giderme" ve "haksız fiil tazmini" kurallarıyla doğrudan örtüşür.',
      'Spekülatif ikincil türev piyasaları yerine, doğrudan yeşil yatırımlara (güneş/rüzgâr enerjisi, su arıtma) yönelen yeşil sukûk ve vakıflar teşvik edilir.',
      'İbnü’r-Râmî, el-İ’lân bi-Ahkâmi’l-Bünyân; Karâfî, el-Furûk, III, 211.',
    ],
    hanbeli: [
      'Çevre tahribatı haram ve tazmin sebebidir; şer’î yasak içermeyen yeşil finans ve doğrulanmış emisyon azaltım sözleşmeleri caizdir.',
      'Hanbelî mezhebine göre devletin (veliyyü’l-emr) hava, su ve ormanları korumak üzere "himâ" (koruma bölgesi) ilan etmesi ve sanayi emisyonlarını sınırlaması meşrudur. Emisyon azaltım hizmetinin (icâre/cuâle veya sertifikalı hak olarak) finansmanı caizdir; ancak karbon kredilerinin fiziki bir çevresel karşılık olmadan salt spekülasyon ve vadeli opsiyon kumarına dönüştürülmesi yasaktır.',
      'İbn Kudâme’nin vurguladığı üzere, kamu yoluna veya ortak suya zarar veren kimse hem o zararı kaldırmaya hem de sebep olduğu kayıpları tazmine mecburdur.',
      'İsraf yasağı (A’râf 7/31), doğal kaynakların sürdürülebilir kullanımını dinî bir vecibe hâline getirir.',
      'İbn Kudâme, el-Muğnî, VII, 396 & VIII, 142; İslam Fıkıh Akademisi Çevre ve İklim Çalıştayları.',
    ],
    contemporaryNote:
      'Son yıllarda Malezya, Endonezya, Körfez ülkeleri ve Türkiye’de ihraç edilen "Yeşil Sukûk" (Green Sukuk) enstrümanları, İslam finans ilkelerini Birleşmiş Milletler sürdürülebilir kalkınma ve temiz enerji hedefleriyle buluşturmaktadır.',
    kaideIds: ['kaide-19', 'kaide-20', 'kaide-26', 'kaide-58'],
  }),

  buildMesele({
    id: 'espor-loot-box-ve-kumar-siniri',
    code: 'FIK-177',
    title: 'E-Spor, Oyun İçi Şans Kutuları (Loot Box) ve Kumar (Meysîr) Sınırı',
    arabicTitle: 'الرياضات الإلكترونية وصناديق الحظ في الألعاب وحكم الميسر',
    domain: 'Güncel Meseleler',
    summary:
      'Ödüllü dijital spor turnuvalarının (e-spor) fıkhî çerçevesi ile video oyunlarında gerçek para karşılığı satın alınan rastgele ödüllü şans kutularının (loot box) kumar (meysîr) ve garar açısından hükmü.',
    introProse:
      'Küresel bir endüstriye dönüşen e-spor turnuvaları ve çevrimiçi oyun içi mikro-ödemeler, klasik fıkıhtaki "müsâbaka" (yarışma ve ödül hukuku), "garar" (aşırı belirsizlik) ve "meysîr" (kumar) kavramlarının çağdaş uygulama sahası hâline gelmiştir. Özellikle oyuncuların gerçek para ödeyerek içinden ne çıkacağını bilmedikleri rastgele dijital kutuları (loot box / gacha) satın almaları, hem dinî hem de seküler hukukta yoğun biçimde kumar kapsamına alınıp tartılmaktadır.',
    quote: [
      'Karşılıklı kazanç ve kayıp ihtimali üzerine kurulu her belirsiz bedel ilişkisi meysîr (kumar) kapsamındadır.',
      'İbn Teymiyye, Mecmûu’l-Fetâvâ, XXXII, 223',
    ],
    texts: [
      [
        'Ayet',
        'Mâide Sûresi, 5/90',
        'Ey iman edenler! İçki, kumar (meysîr), dikili taşlar ve fal okları ancak şeytan işi birer pisliktir; onlardan kaçının.',
      ],
      [
        'Hadis',
        'Müslim, Büyû’, 4',
        'Resûlullah (s.a.v.) çakıl taşı atarak yapılan (şansa bağlı) satıştan ve garar (aşırı belirsiz) satıştan nehyetti.',
      ],
    ],
    hanefi: [
      'Gerçek parayla alınan rastgele şans kutuları (loot box) aşırı garar ve kumar niteliğinde olup haramdır; e-spor turnuvası ise ödül sponsor tarafından verilirse ve oyun meşruysa caiz olabilir.',
      'Hanefî fıkhında bir satışın sahih olması için malın (mebî’) ne olduğu açıkça bilinmelidir; bu yüzden gerçek parayla içi meçhul "loot box" satın almak, klasik fıkıhtaki "hasât/mülâmese" satışı gibi fâsid/haram ve şans unsuru sebebiyle kumar (meysîr) hükmündedir. Ödüllü e-spor turnuvalarında ise ödül, oyuncuların kendi aralarında topladığı katılım ücretlerinden karşılanırsa kumar olur; buna karşılık haricî bir sponsor tarafından verilirse ve oyun şiddet/müstehcenlik/kumar içermiyorsa caiz görülür.',
      'Bir tarafın kesin bedel ödeyip karşılığında tamamen şansa bağlı olarak çok değerli ya da değersiz bir sonuç elde etmesi "garar-ı fâhiş" ve kumardır.',
      'Çocuk ve gençlerin bağımlılık ve mal israfına sürüklenmesi ayrıca "hıfzu’l-mâl" ve "hıfzu’l-akl" makâsıdına aykırıdır.',
      'Kâsânî, Bedâyiu’s-Sanâyi’, V, 156; İbn Âbidîn, Reddü’l-Muhtâr, VI, 403.',
    ],
    safii: [
      'Ücretli şans kutuları (loot box) garar ve meysîr sebebiyle bâtıl ve haramdır; e-sporda ise meşru beceri ve haricî ödül şartı aranır.',
      'Şâfiî mezhebi, klasik müsâbaka (ödüllü yarışma) hukukunda yarışmacıların bizzat koyduğu parayla ödül verilmesini yalnızca at, deve ve okçuluk gibi savunma becerileriyle sınırlar; diğer zihinsel/sportif yarışmalarda ancak üçüncü bir tarafın (sponsorun) ödül koyması hâlinde cevaz değerlendirilir. Gerçek parayla açılan loot box mekanikleri ise malın meçhuliyeti ve şansa bağlılığı nedeniyle kesin olarak haramdır.',
      'Aynı şekilde oyun içinde ne çıkacağı belli olmayan kutulardan çıkan eşyaların gerçek para piyasalarında alınıp satılması kumarı daha da ağırlaştırır.',
      'Buna karşılık içeriği ve bedeli açıkça bilinen, haram unsur taşımayan bir dijital ürünün (örneğin belirli bir yazılım veya oyunun kendisinin) doğrudan satın alınması meşru ticarettir.',
      'Nevevî, Ravzatü’t-Tâlibîn, X, 344; Şirbînî, Muğni’l-Muhtâc, IV, 311.',
    ],
    maliki: [
      'Paralı şans kutuları kesin kumar ve garar olup haramdır; gençleri kumara alıştırması sedd-i zerâi’ gereği ayrıca yasaktır.',
      'Mâlikî mezhebinde şansa dayalı her türlü ücretli çekiliş ve belirsiz kutu alımı "meysîr" ve "bey’u’l-garar" kapsamında haramdır. Ayrıca oyun içi şans kutuları, özellikle reşit olmayan kullanıcılarda kumar bağımlılığı psikolojisini tetiklediği için sedd-i zerâi’ prensibi gereği sıkı biçimde menedilir.',
      'E-spor turnuvalarında oyuncuların katılım ücreti ödeyip bu havuzdan kazananlara ödül dağıtılması (bahis/kumar) haram; haricî sponsorlukla ve meşru içerikli strateji/beceri oyunlarında düzenlenmesi ise fayda ve vakit dengesi gözetilerek mübah değerlendirilebilir.',
      'Oyunların namazı, temel görevleri ve sağlığı ihmal ettirecek bağımlılığa dönüşmesi haram veya mekruh sınırına girer.',
      'İbn Rüşd, Bidâyetü’l-Müctehid, II, 155; Desûkî, Hâşiye, II, 208.',
    ],
    hanbeli: [
      'Loot box mekanikleri açık garar ve kumardır; e-sporda ise faydalı/meşru içerik ve sponsor ödülü şarttır.',
      'Hanbelî mezhebi ve İbn Kayyim’in müsâbaka (el-Fürûsiyye) ilkelerine göre, bedel ödenerek şansa bağlı bilinmez bir eşya kazanma mekanizması (loot box) tam bir meysîrdir. Ödüllü yarışmalarda ise İbn Teymiyye’nin "faydalı ilmî ve stratejik becerilerde dışarıdan ödül konulabilir" yaklaşımı, meşru ve faydalı içerikli (şirk, müstehcenlik, aşırı şiddet barındırmayan) ve katılım havuzuna dayanmayan sponsorlu e-spor organizasyonlarına çerçeve sunar.',
      'Katılımcıların hepsinin para yatırıp sadece kazananın havuzu alması, oyun beceriye dayansa dahi fıkhen kumar (kimâr) sayılır.',
      'Dijital eşyaların doğrudan belirli fiyat ve belirli özelliklerle (şanssız) satışı ise meşru menfaat ticareti kapsamına girer.',
      'İbn Kayyim, el-Fürûsiyye, s. 318; İbn Kudâme, el-Muğnî, XIII, 405.',
    ],
    contemporaryNote:
      'Pek çok ülke (Belçika, Hollanda vb.) loot box mekaniklerini seküler hukukta dahi kumar yasaları kapsamına almış; çağdaş fıkıh kurulları da gerçek parayla alınan şans kutularının kesinlikle kumar (meysîr) ve garar olduğunu beyan etmiştir.',
    kaideIds: ['kaide-3', 'kaide-19', 'kaide-30'],
  }),

  buildMesele({
    id: 'yapay-zeka-telif-isnad-ve-sahitlik',
    code: 'FIK-178',
    title: 'Yapay Zekâ Üretimi İçeriklerde Telif, İsnad ve Şahitlik Değeri',
    arabicTitle: 'مخرجات الذكاء الاصطناعي: الملكية الفكرية والإسناد وحجية الشهادة',
    domain: 'Güncel Meseleler',
    summary:
      'Üretken yapay zekâ tarafından oluşturulan metin, görsel ve seslerin telif (mülkiyet) hakkının kime ait olduğu, ilmî/dinî atıf (isnad) sorumluluğu ve yapay zekâ destekli delillerin (deepfake çağında) yargısal şahitlik değeri.',
    introProse:
      'Üretken yapay zekâ (Generative AI) sistemleri saniyeler içinde makale, kod, sanat eseri ve gerçeğinden ayırt edilemeyen ses/görüntü (deepfake) üretebilmektedir. Bu teknolojik sıçrama, klasik İslam hukukundaki "ehliyet" (hak ve sorumluluk sahibi olma vasfı), "fikrî mülkiyet (hakk-ı te’lîf)", "ilmî emanet ve isnad" ile "beyyine ve karîne" (yargısal ispat) ilkelerinin yeniden yorumlanmasını zorunlu kılmaktadır.',
    quote: [
      'İsnad (kaynağı doğrulamak) dindendir; eğer isnad olmasaydı dileyen dilediği şeyi söylerdi.',
      'Abdullah b. Mübârek, Sahîh-i Müslim Mukaddimesi, I, 15',
    ],
    texts: [
      [
        'Ayet',
        'Hucurât Sûresi, 49/6',
        'Ey iman edenler! Size fâsık biri bir haber getirirse onun doğruluğunu araştırın (tebeyyün edin); yoksa bilmeden bir topluluğa zarar verirsiniz.',
      ],
      [
        'Hadis',
        'Buhârî, Nikâh, 106; Müslim, Libâs, 110',
        'Kendisine verilmeyen bir şeyle (yapmadığı bir eser veya meziyetle) övünen ve onu kendine mal eden kimse, iki yalan elbisesi giymiş gibidir.',
      ],
    ],
    hanefi: [
      'Yapay zekânın hukukî şahsiyeti ve ehliyeti yoktur; telif/sorumluluk insan kullanıcı ve geliştiriciye aittir, yapay zekâ çıktısı tek başına şer’î şahitlik olmaz.',
      'Hanefî usûlüne göre hak ve borç ehliyeti (ehliyetü’l-vücûb ve’l-edâ) yalnızca insana (ve hukuken tanınan tüzel kişilere) mahsustur; yapay zekâ bir "âlet" (vasıta) hükmündedir. Dolayısıyla yapay zekâya özgün yönlendirme ve emekle (insan katkısıyla) ürettirilen eserin mâlî hakkı, başkalarının telifli eserlerini izinsiz kopyalamamak şartıyla onu yöneten insana aittir. Ancak yapay zekânın ürettiği bir metni kendi bizzat yazmış gibi ilmî/akademik mecralarda gizleyerek sunmak aldatma (gışş/intihal) olup caiz değildir. Yargıda ise yapay zekâ üretimi veya analizi doğrudan "şahitlik" değil, teknik bilirkişi doğrulamasına muhtaç "karîne" sayılır.',
      'Âletin sebep olduğu zararlarda (örneğin hatalı tıbbî/hukukî tavsiye veya deepfake iftirası) kusuru oranında operatör veya geliştirici tazminle (damân) sorumludur.',
      'Dinî fetva ve hadis naklinde yapay zekânın uydurma (halüsinasyon) riski bulunduğundan, yetkin bir âlimin doğrulaması olmadan yapay zekâya dayanarak fetva vermek haramdır.',
      'İslam Fıkıh Akademisi (1988) Karar No: 43/5/5 (Fikrî Mülkiyet); Mecelle, md. 88–90.',
    ],
    safii: [
      'Başkalarının telifli verilerini izinsiz kopyalayarak kazanç sağlamak kul hakkıdır; yapay zekâ çıktıları yargıda ancak uzman bilirkişi (ehl-i hibre) raporuyla desteklenen karîne olur.',
      'Şâfiî fıkhında fikrî emek ve özgün telif, sahibine ait korunmuş bir "menfaat ve mâlî hak"tır. Bu sebeple telif hakkı saklı eserlerin izinsiz biçimde kopyalanarak doğrudan taklit edilmesi hak ihlalidir. İlmî ve dinî çalışmalarda yapay zekâ bir araştırma yardımcısı olarak kullanılabilir; ancak metnin doğruluğu ve kaynak isnadı tamamen insan yazarın ahlâkî ve hukukî sorumluluğundadır.',
      'Şâfiî yargılama hukukunda şahitlik için akıl, adalet, zapt ve doğrudan müşahede (görme/duyma) şarttır; bir makine veya algoritma bu vasıfları taşımaz.',
      'Deepfake ile sahte ses ve görüntü üretip kişilere iftira atmak büyük günah (kazif/bühtan) ve ağır tazir suçudur.',
      'Nevevî, Ravzatü’t-Tâlibîn, XI, 224; İbn Hacer, Fethu’l-Bârî, IX, 317.',
    ],
    maliki: [
      'İnsanî irade ve şeffaf isnad şarttır; deepfake ve yanıltıcı içerik üretimi sedd-i zerâi’ gereği kesinlikle yasaklanır.',
      'Mâlikî fıkhında hakikatin tespiti için karînelere (emârelere) geniş yer verilmekle birlikte, deepfake teknolojisinin yaygınlaşması dijital ses ve görüntü kayıtlarının tek başına kesin delil olma gücünü zayıflatmıştır; bu yüzden teknik adlî bilişim doğrulaması zorunludur. Yapay zekâ destekli içerik üretiminde ise şeffaflık (AI üretimi olduğunun belirtilmesi) ve başkasının emeğine saygı maslahat gereğidir.',
      'Toplumda yalan haber, sahte fetva ve manipülasyon yayan algoritmik sistemlerin denetlenmesi, kamu düzenini koruma (siyaset-i şer’iyye) görevidir.',
      'Hucurât 49/6 ayetindeki "tebeyyün" (doğrulama) emri, dijital çağda yapay zekâ çıktılarının kaynak kontrolünü farz hâle getirir.',
      'İbn Ferhûn, Tebsıratü’l-Hükkâm, II, 95; Karâfî, el-Furûk, IV, 77.',
    ],
    hanbeli: [
      'Yargıda adlî bilişimle doğrulanmış dijital bulgular karîne (beyyine-i fenniyye) olabilir; ancak yapay zekâ şahit veya müftü yerine geçemez.',
      'Hanbelî yargılama doktrininde İbn Kayyim, "beyyine" kavramını hakkı ortaya çıkaran her güvenilir delili kapsayacak şekilde geniş yorumlar. Buna göre yapay zekâ ve adlî bilişim araçları gerçeği aydınlatmada yardımcı teknik karîne olarak kullanılabilir; ancak nihai hüküm ve sorumluluk her zaman insan hâkimde kalmalıdır. Telif hususunda ise insanın özgün fikrî emeği korunurken, başkasına ait eserlerin izinsiz kopyalanması ve sahte isnad haramdır.',
      'Fetva makamının temel şartı takva, fıkıh melekesi ve vakıa idrakidir; bu vasıflar yalnızca sorumlu insan müçtehitlerde bulunur.',
      'Yapay zekâ araçları, insan emeğini ve ilmî doğrulamayı ikame etmek yerine ona hizmet eden bir yardımcı vasıta konumunda tutulmalıdır.',
      'İbn Kayyim, et-Turuku’l-Hükmiyye, s. 14–19; İslam Fıkıh Akademisi (2025) Yapay Zekâ ve Fıkıh Kararları.',
    ],
    contemporaryNote:
      'İslam İşbirliği Teşkilatı Uluslararası İslam Fıkıh Akademisi’nin son dönem yapay zekâ kararları; yapay zekânın müstakil şer’î ehliyet taşımadığını, fetva ve yargıda nihai merci olamayacağını, ancak insan denetiminde faydalı bir yardımcı araç olarak kullanılabileceğini teyit etmektedir.',
    kaideIds: ['kaide-2', 'kaide-19', 'kaide-72'],
  }),
];
