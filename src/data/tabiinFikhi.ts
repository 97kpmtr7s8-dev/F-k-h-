import type {
  FukahaSebaEntry,
  TabiinCenterLineage,
  TabiinDebate,
  TabiinProfile,
  TabiinUsulRow,
} from '../types/fiqh';

export const TABIIN_PROFILES: TabiinProfile[] = [
  {
    id: 'said-bin-museyyeb',
    name: 'Saîd b. el-Müseyyeb',
    fullName: 'Ebû Muhammed Saîd b. el-Müseyyeb el-Kureşî el-Mahzûmî',
    arabicName: 'سعيد بن المسيّب',
    epithet: 'Seyyidü’t-Tâbiîn · Medîne Fukahâ-i Seb‘a’nın Reisi',
    deathHijri: '94',
    deathMiladi: '713',
    region: 'Medîne',
    schoolAxis: 'Ehl-i Hadîs / Eser',
    tabaka: 'Kibâr-ı Tâbiîn (Büyük Tâbiûn)',
    sahabeTeachers: [
      { name: 'Hz. Ömer', sahabeId: 'hz-omer' },
      { name: 'Hz. Osman', sahabeId: 'hz-osman' },
      { name: 'Hz. Ali', sahabeId: 'hz-ali' },
      { name: 'Zeyd b. Sâbit', sahabeId: 'zeyd-bin-sabit' },
      { name: 'Hz. Âişe', sahabeId: 'hz-aise' },
      { name: 'Ebû Hüreyre', sahabeId: 'ebu-hureyre' },
    ],
    madhhabStudents: 'İbn Şihâb ez-Zührî, Katâde, Yahyâ b. Saîd el-Ensârî → İmam Mâlik',
    biography:
      'Hz. Ömer’in hilafetinin ikinci yılında Medîne’de doğmuş, büyük sahâbîlerin ilmî mirasını ve özellikle Hz. Ömer’in kazâî kararlarını en derin biçimde ezberlediği için “Râviyetü Ömer” (Ömer’in baş râvisi) unvanıyla anılmıştır. Kayınpederi Ebû Hüreyre’nin hadislerinin en güvenilir nakilcisi ve Medîne’nin Yedi Fakihinin başıdır.',
    methodologySummary:
      'Medîne’nin yaşayan sünnetini (Amel-i Ehl-i Medîne) ve Hulefâ-yi Râşidîn’in kazâ kararlarını esas alır; mürsel rivayetleri dahi sahih kabul edilecek derecede titizdir.',
    keyPrinciples: [
      'Hz. Ömer, Hz. Osman ve Zeyd b. Sâbit’in kazâî uygulamalarını Medîne fıkhının ana omurgası kabul eder.',
      'Mürsel rivayetleri güvenilir kabul edilen yegâne büyük tâbiîlerdendir (İmam Şâfiî’nin tahkikiyle).',
      'Siyasî baskılara karşı bağımsız fetva duruşuyla ilmî hürriyetin sembolü olmuştur.',
    ],
    opinions: [
      {
        id: 'tbn-said-1',
        code: 'TBN-01',
        domain: 'Aile Hukuku',
        title: 'Evlilikte Kusur Sebebiyle Fesih Hakkı (Tefrîk Bi’l-Ayb)',
        arabicTitle: 'التفريق بين الزوجين بالعيب عند سعيد بن المسيب',
        reception: 'Cumhur Benimsedi',
        ruling:
          'Eşlerden birinde cüzam, baras, delilik veya evlilik birliğini imkânsız kılan ağır bir kusur bulunması hâlinde diğer eşin nikâhı hâkim kararıyla feshetme (tefrîk) hakkı olduğunu savunmuştur.',
        evidenceAndMethod:
          'Hz. Ömer’in kusurlu evliliklerde kadına muhayyerlik tanıyan uygulamasını ve evlilikte zararın giderilmesi (lâ darar) ilkesini esas almıştır.',
        madhhabReflection:
          'Mâlikî, Şâfiî ve Hanbelî mezhepleri Saîd b. el-Müseyyeb’in bu geniş fesih anlayışını benimsemiş; Hanefî mezhebi ise kusur sebebiyle tefrîki daha dar kapsamda tutmuştur.',
        classicalSource: 'Mâlik, el-Muvatta’, Nikâh, 24; İbn Ebî Şeybe, el-Musannef, III, 517',
        linkedSahabeId: 'hz-omer',
        linkedMeseleId: 'kadin-kocanin-kusuru-sebebiyle-fesih',
      },
      {
        id: 'tbn-said-2',
        code: 'TBN-02',
        domain: 'Muamelat',
        title: 'Ticarî Zarar ve Gararı Önlemek İçin Tek Şahit + Yeminle Hüküm',
        arabicTitle: 'القضاء بالشاهد واليمين في الحقوق المالية',
        reception: 'Cumhur Benimsedi',
        ruling:
          'Malî davalarda davacının bir âdil şahidine ilave olarak kendi yeminiyle hakkını ispat edebileceğine fetva vermiştir.',
        evidenceAndMethod:
          'Hz. Peygamber’in ve Medîne’deki Hulefâ-yi Râşidîn uygulamalarının malî haklarda tek şahit ve yemini geçerli saymasını esas almıştır.',
        madhhabReflection:
          'Mâlikî, Şâfiî ve Hanbelî mezhepleri bu görüşü benimserken; Hanefîler Bakara 2/282 ayetinin iki erkek (veya bir erkek iki kadın) şahit ölçütünü esas almıştır.',
        classicalSource: 'Mâlik, el-Muvatta’, Akdiye, 4; Abdürrezzâk, el-Musannef, VIII, 274',
        linkedSahabeId: 'hz-ali',
      },
      {
        id: 'tbn-said-3',
        code: 'TBN-03',
        domain: 'Aile Hukuku',
        title: 'Bâin Boşanmış Kadının İddet Süresince Mesken Hakkının Korunması',
        arabicTitle: 'إيجاب السكنى للمبتوتة في عدتها',
        reception: 'Cumhur Benimsedi',
        ruling:
          'Üç talâkla boşanan kadının iddet süresi bitinceye kadar evlilik konutunda ikamet etme hakkı olduğunu, Fâtıma bint Kays rivayetinin özel bir zaruret hâli olduğunu belirtmiştir.',
        evidenceAndMethod:
          'Talâk 65/1 ayetinin (“Onları evlerinden çıkarmayın”) umumunu ve Hz. Ömer’in bu ayet doğrultusundaki kesin tutumunu esas almıştır.',
        madhhabReflection:
          'Mâlikî ve Şâfiî mezhepleri mesken hakkını, Hanefîler hem mesken hem nafakayı kabul ederek Saîd b. el-Müseyyeb çizgisini sürdürmüştür.',
        classicalSource: 'Mâlik, el-Muvatta’, Talâk, 67; İbn Ebî Şeybe, el-Musannef, IV, 165',
        linkedSahabeId: 'hz-omer',
      },
      {
        id: 'tbn-said-4',
        code: 'TBN-04',
        domain: 'Miras Hukuku',
        title: 'Kayıp Kocanın (Mefkûd) Eşinin Dört Yıl Beklemesi',
        arabicTitle: 'تربص امرأة المفقود أربع سنين ثم الاعتداد للوفاة',
        reception: 'Mâlikî Çizgisi Benimsedi',
        ruling:
          'Kendisiyle irtibat kesilen ve hayatından haber alınamayan kocanın eşinin dört yıl beklemesini, ardından dört ay on gün vefat iddeti tamamlayarak evlenebilmesini esas almıştır.',
        evidenceAndMethod:
          'Hz. Ömer ve Hz. Osman’ın Medîne’de yerleşen kazâî uygulamasını doğrudan nakletmiş ve şahsî mağduriyeti gideren maslahat olarak müdafaa etmiştir.',
        madhhabReflection:
          'İmam Mâlik ve İmam Ahmed bu fetvayı doğrudan Saîd b. el-Müseyyeb üzerinden mezheplerinin temel görüşü kılmıştır.',
        classicalSource: 'Mâlik, el-Muvatta’, Talâk, 52; İbn Ebî Şeybe, el-Musannef, IV, 185',
        linkedSahabeId: 'hz-omer',
        linkedMeseleId: 'kocanin-kaybolmasi-mefkud-ve-iddet',
      },
    ],
  },
  {
    id: 'ibrahim-nehai',
    name: 'İbrâhim en-Nehaî',
    fullName: 'Ebû İmrân İbrâhim b. Yezîd b. Kays en-Nehaî el-Kûfî',
    arabicName: 'إبراهيم النخعي',
    epithet: 'Kûfe’nin Fakihi · Hanefî Fıkıh Çizgisinin Doğrudan Mimarı',
    deathHijri: '96',
    deathMiladi: '714',
    region: 'Kûfe',
    schoolAxis: 'Ehl-i Re’y / Kıyas',
    tabaka: 'Vüstâ Tâbiîn (Orta Tabaka)',
    sahabeTeachers: [
      { name: 'Hz. Âişe (görüştü)', sahabeId: 'hz-aise' },
      { name: 'İbn Mes‘ûd Mektebi (Alkame–Esved kanalıyla)', sahabeId: 'ibn-mesud' },
      { name: 'Hz. Ömer Mektebi', sahabeId: 'hz-omer' },
      { name: 'Hz. Ali Mektebi', sahabeId: 'hz-ali' },
    ],
    madhhabStudents: 'Hammâd b. Ebî Süleyman → İmam Ebû Hanîfe → Ebû Yûsuf ve Muhammed eş-Şeybânî',
    biography:
      'Dayıları Alkame b. Kays ve Esved b. Yezîd vasıtasıyla Abdullah b. Mes‘ûd’un Kûfe’de kurduğu ilmî birikimi sistematik bir fıkıh okuluna dönüştürmüştür. “Kûfe’nin sarrafı” diye anılan Nehaî, hükümlerin illetlerini (ta‘lîl) tespit ederek Ebû Hanîfe’ye uzanan Irak Ehl-i Re’y geleneğinin ana köprüsünü kurmuştur.',
    methodologySummary:
      'Nassları yalnızca zahirî lafızlarıyla değil, arkasındaki illet, hikmet ve genel kaidelerle okur; kıyas ve istihsanı fıkhî sistematik hâline getirir.',
    keyPrinciples: [
      '“Şeriatın hükümleri kulların maslahatına yönelik akledilebilir illetlere dayanır” ilkesini işletir.',
      'İbn Mes‘ûd ve Hz. Ali’nin Kûfe’deki fetvalarını tutarlı bir hukuk doktrini içinde harmanlar.',
      'İmam Muhammed’in el-Âsâr’ı ve İbn Ebî Şeybe’nin el-Musannef’i Nehaî’nin yüzlerce fetvasını nakleder.',
    ],
    opinions: [
      {
        id: 'tbn-nehai-1',
        code: 'TBN-05',
        domain: 'İbadet',
        title: 'Zekât ve Fitrenin Fakirin Yararına Göre Nakit Kıymetiyle Ödenmesi',
        arabicTitle: 'جواز إخراج القيمة النقدية في الزكاة وصدقة الفطر',
        reception: 'Hanefî Çizgisi Benimsedi',
        ruling:
          'Zekât ve fıtır sadakasında belirlenen tarım ürünü veya hayvanın bizzat kendisi yerine, fakirin ihtiyacını daha iyi karşılayan nakit değerinin (kıymet) verilmesini caiz görmüştür.',
        evidenceAndMethod:
          'Zekâtta maksadın fakirin ihtiyacını gidermek (seddü’l-halle) olduğunu, para ve eşyanın bu gayeyi gerçekleştirme açısından eşdeğer bulunduğunu savunmuştur.',
        madhhabReflection:
          'İmam Ebû Hanîfe ve Hanefî mezhebi zekâtta kıymet ödenmesinin cevazını doğrudan İbrâhim en-Nehaî ve Muâz b. Cebel çizgisine dayandırır.',
        classicalSource: 'İbn Ebî Şeybe, el-Musannef, II, 398; Muhammed eş-Şeybânî, el-Âsâr, no. 312',
        linkedSahabeId: 'muaz-bin-cebel',
        linkedMeseleId: 'zekatin-kiymet-olarak-odenmesi',
      },
      {
        id: 'tbn-nehai-2',
        code: 'TBN-06',
        domain: 'İbadet',
        title: 'Vitir Namazının Akşam Namazı Gibi Tek Selamla Üç Rekât Kılınması',
        arabicTitle: 'إيتار إبراهيم النخعي بثلاث ركعات موصولة بتسليمة واحدة',
        reception: 'Hanefî Çizgisi Benimsedi',
        ruling:
          'Vitir namazının tek rekât olarak değil, ikinci rekâtta oturup teşehhüd okuduktan sonra selam vermeden üçüncü rekâta kalkılarak tek selamla üç rekât kılınacağını fetva vermiştir.',
        evidenceAndMethod:
          'Abdullah b. Mes‘ûd’un Kûfe’de yerleştirdiği “gecenin vitri gündüzün vitri olan akşam namazı gibidir” metodolojisini sistemleştirmiştir.',
        madhhabReflection:
          'Hanefî mezhebinin vitir namazı kılınış şekli bütünüyle İbn Mes‘ûd → Alkame → İbrâhim en-Nehaî → Hammâd → Ebû Hanîfe zincirine dayanır.',
        classicalSource: 'İbn Ebî Şeybe, el-Musannef, II, 91; Abdürrezzâk, el-Musannef, III, 24',
        linkedSahabeId: 'ibn-mesud',
        linkedMeseleId: 'vitir-namazinin-hukmu',
      },
      {
        id: 'tbn-nehai-3',
        code: 'TBN-07',
        domain: 'Aile Hukuku',
        title: 'Akil ve Bâliğ Kadının Kendi Nikâh Akdini Yapabilmesi ve Kefaet Şartı',
        arabicTitle: 'صحة تزويج البالغة الرشيدة نفسها مع اعتبار الكفاءة',
        reception: 'Hanefî Çizgisi Benimsedi',
        ruling:
          'Ergin ve akıllı kadının kendi rızasıyla nikâh akdi yapmasının geçerli olduğunu, ancak denk olmayan (gayr-i küfüv) bir evlilikte velînin itiraz ve fesih yetkisinin doğacağını belirtmiştir.',
        evidenceAndMethod:
          'Kadının malî sözleşmelerdeki tam ehliyetini şahsî hukuka kıyaslamış, aile düzenini ise kefaet (denklik) denetimiyle korumuştur.',
        madhhabReflection:
          'Ebû Hanîfe bu dengeyi aynen benimseyerek Hanefî aile hukukunun en karakteristik içtihadını kurmuştur.',
        classicalSource: 'İbn Ebî Şeybe, el-Musannef, III, 458; Serahsî, el-Mebsût, V, 10',
        linkedSahabeId: 'ibn-mesud',
        linkedMeseleId: 'nikahta-velinin-izni',
      },
      {
        id: 'tbn-nehai-4',
        code: 'TBN-08',
        domain: 'Muamelat',
        title: 'Komşunun Şuf‘a (Önalım) Hakkının Tanınması',
        arabicTitle: 'ثبوت شفعة الجوار عند إبراهيم النخعي وأهل الكوفة',
        reception: 'Hanefî Çizgisi Benimsedi',
        ruling:
          'Şuf‘a hakkının yalnızca ortak mülkiyetteki hissedarla sınırlı kalmayıp bitişik komşuya (câr-ı mülâsık) da tanınması gerektiğini savunmuştur.',
        evidenceAndMethod:
          '“Komşu, yakınlığı sebebiyle (satın almaya) daha hak sahibidir” hadisi ile komşuluk zararını baştan önleme illetini esas almıştır.',
        madhhabReflection:
          'Hanefî mezhebi komşuluk şuf‘asını Nehaî ve Şüreyh çizgisinden devralmış; Mâlikî, Şâfiî ve Hanbelîler şuf‘ayı yalnızca ortak mülkiyetle sınırlandırmıştır.',
        classicalSource: 'İbn Ebî Şeybe, el-Musannef, IV, 461; Muhammed eş-Şeybânî, el-Âsâr, no. 764',
        linkedMeseleId: 'sufa-hakki-ve-komsuluk',
      },
    ],
  },
  {
    id: 'urve-bin-zubeyr',
    name: 'Urve b. ez-Zübeyr',
    fullName: 'Ebû Abdullah Urve b. ez-Zübeyr b. el-Avvâm el-Kureşî',
    arabicName: 'عروة بن الزبير',
    epithet: 'Fukahâ-i Seb‘a · Hz. Âişe Fıkhının ve Siyerin Baş Râvisi',
    deathHijri: '94',
    deathMiladi: '713',
    region: 'Medîne',
    schoolAxis: 'Ehl-i Hadîs / Eser',
    tabaka: 'Kibâr-ı Tâbiîn (Büyük Tâbiûn)',
    sahabeTeachers: [
      { name: 'Hz. Âişe (teyzesi)', sahabeId: 'hz-aise' },
      { name: 'Hz. Ali', sahabeId: 'hz-ali' },
      { name: 'Zeyd b. Sâbit', sahabeId: 'zeyd-bin-sabit' },
      { name: 'Abdullah b. Ömer', sahabeId: 'ibn-omer' },
    ],
    madhhabStudents: 'Hişâm b. Urve, İbn Şihâb ez-Zührî, Ebü’z-Zinâd → İmam Mâlik ve Leys b. Sa‘d',
    biography:
      'Hz. Zübeyr b. el-Avvâm ile Hz. Esma bint Ebî Bekir’in oğlu ve Hz. Âişe’nin yeğenidir. Teyzesi Hz. Âişe’nin fıkhî istidrâklerini, aile hukuku rivayetlerini ve nebevî sünnetin bağlamını en dakik biçimde koruyarak Medîne’nin Yedi Fakihinden biri olmuştur.',
    methodologySummary:
      'Hadislerin tarihî bağlamını (megâzî ve sebeb-i vürûd) titizlikle araştırır; Hz. Âişe’nin Kur’ân eksenli metin tenkidi geleneğini fıkha yansıtır.',
    keyPrinciples: [
      'Hz. Âişe’nin rivayet ve fetvalarının birincil güvenilir kaynağıdır.',
      'Aile içi kolaylık ve ibadetlerde aşırılıktan kaçınma dengesini gözetir.',
      'Mürsel ve yazılı tarihî vesikalarla sünnetin bağlamını kayda geçiren ilk müelliflerdendir.',
    ],
    opinions: [
      {
        id: 'tbn-urve-1',
        code: 'TBN-09',
        domain: 'İbadet',
        title: 'İhramlı İken Eşinin ve Kendisinin Yıkanması ve Temizliğinde Ruhsat',
        arabicTitle: 'جواز اغتسال المحرم ودلك رأسه برفق دون تساقط الشعر',
        reception: 'Cumhur Benimsedi',
        ruling:
          'İhramlı hacının serinlemek veya temizlenmek amacıyla yıkanmasının ve saçlarını koparmadan nazikçe başını yıkamasının caiz olduğunu belirtmiştir.',
        evidenceAndMethod:
          'Hz. Âişe’nin ve Hz. Ömer’in ihramlıyken yıkanma tatbikatını naklederek hacda gereksiz meşakkati kaldırmıştır.',
        madhhabReflection:
          'Dört mezhebin tamamı saç koparmamak şartıyla ihramlının yıkanmasını caiz görmüştür.',
        classicalSource: 'Mâlik, el-Muvatta’, Hac, 10; İbn Ebî Şeybe, el-Musannef, III, 160',
        linkedSahabeId: 'hz-aise',
      },
      {
        id: 'tbn-urve-2',
        code: 'TBN-10',
        domain: 'Aile Hukuku',
        title: 'Süt Akrabalığında (Radâ‘) Beş Ayrı Doyurucu Emzirme Ölçüsü',
        arabicTitle: 'اشتراط خمس رضعات معلومات لتحريم الرضاع',
        reception: 'Mezhepler Arası Bölünme',
        ruling:
          'Süt akrabalığı sebebiyle evlenme yasağının doğması için tesadüfî bir-iki yudumun yetmeyeceğini, bilakis beş ayrı doyurucu emzirmenin şart olduğunu nakletmiş ve benimsemiştir.',
        evidenceAndMethod:
          'Hz. Âişe’den rivayet ettiği “On malûm emzirme haram kılardı, sonra bu beş malûm emzirmeyle neshedildi” (Müslim, Radâ‘, 24) hadisine dayanmıştır.',
        madhhabReflection:
          'Şâfiî ve Hanbelî mezhepleri beş emzirme ölçüsünü Urve kanalıyla gelen bu rivayete dayandırır; Hanefî ve Mâlikîler ise az-çok her emzirmeyi yeterli sayar.',
        classicalSource: 'Müslim, Radâ‘, 24; Mâlik, el-Muvatta’, Radâ‘, 17',
        linkedSahabeId: 'hz-aise',
        linkedMeseleId: 'sut-akrabaligi-ve-emzirme-sayisi',
      },
      {
        id: 'tbn-urve-3',
        code: 'TBN-11',
        domain: 'Muamelat',
        title: 'Sahipsiz ve İşlenmemiş (Mevât) Arazinin İhya Yoluyla Mülkiyete Geçmesi',
        arabicTitle: 'تملك الأرض الموات بالإحياء والعمارة',
        reception: 'Cumhur Benimsedi',
        ruling:
          'Kimsenin mülkiyetinde olmayan çorak ve işlenmemiş araziyi tarıma veya iskâna elverişli hâle getirip ihya eden kimsenin o toprağa malik olacağını savunmuştur.',
        evidenceAndMethod:
          'Hz. Âişe’den naklettiği “Kim kimseye ait olmayan bir toprağı ihya ederse ona en çok hak sahibi olan odur” hadisini esas almıştır.',
        madhhabReflection:
          'Şâfiî ve Hanbelîler devlet izni olmadan da ihya ile mülkiyeti kabul ederken, Hanefîler (Ebû Hanîfe) kamu düzeni için devlet başkanının iznini şart koşmuştur.',
        classicalSource: 'Buhârî, Hars ve’l-Müzâraa, 15; İbn Ebî Şeybe, el-Musannef, IV, 470',
        linkedSahabeId: 'hz-aise',
        linkedMeseleId: 'mubah-araziyi-ihya-etmek',
      },
      {
        id: 'tbn-urve-4',
        code: 'TBN-12',
        domain: 'İbadet',
        title: 'Seferde Namazları Kısaltmada (Kasr) İkâmet Niyeti Ölçütü',
        arabicTitle: 'أثر نية الإقامة في إتمام المسافر للصلاة',
        reception: 'Cumhur Benimsedi',
        ruling:
          'Yolcunun gittiği beldede belirli bir süre (Medîne geleneğinde dört gün) kalmaya kesin niyet etmediği sürece seferî sayılıp namazlarını kısaltacağını belirtmiştir.',
        evidenceAndMethod:
          'Hz. Peygamber’in Mekke ve Tebük seferlerindeki ikâmet sürelerini tarihî rivayetlerle tespit etmiştir.',
        madhhabReflection:
          'Mâlikî, Şâfiî ve Hanbelîlerin dört günlük ikâmet ölçütü Medîne tâbiîlerinin bu tespitleriyle örtüşür; Hanefîler ise İbn Ömer ve İbn Abbâs’tan gelen 15 gün ölçütünü benimsemiştir.',
        classicalSource: 'Mâlik, el-Muvatta’, Kasrü’s-Salât, 8; Abdürrezzâk, el-Musannef, II, 535',
        linkedMeseleId: 'seferilik-ve-kasr',
      },
    ],
  },
  {
    id: 'alkame-bin-kays',
    name: 'Alkame b. Kays en-Nehaî',
    fullName: 'Ebû Şibl Alkame b. Kays b. Abdullah en-Nehaî el-Kûfî',
    arabicName: 'علقمة بن قيس النخعي',
    epithet: 'İbn Mes‘ûd Mektebinin Birinci Vârisi ve Kûfe’nin Şeyhi',
    deathHijri: '62',
    deathMiladi: '682',
    region: 'Kûfe',
    schoolAxis: 'Ehl-i Re’y / Kıyas',
    tabaka: 'Kibâr-ı Tâbiîn (Büyük Tâbiûn)',
    sahabeTeachers: [
      { name: 'Abdullah b. Mes‘ûd', sahabeId: 'ibn-mesud' },
      { name: 'Hz. Ömer', sahabeId: 'hz-omer' },
      { name: 'Hz. Osman', sahabeId: 'hz-osman' },
      { name: 'Hz. Ali', sahabeId: 'hz-ali' },
      { name: 'Hz. Âişe', sahabeId: 'hz-aise' },
    ],
    madhhabStudents: 'İbrâhim en-Nehaî (yeğeni), Âmir eş-Şa‘bî, İbn Sîrîn → Hammâd → İmam Ebû Hanîfe',
    biography:
      'Hz. Peygamber hayattayken doğmuş (muhadram) büyük tâbiîlerdendir. Hocası Abdullah b. Mes‘ûd’a davranış, kıraat ve fıkıh derinliği bakımından en çok benzeyen talebesi olduğu için, sahâbîlerin dahi gelip kendisine fetva danıştığı nakledilir.',
    methodologySummary:
      'Abdullah b. Mes‘ûd’un kıraat, sünnet ve illet eksenli fıkhını Kûfe’nin ilk kurumsal ders halkasına dönüştürmüştür.',
    keyPrinciples: [
      'İbn Mes‘ûd’un “Benim okuyup bildiğim ne varsa Alkame de onu bilir” takdirine mazhar olmuştur.',
      'Kûfe fıkhında nassların arkasındaki hukukî mantığı (fıkhü’l-hadîs) ilk kuşak talebelere aktarmıştır.',
      'İbadet ve muamelat hükümlerinde kolaylaştırıcı sahâbe tatbikatını korumuştur.',
    ],
    opinions: [
      {
        id: 'tbn-alkame-1',
        code: 'TBN-13',
        domain: 'İbadet',
        title: 'Namazda Rükûya Giderken ve Kalkarken Elleri Yalnızca İftitah Tekbirinde Kaldırmak',
        arabicTitle: 'الاقتصار على رفع اليدين عند تكبيرة الإحرام في الصلاة',
        reception: 'Hanefî Çizgisi Benimsedi',
        ruling:
          'Namaza başlarken iftitah tekbirinde ellerin kaldırılacağını, rükûya giderken ve rükûdan kalkarken tekrar kaldırılmayacağını İbn Mes‘ûd’dan naklederek tatbik etmiştir.',
        evidenceAndMethod:
          'Hocası İbn Mes‘ûd’un “Size Resûlullah’ın namazını kıldırayım mı?” diyerek yalnızca ilk tekbirde ellerini kaldırdığına dair bizzat şahit olduğu uygulamayı esas almıştır.',
        madhhabReflection:
          'Hanefî mezhebi ve Mâlikîlerin meşhur görüşü Alkame kanalıyla gelen bu Kûfe rivayetini benimserken; Şâfiî ve Hanbelîler İbn Ömer rivayetiyle rükûda da elleri kaldırır.',
        classicalSource: 'Ebû Dâvûd, Salât, 116; İbn Ebî Şeybe, el-Musannef, I, 213',
        linkedSahabeId: 'ibn-mesud',
        linkedMeseleId: 'namazda-reful-yedeyn',
      },
      {
        id: 'tbn-alkame-2',
        code: 'TBN-14',
        domain: 'Aile Hukuku',
        title: 'Mehir Belirlenmeden Zifaf Öncesi Kocası Ölen Kadının Emsal Mehir ve Miras Hakkı',
        arabicTitle: 'ثبوت مهر المثل والميراث للمفوضة إذا مات عنها زوجها قبل الدخول',
        reception: 'Cumhur Benimsedi',
        ruling:
          'Nikâhta mehir konuşulmadan ve zifaf gerçekleşmeden kocası vefat eden kadının hem emsal mehir (mehr-i misil) hem miras hem de iddet hakkı olduğunu savunmuştur.',
        evidenceAndMethod:
          'Hocası İbn Mes‘ûd’un bir ay düşünerek verdiği içtihadın sonradan Berva‘ bint Vâşık hadisiyle teyit edilmesini bizzat nakletmiştir.',
        madhhabReflection:
          'Hanefî ve Hanbelî mezhepleri ile İmam Şâfiî’nin bir kavli bu hükmü esas almıştır.',
        classicalSource: 'Ebû Dâvûd, Nikâh, 31; İbn Ebî Şeybe, el-Musannef, III, 496',
        linkedSahabeId: 'ibn-mesud',
      },
      {
        id: 'tbn-alkame-3',
        code: 'TBN-15',
        domain: 'İbadet',
        title: 'Namazda İmamın Arkasında Cemaatin Sükût Etmesi',
        arabicTitle: 'إجزآء قراءة الإمام عن المأموم في الصلاة',
        reception: 'Hanefî Çizgisi Benimsedi',
        ruling:
          'İmama uyan kişinin imamın kıraatini dinleyip sükût etmesi gerektiğini, imamın kıraatinin cemaat için yeterli olduğunu belirtmiştir.',
        evidenceAndMethod:
          'A‘râf 7/204 ayetindeki dinleme emri ile İbn Mes‘ûd’un Kûfe cemaat uygulamasını birleştirmiştir.',
        madhhabReflection:
          'Hanefî mezhebinde muktedînin kıraat yapmaması hükmü Alkame ve İbrâhim en-Nehaî zinciriyle yerleşmiştir.',
        classicalSource: 'İbn Ebî Şeybe, el-Musannef, I, 331; Abdürrezzâk, el-Musannef, II, 136',
        linkedSahabeId: 'ibn-mesud',
        linkedMeseleId: 'namazda-fatiha-ve-imama-uyan',
      },
      {
        id: 'tbn-alkame-4',
        code: 'TBN-16',
        domain: 'Miras Hukuku',
        title: 'Dede ile Birlikte Kardeşlerin Mirasçılığında Altıda Birden Aşağı Düşmeme İlkesi',
        arabicTitle: 'مقاسمة الجد للإخوة مع حفظ نصيب السدس',
        reception: 'Cumhur Benimsedi',
        ruling:
          'Kardeşlerle birlikte mirasçı olan dedenin payının hiçbir şartta altıda birin (1/6) altına düşmeyeceğini, dede lehine en avantajlı hesabın tercih edileceğini öğretmiştir.',
        evidenceAndMethod:
          'Hz. Ali ve İbn Mes‘ûd’un Kûfe’deki ferâiz hesaplarını talebesi İbrâhim en-Nehaî’ye sistemli olarak aktarmıştır.',
        madhhabReflection:
          'Mâlikî, Şâfiî, Hanbelî mezhepleri ile İmâmeyn (Ebû Yûsuf ve Muhammed) dedenin kardeşlerle ortak mirasçılığını benimsemiştir.',
        classicalSource: 'İbn Ebî Şeybe, el-Musannef, VI, 240; Serahsî, el-Mebsût, XXIX, 179',
        linkedSahabeId: 'ibn-mesud',
        linkedMeseleId: 'dede-ile-birlikte-kardeslerin-mirasciligi',
      },
    ],
  },
  {
    id: 'kadi-sureyh',
    name: 'Kadı Şüreyh el-Kindî',
    fullName: 'Ebû Ümeyye Şüreyh b. el-Hâris b. Kays el-Kindî',
    arabicName: 'القاضي شُريح الكندي',
    epithet: 'Altmış Yıl Kûfe Kadısı · İslam Yargı ve Sözleşme Hukukunun Pîri',
    deathHijri: '78',
    deathMiladi: '697',
    region: 'Kûfe',
    schoolAxis: 'Denge / Cem Ekolü',
    tabaka: 'Kibâr-ı Tâbiîn (Büyük Tâbiûn)',
    sahabeTeachers: [
      { name: 'Hz. Ömer', sahabeId: 'hz-omer' },
      { name: 'Hz. Ali', sahabeId: 'hz-ali' },
      { name: 'Hz. Osman', sahabeId: 'hz-osman' },
      { name: 'Abdullah b. Mes‘ûd', sahabeId: 'ibn-mesud' },
      { name: 'Muâz b. Cebel', sahabeId: 'muaz-bin-cebel' },
    ],
    madhhabStudents: 'Âmir eş-Şa‘bî, İbrâhim en-Nehaî, Muhammed b. Sîrîn → Klasik İslam Kazâ Hukuku',
    biography:
      'Hz. Ömer tarafından Kûfe kadılığına tayin edilmiş, Hz. Osman, Hz. Ali ve Emevîler dönemlerinde yaklaşık 60 yıl kesintisiz yargıçlık yapmıştır. Hz. Ali’nin “Arapların en iyi kadısı” diye övdüğü Şüreyh, zırh davasında bizzat Halife Hz. Ali aleyhine delil yetersizliğinden hüküm vererek yargı bağımsızlığının tarihî anıtını dikmiştir.',
    methodologySummary:
      'Delil-ispat hukukunu, sözleşme serbestisi ilkesini (“şartlar bağlayıcıdır”) ve hâkimin tarafsızlığını kurucu emsallerle tesis etmiştir.',
    keyPrinciples: [
      '“Kim kendi rızasıyla aleyhine bir şart kabul ederse, o şart kendisini bağlar” (Men şerata alâ nefsihî tâi‘an fe-hüve aleyh).',
      'Devlet başkanı dâhil hiçbir davalı lehine kesin şahit olmadan hüküm vermez (Hz. Ali’nin zırh davası).',
      'İbn Ebî Şeybe’nin el-Musannef’inde kazâ, akdiye ve borçlar hukukunda en çok karar nakledilen tâbiîdir.',
    ],
    opinions: [
      {
        id: 'tbn-sureyh-1',
        code: 'TBN-17',
        domain: 'Muamelat',
        title: 'Sözleşmelerde Rızayla Konulan Meşru Şartların Bağlayıcılığı Kaidesi',
        arabicTitle: 'قاعدة شريح: من شرط على نفسه طائعاً غير مكره فهو عليه',
        reception: 'Dört Mezhep Benimsedi',
        ruling:
          'Tarafların baskı altında olmaksızın kendi hür iradeleriyle sözleşmeye ekledikleri ve şer‘î bir yasağa aykırı düşmeyen her şartın tarafları hukuken bağladığına hükmetmiştir.',
        evidenceAndMethod:
          'Mâide 5/1 (“Ey iman edenler, akitlerin gereğini yerine getirin”) emrini ticaret ve aile sözleşmelerinde temel yargı kaidesi hâline getirmiştir.',
        madhhabReflection:
          'Buhârî’nin Sahîh’inde (Şürût, 14) bab başlığı yaptığı bu ilke, başta Hanbelî mezhebi ve Mecelle (md. 83) olmak üzere İslam sözleşme hukukunun temel direğidir.',
        classicalSource: 'Buhârî, Şürût, 14; İbn Ebî Şeybe, el-Musannef, IV, 311',
        linkedSahabeId: 'hz-omer',
        linkedMeseleId: 'satista-zararli-ve-menfaatli-sartlar',
        linkedKaideId: 'kaide-83',
      },
      {
        id: 'tbn-sureyh-2',
        code: 'TBN-18',
        domain: 'Usûl & Metodoloji',
        title: 'Devlet Başkanı Dâhil Her Davada Eşit İspat Yükü (Hz. Ali’nin Zırh Davası)',
        arabicTitle: 'مساواة الخصوم في القضاء ورد شهادة الابن لأبيه (قضية درع علي)',
        reception: 'Dört Mezhep Benimsedi',
        ruling:
          'Halife Hz. Ali’nin bir gayrimüslimde gördüğü zırh için açtığı davada, Hz. Hasan’ın şahitliğini “oğlun babası lehine şahitliği geçersizdir” diyerek reddetmiş ve zilyetlik esasıyla zırhın davalıda kalmasına hükmetmiştir.',
        evidenceAndMethod:
          'İspat yükünün davacıya, yeminin davalıya ait olduğu (el-beyyine ale’l-müddeî) kuralı ile hâkim karşısında mutlak eşitlik ilkesini uygulamıştır.',
        madhhabReflection:
          'Dört mezhep yargılama hukukunda (Edebü’l-Kâdî) usûl-füru arasında şahitlik engeli ve yargı bağımsızlığının kurucu emsalidir.',
        classicalSource: 'Beyhakî, es-Sünenü’l-Kübrâ, X, 136; İbn Ebî Şeybe, el-Musannef, IV, 398',
        linkedSahabeId: 'hz-ali',
        linkedKaideId: 'kaide-76',
      },
      {
        id: 'tbn-sureyh-3',
        code: 'TBN-19',
        domain: 'Muamelat',
        title: 'Satın Alınan Malda Gizli Ayıp Çıkması Hâlinde İade veya Bedel İndirimi (Erş)',
        arabicTitle: 'ثبوت خيار العيب أو الأرش في المبيع المعيب',
        reception: 'Cumhur Benimsedi',
        ruling:
          'Teslim alınan malda satış öncesinden kalma gizli bir kusur tespit edildiğinde alıcının malı iade ederek bedeli geri alma, iade imkânsızsa kusur farkını (erş) tazmin ettirme hakkına hükmetmiştir.',
        evidenceAndMethod:
          'Alışverişte karşılıklı rızanın ancak malın kusursuzluğu bilindiğinde tamamlanacağını esas almıştır.',
        madhhabReflection:
          'Dört mezhep ve Mecelle’nin hıyâr-ı ayb (kusur muhayyerliği) hükümleri Şüreyh’in Kûfe mahkemesindeki bu kararlarıyla şekillenmiştir.',
        classicalSource: 'İbn Ebî Şeybe, el-Musannef, IV, 336; Abdürrezzâk, el-Musannef, VIII, 152',
        linkedMeseleId: 'satista-ayip-muhayyerligi-ve-ers',
      },
      {
        id: 'tbn-sureyh-4',
        code: 'TBN-20',
        domain: 'Aile Hukuku',
        title: 'Evlilik Sözleşmesine Eklenen İkamet ve Tek Eşlilik Şartlarının Geçerliliği',
        arabicTitle: 'إلزام الزوج بالشرط المشروط في عقد النكاح',
        reception: 'Mezhepler Arası Bölünme',
        ruling:
          'Kadının nikâh sırasında “beni bu şehirden çıkarmamak veya üzerime evlenmemek” gibi meşru bir şart koşması hâlinde kocanın bu şarta uymakla yükümlü olduğuna hükmetmiştir.',
        evidenceAndMethod:
          'Hz. Ömer’in “Hakların maktaı (kesinleştiği yer) şartlardır” sözü ile “Yerine getirilmeye en layık şartlar, evliliği helal kılan şartlardır” hadisini tatbik etmiştir.',
        madhhabReflection:
          'Hanbelî mezhebi bu şartları doğrudan bağlayıcı sayar; Hanefî, Mâlikî ve Şâfiîler ise evlilik içi koruyucu şartı tefvîz-i talâk veya mehir artırımıyla teminat altına alır.',
        classicalSource: 'Buhârî, Nikâh, 52; İbn Ebî Şeybe, el-Musannef, III, 507',
        linkedSahabeId: 'hz-omer',
        linkedMeseleId: 'nikah-akdinde-kadinin-ozel-sartlari',
      },
    ],
  },
  {
    id: 'ata-bin-ebi-rebah',
    name: 'Atâ b. Ebî Rebâh',
    fullName: 'Ebû Muhammed Atâ b. Ebî Rebâh el-Mekkî',
    arabicName: 'عطاء بن أبي رباح',
    epithet: 'Mekke’nin Baş Müftüsü · İbn Abbâs Mektebinin Reisi',
    deathHijri: '114',
    deathMiladi: '732',
    region: 'Mekke',
    schoolAxis: 'Denge / Cem Ekolü',
    tabaka: 'Vüstâ Tâbiîn (Orta Tabaka)',
    sahabeTeachers: [
      { name: 'Abdullah b. Abbâs', sahabeId: 'ibn-abbas' },
      { name: 'Hz. Âişe', sahabeId: 'hz-aise' },
      { name: 'Abdullah b. Ömer', sahabeId: 'ibn-omer' },
      { name: 'Câbir b. Abdullah' },
      { name: 'Ebû Hüreyre', sahabeId: 'ebu-hureyre' },
    ],
    madhhabStudents: 'İbn Cüreyc, İmam Ebû Hanîfe (Mekke ziyaretlerinde), Evzâî, Amr b. Dînâr → İmam Şâfiî’nin Mekke kökleri',
    biography:
      'Mekke’de 200’e yakın sahâbîye yetişmiş, özellikle Abdullah b. Abbâs’ın ders halkasında yetişerek Mekke’nin resmî baş müftüsü olmuştur. Hac mevsiminde Emevî halifeleri adına “Mekke’de Atâ b. Ebî Rebâh’tan başkası fetva vermesin” diye ilan yapılacak derecede ilmî otorite kazanmıştır. İmam Ebû Hanîfe onun hakkında “Atâ’dan daha faziletli birini görmedim” demiştir.',
    methodologySummary:
      'Hac ve menâsik fıkhının en büyük otoritesidir; nassların kolaylaştırıcı ruhunu gözetir ve Mekke mektebi üzerinden Şâfiî fıkhının ilk temellerini atar.',
    keyPrinciples: [
      'Menâsik (hac ve umre) hükümlerinde ümmetin en yetkin başvuru mercii kabul edilir.',
      'İbn Abbâs ve Hz. Âişe’nin rivayetlerini harmanlayarak ruhsat ve kolaylık eksenli fetvalar verir.',
      'İbn Cüreyc üzerinden Abdürrezzâk’ın el-Musannef’inde binlerce fetvası muhafaza edilmiştir.',
    ],
    opinions: [
      {
        id: 'tbn-ata-1',
        code: 'TBN-21',
        domain: 'İbadet',
        title: 'Hac Menâsikinde Sıralama (Tertîb) Değişikliğinde Fidye Gerekmemesi',
        arabicTitle: 'التيسير في تقديم وتأخير أعمال يوم النحر دون دم',
        reception: 'Cumhur Benimsedi',
        ruling:
          'Kurban Bayramı günü şeytan taşlama, kurban kesme, tıraş olma ve ziyaret tavafı arasındaki sıralamada takdim-tehir yapıldığında ceza (dem) gerekmeyeceğini savunmuştur.',
        evidenceAndMethod:
          'Hz. Peygamber’in Veda Haccında sıralamayı değiştiren her sahâbîye “Yap, bir sakınca yoktur (if‘al ve lâ harac)” buyurmasını ve İbn Abbâs’ın kolaylaştırıcı menâsik anlayışını esas almıştır.',
        madhhabReflection:
          'Şâfiî ve Hanbelî mezhepleri ile İmâmeyn bu ruhsatı benimserken, İmam Ebû Hanîfe sıralamayı vâcip kabul etmiştir.',
        classicalSource: 'Abdürrezzâk, el-Musannef, V, 114; İbn Ebî Şeybe, el-Musannef, III, 278',
        linkedSahabeId: 'ibn-abbas',
      },
      {
        id: 'tbn-ata-2',
        code: 'TBN-22',
        domain: 'İbadet',
        title: 'Ziyaret Tavafında Abdestin Şart Olması ve Hayızlı Kadının Beklemesi',
        arabicTitle: 'اشتراط الطهارة لطواف الإفاضة وحكم الحائض',
        reception: 'Cumhur Benimsedi',
        ruling:
          'Kâbe’yi tavafın namaz hükmünde olduğunu belirterek farz olan ziyaret tavafının ancak temizlik (abdest/gusül) hâlinde geçerli olacağını öğretmiştir.',
        evidenceAndMethod:
          'Hz. Âişe’den nakledilen “Hacının yaptığı her şeyi yap, ancak temizleninceye kadar Kâbe’yi tavaf etme” hadisini esas almıştır.',
        madhhabReflection:
          'Mâlikî, Şâfiî ve Hanbelî mezhepleri tavafta abdesti sıhhat şartı sayar; Hanefîler ise vâcip sayarak abdestsiz tavafta ceza (dem) öngörür.',
        classicalSource: 'Abdürrezzâk, el-Musannef, V, 58; İbn Ebî Şeybe, el-Musannef, III, 240',
        linkedSahabeId: 'hz-aise',
        linkedMeseleId: 'hacda-tavaf-abdesti',
      },
      {
        id: 'tbn-ata-3',
        code: 'TBN-23',
        domain: 'Muamelat',
        title: 'Ticaret Ortaklığında İşletmecinin (Mudârib) Kasıtsız Zarardan Sorumlu Olmaması',
        arabicTitle: 'عدم تضمين المضارب ما تلف بغير تعد ولا تفريط',
        reception: 'Dört Mezhep Benimsedi',
        ruling:
          'Mudârebe (emek-sermaye) ortaklığında işletmecinin sermayeyi emin (güvenilir) sıfatıyla elinde bulundurduğunu, kusur ve ihmali olmadıkça malî zararın sermaye sahibine ait olduğunu belirtmiştir.',
        evidenceAndMethod:
          'Hz. Ali ve İbn Abbâs’ın ticaret akitlerindeki emânet-damân dengesini Mekke ticarî örfünde sistemleştirmiştir.',
        madhhabReflection:
          'Dört mezhebin tamamı mudâribin emânetçi statüsünde ve kasıtsız zarardan sorumsuz olduğunda icmâ etmiştir.',
        classicalSource: 'Abdürrezzâk, el-Musannef, VIII, 249; İbn Ebî Şeybe, el-Musannef, IV, 369',
        linkedSahabeId: 'ibn-abbas',
        linkedMeseleId: 'mudarebe-ve-zarar-paylasimi',
      },
      {
        id: 'tbn-ata-4',
        code: 'TBN-24',
        domain: 'Aile Hukuku',
        title: 'Öfke ve Zorlama (İkrah) Altında Verilen Boşamanın Geçersizliği',
        arabicTitle: 'عدم وقوع طلاق المكره تحت الضغط والتهديد',
        reception: 'Cumhur Benimsedi',
        ruling:
          'Ciddî tehdit ve cebir (ikrah) altında eşini boşamaya zorlanan kocanın boşamasının irade yokluğu sebebiyle hüküm doğurmayacağını savunmuştur.',
        evidenceAndMethod:
          'Hz. Ömer, Hz. Ali ve İbn Abbâs’tan nakledilen “İkrah altında boşama ve köle azadı geçersizdir” eserlerine dayanmıştır.',
        madhhabReflection:
          'Mâlikî, Şâfiî ve Hanbelî mezhepleri ikrah altında talâkın geçersizliğinde birleşmiş; Hanefî mezhebi ise şeklî beyanı esas alarak farklılaşmıştır.',
        classicalSource: 'Abdürrezzâk, el-Musannef, VI, 408; İbn Ebî Şeybe, el-Musannef, IV, 134',
        linkedSahabeId: 'ibn-abbas',
        linkedMeseleId: 'sarhosun-ve-ikrah-altinda-bosama',
      },
    ],
  },
  {
    id: 'hasan-i-basri',
    name: 'Hasan-ı Basrî',
    fullName: 'Ebû Saîd el-Hasen b. Yesâr el-Basrî',
    arabicName: 'الحسن البصري',
    epithet: 'Basra’nın İmamı, Kadısı ve Ahlâk-Fıkıh Öncüsü',
    deathHijri: '110',
    deathMiladi: '728',
    region: 'Basra',
    schoolAxis: 'Denge / Cem Ekolü',
    tabaka: 'Vüstâ Tâbiîn (Orta Tabaka)',
    sahabeTeachers: [
      { name: 'Hz. Osman', sahabeId: 'hz-osman' },
      { name: 'Hz. Ali', sahabeId: 'hz-ali' },
      { name: 'Abdullah b. Abbâs', sahabeId: 'ibn-abbas' },
      { name: 'Enes b. Mâlik' },
      { name: 'Ümmü Seleme' },
    ],
    madhhabStudents: 'Katâde b. Diâme, Eyyûb es-Sahtiyânî, Yûnus b. Ubeyd, İbn Avn → Basra Ekolü',
    biography:
      'Medîne’de Hz. Ömer’in hilafetinin son yıllarında doğmuş, annesi Hz. Ümmü Seleme’nin hizmetinde bulunduğu için peygamber hânelerinin terbiyesiyle büyümüştür. Basra’ya yerleştikten sonra hem kadılık hem de şehrin en geniş ilim ve fetva meclisinin başkanlığını yürütmüştür.',
    methodologySummary:
      'Zâhirî fıkıh hükümlerini kalbî niyet, hakkaniyet ve kamu vicdanıyla bütünleştirir; Basra’nın özgün içtihat okulunu kurmuştur.',
    keyPrinciples: [
      'Akitlerde ve ibadetlerde şekil kadar niyet ve ahlâkî maksadı da gözetir.',
      'Kamu idaresinde adalet, hesap verebilirlik ve maslahat ilkelerini kararlılıkla savunur.',
      'İbn Ebî Şeybe ve Abdürrezzâk’ın musanneflerinde en çok görüşüne yer verilen tâbiîlerdendir.',
    ],
    opinions: [
      {
        id: 'tbn-hasan-1',
        code: 'TBN-25',
        domain: 'Muamelat',
        title: 'Zekâtın Akraba ve Yakın Yoksullara Öncelikle Verilmesinin Fazileti',
        arabicTitle: 'تقديم ذوي القربى المحتاجين في صرف الزكاة',
        reception: 'Dört Mezhep Benimsedi',
        ruling:
          'Bakmakla yükümlü olunmayan (kardeş, amca, dayı, yeğen gibi) fakir akrabalara zekât vermenin hem zekât hem de sıla-i rahim sevabını birleştirdiği için en faziletli tasadduk olduğunu vurgulamıştır.',
        evidenceAndMethod:
          '“Yoksula verilen sadaka bir, akrabaya verilen iki (sadaka ve sıla) ecir taşır” hadisi ile toplumsal dayanışma maksadını esas almıştır.',
        madhhabReflection:
          'Dört mezhep de usûl-füru ve eş dışındaki yoksul akrabalara zekât vermenin daha efdal olduğunda ittifak etmiştir.',
        classicalSource: 'İbn Ebî Şeybe, el-Musannef, II, 418; Abdürrezzâk, el-Musannef, IV, 114',
        linkedMeseleId: 'zekatta-temlik-sarti',
      },
      {
        id: 'tbn-hasan-2',
        code: 'TBN-26',
        domain: 'İbadet',
        title: 'İki Bayram ve Cuma Hutbesinin İbadet Bilinci ve Toplumsal Öğüt İşlevi',
        arabicTitle: 'حكم الإنصات لخطبة الجمعة ومكانتها في إقامة الجماعة',
        reception: 'Dört Mezhep Benimsedi',
        ruling:
          'Cuma hutbesinin namazın yarısı mesabesinde olduğunu, hatip minbere çıktığında konuşmanın kesilip huşû ile dinlenmesinin vâcip olduğunu belirtmiştir.',
        evidenceAndMethod:
          'Hz. Osman ve Enes b. Mâlik’in uygulamalarıyla Cuma hutbesinin dinî-ictimaî nasihat fonksiyonunu temellendirmiştir.',
        madhhabReflection:
          'Dört mezhep hatip hutbe okurken konuşmamanın gerekliliğinde ittifak etmiştir.',
        classicalSource: 'İbn Ebî Şeybe, el-Musannef, I, 456; İbn Sa‘d, et-Tabakât, VII, 163',
        linkedSahabeId: 'hz-osman',
        linkedMeseleId: 'cuma-namazi-sartlari',
      },
      {
        id: 'tbn-hasan-3',
        code: 'TBN-27',
        domain: 'Muamelat',
        title: 'Ödünç (Karz) Akdinde Alacaklıya Ek Menfaat Sağlayan Şartın Faiz Sayılması',
        arabicTitle: 'تحريم كل قرض جر منفعة مشروطة للمقرض',
        reception: 'Dört Mezhep Benimsedi',
        ruling:
          'Borç verenin, borçludan anapara dışında hediye, kira indirimi veya herhangi bir menfaat şart koşmasının açık ribâ (faiz) olduğunu belirtmiştir.',
        evidenceAndMethod:
          '“Menfaat sağlayan her borç faizdir” fıkıh kaidesi ile Hz. Ali ve İbn Mes‘ûd’un karz akdindeki hassasiyetini esas almıştır.',
        madhhabReflection:
          'Dört mezhep de karzda şart koşulan her türlü fazlalığın veya menfaatin haram olduğunda icmâ etmiştir.',
        classicalSource: 'İbn Ebî Şeybe, el-Musannef, IV, 327; Beyhakî, es-Sünenü’l-Kübrâ, V, 350',
        linkedSahabeId: 'hz-ali',
        linkedMeseleId: 'karz-akdinde-vade-sarti',
      },
      {
        id: 'tbn-hasan-4',
        code: 'TBN-28',
        domain: 'Aile Hukuku',
        title: 'Kocanın Nafaka Aczi Hâlinde Hâkimin Eşleri Ayırma (Tefrîk) Yetkisi',
        arabicTitle: 'التفريق لإعسار الزوج بالنفقة عند الحسن البصري',
        reception: 'Cumhur Benimsedi',
        ruling:
          'Kocanın eşinin temel geçimini sağlamaktan aciz kalması ve kadının buna razı olmaması hâlinde hâkimin evliliği feshederek kadını mağduriyetten kurtarabileceğine fetva vermiştir.',
        evidenceAndMethod:
          'Bakara 2/231 ayetindeki “Onlara zarar vermek için nikâhta tutmayın” yasağını ve Hz. Ömer’in cephedeki askerlere yazdığı “ya nafaka gönderin ya boşayın” talimatını esas almıştır.',
        madhhabReflection:
          'Mâlikî, Şâfiî ve Hanbelî mezhepleri nafaka acziyle tefrîki kabul etmiş; Hanefîler ise kadının koca adına borçlanmasını öngörmüştür.',
        classicalSource: 'Abdürrezzâk, el-Musannef, VII, 95; İbn Ebî Şeybe, el-Musannef, IV, 189',
        linkedSahabeId: 'hz-omer',
        linkedMeseleId: 'kocanin-nafaka-aczi-sebebiyle-tefrik',
      },
    ],
  },
  {
    id: 'amir-sabi',
    name: 'Âmir eş-Şa‘bî',
    fullName: 'Ebû Amr Âmir b. Şerâhîl eş-Şa‘bî el-Kûfî',
    arabicName: 'عامر الشعبي',
    epithet: 'Kûfe Kadısı · Beş Yüz Sahâbîye Yetişen Eser ve Muhakeme İmamı',
    deathHijri: '104',
    deathMiladi: '722',
    region: 'Kûfe',
    schoolAxis: 'Ehl-i Hadîs / Eser',
    tabaka: 'Vüstâ Tâbiîn (Orta Tabaka)',
    sahabeTeachers: [
      { name: 'Hz. Ali', sahabeId: 'hz-ali' },
      { name: 'Abdullah b. Ömer', sahabeId: 'ibn-omer' },
      { name: 'Abdullah b. Abbâs', sahabeId: 'ibn-abbas' },
      { name: 'Hz. Âişe', sahabeId: 'hz-aise' },
      { name: 'Kadı Şüreyh' },
    ],
    madhhabStudents: 'İmam Ebû Hanîfe (ilme yönlendiren hocası), İbn Şübrüme, İbn Ebî Leylâ, Mücâlid',
    biography:
      'Kûfe’de yüzlerce sahâbîye yetişmiş, hafıza gücü ve fıkhî birikimiyle hem Emevî halifelerinin danışmanlığını hem de Kûfe kadılığını yürütmüştür. Genç yaşta ticaret yapan Ebû Hanîfe’nin keskin zekâsını fark edip onu ilme ve fıkha yönlendiren hoca bizzat eş-Şa‘bî’dir.',
    methodologySummary:
      'Kûfe içinde aşırılığa kaçan farazî kıyası frenleyerek sahâbe eserleriyle dengeli bir muhakeme çizgisi temsil etmiştir.',
    keyPrinciples: [
      '“Sahâbîlerden nakledilen sahih eseri al; kontrolsüz şahsî kıyasla dini zorlaştırma” uyarısıyla bilinir.',
      'Ceza, diyet ve yargılama hukukunda delil kesinliğini esas alır.',
      'İbn Ebî Şeybe’nin el-Musannef’inde Kûfe’nin en zengin eser taşıyıcılarındandır.',
    ],
    opinions: [
      {
        id: 'tbn-sabi-1',
        code: 'TBN-29',
        domain: 'Usûl & Metodoloji',
        title: 'Farazî Meselelere Karşı Gerçek Vaka ve Sahâbe Eseri Önceliği',
        arabicTitle: 'تقديم أثر الصحابة والتحذير من القياس المتكلف',
        reception: 'Cumhur Benimsedi',
        ruling:
          'Nass ve sahâbe uygulaması açıkken zorlama kıyaslara gidilmemesi gerektiğini, kıyasın ancak nassın sustuğu zarurî alanlarda ve disiplinli illetle yapılabileceğini vurgulamıştır.',
        evidenceAndMethod:
          'Kûfe’de Ehl-i Re’y ekolünün içinde eser ve rivayet denetimini canlı tutmuştur.',
        madhhabReflection:
          'Klasik usûl-i fıkıhta “nass varken kıyas yapılmaz (lâ kıyâse ma‘a’n-nass)” kaidesinin en güçlü tâbiûn dayanaklarındandır.',
        classicalSource: 'Dârimî, es-Sünen, Mukaddime, 22; İbn Kayyim, İ‘lâmü’l-Muvakkiîn, I, 54',
        linkedKaideId: 'kaide-14',
      },
      {
        id: 'tbn-sabi-2',
        code: 'TBN-30',
        domain: 'Muamelat',
        title: 'Şüphe Hâlinde Had Cezalarının Düşürülmesi İlkesi',
        arabicTitle: 'درء الحدود بالشبهات في القضاء عند الشعبي',
        reception: 'Dört Mezhep Benimsedi',
        ruling:
          'Kûfe kadılığı sırasında en küçük bir delil veya mülkiyet şüphesi bulunan davalarda ağır had cezalarını düşürerek tazir veya malî tazminata yönelmiştir.',
        evidenceAndMethod:
          'Hz. Ömer, Hz. Ali, Hz. Âişe ve İbn Mes‘ûd’un ittifak ettiği “Şüphelerle hadleri düşürün” nebevî ilkesini yargıda sistematik olarak tatbik etmiştir.',
        madhhabReflection:
          'Dört mezhebin ceza hukukunda masumiyet karinesi ve şüpheden sanık yararlanır ilkesinin temel emsalidir.',
        classicalSource: 'İbn Ebî Şeybe, el-Musannef, V, 511; Abdürrezzâk, el-Musannef, X, 166',
        linkedSahabeId: 'hz-aise',
      },
      {
        id: 'tbn-sabi-3',
        code: 'TBN-31',
        domain: 'Miras Hukuku',
        title: 'Terekeden Önce Borçların, Ardından Vasiyetin (1/3 Sınırında) Ödenmesi',
        arabicTitle: 'تقديم الدين على الوصية في تصفية التركة',
        reception: 'Dört Mezhep Benimsedi',
        ruling:
          'Nisâ 4/11 ayetinde vasiyet kelimesi borçtan önce zikredilse de, uygulamada terekenin tasfiyesinde daima önce borçların ödeneceğini, kalanın en fazla üçte birinden vasiyetin yerine getirileceğini vurgulamıştır.',
        evidenceAndMethod:
          'Hz. Ali’nin “Resûlullah vasiyetten önce borcun ödenmesine hükmetti” rivayetini ve hak sahibinin teberruya önceliği ilkesini esas almıştır.',
        madhhabReflection:
          'Dört Sünnî mezhebin tamamı tereke tasfiye sırasını (cenaze masrafı → borçlar → 1/3 vasiyet → mirasçılar) bu çerçevede icmâ ile sabitlemiştir.',
        classicalSource: 'Tirmizî, Ferâiz, 5; İbn Ebî Şeybe, el-Musannef, VI, 219',
        linkedSahabeId: 'hz-ali',
        linkedMeseleId: 'mirasciya-vasiyet-ve-sulus-siniri',
      },
      {
        id: 'tbn-sabi-4',
        code: 'TBN-32',
        domain: 'Muamelat',
        title: 'İflas Eden Borçlunun Elinde Aynen Duran Satılmış Malın Satıcıya İadesi',
        arabicTitle: 'أحقية البائع بسلعته إذا وجدها بعينها عند المفلس',
        reception: 'Cumhur Benimsedi',
        ruling:
          'Bedelini tahsil edemeden müşterisi iflas eden satıcının, kendi malını müşterinin elinde değişikliğe uğramadan aynen bulması hâlinde diğer alacaklılardan öncelikli olarak malını geri alabileceğini savunmuştur.',
        evidenceAndMethod:
          '“Kim malını iflas eden bir adamın yanında aynen bulursa ona herkesten daha hak sahibidir” (Buhârî, İstikrâz, 14) hadisini esas almıştır.',
        madhhabReflection:
          'Mâlikî, Şâfiî ve Hanbelî mezhepleri bu öncelik hakkını kabul etmiş; Hanefîler ise satıcıyı diğer alacaklılarla eşit garâmet masasına dâhil etmiştir.',
        classicalSource: 'İbn Ebî Şeybe, el-Musannef, IV, 439; İbn Kudâme, el-Muğnî, IV, 317',
        linkedMeseleId: 'borclunun-iflasinda-malin-geri-alinmasi',
      },
    ],
  },
  {
    id: 'ibn-sihab-zuhri',
    name: 'İbn Şihâb ez-Zührî',
    fullName: 'Ebû Bekir Muhammed b. Müslim b. Şihâb ez-Zührî el-Kureşî',
    arabicName: 'ابن شهاب الزهري',
    epithet: 'Resmî Hadis Tedvîninin Öncüsü · Medîne ve Şam Fıkhının Köprüsü',
    deathHijri: '124',
    deathMiladi: '742',
    region: 'Medîne',
    schoolAxis: 'Ehl-i Hadîs / Eser',
    tabaka: 'Sıgâr-ı Tâbiîn (Küçük Tâbiûn)',
    sahabeTeachers: [
      { name: 'Abdullah b. Ömer (görüştü)', sahabeId: 'ibn-omer' },
      { name: 'Enes b. Mâlik' },
      { name: 'Sehl b. Sa‘d' },
      { name: 'Fukahâ-i Seb‘a’nın tamamı (Saîd, Urve, Kâsım, Sâlim)' },
    ],
    madhhabStudents: 'İmam Mâlik b. Enes, İmam Evzâî, Süfyân b. Uyeyne, Leys b. Sa‘d, Ma‘mer b. Râşid',
    biography:
      'Medîne’nin Yedi Fakihinin tamamından ders alarak Hicaz ilmini şahsında toplayan en büyük tâbiûn imamlarındandır. Halife Ömer b. Abdülazîz’in emriyle nebevî hadislerin ve sahâbe eserlerinin ilk resmî tedvînini (yazıya geçirilmesini) gerçekleştirerek İmam Mâlik’in el-Muvatta’ına doğrudan zemin hazırlamıştır.',
    methodologySummary:
      'Sened tenkidi (isnad zorunluluğu), yazılı tedvîn ve Medîne icmâı ile Şam uygulamalarını birleştiren ansiklopedik bir fıkıh-hadis metoduna sahiptir.',
    keyPrinciples: [
      'Ömer b. Abdülazîz’in talebiyle sünnetin resmî tedvînini başlatan ilk âlimdir.',
      'el-Muvatta’da İmam Mâlik’in en sık başvurduğu doğrudan hocasıdır.',
      'Hem Hicaz hem Şam kadılığı ve fetva meclislerinde doğrudan tesir icra etmiştir.',
    ],
    opinions: [
      {
        id: 'tbn-zuhri-1',
        code: 'TBN-33',
        domain: 'Usûl & Metodoloji',
        title: 'Hadislerin ve Sahâbe Eserlerinin Resmî Olarak Yazılı Tedvîni',
        arabicTitle: 'تدوين السنة وآثار الصحابة بأمر عمر بن عبد العزيز',
        reception: 'Dört Mezhep Benimsedi',
        ruling:
          'İlk dönemlerde Kur’ân’la karışma endişesiyle ihtiyatla yaklaşılan hadis yazımının, âlimlerin vefatıyla ilmin kaybolmaması için artık zarurî bir kamu görevi olduğunu belirterek resmî tedvîni gerçekleştirmiştir.',
        evidenceAndMethod:
          'Şer‘î ilmin muhafazası (hıfzü’d-dîn) maslahatını gözeterek sözlü rivayetten sistematik yazılı arşive geçişi sağlamıştır.',
        madhhabReflection:
          'Mâlik’in el-Muvatta’ı, Abdürrezzâk ve İbn Ebî Şeybe’nin el-Musannef’leri ile Kütüb-i Sitte doğrudan Zührî’nin açtığı bu tedvîn çığırının meyvesidir.',
        classicalSource: 'Buhârî, İlim, 34; İbn Abdilberr, Câmi‘u Beyâni’l-İlm, I, 76',
      },
      {
        id: 'tbn-zuhri-2',
        code: 'TBN-34',
        domain: 'Muamelat',
        title: 'Zekât Memurlarının ve Devlet Bütçesinin Adil Tevzi İlkesi',
        arabicTitle: 'ضوابط جباية الصدقات وتوزيعها وفق مصارف التوبة',
        reception: 'Dört Mezhep Benimsedi',
        ruling:
          'Halife Ömer b. Abdülazîz’in talebiyle kaleme aldığı zekât risalesinde, tarım, hayvan ve ticaret mallarının oranlarını ve Tevbe 9/60’taki sekiz harcama kalemini sistematik bir maliye mevzuatı hâline getirmiştir.',
        evidenceAndMethod:
          'Hz. Peygamber’in Hz. Ömer’e bıraktığı yazılı sadaka kitabını ve Medîne tatbikatını birleştirmiştir.',
        madhhabReflection:
          'Ebû Ubeyd’in Kitâbü’l-Emvâl’i ve dört mezhebin zekât nisâb tabloları Zührî’nin bu tasnifini temel kaynak olarak zikreder.',
        classicalSource: 'Ebû Ubeyd, el-Emvâl, s. 585; Mâlik, el-Muvatta’, Zekât, 23',
        linkedSahabeId: 'hz-omer',
      },
      {
        id: 'tbn-zuhri-3',
        code: 'TBN-35',
        domain: 'Aile Hukuku',
        title: 'Ölüm Hastalığında (Maraz-ı Mevt) Boşanan Eşin Miras Hakkının Korunması',
        arabicTitle: 'توريث المبتوتة في مرض الموت معاملةً للزوج بنقيض قصده',
        reception: 'Cumhur Benimsedi',
        ruling:
          'Ölüm döşeğinde eşini mirastan mahrum etmek kastıyla boşayan kocanın bu kötü niyetli tasarrufunun kadının miras hakkını düşürmeyeceğini nakletmiş ve fetva vermiştir.',
        evidenceAndMethod:
          'Hz. Osman’ın Abdurrahman b. Avf’ın eşi Tümâdır’ı mirasçı kılan hükmünü ve “kötü niyetli kaçışa zıddıyla muamele” ilkesini esas almıştır.',
        madhhabReflection:
          'Hanefî (iddet süresince), Mâlikî (iddet bitse de) ve Hanbelî (evlenmedikçe) mezhepleri bu korumayı benimsemiştir.',
        classicalSource: 'Mâlik, el-Muvatta’, Talâk, 40; Abdürrezzâk, el-Musannef, VII, 66',
        linkedSahabeId: 'hz-osman',
        linkedMeseleId: 'maraz-i-mevt-tasarruflari-ve-far-talaki',
      },
      {
        id: 'tbn-zuhri-4',
        code: 'TBN-36',
        domain: 'İbadet',
        title: 'Gece Yola Çıkan veya İkamet Değiştiren Kişide Cem‘-i Takdîm ve Cem‘-i Te’hîr Ruhsatı',
        arabicTitle: 'الجمع بين الصلاتين في السفر وعند المطر الشديد',
        reception: 'Cumhur Benimsedi',
        ruling:
          'Yolculukta ve şiddetli yağmur gibi olağanüstü meşakkat hâllerinde öğle ile ikindiyi ve akşam ile yatsıyı birleştirmenin (cem‘) nebevî bir kolaylık olduğunu nakletmiştir.',
        evidenceAndMethod:
          'Enes b. Mâlik ve Sâlim b. Abdullah kanalıyla gelen sahih cem‘ rivayetlerini Medîne tatbikatıyla birleştirmiştir.',
        madhhabReflection:
          'Mâlikî, Şâfiî ve Hanbelî mezhepleri seferde hakiki cem‘i kabul eder; Hanefîler ise Arafat ve Müzdelife dışında sûri cem‘i tercih eder.',
        classicalSource: 'Mâlik, el-Muvatta’, Kasrü’s-Salât, 1–5; Buhârî, Taksîr, 13–16',
        linkedSahabeId: 'ibn-omer',
        linkedMeseleId: 'namazlarin-cem-edilmesi',
      },
    ],
  },
  {
    id: 'tavus-bin-keysan',
    name: 'Tâvûs b. Keysân el-Yemânî',
    fullName: 'Ebû Abdurrahman Tâvûs b. Keysân el-Havlânî el-Yemânî',
    arabicName: 'طاووس بن كيسان اليماني',
    epithet: 'Yemen ve Mekke’nin Müctehid Fakihi · İbn Abbâs’ın Seçkin Talebesi',
    deathHijri: '106',
    deathMiladi: '724',
    region: 'Yemen / Şam',
    schoolAxis: 'Denge / Cem Ekolü',
    tabaka: 'Vüstâ Tâbiîn (Orta Tabaka)',
    sahabeTeachers: [
      { name: 'Abdullah b. Abbâs', sahabeId: 'ibn-abbas' },
      { name: 'Hz. Âişe', sahabeId: 'hz-aise' },
      { name: 'Abdullah b. Ömer', sahabeId: 'ibn-omer' },
      { name: 'Muâz b. Cebel Mektebi (Yemen)', sahabeId: 'muaz-bin-cebel' },
    ],
    madhhabStudents: 'Abdullah b. Tâvûs (oğlu), Amr b. Dînâr, İbn Cüreyc → Abdürrezzâk es-San‘ânî',
    biography:
      'Yemen’in Cened bölgesinde Muâz b. Cebel’in kurduğu ilim ortamında yetişmiş, elli kadar sahâbîye yetişip kırk defa hacca giderek Mekke’de İbn Abbâs’ın en yakın fıkıh talebelerinden biri olmuştur. Bağımsız içtihat gücü ve idarecilere karşı hakkaniyetli uyarılarıyla tanınır.',
    methodologySummary:
      'İbn Abbâs’ın Mekke tefsir-fıkıh okulunu Yemen’in kadîm Muâz b. Cebel geleneğiyle buluşturur; özellikle aile, vakıf ve miras hukukunda özgün içtihatlar üretmiştir.',
    keyPrinciples: [
      'Aile ve miras hukukunda şer‘î makâsıdı ve akrabalık adaletini öne çıkarır.',
      'İbn Abbâs’ın tek mecliste üç talâk gibi dikkat çekici içtihatlarını en sağlam senetle aktarmıştır.',
      'Yemenli muhaddis Abdürrezzâk’ın el-Musannef’inin ana direklerinden biridir.',
    ],
    opinions: [
      {
        id: 'tbn-tavus-1',
        code: 'TBN-37',
        domain: 'Aile Hukuku',
        title: 'Tek Lafızda Verilen Üç Talâkın Tek Talâk Sayılması Rivayeti',
        arabicTitle: 'رواية طاووس عن ابن عباس في جعل الطلاق الثلاث بلفظ واحد واحدة',
        reception: 'Münferid Tâbiî İçtihadı',
        ruling:
          'Kocanın bir defada “üç talâkla boşsun” demesinin Hz. Peygamber, Hz. Ebû Bekir ve Hz. Ömer’in ilk iki yılında tek talâk sayıldığını İbn Abbâs’tan nakledip bu çizgiyi korumuştur.',
        evidenceAndMethod:
          'Ailenin bir öfke anında geri dönüşsüz biçimde yıkılmasını önleyen ric‘î boşama hikmetini ve Müslim’de yer alan sahih İbn Abbâs rivayetini esas almıştır.',
        madhhabReflection:
          'Dört mezhep Hz. Ömer’in üç talâk kararını benimserken, İbn Teymiyye, İbn Kayyim ve çağdaş İslam aile hukuku kanunlaştırmaları Tâvûs’un aktardığı bu görüşü tercih etmiştir.',
        classicalSource: 'Müslim, Talâk, 15–17; Abdürrezzâk, el-Musannef, VI, 392',
        linkedSahabeId: 'ibn-abbas',
        linkedMeseleId: 'uc-talakin-tek-lafizla-verilmesi',
      },
      {
        id: 'tbn-tavus-2',
        code: 'TBN-38',
        domain: 'Miras Hukuku',
        title: 'Mirasçı Olmayan Yakın Akrabalara (Torunlar vb.) Vasiyetin Vücûbu',
        arabicTitle: 'وجوب الوصية للأقربين غير الوارثين عند طاووس',
        reception: 'Münferid Tâbiî İçtihadı',
        ruling:
          'Bakara 2/180 ayetindeki yakın akrabalara vasiyet emrinin yalnızca mirasçı olanlar hakkında neshedildiğini, mirastan pay alamayan yoksul akrabalar (örneğin babası ölmüş torunlar) için hâlâ vâcip olduğunu savunmuştur.',
        evidenceAndMethod:
          '“Vârise vasiyet yoktur” hadisinin, mirasçı olamayan yakın akrabaları ayetin kapsamı dışında bırakmadığı yönündeki tahsis metodunu uygulamıştır.',
        madhhabReflection:
          'Dört mezhep bunu müstehap görürken; modern dönemdeki “vasiyet-i vâcibe” (yetim torunların mirası) düzenlemeleri doğrudan Tâvûs ve İbn Hazm’ın bu içtihadına dayanır.',
        classicalSource: 'Abdürrezzâk, el-Musannef, IX, 64; İbn Hazm, el-Muhallâ, IX, 314',
        linkedMeseleId: 'vasiyet-i-vacibe-torunlarin-mirasi',
      },
      {
        id: 'tbn-tavus-3',
        code: 'TBN-39',
        domain: 'Muamelat',
        title: 'Müzâraa (Yarıcılık) Akdinde Çiftçiyi Korumak İçin Adil Oran Şartı',
        arabicTitle: 'جواز المزارعة بجزء شائع وتحريم اشتراط بقعة معينة من الأرض',
        reception: 'Cumhur Benimsedi',
        ruling:
          'Tarlanın verimli kısmını mal sahibine, kurak kısmını çiftçiye ayırmanın zulüm olduğu için yasaklandığını; toplam mahsulün şâyi bir yüzdesi (1/2, 1/3) üzerinde anlaşmanın ise caiz ve hayırlı olduğunu açıklamıştır.',
        evidenceAndMethod:
          'İbn Abbâs ile birlikte Râfi‘ b. Hadîc hadisinin gerçek sebeb-i vürûdunu tespit ederek tarımsal ortaklık hukukuna açıklık getirmiştir.',
        madhhabReflection:
          'İmâmeyn (Ebû Yûsuf ve Muhammed) ile Hanbelî mezhebi müzâraanın cevazını bu tahlile dayandırır.',
        classicalSource: 'Buhârî, Hars ve’l-Müzâraa, 8; Abdürrezzâk, el-Musannef, VIII, 92',
        linkedSahabeId: 'ibn-abbas',
        linkedMeseleId: 'muzaraa-ve-musakat-ortakligi',
      },
      {
        id: 'tbn-tavus-4',
        code: 'TBN-40',
        domain: 'Muamelat',
        title: 'Hayatta İken Çocuklar Arasında Bağışta (Hibe) Eşitlik Gözetilmesi',
        arabicTitle: 'وجوب التسوية بين الأولاد في العطية والهبة',
        reception: 'Mezhepler Arası Bölünme',
        ruling:
          'Anne-babanın sağlığında çocuklarına mal bağışlarken kız-erkek ayrımı veya kayırmacılık yapmaksızın adalet ve eşitliği gözetmesinin farz olduğunu vurgulamıştır.',
        evidenceAndMethod:
          'Nu‘mân b. Beşîr hadisindeki “Allah’tan korkun ve çocuklarınız arasında adaletli davranın” emrini aile içi fitneyi önleyen bağlayıcı hüküm saymıştır.',
        madhhabReflection:
          'Hanbelî mezhebi ve İmam Muhammed eşitliği vâcip sayarken; Hanefî (Ebû Hanîfe), Mâlikî ve Şâfiî cumhuru bunu kuvvetli müstehap olarak değerlendirmiştir.',
        classicalSource: 'Abdürrezzâk, el-Musannef, IX, 100; İbn Ebî Şeybe, el-Musannef, IV, 521',
        linkedMeseleId: 'hayatta-mal-paylastirma-ve-cocuklar-arasi-esitlik',
      },
    ],
  },
];

