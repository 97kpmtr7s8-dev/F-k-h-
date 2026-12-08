import type { FiqhMesele } from '../types/fiqh';
import { buildMesele } from './meseleBuilder';

export const MESELELER_USUL_GUNCEL_EK: FiqhMesele[] = [
  buildMesele({
    id: 'istihsan-delilinin-hucciyeti',
    code: 'FIK-89',
    title: 'İstihsân Delilinin Meşruiyeti ve Kıyastan İstisna Metodu',
    arabicTitle: 'حجية الاستحسان ومكانته في أصول الفقه',
    domain: 'Usûl & Metodoloji',
    summary:
      'Açık kıyasın (kıyas-ı celî) doğuracağı katılık veya mağduriyeti gidermek için daha güçlü bir nass, icmâ, zaruret, örf ya da gizli kıyas (kıyas-ı hafî) sebebiyle başka bir hükme dönme metodu olan istihsânın dört mezhepteki yeri.',
    introProse:
      'Usûl-i fıkıh tarihinin en canlı metodoloji tartışmalarından biri "istihsân" kavramıdır. İmam Şâfiî’nin "Kim istihsân yaparsa şeriat koymuş olur" sözüyle eleştirdiği istihsân, Hanefî ve Mâlikî usûlünde keyfî bir tercih değil; zâhirî kıyasın doğurduğu zararı önlemek için daha güçlü bir şer’î delile geçme (adalet istisnası) mekanizmasıdır.',
    quote: [
      'İstihsân, ilmin onda dokuzudur; çünkü genel kıyasın her tikel olaya mekanik uygulanması bazen şeriatın adalet gayesini zedeler.',
      'İmam Mâlik’ten nakledilen meşhur söz (Şâtıbî, el-Muvâfakât, IV, 208)',
    ],
    texts: [
      ['Ayet', 'Zümer Sûresi, 39/18', 'Onlar sözü dinleyip de en güzeline (ahsenehû) uyanlardır.'],
      ['İcmâ / Eser', 'İmam Şâfiî, er-Risâle, s. 503', 'Hiç kimse delilsiz olarak sırf zevk ve re’y ile "bunu güzel gördüm" (istihsân) diyerek hüküm veremez.'],
    ],
    hanefi: [
      'Temel usûl delillerindendir: Kıyas-ı hafî, nass, icmâ, örf ve zaruret sebepleriyle kıyastan dönülür.',
      'Hanefî mezhebinde istihsân keyfî hevâ değil, açık kıyas karşısında daha kuvvetli bir şer’î gerekçeyi (örneğin istisnâ’ akdi, unutarak yiyenin orucunun bozulmaması, tarım ortaklığı) tercih etme disiplinidir.',
      'Kıyastan daha güçlü şer’î delillerin ve "kolaylaştırma" (teysîr) ilkesinin işletilmesi.',
      'Hukukta kuralcılık ile hakkaniyet dengesini kuran en esnek ve disiplinli istinbat aracıdır.',
      'Serahsî, Usûlü’s-Serahsî, II, 200–208; Pezdevî, Kenzü’l-Vüsûl, IV, 1122.',
    ],
    safii: [
      'Müstakil delil olarak reddedilir; ancak gizli kıyas veya nassla sabit istisnalar kendi adlarıyla uygulanır.',
      'İmam Şâfiî "men istahsene fe-kad şerra‘a" (istihsân yapan din koymuş olur) diyerek şahsî takdirle hüküm vermeyi kesin dille reddetmiştir; bununla birlikte nass veya güçlü kıyasla sabit istisnaları bizzat kıyas/nass adı altında kabul eder.',
      'Nisâ 4/59: "Anlaşmazlığa düştüğünüzde Allah’a ve Resûlü’ne götürün" ayeti.',
      'Hukukun öngörülebilirliği ve nasslara bağlılık, sübjektif "güzel görme" kapısının kapatılmasını gerektirir.',
      'Şâfiî, er-Risâle, s. 503–507; Gazzâlî, el-Müstasfâ, I, 274.',
    ],
    maliki: [
      'Güçlü bir usûl delilidir; cüz’î maslahat gereği genel kuraldan istisna yapma anlamında geniş uygulanır.',
      'Mâlikî mezhebinde istihsân, genel kıyasın belirli bir olayda ağır zarar veya meşakkat doğurduğu yerde cüz’î maslahatı ve örfü gözeterek özel hüküm verme ilkesi olarak merkezî bir yere sahiptir.',
      'İmam Mâlik’in "İstihsân ilmin onda dokuzudur" tespiti ve Medine tatbikatı.',
      'Küllî kuralların katı tatbiki bazen maslahatı bozar; istihsân hukukun canlı adaletini korur.',
      'Şâtıbî, el-Muvâfakât, IV, 205–211.',
    ],
    hanbeli: [
      'İmam Ahmed’den nakledilen uygulamalarla, güçlü şer’î delil karşısında kıyastan dönme anlamında kabul edilir.',
      'Hanbelî mezhebi, delilsiz istihsânı Şâfiîler gibi reddeder; ancak sahâbe kavli, zaruret veya daha güçlü şer’î gerekçeyle genel kıyastan ayrılmayı (ör. toprak gaspında maslahat çözümleri) istihsân adıyla uygular.',
      'İmam Ahmed’in pek çok furû meselesinde "estahsinü" (istihsân ediyorum) ifadesini kullanması.',
      'Kıyasın maksadını aşan katılıklarda şer’î deliller bütünlüğü içinde esneklik sağlanır.',
      'İbn Kudâme, Ravdatü’n-Nâzır, I, 405–410.',
    ],
    contemporaryNote:
      'Çağdaş hukuk felsefesindeki "hakkaniyet" (equity) ve "hukukun boşluk doldurma" ilkeleriyle büyük benzerlik taşıyan istihsân, bugün finansal sözleşmelerden dijital hukuka kadar yeni meselelerde en çok başvurulan metodolojik araçtır.',
    kaideIds: ['kaide-17', 'kaide-18', 'kaide-36'],
  }),
  buildMesele({
    id: 'mesalih-i-mursele-ve-makasid',
    code: 'FIK-90',
    title: 'Mesâlih-i Mürsele (İstıslâh) ve Kamu Yararına Dayalı İçtihat',
    arabicTitle: 'حجية المصالح المرسلة (الاستصلاح) في استنباط الأحكام',
    domain: 'Usûl & Metodoloji',
    summary:
      'Hakkında özel bir nassın onay veya reddi bulunmayan konularda, dinin beş temel gayesini (zarûriyyât-ı hamse) koruyan kamu yararına (mesâlih-i mürsele) dayanarak hüküm vermenin sınırları.',
    introProse:
      'Hz. Ebû Bekir döneminde Kur’ân’ın mushaf hâline getirilmesi, Hz. Ömer’in divan teşkilatı, hapishane ve para basımı gibi kurumları ihdas etmesi, hakkında özel nass bulunmayan alanlarda kamu yararının (maslahat-ı mürsele) hukuk kaynağı olarak işletilmesine dayanır. Dört mezhep maslahatın genel ruhunu benimsemekle birlikte, bunu müstakil bir delil olarak adlandırma ve şartlandırma hususunda farklılaşmıştır.',
    quote: [
      'Şeriatın bütün hükümleri kulların dünya ve ahiret maslahatlarını gerçekleştirmek ve mefsedetleri önlemek üzerine kuruludur.',
      'İzz b. Abdüsselâm, Kavâidü’l-Ahkâm, I, 9; Şâtıbî, el-Muvâfakât, II, 6',
    ],
    texts: [
      ['Ayet', 'Enbiyâ Sûresi, 21/107', 'Biz seni ancak âlemlere rahmet olarak gönderdik.'],
      ['İcmâ / Eser', 'Buhârî, Fedâilü’l-Kur’ân, 3', 'Hz. Ebû Bekir ve Hz. Ömer’in, Resûlullah döneminde yapılmamış olmasına rağmen "bunda hayır/maslahat vardır" diyerek Kur’ân’ı iki kapak arasında cem’ etmeleri.'],
    ],
    hanefi: [
      'Müstakil isimle olmasa da istihsân, örf ve ta’lîl içinde geniş ölçüde maslahat gözetilir.',
      'Hanefî usûlü maslahat-ı mürseleyi bağımsız bir başlık altında genişçe açmasa da, istihsân ve küllî kaideler ("Zarar izale olunur", "Hâcet umûmîleşince zaruret olur") yoluyla fiilen en geniş maslahat uygulayıcılarından biridir.',
      'Şer’î hükümlerin kulların yararına yönelik hikmet ve illetlerle (ta’lîl) bağlanması.',
      'Nassa aykırı düşmemek ve yerleşik hukuk disiplinini bozmamak kaydıyla maslahat gözetilir.',
      'İbnü’l-Hümâm, et-Tahrîr, III, 240; Serahsî, Usûl, II, 204.',
    ],
    safii: [
      'Gazzâlî’nin şartlarıyla: Yalnızca zarûrî, kat‘î ve küllî (bütün ümmeti ilgilendiren) maslahatlar delildir.',
      'Şâfiî mezhebi, nassla ilişkilendirilmemiş gevşek maslahatlara mesafeli durur; ancak İmam Gazzâlî’nin belirlediği üç ağır şart (zarûrî, kesin ve genel olma) bir araya geldiğinde maslahat-ı mürselenin hüccet olduğunu kabul eder.',
      'Dinin beş temel maksadını (din, can, akıl, nesil, mal) koruma zorunluluğu.',
      'Kontrolsüz maslahat iddiaları şeriatın sabit hükümlerini keyfî değişikliklere açık hâle getirebilir.',
      'Gazzâlî, el-Müstasfâ, I, 174–179.',
    ],
    maliki: [
      'Müstakil ve temel bir usûl delilidir: Akla uygun, nassa aykırı olmayan ve meşakkati gideren kamu yararı hüccettir.',
      'Mâlikî mezhebi mesâlih-i mürseleyi en sistematik biçimde savunan ekoldür. Şâtıbî’ye göre ibadet (teabbüdî) alanları dışında, muamelat ve kamu yönetiminde nassla çelişmeyen gerçek ve umumî maslahatlar doğrudan hüküm kaynağıdır.',
      'Sahâbenin Kur’ân’ı cem’ etmesi, divanlar kurması ve kamu yararını gözeten icmâ uygulamaları.',
      'Zamanla ortaya çıkan sınırsız yeni olaylar, nassların temel gayeleri (makâsıd) rehberliğinde maslahatla çözülür.',
      'Karâfî, Şerhu Tenkîhi’l-Fusûl, s. 394; Şâtıbî, el-İ‘tisâm, II, 111–135.',
    ],
    hanbeli: [
      'Özellikle kamu hukuku (siyâset-i şer‘iyye) ve muamelatta güçlü bir delil olarak kabul edilir.',
      'Hanbelî mezhebi (ve özellikle İbn Teymiyye ile İbn Kayyim), şer’î nasslara aykırı olmayan sahih maslahatların gözetilmesinin dinin özünden olduğunu savunur ve kamu yönetiminde genişçe uygular.',
      'Hulefâ-i Râşidîn’in kamu düzenine dair ictihatları ve zararın def’i hadisi.',
      'Gerçek maslahat hiçbir zaman sahih nassla çatışmaz; şeriat kâmil adalettir.',
      'İbn Kayyim, İ‘lâmü’l-Muvakki‘în, III, 14–16; Tûfî, Risâle fi’l-Maslaha.',
    ],
    contemporaryNote:
      'Trafik kuralları, tapu sicili, evliliğin resmî tescili, çevre koruma yasaları ve kişisel veri güvenliği düzenlemeleri günümüzde dört mezhep âlimlerince mesâlih-i mürsele ve siyâset-i şer‘iyye ilkesiyle temellendirilmektedir.',
    kaideIds: ['kaide-58', 'kaide-19', 'kaide-26'],
  }),
  buildMesele({
    id: 'seddi-zerai-kotuluge-giden-yollar',
    code: 'FIK-91',
    title: 'Sedd-i Zerâi‘ (Harama Götüren Mübah Yolların Kapatılması)',
    arabicTitle: 'سدّ الذرائع وحكم الوسائل المفضية إلى المحرمات',
    domain: 'Usûl & Metodoloji',
    summary:
      'Aslen helâl ve mübah olan bir fiil veya sözleşmenin çoğunlukla harama, faize ya da kamu zararına vasıta kılınması hâlinde önleyici tedbir olarak yasaklanmasının (sedd-i zerâi‘) ölçüsü.',
    introProse:
      'Kur’ân-ı Kerîm’in müşriklerin putlarına sövmeyi "onlar da bilgisizce Allah’a sövmesinler diye" yasaklaması (En’âm 6/108), sedd-i zerâi‘ ilkesinin temel nassıdır. Bu önleyici hukuk prensibini Mâlikî ve Hanbelîler müstakil bir usûl delili olarak genişçe işletirken (ör. bey‘u’l-îne ve hile-i şer’iyye yasağı), Şâfiî ve Hanefîler zâhirî sözleşme sıhhatine daha fazla ağırlık vererek bu yasağı daha dar tutmuştur.',
    quote: [
      'Onların Allah’tan başka taptıklarına sövmeyin; sonra onlar da bilgisizce düşmanlıkla Allah’a söverler.',
      'En’âm Sûresi, 6/108',
    ],
    texts: [
      ['Ayet', 'En’âm Sûresi, 6/108', 'Müşriklerin taptıklarına sövmeyin ki onlar da haddi aşarak Allah’a sövmesinler.'],
      ['Hadis', 'Buhârî, Edeb, 4', 'Kişinin kendi anne-babasına lanet etmesi büyük günahlardandır: Başkasının anne-babasına söver, o da dönüp bunun anne-babasına söver.'],
    ],
    hanefi: [
      'Müstakil başlık olarak zayıf görülse de pek çok meselede istihsân ve fesat engelleme yoluyla uygulanır.',
      'Hanefîler akitlerde tarafların dışa yansıyan beyanlarını (zâhir) esas alır; bu nedenle bey‘u’l-îne gibi bazı işlemlerde Ebû Yûsuf kazaen cevaza yaklaşırken, İmam Muhammed ve genel Hanefî fetvası faiz hilesini (töhmeti) önlemek için sedd-i zerâi‘ ruhunu işletir.',
      'Zâhire göre hükmetme ilkesi ile açık zarar ve hilelerin def’i dengesi.',
      'Kişinin niyeti dışa vurmadıkça zannî şüpheyle helâl alan gereksiz yere daraltılmaz.',
      'Serahsî, el-Mebsût, XIII, 18; İbn Âbidîn, V, 273.',
    ],
    safii: [
      'Akitlerde zâhirî şartlar tamamsa sırf gizli niyet/vesile şüphesiyle akit batıl sayılmaz.',
      'Şâfiî mezhebi, müstakil bir sedd-i zerâi‘ delili yerine açık nass ve zâhirî akit sıhhatini esas alır; örneğin bey‘u’l-îneyi kazaen sahih, diyaneten (kötü niyet varsa) haram veya mekruh sayar.',
      'Hükümlerin gizli kalp niyetlerine değil dışa yansıyan objektif unsurlara bağlanması ilkesi.',
      'Hukuk güvenliği, hâkimin insanların kalbini okumaya çalışmamasını gerektirir.',
      'Şâfiî, el-Ümm, III, 74–78; Nevevî, el-Mecmû’, IX, 388.',
    ],
    maliki: [
      'En güçlü usûl delillerindendir: Çoğunlukla veya kesin olarak harama götüren tüm mübah vasıtalar yasaklanır.',
      'Mâlikî mezhebi sedd-i zerâi‘ ilkesini dört kademeye ayırır; harama kesin veya galip ihtimalle götüren bütün mübah satış ve fiiller (bey‘u’l-îne, içki üreticisine üzüm satmak, hileli nikâh) hem diyaneten hem kazaen batıldır.',
      'En’âm 6/108 ayeti, fitne ve hileye giden yolları kapatan çok sayıda sahih hadis.',
      'Vesileler maksatların hükmünü alır; haram sonuca giden köprü yıkılmadıkça yasak korunamaz.',
      'Karâfî, el-Furûk, II, 32–34; Şâtıbî, el-Muvâfakât, IV, 194–202.',
    ],
    hanbeli: [
      'Temel usûl delilidir; faize, zulme veya harama araç kılınan bütün hileler (hiyel) kesinlikle batıldır.',
      'Hanbelî mezhebi (ve İbn Kayyim’in 99 örnekle temellendirdiği çizgi) Mâlikîlerle aynı biçimde sedd-i zerâi‘i temel delil sayar; şeklen meşru görünse bile maksadı haram olan her hileli sözleşmeyi batıl kabul eder.',
      'Hadislerdeki "Îne satışıyla uğraştığınızda..." uyarısı ve Yahudilerin av yasağını hileyle aşmalarının kınanması.',
      'Akitlerde itibar lafızlara değil gerçek maksat ve sonuca verilir.',
      'İbn Kayyim, İ‘lâmü’l-Muvakki‘în, III, 135–159.',
    ],
    contemporaryNote:
      'Finansal piyasalarda kara para aklama, şike, manipülasyon ve faizli krediyi sahte mal alım-satımıyla perdeleyen organize teverruk işlemlerinin denetiminde Mâlikî ve Hanbelîlerin sedd-i zerâi‘ ilkesi çağdaş fıkıh kurullarının başlıca denetim kıstasıdır.',
    kaideIds: ['kaide-3', 'kaide-19', 'kaide-30'],
  }),
  buildMesele({
    id: 'sahabe-kavlinin-baglayiciligi',
    code: 'FIK-92',
    title: 'Sahâbe Kavlinin (Mezhebü’s-Sahâbî) Fıkıhta Delil Değeri',
    arabicTitle: 'حجية قول الصحابي ومكانته في الاستدلال الفقهي',
    domain: 'Usûl & Metodoloji',
    summary:
      'Hakkında açık nass veya icmâ bulunmayan ictihadî bir meselede tek bir sahâbînin fetvasının sonraki müçtehitler için bağlayıcı şer’î hüccet sayılıp sayılmayacağı.',
    introProse:
      'Sahâbîler vahyin nüzulüne şahit olmuş, Hz. Peygamber’in dil ve maksat dünyasında yetişmiş ilk nesildir. Bir meselede sahâbenin tamamı ittifak etmişse bu icmâdır; ancak tek bir sahâbînin kendi re’yiyle verdiği ve başkalarının muhalefet etmediği bir fetva (kavl-i sahâbî), kıyasa takdim edilen bağlayıcı bir delil midir? Dört mezhep bu soruda iki farklı usûl anlayışını temsil eder.',
    quote: [
      'Kur’ân ve Sünnette bulamadığımızda sahâbe kavillerine bakarız; dilediğimizin sözünü alır, onların sözlerinin dışına çıkmayız.',
      'İmam Ebû Hanîfe’den nakledilen usûl ilkesi (Serahsî, Usûl, II, 105)',
    ],
    texts: [
      ['Ayet', 'Tevbe Sûresi, 9/100', 'İslam’da öne geçen muhacirler ve ensar ile onlara güzellikle tâbi olanlardan Allah razı olmuştur.'],
      ['Hadis', 'Tirmizî, İlim, 16', 'Benim sünnetime ve benden sonra gelecek râşid halifelerin sünnetine sımsıkı sarılın.'],
    ],
    hanefi: [
      'Sahâbe kavli (kıyasa aykırı olsa bile) bağlayıcı hüccettir ve kıyastan önce gelir.',
      'Hanefî usûlüne göre (mütekaddimûnun ağırlıklı görüşü) bir sahâbînin başka sahâbîlerce reddedilmeyen kavli kıyasa takdim edilir; çünkü sahâbînin kıyasa aykırı bir hüküm vermesi, muhtemelen işittiği bir nebevî hadise (tevkîf) dayanır. Ancak sahâbe kendi arasında ihtilaf etmişse aralarından biri tercih edilir.',
      'Tevbe 9/100 ve sahâbenin vahiy ortamına doğrudan şahitliği.',
      'Akıl ve kıyasla bilinemeyecek miktarlarda (ör. mehrin 10 dirhem olması, hayzın 10 gün olması) sahâbe kavli merfû hadis hükmündedir.',
      'Serahsî, Usûlü’s-Serahsî, II, 105–112.',
    ],
    safii: [
      'Cedîd görüşe göre tek bir sahâbînin ictihadî kavli bağlayıcı şer’î hüccet değildir (icmâ müstesna).',
      'İmam Şâfiî’nin Mısır’daki son (cedîd) görüşüne göre sahâbî de masum olmayan bir müçtehittir; nitekim sahâbîler birbirlerine muhalefet edebilmişlerdir. Bu yüzden şahsî sahâbe kavli tek başına bağlayıcı delil değildir, fakat kuvvetli bir istişare ve tercih karinesidir.',
      'Haşr 59/2’deki "ey basiret sahipleri ibret alın" emri ile sahâbîlerin birbirlerinin içtihadına uymak zorunda olmamaları.',
      'Bağlayıcı hüccet yalnız masum kaynak (Kitap, Sünnet ve ümmet icmâı) ile sabit olur.',
      'Şâfiî, el-Ümm, VII, 280; Gazzâlî, el-Müstasfâ, I, 260.',
    ],
    maliki: [
      'Özellikle Medineli fakih sahâbîlerin ve Hulefâ-i Râşidîn’in kavilleri güçlü delildir ve kıyasa tercih edilir.',
      'Mâlikî mezhebi, İmam Mâlik’in el-Muvatta’da yüzlerce sahâbe fetvasını hükme esas alması doğrultusunda, özellikle Medine’de tatbik edilen sahâbe kavillerini kuvvetli delil kabul eder.',
      'Râşid halifelerin sünnetine uyma hadisi ve Medine ilim silsilesi.',
      'Vahyin indiği şehirde yaşayan sahâbîlerin fetvaları nebevî sünnetin en güvenilir tefsiridir.',
      'Karâfî, Şerhu Tenkîhi’l-Fusûl, s. 445; Şâtıbî, el-Muvâfakât, IV, 75.',
    ],
    hanbeli: [
      'Muhalifi bilinmeyen sahâbe kavli hüccettir ve kıyastan önce gelir.',
      'Hanbelî mezhebine göre hakkında başka bir sahâbînin muhalefeti bulunmayan sahâbe fetvası delildir ve kıyasa tercih edilir; ihtilaf varsa Kitap ve Sünnete en yakın olan seçilir.',
      'İmam Ahmed’in "Sahâbe sözünün dışına çıkmayız" metodu ve sahâbenin faziletine dair nasslar.',
      'Sahâbe, Kur’ân dilini ve nebevî maksatları sonraki nesillerden çok daha iyi idrak etmiştir.',
      'İbn Kayyim, İ‘lâmü’l-Muvakki‘în, IV, 118–156.',
    ],
    contemporaryNote:
      'Günümüzde sahâbe fetvalarının özellikle örf, kamu yönetimi ve yeni ortaya çıkan kurumsal sorunlardaki (Hz. Ömer’in vergi ve yargı içtihatları gibi) dinamizmi, çağdaş içtihat metodolojisi için en zengin tarihî rehber olarak incelenmektedir.',
    kaideIds: ['kaide-16', 'kaide-39', 'kaide-58'],
  }),
  buildMesele({
    id: 'seru-men-kablena-onceki-seriatlar',
    code: 'FIK-93',
    title: 'Şer‘u Men Kablenâ (Önceki Peygamberlerin Şeriatlarının Bizi Bağlayıcılığı)',
    arabicTitle: 'شرع من قبلنا هل هو شرع لنا في أصول الفقه',
    domain: 'Usûl & Metodoloji',
    summary:
      'Kur’ân-ı Kerîm veya sahih Sünnette nakledilip de yürürlükten kaldırıldığına (nesh) dair bir kayıt bulunmayan önceki şeriat hükümlerinin (kısas, kefalet, su paylaşımı vb.) İslam ümmetini bağlayıp bağlamadığı.',
    introProse:
      'Kur’ân-ı Kerîm’de Hz. Mûsâ, Hz. Dâvûd, Hz. Yûsuf ve Hz. Sâlih dönemlerine dair pek çok hukukî hüküm (ör. Mâide 5/45’teki kısas, Yûsuf 12/72’deki cuâle/ödül vaadi, Kamer 54/28’deki nöbetleşe su kullanımı/mühâyee) anlatılmaktadır. Hakkında özel bir nesh veya tasdik ibaresi bulunmayan bu hükümlerin bizim için de geçerli şer’î delil sayılıp sayılmayacağı, cumhur ile Şâfiî usûlü arasında önemli bir ayrım doğurmuştur.',
    quote: [
      'İşte onlar Allah’ın hidayet ettiği kimselerdir; sen de onların yoluna (hüdâhum) uy.',
      'En’âm Sûresi, 6/90',
    ],
    texts: [
      ['Ayet', 'Mâide Sûresi, 5/45', 'Tevrat’ta onlara cana can, göze göz, buruna burun, kulağa kulak, dişe diş ve yaralara karşılıklı kısas yazdık.'],
      ['Ayet', 'Mâide Sûresi, 5/48', 'Sizden her biriniz için ayrı bir şeriat ve bir yol (minhâc) tayin ettik.'],
    ],
    hanefi: [
      'Kur’ân veya sahih Sünnette reddedilmeden nakledilen önceki şeriat hükümleri bizim için de geçerli şeriattır.',
      'Hanefî usûlüne göre Kur’ân’da veya sahih hadiste kınanmadan ve neshedildiği belirtilmeden nakledilen önceki şeriat hükümleri (ör. Mâide 5/45’teki kısas eşitliği ve su paylaşım nöbeti) artık İslam şeriatının onayladığı bağlayıcı hükümlerdir.',
      'En’âm 6/90’daki "onların hidayetine uy" ayeti ve Hz. Peygamber’in Tevrat’taki kısas ayetini hükme esas alması.',
      'Vahyin kaynağı birdir; İslam tarafından kaldırıldığı bildirilmedikçe önceki adil hükümler yürürlükte kalır.',
      'Serahsî, Usûlü’s-Serahsî, II, 99–105; Pezdevî, III, 980.',
    ],
    safii: [
      'Meşhur görüşe göre önceki şeriatlar tek başına bizim şeriatımız değildir; ancak İslam’ın onayladığı delille bağlar.',
      'Şâfiî usûlünün tercih edilen görüşüne göre İslam şeriatı önceki şeriatları küllî olarak yürürlükten kaldırmıştır; dolayısıyla önceki bir hüküm Kur’ân’da kıssa olarak zikredilmekle bağlayıcı olmaz, ancak ayrıca İslam ümmetine hitap eden bir nassla sabit olursa bağlar.',
      'Mâide 5/48: "Her biriniz için ayrı bir şeriat ve yol kıldık" ayeti.',
      'Her ümmet kendi peygamberinin müstakil şeriatıyla sorumludur; kıssalar ibret ve tarihî bilgi amaçlıdır.',
      'Gazzâlî, el-Müstasfâ, I, 245–254; Râzî, el-Mahsûl, VI, 42.',
    ],
    maliki: [
      'Kur’ân ve Sünnette inkâr edilmeden zikredilen önceki şeriat hükümleri hüccettir.',
      'Mâlikî usûlünün meşhur görüşü de Hanefîler gibi, sahih İslamî kaynaklarla sabit olup neshedilmediği bilinen önceki peygamber hükümlerinin bizim için de delil teşkil ettiğidir (ör. Yûsuf 12/72’den cuâle ve kefalet delili çıkarılması).',
      'En’âm 6/90 ve Nahl 16/123 ayetlerinin genel hidayet sürekliliği.',
      'Allah’ın önceki peygamberler eliyle koyduğu adil hukuk kuralları, kaldırılmadıkça geçerliliğini korur.',
      'Karâfî, Şerhu Tenkîhi’l-Fusûl, s. 444.',
    ],
    hanbeli: [
      'Sahih yolla nakledilip neshedilmemiş önceki şeriat hükümleri delildir.',
      'Hanbelî mezhebinde tercih edilen görüşe göre Kur’ân ve sahih Sünnet aracılığıyla bize ulaşan ve İslam’da neshedildiğine dair delil bulunmayan hükümler bizim için de şer’î hüccettir.',
      'Hz. Peygamber’in önceki peygamberlerin sünnetine dair ikrarları ve Mâide 5/45 uygulaması.',
      'Burada dayanılan kaynak tahrif edilmiş eski kitaplar değil, bizzat Kur’ân’ın sahih naklidir.',
      'İbn Kudâme, Ravdatü’n-Nâzır, I, 412–418.',
    ],
    contemporaryNote:
      'Kayıp eşyayı bulana ödül vaadi (cuâle), su ve tarım kaynaklarının nöbetleşe paylaşımı (mühâyee) ve uluslararası sözleşmelere sadakat gibi pek çok kurumun fıkhî temelinde bu usûl prensibi önemli bir rol oynamaktadır.',
    kaideIds: ['kaide-5', 'kaide-12', 'kaide-36'],
  }),
  buildMesele({
    id: 'mefhum-i-muhalefetin-delaleti',
    code: 'FIK-94',
    title: 'Mefhûm-ı Muhâlefetin (Ters Anlam Delâleti) Fıkıhta Hücciyeti',
    arabicTitle: 'حجية مفهوم المخالفة بين الحنفية والجمهور',
    domain: 'Usûl & Metodoloji',
    summary:
      'Bir nassın belirli bir sıfat, şart, sayı veya sınırla (ör. "otlakta otlayan koyunlarda zekât vardır") kayıtlandığı durumlarda, bu kaydın bulunmadığı hâllerde tersinin hüküm ifade edip etmeyeceği.',
    introProse:
      'Bir nassın açıkça söylediğinin tersini (mefhûm-ı muhâlefet / delîlü’l-hitâb) hüküm kaynağı saymak, dört mezhebin furû-i fıkıhta yüzlerce meselede farklı sonuçlara ulaşmasının en derin dilbilimsel sebebidir. Cumhur (Şâfiî, Mâlikî, Hanbelî) belirli şartlarla mefhûm-ı muhâlefeti hüccet kabul ederken, Hanefîler şer’î nasslarda bunun bağlayıcı olmadığını (ancak beşerî sözleşmelerde geçerli olduğunu) savunur.',
    quote: [
      'Şer’î nasslarda bir vasfın zikredilmesi, o vasfın bulunmadığı yerden hükmün kaldırılmasını gerektirmez; ancak akit ve örfî beyanlarda itibar edilir.',
      'Serahsî, Usûlü’s-Serahsî, I, 255',
    ],
    texts: [
      ['Hadis', 'Buhârî, Zekât, 38', 'Otlakta (sâime) otlayan koyunlarda kırkta bir zekât vardır. (Sıfat mefhûmu: Ahırda beslenenlerde zekât yok mudur?)'],
      ['Ayet', 'Hucurât Sûresi, 49/6', 'Eğer bir fâsık size bir haber getirirse onu araştırın. (Şart/sıfat mefhûmu: Âdil kişinin haberi kabul edilir.)'],
    ],
    hanefi: [
      'Şer’î nasslarda (Kur’ân ve Sünnette) mefhûm-ı muhâlefet hüccet değildir; yalnız beşerî akit ve vakfiyelerde geçerlidir.',
      'Hanefî usûlüne göre bir ayet veya hadiste belirli bir vasıf ya da sayının anılması, diğer durumlarda tersi hükmün sabit olduğunu ispatlamaz (aksi hâlde pek çok ayet yanlış anlaşılır). Ancak insanların yaptıkları sözleşmelerde ve vakıf şartlarında örf gereği mefhûm-ı muhâlefete itibar edilir.',
      'Nisâ 4/23 ("himayenizdeki üvey kızlar") veya Bakara 2/278 gibi pek çok ayette kayıtların çoğunluğa binaen (galip hâl) zikredilmiş olması.',
      'Ters anlam çıkarmak yerine, hakkında nass olmayan durum için "berâet-i zimmet asıldır" veya başka bir delil aranır.',
      'Pezdevî, Kenzü’l-Vüsûl, I, 240; Serahsî, Usûl, I, 255.',
    ],
    safii: [
      'Sıfat, şart, gaye ve sayı mefhûmları belirli şartlarla hüccettir (lakap mefhûmu hariç).',
      'Şâfiî mezhebine göre Arap dilinde bir kaydın zikredilmesi boşuna (abes) olamayacağından, şayet galip hâl veya başka bir engel yoksa kaydın yokluğunda hükmün tersi sabit olur (ör. kulleteyn hadisinden az suyun necis olacağı sonucu).',
      'Arap dili belâgatı ve sahâbenin nasslardaki şart ve sınır ifadelerinden ters anlam çıkarması.',
      'Nassa konulan sıfat ve sayı kayıtlarının hukukî bir fayda (tahsis) üretmesi dilin gereğidir.',
      'Şîrâzî, el-Lüma‘, s. 45; Nevevî, el-Mecmû’, I, 114.',
    ],
    maliki: [
      'Sıfat, şart, gaye ve sayı mefhûmları (galip hâl istisnaları dışında) geçerli şer’î delildir.',
      'Mâlikî mezhebi de cumhurla birlikte mefhûm-ı muhâlefeti hüccet kabul eder; ancak "sâime" (otlak hayvanı) gibi bazı meselelerde daha güçlü bir genel nass veya Medine ameli varsa mefhûmu terk eder.',
      'Arapça hitap kuralları ve Hucurât 49/6’dan âdil râvînin haberinin makbul çıkması.',
      'Dilî delâletlerin işletilmesi nasslardan çıkarılabilecek hüküm kapasitesini zenginleştirir.',
      'Karâfî, Şerhu Tenkîhi’l-Fusûl, s. 54–59.',
    ],
    hanbeli: [
      'Sıfat, şart, gaye, istisna ve sayı mefhûmları kuvvetli birer delildir.',
      'Hanbelî usûlü mefhûm-ı muhâlefeti en tutarlı işleten mezheplerdendir; hem kulleteyn hem de sâime hayvan zekâtı gibi birçok furû meselesini doğrudan bu delâlet kuralıyla hükme bağlar.',
      'Sahâbenin ve Arap dil bilginlerinin nasslardaki kayıtları sınırlayıcı anlaması.',
      'Şâri’in koyduğu vasıf ve sınırların hükümde tesirli olması aslî kuraldır.',
      'İbn Kudâme, Ravdatü’n-Nâzır, II, 134–144.',
    ],
    contemporaryNote:
      'Modern hukuk yorumunda "a contrario" (zıt kanıt) yorumu olarak bilinen bu metot, kanun maddelerinin ve sözleşmelerin yorumlanmasında hâlâ en temel hukuk tekniğidir; Hanefîlerin sözleşmelerde kabul edip kutsal metinlerde ihtiyatlı yaklaşması dikkat çekici bir dil felsefesi ayrımıdır.',
    kaideIds: ['kaide-60', 'kaide-61', 'kaide-12'],
  }),
  buildMesele({
    id: 'yapay-zeka-otonom-sistemler-tazmin',
    code: 'FIK-95',
    title: 'Yapay Zekâ ve Otonom Sistemlerin Verdiği Zararlarda Hukukî Sorumluluk (Damân)',
    arabicTitle: 'المسؤولية التقصيرية وضمان أضرار الذكاء الاصطناعي والأنظمة ذاتية القيادة',
    domain: 'Güncel Meseleler',
    summary:
      'Otonom araçlar, tıbbî teşhis algoritmaları veya otomatik ticaret botları maddî ya da bedensel bir zarara yol açtığında tazmin sorumluluğunun (damân) yazılımcıya mı, işletene mi yoksa kullanıcıya mı ait olacağı.',
    introProse:
      'Kendi başına karar verebilen yapay zekâ sistemleri ve sürücüsüz araçlar, klasik sorumluluk hukukunun "iradeli fail" varsayımını zorlamaktadır. Fıkıh literatüründeki "mübâşir" (doğrudan fail) ile "mütesebbib" (sebep olan) ayrımı (Mecelle md. 89–93), başıboş hayvan/alet zararı (cinâyetü’l-acemâ) ve meslekî kusur (taksîr) kuralları, dört mezhep birikimi ışığında bu çağdaş soruna güçlü bir tazmin çerçevesi sunar.',
    quote: [
      'Mübâşir müteammid olmasa bile zâmindir; mütesebbib ise ancak kasıt veya kusur (teammüd/taksîr) bulunursa zâmin olur.',
      'Mecelle-i Ahkâm-ı Adliyye, Madde 92 & 93',
    ],
    texts: [
      ['Hadis', 'Buhârî, Diyât, 28', 'Başıboş hayvanın (sahibinin kusuru olmaksızın verdiği) zararı hederdir (ancak gece ekine girmesi veya sahibin ihmali hâlinde tazmin gerekir).'],
      ['İcmâ / Eser', 'Mecelle, Madde 85 & 92', 'Nimet külfet (el-harâc bi’d-damân) karşılığındadır; zararı doğuran aleti işleten, önlenebilir riskin sorumluluğunu taşır.'],
    ],
    hanefi: [
      'Mübâşir–mütesebbib ayrımı ve Mecelle (md. 90–93) gereği, zarar üretim/kod hatasından doğarsa üretici, işletme kusurundan doğarsa işleten sorumludur.',
      'Hanefî sorumluluk teorisine göre yapay zekâ şuursuz bir alet (âlet) hükmündedir; fiil doğrudan onu çalıştıran veya hatalı programlayan insan failine (mütesebbib / mübâşir) izafe edilir. Mücbir sebep dışındaki öngörülebilir sistem risklerinde "el-harâc bi’d-damân" gereği ticarî menfaati alan kurum tazminle sorumludur.',
      'Mecelle md. 85, 89–93 ve "zarar izale olunur" (md. 20) kaidesi.',
      'Şuursuz yazılıma hukukî zimmet yüklenemez; kâr elde eden işletici ve kusurlu üretici zararı paylaşır.',
      'Kâsânî, Bedâyiu’s-Sanâyi’, VII, 272; Mecelle, md. 85–93.',
    ],
    safii: [
      'Kusursuz mal/alet muhafazası esastır; kontrolsüz bırakılan otonom sistemin verdiği zararı işleten ve malik tazmin eder.',
      'Şâfiî mezhebine göre hayvan veya tehlikeli aletin kontrolünü elinde tutan kimse (yed sahibi), onun başkalarına zarar vermesini önlemekle yükümlüdür; sistemin hatası yazılımdan kaynaklanıyorsa üreticiye rücu edilir.',
      'İnsanın can ve mal dokunulmazlığının korunması (masûmiyet) ve gözetim sorumluluğu.',
      'Otonom aracın veya yazılımın sokağa/piyasaya salınması, doğrudan malikin gözetim yükümlülüğü altındadır.',
      'Nevevî, Ravdatü’t-Tâlibîn, IX, 212–218.',
    ],
    maliki: [
      'Maslahat-ı mürsele ve sedd-i zerâi‘ gereği yüksek riskli otonom sistemlerde zorunlu tekâfül sigortası ve işleten sorumluluğu esastır.',
      'Mâlikî mezhebi, zararı önleme ve mağdurun hakkını zayi etmeme gayesiyle, tehlikeli teknolojileri ticarî amaçla kullanan şirketlerin kusursuz/objektif tazmin sorumluluğunu ve toplu teminat (tekâfül) havuzlarını meşru ve gerekli görür.',
      'Kamu yararını koruma (mesâlih-i mürsele) ve "lâ darara" hadisi.',
      'Mağdurun karmaşık algoritma kodunda kusur ispatlaması imkânsızdır; hukuk mağduru korumalıdır.',
      'Karâfî, el-Furûk, IV, 27; Desûkî, IV, 355.',
    ],
    hanbeli: [
      'Hatalı tasarım üreticinin, ihmalli gözetim kullanıcının tazmin sorumluluğudur; diyet ve mal zararı zayi edilemez.',
      'Hanbelî mezhebine göre ister kasten ister hatayla olsun başkasının canına veya malına sebebiyet veren aletin zararı, ona doğrudan sebep olan (tasarımcı veya işletici) tarafından ödenir; cana gelen zararda âkıle/sigorta devreye girer.',
      '"Müslümanın kanı ve malı heder edilemez" ilkesi ve hataen öldürmede diyet sorumluluğu.',
      'Tazmin sorumluluğunun belirlenmesinde teknik bilirkişi raporuyla illiyet bağı tespit edilir.',
      'İbn Kudâme, el-Muğnî, XII, 540–552.',
    ],
    contemporaryNote:
      'Uluslararası İslam Fıkıh Akademisi’nin yapay zekâ sempozyumlarında, yapay zekâya müstakil şahsiyet (ehliyet-i edâ) verilemeyeceği, ancak zararların tazmininde "el-harâc bi’d-damân" kaidesi uyarınca üretici, işleten ve zorunlu tekâfül sigortası mekanizmalarının devreye alınması gerektiği vurgulanmaktadır.',
    kaideIds: ['kaide-19', 'kaide-85', 'kaide-92', 'kaide-93'],
  }),
  buildMesele({
    id: 'beyin-olumu-ve-yasam-destegi',
    code: 'FIK-96',
    title: 'Beyin Ölümünün Şer’î Ölüm Sayılması ve Yaşam Destek Ünitesinin Kapatılması',
    arabicTitle: 'موت الدماغ ورفع أجهزة الإنعاش الصناعي في الفقه المعاصر',
    domain: 'Güncel Meseleler',
    summary:
      'Beyin sapı dâhil tüm beyin fonksiyonları geri dönülmez biçimde durmuş ancak kalbi mekanik cihazla çalıştırılan hastanın şer’an ölü sayılıp sayılmayacağı ve cihazın fişinin çekilmesinin hükmü.',
    introProse:
      'Modern yoğun bakım teknolojisi, beyin tamamen işlevini yitirdiği hâlde solunum ve dolaşımı makinelerle yapay olarak sürdürebilmektedir. Bu durum hem hastanın yaşam destek ünitesinden ayrılması (pasif ötanazi farkı), hem organ nakli hem de miras/iddet hükümlerinin başlangıç anı açısından çağdaş fıkhın en hassas biyoetik meselesini oluşturmuştur.',
    quote: [
      'Ölüm, ruhun bedenden ayrılmasıdır; tıbbî olarak geri dönüşü kesinleşmiş biçimde biten beyin fonksiyonu ile kalbin durması arasındaki sınır uzman heyetçe tespit edilir.',
      'İslam Fıkıh Akademisi (Cidde, 1986, 17 sayılı karar)',
    ],
    texts: [
      ['Ayet', 'En‘âm Sûresi, 6/151', 'Allah’ın haram kıldığı cana haksız yere kıymayın.'],
      ['İcmâ / Eser', 'Mecelle, Madde 4 & 5', 'Yakîn şek ile zâil olmaz; bir şeyin bulunduğu hâl üzere kalması asıldır (hayatın devamı asıldır, ölüm kesin tıbbî delille sabit olmalıdır).'],
    ],
    hanefi: [
      'Yaşam desteği tedavisi faydasızlaşmışsa cihazın kapatılması caizdir; ancak miras ve iddet için kalbin durması ihtiyatlıdır.',
      'Hanefî usûlündeki istishâb (hayatın devamı asıldır) ve "tedavi mübah/menduptur, faydasızlaşan tedaviyi bırakmak öldürmek değildir" ilkeleri ışığında, uzman heyetçe geri dönüşü imkânsız beyin ölümü kesinleşen hastada cihazların kapatılması caiz görülür; miras ve evlilik hükümlerinde ise tam kalp-solunum durması beklenir.',
      'Mecelle md. 4–5 (istishâb) ve faydasız tedavinin zorunlu olmaması.',
      'Cihazı kapatmak canlıyı öldürmek değil, yapay müdahaleyi sonlandırmaktır; fakat miras gibi haklarda kesin ölüm anı esastır.',
      'İbn Âbidîn, VI, 389 (tıbbî tedavi sınırları); Çağdaş Hanefî kurullar.',
    ],
    safii: [
      'Geri dönülmez beyin sapı ölümü kesinleştiğinde yaşam destek cihazının çekilmesi caizdir.',
      'Şâfiî mezhebinin "faydası umulmayan tedaviyi terk etmek haram değildir" ve "hareketü’l-mezbûh" (kesilmiş canlının refleks hareketi hayat sayılmaz) klasik doktrini, cihazla yapay olarak sürdürülen dolaşımın gerçek hayat olmadığını destekler.',
      'Klasik Şâfiî fıkhındaki "hayat-ı müstakirre" (istikrarlı hayat) ile "hareketü’l-mezbûh" ayrımı.',
      'İstikrarlı şuur ve iradî hayat tamamen bittiğinde makinenin pompaladığı kan hakiki yaşam sayılmaz.',
      'Nevevî, Ravdatü’t-Tâlibîn, IX, 154 (hayat-ı müstakirre ayrımı).',
    ],
    maliki: [
      'Uzman üç hekimden oluşan heyet beyin ölümünü kesinleştirirse cihazın kapatılması caizdir.',
      'Mâlikî mezhebinin maslahat ve zararı giderme (hem hastaya anlamsız müdahale hem yoğun bakım yatağının başka canlı hastalara açılması) ilkeleri, kesinleşmiş beyin ölümünde yaşam desteğinin sonlandırılmasına cevaz verir.',
      'Zararın giderilmesi (izâletü’d-darar) ve tıbbî ehlin (ehl-i hibre) şehadeti.',
      'Faydasız cihaz kullanımı hem aileye ağır mânevî yük hem de diğer hastaların yaşam hakkına engel oluşturur.',
      'Desûkî, Hâşiye, IV, 260; İslam Fıkıh Akademisi Mâlikî üyelerinin görüşleri.',
    ],
    hanbeli: [
      'Ölüm alametlerinin kesinleşmesi ve tedavinin faydasızlığı hâlinde cihazın durdurulması caizdir (aktif ötanazi haramdır).',
      'Hanbelî mezhebine göre tedavi aslen vacip değil mübahtır; dolayısıyla iyileşme ümidi sıfıra inen beyin ölümü hastasında yapay solunum cihazının kapatılması caizdir, ancak hastaya öldürücü ilaç vermek (aktif ötanazi) kesinlikle cinayettir.',
      'Tedavinin mübahlığına dair klasik Hanbelî yaklaşımı ve uzman doktorların bilirkişiliği.',
      'Faydasız yapay desteği kesmekle kasten öldürmek arasında kesin hukukî ve ahlâkî fark vardır.',
      'İbn Kudâme, el-Muğnî, III, 369; Cidde & Mekke Fıkıh Akademisi kararları.',
    ],
    contemporaryNote:
      'İslam İşbirliği Teşkilatı Fıkıh Akademisi (Cidde, 1986) beyin sapı ölümünü şer’î ölüm sayarak hem cihazın kapatılmasına hem organ nakline cevaz vermiş; Mekke Fıkıh Akademisi (1987) ise cihazın kapatılmasına izin vermekle birlikte miras ve iddet hükümlerinin kalbin tamamen durmasıyla başlamasını daha ihtiyatlı bulmuştur.',
    kaideIds: ['kaide-4', 'kaide-19', 'kaide-21'],
  }),
  buildMesele({
    id: 'tup-bebek-ve-yardimci-ureme',
    code: 'FIK-97',
    title: 'Tüp Bebek (IVF), Embriyo Dondurma ve Taşıyıcı Annelik',
    arabicTitle: 'أطفال الأنابيب وتجميد الأجنة والأم البديلة في الفقه الإسلامي',
    domain: 'Güncel Meseleler',
    summary:
      'Resmî nikâhlı eşlerin kendi üreme hücreleriyle uygulanan tüp bebek (IVF) tedavisinin cevazı, dondurulmuş embriyoların boşanma/ölüm sonrası kullanımı ve üçüncü şahıs (donör / taşıyıcı anne) yasağı.',
    introProse:
      'Tıbbî kısırlık tedavilerinin en ileri aşaması olan yardımcı üreme teknikleri (tüp bebek / mikroenjeksiyon), dinin beş temel maksadından biri olan "neslin korunması" (hıfzu’n-nesl) ilkesini doğrudan ilgilendirir. Çağdaş fıkıh kurulları dört mezhebin ortak nesep ilkelerinden hareketle, nikâhlı eşler arasındaki tıbbî müdahaleyi caiz görürken üçüncü kişilerin (sperm/yumurta bankası, taşıyıcı anne) sürece dâhil olmasını ittifakla yasaklamıştır.',
    quote: [
      'Evlilik bağı devam ederken yalnız eşlerin kendi hücreleriyle ve tam güvenlik tedbirleriyle yapılan tüp bebek tedavisi caizdir; üçüncü şahsın müdahalesi nesep karışıklığı sebebiyle haramdır.',
      'İslam Fıkıh Akademisi (Amman, 1986, 16 sayılı karar)',
    ],
    texts: [
      ['Ayet', 'Mücâdele Sûresi, 58/2', 'Onların anneleri ancak kendilerini doğuran kadınlardır.'],
      ['Hadis', 'Buhârî, Ferâiz, 18', 'Çocuk meşru evlilik yatağına (firâş) aittir.'],
    ],
    hanefi: [
      'Eşlerin kendi hücreleriyle nikâh sürerken caizdir; taşıyıcı anne ve koca vefatından sonra embriyo transferi haramdır.',
      'Hanefî nesep ve zaruret ilkelerine göre tıbbî ihtiyaç sebebiyle yalnız evli eşlerin kendi sperm ve yumurtasının laboratuvarda döllenip kadının kendi rahmine yerleştirilmesi caizdir. Koca öldükten veya boşandıktan sonra dondurulmuş embriyonun rahme nakli ise nikâh bittiği için haramdır.',
      'Zaruretler mahzurlu şeyleri (avret açılması gibi tıbbî müdahaleleri) kendi miktarınca mübah kılar (Mecelle md. 21–22).',
      'Evlilik bağı sona erdiğinde artık meşru "firâş" (evlilik yatağı) kalmadığından yeni gebelik başlatılamaz.',
      'Kâsânî, VI, 243 (nesep ve firâş esasları); Diyanet İşleri Yüksek Kurulu kararları.',
    ],
    safii: [
      'Evlilik devam ederken eşler arası IVF caizdir; taşıyıcı annelik ve donör kullanımı kesinlikle haramdır.',
      'Şâfiî mezhebinin "ihtiramü’n-neseb" (nesebin dokunulmazlığı) esasına göre üçüncü bir kişinin genetik materyali veya rahmi kesinlikle kullanılamaz; şayet yasak ihlal edilip taşıyıcı anne doğum yaparsa doğuran kadın mı yoksa yumurta sahibi mi anne sayılır tartışması doğar ki bu nesep kaosu haramlığın delilidir.',
      'Mücâdele 58/2 ayeti ve "neslin korunması" zarûrî maksadı.',
      'Sadece meşru eşler arasında tıbbî kusuru aşmaya yönelik tedavi neslin devamını destekler.',
      'Nevevî, el-Mecmû’, XVIII, 120 (nesep esasları); Şâfiî çağdaş akademi kararları.',
    ],
    maliki: [
      'Sıkı karışma önlemleri (sedd-i zerâi‘) şartıyla eşler arası tüp bebek caizdir; fazla embriyo dondurmada ihtiyat esastır.',
      'Mâlikî mezhebinin sedd-i zerâi‘ prensibi, laboratuvarda hücre karışmasını önleyecek en yüksek kimlik doğrulama standartlarını zorunlu kılar; ihtiyaç fazlası embriyo üretilmemesi ve dondurulmuş embriyoların ticaret/deney konusu yapılmaması istenir.',
      'Sedd-i zerâi‘ ve neslin safiyetini koruma ilkesi.',
      'Hücrelerin karışma riski önlenemiyorsa tedaviye izin verilemez; mutlak güvenlik şarttır.',
      'Şâtıbî, el-Muvâfakât, II, 10; İslam Fıkıh Akademisi Mâlikî yaklaşımları.',
    ],
    hanbeli: [
      'Tıbbî zaruret ve evlilik devamı şartıyla eşler arası IVF caizdir; sperm/yumurta bağışı ve taşıyıcı annelik haramdır.',
      'Hanbelî fıkhının "tedavide mübahlık asıldır, ancak haram yolla tedavi olunmaz" ilkesi uyarınca, eşlerin kendi hücreleriyle çocuk sahibi olma çabası meşru tedavi sayılır; üçüncü kişinin dâhil olması ise zina hükmüne benzeyen nesep ihlalidir.',
      '"Tedavi olun, ancak haramla tedavi olmayın" hadisi (Ebû Dâvûd, Tıb, 11).',
      'Meşru evlilik içinde çocuk sahibi olma arzusu fıtrîdir; ancak nesep sınırı aşılamaz.',
      'İbn Kudâme, el-Muğnî, IX, 550 (nesep ahkâmı); Çağdaş Hanbelî fetva heyetleri.',
    ],
    contemporaryNote:
      'İhtiyaç fazlası dondurulmuş embriyoların başka çiftlere bağışlanması ittifakla haram olup, eşlerin evliliği sürerken yeniden kullanılmayacaksa tıbbî koruma sonlandırılarak tabii akışına bırakılması (imha değil yaşam desteğinin kesilmesi) çağdaş kurullarca en uygun çözüm kabul edilmektedir.',
    kaideIds: ['kaide-21', 'kaide-22', 'kaide-19'],
  }),
  buildMesele({
    id: 'fikri-mulkiyet-telif-ve-patent',
    code: 'FIK-98',
    title: 'Fikrî Mülkiyet, Telif Hakkı, Patent ve Yazılım Lisanslarının Fıkhî Değeri',
    arabicTitle: 'الملكية الفكرية وحقوق التأليف والاختراع في الفقه الإسلامي',
    domain: 'Güncel Meseleler',
    summary:
      'Kitap, yazılım, müzik/tasarım, patent ve ticari marka gibi gayrimaddî (soyut) eserler üzerindeki telif haklarının mal sayılıp satılabileceği ve korsan kullanımın kul hakkı/gasp hükmü.',
    introProse:
      'Klasik fıkıhta malın maddî (ayn) mı yoksa menfaat ve hakları da kapsayan bir değer mi olduğu tartışması, bugün bilgi ekonomisinin temel direği olan telif hakkı, patent, marka ve yazılım lisanslarının fıkhî statüsünü belirlemektedir. Çağdaş İslam hukukçuları dört mezhebin mal, örf ve menfaat doktrinlerini sentezleyerek fikrî mülkiyetin dokunulmaz bir malî hak olduğuna karar vermiştir.',
    quote: [
      'Ticarî isim, marka, telif ve ihtira (patent) hakları çağdaş örfte kendilerine has malî kıymeti bulunan özel haklardır; bunlara izinsiz tecavüz caiz değildir.',
      'İslam Fıkıh Akademisi (Kuveyt, 1988, 43 sayılı karar)',
    ],
    texts: [
      ['Ayet', 'Nisâ Sûresi, 4/29', 'Mallarınızı aranızda bâtıl yollarla (haksızca) yemeyin; ancak karşılıklı rızaya dayanan ticaret müstesna.'],
      ['İcmâ / Eser', 'Mecelle, Madde 36 & 45', 'Âdet muhakkemdir; örf ile tayin, nass ile tayin gibidir (çağdaş örfün malî değer tanıdığı haklar hukuken korunur).'],
    ],
    hanefi: [
      'Müteahhir Hanefî örf ve hak teorisine göre malî değer taşıyan telif, patent ve marka hakları satılabilir ve korunur.',
      'Klasik Hanefî metinlerinde mal yalnız aynî eşyaya hasredilmişse de müteahhir Hanefîler (İbn Nüceym, İbn Âbidîn) örfün kıymet biçtiği "hakk-ı gedik, hakk-ı mürûr, hakk-ı teâlî" gibi mücerret hakları mal kapsamında değerlendirmiştir; çağdaş Hanefî âlimler telif ve yazılım lisanslarını bu haklara kıyas ederek koruma altına almıştır.',
      'Mecelle md. 36 (örfün hakemliği) ve "hakk-ı mücerred"in örfle malî değer kazanması.',
      'Yıllarca emek ve sermaye harcanarak üretilen bir yazılım veya kitabın korsan kopyalanması açık bir emek gasbıdır.',
      'İbn Âbidîn, Reddü’l-Muhtâr, IV, 518; Mustafa ez-Zerkâ, el-Medhal, III, 134.',
    ],
    safii: [
      'Menfaatler ve faydalı haklar aslen mal olduğundan fikrî mülkiyet hakları tam mal hükmündedir.',
      'Şâfiî mezhebi baştan beri menfaatleri ve faydalı hakları "mal" tanımına dâhil etmiştir. Dolayısıyla bir müellifin, mucidin veya yazılımcının zihnî emeğinin ürünü olan haklar satılabilir, kiralanabilir (lisanslanabilir) ve miras bırakılabilir.',
      'Menfaatin mal sayılması ve başkasının emeğini izinsiz kullanma yasağı.',
      'İzinsiz çoğaltma ve korsan yazılım kullanımı gasp hükmünde olup tazmin (ecr-i misil) gerektirir.',
      'Süyûtî, el-Eşbâh ve’n-Nezâir, s. 327; Nevevî, el-Mecmû’, IX, 250.',
    ],
    maliki: [
      'Menfaatler maldır ve bilimsel/teknolojik üretimi teşvik etmek (mesâlih-i mürsele) için telif/patent koruması vaciptir.',
      'Mâlikî mezhebine göre hem menfaatlerin mal olması hem de kamu yararı (yazar ve mucitlerin emeği korunmazsa ilim ve sanayi gelişmez) ilkeleri gereği fikrî mülkiyet hakları şer’an dokunulmazdır.',
      'Mesâlih-i mürsele ve haksız zararın (darar) önlenmesi ilkesi.',
      'Eser sahibinin maddi emeğini korumak, toplumun bilim ve teknoloji üretimini sürdürmesinin şartıdır.',
      'Şâtıbî, el-Muvâfakât, II, 18; Desûkî, III, 12.',
    ],
    hanbeli: [
      'Faydalı her menfaat ve hak maldır; telif, patent ve lisans sözleşmelerine uymak "şartlara bağlılık" gereğidir.',
      'Hanbelî mezhebi hem menfaati mal kabul eder hem de lisans sözleşmelerindeki kullanım kayıtlarını "Müslümanlar şartlarına bağlıdır" hadisi gereği bağlayıcı sayar; korsan yazılım ve izinsiz baskı haramdır.',
      'Akitlerde ve şartlarda serbesti ile kul hakkının dokunulmazlığı.',
      'Sadece ilmî atıf (iktibas) ve şahsî eğitim amaçlı sınırlı alıntılar örfen mübah sınırda kalır.',
      'İbn Kudâme, el-Muğnî, VI, 290; Çağdaş Hanbelî akademi kararları.',
    ],
    contemporaryNote:
      'İslam Fıkıh Akademisi (1988) ve Diyanet İşleri Yüksek Kurulu, korsan kitap basımı, lisanssız (crack’li) yazılım kullanımı ve marka taklidinin kul hakkı ihlali olduğu hususunda ittifak etmiştir; ancak insan hayatını ilgilendiren hayati ilaç patentlerinde tekelci fahiş fiyatlara karşı devletin zorunlu lisans (maslahat) müdahalesi meşru görülür.',
    kaideIds: ['kaide-36', 'kaide-19', 'kaide-83'],
  }),
  buildMesele({
    id: 'katilim-bankaciligi-murabaha-ve-teverruk',
    code: 'FIK-99',
    title: 'Katılım Bankacılığında Murabaha (Vâdeli Satış) ve Organize Teverruk',
    arabicTitle: 'المرابحة للآمر بالشراء والتورق المصرفي المنظم',
    domain: 'Güncel Meseleler',
    summary:
      'Müşterinin siparişi üzerine malı satın alıp kâr ekleyerek vadeli satan katılım bankacılığı murabahası (murâbaha li’l-âmir bi’ş-şirâ) ile nakit temini amaçlı organize teverruk işleminin fıkhî sınırları.',
    introProse:
      'Faizsiz finans kurumlarının temel ürünlerinden olan "sipariş üzerine murabaha" (konut, araç ve ticari mal finansmanı), İmam Şâfiî’nin el-Ümm’de zikrettiği klasik örneğe dayanır. Buna karşılık müşterinin sadece nakit elde etmek için kurumun aracı olduğu emtia borsasından vadeli mal alıp anında peşin sattığı "organize teverruk" (et-teverruku’l-munazzam) işlemi, faizli krediye (bey‘u’l-îne) benzeme riski nedeniyle yoğun tartışmalara konu olmuştur.',
    quote: [
      'Gerçek mülkiyet ve risk üstlenimi (kabz ve damân) olmaksızın sadece kâğıt üzerinde yapılan emtia devri, faizi şeklen perdeleyen bir hileye dönüşür.',
      'İslam Fıkıh Akademisi (Cidde, 2009, 179 sayılı karar — Organize Teverruk yasağı)',
    ],
    texts: [
      ['Ayet', 'Bakara Sûresi, 2/275', 'Allah alışverişi helâl, faizi ise haram kılmıştır.'],
      ['İcmâ / Eser', 'İmam Şâfiî, el-Ümm, III, 39', 'Bir kimse başkasına "şu malı satın al, ben senden şu kadar kârla alayım" dese ve satın aldıktan sonra serbest iradeyle ikinci satışı yapsalar bu alışveriş caizdir.'],
    ],
    hanefi: [
      'Kurum malı gerçekten mülkiyetine alıp (kabz) riskini üstlendikten sonra satarsa murabaha caizdir; vaadin bağlayıcılığı tartışmalıdır.',
      'Hanefî ilkelere göre murabahanın faizden ayrılması için finans kurumunun malı önce satıcıdan fiilen/hükmen teslim alıp mülkiyet riskini (damân) taşıması ve ikinci satışı bundan sonra yapması şarttır. Kâğıt üstünde fiktif (gerçekleşmeyen) alım-satımlı organize teverruk ise caiz görülmez.',
      '"el-Harâc bi’d-damân" (Mecelle md. 85) ve kabzdan önce satış yasağı.',
      'Kârın helâl olması, kurumun gerçek bir satıcı gibi mal riskini ve ayıp sorumluluğunu taşımasına bağlıdır.',
      'Kâsânî, V, 220; Takî Osmânî, İslamî Finans İlkeleri.',
    ],
    safii: [
      'İmam Şâfiî’nin el-Ümm’deki metnine göre sipariş üzerine murabaha caizdir; ancak ilk alımdan önce müşteri bağlanamaz.',
      'Şâfiî mezhebine göre kurum malı satın alıp kabzettiğinde müşteriyle yeni ve bağımsız bir satım akdi kurarsa murabaha sahihtir; ancak mal kurumun mülkiyetine geçmeden satış akdi kesinleştirilemez. Fıkhî teverruk (gerçek piyasada üçüncü kişiye satış) ise caiz, hileli organize teverruk sakıncalıdır.',
      'İmam Şâfiî, el-Ümm, III, 39’daki açık fetva ve "yanında olmayanı satma" hadisi.',
      'İki akdin (alım ve satım) birbirinden bağımsız ve gerçek mülkiyet geçişli olması temel şarttır.',
      'Şâfiî, el-Ümm, III, 39; Nevevî, el-Mecmû’, IX, 315.',
    ],
    maliki: [
      'Müşterinin alım vaadi (va‘d) üzerine mal alınmışsa Mâlikî görüşüyle vaat hukuken bağlayıcı sayılır; ancak organize teverruk sedd-i zerâi‘ ile haramdır.',
      'Mâlikî mezhebindeki "sebebe bağlı vaadin (va‘d) hukuken bağlayıcılığı" içtihadı, modern katılım bankacılığında müşterinin siparişi verdikten sonra keyfî caymasını önleyen temel dayanak olmuştur. Buna karşılık nakit amaçlı organize teverruk, bey‘u’l-îneye benzediği için sedd-i zerâi‘ ile kesinlikle reddedilir.',
      'Mâlikîlerin vaadin bağlayıcılığı (el-vafâ bi’l-va‘d) ve sedd-i zerâi‘ doktrini.',
      'Gerçek mal ticareti teşvik edilirken, faizli nakit krediyi taklit eden yapay yapılar kapatılır.',
      'Desûkî, Hâşiye, III, 76; Karâfî, el-Furûk, IV, 25.',
    ],
    hanbeli: [
      'Gerçek piyasa satışlı bireysel (fıkhî) teverruk ve şartlarına uygun murabaha caizdir; banka aracılı organize teverruk haramdır.',
      'Hanbelî mezhebi bireysel ihtiyaç için vadeli mal alıp gerçek piyasada başka bir alıcıya peşin satmayı (fıkhî teverruk) meşhur görüşte caiz görür (İbn Teymiyye hariç). Ancak bankanın aynı anda satışı organize edip emtianın hareket etmediği organize teverruk, bey‘u’l-îneye dönüştüğü için reddedilir.',
      'Bakara 2/275 ve İmam Ahmed’den nakledilen bireysel teverruk cevazı ile îne yasağı.',
      'Gerçek ticaret ile nakit-karşılığı-fazla-nakit (faiz) arasındaki sınır fiilî mal mülkiyetidir.',
      'İbn Kudâme, el-Muğnî, VI, 260; İbn Teymiyye, Mecmû‘u’l-Fetâvâ, XXIX, 442.',
    ],
    contemporaryNote:
      'AAOIFI standartları ve İslam Fıkıh Akademisi kararları, katılım bankacılığındaki murabahanın meşruiyeti için kurumun malı gerçekten satın alıp riskini üstlenmesini şart koşmakta, 2009 kararında ise fiktif "organize bankacılık teverruğunu" gayrimeşru ilan etmektedir.',
    kaideIds: ['kaide-3', 'kaide-85', 'kaide-19'],
  }),
  buildMesele({
    id: 'kutup-bolgeleri-ve-uzun-gunler-namaz-oruc',
    code: 'FIK-100',
    title: 'Kutup Bölgeleri, Yüksek Enlemler ve Uzayda Namaz ve Oruç Vakitlerinin Takdiri',
    arabicTitle: 'تقدير أوقات الصلاة والصيام في المناطق القطبية وذات خطوط العرض العالية',
    domain: 'Güncel Meseleler',
    summary:
      'Güneşin aylarca batmadığı veya gece-gündüzün 22 saate ulaştığı yüksek enlem (Kuzey Avrupa/Kutup) bölgelerinde ve uluslararası uçuş/uzay istasyonlarında namaz vakitleri ile Ramazan orucunun nasıl takdir edileceği.',
    introProse:
      'İslam ibadetlerinin vakitleri güneşin hareketine (fecir, zevâl, gurûb) bağlanmıştır. Ancak 48°–66° kuzey enlemlerinde yaz aylarında yatsı alameti (şafak) kaybolmamakta, kutup dairesinin ötesinde ise gece-gündüz aylarca sürmektedir. Klasik fıkıhta Deccâl hadisindeki "bir yılı bulan gün" rivayeti ekseninde tartışılan vakit takdiri meselesi, bugün İskandinavya’da yaşayan milyonlarca müslüman ve astronotlar için çağdaş fıkhın evrensel bir uygulama alanına dönüşmüştür.',
    quote: [
      'Sahâbîler "Ey Allah’ın Resûlü, bir yıl gibi uzun olacak o günde bir günlük namaz bize yeter mi?" diye sordular. Buyurdu ki: "Hayır, vakti onun için takdir edin (ukdurû lehû kadrehû)."',
      'Müslim, Fiten, 110',
    ],
    texts: [
      ['Hadis', 'Müslim, Fiten, 110', 'O uzun günde normal gün ölçüsüne göre vakitleri takdir ederek (hesaplayarak) beş vakit namazınızı kılın.'],
      ['Ayet', 'Bakara Sûresi, 2/185', 'Allah sizin için kolaylık diler, zorluk dilemez.'],
    ],
    hanefi: [
      'Klasik görüşte alamet yoksa (yatsı gibi) borç düşer mi tartışılmış; müteahhirûn ve çağdaş Hanefîler "takdir" (en yakın mutedil enlem) esasını benimsemiştir.',
      'Klasik Hanefî metinlerinde yatsı alametinin (şafak) hiç oluşmadığı Bulgar (Volga) bölgesi tartışılmış, bazı fakihler sebep yokluğundan düşeceğini söylerken Kemâlüddin İbnü’l-Hümâm, İbn Âbidîn ve çağdaş Hanefîler Deccâl hadisi gereği beş vakit namazın hiçbir zaman düşmeyeceğini ve en yakın mutedil beldeye (veya 45° enlemine) göre takdir edilerek kılınacağını hükme bağlamıştır.',
      'Müslim’deki "ukdurû lehû kadrehû" (vakti takdir edin) sahih hadisi.',
      'Namazın beş vakit oluşu sabittir; güneş alametinin kaybolması namazı değil sadece görünür alâmeti kaldırır.',
      'İbn Âbidîn, Reddü’l-Muhtâr, I, 362–364; Merğînânî, I, 43.',
    ],
    safii: [
      'Alametlerin oluşmadığı bölgelerde en yakın mutedil bölgenin (akrabü’l-bilâd) vakitleri esas alınarak beş vakit kılınır ve oruç tutulur.',
      'Şâfiî fakihleri (Nevevî ve Şirbînî) güneşin batmadığı veya gecenin aşırı kısaldığı diyarlarda, vakitleri normal seyreden en yakın beldenin saatlerinin kıyas ve takdir yoluyla uygulanacağını açıkça belirtmiştir.',
      'Deccâl hadisindeki takdir emri ve beş vaktin küllî farziyeti.',
      'Coğrafî aşırı uçlarda şer’î kolaylaştırma ve en yakın normal gökyüzü düzenine kıyas esastır.',
      'Nevevî, Şerhu Sahîhi Müslim, XVIII, 66; Şirbînî, Muğni’l-Muhtâc, I, 128.',
    ],
    maliki: [
      'Alametler belirgin değilse veya oruç insan takatini aşan (21–23 saat) ağır meşakkate ulaşırsa en yakın mutedil beldeye veya Mekke’ye göre takdir yapılır.',
      'Mâlikî mezhebinin "meşakkati giderme" ve "kıyas-ı takdir" ilkesi, 24 saatlik normal döngünün bozulduğu kutup bölgelerinde Mekke’nin ya da en yakın mutedil enlemin (45° civarı) vakit cetvelini esas almayı meşru görür.',
      'Bakara 2/185 ("Allah kolaylık diler") ve Müslim’deki takdir hadisi.',
      'İbadetlerin gayesi insanı helâke sürüklemek değil, takati dâhilinde düzenli kulluk etmesini sağlamaktır.',
      'Desûkî, Hâşiye, I, 180; Avrupa Fetva ve Araştırma Konseyi kararları.',
    ],
    hanbeli: [
      '24 saat içinde gece-gündüz ayrılıyorsa normal vakte uyulur; ayrılmıyorsa (kutup dairesi) en yakın mutedil belde veya Mekke saatine göre takdir edilir.',
      'Hanbelî mezhebine göre güneş her gün doğup batıyorsa (gündüz uzun da olsa) gücü yetenler buna uyar, zorlanan hasta/yolcu hükmüyle kaza eder; güneşin hiç batmadığı veya doğmadığı kutup bölgelerinde ise Deccâl hadisi uyarınca vakit takdir edilir.',
      'Bakara 2/187 ("fecir–gece" sınırı) ile Müslim’deki takdir hadisinin birlikte uygulanması.',
      'Alamet mevcutken nassa uyulur; alamet tamamen ortadan kalktığında ise takdir metoduna geçilir.',
      'İbn Kudâme, el-Muğnî, II, 40; Mekke Fıkıh Akademisi (1982) kararları.',
    ],
    contemporaryNote:
      'İslam Fıkıh Akademisi, Avrupa Fetva Konseyi ve Diyanet İşleri Yüksek Kurulu; 45°–66° arası bölgelerde şafak oluşmadığında en yakın normal enleme (45°) veya orantısal hesaplamaya göre yatsı ve imsak vaktinin takdir edilebileceğini, Uluslararası Uzay İstasyonu’ndaki (ISS) astronotların ise fırlatma merkezinin veya Mekke’nin 24 saatlik dilimini esas alarak namazlarını kılabileceğini karara bağlamıştır.',
    kaideIds: ['kaide-17', 'kaide-18', 'kaide-36'],
  }),
];
