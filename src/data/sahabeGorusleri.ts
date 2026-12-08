import type { MadhhabId, SahabeDebate, SahabeProfile, SahabeRegion } from '../types/fiqh';
import { SAHABE_FETVALARI_EK } from './sahabeFetvalariEk';
import { SAHABE_IHTILAFLARI_EK } from './sahabeIhtilaflariEk';

const BASE_SAHABE_PROFILES: SahabeProfile[] = [
  {
    id: 'hz-omer',
    name: 'Hz. Ömer b. el-Hattâb',
    fullName: 'Ebû Hafs Ömer b. el-Hattâb el-Adevî el-Kureşî (r.a.)',
    arabicName: 'عمر بن الخطاب رضي الله عنه',
    epithet: 'el-Fârûk · Makâsıd ve Maslahat Fıkhının Öncüsü',
    deathHijri: 'v. 23',
    deathMiladi: '644',
    region: 'Medîne',
    fatwaRank: 'Müksirûn (En Çok Fetva Veren 7 Sahâbî)',
    methodologySummary:
      'Nassların illet ve makâsıdını gözeten, kamu maslahatını ve kurumsal adaleti esas alan şûrâ merkezli içtihat.',
    biography:
      'İkinci râşid halife olan Hz. Ömer, fetihlerle genişleyen İslam toplumunun idarî, malî, cezaî ve medenî hukuk kurumlarını tesis etmiştir. Kendisinden önceki tatbikatı yalnızca lafız düzeyinde değil, nassların teşrî gayesi (makâsıd) ve değişen sosyo-ekonomik şartlar ışığında yorumlamış; kritik meselelerde ashâbın ileri gelenleriyle istişare ederek icmâ-i sahâbenin teşekkülüne öncülük etmiştir.',
    keyPrinciples: [
      'Nassların lafzıyla birlikte teşrî gayesini ve illetini (ta‘lîl) araştırmak',
      'Umumî maslahat ve kamu düzenini (siyâset-i şer‘iyye) bireysel menfaate öncelemek',
      'Kıtlık ve zaruret gibi olağanüstü hâllerde ceza infazında şüphe ve zaruret ilkesini işletmek',
      'Önemli kazâî kararları şûrâ meclisinde müzakere ederek istikrarlı içtihat oluşturmak',
    ],
    tabiunChain: 'Saîd b. el-Müseyyeb · Şüreyh el-Kâdî · Mesrûk · İbn Şihâb ez-Zührî',
    madhhabLegacy:
      'Özellikle Mâlikî maslahat doktrini, Hanefî istihsan ve kamu hukuku ile Hanbelî siyâset-i şer‘iyye geleneğinin temel kurucu kaynağıdır.',
    opinions: [
      {
        id: 'shb-omer-1',
        code: 'SHB-01',
        domain: 'Muamelat',
        title: 'Sevâd Arazisinin Gazilere Taksim Edilmeyip Harâca Bağlanması',
        arabicTitle: 'عدم قسمة أرض السواد وفرض الخراج عليها',
        reception: 'Cumhur Benimsedi',
        ruling:
          'Irak (Sevâd) ve Şam’ın sulh/fetih yoluyla alınan verimli tarım arazilerini fatih askerlere mülk olarak dağıtmak yerine, İslam devletinin gelecek nesillerinin ortak vakfı (fey) sayarak yerli çiftçilerin elinde harâc vergisi karşılığında bırakmıştır.',
        evidenceAndMethod:
          'Haşr Sûresi 59/7–10 ayetlerindeki “onlardan sonra gelecek olanlar için de hak vardır” ifadesini delil getirerek, arazinin birkaç nesil içinde tükenmesinin sınır güvenliği ve kamu maliyesini çökerteceğini savunmuştur. Hz. Ali, Muâz ve Osman’ın desteğiyle istişare sonucu karar kesinleşmiştir.',
        madhhabReflection:
          'Hanefî, Mâlikî ve Hanbelîler fethedilen arazide devlet başkanının taksim veya harâc-vakıf arasında kamu yararına göre muhayyer olduğunu kabul etmiştir. İmam Şâfiî ise asıl kuralın taksim olduğunu, ancak gazilerin rızasıyla vakfedilebileceğini söylemiştir.',
        classicalSource: 'Ebû Yûsuf, Kitâbü’l-Harâc, s. 24–28; Yahyâ b. Âdem, el-Harâc, s. 41',
        linkedKaideId: 'kaide-58',
      },
      {
        id: 'shb-omer-2',
        code: 'SHB-02',
        domain: 'Aile Hukuku',
        title: 'Tek Mecliste Söylenen Üç Talâkın Üç Olarak Geçerli Sayılması',
        arabicTitle: 'إمضاء الطلاق الثلاث بلفظ واحد',
        reception: 'Cumhur Benimsedi',
        ruling:
          'İnsanların boşama hususunda aceleci ve sorumsuz davranmaya başlaması üzerine, bir lafızda veya tek mecliste verilen üç talâkı üç bâin talâk olarak infaz etmiştir.',
        evidenceAndMethod:
          'Hz. Peygamber ve Hz. Ebû Bekir dönemlerinde tek meclisteki üç talâkın bir sayıldığına dair rivayet bulunmakla birlikte, Hz. Ömer aile kurumunu koruma ve boşama yetkisinin suistimalini önleme gayesiyle sedd-i zerâi ve ta‘zîrî siyâset-i şer‘iyye işletmiştir.',
        madhhabReflection:
          'Dört mezhebin (Hanefî, Şâfiî, Mâlikî, Hanbelî) cumhuru bu uygulamayı esas alarak tek mecliste üç talâkı üç saymıştır. İbn Teymiyye, İbn Kayyim ve çağdaş İslam aile kanunlarının çoğu ise İbn Abbâs rivayetini tercih ederek tek talâk saymıştır.',
        classicalSource: 'Müslim, Talâk, 15; İbn Ebî Şeybe, el-Musannef, IV, 62',
        linkedMeseleId: 'sartli-ve-taliki-talak',
      },
      {
        id: 'shb-omer-3',
        code: 'SHB-03',
        domain: 'Miras Hukuku',
        title: 'Ömeriyyeteyn (Garrâveyn) Meselesinde Anneye Kalanın Üçte Biri',
        arabicTitle: 'مسألة العمريتين وإعطاء الأم ثلث الباقي',
        reception: 'Cumhur Benimsedi',
        ruling:
          'Mirasçı olarak yalnızca eş (koca veya zevce), anne ve baba kaldığında anneye bütün terekenin değil, eşin payı çıkarıldıktan sonra kalanın üçte birinin verilmesine hükmetmiştir.',
        evidenceAndMethod:
          'Anneye tüm terekenin 1/3’ü verilseydi kocanın 1/2 aldığı durumda babanın payı 1/6’ya düşecek, böylece eşit derecedeki kadın erkekten iki kat fazla almış olacaktı. Hz. Ömer, Kur’ân’ın genel miras dengesini (Nisâ 4/11) koruyarak “sülüs-i bâkî” içtihadını tesis etmiştir.',
        madhhabReflection:
          'Dört Sünnî mezhebin tamamı (Hanefî, Şâfiî, Mâlikî, Hanbelî) Hz. Ömer, Hz. Osman, Zeyd b. Sâbit ve İbn Mes‘ûd’un bu içtihadını benimsemiştir. Yalnızca Abdullah b. Abbâs ayetin zahirine dayanarak annenin tüm terekenin 1/3’ünü alacağını savunmuştur.',
        classicalSource: 'Beyhakî, es-Sünenü’l-Kübrâ, VI, 228; Serahsî, el-Mebsût, XXIX, 152',
        linkedMeseleId: 'omeriyyeteyn-garraveyn-meselesi',
      },
      {
        id: 'shb-omer-4',
        code: 'SHB-04',
        domain: 'Usûl & Metodoloji',
        title: 'Kıtlık Yılında (Âmü’r-Remâde) Hırsızlık Haddinin Uygulanmaması',
        arabicTitle: 'درء حد السرقة في عام الرمادة',
        reception: 'İcmâ ile Benimsendi',
        ruling:
          'Hicrî 18. yıldaki şiddetli kıtlık döneminde açlık sebebiyle yiyecek çalan kimselere el kesme (hırsızlık) haddini uygulamamış; hatta kölelerini aç bırakan efendiyi tazminata mahkûm etmiştir.',
        evidenceAndMethod:
          'Bu karar nassın askıya alınması değil, hırsızlık haddinin şer‘î şartlarının (zaruret ve şüphenin bulunmaması) gerçekleşmemesi sebebiyledir. “Hadleri şüphelerle düşürünüz” ilkesi ile “zaruretler memnû olan şeyleri mubah kılar” kaidesinin en parlak tatbikidir.',
        madhhabReflection:
          'Dört mezhep de açlık ve hayati zaruret (ıztırar) hâlinde yiyecek alan kimseye had uygulanmayacağında ittifak etmiştir; çağdaş ceza ve makâsıd çalışmalarında hukukî şartların gerçekleşmesinin nassın ruhuyla ilişkisine örnek gösterilir.',
        classicalSource: 'Abdürrezzâk, el-Musannef, X, 242; İbn Kayyim, İ‘lâmü’l-Muvakkiîn, III, 17',
        linkedKaideId: 'kaide-21',
      },
    ],
  },
  {
    id: 'hz-ali',
    name: 'Hz. Ali b. Ebî Tâlib',
    fullName: 'Ebü’l-Hasen Ali b. Ebî Tâlib el-Hâşimî el-Kureşî (r.a.)',
    arabicName: 'علي بن أبي طالب رضي الله عنه',
    epithet: 'Akda’s-Sahâbe · Kazâ ve Muhakeme Hukukunun İmamı',
    deathHijri: 'v. 40',
    deathMiladi: '661',
    region: 'Kûfe',
    fatwaRank: 'Müksirûn (En Çok Fetva Veren 7 Sahâbî)',
    methodologySummary:
      'Keskin hukukî muhakeme, ayetler arası sistematik bütünlük (tefsîrü’l-Kur’ân bi’l-Kur’ân), delil-karîne tahlili ve ahlâkî tazmin sorumluluğu.',
    biography:
      'Hz. Peygamber tarafından Yemen’e kadı olarak gönderilen ve ashâb arasında yargılama becerisiyle (“En iyi hüküm vereniniz Ali’dir”) temayüz eden dördüncü halifedir. Hilafeti döneminde Kûfe’ye yerleşmesiyle Irak fıkıh geleneğinin ikinci büyük sütunu olmuş; ceza, tazminat, miras ve ispat hukukunda ince kıyaslarıyla derin iz bırakmıştır.',
    keyPrinciples: [
      'İki farklı ayeti birleştirerek yeni hukukî sınırlar (ör. hamilelikte asgari 6 ay) istinbat etmek',
      'İspat ve yargılamada tanıkları ayrı ayrı dinleyerek çelişkileri ortaya çıkarmak',
      'Kamu güvenini ilgilendiren mesleklerde (sanatkâr ve işçiler) maslahat gereği tazmin sorumluluğu öngörmek',
      'Ceza hukukunda benzer suçun cezasına kıyas yoluyla caydırıcı had ölçüsü belirlemek',
    ],
    tabiunChain: 'Şüreyh el-Kâdî · Abîde es-Selmânî · Hâris el-A‘ver · Muhammed b. el-Hanefiyye',
    madhhabLegacy:
      'Kûfe fıkhı üzerinden Hanefî mezhebine, ayrıca ceza ve tazminat hukukunda Mâlikî ve Hanbelî içtihatlarına doğrudan kaynaklık etmiştir.',
    opinions: [
      {
        id: 'shb-ali-1',
        code: 'SHB-05',
        domain: 'Muamelat',
        title: 'Zenaatkârların (Ecîr-i Müşterek) Müşteri Malından Tazmin Sorumluluğu',
        arabicTitle: 'تضمين الصناع والأجير المشترك',
        reception: 'Cumhur Benimsedi',
        ruling:
          'Terzi, boyacı, kuyumcu gibi herkese iş yapan zenaatkârların (ecîr-i müşterek) ellerindeki müşteri malları telef olduğunda, kaçınılmaz mücbir sebep dışında tazminle sorumlu olacaklarına hükmetmiştir.',
        evidenceAndMethod:
          '“İnsanların işlerini ancak bu düzeltir” (لا يصلح الناس إلا ذاك) sözüyle açık bir maslahat ve istihsan gerekçesi ortaya koymuştur. Aksi takdirde zenaatkârların ihmali ve suistimali ispat edilemeyeceğinden piyasa güvenliği zedelenecektir.',
        madhhabReflection:
          'İmam Ebû Yûsuf, İmam Muhammed (Hanefîlerde müftâ bih görüş) ve Mâlikîler Hz. Ali’nin bu kavlini benimsemiştir. Ebû Hanîfe ve İmam Şâfiî ise asıl kural olan emanet hükmünü (kasıt/kusur yoksa tazmin yok) korumuştur.',
        classicalSource: 'Beyhakî, es-Sünenü’l-Kübrâ, VI, 122; Serahsî, el-Mebsût, XV, 103',
        linkedKaideId: 'kaide-19',
      },
      {
        id: 'shb-ali-2',
        code: 'SHB-06',
        domain: 'Aile Hukuku',
        title: 'Hamileliğin Asgari Süresinin Altı Ay Olarak İstinbat Edilmesi',
        arabicTitle: 'استنباط أقل مدة الحمل بستة أشهر',
        reception: 'İcmâ ile Benimsendi',
        ruling:
          'Evlendikten altı ay sonra doğum yapan bir kadına zina cezası verilmesini engelleyerek, nesebin sahih olduğunu ve hamileliğin en kısa süresinin altı ay olduğunu Kur’ân ayetlerinden delillendirmiştir.',
        evidenceAndMethod:
          'Ahkâf 46/15 ayetindeki “Taşınması ve sütten kesilmesi otuz aydır” ifadesi ile Lokmân 31/14 ayetindeki “Sütten kesilmesi iki yıl (24 ay) içindedir” ifadesini birleştirip çıkararak (30 − 24 = 6 ay) hukukî süreye ulaşmıştır.',
        madhhabReflection:
          'Dört Sünnî mezhebin tamamı bu istinbatı icmâ ile kabul etmiş; evlilikten en az 6 kamerî ay sonra doğan çocuğun nesebinin kocaya bağlanacağını fıkıh kanunu hâline getirmiştir.',
        classicalSource: 'Mâlik, el-Muvatta’, Hudûd, 11; İbn Kudâme, el-Muğnî, IX, 117',
      },
      {
        id: 'shb-ali-3',
        code: 'SHB-07',
        domain: 'Miras Hukuku',
        title: 'Minberiyye Meselesinde Avl İle Payların 24’ten 27’ye Yükseltilmesi',
        arabicTitle: 'المسألة المنبرية والعول من أربعة وعشرين إلى سبعة وعشرين',
        reception: 'Cumhur Benimsedi',
        ruling:
          'Kûfe minberinde hutbe okurken kendisine zevce, anne, baba ve iki kız mirasçı kalan bir tereke sorulduğunda derhal “Zevcenin sekizde biri dokuzda bir oldu” (صار ثمنها تسعاً) diyerek avl hesabını yapmıştır.',
        evidenceAndMethod:
          'Asl-ı mes’ele 24 iken zevce 3, anne 4, baba 4 ve iki kız 16 pay tutarak toplam 27’ye ulaşır. Hz. Ali, borçlunun iflasında alacaklıların garâmet (orantılı kesinti) ilkesine kıyasla zevcenin payını 3/27 (1/9) olarak anında hesaplamıştır.',
        madhhabReflection:
          'Dört mezhebin tamamı Minberiyye meselesini ve avl usûlünü aynen kabul etmiştir; ferâiz kitaplarında Hz. Ali’nin hazırcevap hukuk zekâsının klasik örneği olarak okutulur.',
        classicalSource: 'İbn Ebî Şeybe, el-Musannef, VI, 250; Secâvendî, es-Sirâciyye, s. 24',
        linkedMeseleId: 'avl-ve-redd-uygulamasi',
      },
      {
        id: 'shb-ali-4',
        code: 'SHB-08',
        domain: 'Usûl & Metodoloji',
        title: 'İçki İçme Haddinin İftira (Kazf) Cezasına Kıyasla 80 Değnek Belirlenmesi',
        arabicTitle: 'القياس في حد الشرب بثمانين جلدة',
        reception: 'Cumhur Benimsedi',
        ruling:
          'Hz. Ömer’in istişare meclisinde, sarhoş olan kimsenin hezeyan edip başkalarına iftira atacağını belirterek içki haddinin iftira haddi olan 80 değnek olmasını teklif etmiştir.',
        evidenceAndMethod:
          '“Kişi içince sarhoş olur, sarhoş olunca saçmalar, saçmalayınca iftira atar; iftira cezası ise seksen değnektir” diyerek sebep–sonuç zinciri ve sedd-i zerâi kıyası kurmuştur.',
        madhhabReflection:
          'Hanefî, Mâlikî ve Hanbelî mezheplerinde içki haddi 80 değnek olarak benimsenmiştir. İmam Şâfiî ise Hz. Peygamber dönemindeki tatbikata dayanarak aslî haddin 40 değnek olduğunu, fazlasının devlet başkanının ta‘zîri olduğunu söylemiştir.',
        classicalSource: 'Mâlik, el-Muvatta’, Eşribe, 1; Beyhakî, es-Sünenü’l-Kübrâ, VIII, 319',
      },
    ],
  },
  {
    id: 'hz-aise',
    name: 'Hz. Âişe bint Ebî Bekir',
    fullName: 'Ümmü’l-Mü’minîn Âişe bint Ebî Bekir es-Sıddîk (r.a.)',
    arabicName: 'أم المؤمنين عائشة بنت أبي بكر رضي الله عنها',
    epithet: 'Fakîhatü’n-Nisâ · Rivayet Tenkidi ve İstidrâk İlminin Öncüsü',
    deathHijri: 'v. 58',
    deathMiladi: '678',
    region: 'Medîne',
    fatwaRank: 'Müksirûn (En Çok Fetva Veren 7 Sahâbî)',
    methodologySummary:
      'Haber-i vâhidleri Kur’ân’ın küllî ilkelerine, sünnetin bütününe ve akıl-vakıa ölçüsüne arz eden tenkitçi fıkıh metodolojisi.',
    biography:
      'Fıkıh, hadis, tefsir, ferâiz ve Arap şiirinde derin birikime sahip olan Hz. Âişe, Medîne’de yarım asra yakın süreyle büyük sahâbîlerin dahi danıştığı en yüksek fetva mercilerinden biri olmuştur. Diğer sahâbîlerin eksik veya bağlamından kopuk naklettiği rivayetlere yaptığı ilmî düzeltmeler (istidrâkât), Zerkeşî’nin el-İcâbe gibi müstakil eserlerine konu olmuştur.',
    keyPrinciples: [
      'Ahad rivayetleri Kur’ân’ın açık ve küllî prensiplerine arz ederek değerlendirmek',
      'İbadet ve aile hukukunda kolaylık (teysîr) ve nebevî tatbikatın maksadını gözetmek',
      'Hadislerin söylenme bağlamını (sebeb-i vürûd) dikkate alarak hatalı genellemeleri önlemek',
      'Aile ve şahsî sorumluluk alanında kadın haklarını ve bireysel ceza sorumluluğunu savunmak',
    ],
    tabiunChain: 'Urve b. ez-Zübeyr · Kâsım b. Muhammed · Amre bint Abdurrahman',
    madhhabLegacy:
      'Metin tenkidi yöntemi Hanefî usûlünde “haber-i vâhidin Kur’ân’a arzı” ilkesini beslemiş; aile ve ibadet fetvaları Medîne fıkhına (Mâlikî ve Şâfiî) yön vermiştir.',
    opinions: [
      {
        id: 'shb-aise-1',
        code: 'SHB-09',
        domain: 'Usûl & Metodoloji',
        title: 'Ölünün Ailesinin Ağlamasıyla Azap Görmeyeceği İstidrâki',
        arabicTitle: 'استدراك عائشة في أن الميت لا يعذب ببكاء أهله',
        reception: 'Cumhur Benimsedi',
        ruling:
          'İbn Ömer’in “Ölü, ailesinin kendisine ağlamasıyla azap görür” rivayetini reddederek, kimsenin başkasının günahından sorumlu tutulamayacağını açıklamıştır.',
        evidenceAndMethod:
          '“Hiçbir günahkâr başkasının günah yükünü yüklenmez” (En‘âm 6/164) ayetini delil getirmiş; Hz. Peygamber’in sözünün, ailesi başında ağlayan bir Yahudi cenazesi hakkındaki özel bir gözlem olduğunu (sebeb-i vürûd) ortaya koymuştur.',
        madhhabReflection:
          'Usûl âlimleri bu istidrâki, haber-i vâhidin Kur’ân’ın muhkem ilkeleriyle ve rivayet bağlamıyla birlikte okunması gerektiğinin temel delili saymıştır; İmam Şâfiî ve cumhur bu yorumla rivayetleri te’lif etmiştir.',
        classicalSource: 'Buhârî, Cenâiz, 33; Zerkeşî, el-İcâbe li-îrâdi mâ istedrekethü Âişe, s. 96',
      },
      {
        id: 'shb-aise-2',
        code: 'SHB-10',
        domain: 'Aile Hukuku',
        title: 'Nikahta Kadının Evlenme Ehliyeti ve Velinin Rolü',
        arabicTitle: 'موقف عائشة من ولاية النكاح وتزويج بنت أخيها',
        reception: 'Mezhepler Arası Bölünme',
        ruling:
          'Kardeşi Abdurrahman’ın kızı Hafsa’nın nikâh müzakeresini ve akdini bizzat yönetmiş, velinin rızası kadar kadının serbest iradesi ve denkliğin (kefâet) esas olduğunu fiilen göstermiştir.',
        evidenceAndMethod:
          'Hz. Âişe’den hem “Velisiz nikâh olmaz” hadisi hem de yeğeninin nikâhında bizzat akdi kurduğuna dair uygulama nakledilmiştir. Bu durum, velayetin baskı aracı değil koruyucu bir denetim mekanizması olduğuna işaret eder.',
        madhhabReflection:
          'Hanefîler Hz. Âişe’nin bu fiilî tatbikatını delil göstererek bâliğa kadının kendi nikâhını akdedebileceğini savunmuş; Mâlikî, Şâfiî ve Hanbelîler ise onun akdin icrasını değil ön sözleşmesini (hitbe) yaptığını belirterek veliyi şart koşmuştur.',
        classicalSource: 'Mâlik, el-Muvatta’, Nikâh, 2; Serahsî, el-Mebsût, V, 11',
        linkedMeseleId: 'nikahta-velinin-izni',
      },
      {
        id: 'shb-aise-3',
        code: 'SHB-11',
        domain: 'İbadet',
        title: 'Seferde Namazı Tam Kılma Ruhsatı ve Şartları',
        arabicTitle: 'إتمام الصلاة في السفر عند عائشة',
        reception: 'Mezhepler Arası Bölünme',
        ruling:
          'Yolculukta namazları kısaltmanın (kasr) bir zorunluluk değil kolaylık ruhsatı olduğunu belirterek, seferdeyken namazlarını tam (dört rekât) kılmanın caiz olduğunu uygulamıştır.',
        evidenceAndMethod:
          'Nisâ 4/101 ayetindeki “kısaltmanızda size bir günah yoktur” ifadesinin ruhsat bildirdiğini, zorluk bulunmadığında tam kılmanın da sahih olduğunu değerlendirmiştir.',
        madhhabReflection:
          'İmam Şâfiî ve İmam Ahmed (bir rivayette) kasrın ruhsat olduğu ve tam kılmanın caiz olduğu noktasında Hz. Âişe ile paralel görüştedir. Hanefîler ise kasrı azîmet (vâcip) görerek seferde tam kılmayı mekruh saymıştır.',
        classicalSource: 'Beyhakî, es-Sünenü’l-Kübrâ, III, 144; İbn Hazm, el-Muhallâ, IV, 267',
        linkedMeseleId: 'seferilik-ve-kasr',
      },
      {
        id: 'shb-aise-4',
        code: 'SHB-12',
        domain: 'Muamelat',
        title: 'Îne Satışının (Hîleli Faiz) Geçersizliği ve Kınanması',
        arabicTitle: 'تحريم بيع العينة عند عائشة',
        reception: 'Mezhepler Arası Bölünme',
        ruling:
          'Zeyd b. Erkam’ın bir malı vadeli olarak 800 dirheme satıp ardından peşin 600 dirheme geri almasını (îne satışı) duyduğunda, bu işlemin faize kılıf teşkil ettiğini belirterek şiddetle reddetmiştir.',
        evidenceAndMethod:
          'Akitlerde şeklî geçerliliğin arkasındaki gizli faiz niyetini (sedd-i zerâi ve maksat ilkesi) esas alarak, iki peş peşe satışın gerçekte 600 karşılığı 800 vadeli borçlanma olduğunu vurgulamıştır.',
        madhhabReflection:
          'Hanefî, Mâlikî ve Hanbelîler îne satışını haram ve geçersiz sayarak Hz. Âişe’nin içtihadını benimsemiştir. İmam Şâfiî ise akdin zahirî rükünleri tamam olduğu için hukuken geçerli, ancak niyet bakımından kerih olduğunu söylemiştir.',
        classicalSource: 'Dârekutnî, es-Sünen, III, 52; İbn Kayyim, İ‘lâmü’l-Muvakkiîn, III, 179',
        linkedMeseleId: 'bey-bil-vefa',
      },
    ],
  },
  {
    id: 'ibn-mesud',
    name: 'Abdullah b. Mes‘ûd',
    fullName: 'Ebû Abdirrahmân Abdullah b. Mes‘ûd el-Hüzelî (r.a.)',
    arabicName: 'عبد الله بن مسعود رضي الله عنه',
    epithet: 'Kûfe Fıkıh Mektebinin Müessisi · Ehl-i Re’yin Öncüsü',
    deathHijri: 'v. 32',
    deathMiladi: '652–653',
    region: 'Kûfe',
    fatwaRank: 'Müksirûn (En Çok Fetva Veren 7 Sahâbî)',
    methodologySummary:
      'Nassları ta‘lîl eden, kıyas ve re’y yöntemini sistemli biçimde kullanan ve Irak (Kûfe) fıkıh okulunun temelini atan içtihat çizgisi.',
    biography:
      'İlk Müslümanlardan olan ve uzun yıllar Hz. Peygamber’in yakın hizmetinde bulunan Abdullah b. Mes‘ûd, Hz. Ömer tarafından Kûfe’ye muallim ve hazine sorumlusu olarak gönderilmiştir. Kûfe’de yetiştirdiği Alkame, Esved ve Mesrûk gibi büyük tâbiûn fakihleri aracılığıyla Hanefî mezhebinin doğrudan kurucu fıkıh mirasını teşkil etmiştir.',
    keyPrinciples: [
      'Kitap ve Sünnette açık hüküm bulunmayan meselelerde kıyasa ve isabetli re’ye (içtihat) başvurmak',
      'Kur’ân’ın şâz da olsa meşhur kıraatlerini (ör. yemin kefaretinde “mütetâbiât”) tefsirî delil olarak kullanmak',
      'İbadetlerde sabit ve düzenli sünnet uygulamalarını ihtiyatlı biçimde korumak',
      'Zekât ve malî yükümlülüklerde fakirin ihtiyacını ve mali gücü dengelemek',
    ],
    tabiunChain: 'Alkame b. Kays → İbrâhim en-Nehaî → Hammâd b. Ebî Süleyman → İmam Ebû Hanîfe',
    madhhabLegacy:
      'Hanefî mezhebinin birincil sahâbe kaynağıdır; el-Mebsût ve el-Hidâye’deki pek çok tercih doğrudan İbn Mes‘ûd’un Kûfe rivayetlerine dayanır.',
    opinions: [
      {
        id: 'shb-mesud-1',
        code: 'SHB-13',
        domain: 'İbadet',
        title: 'Yemin Kefareti Orucunun Peş Peşe (Tetâbu‘ ile) Tutulması',
        arabicTitle: 'اشتراط التتابع في صيام كفارة اليمين',
        reception: 'Hanefîler Benimsedi',
        ruling:
          'Yeminini bozup maddi kefaret ödeyemeyen kimsenin tutacağı üç günlük orucun ara vermeden peş peşe (mütetâbi‘) tutulmasını şart koşmuştur.',
        evidenceAndMethod:
          'Mâide 5/89 ayetini “üç gün peş peşe oruç” (فصيام ثلاثة أيام متتابعات) şeklindeki kendi meşhur kıraatiyle tefsir etmiş; mütevâtir mushafta yer almasa bile bunun sahâbeden gelen meşhur bir beyan (haber-i meşhur hükmünde) olduğunu göstermiştir.',
        madhhabReflection:
          'Hanefî mezhebi ve Hanbelîlerin meşhur görüşü İbn Mes‘ûd’un bu tefsirini esas alarak peş peşe tutmayı şart koşmuştur. Şâfiî ve Mâlikîler ise resmî mushaftaki mutlak lafza dayanarak aralıklı tutulabileceğini belirtmiştir.',
        classicalSource: 'Abdürrezzâk, el-Musannef, VIII, 509; Cessâs, Ahkâmü’l-Kur’ân, IV, 128',
      },
      {
        id: 'shb-mesud-2',
        code: 'SHB-14',
        domain: 'Aile Hukuku',
        title: 'Hamile İken Kocası Ölen Kadının İddetinin Doğumla Sona Ermesi',
        arabicTitle: 'انقضاء عدة الحامل المتوفى عنها زوجها بوضع الحمل',
        reception: 'İcmâ ile Benimsendi',
        ruling:
          'Kocası vefat eden hamile kadının dört ay on gün beklemesi gerekmediğini, doğum yaptığı anda iddetinin biteceğini ifade etmiştir.',
        evidenceAndMethod:
          'Talâk Sûresi 65/4 ayetinin (“Hamile olanların bekleme süresi doğum yapmalarıdır”) Bakara 2/234 ayetinden sonra indiğini ve vefat iddetini hamileler açısından tahsis ettiğini belirtmiş; Sübey‘a el-Eslemiyye hadisi de bu görüşü teyit etmiştir.',
        madhhabReflection:
          'Hz. Ali ve İbn Abbâs başlangıçta “iki sürenin en uzunu” (eb‘adü’l-eceleyn) görüşündeyken, dört Sünnî mezhep İbn Mes‘ûd’un bu isabetli içtihadında ittifak etmiştir.',
        classicalSource: 'Buhârî, Tefsîr (Talâk), 1; İbn Ebî Şeybe, el-Musannef, IV, 146',
      },
      {
        id: 'shb-mesud-3',
        code: 'SHB-15',
        domain: 'Muamelat',
        title: 'Ziynet Eşyalarında (Altın-Gümüş Takı) Zekâtın Farz Olması',
        arabicTitle: 'وجوب الزكاة في الحلي عند ابن مسعود',
        reception: 'Hanefîler Benimsedi',
        ruling:
          'Kadınların süs amacıyla kullandığı altın ve gümüş takıların nisap miktarına ulaşması hâlinde zekâta tâbi olduğunu belirtmiştir.',
        evidenceAndMethod:
          'Tevbe 9/34 ve zekât hadislerindeki altın ve gümüş lafızlarının mutlak (umumî) olduğunu, takıların da özü itibarıyla nakit ve servet değeri (semeniyet) taşıdığını vurgulamıştır.',
        madhhabReflection:
          'Hanefî mezhebi Hz. Ömer ve İbn Mes‘ûd’un bu görüşünü benimseyerek ziynet eşyalarını zekâta tâbi tutmuştur. Mâlikî, Şâfiî ve Hanbelî cumhur ise Hz. Âişe ve İbn Ömer’in görüşüne dayanarak mutat kullanım takılarından zekât düşmeyeceğini söylemiştir.',
        classicalSource: 'İbn Ebî Şeybe, el-Musannef, II, 381; Kâsânî, Bedâi‘u’s-Sanâi‘, II, 17',
        linkedMeseleId: 'zekatta-temlik-sarti',
      },
      {
        id: 'shb-mesud-4',
        code: 'SHB-16',
        domain: 'İbadet',
        title: 'Namazda Rükûya Giderken ve Kalkarken Ellerin Kaldırılmaması',
        arabicTitle: 'الاقتصار على رفع اليدين عند تكبيرة الإحرام',
        reception: 'Hanefîler Benimsedi',
        ruling:
          '“Size Resûlullah’ın (s.a.v.) namazını kıldırayım mı?” diyerek yalnızca iftitah tekbirinde ellerini kaldırmış, rükûya eğilirken ve doğrulurken tekrar kaldırmamıştır.',
        evidenceAndMethod:
          'Hz. Peygamber’in son dönemindeki sürekli ve sükûnetli namaz pratiğini aktaran Kûfe sünnet rivayetine dayanmıştır.',
        madhhabReflection:
          'Hanefîler ve Mâlikîlerin meşhur görüşü İbn Mes‘ûd’un bu rivayetini tercih ederken, Şâfiî ve Hanbelîler Abdullah b. Ömer’in rükûda ref‘-i yedeyn rivayetini sünnet olarak benimsemiştir.',
        classicalSource: 'Ebû Dâvûd, Salât, 116; Tirmizî, Salât, 189',
      },
    ],
  },
  {
    id: 'ibn-omer',
    name: 'Abdullah b. Ömer',
    fullName: 'Ebû Abdirrahmân Abdullah b. Ömer b. el-Hattâb (r.a.)',
    arabicName: 'عبد الله بن عمر رضي الله عنه',
    epithet: 'Medîne Eser Fıkhının Sütunu · Sünnete İttibâ ve İhtiyat Timsali',
    deathHijri: 'v. 73',
    deathMiladi: '693',
    region: 'Medîne',
    fatwaRank: 'Müksirûn (En Çok Fetva Veren 7 Sahâbî)',
    methodologySummary:
      'Sünnetin zahirine en yüksek titizlikle bağlı kalan, ihtiyat ve vera‘ ilkesini öne çıkaran Medîne amel-i ehl-i Medîne geleneği.',
    biography:
      'Hz. Ömer’in oğlu olan Abdullah b. Ömer, altmış yıl boyunca Medîne’de fetva vermiş ve en çok hadis rivayet eden sahâbîlerden biri olmuştur. Siyasî çekişmelerden uzak durarak ibadet, hac menâsiki, zekât ve muamelatta nebevî sünnete harfiyen uymayı şiar edinmiş; İmam Mâlik’in el-Muvatta’ eserinin en temel ravî ve fakihlerinden biri olmuştur.',
    keyPrinciples: [
      'Sünnetin zahirine ve fiilî tatbikatına en ince ayrıntısına kadar ittibâ etmek',
      'Şüpheli alanlarda ruhsat yerine takvâ ve ihtiyâtı (vera‘) tercih etmek',
      'Hac ve ibadet ahkâmında Medîne tatbikatını canlı biçimde muhafaza etmek',
      'Boşama ve yemin gibi ağır sonuçlu tasarruflarda lafzî sorumluluğu sıkı tutmak',
    ],
    tabiunChain: 'Nâfi‘ (mevlâsı) · Sâlim b. Abdullah → İmam Mâlik b. Enes',
    madhhabLegacy:
      '“Silsiletü’z-zeheb” (Mâlik ← Nâfi‘ ← İbn Ömer) zinciriyle Mâlikî mezhebinin ve Medîne fıkhının ana direğidir; Şâfiî ve Hanbelî ibadet fıkhında da belirleyicidir.',
    opinions: [
      {
        id: 'shb-ibnomer-1',
        code: 'SHB-17',
        domain: 'Aile Hukuku',
        title: 'Hayız Hâlinde Verilen Bid‘î Talâkın Geçerli Sayılıp Ric‘at Emredilmesi',
        arabicTitle: 'وقوع الطلاق البدعي في الحيض عند ابن عمر',
        reception: 'Cumhur Benimsedi',
        ruling:
          'Hayız hâlindeki eşini boşama hadisesinden sonra Hz. Peygamber’in kendisine eşine dönmesini (ric‘at) emretmesi üzerine, bu boşamanın bir talâk olarak geçerli sayıldığını (ancak günah olduğunu) belirtmiştir.',
        evidenceAndMethod:
          'Kendisine “O boşama bir talâk sayıldı mı?” diye sorulduğunda “Elbette, aciz kalıp ahmaklık ederse sayılmaz mı!” diyerek hukukî geçerlilik ile dinî yasak (haramlık) arasındaki farkı ortaya koymuştur.',
        madhhabReflection:
          'Dört mezhebin tamamı bid‘î talâkın haram olmakla birlikte hukuken vuku bulduğunda ittifak etmiştir. İbn Hazm ve İbn Teymiyye ise nebevî yasağın akdi batıl kıldığını savunarak muhalefet etmiştir.',
        classicalSource: 'Buhârî, Talâk, 1–3; Mâlik, el-Muvatta’, Talâk, 53',
      },
      {
        id: 'shb-ibnomer-2',
        code: 'SHB-18',
        domain: 'Muamelat',
        title: 'Alışverişte Meclis Muhayyerliğinin (Hıyârü’l-Meclis) Geçerliliği',
        arabicTitle: 'ثبوت خيار المجلس في البيع عند ابن عمر',
        reception: 'Mezhepler Arası Bölünme',
        ruling:
          'Alıcı ve satıcının, akit kurulduktan sonra aynı meclisten bedenen ayrılmadıkça satıştan cayma hakkına (hıyârü’l-meclis) sahip olduğunu fiilen tatbik etmiştir.',
        evidenceAndMethod:
          '“Alıcı ve satıcı ayrılmadıkça muhayyerdirler” hadisini lafzî anlamıyla uygulamış; beğendiği bir satın almayı kesinleştirmek için birkaç adım yürüyüp geri döndüğü rivayet edilmiştir.',
        madhhabReflection:
          'Şâfiî ve Hanbelî mezhepleri İbn Ömer’in bu rivayet ve tatbikatını esas alarak meclis muhayyerliğini kabul etmiştir. Hanefî ve Mâlikîler ise “ayrılma”yı sözlü icap-kabulün tamamlanması şeklinde yorumlayarak akdin sözle bağlayıcı olduğunu söylemiştir.',
        classicalSource: 'Buhârî, Büyû‘, 42; Müslim, Büyû‘, 43',
      },
      {
        id: 'shb-ibnomer-3',
        code: 'SHB-19',
        domain: 'İbadet',
        title: 'Fıtır Sadakasının (Fitre) Yalnızca Gıda Maddesi Olarak Verilmesi',
        arabicTitle: 'إخراج زكاة الفطر طعاماً لا قيمة',
        reception: 'Cumhur Benimsedi',
        ruling:
          'Ramazan bayramı fıtır sadakasının hadiste belirtilen hurma, arpa, buğday gibi temel gıda maddelerinden bir sâ‘ ölçüsünde aynî olarak verilmesi gerektiğini savunmuştur.',
        evidenceAndMethod:
          'Hz. Peygamber’in farz kıldığı miktar ve cinsin lafzına sıkı bağlılık (taabbüdîlik) ilkesini işletmiştir.',
        madhhabReflection:
          'Mâlikî, Şâfiî ve Hanbelî cumhur İbn Ömer’in görüşüne uyarak fitrenin gıda maddesiyle verilmesini esas almıştır. Hanefîler ise Muâz b. Cebel ve Ömer b. Abdülazîz uygulamasına dayanarak fakirin menfaatine olduğu için nakit (kıymet) ödenmesini efdal görmüştür.',
        classicalSource: 'Buhârî, Zekât, 70; Mâlik, el-Muvatta’, Zekât, 52',
      },
      {
        id: 'shb-ibnomer-4',
        code: 'SHB-20',
        domain: 'Muamelat',
        title: 'Yetim Malının Zekâta Tâbi Tutulup Ticarette İşletilmesi',
        arabicTitle: 'وجوب الزكاة في مال اليتيم والاتجار به',
        reception: 'Cumhur Benimsedi',
        ruling:
          'Bülûğa ermemiş yetimlerin nisap miktarını aşan mallarından velileri tarafından zekât verilmesi gerektiğini ve sermayenin zekâtla erimemesi için ticarette değerlendirilmesini tavsiye etmiştir.',
        evidenceAndMethod:
          'Zekâtın bedene değil mala taalluk eden bir malî hak (“mallarında fakirlerin hakkı vardır”) olduğu ilkesini esas almıştır.',
        madhhabReflection:
          'Mâlikî, Şâfiî ve Hanbelîler Hz. Ömer, Hz. Ali, Hz. Âişe ve İbn Ömer’in görüşünü benimseyerek çocuk ve akıl hastasının malında zekâtı farz saymıştır. Hanefîler ise zekâtı ibadet kabul ettiklerinden mükellefiyet şartı arayarak (öşür hariç) farz görmemiştir.',
        classicalSource: 'Mâlik, el-Muvatta’, Zekât, 12; Beyhakî, es-Sünenü’l-Kübrâ, IV, 107',
      },
    ],
  },
  {
    id: 'ibn-abbas',
    name: 'Abdullah b. Abbâs',
    fullName: 'Ebü’l-Abbâs Abdullah b. Abbâs el-Hâşimî (r.a.)',
    arabicName: 'عبد الله بن عباس رضي الله عنه',
    epithet: 'Hıbru’l-Ümme · Tercümânü’l-Kur’ân ve Mekke Mektebinin Kurucusu',
    deathHijri: 'v. 68',
    deathMiladi: '687–688',
    region: 'Mekke',
    fatwaRank: 'Müksirûn (En Çok Fetva Veren 7 Sahâbî)',
    methodologySummary:
      'Kur’ân dili, Arap şiiri ve esbâb-ı nüzûl derinliğine dayanan, bağımsız ve özgün istinbat cesareti taşıyan Mekke fıkıh yaklaşımı.',
    biography:
      'Hz. Peygamber’in amcasının oğlu ve “Allah’ım onu dinde fakih kıl ve ona te’vili öğret” duasına mazhar olan İbn Abbâs, genç yaşına rağmen Hz. Ömer’in Bedir ehliyle kurduğu istişare meclisine dâhil edilmiştir. Mekke’de kurduğu ilim halkasıyla tefsir ve fıkıh alanında derin izler bırakmış; birçok meselede cumhur sahâbîlerden farklılaşan dikkat çekici içtihatlar geliştirmiştir.',
    keyPrinciples: [
      'Kur’ân lafızlarını klasik Arap dili, şiiri ve nüzûl bağlamıyla tahlil etmek',
      'Ayetin zahirindeki kesin taksimi muhafaza ederek zorunlu olmadıkça kıyasla daraltmamak',
      'Kur’ân ve Sünnette bulunmayan hususlarda büyük sahâbîlerin (Ebû Bekir, Ömer) uygulamalarını inceleyip gerektiğinde bağımsız içtihat yapmak',
      'İbadet ve hac meselelerinde ümmete kolaylık sağlayan ruhsatları öne çıkarmak',
    ],
    tabiunChain: 'Atâ b. Ebî Rebâh · Mücâhid b. Cebr · Tâvûs b. Keysân · Saîd b. Cübeyr',
    madhhabLegacy:
      'Mekke fıkıh okulunun kurucusu olup, İmam Şâfiî’nin Mekke tahsilinde (Müslim b. Hâlid ez-Zencî üzerinden) ve Hanbelî/Zâhirî tercihlerde büyük etkisi olmuştur.',
    opinions: [
      {
        id: 'shb-abbas-1',
        code: 'SHB-21',
        domain: 'Miras Hukuku',
        title: 'Ferâizde Avl Uygulamasına Muhalefeti ve Öncelikli Pay Sıralaması',
        arabicTitle: 'مخالفة ابن عباس في العول وتقديم بعض الفروض',
        reception: 'Münferid Sahâbe İçtihadı',
        ruling:
          'Kur’ân’da belirlenen sabit miras paylarının toplamı terekeyi aştığında tüm paylardan orantılı kesinti yapılmasını (avl) reddetmiş; bunun yerine payı hiç değişmeyen eş ve anneye tam pay verilip eksikliğin kız veya kız kardeşlere yansıtılacağını savunmuştur.',
        evidenceAndMethod:
          '“Bir kişiye aynı anda yarım ve üçte bir verecek kadar sayı bilmeyen yoktur; Allah önce zikredilen ve durumu değişmeyen payları tam verir” diyerek ayetteki sabit payların dokunulmazlığını savunmuştur.',
        madhhabReflection:
          'Dört Sünnî mezhep Hz. Ömer, Hz. Ali ve Zeyd b. Sâbit’in icmâı olan avl yöntemini benimsemiştir. İbn Abbâs’ın bu görüşü Sünnî fıkıhta infirâd olarak kalmış, ancak Ca‘ferî miras hukukunda kabul görmüştür.',
        classicalSource: 'Beyhakî, es-Sünenü’l-Kübrâ, VI, 253; İbn Hazm, el-Muhallâ, IX, 262',
        linkedMeseleId: 'avl-ve-redd-uygulamasi',
      },
      {
        id: 'shb-abbas-2',
        code: 'SHB-22',
        domain: 'Muamelat',
        title: 'Aynı Cins Mallarda Peşin Fazlalığın (Ribâ-i Fadl) Caiz Görülmesi',
        arabicTitle: 'قول ابن عباس في ربا الفضل ثم رجوعه',
        reception: 'Münferid Sahâbe İçtihadı',
        ruling:
          'İlk dönem içtihadında Üsâme b. Zeyd’in “Faiz yalnızca veresiyededir” (إنما الربا في النسيئة) hadisine dayanarak peşin mübadeledeki fazlalığı (ribâ-i fadl) haram saymamış; ancak Ebû Saîd el-Hudrî’nin rivayetini duyunca bu görüşünden döndüğü nakledilmiştir.',
        evidenceAndMethod:
          'Sahâbenin hadis bilgisi genişledikçe içtihadından rücû etmesinin (hakka dönüş) en meşhur tarihî örneğidir.',
        madhhabReflection:
          'Dört mezhep de Ebû Saîd el-Hudrî’nin altı cins mal hadisiyle ribâ-i fadlın haramlığında ittifak etmiştir; İbn Abbâs’ın rücûu usûl kitaplarında içtihadın dinamizmine misal verilir.',
        classicalSource: 'Müslim, Müsâkât, 102–104; İbn Abdilber, el-İstizkâr, XIX, 152',
      },
      {
        id: 'shb-abbas-3',
        code: 'SHB-23',
        domain: 'Aile Hukuku',
        title: 'Tek Lafızda Üç Talâkın Bir Ric‘î Talâk Sayılması Rivayeti',
        arabicTitle: 'جعل الطلاق الثلاث بلفظ واحد طلقة واحدة',
        reception: 'Münferid Sahâbe İçtihadı',
        ruling:
          'Hz. Peygamber, Hz. Ebû Bekir ve Hz. Ömer’in ilk iki yılında tek mecliste verilen üç talâkın tek talâk sayıldığını rivayet etmiş ve bir rivayette bu doğrultuda fetva vermiştir.',
        evidenceAndMethod:
          'Kur’ân’da boşamanın “iki defa” (الطلاق مرتان) şeklinde zamana yayılı aşamalı bir süreç olarak tanımlanmasını ve ilk dönem nebevî uygulamayı esas almıştır.',
        madhhabReflection:
          'Dört mezhep Hz. Ömer’in uygulamasını esas alırken, İbn Teymiyye ve İbn Kayyim İbn Abbâs’ın bu rivayetini tercih etmiş; 20. yüzyılda Mısır, Suriye, Ürdün ve birçok İslam ülkesinin aile kanunları bu içtihadı yasalaştırmıştır.',
        classicalSource: 'Müslim, Talâk, 15; İbn Kayyim, İğâsetü’l-Lehfân, I, 281',
      },
      {
        id: 'shb-abbas-4',
        code: 'SHB-24',
        domain: 'İbadet',
        title: 'Hacda Kurban ve İhram İhlallerinde Kolaylık ve Fidyede Muhayyerlik',
        arabicTitle: 'التيسير في مناسك الحج وفدية الأذى',
        reception: 'Cumhur Benimsedi',
        ruling:
          'Hac menâsikinde unutma veya zaruret sebebiyle yapılan eksikliklerin dem (kurban) ile telafi edilebileceğini (“Haccında bir şeyi unutan veya terk eden kan akıtsın”) genel bir kaide hâline getirmiştir.',
        evidenceAndMethod:
          'Bakara 2/196 ayetindeki fidye kolaylığından hareketle, haccın fasid olmasını daraltıp telafi mekanizmasını (cebr bi’d-dem) genişletmiştir.',
        madhhabReflection:
          'Dört mezhebin hac fıkhında “vâcibin terki dem gerektirir, haccı bozmaz” temel kuralı İbn Abbâs’ın bu meşhur sözüne dayanmaktadır.',
        classicalSource: 'Mâlik, el-Muvatta’, Hac, 240; Beyhakî, es-Sünenü’l-Kübrâ, V, 152',
      },
    ],
  },
  {
    id: 'zeyd-bin-sabit',
    name: 'Zeyd b. Sâbit',
    fullName: 'Ebû Saîd Zeyd b. Sâbit el-Ensârî el-Hazrecî (r.a.)',
    arabicName: 'زيد بن ثابت رضي الله عنه',
    epithet: 'Efradü’l-Ümme · İlm-i Ferâiz ve Medîne Hukukunun İmamı',
    deathHijri: 'v. 45',
    deathMiladi: '665',
    region: 'Medîne',
    fatwaRank: 'Müksirûn (En Çok Fetva Veren 7 Sahâbî)',
    methodologySummary:
      'Matematiksel kesinliğe dayalı ferâiz sistematiği, Kur’ân metninin muhafazası ve Medîne’nin kurumsal yargı geleneği.',
    biography:
      'Vahiy kâtibi, Kur’ân’ın hem Hz. Ebû Bekir hem Hz. Osman dönemindeki cem‘ ve istinsâh komisyonunun başkanı ve Hz. Peygamber’in “Ümmetimin ferâizi en iyi bileni Zeyd’dir” övgüsüne mazhar olan büyük Ensâr fakihidir. Hz. Ömer Medîne’den ayrıldığında yerine onu vekil bırakır, kazâ ve miras işlerini ona havale ederdi.',
    keyPrinciples: [
      'Ferâizde derecelerin ve yakınlık bağlarının matematiksel mukâseme dengesini gözetmek',
      'Medîne toplumunun yerleşik örf ve ticarî uygulamalarını (ör. arâyâ satışı) istisnaî ruhsatlarla yaşatmak',
      'Kur’ân metninin tevatür ve yazılı şahitlikle korunmasında titiz belgeleme usûlü uygulamak',
      'İhtilaflı konularda hüküm verirken acele etmeyip delilleri karşılaştırmak',
    ],
    tabiunChain: 'Saîd b. el-Müseyyeb · Hârice b. Zeyd · Süleyman b. Yesâr → İmam Mâlik & İmam Şâfiî',
    madhhabLegacy:
      'Şâfiî, Mâlikî ve Hanbelî (Cumhur) miras hukukunun mutlak otoritesidir; ayrıca Medîne’nin “Fukahâ-i Seb‘a” kuşağı doğrudan onun rahle-i tedrisinden yetişmiştir.',
    opinions: [
      {
        id: 'shb-zeyd-1',
        code: 'SHB-25',
        domain: 'Miras Hukuku',
        title: 'Dede ile Öz/Baba Bir Kardeşlerin Mukâseme Yoluyla Birlikte Mirasçı Olması',
        arabicTitle: 'مقاسمة الجد للإخوة عند زيد بن ثابت',
        reception: 'Cumhur Benimsedi',
        ruling:
          'Babanın bulunmadığı durumda sahih dedenin öz ve baba bir kardeşleri mirastan tamamen düşürmeyeceğini, aksine kardeşlerle birlikte paylaşım (mukâseme) veya 1/3–1/6 seçeneklerinden kendisi için en avantajlı olanı alacağını belirlemiştir.',
        evidenceAndMethod:
          'Hem dedenin hem kardeşlerin murise baba vasıtasıyla eşit derecede (birer vasıta ile) bağlandığını vurgulayarak, ikisini de tamamen mahrum bırakmayan ince bir matematiksel denge kurmuştur.',
        madhhabReflection:
          'Mâlikî, Şâfiî, Hanbelî mezhepleri ile Hanefîlerde İmâmeyn (Ebû Yûsuf ve Muhammed) Zeyd b. Sâbit’in bu sistemini benimsemiştir. Ebû Hanîfe ise Hz. Ebû Bekir’in görüşünü tercih ederek dedeyi baba gibi görüp kardeşleri hacbetmiştir.',
        classicalSource: 'Mâlik, el-Muvatta’, Ferâiz, 6; Beyhakî, es-Sünenü’l-Kübrâ, VI, 245',
        linkedMeseleId: 'dede-ile-birlikte-kardeslerin-mirasciligi',
      },
      {
        id: 'shb-zeyd-2',
        code: 'SHB-26',
        domain: 'Miras Hukuku',
        title: 'Müşereke (Himâriyye) Meselesinde Öz Kardeşlerin Anne Bir Kardeşlerle Ortaklığı',
        arabicTitle: 'تشريك الإخوة الأشقاء مع الإخوة لأم في المسألة المشتركة',
        reception: 'Mezhepler Arası Bölünme',
        ruling:
          'Koca (1/2), anne (1/6), iki anne bir kardeş (1/3) ve öz erkek kardeşler birlikte mirasçı olduğunda, tereke farz paylarla tükendiği için öz kardeşlerin mahrum kalmamasını, anne bir kardeşlerle 1/3 hissesine eşit ortak olmalarını savunmuştur.',
        evidenceAndMethod:
          'Öz kardeşlerin babalarının ayrı bir hak doğurmasa bile ortak anne bağını ortadan kaldırmayacağını, dolayısıyla anne yönünden akrabalık payına iştirak etmeleri gerektiğini belirtmiştir.',
        madhhabReflection:
          'Mâlikî ve Şâfiî mezhepleri Hz. Ömer’in ikinci kararı, Hz. Osman ve Zeyd b. Sâbit’in bu görüşünü benimsemiştir. Hanefî ve Hanbelîler ise Hz. Ali ve İbn Mes‘ûd’un kavline uyarak öz kardeşlerin asabe sıfatıyla sıfır alacağını söylemiştir.',
        classicalSource: 'Mâlik, el-Muvatta’, Ferâiz, 5; Nevevî, el-Mecmû‘, XVI, 148',
        linkedMeseleId: 'musereke-himariyye-meselesi',
      },
      {
        id: 'shb-zeyd-3',
        code: 'SHB-27',
        domain: 'Miras Hukuku',
        title: 'Asabe Bulunmadığında Artan Payın (Redd) Beytülmâle Kalması',
        arabicTitle: 'عدم القول بالرد وصرف الباقي لبيت المال',
        reception: 'Mezhepler Arası Bölünme',
        ruling:
          'Ashâbü’l-ferâiz paylarını aldıktan sonra tereke artarsa ve asabe yoksa, artan kısmın tekrar mirasçılara iade edilmeyip (redd) tüm Müslümanların ortak hazinesi olan beytülmâle devredileceğini savunmuştur.',
        evidenceAndMethod:
          'Kur’ân’da belirlenen payların üzerine çıkılmaması gerektiğini ve düzenli işleyen beytülmâlin kimsesizlerin mirasçısı olduğunu belirtmiştir.',
        madhhabReflection:
          'İmam Mâlik ve İmam Şâfiî’nin aslî görüşü Zeyd b. Sâbit doğrultusundadır; ancak sonraki Şâfiî ve Mâlikî fakihleri beytülmâlin intizamı bozulunca Hanefî ve Hanbelîlerin benimsediği redd uygulamasını fetvaya esas almıştır.',
        classicalSource: 'İbn Kudâme, el-Muğnî, VI, 212; Şîrâzî, el-Mühezzeb, II, 34',
        linkedMeseleId: 'avl-ve-redd-uygulamasi',
      },
      {
        id: 'shb-zeyd-4',
        code: 'SHB-28',
        domain: 'Muamelat',
        title: 'Arâyâ Satışına (Ağaçtaki Yaş Hurmanın Kuru Hurma Karşılığı Tahminle Satışı) Ruhsat',
        arabicTitle: 'الرخصة في بيع العرايا بالخرص',
        reception: 'Cumhur Benimsedi',
        ruling:
          'Beş vesk miktarından az olmak şartıyla, fakir veya taze hurmaya ihtiyaç duyan kimselerin ağaç üzerindeki yaş hurmayı tahminî ölçüyle (hars) kuru hurma karşılığında satın almasına ruhsat bulunduğunu nakletmiş ve uygulamıştır.',
        evidenceAndMethod:
          'Müzâbene (yaş meyveyi kuru meyveyle değiştirme) yasağından istisna edilen nebevî ruhsatı, toplumun mevsimlik gıda ihtiyacını karşılayan bir kolaylık olarak muhafaza etmiştir.',
        madhhabReflection:
          'Mâlikî, Şâfiî ve Hanbelî mezhepleri Zeyd b. Sâbit’in bu rivayetini esas alarak beş vesk sınırında arâyâ satışını istihsanen/nassen caiz görmüştür. Hanefîler ise ribâ yasağının umumunu koruyarak bu işlemi yalnızca hibe bağlamında yorumlamıştır.',
        classicalSource: 'Buhârî, Büyû‘, 83; Müslim, Büyû‘, 57',
      },
    ],
  },
  {
    id: 'hz-ebubekir',
    name: 'Hz. Ebû Bekir es-Sıddîk',
    fullName: 'Abdullah b. Ebî Kuhâfe Osmân et-Teymî el-Kureşî (r.a.)',
    arabicName: 'أبو بكر الصديق رضي الله عنه',
    epithet: 'Halîfetü Resûlillâh · Devlet Hukuku ve Kurucu İcmâın Mimarı',
    deathHijri: 'v. 13',
    deathMiladi: '634',
    region: 'Medîne',
    fatwaRank: 'Hulefâ-i Râşidîn / Müctehid Sahâbî',
    methodologySummary:
      'Kitap ve Sünnet bütünlüğünü koruyan, kriz anlarında kesin hukukî duruş sergileyen ve maslahat-ı mürsele ile devlet kurumlarını koruyan kurucu yaklaşım.',
    biography:
      'İlk halife Hz. Ebû Bekir, yalnızca iki yıl süren hilafetinde İslam kamu hukukunun en temel prensiplerini koymuştur. Zekâtın devlet eliyle toplanan hukukî bir yükümlülük olduğunu tescil etmesi, Kur’ân-ı Kerîm’i iki kapak arasında toplatarak maslahat-ı mürselenin ilk büyük örneğini vermesi ve ferâizde dedenin konumuyla ilgili içtihadı asırlar boyu fıkıh literatürüne yön vermiştir.',
    keyPrinciples: [
      'Önce Allah’ın Kitabı’na, sonra Sünnet’e bakmak; bulamazsa ashâbın birikimini istişare edip içtihat yapmak',
      'İbadet ve kamu maliyesi bütünlüğünü (namaz ile zekâtın ayrılmazlığını) devlet otoritesiyle korumak',
      'Dinin aslî kaynaklarını koruma zarureti doğduğunda maslahat-ı mürseleyle kurumsal adım atmak',
      'Kamusal kaynakların (beytülmâl) dağıtımında vatandaşlar arasında eşitlik ilkesini gözetmek',
    ],
    tabiunChain: 'Hz. Ömer · Hz. Âişe · Zeyd b. Sâbit · Eslem (mevlâsı)',
    madhhabLegacy:
      'Kamu maliyesi, zekâtın icbarî tahsili, kelâle tanımı ve dedenin kardeşleri hacbetmesi (Hanefî mezhebinin dayanağı) konularında temel referanstır.',
    opinions: [
      {
        id: 'shb-ebubekir-1',
        code: 'SHB-29',
        domain: 'Usûl & Metodoloji',
        title: 'Zekât Vermeyi Reddedenlere Karşı Devletin İcbar Yetkisi',
        arabicTitle: 'موقف أبي بكر من مانعي الزكاة بوصفها حق المال',
        reception: 'İcmâ ile Benimsendi',
        ruling:
          'Hz. Peygamber’in vefatının ardından namazı kabul edip zekâtı devlete ödemeyi reddeden kabilelere karşı, zekâtın şahsî bir bağış değil malın hukukî hakkı olduğunu ilan ederek kamu otoritesini tesis etmiştir.',
        evidenceAndMethod:
          '“Allah’a yemin olsun ki namaz ile zekâtın arasını ayıranla savaşırım; zira zekât malın hakkıdır” sözüyle İslam’da ibadet ile sosyal-malî adaletin bölünmezliğini temellendirmiş, Hz. Ömer de bu delil karşısında ona katılmıştır.',
        madhhabReflection:
          'Dört mezhep de zekâtın devlet tarafından zorla tahsil edilebilecek hukukî bir mali yükümlülük olduğunda ve inkâr veya silahlı direnişin kamu düzenini ihlal ettiğinde ittifak etmiştir.',
        classicalSource: 'Buhârî, Zekât, 1; Müslim, Îmân, 32',
      },
      {
        id: 'shb-ebubekir-2',
        code: 'SHB-30',
        domain: 'Usûl & Metodoloji',
        title: 'Kur’ân-ı Kerîm’in Maslahat-ı Mürseleyle Mushaf Hâlinde Toplanması',
        arabicTitle: 'جمع القرآن الكريم في مصحف واحد بالمصلحة المرسلة',
        reception: 'İcmâ ile Benimsendi',
        ruling:
          'Yemâme Savaşı’nda çok sayıda hafızın şehit olması üzerine Hz. Ömer’in teklifini değerlendirerek, Hz. Peygamber döneminde yapılmamış olmasına rağmen vahyin zayi olmaması için Kur’ân’ı tek bir mushafta toplattırmıştır.',
        evidenceAndMethod:
          'Başlangıçta “Resûlullah’ın yapmadığını nasıl yaparım?” diye tereddüt etmiş, ancak dinin aslî kaynağını koruma zaruretinin (hıfzü’d-dîn) açık şer‘î maslahat olduğunu görünce Zeyd b. Sâbit başkanlığında komisyon kurmuştur.',
        madhhabReflection:
          'Usûl kitaplarında mesâlih-i mürselenin (hakkında özel emir veya yasak bulunmayan kamu yararı) şer‘î bir delil olduğuna dair en güçlü tarihî icmâ kanıtı olarak zikredilir.',
        classicalSource: 'Buhârî, Fedâilü’l-Kur’ân, 3; Şâtıbî, el-İ‘tisâm, II, 113',
      },
      {
        id: 'shb-ebubekir-3',
        code: 'SHB-31',
        domain: 'Miras Hukuku',
        title: 'Dedenin Baba Hükmünde Sayılıp Tüm Kardeşleri Mirastan Hacbetmesi',
        arabicTitle: 'حجب الجد للإخوة مطلقاً عند أبي بكر',
        reception: 'Hanefîler Benimsedi',
        ruling:
          'Baba hayatta değilken sahih dedenin (babanın babası) tıpkı baba gibi hüküm göreceğini ve öz, baba bir veya anne bir tüm kardeşleri mirastan düşüreceğini (hacb) beyan etmiştir.',
        evidenceAndMethod:
          'Kur’ân’da dedeye de “baba” (Yûsuf 12/38: “Atalarım İbrâhim, İshâk ve Ya‘kûb”) denildiğini ve oğlun oğlu nasıl oğulun yerine geçiyorsa babanın babasının da babanın yerine geçeceğini kıyas yoluyla ortaya koymuştur.',
        madhhabReflection:
          'İmam Ebû Hanîfe bu görüşü tercih etmiş ve Hanefî mezhebinde fetva buna göre verilmiştir. İbn Abbâs ve İbn Zübeyr de Hz. Ebû Bekir ile aynı görüştedir; buna karşın Şâfiî, Mâlikî ve Hanbelîler Zeyd b. Sâbit’in mukâseme usûlünü almıştır.',
        classicalSource: 'Buhârî, Ferâiz, 9; Serahsî, el-Mebsût, XXIX, 175',
        linkedMeseleId: 'dede-ile-birlikte-kardeslerin-mirasciligi',
      },
      {
        id: 'shb-ebubekir-4',
        code: 'SHB-32',
        domain: 'Miras Hukuku',
        title: 'Kelâle Kavramının “Çocuğu ve Babası Olmayan Muris” Olarak Tanımlanması',
        arabicTitle: 'تفسير الكلالة بمن لا ولد له ولا والد',
        reception: 'İcmâ ile Benimsendi',
        ruling:
          'Nisâ Sûresi’ndeki kelâle (الكلالة) terimini “kendisinden sonra ne çocuğu ne de babası kalan kimse” şeklinde tarif ederek kardeşlerin mirasçılık şartını kesinleştirmiştir.',
        evidenceAndMethod:
          '“Bu konuda kendi görüşümle söylüyorum; doğruysa Allah’tan, yanlışsa benden ve şeytandandır” diyerek ilmî tevazu içinde lügavî ve bağlamsal içtihat yapmış; sonrasında Hz. Ömer ve tüm ashâb bu tanımı benimsemiştir.',
        madhhabReflection:
          'Dört mezhebin tamamı kelâle tanımında Hz. Ebû Bekir’in bu isabetli tespitini esas almış ve baba yahut erkek fürû varken kardeşlerin mirasçı olamayacağını kurala bağlamıştır.',
        classicalSource: 'İbn Ebî Şeybe, el-Musannef, VI, 260; İbn Kesîr, Tefsîr, II, 487',
      },
    ],
  },
  {
    id: 'hz-osman',
    name: 'Hz. Osman b. Affân',
    fullName: 'Ebû Amr Osmân b. Affân el-Ümevî el-Kureşî (r.a.)',
    arabicName: 'عثمان بن عفان رضي الله عنه',
    epithet: 'Zü’n-Nûreyn · Metin Birliği ve Şehir Örfüne Duyarlı Fıkıh',
    deathHijri: 'v. 35',
    deathMiladi: '656',
    region: 'Medîne',
    fatwaRank: 'Hulefâ-i Râşidîn / Müctehid Sahâbî',
    methodologySummary:
      'Ümmetin vahdetini, büyüyen şehir hayatının pratik ihtiyaçlarını ve iyi niyet-hakkaniyet dengesini (sedd-i zerâi) gözeten idarî-fıkhî içtihat.',
    biography:
      'Üçüncü râşid halife olan Hz. Osman, hilafetinin on iki yılı boyunca genişleyen şehirlerin (Medîne, Kûfe, Basra, Şam, Mısır) toplumsal ihtiyaçlarına göre önemli hukukî ve idarî düzenlemeler yapmıştır. Mushafın çoğaltılarak ana merkezlere gönderilmesi, Cuma’da dış ezan, maraz-ı mevtte boşanan eşin mirastan mahrum edilmemesi ve lukata hukukundaki düzenlemeleri klasik fıkıhta temel örnekler arasında yer alır.',
    keyPrinciples: [
      'Şehir nüfusunun ve ticarî hayatın genişlemesiyle ortaya çıkan yeni ihtiyaçlara (ör. Cuma dış ezanı) maslahat gereği çözüm üretmek',
      'Hakkın kötüye kullanılmasını (ör. ölüm döşeğinde eşini mirastan kaçırmak için boşama) sedd-i zerâi ile engellemek',
      'Toplumsal emanet ve kamu güvenliği değiştiğinde (ör. kayıp develerin korunması) tedbir geliştirmek',
      'Mükellefin mahremiyetini gözeterek gizli malların zekâtında beyan ve vicdan sorumluluğuna güvenmek',
    ],
    tabiunChain: 'Saîd b. el-Müseyyeb · Humrân b. Ebân · Ebû Abdurrahmân es-Sülemî',
    madhhabLegacy:
      'Sedd-i zerâi, örf-maslahat kaynaklı idarî düzenlemeler ve maraz-ı mevt tasarruflarında dört mezhebin ortak veya baskın referanslarındandır.',
    opinions: [
      {
        id: 'shb-osman-1',
        code: 'SHB-33',
        domain: 'İbadet',
        title: 'Cuma Namazı İçin Çarşıda (Zevrâ’da) İlk Dış Ezanın İhdas Edilmesi',
        arabicTitle: 'إحداث الأذان الأول يوم الجمعة عند الزوراء',
        reception: 'İcmâ ile Benimsendi',
        ruling:
          'Medîne’nin nüfusu artıp yerleşim alanları mescitten uzaklaşınca, halkın ticareti bırakıp Cuma namazına vaktinde hazırlanabilmesi için çarşıdaki Zevrâ mevkiinde bir ön ezan daha okutmuştur.',
        evidenceAndMethod:
          'Hz. Peygamber, Hz. Ebû Bekir ve Hz. Ömer dönemlerinde yalnızca hatip minbere çıktığında okunan tek ezan varken, değişen şehir ölçeği ve ibadete vesile olma (maslahat) ilkesiyle bu uygulamayı başlatmış ve ashâb sükûtî icmâ ile onaylamıştır.',
        madhhabReflection:
          'Dört Sünnî mezhep de Cuma günü okunan dış ezanı râşid halife sünneti ve sahâbe icmâı olarak kabul etmiş, İslam dünyasının tamamında asırlar boyu tatbik edilmiştir.',
        classicalSource: 'Buhârî, Cuma, 21; İbn Hacer, Fethu’l-Bârî, II, 394',
        linkedMeseleId: 'cuma-namazi-sartlari',
      },
      {
        id: 'shb-osman-2',
        code: 'SHB-34',
        domain: 'Miras Hukuku',
        title: 'Ölüm Hastalığında (Maraz-ı Mevt) Boşanan Eşin Mirastan Mahrum Edilememesi',
        arabicTitle: 'توريث المطلقة في مرض الموت (طلاق الفارّ)',
        reception: 'Cumhur Benimsedi',
        ruling:
          'Abdurrahman b. Avf’ın ölüm hastalığında eşini bâin talâkla boşaması üzerine, kocanın kötü niyetle eşini mirastan mahrum bırakmasını engellemek için iddet bitse dahi kadını mirasçı kılmıştır.',
        evidenceAndMethod:
          '“Bir şeyi vaktinden önce elde etmeye veya haksız engellemeye çalışan, mahrumiyetle cezalandırılır” (muâmele bi-nakîdi’l-kasd) ve sedd-i zerâi ilkesini işletmiştir.',
        madhhabReflection:
          'Hanefîler (iddet içinde ölürse), Mâlikîler (iddet bitse ve başkasıyla evlense dahi) ve Hanbelîler (başkasıyla evlenmedikçe) Hz. Osman’ın bu koruyucu kavlini benimsemiştir. İmam Şâfiî ise bâin talâkla evlilik bağı koptuğu için mirasın düşeceğini söylemiştir.',
        classicalSource: 'Mâlik, el-Muvatta’, Talâk, 38; İbn Kudâme, el-Muğnî, VII, 307',
        linkedMeseleId: 'maraz-i-mevt-tasarruflari-ve-far-talaki',
        linkedKaideId: 'kaide-99',
      },
      {
        id: 'shb-osman-3',
        code: 'SHB-35',
        domain: 'Muamelat',
        title: 'Kayıp Develerin (Dâlletü’l-İbil) Devlet Eliyle Toplanıp Bedelinin Saklanması',
        arabicTitle: 'التقاط ضالة الإبل وبيعها وحفظ ثمنها لصاحبها',
        reception: 'Mezhepler Arası Bölünme',
        ruling:
          'Hz. Peygamber zamanında kayıp develere dokunulmaması emredilmişken, zamanla hırsızlık ve gasp vakalarının artması üzerine kayıp develerin yakalanıp ilan edilmesini, satılarak bedelinin sahibi gelinceye kadar muhafaza edilmesini emretmiştir.',
        evidenceAndMethod:
          'Zamanın ve ahlâkî ortamın değişmesiyle (tegayyür-i zamân) malı koruma gayesinin gerektirdiği aracın değiştiğini görmüş; Hz. Ali ise satmak yerine devlet ahırında besleyip muhafaza etmeyi tercih etmiştir.',
        madhhabReflection:
          'Fıkıh usûlünde “zamanın değişmesiyle ahkâmın (örfe/maslahata dayalı tedbirlerin) değişmesi” (Mecelle md. 39) ilkesinin en klasik sahâbe örneklerinden biri olarak anılır.',
        classicalSource: 'Mâlik, el-Muvatta’, Akdiye, 46; Serahsî, el-Mebsût, XI, 5',
        linkedKaideId: 'kaide-39',
      },
      {
        id: 'shb-osman-4',
        code: 'SHB-36',
        domain: 'Muamelat',
        title: 'Gizli Malların (Nakit ve Ticaret) Zekâtının Mükellefin Kendi Tasarrufuna Bırakılması',
        arabicTitle: 'تفويض زكاة الأموال الباطنة إلى أربابها',
        reception: 'Cumhur Benimsedi',
        ruling:
          'Ziraî mahsuller ve sürüler (emvâl-i zâhire) devlet memurlarınca tahsil edilmeye devam ederken, nakit para ve ev içi servetlerin (emvâl-i bâtıne) zekâtını mükelleflerin kendilerinin hesaplayıp hak sahiplerine vermesini uygun görmüştür.',
        evidenceAndMethod:
          'Evlerin ve şahsî kasaların teftiş edilmesinin doğuracağı mahremiyet ihlalini ve toplumsal rahatsızlığı önlemek için devlet yetkisini görünür mallarla sınırlandırmıştır.',
        madhhabReflection:
          'Hanefî, Şâfiî ve Hanbelî fıkhında “emvâl-i zâhire / emvâl-i bâtıne” ayrımı doğrudan Hz. Osman’ın bu uygulamasına dayandırılmıştır.',
        classicalSource: 'Ebû Ubeyd, Kitâbü’l-Emvâl, s. 544; Kâsânî, Bedâi‘u’s-Sanâi‘, II, 36',
      },
    ],
  },
  {
    id: 'muaz-bin-cebel',
    name: 'Muâz b. Cebel',
    fullName: 'Ebû Abdirrahmân Muâz b. Cebel el-Ensârî el-Hazrecî (r.a.)',
    arabicName: 'معاذ بن جبل رضي الله عنه',
    epithet: 'A‘lemü’l-Ümme bi’l-Halâl ve’l-Harâm · İçtihat Metodolojisinin Sembolü',
    deathHijri: 'v. 18',
    deathMiladi: '639',
    region: 'Şam / Yemen',
    fatwaRank: 'Hulefâ-i Râşidîn / Müctehid Sahâbî',
    methodologySummary:
      'Kitap–Sünnet–İçtihat hiyerarşisini açıkça formüle eden, uzak bölgelerde maslahat ve kolaylığı gözeten dinamik fıkıh anlayışı.',
    biography:
      'Hz. Peygamber’in “Ümmetimin helal ve haramı en iyi bileni Muâz b. Cebel’dir” buyurduğu genç Ensâr âlimidir. Yemen’e kadı ve muallim olarak gönderilirken nebevî onaya mazhar olan meşhur içtihat diyaloğu, İslam hukuk metodolojisinin (Usûl-i Fıkıh) kurucu manifestosu kabul edilir. Daha sonra Şam bölgesinde ilim halkaları kurarak Şam fıkıh geleneğinin temelini atmıştır.',
    keyPrinciples: [
      'Hüküm istinbatında Kitap → Sünnet → Müctehidin re’yi (içtihadı) sırasını izlemek',
      'Malî ibadetlerde (zekât) hem verenlerin kolaylığını hem de Medîne/yerel fakirlerin gerçek ihtiyacını gözetmek',
      'İbadette cemaat bütünlüğünü korumak adına makul fiilî telafi (mesbûk uygulaması) geliştirmek',
      'Bölgesel şartlar ve maslahatlar çerçevesinde nassın maksadını canlı tutmak',
    ],
    tabiunChain: 'Ebû İdrîs el-Havlânî · Ebû Müslim el-Havlânî · Cübeyr b. Nüfeyr → Şam Fıkhı (Evzâî)',
    madhhabLegacy:
      'Usûl-i fıkıhta re’y ve kıyasın meşruiyet delili olarak dört mezhebin ortak dayanağıdır; zekâtta bedel (kıymet) ödeme içtihadı ise Hanefî mezhebinin temel hüccetidir.',
    opinions: [
      {
        id: 'shb-muaz-1',
        code: 'SHB-37',
        domain: 'Usûl & Metodoloji',
        title: 'Kitap ve Sünnette Bulunmayan Meselede Re’y ile İçtihat Yapma İlkesi',
        arabicTitle: 'حديث معاذ في الاجتهاد بالرأي عند عدم النص',
        reception: 'İcmâ ile Benimsendi',
        ruling:
          'Yemen’e kadı olarak giderken Hz. Peygamber’in “Allah’ın Kitabında ve Resûlünün sünnetinde bulamazsan ne ile hükmedersin?” sorusuna “Kendi görüşümle (re’yimle) içtihat ederim ve bu hususta gevşeklik göstermem” cevabını vermiştir.',
        evidenceAndMethod:
          'Hz. Peygamber’in onun göğsüne vurup “Allah’ın Resûlünün elçisini muvaffak kılan Allah’a hamdolsun” diyerek onaylaması, hukukun sabit nasslarla sınırlı kalmayıp kıyas ve içtihatla yeni olayları kuşatacağını tescil etmiştir.',
        madhhabReflection:
          'Dört Sünnî mezhebin tamamı usûl kitaplarının kıyas ve içtihat bahislerinde Muâz hadisini temel delil olarak zikreder.',
        classicalSource: 'Ebû Dâvûd, Akdiye, 11; Tirmizî, Ahkâm, 3; İbn Kayyim, İ‘lâmü’l-Muvakkiîn, I, 155',
      },
      {
        id: 'shb-muaz-2',
        code: 'SHB-38',
        domain: 'Muamelat',
        title: 'Zekâtın Aynî Mal Yerine Kumaş/Kıymet (Bedel) Olarak Tahsil Edilmesi',
        arabicTitle: 'أخذ القيمة والعروض في الزكاة عند معاذ',
        reception: 'Hanefîler Benimsedi',
        ruling:
          'Yemen halkından arpa ve mısır zekâtı yerine dokuma kumaş ve elbise (hamîs/lebîs) kabul ederek “Bu sizin için daha kolay, Medîne’deki muhacirler için de daha faydalıdır” demiştir.',
        evidenceAndMethod:
          'Zekâttaki temel gayenin (illet-i teşrî) fakirin ihtiyacını gidermek (seddü’l-halle) olduğunu görerek, yerel üretim fazlalığı ile alıcı ihtiyacını buluşturmuştur.',
        madhhabReflection:
          'Hanefî mezhebi (ve İmam Buhârî’nin bab başlığı tercihi) zekât ve fitrede kıymet (nakit veya eşdeğer ihtiyaç malı) ödenmesinin caiz olduğu konusunda Muâz b. Cebel’in bu tatbikatını ana delil kabul eder. Şâfiî, Mâlikî ve Hanbelîler ise aynî edayı esas alır.',
        classicalSource: 'Buhârî, Zekât, 33 (muallak); Ebû Ubeyd, el-Emvâl, s. 438',
        linkedMeseleId: 'zekatta-temlik-sarti',
      },
      {
        id: 'shb-muaz-3',
        code: 'SHB-39',
        domain: 'Miras Hukuku',
        title: 'Müslümanın Gayrimüslim Akrabasından Miras Alabileceği İçtihadı',
        arabicTitle: 'توريث المسلم من قريبه غير المسلم',
        reception: 'Münferid Sahâbe İçtihadı',
        ruling:
          'Müslüman bir kimsenin gayrimüslim yakınına mirasçı olabileceğini, ancak gayrimüslimin Müslümana mirasçı olamayacağını savunmuştur.',
        evidenceAndMethod:
          '“İslam yücedir, onun üzerine çıkılmaz” (الإسلام يعلو ولا يعلى) ilkesi ile Müslüman erkeğin ehl-i kitap kadınla evlenebilmesine kıyas yapmıştır.',
        madhhabReflection:
          'Dört mezhebin tamamı “Müslüman kâfire, kâfir de Müslümana mirasçı olamaz” sahih hadisine dayanarak karşılıklı miras engelinde ittifak etmiştir; Muâz b. Cebel, Muâviye ve sonraki dönemde İbn Teymiyye’nin bu görüşü müstakil bir azınlık içtihadı olarak literatürde yer alır.',
        classicalSource: 'Ebû Dâvûd, Ferâiz, 10; İbn Kayyim, Ahkâmü Ehli’z-Zimme, II, 853',
        linkedMeseleId: 'din-ayriliginin-mirasa-etkisi',
      },
      {
        id: 'shb-muaz-4',
        code: 'SHB-40',
        domain: 'İbadet',
        title: 'Cemaate Sonradan Yetişen Kimsenin (Mesbûk) İmama Bulunduğu Hâlde Uyması',
        arabicTitle: 'إدراك المسبوق الإمام على أي حال وجده',
        reception: 'İcmâ ile Benimsendi',
        ruling:
          'Namaza geç geldiğinde imamı hangi rükünde (secde, oturuş vb.) bulursa doğrudan o hâlde imama uymuş, imam selam verince kaçırdığı rekâtları tek başına tamamlamıştır.',
        evidenceAndMethod:
          'İlk dönemlerde geç gelenler kaçırdıkları kısmı önce kılıp sonra imama katılırken, Muâz b. Cebel cemaat düzenini koruyan bu pratik usûlü uygulayınca Hz. Peygamber “Muâz size güzel bir sünnet/çığır açtı, siz de öyle yapın” diyerek onaylamıştır.',
        madhhabReflection:
          'Dört Sünnî mezhebin tamamı mesbûkun imama bulunduğu rükünde hemen katılacağını ve selamdan sonra eksiklerini tamamlayacağını icmâ ile kabul etmiştir.',
        classicalSource: 'Ebû Dâvûd, Salât, 31; Ahmed b. Hanbel, el-Müsned, V, 233',
      },
    ],
  },
  {
    id: 'ebu-hureyre',
    name: 'Ebû Hüreyre ed-Devsî',
    fullName: 'Abdurrahman b. Sahr ed-Devsî el-Yemânî (Ebû Hüreyre)',
    arabicName: 'أبو هريرة الدوسي',
    epithet: 'Hâfızü’s-Sünne · En Çok Hadis Rivayet Eden Müctehid Sahâbî',
    deathHijri: '59',
    deathMiladi: '679',
    region: 'Medîne',
    fatwaRank: 'Müksirûn fi’l-Hadîs · Müctehid Sahâbî',
    methodologySummary:
      'Nebevî hadislerin lafzî bütünlüğünü en yüksek hafıza disipliniyle koruyan, Medîne’de kadılık/fetva ve ders halkalarıyla özellikle taharet, ibadet, ticaret ve aile hukukunda sünnet merkezli içtihat çizgisini temsil eden büyük sahâbîdir.',
    biography:
      'Hicretin yedinci yılında Hayber fethi sırasında Müslüman olmuş ve o günden Hz. Peygamber’in vefatına kadar Suffe’de kalarak dört yıl boyunca gecesini gündüzünü nebevî ilmi ezberlemeye adamıştır. 5.374 hadisle sahâbe arasında en fazla hadis nakleden râvi olmasının yanı sıra Hz. Ömer tarafından Bahreyn valiliğine, Hz. Osman sonrası Medîne idareciliğine getirilmiş; Medîne’de fetva veren müctehid sahâbîler arasında yer almıştır.',
    keyPrinciples: [
      'Sahih nebevî hadisi kişisel kıyas ve benzetmeye daima takdim etmek',
      'Doğrudan şahit olan bir başka sahâbînin (örneğin Hz. Âişe’nin) tashihi karşısında derhal rücû ederek ilmî dürüstlüğü korumak',
      'Taharet, ticaret (musarrât, neceş, iflas) ve aile hukukunda net ve uygulanabilir nebevî ölçüleri yaşatmak',
    ],
    tabiunChain:
      'Saîd b. el-Müseyyeb (damadı) · İbn Sîrîn · Atâ b. Ebî Rebâh · Ebû Seleme b. Abdurrahman · Hemmâm b. Münebbih → İmam Mâlik, İmam Şâfiî ve Hanbelî hadis-fıkıh geleneği',
    madhhabLegacy:
      'Dört Sünnî mezhebin ahkâm hadisleri omurgasının neredeyse üçte biri Ebû Hüreyre kanalıyla nakledilmiş; özellikle Mâlikî, Şâfiî ve Hanbelî mezhepleri ile muhakkik Hanefîler onun fıkhî rivayetlerini temel delil kabul etmiştir.',
    opinions: [
      {
        id: 'shb-hureyre-1',
        code: 'SHB-501',
        domain: 'İbadet',
        title: 'Namazda İmamın Arkasında Fâtiha’nın İçinden Okunması',
        arabicTitle: 'قراءة الفاتحة خلف الإمام سراً (اقرأ بها في نفسك يا فارسي)',
        reception: 'Mezhepler Arası Bölünme',
        ruling:
          'İmamın arkasında namaz kılan kimsenin, imam sesli okusa dahi Fâtiha sûresini kendi içinden okumasını gerekli görmüş ve kendisine soru soran Fârisî’ye “Onu içinden oku!” diye fetva vermiştir.',
        evidenceAndMethod:
          '“Kim içinde Ümmü’l-Kur’ân (Fâtiha) okunmayan bir namaz kılarsa o namaz eksiktir” (Müslim, Salât, 38) hadisini bizzat rivayet edip cemaat namazına da teşmil etmiştir.',
        madhhabReflection:
          'İmam Şâfiî tüm namazlarda muktedîye Fâtiha’yı farz kılarken doğrudan Ebû Hüreyre’nin bu fetvasına dayanır; Hanefîler imamın kıraatini yeterli görür, Mâlikî ve Hanbelîler ise sirrî namazda okunacağını savunur.',
        classicalSource: 'Müslim, Salât, 38; Mâlik, el-Muvatta’, Nidâ, 39; İbn Ebî Şeybe, el-Musannef, I, 328',
        linkedMeseleId: 'namazda-fatiha-ve-imama-uyan',
      },
      {
        id: 'shb-hureyre-2',
        code: 'SHB-502',
        domain: 'Muamelat',
        title: 'Sütü Biriktirilerek Satılan Hayvanda (Musarrât) İade ve Bir Sâ‘ Hurma Tazmini',
        arabicTitle: 'خيار المشتري في الشاة المصراة وردها مع صاع من تمر',
        reception: 'Cumhur Benimsedi',
        ruling:
          'Sütlü görünsün diye memesi bağlanıp sütü biriktirilmiş koyun veya deveyi satın alan alıcının, durumu fark edince üç gün içinde hayvanı iade edebileceğini ve sağdığı süte karşılık bir sâ‘ hurma vereceğini rivayet etmiştir.',
        evidenceAndMethod:
          'Alışverişte aldatmayı (tağrîr) önleyen ve sağdığı sütün tazminini anlaşmazlığa yol açmayacak sabit bir ölçüye (bir sâ‘ hurma) bağlayan nebevî hükmü aktarmıştır.',
        madhhabReflection:
          'Mâlikî, Şâfiî ve Hanbelî mezhepleri bu hadisi doğrudan uygular; Hanefîler (Ebû Hanîfe) ise genel tazminat kıyasına göre sütün misli veya nakit kıymetinin ödeneceğini savunarak usûlde meşhur “musarrât tartışması”nı doğurmuştur.',
        classicalSource: 'Buhârî, Büyû‘, 64; Müslim, Büyû‘, 11–14; İbn Ebî Şeybe, el-Musannef, IV, 336',
        linkedMeseleId: 'satista-ayip-muhayyerligi-ve-ers',
      },
      {
        id: 'shb-hureyre-3',
        code: 'SHB-503',
        domain: 'İbadet',
        title: 'Köpeğin Yaladığı Kabın İlki Toprakla Olmak Üzere Yedi Defa Yıkanması',
        arabicTitle: 'غسل الإناء من ولوغ الكلب سبع مرات أولاهن بالتراب',
        reception: 'Cumhur Benimsedi',
        ruling:
          'Bir kaba köpek ağzını sokup yaladığında o kabın temizlenmesi için biri toprakla olmak üzere toplam yedi defa yıkanması gerektiğini nakletmiştir.',
        evidenceAndMethod:
          'Taharette taabbüdî sayı ve temizleme maddesi (toprakla ovalama) belirleyen açık nebevî emri korumuştur.',
        madhhabReflection:
          'Şâfiî ve Hanbelî mezhepleri biri toprakla yedi yıkamayı farz, Mâlikîler topraksız yedi yıkamayı taabbüdî, Hanefîler ise genel necaset temizliği ölçüsünde üç yıkamayı yeterli kabul etmiştir.',
        classicalSource: 'Buhârî, Vudû’, 33; Müslim, Tahâret, 89–93; İbn Ebî Şeybe, el-Musannef, I, 169',
      },
      {
        id: 'shb-hureyre-4',
        code: 'SHB-504',
        domain: 'Aile Hukuku',
        title: 'Bir Kadının Halası veya Teyzesiyle Aynı Nikâhta Birleştirilmesinin Haramlığı',
        arabicTitle: 'تحريم الجمع بين المرأة وعمتها أو خالتها في النكاح',
        reception: 'İcmâ ile Benimsendi',
        ruling:
          'Bir erkeğin aynı anda bir kadınla onun halasını yahut teyzesini nikâhı altında bulundurmasının haram olduğunu rivayet etmiştir.',
        evidenceAndMethod:
          'Kur’ân’da iki kız kardeşin birleştirilmesinin yasaklanmasını (Nisâ 4/23), sünnetin beyanıyla akrabalar arası sıla-i rahmi zedeleyecek hala-yeğen ve teyze-yeğen birleşimine genişleten meşhur hadisi nakletmiştir.',
        madhhabReflection:
          'Dört Sünnî mezhebin tamamı bu hadis üzerine icmâ etmiş; usûl-i fıkıhta “meşhur sünnetin Kur’ân’ın hükmünü beyan ve ziyade etmesi” konusunun baş örneği sayılmıştır.',
        classicalSource: 'Buhârî, Nikâh, 27; Müslim, Nikâh, 33–40; Mâlik, el-Muvatta’, Nikâh, 34',
      },
    ],
  },
];