export const TABIIN_DEBATES: TabiinDebate[] = [
  {
    id: 'tdebate-mursel-hadis',
    code: 'TİH-01',
    domain: 'Usûl & Metodoloji',
    title: 'Tâbiînin Sahâbîyi Zikretmeden Naklettiği Mürsel Hadisin Hücciyeti',
    arabicTitle: 'حجية الحديث المرسل بين مرسلات سعيد بن المسيب وإبراهيم النخعي',
    context:
      'Kibâr-ı Tâbiîn’in arada hangi sahâbîden duyduğunu anmaksızın doğrudan “Resûlullah buyurdu ki…” şeklinde naklettiği mürsel rivayetlerin tek başına fıkhî hükme delil olup olmayacağı mezheplerin doğuş sürecinde belirleyici olmuştur.',
    sideA: {
      scholars: 'İbrâhim en-Nehaî · Hasan-ı Basrî · Saîd b. el-Müseyyeb (uygulama)',
      regionLabel: 'Kûfe · Basra · Medîne Büyük Tâbiîleri',
      stance:
        'Güvenilir ve sahâbîlerle doğrudan yaşamış büyük tâbiîlerin mürsel rivayetleri, müsned hadis gibi sağlam bir delildir; zira onlar yalnızca âdil sahâbîlerden rivayet ederler.',
      evidence:
        'İbrâhim en-Nehaî’nin “Bir rivayeti kimin adını anmadan İbn Mes‘ûd’a dayandırırsam onu birden fazla güvenilir hocadan işitmişimdir” şeklindeki toplu güven ilkesi.',
      adoptedBy: 'Hanefî ve Mâlikî mezhepleri (ve bir rivayette İmam Ahmed)',
    },
    sideB: {
      scholars: 'İbn Şihâb ez-Zührî · Muhammed b. Sîrîn (isnad hassasiyeti)',
      regionLabel: 'Geç Dönem Medîne ve Basra İsnad Tenkidi',
      stance:
        'Fitne sonrasında sened sorulması zorunlu hâle gelmiştir; kopuk senetli mürsel rivayet ancak başka bir muttasıl rivayet, sahâbe kavli veya ulema icmâı ile desteklenirse hüccet olur.',
      evidence:
        'İbn Sîrîn’in “Bu ilim dindir; dininizi kimden aldığınıza dikkat edin” sözü ile İmam Şâfiî’nin mürseller arasında yalnızca Saîd b. el-Müseyyeb mürsellerini teyitli bulması.',
      adoptedBy: 'Şâfiî mezhebi ve muhaddislerin cumhuru',
    },
    historicalOutcome:
      'Mürsel hadisin kabul şartları Hanefî–Mâlikî fıkıh usûlü ile Şâfiî hadis-usûl yaklaşımını birbirinden ayıran en temel metodolojik kırılmalardan biri olmuştur.',
    source: 'Müslim, Mukaddime, 5; İmam Şâfiî, er-Risâle, s. 461–465',
    linkedMeseleId: 'haber-i-vahid-kiyas-ve-umumul-belva',
  },
  {
    id: 'tdebate-rey-vs-eser',
    code: 'TİH-02',
    domain: 'Usûl & Metodoloji',
    title: 'İlim Merkezlerinin Metodolojik Ayrışması: Kûfe Ehl-i Re’yi vs. Medîne Ehl-i Hadîsi',
    arabicTitle: 'منهجية أهل الرأي بالكوفة مقابل أهل الأثر بالمدينة',
    context:
      'Hicrî I. asrın ikinci yarısında Kûfe’de kozmopolit şehir hayatının doğurduğu yeni vakalar ta‘lîl ve kıyası hızlandırırken, Medîne’de kesintisiz yaşayan sünnet (Amel-i Ehl-i Medîne) rivayet ve eser bağlılığını öne çıkarmıştır.',
    sideA: {
      scholars: 'Alkame b. Kays · İbrâhim en-Nehaî · Hammâd b. Ebî Süleyman',
      regionLabel: 'Kûfe Ehl-i Re’y Ekolü',
      stance:
        'Hükümlerin arkasındaki hukukî illetler tespit edilerek benzer yeni olaylara kıyas ve istihsanla çözüm üretilir; fıkıh yalnızca olmuş değil olması muhtemel meseleleri de kuşatmalıdır.',
      evidence:
        'Abdullah b. Mes‘ûd ve Hz. Ömer’in ta‘lîlci içtihat çizgisi ile Kûfe’deki yoğun ticarî ve sosyal dönüşümün doğurduğu yeni hukukî ihtiyaçlar.',
      adoptedBy: 'İmam Ebû Hanîfe ve Hanefî fıkıh ekolü',
    },
    sideB: {
      scholars: 'Saîd b. el-Müseyyeb · Urve b. ez-Zübeyr · İbn Şihâb ez-Zührî · Âmir eş-Şa‘bî',
      regionLabel: 'Medîne Ehl-i Hadîs Ekolü (ve Kûfe’de Şa‘bî)',
      stance:
        'Öncelik daima nebevî hadis, sahâbe eseri ve Medîne’nin kesintisiz yaşayan uygulamasıdır; varsayımsal (farazî) sorularla re’yi genişletmekten sakınmak gerekir.',
      evidence:
        'Medîne’nin vahyin indiği ve sahâbenin çoğunluğunun yaşadığı merkez oluşu ile Zührî’nin resmî hadis tedvîni.',
      adoptedBy: 'İmam Mâlik, İmam Şâfiî ve İmam Ahmed b. Hanbel',
    },
    historicalOutcome:
      'İmam Muhammed’in İmam Mâlik’ten el-Muvatta’ı okuması ve İmam Şâfiî’nin hem Mâlik’ten hem Muhammed’den ders almasıyla bu iki büyük tâbiûn ekolü klasik dört mezhepte verimli bir senteze ulaşmıştır.',
    source: 'İbn Haldûn, Mukaddime, Fıkıh İlmi; İbn Kayyim, İ‘lâmü’l-Muvakkiîn, I, 62',
    linkedMeseleId: 'istihsan-delilinin-hucciyeti',
  },
  {
    id: 'tdebate-tek-sahit-yemin',
    code: 'TİH-03',
    domain: 'Muamelat',
    title: 'Malî Davalarda Tek Şahit ve Davacının Yeminiyle Hüküm Verilmesi',
    arabicTitle: 'القضاء بالشاهد واليمين بين فقهاء المدينة وفقهاء الكوفة',
    context:
      'Borç, satış ve alacak davalarında davacının yalnızca bir erkek şahit getirmesi hâlinde kendi yeminiyle davasını ispat edip edemeyeceği Medîne ve Kûfe tâbiîlerini ikiye bölmüştür.',
    sideA: {
      scholars: 'Saîd b. el-Müseyyeb · Urve b. ez-Zübeyr · İbn Şihâb ez-Zührî · Kadı Şüreyh (bir rivayette)',
      regionLabel: 'Medîne Fukahâ-i Seb‘a Çizgisi',
      stance:
        'Malî haklarda davacının bir âdil şahidine ilave olarak edeceği yeminle lehine hüküm verilir; bu uygulama Medîne’de sünnetle sabittir.',
      evidence:
        'İbn Abbâs ve Ebû Hüreyre’den gelen “Resûlullah bir şahit ve yeminle hükmetti” (Müslim, Akdiye, 3) sahih hadisi.',
      adoptedBy: 'Mâlikî, Şâfiî ve Hanbelî mezhepleri',
    },
    sideB: {
      scholars: 'İbrâhim en-Nehaî · Âmir eş-Şa‘bî · Atâ b. Ebî Rebâh (bir rivayette)',
      regionLabel: 'Kûfe ve Irak Yargı Geleneği',
      stance:
        'Kur’ân’da açıkça iki erkek veya bir erkek iki kadın şahit şartı konmuştur; davacı yalnızca kendi yeminiyle ikinci şahidin yerini dolduramaz.',
      evidence:
        'Bakara 2/282 ayetinin açık hükmü ile “Delil davacıya, yemin davalıya düşer” küllî yargı kaidesi.',
      adoptedBy: 'Hanefî mezhebi',
    },
    historicalOutcome:
      'İslam yargılama hukukunda (Kazâ) Medîne’nin tek şahit + yemin pratiği ile Kûfe’nin iki şahit standardı kalıcı bir usûl farkı oluşturmuştur.',
    source: 'Mâlik, el-Muvatta’, Akdiye, 4–6; İbn Ebî Şeybe, el-Musannef, IV, 405',
  },
  {
    id: 'tdebate-zekat-kiymet',
    code: 'TİH-04',
    domain: 'İbadet',
    title: 'Zekât ve Fıtır Sadakasında Nakit Kıymet Ödemesi',
    arabicTitle: 'إخراج القيمة في الزكاة وصدقة الفطر بين الحسن والنخعي وفقهاء الحجاز',
    context:
      'Gıda maddeleri veya hayvan cinsinden belirlenmiş zekât ve fitre yükümlülüklerinin nakit para (dirhem/dinar) olarak ödenip ödenemeyeceği Irak ve Hicaz tâbiîleri arasında tartışılmıştır.',
    sideA: {
      scholars: 'İbrâhim en-Nehaî · Hasan-ı Basrî · Ömer b. Abdülazîz',
      regionLabel: 'Kûfe · Basra · Şam (Emevî Maliye Tatbikatı)',
      stance:
        'Fakirin ihtiyacını karşılamak esastır; buğday, arpa veya hurma yerine bunların piyasa değerindeki nakit parayı vermek caiz, hatta fakir için daha yararlıdır.',
      evidence:
        'Muâz b. Cebel’in Yemen’de hububat yerine elbise alması uygulaması ve Ömer b. Abdülazîz’in fitrede nakit alınmasına dair resmî talimatı.',
      adoptedBy: 'Hanefî mezhebi (ve ihtiyaç hâlinde İbn Teymiyye)',
    },
    sideB: {
      scholars: 'Saîd b. el-Müseyyeb · Urve b. ez-Zübeyr · Atâ b. Ebî Rebâh · Tâvûs',
      regionLabel: 'Medîne ve Mekke Ekolü',
      stance:
        'Zekât ve fitre birer taabbüdî ibadettir; hadiste zikredilen gıda ve mal cinslerinden aynen (bir sâ‘ hurma, arpa vb.) çıkarılması gerekir.',
      evidence:
        'İbn Ömer’in “Resûlullah fıtır sadakasını bir sâ‘ hurma veya bir sâ‘ arpa olarak farz kıldı” hadisinin zahirine bağlılık.',
      adoptedBy: 'Mâlikî, Şâfiî ve Hanbelî mezhepleri',
    },
    historicalOutcome:
      'İbadetlerde lafza bağlılık (taabbüdîlik) ile maslahata bağlılık (ta‘lîl) ayrımının en bilinen pratik uygulaması olarak günümüze ulaşmıştır.',
    source: 'İbn Ebî Şeybe, el-Musannef, II, 398; Ebû Ubeyd, el-Emvâl, s. 446',
    linkedMeseleId: 'zekatin-kiymet-olarak-odenmesi',
  },
  {
    id: 'tdebate-sufa-komsu',
    code: 'TİH-05',
    domain: 'Muamelat',
    title: 'Şuf‘a (Önalım) Hakkının Bitişik Komşuyu Kapsayıp Kapsamaması',
    arabicTitle: 'ثبوت الشفعة للجار الملاصق أم قصرها على الشريك في العقار',
    context:
      'Bir gayrimenkul satıldığında şuf‘a (öncelikli satın alma) hakkının yalnızca o mülkte hisseli ortağa mı yoksa duvar komşusuna da mı tanınacağı Kûfe ve Medîne tâbiîlerini ayırmıştır.',
    sideA: {
      scholars: 'Kadı Şüreyh · İbrâhim en-Nehaî · Hasan-ı Basrî (bir rivayette)',
      regionLabel: 'Kûfe ve Irak Fıkıh Çizgisi',
      stance:
        'Şuf‘a sırasıyla ortak mülkiyet hissedarına, yol/su gibi hak ortaklarına ve ardından bitişik komşuya (câr-ı mülâsık) tanınır.',
      evidence:
        '“Komşu yakınlığı sebebiyle şuf‘aya daha hak sahibidir” hadisi ve komşuluk zararını önleme ilkesi.',
      adoptedBy: 'Hanefî mezhebi (ve Mecelle, md. 1008)',
    },
    sideB: {
      scholars: 'Saîd b. el-Müseyyeb · Urve b. ez-Zübeyr · İbn Şihâb ez-Zührî · Atâ b. Ebî Rebâh',
      regionLabel: 'Medîne ve Mekke Fukahâsı',
      stance:
        'Şuf‘a yalnızca henüz taksim edilmemiş ortak mülkiyetteki hissedara mahsustur; sınırlar ayrılıp yollar belirlendikten sonra komşunun şuf‘a hakkı yoktur.',
      evidence:
        'Câbir b. Abdullah’ın “Sınırlar çizilip yollar ayrıldığında artık şuf‘a yoktur” (Buhârî, Şuf‘a, 1) sahih hadisi.',
      adoptedBy: 'Mâlikî, Şâfiî ve Hanbelî mezhepleri',
    },
    historicalOutcome:
      'Mülkiyet serbestisini koruyan Hicaz çizgisi ile komşuluk huzurunu önceleyen Kûfe çizgisi klasik gayrimenkul hukukunun iki ana doktrinini oluşturmuştur.',
    source: 'Mâlik, el-Muvatta’, Şuf‘a, 1–4; İbn Ebî Şeybe, el-Musannef, IV, 460–463',
    linkedMeseleId: 'sufa-hakki-ve-komsuluk',
  },
  {
    id: 'tdebate-nikah-veli-tabiin',
    code: 'TİH-06',
    domain: 'Aile Hukuku',
    title: 'Reşit Kadının Velîsiz Nikâh Akdi Yapabilmesi Meselesi',
    arabicTitle: 'تزويج المرأة البالغة نفسها بغير ولي بين النخعي وفقهاء الحجاز',
    context:
      'Sahâbe devrinden intikal eden velî şartı tartışması, tâbiûn döneminde Kûfe’de hukukî ehliyet ve kefaet (denklik) sistemiyle, Hicaz’da ise velâyet şartıyla olgunlaşmıştır.',
    sideA: {
      scholars: 'İbrâhim en-Nehaî · Âmir eş-Şa‘bî (bir rivayette) · İbn Sîrîn (dul kadın hakkında)',
      regionLabel: 'Kûfe ve Basra Çizgisi',
      stance:
        'Akil-bâliğ kadın şahitler huzurunda kendi evlilik akdini yapabilir; denk olmayan bir evlilikte velînin itiraz ve mahkemeden fesih isteme hakkı vardır.',
      evidence:
        'Bakara 2/232 ayetinin lafzı ve kadının kendi malvarlığında tam sözleşme ehliyetine sahip oluşu.',
      adoptedBy: 'Hanefî mezhebi (Ebû Hanîfe ve Ebû Yûsuf)',
    },
    sideB: {
      scholars: 'Saîd b. el-Müseyyeb · Urve b. ez-Zübeyr · Atâ b. Ebî Rebâh · Hasan-ı Basrî · İbn Şihâb ez-Zührî',
      regionLabel: 'Medîne · Mekke · Basra Cumhuru',
      stance:
        'Velînin izni ve akdi olmaksızın yapılan nikâh bâtıldır; velînin yokluğunda yetki devlet hâkimine (sultan) geçer.',
      evidence:
        '“Velîsiz nikâh olmaz” hadisi ile Hz. Ömer ve Hz. Ali’nin velîsiz kıyılan nikâhları geçersiz sayması.',
      adoptedBy: 'Mâlikî, Şâfiî ve Hanbelî mezhepleri',
    },
    historicalOutcome:
      'Tâbiûn devrinde kesinleşen bu ayrım, doğrudan Hanefîler ile diğer üç mezhep arasındaki en meşhur nikâh hükmü farkına dönüşmüştür.',
    source: 'Abdürrezzâk, el-Musannef, VI, 195–201; İbn Ebî Şeybe, el-Musannef, III, 455–459',
    linkedMeseleId: 'nikahta-velinin-izni',
  },
  {
    id: 'tdebate-kuru-tabiin',
    code: 'TİH-07',
    domain: 'Aile Hukuku',
    title: 'Boşanma İddetinde Üç Hayız mı, Üç Temizlik (Tuhr) Dönemi mi?',
    arabicTitle: 'تفسير القروء بين فقهاء الكوفة والبصرة وفقهاء المدينة',
    context:
      'Bakara 2/228 ayetindeki “üç kurû’” lafzının yorumunda Kûfe ve Basra tâbiîleri İbn Mes‘ûd ve Hz. Ali çizgisini, Medîne’nin Yedi Fakihi ise Zeyd b. Sâbit ve Hz. Âişe çizgisini sistemleştirmiştir.',
    sideA: {
      scholars: 'Alkame b. Kays · İbrâhim en-Nehaî · Hasan-ı Basrî · Atâ b. Ebî Rebâh',
      regionLabel: 'Kûfe · Basra · Mekke',
      stance:
        'Kurû’ hayız dönemidir; boşanan kadın üçüncü hayzından tamamen temizlenip gusletmedikçe iddeti bitmez.',
      evidence:
        'Hz. Ömer, Hz. Ali ve İbn Mes‘ûd’un ittifakı ile rahmin beraatinin hayızla anlaşılması.',
      adoptedBy: 'Hanefî ve Hanbelî mezhepleri',
    },
    sideB: {
      scholars: 'Saîd b. el-Müseyyeb · Urve b. ez-Zübeyr · İbn Şihâb ez-Zührî · Kâsım b. Muhammed',
      regionLabel: 'Medîne Fukahâ-i Seb‘a',
      stance:
        'Kurû’ temizlik (tuhr) dönemidir; temizlik içinde boşanan kadının üçüncü hayza girmesiyle iddeti tamamlanır.',
      evidence:
        'Zeyd b. Sâbit, Hz. Âişe ve İbn Ömer’in Medîne tatbikatı ile Arapça gramer uyumu.',
      adoptedBy: 'Mâlikî ve Şâfiî mezhepleri',
    },
    historicalOutcome:
      'Tâbiûn döneminde coğrafî ilim merkezleri arasındaki en net şer‘î istinbat haritasını çizmiştir.',
    source: 'Mâlik, el-Muvatta’, Talâk, 58; İbn Ebî Şeybe, el-Musannef, IV, 152–155',
    linkedMeseleId: 'iddet-icinde-kur-kavrami',
  },
  {
    id: 'tdebate-mefkud-tabiin',
    code: 'TİH-08',
    domain: 'Aile Hukuku',
    title: 'Kaybolan Kocanın (Mefkûd) Eşinin Bekleme Süresi',
    arabicTitle: 'تحديد مدة انتظار امرأة المفقود بأربع سنين أم استصحاب حياته',
    context:
      'Savaşlarda ve uzak seferlerde kaybolan kocaların eşlerinin ne zaman yeniden evlenebileceği tâbiûn döneminde Medîne’nin maslahat çizgisi ile Kûfe’nin istishâb çizgisi arasında derin bir ihtilaf doğurmuştur.',
    sideA: {
      scholars: 'Saîd b. el-Müseyyeb · Urve b. ez-Zübeyr · Atâ b. Ebî Rebâh · Hasan-ı Basrî',
      regionLabel: 'Medîne · Mekke · Basra',
      stance:
        'Kayıp koca için dört yıl araştırma ve bekleme süresi uygulanır; haber alınamazsa kadın 4 ay 10 gün vefat iddeti bekleyip evlenebilir.',
      evidence:
        'Hz. Ömer ve Hz. Osman’ın uygulaması ile kadının ömür boyu mağduriyetini önleme zarureti.',
      adoptedBy: 'Mâlikî ve Hanbelî mezhepleri (ve İmam Şâfiî’nin kadîm kavli)',
    },
    sideB: {
      scholars: 'İbrâhim en-Nehaî · Âmir eş-Şa‘bî · Kadı Şüreyh',
      regionLabel: 'Kûfe Ekolü',
      stance:
        'Ölümü kesinleşmeyen kişinin hayatı asıl kabul edilir (istishâb); hâkim dört yıl geçti diye nikâhı sona erdiremez, akranlarının vefatına kadar beklenir.',
      evidence:
        'Hz. Ali ve İbn Mes‘ûd’un “kesin evlilik bağı şüpheyle bozulmaz” prensibi.',
      adoptedBy: 'Hanefî mezhebi (klasik kavil) ve Şâfiî mezhebinin cedîd görüşü',
    },
    historicalOutcome:
      'Modern İslam aile hukuku kodifikasyonlarında Hz. Ömer ve Saîd b. el-Müseyyeb’in dört yıllık çözümü esas alınmıştır.',
    source: 'Mâlik, el-Muvatta’, Talâk, 52; İbn Ebî Şeybe, el-Musannef, IV, 185–187',
    linkedMeseleId: 'kocanin-kaybolmasi-mefkud-ve-iddet',
  },
  {
    id: 'tdebate-uc-talak-tabiin',
    code: 'TİH-09',
    domain: 'Aile Hukuku',
    title: 'Tek Mecliste Üç Talâk: Kesin Ayrılık mı, Tek Ric‘î Boşama mı?',
    arabicTitle: 'إيقاع الثلاث بلفظ واحد بين جمهور التابعين وطاووس بن كيسان',
    context:
      'Hz. Ömer’in idarî disiplin kararıyla tek lafızda üç talâkı üç saymasının ardından, tâbiûn fakihleri bu uygulamanın bağlayıcılığı ile ilk dönem sünneti arasındaki ilişkiyi tartışmıştır.',
    sideA: {
      scholars: 'Saîd b. el-Müseyyeb · İbrâhim en-Nehaî · Hasan-ı Basrî · Atâ b. Ebî Rebâh · Şa‘bî',
      regionLabel: 'Medîne · Kûfe · Basra · Mekke Cumhuru',
      stance:
        'Bir kimse tek sözde eşini üç defa boşarsa üç talâk da vaki olur ve yeni bir evlilik gerçekleşmedikçe geri dönüş yolu kapanır.',
      evidence:
        'Hz. Ömer’in sahâbe huzurunda ilan ettiği ve uyguladığı kararın toplumda istikrar bulması.',
      adoptedBy: 'Dört Sünnî mezhebin tamamı (Hanefî, Mâlikî, Şâfiî, Hanbelî)',
    },
    sideB: {
      scholars: 'Tâvûs b. Keysân · İkrime (bir rivayette) · Muhammed b. İshâk',
      regionLabel: 'Yemen ve İbn Abbâs Halkasından Bir Çizgi',
      stance:
        'Tek lafızla veya tek mecliste verilen üç talâk yalnızca tek ric‘î boşama doğurur; evlilik birliği bir öfke anında tamamen yıkılamaz.',
      evidence:
        'Tâvûs’un İbn Abbâs’tan naklettiği “Resûlullah ve Ebû Bekir döneminde tek lafızda üç talâk bir sayılırdı” sahih hadisi.',
      adoptedBy: 'İbn Teymiyye, İbn Kayyim ve çağdaş dönem aile hukuku kanunlarının çoğunluğu',
    },
    historicalOutcome:
      'Tâvûs’un muhafaza ettiği rivayet asırlar sonra yeniden ilmî gündeme gelerek modern İslam aile hukuku reformlarına zemin hazırlamıştır.',
    source: 'Müslim, Talâk, 15; Abdürrezzâk, el-Musannef, VI, 392–396',
    linkedMeseleId: 'uc-talakin-tek-lafizla-verilmesi',
  },
  {
    id: 'tdebate-vitir-tabiin',
    code: 'TİH-10',
    domain: 'İbadet',
    title: 'Vitir Namazının Hükmü ve Kılınış Biçimi: Vâcip ve Bitişik mi, Sünnet ve Fasılalı mı?',
    arabicTitle: 'حكم الوتر وصفته بين إبراهيم النخعي وفقهاء الحجاز',
    context:
      'Vitir namazının farz/vâcip düzeyinde bağlayıcı olup olmadığı ve iki rekâtta selam verilip verilmeyeceği Kûfe ve Hicaz tâbiîleri arasında iki ayrı ibadet üslubu oluşturmuştur.',
    sideA: {
      scholars: 'Alkame b. Kays · İbrâhim en-Nehaî · Hasan-ı Basrî (vâciplik vurgusuyla)',
      regionLabel: 'Kûfe ve Basra Çizgisi',
      stance:
        'Vitir namazı terk edilmesi caiz olmayan kuvvetli bir yükümlülüktür (vâcip) ve arada selam verilmeksizin akşam namazı gibi üç rekât bitişik kılınır.',
      evidence:
        'İbn Mes‘ûd’un Kûfe’deki üç rekât bitişik uygulaması ve “Vitri kılmayan bizden değildir” uyarısı.',
      adoptedBy: 'Hanefî mezhebi (İmam Ebû Hanîfe: vâcip ve üç rekât bitişik)',
    },
    sideB: {
      scholars: 'Saîd b. el-Müseyyeb · Urve b. ez-Zübeyr · Atâ b. Ebî Rebâh · İbn Şihâb ez-Zührî',
      regionLabel: 'Medîne ve Mekke Ekolü',
      stance:
        'Vitir namazı kuvvetli bir sünnettir; iki rekât kılıp selam verdikten sonra tek bir rekâtla tamamlanması (fasl) daha faziletlidir.',
      evidence:
        'Hz. Âişe ve İbn Ömer’in ikişer rekât selam vererek sonunda tek rekâtla vitir kıldıklarına dair rivayetler.',
      adoptedBy: 'Mâlikî, Şâfiî ve Hanbelî mezhepleri (ve İmâmeyn hükmün sünnet oluşunda)',
    },
    historicalOutcome:
      'Kûfe’nin üç rekât bitişik vitri ile Hicaz’ın iki+bir fasılalı vitri, İslam dünyasının en yaygın amelî çeşitliliklerinden biri olarak yaşamaktadır.',
    source: 'Mâlik, el-Muvatta’, Salâtü’l-Leyl, 11–18; İbn Ebî Şeybe, el-Musannef, II, 88–94',
    linkedMeseleId: 'vitir-namazinin-hukmu',
  },
  {
    id: 'tdebate-muzaraa-tabiin',
    code: 'TİH-11',
    domain: 'Muamelat',
    title: 'Tarlayı Ürün Payı Karşılığı İşletmeye Verme (Müzâraa) Akdi',
    arabicTitle: 'حكم المزارعة والمخابرة بين طاووس والنخعي وسعيد بن المسيب',
    context:
      'Toprak sahibinin arazisini mahsulün yarısı veya üçte biri karşılığında çiftçiye vermesinin sahih olup olmadığı, Râfi‘ b. Hadîc rivayetinin yorumu ekseninde tâbiûn fakihlerince tartışılmıştır.',
    sideA: {
      scholars: 'Tâvûs b. Keysân · İbrâhim en-Nehaî (bir rivayette) · Kadı Şüreyh · İbn Şihâb ez-Zührî',
      regionLabel: 'Yemen · Mekke · Medîne',
      stance:
        'Toplam mahsulün belirli bir yüzdesi üzerinde anlaşmak şartıyla müzâraa caizdir; yasaklanan şey yalnızca tarlanın belirli bir köşesinin ürününü şart koşmaktı.',
      evidence:
        'Hz. Peygamber’in Hayber arazisinde uyguladığı yarıcılık akdi ve Tâvûs’un İbn Abbâs’tan aktardığı sebeb-i vürûd açıklaması.',
      adoptedBy: 'Hanbelî mezhebi ve Hanefî İmâmeyn (Ebû Yûsuf ve Muhammed)',
    },
    sideB: {
      scholars: 'Saîd b. el-Müseyyeb · Hasan-ı Basrî (bazı rivayetlerde) · Mücâhid',
      regionLabel: 'İhtiyatlı Hicaz ve Basra Çizgisi',
      stance:
        'Gelecekte çıkacak ürün miktarı belirsiz olduğundan arazinin ürün payı karşılığında kiralanması garar barındırır; toprak ancak bilinen nakit bedelle kiralanmalıdır.',
      evidence:
        'Râfi‘ b. Hadîc’in “Altın ve gümüşle kiralamada sakınca yoktur” rivayetinin zahirî hükmü.',
      adoptedBy: 'İmam Ebû Hanîfe (kıyas gereği) ve İmam Şâfiî (müstakil müzâraa akdinde)',
    },
    historicalOutcome:
      'Tarımsal üretimdeki yaygın ihtiyaç (teamül ve istihsan) sebebiyle İmâmeyn, Hanbelî ve Tâvûs çizgisi İslam iktisat tarihinde baskın uygulama olmuştur.',
    source: 'Buhârî, Hars ve’l-Müzâraa, 8–19; Abdürrezzâk, el-Musannef, VIII, 88–96',
    linkedMeseleId: 'muzaraa-ve-musakat-ortakligi',
  },
  {
    id: 'tdebate-bey-bil-ine',
    code: 'TİH-12',
    domain: 'Muamelat',
    title: 'Hileli Finansman (Bey‘u’l-Îne) ve Akitlerde Maksat-Şekil Dengesi',
    arabicTitle: 'بيع العينة بين سد الذرائع عند فقهاء التابعين وصحة ظاهر العقد',
    context:
      'Bir malı vadeli olarak yüksek fiyata satıp aynı malı hemen daha düşük fiyata peşin geri alarak dolaylı faizli nakit sağlama (îne satışı) işlemine karşı tâbiûn fakihlerinin tutumu şekillenmiştir.',
    sideA: {
      scholars: 'Saîd b. el-Müseyyeb · İbrâhim en-Nehaî · Hasan-ı Basrî · Atâ b. Ebî Rebâh',
      regionLabel: 'Medîne · Kûfe · Basra · Mekke Cumhuru',
      stance:
        'Îne satışı, sureten iki ayrı satış gibi görünse de gerçekte faizli borçlanmaya kurulan bir hile (sedd-i zerâi‘) olduğu için haram ve bâtıldır.',
      evidence:
        'Hz. Âişe’nin Zeyd b. Erkam’ın cariyesine “Zeyd’e söyle, tövbe etmezse cihadını boşa çıkardı!” uyarısı ve akitlerde hakiki maksadın esas alınması.',
      adoptedBy: 'Hanefî, Mâlikî ve Hanbelî mezhepleri',
    },
    sideB: {
      scholars: 'İbn Şihâb ez-Zührî (şeklî şartlar tam ise yargı geçerliliği vurgusu)',
      regionLabel: 'Kazâî Zâhir Yaklaşımı',
      stance:
        'İki satış akdi birbirine bağlanmadan ve şart koşulmadan müstakil olarak tamamlanmışsa, kalplerdeki gizli niyet yargı yoluyla ispatlanamadığından akit kazâen geçerli sayılır.',
      evidence:
        'Hâkimin ancak dışa yansıyan beyan ve rükünlerle hükmedebileceği (zâhire göre kazâ) ilkesi.',
      adoptedBy: 'İmam Şâfiî (diyâneten mekruh/sakıncalı, kazâen sahih)',
    },
    historicalOutcome:
      'Modern İslam finans hukukunda da “şeklî uygunluk” ile “iktisadî öz/makâsıd” tartışmalarının temel tarihî referansı olmaya devam etmektedir.',
    source: 'Abdürrezzâk, el-Musannef, VIII, 184; İbn Ebî Şeybe, el-Musannef, IV, 319',
    linkedMeseleId: 'katilim-bankaciligi-murabaha-ve-teverruk',
  },
];

