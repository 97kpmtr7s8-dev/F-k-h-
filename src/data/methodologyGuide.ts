import type {
  MethodologyPrinciple,
  ResearchCaseStudy,
  WorkflowStage,
} from '../types/fiqh';

export const RESEARCH_CASE_STUDIES: ResearchCaseStudy[] = [
  {
    id: 'elektronik-akit',
    title: 'Elektronik Ortamda Kurulan Akitlerin İnikadı',
    domain: 'Muamelat · Sözleşmeler Hukuku',
    question:
      'İnternet üzerinden anlık mesajlaşma, e-posta veya e-ticaret arayüzüyle yapılan icap ve kabul, klasik fıkıhtaki “meclis birliği” şartını sağlar mı?',
    finalRulingSummary:
      'Hüküm: Anlık çevrimiçi iletişim “hükmî meclis birliği” (gâib ile yazışma / hazırlar arası haberleşme kıyası) çerçevesinde sahih ve bağlayıcıdır; sarf, selem ve ribevî mallarda ise kabzın hükmî gerçekleşme şartı ayrıca aranır.',
  },
  {
    id: 'organ-nakli',
    title: 'Yaşayan Vericiden ve Kadavradan Organ Nakli',
    domain: 'Çağdaş Nevâzil · Tıp Fıkhı',
    question:
      'İnsan bedeninin dokunulmazlığı (kerâmetü’l-insân) ilkesi karşısında, hayat kurtarmaya yönelik organ ve doku naklinin şer’î hükmü ve sınırları nelerdir?',
    finalRulingSummary:
      'Hüküm: Beyin ölümünün uzman heyetçe kesinleştirilmesi, bedelsiz rıza/vasiyet bulunması ve alıcının hayatî zaruretinin sabit olması şartlarıyla caizdir; ticarî organ satışı ise ittifakla haramdır.',
  },
];

