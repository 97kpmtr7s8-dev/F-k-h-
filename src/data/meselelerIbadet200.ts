import type { FiqhMesele } from '../types/fiqh';
import { buildMesele } from './meseleBuilder';

export const MESELELER_IBADET_200: FiqhMesele[] = [
  buildMesele({
    id: 'gusulde-mazmaza-ve-istinsak',
    code: 'FIK-101',
    title: 'Gusülde Ağız ve Burun Yıkamanın (Mazmaza ve İstinşâk) Hükmü',
    arabicTitle: 'حكم المضمضة والاستنشاق في الغسل',
    domain: 'İbadet',
    summary:
      'Cünüplük ve hayızdan temizlenmek için yapılan gusül abdestinde ağız ve burnun içini yıkamanın farz mı yoksa sünnet mi olduğu üzerine dört mezhebin delil tahlili.',
    introProse:
      'Kur’ân-ı Kerîm’deki “Eğer cünüp iseniz iyice temizlenin” (Mâide, 5/6) emri bütün bedenin yıkanmasını gerektirir. Fakihler arasındaki ayrışma, ağız ve burun boşluklarının bedenin dış (zâhir) uzuvları kapsamında mı yoksa iç (bâtın) boşlukları kapsamında mı değerlendirileceği meselesinden doğar.',
    quote: [
      'Ağız ve burun içleri, beden dışından kolayca su ulaştırılabilen uzuvlar olduğundan cünüplük hükmünde zahir beden sayılır.',
      'Kâsânî, Bedâyiu’s-Sanâyi’, I, 34',
    ],
    texts: [
      ['Ayet', 'Mâide Sûresi, 5/6', 'Eğer cünüp iseniz iyice temizlenin (fettahherû).'],
      [
        'Hadis',
        'Ebû Dâvûd, Tahâret, 98; İbn Mâce, Tahâret, 108',
        'Her kılın altında cünüplük vardır; saçları yıkayın ve cildi temizleyin.',
      ],
    ],
    hanefi: [
      'Gusülde mazmaza ve istinşâk farzdır; abdestte ise sünnettir.',
      'Hanefî mezhebine göre ağız ve burnun içini suyla çalkalamadan alınan gusül geçerli değildir. Abdest ayetinde yüz kelimesi zâhirle sınırlı iken gusülde tam temizlenme (fettahherû) emredilmiştir.',
      'Mâide 5/6’daki mübalağalı temizlenme emri ve Hz. Peygamber’in gusül rivayetlerinde mazmaza ve istinşâka devam etmesi.',
      'Ağız ve burna su vermek zorluk doğurmaz; bu yüzden göz içinden farklı olarak zahir beden hükmüne tâbidir.',
      'Merğînânî, el-Hidâye, I, 16; İbn Âbidîn, Reddü’l-Muhtâr, I, 151.',
    ],
    safii: [
      'Hem abdestte hem gusülde mazmaza ve istinşâk sünnettir; farz değildir.',
      'Şâfiî mezhebine göre guslün farzları niyet ve bütün dış bedeni yıkamaktan ibarettir. Ağız ve burun içi bedenin bâtını sayıldığından bunları yıkamadan alınan gusül sahih olur, ancak terk edilmesi sünnete aykırıdır.',
      'Cünüp olan sahâbîye Hz. Peygamber’in “Bu suyu al ve üzerine dök” (Buhârî, Gusül, 6) buyurup ayrıca ağız-burun zikretmemesi.',
      'Vücudun iç boşluklarının yıkanması farz olsaydı göz içi gibi yerlerin de yıkanması gerekirdi; hüküm yalnız zahir ciltle sınırlıdır.',
      'Nevevî, el-Mecmû’, II, 179–184.',
    ],
    maliki: [
      'Gusülde mazmaza ve istinşâk müekked sünnettir; terk edilmesi guslü bozmaz.',
      'Mâlikî mezhebinde meşhur görüşe göre ağız ve burun yıkamak guslün rükünlerinden değil sünnetlerindendir. Kasten terk edilse bile bütün dış beden yıkandığı için gusül sahihtir.',
      'Ağız ve burun yüzün görünen (muvâcehe) kısmına dâhil değildir; nasslarda farziyetine dair sarih bir kayıt bulunmamaktadır.',
      'Gusül ile abdest arasında organların sınırları bakımından tutarlılık esastır; abdestte sünnet olan fiil gusülde de sünnettir.',
      'İbn Rüşd, Bidâyetü’l-Müctehid, I, 43; Desûkî, Hâşiye, I, 130.',
    ],
    hanbeli: [
      'Hem abdestte hem gusülde mazmaza ve istinşâk farzdır.',
      'Hanbelî mezhebine göre ağız ve burun yüzün bir parçasıdır; dolayısıyla abdestte de gusülde de bunlara su ulaştırmadan tahâret tamamlanmaz.',
      'Hz. Peygamber’in bütün abdest ve gusül tariflerinde mazmaza ve istinşâkı hiç terk etmemesi ve “Abdest aldığında ağzını çalkala” (Ebû Dâvûd, Tahâret, 55) emri.',
      'Ağız ve burun yüzün tabii uzantıları olduğundan yüzü yıkama emri onları da içine alır.',
      'İbn Kudâme, el-Muğnî, I, 170–175, 294.',
    ],
    contemporaryNote:
      'İhtilaftan çıkış (hurûc mine’l-hilâf) ilkesi gereği tüm mezhepler gusülde ağız ve burna su vermeyi kuvvetle tavsiye eder; diş dolgusu veya kaplama gibi sabit tıbbî uygulamalar Hanefî ve Hanbelîlerde dahi zaruret/hâcet kapsamında gusle engel görülmez.',
    kaideIds: ['kaide-17', 'kaide-18', 'kaide-21'],
  }),

  buildMesele({
    id: 'istihaze-ve-ozur-sahibinin-abdesti',
    code: 'FIK-102',
    title: 'İstihâze (Özür) Hâlinde Her Namaz İçin Abdest ve Vakit Şartı',
    arabicTitle: 'طهارة المستحاضة وصاحب العذر لكل صلاة أو لكل وقت',
    domain: 'İbadet',
    summary:
      'Sürekli kanama (istihâze), idrar tutamama veya gaz kaçırma gibi devamlı özür hâllerinde alınan abdestin her namaz vakti için mi yoksa her farz namaz için mi yenileneceği meselesi.',
    introProse:
      'İbadetlerde devamlılık ile meşakkatin giderilmesi arasındaki dengeyi en net gösteren konulardan biri özür sahibinin (sâhibü’l-özr) tahâretidir. Fakihler özürlünün abdestle namaz kılabileceğinde ittifak etmekle birlikte, abdestin ne zaman bozulacağı ve vakit içinde kaç farz namaz kılınabileceği konusunda ayrılmıştır.',
    quote: [
      'Özür sahibinin abdesti vakit boyunca devam eder; çünkü meşakkat teysîri gerektirir.',
      'Serahsî, el-Mebsût, I, 146',
    ],
    texts: [
      [
        'Hadis',
        'Buhârî, Vudû’, 63',
        'Fâtıma bint Ebî Hubeyş’e: “O bir damar kanıdır, hayız değildir... Sonra her namaz için abdest al.”',
      ],
      ['Ayet', 'Hac Sûresi, 22/78', 'Allah dinde sizin üzerinize hiçbir güçlük yüklememiştir.'],
    ],
    hanefi: [
      'Her namaz vakti için bir abdest alır; o vakit çıkana kadar dilediği kadar farz, kaza ve nafile kılabilir.',
      'Hanefî mezhebine göre özür sahibinin abdesti vaktin çıkmasıyla bozulur. Aynı vakit içinde özür dışındaki bir sebep meydana gelmedikçe hem vaktin farzını hem kaza ve nafileleri tek abdestle kılabilir.',
      '“Her namaz için abdest al” hadisi, “her namaz vakti için” şeklinde tevil edilir; zira diğer rivayetlerde “her vakit” kaydı yer alır.',
      'Vakit içinde her farz veya kaza için abdesti yenilemek özürlüye ağır bir meşakkat yükler.',
      'Kâsânî, Bedâyiu’s-Sanâyi’, I, 28–29.',
    ],
    safii: [
      'Vakit girdikten sonra her bir farz namaz için ayrı abdest almalıdır; nafileler sınırsızdır.',
      'Şâfiî mezhebine göre özür sahibinin tahâreti zaruret tahâretidir. Bu nedenle vakit girmeden alınan abdestle farz kılınamaz; vakit girdikten sonra her bir farz namaz için abdest tazelenir, fakat o abdestle dilediği kadar nafile kılınabilir.',
      'Buhârî’deki “Sonra her namaz için abdest al” emrinin lafzî zahiri.',
      'Zaruretler kendi miktarınca takdir edilir; bir farz için verilen ruhsat ikinci bir farza taşmaz.',
      'Nevevî, el-Mecmû’, II, 540–550.',
    ],
    maliki: [
      'Özür sürekli ise abdesti hiç bozmaz; her namaz için yenilemek sadece müstehaptır.',
      'Mâlikî mezhebinde meşhur görüşe göre, kesilmeksizin devam eden istihâze veya idrar sızıntısı abdesti bozan bir hades sayılmaz. Özürlü kişi başka bir abdest bozucu durum olmadıkça aynı abdestle birden fazla vakit namazı kılabilir.',
      'Hz. Peygamber’in istihâzeli kadına yalnızca yıkanmayı emredip her namazda abdest emretmediği rivayetler (Müslim, Hayız, 62) ve Medine ameli.',
      'Önlenmesi insan gücünü aşan sürekli akıntıyı her defasında hades saymak teklîf-i mâ lâ yutâka yaklaşır.',
      'İbn Rüşd, Bidâyetü’l-Müctehid, I, 58; Desûkî, Hâşiye, I, 174.',
    ],
    hanbeli: [
      'Her namaz vakti için vakit girdikten sonra abdest alır; vakit çıkınca abdesti bozulur.',
      'Hanbelî mezhebine göre özür sahibi vakit girdikten sonra abdest alır ve o vakit çıkıncaya kadar farz, kaza ve nafile namazlarını kılabilir. Vaktin çıkmasıyla abdesti sona erer.',
      'Hadisteki “her namaz” ifadesinin “her namaz vakti” anlamında anlaşılması ve kolaylaştırma ilkesi.',
      'Vakit girmeden önce zaruret doğmadığı için abdest vakit girdikten sonra alınır; vakit boyunca da hükmen geçerli kalır.',
      'İbn Kudâme, el-Muğnî, I, 405–412.',
    ],
    contemporaryNote:
      'İdrar sondası, kolostomi torbası veya kronik inkontinans yaşayan hastalar için Hanefî ve Hanbelîlerin “her vakit için tek abdest” hükmü ile Mâlikîlerin kolaylaştırıcı yaklaşımı modern tıbbî fetva kurullarında geniş uygulama alanı bulmaktadır.',
    kaideIds: ['kaide-17', 'kaide-18', 'kaide-22'],
  }),

  buildMesele({
    id: 'mest-mesh-muddeti-baslangici',
    code: 'FIK-103',
    title: 'Mestlere Mesh Müddetinin Başlangıcı (Giyme mi, İlk Hades mi?)',
    arabicTitle: 'ابتداء مدة المسح على الخفين',
    domain: 'İbadet',
    summary:
      'Mukim için bir gün bir gece, yolcu için üç gün üç gece olan mestlere mesh süresinin mestin giyildiği andan mı, ilk abdest bozulmasından mı yoksa ilk meshten mi başlayacağı ihtilafı.',
    introProse:
      'Mestler üzerine meshetmenin meşruiyeti mütevâtir derecesine ulaşan hadislerle sabittir. Ancak bu ruhsatın süresi olan 24 ve 72 saatlik dilimin hangi fiille başlayacağı konusunda mezhepler arasında pratik sonuçları doğrudan etkileyen üç ayrı yaklaşım ortaya çıkmıştır.',
    quote: [
      'Mesh ruhsatı ancak abdest bozulduğunda fiilen ihtiyaç hâline gelir; dolayısıyla süre ilk hadesten başlar.',
      'Merğînânî, el-Hidâye, I, 30',
    ],
    texts: [
      [
        'Hadis',
        'Müslim, Tahâret, 85',
        'Hz. Ali (r.a.): “Resûlullah (s.a.v.) yolcu için üç gün üç gece, mukim için bir gün bir gece mesh süresi tayin etti.”',
      ],
    ],
    hanefi: [
      'Süre, mestler abdestli giyildikten sonra abdestin ilk bozulduğu (hades) andan başlar.',
      'Hanefî mezhebine göre kişi abdestli olarak mestlerini giydikten sonra abdesti bozulmadığı sürece mesh süresi işlemeye başlamaz. İlk abdest bozulduğu andan itibaren mukim 24 saat, yolcu 72 saat meshedebilir.',
      'Mesh, abdest bozulmasının hükmünü ayaklardan gideren bir ruhsattır; hades meydana gelmeden ruhsatın vakti başlamaz.',
      'Mest giyildiği anda zaten abdestli olan kimseye mesh gerekmez; süreyi giymeden başlatmak ruhsatı daraltır.',
      'Kâsânî, Bedâyiu’s-Sanâyi’, I, 11–12.',
    ],
    safii: [
      'Süre, mestler giyildikten sonra meydana gelen ilk hades anından itibaren başlar.',
      'Şâfiî mezhebinde de (Hanefîlere paralel olarak) mesh müddeti mestlerin giyildiği andan değil, giyildikten sonraki ilk abdest bozulma anından itibaren hesaplanır.',
      'Hades vuku bulduğunda meshetme cevazı fiilen doğar; dolayısıyla süre cevazın doğduğu andan başlar.',
      'İlk meshi esas almak, abdesti bozulup uzun süre abdest almayan kimse için süreyi belirsiz biçimde uzatır.',
      'Nevevî, el-Mecmû’, I, 517–520.',
    ],
    maliki: [
      'Mestlere mesh için belirli bir gün sınırı yoktur; mest çıkarılmadıkça ve cünüplük olmadıkça meshedilir.',
      'Mâlikî mezhebinde meşhur görüşe göre mesh süresi mukim ve yolcu için sınırlı değildir; ancak haftada bir (Cuma günü) mestleri çıkarıp ayakları yıkamak müstehaptır.',
      'Übey b. Kâ’b ve bazı sahâbîlerden nakledilen süresiz mesh rivayetleri ve Medine uygulaması.',
      'Süre hadislerinin senedi ve yorumu ihtilaflı görülmüş, giyme şartına bağlı kalmak şartıyla kolaylaştırma esas alınmıştır.',
      'Sahnûn, el-Müdevvene, I, 141; İbn Rüşd, Bidâyetü’l-Müctehid, I, 17.',
    ],
    hanbeli: [
      'Süre, hadesten sonra yapılan ilk mesh anından itibaren başlar.',
      'Hanbelî mezhebine göre mestlerin giyilmesi veya abdestin bozulması değil, abdest alırken mest üzerine ilk kez meshedildiği an sürenin başlangıcıdır. Bu görüş uygulamada en geniş imkânı tanır.',
      'Hadisteki “Yolcu üç gün üç gece mesheder” ifadesi fiilen mesh eyleminin başlangıcına bağlanır.',
      'Meshetmeye başlamayan bir kimse henüz mesh hâlinde sayılamaz; dolayısıyla süre ilk mesh fiiliyle başlar.',
      'İbn Kudâme, el-Muğnî, I, 369–372.',
    ],
    contemporaryNote:
      'Uzun uçuşlar, kış şartları ve yoğun çalışma hayatında Hanefî–Şâfiî (ilk hades) ve Hanbelî (ilk mesh) başlangıç hesapları arasındaki fark, özellikle gece giyilip sabah abdest yenilenen durumlarda pratik kolaylık sağlar.',
    kaideIds: ['kaide-17', 'kaide-18', 'kaide-4'],
  }),

  buildMesele({
    id: 'namazda-besmelenin-cehri-sirri-okunmasi',
    code: 'FIK-104',
    title: 'Namazda Besmelenin Fâtiha’dan Bir Ayet Sayılması ve Sesli Okunması',
    arabicTitle: 'حكم البسملة في الفاتحة والجهر بها في الصلاة',
    domain: 'İbadet',
    summary:
      'Besmelenin Fâtiha sûresinden müstakil bir ayet olup olmadığı ve cehrî namazlarda sesli mi yoksa sessiz mi okunacağı hususunda dört mezhebin delil analizi.',
    introProse:
      'Kur’ân kıraati ile namazın rükünlerini birleştiren en meşhur ihtilaflardan biri Besmele meselesidir. Mezheplerin bu konudaki farklılığı, sahâbeden nakledilen rivayetlerin telifi ile Besmelenin Fâtiha’dan bir ayet olup olmadığına dair kıraat/tefsir tercihlerine dayanır.',
    quote: [
      'Besmele sûrelerin arasını ayıran müstakil bir Kur’ân ayetidir; ancak cehrî namazlarda gizli okunması daha uygundur.',
      'Serahsî, el-Mebsût, I, 15',
    ],
    texts: [
      [
        'Hadis',
        'Müslim, Salât, 50',
        'Enes b. Mâlik (r.a.): “Hz. Peygamber, Ebû Bekir ve Ömer’in arkasında namaz kıldım; hiçbiri Bismillâhirrahmânirrahîm’i sesli okumazdı.”',
      ],
      [
        'Hadis',
        'Dârekutnî, Sünen, I, 312',
        'Ümmü Seleme (r.anha): “Resûlullah (s.a.v.) Bismillâhirrahmânirrahîm’i Fâtiha’nın ayetlerinden sayarak okurdu.”',
      ],
    ],
    hanefi: [
      'Besmele Fâtiha’dan bir ayet değildir; her rekâtta Fâtiha’dan önce sessiz (sırrî) okunması sünnettir.',
      'Hanefî mezhebine göre Besmele sûre başlarını ayırmak için inmiş müstakil bir ayettir, Fâtiha’nın parçası değildir. Hem sesli hem sessiz namazlarda Fâtiha’nın başında sessiz olarak okunur.',
      'Enes b. Mâlik’in Hz. Peygamber ve ilk iki halifenin Besmeleyi açıktan okumadığına dair sahih rivayeti ve kudsî hadiste “Namazı kulumla aramda böldüm; kul Elhamdülillâh dediğinde...” ifadesi.',
      'Besmelenin Fâtiha’dan ayet oluşu haber-i vâhid ihtilafı taşıdığı için farz değil sünnet mertebesinde tutulur.',
      'Kâsânî, Bedâyiu’s-Sanâyi’, I, 203–204.',
    ],
    safii: [
      'Besmele Fâtiha’nın birinci ayetidir; cehrî namazlarda sesli, sırrî namazlarda sessiz okunması farzdır.',
      'Şâfiî mezhebine göre Besmele okumadan Fâtiha tamamlanmış olmaz ve namaz sahih olmaz. Akşam, yatsı, sabah ve cuma gibi sesli namazlarda Besmele de sesli okunur.',
      'Ümmü Seleme ve İbn Abbas’tan gelen “Besmele Fâtiha’nın yedi ayetinden biridir” rivayetleri ve Mekke mushaf tertibi.',
      'Fâtiha’nın bir ayeti olduğu sabit olunca, Fâtiha’nın sesli okunduğu namazlarda Besmelenin de aynı şekilde sesli okunması gerekir.',
      'Nevevî, el-Mecmû’, III, 333–345.',
    ],
    maliki: [
      'Besmele Fâtiha’dan bir ayet değildir; farz namazlarda ne sesli ne sessiz okunması mekruh (veya hilâf-ı evlâ) görülür.',
      'Mâlikî mezhebinde meşhur görüşe göre farz namazlarda doğrudan “Elhamdülillâhi Rabbi’l-âlemîn” diyerek başlanır; Besmele okunmaz. Ancak ihtilaftan kaçınmak için gizlice okunmasına ruhsat veren Mâlikî âlimler de vardır.',
      'Enes b. Mâlik’in “Onlar kıraate Elhamdülillâh ile başlarlardı” hadisi ve Medine halkının müstemir ameli.',
      'Medine mescidindeki kesintisiz tatbikat, sahih rivayetlerin yorumlanmasında belirleyici kriterdir.',
      'Sahnûn, el-Müdevvene, I, 162; İbn Rüşd, Bidâyetü’l-Müctehid, I, 123.',
    ],
    hanbeli: [
      'Besmele Fâtiha’dan bir ayettir (veya başında okunması meşrudur); ancak cehrî namazlarda dahi sessiz okunur.',
      'Hanbelî mezhebine göre Fâtiha’nın başında Besmele okunur, fakat bütün namazlarda gizli okunması sünnettir. Sesli okunması namazı bozmaz.',
      'Hem Enes b. Mâlik’in gizli okuma hadisi hem de Besmelenin okunduğunu bildiren rivayetlerin birlikte amel edilmesi (cem’).',
      'İki grup sahih rivayet arasında cem’ yapmak, birini tamamen devre dışı bırakmaktan evlâdır.',
      'İbn Kudâme, el-Muğnî, II, 152–158.',
    ],
    contemporaryNote:
      'Farklı mezheplerden Müslümanların bir arada namaz kıldığı ortamlarda (özellikle Hac ve Umre’de) imamın Besmeleyi sesli veya sessiz okuması namaza engel değildir; mezhep âlimleri cemaat birliğini korumayı önceler.',
    kaideIds: ['kaide-2', 'kaide-17', 'kaide-36'],
  }),

  buildMesele({
    id: 'sabah-namazinda-kunut',
    code: 'FIK-105',
    title: 'Sabah Namazında Devamlı Kunut Duası Okumanın Hükmü',
    arabicTitle: 'حكم القنوت في صلاة الفجر مداومة',
    domain: 'İbadet',
    summary:
      'Sabah namazının ikinci rekâtında rükûdan önce veya sonra sürekli kunut duası okumanın sünnet mi yoksa yalnızca olağanüstü musibetlere (nevâzil) mahsus mu olduğu tartışması.',
    introProse:
      'Hz. Peygamber’in (s.a.v.) Bi’r-i Maûne hâdisesi üzerine bir ay boyunca sabah namazında kunut yaptığı sahih hadislerle sabittir. Fakihler, bu uygulamanın daha sonra nesh edilip edilmediği ve Enes b. Mâlik’ten gelen “vefatına kadar devam etti” rivayetinin sıhhati konusunda farklı sonuçlara ulaşmıştır.',
    quote: [
      'Sabah namazında kunut, rükûdan sonra devamlı kılınan bir sünnet-i eb’âddır; unutulursa sehiv secdesi gerekir.',
      'Nevevî, el-Mecmû’, III, 494',
    ],
    texts: [
      [
        'Hadis',
        'Buhârî, Vitir, 7; Müslim, Mesâcid, 297',
        'Enes b. Mâlik (r.a.): “Resûlullah (s.a.v.) bir ay boyunca kunut yaptı, sonra bıraktı.”',
      ],
      [
        'Hadis',
        'Ahmed b. Hanbel, Müsned, III, 162; Dârekutnî, II, 39',
        'Enes b. Mâlik’ten rivayetle: “Resûlullah dünyadan ayrılıncaya kadar sabah namazında kunuta devam etti.”',
      ],
    ],
    hanefi: [
      'Sabah namazında sürekli kunut yoktur; yalnızca büyük afet ve savaşlarda (nevâzil) yapılır.',
      'Hanefî mezhebine göre normal zamanlarda kunut yalnızca vitir namazında vaciptir. Sabah namazında sürekli kunut okumak mensuhtur; ancak ümmeti etkileyen büyük musibetlerde imam cehrî namazlarda kunut yapabilir.',
      'İbn Mes’ûd ve Ebû Mâlik el-Eşcaî’nin “Peygamber, Ebû Bekir, Ömer ve Osman’ın arkasında kıldım; sabah namazında kunut yapmazlardı” (Tirmizî, Salât, 179) rivayeti.',
      'Bi’r-i Maûne sonrası bir aylık uygulama hususi bir sebebe (nâzile) bağlıydı; sebep kalkınca hüküm de sona ermiştir.',
      'Kâsânî, Bedâyiu’s-Sanâyi’, I, 273–274.',
    ],
    safii: [
      'Sabah namazının ikinci rekâtında rükûdan sonra sürekli kunut okumak müekked sünnettir (eb’âd).',
      'Şâfiî mezhebine göre sabah namazında her gün rükûdan kalktıktan sonra kunut duası okunur. Unutularak terk edilirse namaz bozulmaz, fakat sehiv secdesi yapılması gerekir.',
      'Enes b. Mâlik’in “Resûlullah vefatına kadar sabah namazında kunuta devam etti” rivayeti ve Hz. Ömer’in uygulamaları.',
      '“Bir ay sonra bıraktı” rivayeti, kabilelere beddua etmeyi bırakmaya hamledilir; mutlak dua olan kunut baki kalmıştır.',
      'Nevevî, el-Mecmû’, III, 493–505.',
    ],
    maliki: [
      'Sabah namazının ikinci rekâtında rükûdan önce sessizce kunut okumak müstehaptır (fazilet).',
      'Mâlikî mezhebinde sabah namazında kıraatten hemen sonra, rükûa gitmeden önce gizlice kunut okunması müstehap görülür. Terk edilmesinden dolayı sehiv secdesi gerekmez.',
      'Hz. Ömer ve Hz. Osman’ın rükûdan önce kunut yaptıklarına dair Muvatta’ ve Medine rivayetleri.',
      'Rükûdan önce yapılması, kıyam ve dua bütünlüğünü korur; ayrıca namazın aslî rükünlerine ek yük getirmez.',
      'İbn Rüşd, Bidâyetü’l-Müctehid, I, 136–138.',
    ],
    hanbeli: [
      'Sabah namazında sürekli kunut sünnet değildir; yalnızca nevâzil hâllerinde meşrudur.',
      'Hanbelî mezhebine göre daimî kunut sadece vitir namazına mahsustur. Sabah namazında sürekli kunut yapılmaz; ancak devlet başkanı veya imam genel bir musibet durumunda nevâzil kunutu yapabilir.',
      'Buhârî ve Müslim’deki “bir ay kunut yaptı, sonra bıraktı” rivayetinin sıhhat bakımından devamlılık rivayetine üstün olması.',
      'Sahihayn’daki hadislerle amel etmek, senedinde zayıf râvi bulunan (Ebû Ca’fer er-Râzî) rivayete tercih edilir.',
      'İbn Kudâme, el-Muğnî, II, 581–585.',
    ],
    contemporaryNote:
      'Hanefî bir muktedî sabah namazında kunut yapan Şâfiî bir imama uyduğunda, sahih görüşe göre imamla birlikte bekler veya duasına âmin der; bu farklılık cemaat bütünlüğüne zarar vermez.',
    kaideIds: ['kaide-17', 'kaide-21', 'kaide-36'],
  }),

  buildMesele({
    id: 'sehiv-secdesinin-yeri',
    code: 'FIK-106',
    title: 'Sehiv Secdesinin Yeri: Selamdan Önce mi Yoksa Sonra mı?',
    arabicTitle: 'محل سجود السهو قبل السلام أم بعده',
    domain: 'İbadet',
    summary:
      'Namazda yanılma (sehiv) sebebiyle yapılan iki secdenin selamdan önce mi, selamdan sonra mı yoksa eksiltme–ziyade ayrımına göre mi yapılacağı üzerine mezhep yaklaşımları.',
    introProse:
      'Hz. Peygamber’in (s.a.v.) namazda yanıldığı farklı olaylarda sehiv secdesini bazen selamdan önce, bazen de selamdan sonra yaptığı sahih hadislerle sabittir. Dört mezhep, bu rivayetlerin nasıl uzlaştırılacağı (tercih veya cem’) konusunda dört ayrı metodolojik çözüm geliştirmiştir.',
    quote: [
      'Eksiltmede secde namazı tamamlamak için selamdan önce, ziyadede ise şeytanı kahretmek için selamdan sonra yapılır.',
      'İbn Rüşd, Bidâyetü’l-Müctehid, I, 195',
    ],
    texts: [
      [
        'Hadis',
        'Buhârî, Sehiv, 1; Müslim, Mesâcid, 85',
        'İbn Buhayne (r.a.): “Resûlullah ilk oturuşu unuttuğunda selam vermeden önce iki secde yaptı.”',
      ],
      [
        'Hadis',
        'Buhârî, Sehiv, 2; Müslim, Mesâcid, 97',
        'Ebû Hüreyre’nin Zü’l-Yedeyn hadisinde ve İbn Mes’ûd’un beş rekât rivayetinde Resûlullah selam verdikten sonra iki secde yapmıştır.',
      ],
    ],
    hanefi: [
      'Her türlü sehivde (eksiltme veya ziyade) sehiv secdesi tek tarafa selamdan sonra yapılır.',
      'Hanefî mezhebine göre namazda vacibin terki veya tehirinden dolayı sehiv secdesi vaciptir. Son oturuşta tahiyyât okunduktan sonra sağa selam verilir, iki secde yapılır, ardından tekrar tahiyyât, salli-bârik ve dualar okunarak iki tarafa selam verilir.',
      'İbn Mes’ûd ve Sevbân’dan gelen “Her sehiv için selamdan sonra iki secde vardır” rivayeti.',
      'Selamdan sonra yapmak, namazın eksiksizliğini bozmadan telafi imkânı verir ve tüm sehiv türlerini tek kuralda birleştirir.',
      'Merğînânî, el-Hidâye, I, 76–78.',
    ],
    safii: [
      'Her türlü sehivde sehiv secdesi selamdan önce yapılır ve hükmü sünnettir.',
      'Şâfiî mezhebine göre sehiv secdesi vacip değil müekked sünnettir; terk edilse de namaz bozulmaz. Hem ziyade hem eksiltme hâllerinde son oturuşta salli-bârikten sonra, selamdan önce yapılır.',
      'İbn Buhayne hadisi ile Zührî’nin “Resûlullah’ın son uygulaması selamdan önce secde etmekti” nakli.',
      'Sehiv secdesi namazın eksikliğini telafi eden bir namaz içi fiildir; dolayısıyla namazdan çıkmadan önce ifa edilmesi asıldır.',
      'Nevevî, el-Mecmû’, IV, 148–156.',
    ],
    maliki: [
      'Eksiltmede (noksân) selamdan önce, fazlalıkta (ziyâde) selamdan sonra yapılır.',
      'Mâlikî mezhebi iki grup hadisi cem’ eder: Namazda bir sünnet eksiltilmişse (veya hem eksiltme hem ziyade birleşmişse) selamdan önce (kablî); sadece fazlalık yapılmışsa selamdan sonra (ba’dî) secde edilir.',
      'İbn Buhayne hadisinin eksiltme (ilk teşehhüd), Zü’l-Yedeyn ve İbn Mes’ûd hadislerinin ise ziyade/konuşma bağlamında vuku bulması.',
      'Bütün sahih rivayetleri bağlamlarına göre işlevsel kılmak, birini diğerine tercih ederek iptal etmekten üstündür.',
      'Sahnûn, el-Müdevvene, I, 187; Desûkî, Hâşiye, I, 275.',
    ],
    hanbeli: [
      'Asıl olan selamdan önce yapmaktır; ancak selamı erken verme veya tereddütte zann-ı galibe dayanma hâlinde selamdan sonra yapılır.',
      'Hanbelî mezhebine göre genel kural sehiv secdesinin selamdan önce yapılmasıdır. Bunun iki istisnası vardır: Namazı eksik rekâtla selamlayıp sonra tamamlamak ve rekât sayısında şüphe edip güçlü kanaate göre hareket etmek; bu ikisinde selamdan sonra yapılır.',
      'Her bir hadisin kendi özel sebebine tahsis edilmesi suretiyle sünnetin tamamına uyulması.',
      'İmam Ahmed’in hadis merkezli metodu, her olayda Hz. Peygamber’in fiilen yaptığı şekli aynen korumayı hedefler.',
      'İbn Kudâme, el-Muğnî, II, 412–425.',
    ],
    contemporaryNote:
      'Sehiv secdesinin selamdan önce veya sonra yapılmasının sıhhat şartı olmadığı, bütün mezheplerce her iki biçimin de namazı geçerli kıldığı konusunda geniş uzlaşı vardır.',
    kaideIds: ['kaide-4', 'kaide-17', 'kaide-2'],
  }),

  buildMesele({
    id: 'tahiyyetul-mescid-ve-kerahet-vakitleri',
    code: 'FIK-107',
    title: 'Tahiyyetü’l-Mescid Namazı ve Kerâhet Vakitlerinde Kılınması',
    arabicTitle: 'صلاة تحية المسجد وأداؤها في أوقات النهي',
    domain: 'İbadet',
    summary:
      'Mescide girildiğinde oturmadan önce iki rekât namaz kılmanın hükmü ve ikindi sonrası veya güneşin doğuş/batış gibi kerâhet vakitlerinde kılınıp kılınamayacağı ihtilafı.',
    introProse:
      'Bir yanda “Biriniz mescide girdiğinde oturmadan önce iki rekât namaz kılsın” emri, diğer yanda kerâhet vakitlerinde nafile namazı yasaklayan umumi hadisler bulunmaktadır. Mezheplerin bu iki genel nass arasındaki çatışmayı (teâruz-ı umûm ve husûs min vech) çözme yöntemi fıkıh usûlünün klasik bir örneğidir.',
    quote: [
      'Kerâhet vakitlerindeki yasak, belirli bir sebebe bağlı olmayan mutlak nafileler içindir; tahiyyetü’l-mescid ise sebebe bağlıdır.',
      'Nevevî, el-Mecmû’, IV, 170',
    ],
    texts: [
      [
        'Hadis',
        'Buhârî, Salât, 60; Müslim, Müsâfirîn, 69',
        'Ebû Katâde (r.a.): “Biriniz mescide girdiğinde oturmadan önce iki rekât namaz kılsın.”',
      ],
      [
        'Hadis',
        'Müslim, Müsâfirîn, 293',
        'Ukbe b. Âmir (r.a.): “Resûlullah bize üç vakitte namaz kılmayı ve ölülerimizi defnetmeyi yasaklardı...”',
      ],
    ],
    hanefi: [
      'Tahiyyetü’l-mescid sünnettir; ancak kerâhet vakitlerinde ve hatip hutbedeyken kılınmaz.',
      'Hanefî mezhebine göre kerâhet vakitlerindeki yasak geneldir ve sebebe bağlı nafileleri de kapsar. Dolayısıyla ikindi namazından sonra, güneş doğarken, tepe noktasında ve batarken tahiyyetü’l-mescid kılınmaz; yerine tesbih ve zikirle yetinilir.',
      'Yasaklayıcı nassın (hâzır) mübah/mendup kılıcı nassa (mübîh) tercih edilmesi kuralı.',
      'Mescide girişte farz veya başka bir sünnet kılınması da mescidin hakkını eda eder.',
      'İbn Âbidîn, Reddü’l-Muhtâr, I, 375; II, 18.',
    ],
    safii: [
      'Tahiyyetü’l-mescid müekked sünnettir; sebebi bulunduğu için kerâhet vakitlerinde ve hutbe esnasında bile kılınır.',
      'Şâfiî mezhebine göre namaz kılma yasağı sebepsiz nafilelere mahsustur. Mescide girmek geçerli bir sebep (zâtü’s-sebeb) olduğundan günün her vaktinde ve cuma hutbesi okunurken dahi hafif iki rekât tahiyyetü’l-mescid kılınır.',
      'Hz. Peygamber’in cuma hutbesi okurken mescide girip oturan Süleyk el-Gatafânî’ye “Kalk ve iki rekât kıl” (Buhârî, Cuma, 33) buyurması.',
      'Sebebe bağlı namazların (tavaf, cenaze, tahiyyetü’l-mescid) vakit yasağından müstesna olduğu sünnetle sabittir.',
      'Nevevî, el-Mecmû’, IV, 52–57, 170–175.',
    ],
    maliki: [
      'Tahiyyetü’l-mescid müstehaptır; ancak güneşin doğuş/batış anında, ikindi sonrası ve hutbe sırasında kılınmaz.',
      'Mâlikî mezhebinde de kerâhet vakitlerinde ve hatip minbere çıktıktan sonra tahiyyetü’l-mescid kılmak yasaklanmıştır. Yalnızca normal vakitlerde mescide girildiğinde oturmadan önce kılınması tavsiye edilir.',
      'Medine ameli ve “İmam hutbe için çıktığında namaz da konuşma da yoktur” prensibi.',
      'Hutbeyi dinleme vecibesi, mendup olan tahiyyetü’l-mescide takdim edilir.',
      'Desûkî, Hâşiye, I, 315, 382.',
    ],
    hanbeli: [
      'Tahiyyetü’l-mescid müekked sünnettir; hutbe sırasında hafifçe kılınır fakat kerâhet vakitlerinde (meşhur görüşte) kılınmaz.',
      'Hanbelî mezhebinin meşhur görüşüne göre cuma hutbesi okunurken giren kişi hafif iki rekât tahiyyetü’l-mescid kılar; ancak kerâhet vakitlerinde nafile yasağı ağır basar (İbn Teymiyye ise sebebe bağlı namazlara cevaz verir).',
      'Süleyk hadisinin hutbe bağlamına tahsisi ile kerâhet hadislerinin umumunun korunması.',
      'Her iki delilin kendi belirgin alanında uygulanması gözetilir.',
      'İbn Kudâme, el-Muğnî, II, 527–533; III, 198.',
    ],
    contemporaryNote:
      'Usûl-i fıkıh derslerinde “iki yönden umûm-husûs” çatışmasının (teâruz) en klasik örneği olarak okutulan bu mesele, mezheplerin hadisleri tahsis etme yöntemlerini somut biçimde gösterir.',
    kaideIds: ['kaide-17', 'kaide-29', 'kaide-36'],
  }),

  buildMesele({
    id: 'cenaze-namazinda-fatiha-ve-tekbir',
    code: 'FIK-108',
    title: 'Cenaze Namazında Fâtiha Okumanın Hükmü ve Tekbir Sayısı',
    arabicTitle: 'قراءة الفاتحة وعدد التكبيرات في صلاة الجنازة',
    domain: 'İbadet',
    summary:
      'Cenaze namazında birinci tekbirden sonra Fâtiha sûresini kıraat niyetiyle okumanın hükmü ile dört tekbirin kesinliği üzerine dört mezhebin değerlendirmesi.',
    introProse:
      'Dört mezhep cenaze namazının farz-ı kifâye olduğu ve dört tekbirle kılındığı konusunda ittifak etmiştir. Buna karşılık, rükû ve secdesi bulunmayan bu namazda Kur’ân kıraati mahiyetinde Fâtiha okunup okunmayacağı, birinci tekbirden sonra Sübhâneke ile mi yoksa Fâtiha ile mi başlanacağı ihtilaf konusudur.',
    quote: [
      'Cenaze namazı rükûsuz bir duadır; Fâtiha okunması dua niyetiyle caiz olmakla birlikte kıraat rüknü değildir.',
      'Kâsânî, Bedâyiu’s-Sanâyi’, I, 313',
    ],
    texts: [
      [
        'Hadis',
        'Buhârî, Cenâiz, 66',
        'Talha b. Abdullah b. Avf: “İbn Abbas’ın arkasında cenaze namazı kıldım; Fâtiha’yı okudu ve ‘Bunun sünnet olduğunu bilin’ dedi.”',
      ],
      [
        'Hadis',
        'Buhârî, Cenâiz, 65',
        'Ebû Hüreyre (r.a.): “Resûlullah Necâşî’nin vefatını haber verdi, musallâya çıktı, saf tutturdu ve dört tekbir aldı.”',
      ],
    ],
    hanefi: [
      'Cenaze namazında kıraat niyetiyle Fâtiha okunmaz; birinci tekbirden sonra Sübhâneke (senâ) okunur.',
      'Hanefî mezhebine göre cenaze namazının rükünleri kıyam ve dört tekbirdir. Birinci tekbirden sonra “ve celle senâüke” ilavesiyle Sübhâneke, ikinciden sonra salli-bârik, üçüncüden sonra cenaze duası okunur. Fâtiha ancak dua niyetiyle okunabilir, kıraat niyetiyle okunmaz.',
      'İbn Ömer ve Ebû Hüreyre’den gelen “Cenaze namazında kıraat yoktur” rivayetleri.',
      'Rükû ve secde bulunmayan cenaze namazı mahiyeti itibarıyla ölü için istiğfar ve duadır.',
      'Merğînânî, el-Hidâye, I, 91–92.',
    ],
    safii: [
      'Birinci tekbirden sonra Fâtiha okumak rükündür; Fâtiha okunmadan cenaze namazı sahih olmaz.',
      'Şâfiî mezhebine göre cenaze namazı gerçek anlamda bir namazdır; dolayısıyla “Fâtiha okuyanın dışında namaz yoktur” kuralı burada da geçerlidir. Dört tekbir sabittir.',
      'İbn Abbas’ın Buhârî’deki “Bunun sünnet olduğunu bilin” beyanı ve namazda Fâtiha’nın umumiliği.',
      'Bir ibadete şer’an “salât” adı verildiğinde, aksi sabit olmadıkça salâtın temel rükünleri onda da aranır.',
      'Nevevî, el-Mecmû’, V, 231–236.',
    ],
    maliki: [
      'Cenaze namazında Fâtiha okumak meşru değildir; her tekbirden sonra Allah’a hamd, salavat ve ölüye dua edilir.',
      'Mâlikî mezhebinde meşhur görüşe göre cenaze namazında Fâtiha okunmaz (bazı Mâlikîler mekruh sayar). İmam Mâlik, Medine’de âlimlerin cenaze namazında Fâtiha okumadığını nakleder.',
      'İmam Mâlik’in el-Muvatta’daki Medine uygulaması nakli ve İbn Ömer’in kıraat yapmadığına dair rivayet.',
      'Cenaze namazının gayesi hamd, salavat ve meyyit için ihlâslı duadır.',
      'İbn Rüşd, Bidâyetü’l-Müctehid, I, 241–244.',
    ],
    hanbeli: [
      'Birinci tekbirden sonra Fâtiha okumak farzdır; dört tekbir esastır (sahih rivayete göre beş tekbire de cevaz vardır).',
      'Hanbelî mezhebine göre cenaze namazında Fâtiha kıraati rükündür ve gizlice okunur. Tekbir sayısı kural olarak dörttür; ancak Zeyd b. Erkam rivayeti sebebiyle imam beş tekbir alırsa cemaat de uyar.',
      'İbn Abbas’ın Buhârî’deki Fâtiha rivayeti ve Ümâme b. Sehl’in sahâbeden naklettiği cenaze sünneti.',
      'Sahâbenin “sünnettendir” sözü merfû hadis hükmündedir.',
      'İbn Kudâme, el-Muğnî, III, 405–412.',
    ],
    contemporaryNote:
      'Türkiye’de ve Hanefî bölgelerde Sübhâneke ile başlanırken, Arap dünyasında ve Şâfiî–Hanbelî bölgelerde Fâtiha ile başlanması bu yerleşik fıkhî farklılığın tezahürüdür; her iki uygulama da muteberdir.',
    kaideIds: ['kaide-2', 'kaide-36', 'kaide-17'],
  }),

  buildMesele({
    id: 'kusuf-gunes-tutulmasi-namazi',
    code: 'FIK-109',
    title: 'Küsûf (Güneş Tutulması) Namazının Kılınış Şekli ve Rükû Sayısı',
    arabicTitle: 'كيفية صلاة الكسوف وتعدد الركوع فيها',
    domain: 'İbadet',
    summary:
      'Güneş tutulması esnasında kılınan küsûf namazının her rekâtta iki rükûlu özel bir biçimde mi yoksa normal iki rekâtlı nafile namaz şeklinde mi kılınacağı ihtilafı.',
    introProse:
      'Güneş ve ay tutulması sırasında namaz kılınması sünnet-i müekkededir. Ancak bu namazın her rekâtta iki kıyam ve iki rükû ile mi, yoksa bildiğimiz tek rükûlu iki rekât hâlinde mi kılınacağı konusunda Hanefîler ile cumhur (Mâlikî, Şâfiî, Hanbelî) arasında farklı hadis rivayetlerine dayanan meşhur bir ihtilaf vardır.',
    quote: [
      'Küsûf namazı, her rekâtta iki kıyam ve iki rükû olmak üzere toplam dört rükû ve dört secde ile kılınır.',
      'İbn Kudâme, el-Muğnî, III, 323',
    ],
    texts: [
      [
        'Hadis',
        'Buhârî, Küsûf, 4; Müslim, Küsûf, 1',
        'Hz. Âişe (r.anha): “Güneş tutulduğunda Resûlullah namaz kıldı; her rekâtta iki rükû ve iki secde yaptı.”',
      ],
      [
        'Hadis',
        'Ebû Dâvûd, İstiskâ, 7; Nesâî, Küsûf, 17',
        'Semüre b. Cündeb ve Nu’mân b. Beşîr (r.a.): “Resûlullah küsûf namazını kıldığımız namazlar gibi her rekâtta bir rükû ile kıldı.”',
      ],
    ],
    hanefi: [
      'Normal iki rekâtlı namaz gibi her rekâtta tek rükû ile cemaatle ve sessiz kıraatle kılınır; hutbesi yoktur.',
      'Hanefî mezhebine göre küsûf namazı, cuma imamı tarafından cemaatle en az iki rekât (dört de olabilir) olarak normal namaz heyetinde kılınır. Kıraat gizlidir ve namazdan sonra hutbe okunmaz, güneş açılıncaya kadar dua edilir.',
      'Nu’mân b. Beşîr, Kabîsa el-Hilâlî ve Semüre b. Cündeb’in “kıldığımız namazlar gibi” rivayetleri.',
      'İki, üç veya dört rükûlu rivayetlerin birbiriyle çelişmesi (ıztırâb) sebebiyle, şeriatta sabit olan tek rükûlu namaz kıyası esas alınır.',
      'Merğînânî, el-Hidâye, I, 88–89.',
    ],
    safii: [
      'Her rekâtta iki kıyam ve iki rükû olmak üzere iki rekât kılınır; ardından iki hutbe okunur.',
      'Şâfiî mezhebine göre küsûf namazında birinci rekâtta uzun kıraat sonrası rükû yapılır, kalkınca tekrar Fâtiha ve sûre okunup ikinci kez rükû edilir, sonra iki secdeye gidilir. İkinci rekât da aynıdır; sonunda cuma hutbesi gibi iki hutbe okunur.',
      'Buhârî ve Müslim’de Hz. Âişe ve İbn Abbas’tan ittifakla nakledilen iki rükûlu rivayetler.',
      'Sahihayn’daki ittifaklı rivayetler, daha az bilinen tek rükû rivayetlerine tercih edilir.',
      'Nevevî, el-Mecmû’, V, 44–58.',
    ],
    maliki: [
      'Her rekâtta iki kıyam ve iki rükû ile iki rekât kılınır; kıraat gizlidir ve özel hutbe yoktur.',
      'Mâlikî mezhebi de cumhurla birlikte her rekâtta iki rükûlu şekli benimser; ancak namazdan sonra hutbeyi sünnet saymaz, sadece vaaz ve nasihat yapılmasını uygun görür.',
      'İmam Mâlik’in el-Muvatta’da Hz. Âişe’den rivayet ettiği iki rükûlu küsûf hadisi.',
      'Tutulma namazı müstesna bir kozmik alâmet namazı olduğu için kendine has iki rükûlu şekli korunur.',
      'İbn Rüşd, Bidâyetü’l-Müctehid, I, 219–223.',
    ],
    hanbeli: [
      'Her rekâtta iki kıyam ve iki rükû ile iki rekât kılınır; kıraat seslidir, hutbe sünnet değildir.',
      'Hanbelî mezhebine göre küsûf namazı iki rükûlu iki rekât olarak ve sesli kıraatle kılınır; ancak Hz. Peygamber’in güneş tutulmasından sonraki konuşması hutbe değil, “güneş ve ay kimsenin ölümü için tutulmaz” açıklaması sayılır.',
      'Buhârî ve Müslim’deki Hz. Âişe rivayetinde “kıraati sesli yaptı” kaydı.',
      'Sahih hadislerin bütün ayrıntılarına riayet edilirken, hutbe şartı sadece cuma ve bayramlara hasredilir.',
      'İbn Kudâme, el-Muğnî, III, 322–335.',
    ],
    contemporaryNote:
      'Astronomik olarak dakikası dakikasına önceden bilinen güneş ve ay tutulmalarında küsûf ve hüsûf namazı sünneti hâlen canlıdır; tutuluşun bilimsel açıklanması bu ibadetin tefekkür ve tazim hikmetini ortadan kaldırmaz.',
    kaideIds: ['kaide-2', 'kaide-17', 'kaide-36'],
  }),

  buildMesele({
    id: 'teravih-namazi-rekat-sayisi',
    code: 'FIK-110',
    title: 'Terâvih Namazının Rekât Sayısı (8 mi, 20 mi, 36 mı?)',
    arabicTitle: 'عدد ركعات صلاة التراويح',
    domain: 'İbadet',
    summary:
      'Ramazan gecelerinde cemaatle kılınan terâvih namazının yirmi rekât mı, sekiz rekât mı yoksa Medine amelindeki gibi otuz altı rekât mı olduğu üzerine dört mezhebin delilleri.',
    introProse:
      'Ramazan gecelerinin ihyası (kıyâm-ı Ramazan) bütün ümmetin icmaıyla müekked sünnettir. Ancak Hz. Peygamber’in (s.a.v.) gece namazı hakkında Hz. Âişe’nin naklettiği “on bir rekât” rivayeti ile Hz. Ömer döneminden itibaren yerleşen “yirmi rekât” uygulaması arasındaki ilişki, klasik ve çağdaş fıkıh tartışmalarının başlıca gündemlerindendir.',
    quote: [
      'Hz. Ömer’in sahâbeyi Übey b. Kâ’b arkasında yirmi rekât üzere toplaması, sahâbe icmaı niteliği kazanmıştır.',
      'İbn Kudâme, el-Muğnî, II, 604',
    ],
    texts: [
      [
        'Hadis',
        'Buhârî, Teheccüd, 16; Müslim, Müsâfirîn, 125',
        'Hz. Âişe (r.anha): “Resûlullah ne Ramazan’da ne de başka bir ayda on bir rekâttan fazla kılmazdı.”',
      ],
      [
        'İcmâ / Eser',
        'Muvatta’, Salât fi Ramazân, 5; Beyhakî, es-Sünenü’l-Kübrâ, II, 496',
        'Sâib b. Yezîd: “Hz. Ömer döneminde insanlar Ramazan’da yirmi rekât kılıyordu.”',
      ],
    ],
    hanefi: [
      'Terâvih namazı yirmi rekâttır ve cemaatle kılınması müekked sünnettir.',
      'Hanefî mezhebine göre terâvih on selamla (ikişer rekât hâlinde) yirmi rekât olarak kılınır. Hz. Ömer’in uygulaması, sahâbenin hiçbirinin itiraz etmediği sükûtî icmâdır.',
      '“Benim ve râşid halifelerin sünnetine sarılın” hadisi ile Hz. Ömer, Hz. Osman ve Hz. Ali dönemlerindeki yirmi rekât tatbikatı.',
      'Hz. Âişe’nin naklettiği on bir rekât, Hz. Peygamber’in evdeki mutad gece (teheccüd) namazını tasvir eder; üst sınır koymaz.',
      'Kâsânî, Bedâyiu’s-Sanâyi’, I, 288; İbnü’l-Hümâm, Fethu’l-Kadîr, I, 467.',
    ],
    safii: [
      'Terâvih yirmi rekâttır; ikişer rekât hâlinde kılınması müekked sünnettir.',
      'Şâfiî mezhebine göre terâvih on selamla yirmi rekât olarak kılınır. Dört rekâtta bir selam vermek sahih görülmez; mutlaka ikişer rekât kılınmalıdır.',
      'Beyhakî’nin sahih isnadla naklettiği Sâib b. Yezîd rivayeti ve Mekke–Bağdat camilerindeki kesintisiz ümmet uygulaması.',
      'Gece namazı ikişer ikişer kılınır; yirmi rekât sayısı sahâbe uygulamasıyla istikrar bulmuştur.',
      'Nevevî, el-Mecmû’, IV, 31–33.',
    ],
    maliki: [
      'Yirmi rekât meşhur olmakla birlikte Medine ameline göre otuz altı rekât da müstehaptır.',
      'Mâlikî mezhebinde iki görüş nakledilir: Birincisi cumhurla uyumlu yirmi rekât, diğeri ise Medine ehlinin Mekkelilerin her dört rekât arası yaptığı tavafın sevabına denk olsun diye eklediği otuz altı rekâttır (vitir hariç).',
      'İmam Mâlik’in Medine’de insanların otuz altı rekât (vitirle 39) kıldıklarına dair tanıklığı.',
      'Gece nafile namazında rekât sayısı hususunda genişlik vardır; önemli olan huşû ve devamlılıktır.',
      'Sahnûn, el-Müdevvene, I, 287; İbn Rüşd, Bidâyetü’l-Müctehid, I, 210.',
    ],
    hanbeli: [
      'Tercih edilen sayı yirmi rekâttır; ancak bundan az veya fazla kılınmasında da beis yoktur.',
      'Hanbelî mezhebine göre imamla birlikte yirmi rekât kılmak efdaldir. Bununla birlikte İmam Ahmed, bu konuda sabit bir sınır konulmadığını belirterek sekiz, yirmi veya otuz altı rekât kılanın tamamının hayır üzere olduğunu ifade etmiştir.',
      'Hz. Ömer’in yirmi rekât tatbikatı ile Hz. Peygamber’in “Gece namazı ikişer ikişerdir” (Buhârî, Vitir, 1) hadisindeki genişlik.',
      'Kıyamın uzun tutulmasıyla az rekât veya kıyamın hafifletilmesiyle çok rekât arasında maksat birliği vardır.',
      'İbn Kudâme, el-Muğnî, II, 604–606.',
    ],
    contemporaryNote:
      'Mescid-i Harâm ve Mescid-i Nebevî dâhil İslam dünyasının büyük çoğunluğunda yirmi rekât geleneği sürmektedir; sağlık veya meşguliyet sebebiyle sekiz rekât kılanların da terâvih sünnetinin aslını yerine getirdiği kabul edilir.',
    kaideIds: ['kaide-17', 'kaide-36', 'kaide-2'],
  }),

  buildMesele({
    id: 'hayizli-kadinin-kuran-okumasi',
    code: 'FIK-111',
    title: 'Hayızlı Kadının Kur’ân Okuması ve Mushafa Dokunması',
    arabicTitle: 'قراءة الحائض للقرآن ومسها للمصحف',
    domain: 'İbadet',
    summary:
      'Âdet (hayız) dönemindeki kadının ezberden Kur’ân okumasının ve kılıfsız/dijital mushafa temas etmesinin hükmü üzerine dört mezhebin fıkhî tahlili.',
    introProse:
      'Cünüp kimsenin Kur’ân okuyamayacağı hususunda güçlü bir mutabakat varken, süresi günlerce devam eden hayız hâlindeki kadının durumu ayrı bir incelik taşır. Zira hayız kadının elinde olmayan ve uzun süren bir hâldir; özellikle Kur’ân öğretmeni veya hafızlık öğrencisi olan kadınlar açısından mesele pratik önem kazanır.',
    quote: [
      'Hayızlı kadının süresi uzundur; ezberini unutmaması ve eğitiminden geri kalmaması için ezberden okuması caizdir.',
      'İbn Abdilber, el-Kâfî, I, 179',
    ],
    texts: [
      ['Ayet', 'Vâkıa Sûresi, 56/79', 'Ona (Kur’ân’a) ancak tertemiz olanlar dokunabilir.'],
      [
        'Hadis',
        'Tirmizî, Tahâret, 98',
        'İbn Ömer (r.a.): “Hayızlı kadın ve cünüp kimse Kur’ân’dan hiçbir şey okumasın.” (Senedi hadis âlimlerince tenkit edilmiştir.)',
      ],
    ],
    hanefi: [
      'Hayızlı kadın kıraat niyetiyle Kur’ân okuyamaz ve kılıfsız mushafa dokunamaz; dua/zikir ayetlerini dua niyetiyle okuyabilir.',
      'Hanefî mezhebine göre hayızlı kadın cünüp hükmündedir; tilâvet maksadıyla bir ayet bile okuyamaz. Ancak Fâtiha, Ayetü’l-Kürsî ve Kur’ân dualarını dua ve senâ niyetiyle okuyabilir; hoca ise kelime kelime (heceleyerek) öğretebilir.',
      'İbn Ömer hadisi ve büyük hades (cünüplük) ile hayız arasında yapılan kıyas.',
      'Kur’ân’a tazim esastır; ancak dua niyeti ve kelime kelime öğretim ile ihtiyaç giderilir.',
      'Merğînânî, el-Hidâye, I, 33; İbn Âbidîn, Reddü’l-Muhtâr, I, 293.',
    ],
    safii: [
      'Kıraat niyetiyle Kur’ân okumak ve mushafa dokunmak haramdır; zikir niyetiyle ve kalpten geçirmek caizdir.',
      'Şâfiî mezhebine göre hayızlı kadın tilâvet kastıyla Kur’ân okuyamaz ve yaprağını çevirmek için dahi mushafa dokunamaz. Ancak musibet anında “İnnâ lillâh...” demek gibi zikir amaçlı ayetleri okuması ve gözle takip edip kalben tekrar etmesi caizdir.',
      'Vâkıa 56/79 ayeti, Amr b. Hazm’a yazılan “Kur’ân’a ancak temiz olan dokunsun” mektubu ve İbn Ömer hadisi.',
      'Hayız, cünüplükten daha ağır bir büyük hades olduğu için onun yasaklarını evleviyetle taşır.',
      'Nevevî, el-Mecmû’, II, 357–360.',
    ],
    maliki: [
      'Hayızlı kadının (mushafa dokunmadan) ezberden Kur’ân okuması caizdir; mushafa temas ise yalnız öğretim/öğrenim zaruretinde caizdir.',
      'Mâlikî mezhebinde meşhur görüşe göre hayızlı kadın temizlenmeden önce (kanaması devam ederken) ezberden veya ekrandan bakarak Kur’ân okuyabilir. Hatta eğitim-öğretim maksadıyla mushafa dokunmasına dahi ruhsat veren Mâlikî görüşü mevcuttur.',
      'Hz. Peygamber’in hayızlı olan Hz. Âişe’ye “Kâbe’yi tavaf dışında hacının yaptığı her şeyi yap” (Buhârî, Hayız, 7) buyurması ve İbn Ömer hadisinin zayıflığı.',
      'Cünüp dilediği an gusledip temizlenebilirken hayızlı kadının böyle bir imkânı yoktur; günlerce Kur’ân’dan uzak kalması unutmaya ve manevi mahrumiyete yol açar.',
      'Desûkî, Hâşiye, I, 174; İbn Rüşd, Bidâyetü’l-Müctehid, I, 54.',
    ],
    hanbeli: [
      'Meşhur görüşte tilâvet haramdır; ancak İbn Teymiyye’nin de tercih ettiği rivayete göre unutma korkusu veya ihtiyaç hâlinde ezberden okumak caizdir.',
      'Hanbelî mezhebinin zâhir görüşü hayızlı kadının kıraat yapamayacağı yönündedir; mushafa dokunmak ise ittifakla yasaktır. Ancak diğer rivayette, ezberini kaybetme veya eğitim ihtiyacı durumunda eldiven/örtü ile veya ezberden okumaya cevaz verilmiştir.',
      'İbn Ömer hadisinin zayıflığı üzerine hadis tenkidi ve ihtiyacın def’i ilkesi.',
      'Hayzın cünüplükten farklı olarak uzun sürmesi, eğitim ve hıfz alanında ruhsatı gerektirir.',
      'İbn Kudâme, el-Muğnî, I, 421–423.',
    ],
    contemporaryNote:
      'Kur’ân kursu öğrencileri ve hafız kadınların eğitimlerini aksatmamaları için çağdaş fetva kurulları Mâlikî görüşünü esas almakta; telefon ve tablet ekranındaki Kur’ân uygulamasının ise klasik kâğıt mushaf hükmünde olmadığı belirtilmektedir.',
    kaideIds: ['kaide-17', 'kaide-18', 'kaide-32'],
  }),

  buildMesele({
    id: 'borclu-kimsenin-zekat-mukellefiyeti',
    code: 'FIK-112',
    title: 'Borçlu Kimsenin Zekât Mükellefiyeti (Borcun Nisaptan Düşülmesi)',
    arabicTitle: 'أثر الدين في وجوب الزكاة',
    domain: 'İbadet',
    summary:
      'Elinde nisap miktarı malı bulunan ancak başkalarına borcu olan kimsenin borcunu zekât matrahından düşüp düşemeyeceği konusunda dört mezhebin ayrımı.',
    introProse:
      'Zekâtın temel şartlarından biri tam mülkiyet (milk-i tâm) ve asli ihtiyaçlardan fazla zenginliktir. Borçlu kimsenin elindeki malın borç miktarınca gerçek zenginlik sağlayıp sağlamadığı ile zahir (tarım/hayvan) ve bâtın (nakit/ticaret) mallar arasındaki fark mezheplerin ayrışma noktasını oluşturur.',
    quote: [
      'Kişinin üzerinde kul borcu bulunduğu sürece elindeki mal onun gerçek zenginliği değil, alacaklının hakkıdır.',
      'Kâsânî, Bedâyiu’s-Sanâyi’, II, 6',
    ],
    texts: [
      ['Ayet', 'Tevbe Sûresi, 9/103', 'Onların mallarından sadaka (zekât) al.'],
      [
        'İcmâ / Eser',
        'Muvatta’, Zekât, 12',
        'Hz. Osman (r.a.) Ramazan’da minberden şöyle derdi: “Bu zekât ayınızdır; kimin borcu varsa önce borcunu ödesin, sonra kalan malının zekâtını versin.”',
      ],
    ],
    hanefi: [
      'Kul borçları zekât matrahından düşülür; kalan kısım nisaba ulaşmazsa zekât gerekmez (öşür hariç).',
      'Hanefî mezhebine göre insanlara olan tüm peşin ve vadeli borçlar nakit, altın, ticaret malı ve hayvan zekâtından düşülür. Ancak toprak ürünlerinin öşrüne borç engel değildir.',
      'Hz. Osman’ın sahâbenin itiraz etmediği ilanı ve zekâtın “ihtiyaçtan fazla zenginliğe” (afv) farz olması.',
      'Borçlunun elindeki mal, borcu nispetinde aslî ihtiyaç ve alacaklı hakkıyla meşguldür; gerçek zenginlik (gınâ) yoktur.',
      'Merğînânî, el-Hidâye, I, 96; İbn Âbidîn, Reddü’l-Muhtâr, II, 260.',
    ],
    safii: [
      'Yeni görüşe (kavl-i cedîd) göre borç zekâta engel değildir; elinde nisap bulunan kişi zekâtını verir.',
      'Şâfiî mezhebinin müftâ-bih (cedîd) görüşüne göre ister zahir ister bâtın mal olsun, borç zekât matrahından düşülmez. Elinde bir yıl boyunca nisap miktarı mal bulunduran kişi borcu olsa da zekâtla mükelleftir.',
      'Zekât ayetlerinin ve nisap hadislerinin mutlaklığı; Hz. Peygamber’in zekât memurlarına borç araştırması emretmemesi.',
      'Zekât doğrudan eldeki somut mala (ayn) taalluk eden bir haktır; borç ise zimmette yer alan ayrı bir yükümlülüktür.',
      'Nevevî, el-Mecmû’, V, 344–348.',
    ],
    maliki: [
      'Borç, yalnızca nakit ve ticaret mallarının (bâtın mal) zekâtından düşülür; tarım ve hayvan zekâtına engel olmaz.',
      'Mâlikî mezhebine göre borçlunun zekâta tabi olmayan satılabilir fazla malları (ev eşyası, ek arsa vb.) varsa borç önce onlara karşılık tutulur; yetmezse nakit ve ticaret mallarından düşülür. Hayvan ve tarım ürünlerinden ise düşülmez.',
      'Hz. Osman’ın nakit mallara dair uygulaması ile devlet memurlarının zahir mallarda borç sormaması.',
      'Görünür (zahir) mallarda borç iddiası suistimale açık olup kamu geliri olan zekâtın tahsilini zorlaştırır.',
      'İbn Rüşd, Bidâyetü’l-Müctehid, I, 281–283.',
    ],
    hanbeli: [
      'Hem Allah haklarına hem kul haklarına dair borçlar bütün zekât mallarından düşülür.',
      'Hanbelî mezhebine göre ister peşin ister vadeli, ister zahir ister bâtın malda olsun tüm borçlar zekât matrahından indirilir. Kalan safi varlık nisaba ulaşmıyorsa zekât vacip olmaz.',
      'Hz. Osman’ın sahâbe huzurundaki uygulaması ve “Zekât yalnız zenginlik üzerinedir” ilkesi.',
      'Borçlu kimse bizzat zekât almaya müstehak “ğârimîn” sınıfındandır; hem zekât alıp hem vermesi çelişki doğurur.',
      'İbn Kudâme, el-Muğnî, IV, 263–270.',
    ],
    contemporaryNote:
      'Uzun vadeli konut kredisi ve ticari taksitlerin tamamını değil, yalnız içinde bulunulan zekât yılına ait taksitlerin düşülmesi çağdaş İslam Fıkıh Akademileri tarafından (Hanefî ve Mâlikî ilkeleri telif edilerek) benimsenmiştir.',
    kaideIds: ['kaide-19', 'kaide-20', 'kaide-36'],
  }),

  buildMesele({
    id: 'cocuk-ve-akil-hastasinin-zekati',
    code: 'FIK-113',
    title: 'Çocuk ve Akıl Hastasının Malından Zekât Verilmesi',
    arabicTitle: 'زكاة مال الصبي والمجنون',
    domain: 'İbadet',
    summary:
      'Henüz bulûğa ermemiş küçük çocuğun veya akıl hastasının nisap miktarına ulaşan malından velisinin zekât verip vermeyeceği üzerine Hanefîler ile cumhurun ihtilafı.',
    introProse:
      'Bu mesele, zekâtın mahiyetine dair köklü bir fıkhî sorudan doğar: Zekât, namaz ve oruç gibi mükellefiyet ve niyet gerektiren mahzâ bir bedenî ibadet midir, yoksa fakirlerin zenginlerin malı üzerindeki malî bir hakkı (mûne) mıdır?',
    quote: [
      'Zekât mahzâ ibadettir; ibadetler ise akıl ve bulûğ ehliyetine sahip olmayanlara farz değildir.',
      'Serahsî, el-Mebsût, II, 161',
    ],
    texts: [
      [
        'Hadis',
        'Ebû Dâvûd, Hudûd, 17; Tirmizî, Hudûd, 1',
        'Üç kişiden kalem kaldırılmıştır: Uyanıncaya kadar uyuyandan, bulûğa erinceye kadar çocuktan ve aklı başına gelinceye kadar akıl hastasından.',
      ],
      [
        'İcmâ / Eser',
        'Muvatta’, Zekât, 12; Dârekutnî, II, 110',
        'Hz. Ömer (r.a.): “Yetimlerin mallarıyla ticaret yapın ki zekât onları tüketmesin.”',
      ],
    ],
    hanefi: [
      'Çocuk ve akıl hastasının malından zekât (nakit, ticaret, hayvan) gerekmez; yalnızca toprak ürünlerinden öşür alınır.',
      'Hanefî mezhebine göre akıl ve bulûğ, zekâtın vücub şartıdır. Bu nedenle çocuk ve akıl hastasının altın, nakit veya hayvanlarından veli zekât veremez. Ancak arazi ürünü (öşür) toprağın hakkı sayıldığından veli tarafından ödenir.',
      '“Üç kişiden kalem kaldırılmıştır” hadisi ve zekâtın namazla birlikte anılan niyete bağlı bir ibadet olması.',
      'İbadetlerde niyet bizzat mükellefe aittir; velinin çocuk adına ibadete niyet etmesi sahih değildir.',
      'Kâsânî, Bedâyiu’s-Sanâyi’, II, 4; Merğînânî, el-Hidâye, I, 95.',
    ],
    safii: [
      'Çocuk ve akıl hastasının nisaba ulaşan malından velisi zekât vermek zorundadır.',
      'Şâfiî mezhebine göre zekât, fakirlerin zenginlerin malındaki hakkıdır; ehliyet malın sahibinde değil malın kendisinde aranır. Veli, çocuğun malından zekâtı çıkarır ve niyet eder.',
      '“Onların mallarından sadaka al” (Tevbe, 9/103) ayetinin umumiliği ve Hz. Ömer, Hz. Ali, İbn Ömer ile Hz. Âişe’nin fetvaları.',
      'Nafaka ve tazminat yükümlülüğü gibi malî haklar çocuğun malında da sabit olur; zekât da fakirlerin malî hakkıdır.',
      'Nevevî, el-Mecmû’, V, 328–332.',
    ],
    maliki: [
      'Çocuk ve akıl hastasının malında zekât vaciptir; veli bu zekâtı onların malından öder.',
      'Mâlikî mezhebi de cumhurla aynı görüştedir: Yetimin veya akıl hastasının nisaba ulaşan ve üzerinden bir yıl geçen malının zekâtını veli öder; ödenmezse malda fakirin hakkı kalır.',
      'İmam Mâlik’in el-Muvatta’da naklettiği Hz. Ömer’in “Yetimlerin malıyla ticaret yapın ki zekât onu bitirmesin” sözü ve Medine ameli.',
      'Zekâtın toplumsal dayanışma işlevi, mal sahibinin yaşına değil malın nemâ (üreme) gücüne bağlıdır.',
      'İbn Rüşd, Bidâyetü’l-Müctehid, I, 249–251.',
    ],
    hanbeli: [
      'Çocuk ve akıl hastasının malından zekât verilmesi farzdır; sorumluluk veliye aittir.',
      'Hanbelî mezhebine göre akıl ve bulûğ zekâtın şartı değildir. Çocuğun veya kısıtlının malı nisaba ulaşıp üzerinden bir kamerî yıl geçtiğinde veli onun adına zekâtını öder.',
      'Hz. Ömer, İbn Ömer, Hz. Ali, Hz. Âişe ve Câbir b. Abdullah gibi çok sayıda sahâbînin icmaya yakın tatbikatı.',
      '“Kalemin kaldırılması” günah ve bedenî teklifle ilgilidir; malî yükümlülükler (nafaka, diyet, zekât) devam eder.',
      'İbn Kudâme, el-Muğnî, IV, 255–260.',
    ],
    contemporaryNote:
      'Yetim vakıfları ve velayet altındaki çocukların yatırım fonları yönetilirken, Hanefîlerin yetimin sermayesini koruyan yaklaşımı ile cumhurun malı işleterek zekâtını ödeme tavsiyesi birlikte değerlendirilmektedir.',
    kaideIds: ['kaide-2', 'kaide-19', 'kaide-58'],
  }),

  buildMesele({
    id: 'zekatin-akrabaya-ve-ese-verilmesi',
    code: 'FIK-114',
    title: 'Zekâtın Akrabalara ve Eşlerin Birbirine Verilmesi',
    arabicTitle: 'إعطاء الزكاة للأقارب وأحد الزوجين',
    domain: 'İbadet',
    summary:
      'Usûl (anne-baba-dede), fürû (çocuk-torun) dışındaki fakir akrabalara zekât verilmesinin fazileti ile kadının zengin olması hâlinde fakir kocasına zekât verip veremeyeceği meselesi.',
    introProse:
      'Bütün mezhepler kişinin nafakasıyla doğrudan yükümlü olduğu anne-baba ve çocuklarına zekât veremeyeceğinde ittifak etmiştir. Buna karşılık zengin kadının fakir kocasına zekât verip veremeyeceği ve nafakası vacip olan kardeş gibi yakınların durumu dört mezhepte farklı hükümlere bağlanmıştır.',
    quote: [
      'Akrabaya verilen sadaka iki ecir taşır: Hem sadaka ecri hem sıla-i rahim ecri.',
      'Tirmizî, Zekât, 26; Nesâî, Zekât, 82',
    ],
    texts: [
      [
        'Hadis',
        'Buhârî, Zekât, 48; Müslim, Zekât, 45',
        'İbn Mes’ûd’un eşi Zeyneb’in sorusu üzerine Hz. Peygamber: “Evet, onun için iki ecir vardır: Akrabalık ecri ve sadaka ecri.”',
      ],
    ],
    hanefi: [
      'Usûl, fürû ve eşler birbirine zekât veremez; kardeş, amca, hala, dayı, teyze ve yeğenlere verilmesi ise efdaldir.',
      'Hanefî mezhebinde İmâm-ı A’zam’a göre kadın fakir kocasına da zekât veremez (İmâmeyn’e göre ise kadın kocasına verebilir). Kardeşler ve diğer yan akrabalar fakirse zekâtın onlara verilmesi yabancılara vermekten daha faziletlidir.',
      'Eşler arasında menfaat ortaklığı bulunması sebebiyle İmâm Ebû Hanîfe, zekâtın dolaylı olarak veren kişiye döneceğini savunmuştur.',
      'İmâm Ebû Yûsuf ve İmâm Muhammed ise kadının kocasının nafakasıyla yükümlü olmadığını belirterek Zeyneb hadisiyle cevaz vermiştir.',
      'Merğînânî, el-Hidâye, I, 112; İbn Âbidîn, Reddü’l-Muhtâr, II, 346.',
    ],
    safii: [
      'Kadın fakir kocasına zekât verebilir; ancak koca, nafakasıyla yükümlü olduğu eşine (fakirlik vasfıyla) veremez.',
      'Şâfiî mezhebine göre kişi nafakasını ödemekle yükümlü olduğu usûl, fürû ve eşine fakir/miskin payından zekât veremez. Buna karşılık zengin kadın kocasına nafaka ödemekle yükümlü olmadığından ona zekât verebilir; ayrıca koca borçlu eşine “ğârimîn” payından verebilir.',
      'İbn Mes’ûd’un eşi Zeyneb hakkında vârid olan sahih Buhârî ve Müslim hadisi.',
      'Zekât yasağının illeti nafaka yükümlülüğüdür; kadının kocasına nafaka borcu bulunmadığından engel yoktur.',
      'Nevevî, el-Mecmû’, VI, 229–232.',
    ],
    maliki: [
      'Kadın fakir kocasına zekât verebilir; ancak koca aldığı zekâtı kadının kendi nafakasına harcamamalıdır.',
      'Mâlikî mezhebinde anne-baba, çocuklar ve eşe koca tarafından zekât verilmez. Zengin kadının fakir kocasına zekât vermesi ise caizdir; kardeş ve diğer akrabalara verilmesi müstehaptır.',
      'Zeyneb (İbn Mes’ûd’un hanımı) hadisi ve nafaka yükümlülüğünün yalnızca kocaya ait olması.',
      'Verilen zekât doğrudan kadının kendi geçimine dönerse temlik amacı zedelenir; koca onu borçları veya kendi ihtiyaçları için harcamalıdır.',
      'Desûkî, Hâşiye, I, 496.',
    ],
    hanbeli: [
      'Kadın fakir kocasına zekât verebilir; koca eşine veremez; kardeş gibi nafakası vacip olan akrabalara verilmez.',
      'Hanbelî mezhebine göre kişinin mirasında paydaş olup nafakasını ödemekle yükümlü olduğu yakınlara (fakir kardeş dâhil) zekât vermesi caiz değildir; buna karşılık kadının fakir kocasına zekât vermesi sahih görüşe göre caizdir.',
      'Zeyneb hadisinin sarih delâleti ile nafaka yükümlülüğünün zekâtla düşürülmesinin engellenmesi.',
      'Kişi zekâtıyla kendi hukukî nafaka borcunu karşılayarak şahsî menfaat sağlayamaz.',
      'İbn Kudâme, el-Muğnî, IV, 307–311.',
    ],
    contemporaryNote:
      'Aile içi dayanışmada kardeş, yeğen, amca, teyze ve damat/gelin gibi usûl-fürû dışındaki muhtaç yakınlara zekât verilmesi bütün fıkıh kurullarınca öncelikli tavsiye edilir; kadının işsiz veya borçlu kocasına zekât vermesi hususunda ise cumhur ve İmâmeyn’in cevaz görüşü geniş kabul görür.',
    kaideIds: ['kaide-2', 'kaide-3', 'kaide-17'],
  }),

  buildMesele({
    id: 'oructa-unutarak-yeme-icme',
    code: 'FIK-115',
    title: 'Oruçlu İken Unutarak Yiyip İçmenin Hükmü',
    arabicTitle: 'حكم الأكل والشرب ناسياً في الصيام',
    domain: 'İbadet',
    summary:
      'Ramazan veya nafile oruç sırasında oruçlu olduğunu unutarak yiyip içen kimsenin orucunun devam edip etmeyeceği ve kaza gerekip gerekmeyeceği hususunda cumhur ile Mâlikî mezhebinin ayrışması.',
    introProse:
      'Günlük ibadet pratiğinde en sık karşılaşılan durumlardan biri oruçluyken unutarak bir şey yiyip içmektir. Cumhur sahih hadisin zahiriyle orucun hiç bozulmadığını söylerken, Mâlikî mezhebi farz oruçlarda ibadet rüknünün fiilen ihlali sebebiyle kaza gerekeceği yönünde özgün bir içtihat geliştirmiştir.',
    quote: [
      'Oruçlu olduğunu unutarak yiyip içen kimse orucunu tamamlasın; zira onu Allah yedirmiş ve içirmiştir.',
      'Buhârî, Savm, 26; Müslim, Sıyâm, 171',
    ],
    texts: [
      [
        'Hadis',
        'Buhârî, Savm, 26; Müslim, Sıyâm, 171',
        'Ebû Hüreyre (r.a.): “Kim oruçlu olduğunu unutarak yer veya içerse orucunu tamamlasın; çünkü onu ancak Allah yedirip içirmiştir.”',
      ],
      [
        'Hadis',
        'Dârekutnî, II, 178; Hâkim, Müstedrek, I, 430',
        '“Kim Ramazan’da unutarak orucunu bozarsa ona ne kaza ne de kefaret vardır.”',
      ],
    ],
    hanefi: [
      'Unutarak yiyip içmek ne farz ne nafile orucu bozar; ne kaza ne kefaret gerekir.',
      'Hanefî mezhebine göre oruçlu kimse unutarak doyasıya yese veya içse bile hatırladığı an ağzındakini çıkarıp orucuna devam eder. Ebû Hanîfe “Eğer hadis olmasaydı kıyasen bozulur derdim” diyerek nassı kıyasa takdim etmiştir.',
      'Buhârî ve Müslim’deki “orucunu tamamlasın” hadisi ve Dârekutnî’deki “ne kaza ne kefaret vardır” rivayeti.',
      'İstihsan (hadis sebebiyle kıyası terk): Orucun rüknü olan imsâk zedelenmiş gibi görünse de sarih nass bunu muaf tutmuştur.',
      'Merğînânî, el-Hidâye, I, 120; Kâsânî, Bedâyiu’s-Sanâyi’, II, 90.',
    ],
    safii: [
      'Unutarak yiyip içmek (az veya çok) orucu bozmaz; kaza ve kefaret gerekmez.',
      'Şâfiî mezhebine göre unutma (nisyân) mazerettir; ister Ramazan orucu ister kaza veya nafile olsun unutarak yiyip içen kimsenin orucu sahihtir ve o gününe devam eder.',
      'Ebû Hüreyre hadisinin zahiri: “Orucunu tamamlasın” emri, orucun hâlen sahih olarak devam ettiğini gösterir.',
      'Allah’ın yedirdiğini bildirdiği bir fiilin ibadeti ifsat etmesi düşünülemez.',
      'Nevevî, el-Mecmû’, VI, 323–326.',
    ],
    maliki: [
      'Ramazan gibi farz oruçlarda unutarak yiyip içmek kaza gerektirir (kefaret gerekmez); nafilede kaza gerekmez.',
      'Mâlikî mezhebinde meşhur görüşe göre unutarak yiyen kişi günün kalanında imsâke devam eder ve Ramazan’dan sonra o günü kaza eder; kefaret ve günah ise yoktur. Nafile oruçta ise kaza gerekmez.',
      'Orucun temel rüknü olan imsâkin (yeme-içmeden uzak durmanın) fiilen ortadan kalkması; namazda unutarak konuşmanın namazı bozmasına kıyas.',
      'Hadisteki “orucunu tamamlasın” ifadesi, Ramazan hürmetine günün kalanında yememeyi (imsâk) ifade eder; kaza borcunu düşürmez.',
      'Sahnûn, el-Müdevvene, I, 272; İbn Rüşd, Bidâyetü’l-Müctehid, I, 315.',
    ],
    hanbeli: [
      'Unutarak yiyip içmek orucu bozmaz; ne kaza ne kefaret gerekir (cimâ konusunda mezhep içi ayrım vardır).',
      'Hanbelî mezhebine göre unutarak yeme ve içme sebebiyle oruç bozulmaz; kişi hatırladığında hemen bırakır ve orucunu tamamlar. (Unutarak cimâda ise meşhur görüş kaza ve kefaret yönündedir.)',
      'Buhârî ve Müslim’deki sahih hadisin doğrudan tatbiki ve “Ümmetimden hata ve unutma kaldırıldı” hadisi.',
      'Hata ve unutma, yeme-içme yasağının sorumluluğunu ve fesat sonucunu kaldırır.',
      'İbn Kudâme, el-Muğnî, IV, 358–361.',
    ],
    contemporaryNote:
      'İmâm Ebû Hanîfe’nin “Kıyas bozulmasını gerektirirdi fakat rivayetle amel ettim” sözü, Hanefî usûlünde sahih haberin kıyasa önceliğinin ve sünnetle istihsanın en meşhur ders örneğidir.',
    kaideIds: ['kaide-17', 'kaide-18', 'kaide-2'],
  }),

  buildMesele({
    id: 'sevval-orucu-ve-kaza-birlesmesi',
    code: 'FIK-116',
    title: 'Şevval Ayında Altı Gün Oruç ve Ramazan Kazasıyla Birleştirilmesi',
    arabicTitle: 'صيام ست من شوال والجمع بينها وبين قضاء رمضان',
    domain: 'İbadet',
    summary:
      'Ramazan’ı takip eden Şevval ayında altı gün oruç tutmanın hükmü, peş peşe tutulmasının şart olup olmadığı ve Ramazan kaza borcu bulunan kimsenin bu orucu kaza ile birleştirip birleştiremeyeceği.',
    introProse:
      '“Kim Ramazan orucunu tutar, sonra buna Şevval’den altı gün eklerse bütün yılı oruçlu geçirmiş gibi olur” hadisi Müslim’de yer alır. Mezhepler bu sünnetin fazileti, peş peşe tutulması ve özellikle kadınların hayız sebebiyle kalan Ramazan kazalarıyla aynı anda niyet edilip edilemeyeceği konusunda ayrıntılı hükümler geliştirmiştir.',
    quote: [
      'Ramazan’ın tamamlanmasına bağlı olan Şevval fazileti, öncelikle Ramazan borcunun ifasıyla kemâle erer.',
      'Nevevî, el-Mecmû’, VI, 379',
    ],
    texts: [
      [
        'Hadis',
        'Müslim, Sıyâm, 204',
        'Ebû Eyyûb el-Ensârî (r.a.): “Kim Ramazan orucunu tutar, ardından Şevval’den altı gün eklerse bütün seneyi oruç tutmuş gibi olur.”',
      ],
    ],
    hanefi: [
      'Şevval’de altı gün oruç müstehaptır; ayrı ayrı tutulabilir; kaza ile tek niyette birleşmez, önce kaza veya ayrı niyet gerekir.',
      'Hanefî mezhebinde (Ebû Yûsuf ve sonraki fakihlerin müftâ-bih görüşüne göre) Şevval orucu peş peşe veya aralıklı olarak tutulabilir. Ramazan kazası bulunan kişi önce Şevval orucu tutabilir; ancak tek oruçta hem kaza hem Şevval niyeti birleştirilirse yalnız kaza (Ebû Yûsuf’a göre) geçerli olur.',
      'Ebû Eyyûb el-Ensârî hadisi ve Ramazan kazasının geniş zamanlı (terâhî) vacip olması.',
      'Bir ibadetle aynı anda iki ayrı bağımsız maksadın (farz kaza + sünnet Şevval) tam sevabına ulaşılamaz; ayrı tutulmalıdır.',
      'İbn Âbidîn, Reddü’l-Muhtâr, II, 435.',
    ],
    safii: [
      'Bayramdan hemen sonra peş peşe altı gün tutmak sünnettir; kaza borcu olanın kazayı öncelemesi evlâdır.',
      'Şâfiî mezhebine göre Şevval orucu sünnettir ve bayramın ertesi günü ara vermeden peş peşe tutulması daha faziletlidir. Özürle kazası kalan kimse Şevval içinde kaza tutarsa aslî Şevval sevabını alır, ancak tam hadis fazileti için önce kaza sonra ayrı altı gün tutulması tavsiye edilir.',
      'Müslim hadisindeki “sonra ona eklerse” (sümme etbe’ahû) lafzının hem tertip hem takip ifade etmesi.',
      'Farz borcun edası nafileden önceliklidir; ancak Şevval ayında oruçlu bulunmak genel sünnet ecrini sağlar.',
      'Nevevî, el-Mecmû’, VI, 379–380; Remlî, Nihâyetü’l-Muhtâc, III, 208.',
    ],
    maliki: [
      'İmam Mâlik, Ramazan’a bitişik sanılıp farz zannedilmemesi için peş peşe tutulmasını mekruh görmüş; aralıklı tutulmasını caiz saymıştır.',
      'Mâlikî mezhebinde İmam Mâlik’in el-Muvatta’daki ihtiyatı, Şevval orucunun bizzat kendisine değil, halkın bunu Ramazan’dan bir parça zannetmesi endişesine (sedd-i zerâi’) dayanır. Ayrı günlerde veya bu endişenin olmadığı durumlarda tutulması caiz ve faziletlidir.',
      'İmam Mâlik’in “İlim ehlinden hiç kimsenin bunu (Ramazan’a bitişik) tuttuğunu görmedim” beyanı.',
      'Sedd-i zerâi’ ilkesi: Nafile bir ibadetin zamanla farzın parçası hâline getirilmesi riskini önlemek.',
      'İbn Rüşd, Bidâyetü’l-Müctehid, I, 326; Desûkî, Hâşiye, I, 517.',
    ],
    hanbeli: [
      'Şevval’de altı gün oruç sünnettir; ancak tam fazilete ulaşmak için önce Ramazan kaza borcu bitirilmelidir.',
      'Hanbelî mezhebine göre hadiste “Ramazan’ı tutar, sonra Şevval’den altı gün eklerse” buyurulduğu için, kaza borcu olan kimse önce kazasını ödemeden Şevval orucunun tam sevabını alamaz; tek niyette iki oruç birleştirilemez.',
      'Hadisteki “Ramazan’ı tutar” şartının, tüm Ramazan günlerinin tamamlanmasını gerektirmesi.',
      'Farz borç tamamlanmadan nafileyle onu takip etmek lafzî şarta uymaz; ayrıca kaza borcu acele ödenmelidir.',
      'İbn Kudâme, el-Muğnî, IV, 438–440.',
    ],
    contemporaryNote:
      'Ramazan’da hayız sebebiyle 6–8 gün kaza borcu olan kadınlar Şevval ayı içinde hem kazalarını hem de Şevval’in altı gününü ayrı ayrı tutmaya yetecek vakte (29 gün) sahiptir; her iki ibadete ayrı günlerde niyet edilmesi tüm mezheplerin ittifakıyla en faziletli yoldur.',
    kaideIds: ['kaide-2', 'kaide-17', 'kaide-29'],
  }),

  buildMesele({
    id: 'itikafin-asgari-suresi-ve-oruc-sarti',
    code: 'FIK-117',
    title: 'İtikâfın Asgarî Süresi ve İtikâfta Oruç Şartı',
    arabicTitle: 'أقل مدة الاعتكاف واشتراط الصوم فيه',
    domain: 'İbadet',
    summary:
      'İbadet niyetiyle mescitte kalmak anlamına gelen itikâfın en kısa süresinin ne kadar olduğu ve itikâfın sahih olması için oruçlu bulunmanın şart olup olmadığı meselesi.',
    introProse:
      'Hz. Peygamber’in (s.a.v.) Ramazan’ın son on gününde devam ettiği itikâf, ibadete yoğunlaşma (halvet-i meşrûa) sünnetidir. Mezhepler, itikâfın oruçtan bağımsız müstakil bir ibadet mi yoksa oruçla kayıtlı bir ibadet mi olduğu ile en kısa süresi hususunda belirgin biçimde ayrılmıştır.',
    quote: [
      'İtikâf mescitte Allah’a yakınlık niyetiyle kalmaktır; azı da çoğu da ibadet değeri taşır.',
      'Nevevî, el-Mecmû’, VI, 489',
    ],
    texts: [
      [
        'Ayet',
        'Bakara Sûresi, 2/187',
        'Mescitlerde itikâfta iken eşlerinize yaklaşmayın.',
      ],
      [
        'Hadis',
        'Buhârî, İtikâf, 16; Müslim, Eymân, 27',
        'Hz. Ömer (r.a.): “Câhiliye döneminde Mescid-i Harâm’da bir gece itikâfa girmeyi adamıştım.” Resûlullah: “Adağını yerine getir” buyurdu.',
      ],
    ],
    hanefi: [
      'Nafile itikâfta oruç şart değildir ve kısa bir an bile yeterlidir; vacip (adak) ve sünnet itikâfta oruç ve en az bir gün şarttır.',
      'Hanefî mezhebine göre itikâf üçe ayrılır: Ramazan’ın son on günündeki müekked sünnet itikâf ile adanan (vacip) itikâfta oruç ve en az bir gündüz şarttır. Nafile itikâf ise mescide girildiğinde niyet edilerek kısa bir süre için dahi yapılabilir (Ebû Hanîfe’ye göre oruçsuz olmaz; İmâm Muhammed’e göre kısa bir an da sahihtir ve fetva buna göredir).',
      'Hz. Âişe’den nakledilen “Oruçsuz itikâf olmaz” rivayeti (vacip itikâfa hamledilir) ile nafile ibadetlerde genişlik ilkesi.',
      'Mescitte beklemeyi ibadete dönüştürmek için nafilede kolaylık, adakta ise sünnetin tam şekline riayet gözetilir.',
      'Merğînânî, el-Hidâye, I, 130–131; İbn Âbidîn, Reddü’l-Muhtâr, II, 441.',
    ],
    safii: [
      'Oruç şart değildir; sübhanallah diyecek kadar kısa bir duraklama (tuma’nîne) bile itikâf sayılır.',
      'Şâfiî mezhebine göre oruç itikâfın şartı değil sadece faziletidir. Kişi mescide her girdiğinde itikâfa niyet ederse, kısa bir süre kalsa bile itikâf sevabı kazanır.',
      'Hz. Ömer’in gece itikâfı adağına Resûlullah’ın izin vermesi; zira gece oruç vakti değildir.',
      'İtikâf ve oruç iki ayrı ibadettir; nassla özel olarak bağlanmadıkça biri diğerinin sıhhat şartı olmaz.',
      'Nevevî, el-Mecmû’, VI, 488–492.',
    ],
    maliki: [
      'İtikâf için oruç şarttır ve en az süresi bir gün bir gecedir.',
      'Mâlikî mezhebinde meşhur görüşe göre oruçsuz itikâf sahih değildir; dolayısıyla yalnızca gece yapılan itikâf geçerli olmaz. Asgarî süre bir gün bir gece (bazı rivayetlerde on gün efdal) olarak belirlenir.',
      'İbn Ömer, İbn Abbas ve Hz. Âişe’den nakledilen “Oruçsuz itikâf yoktur” sözleri ve Kur’ân’da itikâfın oruç ayetinin içinde zikredilmesi.',
      'İtikâfın nefsi terbiye ve ibadete yoğunlaşma maksadı ancak oruçla ve anlamlı bir zaman dilimiyle gerçekleşir.',
      'Sahnûn, el-Müdevvene, I, 290; İbn Rüşd, Bidâyetü’l-Müctehid, I, 336.',
    ],
    hanbeli: [
      'Oruç şart değildir; kısa bir an bile olsa itikâf sahihtir, ancak oruçlu olması daha faziletlidir.',
      'Hanbelî mezhebine göre itikâf gece veya gündüz, oruçlu veya oruçsuz olarak kısa bir süre için bile yapılabilir. Hz. Ömer’in bir gecelik itikâf adağı orucun şart olmadığını kesin biçimde gösterir.',
      'Buhârî ve Müslim’deki Hz. Ömer’in gece itikâfı hadisi.',
      'Sarih merfû hadis, sahâbeden gelen mevkûf rivayetlere tercih edilir.',
      'İbn Kudâme, el-Muğnî, IV, 456–462.',
    ],
    contemporaryNote:
      'Yoğun iş hayatı sebebiyle on gün kesintisiz itikâfa giremeyen kimseler için Şâfiî, Hanbelî ve İmâm Muhammed’in “mescitte bulunulan her süre için nafile itikâf niyeti” yaklaşımı büyük manevi fırsat sunar.',
    kaideIds: ['kaide-2', 'kaide-17', 'kaide-18'],
  }),

  buildMesele({
    id: 'haccin-ifrad-temettu-kiran-efdal',
    code: 'FIK-118',
    title: 'Hac İbadetinde İfrâd, Temettu’ ve Kırân Türlerinden Hangisi Efdaldir?',
    arabicTitle: 'المفاضلة بين الإفراد والتمتع والقران في الحج',
    domain: 'İbadet',
    summary:
      'Üç meşru hac yapma biçimi olan İfrâd (sadece hac), Temettu’ (önce umre sonra hac) ve Kırân (tek ihramla umre ve hac) arasında hangisinin daha faziletli olduğu üzerine dört mezhebin tercihi.',
    introProse:
      'Dört mezhep de İfrâd, Temettu’ ve Kırân haclarının tamamının caiz ve sahih olduğunda ittifak etmiştir. Ancak Hz. Peygamber’in (s.a.v.) Vedâ Haccı’nda hangi türle ihrama girdiği ve sahâbeye hangisini emrettiği konusundaki rivayet çeşitliliği sebebiyle mezheplerin fazilet sıralaması farklılaşmıştır.',
    quote: [
      'Üç hac türünün tamamı meşrudur; ihtilaf yalnızca ibadet meşakkati ve kurban (hedy) bakımından hangisinin efdal olduğundadır.',
      'İbn Rüşd, Bidâyetü’l-Müctehid, I, 355',
    ],
    texts: [
      [
        'Ayet',
        'Bakara Sûresi, 2/196',
        'Hac vaktine kadar umreden faydalanan (temettu’) kimseye kolayına gelen bir kurban (hedy) gerekir.',
      ],
      [
        'Hadis',
        'Buhârî, Hac, 34; Müslim, Hac, 141',
        'Enes b. Mâlik: “Resûlullah’ın ‘Lebbeyk umreten ve haccen’ diyerek telbiye getirdiğini işittim.” — Câbir: “Eğer işimin sonunu önceden bilseydim hedy getirmez, umreye çevirirdim.”',
      ],
    ],
    hanefi: [
      'En faziletli hac Kırân, sonra Temettu’, sonra İfrâd’dır.',
      'Hanefî mezhebine göre âfâkî (Mekke dışından gelen) kişi için tek ihramda hem umreyi hem haccı birleştirip iki ayrı tavaf ve iki sa’y yapmakla birlikte hedy kurbanı kesmek (Kırân) en faziletlisidir.',
      'Enes b. Mâlik’in Resûlullah’ın Kırân telbiyesini işittiğine dair sahih hadisi ve Kırân’da ibadet meşakkatinin daha yüksek olması.',
      'Kırân iki ibadeti tek yolculukta birleştirdiği gibi ihram yasaklarına daha uzun süre sabretmeyi ve hedy kurbanını içerir.',
      'Kâsânî, Bedâyiu’s-Sanâyi’, II, 165–168.',
    ],
    safii: [
      'En faziletli hac İfrâd (veya İfrâd ile Temettu’ eşdeğer olup ardından umre yapılması), sonra Kırân’dır.',
      'Şâfiî mezhebine göre önce İfrâd haccı yapıp hemen ardından aynı yıl içinde umre yapmak, hem kurban borcu (dem) doğurmadığı hem de iki ayrı sefer/ihram sevabı kazandırdığı için en faziletlidir.',
      'Hz. Âişe ve İbn Ömer’in Resûlullah’ın İfrâd ile hac yaptığına dair rivayetleri ile Hz. Ebû Bekir ve Hz. Ömer’in uygulamaları.',
      'İfrâd’da haccın arasına dünya lezzetleri girmez ve ceza/şükür kanı gerekmeden ibadet kâmil biçimde tamamlanır.',
      'Nevevî, el-Mecmû’, VII, 169–177.',
    ],
    maliki: [
      'En faziletli hac İfrâd, sonra Kırân, sonra Temettu’dur.',
      'Mâlikî mezhebinde de (Şâfiîlere benzer şekilde) İfrâd haccı en faziletli görülür; zira Medine ehlinin uygulaması ve ilk iki halifenin tercihi bu yöndedir.',
      'Hz. Âişe’nin “Biz sadece hac niyetiyle çıktık” hadisi ve İmam Mâlik’in Medine ameli tespiti.',
      'Hac ve umrenin ayrı yolculuklarda müstakil olarak ifa edilmesi her iki ibadete tam bir hazırlık sağlar.',
      'Sahnûn, el-Müdevvene, I, 388; Desûkî, Hâşiye, II, 40.',
    ],
    hanbeli: [
      'En faziletli hac (hedy getirmeyenler için) Temettu’, sonra İfrâd, sonra Kırân’dır.',
      'Hanbelî mezhebine göre kurbanlık hayvanını beraberinde getirmeyen hacı için en efdal tür Temettu’dur. Zira Hz. Peygamber Vedâ Haccı’nda kurban getirmeyen sahâbeye ihramlarını umreye çevirip temettu’ yapmalarını emretmiş ve kendisinin de bunu temenni ettiğini bildirmiştir.',
      'Müslim’deki Câbir b. Abdullah hadisi: “İşimin sonunu önceden bilseydim kurban getirmez ve bunu umreye çevirirdim.”',
      'Hz. Peygamber’in bizzat temenni ettiği ve sahâbeye emrettiği uygulama şüphesiz en faziletli olandır.',
      'İbn Kudâme, el-Muğnî, V, 18–24.',
    ],
    contemporaryNote:
      'Günümüzde uzak ülkelerden haftalar öncesinden Mekke’ye giden hacı adayları için ihram yasaklarından çıkıp rahatlama imkânı sunan Temettu’ haccı, Hanbelî ve diğer mezheplerin de ruhsatıyla en yaygın uygulama hâline gelmiştir.',
    kaideIds: ['kaide-17', 'kaide-18', 'kaide-2'],
  }),

  buildMesele({
    id: 'haccin-fevri-mi-terahi-mi-oldugu',
    code: 'FIK-119',
    title: 'Haccın Fevrî (Derhal) mi Yoksa Terâhî (Geniş Zamanlı) mi Farz Olduğu',
    arabicTitle: 'هل وجوب الحج على الفور أم على التراخي',
    domain: 'İbadet',
    summary:
      'Maddî ve bedenî gücü (istitâat) oluşan Müslümanın haccı ilk imkân bulduğu yılda derhal (fevren) mi yoksa ömrü boyunca dilediği bir yılda (terâhî) mı yerine getirmekle yükümlü olduğu ihtilafı.',
    introProse:
      'Bu mesele hem ibadet hukukunu hem de fıkıh usûlündeki “mutlak emrin zaman delâleti” (fevr mi terâhî mi) tartışmasını doğrudan birbirine bağlar. İmkanı varken haccı erteleyip o yıl içinde vefat eden kimsenin günahkâr olup olmayacağı bu ayrıma bağlıdır.',
    quote: [
      'Hac emri mutlak olup ömür boyu geçerli geniş zamanlı bir vecibedir; ancak ölümün belirsizliği sebebiyle acele etmek ihtiyatlıdır.',
      'Nevevî, el-Mecmû’, VII, 114',
    ],
    texts: [
      [
        'Ayet',
        'Âl-i İmrân Sûresi, 3/97',
        'Ona bir yol bulabilenlerin (gücü yetenlerin) Beyt’i haccetmesi, Allah’ın insanlar üzerindeki hakkıdır.',
      ],
      [
        'Hadis',
        'Ahmed b. Hanbel, Müsned, I, 314; Ebû Dâvûd, Menâsik, 5',
        'İbn Abbas (r.a.): “Haccetmekte acele ediniz; zira hiçbiriniz başına ne geleceğini bilemez.”',
      ],
    ],
    hanefi: [
      'Meşhur ve müftâ-bih görüşe göre (Ebû Yûsuf) fevrîdir; İmâm Muhammed’e göre ise terâhîdir.',
      'Hanefî mezhebinde fetvaya esas olan İmâm Ebû Yûsuf’un görüşüne göre gücü yeten kimsenin ilk hac mevsiminde gitmesi gerekir; özürsüz erteleyen günahkâr olur, ancak ileriki yıllarda haccederse eda etmiş sayılır ve günahı düşer.',
      '“Haccetmekte acele ediniz” hadisi ve farzı ertelemenin ölüm riskiyle ibadeti kaçırmaya yol açması.',
      'Ömür sınırlı ve ecel meçhul olduğundan ilk fırsatta ifa etmek vaciptir.',
      'İbn Âbidîn, Reddü’l-Muhtâr, II, 456; Kâsânî, Bedâyiu’s-Sanâyi’, II, 119.',
    ],
    safii: [
      'Hac geniş zamanlı (terâhî) olarak farzdır; ancak erteleyip gitmeden ölürse günahkâr olur.',
      'Şâfiî mezhebine göre hac emri bütün ömür içine yayılmış bir farzdır. Kişi güçlü bir azimle sonraki yıllara bırakırsa hemen günahkâr olmaz; fakat imkânı varken geciktirip haccedemeden ölürse sorumlu tutulur.',
      'Hac Hicrî 6. veya 9. yılda farz kılınmasına rağmen Hz. Peygamber’in Hicrî 10. yılda Vedâ Haccı’nı yapmış olması.',
      'Usûlde mutlak emir derhal yerine getirmeyi (fevr) değil, sadece fiilin gerçekleştirilmesini gerektirir.',
      'Nevevî, el-Mecmû’, VII, 112–118.',
    ],
    maliki: [
      'Meşhur görüşe göre hac derhal (fevrî) farzdır; ilk imkân doğduğunda geciktirilmemelidir.',
      'Mâlikî mezhebinde müftâ-bih görüş, şartları tahakkuk eden mükellefin ilk yılda hacca gitmesinin vacip olduğu yönündedir. Özürsüz tehir etmek haramdır (bazı Mâlikîler terâhî görüşünü de nakletmiştir).',
      'Âl-i İmrân 3/97’nin mutlak emri ve “Haccetmekte acele ediniz” hadisi.',
      'Fevr ilkesi, ibadetlerin ihmalle unutulmasını ve hayatın sona ermesiyle farzın zayi olmasını önler.',
      'Desûkî, Hâşiye, II, 3.',
    ],
    hanbeli: [
      'Hac kesinlikle fevrîdir; şartları oluşan kişi ilk hac mevsiminde gitmekle mükelleftir.',
      'Hanbelî mezhebine göre mutlak emir derhal ifayı (fevr) gerektirir. Dolayısıyla istitaati oluşan kimsenin haccı ertesi yıla bırakması caiz değildir; erteleyen kişi tevbe etmeli ve derhal hacca gitmelidir.',
      '“Haccetmekte acele ediniz” hadisi ve Hz. Ömer’in gücü yetip gitmeyenleri kınayan sözleri.',
      'Hz. Peygamber’in H. 9’da gitmemesi, henüz müşriklerin Kâbe’yi çıplak tavaf etmesinden temizlenmesi maksadına bağlı bir mazeretti.',
      'İbn Kudâme, el-Muğnî, V, 11–13.',
    ],
    contemporaryNote:
      'Günümüzde uygulanan ülke hac kotaları ve kura sistemleri sebebiyle kayıt yaptırıp sıra bekleyen kimseler şer’an mazeretli (istitâati henüz fiilen tamamlanmamış) sayılır; kurada adı çıktığı hâlde mazeretsiz vazgeçenler ise fevr görüşüne göre sorumluluk altına girer.',
    kaideIds: ['kaide-17', 'kaide-21', 'kaide-2'],
  }),

  buildMesele({
    id: 'umre-ibadetinin-hukmu',
    code: 'FIK-120',
    title: 'Umre İbadetinin Hükmü (Ömürde Bir Kez Farz mı, Müekked Sünnet mi?)',
    arabicTitle: 'حكم العمرة هل هي واجبة أم سنة مؤكدة',
    domain: 'İbadet',
    summary:
      'Hac dışında yılın herhangi bir vaktinde yapılabilen umre ibadetinin gücü yetenlere ömürde bir defa farz mı yoksa kuvvetli bir sünnet mi olduğu üzerine dört mezhebin delil tahlili.',
    introProse:
      'Bakara 2/196’da “Haccı da umreyi de Allah için tamamlayın” emri her iki ibadeti yan yana zikreder. Fakihler bu ayetteki emrin, umreye başlandıktan sonra tamamlama vecibesini mi yoksa başlangıçta farz olmayı mı ifade ettiği hususunda iki ana gruba ayrılmıştır.',
    quote: [
      'İhrama girildikten sonra umreyi tamamlamak icmaen vaciptir; ihtilaf başlangıçtaki vücubiyettedir.',
      'İbn Rüşd, Bidâyetü’l-Müctehid, I, 344',
    ],
    texts: [
      [
        'Ayet',
        'Bakara Sûresi, 2/196',
        'Haccı da umreyi de Allah için tamamlayın (etimmü’l-hacce ve’l-umrete lillâh).',
      ],
      [
        'Hadis',
        'İbn Mâce, Menâsik, 44; Tirmizî, Hac, 88',
        'Hz. Âişe: “Kadınlara cihad var mıdır?” Resûlullah: “Evet, savaşsız cihad vardır: Hac ve umre.” — Câbir rivayeti: “Umre farz mıdır?” “Hayır, fakat yapman daha hayırlıdır.”',
      ],
    ],
    hanefi: [
      'Umre ömürde bir defa müekked sünnettir; farz değildir (ihrama girilince tamamlanması vaciptir).',
      'Hanefî mezhebine göre umre, hac gibi İslam’ın beş temel şartı arasında sayılmamıştır; dolayısıyla gücü yetene ömürde bir kez müekked sünnettir. Ancak başlanıp yarıda bırakılırsa kazası vacip olur.',
      'Câbir b. Abdullah’ın Tirmizî’deki “Hayır, farz değil fakat yapman daha hayırlıdır” hadisi ve İslam’ın şartları hadisinde yalnızca haccın zikredilmesi.',
      'Bakara 2/196’daki “tamamlayın” emri, ihrama girdikten sonra yarıda bırakmamayı emreder; başlangıç farziyetini göstermez.',
      'Merğînânî, el-Hidâye, I, 168; Kâsânî, Bedâyiu’s-Sanâyi’, II, 226.',
    ],
    safii: [
      'Gücü yeten kimseye ömürde bir defa umre yapmak farzdır.',
      'Şâfiî mezhebinde esah görüşe göre umre tıpkı hac gibi gücü yeten her Müslümana ömürde bir defa farzdır; yılın herhangi bir gününde (bayram ve teşrik günleri dâhil) yapılabilir.',
      'Bakara 2/196 ayetinde umrenin hacca atfedilmesi ve Hz. Âişe’nin “Kadınlara cihad hac ve umredir” hadisi.',
      'Müşterek bir emirde (etimmû) haccın farz olması, ona atfedilen umrenin de aynı hükme tabi olmasını gerektirir.',
      'Nevevî, el-Mecmû’, VII, 6–10.',
    ],
    maliki: [
      'Umre ömürde bir defa müekked sünnettir; farz değildir.',
      'Mâlikî mezhebinde meşhur görüşe göre umre farz değil kuvvetli bir sünnettir. İmam Mâlik, farzların kat’î delillerle sabit olduğunu, umrenin farziyetine dair ise böyle bir katiyet bulunmadığını vurgular.',
      'Cibrîl hadisi ve İslam’ın beş esası hadisinde umrenin zikredilmemesi ile Medine uygulaması.',
      'Temel ibadetlerin farziyeti zannî kıyaslarla değil sarih ve kat’î nasslarla sabit olur.',
      'Sahnûn, el-Müdevvene, I, 397; Desûkî, Hâşiye, II, 4.',
    ],
    hanbeli: [
      'Ömürde bir defa umre yapmak gücü yeten (özellikle Mekke dışındaki) Müslümanlara farzdır.',
      'Hanbelî mezhebine göre umre tıpkı hac gibi fevrî olarak ömürde bir kez farzdır. İbn Ömer, İbn Abbas ve Hz. Ömer’den nakledilen fetvalar bu görüşü destekler.',
      'Cibrîl hadisinin İbn Huzeyme ve Dârekutnî rivayetinde “haccetmen ve umre yapman” ilavesi ile Hz. Âişe’nin “hac ve umre” hadisi.',
      'Câbir’in “farz değildir” rivayetinin senedi zayıf görüldüğünden sahih hadisler ve sahâbe fetvalarıyla amel edilir.',
      'İbn Kudâme, el-Muğnî, V, 13–17.',
    ],
    contemporaryNote:
      'Hacca gidenlerin çoğu Temettu’ veya Kırân haccı yaptığından umre ibadetini de ifa etmiş olur; ayrıca Şâfiî ve Hanbelî görüşüne riayet ederek ömürde en az bir kez umre yapmak ihtilaftan çıkış bakımından tavsiye edilir.',
    kaideIds: ['kaide-2', 'kaide-17', 'kaide-36'],
  }),
];
