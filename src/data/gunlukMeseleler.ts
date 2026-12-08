import type { FiqhMesele } from '../types/fiqh';

export const GUNLUK_MESELELER: FiqhMesele[] = [
  {
    id: 'abdestte-kan-ve-ten-temasi',
    code: 'FIK-13',
    title: 'Abdestte Kan Çıkması ve Eşler Arası Ten Teması',
    arabicTitle: 'نقض الوضوء بخروج الدم ولمس المرأة',
    domain: 'İbadet',
    consensusStatus: 'İhtilaflı Mesele',
    readMinutes: 6,
    summary:
      'Vücudun herhangi bir yerinden kan veya irin akmasının ve nikâh düşen karşı cinsle (eşle) ten temasının abdesti bozup bozmadığına dair dört mezhebin nass yorumu.',
    introProse:
      'Günlük ibadet hayatında en sık karşılaşılan fıkhî meselelerden ikisi, küçük yaralanmalarda kanın akması ve evli eşlerin birbirine dokunması hâlinde abdestin durumudur. Bu iki başlıkta Hanefî ve Şâfiî mezheplerinin neredeyse tam tersi hükümlere ulaşması, fıkıh usûlündeki lafız yorumu (hakikat-mecaz) ve hadis değerlendirme farklılıklarının en öğretici örneklerindendir. Mâide Sûresi 6. ayetteki "lâmestüm" (dokunma) kelimesinin literal temas mı yoksa kinaye mi olduğu ve vücuttan çıkan kanın necaset vasfının abdeste etkisi asırlar boyu mukayeseli fıkhın temel konularından olmuştur.',
    pullQuote: {
      text: 'Abdesti bozan hades, Kur’an’da zikredilenlerle sınırlı kalmayıp sünnetin beyanı ve necasetin dışa çıkışı esasına göre değerlendirilir.',
      attribution: 'Kâsânî, Bedâyiu’s-Sanâyi’, I, 24–30',
    },
    primaryTexts: [
      {
        type: 'Ayet',
        reference: 'Mâide Sûresi, 5/6',
        text: 'Yahut kadınlara dokunmuş (ev lâmestümü’n-nisâe) olup da su bulamamışsanız, temiz bir toprakla teyemmüm edin.',
      },
      {
        type: 'Hadis',
        reference: 'Ebû Dâvûd, Tahâret, 68; Tirmizî, Tahâret, 63',
        text: 'Hz. Âişe’den rivayetle: Resûlullah (s.a.v.) eşlerinden birini öper, sonra yeniden abdest almadan namaza çıkardı.',
      },
      {
        type: 'Hadis',
        reference: 'Dârekutnî, Sünen, I, 155',
        text: 'Akan her kandan dolayı abdest gerekir. (Hanefîlerin istidlâl ettiği rivayet; muhaddislerce senedi tartışılmıştır.)',
      },
    ],
    opinions: {
      hanefi: {
        madhhab: 'hanefi',
        rulingSummary: 'Akan kan abdesti bozar; eşe dokunmak (ten teması) abdesti bozmaz.',
        detailedRuling:
          'Hanefî mezhebine göre yaradan çıkıp etrafına yayılan (akan) kan, irin ve sarı su abdesti bozar; yara ağzında kalıp akmayan kan ise bozmaz. Eşle veya nikâh düşen bir kadınla el ele tutuşmak yahut öpmek ise şehvetle dahi olsa (fâhiş mübâşeret olmadıkça) abdesti bozmaz.',
        evidence:
          'İbn Abbas’ın ayetteki "lâmestüm" ifadesini cinsel ilişki (cimâ) şeklinde tefsir etmesi ve Hz. Âişe’nin öpme sonrası abdest alınmadığına dair rivayeti. Kan konusunda ise sahâbeden nakledilen "akan kan necistir ve abdest gerektirir" tatbikatı.',
        reasoning:
          'Vücuttan necasetin çıkışı abdesti bozan genel illettir; buna karşılık sıradan dokunma bir necaset çıkışı değildir ve günlük aile hayatında büyük güçlük (harac) doğurur.',
        classicalSource: 'Merğînânî, el-Hidâye, I, 16–20; İbn Âbidîn, Reddü’l-Muhtâr, I, 134–147.',
      },
      safii: {
        madhhab: 'safii',
        rulingSummary: 'Kan çıkması abdesti bozmaz; arada engel olmadan nikâh düşen karşı cinse ten teması bozar.',
        detailedRuling:
          'Şâfiî mezhebine göre iki tabii yol (sebîleyn) dışındaki yerlerden çıkan kan, burun kanaması veya kusmuk abdesti bozmaz (ancak kanlı yer temizlenir). Buna karşılık mahrem olmayan (nikâh düşen, eş dahil) karşı cinsle araya kumaş vb. engel girmeden yapılan çıplak ten teması şehvetsiz dahi olsa abdesti bozar.',
        evidence:
          'Mâide 5/6 ayetindeki "lâmestüm" fiilinin lugatteki hakiki anlamı olan elle dokunmaya hamledilmesi ve Hz. Ömer’in yaralı hâlde kan akarken namaz kılması.',
        reasoning:
          'Nassın hakiki anlamı karine olmadan mecaza çekilemez. Kanın abdesti bozduğuna dair sahih ve merfû bir hadis bulunmadığından aslî durum (abdestli oluş) devam eder.',
        classicalSource: 'Şâfiî, el-Ümm, I, 31–35; Nevevî, el-Mecmû’, II, 21–36.',
      },
      maliki: {
        madhhab: 'maliki',
        rulingSummary: 'Kan çıkması abdesti bozmaz; ten teması ancak lezzet/şehvet kastı veya hissi varsa bozar.',
        detailedRuling:
          'Mâlikî mezhebi de vücuttan çıkan kanın abdesti bozmadığını kabul eder. Karşı cinse dokunma konusunda ise orta bir yol izler: sıradan ve şehvetsiz dokunma abdesti bozmaz; lezzet kastıyla dokunma veya dokununca lezzet duyma hâlinde abdest bozulur.',
        evidence:
          'Hem ayetin zahirî dokunma anlamını hem de Hz. Âişe’nin rivayetini birlikte telif eden cem’ yöntemi.',
        reasoning:
          'Dokunmanın abdesti bozma illeti, dokunmanın kendisi değil şehveti tahrik etme potansiyelidir; bu sayede hem nass korunur hem de günlük kolaylık sağlanır.',
        classicalSource: 'İbn Rüşd, Bidâyetü’l-Müctehid, I, 34–38; Desûkî, Hâşiye, I, 118.',
      },
      hanbeli: {
        madhhab: 'hanbeli',
        rulingSummary: 'Çok miktarda akan kan abdesti bozar; ten teması sadece şehvetle olursa bozar.',
        detailedRuling:
          'Hanbelî mezhebine göre fâhiş (çok) miktarda akan kan abdesti bozar; az kanama bozmaz. Karşı cinse dokunma ise Mâlikîlerde olduğu gibi şehvet eşlik ediyorsa abdesti bozar, aksi hâlde bozmaz.',
        evidence:
          'Sahâbe uygulamalarının bütüncül değerlendirilmesi ve az ile çok arasındaki örfî ayrım.',
        reasoning:
          'Küçük sıyrıklar ve sıradan aile içi temaslarda mükellefe zorluk yüklenmemesi, ancak belirgin necaset ve şehvet durumlarında ihtiyatın korunması esastır.',
        classicalSource: 'İbn Kudâme, el-Muğnî, I, 232–258.',
      },
    },
    contemporaryNote:
      'Günlük hayatta kan tahlili (tüple kan verme) Hanefîye göre abdesti bozar, Şâfiî ve Mâlikîye göre bozmaz. Hac ve umre gibi kalabalık ibadet ortamlarında Şâfiî mezhebine mensup mükelleflerin izdiham sebebiyle gayri ihtiyari temaslarda zorluk yaşamaması için, Hanefî veya Mâlikî içtihadındaki kolaylıktan istifade edilebileceği çağdaş fetva kurullarınca belirtilmektedir.',
    relatedKaideIds: ['kaide-4', 'kaide-17', 'kaide-18'],
  },
  {
    id: 'mest-ve-corap-uzerine-mesh',
    code: 'FIK-14',
    title: 'Mest ve Kalın Çorap (Cevrab) Üzerine Meshin Şartları',
    arabicTitle: 'المسح على الخفين والجوربين وشروطه',
    domain: 'İbadet',
    consensusStatus: 'İhtilaflı Mesele',
    readMinutes: 6,
    summary:
      'Soğuk havalarda ve iş ortamlarında abdest kolaylığı sağlayan mest üzerine meshin süresi ile günümüz kalın çoraplarının fıkhî "cevrab" şartlarını taşıyıp taşımadığı.',
    introProse:
      'Abdestli olarak giyilen mestler üzerine mesh etmek, Sünnet-i mütevâtire ile sabit olan ve dört mezhebin ittifakla kabul ettiği bir kolaylık (ruhsat) hükmüdür. Günlük hayatta en çok sorulan husus ise klasik deri mestlerin dışındaki kalın yün, pamuklu veya modern su geçirmez termal çorapların üzerine mesh edilip edilemeyeceğidir. Fakihler bu konuyu "cevrab" (kalın çorap) başlığı altında, yürüme dayanıklılığı, su geçirmeme ve ayakta bağsız durabilme kriterleri üzerinden tartışmıştır.',
    pullQuote: {
      text: 'Mest üzerine mesh, meşakkat ve soğuk sebebiyle tanınmış mütevâtir bir ruhsattır; çorabın mest hükmünü alması mestin koruyuculuk vasfını taşımasına bağlıdır.',
      attribution: 'Serahsî, el-Mebsût, I, 102',
    },
    primaryTexts: [
      {
        type: 'Hadis',
        reference: 'Müslim, Tahâret, 85',
        text: 'Hz. Ali (r.a.) şöyle demiştir: Resûlullah (s.a.v.) mukim olan için bir gün bir gece, yolcu için üç gün üç gece mesh süresi tayin etti.',
      },
      {
        type: 'Hadis',
        reference: 'Ebû Dâvûd, Tahâret, 61; Tirmizî, Tahâret, 74',
        text: 'Mugîre b. Şu’be’den: Resûlullah (s.a.v.) abdest aldı ve iki çorabı (cevrabeyn) ile ayakkabıları üzerine meshetti.',
      },
    ],
    opinions: {
      hanefi: {
        madhhab: 'hanefi',
        rulingSummary: 'Deri mest ve "mücelled/müne’al" veya su geçirmeyen kalın çorap üzerine mesh caizdir (İmâmeyn).',
        detailedRuling:
          'Hanefî mezhebinde Ebû Hanîfe başlangıçta çorabın altı deri kaplı (müne’al) olmasını ararken, vefatından önce Ebû Yûsuf ve İmâm Muhammed’in görüşüne rücû etmiştir. Buna göre kalın, içi göstermeyen, bağsız ayakta durabilen, suyu hemen alta geçirmeyen ve kendisiyle bir fersah (~5 km) yürümeye dayanıklı çoraplara (termal mest gibi) mesh caizdir; ince günlük çoraplara mesh sahih değildir.',
        evidence:
          'Mugîre b. Şu’be hadisi ve mestteki koruyuculuk (setr ve metânet) illetinin kalın çorapta da bulunması.',
        reasoning:
          'Ruhsatın kıyasla genişletilebilmesi için çorabın fiilen mest (ayakkabı-mest) işlevi görmesi gerekir; ince örgü çoraplar bu vasfı taşımaz.',
        classicalSource: 'Kâsânî, Bedâyiu’s-Sanâyi’, I, 10; İbn Âbidîn, Reddü’l-Muhtâr, I, 269.',
      },
      safii: {
        madhhab: 'safii',
        rulingSummary: 'Çorap mutlaka su geçirmeyen ve tek başına yürünebilir sağlamlıkta olmalıdır.',
        detailedRuling:
          'Şâfiî mezhebine göre üzerine mesh edilecek mest veya çorap topukları örtmeli, suyu doğrudan alta geçirmemeli ve ayakkabısız olarak yolculuk ihtiyaçlarını giderecek kadar sağlam (altı deri veya benzeri dayanıklı maddeyle kaplı) olmalıdır. Normal pamuk/yün çoraplara mesh caiz değildir.',
        evidence:
          'Mest hadislerindeki "huff" lafzının yürümeye elverişli ve su tutucu ayak giysisini ifade etmesi.',
        reasoning:
          'Mâide 5/6 ayetindeki ayakların yıkanması emrinden istisna ancak sahih sünnetteki şartları tam taşıyan mest ile sabit olur.',
        classicalSource: 'Nevevî, el-Mecmû’, I, 500–504.',
      },
      maliki: {
        madhhab: 'maliki',
        rulingSummary: 'Sadece deri mest veya altı-üstü deri kaplı çorap üzerine mesh caizdir; süre sınırlı değildir.',
        detailedRuling:
          'Mâlikî mezhebinde çorap üzerine mesh ancak altı ve üstü deri ile kaplanmışsa geçerlidir; sade yün veya kumaş çoraba mesh edilmez. Süre konusunda ise diğer üç mezhepten farklı olarak, mest çıkarılmadıkça ve cünüplük olmadıkça belirli bir gün sınırı koymaz (haftada bir çıkarıp yıkamak müstehaptır).',
        evidence:
          'Medine halkının uygulaması ve bazı hadislerde süre kısıtının zikredilmemesi.',
        reasoning:
          'Deri kaplama şartı mestin su geçirmezliğini ve dayanıklılığını kesinleştirir.',
        classicalSource: 'İbn Rüşd, Bidâyetü’l-Müctehid, I, 17–21; Desûkî, Hâşiye, I, 141.',
      },
      hanbeli: {
        madhhab: 'hanbeli',
        rulingSummary: 'Kalın, içi göstermeyen ve ayakta sabit duran çoraplara (cevrab) mesh caizdir.',
        detailedRuling:
          'Hanbelî mezhebi kalın çorap konusunda en geniş yaklaşıma sahiptir. Altı deri kaplı olmasa bile, kalın, teni göstermeyen, topukları örten ve ayakta kendiliğinden sabit durabilen sağlam çoraplar üzerine mukim için 24 saat, yolcu için 72 saat mesh etmeyi caiz görür.',
        evidence:
          'Dokuzdan fazla sahâbenin (Hz. Ali, İbn Mes’ûd, Enes b. Mâlik vb.) çorap üzerine mesh ettiğine dair rivayetler.',
        reasoning:
          'Sahâbe tatbikatı, cevrabın sadece deriyle kaplı olmasını değil, ayakları soğuktan ve dış etkilerden örten kalın dokuyu esas almıştır.',
        classicalSource: 'İbn Kudâme, el-Muğnî, I, 331–335.',
      },
    },
    contemporaryNote:
      'Günümüzde modern su geçirmez membranlı termal çorap-mestler, dört mezhebin çoğunluğunun (özellikle Hanefî İmâmeyn ve Hanbelîlerin) aradığı su geçirmeme, dayanıklılık ve topukları örtme şartlarını karşıladığından Diyanet İşleri Yüksek Kurulu tarafından mesh için geçerli kabul edilmektedir. İnce günlük çoraplar üzerine mesh ise dört mezhebin meşhur görüşüne göre sahih değildir.',
    relatedKaideIds: ['kaide-17', 'kaide-18', 'kaide-36'],
  },
  {
    id: 'oruc-ve-tibbi-mudahaleler',
    code: 'FIK-15',
    title: 'Oruçluyken Tıbbî Müdahaleler (İğne, Göz Damlası ve Astım Spreyi)',
    arabicTitle: 'المفطرات الطبية المعاصرة: الحقن والقطرات وبخاخ الربو',
    domain: 'Güncel Meseleler',
    consensusStatus: 'Mezhep İçi Farklılaşma',
    readMinutes: 7,
    summary:
      'Ramazan’da sıkça karşılaşılan tedavi amaçlı enjeksiyonlar, göz-kulak damlaları, dil altı hapı ve astım spreyinin klasik "cevf" ve beslenme (tağdiye) ölçütleriyle tahlili.',
    introProse:
      'Klasik fıkıh kitaplarında orucu bozan fiiller; ağız, burun gibi tabii menfezlerden mideye veya vücut boşluğuna (cevf) bir maddenin ulaşması ölçütüyle ele alınmıştır. Modern tıbbın geliştirdiği kas içi/damar içi iğneler, serumlar, göz damlaları ve astım spreyleri klasik dönemde mevcut olmadığından, çağdaş fakihler bu müdahaleleri dört mezhebin "cevf’e ulaşma" (vüsûl ile’l-cevf) ve "beslenme-gıda yerine geçme" (tağdiye) kriterleri ışığında değerlendirmiştir.',
    pullQuote: {
      text: 'Orucu bozan asıl unsur, gıda veya ilaç mahiyetindeki bir maddenin tabii yollarla mideye yahut beslenme hükmünde vücuda ulaşmasıdır.',
      attribution: 'Uluslararası İslam Fıkıh Akademisi, 10. Dönem Kararı (1997)',
    },
    primaryTexts: [
      {
        type: 'Ayet',
        reference: 'Bakara Sûresi, 2/185',
        text: 'Allah sizin için kolaylık ister, zorluk istemez.',
      },
      {
        type: 'Hadis',
        reference: 'Ebû Dâvûd, Savm, 33',
        text: 'Hz. Peygamber (s.a.v.) oruçluyken gözüne sürme çekmiştir. (Tirmizî ve Ebû Dâvûd’da tartışılan rivayetlerle birlikte değerlendirilir.)',
      },
    ],
    opinions: {
      hanefi: {
        madhhab: 'hanefi',
        rulingSummary: 'Göz damlası ve besleyici olmayan deri/kas müdahalesi kural olarak bozmaz; besleyici serum bozar.',
        detailedRuling:
          'Klasik Hanefî fıkhında gözün doğrudan mideye açılan bir menfez sayılmaması sebebiyle göze sürme veya damla damlatmak orucu bozmaz. Çağdaş Hanefî âlimleri ve Diyanet’in benimsediği tahlile göre gıda ve vitamin içermeyen ağrı kesici/aşı iğneleri ile astım spreyi beslenme amacı taşımadığından orucu bozmaz; besleyici serum ve kan nakli ise bozar.',
        evidence:
          'İmam Ebû Hanîfe’nin gözenekler ve menfez dışı yollardan emilen maddeleri (yağ sürünmek, sürme çekmek gibi) yeme-içme kapsamında saymaması.',
        reasoning:
          'Oruç yasağının özü yeme, içme ve beslenmedir; tedavi amaçlı non-nutritif maddeler örfen yeme-içme sayılmaz.',
        classicalSource: 'Merğînânî, el-Hidâye, I, 124; İbn Âbidîn, Reddü’l-Muhtâr, II, 395–402.',
      },
      safii: {
        madhhab: 'safii',
        rulingSummary: 'Tabii menfezden cevf’e ulaşan madde bozar; göz damlası ve deri emilimi bozmaz.',
        detailedRuling:
          'Şâfiî mezhebinde tabii olmayan yollarla (deri gözenekleri, göz gibi) vücuda giren maddeler orucu bozmaz. Ancak boğaz ve solunum yoluyla doğrudan iç boşluğa ulaşan maddelerde klasik metinler ihtiyatlıdır; çağdaş Şâfiî fakihleri astım spreyindeki mikroskobik buharın gıda değil hava/oksijen hükmünde olduğunu belirterek ruhsat vermektedir.',
        evidence:
          'Menfez-i meftûh (açık tabii kanal) şartı ve gözün bu kapsamda yer almaması.',
        reasoning:
          'Mideye ulaşmayan veya beslenme niteliği bulunmayan tıbbî uygulamalar orucun ruhuna aykırı değildir.',
        classicalSource: 'Nevevî, el-Mecmû’, VI, 313–322.',
      },
      maliki: {
        madhhab: 'maliki',
        rulingSummary: 'Boğaza tadı ulaşan damlada ihtiyatlıdır; mideye ulaşmayan kas içi tedavi orucu bozmaz.',
        detailedRuling:
          'Klasik Mâlikî doktrini göze veya kulağa damlatılan sıvının boğazda tadı hissedilirse orucu bozacağını söyler. Çağdaş Mâlikî fakihleri ise tıbbî anatomi verileri ışığında göz damlasının miktarının son derece az (bir damla ≈ 0,05 ml) ve emilir nitelikte olduğunu belirterek orucu bozmayacağını ifade etmiştir.',
        evidence:
          'Ağız çalkalamadan sonra kalan eser miktardaki ıslaklığın affedilmesi (garar/eser-i yesîr kıyaslaması).',
        reasoning:
          'Tıbbî zorunluluk ve damlanın beslenme işlevi görmemesi kolaylaştırma ilkesini devreye sokar.',
        classicalSource: 'Desûkî, Hâşiye ale’ş-Şerhi’l-Kebîr, I, 524.',
      },
      hanbeli: {
        madhhab: 'hanbeli',
        rulingSummary: 'İbn Teymiyye’nin "besleyici olan bozar" ilkesi çağdaş fetvaların ana dayanağıdır.',
        detailedRuling:
          'Klasik Hanbelî kitapları boğaza ulaşan sıvılarda ihtiyatlı olsa da İbn Teymiyye, Kur’an ve Sünnet’te yalnızca yeme, içme ve besleyici unsurların orucu bozduğunu ispatlamıştır. Buna göre göz-kulak damlası, dil altı kalp hapı (yutulmadan emilen), aşı, insülin ve astım spreyi orucu bozmaz.',
        evidence:
          'Oruç ayetindeki "yiyiniz, içiniz" (Bakara 2/187) nassının dil ve örf çerçevesi.',
        reasoning:
          'İbadetleri geçersiz kılan sebepler kat’î veya açık kıyasla sabit olmalıdır; şüpheden hareketle tedavi gören hastanın orucu fâsid sayılmaz.',
        classicalSource: 'İbn Kudâme, el-Muğnî, IV, 348; İbn Teymiyye, Mecmûu’l-Fetâvâ, XXV, 233–245.',
      },
    },
    contemporaryNote:
      'Uluslararası İslam Fıkıh Akademisi (Cidde, 1997, Karar No: 93/1/10) ve Diyanet İşleri Yüksek Kurulu; göz ve kulak damlası, kalp için dil altı hapı, astım spreyi, besleyici olmayan kas/damar içi iğneler ve kan tahlilinin orucu bozmadığına; besleyici serum, vitamin enjeksiyonu ve kan naklinin ise orucu bozduğuna karar vermiştir.',
    relatedKaideIds: ['kaide-17', 'kaide-21', 'kaide-22'],
  },
  {
    id: 'kredi-karti-ve-puanlar',
    code: 'FIK-16',
    title: 'Kredi Kartı Kullanımı, Kart Puanları ve Gecikme Şartı',
    arabicTitle: 'بطاقات الائتمان الشرعية والشرط الربوي والنقاط التشجيعية',
    domain: 'Güncel Meseleler',
    consensusStatus: 'İhtilaflı Mesele',
    readMinutes: 7,
    summary:
      'Günlük ödeme aracı hâline gelen kredi kartı sözleşmesindeki gecikme faizi maddesinin hukukî etkisi, vadesinde ödemenin hükmü ve alışverişlerden kazanılan puanların meşruiyeti.',
    introProse:
      'Modern şehir hayatında ulaşım, e-ticaret, otel rezervasyonu ve fatura ödemelerinde kredi kartı fiilen zorunlu bir ödeme aracına dönüşmüştür. Kredi kartı fıkhî açıdan üçlü bir ilişki (kefâlet, havâle, vekâlet ve karz unsurları) barındırır. Asıl fıkhî tartışma, kart hamili borcunu her ay son ödeme tarihinde tam ödeyerek hiç faiz ödemese dahi, sözleşme metninde yer alan gecikme faizi şartını imzalamasının caiz olup olmadığı noktasında düğümlenir.',
    pullQuote: {
      text: 'Hâcet umûmîleştiğinde zaruret hükmünü alır; ancak faiz fiilen ödenmediği sürece ödeme aracının kullanımı borçlu için titiz bir ödeme disiplini gerektirir.',
      attribution: 'Çağdaş Fıkıh Akademileri Müzakereleri · Mecelle md. 32 ekseni',
    },
    primaryTexts: [
      {
        type: 'Ayet',
        reference: 'Bakara Sûresi, 2/278',
        text: 'Ey iman edenler! Allah’tan korkun ve gerçekten iman etmiş kimseler iseniz faizden arta kalanı bırakın.',
      },
      {
        type: 'Hadis',
        reference: 'Müslim, Müsâkât, 106',
        text: 'Hz. Peygamber (s.a.v.) faizi yiyeni, yedireni, yazanı ve şahitlik edenleri uyarmıştır.',
      },
    ],
    opinions: {
      hanefi: {
        madhhab: 'hanefi',
        rulingSummary: 'Fâsid şart ilkesi ve umûmî hâcet gereği: Faize düşmeme azmi ve vadesinde ödeme şartıyla caizdir.',
        detailedRuling:
          'Hanefî akit teorisinde aslı meşru bir sözleşmeye eklenen fâsid bir şart (gecikme faizi maddesi), özellikle kart katılım bankasından temin edilemiyor ve günlük işlerde yaygın ihtiyaç (umûmî hâcet) bulunuyorsa, borcun tamamını son ödeme gününden önce ödeyip asla faiz doğurmama şartıyla kart kullanımına cevaz verilmiştir. Kart puanları ise satıcı/bankanın ticari teşvik hibesi (hediye) olarak değerlendirilir.',
        evidence:
          'Hanefî fıkhında "fâsid şartın bazan lağv olup akdin sahih kalması" ve Mecelle md. 32 (umûmî hâcet).',
        reasoning:
          'Kredi kartı bir borçlanma aracı değil, vadesinde ödendiğinde ücretsiz ödeme ve havale aracıdır; gecikme faizi ise borçlunun kendi iradesiyle kaçınabileceği tâlî bir yaptırımdır.',
        classicalSource: 'İbn Âbidîn, Reddü’l-Muhtâr, V, 84 (fâsid şartlar); Diyanet İşleri Yüksek Kurulu Kararları.',
      },
      safii: {
        madhhab: 'safii',
        rulingSummary: 'Sözleşmede faiz şartı bulunması ihtiyat gerektirir; faizsiz katılım kartı veya banka kartı tercih edilir.',
        detailedRuling:
          'Şâfiî akit usûlünde akdin içine dercedilen haram şart (ribâ şartı) sözleşmeyi sakatlar. Bu nedenle çağdaş Şâfiî âlimlerinin önemli bir kısmı, gecikme faizi şartı içeren klasik kredi kartı sözleşmesini imzalamaktan sakınmayı, bunun yerine faizsiz çalışan banka kartı (debit) veya katılım bankası kartlarını kullanmayı gerekli görür.',
        evidence:
          'Şâfiî fıkhında şart-ı fâsidin akdin sıhhatini zedelemesi prensibi.',
        reasoning:
          'Müslüman, fiilen ödemeyecek olsa dahi kendi rızasıyla faiz ödeme taahhüdü altına girmemelidir.',
        classicalSource: 'Nevevî, Ravzatü’t-Tâlibîn, III, 402; Çağdaş Şâfiî fıkıh kurulları.',
      },
      maliki: {
        madhhab: 'maliki',
        rulingSummary: 'Sedd-i zerâi’ gereği faize düşme ihtimali olanlar kullanmamalı; katılım/ön ödemeli kartlar esastır.',
        detailedRuling:
          'Mâlikî mezhebinin sedd-i zerâi’ (harama giden yolların kapatılması) ilkesine göre, ödeme disiplini zayıf olan veya asgarî ödeme tuzağına düşme riski taşıyan kimselerin kredi kartı alması caiz değildir. Faizsiz finans kurumlarının gecikme faizi almayan kartları ise ticari kefalet ve vekalet ücreti çerçevesinde meşru görülür.',
        evidence:
          'Ribâya vesile olan akitlerin önleyici olarak kısıtlanması.',
        reasoning:
          'Tüketim alışkanlığını borçlanmaya ve faize sürükleyen araçlarda toplumsal koruma önceliklidir.',
        classicalSource: 'Karâfî, el-Furûk, II, 33; İslam Fıkıh Akademisi Karar No: 108 (2/12).',
      },
      hanbeli: {
        madhhab: 'hanbeli',
        rulingSummary: 'Klasik faiz şartlı sözleşme caiz görülmez; yalnızca gecikme faizsiz (şer’î) kartlar caizdir.',
        detailedRuling:
          'Uluslararası İslam Fıkıh Akademisi’nin (2000, Karar No: 108) Hanbelî ağırlıklı değerlendirmesine göre, kart hamili faiz ödememe niyetinde olsa bile faiz şartı taşıyan kredi kartı sözleşmesi akdetmek caiz değildir. Buna karşılık gecikme faizi şartı içermeyen (katılım bankası) kartları ile banka kartları caizdir.',
        evidence:
          'Akdin imzalanmasıyla haram şartın hukuken ikrar edilmiş olması.',
        reasoning:
          'Faizsiz alternatifler (banka kartı, sanal ön ödemeli kart, katılım kartı) mevcutken faiz şartlı sözleşmeye zaruret oluşmaz.',
        classicalSource: 'İbn Kudâme, el-Muğnî, VI, 323; Mecelletü Mecma’i’l-Fıkhi’l-İslâmî, Sayı 12.',
      },
    },
    contemporaryNote:
      'Özetle çağdaş fıkıh otoriteleri şu üç noktada birleşir: (1) Öncelikli tercih banka kartı (debit) veya gecikme faizi uygulamayan katılım bankası kartıdır. (2) Zorunlu hâllerde kredi kartı kullanılıyorsa borcun tamamı son ödeme gününde kapatılmalı ve asla faizli nakit avans çekilmemelidir. (3) Alışverişten kazanılan puanlar, faizsiz kullanım şartıyla satıcının/bankanın indirim ve promosyon hibesi sayılır.',
    relatedKaideIds: ['kaide-3', 'kaide-19', 'kaide-32'],
  },
  {
    id: 'internetten-alisveris-ve-cayma-hakki',
    code: 'FIK-17',
    title: 'İnternetten Alışveriş, Görmeden Satın Alma ve Cayma Hakkı',
    arabicTitle: 'التجارة الإلكترونية وبيع الغائب على الصفة وخيار الرؤية',
    domain: 'Muamelat',
    consensusStatus: 'İhtilaflı Mesele',
    readMinutes: 6,
    summary:
      'E-ticarette ürünü fiziken görmeden fotoğraf ve teknik özelliklere göre satın almanın (bey’u’l-gâib) geçerliliği, görme muhayyerliği (hıyârü’r-rü’ye) ve 14 günlük cayma hakkı.',
    introProse:
      'Günümüzde günlük alışverişlerin büyük bölümü çevrimiçi platformlar üzerinden, alıcının malı fiziken eline alıp incelemeden sadece ekran görüntüsü ve teknik açıklamasına dayanarak gerçekleştirdiği mesafeli sözleşmelerle yapılmaktadır. Klasik İslam sözleşme hukuku bu durumu asırlar önce "bey’u’l-gâib" (mecliste hazır olmayan malın satışı) ve "hıyârü’r-rü’ye" (görme muhayyerliği) kurumlarıyla ayrıntılı biçimde düzenlemiştir.',
    pullQuote: {
      text: 'Görmediği bir şeyi satın alan kimse, onu gördüğü zaman muhayyerdir; dilerse alır, dilerse reddeder.',
      attribution: 'Mecelle-i Ahkâm-ı Adliyye, Madde 320',
    },
    primaryTexts: [
      {
        type: 'Ayet',
        reference: 'Nisâ Sûresi, 4/29',
        text: 'Mallarınızı aranızda bâtıl yollarla yemeyin; ancak karşılıklı rızaya dayanan ticaret müstesnadır.',
      },
      {
        type: 'İcmâ / Eser',
        reference: 'Dârekutnî, Sünen, III, 4; Mecelle md. 320',
        text: 'Görmediği bir şeyi satın alan kimse, onu gördüğünde kabul veya reddetme muhayyerliğine sahiptir.',
      },
    ],
    opinions: {
      hanefi: {
        madhhab: 'hanefi',
        rulingSummary: 'Görmeden satın alma sahihtir; alıcı ürünü teslim alıp gördüğünde koşulsuz iade hakkına (hıyârü’r-rü’ye) sahiptir.',
        detailedRuling:
          'Hanefî mezhebine göre alıcı ürünü görmeden satın aldığında akit sahih ancak alıcı açısından gayr-i lâzım (bağlayıcı değil) olarak kurulur. Kargo gelip alıcı ürünü bizzat gördüğünde, üründe ayıp olmasa dahi beğenmediği takdirde tek taraflı olarak sözleşmeden dönüp iade edebilir (hıyârü’r-rü’ye).',
        evidence:
          'Görme muhayyerliği hadisi ve alıcının tam rızasının ancak malı fiilen gördükten sonra kemale ermesi.',
        reasoning:
          'Bu sistem hem uzaktan ticareti mümkün kılar hem de alıcıyı yanıltıcı fotoğraf veya eksik tanıtımdan tam anlamıyla korur.',
        classicalSource: 'Kâsânî, Bedâyiu’s-Sanâyi’, V, 292–298; Mecelle, md. 320–335.',
      },
      safii: {
        madhhab: 'safii',
        rulingSummary: 'Klasik görüşte görmeden muayyen mal satışı ihtilaflıdır; nitelikleri tam yazılı standart ürünlerde selem/vasıf satışı geçerlidir.',
        detailedRuling:
          'Şâfiî mezhebinin yeni (cedîd) görüşünde, görmeden belirli (muayyen) bir eşyanın satışı cehâlet ve garar riski nedeniyle sahih görülmez. Ancak nitelikleri standart kod, ölçü ve fotoğrafla tamamen belirlenen seri üretim ürünlerin satışı ile alıcıya iade şartı (hıyârü’ş-şart) tanınması belirsizliği giderir.',
        evidence:
          'Garar (belirsizlik) satışını yasaklayan sahih hadis (Müslim, Büyû’, 4).',
        reasoning:
          'Malın tam vasıfları bilinmeden yapılan satışlar teslim sonrası yoğun uyuşmazlığa (nizâ) yol açar.',
        classicalSource: 'Nevevî, el-Mecmû’, IX, 289–295.',
      },
      maliki: {
        madhhab: 'maliki',
        rulingSummary: 'Vasıfları açıkça beyan edilerek görmeden satış (bey’ ale’l-bernamec) sahihtir; vasfa uymazsa iade edilir.',
        detailedRuling:
          'Mâlikî mezhebi, malın teknik katalog ve vasıf listesiyle (bernamec) görmeden satılmasını tamamen caiz ve bağlayıcı görür. Ürün teslim edildiğinde ilan edilen niteliklere tam uyuyorsa satış kesinleşir; uymuyorsa veya ayıplıysa alıcının fesih hakkı doğar.',
        evidence:
          'Ticaret kolaylığı ve katalog/liste üzerinden satışa dair Medine ticaret örfü.',
        reasoning:
          'Standart vasıf beyanı gararı ortadan kaldırır; ayrıca satıcı yasal cayma hakkı tanıyorsa bu da şart muhayyerliği olarak geçerlidir.',
        classicalSource: 'İbn Rüşd, Bidâyetü’l-Müctehid, II, 179; Desûkî, Hâşiye, III, 27.',
      },
      hanbeli: {
        madhhab: 'hanbeli',
        rulingSummary: 'Vasıf beyanıyla görmeden satış caizdir; taraflar istedikleri süre kadar cayma şartı (hıyârü’ş-şart) koyabilir.',
        detailedRuling:
          'Hanbelî mezhebi hem nitelikleri tanımlanmış ürünlerin görmeden satışını hem de alıcıya belirli gün (örneğin 14 gün) cayma hakkı tanınmasını — üç gün sınırı olmaksızın — tamamen sahih kabul eder.',
        evidence:
          'Akit şartlarında serbestlik ve "Müslümanlar koydukları şartlara bağlıdır" hadisi.',
        reasoning:
          'Alıcı ve satıcının karşılıklı rızayla kararlaştırdığı iade süresi tüketicinin güvenini artırır ve hukukî belirlilik sağlar.',
        classicalSource: 'İbn Kudâme, el-Muğnî, VI, 21–32.',
      },
    },
    contemporaryNote:
      'Modern tüketici hukukundaki 14 günlük mesafeli satış cayma hakkı, Hanefîlerin "hıyârü’r-rü’ye" ve Hanbelîlerin süresiz "hıyârü’ş-şart" teorileriyle tam bir uyum içindedir. Ancak alıcının ürünü sırf geçici olarak kullanıp (örneğin bir davette giyip) sonra iade etmek niyetiyle sipariş vermesi, dürüstlük ilkesine ve "zarar vermek yoktur" kaidesine aykırıdır.',
    relatedKaideIds: ['kaide-2', 'kaide-19', 'kaide-36', 'kaide-43'],
  },
  {
    id: 'mesai-saatinde-ibadet-ve-is-hukuku',
    code: 'FIK-18',
    title: 'İş Hayatı, Mesai Saatinde İbadet ve Helâl Kazanç Sınırları',
    arabicTitle: 'أحكام الأجير الخاص وأداء الفرائض في وقت العمل',
    domain: 'Muamelat',
    consensusStatus: 'İttifakla Sabit',
    readMinutes: 6,
    summary:
      'Özel iş akdiyle çalışan işçinin (ecîr-i hâs) mesai saatleri içinde farz namazları kılması, işveren izni olmadan şahsî işlerle meşgul olması ve iş yeri imkânlarını kullanmasının fıkhî hükmü.',
    introProse:
      'Çalışma hayatında işçi-işveren ilişkisi klasik fıkıhta "icâre-i âdemî" (hizmet/iş akdi) babında incelenir ve çalışan kişi "ecîr-i hâs" (belirli bir işverene belirli süreyle emeğini tahsis eden) olarak tanımlanır. Mesai saatleri içinde vakti giren farz namazların edası, nafile ibadetlerin sınırı, mesai süresince şahsî telefon/internet kullanımı ve iş yerinin eşyasından yararlanma konuları günlük helâl kazanç hassasiyetinin merkezindedir.',
    pullQuote: {
      text: 'İş akdiyle belirli vakti işverene tahsis edilen çalışan (ecîr-i hâs), o süre içinde işverenin izni veya örfün cevazı olmaksızın başkasının yahut kendi özel işiyle meşgul olamaz.',
      attribution: 'Mecelle-i Ahkâm-ı Adliyye, Madde 422 & 425 şerhi',
    },
    primaryTexts: [
      {
        type: 'Ayet',
        reference: 'Mâide Sûresi, 5/1',
        text: 'Ey iman edenler! Akitlerinizi (sözleşmelerinizi) tam olarak yerine getirin.',
      },
      {
        type: 'Hadis',
        reference: 'Buhârî, İcâre, 14; İbn Mâce, Rühûn, 4',
        text: 'İşçiye ücretini alın teri kurumadan veriniz.',
      },
      {
        type: 'Hadis',
        reference: 'Tirmizî, Ahkâm, 17',
        text: 'Müslümanlar, helâli haram veya haramı helâl kılmadıkça kendi aralarında koydukları şartlara bağlıdırlar.',
      },
    ],
    opinions: {
      hanefi: {
        madhhab: 'hanefi',
        rulingSummary: 'Mesai içinde farz namazlar (ve revâtib sünnetler) iş akdinden müstesnadır; ücretten kesinti yapılmaz.',
        detailedRuling:
          'Hanefî mezhebine göre ecîr-i hâs, mesai saatleri içinde vakti giren beş vakit farz namazları ve Cuma namazını kılmak için gerekli makul süreyi kullanabilir; işveren buna engel olamaz ve bu süre sebebiyle ücretten kesinti yapamaz. Ancak uzun nafile ibadetler veya işverenin izni olmadan şahsî iş takibi caiz değildir ve emeğin karşılığını zedeler.',
        evidence:
          'Şer’î farzların yerine getirilmesi her sözleşmenin zımnî ve tabiî istisnasıdır (Mecelle md. 43: örfen ma’rûf olan şart kılınmış gibidir).',
        reasoning:
          'Kulun Allah’a karşı aslî yükümlülüğü (farz namaz), özel hukuk sözleşmesiyle ortadan kaldırılamaz; buna karşılık sözleşme dışı zaman kayıpları emanete hıyanettir.',
        classicalSource: 'İbn Âbidîn, Reddü’l-Muhtâr, VI, 70–72; Ali Haydar Efendi, Dürerü’l-Hükkâm, I, 456.',
      },
      safii: {
        madhhab: 'safii',
        rulingSummary: 'Farz namaz ve zorunlu insani ihtiyaçlar sözleşmeden örfen istisna edilmiştir; fazlası izne tabidir.',
        detailedRuling:
          'Şâfiî mezhebi, çalışanın mesai içinde farz namazı ve abdest gibi zorunlu ihtiyaçları karşılamasını iş akdinin doğal gereği sayar. Bununla birlikte işverenin malını ve mesai süresini emanet (yed-i emânet) olarak koruma yükümlülüğünü vurgular; izinsiz özel kullanım ve işten kaytarma ücreti şüpheli hâle getirir.',
        evidence:
          'Örfî istisna ve emanet sorumluluğu ilkeleri.',
        reasoning:
          'İşçinin emeği sözleşme süresince işverene aittir; dinî farzlar ve kısa örfî molalar dışında mesainin şahsî amaçla tüketilmesi hak ihlalidir.',
        classicalSource: 'Nevevî, Ravzatü’t-Tâlibîn, V, 224; Şirbînî, Muğni’l-Muhtâc, II, 354.',
      },
      maliki: {
        madhhab: 'maliki',
        rulingSummary: 'Farz ibadetler ve yerleşik iş yeri örfündeki kısa molalar caizdir; işverenin izni esastır.',
        detailedRuling:
          'Mâlikî mezhebi iş akdinde örf ve âdeti (iş yerinin yazılı/yazısız kurallarını) hakem kılar. Farz namaz ve Cuma için makul zaman ayrılması tabiidir; iş yerinin yazıcısı, aracı veya internetinin özel işlerde kullanılması ise işverenin açık veya örfî rızasına (müsâmaha) bağlıdır.',
        evidence:
          'Âdetin muhakkem olması ve kul hakkının korunması.',
        reasoning:
          'Hem işverenin çalışanı aşırı yükle ezmemesi hem de çalışanın işi savsaklamaması karşılıklı adalet dengesidir.',
        classicalSource: 'Desûkî, Hâşiye ale’ş-Şerhi’l-Kebîr, IV, 22–28.',
      },
      hanbeli: {
        madhhab: 'hanbeli',
        rulingSummary: 'İşveren çalışanın farz namazını engelleyemez; çalışan da mesaiyi tam ve özenle ifa etmekle yükümlüdür.',
        detailedRuling:
          'Hanbelî mezhebine göre bir işverenin çalışana farz namazı veya Cuma’yı yasaklayan şart koşması bâtıldır. Öte yandan çalışan, mesai saatlerinde kasten işi aksatır veya işverenin izni olmadan özel iş yaparsa hak etmediği kısım kul hakkı doğurur ve helâlleşme/telafi gerektirir.',
        evidence:
          '"Allah’a isyan olan yerde kula itaat yoktur" (Buhârî, Ahkâm, 4) hadisi ve akde vefa emri.',
        reasoning:
          'İslam iş ahlâkı, "ihsan" (işi en güzel ve eksiksiz yapma) ile ibadet hürriyetini birbirinin rakibi değil tamamlayıcısı olarak görür.',
        classicalSource: 'İbn Kudâme, el-Muğnî, VIII, 128–134.',
      },
    },
    contemporaryNote:
      'Modern çalışma düzeninde işverenin çalışanlara öğle/ikindi namazı ve Cuma için makul zaman tanıması dinî bir hak olduğu kadar örfî bir sorumluluktur. Çalışanların da mesai saatlerinde şahsî sosyal medya, özel ticaret veya kurum eşyasını izinsiz kullanma gibi hak ihlallerinden kaçınmaları, maaşın helâl ve bereketli olmasının temel şartıdır.',
    relatedKaideIds: ['kaide-19', 'kaide-36', 'kaide-43'],
  },
  {
    id: 'namazlarin-cem-edilmesi',
    code: 'FIK-19',
    title: 'Namazların Cem’ Edilmesi (Birleştirilmesi) ve Günlük Meşakkat',
    arabicTitle: 'الجمع بين الصلاتين في السفر والحضر عند الحاجة',
    domain: 'İbadet',
    consensusStatus: 'İhtilaflı Mesele',
    readMinutes: 6,
    summary:
      'Öğle ile ikindi veya akşam ile yatsı namazlarının yolculukta, hastalıkta, yağmurda yahut ameliyat ve nöbet gibi olağanüstü iş hâllerinde tek vakitte birleştirilmesinin (cem’) hükmü.',
    introProse:
      'Günlük şehir hayatında uzun süreli ameliyatlara giren hekimler, kesintisiz vardiyada çalışan personel, kronik hastalar ve uzun mesafeli yolcular namaz vakitlerini kaçırma endişesiyle "cem’" ruhsatının sınırlarını sıklıkla araştırmaktadır. Kur’an’da namazların belirli vakitlere bağlı olarak farz kılındığı (Nisâ 4/103) belirtilmekle birlikte, Hz. Peygamber’in (s.a.v.) muhtelif zamanlarda iki namazı birleştirerek kıldığı sahih hadislerle sabittir. Mezhepler arasındaki asıl fark, bu rivayetlerin hakiki cem’ mi yoksa şeklî cem’ (cem’-i sûrî) mi olduğu noktasındadır.',
    pullQuote: {
      text: 'Namazların vakitleri kat’î nasslarla sabit olduğundan, Arafat ve Müzdelife dışındaki birleştirmeler ancak ağır zaruret ve alışkanlık hâline getirmeme kaydıyla değerlendirilir.',
      attribution: 'İbn Kudâme, el-Muğnî, III, 132–137',
    },
    primaryTexts: [
      {
        type: 'Ayet',
        reference: 'Nisâ Sûresi, 4/103',
        text: 'Şüphesiz namaz, müminlere vakitleri belirlenmiş bir farz olarak yazılmıştır.',
      },
      {
        type: 'Hadis',
        reference: 'Müslim, Salâtü’l-müsâfirîn, 49–50',
        text: 'İbn Abbas’tan: Resûlullah (s.a.v.) Medine’de korku ve yağmur olmaksızın öğle ile ikindiyi, akşam ile yatsıyı cem’ etti. Niçin böyle yaptığı sorulunca "Ümmetine zorluk çıkarmamak için" cevabını verdi.',
      },
    ],
    opinions: {
      hanefi: {
        madhhab: 'hanefi',
        rulingSummary: 'Arafat ve Müzdelife dışında hakikî cem’ yoktur; ancak zorluk hâlinde "cem’-i sûrî" (şeklî cem’) yapılabilir.',
        detailedRuling:
          'Hanefî mezhebine göre hacdaki Arafat (öğle+ikindi) ve Müzdelife (akşam+yatsı) dışında yolculukta dahi bir namazı kendi vaktinin dışına çıkarmak (hakikî cem’) caiz değildir. Bunun yerine "cem’-i sûrî" uygulanır: ilk namaz kendi vaktinin en son dakikalarında, ikinci namaz ise vaktinin hemen başında kılınarak iki namaz fiilen peş peşe ama kendi vakitleri içinde eda edilmiş olur.',
        evidence:
          'Nisâ 4/103 ayetindeki vakit tayininin kat’î oluşu ve İbn Mes’ûd’un "Hz. Peygamber’in Arafat ve Müzdelife dışında hiçbir namazı vakti dışında kıldığını görmedim" rivayeti (Buhârî, Hac, 99).',
        reasoning:
          'Mütevâtir vakit sınırları, farklı yorumlara açık âhâd rivayetlerle daraltılmaz; İbn Abbas hadisi cem’-i sûrî şeklinde yorumlanarak bütün deliller uzlaştırılır.',
        classicalSource: 'Kâsânî, Bedâyiu’s-Sanâyi’, I, 126; Merğînânî, el-Hidâye, I, 43.',
      },
      safii: {
        madhhab: 'safii',
        rulingSummary: 'Yolculukta ve cemaatle kılınırken şiddetli yağmurda hakikî cem’ (takdîm veya te’hîr) caizdir.',
        detailedRuling:
          'Şâfiî mezhebine göre meşru ve asgarî sefer mesafesindeki yolculuklarda öğle ile ikindi, akşam ile yatsı hem öne alınarak (cem’-i takdîm) hem ertelenerek (cem’-i te’hîr) kılınabilir. Yağmurda ise sadece camide cemaatle kılınırken cem’-i takdîm yapılabilir; hastalıkta ise meşhur görüş cem’e izin vermez (Nevevî gibi bazı Şâfiîler hastalıkta da caiz görür).',
        evidence:
          'Enes b. Mâlik ve Muâz b. Cebel’in Hz. Peygamber’in Tebük yolculuğunda namazları cem’ ettiğine dair sahih hadisleri.',
        reasoning:
          'Yolculuk ve şiddetli yağmurdaki fiilî meşakkat, vakitler arası esnekliği (ruhsat) meşru kılar.',
        classicalSource: 'Nevevî, el-Mecmû’, IV, 370–384.',
      },
      maliki: {
        madhhab: 'maliki',
        rulingSummary: 'Yolculuk, şiddetli hastalık (bayılma/ağır meşakkat) ve yağmur-çamur hâllerinde cem’ caizdir.',
        detailedRuling:
          'Mâlikî mezhebi yolculuk ve yağmurun yanı sıra, ikinci namazın vaktinde bilincini kaybetme veya çok ağır sıkıntı yaşama ihtimali bulunan hastalarda da namazların birleştirilmesine ruhsat tanır.',
        evidence:
          'İmam Mâlik’in el-Muvatta’da naklettiği Medine uygulamaları ve meşakkat ilkesi.',
        reasoning:
          'Hastanın veya yolcunun namazı büsbütün terk etme veya kazaya bırakma tehlikesi karşısında cem’ ruhsatı ibadetin devamlılığını korur.',
        classicalSource: 'İmam Mâlik, el-Muvatta’, Sefer, 1–5; İbn Rüşd, Bidâyetü’l-Müctehid, I, 171.',
      },
      hanbeli: {
        madhhab: 'hanbeli',
        rulingSummary: 'Yolculuk, hastalık, emzirme/istihâze zorluğu ve alışkanlık hâline getirmemek şartıyla ağır meşakkatte cem’ caizdir.',
        detailedRuling:
          'Hanbelî mezhebi cem’ konusunda en geniş ruhsat alanını sunar. Yolculuk, hastalık, yağmur, dondurucu soğuk ve şiddetli çamurun yanı sıra; görevini bırakması hâlinde büyük zarar doğacak (ameliyattaki cerrah, ağır özürlü hasta gibi) kimselerin, alışkanlık hâline getirmemek kaydıyla öğle-ikindi veya akşam-yatsıyı birleştirebileceğini kabul eder.',
        evidence:
          'Müslim’deki İbn Abbas hadisi ("Ümmetine zorluk çıkarmamak için").',
        reasoning:
          'İslam’da kolaylık esastır; ancak bu ruhsatın keyfî biçimde düzenli alışkanlığa dönüştürülmesi kesinlikle caiz değildir.',
        classicalSource: 'İbn Kudâme, el-Muğnî, III, 129–138.',
      },
    },
    contemporaryNote:
      'Günümüzde uzun uçuşlar, saatler süren cerrahi operasyonlar veya acil âfet müdahaleleri gibi namazı vaktinde kılmanın fiilen imkânsızlaştığı istisnaî durumlarda, namazı tamamen kazaya bırakmak yerine önce Hanefî usulüyle cem’-i sûrî; bu da mümkün değilse Şâfiî/Hanbelî içtihadına dayanarak cem’ ruhsatıyla vaktinde eda etmek çağdaş fetva kurullarınca meşru görülmektedir.',
    relatedKaideIds: ['kaide-17', 'kaide-18', 'kaide-22'],
  },
  {
    id: 'gida-katki-maddeleri-jelatin-ve-alkol',
    code: 'FIK-20',
    title: 'Gıda Katkı Maddeleri, Jelatin ve Alkol İçeren Günlük Ürünler',
    arabicTitle: 'المواد المضافة والجيلاتين والاستحالة والكحول في المنتجات اليومية',
    domain: 'Güncel Meseleler',
    consensusStatus: 'İhtilaflı Mesele',
    readMinutes: 7,
    summary:
      'Hazır gıdalardaki katkı maddeleri (jelatin, emülgatörler) ile kolonya, parfüm ve dezenfektanlardaki sentetik etil alkolün klasik "istihâle" ve "istihlâk" ilkeleriyle fıkhî tahlili.',
    introProse:
      'Modern gıda ve kozmetik sanayii, tüketicilerin her gün karşılaştığı yüzlerce kimyasal katkı maddesini gündelik hayatın parçası hâline getirmiştir. İslam fıkhı bu yeni ürünleri iki kadim usûl mekanizmasıyla analiz eder: "istihâle" (bir maddenin kimyasal yapısının tamamen değişerek yeni bir maddeye dönüşmesi, örneğin şarabın sirke olması) ve "istihlâk" (çok az miktardaki bir unsurun büyük bir sıvı/karışım içinde eserini ve vasfını tamamen kaybederek yok olması).',
    pullQuote: {
      text: 'Necis bir maddenin hakikati ve kimyasal tabiatı tamamen değişip başka bir maddeye dönüştüğünde (istihâle), eski maddesine ait hüküm de ortadan kalkar.',
      attribution: 'İbn Âbidîn, Reddü’l-Muhtâr, I, 316',
    },
    primaryTexts: [
      {
        type: 'Ayet',
        reference: 'Bakara Sûresi, 2/168',
        text: 'Ey insanlar! Yeryüzündeki şeylerin helâl ve temiz (tayyib) olanlarından yiyin.',
      },
      {
        type: 'Ayet',
        reference: 'Mâide Sûresi, 5/90',
        text: 'Ey iman edenler! Şarap (hamr), kumar, dikili taşlar ve fal okları şeytan işi birer pisliktir; bunlardan kaçının.',
      },
      {
        type: 'Hadis',
        reference: 'Buhârî, İman, 39; Müslim, Müsâkât, 107',
        text: 'Helâl bellidir, haram da bellidir; ikisi arasında pek çok insanın bilmediği şüpheli şeyler vardır. Kim şüphelilerden sakınırsa dinini ve ırzını korumuş olur.',
      },
    ],
    opinions: {
      hanefi: {
        madhhab: 'hanefi',
        rulingSummary: 'İstihâle (tam kimyasal dönüşüm) temizleyicidir; üzüm dışı sentetik alkolün temizlik/kolonyada dıştan kullanımı caizdir.',
        detailedRuling:
          'Hanefî mezhebinde (özellikle İmam Muhammed ve müftâ bih görüşe göre) istihâle temizleyicidir. Ayrıca Ebû Hanîfe ve Ebû Yûsuf’a göre üzüm şarabı dışındaki maddelerden (sentetik/tahıl) elde edilen alkolün içilmesi sarhoşluk sebebiyle haram olmakla birlikte, bizzat maddesi necis-i ayn sayılmadığından dezenfektan, kolonya veya parfüm olarak dıştan kullanılması namaza engel teşkil etmez. Gıdadaki jelatin ise helâl kesim hayvanlardan elde edilmelidir.',
        evidence:
          'Tuz gölüne düşüp tamamen tuza dönüşen veya yanıp kül olan necasetin temizlenmesi ve Mâide 5/90’daki "rics" ifadesinin ma’nevî pislik boyutunun tahlili.',
        reasoning:
          'İçmek için üretilmemiş sanayi/kozmetik alkolü ile sarhoş edici içkiyi birbirinden ayırmak günlük temizlik ve tıbbî hijyende umûmü’l-belvâ kolaylığı sağlar.',
        classicalSource: 'Serahsî, el-Mebsût, XXIV, 12–28; İbn Âbidîn, Reddü’l-Muhtâr, I, 316 & VI, 454.',
      },
      safii: {
        madhhab: 'safii',
        rulingSummary: 'İstihâleyi çok dar tutar; sarhoş edici her sıvı alkol necistir, ancak tıbbî/hijyen zaruretleri ayrı değerlendirilir.',
        detailedRuling:
          'Şâfiî mezhebine göre istihâle sadece şarabın kendiliğinden sirkeye dönüşmesi ve derinin tabaklanması gibi nassla sınırlı durumlarda geçerlidir. Domuz veya gayr-i şer’î kesim kaynaklı jelatinin tam kimyasal dönüşüm geçirmediği kabul edilerek tüketimi caiz görülmez. Yüksek oranlı alkol içeren parfümler konusunda da ihtiyatlıdır; ancak alkolsüz esanslar tercih edilir.',
        evidence:
          'Mâide 5/90’daki "rics" kelimesinin hakiki maddî necaset anlamında yorumlanması.',
        reasoning:
          'Şüpheli gıda ve necasetlerde ihtiyat esastır; helâl sertifikalı bitkisel veya helâl kesim alternatifler varken şüpheliye gidilmez.',
        classicalSource: 'Nevevî, el-Mecmû’, II, 563–578.',
      },
      maliki: {
        madhhab: 'maliki',
        rulingSummary: 'Tam kimyasal dönüşümü (istihâle) temizleyici kabul eder; ancak domuz jelatininde uzman kimya raporları belirleyicidir.',
        detailedRuling:
          'Mâlikî mezhebi istihâle konusunda Hanefîlere yakındır: bir madde aslî özelliklerini ve kimyasal kimliğini tamamen kaybedip yeni bir maddeye dönüşürse eski hükmü düşer. Bununla birlikte günümüz gıda kimyacıları jelatinde kollajen zincirinin kısmen korunduğunu belirttiğinden, domuz kaynaklı jelatinlerden kaçınılması gerekir.',
        evidence:
          'Değişen hakikatle birlikte illetin de değişmesi prensibi.',
        reasoning:
          'Fıkhî hüküm laboratuvar ve kimya ilminin tespit ettiği "tam dönüşüm var mı yok mu" gerçeğine göre verilir.',
        classicalSource: 'Desûkî, Hâşiye ale’ş-Şerhi’l-Kebîr, I, 52.',
      },
      hanbeli: {
        madhhab: 'hanbeli',
        rulingSummary: 'İbn Teymiyye’ye göre istihâle temizler ve içki dışındaki alkol haricî kullanımda necis değildir; gıdada helâl kaynak şarttır.',
        detailedRuling:
          'Klasik Hanbelî metinleri istihâlede Şâfiîlere yakın dursa da İbn Teymiyye ve çağdaş Hanbelî fıkıh kurulları hem tam istihâleyi kabul etmekte hem de tıbbî dezenfektan, kolonya ve parfümdeki sanayi alkolünün dıştan kullanımının namaza mani olmadığını (maddî necaset taşımadığını) belirtmektedir.',
        evidence:
          'Eşyada aslolan temizlik ve ibahadır; necaset ancak açık delille sabit olur.',
        reasoning:
          'Tıbbî ve hijyenik ürünlerdeki alkol içki (hamr) vasfı taşımadığından haricî temasla ibadet geçersiz olmaz.',
        classicalSource: 'İbn Kudâme, el-Muğnî, I, 98; İbn Teymiyye, Mecmûu’l-Fetâvâ, XXI, 70–85.',
      },
    },
    contemporaryNote:
      'Diyanet İşleri Yüksek Kurulu ve İslam Fıkıh Akademisi’nin güncel yaklaşımına göre: (1) Kolonya, dezenfektan ve parfüm gibi temizlik/kozmetik ürünlerinin haricî kullanımı caizdir ve namaza engel olmaz. (2) Meyve suları veya sirke/ekmek gibi gıdalarda doğal fermantasyonla oluşan çok düşük eser miktardaki (sarhoşluk vermeyen) alkol istihlâk gereği helâldir. (3) Domuz kaynaklı jelatin ve katkılar yerine helâl kesim sığır veya bitkisel (agar-agar, pektin) kaynaklı ürünler tercih edilmelidir.',
    relatedKaideIds: ['kaide-4', 'kaide-17', 'kaide-21'],
  },
  {
    id: 'enflasyon-ve-borclarin-odenmesi',
    code: 'FIK-21',
    title: 'Altın, Döviz ve Para Borçlarının Enflasyon Karşısında Ödenmesi',
    arabicTitle: 'تغير قيمة النقود الورقية وأثر التضخم في سداد الديون',
    domain: 'Muamelat',
    consensusStatus: 'İhtilaflı Mesele',
    readMinutes: 7,
    summary:
      'Yüksek enflasyon dönemlerinde kâğıt para ile verilen karz (ödünç) borçlarının aynı nominal rakamla mı yoksa satın alma gücü korunarak mı ödeneceği: Mislîlik ve İmam Ebû Yûsuf’un kıymet teorisi.',
    introProse:
      'Günlük ekonomik hayatta akraba veya dostlar arasında yapılan faizsiz ödünç (karz-ı hasen) işlemlerinde, paranın aradan geçen zamanda yüksek enflasyon sebebiyle ciddi değer kaybetmesi büyük bir adalet ve helâlleşme meselesi doğurmaktadır. Klasik fıkıhta bu konu, altın ve gümüş dışındaki bakır paraların (fülûs) tedavülden kalkması veya değerinin aşırı düşmesi (kesâd, inkıtâ’ ve galâ-rahâs) başlığı altında İmâm-ı A’zam Ebû Hanîfe ile talebesi İmâm Ebû Yûsuf arasındaki meşhur ihtilafta en derin şekilde işlenmiştir.',
    pullQuote: {
      text: 'Zarar izâle olunur; ancak bir tarafın zararını giderirken ribâya kapı açacak sabit faizli bir artış da meşru kılınamaz.',
      attribution: 'İbn Âbidîn, Tenbîhü’r-Rukûd alâ Mesâili’n-Nukûd',
    },
    primaryTexts: [
      {
        type: 'Ayet',
        reference: 'Bakara Sûresi, 2/279',
        text: 'Eğer tevbe ederseniz ana paralarınız (ruûsü emvâliküm) sizindir; böylece ne zulmedersiniz ne de zulme uğrarsınız.',
      },
      {
        type: 'Hadis',
        reference: 'İbn Mâce, Ahkâm, 17',
        text: 'Zarar vermek de zarara zararla karşılık vermek de yoktur.',
      },
    ],
    opinions: {
      hanefi: {
        madhhab: 'hanefi',
        rulingSummary: 'Ebû Hanîfe’ye göre nominal misli ödenir; Ebû Yûsuf ve İbn Âbidîn’e göre aşırı değer kaybında borç anındaki kıymet esas alınır.',
        detailedRuling:
          'Ebû Hanîfe kural olarak mislî borçların adet/rakam olarak aynı miktarla (mislîyle) ödenmesini savunur. Buna karşılık Ebû Yûsuf, bakır paranın (fülûs) değerinin ciddi ölçüde düşmesi hâlinde alacaklının uğrayacağı ağır haksızlığı önlemek için, borcun doğduğu gündeki kıymetinin (altın/gümüş karşılığı) ödenmesi gerektiğine hükmetmiş; İbn Âbidîn ve Osmanlı hukukçuları aşırı enflasyon (fâhiş değer kaybı) hâllerinde Ebû Yûsuf’un görüşünü fetvaya esas (müftâ bih) saymıştır.',
        evidence:
          'Bakara 2/279’daki "ne zulmedersiniz ne de zulme uğrarsınız" ilkesi ve zarar-ı fâhişin giderilmesi.',
        reasoning:
          'Kâğıt para zatında altın gibi içsel kıymet taşımaz; gücü satın alma değeridir. Fâhiş enflasyonda nominal ödeme, hakikatte alacaklının ana parasının bir kısmının yok olması demektir.',
        classicalSource: 'İbn Âbidîn, Mecmûatü’r-Resâil (Tenbîhü’r-Rukûd), II, 58–67; Mecelle şerhleri.',
      },
      safii: {
        madhhab: 'safii',
        rulingSummary: 'Nominal misli ödenir; değer dalgalanması alacak-borç ilişkisini değiştirmez.',
        detailedRuling:
          'Şâfiî mezhebinin mu’temed görüşüne göre borç olarak verilen para tedavülde kaldığı sürece, alım gücü ne kadar değişirse değişsin borçlu yalnızca aldığı nominal miktarı (misli) iade etmekle sorumludur. Değer kaybını önlemek isteyenlerin borcu baştan altın veya döviz cinsinden vermeleri önerilir.',
        evidence:
          'Borçların misliyle ödenmesine dair genel kural ve ribâ şüphesinden kesin kaçınma.',
        reasoning:
          'Her fiyat değişiminde borç tutarının yeniden hesaplanması yargısal belirsizlik (garar) ve faize benzer artış iddiaları doğurabilir.',
        classicalSource: 'Nevevî, Ravzatü’t-Tâlibîn, IV, 35; Heytemî, Tuhfetü’l-Muhtâc, V, 44.',
      },
      maliki: {
        madhhab: 'maliki',
        rulingSummary: 'Kural nominal ödemedir; ancak olağanüstü ve yıkıcı para çöküşünde sulh/hakkaniyet paylaşımı önerilir.',
        detailedRuling:
          'Mâlikî mezhebinde aslî kural borcun aynı cins ve miktarla (mislî) ödenmesidir. Bununla birlikte paranın fiilen işe yaramaz hâle gelmesi veya fâhiş bir çöküş yaşaması durumunda, Mâlikî fakihleri zararın tek tarafa yüklenmemesi için sulh veya kıymet dengelemesi (ca’iha/mücbir sebep mantığıyla) yaklaşımını tartışmıştır.',
        evidence:
          'Zararın izalesi ve akitteki denge (adâlet) prensibi.',
        reasoning:
          'Normal piyasa dalgalanmaları ticaretin tabiatındandır; ancak olağanüstü para çöküşü farklı değerlendirilir.',
        classicalSource: 'Desûkî, Hâşiye, III, 46; Karâfî, el-Furûk, III, 240.',
      },
      hanbeli: {
        madhhab: 'hanbeli',
        rulingSummary: 'Tedavüldeki para misliyle ödenir; borç verirken enflasyona karşı baştan altın/döviz cinsi seçmek caizdir.',
        detailedRuling:
          'Hanbelî mezhebine göre borç verilen kâğıt para tedavülden kalkmadıkça nominal miktarıyla geri ödenir; borç akdi esnasında "enflasyon oranında fazlasını ödersin" şartı koşmak ribâ tehlikesi nedeniyle caiz görülmez. Ancak borçlu kendi rızasıyla ödeme anında gönülden fazla verirse (hüsn-i kazâ) veya borç baştan altın cinsinden verilirse meşrudur.',
        evidence:
          '"İnsanların en hayırlısı borcunu en güzel şekilde ödeyendir" (Buhârî, Vekâlet, 6) hadisi.',
        reasoning:
          'Borç akdinde peşinen endeks şartı koymak faiz kapısını aralayabilir; en güvenli ve nizasız yol baştan altın veya istikrarlı birim üzerinden borç vermektir.',
        classicalSource: 'İbn Kudâme, el-Muğnî, VI, 439; İslam Fıkıh Akademisi Karar No: 42 (4/5).',
      },
    },
    contemporaryNote:
      'Uluslararası İslam Fıkıh Akademisi (1988, Karar No: 42) kural olarak borçların nominal tutarıyla ödenmesini benimsemiş; Türkiye Diyanet İşleri Yüksek Kurulu ise borçların mümkünse baştan altın veya döviz cinsinden verilmesini, yerli para ile verilmiş ve arada aşırı (fâhiş) enflasyon oluşmuşsa alacaklının mağduriyetini giderecek biçimde Ebû Yûsuf’un içtihadı doğrultusunda enflasyon/altın farkının rıza ve helâlleşmeyle telafi edilebileceğini belirtmiştir.',
    relatedKaideIds: ['kaide-19', 'kaide-20', 'kaide-27'],
  },
  {
    id: 'evlilikte-maddi-sorumluluk-ve-nafaka',
    code: 'FIK-22',
    title: 'Evlilikte Eşlerin Maddî Sorumluluğu, Nafaka ve Mal Ayrılığı',
    arabicTitle: 'الذمة المالية المستقلة للزوجة وأحكام النفقة والعمل',
    domain: 'Aile Hukuku',
    consensusStatus: 'İttifakla Sabit',
    readMinutes: 6,
    summary:
      'İslam aile hukukunda mal ayrılığı rejimi, kadının kendi kazancı ve mirası üzerindeki tam mülkiyet hakkı, evin geçiminin (nafaka) kocaya ait oluşu ve eşlerin ev ekonomisine gönüllü katkısı.',
    introProse:
      'Günlük aile hayatında en çok merak edilen ve zaman zaman örfî alışkanlıklarla dinî hükümlerin birbirine karıştırıldığı alanların başında eşlerin maddî hak ve sorumlulukları gelir. İslam hukuku, daha yedinci asırdan itibaren evlilikte "mal ayrılığı" (istiklâlü’z-zimmeti’l-mâliyye) rejimini tesis etmiş; kadının evlenmekle mülkiyet ve tasarruf ehliyetini kaybetmediğini, mehir, miras veya çalışma yoluyla elde ettiği gelirin tamamen kendisine ait olduğunu hükme bağlamıştır.',
    pullQuote: {
      text: 'Kadın zengin olsa dahi evin temel geçim yükümlülüğü (nafaka) kocaya aittir; kadının kendi malından aile bütçesine katkıda bulunması ise zorunluluk değil büyük bir fazilet ve ihsandır.',
      attribution: 'Kâsânî, Bedâyiu’s-Sanâyi’, IV, 15–18',
    },
    primaryTexts: [
      {
        type: 'Ayet',
        reference: 'Nisâ Sûresi, 4/32',
        text: 'Erkeklerin kazandıklarından kendilerine bir pay vardır; kadınların da kazandıklarından kendilerine bir pay vardır.',
      },
      {
        type: 'Ayet',
        reference: 'Talâk Sûresi, 65/7',
        text: 'İmkânı geniş olan nafakasını genişliğine göre versin; rızkı daraltılmış olan da Allah’ın kendisine verdiğinden harcasın.',
      },
      {
        type: 'Hadis',
        reference: 'Müslim, Hac, 147 (Veda Hutbesi)',
        text: 'Kadınların sizin üzerinizde, örfe uygun olarak yiyecek ve giyeceklerinin (nafaka) karşılanması hakkı vardır.',
      },
    ],
    opinions: {
      hanefi: {
        madhhab: 'hanefi',
        rulingSummary: 'Mal ayrılığı tamdır; kadının geliri kendisine aittir, evin geçimi kocaya vaciptir; çalışma hâlinde nafaka karşılıklı anlaşmaya bağlıdır.',
        detailedRuling:
          'Hanefî mezhebine göre evlilikle eşlerin malları birbirine karışmaz; kadının kendi maaşı, birikimi ve takıları tamamen şahsî mülkiyetindedir, koca bunları izinsiz harcayamaz. Evin yiyecek, giyecek ve barınma giderleri (nafaka) kocaya aittir. Kadın kocasının rızasıyla dışarıda çalışıyorsa veya evlilik öncesinde çalışma şartı konulmuşsa nafaka hakkı düşmez; aile bütçesine ortak katkı ise tamamen karşılıklı rızaya dayalıdır.',
        evidence:
          'Nisâ 4/32’nin kadına müstakil kazanç mülkiyeti tanıması ve Talâk 65/7’nin geçim yükümlülüğünü kocaya tahsis etmesi.',
        reasoning:
          'Nafakanın erkeğe yüklenmesi, kadını geçim kaygısından koruyarak aile içindeki adaleti ve güvenliği teminat altına alır.',
        classicalSource: 'Merğînânî, el-Hidâye, II, 37–41; İbn Âbidîn, Reddü’l-Muhtâr, III, 572–578.',
      },
      safii: {
        madhhab: 'safii',
        rulingSummary: 'Kadın kendi malında tam özgürdür; nafaka miktarı kocanın maddî durumuna göre belirlenir.',
        detailedRuling:
          'Şâfiî mezhebi de kadının tam malî bağımsızlığını kabul eder; kadın kendi malından dilediği gibi tasarruf, yatırım veya sadaka yapabilir. Nafaka yükümlülüğü münhasıran kocaya aittir ve kocanın zengin, orta hâlli veya dar gelirli oluşuna göre takdir edilir.',
        evidence:
          'Talâk 65/7 ayetinde harcamanın kocanın imkânına ("alâ kadri vüs’ihî") bağlanması.',
        reasoning:
          'Eşin malî varlığı kocanın şer’î geçim sorumluluğunu ortadan kaldırmaz.',
        classicalSource: 'Nevevî, Minhâcü’t-Tâlibîn, s. 256–260.',
      },
      maliki: {
        madhhab: 'maliki',
        rulingSummary: 'Nafaka kocaya aittir; ancak kadın kendi malının üçte birinden fazlasını bedelsiz bağışlarken (teberru) istişare aranır.',
        detailedRuling:
          'Mâlikî mezhebi de mal ayrılığını ve evin geçiminin kocaya ait olduğunu esas alır. Kadının kendi malıyla ticaret ve bedelli akit yapması tamamen serbesttir; yalnızca malının üçte birinden fazlasını karşılıksız bağışlarken aile dengesi gözetilerek kocanın izni aranır.',
        evidence:
          'Aile hukukunda karşılıklı dayanışma ve malî istikrarın korunması.',
        reasoning:
          'Kadının malî özgürlüğü korunurken evlilik birliğinin ortak huzuru da gözetilir.',
        classicalSource: 'İbn Rüşd, Bidâyetü’l-Müctehid, II, 52–56; Desûkî, Hâşiye, II, 509.',
      },
      hanbeli: {
        madhhab: 'hanbeli',
        rulingSummary: 'Kadının malı tamamen kendisinindir; evlilik akdinde çalışma veya eğitim şartı koşulursa bu şart bağlayıcıdır.',
        detailedRuling:
          'Hanbelî mezhebi kadının tam mülkiyet hakkını ve kocanın nafaka sorumluluğunu teyit eder. Buna ek olarak, kadın nikâh akdinde mesleğini sürdürmeyi veya eğitimine devam etmeyi şart koşmuşsa bu şart tamamen geçerli ve bağlayıcıdır; koca sonradan engel olamaz.',
        evidence:
          '"Yerine getirilmeye en lâyık şartlar, kendisiyle evliliği helâl kıldığınız şartlardır" (Buhârî, Şürût, 6) hadisi.',
        reasoning:
          'Eşlerin evlilik öncesinde çalışma, bütçe paylaşımı ve yaşam düzeni konusunda açıkça anlaşması aile içi uyuşmazlıkları önler.',
        classicalSource: 'İbn Kudâme, el-Muğnî, IX, 483 & XI, 348.',
      },
    },
    contemporaryNote:
      'Günümüzde her iki eşin de çalıştığı ailelerde, kadının maaşı hukuken ve dinen kendisine ait olmakla birlikte, eşlerin karşılıklı sevgi, istişare ve rıza çerçevesinde ortak ev giderlerine veya ortak mülk edinimine katılması İslam ahlâkının teşvik ettiği "ma’rûf üzere yardımlaşma" (teâvün) kapsamında değerlendirilir. Ortak birikimle alınan ev ve mallarda her iki eşin katkı payının hukuken kayıt altına alınması kul hakkını korumak adına önem taşır.',
    relatedKaideIds: ['kaide-2', 'kaide-19', 'kaide-36', 'kaide-43'],
  },
];