export const METHODOLOGY_WORKFLOW_STAGES: WorkflowStage[] = [
  {
    id: 'tasavvur',
    stepNumber: '01',
    shortTitle: 'Meselenin Tasavvuru',
    title: 'Meselenin Tasavvuru ve Kavramsal Tahlil',
    arabicTitle: 'تصوّر المسألة وتحقيق الواقع',
    phase: 'Hazırlık ve Tasavvur',
    summary:
      'Hükme konu olan hadisenin, kavramın veya güncel uygulamanın teknik, hukukî ve toplumsal gerçekliğini eksiksiz biçimde anlamak. Fıkıhta doğru hüküm, ancak vakıanın hatasız tasvir edilmesiyle mümkündür.',
    classicalMaxim: {
      text: 'الحكم على الشيء فرع عن تصوّره',
      meaning: 'Bir şey hakkında hüküm vermek, onu tam olarak tasavvur etmenin neticesidir.',
      source: 'Mantık ve Usûl-i Fıkıh Müsellemesi (İbn Teymiyye, Gazzâlî, Karâfî)',
    },
    checklistItems: [
      {
        id: 'c1-1',
        label: 'Kavram haritası ve tanım (Hadd / Ta’rîf)',
        detail:
          'Araştırma konusundaki teknik ve fıkhî terimlerin lügat ile ıstılah anlamlarını ayırarak sınırlarını belirleyin.',
      },
      {
        id: 'c1-2',
        label: 'Uzman görüşü (Ehl-i Hibre) ve vakıa tespiti',
        detail:
          'Finans, tıp, bilişim veya hukuk bağlantılı çağdaş meselelerde (nevâzil) alan uzmanlarının teknik raporlarını inceleyin.',
      },
      {
        id: 'c1-3',
        label: 'Araştırma sorusunun sınırlandırılması',
        detail:
          'Meseleyi geniş başlıklar yerine cevaplanabilir, odaklanmış tek bir fıkhî soru (ve alt sorular) hâline getirin.',
      },
    ],
    usulPrinciples: [
      'Fıkhu’l-Vâki’ (Güncel olgunun gerçekçi okunması)',
      'Ehl-i Hibreye Müracaat (Nahl, 16/43 gereği uzman bilgisine başvuru)',
      'Fıkhî Tekyîf (Meselenin hangi klasik akit veya ibadet babına tekabül ettiğini belirleme)',
    ],
    pitfalls: [
      'Teknik işleyişi tam kavramadan (örneğin bir finans sözleşmesinin arka planını okumadan) yalnızca dış ismine bakarak hüküm aramak.',
      'Çağdaş bir kurumu, yapısal farklarını gözetmeden yüzeysel benzerlikle klasik bir kavrama eşitlemek (anakronizm).',
    ],
    keyReferences: [
      'İbn Kayyim el-Cevziyye, İ’lâmü’l-Muvakkiîn (Vakıa ve hüküm bilgisi faslı)',
      'Vehbe ez-Zühaylî, Usûlü’l-Fıkhi’l-İslâmî',
      'İslam Fıkıh Akademisi (Mecma’u’l-Fıkhi’l-İslâmî) Nevâzil Tebliğleri',
    ],
    decisionGate: {
      question: 'Meselenin teknik gerçekliği, tarafları ve hukukî unsurları tam olarak netleşti mi?',
      yesPath: '02. Aşama: Literatür Taraması ve Mahall-i Nizâ’nın Tespiti',
      noPath: 'Saha verisi, mevzuat veya alan uzmanlarıyla (ehl-i hibre) tasavvuru yeniden kur',
    },
    caseApplications: {
      'elektronik-akit': {
        analysis:
          'E-ticaret sitesindeki ürün ilanı "icap" mı yoksa "icaba davet" midir? Sunucu onay ekranı, tıklama anı ve tarafların eşzamanlılığı bilişim hukuku açısından çözümlenir.',
        outcome:
          'Akdin yazılı (asenkron e-posta) ve eşzamanlı (canlı arayüz / sesli-görüntülü) olmak üzere iki ayrı vakıa tipine ayrıldığı tespit edilir.',
      },
      'organ-nakli': {
        analysis:
          'Tıbbî olarak beyin ölümü ile bitkisel hayat ayrımı, organın alınmasının vericiye zararı (tek/çift organ) ve naklin başarı oranı hekim raporlarıyla belirlenir.',
        outcome:
          'Canlıdan nakil (hayatî olmayan yenilenebilir veya çift organ) ile kadavradan nakil ayrı hukukî kategorilere ayrılır.',
      },
    },
  },
  {
    id: 'tahrir',
    stepNumber: '02',
    shortTitle: 'Literatür ve Tahrîr',
    title: 'Literatür Taraması, İcmâ Kontrolü ve Tahrîrü’l-Mahall',
    arabicTitle: 'تحرير محل النزاع واستقراء الأقوال',
    phase: 'Hazırlık ve Tasavvur',
    summary:
      'Dört mezhebin mutedil/müftâ-bih kaynakları ile müstakil müctehidlerin görüşlerini birincil kaynaklardan derlemek; ittifak edilen noktalarla ihtilafın tam odaklandığı noktayı (mahall-i nizâ’) ayrıştırmak.',
    classicalMaxim: {
      text: 'تحرير محل النزاع نصف الجواب',
      meaning: 'İhtilaf noktasını tam olarak tespit etmek, cevabın yarısıdır.',
      source: 'Klasik Hilâf ve Cedel Literatürü',
    },
    checklistItems: [
      {
        id: 'c2-1',
        label: 'Birincil mezhep kaynaklarından doğrudan nakil',
        detail:
          'Hanefî (el-Mebsût, Bedâi’, Reddü’l-Muhtâr), Mâlikî (el-Müdevvene, eş-Şerhu’l-Kebîr), Şâfiî (el-Ümm, el-Mecmû’, Muğni’l-Muhtâc) ve Hanbelî (el-Muğnî, Keşşâfü’l-Kınâ’) metinlerine doğrudan inin.',
      },
      {
        id: 'c2-2',
        label: 'İcmâ (kesin görüş birliği) taraması',
        detail:
          'İbnü’l-Münzir (el-İcmâ’) ve İbn Hazm (Merâtibü’l-İcmâ’) gibi eserlerden meselede kat’î bir icmâ bulunup bulunmadığını denetleyin.',
      },
      {
        id: 'c2-3',
        label: 'İttifak ve ihtilaf noktalarının ayrıştırılması',
        detail:
          '“Şu hususta fakihler müttefiktir; asıl ihtilaf şu noktadadır” şeklinde tartışma eksenini (tahrîrü’l-mahall) netleştirin.',
      },
    ],
    usulPrinciples: [
      'İcmâın Hücciyyeti (Kat’î icmâa aykırı yeni ictihad kurulamaz)',
      'Mezhep İçi Tercih Hiyerarşisi (Zâhirü’r-rivâye, el-esah, el-meşhûr, el-müftâ-bih)',
      'Mukayeseli Fıkıh (İlmü’l-Hilâf) Disiplini',
    ],
    pitfalls: [
      'Bir mezhebin görüşünü muhalif bir mezhebin kitabından (ikincil aktarım) naklederek yanlış atıf yapmak.',
      'Mezhep içinde terk edilmiş (mercûh/şâz) bir rivayeti mezhebin resmî görüşü gibi sunmak.',
    ],
    keyReferences: [
      'İbn Rüşd, Bidâyetü’l-Müctehid (İhtilaf sebeplerini tespit modeli)',
      'İbnü’l-Münzir, Kitâbü’l-İcmâ’ ve el-İşrâf',
      'İbn Âbidîn, Ukûdü Resmi’l-Müftî (Mezhep içi tercih usulü)',
    ],
    decisionGate: {
      question: 'Meselede kat’î ve sahih bir İcmâ sabit midir?',
      yesPath: 'İcmâ hükmü bağlayıcıdır → 08. Aşama: Hüküm ve Akademik Raporlamaya geç',
      noPath: '03. Aşama: Aslî Nassların (Kitap ve Sünnet) Tespiti ve Sübût İncelemesi',
    },
    caseApplications: {
      'elektronik-akit': {
        analysis:
          'Akitlerde tarafların rızasının şart olduğu hususunda icmâ vardır; ihtilaf, meclis birliğinin fizikî mekânla mı yoksa kesintisiz iletişim zamanıyla mı kayıtlı olduğu noktasındadır.',
        outcome:
          'İcmâ engeli bulunmadığı görülür; klasik fıkıhtaki “mükâtebe” (yazışma) ve “münâdele/elçi” ile akit kurma literatürü taranır.',
      },
      'organ-nakli': {
        analysis:
          'İnsanın bedeni üzerinde mutlak mülkiyet hakkının bulunmadığı ve organ ticaretinin haramlığı hususunda icmâya yakın ittifak vardır; mahall-i nizâ’ zaruret hâlinde bedelsiz bağıştır.',
        outcome:
          'Mesele yeni bir nâzile olarak tespit edilir; klasik literatürdeki “ölünün karnından canlı cenin çıkarma” ve “zaruret hâlinde haramdan tedavi” bahisleri derlenir.',
      },
    },
  },
  {
    id: 'nass-subut',
    stepNumber: '03',
    shortTitle: 'Nass ve Sübût',
    title: 'Aslî Nassların Tespiti ve Sübût İncelemesi',
    arabicTitle: 'جمع النصوص الشرعية وتحقيق الثبوت',
    phase: 'Nass ve Delâlet',
    summary:
      'Konuyla doğrudan veya dolaylı ilgili bütün Kur’an ayetlerini ve hadis rivayetlerini bütünlük içinde toplamak; rivayetlerin sıhhat (sübût) derecesini ve tarihî bağlamını (sebeb-i nüzûl / sebeb-i vürûd) belirlemek.',
    classicalMaxim: {
      text: 'لا اجتهاد في مورد النصّ القطعي',
      meaning: 'Sübûtu ve delâleti kat’î olan açık nass karşısında re’y ile ictihad yapılmaz.',
      source: 'Mecelle-i Ahkâm-ı Adliyye, Madde 14',
    },
    checklistItems: [
      {
        id: 'c3-1',
        label: 'Âyâtü’l-Ahkâm ve Siyak–Sibak bütünlüğü',
        detail:
          'İlgili ayetleri tekil parçalar hâlinde değil, sûre içi bütünlüğü, nüzûl ortamı ve ahkâm tefsirleriyle (Cessâs, Kurtubî, İbnü’l-Arabî) birlikte okuyun.',
      },
      {
        id: 'c3-2',
        label: 'Hadis tahrîci ve sened–metin kritiği',
        detail:
          'Tüm tarîkleri (varyantları) toplayın; sahih, hasen, zayıf ve mevzû ayrımını muhaddislerin ve fakihlerin tenkit ölçütleriyle doğrulayın.',
      },
      {
        id: 'c3-3',
        label: 'Nesih (yürürlükten kaldırma) kronolojisi',
        detail:
          'Birbirine zıt görünen nassların tarih sırasını inceleyerek mensûh bir hükme dayanma hatasını önleyin.',
      },
    ],
    usulPrinciples: [
      'Kat’iyyü’s-Sübût (Kur’an ve Mütevâtir Sünnet) – Zanniyyü’s-Sübût (Haber-i Vâhid) ayrımı',
      'Haber-i Vâhid’in Kabul Şartları (Hanefî: umûmü’l-belvâ / râvînin fıkhı; Mâlikî: amel-i ehl-i Medîne)',
      'Sünnetin Teşrîî ve Gayr-i Teşrîî Boyutu (Karâfî’nin tasarrufâtü’n-nebî ayrımı)',
    ],
    pitfalls: [
      'Sadece kendi tezini destekleyen tek bir hadisi alıp konudaki diğer sahih rivayetleri dışlamak (seçmeci delillendirme).',
      'Senedi zayıf veya kaynağı meçhul rivayetler üzerine aslî bir haram/farz hükmü bina etmek.',
    ],
    keyReferences: [
      'Cessâs, Ahkâmü’l-Kur’ân; Kurtubî, el-Câmi’ li-Ahkâmi’l-Kur’ân',
      'İbn Hacer el-Askalânî, Bulûğu’l-Merâm ve Telhîsü’l-Habîr',
      'Zeylaî, Nasbü’r-Râye li-Ehâdîsi’l-Hidâye',
    ],
    decisionGate: {
      question: 'Konunun hükmünü doğrudan veya delâleten kapsayan sahih bir nass mevcut mu?',
      yesPath: '04. Aşama: Lafzî Delâlet, Yorum ve Teâruz İncelemesi',
      noPath: '05. Aşama: Kıyas, İstihsan, Maslahat ve Fer’î Delillerle İstinbat',
    },
    caseApplications: {
      'elektronik-akit': {
        analysis:
          'Nisâ 4/29 (“Karşılıklı rızaya dayalı ticaret”), Mâide 5/1 (“Akitlere vefa gösterin”) ayetleri ve Hz. Peygamber’in (s.a.v.) “el-Beyyiâni bi’l-hıyâri mâ lem yeteferrakâ” (meclis muhayyerliği) hadisi tahrîc edilir.',
        outcome:
          'Doğrudan “internet akdi” nassı yoktur; ancak rıza, akitlere bağlılık ve yazışma (mükâtebe) yoluyla hukukî işlem yapma konusunda güçlü genel nasslar mevcuttur.',
      },
      'organ-nakli': {
        analysis:
          'Mâide 5/32 (“Bir insanı yaşatmak bütün insanlığı yaşatmak gibidir”), İsrâ 17/70 (İnsanın mükerremliği) ayetleri ile “Ölünün kemiğini kırmak, dirinin kemiğini kırmak gibidir” (Ebû Dâvûd) hadisi sıhhat ve bağlam yönüyle incelenir.',
        outcome:
          'Doğrudan organ nakline dair özel bir nass yoktur; hem beden dokunulmazlığını hem de hayatı kurtarmayı emreden küllî nasslar bir arada değerlendirilir.',
      },
    },
  },
  {
    id: 'delalet',
    stepNumber: '04',
    shortTitle: 'Lafzî Delâlet',
    title: 'Lafzî Delâlet, Yorum ve Teâruz Çözümü',
    arabicTitle: 'تحقيق الدلالة ودفع التعارض',
    phase: 'Nass ve Delâlet',
    summary:
      'Tespit edilen nassların Arap dili kuralları ve usûl-i fıkıh delâlet yöntemleriyle hangi hükme, hangi kesinlik derecesinde işaret ettiğini belirlemek; nasslar arasındaki zahirî çelişkileri (teâruz) usûl sırasına göre gidermek.',
    classicalMaxim: {
      text: 'إعمال الكلام أولى من إهماله',
      meaning: 'Bir sözü (nassı) geçerli kılıp anlam yüklemek, onu ihmal edip geçersiz saymaktan evladır.',
      source: 'Mecelle-i Ahkâm-ı Adliyye, Madde 60',
    },
    checklistItems: [
      {
        id: 'c4-1',
        label: 'Delâlet yollarını tespit (İbare / İşaret / Delâlet / İktiza)',
        detail:
          'Hükmün lafzın doğrudan siyâkından mı (ibâre), dolaylı gereğinden mi (işâret), evleviyetten mi (delâletü’n-nass) yoksa mantıkî takdirinden mi (iktizâ) çıktığını ayrıştırın.',
      },
      {
        id: 'c4-2',
        label: 'Kapsam ve açıklık analizi (Âmm–Hâss, Mutlak–Mukayyed)',
        detail:
          'Genel ifadeyi (âmm) daraltan tahsis delillerini ve mutlak hükmü kayıtlayan (takyîd) nassları tespit edin.',
      },
      {
        id: 'c4-3',
        label: 'Teâruzun giderilmesi (Cem’ → Tercih → Nesih → Tesâkut)',
        detail:
          'İki sahih delil çatışır görünüyorsa önce uzlaştırmayı (cem’ ve te’lîf) deneyin; mümkün değilse usûlî tercih kriterlerini uygulayın.',
      },
    ],
    usulPrinciples: [
      'Hanefî 4’lü Delâlet Sistemi vs. Mütekellimîn Mantûk–Mefhûm Ayrımı',
      'Emir sîgasının aslen vücûb, nehiy sîgasının aslen tahrîm ifade etmesi (karîne yoksa)',
      'Teâruzü’l-Edille Hiyerarşisi: Hanefîlerde (Nesih → Tercih → Cem’), Cumhurda (Cem’ → Nesih → Tercih)',
    ],
    pitfalls: [
      'Ayetin veya hadisin yalnızca Türkçe mealine dayanarak Arapça sîga, karîne ve delâlet nüanslarını gözden kaçırmak.',
      'Mefhûm-ı muhâlefeti (zıt anlam çıkarımını) Hanefî usulünde bağlayıcı bir hüccet gibi varsaymak.',
    ],
    keyReferences: [
      'Serahsî, Usûlü’s-Serahsî (Lafızlar ve delâlet bahisleri)',
      'Gazzâlî, el-Mustasfâ min İlmi’l-Usûl',
      'Zekiyyüddîn Şa’bân, İslam Hukuk İlminin Esasları (Usûlü’l-Fıkh)',
    ],
    caseApplications: {
      'elektronik-akit': {
        analysis:
          'Nisâ 4/29’daki “terâdî” (karşılıklı rıza) lafzı âmm ve mutlaktır; rızanın mutlaka sözlü olması kayıtlanmamıştır. Meclis hadisindeki “teferruk” ise iletişimin kopması şeklinde yorumlanabilir.',
        outcome:
          'Yazılı ve dijital irade beyanlarının, rızayı açıkça izhar ettiği sürece nassın lafzî kapsamına girdiği ortaya konur.',
      },
      'organ-nakli': {
        analysis:
          '“Ölünün kemiğini kırmak...” hadisi illet ve bağlam yönüyle incelendiğinde, tahkir ve eziyet kastıyla müdahaleyi (müsle) yasakladığı; tıbbî cerrahî işlemin bu kapsamda olmadığı (tahsîs / cem’) görülür.',
        outcome:
          'Hayat kurtarma emri (Mâide 5/32) ile beden hürmeti hadisi arasında gerçek bir çelişki olmadığı, iki nassın cem’ edilebileceği anlaşılır.',
      },
    },
  },
  {
    id: 'istinbat',
    stepNumber: '05',
    shortTitle: 'Kıyas ve Fer’î Deliller',
    title: 'İctihad, Kıyas ve Fer’î Delillerle İstinbat',
    arabicTitle: 'التعليل والقياس والأدلة التبعية',
    phase: 'İstinbat ve Denetim',
    summary:
      'Açık nassın doğrudan kapsamadığı veya yeni ortaya çıkan (nâzile) meselelerde, şer’î illet tespiti (ta’lîl) yoluyla kıyasa ve mezheplerin usûl sistemine göre istihsan, maslahat, sedd-i zerâi’, örf ve istishâba başvurmak.',
    classicalMaxim: {
      text: 'الحكم يدور مع علّته وجودًا وعدمًا',
      meaning: 'Hüküm, kendi illetiyle birlikte vardır ve illet ortadan kalkınca hüküm de kalkar.',
      source: 'Kıyas ve Ta’lîl Usûlünün Temel İlkesi',
    },
    checklistItems: [
      {
        id: 'c5-1',
        label: 'İllet tespiti ve tahkîki (Tahrîc, Tenkîh, Tahkîkü’l-Menât)',
        detail:
          'Asıldaki hükmün zâhir, münzabit (ölçülebilir) ve münasip illetini hikmetten ayırarak belirleyin.',
      },
      {
        id: 'c5-2',
        label: 'Kıyasın dört rüknünü doğrulama',
        detail:
          'Asl (makîsun aleyh), fer’ (yeni mesele), aslın hükmü ve ortak illetin fer’de eksiksiz bulunduğunu kontrol edin.',
      },
      {
        id: 'c5-3',
        label: 'Fer’î delillerin (İstihsan, Maslahat, Örf, İstishâb) işletilmesi',
        detail:
          'Kıyasın ağır meşakkat veya maslahat kaybı doğurduğu yerde istihsan / mesâlih-i mürsele; hiçbir engelleyici delil yoksa eşyada aslolan ibâha (istishâb) kuralını işletin.',
      },
    ],
    usulPrinciples: [
      'Kıyas-ı Celî ve Kıyas-ı Hafî (İstihsan) dengesi',
      'Mesâlih-i Mürsele şartları: Nassla çatışmamak, hakikî olmak, umumî fayda sağlamak',
      'Eşyada Aslolan İbâhadır (Muamelatta ibâha, ibadetlerde tevkîfîlik ilkesi)',
    ],
    pitfalls: [
      'Ölçülemez öznel bir “hikmeti” (örneğin mutlak kolaylık duygusunu) münzabit “illet” yerine koyarak kıyas yapmak.',
      'Açık nassla sabit bir hükmü “maslahat” adına keyfî biçimde geçersiz kılmak (mülğâ maslahat).',
    ],
    keyReferences: [
      'Âmidî, el-İhkâm fî Usûli’l-Ahkâm (Kıyas ve mesâlikü’l-ille bölümü)',
      'Şâtıbî, el-Muvâfakât (Maslahat ve ta’lîl teorisi)',
      'Mustafa Ahmed ez-Zerkâ, el-İstislâh ve’l-Mesâlihu’l-Mürsele',
    ],
    caseApplications: {
      'elektronik-akit': {
        analysis:
          'Eşzamanlı çevrimiçi akit, meclis birliği bakımından telefonla konuşmaya ve aynı odada konuşmaya kıyas edilir; asenkron e-posta ise klasik fıkıhtaki “mükâtebe”ye (mektup ulaştığı meclis) kıyaslanır. Ticari örf (âdet) de bunu teyit eder.',
        outcome:
          'Kıyas ve ticari örf delilleriyle elektronik icap-kabulün hukukî bağlayıcılığı temellendirilir.',
      },
      'organ-nakli': {
        analysis:
          'Kıyas için birebir klasik asıl bulunmadığından mesâlih-i mürsele (canın korunması), istihsan bi’z-zarûre (zarurete dayalı istisna) ve klasik “ölünün karnından canlı bebeği kurtarma” meselesine kıyas işletilir.',
        outcome:
          'Zaruret ve canı koruma maslahatı, ticarî olmamak kaydıyla naklin cevazına güçlü usûlî zemin oluşturur.',
      },
    },
  },
  {
    id: 'makasid-kaide',
    stepNumber: '06',
    shortTitle: 'Makâsıd ve Kaideler',
    title: 'Fıkhî Kaideler ve Makâsıd-ı Şerîa Denetimi',
    arabicTitle: 'العرض على القواعد الفقهية ومقاصد الشريعة',
    phase: 'İstinbat ve Denetim',
    summary:
      'Ulaşılan ön hükmü İslam hukukunun beş temel gayesi (Zarûrât-ı Hamse), beş küllî kaide (Kavâid-i Külliyye) ve uygulamanın doğuracağı sonuçlar (İ’tibârü’l-Meâl) açısından denetlemek.',
    classicalMaxim: {
      text: 'النظر في مآلات الأفعال معتبر مقصود شرعًا',
      meaning: 'Fiillerin doğuracağı sonuçları (meâlâtı) gözetmek, şer’an muteber ve maksut bir esastır.',
      source: 'Ebû İshâk eş-Şâtıbî, el-Muvâfakât',
    },
    checklistItems: [
      {
        id: 'c6-1',
        label: 'Zarûrât-ı Hamse ve mertebe testi',
        detail:
          'Hükmün din, can, akıl, nesil ve mal değerlerinden hangisine hizmet ettiğini; zarûriyyât–hâciyyât–tahsîniyyât sıralamasındaki yerini belirleyin.',
      },
      {
        id: 'c6-2',
        label: 'Beş küllî kaide ile çapraz kontrol',
        detail:
          'Niyet/maksat (md. 2), yakîn–şek (md. 4), meşakkat–teysîr (md. 17), zararın izalesi (md. 20) ve örf (md. 36) kaideleriyle tutarlılığı ölçün.',
      },
      {
        id: 'c6-3',
        label: 'Muvâzene (maslahat–mefsedet) ve Meâlât (sonuç) analizi',
        detail:
          'Hükmün fiilen uygulanması hâlinde suistimal, ağır zarar veya toplum düzenini bozma riski (sedd-i zerâi’) doğurup doğurmadığını denetleyin.',
      },
    ],
    usulPrinciples: [
      'Der’ü’l-mefâsid evlâ min celbi’l-menâfi’ (Zararın önlenmesi fayda sağlamaktan önceliklidir — Mecelle md. 30)',
      'ez-Zararü’l-eşeddü yüzâlü bi’z-zarari’l-ehaff (Ağır zarar hafif zararla giderilir — Mecelle md. 27)',
      'el-Meşakkatü teclibü’t-teysîr & İ’tibârü’l-Meâl (Sonuçları gözetme ilkesi)',
    ],
    pitfalls: [
      'Küllî bir fıkıh kaidesini (örneğin “Zaruretler mahzurları mübah kılar”) sınır ve istisnalarını gözetmeden mutlak delil olarak kullanmak.',
      'Makâsıd söylemini usûl disiplininden kopararak keyfî ve metinsiz yorumlara dönüştürmek.',
    ],
    keyReferences: [
      'Şâtıbî, el-Muvâfakât (Makâsıd ve Meâlât ciltleri)',
      'İzz b. Abdüsselâm, Kavâidü’l-Ahkâm fî Mesâlihi’l-Enâm',
      'Mecelle-i Ahkâm-ı Adliyye (Md. 1–100) ve Ali Haydar Efendi, Dürerü’l-Hükkâm',
    ],
    decisionGate: {
      question: 'Ön hüküm Makâsıd-ı Şerîa, küllî kaideler ve meâlât (sonuç) denetiminden geçti mi?',
      yesPath: '07. Aşama: Mukayeseli Tercih ve Vakıaya İnzâl (Tahkîku’l-Menât)',
      noPath: '05. Aşamaya dönerek istihsan, sedd-i zerâi’ veya kayıt/istisna ile revize et',
    },
    caseApplications: {
      'elektronik-akit': {
        analysis:
          'Malın korunması (hıfzü’l-mâl) ve ticarette kolaylık (teysîr) makâsıdı elektronik ticareti destekler; ancak siber dolandırıcılık ve belirsizlik (garar) mefsedetine karşı açık bilgi, cayma hakkı ve güvenlik doğrulaması şart koşulur.',
        outcome:
          'Akit sahih görülürken tüketiciyi koruyan şeffaflık ve teyit kayıtları sedd-i zerâi’ gereği hükme eklenir.',
      },
      'organ-nakli': {
        analysis:
          'Canın korunması (hıfzü’n-nefs) zarûrât mertebesindedir ve “ağır zarar hafif zararla giderilir” kaidesi işler; ancak meâlât denetimi, organ ticaretine ve yoksulların istismarına yol açmamak için maddî bedelin kesin yasağını (sedd-i zerâi’) zorunlu kılar.',
        outcome:
          'Cevaz hükmü; bedelsizlik, vericiye hayatî zarar gelmemesi ve bağımsız tıbbî kurul onayı şartlarıyla sınırlandırılır.',
      },
    },
  },
  {
    id: 'tercih-inzal',
    stepNumber: '07',
    shortTitle: 'Tercih ve İnzâl',
    title: 'Mukayeseli Tercih ve Vakıaya İnzâl (Tahkîku’l-Menât)',
    arabicTitle: 'الترجيح المقارن وتحقيق المناط',
    phase: 'Tercih ve Hüküm',
    summary:
      'Farklı mezhep ve âlimlerin görüşlerini delil kuvveti, usûl tutarlılığı ve zaman–mekân şartları bakımından objektif biçimde tartmak; soyut hükmü somut olaya indirgemek (tahkîku’l-menât).',
    classicalMaxim: {
      text: 'لا يُنكر تغيّر الأحكام بتغيّر الأزمان',
      meaning: 'Örfe ve maslahata dayalı hükümlerin zamanın değişmesiyle değişmesi inkâr olunamaz.',
      source: 'Mecelle-i Ahkâm-ı Adliyye, Madde 39',
    },
    checklistItems: [
      {
        id: 'c7-1',
        label: 'Deliller arası objektif tercih (Muvâzenetü’l-Edille)',
        detail:
          'Her mezhebin delilini en güçlü hâliyle sunun; itirazları (münâkaşa) ve cevapları adil biçimde karşılaştırarak râcih görüşü gerekçelendirin.',
      },
      {
        id: 'c7-2',
        label: 'Telfîk (tutarsız birleştirme) kontrolü',
        detail:
          'Farklı mezheplerden parçalar seçerken, hiçbir müctehidin geçerli saymayacağı iç çelişkili bir karma hüküm (telfîk) oluşmadığından emin olun.',
      },
      {
        id: 'c7-3',
        label: 'Tahkîku’l-Menât (Somut vakıaya uygulama)',
        detail:
          'Soyut fıkhî hükmün şartlarının ve mânilerinin eldeki somut olayda, kişi/kurumda ve mevcut mevzuat ortamında gerçekten tahakkuk edip etmediğini test edin.',
      },
    ],
    usulPrinciples: [
      'Tahkîku’l-Menâti’l-Hâss (Genel hükmün ferdi vakıaya ince ayarı)',
      'Sâbitât (Değişmeyen nassî hükümler) – Müteğayyirât (Örf ve maslahata bağlı değişebilir hükümler) ayrımı',
      'İnsaf ve İlmî Tarafsızlık (Mezhep taassubu veya keyfî ruhsat takibinden kaçınma)',
    ],
    pitfalls: [
      'Mezhep görüşlerini delillerini incelemeden yalnızca “çoğunluk böyle dedi” veya “en kolayı budur” (tetebbuu’r-ruhas) diyerek tercih etmek.',
      'Değişmeyen taabbüdî hükümleri “zamanın değişmesi” kaidesiyle esnetmeye çalışmak.',
    ],
    keyReferences: [
      'Yûsuf el-Karadâvî, İslam Hukukunda İctihad (el-İctihâd fi’ş-Şerîati’l-İslâmiyye)',
      'Hayrettin Karaman, İslam Hukukunda İctihad',
      'Abdülkerîm Zeydân, el-Vecîz fî Usûli’l-Fıkh',
    ],
    caseApplications: {
      'elektronik-akit': {
        analysis:
          'Hanefî ve Mâlikîlerin meclis ve örf esnekliği ile Şâfiîlerin meclis muhayyerliği hassasiyeti karşılaştırılır; dijital platformlarda “sipariş onayı” anına kadar geri dönme hakkı ile her iki hassasiyet dengelenir.',
        outcome:
          'Klasik satış akdi ile e-ticaret mevzuatındaki mesafeli satış şartları uyumlu hâle getirilerek somut uygulamaya indirgenir.',
      },
      'organ-nakli': {
        analysis:
          'Cevaz veren çağdaş cumhur (İslam Fıkıh Akademisi, DİYK) ile ihtiyatla men eden âlimlerin (Şa’râvî, Bûtî’nin kayıtları) delilleri tartılır; zaruretin somut hastada gerçekten var olup olmadığı tahkîk edilir.',
        outcome:
          'Hayatî zaruret + tıbbî onay + rıza bileşeniyle kayıtlı cevaz görüşü râcih olarak benimsenir.',
      },
    },
  },
  {
    id: 'hukum-tahrir',
    stepNumber: '08',
    shortTitle: 'Hüküm ve Raporlama',
    title: 'Hüküm İnşası, Kayıtların Belirlenmesi ve Akademik Raporlama',
    arabicTitle: 'إصدار الحكم والتقييد والتحرير العلمي',
    phase: 'Tercih ve Hüküm',
    summary:
      'Ulaşılan neticeyi teklîfî ve vaz’î hüküm terminolojisiyle açıkça formüle etmek; geçerlilik şartlarını, istisnalarını ve kaynak künyelerini akademik standartlara (İSNAD) uygun biçimde raporlamak.',
    classicalMaxim: {
      text: 'الضرورات تقدّر بقدرها',
      meaning: 'Zaruretler kendi miktarlarınca takdir olunur; istisnaî hüküm sınırını aşamaz.',
      source: 'Mecelle-i Ahkâm-ı Adliyye, Madde 22',
    },
    checklistItems: [
      {
        id: 'c8-1',
        label: 'Teklîfî ve Vaz’î hüküm netliği',
        detail:
          'Sonucun farz/vacip/mendup/mübah/mekruh/haram (teklîfî) ve sahih/fâsid/bâtıl (vaz’î) niteliğini açık bir dille ifade edin.',
      },
      {
        id: 'c8-2',
        label: 'Şartlar, istisnalar ve uygulama sınırları',
        detail:
          'Hükmün hangi şartlar altında geçerli olduğunu ve hangi hâllerde değişeceğini (mâniler ve istisnalar) madde madde yazın.',
      },
      {
        id: 'c8-3',
        label: 'Akademik yapı ve İSNAD atıf kontrolü',
        detail:
          'Çalışmayı “Giriş & Tasavvur → Literatür & Mahall-i Nizâ’ → Deliller & Münâkaşa → Tercih & Sonuç” düzeninde ve tam cilt/sayfa künyeleriyle tamamlayın.',
      },
    ],
    usulPrinciples: [
      'Teklîfî Hüküm (Vücûb, Nedb, İbâha, Kerâhet, Tahrîm) ve Vaz’î Hüküm (Sebep, Şart, Mâni, Sıhhat, Butlan)',
      'Hükmün Kayıtlandırılması (Takyîd ve İstisnâ Disiplini)',
      'İlmî Emanet ve Akademik Şeffaflık (İSNAD 2. Edisyon Atıf Sistemi)',
    ],
    pitfalls: [
      'Gerekçesiz ve şartsız mutlak “caizdir / haramdır” ifadeleriyle hükmün sınırlarını belirsiz bırakmak.',
      'Klasik kaynakların yalnızca adını yazıp tahkik, cilt, sayfa veya bâb bilgisini eksik bırakmak.',
    ],
    keyReferences: [
      'İSNAD Atıf Sistemi (2. Edisyon) — İlahiyat ve Sosyal Bilimler Standartları',
      'TDV İslâm Ansiklopedisi Metodoloji ve Fıkıh Maddeleri',
      'İbrahim Kâfi Dönmez, İslam Hukukunda Kaynak Kavramı ve Güncel Meseleler',
    ],
    caseApplications: {
      'elektronik-akit': {
        analysis:
          'Sonuç raporu: Genel ticarî satışlar için “sahih ve lâzım” (vaz’î) / “mübah” (teklîfî); altın-döviz gibi sarf akitlerinde ise anlık hesap transferiyle hükmî kabz şartına bağlanır.',
        outcome:
          'Net hüküm, şartlar listesi (kimlik doğrulama, malın vasıfları, cayma süresi) ve 4 mezhep atıflarıyla akademik rapor tamamlanır.',
      },
      'organ-nakli': {
        analysis:
          'Sonuç raporu: 6 kesin şart (hayatî zaruret, başka tedavi olmaması, vericinin zarar görmemesi veya beyin ölümü tespiti, rıza/vasiyet, bedelsizlik, uzman kurul onayı) ile “caiz”, organ ticareti ve nesep karıştıran üreme nakilleri “haram” olarak formüle edilir.',
        outcome:
          'Teklîfî hüküm, hukukî/tıbbî kayıtlar ve uluslararası fıkıh konseyi kararlarına atıflarla çalışma nihayete erdirilir.',
      },
    },
  },
];

