import type { IntraMadhhabDispute, TercihTermGroup } from '../types/fiqh';
import { MEZHEP_ICI_HANBELI_EK } from './mezhepIciHanbeliEk';
import { MEZHEP_ICI_HANEFI_EK } from './mezhepIciHanefiEk';
import { MEZHEP_ICI_MALIKI_EK } from './mezhepIciMalikiEk';
import { MEZHEP_ICI_SAFII_EK } from './mezhepIciSafiiEk';

export const MEZHEP_ICI_IHTILAFLAR: IntraMadhhabDispute[] = [
  {
    id: 'hanefi-taat-ucreti',
    code: 'MI-01',
    madhhab: 'hanefi',
    domain: 'Muamelat',
    title: 'Kur’an Öğretimi ve Din Hizmeti Karşılığı Ücret Alınması',
    arabicTitle: 'الاستئجار على الطاعات وتعليم القرآن عند الحنفية',
    axis: 'Mütekaddimûn (Ebû Hanîfe & İmâmeyn) vs. Müteahhirûn',
    summary:
      'İmamet, ezan ve Kur’an öğretimi gibi ibadet (tâ’at) niteliğindeki hizmetler karşılığında maaş/ücret sözleşmesi yapılmasının cevazı konusunda erken dönem Hanefîler ile sonraki fakihler arasındaki meşhur fetva değişimi.',
    positions: [
      {
        scholars: 'Ebû Hanîfe, Ebû Yûsuf ve İmâm Muhammed (Mütekaddimûn)',
        label: 'Klasik Aslî Görüş',
        ruling: 'İbadet ve tâ’at niteliğindeki fiiller üzerine ücret akdi (icâre) yapmak caiz değildir.',
        evidence:
          'İbadet Allah rızası için yapılır ve sevabı yapana aittir; başkasının menfaatine satılabilecek ticarî bir iş değildir. Ayrıca erken dönemde muallim ve imamların geçimi Beytülmal’dan sağlanmaktaydı.',
        source: 'Serahsî, el-Mebsût, XVI, 37; Kâsânî, Bedâyiu’s-Sanâyi’, IV, 190.',
      },
      {
        scholars: 'Belh ve Semerkand Müteahhirûn Fakihleri',
        label: 'Fetvaya Esas Yeni İçtihat',
        ruling: 'Kur’an öğretimi, fıkıh tedrisi, imamet ve ezan karşılığında ücret almak istihsanen ve zarureten caizdir.',
        evidence:
          'Beytülmal tahsisatlarının kesilmesiyle geçim sıkıntısı doğmuş; ücret yasaklanırsa Kur’an ve din eğitiminin zayi olma tehlikesi ortaya çıkmıştır (ihtilâf-ı asr ve zaman).',
        source: 'Merğînânî, el-Hidâye, III, 239; İbn Âbidîn, Reddü’l-Muhtâr, VI, 55.',
      },
    ],
    muftaBih: 'Müteahhirûn Hanefîlerin cevaz görüşü fetvaya esastır (Müftâ bih).',
    tercihReason:
      'İbn Âbidîn bu değişimin delil ihtilafı değil zaman ve şart değişikliği (teğayyür-i ezmân) olduğunu belirterek "Ebû Hanîfe bizim asrımızı görseydi mutlaka bu fetvayı verirdi" tespitini yapar.',
  },
  {
    id: 'hanefi-muzaraa-ortakligi',
    code: 'MI-02',
    madhhab: 'hanefi',
    domain: 'Muamelat',
    title: 'Ziraî Ortaklık (Müzâraa ve Müsâkât) Akdinin Sıhhati',
    arabicTitle: 'حكم عقد المزارعة والمساقاة بين الإمام والصاحبين',
    axis: 'İmâm-ı A’zam Ebû Hanîfe vs. İmâmeyn (Ebû Yûsuf & Muhammed)',
    summary:
      'Toprak sahibi ile çiftçinin çıkacak tarım ürünü üzerinden belirli oranda (örneğin yarı yarıya) paylaşım üzere anlaşmasının garar ve cehâlet bakımından değerlendirilmesi.',
    positions: [
      {
        scholars: 'İmâm-ı A’zam Ebû Hanîfe ve Züfer',
        label: 'Kıyas Merkezli Görüş',
        ruling: 'Çıkacak ürünün bir kısmı karşılığında yapılan müzâraa ve müsâkât akdi fâsiddir.',
        evidence:
          'Topraktan hiç ürün çıkmama ihtimali vardır; bu durumda işçi ücretini meçhul ve mevcut olmayan bir üründen almış olur (kafîzü’t-tahhân yasağına kıyas).',
        source: 'Serahsî, el-Mebsût, XXIII, 17–22; Merğînânî, el-Hidâye, IV, 53.',
      },
      {
        scholars: 'Ebû Yûsuf ve İmâm Muhammed (İmâmeyn)',
        label: 'Teamül ve Hadis Merkezli Görüş',
        ruling: 'Tohum, süre ve paylaşım oranının belirlenmesi şartıyla müzâraa ve müsâkât tamamen sahihtir.',
        evidence:
          'Hz. Peygamber’in (s.a.v.) Hayber arazilerini çıkacak ürünün yarısı karşılığında işlemesi (Buhârî, Hars, 17) ve toplumun kesintisiz tarım teamülü (hâcet-i âmm).',
        source: 'Kâsânî, Bedâyiu’s-Sanâyi’, VI, 175–180; Mecelle, md. 1431–1448.',
      },
    ],
    muftaBih: 'İmâmeyn’in (Ebû Yûsuf ve Muhammed) sahih olduğu yönündeki görüşü müftâ bihtir ve Mecelle’de kanunlaşmıştır.',
    tercihReason:
      'Hanefî fetva usûlünde muamelat ve ziraat teamülüne dair konularda toplumun yaygın ihtiyacını karşılayan İmâmeyn görüşü kıyasa takdim edilir.',
  },
  {
    id: 'hanefi-sefihin-hacri',
    code: 'MI-03',
    madhhab: 'hanefi',
    domain: 'Muamelat',
    title: 'Müsrif Yetişkinin (Sefîh) ve Borçlunun Kısıtlanması (Hacir)',
    arabicTitle: 'الحجر على السفيه والمدين عند الحنفية',
    axis: 'İmâm-ı A’zam Ebû Hanîfe vs. İmâmeyn',
    summary:
      'Malını akıl ve şer’in ölçüsüne aykırı biçimde saçıp savuran reşîd bir yetişkinin yargı kararıyla tasarruf ehliyetinin kısıtlanıp kısıtlanamayacağı.',
    positions: [
      {
        scholars: 'İmâm-ı A’zam Ebû Hanîfe',
        label: 'Şahsî Hürriyet Önceliği',
        ruling: '25 yaşını doldurmuş akıl sahibi bir yetişkin, sefîh (müsrif) veya borçlu olsa dahi malî tasarruflarından hacredilmez.',
        evidence:
          'Yetişkin hür bir insanı kısıtlamak onun insanî ehliyetini ve onurunu zedelemek demektir; şahsın ehliyet kaybı, malın kaybından daha büyük bir zarardır (zarar-ı eşedd).',
        source: 'Serahsî, el-Mebsût, XXIV, 156–162; Merğînânî, el-Hidâye, III, 279.',
      },
      {
        scholars: 'Ebû Yûsuf ve İmâm Muhammed (İmâmeyn)',
        label: 'Malın ve Alacaklıların Korunması',
        ruling: 'Malını ölçüsüzce tüketen sefîh ile alacaklıları zarara uğratan borçlu, hâkim kararıyla hacredilebilir.',
        evidence:
          'Nisâ 4/5 ayeti ("Allah’ın geçiminize dayanak kıldığı mallarınızı sefîhlere vermeyin") ve Bakara 2/282’de sefîhin velisinin sözleşmeyi yazdırması.',
        source: 'Kâsânî, Bedâyiu’s-Sanâyi’, VII, 169; Mecelle, md. 958–964.',
      },
    ],
    muftaBih: 'İmâmeyn’in görüşü müftâ bihtir; Mecelle de hâkim kararıyla hacri esas almıştır.',
    tercihReason:
      'Aile ve alacaklıların mağduriyetini önlemek ve beş temel gayeden biri olan malın korunmasını (hıfz-ı mâl) sağlamak amacıyla İmâmeyn içtihadı tercih edilmiştir.',
  },
  {
    id: 'hanefi-vitir-namazi',
    code: 'MI-04',
    madhhab: 'hanefi',
    domain: 'İbadet',
    title: 'Vitir Namazının Hükmü: Vacip mi Müekked Sünnet mi?',
    arabicTitle: 'حكم صلاة الوتر بين الوجوب والسنية عند الحنفية',
    axis: 'İmâm-ı A’zam Ebû Hanîfe vs. İmâmeyn',
    summary:
      'Gece kılınan üç rekâtlık vitir namazının delalet derecesi, terk edilmesi hâlinde kaza yükümlülüğü ve Hanefî usûlünde vacip kategorisinin işleyişi.',
    positions: [
      {
        scholars: 'İmâm-ı A’zam Ebû Hanîfe',
        label: 'Vacip Görüşü',
        ruling: 'Vitir namazı vaciptir; kasten terk edilmesi günah gerektirir ve vaktinde kılınamadığında kazası vaciptir.',
        evidence:
          '"Şüphesiz Allah size bir namaz ilave etti ki o vitirdir; onu yatsı ile fecir arasında kılın" (Ebû Dâvûd, Vitir, 1) hadisi bağlayıcı emir (vücub) ifade eder; ancak haber-i vâhid olduğundan farz değil vacip sabit olur.',
        source: 'Kâsânî, Bedâyiu’s-Sanâyi’, I, 270; Merğînânî, el-Hidâye, I, 65.',
      },
      {
        scholars: 'Ebû Yûsuf ve İmâm Muhammed (İmâmeyn)',
        label: 'Müekked Sünnet Görüşü',
        ruling: 'Vitir namazı vacip değil kuvvetli (müekked) bir sünnettir; bununla birlikte kılınmadığında kazası ihtiyaten yerine getirilir.',
        evidence:
          'Bedevi sahâbîye Hz. Peygamber’in "Günde beş vakit namazdan başka üzerime borç var mı?" sorusuna "Hayır, ancak nafile kılarsan başka" buyurması (Buhârî, İman, 34).',
        source: 'Serahsî, el-Mebsût, I, 162; İbnü’l-Hümâm, Fethu’l-Kadîr, I, 421.',
      },
    ],
    muftaBih: 'İbadetlerde ihtiyat ve İmâm-ı A’zam’ın önceliği gereği Ebû Hanîfe’nin "vacip" görüşü mezhepte müftâ bihtir.',
    tercihReason:
      'Hanefî fetva usûlünde ibadet bahislerinde kat’î bir örf veya zaruret engeli bulunmadıkça İmâm-ı A’zam Ebû Hanîfe’nin görüşü esas alınır.',
  },
  {
    id: 'safii-kadim-cedid-aksam-vakti',
    code: 'MI-05',
    madhhab: 'safii',
    domain: 'İbadet',
    title: 'Kadîm–Cedîd İhtilafı: Akşam Namazının Vaktinin Sınırı',
    arabicTitle: 'وقت صلاة المغرب بين القول القديم والجديد عند الشافعية',
    axis: 'İmâm Şâfiî’nin Kavl-i Kadîm (Bağdat) vs. Kavl-i Cedîd (Mısır) Görüşü',
    summary:
      'Şâfiî mezhebinde genel kural Kavl-i Cedîd’in (Mısır içtihatları) esas alınması iken, akşam namazının vakti meselesinde Nevevî ve muhakkiklerin Kavl-i Kadîm’i fetvaya esas seçmesi.',
    positions: [
      {
        scholars: 'İmâm Şâfiî (Kavl-i Cedîd — Mısır Dönemi)',
        label: 'Dar Vakit Görüşü',
        ruling: 'Akşam namazının vakti güneşin batışıyla başlar; ancak yalnızca ezan, abdest, setr-i avret ve beş rekât (3 farz + 2 sünnet) namaz kılacak kadar kısa bir süredir.',
        evidence:
          'Cibrîl’in (a.s.) Hz. Peygamber’e imamlık yaptığı iki günde de akşam namazını güneş batar batmaz aynı vakitte kıldırmasına dair rivayet.',
        source: 'Şâfiî, el-Ümm, I, 91; Şîrâzî, el-Mühezzeb, I, 51.',
      },
      {
        scholars: 'İmâm Şâfiî (Kavl-i Kadîm — Bağdat) ve İmam Nevevî',
        label: 'Şafağın Kaybolmasına Kadar (Geniş Vakit)',
        ruling: 'Akşam namazının vakti güneşin batışından itibaren kırmızı şafak kayboluncaya (yatsı vaktine) kadar devam eder.',
        evidence:
          'Müslim’deki (Mesâcid, 173) sarih hadis: "Akşam namazının vakti, şafak kaybolmadığı sürece devam eder."',
        source: 'Nevevî, el-Mecmû’, III, 27–31; Ravzatü’t-Tâlibîn, I, 184.',
      },
    ],
    muftaBih: 'Şâfiî mezhebinde Kavl-i Cedîd’den istisna edilen ~14–20 meseleden biri olarak Kavl-i Kadîm (şafak kayboluncaya kadar) müftâ bihtir.',
    tercihReason:
      'İmam Nevevî, Müslim’deki sahih hadisin açık delaletini esas alarak, İmâm Şâfiî’nin "Sahih hadis benim mezhebimdir" ilkesi uyarınca Kavl-i Kadîm’i tercih etmiştir.',
  },
  {
    id: 'safii-oluye-kuran-sevabi',
    code: 'MI-06',
    madhhab: 'safii',
    domain: 'İbadet',
    title: 'Ölünün Ardından Okunan Kur’an Sevabının Ulaşması',
    arabicTitle: 'وصول ثواب قراءة القرآن للميت بين المتقدمين والمتأخرين من الشافعية',
    axis: 'Klasik Şâfiî Zahir Görüşü vs. Nevevî ve Müteahhirûn Şâfiîler',
    summary:
      'Bedenî ibadetlerin (Kur’an tilaveti gibi) sevabının vefat etmiş Müslümanlara bağışlanmasının hükmü üzerine Şâfiî mezhebi içindeki tarihî yorum farklılığı.',
    positions: [
      {
        scholars: 'Klasik Şâfiî Meşhur Nakli (İbn Kesîr ve bazı mütekaddimûn)',
        label: 'Sadece Dua ve Sadaka Görüşü',
        ruling: 'Malî ibadetlerin (sadaka, hac) ve duanın sevabı ölüye ulaşır; salt Kur’an tilavetinin sevabı ise Necm 53/39 gereği doğrudan ölüye ulaşmaz.',
        evidence:
          'Necm Sûresi 53/39 ("İnsan için ancak kendi çalıştığının karşılığı vardır") ayetinin umûmu ve namaz/oruç gibi bedenî ibadetlerde vekâlet geçmemesi.',
        source: 'Nevevî, Şerhu Sahîhi Müslim, I, 90 (meşhur görüşü naklederken).',
      },
      {
        scholars: 'İmam Nevevî, Sübkî, İbn Hacer el-Heytemî ve Remlî (Müteahhirûn)',
        label: 'Dua Eşliğinde Sevabın Ulaşması',
        ruling: 'Kur’an okunduktan sonra "Allah’ım bu okumanın sevabı mislini filana ulaştır" şeklinde dua edildiğinde veya kabir başında okunduğunda sevabı Allah’ın izniyle ölüye ulaşır.',
        evidence:
          'Müslümanların birbirine duası ittifakla makbuldür; okunan Kur’an vesilesiyle dua etmek bir teberrük ve rahmet niyazıdır.',
        source: 'Nevevî, el-Ezkâr, s. 166; Heytemî, Tuhfetü’l-Muhtâc, VII, 74; Şirbînî, Muğni’l-Muhtâc, III, 92.',
      },
    ],
    muftaBih: 'Müteahhirûn Şâfiî muhakkikleri (Heytemî, Remlî, Şirbînî) tilavet ardından dua edilmesi şartıyla sevabın ulaşacağı görüşünü fetvaya esas almıştır.',
    tercihReason:
      'Hem Necm 53/39 ayetinin ilkesi korunmakta hem de Müslüman toplumun ölülere dua ve tilavetle vefa gösterme geleneği fıkhî zemine oturtulmaktadır.',
  },
  {
    id: 'maliki-kabz-ve-sedl',
    code: 'MI-07',
    madhhab: 'maliki',
    domain: 'İbadet',
    title: 'Namazda Ellerin Bağlanması (Kabz) veya Salıverilmesi (Sedl)',
    arabicTitle: 'القبض والسدل في الصلاة بين الموطأ والمدونة عند المالكية',
    axis: 'el-Muvatta’ Rivayeti (Kabz) vs. el-Müdevvene / İbnü’l-Kâsım Rivayeti (Sedl)',
    summary:
      'Mâlikî mezhebinde kıyam hâlinde ellerin göğüs/göbek üzerinde bağlanması ile yanlara salıverilmesi arasındaki meşhur mezhep içi rivayet ayrılığı.',
    positions: [
      {
        scholars: 'İmâm Mâlik (el-Muvatta’ rivayeti), Mutarrif, İbnü’l-Mâcişûn ve Kâdî Abdülvehhâb',
        label: 'Kabz (Elleri Bağlamak)',
        ruling: 'Hem farz hem nafile namazlarda sağ elin sol el üzerine konulması (kabz) sünnettir.',
        evidence:
          'İmâm Mâlik’in bizzat el-Muvatta’da (Kasrü’s-salât, 47) Sehl b. Sa’d’dan naklettiği "İnsanlara namazda sağ eli sol kolun üzerine koymaları emredilirdi" hadisi.',
        source: 'İmam Mâlik, el-Muvatta’, I, 159; İbn Abdilber, el-Kâfî, I, 206.',
      },
      {
        scholars: 'İbnü’l-Kâsım (el-Müdevvene rivayeti) ve Mağrib Mâlikî Geleneği',
        label: 'Sedl (Elleri Yana Salıvermek)',
        ruling: 'Farz namazlarda elleri yana salıvermek (sedl) meşhur ameldir; uzun kıyamlı nafilelerde ise dayanmak/rahatlamak için bağlamak caizdir.',
        evidence:
          'İbnü’l-Kâsım’ın İmâm Mâlik’ten aktardığı "Farz namazda kabzı bilmiyorum/hoş görmem" (bunun halkın farz zannetmesi veya yaslanma amaçlı olması korkusuyla söylendiği şerh edilmiştir) nakli.',
        source: 'Sahnûn, el-Müdevvene, I, 74; Halîl b. İshâk, Muhtasar, s. 34.',
      },
    ],
    muftaBih: 'Kuzey ve Batı Afrika Mâlikî geleneğinde (el-Müdevvene ekseninde) sedl "meşhur" kabul edilirken; pek çok Mâlikî muhakkiki (İbn Rüşd, İbn Abdilber, Kâdî Iyâz) her ikisinin de caiz olduğunu ve kabzın hadisle sabit sünnet olduğunu vurgular.',
    tercihReason:
      'Mâlikî usûlünde el-Müdevvene’nin rivayetleri pratik amel (mâ bihî’l-amel) bakımından yüksek ağırlığa sahiptir; ancak bu ihtilaf bir rükün değil hey’et/sünnet ihtilafıdır.',
  },
  {
    id: 'maliki-hakemlerin-tefrik-yetkisi',
    code: 'MI-08',
    madhhab: 'maliki',
    domain: 'Aile Hukuku',
    title: 'Aile İçi Geçimsizlikte (Şikâk) Hakemlerin Boşama Yetkisi',
    arabicTitle: 'سلطة الحكمين في التفريق للشقاق عند المالكية',
    axis: 'İbnü’l-Kâsım (Hâkim Yetkisi) vs. İbnü’l-Mâcişûn ve Bazı Mâlikîler',
    summary:
      'Eşler arasında şiddetli geçimsizlik doğduğunda tayin edilen iki hakemin, kocanın rızası olmasa dahi evliliği sona erdirme (tefrîk) yetkisinin sınırları.',
    positions: [
      {
        scholars: 'İbnü’l-Kâsım ve Mâlikî Mezhebinin Meşhur Görüşü',
        label: 'Yargısal Yetki (Hâkimlik) Görüşü',
        ruling: 'İki hakem arabuluculukta başarısız olur ve evliliğin devamının zarar doğurduğuna kanaat getirirse, eşlerin izni veya vekâleti olmasa bile boşamaya (tefrîk) hükmedebilirler.',
        evidence:
          'Nisâ 4/35 ayetinde hakemlere "hakem" (karar verici) denilmesi ve Hz. Ali ile İbn Abbas’ın hakemlere birleştirme ve ayırma yetkisi tanıyan içtihatları.',
        source: 'Sahnûn, el-Müdevvene, II, 266; Desûkî, Hâşiye, II, 343.',
      },
      {
        scholars: 'İbnü’l-Mâcişûn ve Eşheb’den Bir Nakil',
        label: 'Sınırlı Temsil / Kusur Tespiti Görüşü',
        ruling: 'Hakemler doğrudan tek başlarına boşama kararı vermeden önce kusurun kimde olduğunu tespit edip hâkimin onayına sunmalı veya eşlerden açık yetki almalıdır.',
        evidence:
          'Boşama yetkisinin aslî olarak kocaya veya hâkimin kesin yargı kararına ait olması.',
        source: 'İbn Rüşd, Bidâyetü’l-Müctehid, II, 100–102; Karâfî, ez-Zehîre, IV, 425.',
      },
    ],
    muftaBih: 'İbnü’l-Kâsım’ın hakemlere yargısal tefrîk yetkisi tanıyan görüşü Mâlikî mezhebinde meşhurdur ve 1917 Osmanlı Hukuk-ı Aile Kararnamesi (md. 130) ile pek çok modern aile kanununa ilham kaynağı olmuştur.',
    tercihReason:
      'Şiddetli geçimsizlik ve zarar altında kalan kadının yıllarca süren çıkmazdan kurtarılması ("zarar izâle olunur") bu görüşün tercih edilmesindeki temel maslahattır.',
  },
  {
    id: 'hanbeli-tek-mecliste-uc-talak',
    code: 'MI-09',
    madhhab: 'hanbeli',
    domain: 'Aile Hukuku',
    title: 'Tek Mecliste Verilen Üç Talâkın Tek mi Üç mü Sayılacağı',
    arabicTitle: 'الطلاق الثلاث بلفظ واحد بين مشهور الحنابلة وابن تيمية',
    axis: 'Hanbelî Mezhebinin Meşhur Görüşü (İbn Kudâme) vs. İbn Teymiyye & İbn Kayyim',
    summary:
      'Kocanın eşine tek bir sözle veya aynı mecliste "seni üç talâkla boşadım" demesi hâlinde kesin ayrılık (beynûnet-i kübrâ) mı yoksa tek ric’î talâk mı doğacağı tartışması.',
    positions: [
      {
        scholars: 'İmâm Ahmed’den Meşhur Rivayet, İbn Kudâme ve Buhûtî',
        label: 'Üç Talâk Vaki Olur (Meşhur Mezhep)',
        ruling: 'Tek lafızla üç boşama bid’at ve haram olmakla birlikte, söylendiği anda üç talâk birden vaki olur ve evlilik kesin olarak sona erer.',
        evidence:
          'Hz. Ömer’in halifeliği döneminde insanların boşamada aceleci davranmaları üzerine tek lafızla üç boşamayı üç olarak infaz etmesi ve dört mezhebin cumhurunun bu yönde istikrar kazanması.',
        source: 'İbn Kudâme, el-Muğnî, X, 334–339; Buhûtî, Keşşâfü’l-Kınâ’, V, 250.',
      },
      {
        scholars: 'İbn Teymiyye, İbn Kayyim el-Cevziyye ve İmâm Ahmed’den Bir Rivayet',
        label: 'Tek Ric’î Talâk Sayılır',
        ruling: 'Tek sözle veya aynı temizlik döneminde arka arkaya verilen üç boşama, Kur’an’ın öngördüğü aşamalı boşama sistemine aykırı olduğundan yalnızca bir ric’î talâk sayılır.',
        evidence:
          'Müslim’deki (Talâk, 15) İbn Abbas hadisi: "Resûlullah (s.a.v.), Ebû Bekir ve Ömer’in ilk iki yılında tek seferde üç talâk bir sayılır idi."',
        source: 'İbn Teymiyye, Mecmûu’l-Fetâvâ, XXXIII, 8–22; İbn Kayyim, Zâdü’l-Meâd, V, 241–270.',
      },
    ],
    muftaBih: 'Klasik Hanbelî kitaplarında "üç vaki olur" görüşü meşhur olmakla birlikte, çağdaş İslam aile hukuku kanunlarının büyük çoğunluğu ve Diyanet İşleri Yüksek Kurulu aile bütünlüğünü korumak adına İbn Teymiyye’nin "tek talâk" içtihadını tercih etmektedir.',
    tercihReason:
      'Öfke anında telaffuz edilen tek bir cümleyle ailenin dönüşsüz biçimde yıkılmasını önlemek ve Kur’an’ın (Bakara 2/229) tanıdığı düşünme/barışma aşamalarını korumak hedeflenir.',
  },
  {
    id: 'hanbeli-namazi-tembellikle-terk',
    code: 'MI-10',
    madhhab: 'hanbeli',
    domain: 'İbadet',
    title: 'Namazı İnkâr Etmeden Tembellikle Terk Edenin Hükmü',
    arabicTitle: 'حكم تارك الصلاة تكاسلا بين روايات الإمام أحمد',
    axis: 'İmâm Ahmed’den Gelen Birinci Rivayet (Meşhur) vs. İkinci Rivayet (İbn Kudâme / İbn Batta)',
    summary:
      'Namazın farziyetini kalben kabul ettiği hâlde sırf tembellik veya ihmalkârlıkla namazı tamamen terk eden kimsenin fıkhî ve itikadî statüsü üzerine Hanbelî mezhebi içindeki rivayet farkı.',
    positions: [
      {
        scholars: 'İmâm Ahmed’den Meşhur Rivayet (Hırakî, Merdâvî ve Müteahhirûn)',
        label: 'Zahirî Hadis Vurgusu',
        ruling: 'Namazı tamamen ve ısrarla terk eden kimse, uyarılmasına rağmen kılmamakta direnirse ağır küfür hükmüne muhatap olur (büyük tehlike).',
        evidence:
          '"Kişi ile şirk ve küfür arasındaki sınır namazı terk etmektir" (Müslim, İman, 134) ve "Bizimle onlar arasındaki ahit namazdır" (Tirmizî, İman, 9) hadislerinin zahiri.',
        source: 'Merdâvî, el-İnsâf, I, 402; Buhûtî, Keşşâfü’l-Kınâ’, II, 146.',
      },
      {
        scholars: 'İmâm Ahmed’den İkinci Rivayet, İbn Batta ve İbn Kudâme’nin Tercihi',
        label: 'Büyük Günahkâr (Fâsık) Görüşü',
        ruling: 'Farziyetini inkâr etmedikçe tembellikle namazı terk eden kimse dinden çıkmaz; ancak büyük günah (kebîre) işlemiş fâsık bir Müslümandır, cenazesi kılınır ve miras hukuku işler.',
        evidence:
          'Nisâ 4/48 ayeti ("Allah kendisine şirk koşulmasını bağışlamaz; bunun dışındaki günahları dilediği kimse için bağışlar") ve ümmetin yüzyıllardır namaz kılmayan Müslümanları Müslüman mezarlığına defnetme icmâ-ı amelîsi.',
        source: 'İbn Kudâme, el-Muğnî, III, 355–360.',
      },
    ],
    muftaBih: 'Hanbelî metinlerinde ilk rivayet mezhebin meşhur görüşü olarak zikredilse de İbn Kudâme el-Muğnî’de ikinci rivayetin (fâsık olduğu, tekfir edilmeyeceği) cumhurla uyumlu ve delil bakımından daha güçlü olduğunu savunmuştur.',
    tercihReason:
      'İbn Kudâme, hadislerdeki ağır ifadelerin namazı küçümseyip terk etmenin vahametini vurgulayan "teşdîd ve terhîb" (caydırma) üslubu taşıdığını, imanın aslının kalpteki tasdikle sabit kaldığını ifade eder.',
  },
  {
    id: 'hanefi-vakfin-luzumu',
    code: 'MI-11',
    madhhab: 'hanefi',
    domain: 'Muamelat',
    title: 'Vakfın Bağlayıcılığı (Lüzum) ve Vakıftan Dönme Yetkisi',
    arabicTitle: 'لزوم الوقف والرجوع فيه بين أبي حنيفة والصاحبين',
    axis: 'İmâm-ı A’zam Ebû Hanîfe vs. İmâmeyn (Ebû Yûsuf & Muhammed)',
    summary:
      'Bir malını hayır cihetine vakfeden kimsenin, hâkim kararı veya ölüme bağlı vasiyet bulunmaksızın bu vakıftan dönüp malı satıp satamayacağı meselesi.',
    positions: [
      {
        scholars: 'İmâm-ı A’zam Ebû Hanîfe',
        label: 'Âriyet Benzeri (Gayr-i Lâzım) Görüş',
        ruling: 'Vakıf, malı hayır yoluna tahsis etme bakımından câiz olmakla birlikte mülkiyet vâkıfta kalır; hâkim hükmü veya ölüme bağlı vasiyet olmadıkça bağlayıcı (lâzım) hâle gelmez.',
        evidence:
          'Mülkiyetin sahibi belirsiz biçimde ortada kalması aslî mülkiyet kurallarına aykırıdır; vakıf, menfaatin geçici tahsisi (âriyet) gibidir.',
        source: 'Serahsî, el-Mebsût, XII, 27–31; Merğînânî, el-Hidâye, III, 13–15.',
      },
      {
        scholars: 'Ebû Yûsuf ve İmâm Muhammed (İmâmeyn)',
        label: 'Ebedî Bağlayıcılık (Lüzum) Görüşü',
        ruling: 'Vakıf, Ebû Yûsuf’a göre mücerred sözle, İmâm Muhammed’e göre mütevelliye teslimle birlikte mülkiyetten çıkar ve ebediyen bağlayıcı (lâzım) olur; satılamaz ve miras bırakılamaz.',
        evidence:
          'Hz. Ömer’in Hayber arazisini vakfetmesi sırasında Hz. Peygamber’in "Aslını hapset, gelirini tasadduk et" (Buhârî, Şürût, 19) emri.',
        source: 'Kâsânî, Bedâyiu’s-Sanâyi’, VI, 218–221; İbn Âbidîn, Reddü’l-Muhtâr, IV, 338.',
      },
    ],
    muftaBih: 'İmâmeyn’in (özellikle kuruluş kolaylığı bakımından Ebû Yûsuf’un) vakfın bağlayıcı olduğu görüşü fetvaya esastır ve Osmanlı vakıf hukukunun temelini oluşturur.',
    tercihReason:
      'Kamu yararına tahsis edilen cami, medrese, hastane ve hayır kurumlarının kurucunun veya mirasçıların keyfî tasarrufuyla dağılmasını önlemek (hıfz-ı maslahat-ı âmme) esas alınmıştır.',
  },
  {
    id: 'safii-cehri-namazda-fatiha',
    code: 'MI-12',
    madhhab: 'safii',
    domain: 'İbadet',
    title: 'Cehrî (Sesli) Namazlarda İmama Uyanın Fâtiha Okuması',
    arabicTitle: 'قراءة الفاتحة للمأموم في الصلاة الجهرية بين القديم والجديد',
    axis: 'İmâm Şâfiî’nin Kavl-i Kadîm (Bağdat) vs. Kavl-i Cedîd (Mısır)',
    summary:
      'Sabah, akşam ve yatsı gibi imamın açıktan kıraat yaptığı namazlarda, imama uyan kimsenin (muktedî) Fâtiha sûresini okumasının rükün olup olmadığı ihtilafı.',
    positions: [
      {
        scholars: 'İmâm Şâfiî (Kavl-i Kadîm — Bağdat Dönemi)',
        label: 'İmamı Dinleme Yeterliliği',
        ruling: 'İmamın açıktan okuduğu rekâtlarda muktedînin Fâtiha’yı okuması vâcip değildir; imamın kıraatini huşû ile dinlemesi yeterlidir.',
        evidence:
          'A’râf 7/204 ("Kur’an okunduğu zaman onu dinleyin ve susun") ayeti ve "İmam okuduğunda susun" (Müslim, Salât, 62) hadisi.',
        source: 'Nevevî, el-Mecmû’, III, 364–367; Mâverdî, el-Hâvi’l-Kebîr, II, 134.',
      },
      {
        scholars: 'İmâm Şâfiî (Kavl-i Cedîd — Mısır) ve Mu’temed Şâfiî Mezhebi',
        label: 'Her Rekâtta Fâtiha’nın Rükün Oluşu',
        ruling: 'İmam ister gizli ister açıktan okusun, imama uyan kişinin her rekâtta Fâtiha sûresini sessizce okuması namazın geçerliliği için rükündür.',
        evidence:
          '"Fâtiha’yı okumayanın namazı yoktur" (Buhârî, Ezân, 95) ve Ubâde b. Sâmit’in rivayet ettiği "İmam açıktan okusa da Fâtiha dışında bir şey okumayın" (Ebû Dâvûd, Salât, 136) hadisi.',
        source: 'Şâfiî, el-Ümm, I, 128; Hatîb eş-Şirbînî, Muğni’l-Muhtâc, I, 349.',
      },
    ],
    muftaBih: 'Şâfiî mezhebinde Kavl-i Cedîd (her rekâtta muktedînin Fâtiha okuması) esah ve müftâ bihtir.',
    tercihReason:
      'İmamın Fâtiha’dan sonra verdiği kısa sekte (duraklama) esnasında muktedînin okuması, hem dinleme ayetini hem de Fâtiha hadisini cem’ (uzlaştırma) imkânı verir.',
  },
  {
    id: 'safii-muatat-satisi',
    code: 'MI-13',
    madhhab: 'safii',
    domain: 'Muamelat',
    title: 'Sözsüz Alışverişin (Bey’u’l-Muâtât) Geçerliliği',
    arabicTitle: 'حكم بيع المعاطاة بين مشهور الشافعية واختيار النووي',
    axis: 'Klasik Şâfiî Meşhuru (Sîga Şartı) vs. İmam Nevevî’nin Tercihi',
    summary:
      'Alıcı ve satıcının sözlü îcab-kabul telaffuz etmeksizin sadece fiyatı verip malı teslim almasıyla (market, fırın, otomat alışverişi) satım akdinin kurulup kurulmayacağı.',
    positions: [
      {
        scholars: 'İmâm Şâfiî’nin Zahir Metni, Şîrâzî ve İbn Hacer el-Heytemî',
        label: 'Sözlü Sîga (Îcab–Kabul) Şartı',
        ruling: 'Satım akdinin sahih olması için rızayı açıkça gösteren sözlü îcab ve kabul (sîga) şarttır; sözsüz elden ele değişim (muâtât) akdi kurmaz.',
        evidence:
          'Nisâ 4/29 ayetindeki karşılıklı rıza gizli bir kalp fiilidir; hukukî kesinlik için rızayı tartışmasız biçimde ortaya koyan lafız (sîga) gerekir.',
        source: 'Şâfiî, el-Ümm, III, 3; İbn Hacer el-Heytemî, Tuhfetü’l-Muhtâc, IV, 217.',
      },
      {
        scholars: 'İmam Nevevî, İbn Süreyc, Rûyânî ve Begavî',
        label: 'Örfen Rızayı Gösteren Muâtâtın Sıhhati',
        ruling: 'İnsanların örfen satım kabul ettiği her türlü fiilî teslim ve ödeme (muâtât), ister küçük ister büyük bedelli olsun tamamen sahihtir.',
        evidence:
          'Kur’an ve Sünnet’te satım için özel bir lafız kalıbı şart koşulmamıştır; örfün satış saydığı her fiilî değişim karşılıklı rızanın kesin delilidir.',
        source: 'Nevevî, el-Mecmû’, IX, 162–164; Hatîb eş-Şirbînî, Muğni’l-Muhtâc, II, 323.',
      },
    ],
    muftaBih: 'Mezhebin klasik metinlerinde sîga şartı meşhur zikredilse de İmam Nevevî’nin el-Mecmû’daki tercihi günlük ticaret ve modern perakende hayatında fetvaya esas alınmaktadır.',
    tercihReason:
      'Milyonlarca günlük alışverişin lafızsız yürütüldüğü ticaret örfünde muâtâtı geçersiz saymak ağır meşakkat ve umûmü’l-belvâ doğurur.',
  },
  {
    id: 'safii-tuhfe-nihaye-lems',
    code: 'MI-14',
    madhhab: 'safii',
    domain: 'İbadet',
    title: 'Abdestte Kadına Dokunma (Lems) ve Dokunulanın (Melmûs) Durumu',
    arabicTitle: 'نقض الوضوء بلمس المرأة للملموس بين القولين عند الشافعية',
    axis: 'Azhar Görüş (Her İkisinin Bozulması) vs. Kavl-i Kadîm / Mukabil Kavl',
    summary:
      'Şâfiî mezhebinde yabancı kadının tenine engelsiz dokunmanın abdesti bozacağı kabul edilmekle birlikte, kendisine dokunulan tarafın (melmûs) abdestinin bozulup bozulmayacağı tartışması.',
    positions: [
      {
        scholars: 'İmam Nevevî (Azhar), İbn Hacer el-Heytemî ve Hatîb eş-Şirbînî',
        label: 'Azhar (Her İki Tarafın Bozulması)',
        ruling: 'Arada örtü olmaksızın temas gerçekleştiğinde hem dokunanın (lâmis) hem de kendisine dokunulanın (melmûs) abdesti bozulur.',
        evidence:
          'Nisâ 4/43’teki "ev lâmestümü’n-nisâe" ifadesi karşılıklı temasa delalet eder; temas fiilî olarak her iki tarafın cildinde ortak gerçekleşir.',
        source: 'Nevevî, el-Mecmû’, II, 32; Heytemî, Tuhfetü’l-Muhtâc, I, 134; Şirbînî, Muğni’l-Muhtâc, I, 198.',
      },
      {
        scholars: 'İmâm Şâfiî’den İkinci Kavl ve Mezhep İçi Bazı Muhakkikler',
        label: 'Sadece Dokunanın Bozulması',
        ruling: 'Yalnızca kastî olarak dokunan kimsenin abdesti bozulur; kendisine gayriiradî dokunulan (melmûs) tarafın abdesti bozulmaz.',
        evidence:
          'Ayetin zahiri temas fiilini işleyen fâile (lâmis) hitap eder; özellikle Kâbe tavafı gibi izdiham hâllerinde bu kavl ciddi bir kolaylık sağlar.',
        source: 'Mâverdî, el-Hâvi’l-Kebîr, I, 197; Nevevî, el-Mecmû’, II, 33.',
      },
    ],
    muftaBih: 'Şâfiî mezhebinde azhar ve mu’temed görüş her iki tarafın abdestinin bozulmasıdır; ancak hacda kalabalık tavaf sırasında zaruret ve harac sebebiyle ikinci kavl veya diğer mezheplerin taklidine ruhsat verilir.',
    tercihReason:
      'Hükmün illeti cinsiyetler arası ten teması olarak belirlendiğinden, mu’temed görüşte fâil ile mef’ûl arasında fark gözetilmemiş, zaruret hâlleri için ise teysîr kapısı açık bırakılmıştır.',
  },
  {
    id: 'maliki-riba-illeti',
    code: 'MI-15',
    madhhab: 'maliki',
    domain: 'Muamelat',
    title: 'Gıda Maddelerinde Ribâ İlleti: İktiyât ve İddihâr Şartı',
    arabicTitle: 'علة الربا في المطعومات بين ابن القاسم وأشهب عند المالكية',
    axis: 'İbnü’l-Kâsım (Temel Gıda + Saklanabilirlik) vs. Eşheb ve Bazı Mâlikîler',
    summary:
      'Altın ve gümüş dışındaki gıda ürünlerinde ribâ-yı fadl (fazlalık faizi) yasağının hangi tarım ürünlerini kapsayacağı konusunda Mâlikî mezhebi içindeki illet ayrılığı.',
    positions: [
      {
        scholars: 'İbnü’l-Kâsım, Sahnûn ve Meşhur Mâlikî Görüşü',
        label: 'İktiyât ve İddihâr (Temel Besin + Depolanabilirlik)',
        ruling: 'Ribâ-yı fadl yalnızca insanların temel besin maddesi olan (iktiyât) ve bozulmadan uzun süre saklanabilen (iddihâr) buğday, arpa, hurma, pirinç gibi gıdalarda cereyan eder; yaş meyve ve sebzelerde cereyan etmez.',
        evidence:
          'Hadiste sayılan dört gıda maddesi (buğday, arpa, hurma, tuz) hem temel geçim gıdası hem de depolanabilir ürünlerdir; yaş sebzelerde aynı iktisadî tehlike yoktur.',
        source: 'Sahnûn, el-Müdevvene, III, 108–112; Desûkî, Hâşiye, III, 47.',
      },
      {
        scholars: 'Eşheb, İbn Vehb ve Bazı Erken Mâlikîler',
        label: 'Geniş Gıda (Mutlak Taâm) Görüşü',
        ruling: 'Ribâ-yı nesîe (vadeli değişim) bütün gıda maddelerini kapsadığı gibi, temel gıda vasfı taşıyan kuru meyve ve benzeri yenilebilir ürünlerde de ribâ ihtiyatla gözetilmelidir.',
        evidence:
          '"Yiyecek yiyecekle misli misline satılır" (Müslim, Müsâkât, 93) rivayetindeki "taâm" (yiyecek) lafzının genişliği.',
        source: 'İbn Rüşd, Bidâyetü’l-Müctehid, III, 165–169; Hattâb, Mevâhibü’l-Celîl, IV, 304.',
      },
    ],
    muftaBih: 'İbnü’l-Kâsım’ın "iktiyât ve iddihâr" (temel gıda ve saklanabilirlik) ölçütü Mâlikî mezhebinde meşhur ve müftâ bihtir.',
    tercihReason:
      'Toplumun gıda güvenliğini ve temel iaşe piyasasını spekülasyondan koruma maksadı (makâsıd), ribâ illetinin temel ve stoklanabilir gıdalarda yoğunlaşmasını gerektirir.',
  },
  {
    id: 'maliki-ticaret-mallari-zekati',
    code: 'MI-16',
    madhhab: 'maliki',
    domain: 'İbadet',
    title: 'Ticaret Mallarında Zekât: İdâre (Sürekli Dönen) vs. İhtikâr (Bekleten) Tüccar',
    arabicTitle: 'زكاة عروض التجارة بين التاجر المدير والمحتكر عند المالكية',
    axis: 'Mâlikî Mezhebi İçi Ticaret Tasnifi ve Havl (Yıl) Hesabı',
    summary:
      'Mallarını sürekli alıp satan perakendeci/toptancı (müdîr) ile malını değer artışı için yıllarca bekleten yatırımcı (muhtekir) arasındaki zekât ödeme zamanı farkı.',
    positions: [
      {
        scholars: 'İbnü’l-Kâsım ve el-Müdevvene Ekseni (Meşhur Mezhep)',
        label: 'Müdîr ve Muhtekir Ayrımı',
        ruling: 'Sürekli mal çeviren tüccar (müdîr) her yıl mevcut stok ve nakdini değerleyip zekât verir; malını değer artışı için bekleten (muhtekir) ise mal yıllarca kalsa bile ancak sattığı yıl bir defa zekât öder.',
        evidence:
          'İmâm Mâlik’in el-Muvatta’daki tatbikatı ve satılmadan yıllarca elde bekleyen gayrimenkul veya emtiada her yıl nakit zekât istemenin sermayeyi eritme (harac) riski.',
        source: 'İmam Mâlik, el-Muvatta’, I, 255; Sahnûn, el-Müdevvene, I, 315; Desûkî, Hâşiye, I, 472.',
      },
      {
        scholars: 'İbnü’l-Mâcişûn ve Bazı Mâlikî Muhakkikleri',
        label: 'Yıllık Takdirde Geniş Uygulama',
        ruling: 'Ticaret niyetiyle alınan ve piyasada kolayca nakde çevrilebilen malların her yıl değerlendirilmesi fakirlerin hakkını korumak adına daha ihtiyatlıdır.',
        evidence:
          'Ticaret mallarının her yıl zekâta tabi olduğuna dair sahâbe uygulaması ve vergi/zekât adaleti.',
        source: 'Hattâb, Mevâhibü’l-Celîl, II, 315; İbn Rüşd, Bidâyetü’l-Müctehid, II, 26.',
      },
    ],
    muftaBih: 'Mâlikî mezhebinde müdîr–muhtekir ayrımı meşhurdur; bu ayrım günümüzde durgun gayrimenkul ve uzun vadeli yatırım stoklarının zekâtında çağdaş kurullara da önemli bir perspektif sunmaktadır.',
    tercihReason:
      'Henüz nakde dönmemiş ve gelir üretmeyen durağan yatırım varlıklarından her yıl %2,5 nakit tahsil etmenin yol açacağı likidite darlığını gidermek amaçlanır.',
  },
  {
    id: 'maliki-nafaka-nedeniyle-tefrik',
    code: 'MI-17',
    madhhab: 'maliki',
    domain: 'Aile Hukuku',
    title: 'Kocanın Nafaka Ödemekten Âciz Kalması Hâlinde Kadının Boşanma Hakkı',
    arabicTitle: 'التفريق لعدم الإنفاق والإعسار في المذهب المالكي',
    axis: 'İbnü’l-Kâsım (Hemen/Kısa Mühletle Tefrîk) vs. İbnü’l-Mâcişûn ve Eşheb (Uzun Mühlet)',
    summary:
      'Kocanın fakirlik (i’sâr) veya kayıplık sebebiyle eşinin temel geçim nafakasını karşılayamaması durumunda hâkimin evliliği ne kadar süre bekletip sona erdireceği.',
    positions: [
      {
        scholars: 'İbnü’l-Kâsım ve Mâlikî Mezhebinin Meşhur Görüşü',
        label: 'Kısa Mühlet ve Ric’î Talâkla Tefrîk',
        ruling: 'Kocanın nafaka ödeyecek malı bulunmadığı sabit olursa hâkim kendisine makul kısa bir süre (örneğin bir ay) tanır; hâlâ ödeyemezse kadının talebiyle evliliği ric’î talâkla sona erdirir.',
        evidence:
          'Bakara 2/231 ("Onları zarar vermek için tutmayın") ayeti ve Saîd b. el-Müseyyeb’in nafaka veremeyen kocanın eşinden ayrılacağına dair sünnet nakli.',
        source: 'Sahnûn, el-Müdevvene, II, 175; Desûkî, Hâşiye, II, 518.',
      },
      {
        scholars: 'Eşheb, İbnü’l-Mâcişûn ve Bazı Mağrib Kadıları',
        label: 'Geniş İyileşme Süresi ve Sabır Tavsiyesi',
        ruling: 'Kocanın geçici darlık yaşaması hâlinde derhâl boşamaya gidilmemeli; imkân bulma ümidi varsa daha uzun bir mühlet (bir-iki ay veya örfe göre daha fazla) beklenmelidir.',
        evidence:
          'Talâk 65/7 ("Eli dar olan imkânı ölçüsünde harcasın; Allah güçlükten sonra kolaylık yaratacaktır") ayetinin aile birliğini koruma ruhu.',
        source: 'Hattâb, Mevâhibü’l-Celîl, IV, 200; İbn Rüşd, Bidâyetü’l-Müctehid, III, 98.',
      },
    ],
    muftaBih: 'Mâlikî mezhebinde hâkimin takdir edeceği kısa mühletin ardından nafaka aczi devam ederse tefrîk (boşama) kararı verilmesi meşhur ve mâ bihî’l-ameldir.',
    tercihReason:
      'Kadının temel yaşam ve barınma hakkının korunması (def’-i zarar), kocanın geçici iradesinden öncelikli görülür; ric’î talâk sayılması ise kocanın iddet içinde imkân bulduğunda evliliğe dönebilmesine kapı aralar.',
  },
  {
    id: 'hanbeli-fitre-nakit-kiymet',
    code: 'MI-18',
    madhhab: 'hanbeli',
    domain: 'İbadet',
    title: 'Fıtır Sadakasının (Fitre) Gıda Yerine Nakit Değer (Kıymet) Olarak Ödenmesi',
    arabicTitle: 'إخراج زكاة الفطر قيمةً بين مشهور الحنابلة واختيار ابن تيمية',
    axis: 'Hanbelî Meşhuru (İbn Kudâme, Buhûtî) vs. İbn Teymiyye’nin Hâcet ve Maslahat Görüşü',
    summary:
      'Ramazan sonunda ödenen fıtır sadakasının mutlaka hadiste zikredilen gıda maddelerinden mi verileceği yoksa fakirin ihtiyacına göre nakit para (kıymet) olarak mı ödenebileceği.',
    positions: [
      {
        scholars: 'İmâm Ahmed’in Meşhur Rivayeti, İbn Kudâme ve Buhûtî',
        label: 'Aynî Gıda Şartı (Meşhur Mezhep)',
        ruling: 'Fıtır sadakası mutlaka buğday, arpa, hurma, kuru üzüm gibi temel gıdalardan (1 sâ’) aynî olarak verilmelidir; kıymetini para olarak ödemek yeterli olmaz.',
        evidence:
          'İbn Ömer hadisinde (Buhârî, Zekât, 70) Hz. Peygamber’in fıtır sadakasını belirli gıda ölçeğiyle tayin etmesi ve "Nassla belirlenen ibadet şeklinin değiştirilemeyeceği" ilkesi.',
        source: 'İbn Kudâme, el-Muğnî, IV, 295; Merdâvî, el-İnsâf, III, 182; Buhûtî, Keşşâfü’l-Kınâ’, II, 255.',
      },
      {
        scholars: 'İbn Teymiyye ve İbn Müflih’in Naklettiği Maslahat Kaydı',
        label: 'Hâcet ve Râcih Maslahat Hâlinde Nakit Cevazı',
        ruling: 'Asıl olan gıda vermek olmakla birlikte, fakirin nakit paraya daha açık ihtiyacı (hâcet) veya belirgin bir maslahat bulunduğunda fitre nakit değer olarak da ödenebilir.',
        evidence:
          'Fıtır sadakasının hadiste beyan edilen maksadı "Bayram günü fakirleri dilenmekten müstağni kılmak"tır; şehir hayatında nakit bu gayeyi çoğu zaman daha doğrudan gerçekleştirir.',
        source: 'İbn Müflih, el-Fürû’, IV, 250; İbn Teymiyye, Mecmûu’l-Fetâvâ, XXV, 82.',
      },
    ],
    muftaBih: 'Klasik Hanbelî kitaplarında aynî gıda şartı sahîhü’l-mezheb olmakla birlikte, İbn Teymiyye’nin maslahat ve hâcet hâlinde kıymet cevazı çağdaş fetva uygulamalarında geniş karşılık bulmuştur.',
    tercihReason:
      'İbadetin şeklî lafzı ile fakiri bayram gününde sevindirme maksadı arasında denge kurulmakta; modern şehir ekonomisinde fakirin kira, ilaç veya giyim ihtiyacına nakdin daha elverişli olduğu gözetilmektedir.',
  },
  {
    id: 'hanbeli-akitlerde-iki-sart',
    code: 'MI-19',
    madhhab: 'hanbeli',
    domain: 'Muamelat',
    title: 'Satım Akdinde İki veya Daha Fazla Şart İleri Sürmek (Şürût fi’l-Bey’)',
    arabicTitle: 'اشتراط شرطين فأكثر في البيع بين روايتي الإمام أحمد',
    axis: 'İmâm Ahmed’in Meşhur Rivayeti (Tek Şart Sınırı) vs. İkinci Rivayet & İbn Teymiyye (Akit Serbestisi)',
    summary:
      'Alım-satım sözleşmesinde tarafların kendi menfaatlerine yönelik birden fazla özel şart (teslimat, montaj, garanti, bakım vb.) koşmasının geçerliliği.',
    positions: [
      {
        scholars: 'İmâm Ahmed’den Meşhur Rivayet, İbn Kudâme ve Merdâvî',
        label: 'Tek Sahih Şartla Sınırlama',
        ruling: 'Satım akdinde malın nakliyesi veya belirli bir işin yapılması gibi tek bir menfaat şartı caizdir; ancak aynı satımda iki ayrı menfaat şartı birleştirilirse (örneğin hem nakliye hem kurulum) hadis gereği geçersiz olur.',
        evidence:
          '"Bir satımda iki şart helâl değildir" (Tirmizî, Büyû’, 19; Ebû Dâvûd, Büyû’, 68) hadisinin zahiri.',
        source: 'İbn Kudâme, el-Muğnî, VI, 323–326; Merdâvî, el-İnsâf, IV, 344.',
      },
      {
        scholars: 'İmâm Ahmed’den İkinci Rivayet, İbn Teymiyye ve İbn Kayyim',
        label: 'Geniş Akit ve Şart Serbestisi',
        ruling: 'Nasslara ve akdin temel gayesine aykırı olmadığı sürece taraflar bir satım akdinde iki veya daha fazla meşru şart (garanti, bakım, nakliye, montaj) ileri sürebilirler.',
        evidence:
          '"Müslümanlar, helâli haram veya haramı helâl kılmayan şartlarına bağlıdır" (Tirmizî, Ahkâm, 17) hadisi; "iki şart" yasağı ise faize hile olan îyne satışına mahsustur.',
        source: 'İbn Müflih, el-Fürû’, VI, 160; İbn Teymiyye, Mecmûu’l-Fetâvâ, XXIX, 132–155.',
      },
    ],
    muftaBih: 'Klasik Hanbelî meşhurunda tek şart sınırı zikredilse de çağdaş ticaret sözleşmeleri ve İslam finans standartlarında İbn Teymiyye’nin şart serbestisi tercihi yaygın biçimde benimsenmektedir.',
    tercihReason:
      'Muamelat alanında "asıl olan ibâha ve rızadır" ilkesi, modern ticaretin gerektirdiği çok katmanlı garanti, teknik servis ve teslimat şartlarının fıkhî meşruiyetini temellendirir.',
  },
  {
    id: 'hanbeli-teverruk-hukmu',
    code: 'MI-20',
    madhhab: 'hanbeli',
    domain: 'Muamelat',
    title: 'Nakit İhtiyacı İçin Teverruk (Üçüncü Kişiye Satış) İşleminin Hükmü',
    arabicTitle: 'حكم التورق بين مشهور الحنابلة واختيار ابن تيمية وابن القيم',
    axis: 'Hanbelî Meşhuru (Merdâvî, Buhûtî: Mubah) vs. İbn Teymiyye & İbn Kayyim (Kerâhet / Haram)',
    summary:
      'Nakit paraya ihtiyaç duyan kimsenin bir malı vadeli olarak satın alıp, ilk satıcı dışındaki üçüncü bir tarafa peşin fiyatla satarak likidite sağlamasının (bireysel teverruk) fıkhî statüsü.',
    positions: [
      {
        scholars: 'İmâm Ahmed’den Meşhur Rivayet, Merdâvî ve Buhûtî',
        label: 'Mubah Görüşü (Sahîhü’l-Mezheb)',
        ruling: 'Mal ilk satıcıya geri satılmadığı (îyne olmadığı) ve gerçek mülkiyet devri gerçekleştiği sürece, nakit elde etmek amacıyla üçüncü kişiye peşin satış yapmak (teverruk) mubahtır.',
        evidence:
          'Bakara 2/275 ("Allah alışverişi helâl kıldı") ayetinin umûmu ve iki ayrı bağımsız satım akdinde rükünlerin eksiksiz bulunması.',
        source: 'Merdâvî, el-İnsâf, IV, 337; Buhûtî, Keşşâfü’l-Kınâ’, III, 186.',
      },
      {
        scholars: 'İmâm Ahmed’den Diğer Rivayet, İbn Teymiyye ve İbn Kayyim',
        label: 'Sedd-i Zerâi’ Gereği Mekruh / Haram Görüşü',
        ruling: 'Müşterinin maksadı malı kullanmak veya ticaretini yapmak değil, sırf fazla borç karşılığı daha az nakit elde etmek olduğundan teverruk faizli borca benzer bir darda kalan satışıdır (bey’u’l-muztar) ve meşru değildir.',
        evidence:
          'Hz. Ömer b. Abdülaziz’in "Teverruk ribânın kardeşidir" sözü ve akitlerde lafızdan ziyade gerçek maksada itibar edilmesi (sedd-i zerâi’).',
        source: 'İbn Müflih, el-Fürû’, VI, 148; İbn Teymiyye, Mecmûu’l-Fetâvâ, XXIX, 442.',
      },
    ],
    muftaBih: 'Hanbelî mezhebinde bireysel (gerçek) teverruk sahîhü’l-mezheb olarak mubah kabul edilirken; İslam Fıkıh Akademisi (Mecma’u’l-Fıkhi’l-İslâmî) bankalarca organize edilen şeklî "organize teverruk" işlemini İbn Teymiyye’nin gerekçeleriyle caiz görmemiştir.',
    tercihReason:
      'Gerçek mal ticareti ile şeklî likidite hilesi arasındaki çizginin korunması, İslam iktisadında reel ekonomi bağının kopmaması açısından hayati önem taşır.',
  },
  ...MEZHEP_ICI_HANEFI_EK,
  ...MEZHEP_ICI_SAFII_EK,
  ...MEZHEP_ICI_MALIKI_EK,
  ...MEZHEP_ICI_HANBELI_EK,
];

