import type { AlimDistinctOpinion } from '../types/fiqh';

export const IBN_HAZM_EK_GORUSLER: AlimDistinctOpinion[] = [
  {
    id: 'ih-kasten-namaz-kazasi',
    code: 'IH-06',
    domain: 'İbadet',
    title: 'Kasten Vaktinde Kılınmayan Namazın Kazasının Bulunmaması',
    arabicTitle: 'عدم مشروعية قضاء الصلاة المتروكة عمداً بعد خروج وقتها',
    majorityPosition:
      'Dört mezhep ittifakla, mazeretsiz ve kasten terk edilen farz namazların zimmette borç olarak kaldığını ve sonradan kaza edilmesinin vacip olduğunu kabul eder.',
    scholarPosition:
      'Bir farz namazı özürsüz olarak kasten vaktinden çıkaran kimse büyük günah işlemiş olur; ancak vakti çıktıktan sonra o namazı kaza etmesi meşru ve geçerli değildir. Yapabileceği şey yalnızca samimi tövbe, istiğfar ve bol nafile ibadettir.',
    evidenceAndMethod:
      'Namazın belirli vakitlerle sınırlandırıldığını (Nisâ 4/103) ve hadiste kazanın yalnızca "uyuyan ve unutan" kimseler için emredildiğini belirtir; kasten terk edeni unutana kıyaslamayı Zâhirî usûl gereği bâtıl sayar.',
    source: 'İbn Hazm, el-Muhallâ bi’l-Âsâr, II, 235–244 (Mes’ele: 279).',
  },
  {
    id: 'ih-abdestsiz-mushaf',
    code: 'IH-07',
    domain: 'İbadet',
    title: 'Abdestsiz ve Cünüp Kimsenin Mushaf’a Dokunabilmesi',
    arabicTitle: 'جواز مس المصحف وقراءة القرآن للمحدث والجنب',
    majorityPosition:
      'Dört mezhebin tamamı, "Ona ancak tertemiz olanlar dokunabilir" (Vâkıa 56/79) ayetine ve Amr b. Hazm hadisine dayanarak abdestsiz kimsenin Mushaf’a doğrudan dokunmasını caiz görmez.',
    scholarPosition:
      'Abdestsiz, cünüp veya hayızlı kimsenin Mushaf’a dokunması ve Kur’an okuması caizdir; ibadet dışı hâllerde Kur’an’la temas için abdest şartı yoktur.',
    evidenceAndMethod:
      'Vâkıa 56/79 ayetindeki "temiz olanlar" ifadesinin Levh-i Mahfûz’daki kitaba dokunan melekler hakkında bir haber olduğunu, yasak (nehiy) bildirmediğini; Amr b. Hazm mektubunun ise senet yönünden mürsel olup bağlayıcı olmadığını savunur.',
    source: 'İbn Hazm, el-Muhallâ bi’l-Âsâr, I, 77–84 (Mes’ele: 116).',
  },
  {
    id: 'ih-cuma-iki-kisi',
    code: 'IH-08',
    domain: 'İbadet',
    title: 'Cuma Namazının Şehir Şartı Olmadan İki Kişiyle de Kılınabilmesi',
    arabicTitle: 'انعقاد الجمعة باثنين وعدم اشتراط المصر',
    majorityPosition:
      'Hanefîler şehir (mısr) şartı ve imam dışında en az 3 kişi, Mâlikîler 12 kişi, Şâfiî ve Hanbelîler ise 40 mukîm erkek şartını arar.',
    scholarPosition:
      'Cuma namazı için büyük yerleşim yeri veya belirli bir kalabalık şartı yoktur; bir imam ve bir cemaat olmak üzere iki kişi bir araya geldiğinde köyde, mezrada veya şehirde Cuma namazı kılınabilir.',
    evidenceAndMethod:
      'Buhârî ve Müslim’de geçen "İki kişi ve daha fazlası cemaattir" genel nassını esas alır; 3, 12 veya 40 kişi gibi sayı sınırlamalarının sahih ve merfû bir delile dayanmadığını belirtir.',
    source: 'İbn Hazm, el-Muhallâ bi’l-Âsâr, V, 44–56 (Mes’ele: 557).',
  },
  {
    id: 'ih-zekat-sekiz-sinif-mal',
    code: 'IH-09',
    domain: 'İbadet',
    title: 'Zekât Yükümlülüğünün Yalnızca Nassla Belirtilen Sekiz Mal Türüne Hasredilmesi',
    arabicTitle: 'حصر الأموال الزكوية في الأصناف الثمانية المنصوصة فقط',
    majorityPosition:
      'Dört mezhep, temel gıda maddelerinin tamamında (pirinç, mercimek, nohut vb.) ve ticaret mallarında kıyas ve genel nasslar gereği zekât/öşür vacip görür.',
    scholarPosition:
      'Zekât yalnızca sahih nasslarda açıkça adlandırılan sekiz mal cinsinde (altın, gümüş, buğday, arpa, hurma, deve, sığır ve koyun) farzdır; bunların dışındaki meyve, sebze ve hububatta zekât yükümlülüğü yoktur.',
    evidenceAndMethod:
      'İnsanların mallarının dokunulmazlığının asıl olduğunu, açık nass bulunmadan kıyas yoluyla yeni malî yükümlülük ihdas etmenin "insanların mallarını haksız yere alma" yasağına gireceğini ileri sürer.',
    source: 'İbn Hazm, el-Muhallâ bi’l-Âsâr, V, 209–220 (Mes’ele: 648).',
  },
  {
    id: 'ih-ticaret-mali-zekati',
    code: 'IH-10',
    domain: 'Muamelat',
    title: 'Ticaret Mallarında (Urûz-ı Ticâret) Zekât Farziyetinin Bulunmaması',
    arabicTitle: 'عدم وجوب الزكاة في عروض التجارة',
    majorityPosition:
      'Dört mezhep ittifakla, kâr amacıyla alınıp satılan ticaret mallarının üzerinden bir yıl geçip nisaba ulaştığında %2,5 oranında zekâta tabi olduğunu hükme bağlar.',
    scholarPosition:
      'Alım-satım için elde tutulan ticaret mallarında (stok, kumaş, emtia vb.) bizzat malın kendisinden zekât gerekmez; yalnızca bu ticaretten elde edilip bir yıl elde kalan altın ve gümüş nakitlerden zekât verilir.',
    evidenceAndMethod:
      'Ticaret mallarının zekâtına dair nakledilen Semüre b. Cündeb hadisinin senedinde meçhul râviler bulunduğunu tenkit eder; sahih bir emir sabit olmadığından mükellefin zimmetinde berâet-i asliyye hükmünü uygular.',
    source: 'İbn Hazm, el-Muhallâ bi’l-Âsâr, V, 233–240 (Mes’ele: 659).',
  },
  {
    id: 'ih-fitir-sadakasi-tur',
    code: 'IH-11',
    domain: 'İbadet',
    title: 'Fıtır Sadakasının Yalnızca Hurma veya Arpadan Verilmesi ve Kıymetinin Caiz Olmaması',
    arabicTitle: 'تعيين صدقة الفطر في التمر أو الشعير ومنع إخراج القيمة',
    majorityPosition:
      'Hanefîler nakit bedelin (kıymet) verilmesini caiz ve yoksul için daha yararlı görürken, diğer üç mezhep bölgenin yaygın temel gıdasından (buğday, pirinç, kuru üzüm vb.) verilmesini kabul eder.',
    scholarPosition:
      'Fıtır sadakası olarak yalnızca hadiste açıkça zikredilen bir sâ’ hurma veya bir sâ’ arpa verilmelidir; bunların yerine para (kıymet) veya başka bir yiyecek türü vermek farzı yerine getirmez.',
    evidenceAndMethod:
      'İbn Ömer’in "Resûlullah fıtır sadakasını bir sâ’ hurma veya bir sâ’ arpa olarak farz kıldı" hadisinin zâhirine sıkı sıkıya bağlı kalır; ibadetlerde bedel ve kıyas değişikliğini reddeder.',
    source: 'İbn Hazm, el-Muhallâ bi’l-Âsâr, VI, 128–137 (Mes’ele: 710).',
  },
  {
    id: 'ih-kan-abdest-bozmaz',
    code: 'IH-12',
    domain: 'İbadet',
    title: 'Vücuttan Akan Kanın ve Kusmanın Abdesti Bozmaması',
    arabicTitle: 'عدم نقض الوضوء بخروج الدم من غير السبيلين ولا بالقيء',
    majorityPosition:
      'Hanefî ve Hanbelî mezhepleri yaradan akan çok miktardaki kanın ve ağız dolusu kusmanın abdesti bozduğunu kabul eder.',
    scholarPosition:
      'İki mahreç (ön ve arka) dışındaki herhangi bir yerden ne kadar çok kan akarsa aksın, yahut kişi ne kadar kusarsa kussun abdest kesinlikle bozulmaz.',
    evidenceAndMethod:
      'Abdesti bozan hâllerin Kur’an ve sahih hadislerle tahdit edildiğini, Hz. Ömer’in yaralı hâlde kanı akarken namazını sürdürdüğünü ve kanın abdest bozduğuna dair rivayetlerin mürsel/zayıf kaldığını ortaya koyar.',
    source: 'İbn Hazm, el-Muhallâ bi’l-Âsâr, I, 178–190 (Mes’ele: 171).',
  },
  {
    id: 'ih-hayizli-mescid',
    code: 'IH-13',
    domain: 'İbadet',
    title: 'Hayızlı ve Cünüp Kimsenin Mescide Girebilmesi ve Orada Bekleyebilmesi',
    arabicTitle: 'جواز دخول الحائض والجنب المسجد والمكث فيه',
    majorityPosition:
      'Dört mezhep ittifakla hayızlı veya cünüp kimsenin mescitte kalmasını haram sayar; yalnızca Şâfiî ve Hanbelîler kirletme riski yoksa transit geçişe (âbir-i sebîl) izin verir.',
    scholarPosition:
      'Hayızlı kadının ve cünüp kimsenin mescide girmesi ve orada oturması caizdir; yasak yalnızca namaz kılmaya ve Kâbe’yi tavafa mahsustur.',
    evidenceAndMethod:
      '"Mescidi hayızlıya ve cünübe helâl kılmıyorum" hadisini senet yönünden zayıf bulur; ayrıca Mescid-i Nebevî’de çadırı bulunan siyahi kadının orada ikamet etmesini ve "Mümin necis olmaz" hadisini delil getirir.',
    source: 'İbn Hazm, el-Muhallâ bi’l-Âsâr, II, 184–188 (Mes’ele: 263).',
  },
  {
    id: 'ih-arazi-kiralamasi-yasagi',
    code: 'IH-14',
    domain: 'Muamelat',
    title: 'Tarım Arazisinin Para veya Ürün Karşılığı Kiralanmasının Caiz Olmaması',
    arabicTitle: 'منع كراء الأرض الزراعية بالذهب والفضة أو بجزء من الخارج',
    majorityPosition:
      'Dört mezhep, tarım arazisinin belirli bir nakit bedel (altın/gümüş/para) karşılığında kiralanmasını (icâre) ittifakla caiz görür.',
    scholarPosition:
      'Toprağı bizzat ekemeyen malik onu para veya mahsul karşılığı kiraya veremez; ya kendisi ekmeli ya da bir başkasına karşılıksız (âriyet) olarak ekip biçmesi için vermelidir.',
    evidenceAndMethod:
      'Buhârî ve Müslim’deki "Kimin toprağı varsa onu eksin yahut kardeşine karşılıksız versin; satmasın/kiraya vermesin" hadislerinin zâhirini doğrudan kesin yasak olarak uygular ve diğer rivayetlerin bunu neshetmediğini savunur.',
    source: 'İbn Hazm, el-Muhallâ bi’l-Âsâr, VIII, 210–231 (Mes’ele: 1317).',
  },
  {
    id: 'ih-akrabaya-vasiyet-farz',
    code: 'IH-15',
    domain: 'Muamelat',
    title: 'Mirasçı Olamayan Yakın Akrabalara Vasiyet Bırakmanın Farz Olması',
    arabicTitle: 'وجوب الوصية للأقربين غير الوارثين وعدم نسخ آيتها',
    majorityPosition:
      'Dört mezhep, Bakara 2/180’deki vasiyet emrinin miras ayetleri (Nisâ 4/11–12) ve "Mirasçıya vasiyet yoktur" hadisiyle neshedildiğini ve vasiyetin yalnızca müstehap kaldığını kabul eder.',
    scholarPosition:
      'Mal bırakan her Müslümanın, miras payı düşmeyen yakın akrabalarına (örneğin babası hayattayken ölen yetim torunlara) makul ölçüde vasiyet bırakması farzdır; bırakmadan ölürse hâkim terekesinden onlara pay ayırır.',
    evidenceAndMethod:
      'Miras ayetlerinin yalnızca mirasçı olan akrabaların payını belirlediğini, miras dışı kalan yakınlar hakkında Bakara 2/180’in yürürlükte kaldığını; neshin ancak açık çelişki ve kesin delille sabit olabileceğini belirtir.',
    source: 'İbn Hazm, el-Muhallâ bi’l-Âsâr, IX, 312–317 (Mes’ele: 1752).',
    modernImpact:
      '20. yüzyılda Mısır (1946), Suriye, Fas ve Tunus miras kanunlarına giren "vâcip vasiyet" (yetim torunların mirastan mahrum kalmaması) müessesesinin başlıca klasik dayanağı olmuştur.',
  },
  {
    id: 'ih-sufa-ortak-hakki',
    code: 'IH-16',
    domain: 'Muamelat',
    title: 'Şuf’a Hakkının Komşuya Tanınmayıp Yalnızca Hisseli Ortağa Hasredilmesi',
    arabicTitle: 'ثبوت الشفعة للشريك في المشاع مطلقاً ونفيها عن الجار',
    majorityPosition:
      'Hanefî mezhebi şuf’a (önalım) hakkını hem hissedar ortağa hem de bitişik komşuya tanır; diğer üç mezhep ise yalnızca gayrimenkul ortaklığıyla sınırlar.',
    scholarPosition:
      'Komşunun hiçbir şekilde şuf’a hakkı yoktur; buna karşılık henüz taksim edilmemiş müşterek (hisseli) mallarda, ister taşınmaz ister taşınır olsun her türlü malda ortağın şuf’a hakkı sabittir.',
    evidenceAndMethod:
      'Câbir hadisindeki "Resûlullah taksim edilmemiş her şeyde şuf’a hükmü verdi; sınırlar belirlenip yollar ayrılınca şuf’a yoktur" ifadesini tam lafzî kapsamıyla uygular.',
    source: 'İbn Hazm, el-Muhallâ bi’l-Âsâr, IX, 102–115 (Mes’ele: 1621).',
  },
  {
    id: 'ih-sart-muhayyerligi-siniri',
    code: 'IH-17',
    domain: 'Muamelat',
    title: 'Alışverişte Şart Muhayyerliğinin (Hıyârü’ş-Şart) Tamamen Geçersiz Sayılması',
    arabicTitle: 'بطلان خيار الشرط بعد التفرق واقتصار الخيار على المجلس',
    majorityPosition:
      'Dört mezhebin tamamı, tarafların satış sözleşmesinde üç gün (Mâlikî ve Hanbelîlerde ihtiyaca göre daha uzun) cayma süresi (hıyârü’ş-şart) kararlaştırmasını sahih kabul eder.',
    scholarPosition:
      'Satış akdinde yalnızca taraflar aynı mecliste bulundukları sürece cayma hakkı (meclis muhayyerliği) vardır; meclisten ayrıldıktan sonra üç gün veya başka bir süre için cayma şartı koymak akdi bâtıl kılar.',
    evidenceAndMethod:
      '"Alıcı ve satıcı ayrılmadıkları sürece muhayyerdirler" hadisindeki süreyi meclisle sınırlı görür; Hibbân b. Münkız’a tanınan üç günlük süreyi yalnızca onun şahsî aldanma hâline özgü bir ruhsat sayar.',
    source: 'İbn Hazm, el-Muhallâ bi’l-Âsâr, VIII, 370–376 (Mes’ele: 1403).',
  },
  {
    id: 'ih-talak-sahit-sarti',
    code: 'IH-18',
    domain: 'Aile Hukuku',
    title: 'Boşanma (Talâk) ve Eşine Dönüşte (Ric’at) İki Adil Şahidin Geçerlilik Şartı Olması',
    arabicTitle: 'اشتراط الإشهاد في الطلاق والرجعة لصحتهما',
    majorityPosition:
      'Dört mezhep ittifakla talâk ve ric’atte şahit bulundurmanın müstehap olduğunu, şahitsiz yapılan boşama veya dönüşün de hukuken geçerli sayıldığını kabul eder.',
    scholarPosition:
      'İki adil Müslüman şahit huzurunda yapılmayan boşama da ric’î dönüş de şer’an geçerli değildir ve hukukî sonuç doğurmaz.',
    evidenceAndMethod:
      'Talâk 65/2 ayetindeki "İçinizden adalet sahibi iki kişiyi şahit tutun" emrini vücub (farziyet) ve sıhhat şartı olarak okur; Allah’ın hududuna aykırı şekilsiz talâkların geçersizliğini savunur.',
    source: 'İbn Hazm, el-Muhallâ bi’l-Âsâr, X, 249–254 (Mes’ele: 1995).',
    modernImpact:
      'Modern aile hukuku reformlarında boşanmanın resmî tescil ve şahitlik prosedürüne bağlanması tartışmalarında güçlü bir klasik fıkıh delili olarak zikredilir.',
  },
  {
    id: 'ih-zengin-kadin-nafaka',
    code: 'IH-19',
    domain: 'Aile Hukuku',
    title: 'Kocası Fakir ve Aciz Olan Zengin Kadının Aile Nafakasına Katılma Yükümlülüğü',
    arabicTitle: 'وجوب نفقة الزوجة الموسرة على زوجها المعسر العاجز',
    majorityPosition:
      'Dört mezhep ittifakla kadının ne kadar zengin olursa olsun kocasına nafaka ödemekle hukuken yükümlü olmadığını, kocanın aczi hâlinde nafakanın borç olarak yazılacağını veya tefrik sebebi olacağını savunur.',
    scholarPosition:
      'Koca yoksul ve kazanma gücünden aciz kalır, karısı ise zengin olursa, zengin kadının kocasına nafaka harcaması hukuken vaciptir; üstelik bu harcamayı sonradan kocasına borç olarak rücu edemez.',
    evidenceAndMethod:
      'Bakara 2/233’teki "Mirasçıya da aynı sorumluluk düşer" hükmünü zâhirî olarak yorumlar; eşlerin birbirinin en yakın mirasçısı olması hasebiyle imkânı olan eşin aciz kalan eşe bakmakla yükümlü olduğunu ileri sürer.',
    source: 'İbn Hazm, el-Muhallâ bi’l-Âsâr, X, 92–93 (Mes’ele: 1939).',
  },
  {
    id: 'ih-kefaet-reddi',
    code: 'IH-20',
    domain: 'Aile Hukuku',
    title: 'Evlilikte Soy, Meslek ve Servet Denkliği (Kefâet) Şartının Reddedilmesi',
    arabicTitle: 'إبطال اشتراط الكفاءة في النسب والمال والحرفة في النكاح',
    majorityPosition:
      'Hanefî, Şâfiî ve Hanbelî mezhepleri nikâhta dinî dürüstlük yanında soy (nesep), meslek, hürriyet ve malî durum denkliğini (kefâet) velîlerin itiraz hakkı kapsamında geçerli bir ölçüt sayar.',
    scholarPosition:
      'Müslümanların tamamı birbirinin dengidir; fâsık ve zinakâr olmadığı sürece soy, kabile, meslek veya zenginlik farkı gerekçesiyle bir evliliğe engel olunamaz veya velî tarafından fesih talep edilemez.',
    evidenceAndMethod:
      '"Müminler ancak kardeştirler" (Hucurât 49/10) ve "Allah katında en üstününüz takvaca en ileri olanınızdır" (Hucurât 49/13) ayetlerini kesin ölçü alır; soy ve meslek denkliğine dair rivayetlerin tamamını senet yönünden reddeder.',
    source: 'İbn Hazm, el-Muhallâ bi’l-Âsâr, IX, 151–156 (Mes’ele: 1852).',
  },
  {
    id: 'ih-sut-emme-kap',
    code: 'IH-21',
    domain: 'Aile Hukuku',
    title: 'Kaptan veya Biberonla İçirilen Anne Sütünün Süt Akrabalığı Doğurmaması',
    arabicTitle: 'عدم تحريم الرضاع إلا بالالتقام المباشر من الثدي',
    majorityPosition:
      'Dört mezhep ittifakla anne sütünün bebeğin midesine ulaşmasını esas alır; dolayısıyla sağılarak bardak, kaşık veya biberonla içirilen sütün de süt akrabalığı (mahremiyet) oluşturduğunu kabul eder.',
    scholarPosition:
      'Süt akrabalığı ve evlenme yasağı yalnızca bebeğin doğrudan annenin göğsünden emmesiyle (radâ‘) sabit olur; sağılıp kaptan içirilen veya yemeğe katılan süt mahremiyet meydana getirmez.',
    evidenceAndMethod:
      'Arap dilinde "radâ‘" (emme) kelimesinin yalnızca memeden doğrudan emişi ifade ettiğini, sağılmış sütü içmenin ise "şürb" (içme) veya "sû‘ût" olduğunu savunarak kıyası reddeder.',
    source: 'İbn Hazm, el-Muhallâ bi’l-Âsâr, X, 9–14 (Mes’ele: 1882).',
    modernImpact:
      'Günümüzde anne sütü bankaları ve yoğun bakımda bağış sütü kullanımıyla ilgili çağdaş biyoetik ve fıkıh kurulu tartışmalarında Zâhirî yaklaşımın ayırt edici örneği olarak incelenir.',
  },
  {
    id: 'ih-kadin-kadilik',
    code: 'IH-22',
    domain: 'Aile Hukuku',
    title: 'Kadının Bütün Hukukî Davalarda Yargıçlık (Kadılık) Yapabilmesi',
    arabicTitle: 'جواز تولي المرأة القضاء في جميع الأحكام الشرعية',
    majorityPosition:
      'Mâlikî, Şâfiî ve Hanbelî mezhepleri kadının hiçbir alanda yargıç (kadı) olamayacağını savunur; Hanefîler ise had ve kısas dışındaki malî ve medenî davalarda şahitliğinin geçerli olduğu alanlarla sınırlar.',
    scholarPosition:
      'Kadın, devlet başkanlığı (büyük imâmet) dışındaki bütün hukukî, cezaî ve idarî davalarda yargıçlık (kadılık) görevini üstlenebilir ve verdiği hükümler bağlayıcıdır.',
    evidenceAndMethod:
      '"İşlerini kadına tevdi eden topluluk felah bulmaz" hadisinin yalnızca en üst siyasî önderlik (hilafet/devlet başkanlığı) bağlamında vârit olduğunu; Hz. Ömer’in Şifâ bint Abdillah’ı çarşı denetimine (hisbe) tayin etmesini de destekleyici delil olarak kaydeder.',
    source: 'İbn Hazm, el-Muhallâ bi’l-Âsâr, IX, 429–430 (Mes’ele: 1808).',
  },
  {
    id: 'ih-sahabi-kavli-huccet-degil',
    code: 'IH-23',
    domain: 'Usûl & Metodoloji',
    title: 'Tek Bir Sahâbînin Şahsî İçtihadının (Sahâbî Kavli) Bağlayıcı Delil Olmaması',
    arabicTitle: 'عدم حجية قول الصحابي المنفرد في استنباط الأحكام',
    majorityPosition:
      'Hanefî, Mâlikî ve Hanbelî usûlcülerinin çoğunluğu, başka bir sahâbînin muhalefeti bilinmeyen sahâbî kavlinin kıyastan öncelikli bir şer’î hüccet olduğunu kabul eder.',
    scholarPosition:
      'Bütün sahâbenin icmâı dışında kalan ferdî sahâbî görüşleri, ne kadar büyük bir sahâbîye ait olursa olsun dinen bağlayıcı şer’î delil değildir; hata ve isabete açık birer içtihattır.',
    evidenceAndMethod:
      'İsmet (günahsızlık ve hatadan korunmuşluk) sıfatının yalnızca Hz. Peygamber’e (s.a.v.) mahsus olduğunu, "Anlaşmazlığa düştüğünüz şeyi Allah’a ve Resûlü’ne götürün" (Nisâ 4/59) ayetinin sahâbe sözünü delil kaynakları arasında saymadığını vurgular.',
    source: 'İbn Hazm, el-İhkâm fî Usûli’l-Ahkâm, VI, 185–210.',
  },
  {
    id: 'ih-mefhum-muhalefet-reddi',
    code: 'IH-24',
    domain: 'Usûl & Metodoloji',
    title: 'Mefhûm-ı Muhâlefetin (Delîlü’l-Hitâb) Hüküm İstinbatında Delil Sayılmaması',
    arabicTitle: 'إبطال الاستدلال بمفهوم المخالفة في النصوص الشرعية',
    majorityPosition:
      'Mâlikî, Şâfiî ve Hanbelî usûlcüleri (Cumhur), nassda zikredilen bir sıfat, şart veya sayının zıddı için ters hüküm çıkarılmasını (mefhûm-ı muhâlefet) geçerli bir dil delaleti kabul eder.',
    scholarPosition:
      'Bir nassın belirli bir durum hakkında hüküm vermesi, zikredilmeyen diğer durumların zıt hükme tabi olduğunu göstermez; nassın sustuğu alanlar ancak başka bir nassla veya berâet-i asliyye ile belirlenir.',
    evidenceAndMethod:
      'Arap dilinde bir niteliğin zikredilmesinin her zaman diğerlerini dışlama kastı taşımadığını, aksine çoğu ayette yaygın durumu tasvir ettiğini (ör. "evlerinizde bulunan üvey kızlarınız", Nisâ 4/23) örneklerle ispatlar.',
    source: 'İbn Hazm, el-İhkâm fî Usûli’l-Ahkâm, VII, 2–26.',
  },
  {
    id: 'ih-sosyal-dayanisma-farziyeti',
    code: 'IH-25',
    domain: 'Güncel Meseleler',
    title: 'Zekât Yetmediğinde Zenginlerin Yoksulların Temel İhtiyaçlarını Karşılamakla Hukuken Mükellef Olması',
    arabicTitle: 'وجوب كفاية الفقراء في أموال الأغنياء زائداً على الزكاة قضاءً',
    majorityPosition:
      'Dört mezhebin yerleşik görüşünde malda zekât dışında zorunlu (kazâî) malî hak bulunmaz; zekât ödendikten sonra fakirlere yardım etmek ahlâkî/diyanî bir sorumluluk veya genel farz-ı kifâye düzeyinde görülür.',
    scholarPosition:
      'Her bölgenin zenginleri, zekât gelirleri yetmediği takdirde o beldedeki yoksulların yeterli gıda, mevsimlik giyim ve barınma (mesken) ihtiyacını karşılamakla hukuken mükelleftir; devlet başkanı gerektiğinde bunu zorla tahsil eder.',
    evidenceAndMethod:
      '"Akrabaya, yoksula ve yolcuya hakkını ver" (İsrâ 17/26) ayeti ile Hz. Ömer’in "Ömrüm vefa ederse zenginlerin fazla mallarını alıp fakir muhacirlere dağıtacağım" sözünü ve insan hayatının korunması emrini birleştirir.',
    source: 'İbn Hazm, el-Muhallâ bi’l-Âsâr, VI, 156–159 (Mes’ele: 725).',
    modernImpact:
      'Çağdaş İslam iktisadı ve sosyal devlet teorisinde asgarî geçim güvencesi ile sosyal adalet yükümlülüğünün en sık atıf yapılan klasik hukuk metnidir.',
  },
];