export const FUKAHA_SEBA: FukahaSebaEntry[] = [
  {
    order: 1,
    name: 'Saîd b. el-Müseyyeb',
    arabicName: 'سعيد بن المسيّب',
    deathHijri: '94',
    deathMiladi: '713',
    primaryTeachers: 'Hz. Ömer, Hz. Osman, Hz. Ali, Zeyd b. Sâbit, Ebû Hüreyre',
    distinctiveRole: 'Fukahâ-i Seb‘a’nın reisi ve Hz. Ömer kazâî kararlarının baş râvisi.',
    linkedTabiinId: 'said-bin-museyyeb',
  },
  {
    order: 2,
    name: 'Urve b. ez-Zübeyr',
    arabicName: 'عروة بن الزبير',
    deathHijri: '94',
    deathMiladi: '713',
    primaryTeachers: 'Hz. Âişe (teyzesi), Hz. Ali, Zeyd b. Sâbit, İbn Ömer',
    distinctiveRole: 'Hz. Âişe fıkhının, aile hukuku rivayetlerinin ve ilk siyer tedvîninin öncüsü.',
    linkedTabiinId: 'urve-bin-zubeyr',
  },
  {
    order: 3,
    name: 'Kâsım b. Muhammed b. Ebî Bekir',
    arabicName: 'القاسم بن محمد بن أبي بكر',
    deathHijri: '107',
    deathMiladi: '725',
    primaryTeachers: 'Hz. Âişe (halası), İbn Abbâs, İbn Ömer, Ebû Hüreyre',
    distinctiveRole: 'Hz. Ebû Bekir’in torunu; halası Hz. Âişe’nin terbiyesinde yetişen ve takvasıyla tanınan Medîne müftüsü.',
  },
  {
    order: 4,
    name: 'Hârice b. Zeyd b. Sâbit',
    arabicName: 'خارجة بن زيد بن ثابت',
    deathHijri: '99',
    deathMiladi: '718',
    primaryTeachers: 'Zeyd b. Sâbit (babası), Üsâme b. Zeyd',
    distinctiveRole: 'Babasının ferâiz (miras) ve vesika/sözleşme yazımındaki ilmî mirasının Medîne’deki baş temsilcisi.',
  },
  {
    order: 5,
    name: 'Ebû Bekir b. Abdurrahman el-Mahzûmî',
    arabicName: 'أبو بكر بن عبد الرحمن',
    deathHijri: '94',
    deathMiladi: '713',
    primaryTeachers: 'Hz. Âişe, Ümmü Seleme, Ebû Hüreyre',
    distinctiveRole: 'İbadet ve zühdü sebebiyle “Kureyş’in Râhibi” anılan, özellikle hac ve oruç fetvalarıyla meşhur fakih.',
  },
  {
    order: 6,
    name: 'Süleyman b. Yesâr',
    arabicName: 'سليمان بن يسار',
    deathHijri: '107',
    deathMiladi: '725',
    primaryTeachers: 'Hz. Meymûne, Hz. Âişe, İbn Abbâs, Zeyd b. Sâbit, Ebû Hüreyre',
    distinctiveRole: 'Medîne’nin büyük mevâlî fakihi; Saîd b. el-Müseyyeb’in dahi bazı soruları kendisine havale ettiği derin müctehid.',
  },
  {
    order: 7,
    name: 'Ubeydullah b. Abdullah b. Utbe',
    arabicName: 'عبيد الله بن عبد الله بن عتبة',
    deathHijri: '98',
    deathMiladi: '716',
    primaryTeachers: 'İbn Abbâs, Hz. Âişe, Ebû Hüreyre, İbn Ömer',
    distinctiveRole: 'Ömer b. Abdülazîz’in hocası; Zührî’nin “İlim denizi” dediği, edebiyat ve fıkıhta mümtaz Medîne âlimi.',
  },
];

