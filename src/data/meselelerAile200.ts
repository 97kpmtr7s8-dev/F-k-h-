import type { FiqhMesele } from '../types/fiqh';
import { buildMesele } from './meseleBuilder';

export const MESELELER_AILE_200: FiqhMesele[] = [
  buildMesele({
    id: 'nisanlilik-bozulunca-hediyelerin-iadesi',
    code: 'FIK-141',
    title: 'Nişanlılık (Hıtbe) Bozulduğunda Hediyelerin ve Mehrin İadesi',
    arabicTitle: 'رد الهدايا والمهر عند العدول عن الخطبة',
    domain: 'Aile Hukuku',
    summary:
      'Nikâh akdi yapılmadan önce nişanın bozulması (udûl) hâlinde mehir olarak verilen mallar ile nişan hediyelerinin geri istenip istenemeyeceği konusunda dört mezhebin ayrımı.',
    introProse:
      'Nişanlılık (hıtbe) evlilik vaadi olup bağlayıcı bir nikâh akdi değildir. Nişan bozulduğunda mehir avansının tamamının iade edileceğinde dört mezhep ittifak etmiştir; buna karşılık nişan takıları ve hediyelerinin (şebke, altın, giyim vb.) iadesi, hediyenin “hibe” mi yoksa “evlilik şartına bağlı ivaz” mı sayıldığına göre farklılaşır.',
    quote: [
      'Nişan hediyeleri hibe hükmündedir; tüketilmeden mevcut duruyorsa Hanefîlere göre geri istenebilir, Mâlikîlere göre nişanı bozan taraf isteyemez.',
      'Vehbe ez-Zühaylî, el-Fıkhu’l-İslâmî, VII, 25',
    ],
    texts: [
      [
        'Hadis',
        'Buhârî, Hibe, 14; Müslim, Hibât, 5',
        'İbn Abbas (r.a.): “Bağışından (hibesinden) dönen kimse, kusmuğuna dönen köpek gibidir.”',
      ],
    ],
    hanefi: [
      'Mehir olarak verilenler her hâlükârda iade edilir; hediyeler ise hibe hükmündedir: Aynen duruyorsa geri istenebilir, tüketilmiş veya telef olmuşsa istenemez.',
      'Hanefî mezhebine göre nişanı kim bozarsa bozsun mehir avansı geri alınır. Nişan hediyelerinde ise hibeden dönme kuralları uygulanır: Eşya mevcut ve değişikliğe uğramamışsa (örneğin altın bilezik) geri istenebilir; yenilmiş, giyilip eskimiş veya elden çıkmışsa bedeli istenemez.',
      'Nişanlıların henüz nikâhlı eş (zevce) olmamaları sebebiyle hibeden rücû engelinin (zevciyetin) doğmamış olması.',
      'Mevcut olanın iadesi adaleti korur; tüketilenin tazminini istememek ise nişan dönemindeki tabiî ikramları korur.',
      'İbn Âbidîn, Reddü’l-Muhtâr, III, 153.',
    ],
    safii: [
      'Nişanı hangi taraf bozarsa bozsun, evlilik maksadıyla verilen hediyeler mevcutsa aynen, telef olduysa bedeliyle geri istenir.',
      'Şâfiî mezhebinde esah görüşe göre nişanlılık döneminde verilen hediyeler mutlak bağış değil, evlilik akdinin gerçekleşmesi beklentisiyle (mukâbil-i garaz) verilmiş sayılır. Evlilik gerçekleşmeyince verilen her şey iade edilir.',
      '“Alınan mal, kendisiyle amaçlanan karşılık tahakkuk etmezse iade edilir” ilkesi.',
      'Örfen hiç kimse evlenme niyeti olmadan yabancı birine yüksek değerli hediyeler vermez.',
      'Şirbînî, Muğni’l-Muhtâc, III, 198; Remlî, Nihâyetü’l-Muhtâc, VI, 204.',
    ],
    maliki: [
      'Nişanı erkek bozarsa hediyelerini geri alamaz; kadın (veya ailesi) bozarsa erkek hediyelerini aynen veya bedeliyle geri alabilir (örf veya şart yoksa).',
      'Mâlikî mezhebi hakkaniyet odaklı bir kusur/cayma ölçütü koyar: Nişanı haklı gerekçe olmadan bozan taraf karşı tarafı mağdur ettiği için hediyesini geri isteyemez; bozmayan taraf ise verdiklerini geri alır.',
      'Zararın giderilmesi (izâletü’d-darar) ve ahde vefa ilkesi.',
      'Nişanı keyfî biçimde bozanın hem karşı tarafı üzüp hem hediyeleri toplaması örfe ve hakkaniyete aykırıdır.',
      'Desûkî, Hâşiye, II, 220.',
    ],
    hanbeli: [
      'Meşhur görüşte nişan hediyeleri mutlak hibe olduğundan geri istenemez; ancak İbn Teymiyye’nin tercihine göre evlilik şartıyla verilenler iade edilir.',
      'Hanbelî mezhebinin zâhir görüşüne göre baba-çocuk ilişkisi dışında hibeden dönmek haram olduğundan hediyeler geri alınamaz (mehir hariç). İbn Teymiyye ise nişanı kadın tarafı bozarsa veya hediye örfen mehir parçasıysa iade edileceğini savunur.',
      'Buhârî ve Müslim’deki hibeden dönmeyi yasaklayan hadis.',
      'Mehir avansı ile sırf nezaket hediyesi net biçimde ayrılır.',
      'İbn Kudâme, el-Muğnî, VIII, 254; İbn Teymiyye, Mecmû’u’l-Fetâvâ, XXXII, 193.',
    ],
    contemporaryNote:
      'Türkiye’de nişan takılarının (altın, yüzük) nişanın bozulması hâlinde iadesi konusunda hem Türk Medenî Kanunu (TMK md. 122: alışılmışın dışındaki hediyelerin iadesi) hem de Din İşleri Yüksek Kurulu fetvaları, mehir ve yüksek değerli takıların iade edileceği, mutad tüketilen ikramların ise istenmeyeceği noktasında buluşur.',
    kaideIds: ['kaide-36', 'kaide-19', 'kaide-3'],
  }),

  buildMesele({
    id: 'halveti-sahihanin-mehir-ve-iddete-etkisi',
    code: 'FIK-142',
    title: 'Evlilikte Halvet-i Sahîhanın (Baş Başa Kalmanın) Mehir ve İddete Etkisi',
    arabicTitle: 'أثر الخلوة الصحيحة في استقرار المهر ووجوب العدة',
    domain: 'Aile Hukuku',
    summary:
      'Nikâh kıyıldıktan sonra eşlerin hiçbir maddî, şer’î veya tabiî engel olmaksızın kapalı bir mekânda baş başa kalmalarının (halvet-i sahîha), fiilî birleşme olmadan boşanma hâlinde tam mehir ve iddet doğurup doğurmayacağı.',
    introProse:
      'Bakara 2/237’ye göre nikâhtan sonra zifaf (mesîs) olmadan boşanan kadına belirlenen mehrin yarısı düşer ve iddet gerekmez. Ancak eşler baş başa kalıp (halvet) sonra fiilî ilişki olmadan boşandıklarını söylerlerse, bu halvetin hükmen zifaf sayılıp sayılmayacağı mezheplerin önemli aile hukuku ihtilaflarındandır.',
    quote: [
      'Râşid halifeler, kapıları kapatıp perdeleri indiren eşler için mehrin tamamlanacağına ve iddet gerekeceğine hükmetmişlerdir.',
      'Ahmed b. Hanbel, Müsned, I, 51; Beyhakî, VII, 255',
    ],
    texts: [
      [
        'Ayet',
        'Bakara Sûresi, 2/237',
        'Eğer onlara dokunmadan (zifaf olmadan) önce boşarsanız ve mehir belirlemişseniz, belirlediğinizin yarısı onlarındır.',
      ],
      [
        'İcmâ / Eser',
        'İbn Ebî Şeybe, el-Musannef, IV, 211',
        'Hz. Ömer, Hz. Ali, Zeyd b. Sâbit ve İbn Ömer: “Kapı kapanıp perde indirildiğinde tam mehir ve iddet vacip olur.”',
      ],
    ],
    hanefi: [
      'Halvet-i sahîha, hem tam mehri hem de boşanma iddetini (ihtiyaten) vacip kılar.',
      'Hanefî mezhebine göre eşler arasında hastalık, hayız, Ramazan orucu veya üçüncü kişinin varlığı gibi bir engel olmadan baş başa kalınması (halvet-i sahîha) kadının nefsini teslim etmesi (teslim-i kâmil) hükmündedir. Dolayısıyla boşanmada mehrin tamamı ödenir ve iddet gerekir.',
      'Râşid halifelerin ve çok sayıda sahâbînin icmaya yakın tatbikatı.',
      'Kadın üzerine düşen teslim borcunu tam olarak yerine getirmiştir; kocanın istifade etmemesi kadının mehir hakkını düşürmez.',
      'Merğînânî, el-Hidâye, I, 200–202.',
    ],
    safii: [
      'Yeni görüşe (cedîd) göre sırf baş başa kalmak tam mehir ve iddet doğurmaz; fiilî birleşme (duhûl) şarttır.',
      'Şâfiî mezhebinin müftâ-bih görüşüne göre eşler fiilen birleşmediklerini ikrar ediyorlarsa sırf aynı odada baş başa kalmakla mehrin yarısı düşer ve iddet gerekmez. Ancak taraflardan biri birleşme olduğunu iddia edip diğeri inkâr ederse yeminle hükmedilir.',
      'Bakara 2/237 (“dokunmadan önce”) ve Ahzâb 33/49 (“dokunmadan boşarsanız iddet yoktur”) ayetlerinin sarih lafzı.',
      'Kur’ân’da hüküm açıkça “dokunma/birleşme” (mesîs) fiiline bağlanmıştır; sırf halvet bu fiilin yerini tutmaz.',
      'Nevevî, Ravzatü’t-Tâlibîn, VII, 288–291.',
    ],
    maliki: [
      'Eşler baş başa kalıp birleşme olmadığını kabul ediyorlarsa sırf halvetle tam mehir sabit olmaz (bir yıl birlikte kalma hariç); ancak ihtiyat olarak iddet gerekir.',
      'Mâlikî mezhebine göre halvet tek başına tam mehri doğurmaz (meğer ki aradan bir yıl geçmiş veya kadın birleşme iddiasında bulunmuş olsun). Buna karşılık nesebin korunması amacıyla halvetten sonra boşanan kadının iddet beklemesi vaciptir.',
      'Bakara 2/237 ayeti ile nesep güvenliği (ihtiyat fi’l-ensâb) ilkesi.',
      'Mehir malî bir haktır ve gerçek birleşmeye bağlıdır; iddet ise Allah hakkı ve nesep emniyeti olduğu için ihtiyat esas alınır.',
      'İbn Rüşd, Bidâyetü’l-Müctehid, II, 22; Desûkî, Hâşiye, II, 307.',
    ],
    hanbeli: [
      'Halvet-i sahîha (hissî engel yoksa) hem tam mehri hem de iddeti vacip kılar.',
      'Hanbelî mezhebi de Hanefîler gibi sahâbe icmaına dayanarak halvet-i sahîhayı zifaf hükmünde sayar. Boşanma hâlinde kadın mehrin tamamına hak kazanır ve iddet bekler (hatta ric’î talâk hükmü işler).',
      'Hz. Ömer, Hz. Osman, Hz. Ali ve Zeyd b. Sâbit’in aynı yöndeki kazâları ve hiçbir sahâbînin buna muhalefet etmemesi.',
      'Kadının şeref ve mahremiyetini koruyan bu hüküm, kötü niyetli “dokunmadım” iddialarının önünü keser.',
      'İbn Kudâme, el-Muğnî, X, 150–157.',
    ],
    contemporaryNote:
      'Günümüzde resmî veya dinî nikâh kıyılıp düğün yapılmadan önce eşlerin uzun süre yalnız görüşmesi ve ardından ayrılması durumunda yaşanan mehir ve iddet uyuşmazlıklarında Hanefî–Hanbelî halvet ölçütü belirleyici olmaktadır.',
    kaideIds: ['kaide-4', 'kaide-19', 'kaide-36'],
  }),

  buildMesele({
    id: 'sigar-berdel-nikahinin-hukmu',
    code: 'FIK-143',
    title: 'Şiğâr (Berdel / Mehirsiz Karşılıklı Evlendirme) Nikâhının Hükmü',
    arabicTitle: 'حكم نكاح الشغار',
    domain: 'Aile Hukuku',
    summary:
      'İki velinin, aralarında mehir olmaksızın “kızımı/kız kardeşimi sana vermem karşılığında sen de kızını/kız kardeşini bana ver” şeklinde kurdukları berdel (şiğâr) nikâhının bâtıl mı yoksa mehr-i misille sahih mi olduğu.',
    introProse:
      'Câhiliye döneminden kalma bir âdet olan ve kadının mehir hakkını elinden alarak onu bir takas unsuruna dönüştüren şığâr (berdel) nikâhı Hz. Peygamber (s.a.v.) tarafından kesin olarak yasaklanmıştır. Mezhepler bu yasağın akdi tamamen geçersiz (bâtıl) mi kıldığı yoksa akdin sahih olup yalnız mehr-i misil mi gerektirdiği konusunda ayrılır.',
    quote: [
      'İslam’da şiğâr (mehirsiz karşılıklı evlendirme) yoktur.',
      'Buhârî, Nikâh, 29; Müslim, Nikâh, 57',
    ],
    texts: [
      [
        'Hadis',
        'Buhârî, Nikâh, 29; Müslim, Nikâh, 57–61',
        'İbn Ömer (r.a.): “Resûlullah (s.a.v.) şığârı yasakladı. Şiğâr, bir adamın kızını diğerine, öbürünün de kızını kendisine mehir olmaksızın nikâhlamasıdır.”',
      ],
    ],
    hanefi: [
      'Şiğâr nikâhı tahrîmen mekruh olmakla birlikte nikâh akdi sahihtir; mehirsiz şart geçersiz sayılır ve her iki kadına mehr-i misil vacip olur.',
      'Hanefî mezhebine göre mehir nikâhın sıhhat şartı değil hukukî sonucudur. Bu nedenle karşılıklı takas şartı bâtıl olur, ancak nikâh akdi ayakta kalır ve her iki kadına kendi emsaline uygun tam mehir (mehr-i misil) ödenmesi zorunlu hâle gelir.',
      'Nehyin (yasağın) akdin rüknüne değil, kadının mehir hakkını iptal eden fâsid şarta (vasfa) yönelmesi.',
      'Fâsid şart nikâhı bozmaz, şart düşer ve nikâh mehr-i misille sahih olur (fâsid–bâtıl ayrımı).',
      'Merğînânî, el-Hidâye, I, 206; Kâsânî, Bedâyiu’s-Sanâyi’, II, 279.',
    ],
    safii: [
      'Her bir kadının nikâhı diğerinin mehri kılınmışsa şiğâr nikâhı kesinlikle bâtıldır ve feshedilir; ayrı mehir belirlenirse sahihtir.',
      'Şâfiî mezhebine göre “kızımı sana verdim, karşılığı senin kızındır” biçiminde mehir zikredilmeden yapılan şiğâr geçersizdir. Ancak iki aile birbirinden kız alıp verirken her iki kadına da ayrı ve gerçek mehir belirlenirse bu şiğâr olmaz ve nikâh sahih olur.',
      '“İslam’da şığâr yoktur” hadisi ve yasağın akdin butlanını gerektirmesi usûl kuralı.',
      'Kadının şahsiyetini başka bir nikâhın bedeli (ivazı) yapmak nikâhın mahiyetini bozar.',
      'Nevevî, el-Mecmû’, XVI, 200–205.',
    ],
    maliki: [
      'Şiğâr nikâhı fâsid ve bâtıldır; zifaftan önce de sonra da (meşhur görüşte) mahkemece feshedilir.',
      'Mâlikî mezhebine göre mehirsiz karşılıklı evlendirme açıkça yasaklandığından nikâh geçersizdir. Zifaftan önce hemen feshedilir; zifaftan sonra ise açık şiğârda (mehir hiç yoksa) yine feshedilip kadına mehr-i misil verilir.',
      'İmam Mâlik’in el-Muvatta’da naklettiği İbn Ömer hadisi ve kadının irade/mehir özgürlüğünün korunması.',
      'Şiğâr, kadını velilerin çıkar pazarlığına mahkûm eden bir zulüm kapısıdır; sedd-i zerâi’ gereği iptal edilir.',
      'Sahnûn, el-Müdevvene, II, 134; İbn Rüşd, Bidâyetü’l-Müctehid, II, 52.',
    ],
    hanbeli: [
      'Karşılıklı şart koşulduğu sürece (mehir adlandırılsa bile) şığâr nikâhı bâtıldır.',
      'Hanbelî mezhebine göre bir nikâhın diğer bir nikâhın gerçekleşmesine şart bağlanması kadının rızasını baskı altına aldığı için akdi tamamen bâtıl kılar. Ancak böyle bir şart olmadan iki aileden iki gencin ayrı mehir ve hür iradeyle evlenmesinde sakınca yoktur.',
      'Müslim’deki “İslam’da şığâr yoktur” hadisinin genel yasağı.',
      'Bir evlilik diğerinin devamına veya akdine rehin kılındığında, eşlerden biri boşandığında diğer yuvanın da yıkılması gibi ağır toplumsal zararlar doğar.',
      'İbn Kudâme, el-Muğnî, IX, 482–486.',
    ],
    contemporaryNote:
      'Geleneksel “berdel” uygulamasında kızların hür rızası baskılanıyor veya mehirleri birbirine mahsup ediliyorsa cumhura göre nikâh bâtıl, Hanefîlere göre büyük günah ve fâsid şartlıdır; iki ailenin birbirinden kız alıp vermesi ancak tam bağımsız rıza ve ayrı mehirle meşru olur.',
    kaideIds: ['kaide-19', 'kaide-20', 'kaide-3'],
  }),

  buildMesele({
    id: 'muta-ve-gecici-niyetli-nikah',
    code: 'FIK-144',
    title: 'Müt’a (Süreli) Nikâh ile Gizli Boşama Niyetli Nikâh (ez-Zevâc bi-Niyyeti’t-Talâk)',
    arabicTitle: 'نكاح المتعة والزواج بنية الطلاق',
    domain: 'Aile Hukuku',
    summary:
      'Süresi akitte belirlenen müt’a nikâhının dört mezhepçe kesin haramlığı ile akitte süre zikredilmeden kocanın kalbinde ileride boşama niyeti taşımasının (gurbette geçici niyetli nikâh) fıkhî hükmü.',
    introProse:
      'Dört Sünnî mezhep, akitte belirli bir süre tayin edilerek yapılan müt’a ve muvakkat nikâhın kesin olarak haram ve bâtıl olduğunda icma etmiştir. Buna karşılık, akitte hiçbir süre şartı koşulmadan yalnız kocanın içinden “eğitimim veya görevim bitince boşarım” diye niyet etmesi, çağdaş diaspora ve öğrenci evliliklerinde sıkça tartışılan hassas bir meseledir.',
    quote: [
      'Nikâhın gayesi süreklilik, sekînet ve aile kurmaktır; süre şartı koymak akdi bâtıl kılar, gizli boşama niyeti ise aldatmadır.',
      'İbn Kudâme, el-Muğnî, X, 49',
    ],
    texts: [
      [
        'Hadis',
        'Müslim, Nikâh, 19–22; Buhârî, Nikâh, 31',
        'Rebî’ b. Sebre babasından: Resûlullah (s.a.v.) “Ey insanlar, daha önce kadınlarla müt’a yapmanıza izin vermiştim; şüphesiz Allah bunu kıyamet gününe kadar haram kılmıştır” buyurdu.',
      ],
    ],
    hanefi: [
      'Süreli (müt’a ve muvakkat) nikâh bâtıldır; gizli boşama niyetiyle kurulan nikâh kazaen sahih olmakla birlikte kadını aldatma sebebiyle mekruh/harama yakındır.',
      'Hanefî mezhebine göre akdin lafzında süre belirtilmemişse nikâh zahiren geçerlidir ve evliliğin bütün hukukî sonuçlarını (mehir, nafaka, miras) doğurur. Ancak gizli niyetin kadından saklanması ahlaken aldatma (gışş) taşır.',
      'Müslim’deki müt’a yasağı ile akitlerde kazaî hükmün zahirî rükünlere dayanması kuralı.',
      'Sözlü şart bulunmadıkça kalpteki niyet sabit bir nikâhı bozmaz; koca fikrini değiştirip evliliği sürdürebilir.',
      'Kâsânî, Bedâyiu’s-Sanâyi’, II, 272–273.',
    ],
    safii: [
      'Müt’a ve süreli nikâh bâtıldır; akitte şart edilmeden gizli boşama niyetiyle yapılan nikâh zahiren sahih olmakla birlikte mekruhtur.',
      'Şâfiî mezhebine göre müt’a nikâhı kesin olarak geçersizdir. İmam Şâfiî, akitte süre zikredilmeden yalnız kalpte boşama niyeti taşıyan kimsenin nikâhının şeklen sahih olduğunu, ancak böyle bir niyetin evlilik ahlakına aykırı ve mekruh olduğunu belirtmiştir.',
      'Hz. Ali ve Sebre hadisleri ile zahirî rükünlerin tamlığı.',
      'İleride boşama ihtimali her evlilikte mevcuttur; ancak baştan geçicilik planı evliliğin meveddet gayesini zedeler.',
      'Şâfiî, el-Ümm, V, 85; Nevevî, el-Mecmû’, XVI, 205.',
    ],
    maliki: [
      'Müt’a bâtıldır; akitte süre koşulmadan gizlice boşama niyeti taşımak nikâhı bozmaz, fakat güzel ahlaktan değildir (bazı Mâlikîler aldatma varsa fesih hakkı tanır).',
      'Mâlikî mezhebinde İmam Mâlik, gizli boşama niyetinin nikâhı şeklen geçersiz kılmadığını ancak bunu “insanların güzel ahlakından olmayan bir iş” şeklinde kınadığını nakleder. Süre açıkça veya zımnen şart edilmişse akit bâtıldır.',
      'İmam Mâlik’in el-Müdevvene’deki değerlendirmesi ve sedd-i zerâi’ ilkesi.',
      'Aldatma (tağrîr) ve müt’aya benzeme tehlikesi sebebiyle bu tür gizli planlı evliliklerden sakındırılır.',
      'Sahnûn, el-Müdevvene, II, 130; İbn Rüşd, Bidâyetü’l-Müctehid, II, 58.',
    ],
    hanbeli: [
      'Hem müt’a nikâhı hem de (meşhur görüşte) gizli boşama niyetiyle yapılan nikâh haram ve bâtıldır.',
      'Hanbelî mezhebi diğer üç mezhepten ayrılarak, kocanın baştan geçici süreyle evlenip sonra boşamaya kesin niyet ettiği nikâhı da müt’a hükmünde görür ve kadına karşı ağır bir aldatma (gışş) olduğu için haram/bâtıl sayar.',
      '“Ameller niyetlere göredir” hadisi ve “Bizi aldatan bizden değildir” (Müslim, Îmân, 164) hadisi.',
      'Kadın ve ailesi bu gizli niyeti bilselerdi evliliğe razı olmayacaklardı; niyetin gizlenmesi müt’ayı meşrulaştırmaz.',
      'İbn Kudâme, el-Muğnî, X, 49–50.',
    ],
    contemporaryNote:
      'Mekke İslam Fıkıh Akademisi (18. dönem kararı), Hanbelî ve Evzâî çizgisine paralel olarak gizli boşama niyetiyle yapılan evliliğin kadını aldatma ve müt’aya benzeme gerekçesiyle kesinlikle haram olduğuna hükmetmiştir.',
    kaideIds: ['kaide-2', 'kaide-3', 'kaide-19'],
  }),

  buildMesele({
    id: 'ehli-kitap-kadinla-evlilik',
    code: 'FIK-145',
    title: 'Ehl-i Kitap (Hristiyan ve Yahudi) Kadınla Evlilik ve Şartları',
    arabicTitle: 'نكاح المسلم من الكتابية وشروطه',
    domain: 'Aile Hukuku',
    summary:
      'Müslüman erkeğin iffetli Ehl-i kitap (Yahudi veya Hristiyan) bir kadınla evlenmesinin Mâide 5/5 ışığında cevazı, kerahet şartları ve çocukların dinî eğitimi hususundaki fıkhî kayıtlar.',
    introProse:
      'Mâide Sûresi 5. ayet, iffetli (muhsanât) Ehl-i kitap kadınlarla evlenmeyi açıkça helal kılmıştır. Buna karşılık Müslüman kadının gayrimüslim erkekle evlenemeyeceği icma ile sabittir. Mezhepler, Ehl-i kitap kadınla evliliğin hangi şartlarda mekruh veya sakıncalı hâle geleceğini (dârülharp, çocukların dinî terbiyesi, iffet şartı) titizlikle belirlemiştir.',
    quote: [
      'Kitap verilenlerin iffetli kadınları da mehirlerini verdiğiniz takdirde size helal kılınmıştır.',
      'Mâide Sûresi, 5/5',
    ],
    texts: [
      [
        'Ayet',
        'Mâide Sûresi, 5/5',
        'Sizden önce kendilerine kitap verilenlerin iffetli (muhsanât) kadınları, mehirlerini verip iffetli yaşamanız şartıyla size helaldir.',
      ],
      [
        'İcmâ / Eser',
        'Taberî, Câmiu’l-Beyân, VIII, 152',
        'Hz. Ömer (r.a.), Huzeyfe b. Yemân’a Ehl-i kitap eşini boşamasını tavsiye etmiş; “Haram mı?” sorusuna “Hayır, fakat Müslüman kadınların rağbetten düşmesinden ve fitneden endişe ediyorum” cevabını vermiştir.',
      ],
    ],
    hanefi: [
      'Cevazı ayetle sabittir; ancak gayrimüslim ülkede (dârülharp) çocukların dinî kimliği tehlikedeyse tahrîmen/tenzîhen mekruhtur.',
      'Hanefî mezhebine göre Müslüman erkek, gerçekten Yahudilik veya Hristiyanlık dinine mensup bir kadınla evlenebilir. Fakat İslam dışı bir ülkede ikamet edilip çocukların gayrimüslim kültürle yetişme riski doğuyorsa böyle bir evlilik mekruh görülür.',
      'Mâide 5/5 ayeti ve Hz. Ömer’in maslahata dayalı ihtiyat tavsiyesi.',
      'Hükmün aslı mübahlık olmakla birlikte, aile ve neslin korunması (hıfzü’d-dîn ve’n-nesl) bakımından ortam şartları gözetilir.',
      'Kâsânî, Bedâyiu’s-Sanâyi’, II, 270; İbn Âbidîn, Reddü’l-Muhtâr, III, 45.',
    ],
    safii: [
      'İffetli Ehl-i kitap kadınla evlilik caizdir; ancak Müslüman kadın dururken (özellikle dârülharpte) tenzîhen mekruhtur.',
      'Şâfiî mezhebine göre kadının gerçekten Ehl-i kitap mensubu olması gerekir; ateist veya deist biriyle evlilik bâtıldır. Eşin dinini yaşamasına saygı gösterilir, ancak evin İslamî atmosferinin korunması istenir.',
      'Mâide 5/5’in açık ruhsatı ve Hz. Osman ile Talha’nın Ehl-i kitap eşlerle evlenmiş olması.',
      'Ayetteki “muhsanât” lafzı, iffetli olma ve evlilik sorumluluğu taşıma niteliğini öne çıkarır.',
      'Nevevî, el-Mecmû’, XVI, 154–158.',
    ],
    maliki: [
      'Cevazı sabittir; ancak Müslüman olmayan ülkede veya kadının çocuğa domuz/içki ve başka din telkin etme ihtimali varsa şiddetle mekruhtur.',
      'Mâlikî mezhebinde İmam Mâlik, harbî (gayrimüslim diyar) Ehl-i kitap kadınla evliliği mekruh görmüş; İslam diyarında dahi Müslüman kadınlarla evlenmenin daha evlâ olduğunu vurgulamıştır.',
      'Mâide 5/5 ayeti ile sedd-i zerâi’ ve çocukların dinî terbiyesini koruma prensibi.',
      'Anne çocuğun ilk eğitimcisidir; anne ile babanın temel inanç farklılığı çocukta kimlik çatışması riskini artırır.',
      'Sahnûn, el-Müdevvene, II, 211; Desûkî, Hâşiye, II, 267.',
    ],
    hanbeli: [
      'İffetli Ehl-i kitap kadınla evlilik caizdir; ancak Müslüman kadınla evlenmek çok daha faziletli olup iffetsiz veya dinî bağlılığı olmayanla evlenilmez.',
      'Hanbelî mezhebine göre Mâide 5/5’teki “muhsanât” (iffetli) şartı sıkı biçimde aranır; zina ve fuhuşla maruf bir kadınla tevbe etmedikçe evlenilemez. Ayrıca Hz. Ömer’in tavsiyesi gereği Müslüman kadın tercih edilmelidir.',
      'Mâide 5/5 ve Nûr 24/3 ayetleri ile Hz. Ömer’in Huzeyfe’ye mektubu.',
      'Ruhsatın varlığı, aile huzuru ve neslin geleceği açısından en hayırlı tercihi yapmaya engel değildir.',
      'İbn Kudâme, el-Muğnî, IX, 545–548.',
    ],
    contemporaryNote:
      'Avrupa Fetva ve Araştırma Konseyi, çağdaş Batı toplumlarında pek çok kişinin yalnızca nüfus kaydında Hristiyan olup fiilen ateist/agnostik yaşadığını hatırlatarak, ayetteki “Ehl-i kitap” ve “iffetli olma” şartlarının gerçekçi biçimde tahkik edilmesini zorunlu görür.',
    kaideIds: ['kaide-30', 'kaide-19', 'kaide-36'],
  }),

  buildMesele({
    id: 'rici-talakta-rucu-icin-sahit-ve-fiil',
    code: 'FIK-146',
    title: 'Ric’î Talâkta Kocanın Eşine Dönmesi (Rücû’) İçin Söz ve Şahit Şartı',
    arabicTitle: 'أركان الرجعة وهل تحصل بالفعل وهل يشترط الإشهاد',
    domain: 'Aile Hukuku',
    summary:
      'Bir veya iki ric’î boşama sonrası iddet içinde kocanın eşine dönmesinin (rücû’) yalnız sözle mi yoksa fiilî yakınlaşmayla da mı gerçekleşeceği ve şahit tutmanın farz mı müstehap mı olduğu.',
    introProse:
      'İslam aile hukuku, ilk iki boşamadan sonra iddet süresince yuvayı kurtarmak için kocaya yeni nikâh ve mehir gerekmeksizin eşine dönme (rücû’) hakkı tanır. Ancak Talâk 65/2’deki “içinizden adil iki kişiyi şahit tutun” emrinin sıhhat şartı mı yoksa ispat tavsiyesi mi olduğu ile fiilî yaklaşmanın dönüş sayılıp sayılmayacağı mezhepler arasında ihtilaflıdır.',
    quote: [
      'İddet süresinin sonuna ulaştıklarında onları iyilikle tutun (dönün) veya iyilikle ayrılın; içinizden adil iki kişiyi de şahit tutun.',
      'Talâk Sûresi, 65/2',
    ],
    texts: [
      [
        'Ayet',
        'Bakara Sûresi, 2/228',
        'Eğer kocaları barışmak isterlerse, bu (iddet) süre içinde onları geri almaya daha çok hak sahibidirler.',
      ],
      [
        'Ayet',
        'Talâk Sûresi, 65/2',
        'İçinizden adalet sahibi iki kişiyi şahit tutun ve şahitliği Allah için dosdoğru yapın.',
      ],
    ],
    hanefi: [
      'Rücû’ hem sözle hem de şehvetle temas/öpmek gibi fiillerle gerçekleşir; şahit tutmak sıhhat şartı değil müstehaptır.',
      'Hanefî mezhebine göre ric’î talâk evlilik bağını iddet bitene kadar tamamen koparmadığı için koca “sana döndüm” sözüyle veya karı-koca yakınlaşmasıyla eşine dönmüş sayılır. İleride inkârı önlemek için şahit tutmak ve eşe bildirmek menduptur.',
      'Bakara 2/228’de dönüşün “barışma iradesine” (ıslâh) bağlanması ve evlilik mülkiyetinin iddet boyunca sürmesi.',
      'Aileyi ayakta tutmak maksat olduğundan dönüş işlemi sıkı şekil şartlarıyla zorlaştırılmaz.',
      'Merğînânî, el-Hidâye, II, 3–5.',
    ],
    safii: [
      'Rücû’ yalnızca açık sözle (“sana döndüm” vb.) gerçekleşir, fiilî temasla rücû’ olmaz; şahit tutmak (cedîd görüşte) sünnettir.',
      'Şâfiî mezhebine göre boşamayla birlikte cinsel yakınlaşma helalliği askıya alındığından önce sözlü rücû’ yapılmadan fiilî temas haram olup dönüş sayılmaz. Şahit tutmak ise esah olan yeni görüşte sıhhat şartı değil müekked sünnettir (kadîm görüşte vacipti).',
      'Nikâh akdinin sözle kurulması gibi, evliliğin ihyası olan rücû’un da sarih sözle olması kıyası.',
      'Sözlü beyan, evliliğe dönüş iradesini şüpheye yer bırakmayacak biçimde belgeler.',
      'Nevevî, Ravzatü’t-Tâlibîn, VIII, 179–186.',
    ],
    maliki: [
      'Hem sözle hem de dönüş niyeti taşıyan fiilî yakınlaşmayla rücû’ gerçekleşir; şahit tutmak menduptur.',
      'Mâlikî mezhebi Hanefîlerle Şâfiîler arasında niyet şartlı bir orta yol izler: Koca sözle dönebileceği gibi, kalbinde eşine dönme niyeti taşımak şartıyla fiilî birleşmeyle de rücû’ etmiş olur; ancak niyet olmaksızın temas dönüş sayılmaz.',
      '“Ameller niyetlere göredir” hadisi ve Bakara 2/228’deki “barışmak isterlerse” kaydı.',
      'Fiilin arkasındaki niyet aranarak hem aile birliği kolaylaştırılır hem sorumsuz davranış engellenir.',
      'İbn Rüşd, Bidâyetü’l-Müctehid, II, 82; Desûkî, Hâşiye, II, 412.',
    ],
    hanbeli: [
      'Hem sözle hem de (meşhur görüşte) niyet olmasa bile cinsel birleşmeyle rücû’ gerçekleşir; şahit tutmak müstehaptır (bir rivayette vacip).',
      'Hanbelî mezhebine göre koca sözle dönebileceği gibi cinsel birleşmeyle de eşine dönmüş sayılır (yalnızca öpme/dokunma ise yeterli değildir). Talâk 65/2’deki şahit emri ileride anlaşmazlık çıkmaması için müstehap görülür.',
      'Sahâbenin ve tâbiûnun fiilî dönüşü geçerli sayan uygulamaları ile Talâk 65/2’nin irşad emri olması.',
      'İddet içindeki kadın hâlen kocasının nikâhı altındadır; fiilî birleşme barışmanın en güçlü göstergesidir.',
      'İbn Kudâme, el-Muğnî, X, 555–563.',
    ],
    contemporaryNote:
      'Modern aile hukukunda iddet içinde gerçekleşen dönüşün (rücû’) resmî kayıt ve iki şahit huzurunda eşe bildirilmesi, kadının hukukî statüsünün muallakta kalmasını önlemek açısından bütün çağdaş fıkıh kurullarınca şiddetle tavsiye edilmektedir.',
    kaideIds: ['kaide-2', 'kaide-3', 'kaide-4'],
  }),

  buildMesele({
    id: 'hayiz-halinde-verilen-bidi-talak',
    code: 'FIK-147',
    title: 'Hayız Hâlinde Verilen Boşamanın (Bid’î Talâk) Geçerliliği',
    arabicTitle: 'حكم الطلاق البدعي (الطلاق في الحيض)',
    domain: 'Aile Hukuku',
    summary:
      'Kadının âdet (hayız) döneminde veya cinsel ilişki yaşanan temizlik süresinde verilen boşamanın (bid’î talâk) haram olmakla birlikte hukuken geçerli sayılıp sayılmayacağı.',
    introProse:
      'Kur’ân ve Sünnet, boşamanın ancak kadının temiz olduğu ve ilişkiye girilmediği bir dönemde (sünnî talâk) yapılmasını emretmiştir. İbn Ömer eşini hayızlıyken boşadığında Hz. Peygamber’in (s.a.v.) öfkelenip eşine dönmesini emretmesi, dört mezhep ile İbn Teymiyye arasında “haram olan bid’î talâk vaki olur mu?” tartışmasını doğurmuştur.',
    quote: [
      'Dört mezhebin ittifakıyla hayız hâlinde boşama haram olmakla birlikte kazaen geçerlidir; koca eşine dönmekle emrolunur.',
      'İbn Rüşd, Bidâyetü’l-Müctehid, II, 66',
    ],
    texts: [
      [
        'Ayet',
        'Talâk Sûresi, 65/1',
        'Kadınları boşayacağınız zaman iddetlerini gözeterek (temizlik dönemlerinde) boşayın.',
      ],
      [
        'Hadis',
        'Buhârî, Talâk, 1; Müslim, Talâk, 1–5',
        'Hz. Peygamber, eşini hayızlıyken boşayan İbn Ömer hakkında Hz. Ömer’e: “Ona emret eşine dönsün (fe’l-yürâci’hâ), sonra temizleninceye kadar tutsun...” buyurdu. İbn Ömer “O bir talâk sayıldı” demiştir.',
      ],
    ],
    hanefi: [
      'Hayız hâlinde boşamak haram ve günah olmakla birlikte talâk geçerli (vaki) olur; kocanın eşine dönmesi vaciptir.',
      'Hanefî mezhebine göre koca bid’î boşama yaptığında bir ric’î talâk meydana gelir; ancak işlediği günahı telafi etmek ve kadının iddetini uzatmamak için iddet içinde eşine rücû’ etmesi vaciptir.',
      'İbn Ömer’in Buhârî’deki “Eşine dön (fe’l-yürâci’hâ)” emri ve “Bu bir talâk olarak sayıldı” beyanı.',
      'Rücû’ ancak geçerli bir talâktan sonra söz konusu olabilir; geçersiz olsaydı dönme emrine gerek kalmazdı.',
      'Merğînânî, el-Hidâye, I, 224–225.',
    ],
    safii: [
      'Haramdır fakat hukuken geçerlidir (bir talâk vaki olur); kocanın eşine dönmesi müstehaptır.',
      'Şâfiî mezhebine göre hayızlı kadını boşamak sünnete aykırı ve haram olsa da boşama ehliyeti tam olduğu için talâk meydana gelir. Kocanın eşine rücû’ etmesi sünnettir.',
      'Buhârî ve Müslim’de İbn Ömer’in boşamasının bir talâk sayıldığına dair sarih rivayet.',
      'Nehiy boşamanın aslına değil, kadının iddetini uzatan zamana yöneliktir; dolayısıyla akit/tasarruf geçersiz olmaz.',
      'Nevevî, el-Mecmû’, XVII, 108–112.',
    ],
    maliki: [
      'Haramdır ve geçerlidir; ancak hâkim kocayı (gerekirse zorlayarak) iddet içinde eşine dönmeye mecbur eder.',
      'Mâlikî mezhebi, boşamanın vaki olduğunu kabul etmekle birlikte sünnete muhalefeti ve kadına verilen zararı gidermek için kocanın rücû’ etmesini kazaî bir zorunluluk (icbâr) olarak görür.',
      'Hz. Peygamber’in “Ona emret, eşine dönsün” buyruğundaki emrin vücup ve yaptırım ifade etmesi.',
      'Hem talâkın vukuu sabit kalır hem de kadının iddetinin uzaması engellenerek sünnete aykırı hâl düzeltilir.',
      'Sahnûn, el-Müdevvene, II, 19; Desûkî, Hâşiye, II, 362.',
    ],
    hanbeli: [
      'Dört mezhep gibi zâhir/meşhur görüşte haram ama geçerlidir; ancak İbn Teymiyye ve İbn Kayyim geçersiz (bâtıl) olduğu görüşünü savunmuştur.',
      'Hanbelî mezhebinin yerleşik (meşhur) görüşü bid’î talâkın vaki olduğu ve dönmenin müstehap olduğu yönündedir. Bununla birlikte İbn Teymiyye, Ebû Dâvûd’daki “Resûlullah bunu hiçbir şey saymadı” (Ebu’z-Zübeyr rivayeti) lafzına ve nehyin fesat gerektirdiğine dayanarak bid’î talâkın geçersiz olduğunu ileri sürmüştür.',
      'Meşhur görüşte Buhârî-Müslim İbn Ömer hadisi; İbn Teymiyye görüşünde “Emrimize uymayan amel reddedilir” hadisi.',
      'Mezhep içi bu tartışma, modern İslam ülkelerinin aile kanunlarını derinden etkilemiştir.',
      'İbn Kudâme, el-Muğnî, X, 326–331; İbn Kayyim, Zâdü’l-Meâd, V, 217.',
    ],
    contemporaryNote:
      'Klasik dört mezhebin tamamı hayızda boşamayı geçerli sayarken, günümüzde pek çok fetva kurulu ve bazı aile yasaları öfke anında yapılan düzensiz boşamaları sınırlamak için İbn Teymiyye’nin görüşüne müracaat etmektedir.',
    kaideIds: ['kaide-19', 'kaide-20', 'kaide-30'],
  }),

  buildMesele({
    id: 'ila-dort-ay-sonundaki-sonuc',
    code: 'FIK-148',
    title: 'Îlâ (Eşine Yaklaşmamaya Yemin) ve Dört Ay Sonundaki Hukukî Sonuç',
    arabicTitle: 'حكم الإيلاء وما يترتب على مضي أربعة أشهر',
    domain: 'Aile Hukuku',
    summary:
      'Kocanın eşine dört ay veya daha fazla süreyle yaklaşmamaya yemin etmesi (îlâ) hâlinde dört aylık sürenin dolmasıyla boşamanın kendiliğinden mi gerçekleşeceği yoksa mahkeme müdahalesinin mi gerekeceği.',
    introProse:
      'Câhiliye döneminde erkekler eşlerini boşamadan yıllarca askıda bırakmak için yaklaşmama yemini (îlâ) yaparlardı. Kur’ân-ı Kerîm (Bakara, 2/226–227) bu zulme dört aylık azamî sınır koymuştur. Ancak dört ay dolduğunda evliliğin otomatik olarak bâin talâkla mı biteceği yoksa hâkimin kocaya “ya dön ya boşa” ihtarı mı yapacağı Hanefîler ile cumhur arasında ihtilaflıdır.',
    quote: [
      'Eşlerine yaklaşmamaya yemin edenler için dört ay bekleme süresi vardır; eğer dönerlerse Allah bağışlayıcıdır; boşamaya karar verirlerse Allah işitendir.',
      'Bakara Sûresi, 2/226–227',
    ],
    texts: [
      [
        'Ayet',
        'Bakara Sûresi, 2/226–227',
        'Eşlerine yaklaşmamaya yemin edenler için dört ay bekleme vardır. Eğer bu süre içinde dönerlerse şüphesiz Allah çok bağışlayıcı ve esirgeyicidir. Eğer boşamaya azmederlerse şüphesiz Allah işitir ve bilir.',
      ],
    ],
    hanefi: [
      'Dört ay dolduğunda koca eşine dönmemişse, mahkeme kararına gerek kalmaksızın kendiliğinden bir bâin talâk gerçekleşir.',
      'Hanefî mezhebine göre dört aylık mühletin sonunda koca yeminini bozup (kefaret ödeyerek) eşine dönmediyse, kadını daha fazla mağdur etmemek için evlilik otomatik olarak bir bâin talâkla sona erer.',
      'Hz. Osman, Hz. Ali, İbn Mes’ûd ve İbn Abbas’tan nakledilen “dört ay dolunca bir bâin talâk olur” rivayetleri.',
      'Koca dört ay boyunca eşini haksız yere ihmal ederek boşama iradesini fiilen izhar etmiştir; kadını yeni bir dava yüküne sokmamak gerekir.',
      'Merğînânî, el-Hidâye, II, 13–15.',
    ],
    safii: [
      'Dört ayın dolmasıyla boşama kendiliğinden olmaz; kadın hâkime başvurur, hâkim kocaya “ya dön ya boşa” der, direnirse hâkim boşar.',
      'Şâfiî mezhebine göre dört ay bitince evlilik devam eder. Kadın isterse sabreder, isterse mahkemeye başvurur. Hâkim kocayı eşine dönmeye veya boşamaya zorlar; koca ikisini de reddederse hâkim bir ric’î talâk ile boşar.',
      'İbn Ömer’in Buhârî’deki “Dört ay geçince koca durdurulur; ya döner ya boşar; kendisi boşamadıkça talâk olmaz” rivayeti.',
      'Ayette “boşamaya azmederlerse” buyurulması, boşamanın kendiliğinden değil yeni bir irade veya yargı kararıyla olacağını gösterir.',
      'Nevevî, el-Mecmû’, XVII, 352–360.',
    ],
    maliki: [
      'Dört ay dolunca boşama kendiliğinden olmaz; kadının talebiyle hâkim kocaya ya dönmesini ya boşamasını emreder, uymazsa hâkim boşar.',
      'Mâlikî mezhebi de cumhurla aynı şekilde otomatik boşamayı kabul etmez; kadının şikâyeti üzerine hâkim müdahale eder ve koca dönmezse bir ric’î talâkla (bazı hâllerde bâin) ayrılık hükmü verir.',
      'İmam Mâlik’in el-Muvatta’da naklettiği İbn Ömer ve Hz. Âişe rivayetleri.',
      'Kadın isterse evliliği sürdürme hakkına sahiptir; otomatik boşama bazen kadının rızası dışında yuvayı yıkabilir.',
      'İbn Rüşd, Bidâyetü’l-Müctehid, II, 100–103.',
    ],
    hanbeli: [
      'Dört ay dolunca boşama otomatik gerçekleşmez; kadının başvurusuyla hâkim kocayı dönme veya boşama arasında muhayyer bırakır, direnirse hâkim fesheder.',
      'Hanbelî mezhebine göre dört ay bitiminde koca mahkemeye çağrılır; özürsüz olarak dönmeyi reddederse hâkim evliliği fesheder veya boşamaya hükmeder.',
      'Hz. Ali ve İbn Ömer’den gelen “durdurulur (yûkaf)” rivayetleri ile Bakara 2/227’nin zahiri.',
      'Kadının zararını giderme yetkisi kadının talebine ve hâkimin hükmüne bağlanmıştır.',
      'İbn Kudâme, el-Muğnî, XI, 25–35.',
    ],
    contemporaryNote:
      'Çağdaş İslam aile hukuku kodifikasyonları, kadının iradesini koruyan ve belirsiz otomatik ayrılıkları önleyen cumhurun “mahkeme aracılığıyla tefrîk” usulünü benimsemiştir.',
    kaideIds: ['kaide-19', 'kaide-20', 'kaide-58'],
  }),

  buildMesele({
    id: 'zihar-kefareti-ve-gunumuzde-uygulanmasi',
    code: 'FIK-149',
    title: 'Zıhâr Kefaretinin Sırası ve Günümüzde Uygulanması',
    arabicTitle: 'ترتيب كفارة الظهار وأحكامها',
    domain: 'Aile Hukuku',
    summary:
      'Kocanın eşini kendine nikâhı haram olan annesi/kız kardeşi gibi bir mahremine benzetmesi (zıhâr) hâlinde kefaretin bağlayıcılığı, tertibi ve niyet şartı.',
    introProse:
      'Câhiliye devrinde ebedî boşama sayılan zıhârı Kur’ân-ı Kerîm (Mücâdele, 58/1–4) çirkin ve yalan bir söz olarak kınamış, boşama saymamış ancak eşine dönmeden önce ağır bir kefaret (köle azadı, bulamazsa aralıksız iki ay oruç, gücü yetmezse altmış fakiri doyurma) yüklemiştir.',
    quote: [
      'Zıhâr yapanlar sonra sözlerinden dönerlerse, birbirlerine dokunmadan önce kefaret ödemeleri gerekir.',
      'Mücâdele Sûresi, 58/3',
    ],
    texts: [
      [
        'Ayet',
        'Mücâdele Sûresi, 58/3–4',
        'Eşlerine zıhâr yapıp sonra söylediklerinden dönenlerin, birbirlerine temas etmeden önce bir köle azat etmeleri gerekir... Bulamayan kimse peş peşe iki ay oruç tutar; buna da gücü yetmeyen altmış yoksulu doyurur.',
      ],
    ],
    hanefi: [
      'Eşini annesinin (veya ebedî mahreminin) sırtı yahut bakılması haram bir uzvuna benzetmek zıhârdır; eşine dönmek (temas) için kefaretin tertibine uymak şarttır.',
      'Hanefî mezhebine göre kölelik bulunmadığından günümüzde ilk sıra peş peşe (kesintisiz) iki kamerî ay oruç tutmaktır. Yaşlılık veya kronik hastalık sebebiyle oruç tutamayan kişi altmış fakiri sabah-akşam doyurur (veya bedelini verir). Kefaret ödenmeden eşine yaklaşması haramdır.',
      'Mücâdele 58/3–4 ayetlerinin sarih tertibi.',
      'Sözden dönmenin (avd) anlamı, eşiyle yeniden evlilik ilişkisi kurmaya karar vermektir.',
      'Merğînânî, el-Hidâye, II, 17–21.',
    ],
    safii: [
      'Sadece annenin (veya mahremin) sırtına benzetme açık zıhârdır; niyet varsa diğer uzuvlarla da olur. Boşamayıp evliliği sürdürmeye niyet etmekle kefaret vacip olur.',
      'Şâfiî mezhebine göre zıhâr yapıp hemen ardından eşini boşamadan tutmaya devam etmesi (imsâk) “avd” sayılır ve kefaret vacip olur. Kefarette tertip kesindir; altmış fakire yemek yerine nakit kıymet verilmesi (Hanefîlerden farklı olarak) caiz görülmez, temel gıda maddesi temlik edilir.',
      'Mücâdele 58/3–4 ayetleri ve Seleme b. Sahr hadisi (Ebû Dâvûd, Talâk, 17).',
      'Kefarette gıda (it’âm) lafzına bağlı kalınır.',
      'Nevevî, el-Mecmû’, XVII, 390–415.',
    ],
    maliki: [
      'Mahremin herhangi bir uzvuna benzetmek zıhârdır; kefaret ancak eşine yaklaşmaya (cinsel ilişkiye) azmettiğinde gerekir; kefaret bitmeden yaklaşmak haramdır.',
      'Mâlikî mezhebine göre zıhâr yapan kimse hem temas hem de mukaddimelerinden (öpme, dokunma) kefareti tamamlayıncaya kadar menedilir. Günümüzde oruç, gücü yetmeyene altmış fakiri doyurma tertibi geçerlidir.',
      'Mücâdele 58/3’teki “birbirlerine dokunmadan önce” (min kabli en yetemâssâ) ifadesinin bütün temasları kapsaması.',
      'Ağır kefaret yaptırımı, kadını onur kırıcı sözlerle incitmenin ve evliliği askıya almanın önüne geçer.',
      'İbn Rüşd, Bidâyetü’l-Müctehid, II, 106–113.',
    ],
    hanbeli: [
      'Eşini veya bir uzvunu kendisine ebediyen haram bir kadına benzetmek zıhârdır; kefaret ödenmeden yaklaşmak haramdır ve eşin şikâyetiyle hâkim zorlar.',
      'Hanbelî mezhebine göre koca zıhâr yapıp kefaret ödemekten kaçınırsa, dört ay geçince îlâ hükmüyle hâkim kocayı kefaret ödeyip dönmeye veya boşamaya zorlar. Altmış fakire doğrudan gıda verilir.',
      'Mücâdele 58/2–4 ayetleri ve Evs b. Sâmit ile Havle bint Sa’lebe’nin (r.anha) kıssası.',
      'Kur’ân’ın kadının şikâyetini doğrudan işitip (Mücâdele, 58/1) kocayı ağır kefaret altına alması kadının onurunu koruma ilkesidir.',
      'İbn Kudâme, el-Muğnî, XI, 54–75.',
    ],
    contemporaryNote:
      'Öfke anında eşine “sen bana annem gibisin” gibi sözler sarf eden kimselerde niyetin boşama mı, saygı mı yoksa gerçekten haram kılma (zıhâr) mı olduğu araştırılır; gerçek zıhârda kölelik kalktığı için tertip doğrudan kesintisiz iki ay oruçla başlar.',
    kaideIds: ['kaide-2', 'kaide-17', 'kaide-19'],
  }),

  buildMesele({
    id: 'bosanan-kadina-muta-tazminati',
    code: 'FIK-150',
    title: 'Boşanan Kadına Müt’a (Ayrılık Tazminatı / Hediyesi) Verilmesinin Hükmü',
    arabicTitle: 'حكم المتعة للمطلقة (تعويض الطلاق)',
    domain: 'Aile Hukuku',
    summary:
      'Kocası tarafından boşanan kadına ekonomik durumuna göre verilen müt’a (teselli hediyesi / tazminatı) ödemesinin her boşanan kadın için vacip mi yoksa yalnız mehri belirlenmeden zifaftan önce boşananlara mı mahsus olduğu.',
    introProse:
      'Bakara 2/236 ve 241. ayetler boşanan kadınlara örfe uygun müt’a (faydalanacakları malî bir destek) verilmesini emreder. Bu emrin bütün boşanan kadınlar için hukuken bağlayıcı (vacip) bir tazminat mı yoksa yalnız belirli durumlarda vacip, diğerlerinde müstehap bir iyilik mi olduğu çağdaş boşanma tazminatı tartışmalarının merkezindedir.',
    quote: [
      'Boşanan kadınlar için örfe uygun bir müt’a (faydalandırma) vardır; bu, takva sahipleri üzerine bir borçtur.',
      'Bakara Sûresi, 2/241',
    ],
    texts: [
      [
        'Ayet',
        'Bakara Sûresi, 2/236',
        'Onları faydalandırın (mettiûhünne): Eli geniş olan gücüne göre, dar olan da gücüne göre örfe uygun biçimde versin.',
      ],
      [
        'Ayet',
        'Bakara Sûresi, 2/241',
        'Boşanan kadınlar için örfe uygun bir müt’a vardır; bu, muttakîler üzerine bir haktır.',
      ],
    ],
    hanefi: [
      'Mehir belirlenmeden zifaftan önce boşanan kadına müt’a vaciptir; diğer boşanan kadınlara verilmesi ise müstehaptır.',
      'Hanefî mezhebine göre müt’anın miktarı örfe uygun bir kat elbise veya bedeli olup mehr-i mislin yarısını aşmaz. Zifaf gerçekleşmişse kadın zaten tam mehre hak kazandığından ayrıca müt’a vacip değil müstehap görülür.',
      'Bakara 2/236’nın mehir belirlenmeden zifaf öncesi boşananlara tahsisi; 2/241’in ise muttakîlere yönelik ahlakî teşvik sayılması.',
      'Mehir zaten boşanma güvencesini içerdiğinden, yalnız hiç mehir alamayacak durumdaki kadına vacip kılınmıştır.',
      'Merğînânî, el-Hidâye, I, 204–205.',
    ],
    safii: [
      'Zifaftan sonra boşanan her kadına (kocanın kusuruyla/iradesiyle ayrılıklarda) ve mehir belirlenmeden zifaftan önce boşanana müt’a vaciptir.',
      'Şâfiî mezhebi en güçlü koruyucu yorumu benimser: Boşanma kadının kendi kusurundan kaynaklanmıyorsa, zifaftan sonra boşanan her kadına tam mehrine ilave olarak kocanın malî gücüne göre örfî bir müt’a (tazminat) ödenmesi kazaen vaciptir.',
      'Bakara 2/241 (“Boşanan kadınlar için örfe uygun müt’a vardır”) ve Ahzâb 33/49 ayetlerinin umumiliği.',
      'Boşanan kadının yaşadığı maddî ve manevî sarsıntıyı telafi etmek İslam aile hukukunun adalet gayesidir.',
      'Nevevî, el-Mecmû’, XVI, 367–376.',
    ],
    maliki: [
      'Müt’a hiçbir boşanmada kazaen vacip değildir; kocanın malî gücüne göre vermesi kuvvetle müstehaptır.',
      'Mâlikî mezhebinde meşhur görüşe göre müt’a, mahkemece zorunlu tutulmayan fakat güzel ahlak ve ihsan gereği şiddetle teşvik edilen bir ayrılık hediyesidir.',
      'Bakara 2/236 ve 241’deki “muhsinler ve muttakîler üzerine” ifadelerinin hukukî icbardan ziyade dinî-ahlakî fazilet bildirmesi.',
      'Mehir belirlenmişse kadının malî hakkı sözleşmeyle zaten güvenceye alınmıştır.',
      'İbn Rüşd, Bidâyetü’l-Müctehid, II, 89; Desûkî, Hâşiye, II, 326.',
    ],
    hanbeli: [
      'Mehir belirlenmeden zifaftan önce boşanan kadına vacip, diğer boşanan kadınlara ise müstehaptır.',
      'Hanbelî mezhebi de Hanefîlere paralel olarak, yalnız mehir tayin edilmeden ve zifaftan önce boşanan kadına müt’ayı vacip görür; diğer boşanmalarda ise kocanın gönül alıcı bir malî destek vermesini müstehap sayar.',
      'Bakara 2/236 ayetinin bağlamı ile 2/237’de yarım mehrin ayrıca zikredilmiş olması.',
      'Hiç mehir hakkı doğmadan boşanan kadının mağdur olmaması için müt’a mehir yerine ikame edilmiştir.',
      'İbn Kudâme, el-Muğnî, X, 169–174.',
    ],
    contemporaryNote:
      'Mısır, Suriye, Ürdün ve Fas gibi modern İslam aile kanunları, keyfî boşamaları caydırmak ve mağdur kadını korumak için Şâfiî mezhebinin “her boşanan kadına müt’a (en az 1–2 yıllık nafaka tutarında tazminat) vaciptir” görüşünü kanunlaştırmıştır.',
    kaideIds: ['kaide-19', 'kaide-36', 'kaide-58'],
  }),

  buildMesele({
    id: 'bain-talak-iddetinde-nafaka-ve-mesken',
    code: 'FIK-151',
    title: 'Bâin Talâk İddetinde Kadının Nafaka ve Mesken (Barınma) Hakkı',
    arabicTitle: 'نفقة المعتدة من طلاق بائن وسكناها',
    domain: 'Aile Hukuku',
    summary:
      'Kesin (bâin veya üçlü) boşama sonrası iddet bekleyen hamile olmayan kadının kocasından hem nafaka hem barınma (mesken), yalnız barınma mı yoksa hiçbirini mi alamayacağı ihtilafı.',
    introProse:
      'Ric’î talâk iddetinde ve hamile kadının her türlü iddetinde nafaka ve meskenin kocaya ait olduğu hususunda tam icmâ vardır. Buna karşılık hamile olmayan bâin boşanmış kadının durumu, Talâk 65/6 ayeti ile Fâtıma bint Kays hadisinin nasıl telif edileceğine göre dört mezhepte üç farklı sonuca bağlanmıştır.',
    quote: [
      'Onları (iddet bekleyen kadınları) gücünüz ölçüsünde oturduğunuz yerin bir bölümünde oturtun; onları sıkıştırmak için zarar vermeyin.',
      'Talâk Sûresi, 65/6',
    ],
    texts: [
      [
        'Ayet',
        'Talâk Sûresi, 65/6',
        'Onları gücünüz ölçüsünde kendi oturduğunuz yerde barındırın... Eğer hamile iseler yüklerini bırakıncaya kadar nafakalarını verin.',
      ],
      [
        'Hadis',
        'Müslim, Talâk, 36–46',
        'Üç talâkla boşanan Fâtıma bint Kays: “Resûlullah bana ne mesken ne de nafaka takdir etti.” — Hz. Ömer ise: “Bir kadının sözüyle Rabbimizin kitabını bırakmayız; ona hem mesken hem nafaka vardır” demiştir.',
      ],
    ],
    hanefi: [
      'Bâin talâk iddetindeki hamile olmayan kadına da hem mesken (barınma) hem de nafaka (geçim) hakkı vaciptir.',
      'Hanefî mezhebine göre kadın iddet süresince kocasının hakkı (nesep korunması) sebebiyle evde beklemek ve başkasıyla evlenmemekle yükümlü tutulduğu (ihtibâs) için koca hem barınmasını hem geçimini sağlamak zorundadır.',
      'Talâk 65/6 ayetinin umumiliği ve Hz. Ömer’in Müslim’de nakledilen meşhur fetvası.',
      'Nafaka, kadının koca hakkı sebebiyle tutulmasının (habs) karşılığıdır; iddet boyunca bu tutulma devam etmektedir.',
      'Merğînânî, el-Hidâye, II, 43–44.',
    ],
    safii: [
      'Hamile olmayan bâin boşanmış kadına yalnızca mesken (barınma) verilir; nafaka (yeme-giyim) gerekmez.',
      'Şâfiî mezhebi Talâk 65/6 ayetini lafzî akışıyla birleştirir: Ayetin ilk cümlesi (“onları oturtun”) bütün boşanan kadınlara mesken verir; ikinci cümlesi (“eğer hamile iseler nafakalarını verin”) ise nafakayı hamile olanlara tahsis eder.',
      'Talâk 65/6 ayetindeki mefhûm-ı şart (hamile değilse nafaka yok, fakat mesken geneldir).',
      'Ayetteki iki hükmü ayrı ayrı uygulamak hem Kur’ân’ın zahirine hem de adalete uygundur.',
      'Nevevî, Ravzatü’t-Tâlibîn, IX, 81–84.',
    ],
    maliki: [
      'Hamile olmayan bâin boşanmış kadına mesken (barınma) vaciptir; ancak nafaka vacip değildir.',
      'Mâlikî mezhebi de Şâfiîlerle aynı sonucu benimser: Bâin talâkla evlilik bağı koptuğu için nafaka düşer (hamilelik hariç); ancak kadın iddetini kocanın sağladığı konutta geçirir.',
      'Talâk 65/6 ayeti ve İbn Ömer ile İmam Mâlik’in Medine uygulamasına dair nakilleri.',
      'Fâtıma bint Kays hadisi, onun kocasının ailesine karşı kırıcı davranması sebebiyle başka eve nakledilmesine dair özel bir vaka olarak yorumlanır.',
      'Sahnûn, el-Müdevvene, II, 174; İbn Rüşd, Bidâyetü’l-Müctehid, II, 95.',
    ],
    hanbeli: [
      'Hamile olmayan bâin boşanmış kadına ne nafaka ne de mesken vaciptir.',
      'Hanbelî mezhebine göre üçlü veya bâin talâkla evlilik bağı ve kocanın dönme yetkisi tamamen bittiği için, hamile değilse kocanın kadın üzerinde ne nafaka ne barınma yükümlülüğü kalır.',
      'Müslim’deki Fâtıma bint Kays hadisinin sarih beyanı (“ne mesken ne nafaka vardır”).',
      'Sahih hadis, Talâk 65/6’daki mesken emrini ric’î talâkla boşananlara tahsis etmiştir.',
      'İbn Kudâme, el-Muğnî, XI, 396–401.',
    ],
    contemporaryNote:
      'Modern aile hukuku düzenlemeleri ve sosyal koruma ilkeleri açısından Hanefî mezhebinin “iddet boyunca hem barınma hem nafaka” hükmü boşanan kadının geçiş sürecinde mağdur olmasını önlemede en kapsamlı güvenceyi sunar.',
    kaideIds: ['kaide-19', 'kaide-20', 'kaide-87'],
  }),

  buildMesele({
    id: 'annenin-emzirme-yukumlulugu',
    code: 'FIK-152',
    title: 'Annenin Çocuğunu Emzirme (Radâ’) Yükümlülüğü: Hukukî mi Diyânî mi?',
    arabicTitle: 'هل إرضاع الأم لولدها واجب قضاءً أم ديانة',
    domain: 'Aile Hukuku',
    summary:
      'Evlilik devam ederken veya boşanma sonrasında annenin bebeğini emzirmesinin mahkemece zorlanabilecek hukukî bir borç mu yoksa ahlakî/diyânî bir görev mi olduğu ve emzirme ücreti hakkı.',
    introProse:
      'Bakara 2/233 “Anneler çocuklarını tam iki yıl emzirirler” buyururken, Talâk 65/6 “Eğer sizin için emzirirlerse ücretlerini verin” hükmünü koyar. Bu iki ayetin birlikte yorumlanması, annenin bebeğini emzirmeye hukuken zorlanıp zorlanamayacağı ve babadan emzirme ücreti talep edip edemeyeceği konusunda mezhepleri ayırmıştır.',
    quote: [
      'Annenin çocuğunu emzirmesi diyâneten vacip olmakla birlikte, bebeğin başka sütü kabul etmemesi gibi zaruret hâli dışında kazaen zorlanamaz.',
      'Kâsânî, Bedâyiu’s-Sanâyi’, IV, 40',
    ],
    texts: [
      [
        'Ayet',
        'Bakara Sûresi, 2/233',
        'Anneler, emzirmeyi tamamlamak isteyenler için çocuklarını tam iki yıl emzirirler. Onların örfe uygun yiyecek ve giyeceği çocuk kendisinin olan babaya aittir.',
      ],
      [
        'Ayet',
        'Talâk Sûresi, 65/6',
        'Eğer sizin için (çocuğu) emzirirlerse, onlara ücretlerini verin.',
      ],
    ],
    hanefi: [
      'Evli anne diyâneten emzirmekle yükümlüdür ancak (zaruret olmadıkça) kazaen zorlanamaz; boşanan anne ise babadan emzirme ücreti isteyebilir.',
      'Hanefî mezhebine göre bebek başka sütanneyi veya mamayı kabul etmiyorsa ya da babanın maddî gücü yoksa anne çocuğun hayatını korumak için kazaen emzirmeye mecbur tutulur. Evlilik sürerken ayrıca emzirme ücreti alamaz; fakat boşanma sonrası iddet bitince emzirme ücreti talep edebilir.',
      'Bakara 2/233’teki “bir anne çocuğu yüzünden zarara uğratılmasın” ilkesi ve Talâk 65/6.',
      'Bebeğin beslenme masrafı aslında babanın nafaka sorumluluğudur; anne ise şefkat ve dinî sorumluluk gereği emzirir.',
      'Merğînânî, el-Hidâye, II, 45; İbn Âbidîn, Reddü’l-Muhtâr, III, 616.',
    ],
    safii: [
      'Annenin emzirmesi (ilk ağız sütü / libâ ve zaruret hâli dışında) hukuken zorunlu değildir; ister evli ister boşanmış olsun ücret isteyebilir.',
      'Şâfiî mezhebine göre süt emzirme görevi çocuğun nafakası kapsamında babaya (sütanne tutmak suretiyle) aittir. Yalnızca bebeğin hayatta kalması için zorunlu olan ilk süt (kolostrum/libâ) veya başka besin bulunamaması hâlinde anne emzirmekle yükümlü olur.',
      'Talâk 65/6’da emzirme karşılığında ücret ödenmesinin emredilmesi.',
      'Emzirme hukuken bir hizmettir; kadın evlilik akdiyle yalnız eşlik görevini üstlenmiş olup sütanneliği zorunlu borç olarak yüklenmemiştir.',
      'Nevevî, Ravzatü’t-Tâlibîn, IX, 97–99.',
    ],
    maliki: [
      'Evli olan normal statüdeki annenin çocuğunu emzirmesi hukuken vaciptir (yüksek/soylu örfe sahip kadınlar ve boşanan kadınlar istisna tutulur).',
      'Mâlikî mezhebi örfü esas alır: Evlilik devam ederken kendi toplumsal çevresinde annelerin çocuklarını bizzat emzirmesi örf olan kadın hukuken emzirmekle yükümlüdür ve ek ücret alamaz. Boşanan anne veya örfen sütanne tutulan varlıklı çevredeki anne ise zorlanamaz.',
      'Bakara 2/233’teki “Anneler emzirirler” ifadesinin evli anneler için vücup bildirmesi ve örf ilkesi.',
      'Çocuğun anne sütüyle beslenmesi hem fıtrî hem örfî olarak evlilik düzeninin tabiî bir parçasıdır.',
      'Desûkî, Hâşiye, II, 521; İbn Rüşd, Bidâyetü’l-Müctehid, II, 50.',
    ],
    hanbeli: [
      'Anne emzirmeye kazaen zorlanamaz (bebeğin başkasını kabul etmemesi gibi zaruret hariç); emzirmek isterse yabancı sütanneye verilecek emsal ücrete öncelikle hak kazanır.',
      'Hanbelî mezhebine göre emzirme külfeti babanın nafaka borcudur. Anne gönüllü olarak emzirmek istediğinde, emsal sütanne ücretini talep etse dahi baba çocuğu ondan alıp başkasına veremez.',
      'Talâk 65/6 (“sizin için emzirirlerse ücretlerini verin”) ve Bakara 2/233 (“anne çocuğundan dolayı zarar görmesin”).',
      'Anne sütü bebek için en şefkatli ve sağlıklı gıdadır; ancak annenin iradesi ve sağlığı da korunmalıdır.',
      'İbn Kudâme, el-Muğnî, XI, 430–433.',
    ],
    contemporaryNote:
      'Modern pediatri ve Dünya Sağlık Örgütü’nün ilk altı ay yalnız anne sütü ve iki yıla kadar emzirme tavsiyesi Bakara 2/233 ile örtüşürken, fıkıh mezheplerinin emziren anneye maddî destek ve sağlık mazeretlerinde kolaylık tanıyan yapısı annelik haklarını güvence altına alır.',
    kaideIds: ['kaide-19', 'kaide-36', 'kaide-17'],
  }),

  buildMesele({
    id: 'evlilikte-ev-ici-hizmet-yukumlulugu',
    code: 'FIK-153',
    title: 'Evlilikte Kadının Ev İçi Hizmet Yükümlülüğü (Hıdmetü’l-Beyt)',
    arabicTitle: 'حكم خدمة الزوجة في بيت الزوجية',
    domain: 'Aile Hukuku',
    summary:
      'Yemek pişirme, temizlik ve ev düzeni gibi ev içi işlerin kadının mahkemece zorlanabilecek hukukî bir borcu mu yoksa karşılıklı yardımlaşma, maruf ve örfe dayalı ahlakî bir sorumluluk mu olduğu.',
    introProse:
      'Aile içi iş bölümünün hukukî mahiyeti, klasik fıkıh literatüründe şaşırtıcı derecede incelikli tartışılmıştır. Dört mezhep, ev içi hizmetin nikâh akdinin kazaî bir borcu olup olmadığı ve kocanın bu konudaki sorumluluğu hususunda farklı vurgular yapmıştır.',
    quote: [
      'Kadınların ev içi işleri görmesi kazaen zorunlu bir borç değil, iyi geçim (muâşeret bi’l-ma’rûf) ve aile içi yardımlaşmanın gereğidir.',
      'İbn Âbidîn, Reddü’l-Muhtâr, III, 579',
    ],
    texts: [
      [
        'Ayet',
        'Bakara Sûresi, 2/228',
        'Erkeklerin kadınlar üzerinde maruf hakları olduğu gibi, kadınların da erkekler üzerinde benzer hakları vardır.',
      ],
      [
        'Hadis',
        'Buhârî, Humus, 6; Müslim, Zikir, 80',
        'Hz. Peygamber (s.a.v.), Hz. Ali ile Hz. Fâtıma arasında ev içi işleri Hz. Fâtıma’ya, ev dışı işleri ise Hz. Ali’ye taksim etmiştir.',
      ],
    ],
    hanefi: [
      'Ev içi hizmetler kadın için diyâneten (ahlaken ve örfen) vaciptir, ancak mahkemece (kazaen) zorlanamaz; varlıklı koca gerekirse yardımcı temin eder.',
      'Hanefî mezhebine göre koca kadını zorla yemek pişirmeye veya temizliğe mecbur edemez; fakat aile huzuru ve Hz. Fâtıma’nın sünneti gereği kadının ev içi işleri üstlenmesi diyânî bir sorumluluktur. Kadın hasta veya örfen hizmetçi kullanan bir çevredense koca yardımcı sağlar.',
      'Hz. Fâtıma–Hz. Ali iş bölümü hadisi ve “ev içi hizmetin ivazsız kazaî borç sayılamayacağı” kuralı.',
      'Hukukî icbar ile ahlakî-örfî iş bölümü ayrılarak evliliğin sevgi ve gönüllülük zemini korunur.',
      'Kâsânî, Bedâyiu’s-Sanâyi’, IV, 24; İbn Âbidîn, Reddü’l-Muhtâr, III, 579.',
    ],
    safii: [
      'Ev içi işler kadına kazaen vacip değildir; kocanın hazır gıda ve barınma sağlaması gerekir; kadının yapması fazilet ve iyiliktir.',
      'Şâfiî mezhebine göre nikâh akdi bir iş/hizmet sözleşmesi (icâre) değildir. Dolayısıyla yemek pişirmek ve temizlik yapmak kadının hukukî borcu olmayıp gönüllü bir iyilik (teberru) ve güzel geçim göstergesidir.',
      'Nikâh akdinin gayesinin evlilik birlikteliği (istimtâ’ ve sekînet) olup hizmetçilik olmaması.',
      'Kocanın nafaka borcu, yiyeceğin yenilebilir hâlde teminini de kapsar.',
      'Nevevî, el-Mecmû’, XVIII, 250; Şirbînî, Muğni’l-Muhtâc, III, 434.',
    ],
    maliki: [
      'Örf esastır: Kadının sosyal çevresinde ev işlerini bizzat görmek âdetse örfen yükümlüdür; koca zenginse ve örf gerektiriyorsa yardımcı tutmak zorundadır.',
      'Mâlikî mezhebi toplumsal örfü hakem kılar: Orta ve dar gelirli ailelerde kadının ev içi rutin işleri (yemek, düzen) üstlenmesi marufun gereğidir; ancak kadının statüsü ve kocanın geliri yardımcı tutmaya elverişliyse koca buna mecburdur.',
      'Bakara 2/228’deki “maruf (örf) ölçüsüyle karşılıklı haklar” ilkesi ve Medine ailesinin iş bölümü.',
      'Kâide-i örfiyye gereği her ailenin gerçek hayat şartlarına göre adil bir iş bölümü esas alınır.',
      'Desûkî, Hâşiye, II, 511.',
    ],
    hanbeli: [
      'Meşhur görüşte kadına kazaen vacip değildir, örfe göre yapması evlâdır; İbn Teymiyye ve İbn Kayyim ise örfe uygun ev içi hizmetin karşılıklı hak gereği vacip olduğunu savunur.',
      'Hanbelî mezhebinin klasik metinleri Şâfiîler gibi kadının hukuken zorlanamayacağını söylerken, İbn Teymiyye ve İbn Kayyim Hz. Fâtıma hadisine ve Bakara 2/228’deki maruf ilkesine dayanarak eşlerin karşılıklı örfî iş bölümünün bağlayıcı olduğunu belirtir.',
      'Meşhur görüşte nikâhın icâre olmaması; İbn Kayyim görüşünde Hz. Peygamber’in ev içi/dışı iş taksimi.',
      'Hz. Peygamber’in kendisinin de evde ailesine yardım ettiği (Buhârî, Edeb, 40) sünneti, ev işlerinin tek taraflı tahakküm değil yardımlaşma alanı olduğunu gösterir.',
      'İbn Kudâme, el-Muğnî, X, 224; İbn Kayyim, Zâdü’l-Meâd, V, 186.',
    ],
    contemporaryNote:
      'Her iki eşin de dışarıda çalıştığı çağdaş ailelerde, klasik fıkhın “ev işleri kadının tek taraflı hukukî borcu değil, maruf ve karşılıklı rızaya dayalı iş bölümüdür” yaklaşımı adil bir paylaşım zemini sunar.',
    kaideIds: ['kaide-36', 'kaide-19', 'kaide-2'],
  }),

  buildMesele({
    id: 'gayrimuslim-eslerden-birinin-musluman-olmasi',
    code: 'FIK-154',
    title: 'Gayrimüslim Eşlerden Birinin Müslüman Olması Hâlinde Evliliğin Akıbeti',
    arabicTitle: 'إسلام أحد الزوجين غير المسلمين وأثره على النكاح',
    domain: 'Aile Hukuku',
    summary:
      'Gayrimüslim bir çiftte kadının Müslüman olup kocasının eski dininde kalması (veya erkeğin Müslüman olup eşinin Ehl-i kitap dışı dinde kalması) hâlinde nikâhın derhal mi yoksa iddet sonunda mı sona ereceği.',
    introProse:
      'Yeni Müslüman olan (mühtedî) kadınların aile hukuku bakımından karşılaştığı en kritik meselelerden biri mevcut evliliğin durumudur. Mümtehine 60/10 ayeti ışığında, kocanın henüz İslam’ı kabul etmemesi durumunda evliliğin derhal mi feshedileceği, iddet boyu mu bekleneceği yoksa kocanın ileride Müslüman olması hâlinde ilk nikâhla devam edip edemeyeceği klasik ve çağdaş fıkıhta ayrıntılı biçimde ele alınmıştır.',
    quote: [
      'Hz. Peygamber kızı Zeyneb’i, kocası Ebü’l-Âs yıllar sonra Müslüman olunca ilk nikâhıyla ona iade etmiştir.',
      'Ebû Dâvûd, Talâk, 23; Tirmizî, Nikâh, 42',
    ],
    texts: [
      [
        'Ayet',
        'Mümtehine Sûresi, 60/10',
        'Eğer onların mümin kadınlar olduğunu öğrenirseniz, onları kâfirlere geri göndermeyin; ne bunlar onlara helaldir ne de onlar bunlara helaldir.',
      ],
      [
        'Hadis',
        'Tirmizî, Nikâh, 42; İbn Mâce, Nikâh, 60',
        'İbn Abbas (r.a.): “Resûlullah (s.a.v.) kızı Zeyneb’i Ebü’l-Âs b. Rebî’ye ilk nikâhıyla geri verdi ve yeni bir şey (nikâh/mehir) ihdas etmedi.”',
      ],
    ],
    hanefi: [
      'İslam ülkesinde hâkim kocaya İslam’ı arz eder, reddederse ayrılığa hükmeder; gayrimüslim ülkede ise üç hayız (iddet) geçince nikâh kendiliğinden sona erer.',
      'Hanefî mezhebine göre erkek Müslüman olup eşi Ehl-i kitapsa evlilik aynen sürer. Kadın Müslüman olursa koca İslam’a davet edilir; kabul etmezse hâkim tefrîk eder (gayrimüslim ülkede üç hayız süresince koca Müslüman olmazsa nikâh münfesih olur).',
      'Mümtehine 60/10 ayeti ve Hz. Ömer’in İslam’ı arz etme uygulaması.',
      'Kocaya düşünme ve İslam’ı seçme fırsatı verilmeden nikâhın anında koparılması yerine usulüne uygun davet esas alınır.',
      'Merğînânî, el-Hidâye, I, 219–221.',
    ],
    safii: [
      'Zifaf olmuşsa nikâh iddet boyunca askıda kalır; iddet içinde koca Müslüman olursa evlilik devam eder, olmazsa kadının Müslüman olduğu andan itibaren fesholur.',
      'Şâfiî mezhebine göre zifaf sonrası kadın Müslüman olduğunda iddet bitene kadar nikâh askıdadır (ancak cinsel ilişki haramdır). İddet içinde koca da Müslüman olursa eski nikâh aynen devam eder; iddet dolarsa nikâh sona erer.',
      'Mümtehine 60/10 ayeti ve Safvân b. Ümeyye ile İkrime b. Ebî Cehil’in eşlerinin Müslüman olmalarından kısa süre sonra İslam’a girip eski nikâhlarıyla devam etmeleri.',
      'İddet süresi boyunca kocanın hidayetini beklemek, aileyi kurtarmak için şer’î bir imkândır.',
      'Nevevî, el-Mecmû’, XVI, 175–183.',
    ],
    maliki: [
      'Kadın Müslüman olunca kocaya İslam arz edilir; kabul etmezse nikâh derhal (veya iddet bekleyerek) feshedilir.',
      'Mâlikî mezhebinde meşhur görüşe göre zifaf sonrası kadın Müslüman olduğunda iddet süresi beklenir; koca iddet içinde Müslüman olursa evlilik sürer, olmazsa nikâh feshedilir (zifaftan önce ise derhal ayrılırlar).',
      'İmam Mâlik’in el-Muvatta’daki İbn Şihâb ez-Zührî nakli.',
      'Müslüman kadının gayrimüslim kocanın velayeti altında kalması ayetle yasaklandığı için iddet sonunda kesin ayrılık sağlanır.',
      'Sahnûn, el-Müdevvene, II, 207; Desûkî, Hâşiye, II, 270.',
    ],
    hanbeli: [
      'Meşhur görüşte iddet bitinceye kadar beklenir; ancak İbn Teymiyye ve İbn Kayyim’in tercihine göre iddet bitse bile kadın başkasıyla evlenmediği sürece kocasını bekleyip Müslüman olunca ilk nikâhla devam edebilir.',
      'Hanbelî mezhebinin zâhir görüşü Şâfiî ve Mâlikîler gibi iddetle sınırlıdır. İbn Kayyim ise Hz. Zeyneb hadisine ve Hz. Ömer’in bir fetvasına dayanarak, kadının başkasıyla evlenmediği sürece kocasının İslam’a girmesini bekleyebileceğini savunmuştur.',
      'Hz. Zeyneb–Ebü’l-Âs hadisi (altı yıl sonra ilk nikâhla iade) ve Mümtehine 60/10.',
      'Kadının ve çocukların mağduriyetini önlemek ve kocanın İslam’a ısınmasına fırsat tanımak büyük maslahattır.',
      'İbn Kudâme, el-Muğnî, X, 8–16; İbn Kayyim, Ahkâmü Ehli’z-Zimme, I, 317–340.',
    ],
    contemporaryNote:
      'Avrupa Fetva ve Araştırma Konseyi (2001 kararı), gayrimüslim ülkelerde yeni Müslüman olan ve çocuklu yuvasını dağıtmaktan korkan kadınlar hakkında dört mezhep dışındaki sahâbe/tâbiûn (Hz. Ömer, Hz. Ali, İbrâhim en-Nehaî) rivayetlerini de inceleyerek İbn Kayyim çizgisinde geniş bir tahlil sunmuştur.',
    kaideIds: ['kaide-17', 'kaide-18', 'kaide-21'],
  }),
];