export const SAHABE_PROFILES: SahabeProfile[] = BASE_SAHABE_PROFILES.map((profile) => ({
  ...profile,
  opinions: [...profile.opinions, ...(SAHABE_FETVALARI_EK[profile.id] ?? [])],
}));

const BASE_SAHABE_DEBATES: SahabeDebate[] = [
  {
    id: 'debate-dede-kardes',
    code: 'İHT-01',
    domain: 'Miras Hukuku',
    title: 'Dede ile Kardeşlerin Birlikte Mirasçılığı',
    arabicTitle: 'ميراث الجد مع الإخوة',
    context:
      'Kur’ân-ı Kerîm’de babanın yokluğunda dedenin öz ve baba bir kardeşlerle nasıl paylaşım yapacağına dair açık nass bulunmadığı için, sahâbenin en uzun soluklu ve en meşhur hukukî müzakerelerinden biri bu konuda cereyan etmiştir.',
    sideA: {
      companions: 'Hz. Ebû Bekir · Abdullah b. Abbâs · Hz. Âişe',
      stance:
        'Dede tıpkı baba hükmündedir; baba nasıl tüm kardeşleri mirastan düşürüyorsa sahih dede de öz, baba bir ve anne bir kardeşlerin tamamını hacbeder.',
      evidence:
        'Kur’ân’da dedeler için “eb/âbâ” (baba) lafzı kullanılır (Yûsuf 12/38) ve oğlun oğlu oğul yerine geçtiği gibi babanın babası da babanın yerine geçer.',
      adoptedBy: 'Hanefî mezhebi (Ebû Hanîfe’nin müftâ bih görüşü) ve Zâhirîler',
    },
    sideB: {
      companions: 'Zeyd b. Sâbit · Hz. Ali · İbn Mes‘ûd (detay farklarıyla)',
      stance:
        'Dede kardeşleri düşürmez; her ikisi de murise baba vasıtasıyla eşit mesafede olduğundan mukâseme (paylaşım) veya belirli asgari hisseyle birlikte mirasçı olurlar.',
      evidence:
        'Baba bir ağaç kökü gibidir; ondan hem yukarıya (dede) hem yana (kardeş) eşit uzaklıkta iki dal uzanır, biri diğerini tamamen silemez.',
      adoptedBy: 'Mâlikî, Şâfiî, Hanbelî mezhepleri ile Hanefîlerde İmâmeyn',
    },
    historicalOutcome:
      'İslam miras hukukunun iki ana ekolünü doğurmuştur: Hanefî usûlü Hz. Ebû Bekir’in sade hacb kuralını, Cumhur ise Zeyd b. Sâbit’in mukâseme cetvelini esas almıştır.',
    source: 'Buhârî, Ferâiz, 9; Beyhakî, es-Sünenü’l-Kübrâ, VI, 245',
    linkedMeseleId: 'dede-ile-birlikte-kardeslerin-mirasciligi',
  },
  {
    id: 'debate-avl',
    code: 'İHT-02',
    domain: 'Miras Hukuku',
    title: 'Ferâizde Payların Toplamı 1’i Aştığında Avl Uygulaması',
    arabicTitle: 'مسألة العول في الفرائض',
    context:
      'Hz. Ömer’in hilafetinde ilk kez koca (1/2) ve iki öz kız kardeşin (2/3) birlikte mirasçı olduğu tereke ortaya çıkınca, payların toplamı 7/6’ya ulaştı ve Hz. Ömer sahâbeyi istişareye çağırdı.',
    sideA: {
      companions: 'Hz. Ömer · Hz. Ali · Zeyd b. Sâbit · İbn Mes‘ûd',
      stance:
        'Alacaklıların iflas masasında orantılı paylaşım (garâmet) yapması gibi, tüm farz sahiplerinin payından eşit oranda kesinti yapılarak ortak payda yükseltilir (Avl).',
      evidence:
        '“Allah’ın hak sahiplerine verdiği paylardan hangisini öne alıp hangisini geride bırakacağımızı bilemeyiz; adalet hepsinden eşit oranda eksiltmektir.”',
      adoptedBy: 'Dört Sünnî mezhebin tamamı (Hanefî, Mâlikî, Şâfiî, Hanbelî)',
    },
    sideB: {
      companions: 'Abdullah b. Abbâs',
      stance:
        'Avl reddedilir; Kur’ân’da payı hiç değişmeyen veya üst sınırda olan koca/anne tam payını alır, eksiklik ise asabeye dönüşebilen kızlara veya kız kardeşlere yansıtılır.',
      evidence:
        'Nisâ ayetlerindeki sabit paylar matematiksel çelişki taşımaz; eksiklik öncelik sırasına göre alt gruba girer.',
      adoptedBy: 'Sünnî fıkıhta infirâd kalmış, Ca‘ferî fıkhında benimsenmiştir',
    },
    historicalOutcome:
      'Hz. Ömer döneminde ashâbın ittifakıyla yerleşen avl kuralı, Sünnî ferâiz hukukunun temel taşı hâline gelmiştir.',
    source: 'Beyhakî, es-Sünenü’l-Kübrâ, VI, 253; Serahsî, el-Mebsût, XXIX, 154',
    linkedMeseleId: 'avl-ve-redd-uygulamasi',
  },
  {
    id: 'debate-uc-talak',
    code: 'İHT-03',
    domain: 'Aile Hukuku',
    title: 'Tek Mecliste veya Tek Lafızda Verilen Üç Talâkın Hükmü',
    arabicTitle: 'الطلاق الثلاث بلفظ واحد',
    context:
      'Boşama yetkisinin öfke anında bir çırpıda tüketilmeye başlanması üzerine, tek seferde söylenen üç talâkın bir mi yoksa üç bâin talâk mı sayılacağı sahâbe döneminden itibaren tartışılmıştır.',
    sideA: {
      companions: 'Hz. Ömer · Hz. Osman · Hz. Ali · İbn Ömer · İbn Mes‘ûd',
      stance:
        'Tek mecliste verilen üç talâk üç olarak infaz edilir ve koca artık hülle olmaksızın eşine dönemez.',
      evidence:
        'İnsanlar kendilerine tanınan teenni ve düşünme süresini suistimal ettiğinden, caydırıcı maslahat (sedd-i zerâi) gereği söyledikleri sözle bağlanırlar.',
      adoptedBy: 'Dört Sünnî mezhebin cumhuru (Hanefî, Mâlikî, Şâfiî, Hanbelî)',
    },
    sideB: {
      companions: 'Abdullah b. Abbâs (bir rivayette) · Zübeyr b. Avvâm',
      stance:
        'Tek lafızla veya aynı mecliste söylenen üç talâk yalnızca bir ric‘î talâk hükmündedir.',
      evidence:
        'Hz. Peygamber ve Hz. Ebû Bekir dönemlerinde tek meclisteki üç talâkın bir sayıldığına dair sahih Müslim rivayeti ve Kur’ân’ın aşamalı boşama emri (Bakara 2/229).',
      adoptedBy: 'İbn Teymiyye, İbn Kayyim ve modern İslam aile hukuku kanunları',
    },
    historicalOutcome:
      'Klasik dönemde dört mezhep Hz. Ömer’in uygulamasını sürdürürken, modern aile kanunlaştırmalarında aile bütünlüğünü korumak adına İbn Abbâs rivayeti öne çıkmıştır.',
    source: 'Müslim, Talâk, 15; İbn Rüşd, Bidâyetü’l-Müctehid, II, 61',
  },
  {
    id: 'debate-hamile-iddet',
    code: 'İHT-04',
    domain: 'Aile Hukuku',
    title: 'Hamile İken Kocası Ölen Kadının İddet Süresi',
    arabicTitle: 'عدة الحامل المتوفى عنها زوجها',
    context:
      'Bakara 2/234 ayeti kocası ölen kadın için 4 ay 10 gün iddet belirlerken, Talâk 65/4 ayeti hamile kadınların iddetinin doğumla biteceğini belirtir. İki ayetin kesiştiği durumda hangisinin esas alınacağı tartışılmıştır.',
    sideA: {
      companions: 'Abdullah b. Mes‘ûd · Hz. Ömer · Ümmü Seleme',
      stance:
        'Kocası ölen hamile kadın, ölümden kısa süre sonra dahi doğum yapsa iddeti doğumla tamamen sona erer.',
      evidence:
        'Talâk Sûresi (en-Nisâü’l-Kusra) Bakara’dan sonra nazil olmuş ve hamileleri tahsis etmiştir; ayrıca Sübey‘a el-Eslemiyye hadisi bu hükmü açıkça ortaya koyar.',
      adoptedBy: 'Dört Sünnî mezhebin tamamı (icmâ ile kesinleşti)',
    },
    sideB: {
      companions: 'Hz. Ali · Abdullah b. Abbâs (ilk görüşleri)',
      stance:
        'İki ayetle birden amel edebilmek için kadın iki süreden hangisi daha uzunsa (4 ay 10 gün veya doğum — eb‘adü’l-eceleyn) onu beklemelidir.',
      evidence:
        'İki ayet arasında zahirî bir teâruz bulunduğundan her ikisinin hükmünü cem‘ eden ihtiyatlı süre tercih edilmelidir.',
      adoptedBy: 'Sünnî fıkıhta terk edilmiş, İbn Abbâs’ın da Sübey‘a hadisi sonrası döndüğü rivayet edilmiştir',
    },
    historicalOutcome:
      'Usûl-i fıkıhta “sonradan gelen özel hükmün önceki genel hükmü tahsis etmesi” ilkesinin en berrak örneği olarak dört mezhepte icmâ ile yerleşmiştir.',
    source: 'Buhârî, Tefsîr (Talâk), 1; İbn Abdilber, el-İstizkâr, XVIII, 140',
  },
  {
    id: 'debate-sevad',
    code: 'İHT-05',
    domain: 'Muamelat',
    title: 'Fethedilen Sevâd Arazisinin Dağıtımı veya Kamu Vakfı Yapılması',
    arabicTitle: 'الخلاف في قسمة أرض السواد بالعراق',
    context:
      'Kâdisiye zaferiyle Irak’ın verimli Sevâd toprakları fethedilince, bu arazilerin Hayber gibi askerlere mi dağıtılacağı yoksa devlet hazinesi adına harâca mı bağlanacağı üç gün süren şûrâda tartışıldı.',
    sideA: {
      companions: 'Hz. Ömer · Hz. Ali · Hz. Osman · Muâz b. Cebel',
      stance:
        'Arazi askerlere mülk olarak dağıtılmaz; yerli halkın elinde harâc vergisiyle bırakılarak tüm Müslüman nesillerin ortak kamu geliri (fey) hâline getirilir.',
      evidence:
        'Haşr 59/7–10 ayetleri gelecek nesillerin de bu gelirde hakkı olduğunu gösterir; arazi dağıtılsa sınır askerlerinin maaşları ve kamu giderleri karşılanamaz.',
      adoptedBy: 'Hanefî, Mâlikî ve Hanbelî kamu maliyesi hukuku',
    },
    sideB: {
      companions: 'Bilâl b. Rebâh · Abdurrahman b. Avf · Zübeyr b. Avvâm',
      stance:
        'Savaşla (anveten) fethedilen topraklar da taşınır ganimetler gibi beşte biri hazineye ayrıldıktan sonra fatih askerlere taksim edilmelidir.',
      evidence:
        'Enfâl 8/41 ganimet ayetinin zahiri ve Hz. Peygamber’in Hayber arazisinin yarısını gazilere paylaştırmış olması.',
      adoptedBy: 'İmam Şâfiî’nin aslî görüşü (ancak gazilerin gönüllü feragatiyle vakıf caiz)',
    },
    historicalOutcome:
      'Üç günlük şûrâ sonunda Hz. Ömer’in Haşr Sûresi istidlali ikna edici bulunarak İslam tarihinde harâc ve mîrî arazi (kamu mülkiyeti) sistemi kurumsallaştı.',
    source: 'Ebû Yûsuf, Kitâbü’l-Harâc, s. 24–27; Belâzürî, Fütûhu’l-Büldân, s. 266',
  },
  {
    id: 'debate-ziynet-zekat',
    code: 'İHT-06',
    domain: 'Muamelat',
    title: 'Kadınların Kullandığı Altın ve Gümüş Takıların Zekâtı',
    arabicTitle: 'زكاة الحلي المباح للنساء',
    context:
      'Kadınların günlük veya özel günlerde takındığı mubah altın ve gümüş ziynet eşyalarının yatırım serveti mi yoksa şahsî kullanım eşyası mı sayılacağı sahâbe arasında ihtilafa konu olmuştur.',
    sideA: {
      companions: 'Hz. Ömer · Abdullah b. Mes‘ûd · Abdullah b. Amr',
      stance:
        'Nisap miktarını aşan altın ve gümüş ziynet eşyaları, kullanım amacıyla dahi olsa yıllık %2,5 zekâta tâbidir.',
      evidence:
        'Kur’ân ve Sünnetteki altın-gümüş zekât emirleri mutlaktır ve altın-gümüş bizzat değer ölçüsü (semen-i hılkî) olduğundan kullanım eşyasına kıyas edilmez.',
      adoptedBy: 'Hanefî mezhebi (ve İbn Hazm’ın bir değerlendirmesi)',
    },
    sideB: {
      companions: 'Hz. Âişe · Abdullah b. Ömer · Câbir b. Abdullah · Enes b. Mâlik',
      stance:
        'İsrafa kaçmayan ve mubah süslenme amacıyla kullanılan takılar tıpkı elbise ve ev eşyası gibi aslî ihtiyaç sayılır; bunlarda zekât gerekmez.',
      evidence:
        'Hz. Âişe’nin kendi bakımındaki yetim kızların altın takılarından zekât çıkarmadığı ve Câbir’in “Takıda zekât yoktur” rivayeti.',
      adoptedBy: 'Mâlikî, Şâfiî ve Hanbelî mezheplerinin cumhuru',
    },
    historicalOutcome:
      'Kûfe fıkhı (Hanefî) fakirin hakkını gözeterek ziynette zekâtı esas alırken, Hicaz fıkhı (Mâlikî–Şâfiî–Hanbelî) kullanım eşyası muafiyetini benimsemiştir.',
    source: 'Mâlik, el-Muvatta’, Zekât, 10; İbn Ebî Şeybe, el-Musannef, II, 381',
    linkedMeseleId: 'zekatta-temlik-sarti',
  },
  {
    id: 'debate-musereke',
    code: 'İHT-07',
    domain: 'Miras Hukuku',
    title: 'Müşereke (Himâriyye) Meselesi: Öz Kardeşlerin Anne Bağıyla Pay Alması',
    arabicTitle: 'المسألة المشتركة (الحمارية)',
    context:
      'Koca (1/2), anne (1/6), iki anne bir kardeş (1/3) ve öz erkek kardeşler birlikte mirasçı kaldığında tereke tamamen tükenir; öz kardeşlerin eli boş mu kalacağı yoksa anne bir kardeşlerle ortak mı olacağı tartışılmıştır.',
    sideA: {
      companions: 'Hz. Ömer (ikinci kararı) · Hz. Osman · Zeyd b. Sâbit',
      stance:
        'Öz kardeşler, babalarının varlığı sebebiyle anne bir kardeşlerden daha az hakka düşürülemez; 1/3 hissesine anne bir kardeşlerle eşit ortak olurlar.',
      evidence:
        'Öz kardeşlerin “Babamızı bir taş (veya eşek) farz et; annemiz bir değil mi?” itirazındaki güçlü hakkaniyet ve yakınlık istidlali.',
      adoptedBy: 'Mâlikî ve Şâfiî mezhepleri',
    },
    sideB: {
      companions: 'Hz. Ali · Abdullah b. Mes‘ûd · İbn Abbâs · Übey b. Kâ‘b',
      stance:
        'Öz erkek kardeşler asabedir; ashâbü’l-ferâiz terekenin tamamını tükettiği için asabeye kalan sıfır olur ve ortaklık kurulmaz.',
      evidence:
        '“Sabit payları hak sahiplerine verin; artan olursa en yakın erkek akrabaya (asabe) verin” hadisinin kesin lafzı.',
      adoptedBy: 'Hanefî ve Hanbelî mezhepleri',
    },
    historicalOutcome:
      'Hz. Ömer’in ilk yıl asabe kuralıyla, ertesi yıl ise hakkaniyet gereği ortaklık kararıyla hükmetmesi üzerine “O gün o şekilde hükmettik, bugün böyle hükmediyoruz” demesi içtihadın zamanla yenilenebileceğinin meşhur delili olmuştur.',
    source: 'Beyhakî, es-Sünenü’l-Kübrâ, VI, 255; İbn Kudâme, el-Muğnî, VI, 181',
    linkedMeseleId: 'musereke-himariyye-meselesi',
  },
  {
    id: 'debate-fitre-kiymet',
    code: 'İHT-08',
    domain: 'İbadet',
    title: 'Zekât ve Fitrede Aynî Edâ mı, Nakit/Kıymet Ödemesi mi?',
    arabicTitle: 'إخراج الزكاة والفطرة عيناً أم قيمة',
    context:
      'Zekât ve fıtır sadakasının hadiste sayılan tarım/hayvan cinsleriyle aynen mi verilmesi gerektiği, yoksa fakirin gerçek ihtiyacına göre nakit veya başka bir ihtiyaç malıyla (kıymet) ödenip ödenemeyeceği sahâbe uygulamasında farklılaşmıştır.',
    sideA: {
      companions: 'Muâz b. Cebel · (sonrasında Tâbiûndan Ömer b. Abdülazîz ve Hasan-ı Basrî)',
      stance:
        'Mükellef için daha kolay, fakir için daha yararlı olduğunda zekâtın ve fitrenin değeri (nakit veya ihtiyaç eşyası) olarak verilmesi caizdir.',
      evidence:
        'Muâz b. Cebel’in Yemen’de tahıl yerine elbise/kumaş tahsil ederek “Bu sizin için daha kolay, Medîne’deki muhacirler için daha faydalıdır” demesi.',
      adoptedBy: 'Hanefî mezhebi (ve çağdaş fetva kurullarının büyük çoğunluğu)',
    },
    sideB: {
      companions: 'Abdullah b. Ömer · Ebû Saîd el-Hudrî',
      stance:
        'Özellikle fıtır sadakasında hadiste tasrih edilen temel gıda maddelerinden bir sâ‘ ölçüsünde aynî olarak verilmesi gerekir.',
      evidence:
        'Hz. Peygamber’in her yıl hurma veya arpadan bir sâ‘ farz kıldığına dair sabit Medîne uygulaması.',
      adoptedBy: 'Mâlikî, Şâfiî ve Hanbelî mezhepleri (İbn Teymiyye ihtiyaç hâlinde kıymete cevaz verir)',
    },
    historicalOutcome:
      'Fıkıh tarihinde taabbüdîlik (lafza bağlılık) ile ta‘lîl (maslahat ve ihtiyaca uygunluk) yaklaşımları arasındaki metodolojik farkın en net göstergelerinden biri olmuştur.',
    source: 'Buhârî, Zekât, 33 & 70; İbn Ebî Şeybe, el-Musannef, II, 398',
  },
];