export const TABIIN_CENTER_LINEAGES: TabiinCenterLineage[] = [
  {
    region: 'Medîne',
    arabicRegion: 'مدرسة المدينة المنورة',
    axis: 'Ehl-i Hadîs / Eser',
    sahabeRoots: 'Hz. Ömer, Hz. Osman, Zeyd b. Sâbit, Hz. Âişe, Abdullah b. Ömer',
    keyTabiin: 'Fukahâ-i Seb‘a (Saîd b. el-Müseyyeb, Urve, Kâsım, Hârice, Süleyman…), Sâlim b. Abdullah, İbn Şihâb ez-Zührî, Nâfi‘',
    madhhabHarvest: 'İmam Mâlik b. Enes (el-Muvatta’) ve İmam Şâfiî’nin Hicaz birikimi',
    distinguishingTrait: 'Amel-i Ehl-i Medîne (yaşayan sünnet sürekliliği), hadis tedvîni ve maslahat-sedd-i zerâi‘ dengesi.',
  },
  {
    region: 'Kûfe',
    arabicRegion: 'مدرسة الكوفة (أهل الرأي)',
    axis: 'Ehl-i Re’y / Kıyas',
    sahabeRoots: 'Abdullah b. Mes‘ûd, Hz. Ali b. Ebî Tâlib, Sa‘d b. Ebî Vakkâs',
    keyTabiin: 'Alkame b. Kays, Esved b. Yezîd, Mesrûk, Kadı Şüreyh, İbrâhim en-Nehaî, Âmir eş-Şa‘bî, Hammâd b. Ebî Süleyman',
    madhhabHarvest: 'İmam Ebû Hanîfe, İmam Ebû Yûsuf, İmam Muhammed eş-Şeybânî ve Süfyân es-Sevrî',
    distinguishingTrait: 'Ta‘lîl (hükümlerin illetini tespit), sistematik kıyas, istihsan ve farazî meselelerle hukuk kuramı inşası.',
  },
  {
    region: 'Mekke',
    arabicRegion: 'مدرسة مكة المكرمة',
    axis: 'Denge / Cem Ekolü',
    sahabeRoots: 'Abdullah b. Abbâs, Hz. Âişe (hac mevsimleri), İbn Zübeyr',
    keyTabiin: 'Atâ b. Ebî Rebâh, Mücâhid b. Cebr, İkrime, Amr b. Dînâr, İbn Cüreyc',
    madhhabHarvest: 'Süfyân b. Uyeyne, Müslim b. Hâlid ez-Zencî → İmam Şâfiî’nin ilk fıkıh eğitimi',
    distinguishingTrait: 'Kur’ân tefsiri ile fıkhı birleştiren istinbat, menâsik-i hac uzmanlığı ve kolaylaştırıcı ruhsat dengesi.',
  },
  {
    region: 'Basra',
    arabicRegion: 'مدرسة البصرة',
    axis: 'Denge / Cem Ekolü',
    sahabeRoots: 'Enes b. Mâlik, Ebû Mûsâ el-Eş‘arî, İmrân b. Husayn, İbn Abbâs (valilik dönemi)',
    keyTabiin: 'Hasan-ı Basrî, Muhammed b. Sîrîn, Katâde b. Diâme, Câbir b. Zeyd, Eyyûb es-Sahtiyânî',
    madhhabHarvest: 'Sünnî hadis tenkidi (cerh-ta‘dîl) disiplini, zühd-fıkıh birliği ve Hanefî–Hanbelî kaynaklarına geniş katkı',
    distinguishingTrait: 'Sened tenkidinin doğuşu (“İsnad dindendir” — İbn Sîrîn) ve ahlâkî maksadı gözeten yargı-fetva kültürü.',
  },
  {
    region: 'Yemen / Şam',
    arabicRegion: 'مدرسة اليمن والشام',
    axis: 'Denge / Cem Ekolü',
    sahabeRoots: 'Muâz b. Cebel, Ebü’d-Derdâ, Ubâde b. Sâmit, Ebû Ubeyde b. Cerrâh',
    keyTabiin: 'Tâvûs b. Keysân, Vehb b. Münebbih, Mekhûl eş-Şâmî, Recâ b. Hayve, Ömer b. Abdülazîz',
    madhhabHarvest: 'İmam Evzâî (Şam mezhebi) ve Abdürrezzâk es-San‘ânî (Yemen — el-Musannef)',
    distinguishingTrait: 'Kamu maliyesi, devletler hukuku (siyer), müstakil içtihat cesareti ve ilk büyük fıkıh-hadis musanneflerinin derlenmesi.',
  },
];