export const USUL_METHODOLOGY_PRINCIPLES: MethodologyPrinciple[] = [
  {
    id: 'p-delalet-dortlu',
    code: 'USP-01',
    group: 'Lafzî Delâlet ve Yorum',
    title: 'Hanefî Dörtlü Delâlet Sistemi (İbare, İşaret, Delâlet, İktiza)',
    arabic: 'دلالة العبارة والإشارة والنص والاقتضاء',
    definition:
      'Nassın lafzından hüküm çıkarma derecelerini belirleyen dört aşamalı yorum sistemidir. Hiyerarşik olarak ibâre > işâret > delâletü’n-nass > iktizâ sırası gözetilir.',
    applicationRule:
      'Önce nassın asıl sevk ediliş gayesi olan ibâreye bakılır; iki delâlet çatışırsa daha üst basamaktaki delâlet tercih edilir.',
    example:
      'Bakara 2/275 (“Allah alışverişi helal, faizi haram kıldı”) ayeti ibâresiyle bey’in helalliğine, işâretiyle bey’ ile ribâ arasındaki mahiyet farkına delâlet eder.',
    madhhabNote:
      'Mütekellimîn (Şâfiî, Mâlikî, Hanbelî) usulünde bu sistem Mantûk ve Mefhûm (muvâfakat ve muhâlefet) başlıkları altında işlenir.',
  },
  {
    id: 'p-amm-hass',
    code: 'USP-02',
    group: 'Lafzî Delâlet ve Yorum',
    title: 'Âmm–Hâss ve Mutlak–Mukayyed İlişkisi',
    arabic: 'العام والخاص والمطلق والمقيّد',
    definition:
      'Genel kapsamlı bir lafız (âmm) özel bir delille (hâss) sınırlandırılabilir (tahsîs); kayıtsız bir lafız (mutlak) aynı hüküm ve sebepte kayıtlı olana (mukayyed) hamledilir.',
    applicationRule:
      'Bir konuda genel hüküm veren ayet veya hadise rastlandığında, onu daraltan veya kayıtlayan özel bir nass olup olmadığı mutlaka taranmalıdır.',
    example:
      '“Ölü hayvan eti haramdır” âmm hükmü, deniz hayvanlarını istisna eden sahih hadisle tahsis edilmiştir.',
    madhhabNote:
      'Hanefîler âmm lafzın delâletini kat’î saydığı için haber-i vâhid ile ilk tahsiste ihtiyatlı davranırken, Cumhur âmmı zannî kabul edip haber-i vâhid ile tahsisi caiz görür.',
  },
  {
    id: 'p-emir-nehiy',
    code: 'USP-03',
    group: 'Lafzî Delâlet ve Yorum',
    title: 'Emir ve Nehiy Sîgalarının Karîne ile Yorumlanması',
    arabic: 'دلالة الأمر والنهي بالقرائن',
    definition:
      'Şer’î hitaptaki emir kipi aksi yönde bir karîne (sârif) bulunmadıkça vücûb (farz/vacip), nehiy kipi ise tahrîm (haram) ifade eder.',
    applicationRule:
      'Bir emri mendup/mübah veya bir yasağı tenzîhen mekruh sayabilmek için mutlaka nassî, bağlamsal veya icmâî bir karîne (sârif) gösterilmelidir.',
    example:
      'Bakara 2/282’deki borcun yazılması emri, devamındaki “birbirinize güvenirseniz...” ifadesi ve sahabe uygulaması karînesiyle Cumhur tarafından nedb (tavsiye) olarak anlaşılmıştır.',
  },
  {
    id: 'p-tearuz-cem',
    code: 'USP-04',
    group: 'Teâruz ve Tercih',
    title: 'Zahirî Teâruzda Öncelik: Cem’ ve Te’lîf',
    arabic: 'الجمع والتوفيق بين الأدلة المتعارضة',
    definition:
      'Şer’î nasslar arasında gerçek bir çelişki bulunmaz; çelişki müctehidin zihninde zahirî olarak belirir. Mümkün oldukça iki delilin de farklı bağlam veya mertebelerde geçerli kılınması (cem’) esastır.',
    applicationRule:
      'Delillerden birini tamamen devre dışı bırakmadan önce; genel–özel, mutlak–mukayyed veya farklı hâller (vücûb–nedb) üzerinden uzlaştırma yolu aranır.',
    example:
      'Şahitlik ve yeminle ilgili farklı rivayetlerin, hak türlerine (malî haklar vs. had cezaları) göre cem’ edilmesi.',
    madhhabNote:
      'Cumhur sıralaması: Cem’ → Nesih → Tercih → Tesâkut. Hanefî sıralaması: Nesih → Tercih → Cem’ → Tesâkut.',
  },
  {
    id: 'p-nesih-sart',
    code: 'USP-05',
    group: 'Teâruz ve Tercih',
    title: 'Nesih İddiasının Sıkı İspat Şartları',
    arabic: 'شروط ثبوت النسخ',
    definition:
      'Bir şer’î hükmün daha sonra gelen bir şer’î delille yürürlükten kaldırılmasıdır. Nesih ancak vahiy döneminde gerçekleşir ve kesin tarihî bilgi gerektirir.',
    applicationRule:
      'İki nass arasında cem’ mümkünken veya nüzûl/vürûd tarihi kesin bilinmeden nesih iddiasında bulunulamaz; nesihte zanna değil tarihî isbata itibar edilir.',
    example:
      'Kıblenin Mescid-i Aksâ’dan Kâbe’ye çevrilmesi ve vasiyet/miras düzenlemelerinin tarih sırasının kesin nasslarla sabit olması.',
  },
  {
    id: 'p-tercih-kriterleri',
    code: 'USP-06',
    group: 'Teâruz ve Tercih',
    title: 'Sened, Metin ve Haricî Karînelere Göre Tercih',
    arabic: 'مرجّحات السند والمتن والأمر الخارجي',
    definition:
      'Cem’ ve nesih mümkün olmadığında, iki delilden hangisinin daha kuvvetli olduğunu tespit etmek için usûlde belirlenmiş nesnel üstünlük ölçütleridir.',
    applicationRule:
      'Râvînin fakih olması, olayı bizzat yaşamış olması, lafzın hakikat anlamını taşıması ve başka bir genel nass veya makâsıdla desteklenmesi tercih sebebidir.',
    example:
      'İhramlı iken nikâh meselesinde Hz. Meymûne’nin bizzat kendi nikâhına dair rivayetinin, hadiseye dışarıdan tanık olan rivayete tercih edilmesi.',
  },
  {
    id: 'p-illet-hikmet',
    code: 'USP-07',
    group: 'Ta’lîl, Kıyas ve Makâsıd',
    title: 'İllet ile Hikmet Arasındaki Temel Ayrım',
    arabic: 'الفرق بين العلّة والحكمة',
    definition:
      'İllet, hükmün kendisine bağlandığı açık, ölçülebilir (münzabit) ve başkasına aktarılabilir vasıftır; hikmet ise hükmün arkasındaki nihai fayda ve gayedir.',
    applicationRule:
      'Kıyas daima ölçülebilir “illet” üzerine kurulur; kişiden kişiye değişen “hikmet” tek başına kıyasın dayanağı yapılamaz.',
    example:
      'Seferde namazların kısaltılmasının hikmeti yolculuk meşakkati, illeti ise belirli mesafeye yolculuk (sefer) hâlidir; konforlu yolculukta da hüküm illet sebebiyle devam eder.',
  },
  {
    id: 'p-menat-uclu',
    code: 'USP-08',
    group: 'Ta’lîl, Kıyas ve Makâsıd',
    title: 'Menât İşlemleri: Tahrîc, Tenkîh ve Tahkîku’l-Menât',
    arabic: 'تخريج وتنقيح وتحقيق المناط',
    definition:
      'İlletin nass içinden çıkarılması (tahrîc), ilgisiz vasıflardan ayıklanması (tenkîh) ve somut yeni olayda mevcut olup olmadığının doğrulanması (tahkîk) aşamalarıdır.',
    applicationRule:
      'Özellikle çağdaş fıkıh araştırmalarında en kritik basamak “tahkîku’l-menât”tır; zira genel hükmün eldeki yeni vakıaya uyup uymadığı burada kesinleşir.',
    example:
      'Sarhoş edici maddenin (iskâr) illet olarak tespiti tahrîc; yeni bir kimyasal maddenin laboratuvar raporuyla sarhoş ediciliğinin tespiti ise tahkîku’l-menâttır.',
  },
  {
    id: 'p-makasid-mertebe',
    code: 'USP-09',
    group: 'Ta’lîl, Kıyas ve Makâsıd',
    title: 'Makâsıd Hiyerarşisi (Zarûriyyât, Hâciyyât, Tahsîniyyât)',
    arabic: 'مراتب المقاصد الشرعية',
    definition:
      'Şerîatın korumayı amaçladığı maslahatlar önem sırasına göre zarûrî (hayatî), hâcî (genel kolaylık) ve tahsînî (estetik/kemal) olmak üzere üç tabakaya ayrılır.',
    applicationRule:
      'İki maslahat çatıştığında zarûrî olan hâcî ve tahsînîye, umumî maslahat hususî maslahata, kesin zarar ise muhtemel faydaya takdim edilir.',
    example:
      'Tıbbî tedavi zarureti (canın korunması / zarûrî) sebebiyle avret mahallinin hekime açılmasına (tahsînî/hâcî sınır) ruhsat verilmesi.',
  },
  {
    id: 'p-kaynak-hiyerarsi',
    code: 'USP-10',
    group: 'Akademik Etik ve Kaynak Kritiği',
    title: 'Birincil Kaynak Hiyerarşisi ve Mezhep İçi Tercih Istılahları',
    arabic: 'مراتب المصادر ومصطلحات الترجيح المذهبي',
    definition:
      'Her mezhebin kendi kurucu metinleri, şerhleri, hâşiyeleri ve fetva kitapları arasında tarihî bir otorite sıralaması ve özel tercih terminolojisi vardır.',
    applicationRule:
      'Bir mezhebin görüşünü tespit ederken mutemed (müftâ-bih) kaynaklara öncelik verin; Hanefîlerde “zâhirü’r-rivâye / el-fetvâ aleyh”, Şâfiîlerde “el-esah / el-mu’temed”, Mâlikîlerde “el-meşhûr”, Hanbelîlerde “es-sahîh mine’l-mezheb” kayıtlarını gözetin.',
    example:
      'Hanefî mezhebinde İbn Âbidîn’in Reddü’l-Muhtâr’ındaki tercih kaydını, erken dönemdeki tekil bir nâdirü’r-rivâye görüşünden ayırt etmek.',
  },
  {
    id: 'p-telfik-insaf',
    code: 'USP-11',
    group: 'Akademik Etik ve Kaynak Kritiği',
    title: 'İlmî İnsaf, Telfîkten Kaçınma ve Anakronizm Kontrolü',
    arabic: 'الإنصاف العلمي واجتناب التلفيق',
    definition:
      'Akademik fıkıh araştırması, önceden belirlenmiş bir sonucu delillere zorla onaylatmak değil, delillerin götürdüğü istikameti dürüstçe raporlamaktır.',
    applicationRule:
      'Muhalif görüşün delillerini zayıflatmadan eksiksiz aktarın; farklı mezheplerden tutarsız parçaları birleştiren telfîkten ve modern kavramları klasik metinlere zorla yüklemekten kaçının.',
    example:
      'Bir nikâh akdinde veli şartını Hanefîlerden, şahit şartını Mâlikîlerden alıp hiçbir mezhebin sahih görmeyeceği bir karma işlem üretmemek.',
  },
  {
    id: 'p-isnad-raporlama',
    code: 'USP-12',
    group: 'Akademik Etik ve Kaynak Kritiği',
    title: 'İSNAD Standartlarında Tahric ve Akademik Yazım Planı',
    arabic: 'التوثيق الأكاديمي ومنهجية التحرير',
    definition:
      'Fıkıh araştırmasının denetlenebilir ve tekrar edilebilir olması için ayet, hadis, klasik metin ve çağdaş literatür atıflarının eksiksiz künye disipliniyle sunulmasıdır.',
    applicationRule:
      'Klasik eserlerde müellif (vefat hicrî/miladî), eser adı, tahkik/baskı, cilt ve sayfa bilgisini verin; ayetlerde sûre/ayet numarası, hadislerde kaynak/kitap/bâb/rakam belirtin.',
    example:
      'Ebû Bekr Şemsü’l-eimme es-Serahsî, el-Mebsût (Beyrut: Dârü’l-Ma’rife, 1414/1993), XII, 138.',
  },
];
