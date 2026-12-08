import type { FiqhMesele } from '../types/fiqh';
import { buildMesele } from './meseleBuilder';

export const MESELELER_IBADET_EK: FiqhMesele[] = [
  buildMesele({
    id: 'abdestte-niyet-ve-tertip',
    code: 'FIK-33',
    title: 'Abdestte Niyet, Tertip ve Muvâlâtın Hükmü',
    arabicTitle: 'حكم النية والترتيب والموالاة في الوضوء',
    domain: 'İbadet',
    summary:
      'Abdestin sıhhati için niyetin, organları ayetteki sırayla yıkamanın (tertip) ve peş peşe yıkamanın (muvâlât) farz mı sünnet mi olduğu üzerine dört mezhebin incelemesi.',
    introProse:
      'Mâide Sûresi’nin 6. ayetinde abdestte yıkanacak dört temel organ zikredilmiş, ancak niyet, sıra (tertip) ve peş peşelik (muvâlât) lafzen belirtilmemiştir. Fakihler abdestin başlı başına maksût ibadet mi yoksa namaza vesile bir temizlik mi olduğu noktasında ayrıştıklarından farklı hükümlere varmışlardır.',
    quote: [
      'Abdest, namaza vesile olan bir taharettir; niyet onda kemâl şartı mıdır yoksa sıhhatin bizzat rüknü müdür?',
      'İbn Rüşd, Bidâyetü’l-Müctehid, Kitâbü’t-Tahâre',
    ],
    texts: [
      ['Ayet', 'Mâide Sûresi, 5/6', 'Namaza kalkacağınız zaman yüzlerinizi, dirseklere kadar ellerinizi yıkayın, başlarınızı meshedin ve topuklara kadar ayaklarınızı yıkayın.'],
      ['Hadis', 'Buhârî, Bed’ü’l-vahy, 1', 'Ameller ancak niyetlere göredir; herkese ancak niyet ettiği şey vardır.'],
    ],
    hanefi: [
      'Niyet, tertip ve muvâlât farz değil, müekked sünnettir.',
      'Hanefîlere göre abdestin farzı ayette zikredilen dört organı yıkamak/meshetmektir. Niyet sevap şartıdır; ancak niyetsiz yağmur altında organları yıkanan kimsenin abdesti hükmen sahih olur.',
      'Mâide 5/6’daki "vav" harfi mutlak cem’ ifade eder, tertip zorunluluğu bildirmez.',
      'Abdest bizzat maksût değil namaz için temizlik vesilesidir; suyun uzva ulaşmasıyla taharet gerçekleşir.',
      'Kâsânî, Bedâyiu’s-Sanâyi’, I, 17–21; Merğînânî, el-Hidâye, I, 14.',
    ],
    safii: [
      'Niyet ve tertip farzdır; muvâlât sünnettir.',
      'Şâfiî mezhebine göre yüzün ilk cüzünü yıkarken niyet etmek ve organları ayetteki sırayla yıkamak rükündür; muvâlât ise sünnet olup ara vermek abdesti bozmaz.',
      '"Ameller niyetlere göredir" hadisi ve başın meshedilmesinin yıkanan organlar arasına konulması.',
      'Benzer fiiller arasına farklı bir fiilin (mesh) yerleştirilmesi ancak sıra gözetildiğinde belâgat açısından anlamlıdır.',
      'Nevevî, el-Mecmû’, I, 312–345, 444–452.',
    ],
    maliki: [
      'Niyet, delk (ovma) ve muvâlât farzdır; tertip sünnettir.',
      'Mâlikî mezhebinde niyet, organları elle ovmak (delk) ve bir önceki uzuv kurumadan diğerini yıkamak (muvâlât) farzdır; tertibe uymak kuvvetli sünnettir.',
      'Ayağında kuru nokta kalan sahâbîye abdesti yeniden aldıran hadis ve gasl kavramının ovma anlamı.',
      'Abdest bütünleşik tek bir ibadettir; uzun fâsıla bütünlüğü bozar.',
      'Desûkî, Hâşiye ale’ş-Şerhi’l-Kebîr, I, 88–104.',
    ],
    hanbeli: [
      'Niyet, tertip ve muvâlâtın üçü de farzdır.',
      'Hanbelî mezhebine göre niyet abdestin sıhhat şartı; organları sırayla ve ara vermeden yıkamak abdestin farzlarıdır.',
      'Hz. Peygamber’in "Allah’ın başladığı yerle başlayın" buyruğu ve sürekli tertipli uygulaması.',
      'İbadetlerde asıl olan tevkîfîliktir; Nebevî tertip ve kesintisizlik ibadetin mahiyetindendir.',
      'İbn Kudâme, el-Muğnî, I, 152–188.',
    ],
    contemporaryNote:
      'Su kesintisi veya fiziksel kısıtlılık hâllerinde Hanefî ve Şâfiî mezheplerinin muvâlâtı şart koşmayan görüşü pratik kolaylık sunar; normal şartlarda ise her üçüne riayet tüm mezheplerde sünnet ve ihtiyat olarak tavsiye edilir.',
    kaideIds: ['kaide-2', 'kaide-17', 'kaide-5'],
  }),
  buildMesele({
    id: 'basi-meshetme-miktari',
    code: 'FIK-34',
    title: 'Abdestte Başın Meshedilecek Miktarı',
    arabicTitle: 'مقدار المسح الواجب في الرأس في الوضوء',
    domain: 'İbadet',
    summary:
      'Mâide 5/6 ayetindeki "bi-ruûsiküm" ibaresindeki "bâ" harf-i cerrinin teb’îz (bir kısım) mi yoksa ilsâk (tamamını kaplama) mı bildirdiği etrafında şekillenen ihtilaf.',
    introProse:
      'Abdest ayetinde geçen "ve’msehû bi-ruûsiküm" ibaresi, usûl-i fıkıhta harf-i cerlerin delâleti bahsinin en meşhur örneğidir. Dört mezhep, "bâ" edatının gramatik işlevi ve Hz. Peygamber’in nâsiyeye mesh hadisi ışığında farklı asgarî ölçüler tespit etmiştir.',
    quote: [
      'Harf-i cerrin lafzî delâletindeki incelik, dört fıkıh mezhebinin tamamında farklı birer asgarî ibadet ölçüsü doğurmuştur.',
      'Şîrâzî, el-Mühezzeb, Kitâbü’t-Tahâre',
    ],
    texts: [
      ['Ayet', 'Mâide Sûresi, 5/6', 'Başlarınızı meshedin ve topuklara kadar ayaklarınızı yıkayın.'],
      ['Hadis', 'Müslim, Tahâret, 81', 'Resûlullah (s.a.v.) abdest aldı; nâsiyesini (başının ön kısmını), sarığını ve mestlerini meshetti.'],
    ],
    hanefi: [
      'Başın en az dörtte birini (nâsiye miktarı) meshetmek farzdır.',
      'Hanefîlere göre başın dörtte biri (yaklaşık üç parmak genişliğinde bir el ayası alanı) meshedildiğinde farz yerine gelir; tamamını meshetmek sünnettir.',
      'Muğîre b. Şu’be hadisinde Hz. Peygamber’in başının ön kısmını (nâsiye) meshetmesi.',
      'Ayetteki mutlak mesh emri, sünnetle (nâsiye miktarı) beyan ve takyîd edilmiştir.',
      'Merğînânî, el-Hidâye, I, 13; İbn Âbidîn, Reddü’l-Muhtâr, I, 99.',
    ],
    safii: [
      'Baş sınırı içindeki birkaç tel saç veya parmak ucu kadar kısım yeterlidir.',
      'Şâfiî mezhebine göre "bâ" harfi teb’îz (kısmîlik) bildirir; mesh adının verilebileceği en az miktarla farz eda edilmiş olur, tamamı sünnettir.',
      'Arap dilinde "bâ" harfinin kısmîlik anlamı ve ayette belirli bir oran tayin edilmemesi.',
      'Nassın mutlak bıraktığı kısım miktarı delilsiz olarak dörtte birle sınırlandırılamaz.',
      'Nevevî, el-Mecmû’, I, 401–414.',
    ],
    maliki: [
      'Başın tamamını (istîâb) meshetmek farzdır.',
      'Mâlikî mezhebinde abdestin sahih olması için başın tamamının meshedilmesi şarttır; kısmî meshle farz eda edilmiş olmaz.',
      'Ayetteki "bâ" edatının ilsâk ifade etmesi (teyemmüm ayetindeki "bi-vücûhiküm" gibi) ve Abdullah b. Zeyd hadisi.',
      'Hz. Peygamber’in sürekli uygulaması başı önden arkaya ve tekrar öne doğru kaplayarak meshetmektir.',
      'Sahnûn, el-Müdevvene, I, 118; İbn Rüşd, I, 18.',
    ],
    hanbeli: [
      'Başın tamamı (kulaklarla birlikte) farzdır; kadınlar ön kısmıyla yetinebilir.',
      'Hanbelî mezhebinde meşhur görüşe göre erkeklerin başın tamamını ve kulakları meshetmesi vaciptir; kadınlar için meşakkat sebebiyle başın ön kısmı yeterli görülür.',
      '"Kulaklar baştandır" hadisi ve Hz. Peygamber’in kaplama mesh uygulaması.',
      'Ayetin zahiri başın bütününü kapsar; Muğîre hadisi sarık üzerine meshe mahsustur.',
      'İbn Kudâme, el-Muğnî, I, 174–181.',
    ],
    contemporaryNote:
      'İhtilaftan kurtulmak için kaplama mesh (başın tamamını meshetmek) en faziletli şekildir; ancak tesettür, soğuk hava veya sağlık mazeretlerinde Hanefî ve Şâfiî görüşü önemli bir kolaylık sağlar.',
    kaideIds: ['kaide-17', 'kaide-4', 'kaide-60'],
  }),
  buildMesele({
    id: 'kullateyn-ve-az-su',
    code: 'FIK-35',
    title: 'Az Suya Necaset Düşmesi ve Kulleteyn Ölçüsü',
    arabicTitle: 'الماء القليل إذا وقعت فيه نجاسة وحدّ القلتين',
    domain: 'İbadet',
    summary:
      'Durgun suya az necaset düştüğünde renk, tat veya kokusu değişmese bile suyun necis sayılıp sayılmayacağı ve kulleteyn hadisinin fıkhî ölçüsü.',
    introProse:
      'Durgun suların hangi miktardan itibaren necasetten etkilenmeyeceği, Kitâbü’t-Tahâre’nin çekirdek meselelerindendir. Mâlikîler suyun üç vasfındaki değişimi tek kriter alırken, Şâfiî ve Hanbelîler kulleteyn hadisini, Hanefîler ise 10×10 zirâ büyük havuz ölçüsünü benimsemiştir.',
    quote: [
      'Su temizdir; tadını, rengini veya kokusunu değiştiren şey dışında hiçbir şey onu necis kılamaz.',
      'İbn Mâce, Tahâret, 76',
    ],
    texts: [
      ['Hadis', 'Ebû Dâvûd, Tahâret, 33', 'Su iki kulle (kulleteyn) miktarına ulaştığında pislik taşımaz (necis olmaz).'],
      ['Hadis', 'Buhârî, Vudû, 68', 'Sizden biriniz durgun suya bevletmesin, sonra ondan yıkanır.'],
    ],
    hanefi: [
      '10×10 zirâ (~25 m²) altındaki durgun su, vasıfları değişmese de necis olur.',
      'Hanefîlere göre bir ucu dalgalandığında diğer ucu hareket etmeyen büyük havuz dışındaki az durgun suya necaset düşerse vasıfları değişmese de su necis sayılır.',
      'Durgun suya bevletmeyi ve uykudan uyananın elini yıkamadan kaba daldırmasını men eden sahih hadisler.',
      'Kulleteyn hadisinin miktar takdiri muztarib görüldüğünden örfî büyük havuz ölçüsü esas alınmıştır.',
      'Kâsânî, Bedâyiu’s-Sanâyi’, I, 69–74; Merğînânî, I, 18.',
    ],
    safii: [
      'Kulleteyn (~190–216 litre) altındaki su necasetle kirlenir; üstü vasıf değişmedikçe temizdir.',
      'Şâfiî mezhebine göre iki kulleden az durgun su necaset temasıyla doğrudan necis olur; iki kulle ve üzeri ise yalnız renk, tat veya kokusu değişirse kirlenir.',
      'İbn Ömer’den rivayet edilen kulleteyn hadisinin mefhûm-ı muhâlefeti.',
      'Şâri’ az ve çok su arasındaki kesin sınırı kulleteyn ölçüsüyle objektif biçimde belirlemiştir.',
      'Nevevî, el-Mecmû’, I, 113–138.',
    ],
    maliki: [
      'Az veya çok fark etmeksizin üç vasfından biri değişmedikçe su temiz kalır.',
      'Mâlikî mezhebinde meşhur görüşe göre az suya az necaset düşse dahi renk, tat veya kokusu değişmedikçe su tahûr kalır; ancak başka su varsa kullanımı mekruh görülür.',
      '"Su temizdir, onu hiçbir şey necis kılamaz" hadisi ve vasıf değişimi icmâı.',
      'Suyun temizliği yakînle sabittir; somut değişiklik olmadan şüpheyle necaset hükmü verilmez.',
      'İbn Rüşd, Bidâyetü’l-Müctehid, I, 28–31; Desûkî, I, 43.',
    ],
    hanbeli: [
      'Kulleteyn ölçüsü esas alınır; altındaki su necaset düşmekle necis olur.',
      'Hanbelî mezhebi de Şâfiîler gibi iki kulle (~200 litre) sınırını esas alır; üstündeki su vasıfları değişmedikçe temiz kalır.',
      'İmam Ahmed’in kulleteyn hadisini sahih kabul ederek hükme bağlaması.',
      'Hadis, temizlik aslı ile az suda necasetten sakınma emrini uzlaştıran en net ölçüdür.',
      'İbn Kudâme, el-Muğnî, I, 36–49.',
    ],
    contemporaryNote:
      'Modern arıtma tesislerinden geçirilen ve renk, tat, koku ile mikrobiyolojik vasıfları tamamen temizlenen suların taharette kullanımı, Mâlikî mezhebi ve çağdaş İslam Fıkıh Akademisi kararlarıyla caiz kabul edilmektedir.',
    kaideIds: ['kaide-4', 'kaide-5', 'kaide-17'],
  }),
  buildMesele({
    id: 'teyemmumde-toprak-ve-darb',
    code: 'FIK-36',
    title: 'Teyemmümde Kullanılacak Cins ve Tek Teyemmümle Birden Fazla Farz',
    arabicTitle: 'ما يجوز التيمم به والجمع بين فرضين بتيمم واحد',
    domain: 'İbadet',
    summary:
      'Teyemmümün yalnızca tozlu toprakla mı yoksa taş, kum ve kireçle de mi yapılabileceği ve tek teyemmümle birden fazla farz namazın kılınıp kılınamayacağı.',
    introProse:
      'Ayet-i kerîmedeki "sa‘îd-i tayyib" tabirinin sözlük ve ıstılah kapsamı ile teyemmümün hadesi kaldıran gerçek bir taharet mi yoksa her vakit yenilenen bir ruhsat mı olduğu sorusu, dört mezhebi iki temel eksene ayırmıştır.',
    quote: [
      'Yeryüzü bana mescid ve temizleyici (tahûr) kılındı.',
      'Buhârî, Teyemmüm, 1; Müslim, Mesâcid, 3',
    ],
    texts: [
      ['Ayet', 'Mâide Sûresi, 5/6', 'Su bulamazsanız temiz bir toprakla (sa‘îden tayyiben) teyemmüm edin; yüzlerinize ve ellerinize sürün.'],
      ['Hadis', 'Ebû Dâvûd, Tahâret, 123', 'Temiz toprak, on yıl su bulamasa bile müslümanın abdest suyudur.'],
    ],
    hanefi: [
      'Toprak, taş, kum ve kireçle caizdir; tek teyemmümle birden fazla farz kılınır.',
      'Hanefîlere göre yer cinsinden olan (yanıp kül olmayan ve erimeyen) her temiz maddeyle teyemmüm sahihtir; abdest bozulmadıkça veya su bulunmadıkça aynı teyemmümle dilediği kadar farz kılınabilir.',
      '"Sa‘îd"in yeryüzü yüzeyi anlamı ve "toprak müslümanın abdest suyudur" hadisi.',
      'Bedel, aslın hükmünü alır; teyemmüm su bulununcaya kadar hadesi geçici olarak kaldırır.',
      'Kâsânî, Bedâyiu’s-Sanâyi’, I, 53–58; Merğînânî, I, 28.',
    ],
    safii: [
      'Yalnız tozlu toprakla caizdir; her farz namaz için ayrı teyemmüm gerekir.',
      'Şâfiî mezhebine göre ele toz bulaştıran temiz toprak şarttır; ayrıca teyemmüm yalnız zaruret ibahası sağladığından her farz vakti için ayrı teyemmüm alınır.',
      'Ayetteki "minhü" (ondan) ifadesinin ele bulaşan toz cüzünü gerektirmesi.',
      'Zaruretler kendi miktarınca takdir edilir; her farz namazda su arama görevi yenilenir.',
      'Nevevî, el-Mecmû’, II, 211–224, 304–312.',
    ],
    maliki: [
      'Toprak, taş, kum ve çakılla caizdir; her farz için ayrı teyemmüm gerekir.',
      'Mâlikîler yer cinsinden tüm temiz yüzeylerle teyemmümü sahih görür; ancak Şâfiîler gibi tek teyemmümle iki farzın kılınamayacağını hükme bağlar.',
      'Sa‘îdin lügavî genişliği ve İbn Ömer’in her namaz için teyemmüm rivayeti.',
      'Vakit çıkınca yeni farz için su bulma araştırması tekrarlanmalıdır.',
      'İbn Rüşd, Bidâyetü’l-Müctehid, I, 65–72; Desûkî, I, 152.',
    ],
    hanbeli: [
      'Tozlu toprak şarttır; vakit içinde birden fazla farz kılınabilir, vakit çıkınca bozulur.',
      'Hanbelî mezhebine göre yalnız tozlu temiz toprakla teyemmüm yapılır; vakit çıkmadıkça aynı teyemmümle farz ve kaza kılınabilir ancak vaktin çıkmasıyla teyemmüm biter.',
      '"Toprağı temizleyici kılındı" hadisi ve vaktin çıkmasıyla yeni taharet borcunun doğması.',
      'Her yeni vakit su arama imkânını yenilediğinden önceki teyemmüm sona erer.',
      'İbn Kudâme, el-Muğnî, I, 315–338.',
    ],
    contemporaryNote:
      'Hastane odalarında veya ameliyat sonrası su kullanamayan hastalar için Hanefî ve Mâlikî mezheplerinin sıvalı duvar, mermer veya taş yüzeyle teyemmümü caiz gören hükmü çağdaş tıbbî fıkıhta büyük kolaylık sağlar.',
    kaideIds: ['kaide-17', 'kaide-21', 'kaide-22'],
  }),
  buildMesele({
    id: 'namazda-ellerin-baglanmasi',
    code: 'FIK-37',
    title: 'Namazda Kıyam Hâlinde Ellerin Bağlanması (Kabz ve İrsâl)',
    arabicTitle: 'وضع اليدين في الصلاة بين القبض والإرسال',
    domain: 'İbadet',
    summary:
      'Namazda kıyam duruşunda sağ elin sol el üzerine konulmasının (kabz) mı yoksa yanlara salınmasının (irsâl) mı sünnet olduğu ve bağlama yerindeki mezhep farkları.',
    introProse:
      'Namazda ellerin konumu rükün değil hey’ât (sünnet ve âdâb) kapsamındadır; hiçbir mezhep farklı duruşun namazı bozacağını söylemez. Bu ayrım, Medine ameli ile farklı sahâbe rivayetlerinin tercihinden kaynaklanır.',
    quote: [
      'Kıyamda elleri bağlamak da salmak da namazın rüknü değil, huşûyu gözeten nebevî hey’etlerin yorum farklılığıdır.',
      'İbn Rüşd, Bidâyetü’l-Müctehid, I, 137',
    ],
    texts: [
      ['Hadis', 'Buhârî, Ezân, 87', 'Sehl b. Sa’d: İnsanlara namazda sağ eli sol kol üzerine koymaları emrolunurdu.'],
      ['Hadis', 'Ebû Dâvûd, Salât, 118', 'Hz. Ali: Namazda sağ eli sol el üzerine koyup göbeğin altında tutmak sünnettendir.'],
    ],
    hanefi: [
      'Erkekler göbek altında, kadınlar göğüs üzerinde bağlar (sünnet).',
      'Hanefîlere göre erkekler sağ elle sol bileği kavrayarak göbek altında, kadınlar ise tesettüre daha uygun biçimde göğüs hizasında bağlar.',
      'Hz. Ali ve Vâil b. Hucr’dan nakledilen göbek altı rivayetleri.',
      'Göbek altı tazim ve edep duruşuna, kadınlarda göğüs hizası ise vakar ve örtünmeye en uygundur.',
      'Kâsânî, Bedâyiu’s-Sanâyi’, I, 201; İbn Âbidîn, I, 487.',
    ],
    safii: [
      'Göğüs altında ve göbek üstünde, hafifçe sola meyilli bağlanır (sünnet).',
      'Şâfiî mezhebinde erkek ve kadın fark etmeksizin sağ el sol bilek üzerine konularak göğsün altında ve göbeğin üstünde (kalp hizasına yakın) tutulur.',
      'İbn Huzeyme’deki göğüs rivayeti ile göbek üstü rivayetlerinin uzlaştırılması.',
      'Ellerin en şerefli uzuv olan kalbin hizasında tutulması huşûyu pekiştirir.',
      'Nevevî, el-Mecmû’, III, 313–315.',
    ],
    maliki: [
      'Meşhur görüşe göre farzlarda yanlara salınır (irsâl); nafilede bağlanabilir.',
      'Mâlikî mezhebinde Müdevvene’ye dayanan meşhur uygulamaya göre farz namazlarda elleri yanlara salmak menduptur; Muvatta’daki rivayete göre kabz da caizdir.',
      'Medine ehlinin yaygın ameli ve İmam Mâlik’in Müdevvene’deki değerlendirmesi.',
      'Farz namazda ellerin üzerine dayanma (itimad) görüntüsünden sakınmak amaçlanmıştır.',
      'Sahnûn, el-Müdevvene, I, 169; Desûkî, I, 250.',
    ],
    hanbeli: [
      'Göbek altında bağlamak sünnettir (göbek üstü rivayeti de vardır).',
      'Hanbelî mezhebinde meşhur görüş sağ eli sol bilek üzerine koyup göbeğin altında tutmaktır; göbek üstünde tutmaya dair ikinci bir rivayet de bulunur.',
      'Hz. Ali’nin göbek altı rivayeti ve Sehl b. Sa’d hadisi.',
      'Sünnet olan kabz fiilini sahâbenin yaygın uyguladığı biçimde eda etmek esastır.',
      'İbn Kudâme, el-Muğnî, II, 140–142.',
    ],
    contemporaryNote:
      'Hac, umre ve uluslararası cemaatlerde ellerin farklı biçimde tutulması tamamen sünnet içi zenginlik olup hiçbir mezhepte namazın sıhhatine engel teşkil etmez.',
    kaideIds: ['kaide-36', 'kaide-17', 'kaide-2'],
  }),
  buildMesele({
    id: 'namazda-reful-yedeyn',
    code: 'FIK-38',
    title: 'Namazda Rükûa Giderken ve Kalkarken Elleri Kaldırmak (Ref‘u’l-Yedeyn)',
    arabicTitle: 'رفع اليدين عند الركوع والرفع منه في الصلاة',
    domain: 'İbadet',
    summary:
      'İftitah tekbiri dışında rükûa eğilirken ve rükûdan kalkarken elleri kaldırmanın sünnet olup olmadığı konusunda Kûfe ve Hicaz hadis rivayetlerinin tercihi.',
    introProse:
      'İftitah tekbirinde elleri kaldırmanın sünnet olduğunda ittifak vardır. Rükû geçişlerinde ellerin tekrar kaldırılıp kaldırılmayacağı, İbn Ömer hadisi ile İbn Mes’ûd hadisi arasındaki teâruzun nasıl çözüleceği meselesine dayanır.',
    quote: [
      'Rükûda elleri kaldırmak namazın sıhhatine tesir etmeyen sünnet ihtilaflarındandır; tercih Kûfe ve Medine rivayet usûlünden doğar.',
      'Nevevî, el-Mecmû’, III, 405',
    ],
    texts: [
      ['Hadis', 'Buhârî, Ezân, 83', 'İbn Ömer: Resûlullah namaza başlarken, rükûa giderken ve rükûdan kalkarken ellerini omuz hizasına kaldırırdı.'],
      ['Hadis', 'Ebû Dâvûd, Salât, 116', 'İbn Mes’ûd: Size Resûlullah’ın namazını kıldırayım mı? Namaz kıldı ve ellerini sadece ilk tekbirde kaldırdı.'],
    ],
    hanefi: [
      'Sadece iftitah tekbirinde kaldırılır; rükû geçişlerinde kaldırılmaz.',
      'Hanefîlere göre eller yalnızca iftitah, vitir kunutu ve bayram zevâid tekbirlerinde kaldırılır; rükûa giderken ve kalkarken kaldırılmaz.',
      'İbn Mes’ûd ve Berâ b. Âzib hadisleri ile Hulefâ-i Râşidîn’in Kûfe’deki uygulamaları.',
      'İbn Mes’ûd namazın son dönem şeklini nakletmiştir; namazda asıl olan sükûnet ve az harekettir.',
      'Merğînânî, el-Hidâye, I, 50; Tahâvî, Şerhu Meâni’l-Âsâr, I, 224.',
    ],
    safii: [
      'İftitah, rükûa gidiş, rükûdan kalkış ve 2. rekâttan kalkışta sünnettir.',
      'Şâfiî mezhebine göre namazda bu dört yerde elleri omuz hizasına kaldırmak müekked sünnettir.',
      'Buhârî ve Müslim’de İbn Ömer ve Mâlik b. Huveyris’ten gelen çok sayıdaki sahih hadis.',
      'Müsbit (yaptı diyen) râvînin fazlalık bilgisi nâfî (yapmadı diyen) râvîye tercih edilir.',
      'Nevevî, el-Mecmû’, III, 399–406.',
    ],
    maliki: [
      'Meşhur görüşte yalnızca iftitah tekbirinde kaldırılır.',
      'Mâlikî mezhebinde Müdevvene kaynaklı meşhur uygulamaya göre eller yalnızca iftitah tekbirinde kaldırılır.',
      'Medine ehlinin istikrarlı uygulaması ve Mücâhid’in İbn Ömer’den son dönem nakli.',
      'Medine ameli, hangi fiilin sürekli tatbik edildiğini gösteren en güçlü karinedir.',
      'Sahnûn, el-Müdevvene, I, 165; İbn Rüşd, I, 134.',
    ],
    hanbeli: [
      'İftitahta, rükûa giderken, rükûdan kalkarken ve ilk teşehhüdden kalkarken sünnettir.',
      'Hanbelî mezhebine göre bu dört geçişte elleri kaldırmak sahih sünnetle sabittir.',
      'İbn Ömer, Hz. Ali ve Vâil b. Hucr’dan gelen sahih rivayetler.',
      'Sahâbenin çoğunluğunun bunu ömrünün sonuna kadar sürdürmesi nesh iddiasını geçersiz kılar.',
      'İbn Kudâme, el-Muğnî, II, 171–176.',
    ],
    contemporaryNote:
      'Sünnet çerçevesindeki bu farklılıkların namazın sıhhatine hiçbir etkisi yoktur; farklı mezheplerden müslümanların bir arada cemaat oluşturmasında hoşgörü esastır.',
    kaideIds: ['kaide-2', 'kaide-17', 'kaide-36'],
  }),
  buildMesele({
    id: 'vitir-namazinin-hukmu',
    code: 'FIK-39',
    title: 'Vitir Namazının Hükmü, Rekât Sayısı ve Kunut Duası',
    arabicTitle: 'حكم صلاة الوتر وعدد ركعاتها والقنوت فيها',
    domain: 'İbadet',
    summary:
      'Vitir namazının vacip mi yoksa müekked sünnet mi olduğu, tek selamla 3 rekât mı yoksa 2+1 şeklinde mi kılınacağı ve kunutun zamanı.',
    introProse:
      'Vitir namazı, Hanefî usûlündeki farz–vacip ayrımının en meşhur tezahürüdür. Diğer üç mezhep zannî delille sabit olan nebevî emri müekked sünnet sayarken, Hanefîler vacip kategorisine yerleştirip kazasını gerekli görmüştür.',
    quote: [
      'Şüphesiz Allah size bir namaz daha ziyade kıldı; o da vitirdir. Onu yatsı ile fecir arasında kılınız.',
      'Ebû Dâvûd, Vitr, 2; Tirmizî, Vitr, 2',
    ],
    texts: [
      ['Hadis', 'Buhârî, Vitr, 1', 'Gece namazı ikişer ikişerdir; sabahın girmesinden endişe ettiğinde bir rekât kıl, kıldıklarını tekler.'],
      ['Hadis', 'Ebû Dâvûd, Vitr, 2', 'Vitir haktır; kim vitri kılmazsa bizden değildir.'],
    ],
    hanefi: [
      'Vaciptir, kazası gerekir; tek selamla 3 rekât kılınır, kunut 3. rekâtta rükûdan öncedir.',
      'Hanefîlere göre vitir vaciptir ve kaçırıldığında kaza edilir. Akşam gibi tek selamla 3 rekât kılınır; 3. rekâtta rükûdan önce yıl boyu kunut duası okunur.',
      'Hz. Peygamber’in vitri hiç terk etmemesi ve Übey b. Ka’b’ın rükû öncesi kunut rivayeti.',
      'Haber-i vâhidle sabit olan kesin emir, farz derecesine çıkmasa da vacip hükmünü doğurur.',
      'Merğînânî, el-Hidâye, I, 66; Kâsânî, I, 270–275.',
    ],
    safii: [
      'Müekked sünnettir; en az 1, kemâli 3 (2+1), en çok 11 rekâttır; kunut Ramazan’ın son yarısındadır.',
      'Şâfiî mezhebine göre vitir en faziletli müekked sünnettir. Ayrı selamla 2+1 şeklinde kılınması efdaldir; kunut yalnız Ramazan’ın son yarısında rükûdan sonra okunur.',
      'Bedevi sahâbîye beş vakit dışında farz olmadığı cevabı ile gece namazı hadisi.',
      'Farz namazların beş vakit olduğu kesin nassla sabit olduğundan vitir vacip değil müekked sünnettir.',
      'Nevevî, el-Mecmû’, IV, 10–28.',
    ],
    maliki: [
      'Müekked sünnettir; şef’ (2 rekât) ardından ayrı selamla 1 rekât kılınır; vitirde kunut yoktur.',
      'Mâlikî mezhebinde vitir 1 rekât olup öncesinde ayrı selamla en az 2 rekât şef’ namazı kılınması sünnettir; vitirde kunut okunmaz.',
      'İbn Ömer’in şef’ ile vitrin arasını selamla ayırması ve Medine ameli.',
      'Akşam namazına benzememesi için iki rekâtta selam verilerek tek rekât ayrılır.',
      'İbn Rüşd, Bidâyetü’l-Müctehid, I, 199–205; Desûkî, I, 315.',
    ],
    hanbeli: [
      'Müekked sünnettir; 1–11 rekât arası (tercihen 2+1) kılınır; yıl boyu rükûdan sonra kunut okunur.',
      'Hanbelîlere göre vitir çok kuvvetli bir sünnet olup kasten terki adaleti zedeler; yıl boyunca rükûdan sonra kunut okunur.',
      'Hz. Hasan’a öğretilen kunut duası ve Hz. Peygamber’in gece namazı hadisi.',
      'Farz olmamakla birlikte nebevî devamlılık vitri sünnetlerin zirvesine taşır.',
      'İbn Kudâme, el-Muğnî, II, 580–596.',
    ],
    contemporaryNote:
      'Ramazan gecelerinde teravih sonrası Hanefî (tek selamla 3 rekât) ve Şâfiî/Hanbelî (2+1 rekât) uygulamalarının her ikisi de muteber sünnet zeminine dayanır.',
    kaideIds: ['kaide-2', 'kaide-17', 'kaide-36'],
  }),
  buildMesele({
    id: 'cemaatle-namazin-hukmu',
    code: 'FIK-40',
    title: 'Beş Vakit Namazı Cemaatle Kılmanın Hükmü',
    arabicTitle: 'حكم صلاة الجماعة في الصلوات الخمس',
    domain: 'İbadet',
    summary:
      'Özürsüz erkekler için beş vakit farz namazı cemaatle kılmanın farz-ı ayn mı, farz-ı kifâye mi yoksa müekked sünnet mi olduğu üzerine dört mezhebin delil tahlili.',
    introProse:
      'Cemaatle namazın İslam’ın en büyük şiarlarından biri olduğunda ittifak vardır. Mezheplerin ihtilafı, cemaate katılmayanlara yönelik hadislerdeki tehdit ifadelerinin hangi fıkhî hüküm basamağına hamledileceği noktasındadır.',
    quote: [
      'Cemaatle kılınan namaz, tek başına kılınan namazdan yirmi yedi derece daha faziletlidir.',
      'Buhârî, Ezân, 30; Müslim, Mesâcid, 249',
    ],
    texts: [
      ['Ayet', 'Nisâ Sûresi, 4/102', 'Sen de içlerinde bulunup onlara namaz kıldırdığında, onlardan bir grup seninle birlikte namaza dursun.'],
      ['Hadis', 'Buhârî, Ezân, 29', 'Namaz için kamet getirilmesini emredeyim, sonra cemaate gelmeyenlerin evlerine gidip üzerlerine yakayım diye düşündüm.'],
    ],
    hanefi: [
      'Vacip kuvvetinde müekked sünnettir; tek başına kılınan namaz sahihtir.',
      'Hanefî mezhebinde ağırlıklı müftâ bih görüş cemaatin vacip derecesinde müekked sünnet (sünnet-i hüdâ) olduğudur; özürsüz alışkanlık hâlinde terki günahtır ancak münferit namaz geçerlidir.',
      '27 derece fazilet hadisi; mukayese için münferit namazın da sahih olması gerekir.',
      'Ev yakma tehdidi münafıkların cuma ve yatsı/sabah cemaatinden geri kalmasıyla ilgilidir.',
      'Kâsânî, Bedâyiu’s-Sanâyi’, I, 155; İbn Âbidîn, I, 552.',
    ],
    safii: [
      'Mukîm erkekler için farz-ı kifâyedir; tek başına kılanın namazı sahihtir.',
      'Şâfiî mezhebinde Nevevî’nin tercih ettiği sahih görüşe göre cemaat bir beldede şiarı yaşatmak üzere farz-ı kifâyedir; hiç kurulmazsa tüm belde halkı sorumlu olur.',
      'Nisâ 4/102 korku namazı ayeti ve üç kişinin bulunduğu yerde cemaat emri hadisi.',
      'Farz-ı kifâye hükmü hem toplumsal şiarı korur hem de münferit namazın sıhhatini zedelemez.',
      'Nevevî, el-Mecmû’, IV, 183–191.',
    ],
    maliki: [
      'Müekked sünnettir; bir mahallede tamamen terk edilirse yönetim müdahale eder.',
      'Mâlikî mezhebinde fert bazında cemaat müekked sünnettir; tek kılanın namazı sahihtir ancak büyük bir faziletten mahrum kalır.',
      'Yirmi yedi derece fazilet hadisi ve tek kılanlara iade emri verilmemesi.',
      'Fazilet kıyası münferit namazın cevazına delâlet eder; ancak şiar terk edilemez.',
      'Desûkî, Hâşiye, I, 319; İbn Rüşd, I, 151.',
    ],
    hanbeli: [
      'Gücü yeten erkeklere farz-ı ayndır; ancak özürsüz tek kılanın namazı yine de sahihtir.',
      'Hanbelî mezhebine göre özürsüz erkeğin cemaate katılması farz-ı ayndır ve terki günahtır; bununla birlikte cemaat namazın sıhhat şartı olmadığından münferit namaz geçerlidir.',
      'Korku anında dahi cemaatin emredilmesi ve âmâ sahâbî İbn Ümmü Mektûm hadisi.',
      'Savaş hâlinde bile düşmeyen cemaat yükümlülüğü, güven hâlinde her erkek için aynî vecibedir.',
      'İbn Kudâme, el-Muğnî, III, 5–10.',
    ],
    contemporaryNote:
      'Yoğun mesai, hastalık, salgın veya mescid uzaklığı bütün mezheplerde cemaati terk için meşru özürdür; evde aile fertleriyle cemaat oluşturmak da fazileti kazandırır.',
    kaideIds: ['kaide-17', 'kaide-18', 'kaide-21'],
  }),
  buildMesele({
    id: 'kaza-namazlarinda-tertip',
    code: 'FIK-41',
    title: 'Kaza Namazlarında Tertip ve Kasten Terk Edilen Namazın Kazası',
    arabicTitle: 'الترتيب في قضاء الفوائت وقضاء الصلاة المتروكة عمداً',
    domain: 'İbadet',
    summary:
      'Kaza borcu ile vakit namazı arasında sıraya (tertip) uymanın şart olup olmadığı, tertibin kaç vakitte düştüğü ve kasten terk edilen namazın kazası.',
    introProse:
      'Unutma veya uykuyla kaçırılan namazın kazası sahih hadisle sabittir. Mezhepler, kaza borcu varken vakit namazını ondan önce kılmanın geçerliliği (tertip) ve çok sayıda kaza borcunda bu şartın düşüp düşmeyeceği hususunda ayrışmıştır.',
    quote: [
      'Kim bir namazı unutursa onu hatırladığında kılsın; bunun bundan başka kefareti yoktur.',
      'Buhârî, Mevâkît, 37; Müslim, Mesâcid, 314',
    ],
    texts: [
      ['Hadis', 'Buhârî, Mevâkît, 36', 'Hendek gününde güneş battıktan sonra Hz. Peygamber önce ikindiyi, ardından akşam namazını sırayla kıldı.'],
      ['Hadis', 'Buhârî, Mevâkît, 37', 'Kim bir namazı uyuyarak veya unutarak geçirirse hatırladığı an onu kılsın.'],
    ],
    hanefi: [
      'Kaza borcu 5 vakit ve altındaysa (sâhib-i tertîb) tertip farzdır; 6 vakitte düşer.',
      'Hanefîlere göre 5 vakit veya daha az kaza borcu bulunan kimsenin, hatırladığı ve vakit geniş olduğu sürece önce kaza namazını kılması şarttır; 6 vakit olunca, unutulunca veya vakit daralınca tertip düşer.',
      'Hendek günü tertipli kaza uygulaması ve İbn Ömer’in tertibe dair kavli.',
      'Vakitlerin sırası ibadet düzeninin parçasıdır; ancak 6 vakitte tekerrür ve meşakkat doğacağından kolaylıkla düşer.',
      'Merğînânî, el-Hidâye, I, 75; İbn Âbidîn, II, 64–72.',
    ],
    safii: [
      'Tertip şart değil müstehaptır; özürsüz terk edilen namazın hemen kazası vaciptir.',
      'Şâfiî mezhebine göre kaza namazlarıyla vakit namazı arasında tertip sünnettir; terk edilse de kılınan vakit namazı sahihtir.',
      'Her vaktin namazının kendi sebebiyle müstakil olarak farz olması.',
      'Bir namazın sıhhati başka bir namazın edasına bağlı kılınamaz; Hendek uygulaması fiilî sünnettir.',
      'Nevevî, el-Mecmû’, III, 68–74.',
    ],
    maliki: [
      'Hatırlandığı sürece ve az sayıda (5 vakit ve altı) iken tertip vaciptir.',
      'Mâlikî mezhebinde 5 vakit ve daha az kaza borcunda vakit genişse tertip şarttır; unutma veya vaktin çıkma endişesi hâlinde düşer.',
      'Hendek hadisi ve sahâbenin az sayıda kaçırılan namazlarda sırayı koruması.',
      'Az sayıda borçta tertip kolayca korunur; çok sayıda ise meşakkat sebebiyle düşer.',
      'Desûkî, Hâşiye, I, 265–268.',
    ],
    hanbeli: [
      'Sayı sınırı olmaksızın tertip vaciptir; yalnız unutma veya vakit darlığında düşer.',
      'Hanbelî mezhebine göre kaza sayısı kaç olursa olsun vakit namazından önce tertiple kılınması vaciptir; yalnız unutma, cehalet veya mevcut vaktin çıkması korkusuyla düşer.',
      'Hendek savaşındaki tertip uygulaması ve namazın vakit nizamı.',
      'Vakit tertibi aslî nizamdır; somut özür olmadıkça bozulamaz.',
      'İbn Kudâme, el-Muğnî, II, 332–340.',
    ],
    contemporaryNote:
      'Dört mezhebin tamamı bilerek terk edilen namazların tövbe ile birlikte kaza edilmesinin farz olduğunda ittifak eder; çok yıllık kaza borcu bulunanlar her vakitle birlikte planlı kaza kılarak zimmetlerini temizleyebilir.',
    kaideIds: ['kaide-17', 'kaide-18', 'kaide-21'],
  }),
  buildMesele({
    id: 'kadinlarin-ziynet-altin-zekati',
    code: 'FIK-42',
    title: 'Kadınların Kullanılan Ziynet Eşyalarının Zekâtı',
    arabicTitle: 'زكاة الحلي المباح المستعمل للنساء',
    domain: 'İbadet',
    summary:
      'Kadınların mübah ölçülerde süslenmek için kullandıkları altın ve gümüş ziynet eşyalarının nisap miktarına ulaştığında zekâta tâbi olup olmadığı.',
    introProse:
      'Altın ve gümüş işlenip kadınların fiilen kullandığı mübah takıya dönüştüğünde, kişisel kullanım eşyası (havâyic-i asliyye) mı sayılır yoksa nakit/kıymet vasfını koruyup zekâta tâbi mi kalır? Bu soruda Hanefîler ile cumhur arasında belirgin bir ayrım vardır.',
    quote: [
      'Altın ve gümüş hilkaten kıymet ve ticaret aracıdır; şekil değişikliği onların aslî servet vasfını ortadan kaldırır mı?',
      'Kâsânî, Bedâyiu’s-Sanâyi’, II, 16',
    ],
    texts: [
      ['Ayet', 'Tevbe Sûresi, 9/34', 'Altın ve gümüşü biriktirip Allah yolunda infak etmeyenleri elem verici bir azapla müjdele.'],
      ['Hadis', 'Ebû Dâvûd, Zekât, 4', 'Kolunda iki kalın altın bilezik bulunan kadına Hz. Peygamber: "Bunların zekâtını veriyor musun?" diye sordu.'],
      ['İcmâ / Eser', 'Muvatta’, Zekât, 10', 'Hz. Âişe, himayesindeki yetim kızların taktıkları ziynet eşyalarından zekât vermezdi.'],
    ],
    hanefi: [
      'Nisaba (80,18 g altın) ulaşan tüm altın/gümüş ziynetlerden zekât farzdır.',
      'Hanefîlere göre ister kullanılsın ister saklansın nisaba ulaşan ve üzerinden bir kamerî yıl geçen altın ve gümüş ziynetlerin %2,5 zekâtı verilmelidir.',
      'Tevbe 9/34 ayetinin umumî lafzı ve iki altın bilezik takan kadın hadisi.',
      'Altın ve gümüş yaratılış itibarıyla mübadele aracı (semen) ve potansiyel sermayedir; takı şekli bunu değiştirmez.',
      'Merğînânî, el-Hidâye, I, 106; Kâsânî, II, 16.',
    ],
    safii: [
      'Mübah ve israfa kaçmayan kullanılan ziynet eşyalarında zekât gerekmez.',
      'Şâfiî mezhebinde sahih görüşe göre kadının süslenmek için kullandığı ve örfen israfı aşmayan altın/gümüş takılar zekâttan muaftır; yatırım veya biriktirme amaçlıysa zekât gerekir.',
      'Hz. Âişe, İbn Ömer, Câbir ve Enes b. Mâlik’in kullanılan takıdan zekât vermemeleri.',
      'Kişisel kullanıma tahsis edilen takı, elbise ve ev eşyası gibi nemâ (artış) vasfını kaybeder.',
      'Nevevî, el-Mecmû’, VI, 31–44.',
    ],
    maliki: [
      'Fiilen kullanılan mübah takılarda zekât yoktur; biriktirme amaçlıysa farzdır.',
      'Mâlikî mezhebine göre normal süslenme amacıyla kullanılan veya ödünç verilen mübah takılar zekâttan muaftır; servet saklama amaçlı olanlar ise zekâta tâbidir.',
      'Muvatta’da nakledilen Hz. Âişe ve İbn Ömer uygulaması ile Medine ameli.',
      'Zekât artıcı (nâmî) servetten alınır; kişisel kullanıma ayrılan eşya ticaret alanı dışındadır.',
      'Sahnûn, el-Müdevvene, I, 365; Desûkî, I, 471.',
    ],
    hanbeli: [
      'Meşhur görüşte kullanılan mübah ziynetten zekât gerekmez; ihtiyatla vermek efdaldir.',
      'Hanbelî mezhebinde ağırlıklı görüşe göre takmak veya ödünç vermek için edinilen mübah takılar muaftır; yatırım, kira veya saklama niyeti varsa zekât gerekir.',
      'Beş büyük sahâbînin (Âişe, İbn Ömer, Câbir, Esmâ, Enes) ittifaklı uygulaması.',
      'Mübah kişisel kullanıma ayrılan mal temel ihtiyaç eşyası hükmündedir.',
      'İbn Kudâme, el-Muğnî, IV, 220–226.',
    ],
    contemporaryNote:
      'Türkiye’de düğün takıları hem ziynet hem ailevî birikim aracı olduğundan, Diyanet İşleri Yüksek Kurulu fakirlerin hakkını gözeten Hanefî görüşü doğrultusunda nisabı aşan altın ziynetlerin zekâtının verilmesini tercih etmektedir.',
    kaideIds: ['kaide-2', 'kaide-36', 'kaide-19'],
  }),
  buildMesele({
    id: 'toprak-urunleri-ve-osur',
    code: 'FIK-43',
    title: 'Toprak Ürünlerinin Zekâtı (Öşür): Nisap ve Ürün Kapsamı',
    arabicTitle: 'زكاة الزروع والثمار والنصاب فيما أخرجته الأرض',
    domain: 'İbadet',
    summary:
      'Ziraî ürünlerde öşrün yalnızca depolanabilen temel gıdalardan mı yoksa yerden çıkan her mahsulden mi alınacağı ve 5 vesk (~653 kg) nisabının şart olup olmadığı.',
    introProse:
      'Yağmurla sulanan ürünlerde %10, masrafla sulananlarda %5 öşür verileceği sabittir; ancak hangi bitkilerin bu kapsama girdiği ve 5 vesk nisabının bulunup bulunmadığı Ebû Hanîfe ile cumhur arasında mühim bir iktisadî-fıkhî ihtilaftır.',
    quote: [
      'Hasat günü hakkını verin ve israf etmeyin.',
      'En’âm Sûresi, 6/141',
    ],
    texts: [
      ['Hadis', 'Buhârî, Zekât, 55', 'Yağmur ve pınar sularıyla sulananlarda onda bir, taşıma suyla sulananlarda yirmide bir vardır.'],
      ['Hadis', 'Buhârî, Zekât, 4', 'Beş veskten (takriben 653 kg) az üründe zekât yoktur.'],
    ],
    hanefi: [
      'Ebû Hanîfe’ye göre nisap şartı yoktur ve sebze-meyve dâhil her mahsulden öşür alınır.',
      'İmam Ebû Hanîfe’ye göre 5 vesk nisabı aranmaz ve ziraat amaçlı yetiştirilen her mahsul (sebze, meyve, pamuk, fındık, çay) öşre tâbidir. İmâmeyn ise depolanabilirlik ve 5 vesk nisabını şart koşar.',
      'En’âm 6/141 ayetinin ve öşür hadisinin ürün ayrımı yapmayan umumî lafzı.',
      'Yüksek gelir getiren sebze ve sanayi bitkilerinin muaf tutulması zekât adaletiyle bağdaşmaz.',
      'Merğînânî, el-Hidâye, I, 108–110; Kâsânî, II, 58–63.',
    ],
    safii: [
      'Yalnızca temel gıda (kût) olup kurutulup saklanabilen ürünlerde ve 5 vesk nisabıyla farzdır.',
      'Şâfiîlere göre öşür yalnız temel besin olarak tüketilip saklanabilen hububat, bakliyat, hurma ve kuru üzümde 5 vesk nisabıyla farzdır; taze sebze-meyvede yoktur.',
      '"Beş veskten azında zekât yoktur" hadisi ve Medine’de sebzelerden zekât alınmaması.',
      'Vesk (ölçek) yalnız kuru ve depolanabilir temel gıdalar için geçerlidir.',
      'Nevevî, el-Mecmû’, V, 444–464.',
    ],
    maliki: [
      'Saklanabilen temel gıdalar, zeytin ve yağlı tohumlarda 5 vesk nisabıyla farzdır.',
      'Mâlikî mezhebi 5 vesk nisabını ve kurutulup saklanabilir temel gıda şartını benimser; buna zeytin ve susam gibi yağ çıkarılan mahsulleri de ekler.',
      'Medine tarım uygulaması ve sahâbenin sebzelerden öşür almaması.',
      'Dayanıklı gıda ve yağ mahsulleri zekâtın tahsil ve dağıtımına elverişlidir.',
      'Sahnûn, el-Müdevvene, I, 388; Desûkî, I, 447.',
    ],
    hanbeli: [
      'Ölçülüp saklanabilen bütün hububat, bakliyat ve kuru meyvelerde 5 vesk nisabıyla farzdır.',
      'Hanbelîlere göre temel gıda olmasa bile ölçekle ölçülüp kurutularak saklanabilen tüm tarım ürünleri (badem, fındık, fıstık, hububat) 5 vesk nisabıyla öşre tâbidir.',
      'Beş vesk hadisindeki ölçek kaydı ve saklanabilirlik vasfı.',
      'Ölçülebilirlik ve dayanıklılık, nisap hesabının pratik kıstasıdır.',
      'İbn Kudâme, el-Muğnî, IV, 154–166.',
    ],
    contemporaryNote:
      'Modern seracılık, çay, fındık ve meyve bahçelerinde yüksek gelir elde edildiğinden çağdaş zekât kurulları Ebû Hanîfe’nin ürün kapsamı ile cumhurun 5 vesk nisabını ve temel üretim masraflarının düşülmesini birlikte değerlendirmektedir.',
    kaideIds: ['kaide-36', 'kaide-17', 'kaide-19'],
  }),
  buildMesele({
    id: 'zekatin-kiymet-olarak-odenmesi',
    code: 'FIK-44',
    title: 'Zekâtın ve Fitrenin Aynî Yerine Nakdî (Kıymet) Olarak Ödenmesi',
    arabicTitle: 'إخراج القيمة في الزكاة وزكاة الفطر',
    domain: 'İbadet',
    summary:
      'Ticaret malları, tarım ürünleri, hayvanlar ve fıtır sadakasında bizzat malın kendisi yerine piyasa bedelinin nakit para (kıymet) olarak ödenmesinin cevazı.',
    introProse:
      'Zekâtın temel gayesi fakirin zaruri ihtiyacını gidermektir (iğnâu’l-fakîr). Bu maksatta nasslarda sayılan cinslerin bizzat teslimi mi zorunludur, yoksa nakit karşılığını (kıymet) vermek de sahih midir? Bu soru teabbüd ile ta’lîl dengesinin en canlı örneğidir.',
    quote: [
      'Fakirin ihtiyacını gidermede nakit para, her türlü ihtiyaca dönüşebilme özelliğiyle çoğu zaman malın kendisinden daha elverişlidir.',
      'Serahsî, el-Mebsût, II, 156',
    ],
    texts: [
      ['Hadis', 'Buhârî, Zekât, 41 (Muallak)', 'Muâz b. Cebel Yemen halkına: "Bana arpa ve mısır yerine kumaş getirin; bu sizin için daha kolay, Medine’deki muhacirler için daha faydalıdır" dedi.'],
      ['Hadis', 'Buhârî, Zekât, 70', 'Resûlullah (s.a.v.) fıtır sadakasını bir sâ’ hurma veya bir sâ’ arpa olarak farz kıldı.'],
    ],
    hanefi: [
      'Zekâtta ve fıtır sadakasında kıymet (nakit bedel) ödemek mutlak olarak caizdir.',
      'Hanefîlere göre hayvan, tarım ürünü ve fıtır sadakasında bizzat malın kendisi yerine o günkü piyasa değeri kadar nakit para vermek tamamen caiz, hatta fakirin ihtiyacına göre daha faziletlidir.',
      'Muâz b. Cebel’in Yemen uygulaması ve Ömer b. Abdülazîz’in fitreyi dirhem olarak tahsil ettirmesi.',
      'Zekâtın illeti fakiri zenginleştirmek/ihtiyacını gidermektir; nakit para bunu eksiksiz gerçekleştirir.',
      'Kâsânî, Bedâyiu’s-Sanâyi’, II, 41–43; Serahsî, II, 156.',
    ],
    safii: [
      'Kıymet ödemek caiz değildir; nassın belirlediği cinsten aynî olarak verilmelidir.',
      'Şâfiî mezhebine göre ticaret malları dışındaki zekât ve fıtır sadakasında kıymet ödemek sahih değildir; fitrede ülkenin temel gıda maddesinden bir sâ’ aynî verilmelidir.',
      'Hadislerde her malın zekâtının kendi cinsinden açıkça tayin edilmiş olması.',
      'İbadetlerde şer’in tayin ettiği cins dışına çıkmak teabbüdî sınırları aşmak olur.',
      'Nevevî, el-Mecmû’, V, 428–432; VI, 144.',
    ],
    maliki: [
      'Asıl olan aynî vermektir; meşhur görüşte kıymet sahih değildir.',
      'Mâlikî mezhebinde meşhur görüş zekât ve fitrenin nassla belirlenen cinslerden aynî olarak ödenmesidir; Eşheb gibi bazı Mâlikîler ihtiyaç hâlinde kıymete cevaz vermiştir.',
      'Medine’de fıtır sadakasının ve öşrün aynî olarak dağıtılması geleneği.',
      'Hadis metinlerindeki cins belirlemesi bir şiar olarak muhafaza edilmelidir.',
      'Desûkî, Hâşiye, I, 505; İbn Rüşd, I, 282.',
    ],
    hanbeli: [
      'Meşhur görüşte kıymet caiz değildir; İbn Teymiyye maslahat hâlinde caiz görmüştür.',
      'Hanbelî mezhebinin zâhir görüşüne göre kıymet ödemek yeterli olmaz; ancak İbn Teymiyye fakirin açık maslahatı bulunduğunda nakit ödemeyi caiz saymıştır.',
      'Fıtır ve hayvan zekâtı hadislerinin lafzî ifadeleri.',
      'İbadetlerde asıl olan nassın belirttiği şekle bağlı kalmaktır.',
      'İbn Kudâme, el-Muğnî, IV, 295–297.',
    ],
    contemporaryNote:
      'Modern şehir hayatında fakirlerin kira, fatura, ilaç ve eğitim gibi nakdî ihtiyaçları öne çıktığından dünya genelinde Hanefî mezhebinin nakit ödeme içtihadı yaygın olarak uygulanmaktadır.',
    kaideIds: ['kaide-3', 'kaide-17', 'kaide-36'],
  }),
  buildMesele({
    id: 'oructa-geceden-niyet',
    code: 'FIK-45',
    title: 'Ramazan ve Nafile Oruçlarda Niyet Vakti (Tebyît)',
    arabicTitle: 'تبييت النية في صوم رمضان وصوم التطوع',
    domain: 'İbadet',
    summary:
      'Ramazan orucu için fecrin doğuşundan önce (geceden) niyet etmenin şart olup olmadığı, gündüz kaba kuşluğa kadar niyet edilip edilemeyeceği ve tek niyetin tüm aya yetip yetmeyeceği.',
    introProse:
      'Oruçta niyetin şart olduğunda ittifak vardır; ancak niyetin geceden (tebyît) mi yoksa gündüz zeval öncesine kadar mı yapılabileceği ve Ramazan başında tek niyetin bütün aya yetip yetmeyeceği dört mezhep arasında incelikli farklar gösterir.',
    quote: [
      'Fecirden önce oruca niyet etmeyenin orucu yoktur hadisinin, edâ Ramazan orucuna mı yoksa kaza orucuna mı şâmil olduğu temel tartışma eksenidir.',
      'İbn Kudâme, el-Muğnî, IV, 336',
    ],
    texts: [
      ['Hadis', 'Ebû Dâvûd, Savm, 71', 'Hz. Hafsa: Kim fecirden önce oruca niyet etmezse onun orucu yoktur.'],
      ['Hadis', 'Müslim, Sıyâm, 170', 'Hz. Âişe: Resûlullah bir gün "Yiyecek bir şey var mı?" dedi. "Hayır" deyince "Öyleyse bugün oruçluyum" buyurdu.'],
    ],
    hanefi: [
      'Ramazan ve nafilede dahve-i kübrâya kadar niyet edilebilir; kaza için geceden şarttır.',
      'Hanefîlere göre Ramazan orucu, vakti belirli adak ve nafilede imsaktan sonra bir şey yememiş olmak şartıyla şer’î gün ortasına (dahve-i kübrâ) kadar niyet edilebilir; kaza ve kefarette geceden niyet şarttır.',
      'Âşûrâ günü kuşluk vaktinde oruca niyet emri ve Müslim’deki Hz. Âişe hadisi.',
      'Ramazan’ın vakti bizzat oruca tayin edilmiş olduğundan günün çoğunu niyetle geçirmek yeterlidir.',
      'Merğînânî, el-Hidâye, I, 118; Kâsânî, II, 85–87.',
    ],
    safii: [
      'Her farz oruç için her gece ayrı ayrı geceden niyet şarttır; nafilede zevâle kadar caizdir.',
      'Şâfiî mezhebine göre Ramazan ve kaza gibi tüm farz oruçlarda her gün için imsaktan önce niyet etmek rükündür; nafilede öğle vaktinden önceye kadar caizdir.',
      'Hz. Hafsa hadisinin mutlak lafzı.',
      'Ramazan’ın her günü müstakil bir ibadettir; bir günün bozulması diğerini bozmaz.',
      'Nevevî, el-Mecmû’, VI, 289–304.',
    ],
    maliki: [
      'Tüm oruçlarda geceden niyet şarttır; ancak Ramazan başında tek niyet tüm aya yeter.',
      'Mâlikîlere göre farz-nafile her oruçta geceden niyet şarttır; fakat Ramazan bütünleşik tek ibadet olduğundan ilk gece yapılan tek niyet (hastalık veya seferle kesilmedikçe) tüm aya yeter.',
      'Hz. Hafsa hadisinin umumî hükmü ile Ramazan’ın kesintisiz bütünlüğü.',
      'Oruç günün tamamında imsak etmektir; niyet de başlangıç anında mevcut olmalıdır.',
      'Desûkî, Hâşiye, I, 520–522; İbn Rüşd, I, 297.',
    ],
    hanbeli: [
      'Farz oruçlarda her gece niyet şarttır; nafilede gün içinde herhangi bir vakitte caizdir.',
      'Hanbelî mezhebine göre tüm farz oruçlarda her gece imsaktan önce niyet şarttır; nafilede ise yeme-içme olmadığı sürece öğleden sonra bile niyet edilebilir.',
      'Hz. Hafsa hadisinin farz oruca, Hz. Âişe hadisinin nafileye hamledilmesi.',
      'İki sahih hadis arasındaki zahirî çelişki farz–nafile ayrımıyla tutarlı biçimde uzlaştırılır.',
      'İbn Kudâme, el-Muğnî, IV, 336–344.',
    ],
    contemporaryNote:
      'Sahura kalkmak veya gece kalben yarın oruç tutacağını bilmek tüm mezheplerde niyet yerine geçer; unutanlar için Hanefî görüşü önemli bir teysîr sunar.',
    kaideIds: ['kaide-2', 'kaide-17', 'kaide-36'],
  }),
  buildMesele({
    id: 'oruc-bozma-kefareti',
    code: 'FIK-46',
    title: 'Ramazan Orucunu Kasten Bozmanın Kefareti: Yeme-İçme ile Cimâ Ayrımı',
    arabicTitle: 'كفارة إفساد صوم رمضان عمداً بالأكل والشرب أو الجماع',
    domain: 'İbadet',
    summary:
      'Ramazan orucunu mazeretsiz kasten yiyip içerek bozan kimseye sadece kaza mı, yoksa cinsel ilişkide olduğu gibi 60 gün kefaret orucunun da mı gerekeceği.',
    introProse:
      'Ramazan gündüzünde cimâ ile orucu bozmanın hem kaza hem kefaret gerektirdiğinde ittifak vardır. Asıl ihtilaf, kasten yiyip içerek orucu bozanın buna kıyas edilip edilemeyeceği, yani kefaretlerde kıyasın geçerliliği meselesidir.',
    quote: [
      'Kefaret, Ramazan ayının hürmetini kasten çiğnemenin müeyyidesi midir, yoksa yalnızca nassın zikrettiği fiile mahsus teabbüdî bir ceza mıdır?',
      'İbn Rüşd, Bidâyetü’l-Müctehid, I, 305',
    ],
    texts: [
      ['Hadis', 'Buhârî, Savm, 30', 'Ramazan’da eşiyle ilişkiye girdiğini söyleyen bedevîye Resûlullah sırasıyla azat, iki ay peş peşe oruç veya altmış fakiri doyurma kefaretini emretti.'],
      ['Hadis', 'Ebû Dâvûd, Savm, 38', 'Ramazan’da özürsüz iftar eden kimseye kefaret emredildiğine dair haber.'],
    ],
    hanefi: [
      'Özürsüz kasten yeme-içme ve cinsel ilişkide hem kaza hem kefaret gerekir.',
      'Hanefîlere göre edâ Ramazan orucunu mazeretsiz kasten gıda, su, sigara veya cimâ ile bozan kişiye kaza yanında 60 gün kefaret de vaciptir.',
      'Hadisteki hükmün illeti, Ramazan hürmetini kasten beslenme veya şehvetle çiğnemektir.',
      'Yeme-içme, orucun rüknünü ihlal ve nefsin arzusunu giderme bakımından cimâ ile aynı anlamdadır (delâletü’n-nass).',
      'Kâsânî, Bedâyiu’s-Sanâyi’, II, 97–101; Merğînânî, I, 121.',
    ],
    safii: [
      'Kefaret yalnızca cinsel ilişkiyle (cimâ) gerekir; yeme-içme yalnız kaza ve tövbe gerektirir.',
      'Şâfiî mezhebine göre kasten yiyip içerek orucu bozmak büyük günahtır, ancak sadece kaza ve tövbe gerektirir; kefaret yalnız cimâ eden erkeğe vaciptir.',
      'Sahih hadiste kefaretin yalnızca cimâ vakası üzerine varid olması.',
      'Ceza ve kefaret hükümleri kıyas yoluyla nass dışına genişletilemez.',
      'Nevevî, el-Mecmû’, VI, 330–342.',
    ],
    maliki: [
      'Kasten yeme-içme ve cimâda hem kaza hem kefaret gerekir; kefarette seçim hakkı vardır.',
      'Mâlikîler de kasten yiyip içene kefaret gerektiğini kabul eder; ayrıca kefaretin üç seçeneği (azat, 60 gün oruç, 60 fakir doyurma) arasında tertip değil tercih (tahyîr) hakkı tanır.',
      'Muvatta’daki mürsel rivayet ve Ramazan hürmetinin kasten ihlali.',
      'Her iki fiilde de ibadetin aslî rüknü kasten çiğnenmektedir.',
      'Sahnûn, el-Müdevvene, I, 275; Desûkî, I, 534.',
    ],
    hanbeli: [
      'Kefaret yalnızca cinsel ilişkiyle gerekir; kasten yeme-içmede yalnız kaza ve tövbe vardır.',
      'Hanbelî mezhebine göre kasten yiyip içen kimse büyük günah işlemiştir ve o günü kaza eder; 60 gün kefaret ise yalnız cimâ sebebiyle vacip olur.',
      'Buhârî ve Müslim’deki bedevî hadisinin yalnız cimâya tahsis edilmesi.',
      'Kefaretler ağır cezaî hükümler olduğundan yalnız nassın belirttiği sebeple sabit olur.',
      'İbn Kudâme, el-Muğnî, IV, 372–380.',
    ],
    contemporaryNote:
      'Sağlık mazeretiyle 60 gün kesintisiz kefaret orucu tutamayanların altmış fakiri doyurması (veya bedelini vermesi) dört mezhebin tamamında geçerlidir.',
    kaideIds: ['kaide-2', 'kaide-17', 'kaide-21'],
  }),
  buildMesele({
    id: 'kadinlarin-mahremsiz-hacci',
    code: 'FIK-47',
    title: 'Kadınların Mahremsiz Olarak Hac ve Umreye Gitmesi',
    arabicTitle: 'حج المرأة بدون محرم واشتراط الرفقة المأمونة',
    domain: 'İbadet',
    summary:
      'Farz hacca gidecek kadının yanında eşi veya mahremi bulunmasının şart olup olmadığı; güvenilir kadın grubu (rifka-i me’mûne) ile yolculuğun hükmü.',
    introProse:
      'Âl-i İmrân 3/97 ayeti haccın farziyetini "yoluna gücü yetenlere" bağlamıştır. Kadınlar için yol güvenliğinin yalnızca mahremle mi yoksa güvenilir kafileyle (rifka-i me’mûne) de mi sağlanabileceği klasik dönemden günümüze en sık müracaat edilen meselelerdendir.',
    quote: [
      'Kadının yolculuğunda mahrem şartının illeti, şahsın güvenliği ve onurunun korunmasıdır; güvenlik güvenilir kafileyle de hasıl olur mu?',
      'Nevevî, el-Mecmû’, VIII, 342',
    ],
    texts: [
      ['Ayet', 'Âl-i İmrân Sûresi, 3/97', 'Yoluna gücü yetenlerin o evi (Kâbe’yi) haccetmesi Allah’ın insanlar üzerindeki hakkıdır.'],
      ['Hadis', 'Buhârî, Taksîrü’s-salât, 4', 'Kadın yanında mahremi olmaksızın üç günlük yolculuğa çıkmasın.'],
      ['Hadis', 'Buhârî, Menâkıb, 25', 'Adî b. Hâtim’e: "Hîre’den yola çıkan bir kadının Allah’tan başka kimseden korkmadan tek başına Kâbe’yi tavaf ettiğini göreceksin."'],
    ],
    hanefi: [
      'Sefer mesafesinde (~90 km) eş veya mahrem şarttır; mahremsiz gitmesi caiz değildir.',
      'Hanefîlere göre Mekke’ye üç günlük mesafeden uzak olan kadına haccın edâen farz olması için eş veya mahrem şarttır; mahremsiz giderse günahkâr olur ama haccı sahih olur.',
      '"Kadın yanında mahremi olmadan üç günlük yolculuğa çıkmasın" hadisinin zahiri.',
      'Mahrem bulunması kadın için istitâat (yol güvenliği ve gücü yetme) şartının parçasıdır.',
      'Kâsânî, Bedâyiu’s-Sanâyi’, II, 123; Merğînânî, I, 134.',
    ],
    safii: [
      'Farz hacda güvenilir en az iki kadınla (nisve-i sikât) mahremsiz gidilebilir.',
      'Şâfiî mezhebine göre farz hacda güvenilir kadın grubuyla mahremsiz yolculuk caiz ve farz için yeterlidir; yol tamamen eminse tek başına farz haccı eda edebileceği görüşü de vardır.',
      'Hz. Ömer döneminde Peygamber eşlerinin güvenli kafileyle hacca gitmesi ve Adî b. Hâtim hadisi.',
      'Mahrem şartı güvenlik illeti içindir; farz ibadet güvenilir kafile varken ertelenemez.',
      'Nevevî, el-Mecmû’, VIII, 342–345.',
    ],
    maliki: [
      'Farz hacda güvenilir kafile (rifka-i me’mûne) varsa mahrem şartı aranmaz.',
      'Mâlikî mezhebine göre kadın, güvenilir erkek ve kadınlardan oluşan emin bir kafile bulduğunda mahremi olmasa da farz haccı için yola çıkabilir.',
      'Âl-i İmrân 3/97’nin umumî hükmü ile Medine’den hacca giden kadın kafilelerinin tatbikatı.',
      'Yasağın gayesi kadını yol tehlikelerinden korumaktır; güvenli kafile bu gayeyi sağlar.',
      'Desûkî, Hâşiye, II, 6; İbn Rüşd, I, 326.',
    ],
    hanbeli: [
      'Meşhur görüşte mahrem şarttır; İbn Teymiyye yol güvenliği varsa farz hacda cevaz vermiştir.',
      'Hanbelî mezhebinin zâhir görüşüne göre eş veya mahrem şarttır; İbn Teymiyye ise yol tamamen eminse farz hac için mahremsiz gidilebileceğini savunmuştur.',
      'İbn Abbas’ın "Kadın ancak mahremi ile hacca gitsin" rivayeti.',
      'Hadis mahrem şartını doğrudan hac yolculuğu bağlamında zikretmektedir.',
      'İbn Kudâme, el-Muğnî, V, 30–35.',
    ],
    contemporaryNote:
      'Günümüzde resmî hac organizasyonları ve hava yolu güvenliği sebebiyle Diyanet İşleri Yüksek Kurulu ve İslam Fıkıh Akademisi, Şâfiî ve Mâlikî mezheplerinin rifka-i me’mûne içtihadını esas alarak kadınların güvenli kafilelerle hac ve umre yapabileceğine fetva vermektedir.',
    kaideIds: ['kaide-17', 'kaide-39', 'kaide-36'],
  }),
  buildMesele({
    id: 'hacda-tavaf-abdesti',
    code: 'FIK-48',
    title: 'Kâbe’yi Tavaf Etmek İçin Abdestin Hükmü',
    arabicTitle: 'حكم الطهارة من الحدث في الطواف بالبيت',
    domain: 'İbadet',
    summary:
      'Kâbe tavafında abdestli olmanın sıhhat şartı mı yoksa ceza (dem) ile telafi edilebilen bir vacip mi olduğu üzerine dört mezhebin delil analizi.',
    introProse:
      'Tavafta abdestli olmanın gerekliliğinde mezhepler hemfikirdir; ancak özellikle izdiham ve dönüş bileti zarureti gibi hâllerde abdestsiz yapılan tavafın geçerli olup olmayacağı Hanefîler ile cumhur arasında kritik bir ayrım oluşturur.',
    quote: [
      'Kâbe’yi tavaf etmek namaz gibidir; ancak Allah tavafta konuşmayı mübah kılmıştır.',
      'Tirmizî, Hac, 112; Nesâî, Menâsik, 136',
    ],
    texts: [
      ['Ayet', 'Hac Sûresi, 22/29', 'Sonra kirlerini gidersinler, adaklarını yerine getirsinler ve Beyt-i Atîk’i tavaf etsinler.'],
      ['Hadis', 'Buhârî, Hayız, 7', 'Hz. Âişe’ye: "Hacıların yaptığı her şeyi yap; ancak temizleninceye kadar Kâbe’yi tavaf etme."'],
    ],
    hanefi: [
      'Abdest şart değil vaciptir; abdestsiz tavaf sahihtir ancak ceza (dem) gerekir.',
      'Hanefîlere göre ziyaret tavafını abdestsiz yapanın tavafı sahih olur, fakat bir koyun kurban etmesi (dem), cünüp veya hayızlı yaparsa bedene (büyükbaş) kesmesi gerekir; abdest alıp iade ederse ceza düşer.',
      'Hac 22/29 ayetinin mutlak tavaf emri; haber-i vâhidin Kur’ân’a farz şartı ilave edememesi.',
      'Hanefî usûlüne göre haber-i vâhid ayetin mutlak hükmüne farz değil vacip derecesinde kayıt ekler.',
      'Kâsânî, Bedâyiu’s-Sanâyi’, II, 129; Merğînânî, I, 146.',
    ],
    safii: [
      'Abdest ve gusül tavafın sıhhat şartıdır; abdestsiz tavaf batıldır.',
      'Şâfiî mezhebine göre tavafta küçük ve büyük hadesten taharet şarttır; tavaf sırasında abdesti bozulan kişi abdest alıp kaldığı şavttan devam eder.',
      '"Tavaf namazdır" hadisi ve Hz. Âişe’nin hayızlıyken tavaftan men edilmesi.',
      'Namazda taharet nasıl sıhhat şartıysa namaza benzetilen tavafta da sıhhat şartıdır.',
      'Nevevî, el-Mecmû’, VIII, 18–25.',
    ],
    maliki: [
      'Taharet tavafın sıhhat şartıdır; abdestsiz yapılan tavaf geçersizdir.',
      'Mâlikî mezhebine göre de tavafın sıhhati için abdestli olmak şarttır; abdesti bozulanın tavafı batıl olur ve abdest alıp baştan başlar.',
      'Tavafın namaza benzetilmesi ve Medine uygulamasının taharetsiz tavafa izin vermemesi.',
      'Kâbe’nin hürmeti ve mescid içi ibadet olması namaz taharetini gerektirir.',
      'Desûkî, Hâşiye, II, 34.',
    ],
    hanbeli: [
      'Meşhur görüşte sıhhat şartıdır; İbn Teymiyye mazeret hâlinde vacip saymıştır.',
      'Hanbelî mezhebinin zâhir görüşüne göre abdest sıhhat şartıdır; ancak İbn Teymiyye zaruret hâlinde abdestin şart olmadığını savunmuştur.',
      'Buhârî’deki Hz. Âişe hadisi ve Hz. Peygamber’in fiilî tahareti.',
      'İbadetin rükünleri nebevî beyanla bütünlük kazanır.',
      'İbn Kudâme, el-Muğnî, V, 224–228.',
    ],
    contemporaryNote:
      'Kafilesi dönmek zorunda kalan hayızlı kadınların ziyaret tavafı zaruretinde, Hanefî mezhebinin tavafı geçerli sayıp dem cezası öngören içtihadı uygulamada hayati bir çözüm sunmaktadır.',
    kaideIds: ['kaide-17', 'kaide-21', 'kaide-22'],
  }),
  buildMesele({
    id: 'seferde-oruc-tutmak-mi-bozmak-mi',
    code: 'FIK-49',
    title: 'Ramazan Yolculuğunda Oruç Tutmak mı Yoksa Bozmak mı Efdaldir?',
    arabicTitle: 'الأفضل للمسافر في رمضان: الصوم أم الفطر',
    domain: 'İbadet',
    summary:
      'Ramazan ayında yolculuğa çıkan ve oruç tutmakta zorlanmayan mükellefin oruç tutmasının (azîmet) mı yoksa ruhsatı kullanmasının mı daha faziletli olduğu.',
    introProse:
      'Bakara 2/184–185 ayetleri yolcuya orucu erteleme ruhsatı tanımıştır. Dört mezhep her iki seçeneğin de caiz olduğunda ittifak eder; ihtilaf, zorlanmayan yolcu için hangi tercihin daha faziletli olduğu üzerinedir.',
    quote: [
      'Allah azîmetlerinin yerine getirilmesini sevdiği gibi, ruhsatlarının da işlenmesini sever.',
      'Ahmed b. Hanbel, Müsned, II, 108',
    ],
    texts: [
      ['Ayet', 'Bakara Sûresi, 2/184', 'Eğer bilirseniz, oruç tutmanız sizin için daha hayırlıdır.'],
      ['Hadis', 'Buhârî, Savm, 36', 'Yolculukta oruç tutmak iyilik (birr) değildir. (Aşırı sıcakta bitkin düşen sahâbî hakkında)'],
    ],
    hanefi: [
      'Zarar ve ağır meşakkat yoksa oruç tutmak daha faziletlidir.',
      'Hanefîlere göre yolculukta ciddi zorluk yoksa oruç tutmak Ramazan bereketine erişmek ve borçtan kurtulmak için efdaldir; meşakkat varsa iftar efdaldir.',
      'Bakara 2/184’teki "Oruç tutmanız sizin için daha hayırlıdır" ayeti.',
      'Vaktinde eda, kazadan üstündür; meşakkat yoksa azîmet tercih edilir.',
      'Merğînânî, el-Hidâye, I, 125; Kâsânî, II, 96.',
    ],
    safii: [
      'Zorlanmayan için oruç tutmak, zorlanan için iftar etmek efdaldir.',
      'Şâfiî mezhebi de meşakkat çekmeyen yolcu için oruç tutmayı, zorlanan içinse iftar ruhsatını kullanmayı daha faziletli görür.',
      'Sahâbenin yolculukta bir kısmının oruç tutup bir kısmının bozması ve kimsenin diğerini ayıplamaması.',
      'Ruhsatın illeti meşakkattir; meşakkat olmadığında aslî eda önceliklidir.',
      'Nevevî, el-Mecmû’, VI, 265–269.',
    ],
    maliki: [
      'Meşakkat yoksa oruç tutmak daha faziletlidir; iftar için yolculuğun fecirden önce başlaması gerekir.',
      'Mâlikî mezhebinde güç yetiren yolcu için oruç tutmak efdaldir; ayrıca ruhsat için yolculuğa fecrin doğuşundan önce çıkılmış olması aranır.',
      'Bakara 2/184 ayeti ve Medine fakihlerinin azîmeti önceleyen uygulaması.',
      'Başlanmış bir ibadeti bozmamak ve Ramazan vaktinin faziletini korumak esastır.',
      'İbn Rüşd, Bidâyetü’l-Müctehid, I, 300; Desûkî, I, 530.',
    ],
    hanbeli: [
      'Ruhsatı kabul ederek iftar etmek (oruç tutmamak) daha faziletlidir.',
      'Hanbelîlere göre yolculukta zorluk çekmese bile yolcunun Allah’ın tanıdığı ruhsatı kabul ederek orucu ertelemesi daha faziletlidir.',
      '"Yolculukta oruç tutmak birr değildir" ve "Allah ruhsatlarının işlenmesini sever" hadisleri.',
      'Şâri’in tanıdığı kolaylıktan yüz çevirmeyip ruhsata icabet etmek sünnete daha uygundur.',
      'İbn Kudâme, el-Muğnî, IV, 348–351.',
    ],
    contemporaryNote:
      'Modern konforlu seyahatlerde bedensel meşakkat azaldığından cumhurun orucu efdal gören yaklaşımı yaygındır; uzun kıtalararası uçuş ve saat farkı zorluklarında ise Hanbelî çizgisindeki iftar ruhsatı önemini korur.',
    kaideIds: ['kaide-17', 'kaide-18', 'kaide-36'],
  }),
];
