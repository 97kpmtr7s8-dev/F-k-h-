import type { FiqhMesele } from '../types/fiqh';
import { buildMesele } from './meseleBuilder';

export const MESELELER_MIRAS_200: FiqhMesele[] = [
  buildMesele({
    id: 'ekderiyye-meselesi',
    code: 'MRS-13',
    title: 'Ekderiyye Meselesi (Koca, Anne, Dede ve Öz Kız Kardeşin Mirası)',
    arabicTitle: 'المسألة الأكدرية في الفرائض',
    domain: 'Miras Hukuku',
    summary:
      'Geride koca, anne, dede ve öz (veya baba bir) kız kardeş bırakıldığında dedenin kız kardeşi düşürüp düşürmeyeceği ve cumhurda avl ile özel paylaşımın (27 payda) nasıl yapıldığı.',
    introProse:
      'Ferâiz ilminin en meşhur ve en teknik ihtilaflarından biri Ekderiyye meselesidir. Normal şartlarda dede ile kız kardeş birlikte bulunduğunda kız kardeş asabe olur ve farz pay almaz; ancak bu özel terkip Zeyd b. Sâbit’in (cumhurun) genel dede kurallarını bulandırdığı (keder verdiği) için “Ekderiyye” adını almıştır.',
    quote: [
      'Ekderiyye, Zeyd b. Sâbit’in dede-kardeş sistematiğinde kız kardeşe farz pay takdir edilip ardından dede ile 2:1 paylaştırıldığı yegâne istisnadır.',
      'Serahsî, el-Mebsût, XXIX, 155',
    ],
    texts: [
      [
        'Ayet',
        'Nisâ Sûresi, 4/11–12, 176',
        'Kocaya çocuk yoksa 1/2, anneye kardeşler tekse 1/3 ve öz kız kardeşe 1/2 pay takdir edilir.',
      ],
    ],
    hanefi: [
      'Dede baba hükmündedir; öz kız kardeşi tamamen düşürür (hacb eder) ve özel bir Ekderiyye istisnasına gerek kalmaz.',
      'Hanefî mezhebinde (Ebû Hanîfe’ye göre) dede tıpkı baba gibi tüm kardeşleri mirastan mahrum bırakır. Dolayısıyla koca 1/2 (3/6), anne 1/3 (2/6), dede ise asabe olarak kalan 1/6’yı alır; kız kardeş pay alamaz. (İmâmeyn ise cumhur gibi Ekderiyye paylaşımını benimser.)',
      'Hz. Ebû Bekir’in dedeyi baba hükmünde tutan sahâbe fetvası.',
      'Kurallarda tutarlılık esastır; dede baba yerine geçtiğinde hiçbir karmaşık istisnaya ve avle gerek kalmaz.',
      'Merğînânî, el-Hidâye, IV, 232; Secâvendî, es-Sirâciyye, s. 38.',
    ],
    safii: [
      'Önce herkese farz payı verilir (koca 3, anne 2, dede 1, kız kardeş 3 = 9 avl); sonra dede ve kız kardeşin payı (4) toplanıp 2:1 bölüşülür (payda 27: koca 9, anne 6, dede 8, kız kardeş 4).',
      'Şâfiî mezhebi Zeyd b. Sâbit’in çözümünü benimser: Dede 1/6’dan aşağı düşemez ve kız kardeş de düşürülemez. Bu yüzden 6 paydası 9’a avl edilir, sonra dede (1) + kız kardeş (3) = 4 hisse aralarında erkeğe iki pay prensibiyle bölünüp payda 27’ye genişletilir.',
      'Zeyd b. Sâbit’in Ekderiyye meselesindeki meşhur içtihadı.',
      'Kız kardeşi tamamen mahrum etmek veya dedeyi 1/6’nın altına indirmek yerine iki hak arasında özel bir denge kurulmuştur.',
      'Nevevî, Ravzatü’t-Tâlibîn, VI, 49–51.',
    ],
    maliki: [
      'Şâfiîler gibi Zeyd b. Sâbit çözümü uygulanır: Tereke 27 paya bölünür (koca 9, anne 6, dede 8, öz kız kardeş 4).',
      'Mâlikî mezhebinde de Ekderiyye meselesinde koca, anne, dede ve tek öz (veya baba bir) kız kardeş toplandığında 27 paydalı özel çözüm tatbik edilir.',
      'İmam Mâlik’in Zeyd b. Sâbit’in ferâiz doktrinini esas alması.',
      'Kız kardeşin Kur’ân’da sabit olan 1/2 payı ve dedenin asgarî 1/6 hakkı birlikte gözetilir.',
      'Desûkî, Hâşiye, IV, 469; İbn Rüşd, Bidâyetü’l-Müctehid, II, 349.',
    ],
    hanbeli: [
      'Zeyd b. Sâbit’in 27 paydalı Ekderiyye çözümü uygulanır (koca 9/27, anne 6/27, dede 8/27, kız kardeş 4/27).',
      'Hanbelî mezhebi de dede ile kardeşlerin birlikte mirasçılığında Zeyd b. Sâbit’i takip ettiği için Ekderiyye’de 9’a avl sonrası dede ile kız kardeşin paylarını birleştirip 2:1 oranıyla (27 üzerinden) paylaştırır.',
      'Zeyd b. Sâbit’in ferâizdeki otoritesi (“Ümmetimin ferâizi en iyi bileni Zeyd’dir” hadisi).',
      'Bu çözüm sayesinde ne dede 1/6’nın altına düşer ne de öz kız kardeş mirastan tamamen dışlanır.',
      'İbn Kudâme, el-Muğnî, IX, 76–79.',
    ],
    contemporaryNote:
      'İslam miras hukuku hesaplama motorlarında Ekderiyye, dede–kardeş ilişkisinde Ebû Hanîfe (6 payda) ile cumhur + İmâmeyn (27 payda) arasındaki farkı doğrulamak için temel test vakası olarak kullanılır.',
    kaideIds: ['kaide-2', 'kaide-4', 'kaide-36'],
  }),

  buildMesele({
    id: 'mirasta-ninelerin-cedde-sayisi-ve-payi',
    code: 'MRS-14',
    title: 'Mirasta Ninelerin (Cedde) Sayısı, Derecesi ve Paylaşımı',
    arabicTitle: 'ميراث الجدات وعدد الجدات الوارثات',
    domain: 'Miras Hukuku',
    summary:
      'Annenin bulunmadığı hâllerde terekenin altıda birini (1/6) alan ninelerin kaç yönden mirasçı olabileceği ve baba hayattayken babaannenin mirastan düşüp düşmeyeceği.',
    introProse:
      'Kur’ân-ı Kerîm’de ninenin payı doğrudan zikredilmemekle birlikte, Hz. Peygamber’in (s.a.v.) ve Hz. Ebû Bekir ile Hz. Ömer’in uygulamasıyla nineye (veya aynı derecedeki ninelere ortaklaşa) 1/6 pay verildiği icma ile sabittir. İhtilaf, özellikle baba hayattayken babaannenin mirasçı olup olmayacağı ve yüksek derecedeki hangi ninelerin miras alacağı noktasındadır.',
    quote: [
      'Hz. Peygamber, anne bulunmadığında nineye terekenin altıda birini (1/6) takdir etmiştir.',
      'Ebû Dâvûd, Ferâiz, 5; Tirmizî, Ferâiz, 10',
    ],
    texts: [
      [
        'Hadis',
        'Ebû Dâvûd, Ferâiz, 5; İbn Mâce, Ferâiz, 4',
        'Muğîre b. Şu’be ve Muhammed b. Mesleme’nin şahitliğiyle Hz. Ebû Bekir nineye 1/6 vermiştir.',
      ],
    ],
    hanefi: [
      'Aralarında fasit dede (anne tarafından dede) bulunmayan her derecedeki sahih nine 1/6’ya ortaktır; ancak baba, babaanneyi (kendi annesini) mirastan düşürür.',
      'Hanefî mezhebine göre ister anne ister baba yönünden olsun, araya ana-babası kadın üzerinden bağlanan dede girmediği sürece tüm sahih nineler (yakın olan uzağı düşürmek şartıyla) 1/6’yı paylaşır. Anne bütün nineleri, baba ise yalnız kendi yönündeki nineleri düşürür.',
      '“Murise bir kimse aracılığıyla bağlanan kişi, o aracı hayattayken miras alamaz” (men edlâ bi-şahs) kaidesi.',
      'Babaanne murise baba vasıtasıyla bağlandığı için baba varken pay alamaz; anneanne ise anne vasıtasıyla bağlandığından babayla düşmez.',
      'Secâvendî, es-Sirâciyye, s. 24; Merğînânî, el-Hidâye, IV, 229.',
    ],
    safii: [
      'Aralarında fasit dede olmayan her yöndeki sahih nineler mirasçıdır; baba kendi annesini (babaanneyi) mirastan düşürür.',
      'Şâfiî mezhebi de Hanefîler gibi sahih ninelerin tamamını mirasçı sayar ve yakın derecedeki anneanne veya babaannenin uzak derecedeki tüm nineleri düşürdüğünü kabul eder. Baba hayattayken babaanne miras alamaz.',
      'Vasıta (aracı) kuralı ve yakın akrabanın uzağı hacb etmesi prensibi.',
      'Anneannelerle babaanneler arasında adil bir eşitlik sağlanır, ancak arada bulunan asıl mirasçı önceliklidir.',
      'Nevevî, Ravzatü’t-Tâlibîn, VI, 25–28.',
    ],
    maliki: [
      'Yalnız iki yönden (annenin annesi ve babanın annesi ile bunların anne silsilesi) nineler mirasçı olur; baba babaanneyi düşürür; yakın anneanne uzak babaanneyi düşürür.',
      'Mâlikî mezhebine göre babanın babasının annesi (dedenin annesi) gibi üçüncü yön nineler mirasçı olamaz; yalnız anneanne ve babaanne silsilesi 1/6’yı paylaşır. Yakın olan anneanne uzak babaanneyi düşürür, fakat yakın babaanne uzak anneanneyi düşürmez.',
      'İmam Mâlik’in el-Muvatta’daki Medine ferâiz uygulaması nakli.',
      'Anne yönünün asıl “ümmühet” (analık) bağı daha güçlü görülmüştür.',
      'Desûkî, Hâşiye, IV, 463.',
    ],
    hanbeli: [
      'Üç yönden nineler (anneanne, babaanne, dedenin annesi ve anne silsileleri) mirasçıdır; baba hayattayken dahi babaanne 1/6 payını alır (düşmez)!',
      'Hanbelî mezhebi diğer üç mezhepten dikkat çekici biçimde ayrılır: Baba kendi annesini (babaanneyi) mirastan düşürmez; babaanne tıpkı anneanne gibi 1/6 alır (ancak anne tüm nineleri düşürür).',
      'İbn Mes’ûd ve Hz. Ömer’den nakledilen “Hz. Peygamber baba hayattayken babaanneye 1/6 verdi” (Tirmizî, Ferâiz, 10) rivayeti.',
      'Babaanne, babanın değil “annenin” (ümmün) yerine kaim olduğu için babanın varlığı onu düşürmez.',
      'İbn Kudâme, el-Muğnî, IX, 55–61.',
    ],
    contemporaryNote:
      'Ölen kişinin annesi vefat etmiş, babası ve babaannesi hayattaysa babaannenin pay alıp almayacağı meselesi, ferâizde Hanbelî mezhebi ile diğer üç mezhep arasındaki en özgün farklardan biridir.',
    kaideIds: ['kaide-4', 'kaide-36', 'kaide-19'],
  }),

  buildMesele({
    id: 'ayni-kazada-olenlerin-mirasciligi',
    code: 'MRS-15',
    title: 'Aynı Kazada (Deprem, Yangın, Boğulma) Ölen Akrabaların Mirasçılığı',
    arabicTitle: 'ميراث الغرقى والهدمى والحرقى (مجهولو تاريخ الموت)',
    domain: 'Miras Hukuku',
    summary:
      'Deprem, trafik kazası, yangın veya boğulma gibi aynı felakette hayatını kaybeden ve hangisinin önce öldüğü tespit edilemeyen yakın akrabaların birbirine mirasçı olup olamayacağı.',
    introProse:
      'Mirasçılığın temel şartlarından biri, mirasçının murisin vefat anında kesin olarak hayatta bulunmasıdır. Aynı kazada ölen eşler veya anne-baba ile çocuklardan hangisinin daha önce vefat ettiği tıbben saptanamıyorsa, aralarında miras cereyan edip etmeyeceği konusunda cumhur ile Hanbelî mezhebi iki ayrı yöntem geliştirmiştir.',
    quote: [
      'Mirasçının muristen sonra hayatta kaldığı kesinleşmedikçe şüphe ile miras hakkı sabit olmaz.',
      'Merğînânî, el-Hidâye, IV, 238',
    ],
    texts: [
      [
        'İcmâ / Eser',
        'İbn Ebî Şeybe, el-Musannef, XI, 355',
        'Amvâs vebasında ve Yemâme ile Sıffîn savaşlarında aynı anda ölen akrabalar hakkında Hz. Ebû Bekir, Hz. Ömer ve Zeyd b. Sâbit birbirlerine mirasçı olmadıklarına hükmetmişlerdir.',
      ],
    ],
    hanefi: [
      'Aynı anda ölmüş sayılırlar; birbirlerine mirasçı olamazlar; her birinin malı kendi hayatta kalan mirasçılarına intikal eder.',
      'Hanefî mezhebine göre kimin önce öldüğü kesin delille ispatlanamadıkça hiçbiri diğerinden pay alamaz. Her birinin terekesi doğrudan hayatta olan kendi mirasçıları arasında paylaştırılır.',
      '“Şek ile yakîn zâil olmaz” (Mecelle md. 4) ve sahâbenin Amvâs vebasındaki uygulaması.',
      'Mirasçılığın şartı olan “sonra hayatta kalma” hususunda şüphe vardır; şüphe üzerine mülkiyet devri yapılamaz.',
      'Secâvendî, es-Sirâciyye, s. 62; İbn Âbidîn, Reddü’l-Muhtâr, VI, 796.',
    ],
    safii: [
      'Birbirlerine mirasçı olamazlar; her birinin malı yalnız kendi hayatta olan mirasçılarına kalır.',
      'Şâfiî mezhebi de Hanefîlerle aynı görüştedir: Hangisinin sonra öldüğü bilinmiyorsa hiçbiri diğerine varis olamaz; ölenlerden birinin malı öbürünün mirasçılarına aktarılmaz.',
      'Ölüm sırasının meçhul olması ve mirasçılık şartının sabit olmaması.',
      'İki tarafın da diğerinden sonra yaşadığı ispatlanamadığı için eşitlik ve istishâb gereği karşılıklı miras düşer.',
      'Nevevî, Ravzatü’t-Tâlibîn, VI, 100.',
    ],
    maliki: [
      'Birbirlerine mirasçı olamazlar; her birinin terekesi müstakilen hayatta kalan kendi mirasçılarına verilir.',
      'Mâlikî mezhebine göre aynı afet veya kazada ölen ve ölüm sırası belirlenemeyen kimseler birbirine miras bırakmaz; yalnız kesin olarak hayatta olduğu bilinen yakınları terekeyi alır.',
      'Hz. Ömer ve Zeyd b. Sâbit’in fetvaları ile şüphe ile hak sabit olmayacağı ilkesi.',
      'Bu kural tereke tasfiyesinde karmaşık döngüsel hesapları önler ve en adil sonucu verir.',
      'Desûkî, Hâşiye, IV, 487.',
    ],
    hanbeli: [
      'Eğer ölümlerin aynı anda değil peş peşe olduğu biliniyor ama sırası meçhulse, Hz. Ali ve İbn Mes’ûd metoduna göre her biri diğerinin yalnız “aslî (eski) malından” miras alır.',
      'Hanbelî mezhebi ilginç bir ayrım yapar: Gerçekten aynı salisede öldülerse miras yoktur. Ancak peş peşe öldükleri bilinip hangisinin önce olduğu meçhulse, her biri diğerinin ölmeden önceki aslî malından (diğerinden yeni miras gelecek kısımdan değil) pay alır ve bu pay kendi mirasçılarına geçer.',
      'Hz. Ali, İbn Mes’ûd ve Şüreyh’in “telîd (eski mal) paylaşımı, tarîf (yeni gelen mal) hariç” içtihadı.',
      'Böylece her iki tarafın da diğerinin mirasında muhtemel hakkı gözetilir, aynı zamanda sonsuz döngü (devir) önlenir.',
      'İbn Kudâme, el-Muğnî, IX, 152–157.',
    ],
    contemporaryNote:
      'Modern Türk Medenî Kanunu (TMK md. 29/2: “birlikte ölüm karinesi”) ve çağdaş İslam ülkelerinin miras kanunları, deprem ve trafik kazası gibi toplu ölümlerde cumhurun “birbirine mirasçı olamama” kuralını benimsemiştir.',
    kaideIds: ['kaide-4', 'kaide-5', 'kaide-19'],
  }),

  buildMesele({
    id: 'hunsa-i-muskilin-miras-payi',
    code: 'MRS-16',
    title: 'Hünsâ-i Müşkilin (Cinsiyeti Belirsiz Kişinin) Miras Payı',
    arabicTitle: 'ميراث الخنثى المشكل',
    domain: 'Miras Hukuku',
    summary:
      'Biyolojik cinsiyeti kesin olarak belirlenemeyen (interseks / hünsâ-i müşkil) mirasçının tereke paylaşımında erkek mi, kadın mı yoksa iki ihtimalin ortalaması üzerinden mi pay alacağı.',
    introProse:
      'Klasik ferâiz hukuku, nadir biyolojik durumları dahi büyük bir titizlikle ele almıştır. Tıbbî belirtilerle cinsiyeti netleşen (hünsâ-i gayr-i müşkil) kişi kesinleşen cinsiyetine göre pay alır; ancak belirsizliğin sürdüğü (hünsâ-i müşkil) vakalarda dört mezhep üç farklı adalet formülü geliştirmiştir.',
    quote: [
      'Hünsâ-i müşkile hem erkek hem kadın ihtimali hesaplanır; ihtiyat (en az pay) veya iki ihtimalin yarısı esas alınır.',
      'İbn Kudâme, el-Muğnî, IX, 128',
    ],
    texts: [
      [
        'İcmâ / Eser',
        'Dârimî, Ferâiz, 38',
        'Hz. Ali (r.a.) ve sahâbe fakihleri, cinsiyet belirtileri (idrar yolu, bulûğ emareleri) netleşmeyen kimsenin miras payı hususunda ihtiyat ve ortalamaya dayalı içtihatlar geliştirmiştir.',
      ],
    ],
    hanefi: [
      'Hünsâ-i müşkile, erkek veya kadın sayılması ihtimallerinden hangisi daha az pay veriyorsa o (ezarr / en düşük pay) verilir.',
      'Hanefî mezhebinde (Ebû Hanîfe’ye göre) şüphe ile fazla hak sabit olmayacağından, hünsâ hem erkek hem kadın farz edilerek iki ayrı hesap yapılır ve kendisine iki ihtimalden daha az olanı (yakînen sabit payı) verilir; kalan kısım diğer mirasçılara dağıtılır.',
      '“Yakîn şek ile zâil olmaz” kaidesi: Fazla pay şüpheli olduğundan diğer mirasçıların kesin hakkından alınamaz.',
      'İmâm Ebû Yûsuf ve İmâm Muhammed’den ise iki ihtimalin yarısını verme yönünde farklı nakiller de vardır.',
      'Secâvendî, es-Sirâciyye, s. 54; İbn Âbidîn, Reddü’l-Muhtâr, VI, 792.',
    ],
    safii: [
      'Hem hünsâya hem diğer mirasçılara iki ihtimalden kesin olan en az pay verilir; aradaki fark durum netleşene veya sulh yapılana kadar bekletilir (mevkûf).',
      'Şâfiî mezhebine göre kimsenin hakkı zayi edilmez: Her mirasçıya iki ihtimalde de garanti olan en düşük pay peşin ödenir, ihtilaflı fark ise hünsânın cinsiyeti açığa çıkıncaya veya mirasçılar aralarında rıza ile sulh yapıncaya kadar emanette tutulur.',
      'Mülkiyetin kesinlik kazanıncaya dek askıda korunması (ihtiyat) ilkesi.',
      'Bu yöntem, ne hünsâya ne de diğer mirasçılara haksız yere fazla veya eksik pay verilmesini önler.',
      'Nevevî, Ravzatü’t-Tâlibîn, VI, 84–91.',
    ],
    maliki: [
      'Erkek sayılması hâlindeki payı ile kadın sayılması hâlindeki payının tam ortalaması (yarısı) verilir.',
      'Mâlikî mezhebine göre iki ihtimal eşdeğer olduğundan hünsâ-i müşkilin erkek payı ile kadın payı toplanıp ikiye bölünür; böylece tereke bekletilmeden ve kimse mağdur edilmeden kesin paylaşım yapılır.',
      'İbn Abbas ve Şa’bî’nin “iki ihtimalin yarısı” (nısfü’n-nasîbeyn) içtihadı ve hakkaniyet ilkesi.',
      'Terekenin yıllarca dondurulması mirasçılara zarar verir; ortalama yöntem adil bir denge sağlar.',
      'Desûkî, Hâşiye, IV, 484.',
    ],
    hanbeli: [
      'Durumunun netleşmesi umuluyorsa (bulûğ öncesi) Şâfiîler gibi fark bekletilir; netleşme ümidi kalmadıysa Mâlikîler gibi iki payın ortalaması verilir.',
      'Hanbelî mezhebi Şâfiî ve Mâlikî yaklaşımlarını sentezler: Çocuk henüz küçükse bulûğ dönemine kadar fark emanette tutulur; bulûğdan sonra da belirsizlik devam ederse erkek ve kadın paylarının tam ortalamasıyla tereke tasfiye edilir.',
      'Sahâbe içtihatlarının cem’ edilmesi ve tereke tasfiyesinde zararın giderilmesi.',
      'Hem tıbbî/biyolojik netleşme imkânına zaman tanır hem de kalıcı belirsizlikte adil çözüm üretir.',
      'İbn Kudâme, el-Muğnî, IX, 127–135.',
    ],
    contemporaryNote:
      'Modern genetik (kromozom analizi) ve endokrinoloji sayesinde geçmişte “hünsâ-i müşkil” sayılan vakaların neredeyse tamamında biyolojik cinsiyet kesin olarak tespit edilebilmekte, böylece kişi gerçek cinsiyetine göre tam miras payını alabilmektedir.',
    kaideIds: ['kaide-4', 'kaide-19', 'kaide-20'],
  }),

  buildMesele({
    id: 'evlilik-disi-cocugun-mirasciligi',
    code: 'MRS-17',
    title: 'Evlilik Dışı Doğan Çocuğun (Veled-i Zinâ) Mirasçılık Durumu',
    arabicTitle: 'ميراث ولد الزنا ومن يرثه',
    domain: 'Miras Hukuku',
    summary:
      'Geçerli bir nikâh bağı dışında dünyaya gelen çocuğun annesi ve anne tarafı akrabalarıyla mirasçılığı ile biyolojik babasından miras veya vasiyet yoluyla hak alıp alamayacağı.',
    introProse:
      'İslam hukukunda çocuğun kendi kusuru bulunmadığından evlilik dışı doğan çocuğun hiçbir dinî veya insanî eksikliği yoktur. Ancak mirasçılık hukuken meşru nesep bağına dayandığından, dört mezhep bu çocuğun anne tarafıyla tam mirasçı olacağında ittifak etmiş; biyolojik baba yönü ile çocuğun ölümü hâlinde malının kime kalacağı hususunda ayrıntılı hükümler geliştirmiştir.',
    quote: [
      'Çocuk, annesi ve anne tarafı akrabalarıyla karşılıklı mirasçıdır; hiç kimse başkasının günah yükünü taşımaz.',
      'Kâsânî, Bedâyiu’s-Sanâyi’, IV, 189; En’âm Sûresi, 6/164',
    ],
    texts: [
      [
        'Hadis',
        'Buhârî, Ferâiz, 18; Ebû Dâvûd, Ferâiz, 10',
        '“Çocuk (nikâhlı) yatağa aittir...” ve “Liân (veya zina) çocuğunun mirası annesine ve annesinin akrabalarına aittir.”',
      ],
    ],
    hanefi: [
      'Anne ve anne tarafı akrabalarıyla karşılıklı mirasçıdır; biyolojik babaya mirasçı olamaz (ancak baba ona terekenin 1/3’üne kadar vasiyet yapabilir).',
      'Hanefî mezhebine göre çocuğun nesebi anneden sabit olduğu için annesine, anne bir kardeşlerine ve anne tarafına tam mirasçı olur; kendisi ölürse mirası kendi eşi, çocukları, annesi ve anne tarafı akrabalarına (zevi’l-erhâm dâhil) gider.',
      'Hz. Peygamber’in liân çocuğunun mirasını annesine ve anne tarafına tahsis eden hadisi.',
      'Mirasçılık meşru nikâh neseplerine bağlıdır; ancak biyolojik baba çocuğun mağdur olmaması için hayatta hibe veya 1/3 oranında vasiyet yapabilir.',
      'Secâvendî, es-Sirâciyye, s. 60; İbn Âbidîn, Reddü’l-Muhtâr, VI, 795.',
    ],
    safii: [
      'Anne ve anne tarafıyla karşılıklı mirasçıdır; biyolojik babadan miras alamaz; çocuk ölürse artan pay beytülmâle kalır (veya zevî’l-erhâma).',
      'Şâfiî mezhebine göre evlilik dışı çocuk yalnız annesiyle ve anne bir kardeşleriyle miras bağı kurar; biyolojik baba ile hukukî nesep ve miras ilişkisi doğmaz.',
      '“Çocuk yatağa (meşru nikâha) aittir” hadisinin zahiri.',
      'Nesep bağının meşru evliliğe hasredilmesi aile kurumunu korur; annelik ise doğumla kesin olarak sabittir.',
      'Nevevî, Ravzatü’t-Tâlibîn, VI, 102.',
    ],
    maliki: [
      'Anne ve anne yönündeki akrabalarıyla karşılıklı mirasçıdır; biyolojik babayla mirasçılık yoktur.',
      'Mâlikî mezhebi de cumhurla aynı esası benimser: Evlilik dışı doğan çocuk annesinin tam mirasçısıdır ve annesi de onun mirasçısıdır; biyolojik baba ile ise hukukî miras bağı kurulmaz.',
      'İmam Mâlik’in el-Muvatta’daki liân ve nesep rivayetleri.',
      'Doğum biyolojik ve hukukî olarak anneye kesin biçimde nispet edilir.',
      'Desûkî, Hâşiye, IV, 488.',
    ],
    hanbeli: [
      'Anne ve anne tarafıyla karşılıklı mirasçıdır; çocuğun mirasında annenin asabesi de (anne ölünce) hak sahibi olur; biyolojik baba (meşhur görüşte) mirasçı olamaz.',
      'Hanbelî mezhebine göre çocuğun mirası annesine ve annesinin asabesine (dayısı, anne dedesi vb.) geçer. Biyolojik babanın çocukla mirasçılığı meşhur görüşte yoktur; ancak İbn Teymiyye kadının başka biriyle evli olmaması hâlinde biyolojik babanın çocuğu sahiplenip (istilhâk) nesebine alabileceğine dair erken dönem içtihadını (Urve, İshak b. Râheveyh) desteklemiştir.',
      'Ebû Dâvûd’daki liân çocuğunun mirası hadisi ve İbn Teymiyye’nin çocuğun maslahatını gözeten nesep yorumu.',
      'Çocuğun sahipsiz kalmaması için annenin ailesi miras ve bakım güvencesi üstlenir.',
      'İbn Kudâme, el-Muğnî, IX, 160–163.',
    ],
    contemporaryNote:
      'Biyolojik baba, evlilik dışı dünyaya gelen çocuğun mağduriyetini gidermek amacıyla hayattayken nafakasını sağlayabilir, hibe yapabilir ve dört mezhebin ittifakıyla yabancı hükmünde sayıldığı için terekesinin üçte birine (1/3) kadar ona vasiyet bırakabilir.',
    kaideIds: ['kaide-19', 'kaide-20', 'kaide-58'],
  }),

  buildMesele({
    id: 'teharuc-miras-payindan-bedelle-cekilme',
    code: 'MRS-18',
    title: 'Tehârüc (Mirasçının Belirli Bir Bedel Karşılığında Miras Payından Çekilmesi)',
    arabicTitle: 'أحكام التخارج في التركة',
    domain: 'Miras Hukuku',
    summary:
      'Mirasçılardan birinin tereke paylaşımı sırasında diğer mirasçılarla anlaşarak belirli bir nakit veya mal karşılığında kendi miras hissesinden çekilmesinin (tehârüc) şartları ve ribâ/garar sınırları.',
    introProse:
      'Büyük aile işletmelerinin, tarım arazilerinin veya ortak konutların bölünerek değer kaybetmesini önlemek için mirasçılardan biri (veya birkaçı) diğerlerinden belirli bir bedel alarak tereke ortaklığından çıkabilir (tehârüc). Bu sulh işleminin sahih olabilmesi için terekedeki nakit ve altın varlıklarında ribâ (sarf) şartlarının nasıl gözetileceği mezheplerde titizlikle düzenlenmiştir.',
    quote: [
      'Hz. Osman’ın huzurunda Abdurrahman b. Avf’ın hanımı, miras hissesi karşılığında 83.000 dirhem alarak tehârüc yapmıştır.',
      'Beyhakî, es-Sünenü’l-Kübrâ, VI, 270; Serahsî, el-Mebsût, XXI, 33',
    ],
    texts: [
      [
        'İcmâ / Eser',
        'Beyhakî, VI, 270; İbn Ebî Şeybe, VIII, 134',
        'Abdurrahman b. Avf’ın hanımı Tümâdır, mirastaki sekizde birin dörtte biri (1/32) hissesi mukabilinde 83.000 dirheme diğer mirasçılarla sulh (tehârüc) yaptı ve sahâbe buna itiraz etmedi.',
      ],
    ],
    hanefi: [
      'Tehârüc caizdir; terekede nakit varsa verilen bedel çekilenin nakit payından fazla (veya başka cinsten) olmalı ve peşin ödenmelidir.',
      'Hanefî mezhebine göre tehârüc, miras payının sulh yoluyla satışı hükmündedir. Terekede hem gayrimenkul/eşya hem nakit (altın/para) varsa, verilen nakit bedelin çekilenin nakit hissesinden fazla olması gerekir ki fazlası gayrimenkule karşılık gelip ribâ şüphesi doğmasın.',
      'Hz. Osman dönemindeki Abdurrahman b. Avf terekesi uygulaması ve “medd-i acve” (karışık malda ribâyı önleme) kuralı.',
      'Tereke bölünmeden aile içi barışla tasfiye edilirken ribâ yasağı da korunmuş olur.',
      'Merğînânî, el-Hidâye, III, 198–200; Secâvendî, es-Sirâciyye, s. 65.',
    ],
    safii: [
      'Tereke kalemleri ve çekilen mirasçının hissesi açıkça biliniyorsa ve sarf/ribâ şartlarına uyuluyorsa tehârüc sahihtir; meçhul tereke üzerine tehârüc bâtıldır.',
      'Şâfiî mezhebine göre tehârüc bir satım akdidir; dolayısıyla terekedeki tüm malların ve çekilenin payının bilinmesi şarttır. İçinde altın/nakit bulunan karışık bir terekede aynı cins nakitle tek kalemde sulh (medd-i acve sebebiyle) caiz görülmez; ya ayrı ayrı değerlendirilir ya farklı cins bedel verilir.',
      'Satım akdinde mebîin (satılanın) bilinmesi ve ribâ mallarında eşitlik/peşinlik şartı.',
      'Mirasçılardan birinin terekenin gerçek değerini bilmeden ucuza hakkından vazgeçmesi (garar ve gabn) engellenir.',
      'Nevevî, Ravzatü’t-Tâlibîn, IV, 211.',
    ],
    maliki: [
      'Tereke bilinirse caizdir; içinde nakit ve eşya birlikte varsa eşya ağırlıklı (çoğunluk) olmak şartıyla tehârüc sahihtir.',
      'Mâlikî mezhebine göre mirasçıların anlaşarak birinin hissesini alması (tehârüc) meşrudur. Terekede az miktarda nakit bulunup asıl ağırlık taşınmaz ve mallardaysa, nakit “tâbi” sayılır ve tek bedelle tehârüc yapılması ribâ oluşturmaz.',
      '“Tâbi olana ayrıca hüküm verilmez” (et-tâbi’ tâbi’) ve sahâbe tatbikatı.',
      'Büyük bir taşınmaz terekesinin içinde az miktar nakit var diye miras sulhunu kilitlemek maslahata aykırıdır.',
      'Desûkî, Hâşiye, III, 325.',
    ],
    hanbeli: [
      'Tereke malûmsa tehârüc caizdir; terekenin bilinmesi mümkün değilse ve karşılıklı rıza varsa sulh olarak cevaz veren rivayet mevcuttur.',
      'Hanbelî mezhebine göre tehârüc bir sulh ve mübadeledir. Terekedeki varlıklar belirlenip ribâ şartlarına dikkat edilerek yapılan tehârüc geçerlidir; hatta terekede nakit bulunması hâlinde farklı bir malla veya nakit kısmı ayrıştırılarak kolayca sulh yapılabilir.',
      'Abdurrahman b. Avf terekesindeki sahâbe icmaı ve “Müslümanlar arasında sulh caizdir” hadisi.',
      'Aile içi miras kavgalarını önlemenin en pratik ve meşru yolu rızaya dayalı tehârüctür.',
      'İbn Kudâme, el-Muğnî, VII, 15–17.',
    ],
    contemporaryNote:
      'Kız veya erkek kardeşlerin aile şirketi yahut baba evindeki hisselerini rıza ile ve rayiç değerine uygun bir bedel karşılığında diğer kardeşe devretmeleri (miras taksim sözleşmesi), klasik tehârüc kurumunun çağdaş uygulamasıdır; ancak mirasçının payının gerçek değerini bilmeden baskıyla feragat ettirilmesi kesinlikle haramdır.',
    kaideIds: ['kaide-3', 'kaide-19', 'kaide-47'],
  }),

  buildMesele({
    id: 'terekede-allah-haklari-ve-kul-borclari-sirasi',
    code: 'MRS-19',
    title: 'Terekeden Borçların Ödenme Sırası (Zekât/Hac Gibi Allah Hakları vs. Kul Borçları)',
    arabicTitle: 'تقديم ديون الله أم ديون العباد في التركة',
    domain: 'Miras Hukuku',
    summary:
      'Vefat eden kimsenin terekesinden cenaze masrafları çıktıktan sonra, geriye kalan mal borçların tamamına yetmiyorsa kul borçları ile ödenmemiş zekât, kefaret ve hac gibi Allah haklarının öncelik sırası.',
    introProse:
      'Nisâ Sûresi 11–12. ayetler mirasın ancak “yapılan vasiyet ve borçlar ödendikten sonra” (min ba’di vasıyyetin yûsî bihâ ev deyn) dağıtılacağını bildirir. Ancak ölenin hem insanlara borcu hem de vaktinde ödemediği zekât, adak veya farz hac gibi malî ibadet borçları varsa, terekenin öncelikle hangisine harcanacağı mezheplerde temel bir hukuk felsefesi farkını ortaya koyar.',
    quote: [
      'Allah’ın borcu ödenmeye daha layıktır; ancak insan borçları darlık (müşâhha), Allah hakları ise müsamaha üzerine kuruludur.',
      'Buhârî, Savm, 42; Kâsânî, Bedâyiu’s-Sanâyi’, VII, 397',
    ],
    texts: [
      [
        'Ayet',
        'Nisâ Sûresi, 4/11',
        'Bu paylar, ölenin yaptığı vasiyetin yerine getirilmesi ve borcunun ödenmesinden sonradır.',
      ],
      [
        'Hadis',
        'Buhârî, İ’tisâm, 12; Müslim, Sıyâm, 156',
        '“Allah’ın borcu ödenmeye daha layıktır (fe-deynullâhi ehakku en yukdâ).”',
      ],
    ],
    hanefi: [
      'Ölümle birlikte zekât ve hac gibi Allah hakları terekeden zorunlu olarak düşer (ölen vasiyet etmişse terekenin 1/3’ünden ödenir); kul borçları terekeden tam olarak ödenir.',
      'Hanefî mezhebine göre zekât ve hac gibi ibadetler niyet gerektirdiği için kişinin ölümüyle düşer; mirasçılar bunu terekenin tamamından ödemeye zorlanamaz. Eğer ölen vasiyet etmişse vasiyet hükümlerine göre (1/3 sınırında) ödenir; kul borçları ise öncelikle ve eksiksiz ödenir.',
      'İbadetlerde şahsî niyet şartı ve kul haklarının affedilme ihtimalinin olmayıp tazmine dayanması.',
      'Mirasçıların hakkı vefatla doğar; vasiyet edilmedikçe ölenin ihmali mirasçıların payından kesilmez (ancak mirasçıların gönüllü ödemesi büyük iyiliktir).',
      'Merğînânî, el-Hidâye, IV, 224; İbn Âbidîn, Reddü’l-Muhtâr, VI, 760.',
    ],
    safii: [
      'Ölen vasiyet etmese bile birikmiş zekât, kefaret ve hac borçları terekenin tamamından ödenir; tereke yetmezse (esah görüşte) Allah hakları kul borçlarına takdim edilir.',
      'Şâfiî mezhebine göre ölenin zimmetindeki zekât ve farz hac borçları aynen kul borçları gibi terekeye bağlı borçlardır ve vasiyet olmasa da miras dağıtılmadan önce terekenin tamamından çıkarılır. Tereke dar ise “Allah’ın borcu ödenmeye daha layıktır” hadisi gereği Allah hakları öne alınır.',
      'Buhârî ve Müslim’deki “fe-deynullâhi ehakku en yukdâ” hadisinin sarih delâleti.',
      'Ölenin zimmetini Allah katında temize çıkarmak her şeyden önceliklidir.',
      'Nevevî, Ravzatü’t-Tâlibîn, VI, 4–6.',
    ],
    maliki: [
      'Kul borçları Allah haklarına takdim edilir; ölen zekât veya kefaret için vasiyet etmişse 1/3’ten ödenir (vasiyet etmediyse kul borçlarından sonra yalnız belirli zekât hakları tartışılır).',
      'Mâlikî mezhebine göre insan hakları darlık ve muhtaçlık (müşâhha) üzerine kurulu olduğu için kul borçları terekeden her zaman öncelikle ödenir. Allah haklarında ise (zekât için vasiyet yoksa) ağırlıklı görüş düşeceği yönündedir; vasiyet varsa 1/3 sınırında ödenir.',
      'Kul hakkının affının ancak hak sahibine bağlı olması, Allah’ın ise rahmet ve mağfiret sahibi olması.',
      'Alacaklı insanların mağdur edilmemesi kamu adaletinin gereğidir.',
      'Desûkî, Hâşiye, IV, 456.',
    ],
    hanbeli: [
      'Vasiyet olmasa bile zekât, adak, kefaret ve farz hac borçları terekenin tamamından ödenir; tereke yetmezse Allah hakları ile kul borçları arasında orantılı (garâmeten) dağıtılır.',
      'Hanbelî mezhebine göre ölenin ödemediği malî ibadetler aynen kul borçları gibi miras dağıtılmadan önce terekenin aslından (1/3 sınırlaması olmadan) çıkarılır. Tereke ikisine birden yetmiyorsa ikisi eşit derecede borç sayılır ve orantılı paylaştırılır.',
      'Buhârî’deki “Allah’ın borcu” hadisi ile Nisâ 4/11’deki “deyn” (borç) kelimesinin hem Allah hem kul borçlarını kapsaması.',
      'Ne Allah hakkını tamamen iptal eder ne de kul hakkını tümüyle mağdur bırakır; eşit borç statüsüyle orantılı adalet kurar.',
      'İbn Kudâme, el-Muğnî, IX, 4–7.',
    ],
    contemporaryNote:
      'Günümüzde tereke tasfiyesinde öncelikle cenaze giderleri ve tüm kul borçları ödenir; ölenin zekât veya hac borcu kaldığı biliniyorsa vasiyeti olmasa dahi mirasçıların rızasıyla ödenmesi Şâfiî–Hanbelî görüşüne uygun düşen en ihtiyatlı yoldur.',
    kaideIds: ['kaide-19', 'kaide-2', 'kaide-58'],
  }),

  buildMesele({
    id: 'beytulmalin-kamu-hazinesinin-mirasciligi',
    code: 'MRS-20',
    title: 'Mirasçı Bulunmadığında Beytülmâlin (Kamu Hazinesinin) Tereke Üzerindeki Hakkı',
    arabicTitle: 'حق بيت المال في التركة عند عدم الورثة',
    domain: 'Miras Hukuku',
    summary:
      'Geride ashâb-ı ferâiz ve asabe mirasçısı kalmayan kimsenin terekesinin, zevî’l-erhâm (hala, teyze, dayı, kız torun) veya red yerine doğrudan kamu hazinesine (beytülmâl) mi kalacağı.',
    introProse:
      'Ölen kimsenin birinci ve ikinci sınıf mirasçıları (farz sahipleri ve asabe) bulunmadığında yahut artan tereke kaldığında, devlet hazinesinin (beytülmâl) bu mala “mirasçı” sıfatıyla mı yoksa “sahipsiz malın hamisi” (maslahat-ı âmme) sıfatıyla mı el koyacağı dört mezhep arasında büyük bir sistem farkı doğurmuştur.',
    quote: [
      'Ben mirasçısı olmayanın mirasçısıyım; onun diyetini öder ve ona mirasçı olurum. Dayı da mirasçısı olmayanın mirasçısıdır.',
      'Ebû Dâvûd, Ferâiz, 8; Tirmizî, Ferâiz, 12',
    ],
    texts: [
      [
        'Hadis',
        'Ebû Dâvûd, Ferâiz, 8; Ahmed b. Hanbel, Müsned, IV, 131',
        'Mikdâm b. Ma’dîkerib (r.a.): “Mirasçısı olmayanın mirasçısı benim... Dayı (hâl), mirasçısı olmayanın mirasçısıdır.”',
      ],
    ],
    hanefi: [
      'Beytülmâl en son sıradadır: Önce red uygulanır, ardından zevî’l-erhâm miras alır; hiçbiri yoksa tereke (miras değil kamu malı olarak) beytülmâle kalır.',
      'Hanefî mezhebine göre devlet hazinesi gerçek bir mirasçı değil, sahipsiz kalan malların kamu yararına koruyucusudur. Bu nedenle ölenin dayısı, teyzesi, halası veya kızının çocukları varken mal kesinlikle hazineye gitmez.',
      'Enfâl 8/75 (“Akrabalar Allah’ın kitabında birbirine daha yakındır”) ve “Dayı mirasçısı olmayanın mirasçısıdır” hadisi.',
      'Kan bağı bulunan yakın akrabaların dururken malın devlet hazinesine aktarılması sıla-i rahim ve adalet ilkesine aykırıdır.',
      'Secâvendî, es-Sirâciyye, s. 44; Merğînânî, el-Hidâye, IV, 236.',
    ],
    safii: [
      'Beytülmâl düzenli işliyorsa asabeden sonra gelir; ancak beytülmâl düzenli değilse (müteahhirûnun fetvasına göre) önce red ve zevî’l-erhâm miras alır.',
      'Şâfiî mezhebinin ilk dönem görüşüne göre adil ve düzenli işleyen beytülmâl bütün Müslümanların ortak asabesi hükmündedir. Ancak sonraki asırlarda hazine düzeni bozulduğu için bütün müteahhir Şâfiî fakihleri Hanefî–Hanbelî gibi red ve zevî’l-erhâmı öncelikle mirasçı saymıştır.',
      '“Ben mirasçısı olmayanın mirasçısıyım” hadisi (düzenli beytülmâl) ile değişen şartlara göre fetva (maslahat).',
      'Hazine gelirlerinin şer’î masraflara adil harcanmadığı dönemlerde akrabaların önceliği kaçınılmazdır.',
      'Nevevî, Ravzatü’t-Tâlibîn, VI, 42–44; Şirbînî, Muğni’l-Muhtâc, III, 16.',
    ],
    maliki: [
      'Klasik görüşte düzenli beytülmâl asabe gibi mirasçıdır; ancak sonraki Mâlikî fakihleri hazinenin bozulması hâlinde zevî’l-erhâm ve redde fetva vermiştir.',
      'Mâlikî mezhebinde İmam Mâlik, adil devlet hazinesinin fakir ve kimsesiz Müslümanlara harcandığı için asabe sonrası hak sahibi olduğunu savunmuştur. Sonraki Mâlikî âlimleri ise fiilî şartlar gereği akrabaları öne almıştır.',
      'Zeyd b. Sâbit’in beytülmâl lehine olan fetvası ve kamu dayanışması fikri.',
      'Hazine kamu fakirlerine ve genel hizmetlere harcandığında toplumun tamamı faydalanır.',
      'Desûkî, Hâşiye, IV, 466.',
    ],
    hanbeli: [
      'Beytülmâl ancak hiçbir farz sahibi, asabe, red veya zevî’l-erhâm akrabası kalmadığında sahipsiz mal olarak terekeyi devralır.',
      'Hanbelî mezhebine göre devlet hazinesi mirasçı sıfatı taşımaz; yakın akrabaların (kız torun, dayı, teyze, hala vb.) tamamı beytülmâlden önceliklidir. Hatta bütün akrabalar yoksa kişi malının tamamını dahi vasiyet edebilir.',
      'Enfâl 8/75 ayeti ile Hz. Ömer, Hz. Ali ve İbn Mes’ûd’un zevî’l-erhâmı beytülmâle takdim etmeleri.',
      'Akrabalık bağı, genel toplumsal ortaklıktan (beytülmâlden) daha hususî ve önceliklidir.',
      'İbn Kudâme, el-Muğnî, IX, 83–90.',
    ],
    contemporaryNote:
      'Hem modern Türk Medenî Kanunu (TMK md. 501) hem de çağdaş İslam miras kanunları, devlet hazinesinin ancak hiçbir kan ve eş mirasçısı kalmadığında son çare olarak terekeyi devralması ilkesinde (Hanefî–Hanbelî ve müteahhir Şâfiî–Mâlikî çizgisinde) birleşmiştir.',
    kaideIds: ['kaide-58', 'kaide-39', 'kaide-19'],
  }),

  buildMesele({
    id: 'irtidad-halinde-terekenin-akibeti',
    code: 'MRS-21',
    title: 'İrtidâd (Dinden Dönme) Hâlinde Kişinin Mirasçılığı ve Terekesinin Akıbeti',
    arabicTitle: 'ميراث المرتد ومآل تركته',
    domain: 'Miras Hukuku',
    summary:
      'İslam’dan dönen (mürted) kimsenin Müslüman yakınlarından miras alamayacağı icmaı ile, kendisi bu hâl üzere öldüğünde bıraktığı malın Müslüman mirasçılarına mı yoksa kamu hazinesine mi kalacağı.',
    introProse:
      'Dört mezhep de irtidâd eden kimsenin Müslüman bir yakınından miras alamayacağında ittifak etmiştir. Buna karşılık, dinden dönen kişinin vefat ettiğinde geride bıraktığı malvarlığının (özellikle Müslümanken kazandığı mallar ile sonrasında kazandıklarının) ailesine mi yoksa beytülmâle mi intikal edeceği konusunda Hanefîlerle cumhur arasında temel bir ayrım vardır.',
    quote: [
      'İki ayrı dine mensup olanlar birbirine mirasçı olamazlar.',
      'Ebû Dâvûd, Ferâiz, 10; Tirmizî, Ferâiz, 16',
    ],
    texts: [
      [
        'Hadis',
        'Buhârî, Ferâiz, 26; Müslim, Ferâiz, 1',
        'Üsâme b. Zeyd (r.a.): “Müslüman kâfire, kâfir de Müslümana mirasçı olamaz.”',
      ],
    ],
    hanefi: [
      'İmâm Ebû Hanîfe’ye göre Müslümanken kazandığı mallar Müslüman mirasçılarına, irtidâd sonrası kazandığı mallar beytülmâle kalır; İmâmeyn’e göre tamamı Müslüman mirasçılarına kalır.',
      'Hanefî mezhebinde İmâm Ebû Yûsuf ve İmâm Muhammed’e göre mürtedin malı ölüm anında Müslüman mirasçılarına geçer (kadınınki ise Ebû Hanîfe’ye göre de tamamıyla Müslüman mirasçılarına kalır). Böylece masum aile fertleri cezalandırılmamış olur.',
      'Hz. Ali ve İbn Mes’ûd’un mürtedin terekesini Müslüman mirasçılarına verdiklerine dair rivayetler.',
      'Mürtedin malının Müslüman eş ve çocuklarından esirgenmesi, suçu bulunmayan mirasçıların mağduriyetine yol açar.',
      'Merğînânî, el-Hidâye, IV, 237; İbn Âbidîn, Reddü’l-Muhtâr, IV, 250.',
    ],
    safii: [
      'Mürtedin bütün malı (hangi dönemde kazanıldığına bakılmaksızın) kamu malı (fey) olarak beytülmâle kalır; ne Müslüman ne gayrimüslim yakınları miras alabilir.',
      'Şâfiî mezhebine göre mürtedin ölümüyle birlikte din ayrılığı gerçekleştiği için Müslüman akrabaları ona mirasçı olamaz; gayrimüslimlerle de hukuken meşru bir din bağı tanınmadığından terekenin tamamı beytülmâle devredilir.',
      '“Müslüman kâfire, kâfir de Müslümana mirasçı olamaz” hadisinin genel hükmü.',
      'Din ayrılığı karşılıklı bir miras engelidir; istisna getirilmemiştir.',
      'Nevevî, Ravzatü’t-Tâlibîn, VI, 20.',
    ],
    maliki: [
      'Mürtedin terekesinin tamamı kamu hazinesine (beytülmâl) intikal eder; mirasçıları pay alamaz.',
      'Mâlikî mezhebi de Şâfiîlerle aynı görüşü benimser: İrtidâd sebebiyle aile ile miras bağı koptuğundan geride kalan malvarlığı Müslümanların ortak hazinesine (fey olarak) aktarılır.',
      'Üsâme b. Zeyd hadisinin umumiliği ve Zeyd b. Sâbit’in uygulaması.',
      'Kişinin vefat anındaki dinî statüsü terekenin tamamının hükmünü tayin eder.',
      'Desûkî, Hâşiye, IV, 460.',
    ],
    hanbeli: [
      'Meşhur görüşte terekesinin tamamı beytülmâle kalır; ancak İmam Ahmed’den gelen diğer rivayet (Hz. Ali ve İbn Mes’ûd görüşü) Müslüman mirasçılarının alacağı yönündedir.',
      'Hanbelî mezhebinin zâhir görüşü Şâfiî ve Mâlikîlerle uyumludur; bununla birlikte ikinci rivayette Müslüman eş ve çocukların terekeyi alması tercih edilmiştir.',
      'Üsâme b. Zeyd hadisi (meşhur görüş) ile Hz. Ali ve İbn Mes’ûd’un uygulamaları (ikinci rivayet).',
      'İkinci rivayet, masum Müslüman mirasçıların aile varlığından mahrum kalmasını önler.',
      'İbn Kudâme, el-Muğnî, IX, 157–159.',
    ],
    contemporaryNote:
      'Klasik hukukta din–vatandaşlık bağının ayrılmaz olduğu siyasî yapıda şekillenen bu meselede, İmâmeyn’in (Ebû Yûsuf ve Muhammed) “malın tamamı Müslüman mirasçılara kalır” görüşü aile bireylerinin mülkiyet hakkını korumada en hakkaniyetli yaklaşım olarak öne çıkar.',
    kaideIds: ['kaide-19', 'kaide-20', 'kaide-58'],
  }),

  buildMesele({
    id: 'vasiyetin-sartlari-ve-vasiyetten-donme',
    code: 'MRS-22',
    title: 'Vasiyetin Bağlayıcılığı, Şahitlik Şartı ve Vasiyetten Dönme (Rücû’)',
    arabicTitle: 'أحكام الوصية والإشهاد عليها والرجوع فيها',
    domain: 'Miras Hukuku',
    summary:
      'Mirasçı olmayan kişi veya hayır kurumlarına terekenin üçte birine kadar yapılan vasiyetin vefattan önce serbestçe iptal edilebilmesi, fiilî davranışla rücû’ ve yazılı vasiyetin ispat gücü.',
    introProse:
      'İslam hukukunda vasiyet, ölüme bağlı bir teberru (bağış) tasarrufu olup kişinin vefatından önce kesinlikle bağlayıcı değildir. Ancak vasiyetin yazılı belgeyle (şahitsiz) ispatı, vasiyet edilen malın satılması veya niteliğinin değiştirilmesi hâlinde vasiyetten dönülmüş sayılıp sayılmayacağı mezheplerde ince detaylarla düzenlenmiştir.',
    quote: [
      'Vasiyet ölümden sonraya muzaf bir teberrudur; vasiyetçi hayatta olduğu sürece sözle veya fiille vasiyetinden dönebilir.',
      'Kâsânî, Bedâyiu’s-Sanâyi’, VII, 391',
    ],
    texts: [
      [
        'Ayet',
        'Mâide Sûresi, 5/106',
        'Ey iman edenler, birinize ölüm gelip çattığında vasiyet esnasında aranızda şahitlik, sizden adalet sahibi iki kişidir.',
      ],
      [
        'Hadis',
        'Buhârî, Vasâyâ, 1; Müslim, Vasıyyet, 1',
        'İbn Ömer (r.a.): “Vasiyet edilecek bir şeyi bulunan Müslümanın, vasiyeti yanında yazılı olmadan iki gece geçirmesi doğru değildir.”',
      ],
    ],
    hanefi: [
      'Vasiyetten açık sözle veya vasiyet edilen malı satmak, kesmek, biçimini değiştirmek gibi fiillerle dönülebilir; şahitlik sıhhat şartı değil ispat aracıdır.',
      'Hanefî mezhebine göre vasiyetçi ölünceye kadar vasiyetini kısmen veya tamamen iptal edebilir. Vasiyet ettiği evi satar veya yıkar ya da buğdayı öğütüp un yaparsa fiilen rücû’ etmiş sayılır. Yazılı vasiyet, el yazısı ve imza kesinlik taşıyorsa veya iki şahitle destekleniyorsa geçerlidir.',
      'Vasiyetin ölümle kesinleşen bir teberru olması; Mâide 5/106’nın ispat ve ihtiyat emri olması.',
      'İnsan hayatı boyunca ihtiyaçları ve ilişkileri değişebilir; vasiyetten dönme serbestisi mülkiyet hakkının gereğidir.',
      'Merğînânî, el-Hidâye, IV, 200–205.',
    ],
    safii: [
      'Vasiyetten sözle veya vasiyet edilen malın mülkiyetini çıkaran (satış, hibe) fiillerle dönülür; malı yalnız satışa arz etmek bile rücû’ sayılır.',
      'Şâfiî mezhebine göre vasiyet gayri lâzım bir akittir ve vefattan önce her zaman iptal edilebilir. Ancak el yazısıyla yazılan vasiyetin (şahit veya mirasçı ikrarı olmaksızın) tek başına kazaî delil sayılıp sayılmayacağı hususunda şahitlik/resmî belgeye önem verilir.',
      'Buhârî’deki “vasiyeti yanında yazılı olmadan...” hadisi ile mülkiyet tasarruflarının rücû’ delâleti.',
      'Malın mülkiyetten çıkarılması, vasiyet iradesinin fiilen kaldırıldığını gösterir.',
      'Nevevî, Ravzatü’t-Tâlibîn, VI, 210–218.',
    ],
    maliki: [
      'Sözle veya vasiyet edilen malı mülkiyetten çıkaran (satış, tüketim) fiillerle dönülür; kişinin kendi el yazısıyla yazdığı güvenilir vasiyetname şahitsiz dahi geçerlidir.',
      'Mâlikî mezhebine göre vasiyetçi dilediği an vasiyetinden vazgeçebilir; ancak “vasiyetimden dönmeyeceğim” dese bile bu şart geçersizdir, yine dönebilir. El yazısı kesin olarak murise ait olduğu bilinen yazılı vasiyetname (özellikle İbn Ömer hadisi gereği) geçerli kabul edilir.',
      'İbn Ömer’in “vasiyeti yanında yazılı olsun” hadisi ve güvenilir yazının delil değeri.',
      'Vasiyetçinin özgürlüğünü kısıtlayan “dönmeme” şartı vasiyetin tabiatına aykırıdır.',
      'Desûkî, Hâşiye, IV, 434–440.',
    ],
    hanbeli: [
      'Vasiyetten sözle veya malı satmak/bağışlamak gibi fiillerle her zaman dönülebilir; bilinen el yazısı ve imzalı vasiyetname (karinelerle sabitse) geçerlidir.',
      'Hanbelî mezhebine göre vasiyetçi vefatından önce dilediği değişikliği yapabilir. İbn Kayyim’in de vurguladığı üzere, ölenin kesin olarak kendisine ait olduğu bilinen el yazısı vasiyetnamesi (hatt-ı ma’rûf) şahit olmasa da uygulanır.',
      'Mâide 5/106, İbn Ömer hadisi ve “el-kitâbü ke’l-hitâb” (yazı söz gibidir) kaidesi.',
      'Yazılı belgelerin ispat değerini tanımak, ölenin son iradesinin zayi olmasını önler.',
      'İbn Kudâme, el-Muğnî, VIII, 424–432; İbn Kayyim, et-Turuku’l-Hükmiyye, s. 221.',
    ],
    contemporaryNote:
      'Noter huzurunda veya el yazılı olarak düzenlenen vasiyetnameler, İbn Ömer hadisi ve “yazı söz gibidir” (Mecelle md. 69) ilkesiyle uyumludur; hayır kurumlarına ve vakıflara yapılan vasiyetler terekenin 1/3’ünü aşmadıkça mirasçıların iznine gerek kalmadan uygulanır.',
    kaideIds: ['kaide-69', 'kaide-2', 'kaide-3'],
  }),
];