export const SAHABE_DEBATES: SahabeDebate[] = [
  ...BASE_SAHABE_DEBATES,
  ...SAHABE_IHTILAFLARI_EK,
];

export interface KavliSahabiRuleRow {
  madhhab: MadhhabId;
  madhhabLabel: string;
  stance: string;
  bindingScope: string;
  nonBindingScope: string;
  keyReason: string;
}

export const KAVLI_SAHABI_USUL_MATRIX: KavliSahabiRuleRow[] = [
  {
    madhhab: 'hanefi',
    madhhabLabel: 'Hanefî Mezhebi',
    stance: 'Hüccet (Kıyasa Tercih Edilir)',
    bindingScope:
      'Re’y ile bilinemeyen (taabbüdî/miktar) konulardaki sahâbî kavli merfû hadis hükmündedir; diğer meselelerde müctehid büyük sahâbînin (Hulefâ-i Râşidîn, İbn Mes‘ûd vb.) kavli kıyasa takdim edilir.',
    nonBindingScope:
      'Sahâbîler kendi aralarında ihtilaf ettiğinde müctehid onların görüşlerinden delili en kuvvetli olanı seçer; ancak tamamının dışına çıkmaz.',
    keyReason:
      'Ebû Hanîfe: “Allah’ın Kitabında ve Sünnetinde bulamazsam sahâbenin sözünü alırım; onlardan dilediğimin görüşünü tercih ederim ama onların dışına çıkıp başkalarına gitmem.”',
  },
  {
    madhhab: 'maliki',
    madhhabLabel: 'Mâlikî Mezhebi',
    stance: 'Geniş Hüccet (Özellikle Medîne Sahâbîleri)',
    bindingScope:
      'Büyük sahâbîlerin ve özellikle Medîne tatbikatını yansıtan sahâbî fetvaları (Hz. Ömer, Zeyd b. Sâbit, İbn Ömer) haber-i vâhidi tahsis edebilecek ve kıyasa öncelenecek güçtedir.',
    nonBindingScope:
      'Medîne’nin yerleşik uygulamasına (amel-i ehl-i Medîne) aykırı düşen münferid bir sahâbî görüşü bağlayıcı görülmez.',
    keyReason:
      'İmam Mâlik’in el-Muvatta’ eseri sahâbe fetva ve kazaî kararlarını (âsâr) nebevî sünnetin canlı yorumu ve devamı olarak doğrudan delil zincirine dâhil eder.',
  },
  {
    madhhab: 'safii',
    madhhabLabel: 'Şâfiî Mezhebi',
    stance: 'Cedîd Kavlinde Bağlayıcı Değil (Tercih Karînesi)',
    bindingScope:
      'Sahâbenin ittifak ettiği (icmâ) veya re’yle bilinemeyecek konulardaki rivayetleri bağlayıcıdır; ihtilaf hâlinde Kur’ân, Sünnet ve kıyasa en yakın sahâbî görüşü tercih edilir.',
    nonBindingScope:
      'İmam Şâfiî’nin Mısır’daki son görüşüne (mezheb-i cedîd) göre, tek bir sahâbînin içtihada dayalı münferid görüşü başka bir müctehid için bağlayıcı şer‘î delil değildir.',
    keyReason:
      'Şâfiî usûlünde masumiyet yalnızca Hz. Peygamber’e ve ümmetin icmâına mahsustur; münferid sahâbî de içtihatta isabet veya hata edebilen bir müctehiddir.',
  },
  {
    madhhab: 'hanbeli',
    madhhabLabel: 'Hanbelî Mezhebi',
    stance: 'Kuvvetli Hüccet (Kıyastan Önce Gelir)',
    bindingScope:
      'Kendisine başka bir sahâbînin muhalefet ettiği bilinmeyen sahâbî kavli (icmâa yakın kuvvetle) bağlayıcı hüccettir ve kıyasa kesinlikle öncelenir.',
    nonBindingScope:
      'Sahâbe arasında ihtilaf bulunduğunda Kitap ve Sünnete en yakın olan görüş seçilir; tek bir görüş zorunlu kılınmaz.',
    keyReason:
      'İmam Ahmed b. Hanbel, sahâbenin vahye şahitlikleri ve Arap diline vukufiyetleri sebebiyle onların fetvalarını (fetâvâ’s-sahâbe) re’y ve kıyastan üstün tutmuştur.',
  },
];

