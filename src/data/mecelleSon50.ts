import type { MecelleKaide } from '../types/fiqh';

export const MECELLE_51_100: MecelleKaide[] = [
  {
    id: 'kaide-51',
    articleNumber: 51,
    isGrandMaxim: false,
    cluster: 'Tasarruf ve Tâbiiyyet',
    arabicText: 'الساقط لا يعود',
    turkishText: 'Sâkıt olan şey avdet etmez.',
    modernMeaning:
      'Usulüne uygun biçimde düşmüş, feragat edilmiş veya sona ermiş bir hak sonradan tek taraflı iradeyle geri canlandırılamaz.',
    commentary:
      'Hukukî kesinliği koruyan temel ilkedir. Borçluyu kesin biçimde ibra eden alacaklı veya şuf’a (önalım) hakkından vazgeçen komşu, pişman olup "ibradan döndüm" diyemez.',
    exceptions: [
      'Geçici bir engel yüzünden askıda kalan haklar (md. 24) sâkıt olmuş sayılmaz; engel kalkınca geri döner.',
    ],
    applications: [
      {
        context: 'Alacaktan Feragat (İbra)',
        detail:
          'Alacaklı borçlusunu kesin olarak ibra ettikten sonra aynı borcu yeniden dava edemez.',
      },
    ],
    relatedMeseleIds: [],
  },
  {
    id: 'kaide-52',
    articleNumber: 52,
    isGrandMaxim: false,
    cluster: 'Tasarruf ve Tâbiiyyet',
    arabicText: 'إذا بطل الشيء بطل ما في ضمنه',
    turkishText: 'Bir şey bâtıl oldukta anın zımnındaki şey dahi bâtıl olur.',
    modernMeaning:
      'Asıl sözleşme veya hukukî işlem geçersiz (bâtıl) sayıldığında, onun parçası olarak içinde yer alan bağlı hükümler ve ibra kayıtları da geçersiz olur.',
    commentary:
      'Hukukî işlemlerin bütünlüğü prensibidir. Geçersiz bir sulh veya satım akdinin içinde yalnızca o akde bağlı olarak verilmiş taahhütler, asıl akdin iptaliyle birlikte düşer.',
    exceptions: [
      'Asıl sözleşmeden bağımsız olarak geçerli bir ikrar niteliği taşıyan açık borç kabulleri ayrık tutulabilir.',
    ],
    applications: [
      {
        context: 'Bâtıl Satım ve İçindeki Şartlar',
        detail:
          'Hukuken geçersiz bir satış akdinin parçası olarak konulan ödeme veya teslim şartları da kendiliğinden hükümsüz kalır.',
      },
    ],
    relatedMeseleIds: [],
  },
  {
    id: 'kaide-53',
    articleNumber: 53,
    isGrandMaxim: false,
    cluster: 'Tasarruf ve Tâbiiyyet',
    arabicText: 'إذا بطل الأصل يصار إلى البدل',
    turkishText: 'Aslın îfâsı kabil olmadığı hâlde bedeli îfâ olunur.',
    modernMeaning:
      'Bir borcun veya iade yükümlülüğünün aynen yerine getirilmesi imkânsız hâle geldiğinde, onun misli veya kıymeti (bedeli) ödenir.',
    commentary:
      'Tazminat ve ifa hukukunun temel telafi mekanizmasıdır. Gasp edilen veya kusurla telef edilen mal aynen geri verilemiyorsa, mislî mallarda misli, kıyemî mallarda ise değeri ödenir.',
    exceptions: [
      'Asıl malın bizzat mevcut ve iadesinin mümkün olduğu durumlarda, mal sahibinin rızası olmadan bedel ödemeye geçilemez.',
    ],
    applications: [
      {
        context: 'Telef Olan Emanet veya Gasp Malı',
        detail:
          'Tazminle sorumlu kişinin elinde yok olan eşyanın aynen iadesi imkânsız olduğundan güncel piyasa değeri ödenir.',
      },
    ],
    relatedMeseleIds: [],
  },
  {
    id: 'kaide-54',
    articleNumber: 54,
    isGrandMaxim: false,
    cluster: 'Tasarruf ve Tâbiiyyet',
    arabicText: 'يغتفر في التوابع ما لا يغتفر في غيرها',
    turkishText: 'Bizzat tecviz olunmayan şey bi’t-teba’ tecviz olunabilir.',
    modernMeaning:
      'Tek başına müstakil bir sözleşmeye konu olması caiz görülmeyen bazı unsurlar, asıl bir akde bağlı ve ikincil (teb’î) olduklarında geçerli sayılabilir.',
    commentary:
      'Ticari hayatta kolaylık sağlayan ince bir fıkıh prensibidir. Örneğin bir bina veya arazi satıldığında, tek başına satımı belirsizlik (garar) doğuran eklentiler ve geçiş hakları asla tabi olarak satışa dâhil edilebilir.',
    exceptions: [
      'Kesin haram olan unsurlar (ribâ gibi) ikincil ve bağlı kılınsa dahi meşru hâle gelmez.',
    ],
    applications: [
      {
        context: 'Karma Sözleşmeler ve Eklentiler',
        detail:
          'Tek başına satımı belirsiz sayılan gömülü yazılım parçalarının veya binadaki tesisat haklarının ana varlıkla birlikte devredilmesi.',
      },
    ],
    relatedMeseleIds: ['istisna-akdi'],
  },
  {
    id: 'kaide-55',
    articleNumber: 55,
    isGrandMaxim: false,
    cluster: 'Tasarruf ve Tâbiiyyet',
    arabicText: 'يغتفر في البقاء ما لا يغتفر في الابتداء',
    turkishText: 'İbtidâen tecviz olunmayan şey bekâen tecviz olunabilir.',
    modernMeaning:
      'Bir sözleşmenin veya hukukî durumun başlangıçta kurulmasına engel sayılan bazı eksiklikler, kurulmuş bir ilişkinin devamı (bekâ) aşamasında hoşgörüyle karşılanabilir.',
    commentary:
      'Mevcut hukukî ilişkileri ve sözleşme istikrarını korumayı hedefler. Kuruluşta (ibtidâ) sıkı aranan şartlar, sonradan ortaya çıkan ârızî durumlarda akdi hemen yıkmak için kullanılmaz.',
    exceptions: [
      'Akdin devamını kesin olarak imkânsız kılan aslî haramlık veya tam ehliyet kaybı gibi hâllerde devamlılık korunamaz.',
    ],
    applications: [
      {
        context: 'Hisseli Hibe ve Kira Devamı',
        detail:
          'Başlangıçta bölünmemiş pay (şâyi hisse) hibesi Hanefîde caiz görülmezken, tam hibe edildikten sonra bir kısmının geri alınmasıyla kalan hissenin hibesi devam eder.',
      },
    ],
    relatedMeseleIds: [],
  },
  {
    id: 'kaide-56',
    articleNumber: 56,
    isGrandMaxim: false,
    cluster: 'Tasarruf ve Tâbiiyyet',
    arabicText: 'البقاء أسهل من الابتداء',
    turkishText: 'Bekâ ibtidâdan esheldir.',
    modernMeaning:
      'Mevcut bir hukukî bağı, mülkiyeti veya sözleşmeyi sürdürmek (bekâ), onu sıfırdan kurmaktan (ibtidâ) daha kolay şartlara tabidir.',
    commentary:
      'Elli beşinci maddenin genel hukuk mantığıyla ifadesidir. Toplumsal ve iktisadî istikrarı korumak için mevcut olanı devam ettirmek, yeni bir hak veya statü kurmaktan daha az şeklî engel taşır.',
    exceptions: [
      'Süresi dolmuş ve yenilenmesi yeni bir irade beyanına bağlı akitlerde yeni kuruluş şartları aranır.',
    ],
    applications: [
      {
        context: 'Vakıf ve Şirket İstikrarı',
        detail:
          'Kurulmuş bir ortaklığın veya kira ilişkisinin ârızî ufak değişikliklere rağmen sürdürülmesi.',
      },
    ],
    relatedMeseleIds: [],
  },
  {
    id: 'kaide-57',
    articleNumber: 57,
    isGrandMaxim: false,
    cluster: 'Tasarruf ve Tâbiiyyet',
    arabicText: 'لا يتم التبرع إلا بالقبض',
    turkishText: 'Teberru ancak kabz ile tamam olur.',
    modernMeaning:
      'Hibe, sadaka ve ödünç (âriyet) gibi karşılıksız kazandırma (teberru) işlemleri, malın fiilen veya hükmen teslim alınmasıyla (kabz) kesinleşir.',
    commentary:
      'Karşılıksız işlemlerde bağışlayanın son bir kez düşünmesini ve mülkiyet devrinin netleşmesini sağlar. Teslim gerçekleşmeden önce bağışlayan, bağış sözünden dönebilir.',
    exceptions: [
      'Mâlikî mezhebi ve bazı özel vakıf/vasiyet durumlarında tek başına sözleşme beyanı bağlayıcılık doğurabilir; ayrıca mal zaten bağışlananın elindeyse yeni bir kabz gerekmez.',
    ],
    applications: [
      {
        context: 'Hibe ve Dijital Transfer',
        detail:
          'Bir kimse bir eşyayı veya parayı bağışladığını söylese, teslim (veya hesap transferi ile hükmen kabz) gerçekleşmeden mülkiyet kesin olarak karşı tarafa geçmez.',
      },
    ],
    relatedMeseleIds: ['zekatta-temlik-sarti'],
  },
  {
    id: 'kaide-58',
    articleNumber: 58,
    isGrandMaxim: false,
    cluster: 'Tasarruf ve Tâbiiyyet',
    arabicText: 'التصرف على الرعية منوط بالمصلحة',
    turkishText: 'Ra’iyye yani tebaa üzerine tasarruf maslahata menuttur.',
    modernMeaning:
      'Kamu otoritesinin, vakıf yöneticisinin ve vekilin halk veya temsil ettiği kesim üzerindeki her tasarrufu mutlaka kamu yararına (maslahat) bağlıdır.',
    commentary:
      'İslam kamu hukuku ve idare hukukunun temel denetim ilkesidir. Yönetici, hâkim, vakıf mütevellisi veya yardım fonu idarecisi, kamu malı veya zekât/vakıf kaynakları üzerinde şahsî tercihle değil, yalnızca hak sahiplerinin menfaatine uygun tasarrufta bulunabilir.',
    exceptions: [
      'Kamu yararına aykırı ve keyfî tasarruflar hukuken geçersiz (nâfiz değil) kabul edilir.',
    ],
    applications: [
      {
        context: 'Vakıf ve Zekât Fonu Yönetimi',
        detail:
          'Hayır kurumlarının bağışlanan zekât ve vakıf fonlarını en verimli ve şeffaf biçimde hak sahiplerine ulaştırma yükümlülüğü.',
      },
    ],
    relatedMeseleIds: ['zekatta-temlik-sarti'],
  },
  {
    id: 'kaide-59',
    articleNumber: 59,
    isGrandMaxim: false,
    cluster: 'Tasarruf ve Tâbiiyyet',
    arabicText: 'الولاية الخاصة أقوى من الولاية العامة',
    turkishText: 'Velâyet-i hâssa velâyet-i âmmeden akvâdır.',
    modernMeaning:
      'Bir mal, çocuk veya vakıf üzerindeki özel yetki (velâyet-i hâssa), devlet veya hâkimin genel yetkisinden (velâyet-i âmme) önceliklidir.',
    commentary:
      'Özel yetkili bir veli, vasi veya vakıf mütevellisi mevcut ve görevini dürüstçe yapıyorken, hâkim onun yerine geçip o mal üzerinde doğrudan tasarrufta bulunamaz.',
    exceptions: [
      'Özel yetkili kişinin görevi kötüye kullanması, ihmal etmesi veya bulunmaması hâlinde kamu adına genel velâyet (hâkim) devreye girer.',
    ],
    applications: [
      {
        context: 'Vakıf Mütevellisi ve Velâyet',
        detail:
          'Bir vakfın meşru mütevellisi varken hâkimin onun izni olmadan vakıf malını kiraya verememesi; babanın sağlığında çocuğunun malında öncelikli temsil yetkisi.',
      },
    ],
    relatedMeseleIds: ['nikahta-velinin-izni'],
  },
  {
    id: 'kaide-60',
    articleNumber: 60,
    isGrandMaxim: false,
    cluster: 'Kelâm ve İrade Yorumu',
    arabicText: 'إعمال الكلام أولى من إهماله',
    turkishText: 'Kelâmın i’mâli ihmalinden evlâdır.',
    modernMeaning:
      'Bir sözleşme maddesine veya hukukî beyana geçerli bir anlam yüklemek mümkün olduğu sürece, o ifade yok sayılamaz (ihmal edilemez).',
    commentary:
      'Sözleşme ve kanun yorumunun altın kuralıdır. Akıllı ve reşit tarafların sözleşmeye yazdığı bir ifadenin boşuna söylenmediği varsayılır; geçerli bir hukukî sonuç verecek şekilde yorumlanır.',
    exceptions: [
      'İfade hiçbir hakikî veya mecazî geçerli anlama çekilemiyorsa 62. madde gereği ihmal edilir.',
    ],
    applications: [
      {
        context: 'Sözleşme ve Vakfiye Yorumu',
        detail:
          'Bir vasiyette veya ticari sözleşmede geçen muğlak bir madde, tarafların iradesini ayakta tutacak en makul anlamla yürürlüğe konur.',
      },
    ],
    relatedMeseleIds: [],
  },
  {
    id: 'kaide-61',
    articleNumber: 61,
    isGrandMaxim: false,
    cluster: 'Kelâm ve İrade Yorumu',
    arabicText: 'إذا تعذرت الحقيقة يصار إلى المجاز',
    turkishText: 'Mânâ-yı hakîkî müteazzir oldukta mecaza gidilir.',
    modernMeaning:
      'Bir ifadenin sözlükteki gerçek anlamıyla uygulanması imkânsız veya anlamsız hâle gelirse, yaygın ve makul mecazî anlamına başvurulur.',
    commentary:
      'On ikinci ve altmışıncı maddelerin birleşimidir. İfadeyi tamamen iptal etmek yerine geçerli mecazî anlamıyla ayakta tutar.',
    exceptions: [
      'Hakikî anlam kolaylıkla uygulanabiliyorken keyfî biçimde mecaza sapılamaz.',
    ],
    applications: [
      {
        context: 'Vasiyet ve Vakıfta "Evlat" Lafzı',
        detail:
          'Öz çocuğu kalmamış bir vakıf kurucusunun "evladıma vakfettim" ifadesinin, hakikî anlam imkânsız olduğu için mecazen torunlara hamledilmesi.',
      },
    ],
    relatedMeseleIds: [],
  },
  {
    id: 'kaide-62',
    articleNumber: 62,
    isGrandMaxim: false,
    cluster: 'Kelâm ve İrade Yorumu',
    arabicText: 'إذا تعذر إعمال الكلام يهمل',
    turkishText: 'Bir kelâmın i’mâli mümkün olmazsa ihmal olunur.',
    modernMeaning:
      'Ne hakikî ne de mecazî olarak hukuken geçerli bir anlam verilmesi mümkün olmayan ifadeler yok hükmünde sayılır.',
    commentary:
      'Altmışıncı maddenin doğal sınırıdır. Açıkça akla, vakıaya veya hukuka aykırı olup hiçbir geçerli sonuca bağlanamayan beyanlar dikkate alınmaz.',
    exceptions: [
      'Kısmen geçerli, kısmen geçersiz bir beyanda yalnızca geçersiz kısım ihmal edilir.',
    ],
    applications: [
      {
        context: 'İmkânsız İkrar',
        detail:
          'Kendisinden yaşça büyük bir kimse hakkında "bu benim öz çocuğumdur" şeklinde vakıaya aykırı ikrarın hukuken dikkate alınmaması.',
      },
    ],
    relatedMeseleIds: [],
  },
  {
    id: 'kaide-63',
    articleNumber: 63,
    isGrandMaxim: false,
    cluster: 'Kelâm ve İrade Yorumu',
    arabicText: 'ذكر بعض ما لا يتجزأ كذكر كله',
    turkishText: 'Mütecezzî olmayan bir şeyin bazısını zikretmek küllünü zikretmek gibidir.',
    modernMeaning:
      'Bölünmesi mümkün olmayan hukukî bir işlemin veya hakkın bir kısmından söz etmek, tamamını kapsayan sonuç doğurur.',
    commentary:
      'Talâk (boşama), şuf’a (önalım) veya kısastan af gibi bölünemez tasarruflarda "yarısını affettim" veya "yarım talâk" gibi ifadeler hukuken tam sonuç üretir.',
    exceptions: [
      'Bölünmesi mümkün olan para, mal veya hisse devrinde yalnızca belirtilen kısım hüküm doğurur.',
    ],
    applications: [
      {
        context: 'Bölünemez Haklar (Şuf’a ve Talâk)',
        detail:
          'Önalım hakkı sahibinin satışın yalnızca bir kısmından feragat etmesinin, hakkın tamamından vazgeçme sonucunu doğurması.',
      },
    ],
    relatedMeseleIds: ['sartli-ve-taliki-talak'],
  },
  {
    id: 'kaide-64',
    articleNumber: 64,
    isGrandMaxim: false,
    cluster: 'Kelâm ve İrade Yorumu',
    arabicText: 'المطلق يجري على إطلاقه ما لم يقم دليل التقييد نصا أو دلالة',
    turkishText:
      'Mutlak ıtlakı üzere cârî olur; eğer nassan yahut delâleten takyîd delili bulunmazsa.',
    modernMeaning:
      'Kayıtsız ve genel bırakılmış bir yetki veya sözleşme hükmü, açık bir kayıt ya da güçlü bir örfî sınır olmadıkça genişliği üzere uygulanır.',
    commentary:
      'Usûl-i fıkhın mutlak-mukayyed kuralının sözleşmeler hukukuna yansımasıdır. Kayıtsız vekâlet veren kişinin vekili, açık veya örfî bir sınır yoksa makul yetki içinde serbest hareket eder.',
    exceptions: [
      'Piyasa rayicinin çok dışında fahiş zarar (gabn-i fâhiş) doğuran işlemler delâleten kısıtlı kabul edilir.',
    ],
    applications: [
      {
        context: 'Genel Vekâlet Yetkisi',
        detail:
          'Belirli bir alıcı veya marka şartı koymadan "şu evi sat" diye verilen vekâlette vekilin herhangi bir makul alıcıya satabilmesi.',
      },
    ],
    relatedMeseleIds: [],
  },
  {
    id: 'kaide-65',
    articleNumber: 65,
    isGrandMaxim: false,
    cluster: 'Kelâm ve İrade Yorumu',
    arabicText: 'الوصف في الحاضر لغو وفي الغائب معتبر',
    turkishText: 'Hâzırdaki vasıf lağv ve gâibdeki vasıf muteberdir.',
    modernMeaning:
      'Sözleşme meclisinde göz önünde bulunan ve işaret edilen bir malın yanlış sıfatla anılması dikkate alınmaz; ancak mecliste bulunmayan mal için söylenen nitelikler bağlayıcıdır.',
    commentary:
      'Fiziken ortada duran malda bizzat işaret (müşâhede) esas alındığından dil sürçmesi akdi bozmaz; uzaktan veya katalogdan satılan malda ise beyan edilen her vasıf alıcının güven dayanağıdır.',
    exceptions: [
      'Mal mecliste olsa dahi dışarıdan bakmakla anlaşılamayan gizli teknik özelliklerde (motor gücü, yazılım lisansı) satıcının vasıf beyanı bağlayıcıdır.',
    ],
    applications: [
      {
        context: 'E-Ticaret ve Mesafeli Satışlar',
        detail:
          'İnternet üzerinden görülmeyen (gâib) bir ürün için ilan metninde belirtilen tüm teknik vasıfların satıcıyı bağlaması.',
      },
    ],
    relatedMeseleIds: ['selem-akdi-ve-standart-urun'],
  },
  {
    id: 'kaide-66',
    articleNumber: 66,
    isGrandMaxim: false,
    cluster: 'Kelâm ve İrade Yorumu',
    arabicText: 'السؤال معاد في الجواب',
    turkishText: 'Sual cevapta iade olunmuş addolunur.',
    modernMeaning:
      'Bir soruya verilen kısa "evet" veya "kabul" cevabı, sorunun bütün ayrıntılarını tekrar etmiş ve onaylamış sayılır.',
    commentary:
      'Sözleşme kurulmasında (icap-kabul) ve mahkeme sorgulamalarında pratiklik sağlar. Ayrıntılı bir teklife "kabul ettim" demek, teklifin tüm şartlarını benimsemektir.',
    exceptions: [
      'Cevap veren kişi belirli şartları hariç tuttuğunu açıkça beyan ederse yalnızca kabul ettiği kısım bağlayıcı olur.',
    ],
    applications: [
      {
        context: 'İcap-Kabul ve Dijital Onay',
        detail:
          'Sözleşme şartları okunduktan sonra "Kabul Ediyorum" beyanının tüm maddeleri tasdik hükmünde sayılması.',
      },
    ],
    relatedMeseleIds: [],
  },
  {
    id: 'kaide-67',
    articleNumber: 67,
    isGrandMaxim: false,
    cluster: 'Kelâm ve İrade Yorumu',
    arabicText: 'لا ينسب إلى ساكت قول ولكن السكوت في معرض الحاجة بيان',
    turkishText: 'Sâkite bir söz isnat olunmaz; lâkin ma’raz-ı hâcette sükût beyandır.',
    modernMeaning:
      'Susan kişiye kural olarak bir beyan veya kabul isnat edilemez; ancak konuşmanın hukuken gerekli olduğu özel durumlarda susmak onay (beyan) sayılır.',
    commentary:
      'Sessizliğin hukukî değerini hassas biçimde belirler. Kişi kendi malı yanında başkası satarken susmakla rıza göstermiş olmaz; fakat bekâr kızın evlilik izninde veya şuf’a hakkını öğrenip susmada sükût hukukî beyan yerine geçer.',
    exceptions: [
      'Korkutma (ikrah) veya konuşma imkânsızlığı altında susmak hiçbir zaman rıza sayılmaz.',
    ],
    applications: [
      {
        context: 'Teslim Alıp İtiraz Etmeme',
        detail:
          'Kendisinden beklenen açık itiraz süresi içinde malı kullanmaya devam edip susmanın zımnî kabul göstergesi sayılması.',
      },
    ],
    relatedMeseleIds: ['nikahta-velinin-izni'],
  },
  {
    id: 'kaide-68',
    articleNumber: 68,
    isGrandMaxim: false,
    cluster: 'Kelâm ve İrade Yorumu',
    arabicText: 'دليل الشيء في الأمور الباطنة يقوم مقامه',
    turkishText: 'Bir şeyin umûr-ı bâtınada delili ol şeyin makamına kaim olur.',
    modernMeaning:
      'İnsanların kalbindeki niyet ve içsel hâller gibi doğrudan bilinemeyen hususlarda, bunlara işaret eden dış ve objektif belirtiler (karîneler) esas alınır.',
    commentary:
      'Hukuk, iç dünyayı okuyamadığı için zâhirî göstergelerle (esbab-ı zâhire) hüküm verir. Kasıtla öldürmede kullanılan aletin öldürücü niteliği, içsel kastın objektif delili sayılır.',
    exceptions: [
      'Sırf zayıf şüpheler değil, kuvvetli ve açık dış göstergeler delil makamına geçer.',
    ],
    applications: [
      {
        context: 'Sözleşmede İrade ve Ceza Hukukunda Kasıt',
        detail:
          'İçsel rızanın dışa vuran imza/onay hareketiyle, haksız fiilde kastın fiilin işleniş biçimiyle tespit edilmesi.',
      },
    ],
    relatedMeseleIds: [],
  },
  {
    id: 'kaide-69',
    articleNumber: 69,
    isGrandMaxim: false,
    cluster: 'Kelâm ve İrade Yorumu',
    arabicText: 'الكتاب كالخطاب',
    turkishText: 'Mükâtebe muhâtaba gibidir.',
    modernMeaning:
      'Yazılı haberleşme (mektup, sözleşme metni, dijital ileti) yüz yüze sözlü konuşma (muhâtaba) gibi hukukî sonuç doğurur.',
    commentary:
      'Mesafeli akitlerin, yazılı ticari sözleşmelerin ve günümüzde e-posta ile dijital platform üzerinden kurulan hukukî işlemlerin klasik meşruiyet kaidesidir.',
    exceptions: [
      'Yazının kime ait olduğunda şüphe varsa imza, mühür veya güvenli kimlik doğrulaması aranır.',
    ],
    applications: [
      {
        context: 'Elektronik Sözleşmeler',
        detail:
          'Yazılı e-posta, dijital imza veya mesaj yoluyla yapılan icap ve kabulün yüz yüze yapılan akit gibi geçerli olması.',
      },
    ],
    relatedMeseleIds: ['orf-ve-hukumlerin-degismesi'],
  },
  {
    id: 'kaide-70',
    articleNumber: 70,
    isGrandMaxim: false,
    cluster: 'Kelâm ve İrade Yorumu',
    arabicText: 'الإشارات المعهودة للأخرس كالبيان باللسان',
    turkishText: 'Dilsizin işâret-i ma’hûdesi lisan ile beyan gibidir.',
    modernMeaning:
      'Konuşma engelli kimsenin herkesçe anlaşılan yerleşik işaretleri (işaret dili), sözlü irade beyanı gibi tam hukukî geçerliliğe sahiptir.',
    commentary:
      'Engelli bireylerin mülkiyet, evlilik, ticaret ve yargı önündeki haklarını koruyan kapsayıcı hukuk kaidesidir.',
    exceptions: [
      'Konuşma engelli kimse okuma-yazma biliyorsa, yazılı beyanın mı yoksa işaretin mi öncelikli olacağı hususunda bazı fıkıh mezhepleri yazılı beyanı daha güçlü görür.',
    ],
    applications: [
      {
        context: 'İşaret Diliyle Hukukî İşlem',
        detail:
          'Konuşma engelli kişinin alım-satım, nikâh veya mahkeme beyanlarını işaret diliyle geçerli biçimde kurabilmesi.',
      },
    ],
    relatedMeseleIds: [],
  },
  {
    id: 'kaide-71',
    articleNumber: 71,
    isGrandMaxim: false,
    cluster: 'İspat ve Yargılama',
    arabicText: 'يقبل قول المترجم مطلقا',
    turkishText: 'Tercümanın kavli her hususta kabul olunur.',
    modernMeaning:
      'Güvenilir ve ehil tercümanın aktardığı beyanlar, mahkemelerde ve hukukî işlemlerde geçerli kabul edilir.',
    commentary:
      'Farklı dilleri konuşan tarafların adalete erişimini güvence altına alır. Hanefî uygulamada tek güvenilir tercüman yeterli görülmüş; ceza gibi ağır davalarda birden fazla tercüman ihtiyat olarak tercih edilmiştir.',
    exceptions: [
      'Tercümanın tarafsızlığından veya dil yeterliliğinden şüphe duyulursa beyanına itibar edilmez.',
    ],
    applications: [
      {
        context: 'Yeminli Tercümanlık',
        detail:
          'Yabancı dildeki ticari sözleşmelerin veya mahkeme ifadelerinin yetkili tercüman aracılığıyla hükme esas alınması.',
      },
    ],
    relatedMeseleIds: [],
  },
  {
    id: 'kaide-72',
    articleNumber: 72,
    isGrandMaxim: false,
    cluster: 'İspat ve Yargılama',
    arabicText: 'لا عبرة بالظن البين خطؤه',
    turkishText: 'Hatâsı zâhir olan zanna itibar yoktur.',
    modernMeaning:
      'Yanlışlığı sonradan açıkça ortaya çıkan bir kanaate veya yanılgıya dayanılarak yapılan işlem geçerli sayılmaz ve düzeltilir.',
    commentary:
      'Borcu olmadığı hâlde borçlu zannederek para ödeyen kimsenin parasını geri alabilmesini (sebepsiz zenginleşmenin iadesi) sağlayan hakkaniyet kaidesidir.',
    exceptions: [
      'Hatanın ispatlanamadığı ve karşı tarafın meşru güveninin zedelendiği durumlarda ispat yükü hata iddia edene aittir.',
    ],
    applications: [
      {
        context: 'Yanlışlıkla Yapılan Ödeme',
        detail:
          'Borçlu olduğunu sanarak başkasının hesabına para gönderen kimsenin, borcun bulunmadığı anlaşıldığında parayı geri isteme hakkı.',
      },
    ],
    relatedMeseleIds: [],
  },
  {
    id: 'kaide-73',
    articleNumber: 73,
    isGrandMaxim: false,
    cluster: 'İspat ve Yargılama',
    arabicText: 'لا حجة مع الاحتمال الناشئ عن دليل',
    turkishText: 'Senede müstenid olan ihtimal ile hüccet yoktur.',
    modernMeaning:
      'Ciddi bir delile veya somut çıkar çatışmasına dayanan güçlü bir şüphe ihtimali varsa, sunulan beyan veya şahitlik kesin delil (hüccet) olmaz.',
    commentary:
      'Yargılamada tarafsızlığı korur. Örneğin ölüm hastalığındaki bir kişinin diğer mirasçıları dışlayarak tek bir mirasçısına borç ikrarında bulunması, kayırma şüphesi (töhmet) taşıdığı için tek başına hüccet sayılmaz.',
    exceptions: [
      'Somut bir dayanağı olmayan sırf vehim ve soyut ihtimaller (md. 74) delilin gücünü düşürmez.',
    ],
    applications: [
      {
        context: 'Çıkar Çatışmalı Şahitlik',
        detail:
          'Davanın sonucundan doğrudan maddî çıkar sağlayacak kişinin şahitliğinin kesin hüccet kabul edilmemesi.',
      },
    ],
    relatedMeseleIds: [],
  },
  {
    id: 'kaide-74',
    articleNumber: 74,
    isGrandMaxim: false,
    cluster: 'İspat ve Yargılama',
    arabicText: 'لا عبرة للتوهم',
    turkishText: 'Tevehhüme itibar yoktur.',
    modernMeaning:
      'Somut bir delile dayanmayan sırf kuruntu, uzak varsayım ve vehimlere dayanılarak hukukî karar verilemez.',
    commentary:
      'Yetmiş üçüncü maddenin dengesidir. Somut delilli şüphe dikkate alınırken, mesnetsiz kuruntularla insanların hakları veya ticari işlemleri engellenmez.',
    exceptions: [
      'Varsayım olmaktan çıkıp güçlü karine veya belgeyle desteklenen durumlar artık vehim değil delil niteliği taşır.',
    ],
    applications: [
      {
        context: 'Miras ve Alacak Taksimi',
        detail:
          'Görünürde hiçbir emare yokken "belki ileride başka bir alacaklı çıkar" vehmiyle sabit hak sahiplerinin paylarının süresiz bekletilmemesi.',
      },
    ],
    relatedMeseleIds: [],
  },
  {
    id: 'kaide-75',
    articleNumber: 75,
    isGrandMaxim: false,
    cluster: 'İspat ve Yargılama',
    arabicText: 'الثابت بالبرهان كالثابت بالعيان',
    turkishText: 'Burhan ile sabit olan şey iyânen sabit gibidir.',
    modernMeaning:
      'Geçerli ve kesin şer’î-hukukî delille (burhan/beyyine) ispat edilen bir olgu, hâkimin bizzat gözüyle görmüş olması kadar güçlü kabul edilir.',
    commentary:
      'Yargılama hukukunda delil teorisinin temelidir. Usulüne uygun tanıklık, resmî belge veya kesin bilimsel/teknik ispat, gözle görülene denk hukukî kesinlik sağlar.',
    exceptions: [
      'Delilin sonradan sahte veya yalan olduğu ortaya çıkarsa hüküm yeniden değerlendirilir.',
    ],
    applications: [
      {
        context: 'Resmî Kayıt ve Teknik İspat',
        detail:
          'Usulüne uygun şahitlik veya güvenli dijital/resmî kayıtlarla sabit olan bir borcun tartışmasız hükme esas alınması.',
      },
    ],
    relatedMeseleIds: [],
  },
  {
    id: 'kaide-76',
    articleNumber: 76,
    isGrandMaxim: false,
    cluster: 'İspat ve Yargılama',
    arabicText: 'البينة للمدعي واليمين على من أنكر',
    turkishText: 'Beyyine müddeî için ve yemin münkir üzerinedir.',
    modernMeaning:
      'İddia eden (davacı) iddiasını delille ispat etmekle yükümlüdür; iddia karşısında inkâr eden (davalı) ise yemin etmek suretiyle sorumluluktan kurtulur.',
    commentary:
      'Hz. Peygamber’in (s.a.v.) meşhur hadisinden aynen alınan evrensel yargılama kaidesidir. Masumiyet ve borçsuzluk karinesini (md. 8) mahkeme salonunda işler kılar.',
    exceptions: [
      'Davalının iddiayı ikrar etmesi veya yeminden kaçınması (nükûl) hâlinde davacı lehine hüküm verilebilir.',
    ],
    applications: [
      {
        context: 'Alacak Davaları',
        detail:
          'Bir kimseden alacaklı olduğunu iddia eden taraf belge veya şahit sunmak zorundadır; delil yoksa borcu inkâr eden davalıya yemin teklif edilir.',
      },
    ],
    relatedMeseleIds: [],
  },
  {
    id: 'kaide-77',
    articleNumber: 77,
    isGrandMaxim: false,
    cluster: 'İspat ve Yargılama',
    arabicText: 'البينة لإثبات خلاف الظاهر واليمين لإبقاء الأصل',
    turkishText: 'Beyyine hilâf-ı zâhiri ispat için ve yemin aslı ibkâ içindir.',
    modernMeaning:
      'Delil (beyyine), olağan ve görünürdeki aslî durumun aksini ispatlamak için; yemin ise mevcut aslî durumu (borçsuzluğu, zilyetliği) korumak için istenir.',
    commentary:
      'Yetmiş altıncı maddenin hukukî gerekçesini açıklar. Bir malı elinde bulunduran (zilyet) görünürde malik olduğundan, mülkiyetin kendisine ait olduğunu iddia eden dışarıdaki kişi (hilâf-ı zâhir) delil getirmelidir.',
    exceptions: [
      'Zilyedin kendisi malı başkasından emanet veya kira olarak aldığını kabul ederse artık zâhirin lehine olma durumu değişir.',
    ],
    applications: [
      {
        context: 'Zilyetlik ve Mülkiyet Uyuşmazlığı',
        detail:
          'Eşyayı elinde tutan kişi lehine yemin, o eşyanın kendisine ait olduğunu iddia eden taraf için ise beyyine gerekir.',
      },
    ],
    relatedMeseleIds: [],
  },
  {
    id: 'kaide-78',
    articleNumber: 78,
    isGrandMaxim: false,
    cluster: 'İspat ve Yargılama',
    arabicText: 'البينة حجة متعدية والإقرار حجة قاصرة',
    turkishText: 'Beyyine hüccet-i müteaddiye ve ikrar hüccet-i kâsıradır.',
    modernMeaning:
      'Delille (beyyine) sabit olan hüküm ilgili üçüncü kişilere de sirayet eder; ikrar (kabul) ise yalnızca ikrarda bulunan kişiyi bağlar, başkasının aleyhine delil olmaz.',
    commentary:
      'İki temel ispat vasıtası arasındaki etki farkını çizer. Mirasçılardan yalnızca birinin bir borcu ikrar etmesi diğer mirasçıları bağlamaz; ancak borç beyyine ile ispatlanırsa bütün terekeyi bağlar.',
    exceptions: [
      'İkrarda bulunan kişi diğerlerinin hukuken yetkili vekili ise yetki sınırları içinde beyanı onları da bağlayabilir.',
    ],
    applications: [
      {
        context: 'Mirasçıların Borç İkrarı',
        detail:
          'Mirasçılardan biri murisin borcunu kabul etse yalnız kendi payından sorumlu olur; alacak beyyine ile ispatlanırsa bütün mirasçılar terekeden öder.',
      },
    ],
    relatedMeseleIds: [],
  },
  {
    id: 'kaide-79',
    articleNumber: 79,
    isGrandMaxim: false,
    cluster: 'İspat ve Yargılama',
    arabicText: 'المرء مؤاخذ بإقراره',
    turkishText: 'Kişi ikrarıyla muâheze olunur.',
    modernMeaning:
      'Akıllı ve reşit bir kimse, kendi aleyhine yaptığı açık ikrar ve borç kabulüyle hukuken sorumlu tutulur.',
    commentary:
      'İnsanların hür iradeleriyle kendi aleyhlerine verdikleri beyanların ciddiyetini ve bağlayıcılığını tesis eder. İkrardan keyfî olarak dönülemez.',
    exceptions: [
      'Baskı/tehdit (ikrah) altında yapılan veya açıkça vakıaya aykırı olan ikrarlar (md. 62) bağlayıcı değildir.',
    ],
    applications: [
      {
        context: 'Borç Senedi ve Mahkeme İkrarı',
        detail:
          'Kendi imzasıyla belirli bir borcu kabul eden kişinin, sonradan hile veya baskı ispatlamadıkça o borçla sorumlu tutulması.',
      },
    ],
    relatedMeseleIds: [],
  },
  {
    id: 'kaide-80',
    articleNumber: 80,
    isGrandMaxim: false,
    cluster: 'İspat ve Yargılama',
    arabicText: 'لا حجة مع التناقض ولكن لا يختل معه حكم الحاكم',
    turkishText:
      'Tenâkuz ile hüccet kalmaz; lâkin mütenâkızın aleyhine olan hükme halel gelmez.',
    modernMeaning:
      'Birbiriyle açıkça çelişen (mütenâkız) iddia ve tanıklıklar delil değerini kaybeder; ancak çelişkili beyanda bulunanın aleyhine veya şahitlerin sonradan dönmesiyle önceki kesin yargı kararı kendiliğinden bozulmaz.',
    commentary:
      'Davalarda tutarlılığı zorunlu kılar. Bir gün "alacağım yok" deyip ertesi gün aynı dönem için alacak davası açan kimsenin çelişkili iddiası dinlenmez; şahitler hüküm verildikten sonra sözünden dönerse hüküm bozulmaz fakat yalancı şahitler zararı tazmin eder.',
    exceptions: [
      'Çelişki gibi görünen iki ifadenin makul bir açıklamayla uzlaştırılması (tevfik) mümkünse tenâkuz sayılmaz.',
    ],
    applications: [
      {
        context: 'Şahitlikten Rücû',
        detail:
          'Mahkeme kararından sonra şahitlerin "yanıldık" diyerek dönmesi kesinleşmiş kararı bozmaz, ancak zarara yol açan şahitler tazminat öder.',
      },
    ],
    relatedMeseleIds: [],
  },
  {
    id: 'kaide-81',
    articleNumber: 81,
    isGrandMaxim: false,
    cluster: 'İspat ve Yargılama',
    arabicText: 'قد يثبت الفرع مع عدم ثبوت الأصل',
    turkishText: 'Asıl sabit olmadığı hâlde fer’in sabit olduğu vardır.',
    modernMeaning:
      'İstisnaî bazı durumlarda asıl borçlu aleyhine borç ispatlanamadığı hâlde, fer’î yükümlülüğü bizzat ikrar eden kefilin sorumluluğu sabit olabilir.',
    commentary:
      'Ellinci maddedeki ("Asıl sâkıt olunca fer’ de düşer") genel kuralın yargılama hukukundaki istisnasıdır. Asıl borçlu inkâr edip yeminle kurtulsa bile, borcu ve kefaletini ikrar eden kefil kendi ikrarıyla (md. 79) bağlı kalır.',
    exceptions: [
      'Asıl borcun alacaklı tarafından kesin olarak ibra edildiği ispatlanırsa kefil de kurtulur.',
    ],
    applications: [
      {
        context: 'Kefilin Müstakil İkrarı',
        detail:
          'Alacaklı borcu ispatlayamayıp asıl borçlu yeminle kurtulsa dahi, kefil "evet o borca kefilim" diye ikrar ederse ödemekle yükümlü olur.',
      },
    ],
    relatedMeseleIds: [],
  },
  {
    id: 'kaide-82',
    articleNumber: 82,
    isGrandMaxim: false,
    cluster: 'Kelâm ve İrade Yorumu',
    arabicText: 'المعلق بالشرط يجب ثبوته عند ثبوت الشرط',
    turkishText: 'Şartın sübûtu indinde ona muallak olan şeyin sübûtu lâzım olur.',
    modernMeaning:
      'Geçerli bir şarta bağlanmış (ta’lîkî) hukukî yükümlülük veya taahhüt, o şart gerçekleştiği anda kendiliğinden yürürlüğe girer.',
    commentary:
      'Kefalet, vekâlet, ödül vaadi (cuâle) ve şartlı talâk gibi ta’lîke elverişli işlemlerde şartın gerçekleşmesiyle hukukî sonucun doğacağını ifade eder.',
    exceptions: [
      'Klasik fıkıhta satım gibi derhal mülkiyet devreden bazı akitler gelecekteki belirsiz bir şarta (garar doğuracak biçimde) bağlanamaz.',
    ],
    applications: [
      {
        context: 'Şartlı Kefalet ve Akıllı Sözleşmeler',
        detail:
          '"Asıl borçlu vadesinde ödemezse ben öderim" şeklindeki şartlı kefaletin, vade geçip ödeme yapılmadığı anda yürürlüğe girmesi.',
      },
    ],
    relatedMeseleIds: ['sartli-ve-taliki-talak'],
  },
  {
    id: 'kaide-83',
    articleNumber: 83,
    isGrandMaxim: false,
    cluster: 'Kelâm ve İrade Yorumu',
    arabicText: 'يلزم مراعاة الشرط بقدر الإمكان',
    turkishText: 'Bi-kaderi’l-imkân şarta mürâat olunmak lâzım gelir.',
    modernMeaning:
      'Sözleşmelere ve vakfiyelere konulan hukuka uygun şartlara mümkün olan en yüksek ölçüde riayet edilmesi zorunludur.',
    commentary:
      '"Müslümanlar aralarındaki şartlara bağlıdır" hadisine dayanır. Özellikle ticari sözleşmelerde, vakıf şartlarında ve iş anlaşmalarında tarafların meşru kayıtları bağlayıcıdır.',
    exceptions: [
      'Helâli haram veya haramı helâl kılan (şer’a aykırı) fâsid şartlara riayet edilmez.',
    ],
    applications: [
      {
        context: 'Sözleşme ve Vakıf Şartlarına Vefa',
        detail:
          'Bir yazılım projesinde veya vakıf senedinde belirlenen meşru teslim ve kullanım şartlarına harfiyen uyulması.',
      },
    ],
    relatedMeseleIds: ['bey-bil-vefa', 'istisna-akdi'],
  },
  {
    id: 'kaide-84',
    articleNumber: 84,
    isGrandMaxim: false,
    cluster: 'Kelâm ve İrade Yorumu',
    arabicText: 'المواعيد بصور التعاليق تكون لازمة',
    turkishText: 'Vaadler sûret-i ta’lîki iktisâ ile lâzım olur.',
    modernMeaning:
      'Normalde yalnızca ahlâkî bağlayıcılığı olan söz verme (vaad), belirli bir şarta bağlanarak (ta’lîk sûretiyle) yapıldığında hukuken de bağlayıcı (lâzım) hâle gelir.',
    commentary:
      'Finans ve borçlar hukukunda çok büyük pratik öneme sahiptir. "Şu malı falancaya sat, parasını vermezse ben öderim" veya modern murâbaha işlemlerindeki bağlayıcı satın alma vaadi bu kaide çerçevesinde tartışılır.',
    exceptions: [
      'Şarta bağlı olmayan ve karşı tarafı bir mali yük altına sokmayan çıplak vaadler kazaen değil diyaneten (ahlâken) bağlayıcı görülür.',
    ],
    applications: [
      {
        context: 'Katılım Finansında Vaad ve Teminat',
        detail:
          'Belirli bir edimin yerine getirilmesi şartına bağlı olarak verilen ödeme veya satın alma taahhütlerinin hukukî bağlayıcılık kazanması.',
      },
    ],
    relatedMeseleIds: ['vadeli-satis-fiyat-farki'],
  },
  {
    id: 'kaide-85',
    articleNumber: 85,
    isGrandMaxim: false,
    cluster: 'Tazmin ve Sorumluluk',
    arabicText: 'الخراج بالضمان',
    turkishText: 'Bir şeyin nef’i zamânı mukâbelesindedir.',
    modernMeaning:
      'Bir malın gelir, ürün ve menfaatinden yararlanma hakkı, o malın hasar ve telef olma riskini (zamân) üstlenen kişiye aittir.',
    commentary:
      'İslam iktisat hukukunun temel risk-getiri dengesidir ("el-Harâcü bi’d-damân" hadisi). Hiçbir mülkiyet ve hasar riski üstlenmeden sırf paradan risksiz getiri elde etmeyi reddeder.',
    exceptions: [
      'Haksız yere el koyan (gâsıp) kişi, malın telef riskini üstlense dahi malın meşru gelirine hak kazanamaz.',
    ],
    applications: [
      {
        context: 'Ayıplı Malın İadesinde Gelir',
        detail:
          'Alıcının satın alıp bir süre kullandıktan sonra eski bir ayıp sebebiyle iade ettiği malın, alıcının elindeyken sağladığı menfaat alıcıya aittir; zira o süre boyunca hasar riski alıcıdaydı.',
      },
    ],
    relatedMeseleIds: ['vadeli-satis-fiyat-farki', 'dijital-varliklar-ve-mal-kavrami'],
  },
  {
    id: 'kaide-86',
    articleNumber: 86,
    isGrandMaxim: false,
    cluster: 'Tazmin ve Sorumluluk',
    arabicText: 'الأجر والضمان لا يجتمعان',
    turkishText: 'Ücret ile zamân müctemi’ olmaz.',
    modernMeaning:
      'Klasik Hanefî içtihadına göre aynı mal için aynı kişi üzerinde hem kullanım ücreti (ecir) hem de malın tazmin sorumluluğu (zamân) bir arada toplanmaz.',
    commentary:
      'Bir malı gasp eden kişi o malı tazmin etmekle (zamân) yükümlüdür; Hanefî mezhebine göre ayrıca kullanım kirası (ecr-i misil) ödemez. Ancak yetim, vakıf ve gelir amaçlı kiralanan mallarda bu kurala istisna getirilmiştir.',
    exceptions: [
      'Vakıf malları, yetim malları ve gelir getirmek üzere hazırlanmış ticari malların haksız kullanımında hem tazmin hem de ecrimisil (kullanım bedeli) talep edilir.',
    ],
    applications: [
      {
        context: 'Kira ve Haksız İşgal Ayrımı',
        detail:
          'Kiracı kusuru olmadan mal telef olursa tazmin ödemez ama kullandığı sürenin kirasını öder; haksız işgalde ise tazmin ve ecrimisil sınırları bu kaideyle tayin edilir.',
      },
    ],
    relatedMeseleIds: [],
  },
  {
    id: 'kaide-87',
    articleNumber: 87,
    isGrandMaxim: false,
    cluster: 'Tazmin ve Sorumluluk',
    arabicText: 'الغرم بالغنم',
    turkishText: 'Mazarrat menfaat mukâbelesindedir.',
    modernMeaning:
      'Bir malın, ortaklığın veya hakkın yararını ve kârını elde eden kimse, onun masraf, risk ve zararına da katlanır.',
    commentary:
      'Seksen beşinci maddenin tamamlayıcısıdır. Şirketlerde kâr-zarar ortaklığı, ortak mülkiyette bakım giderlerinin paylar oranında paylaşılması bu adalet ilkesine dayanır.',
    exceptions: [
      'Mudârebe (emek-sermaye) ortaklığında kusuru olmayan işletmeci maddî sermaye zararını değil, harcadığı emeğin karşılıksız kalması zararını üstlenir.',
    ],
    applications: [
      {
        context: 'Ortak Mülkiyet ve Şirket Giderleri',
        detail:
          'Hisseli bir taşınmazın veya işletmenin gelirini paylaşan ortakların, bakım-onarım ve vergi giderlerine de hisseleri oranında katılması.',
      },
    ],
    relatedMeseleIds: [],
  },
  {
    id: 'kaide-88',
    articleNumber: 88,
    isGrandMaxim: false,
    cluster: 'Tazmin ve Sorumluluk',
    arabicText: 'النعمة بقدر النقمة والنقمة بقدر النعمة',
    turkishText: 'Külfet nimete ve nimet külfete göredir.',
    modernMeaning:
      'Bir işin veya malın getirdiği yükümlülük ve masraf (külfet), sağladığı fayda (nimet) oranındadır; fayda da üstlenilen yük oranında hak edilir.',
    commentary:
      'Seksen yedinci maddenin dengeli ve çift yönlü formülüdür. Hem özel hukukta hem kamu maliyesinde hak–yükümlülük orantılılığını ifade eder.',
    exceptions: [
      'Sosyal yardımlaşma, zekât ve bağış (teberru) mekanizmaları karşılıksız dayanışma esasına dayanır.',
    ],
    applications: [
      {
        context: 'Ortak Altyapı ve Miras Paylaşımı',
        detail:
          'Ortak kullanılan bir su kanalı veya apartman çatısının onarım masrafının, her kat malikinin yararlanma payına göre bölüştürülmesi.',
      },
    ],
    relatedMeseleIds: [],
  },
  {
    id: 'kaide-89',
    articleNumber: 89,
    isGrandMaxim: false,
    cluster: 'Tazmin ve Sorumluluk',
    arabicText: 'يضاف الفعل إلى الفاعل لا الآمر ما لم يكن مجبرا',
    turkishText:
      'Bir fiilin hükmü fâiline muzâf kılınır ve mücbir olmadıkça âmirine muzâf kılınmaz.',
    modernMeaning:
      'Hukuka aykırı bir fiilin sorumluluğu, ağır zorlama (ikrah-ı mülcî) altında olmadıkça emri verene değil, fiili bizzat işleyen kişiye aittir.',
    commentary:
      'Bireysel irade ve sorumluluk prensibidir. Akıllı ve hür bir kişi, başkasının hukuka aykırı emrini yerine getirerek başkasının malına zarar verirse "bana emredildi" diyerek tazminattan kurtulamaz.',
    exceptions: [
      'Emri veren kişi can veya ağır zarar tehdidiyle (mücbir ikrah) fiili zorla yaptırmışsa tazmin sorumluluğu zorlayana (âmire) geçer.',
    ],
    applications: [
      {
        context: 'Haksız Fiil ve Emir Sorumluluğu',
        detail:
          'Bir çalışanın, hukuka aykırı olduğunu bile bile zorlama olmaksızın üçüncü kişinin malına veya verisine zarar vermesi hâlinde bizzat sorumlu tutulması.',
      },
    ],
    relatedMeseleIds: [],
  },
  {
    id: 'kaide-90',
    articleNumber: 90,
    isGrandMaxim: false,
    cluster: 'Tazmin ve Sorumluluk',
    arabicText: 'إذا اجتمع المباشر والمتسبب يضاف الحكم إلى المباشر',
    turkishText:
      'Mübâşir yani bizzat fâil ile mütesebbib müctemi’ oldukta hüküm ol fâile muzâf kılınır.',
    modernMeaning:
      'Bir zararın doğmasında hem dolaylı sebep olan (mütesebbib) hem de zararı bizzat ve doğrudan gerçekleştiren (mübâşir) bir araya gelirse, tazmin sorumluluğu doğrudan fâile yüklenir.',
    commentary:
      'Haksız fiilde illiyet bağı (nedensellik) ilkesidir. Örneğin bir kimse yola izinsiz çukur kazsa (mütesebbib), başka biri de bilerek bir malı veya hayvanı o çukura itse (mübâşir), zararı iten kişi öder.',
    exceptions: [
      'Doğrudan hareket eden unsur iradesiz bir araç, hayvan veya kusursuz bir vasıta ise sorumluluk sebep olana (mütesebbibe) döner.',
    ],
    applications: [
      {
        context: 'Trafik, Otonom Sistem ve Haksız Fiil',
        detail:
          'İki faktörün birleştiği zararlarda doğrudan kasıtlı müdahalede bulunan fâilin öncelikli tazmin sorumlusu sayılması.',
      },
    ],
    relatedMeseleIds: [],
  },
  {
    id: 'kaide-91',
    articleNumber: 91,
    isGrandMaxim: false,
    cluster: 'Tazmin ve Sorumluluk',
    arabicText: 'الجواز الشرعي ينافي الضمان',
    turkishText: 'Cevâz-ı şer’î zamâna münâfî olur.',
    modernMeaning:
      'Hukuken ve dinen yapılmasına izin verilmiş bir fiili kendi hak sınırları içinde ve kusursuz biçimde işleyen kimse, bundan beklenmedik bir zarar doğsa dahi tazminatla sorumlu tutulmaz.',
    commentary:
      'Hukuk düzeninin kendi içinde tutarlı olmasını sağlar. Kendi mülkünde normal güvenlik sınırları içinde açtığı kuyuya izinsiz giren birinin hayvanı düşse mal sahibi tazminle sorumlu olmaz.',
    exceptions: [
      'Hakkın kötüye kullanılması, kusur, ihmal veya başkasının mülküne taşma (taaddî) varsa hukukî izin kalkar ve tazmin doğar.',
    ],
    applications: [
      {
        context: 'Meslekî ve Tıbbî Müdahale',
        detail:
          'Ehliyetli bir hekimin, hastanın rızasıyla ve tıbbî standartlara tam uyarak yaptığı müdahalede kusuru olmaksızın doğan komplikasyondan sorumlu tutulmaması.',
      },
    ],
    relatedMeseleIds: ['zaruret-ve-tibbi-mudahale'],
  },
  {
    id: 'kaide-92',
    articleNumber: 92,
    isGrandMaxim: false,
    cluster: 'Tazmin ve Sorumluluk',
    arabicText: 'المباشر ضامن وإن لم يتعمد',
    turkishText: 'Mübâşir müteammid olmasa da zâmin olur.',
    modernMeaning:
      'Başkasının malına doğrudan ve bizzat (mübâşereten) zarar veren kimse, kasıtlı olmasa (hata veya taksirle yapsa) dahi zararı tazmin eder.',
    commentary:
      'İslam borçlar hukukundaki objektif tazmin sorumluluğudur. Kasıt olmaması cezaî sorumluluğu (günah/hapis) kaldırsa da mağdurun maddî kaybını telafi yükümlülüğünü kaldırmaz.',
    exceptions: [
      '91. madde gereği hukuken tam izinli ve meşru bir savunma/görev fiili kapsamındaki zararlar istisna edilir.',
    ],
    applications: [
      {
        context: 'Kazara Verilen Maddî Zarar',
        detail:
          'Ayağı kayıp düşerken başkasının vitrinini veya cihazını kıran kişinin, kastı olmasa bile maddî zararı tazmin etmesi.',
      },
    ],
    relatedMeseleIds: [],
  },
  {
    id: 'kaide-93',
    articleNumber: 93,
    isGrandMaxim: false,
    cluster: 'Tazmin ve Sorumluluk',
    arabicText: 'المتسبب لا يضمن إلا بالتعمد',
    turkishText: 'Mütesebbib müteammid olmadıkça zâmin olmaz.',
    modernMeaning:
      'Bir zarara doğrudan değil dolaylı olarak sebep olan (mütesebbib) kimse, ancak hukuka aykırı bir fiili, kastı veya ağır kusuru (taaddî) varsa tazminle sorumlu olur.',
    commentary:
      'Doksan ikinci madde ile yan yana okunur. Doğrudan zarar veren kasıtsız da öderken; dolaylı sebep olan kişi ancak yetkisini aşmış, izinsiz davranmış veya kasıt/ihmal göstermişse tazminat öder.',
    exceptions: [
      'İzinsiz olarak kamuya açık yola tehlikeli engel koymak bizzat hukuka aykırı (taaddî) olduğundan, zarar verme kastı olmasa da tazmin doğurur.',
    ],
    applications: [
      {
        context: 'Dolaylı Sebebiyet ve Kusur Şartı',
        detail:
          'Yasal izinle ve tüm uyarı levhalarıyla kazı yapan kişinin kusuru yokken meydana gelen dolaylı kazadan sorumlu tutulmaması; ancak uyarı koymadan izinsiz kazıda sorumlu olması.',
      },
    ],
    relatedMeseleIds: [],
  },
  {
    id: 'kaide-94',
    articleNumber: 94,
    isGrandMaxim: false,
    cluster: 'Tazmin ve Sorumluluk',
    arabicText: 'جناية العجماء جبار',
    turkishText: 'Hayvanâtın kendiliğinden olarak cinayet ve mazarratı hederdir.',
    modernMeaning:
      'Sahibinin kusuru, ihmali veya yönlendirmesi olmaksızın bir hayvanın kendi kendine yol açtığı zarardan dolayı sahibi tazminatla sorumlu tutulmaz.',
    commentary:
      'Doğrudan "el-Acmâü cübâr" hadisine dayanır. Hayvan sahibinin gözetim ödevini kusursuz yerine getirdiği hâllerde öngörülemez davranışların sorumluluğunu sınırlar.',
    exceptions: [
      'Sahibinin hayvanı başıboş bırakması, geceleyin ekili araziye salması veya tehlikeli olduğu bilindiği hâlde önlem almaması (kusur/ihmal) hâlinde tazmin sorumluluğu doğar.',
    ],
    applications: [
      {
        context: 'Hayvan Sahibinin Kusursuzluğu',
        detail:
          'Bağlı ve kontrol altında tutulan bir hayvanın, sahibinin hiçbir ihmali yokken aniden ürküp verdiği beklenmedik zararda tazminatın düşmesi.',
      },
    ],
    relatedMeseleIds: [],
  },
  {
    id: 'kaide-95',
    articleNumber: 95,
    isGrandMaxim: false,
    cluster: 'Tasarruf ve Tâbiiyyet',
    arabicText: 'الأمر بالتصرف في ملك الغير باطل',
    turkishText: 'Gayrın mülkünde tasarrufla emretmek bâtıldır.',
    modernMeaning:
      'Bir kimsenin, kendisine ait olmayan ve yetkisinin bulunmadığı başkasının malı üzerinde tasarruf edilmesi için emir vermesi hukuken geçersizdir.',
    commentary:
      'Mülkiyet dokunulmazlığının temel koruyucusudur. Yetkisiz bir kişinin "falancanın malını sat veya yık" demesi hiçbir hukukî meşruiyet üretmez; bu emre uyan da tazminle sorumlu olur.',
    exceptions: [
      'Mal sahibinin geçerli vekâleti, velâyet yetkisi veya mahkeme/kamu otoritesinin kanunî icra kararı bu yasağın dışındadır.',
    ],
    applications: [
      {
        context: 'Yetkisiz Talimat',
        detail:
          'Ortaklıkta yetkisi olmayan bir kişinin diğer ortağın şahsî malı hakkında üçüncü kişiye satış veya tahrip talimatı vermesinin bâtıl sayılması.',
      },
    ],
    relatedMeseleIds: [],
  },
  {
    id: 'kaide-96',
    articleNumber: 96,
    isGrandMaxim: false,
    cluster: 'Tasarruf ve Tâbiiyyet',
    arabicText: 'لا يجوز لأحد أن يتصرف في ملك الغير بلا إذنه',
    turkishText:
      'Bir kimsenin mülkünde anın izni olmaksızın âhar bir kimsenin tasarruf etmesi caiz değildir.',
    modernMeaning:
      'Malikin açık izni veya hukuken tanınmış bir yetki olmaksızın hiç kimse başkasının malını kullanamaz, satamaz, kiralayamaz veya üzerinde değişiklik yapamaz.',
    commentary:
      'Özel mülkiyetin ve rızaya dayalı ticaretin ("Mallarınızı aranızda bâtıl yollarla yemeyin", Nisâ 4/29) özlü hukukî formülüdür. Fuzûlî (yetkisiz temsilci) işlemleri ancak malikin sonradan icazetiyle geçerli olabilir.',
    exceptions: [
      'Mal sahibinin açık izni, yasal velâyet/vesâyet yetkisi veya ağır bir tehlikeyi önleyen zaruret hâlleri istisnadır.',
    ],
    applications: [
      {
        context: 'Mülkiyet ve Fikrî Hak Koruması',
        detail:
          'Başkasının taşınmazını, dijital hesabını veya telifli eserini sahibinin izni olmaksızın kullanmanın ve devretmenin yasaklığı.',
      },
    ],
    relatedMeseleIds: ['dijital-varliklar-ve-mal-kavrami'],
  },
  {
    id: 'kaide-97',
    articleNumber: 97,
    isGrandMaxim: false,
    cluster: 'Tazmin ve Sorumluluk',
    arabicText: 'لا يجوز لأحد أن يأخذ مال أحد بلا سبب شرعي',
    turkishText: 'Bilâ-sebeb-i meşrû’ birinin malını bir kimsenin ahz eylemesi caiz olmaz.',
    modernMeaning:
      'Geçerli bir hukukî sebep (satım, kira, hibe, miras, tazminat gibi) olmaksızın kimse bir başkasının malını veya parasını alamaz.',
    commentary:
      'Modern hukuktaki "sebepsiz zenginleşme yasağı"nın (haksız iktisap) klasik fıkıhtaki kesin ilkesidir. Meşru bir akde veya hakka dayanmadan elde edilen her kazanç iadeye tabidir.',
    exceptions: [
      'Kanunî vergi, mahkemece hükmedilmiş tazminat veya nafaka gibi meşru hukukî sebeplere dayanan tahsilatlar bu yasağın dışındadır.',
    ],
    applications: [
      {
        context: 'Sebepsiz Zenginleşme ve Haksız Tahsilat',
        detail:
          'Yanlışlıkla hesaba geçen paranın veya iptal edilmiş sözleşme bedelinin meşru sebep kalmadığı için iade edilmesi zorunluluğu.',
      },
    ],
    relatedMeseleIds: ['dijital-varliklar-ve-mal-kavrami'],
  },
  {
    id: 'kaide-98',
    articleNumber: 98,
    isGrandMaxim: false,
    cluster: 'Tasarruf ve Tâbiiyyet',
    arabicText: 'تبدل سبب الملك قائم مقام تبدل الذات',
    turkishText: 'Bir şeyde sebeb-i temellükün tebeddülü ol şeyin tebeddülü makamına kaim olur.',
    modernMeaning:
      'Bir malın mülkiyet kazanma sebebinin değişmesi (örneğin satım, hibe veya miras yoluyla yeni bir hukukî sıfatla edinilmesi), hukuken o malın kendisinin değişmesi gibi sonuç doğurur.',
    commentary:
      'Özellikle zekât, sadaka, hibe ve ayıp muhayyerliğinde incelikli sonuçlar üretir. Zekât olarak fakire verilen bir malın, fakir tarafından kendi mülkü olarak zengine hediye edilmesi veya satılması artık zekât değil yeni bir mülkiyet sebebi sayılır.',
    exceptions: [
      'Hîle-i şer’iyye (örneğin faizi veya haramı gizlemek için yapılan muvazaalı devirler) bu kaidenin koruması altına girmez.',
    ],
    applications: [
      {
        context: 'Sadaka ve Mülkiyetin El Değiştirmesi',
        detail:
          'Berîre hadisinde olduğu gibi fakire verilen sadakanın, fakirin ikramıyla başka birine geçince artık sadaka değil hediye hükmünü alması.',
      },
    ],
    relatedMeseleIds: ['zekatta-temlik-sarti'],
  },
  {
    id: 'kaide-99',
    articleNumber: 99,
    isGrandMaxim: false,
    cluster: 'Tazmin ve Sorumluluk',
    arabicText: 'من استعجل الشيء قبل أوانه عوقب بحرمانه',
    turkishText: 'Bir kimse bir şeyi vaktinden evvel isticâl eyler ise mahrumiyetle muâteb olur.',
    modernMeaning:
      'Hukukî bir hakka veya menfaate zamanından önce ve gayrimeşru yollarla ulaşmaya kalkışan kişi, o haktan tamamen mahrum bırakılarak cezalandırılır.',
    commentary:
      'Hukukî düzeni hile ve suçla manipüle etme teşebbüslerini caydıran temel adalet ilkesidir. En bilinen uygulaması, mirasa erken kavuşmak için murisini öldüren mirasçının mirastan tamamen men edilmesidir.',
    exceptions: [
      'Haklı ve meşru sebeplerle (örneğin vadesinden önce borcunu erken ödeyip indirim anlaşması yapmak gibi) yapılan helâl hızlandırmalar bu cezaya girmez.',
    ],
    applications: [
      {
        context: 'Mirastan ve Vasiyetten Mahrumiyet',
        detail:
          'Miras bırakana veya vasiyetçiye kasten kasteden kişinin miras ve vasiyet hakkından tamamen mahrum bırakılması.',
      },
    ],
    relatedMeseleIds: [],
  },
  {
    id: 'kaide-100',
    articleNumber: 100,
    isGrandMaxim: false,
    cluster: 'İspat ve Yargılama',
    arabicText: 'من سعى في نقض ما تم من جهته فسعيه مردود عليه',
    turkishText: 'Her kim ki kendi tarafından tamam olan şeyi nakzetmeye sâî olursa sa’yi merduttur.',
    modernMeaning:
      'Kendi rızası ve fiiliyle tamamladığı geçerli bir hukukî işlemi sonradan bozmaya ve inkâr etmeye çalışan kişinin bu çabası reddedilir.',
    commentary:
      'Mecelle’nin 100. ve son küllî kaidesidir; modern hukuktaki "çelişkili davranış yasağı" (venire contra factum proprium / estoppel) ve dürüstlük kuralının özüdür. Kişi kendi imzası, satışı veya ikrarıyla tamamladığı işlemi keyfî biçimde bozamaz.',
    exceptions: [
      'İşlemin hile (tağrîr), ikrah (tehdit) veya açık bir hukukî butlanla sakat olduğu ispatlanırsa fesih talep edilebilir.',
    ],
    applications: [
      {
        context: 'Sözleşmeye Bağlılık ve Dürüstlük Kuralı',
        detail:
          'Bir malı başkası adına vekâleten veya kendi rızasıyla satıp teslim ettikten sonra, sonradan "benim de hissem vardı, satışı bozuyorum" iddiasının reddedilmesi.',
      },
    ],
    relatedMeseleIds: [],
  },
];
