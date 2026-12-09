import type { IndependentScholar } from '../types/fiqh';
import { IBN_HAZM_EK_GORUSLER } from './ibnHazmEkGorusler';
import { IBN_HAZM_EK_GORUSLER_2 } from './ibnHazmEkGorusler2';
import { IBN_HAZM_EK_GORUSLER_3 } from './ibnHazmEkGorusler3';
import { IBN_HAZM_EK_GORUSLER_4 } from './ibnHazmEkGorusler4';
import { IBN_TEYMIYYE_EK_GORUSLER } from './ibnTeymiyyeEkGorusler';
import { IBN_TEYMIYYE_EK_GORUSLER_2 } from './ibnTeymiyyeEkGorusler2';
import { IBN_TEYMIYYE_EK_GORUSLER_3 } from './ibnTeymiyyeEkGorusler3';
import { IBN_TEYMIYYE_EK_GORUSLER_4 } from './ibnTeymiyyeEkGorusler4';

export const INDEPENDENT_SCHOLARS: IndependentScholar[] = [
  {
    id: 'ibn-hazm',
    name: 'İbn Hazm el-Endelüsî',
    fullName: 'Ebû Muhammed Ali b. Ahmed b. Saîd İbn Hazm el-Kurtubî',
    arabicName: 'أبو محمد علي بن أحمد بن سعيد بن حزم الأندلسي',
    lifespanHijri: 'H. 384–456',
    lifespanMiladi: 'M. 994–1064',
    region: 'Kurtuba, Endülüs',
    schoolAffiliation: 'Zâhirî Ekolü · Müstakil Müçtehit',
    epithet: 'Zâhirî Fıkhın Sistematize Edicisi ve Dil-Nass Disiplini Savunucusu',
    biography:
      'Kurtuba’da yüksek bir devlet adamı ailesinde yetişen İbn Hazm, önce Mâlikî ardından Şâfiî fıkhını derinlemesine tahsil ettikten sonra Dâvûd ez-Zâhirî’nin çizgisini felsefî ve mantıkî bir sistematiğe kavuşturarak Zâhirî ekolün en güçlü temsilcisi hâline gelmiştir. Kıyası ve re’ye dayalı geniş yorumları bütünüyle reddederek hukukî kesinliği (yakîn) yalnızca Kur’an, sahih Sünnet, sahâbe icmâı ve istishâb zeminine oturtmuştur.',
    divergenceFromFourSchools:
      'Dört Sünnî mezhebin tamamının temel istinbat araçlarından biri olan kıyası, ta’lîli (hükümlerin gerekçelendirilip başka alanlara taşınmasını), istihsanı ve sedd-i zerâi’i kesin dille reddeder. İcmâı yalnızca sahâbe neslinin tartışmasız ittifakıyla sınırlandırır ve hakkında açık nass bulunmayan her alanda "berâet-i asliyye / ibâha" kuralını işletir.',
    methodologicalPillars: [
      {
        principle: 'Nassın Zâhirine Mutlak Bağlılık',
        explanation:
          'Kur’an ve sahih hadis lafızları, başka bir nass veya kesin icmâ gerektirmedikçe Arap dilindeki ilk ve açık (zâhir) anlamıyla uygulanır; bâtınî veya kıyasa dayalı genişletmelere izin verilmez.',
      },
      {
        principle: 'Kıyas ve Ta’lîlin Reddi',
        explanation:
          'Şer’î hükümlere insan aklıyla illet (gerekçe) tayin edip hükmü başka olaylara taşımak (kıyas), dinde zan ile hüküm vermek sayılır ve delil değeri taşımaz.',
      },
      {
        principle: 'Sahâbe İcmâı ve İstishâb',
        explanation:
          'İcmâ ancak bütün sahâbenin ittifakla naklettiği zarurî dinî esaslarda sabit olur; nassın sustuğu tüm alanlarda ise eşyada asıl olan serbestlik (istishâb-ı hâl) hükmü geçerlidir.',
      },
      {
        principle: 'Taklidin Haramiyeti',
        explanation:
          'Her mükellefin gücü ölçüsünde delile yönelmesini savunur; Ebû Hanîfe, Mâlik, Şâfiî veya Ahmed b. Hanbel dâhil hiçbir fakihin sözünün bizzat delil sayılamayacağını vurgular.',
      },
    ],
    keyWorks: [
      {
        title: 'el-Muhallâ bi’l-Âsâr',
        role: 'Zâhirî fıkhın ve mukayeseli delil tenkidinin 12 ciltlik temel ansiklopedisi.',
      },
      {
        title: 'el-İhkâm fî Usûli’l-Ahkâm',
        role: 'Kıyasın reddi, dil delaletleri ve icmâ teorisini işleyen fıkıh usûlü şaheseri.',
      },
      {
        title: 'Merâtibü’l-İcmâ’',
        role: 'Fakihlerin gerçekten üzerinde ittifak ettiği sınırlı meseleleri tespit eden eser.',
      },
    ],
    distinctOpinions: [
      {
        id: 'ih-riba-alti-madde',
        code: 'IH-01',
        domain: 'Muamelat',
        title: 'Ribânın (Faizin) Yalnızca Hadiste Sayılan Altı Maddeyle Sınırlandırılması',
        arabicTitle: 'قصر الربا على الأصناف الستة المنصوصة',
        majorityPosition:
          'Dört mezhep (Cumhur), kıyas yoluyla hadiste zikredilen altın, gümüş, buğday, arpa, hurma ve tuza ilave olarak aynı illeti taşıyan bütün paraları ve temel gıda/ölçekli malları ribâ kapsamına dâhil eder.',
        scholarPosition:
          'Ribâ yasağı yalnızca sahih hadiste ismen sayılan altı maddeye (altın, gümüş, buğday, arpa, hurma, tuz) mahsustur. Bu altı sınıf dışında kalan elma, demir, bakır veya diğer ticaret mallarında fazlalıklı veya vadeli mübadelede ribâ cereyan etmez.',
        evidenceAndMethod:
          'İbn Hazm kıyası şer’î delil olarak kabul etmediği için ribâ hadisini illet üzerinden başka mallara genişletmez; nassın sustuğu mallarda "Allah alışverişi helâl kıldı" ayeti ve eşyada ibâha ilkesi gereği serbestlik tanır.',
        source: 'İbn Hazm, el-Muhallâ bi’l-Âsâr, VIII, 467–478 (Mes’ele: 1456).',
      },
      {
        id: 'ih-akit-sartlari',
        code: 'IH-02',
        domain: 'Muamelat',
        title: 'Nassla Sabit Olmayan Ek Sözleşme Şartlarının Geçersizliği',
        arabicTitle: 'بطلان كل شرط لم يرد به نص في الكتاب أو السنة',
        majorityPosition:
          'Dört mezhep, akdin tabiatına veya örfe uygun olan pek çok yan şartı geçerli sayar; özellikle Hanbelî mezhebi akit ve şartlarda temel ilkenin serbestlik (ibâha) olduğunu kabul eder.',
        scholarPosition:
          'Kur’an’da veya sahih Sünnet’te açıkça onaylanmamış hiçbir ilave şart sözleşmeye konulamaz; böyle bir şart hem kendisi bâtıldır hem de çoğu durumda akdi geçersiz kılar.',
        evidenceAndMethod:
          '"Allah’ın kitabında bulunmayan her şart, yüz defa da koşulsa bâtıldır" hadisini tam zâhirî anlamıyla esas alır; akitlerdeki serbestlik alanını nassla izin verilen şart kalıplarıyla sınırlandırır.',
        source: 'İbn Hazm, el-Muhallâ bi’l-Âsâr, VIII, 412–425 (Mes’ele: 1419).',
      },
      {
        id: 'ih-musiki-hukmu',
        code: 'IH-03',
        domain: 'Güncel Meseleler',
        title: 'Mûsiki ve Çalgı Aletlerinin Hükmüne Dair Hadis Tenkidi',
        arabicTitle: 'حكم الغناء والمعازف ونقد مرويات التحريم',
        majorityPosition:
          'Dört mezhebin genel ağırlıklı görüşü, düğün ve bayramda def çalınması dışındaki çalgı aletlerini haram veya tahrimen mekruh kabul eder.',
        scholarPosition:
          'Haram bir amaca veya fıska vasıta kılınmadıkça, kalbi dinlendirmek ve meşru neşe amacıyla mûsiki dinlemek ve çalgı aleti kullanmak mübahtır.',
        evidenceAndMethod:
          'Çalgı aletlerini yasaklayan rivayetlerin (Buhârî’deki muallak rivayet dâhil) senet zincirlerinde inkıtâ veya zayıflık bulunduğunu ileri sürer; sahih ve açık bir yasak sabit olmadığından "eşyada asıl olan helâlliktir" kuralını uygular.',
        source: 'İbn Hazm, el-Muhallâ, IX, 55–60 (Mes’ele: 1566); Risâle fi’l-Ğınâi’l-Mülhî.',
        modernImpact:
          'Çağdaş İslam sanatı ve estetiği tartışmalarında, dinî meşruiyeti nassın sıhhati ve niyet ekseninde değerlendiren araştırmacılarca sıkça referans gösterilir.',
      },
      {
        id: 'ih-kadin-ev-hizmeti',
        code: 'IH-04',
        domain: 'Aile Hukuku',
        title: 'Evlilikte Kadının Ev İşleri ve Hizmet Yükümlülüğünün Bulunmaması',
        arabicTitle: 'عدم وجوب خدمة المرأة في بيت زوجها قضاءً',
        majorityPosition:
          'Hanefî ve Mâlikî fakihlerinin çoğunluğu, sosyal örf ve kadının statüsünü dikkate alarak evin rutin işlerini yapmayı kadına dinen veya örfen görev olarak yükler.',
        scholarPosition:
          'Kadının kocasının evinde yemek pişirme, hamur yoğurma, temizlik veya elbise dikme gibi hizmetleri yapması hukuken (kazâen) hiçbir şekilde vacip değildir; bunlar yapılırsa yalnızca ahlâkî bir ihsan ve lütuftur.',
        evidenceAndMethod:
          'Evlilik akdinin taraflara yüklediği hukukî borçların nassla sabit olduğunu, Kur’an ve Sünnet’te kadını ev hizmetine mecbur kılan bir emir bulunmadığını; aksine nafaka, giyim ve barınma temininin tamamen kocaya ait olduğunu vurgular.',
        source: 'İbn Hazm, el-Muhallâ bi’l-Âsâr, X, 92–95 (Mes’ele: 1938).',
      },
      {
        id: 'ih-gunah-oruc',
        code: 'IH-05',
        domain: 'İbadet',
        title: 'Oruçluyken Kasten Büyük Günah ve Yalanın Orucu Geçersiz Kılması',
        arabicTitle: 'إبطال الصوم بالكذب والغيبة والمعاصي العمدية',
        majorityPosition:
          'Dört mezhep ittifakla yalan, gıybet ve benzeri haram sözlerin orucun manevi ecrini azalttığını ancak fıkhî geçerliliğini bozmadığını ve kaza gerektirmediğini kabul eder.',
        scholarPosition:
          'Oruçlu kimsenin bilerek yalan söylemesi, gıybet etmesi veya açık bir günaha yönelmesi orucunu bizzat bâtıl kılar; yeme-içme gibi orucu bozar.',
        evidenceAndMethod:
          '"Kim yalan sözü ve yalanla amel etmeyi terk etmezse Allah’ın onun yemesini içmesini bırakmasına ihtiyacı yoktur" (Buhârî) hadisini mecazî bir uyarı değil, doğrudan orucun sıhhat şartını bildiren zâhirî bir hüküm olarak yorumlar.',
        source: 'İbn Hazm, el-Muhallâ bi’l-Âsâr, VI, 177–181 (Mes’ele: 740).',
      },
      ...IBN_HAZM_EK_GORUSLER,
      ...IBN_HAZM_EK_GORUSLER_2,
      ...IBN_HAZM_EK_GORUSLER_3,
      ...IBN_HAZM_EK_GORUSLER_4,
    ],
  },
  {
    id: 'ibn-teymiyye',
    name: 'Takıyyüddîn İbn Teymiyye',
    fullName: 'Ebü’l-Abbâs Takıyyüddîn Ahmed b. Abdilhalîm İbn Teymiyye el-Harrânî',
    arabicName: 'أبو العباس تقي الدين أحمد بن عبد الحليم بن تيمية الحراني',
    lifespanHijri: 'H. 661–728',
    lifespanMiladi: 'M. 1263–1328',
    region: 'Harran / Şam',
    schoolAffiliation: 'Hanbelî Geleneği İçinde Müstakil Müçtehit · İhtiyârât Ekolü',
    epithet: 'Makâsıd, Hakikat ve Akit Özgürlüğü Merkezli Bağımsız Fakih',
    biography:
      'Harranlı köklü bir Hanbelî ilim ailesinde doğup Şam’da yetişen İbn Teymiyye, klasik dört mezhep literatürüne ve selef birikimine derin vukufiyetiyle tanınır. Hanbelî geleneğine mensup olmakla birlikte mezhep taassubunu reddetmiş; aile hukuku, sözleşmeler teorisi, kamu maliyesi ve siyâset-i şer’iyye sahalarında dört mezhebin yerleşik kabullerinden ayrılan çok sayıda özgün içtihat (ihtiyârât) geliştirmiştir.',
    divergenceFromFourSchools:
      'İbn Hazm’ın aksine kıyası, makâsıdı ve maslahatı son derece güçlü biçimde kullanır; ancak dört mezhebin yerleşik fetvalarını nassın maksadı ve hukukî hakikat süzgecinden geçirerek yeniden değerlendirir. Özellikle talâk hükümleri, akit serbestisi, hîle-i şer’iyye eleştirisi ve iktisadî müdahale konularında cumhurdan belirgin biçimde ayrışır.',
    methodologicalPillars: [
      {
        principle: 'Delile Dayalı Bağımsız Tercih (İhtiyârât)',
        explanation:
          'Hiçbir mezhebin görüşünü mutlaklaştırmaz; dört mezhep ve sahâbe-tâbiîn kavilleri arasında Kitap, Sünnet ve sahih kıyasa en uygun bulduğu görüşü tercih eder.',
      },
      {
        principle: 'Muamelatta Asıl Olan İbâha ve Rıza',
        explanation:
          'İbadetlerde yalnızca nassla emredilen yapılır; sözleşme ve ticarette ise haramlığına dair açık delil bulunmayan her akit ve şart, tarafların rızasıyla geçerlidir.',
      },
      {
        principle: 'Akitlerde Şekle Değil Hakikate ve Maksada İtibar',
        explanation:
          'Hukukî işlemlerde lafızlara değil tarafların gerçek kastına bakılır; faizi veya boşamayı dolanmak için kurulan hîleli işlemler (îyne satışı, hülle nikâhı) geçersizdir.',
      },
      {
        principle: 'Adalet ve Maslahat Odaklı Siyâset-i Şer’iyye',
        explanation:
          'Kamu düzeni, piyasa denetimi ve yargılamada şeklî kısıtlamalar yerine adaletin tahakkukunu ve toplumsal zararın giderilmesini temel ölçü kabul eder.',
      },
    ],
    keyWorks: [
      {
        title: 'Mecmûu’l-Fetâvâ (37 Cilt)',
        role: 'Fıkıh, usûl, muamelat ve aile hukukuna dair bütün fetva ve tahlillerini toplayan ana külliyat.',
      },
      {
        title: 'el-İhtiyârâtü’l-Fıkhiyye',
        role: 'Talebesi İbnü’l-Lahhâm el-Ba’lî tarafından derlenen, mezhep dışına çıktığı özgün fıkhî tercihleri.',
      },
      {
        title: 'el-Kavâidü’n-Nûrâniyyetü’l-Fıkhiyye & es-Siyâsetü’ş-Şer’iyye',
        role: 'Akit özgürlüğü teorisi ile kamu hukuku ve iktisadî adalet ilkelerini ortaya koyan temel eserler.',
      },
    ],
    distinctOpinions: [
      {
        id: 'it-uc-talak',
        code: 'IT-01',
        domain: 'Aile Hukuku',
        title: 'Bir Mecliste Söylenen Üç Talâkın Tek Talâk Sayılması',
        arabicTitle: 'وقوع الطلاق الثلاث بلفظ واحد طلقةً واحدةً',
        majorityPosition:
          'Dört mezhep (Hanefî, Mâlikî, Şâfiî, Hanbelî) ittifakla bir seferde "üç talâkla boşadım" ifadesinin üç boşama birden doğurduğunu ve eşler arasında kesin ayrılık (beynûnet-i kübrâ) meydana getirdiğini kabul eder.',
        scholarPosition:
          'Tek bir lafızla veya aynı temizlik döneminde peş peşe söylenen üç talâk, yalnızca tek bir ric’î talâk hükmündedir; koca iddet içinde eşine dönebilir ve aile birliği korunur.',
        evidenceAndMethod:
          'Hz. Peygamber (s.a.v.) ve Hz. Ebû Bekir dönemleri ile Hz. Ömer’in hilafetinin ilk iki yılında üç talâkın tek sayıldığına dair Müslim hadisini esas alır; Hz. Ömer’in sonraki uygulamasını daimî şer’î hüküm değil, döneme özgü caydırıcı idarî ceza (ta’zîr) olarak yorumlar.',
        source: 'İbn Teymiyye, Mecmûu’l-Fetâvâ, XXXIII, 8–26; el-İhtiyârâtü’l-Fıkhiyye, s. 253.',
        modernImpact:
          '20. yüzyılda Mısır (1929), Suriye, Ürdün, Fas ve pek çok İslam ülkesinin aile hukuku kanunları dört mezhep cumhurunun yerine İbn Teymiyye’nin bu görüşünü kanunlaştırmıştır.',
      },
      {
        id: 'it-talak-yemini',
        code: 'IT-02',
        domain: 'Aile Hukuku',
        title: 'Boşamaya Bağlı Yeminin (Şartlı Talâk) Yemin Keffâretiyle Çözülmesi',
        arabicTitle: 'الحلف بالطلاق لا يقع به طلاق وتجب فيه كفارة يمين',
        majorityPosition:
          'Dört mezhep cumhuruna göre "şunu yaparsan boş ol" şeklindeki şarta bağlı talâk, şart gerçekleştiğinde söyleyicinin maksadı yalnızca yemin veya tehdit olsa bile boşamayı meydana getirir.',
        scholarPosition:
          'Sözün gerçek maksadı evliliği bitirmek değil bir fiile teşvik veya ondan sakındırmak ise bu ifade talâk değil yemin hükmündedir; şart gerçekleştiğinde boşama olmaz, yalnızca yemin keffâreti ödenir.',
        evidenceAndMethod:
          'Akit ve tasarruflarda lafza değil gerçek niyet ve maksada itibar edilmesi ilkesini (Mecelle md. 2–3 çizgisinde) aile hukukuna tatbik ederek evliliklerin basit öfke ve yemin ifadeleriyle yıkılmasını önler.',
        source: 'İbn Teymiyye, Mecmûu’l-Fetâvâ, XXXIII, 44–56.',
        modernImpact:
          'Modern İslam aile kanunlarında tehdit, zorlama veya yemin kastıyla söylenen şarta bağlı talâkların hukuken geçersiz sayılmasında doğrudan kaynak kabul edilmiştir.',
      },
      {
        id: 'it-seferilik-orfu',
        code: 'IT-03',
        domain: 'İbadet',
        title: 'Seferîlikte Sabit Kilometre Sınırı Yerine Örf Ölçütünün Esas Alınması',
        arabicTitle: 'تحديد السفر بالعرف لا بمسافة مقيدة',
        majorityPosition:
          'Dört mezhep, namazların kısaltılması (kasr) ve oruç ruhsatı için yaklaşık 81–90 km’lik (16 fersah / 4 berîd) sabit asgarî mesafe şartı arar.',
        scholarPosition:
          'Şâri’ tarafından sefer için belirlenmiş sabit bir kilometre veya gün sınırı yoktur; insanların örfünde "yolculuk" olarak adlandırılan ve yol hazırlığı gerektiren her gidiş seferîlik hükmüne tabidir.',
        evidenceAndMethod:
          'Kur’an’da "yeryüzünde sefere çıktığınızda" (Nisâ 4/101) ifadesinin mutlak bırakıldığını, dilde ve örfte sefer sayılan mesafeyi sabit bir rakamla sınırlandıran merfû ve sahih bir hadis bulunmadığını savunur.',
        source: 'İbn Teymiyye, Mecmûu’l-Fetâvâ, XXIV, 16–41.',
      },
      {
        id: 'it-akit-ozgurlugu',
        code: 'IT-04',
        domain: 'Muamelat',
        title: 'Yeni Sözleşme Türlerinde ve Akit Şartlarında Geniş Serbestlik Teorisi',
        arabicTitle: 'الأصل في العقود والشروط الإباحة والصحة',
        majorityPosition:
          'Hanefî, Şâfiî ve Mâlikî doktrinlerinde klasik akit tipleri (ukûd-i müsemmât) dışındaki karma anlaşmalar ve iki taraflı ek şartlar çeşitli sınırlandırmalara tabi tutulur.',
        scholarPosition:
          'Ribâ, aşırı belirsizlik (garar) ve haksızlık içermedikçe, tarafların rızasıyla kurduğu her yeni sözleşme modeli ve her meşru şart hukuken sahih ve bağlayıcıdır.',
        evidenceAndMethod:
          '"Ey iman edenler, akitlerin gereğini yerine getirin" (Mâide 5/1) ayetini genel bir sözleşme özgürlüğü ilkesi olarak temellendirir; İbn Hazm’ın daraltıcı şart teorisinin tam karşısında durur.',
        source: 'İbn Teymiyye, el-Kavâidü’n-Nûrâniyye, s. 180–195; Mecmûu’l-Fetâvâ, XXIX, 126–155.',
        modernImpact:
          'Çağdaş İslam iktisadı ve katılım finansında yeni nesil sözleşmelerin (sukûk, finansal kiralama, murâbaha paketleri) meşruiyet teorisinde başlıca klasik dayanak olarak kullanılır.',
      },
      {
        id: 'it-narh-piyasa',
        code: 'IT-05',
        domain: 'Muamelat',
        title: 'Tekelcilik ve Piyasa Bozulmasında Devletin Narh (Fiyat Tespiti) Yetkisi',
        arabicTitle: 'جواز التسعير العادل ووجوبه عند الاحتكار والظلم',
        majorityPosition:
          'Şâfiî ve Hanbelî fakihlerinin çoğunluğu, Hz. Peygamber’in (s.a.v.) fiyat koymaktan kaçındığına dair hadise dayanarak devletin piyasa fiyatlarına müdahale etmesini (narh) caiz görmez.',
        scholarPosition:
          'Satıcıların anlaşarak tekel kurması, karaborsacılık yapması veya halkın zorunlu ihtiyaçlarını fahiş fiyatla satması hâlinde, devletin adil piyasa fiyatı (kıymetü’l-misl) belirlemesi yalnızca caiz değil vaciptir.',
        evidenceAndMethod:
          'Medine’deki fiyat artışının tekelden değil arz darlığından kaynaklandığını tahlil ederek hadisi bağlamına yerleştirir; zararın izalesi ve kamu adaleti ilkesiyle piyasa düzenlemesini temellendirir.',
        source: 'İbn Teymiyye, el-Hisbe fi’l-İslâm, s. 24–42; Mecmûu’l-Fetâvâ, XXVIII, 75–95.',
        modernImpact:
          'Modern rekabet hukuku ve İslam iktisadında kamu düzenleyici kurumlarının fahiş fiyat ve kartellere müdahalesi tartışmalarında temel klasik referanstır.',
      },
      ...IBN_TEYMIYYE_EK_GORUSLER,
      ...IBN_TEYMIYYE_EK_GORUSLER_2,
      ...IBN_TEYMIYYE_EK_GORUSLER_3,
      ...IBN_TEYMIYYE_EK_GORUSLER_4,
    ],
  },
];