export interface RegionalLineageCard {
  region: SahabeRegion;
  arabicRegion: string;
  leadingCompanions: string;
  tabiunBridge: string;
  resultingMadhhab: string;
  characteristicMethod: string;
}

export const SAHABE_SCHOOL_LINEAGES: RegionalLineageCard[] = [
  {
    region: 'Medîne',
    arabicRegion: 'مدرسة المدينة المنورة',
    leadingCompanions: 'Hz. Ömer · Hz. Âişe · Zeyd b. Sâbit · Abdullah b. Ömer',
    tabiunBridge: 'Fukahâ-i Seb‘a (Saîd b. el-Müseyyeb, Urve, Kâsım, Sâlim, Nâfi‘, Zührî)',
    resultingMadhhab: 'Mâlikî Mezhebi (ve kısmen Şâfiî / Hanbelî)',
    characteristicMethod:
      'Eser (rivayet), Medîne’nin yaşayan sünnet uygulaması (amel-i ehl-i Medîne) ve maslahat dengesi.',
  },
  {
    region: 'Kûfe',
    arabicRegion: 'مدرسة الكوفة (العراق)',
    leadingCompanions: 'Abdullah b. Mes‘ûd · Hz. Ali b. Ebî Tâlib · Ebû Mûsâ el-Eş‘arî',
    tabiunBridge: 'Alkame b. Kays · Şüreyh el-Kâdî · İbrâhim en-Nehaî · Hammâd b. Ebî Süleyman',
    resultingMadhhab: 'Hanefî Mezhebi (Ebû Hanîfe, Ebû Yûsuf, İmam Muhammed)',
    characteristicMethod:
      'Nassların illetlerini tahlil eden sistemli kıyas, istihsan ve farazî (takdîrî) fıkıh yaklaşımı.',
  },
  {
    region: 'Mekke',
    arabicRegion: 'مدرسة مكة المكرمة',
    leadingCompanions: 'Abdullah b. Abbâs · Abdullah b. Zübeyr',
    tabiunBridge: 'Atâ b. Ebî Rebâh · Mücâhid · Tâvûs · Amr b. Dînâr · Müslim b. Hâlid ez-Zencî',
    resultingMadhhab: 'Şâfiî Mezhebi’nin ilk teşekkül halkası ve Tefsir-Dil merkezli istinbat',
    characteristicMethod:
      'Kur’ân dili, esbâb-ı nüzûl, hac ahkâmında uzmanlık ve bağımsız metin tahlili.',
  },
  {
    region: 'Şam / Yemen',
    arabicRegion: 'مدرسة الشام واليمن',
    leadingCompanions: 'Muâz b. Cebel · Ubâde b. Sâmit · Ebü’d-Derdâ · Ebû Ubeyde',
    tabiunBridge: 'Ebû İdrîs el-Havlânî · Mekhûl eş-Şâmî · Ömer b. Abdülazîz · İmam Evzâî',
    resultingMadhhab: 'Evzâî Fıkhı ve Dört Mezhebin Siyer/Kamu Hukuku Mirası',
    characteristicMethod:
      'Sınır ve devlet hukuku (siyer), maslahata duyarlı vergi-zekât tatbikatı ve pratik içtihat.',
  },
];