export const TABIIN_USUL_MATRIX: TabiinUsulRow[] = [
  {
    madhhab: 'hanefi',
    madhhabLabel: 'Hanefî Mezhebi',
    kavlTabiiStance:
      'Sahâbe devrinde fetva makamı kazanmış büyük tâbiîlerin (Kadı Şüreyh, İbrâhim en-Nehaî, Saîd b. el-Müseyyeb gibi) kavillerini tercih sebebi ve destekleyici kaynak görür; ancak bağımsız bağlayıcı delil saymaz (“Onlar da ricâldir, biz de ricâliz” — Ebû Hanîfe).',
    murselHadithStance:
      'İlk üç neslin (sahâbe, tâbiûn, tebe-i tâbiîn) güvenilir âlimlerinin mürsel rivayetlerini mutlak olarak hüccet kabul eder.',
    keyReason:
      'Tâbiîlerin sahâbîlerle iç içe yaşaması mürsellerine yüksek güven verir; fakat müctehid tâbiînin kendi re’yi başka bir müctehidi bağlamaz.',
  },
  {
    madhhab: 'maliki',
    madhhabLabel: 'Mâlikî Mezhebi',
    kavlTabiiStance:
      'Medîne’nin Yedi Fakihi (Fukahâ-i Seb‘a) gibi âlimlerin ittifak ettiği görüşleri “Amel-i Ehl-i Medîne”nin taşıyıcısı olarak çok yüksek bir otoriteyle benimser; münferid tâbiî re’yi ise bağlayıcı değildir.',
    murselHadithStance:
      'Güvenilir tâbiîlerin (özellikle Saîd b. el-Müseyyeb ve Zührî’nin) mürsellerini kuvvetli şer‘î delil kabul eder.',
    keyReason:
      'Medîne tâbiîlerinin ortak tatbikatı, şahsî bir re’y değil doğrudan nebevî sünnetin nesilden nesile kesintisiz aktarımı sayılır.',
  },
  {
    madhhab: 'safii',
    madhhabLabel: 'Şâfiî Mezhebi',
    kavlTabiiStance:
      'Tâbiî kavli tek başına bağlayıcı şer‘î delil değildir; ancak aynı meselede sahâbe uygulamasını naklediyor veya icmâa delâlet ediyorsa istidlâlde kıymet taşır.',
    murselHadithStance:
      'Kibâr-ı Tâbiîn’in mürselini ancak başka bir muttasıl senet, başka bir mürsel, sahâbe kavli veya ilim ehlinin çoğunluğunun görüşüyle desteklenirse (bilhassa Saîd b. el-Müseyyeb mürsellerinde) kabul eder.',
    keyReason:
      'Hadisin sıhhatinde raviler zincirinin (isnad) kesintisiz bilinmesi ve ictihadda doğrudan Kur’ân–Sünnet–İcmâ–Kıyas hiyerarşisi esastır.',
  },
  {
    madhhab: 'hanbeli',
    madhhabLabel: 'Hanbelî Mezhebi',
    kavlTabiiStance:
      'Sahâbe kavli bulunmadığında büyük tâbiîlerin görüşlerine (Saîd, Atâ, Hasan, Şa‘bî, Nehaî) büyük hürmetle başvurur; ancak ihtilaf varsa tercih yapar, bağlayıcı nass mesabesinde görmez.',
    murselHadithStance:
      'Mürsel rivayeti müsned hadisten sonra tutar; fakat zayıf kıyasa ve şahsî re’ye tercih ederek amel edilebilir delil sayar.',
    keyReason:
      'Sünnete en yakın ikinci kuşağın (Tâbiûn) eser birikimi, sonraki devirlerin soyut re’yinden daha emniyetlidir.',
  },
];