export interface ScholarUsulComparisonRow {
  axis: string;
  fourSchools: string;
  ibnHazm: string;
  ibnTeymiyye: string;
}

export const SCHOLAR_USUL_COMPARISON: ScholarUsulComparisonRow[] = [
  {
    axis: 'Kıyas ve Ta’lîl',
    fourSchools:
      'Dört mezhebin tamamında (kapsamı farklılaşsa da) temel şer’î delil ve hüküm genişletme yöntemidir.',
    ibnHazm:
      'Kesinlikle reddedilir; hükümlerin illetini aramak ve başka olaylara kıyaslamak bâtıldır.',
    ibnTeymiyye:
      'Sahih kıyası güçlü biçimde kabul eder; ancak nassın maksadına aykırı şeklî (fâsid) kıyasları reddeder.',
  },
  {
    axis: 'İcmâın Kapsamı',
    fourSchools:
      'Her asırdaki müçtehitlerin şer’î bir hükümde ittifak etmesi bağlayıcı hüccettir.',
    ibnHazm:
      'Yalnızca bütün sahâbenin açık ve kesin ittifakı icmâ sayılır; sonraki asırlarda tespiti imkânsız görülür.',
    ibnTeymiyye:
      'Sahâbe ve selef-i sâlihîn icmâı kesindir; sonraki asırlarda iddia edilen pek çok icmâın aslında "bilinen bir muhalifin olmaması" düzeyinde kaldığını savunur.',
  },
  {
    axis: 'Sözleşme ve Şart Özgürlüğü',
    fourSchools:
      'Hanbelîlerde geniş, Hanefî–Şâfiî–Mâlikîlerde klasik akit kalıpları ve örf dengesi içinde sınırlıdır.',
    ibnHazm:
      'En dar yaklaşım: Nassla açıkça izin verilmeyen her türlü ilave şart ve yeni akit koşulu bâtıldır.',
    ibnTeymiyye:
      'En geniş yaklaşım: Haramlığına dair nass olmadıkça bütün yeni sözleşmeler ve meşru şartlar geçerlidir.',
  },
  {
    axis: 'Hîle-i Şer’iyye ve Maksat',
    fourSchools:
      'Mâlikî ve Hanbelîler sedd-i zerâi’ ile yasaklar; Hanefî ve Şâfiîlerde akit şeklinin sıhhati ile diyanî sorumluluk ayrıştırılabilir.',
    ibnHazm:
      'Zâhirî lafza bağlıdır; şeklen nassa aykırı olmayan tasarrufları lafız düzeyinde inceler, ancak açık yasakları dolanan hîlelere de sert çıkar.',
    ibnTeymiyye:
      'Akitlerde lafza değil gerçek kasta ve sonuca bakar; harama vasıta kılınan her türlü hîleyi kesin biçimde geçersiz sayar.',
  },
];
