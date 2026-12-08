import type { ScholarlyGlossaryEntry } from './scholarlyTerms';

/**
 * 51 additional foundational fiqh & usul terms completing SCHOLARLY_GLOSSARY
 * to exactly 150 authentic entries across Usûl, İbadet, Muamelat, Eşya, Aile, Miras,
 * Yargı and Kamu Hukuku.
 */
export const SCHOLARLY_GLOSSARY_EK: ScholarlyGlossaryEntry[] = [
  // A. Usûl-i Fıkıh, Lafız Delâletleri & İstinbat (18)
  {
    id: 'amm-hass',
    term: 'Âmm ve Hâss',
    arabic: 'العام والخاص',
    root: 'a-m-m / h-s-s',
    domain: 'Usûl',
    definition:
      'Âmm, tek bir vaz’ ile kapsamına giren bütün fertleri sınırlama olmaksızın içine alan genel lafız; hâss ise belirli bir şahsı, türü veya sınırı gösteren özel lafızdır.',
    nuance:
      'Hanefîler tahsise uğramamış âmm lafzın bütün fertlerine delâletini kat’î kabul ederken, Cumhur (Şâfiî, Mâlikî, Hanbelî) bunu zannî sayar.',
    aliases: ['amm', 'hass'],
    strictBoundary: true,
  },
  {
    id: 'mucmel-mubeyyen',
    term: 'Mücmel ve Mübeyyen',
    arabic: 'المجمل والمبين',
    root: 'c-m-l / b-y-n',
    domain: 'Usûl',
    definition:
      'Mücmel, kastedilen şer’î anlamı kendi lafzından doğrudan anlaşılamayıp Şâri’in (genellikle Sünnet’in) açıklamasına muhtaç olan kapalı ifade; mübeyyen ise bu açıklamayla maksadı netleşen metindir.',
    nuance:
      'Kur’an’daki namaz, zekât ve hac emirleri mücmel olup uygulama biçimleri Hz. Peygamber’in (s.a.v.) Sünnet’iyle mübeyyen hâle gelmiştir.',
    aliases: ['mücmel', 'mucmel', 'mübeyyen', 'mubeyyen'],
  },
  {
    id: 'muhkem-mutesabih',
    term: 'Muhkem ve Müteşâbih',
    arabic: 'المحكم والمتشابه',
    root: 'h-k-m / ş-b-h',
    domain: 'Usûl',
    definition:
      'Muhkem, anlamı son derece açık olup te’vil, tahsis ve neshe ihtimali bulunmayan kesin nass; müteşâbih ise lafzından kastedilen hakikî mânası insan idrakine kapalı kalan veya muhkem ışığında yorumlanan ifadedir.',
    nuance:
      'Fıkhî hükümlerin temeli daima muhkem nasslara dayanır; müteşâbih ifadeler tek başına bağlayıcı hüküm kaynağı yapılmaz.',
    aliases: ['muhkem', 'müteşabih', 'mutesabih'],
  },
  {
    id: 'zahir-mufesser',
    term: 'Zâhir ve Müfesser',
    arabic: 'الظاهر والمفسر',
    root: 'z-h-r / f-s-r',
    domain: 'Usûl',
    definition:
      'Zâhir, haricî bir karineye gerek kalmaksızın ilk bakışta mânası anlaşılan fakat te’vil ve tahsise açık lafız; müfesser ise Şâri’in açıklamasıyla te’vil ihtimali kalmayacak ölçüde açıklığa kavuşmuş nass mertebesidir.',
    nuance:
      'Hanefî usûlünde açıklık mertebeleri zayıftan güçlüye doğru Zâhir → Nass → Müfesser → Muhkem şeklinde sıralanır.',
    aliases: ['müfesser', 'mufesser', 'zahir lafız'],
  },
  {
    id: 'ibaretun-nass',
    term: 'İbâretü’n-Nass',
    arabic: 'عبارة النص',
    root: 'a-b-r',
    domain: 'Usûl',
    definition:
      'Bir şer’î metnin doğrudan doğruya sevk ediliş (söyleniş) maksadını ifade eden en açık ve en güçlü delâlet biçimi.',
    nuance:
      'Hanefî usûlünde ibâretü’n-nass, teâruz hâlinde işâret, delâlet ve iktizâ türlerinin tamamına takdim edilir.',
    aliases: ["ibaretü'n-nass", "ibaretu'n-nass", 'ibaretün-nass'],
  },
  {
    id: 'isaretun-nass',
    term: 'İşâretü’n-Nass',
    arabic: 'إشارة النص',
    root: 'ş-v-r',
    domain: 'Usûl',
    definition:
      'Nassın doğrudan sevk ediliş amacı olmamakla birlikte, lafzın mantıkî gereği olarak zorunlu biçimde ortaya çıkan zımnî hüküm delâleti.',
    nuance:
      'Örneğin Bakara 2/233’te çocuğun babaya nispet edilmesinden nesebin babadan sabit olduğu işâretü’n-nass yoluyla çıkarılır.',
    aliases: ["işaretü'n-nass", "isaretu'n-nass", 'işaretün-nass'],
  },
  {
    id: 'iktizaun-nass',
    term: 'İktizâü’n-Nass',
    arabic: 'اقتضاء النص',
    root: 'k-d-y',
    domain: 'Usûl',
    definition:
      'Bir şer’î metnin dil, akıl veya şeriat bakımından doğru ve anlamlı olabilmesi için lafızda açıkça geçmeyen gizli bir unsurun zorunlu olarak takdir edilmesi.',
    nuance:
      'Örneğin "Ümmetimden hata ve unutma kaldırıldı" hadisinde kaldırılanın fiilin kendisi değil "günahı/uhrevî sorumluluğu" olduğu iktizâü’n-nass ile anlaşılır.',
    aliases: ["iktizaü'n-nass", "iktizau'n-nass", 'iktiza-yı nass'],
  },
  {
    id: 'mefhum-i-muvafakat',
    term: 'Mefhûm-ı Muvâfakat',
    arabic: 'مفهوم الموافقة',
    root: 'v-f-k',
    domain: 'Usûl',
    definition:
      'Nassda zikredilmeyen bir meselenin, hükmün illetini nassda zikredilen olayla aynı veya daha güçlü derecede taşıması sebebiyle aynı hükme bağlanması (evleviyet delâleti).',
    nuance:
      'Anne-babaya "öf" demeyi yasaklayan âyetten onları incitmenin ve dövmenin evleviyetle haram olduğunun anlaşılması en meşhur örneğidir; Hanefîler buna "delâletü’n-nass" der.',
    aliases: ['mefhum-ı muvafakat', 'mefhum-i muvafakat', 'delaletü’n-nass', "delaletü'n-nass"],
  },
  {
    id: 'ehliyet',
    term: 'Ehliyet (Vücûb ve Edâ)',
    arabic: 'الأهلية: أهلية الوجوب والأداء',
    root: 'e-h-l',
    domain: 'Usûl',
    definition:
      'İnsanın şer’î haklara sahip olabilme (vücûb ehliyeti) ve hukuken geçerli sözlü/fiilî tasarruflarda bulunabilme (edâ ehliyeti) yeterliliği.',
    nuance:
      'Vücûb ehliyeti anne karnındaki cenînden itibaren başlar; tam edâ ehliyeti ise akıl ve bülûğ ile gerçekleşir.',
    aliases: ['ehliyet', 'vücub ehliyeti', 'eda ehliyeti'],
  },
  {
    id: 'avarizul-ehliyye',
    term: 'Avârızü’l-Ehliyye',
    arabic: 'عوارض الأهلية',
    root: 'a-r-d',
    domain: 'Usûl',
    definition:
      'Akıl hastalığı, bunama, uyku, baygınlık gibi irade dışı (semâvî) yahut sarhoşluk, sefeh, hata ve ikrah gibi kazanılmış (müktesep) sebeplerle kişinin edâ ehliyetini daraltan veya ortadan kaldıran hâller.',
    aliases: ["avarizü'l-ehliyye", "avarizu'l-ehliyye", 'ehliyet arızaları'],
  },
  {
    id: 'taklid',
    term: 'Taklîd',
    arabic: 'التقليد',
    root: 'k-l-d',
    domain: 'Usûl',
    definition:
      'İctihad ehliyetine sahip olmayan mükellefin, şer’î delilini bizzat tahkik etmeksizin güvendiği bir müçtehidin veya mezhebin fetvasıyla amel etmesi.',
    nuance:
      'Usûlcülerin çoğunluğu avam için taklidi caiz/gerekli görürken, müçtehidin kendi ictihadını bırakıp başkasını taklit etmesini caiz görmez.',
    aliases: ['taklid', 'taklit'],
  },
  {
    id: 'ittiba',
    term: 'İttibâ’',
    arabic: 'الاتباع',
    root: 't-b-a',
    domain: 'Usûl',
    definition:
      'Bir müçtehidin veya âlimin görüşünü, dayandığı şer’î delili ve gerekçeyi bilip kavrayarak bilinçli biçimde benimsemek.',
    nuance:
      'Delilsiz kör taklit ile müstakil ictihad arasında yer alan ilmî seviye olarak tanımlanır.',
    aliases: ['ittiba'],
    strictBoundary: true,
  },
  {
    id: 'tahric',
    term: 'Tahrîc (Fıkhî Tahrîc)',
    arabic: 'التخريج الفقهي',
    root: 'h-r-c',
    domain: 'Usûl & Metodoloji',
    definition:
      'Mezhep imamının açıkça hüküm bildirmediği yeni bir meseleye, imamın yerleşik usûl kaidelerinden veya benzer meselelerdeki (nezâir) hükümlerinden hareketle çözüm üretme faaliyeti.',
    nuance:
      'Tahrîcü’l-fürû ale’l-usûl literatürü, furû hükümleri ile usûl kuralları arasındaki organik bağı ortaya koyar.',
    aliases: ['tahric', 'tahriç'],
  },
  {
    id: 'tercih',
    term: 'Tercîh (Delil ve Kavil Tercihi)',
    arabic: 'الترجيح',
    root: 'r-c-h',
    domain: 'Usûl & Metodoloji',
    definition:
      'Zâhiren çatışan iki delilden veya mezhep içindeki farklı görüşlerden birini, sahip olduğu sened, delâlet veya maslahat üstünlüğü sebebiyle diğerine öne geçirmek.',
    nuance:
      'Her mezhebin kendi içinde râcih görüşü belirleyen özel tercih ıstılahları (esah, azhar, meşhur, müftâ bih) vardır.',
    aliases: ['tercih', 'racih'],
  },
  {
    id: 'tenkihul-menat',
    term: 'Tenkîhu’l-Menât',
    arabic: 'تنقيح المناط',
    root: 'n-k-h / n-v-t',
    domain: 'Usûl',
    definition:
      'Nassda hükümle birlikte zikredilen birden fazla vasıf arasından hükme tesiri olmayanları ayıklayıp gerçek illeti saf hâliyle ortaya çıkarma yöntemi.',
    nuance:
      'Ramazan orucunu kasten bozan bedevî hadisinde "bedevî olmak" vasfının elenip "kasten iftar" vasfının illet olarak bırakılması klasik örnektir.',
    aliases: ["tenkihu'l-menat", "tenkihü'l-menat", 'tenkihul-menat'],
  },
  {
    id: 'tahricul-menat',
    term: 'Tahrîcü’l-Menât',
    arabic: 'تخريج المناط',
    root: 'h-r-c / n-v-t',
    domain: 'Usûl',
    definition:
      'Nassda hükmün gerekçesi (illeti) açıkça veya işaretle belirtilmediğinde, müçtehidin ictihad ve münasebet tahliliyle o hükmün illetini tespit etmesi.',
    aliases: ["tahricu'l-menat", "tahricü'l-menat", 'tahricul-menat'],
  },
  {
    id: 'amel-i-ehl-i-medine',
    term: 'Amel-i Ehl-i Medîne',
    arabic: 'عمل أهل المدينة',
    root: 'a-m-l',
    domain: 'Usûl',
    definition:
      'Vahyin nâzil olduğu ve Hz. Peygamber’in (s.a.v.) yaşadığı Medine halkının ilk nesiller boyunca kesintisiz sürdürdüğü amelî ve hukukî uygulama birikimi.',
    nuance:
      'Mâlikî mezhebinde özellikle nakle dayalı Medine uygulaması, âhâd habere tercih edilebilen güçlü bir şer’î delil kabul edilir.',
    aliases: ['amel-i ehl-i medine', 'medine ehlinin ameli', 'ehl-i medine'],
  },
  {
    id: 'kavlu-sahabi',
    term: 'Kavl-i Sahâbî (Sahâbî Fetvası)',
    arabic: 'قول الصحابي',
    root: 'k-v-l / s-h-b',
    domain: 'Usûl',
    definition:
      'Hz. Peygamber’i (s.a.v.) mümin olarak görüp sohbetinde bulunmuş bir sahâbînin, hakkında muhalif sahâbî görüşü bilinmeyen bir meselede verdiği fıkhî fetva.',
    nuance:
      'Hanefî, Mâlikî ve Hanbelîler belirli şartlarla hüccet kabul ederken, İmam Şâfiî’nin kavl-i cedîdinde bağlayıcı müstakil delil sayılmaz.',
    aliases: ['kavl-i sahabi', 'sahabe kavli', 'sahabi fetvası'],
  },

  // B. İbâdât & Tahâret (9)
  {
    id: 'teyemmum',
    term: 'Teyemmüm',
    arabic: 'التيمم',
    root: 'y-m-m',
    domain: 'İbadet',
    definition:
      'Su bulunamadığında veya su kullanımının hastalığı artıracağı yahut ciddi zarar vereceği hâllerde, temiz toprak veya toprak cinsinden bir yüzeyle niyet ederek yapılan hükmî temizlik.',
    nuance:
      'Hanefîlerde tek teyemmümle birden fazla farz namaz kılınabilirken, Şâfiî ve Mâlikîlerde her farz namaz için ayrı teyemmüm gerekir.',
    aliases: ['teyemmüm', 'teyemmum'],
  },
  {
    id: 'mesh',
    term: 'Mesh (Mest ve Sargı Üzerine)',
    arabic: 'المسح على الخفين والجبيرة',
    root: 'm-s-h',
    domain: 'İbadet',
    definition:
      'Abdestli olarak giyilen mestler (mukîm için 24 saat, yolcu için 72 saat) veya tıbbî zorunlulukla sarılan yara/sargı üzerine ıslak elle dokunarak ayak yıkama yerine geçen kolaylık.',
    aliases: ['mesh', 'meshetmek', 'cebire'],
    strictBoundary: true,
  },
  {
    id: 'kaza-ibadet',
    term: 'Kazâ ve Edâ',
    arabic: 'القضاء والأداء',
    root: 'k-d-y / e-d-y',
    domain: 'İbadet',
    definition:
      'Edâ, bir ibadetin Şâri’ tarafından belirlenen vakti içinde yerine getirilmesi; kazâ ise vakti çıktıktan sonra geçerli bir özür veya ihmal sebebiyle sonradan telafi edilmesidir.',
    nuance:
      'Dört mezhep kasten terk edilen namaz ve oruçların kazasının gerekli olduğu yönünde ağırlıklı görüşe sahiptir; İbn Hazm kasten terk edilen namazın kazasını kabul etmez.',
    aliases: ['kaza namazı', 'kaza orucu', 'eda'],
    strictBoundary: true,
  },
  {
    id: 'iade-ibadet',
    term: 'İâde (İbadetin Yenilenmesi)',
    arabic: 'الإعادة',
    root: 'a-v-d',
    domain: 'İbadet',
    definition:
      'Vakti içinde edâ edilmiş fakat vâcip eksikliği veya kerâhet gibi bir kusur taşıyan ibadetin, vakti çıkmadan yeniden ve eksiksiz olarak yerine getirilmesi.',
    aliases: ['iade-i salat'],
    strictBoundary: true,
  },
  {
    id: 'itikaf',
    term: 'İ’tikâf',
    arabic: 'الاعتكاف',
    root: 'a-k-f',
    domain: 'İbadet',
    definition:
      'İbadet ve tefekkür niyetiyle belirli bir süre boyunca (özellikle Ramazan’ın son on gününde) bir mescidde kalarak dünyevî meşgalelerden uzaklaşmak.',
    aliases: ["i'tikaf", 'itikaf'],
  },
  {
    id: 'fidye',
    term: 'Fidye',
    arabic: 'الفدية',
    root: 'f-d-y',
    domain: 'İbadet',
    definition:
      'İleri yaşlılık veya iyileşme ümidi olmayan kronik hastalık sebebiyle oruç tutamayanların her gün için bir yoksulu doyurması yahut hac yasaklarının ihlalinde ödenen malî/ibadî bedel.',
    aliases: ['fidye'],
  },
  {
    id: 'ihram',
    term: 'İhrâm',
    arabic: 'الإحرام',
    root: 'h-r-m',
    domain: 'İbadet',
    definition:
      'Hac veya umre yapmaya niyet edip telbiye getirerek, normal zamanda helâl olan dikişli elbise giyme, koku sürünme ve tıraş olma gibi bazı fiilleri geçici olarak kendine haram kılma hâli.',
    aliases: ['ihram'],
  },
  {
    id: 'sadaka-i-fitr',
    term: 'Sadaka-i Fıtr (Fitre)',
    arabic: 'صدقة الفطر',
    root: 'f-t-r',
    domain: 'İbadet',
    definition:
      'Ramazan Bayramı’na ulaşan ve temel ihtiyaçları dışında nisap miktarı (veya bayram günlük nafakasından fazla) mala sahip Müslümanların yoksullara ödemekle yükümlü olduğu şahsî malî ibadet.',
    nuance:
      'Hanefîlerde vâcip olup nakit para ile ödenmesi caizdir; Cumhur farz kabul eder ve temel gıda maddesiyle verilmesini esas alır.',
    aliases: ['sadaka-i fıtr', 'fitre', 'fıtır sadakası'],
  },
  {
    id: 'hades-necis',
    term: 'Hades ve Necâset',
    arabic: 'الحدث والنجاسة',
    root: 'h-d-s / n-c-s',
    domain: 'İbadet',
    definition:
      'Hades, abdestsizlik veya cünüplük gibi ibadete engel olan hükmî kirlilik hâli; necâset (habes) ise kan, idrar gibi bedende, elbisede veya mekânda bulunan maddî pisliktir.',
    aliases: ['hades', 'necaset', 'habes'],
  },

  // C. Muâmelât, Borçlar & Eşya Hukuku (12)
  {
    id: 'icab-kabul',
    term: 'Îcâb ve Kabûl',
    arabic: 'الإيجاب والقبول',
    root: 'v-c-b / k-b-l',
    domain: 'Muamelat',
    definition:
      'Bir sözleşmeyi kurmak üzere taraflardan birinin yaptığı ilk bağlayıcı öneri (îcâb) ile diğer tarafın buna tamamen uygun düşen onay beyanı (kabûl).',
    nuance:
      'Hanefîlerde akit meclisinde ilk söylenen beyan îcâb, ikincisi kabûldür; Şâfiîlerde ise malı temlik edenin sözü îcâb sayılır.',
    aliases: ['icab', 'icab ve kabul', 'siga'],
    strictBoundary: true,
  },
  {
    id: 'sarf',
    term: 'Sarf Akdi',
    arabic: 'عقد الصرف',
    root: 's-r-f',
    domain: 'Muamelat',
    definition:
      'Altın, gümüş veya günümüzde farklı ülke para birimlerinin (döviz) birbiriyle değiştirilmesini konu alan mübadele sözleşmesi.',
    nuance:
      'Ribâ-yı nesîeden kaçınmak için bedellerin akit meclisinde peşin ve karşılıklı kabz (tekâbuz) edilmesi dört mezhebin ittifakıyla şarttır.',
    aliases: ['sarf akdi', 'tekabuz', 'tekabüz'],
  },
  {
    id: 'hibe',
    term: 'Hibe (Bağışlama)',
    arabic: 'الهبة',
    root: 'v-h-b',
    domain: 'Muamelat',
    definition:
      'Bir kimsenin sağlığında malının mülkiyetini hiçbir maddî karşılık beklemeksizin bir başkasına gönüllü olarak devretmesi sözleşmesi.',
    nuance:
      'Cumhura göre hibe ancak malın teslim alınmasıyla (kabz) tamamlanır; Mâlikîlerde ise salt sözleşmeyle bağlayıcılık kazanır.',
    aliases: ['hibe'],
    strictBoundary: true,
  },
  {
    id: 'ariyet',
    term: 'Âriyet (İâre)',
    arabic: 'العارية',
    root: 'a-v-r',
    domain: 'Muamelat',
    definition:
      'Tüketilmeksizin faydalanılabilen bir malın kullanım menfaatini, aynı mal geri alınmak üzere bedelsiz olarak bir başkasına ödünç verme akdi.',
    nuance:
      'Hanefîlerde âriyet emanet hükmündedir ve kusursuz telef hâlinde tazmin gerekmez; Şâfiî ve Hanbelîler ise tazmin sorumluluğu yükler.',
    aliases: ['ariyet', 'iare'],
  },
  {
    id: 'sulh',
    term: 'Sulh',
    arabic: 'الصلح',
    root: 's-l-h',
    domain: 'Muamelat',
    definition:
      'Taraflar arasında doğmuş veya doğması muhtemel bir hukukî uyuşmazlığı, karşılıklı rıza ve uzlaşma yoluyla sona erdiren sözleşme.',
    nuance:
      'Hz. Peygamber’in "Helâli haram, haramı helâl kılmadıkça Müslümanlar arasında sulh caizdir" hadisi uzlaşma hukukunun temelidir.',
    aliases: ['sulh'],
    strictBoundary: true,
  },
  {
    id: 'ibra',
    term: 'İbrâ',
    arabic: 'الإبراء',
    root: 'b-r-e',
    domain: 'Muamelat',
    definition:
      'Alacaklının, borçlunun zimmetinde bulunan bir alacağından veya hakkından tek taraflı iradesiyle tamamen ya da kısmen vazgeçerek borçluyu aklaması.',
    aliases: ['ibra'],
    strictBoundary: true,
  },
  {
    id: 'muzaraa',
    term: 'Müzâraa ve Müsâkât',
    arabic: 'المزارعة والمساقاة',
    root: 'z-r-a / s-k-y',
    domain: 'Muamelat',
    definition:
      'Müzâraa, bir tarafın tarım arazisini diğerinin emeğini koyarak ürünü belirli bir oranda paylaşması; müsâkât ise mevcut bağ ve meyve bahçelerinin sulama-bakım emeği karşılığında mahsulün bölüşülmesidir.',
    aliases: ['müzaraa', 'muzaraa', 'müsakat', 'musakat'],
  },
  {
    id: 'gasp',
    term: 'Gasp (Gasb)',
    arabic: 'الغصب',
    root: 'ğ-s-b',
    domain: 'Eşya Hukuku',
    definition:
      'Başkasına ait malî değeri olan bir eşyayı, sahibinin izni olmaksızın haksız ve zor kullanarak ele geçirmek.',
    nuance:
      'Gâsıb malı aynen iade etmekle ve elinde telef olursa kusuru olmasa dahi tazmin etmekle yükümlüdür.',
    aliases: ['gasp', 'gasb', 'gasıb'],
  },
  {
    id: 'lukata',
    term: 'Lukata (Buluntu Mal)',
    arabic: 'اللقطة',
    root: 'l-k-t',
    domain: 'Eşya Hukuku',
    definition:
      'Sahibi tarafından kaybedilmiş olup koruma niyetiyle bulunan ve belirli bir süre (kıymetli mallarda genellikle bir yıl) ilan edilerek sahibinin aranması gereken mal.',
    aliases: ['lukata'],
  },
  {
    id: 'ihya-i-mevat',
    term: 'İhyâ-i Mevât',
    arabic: 'إحياء الموات',
    root: 'h-y-y / m-v-t',
    domain: 'Eşya Hukuku',
    definition:
      'Sahipsiz ve tarıma/yerleşime elverişsiz ham bir araziyi sulama, sürme veya imar etme yoluyla verimli hâle getirerek mülkiyet veya tasarruf hakkı kazanmak.',
    nuance:
      'Ebû Hanîfe ihyâ yoluyla mülkiyet kazanımı için devlet başkanının iznini şart koşarken, İmâmeyn ve Şâfiî–Hanbelî mezhepleri izinsiz ihyâyı da geçerli sayar.',
    aliases: ['ihya-i mevat', 'mevat arazi'],
  },
  {
    id: 'ihtikar',
    term: 'İhtikâr (Karaborsacılık)',
    arabic: 'الاحتكار',
    root: 'h-k-r',
    domain: 'Muamelat',
    definition:
      'Toplumun ihtiyaç duyduğu temel gıda veya zorunlu tüketim mallarını fiyatların yükselmesini bekleyerek piyasadan çekip stoklamak.',
    nuance:
      'Hanefîlerde tahrîmen mekruh, Cumhurda haramdır; İbn Teymiyye ve Mâlikîler ihtikâr durumunda devletin adil narh (fiyat tespiti) koymasını vâcip görür.',
    aliases: ['ihtikar'],
  },
  {
    id: 'gabin',
    term: 'Gabin (Gabn-i Fâhiş)',
    arabic: 'الغبن الفاحش',
    root: 'ğ-b-n',
    domain: 'Muamelat',
    definition:
      'Karşılıklı bir sözleşmede malın gerçek piyasa değeri ile satış bedeli arasında bilirkişi değerlendirme sınırlarını aşan açık ve aşırı dengesizlik.',
    nuance:
      'Mecelle md. 357’ye göre aldatma (tağrîr) ile birleşen gabn-i fâhiş, zarar gören tarafa akdi feshetme hakkı verir.',
    aliases: ['gabin', 'gabn-i fahiş', 'tağrir'],
  },

  // D. Aile, Miras, Yargılama & Kamu Hukuku (12)
  {
    id: 'ricat',
    term: 'Ric’at (Dönüş Hakkı)',
    arabic: 'الرجعة',
    root: 'r-c-a',
    domain: 'Aile Hukuku',
    definition:
      'Ric’î talâkla boşanan kocanın, kadının iddet süresi dolmadan yeni bir nikâh ve mehire gerek kalmaksızın evlilik birliğine geri dönme hakkı.',
    nuance:
      'Hanefîlerde sözün yanında fiilî yakınlaşma ile de ric’at gerçekleşirken, Şâfiîlerde açık sözlü beyan şarttır.',
    aliases: ["ric'at", 'ricat', "ric'i talak", 'rici talak'],
  },
  {
    id: 'zihar',
    term: 'Zıhâr',
    arabic: 'الظهار',
    root: 'z-h-r',
    domain: 'Aile Hukuku',
    definition:
      'Kocanın eşini kendisine evlenmesi ebediyen haram olan bir yakınına (annesi veya kız kardeşi gibi) benzeterek evlilik ilişkisini askıya alan haram beyanı; keffâret ödenmeden eşler birleşemez.',
    aliases: ['zıhar', 'zihar'],
  },
  {
    id: 'ila',
    term: 'Îlâ',
    arabic: 'الإيلاء',
    root: 'e-l-v',
    domain: 'Aile Hukuku',
    definition:
      'Kocanın eşine dört ay veya daha uzun bir süre yaklaşmamak üzere yemin etmesi; dört ay içinde dönüş yapmazsa Hanefîlere göre kendiliğinden bâin talâk, Cumhura göre hâkim müdahalesi gündeme gelir.',
    aliases: ['îlâ', 'ila yemini'],
    strictBoundary: true,
  },
  {
    id: 'rada',
    term: 'Radâ’ (Süt Hısımlığı)',
    arabic: 'الرضاع',
    root: 'r-d-a',
    domain: 'Aile Hukuku',
    definition:
      'İlk iki yaş içindeki bir bebeğin başka bir kadından süt emmesiyle oluşan ve kan hısımlığı gibi evlenme engeli doğuran şer’î akrabalık bağı.',
    nuance:
      'Hanefî ve Mâlikîlerde az da olsa bir kez süt emmek hürmet doğururken, Şâfiî ve Hanbelîlerde beş ayrı doyurucu emme şarttır.',
    aliases: ["rada'", 'rada', 'süt hısımlığı'],
    strictBoundary: true,
  },
  {
    id: 'vasiyet',
    term: 'Vasiyet',
    arabic: 'الوصية',
    root: 'v-s-y',
    domain: 'Aile & Miras',
    definition:
      'Bir kimsenin ölümünden sonra geçerli olmak üzere terekesinin en fazla üçte biri üzerinde hayır kurumları veya mirasçı olmayan şahıslar lehine yaptığı teberru tasarrufu.',
    nuance:
      'Dört mezhep, diğer mirasçıların onayı olmadıkça vârise vasiyetin ve terekenin üçte birini aşan vasiyetin geçersiz olduğu hususunda ittifak eder.',
    aliases: ['vasiyet'],
  },
  {
    id: 'feraiz',
    term: 'Ferâiz (Miras Hukuku)',
    arabic: 'الفرائض',
    root: 'f-r-d',
    domain: 'Aile & Miras',
    definition:
      'Vefat eden kimsenin borç ve vasiyetleri ödendikten sonra kalan terekesinin, Kur’an ve Sünnet’te belirlenen paylar (sehimler) uyarınca hak sahiplerine dağıtılmasını inceleyen ilim dalı.',
    aliases: ['feraiz', 'tereke'],
  },
  {
    id: 'asabe',
    term: 'Asabe',
    arabic: 'العصبة',
    root: 'a-s-b',
    domain: 'Aile & Miras',
    definition:
      'Miras hukukunda belirli sabit bir kesir payı olmayıp, tek başınayken terekenin tamamını, ashâbü’l-ferâiz ile birlikteyken onların hisselerinden arta kalan kısmı alan (çoğunlukla baba tarafı) yakın akrabalar.',
    aliases: ['asabe'],
  },
  {
    id: 'hacb',
    term: 'Hacb (Mirastan Engelleme)',
    arabic: 'الحجب',
    root: 'h-c-b',
    domain: 'Aile & Miras',
    definition:
      'Miras hukukunda murise daha yakın bir vârisin varlığı sebebiyle daha uzak bir akrabanın mirastan tamamen düşmesi (hacb-ı hırmân) veya payının azalması (hacb-ı noksân).',
    aliases: ['hacb', 'hacp'],
    strictBoundary: true,
  },
  {
    id: 'ikrar',
    term: 'İkrâr',
    arabic: 'الإقرار',
    root: 'k-r-r',
    domain: 'Usûl & Yargı',
    definition:
      'Kişinin kendi aleyhine hukukî sonuç doğuracak şekilde başkasının bir hakkını veya bir borcu açıkça kabul ve beyan etmesi.',
    nuance:
      'Mecelle md. 79: "Kişi ikrarıyla muâheze olunur." İkrâr yalnızca ikrâr edeni bağlar, üçüncü kişilere sirayet etmez.',
    aliases: ['ikrar'],
  },
  {
    id: 'karine',
    term: 'Karîne',
    arabic: 'القرينة',
    root: 'k-r-n',
    domain: 'Usûl & Yargı',
    definition:
      'Bilinen bir olgudan veya açık belirtilerden hareketle bilinmeyen bir hukukî gerçekliğe yahut kasta ulaşmayı sağlayan güçlü emâre.',
    nuance:
      'Mecelle md. 1741’e göre kesin kanaat doğuran "karîne-i kâtıa" yargılamada geçerli ispat sebeplerinden biridir.',
    aliases: ['karine', 'karine-i katıa'],
  },
  {
    id: 'tazir',
    term: 'Ta’zîr',
    arabic: 'التعزير',
    root: 'a-z-r',
    domain: 'Kamu Hukuku',
    definition:
      'Nasslarla belirli bir had veya keffâret cezası tayin edilmemiş suç ve ihlallerde, hâkimin veya kamu otoritesinin suçun ağırlığına ve maslahata göre takdir ettiği ıslah edici yaptırım.',
    aliases: ["ta'zir", 'tazir'],
  },
  {
    id: 'hadd-kisas',
    term: 'Had ve Kısâs',
    arabic: 'الحدود والقصاص',
    root: 'h-d-d / k-s-s',
    domain: 'Kamu Hukuku',
    definition:
      'Had, kamu düzenini koruma gayesiyle miktarı doğrudan Kur’an ve Sünnet tarafından belirlenmiş sabit ceza; kısâs ise kasten işlenen cana veya uzva yönelik saldırılarda mağdurun/velisinin affına açık denklik esasına dayalı yaptırımdır.',
    nuance:
      'Hz. Peygamber’in "Şüphelerle hadleri düşürünüz" ilkesi ceza yargılamasında masumiyet karinesinin temel dayanağıdır.',
    aliases: ['kısas', 'kisas', 'had cezası', 'hadler'],
  },
];