export const TERCIH_TERM_GROUPS: TercihTermGroup[] = [
  {
    madhhab: 'hanefi',
    terms: [
      {
        term: 'Zâhirü’r-Rivâye',
        meaning: 'İmâm Muhammed’in altı temel kitabıyla mütevâtir/meşhur yolla gelen en güvenilir Hanefî görüşleri.',
      },
      {
        term: 'Şeyhayn / İmâmeyn / Tarafeyn',
        meaning: 'Şeyhayn: Ebû Hanîfe + Ebû Yûsuf; İmâmeyn: Ebû Yûsuf + Muhammed; Tarafeyn: Ebû Hanîfe + Muhammed.',
      },
      {
        term: 'Müftâ Bih',
        meaning: 'Mezhep içi farklı görüşler arasından zamanın şartı ve delil gücüyle fetvaya esas seçilen görüş.',
      },
    ],
  },
  {
    madhhab: 'safii',
    terms: [
      {
        term: 'Kavl-i Kadîm · Kavl-i Cedîd',
        meaning: 'İmâm Şâfiî’nin Bağdat dönemi (Kadîm) ve Mısır dönemi (Cedîd) içtihatları; istisnalar hariç Cedîd esastır.',
      },
      {
        term: 'Azhar · Meşhur',
        meaning: 'İmâm Şâfiî’nin iki farklı görüşü arasında delili güçlü olana Azhar (karşıtı kavî ise) veya Meşhur denir.',
      },
      {
        term: 'Esah · Sahîh',
        meaning: 'Mezhep müçtehitlerinin (ashâbü’l-vücûh) çıkardığı iki vecih arasından tercih edilen görüş.',
      },
    ],
  },
  {
    madhhab: 'maliki',
    terms: [
      {
        term: 'Meşhûr · Râcih',
        meaning: 'Meşhûr: mezhepte en çok âlimin benimsediği görüş; Râcih: delil bakımından daha kuvvetli görülen görüş.',
      },
      {
        term: 'Mâ Bihî’l-Amel',
        meaning: 'Mağrib/Endülüs yargı ve fetva geleneğinde fiilen uygulamaya esas alınan yerleşik içtihat.',
      },
      {
        term: 'el-Müdevvene Önceliği',
        meaning: 'İbnü’l-Kâsım’ın İmâm Mâlik’ten aktardığı görüşler, mezhep içi tercihte birincil referans kabul edilir.',
      },
    ],
  },
  {
    madhhab: 'hanbeli',
    terms: [
      {
        term: 'Rivâyet · Vecih',
        meaning: 'Rivâyet: bizzat İmâm Ahmed’den gelen nakiller; Vecih: Hanbelî ashâbının çıkardığı içtihatlar.',
      },
      {
        term: 'Sahîhü’l-Mezheb (Meşhûr)',
        meaning: 'Merdâvî (el-İnsâf), Haccâvî ve İbnü’n-Neccâr’ın tahrîriyle mezhepte kesinleşen müftâ bih görüş.',
      },
      {
        term: 'İhtiyârât (Tercihler)',
        meaning: 'İbn Teymiyye ve İbn Kayyim’in delil gücüne dayanarak mezhep meşhurundan ayrıldığı özgün tercihleri.',
      },
    ],
  },
];
