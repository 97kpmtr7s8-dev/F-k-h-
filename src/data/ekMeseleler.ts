import type { FiqhMesele } from '../types/fiqh';

export const EK_MESELELER: FiqhMesele[] = [
  {
    id: 'namazda-fatiha-ve-imama-uyan',
    code: 'FIK-23',
    title: 'Namazda Fâtiha Okumanın Hükmü ve İmama Uyanın Kıraati',
    arabicTitle: 'قراءة الفاتحة للمأموم في الصلاة',
    domain: 'İbadet',
    consensusStatus: 'İhtilaflı Mesele',
    readMinutes: 7,
    summary:
      'Cemaatle kılınan namazlarda imama uyan kimsenin (muktedî) Fâtiha sûresini okumasının farz, müstehap veya mekruh oluşu üzerine dört mezhebin delil tahlili.',
    introProse:
      'Namazın rükünlerinden olan kıraat ve özellikle Fâtiha sûresinin okunması, tek başına kılan kimse ve imam açısından temel bir görev olarak kabul edilir. Ancak cemaatle namazda imama uyan kişinin (me’mûm) imamın arkasında Fâtiha okuyup okumayacağı hususu, Kur’an okunurken susup dinlemeyi emreden ayet ile "Fâtiha’yı okumayanın namazı yoktur" hadisi arasındaki teâruzun nasıl uzlaştırılacağı meselesine dayanır. Bu ihtilaf, mezheplerin umûm-husûs ilişkisi ve cemaat namazında imamın cemaati temsili konusundaki usûlî yaklaşımını yansıtır.',
    pullQuote: {
      text: 'İmamın kıraati, ona iktidâ eden cemaatin kıraati hükmündedir; cemaat imama yalnızca hareketlerde değil, rükünlerin ifasında da tâbidir.',
      attribution: 'Merğînânî, el-Hidâye, Kitâbü’s-Salât',
    },
    primaryTexts: [
      {
        type: 'Ayet',
        reference: 'A’râf Sûresi, 7/204',
        text: 'Kur’an okunduğu zaman onu dinleyin ve susun ki size merhamet edilsin.',
      },
      {
        type: 'Hadis',
        reference: 'Buhârî, Ezân, 95; Müslim, Salât, 34',
        text: 'Fâtiha sûresini okumayan kimsenin namazı yoktur.',
      },
      {
        type: 'Hadis',
        reference: 'İbn Mâce, İkâmetü’s-Salât, 13; Ahmed b. Hanbel, Müsned, III, 339',
        text: 'Kimin imamı varsa, imamın kıraati onun kıraatidir.',
      },
    ],
    opinions: {
      hanefi: {
        madhhab: 'hanefi',
        rulingSummary: 'İmama uyan kimse gerek cehrî gerek sırrî namazda kıraat yapmaz; okuması tahrîmen mekruhtur.',
        detailedRuling:
          'Hanefî mezhebine göre namazda farz olan mutlak kıraattir; Fâtiha’yı tayin etmek tek başına kılan ve imam için vaciptir. İmama uyan kimse (muktedî) ise hem sesli (cehrî) hem sessiz (sırrî) namazlarda imamın arkasında Fâtiha veya zamm-ı sûre okumaz, sükût ederek imamı dinler.',
        evidence:
          'A’râf 7/204 ayetinin namazdaki kıraat hakkında nazil olduğuna dair sahâbe tefsiri ve "Kimin imamı varsa imamın kıraati onun kıraatidir" hadisi.',
        reasoning:
          'Cemaat namazında imam, cemaat adına kıraat görevini üstlenir. Muktedînin aynı anda okuması, dinleme ve sükût emrine aykırı düşerek cemaat bütünlüğünü zedeler.',
        classicalSource: 'Kâsânî, Bedâyiu’s-Sanâyi’, I, 110–113; Merğînânî, el-Hidâye, I, 56.',
      },
      safii: {
        madhhab: 'safii',
        rulingSummary: 'Cehrî veya sırrî fark etmeksizin her rekâtta muktedînin de Fâtiha okuması farzdır.',
        detailedRuling:
          'Şâfiî mezhebine göre Fâtiha okumak imam, münferit ve muktedî için her rekâtta namazın rüknüdür. Cehrî namazlarda imamın Fâtiha sonrası verdiği kısa sektede veya imam zamm-ı sûre okurken muktedînin içinden Fâtiha’yı okuması gerekir; ancak rükûda yetişen (mesbûk) kimsenin Fâtiha’sını imam yüklenir.',
        evidence:
          '"Fâtiha’yı okumayanın namazı yoktur" hadisinin umûmu ve Ubâde b. Sâmit’ten rivayet edilen "Fâtiha dışında imamın arkasında bir şey okumayın" hadisi.',
        reasoning:
          'Dinleme emri geneldir; Fâtiha’yı zorunlu kılan hadis ise bu geneli tahsis eder. Rükün olan bir fiil, mesbûk olma gibi zaruret hâli dışında başkasının ifasıyla düşmez.',
        classicalSource: 'Nevevî, el-Mecmû’, III, 364–375; Şirbînî, Muğni’l-Muhtâc, I, 349.',
      },
      maliki: {
        madhhab: 'maliki',
        rulingSummary: 'Cehrî namazda imamı dinlemek vacip olup okunmaz; sırrî namazda Fâtiha okumak müstehaptır.',
        detailedRuling:
          'Mâlikî mezhebi sesli ve sessiz namazları ayırır: İmamın açıktan okuduğu namazlarda muktedînin okuması mekruh olup susup dinlemesi gerekir. İmamın gizli okuduğu öğle, ikindi ve akşam/yatsının son rekâtlarında ise muktedînin Fâtiha okuması menduptur; okumasa dahi namazı sahihtir.',
        evidence:
          'İmam Mâlik’in el-Muvatta’da naklettiği Medine ameli ve "İmam okuduğunda susun" hadisi ile sırrî namazlarda sahâbe tatbikatı.',
        reasoning:
          'İki delil arası cem’ (uzlaştırma) yöntemi uygulanır: İmamın sesi işitildiğinde dinleme emri devreye girer; ses işitilmediğinde ise muktedînin kıraatle meşgul olması evlâdır.',
        classicalSource: 'İbn Rüşd, Bidâyetü’l-Müctehid, I, 137–140; Desûkî, Hâşiyetü’d-Desûkî, I, 237.',
      },
      hanbeli: {
        madhhab: 'hanbeli',
        rulingSummary: 'Cehrî namazda imam okurken susulur; sırrî namazda veya imamın sekte anında okumak müstehaptır.',
        detailedRuling:
          'Hanbelî mezhebine göre imamın kıraati cemaat için yeterlidir; dolayısıyla muktedînin Fâtiha’yı terk etmesiyle namaz bozulmaz. Ancak sırrî namazlarda ve cehrî namazda imamın suskunluk (sekte) aralıklarında Fâtiha okuması müstehap görülür.',
        evidence:
          'Ahmed b. Hanbel’in Müsned’indeki "İmam kıraat ettiğinde susun" rivayeti ve sahâbeden nakledilen sükût uygulamaları.',
        reasoning:
          'Hem Kur’an’ı dinleme emrine riayet edilir hem de imamın sessiz kaldığı anlarda muktedînin kıraat sevabından mahrum kalmaması gözetilir.',
        classicalSource: 'İbn Kudâme, el-Muğnî, II, 261–271; Buhûtî, Keşşâfü’l-Kınâ’, I, 342.',
      },
    },
    contemporaryNote:
      'Cemaatle namazın farklı mezheplere mensup Müslümanlarca birlikte eda edildiği camilerde, cehrî namazlarda imamın Fâtiha’dan sonra kısa bir sekte (duraklama) vermesi, hem Şâfiî muktedîlerin Fâtiha’yı huşu içinde okumasına imkân tanır hem de Hanefî/Mâlikî cemaatin sükût düzenini korur.',
    relatedKaideIds: ['kaide-2', 'kaide-17'],
  },
  {
    id: 'kurban-hukmu-ve-ortaklik',
    code: 'FIK-24',
    title: 'Kurban Kesmenin Hükmü ve Ortaklık Şartları',
    arabicTitle: 'حكم الأضحية وشروط الاشتراك فيها',
    domain: 'İbadet',
    consensusStatus: 'İhtilaflı Mesele',
    readMinutes: 7,
    summary:
      'Kurban ibadetinin vacip mi yoksa sünnet-i müekkede mi olduğu ve büyükbaş hayvana ortak olan kişilerin tamamında ibadet (kurbet) niyetinin şart olup olmadığı.',
    introProse:
      'Kurban (udhiyye), Hz. İbrahim’in teslimiyet mirasını yaşatan ve toplumsal dayanışmayı pekiştiren temel malî ibadetlerdendir. Fakihler kurbanın meşruiyetinde ve büyükbaş hayvanların yedi kişiye kadar ortaklaşa kesilebileceğinde ittifak etmekle birlikte, malî gücü yerinde olan mükellef için kurbanın bağlayıcı bir vecibe (vacip) mi yoksa kuvvetli bir sünnet (sünnet-i müekkede) mi olduğu ve ortaklardan birinin yalnızca et niyetiyle katılmasının diğer ortakların ibadetini etkileyip etkilemeyeceği noktalarında ayrışmışlardır.',
    pullQuote: {
      text: 'Kurban, bölünmez bir ibadet fiili olarak icra edildiğinde, bütün ortakların Allah’a yakınlaşma (kurbet) gayesinde birleşmesi gerekir.',
      attribution: 'Kâsânî, Bedâyiu’s-Sanâyi’, Kitâbü’t-Tadhiye',
    },
    primaryTexts: [
      {
        type: 'Ayet',
        reference: 'Kevser Sûresi, 108/2',
        text: 'O hâlde Rabbin için namaz kıl ve kurban kes.',
      },
      {
        type: 'Hadis',
        reference: 'İbn Mâce, Edâhî, 2; Ahmed b. Hanbel, Müsned, II, 321',
        text: 'Kimin imkânı olup da kurban kesmezse namazgâhımıza yaklaşmasın.',
      },
      {
        type: 'Hadis',
        reference: 'Müslim, Hac, 350',
        text: 'Hudeybiye yılında Resûlullah (s.a.v.) ile birlikte deveyi yedi kişi, sığırı da yedi kişi adına kurban ettik.',
      },
    ],
    opinions: {
      hanefi: {
        madhhab: 'hanefi',
        rulingSummary: 'Nisaba malik mukim için vaciptir; ortakların tamamında kurbet (ibadet) niyeti şarttır.',
        detailedRuling:
          'Hanefî mezhebine göre hür, mukim ve temel ihtiyaçları dışında nisap miktarı mala sahip olan her Müslümanın kurban kesmesi vaciptir. Büyükbaş hayvanlarda yedi kişiye kadar ortaklık caizdir; ancak ortaklardan biri dahi sırf et yemek amacıyla katılırsa diğerlerinin kurbanı da sahih olmaz.',
        evidence:
          'Kevser 108/2 ayetindeki emir kipi ve "İmkânı olup kurban kesmeyen namazgâhımıza yaklaşmasın" hadisindeki ağır uyarı.',
        reasoning:
          'Zannî delille sabit kesin emirler Hanefî usûlünde vacip doğurur. Hayvanın kanının akıtılması (irâkatü’d-dem) tek ve bölünmez bir ibadet fiili olduğundan, bir kısmında ibadet niyetinin yokluğu bütün fiilin kurbet vasfını zedeler.',
        classicalSource: 'Kâsânî, Bedâyiu’s-Sanâyi’, V, 62–72; İbn Âbidîn, Reddü’l-Muhtâr, VI, 312–326.',
      },
      safii: {
        madhhab: 'safii',
        rulingSummary: 'Sünnet-i müekkededir; büyükbaşta et niyeti taşıyan ortak diğerlerinin kurbanını bozmaz.',
        detailedRuling:
          'Şâfiî mezhebine göre kurban, gücü yetenler için müekked sünnettir; adak yapılmadıkça vacip olmaz. Büyükbaş bir hayvanda ortakların bazısı udhiyye, bazısı akîka, bazısı ise sadece et niyetiyle katılsa dahi ibadet niyeti taşıyanların hisseleri geçerlidir.',
        evidence:
          'Hz. Ebû Bekir ve Hz. Ömer’in halkın farz zannetmemesi için bazı yıllar kurban kesmediklerine dair rivayetler ve "Zilhicce hilali görülünce kurban kesmek isteyen..." hadisindeki iradeye bırakma ifadesi.',
        reasoning:
          'Her ortağın hissesi hükmen müstakil bir kurban mesabesindedir; dolayısıyla bir ortağın farklı niyeti diğer ortağın şahsî niyetini ve ibadet geçerliliğini etkilemez.',
        classicalSource: 'Nevevî, el-Mecmû’, VIII, 383–400; Şirbînî, Muğni’l-Muhtâc, VI, 122–128.',
      },
      maliki: {
        madhhab: 'maliki',
        rulingSummary: 'Sünnet-i müekkededir; ortaklık mülkiyet bazlı değil, aynı hane içinde sevaba ortaklık şeklindedir.',
        detailedRuling:
          'Mâlikî mezhebinde kurban kuvvetli bir sünnettir. Mâlikîler büyükbaş hayvanda yedi farklı kişinin bedel ödeyerek mülkiyet ortaklığı yapmasını kurban için caiz görmez; buna karşılık tek bir kişinin satın aldığı kurbanın sevabına aynı evde yaşayan ve nafakasını karşıladığı yakınlarını ortak etmesini caiz sayar.',
        evidence:
          'Hz. Peygamber’in kendi ve ailesi adına tek kurban kesmesi ve Hudeybiye ortaklığının hac hedyine mahsus olduğu değerlendirmesi.',
        reasoning:
          'Kurban şiarının sulandırılmaması ve aile bütünlüğü içinde tek sorumlulukla ifa edilmesi esas alınır.',
        classicalSource: 'İbn Rüşd, Bidâyetü’l-Müctehid, I, 429–436; Desûkî, Hâşiyetü’d-Desûkî, II, 118–124.',
      },
      hanbeli: {
        madhhab: 'hanbeli',
        rulingSummary: 'Gücü yetene sünnet-i müekkededir; yedi kişiye kadar ortaklık caizdir.',
        detailedRuling:
          'Hanbelî mezhebine göre kurban müekked sünnet olup imkânı olanın terk etmesi mekruhtur. Deve ve sığırda yedi kişinin ortaklığı caizdir; ortakların farklı ibadet (udhiyye, hedy, akîka) veya et niyetiyle katılması konusunda mezhep içinde Şâfiîlere yakın cevaz görüşü tercih edilir.',
        evidence:
          'Müslim’deki "Kurban kesmek isteyen kimse..." hadisi ve Hudeybiye’deki yedi kişilik ortaklık rivayeti.',
        reasoning:
          'Hadiste kurbanın "isteyene" bağlanması bağlayıcı farziyeti nefyederken, Hz. Peygamber’in devamlılığı müekked sünnet hükmünü sabit kılar.',
        classicalSource: 'İbn Kudâme, el-Muğnî, XIII, 360–374; Buhûtî, Keşşâfü’l-Kınâ’, III, 2–12.',
      },
    },
    contemporaryNote:
      'Günümüzde vekâlet yoluyla yurt içi ve yurt dışında kurban organizasyonu yürüten vakıf ve derneklerin, özellikle Hanefî mükelleflerin hassasiyetini gözeterek tüm hissedarların kurbet niyeti taşımasına, kesim öncesi vekâletlerin usulüne uygun alınmasına ve etlerin gerçek ihtiyaç sahiplerine ulaştırılmasına dikkat etmeleri kurumsal fıkıh standardı hâline gelmiştir.',
    relatedKaideIds: ['kaide-2', 'kaide-36'],
  },
  {
    id: 'uc-talakin-tek-lafizla-verilmesi',
    code: 'FIK-25',
    title: 'Aynı Mecliste Üç Talâkın Tek Lafızla Verilmesi',
    arabicTitle: 'حكم الطلاق الثلاث بلفظ واحد',
    domain: 'Aile Hukuku',
    consensusStatus: 'İhtilaflı Mesele',
    readMinutes: 8,
    summary:
      'Kocanın eşine tek seferde "Seni üç talâkla boşadım" demesi veya aynı mecliste peş peşe üç kez boşama lafzı kullanması hâlinde üç talâkın mı yoksa tek ric’î talâkın mı vaki olacağı.',
    introProse:
      'İslam aile hukukunda boşama (talâk), öfke ve fevrî kararlarla ailenin bir anda dağılmasını önlemek üzere üç aşamaya yayılmış (sünnî talâk) ve ilk iki boşamadan sonra eşlere dönüş (ric’at) hakkı tanınmıştır. Ne var ki kocanın bu sünnet düzenine aykırı biçimde tek bir cümleyle veya tek bir mecliste üç talâkı birden telaffuz etmesi (bid’î talâk) hâlinde üç bağın da kopup kopmayacağı, klasik fıkıh tarihinin en canlı aile hukuku tartışmalarından biridir. Dört mezhep cumhuru, Hz. Ömer devrindeki uygulamanın yerleşik icmâa dönüştüğünü belirterek üç talâkın vaki olacağını söylerken; çağdaş kanunlaştırmalar ve bazı müçtehitler bunu tek ric’î talâk saymıştır.',
    pullQuote: {
      text: 'İnsanlar kendileri için teenni ve düşünme payı tanınmış bir hususta aceleci davrandılar; keşke bu tasarruflarını aleyhlerine geçerli kılsak.',
      attribution: 'Hz. Ömer’in uygulaması, Müslim, Talâk, 15; İbn Rüşd, Bidâyetü’l-Müctehid',
    },
    primaryTexts: [
      {
        type: 'Ayet',
        reference: 'Bakara Sûresi, 2/229',
        text: 'Boşama iki defadır; bundan sonrası ya iyilikle tutmak ya da güzellikle salıvermektir.',
      },
      {
        type: 'Hadis',
        reference: 'Müslim, Talâk, 15',
        text: 'İbn Abbas şöyle dedi: Resûlullah (s.a.v.), Hz. Ebû Bekir ve Hz. Ömer hilafetinin ilk iki yılında üç talâk bir sayılırdı; sonra Hz. Ömer bunu üç olarak yürürlüğe koydu.',
      },
      {
        type: 'İcmâ / Eser',
        reference: 'Buhârî, Talâk, 4; el-Muvatta’, Talâk, 1',
        text: 'Sahâbe ve tabiîn fakihlerinin çoğunluğu, tek mecliste telaffuz edilen üç talâkın üç olarak geçerli olduğu yönünde fetva vermiştir.',
      },
    ],
    opinions: {
      hanefi: {
        madhhab: 'hanefi',
        rulingSummary: 'Bid’î ve günah olmakla birlikte kazaen ve diyaneten üç talâk birden vaki olur.',
        detailedRuling:
          'Hanefî mezhebine göre tek lafızla veya tek mecliste üç talâk vermek sünnete aykırı (bid’î) ve harama yakın mekruh olmakla birlikte, koca sahip olduğu üç boşama hakkının tamamını kullandığı için üç talâk birden geçerli olur ve beynûnet-i kübrâ doğar.',
        evidence:
          'Hz. Ömer’in sahâbe huzurundaki uygulaması ve bunu takip eden sükûtî icmâ ile "üç" sayısının lafzen üç ayrı bağı ifade etmesi.',
        reasoning:
          'Hukukî ehliyete sahip mükellef, yasaklanan bir usulle de olsa yetki alanındaki bir hakkı kullandığında hukukî sonuç doğar; günahı ayrıca kendisine aittir.',
        classicalSource: 'Kâsânî, Bedâyiu’s-Sanâyi’, III, 94–99; Merğînânî, el-Hidâye, I, 224–226.',
      },
      safii: {
        madhhab: 'safii',
        rulingSummary: 'Üç talâk vaki olur; tek lafızla üç demek haram değil, hilâf-ı evlâdır.',
        detailedRuling:
          'Şâfiî mezhebine göre tek cümlede veya aynı mecliste verilen üç talâk üç olarak geçerlidir. İmam Şâfiî, kocanın üç talâk hakkına mâlik olduğu gerekçesiyle bunları bir defada kullanmasını mutlak haram değil, sünnete ters düşen ancak geçerli bir tasarruf olarak görür.',
        evidence:
          'Uveymir el-Aclânî’nin Hz. Peygamber’in huzurunda eşini üç talâkla boşaması ve Hz. Ömer devrinden itibaren yerleşen cumhur uygulaması.',
        reasoning:
          'Koca mülkiyetindeki nikâh bağını parça parça veya topluca feshetme yetkisine sahiptir; sayı zikredildiğinde beyan lafzına göre sonuç doğurur.',
        classicalSource: 'Şâfiî, el-Ümm, V, 260; Nevevî, el-Mecmû’, XVII, 96–105.',
      },
      maliki: {
        madhhab: 'maliki',
        rulingSummary: 'Tek lafızla üç talâk vermek haramdır; ancak hukuken üç talâk birden gerçekleşir.',
        detailedRuling:
          'Mâlikî mezhebine göre eşini tek seferde üç talâkla boşamak bid’î ve haramdır. Buna rağmen koca lafzı telaffuz ettiğinde üç talâk geçerli sayılır; hatta "tekit" (pekiştirme) niyeti ileri sürülse dahi sarih sayı ifadesi varsa üç talâk vaki olur.',
        evidence:
          'İmam Mâlik’in el-Muvatta’da naklettiği Medine sahâbe ve tabiîn fetvaları.',
        reasoning:
          'Evlilik bağının ciddiyetini korumak ve boşama lafızlarının hafife alınmasını önlemek için kişinin ikrar ve beyanıyla bağlanması gerekir.',
        classicalSource: 'Mâlik, el-Muvatta’, Talâk, 1–3; İbn Rüşd, Bidâyetü’l-Müctehid, II, 61–64.',
      },
      hanbeli: {
        madhhab: 'hanbeli',
        rulingSummary: 'Mezhebin müftâ bih görüşüne göre üç talâk vaki olur; ancak İbn Teymiyye tek talâk görüşünü savunmuştur.',
        detailedRuling:
          'Hanbelî mezhebinin yerleşik ve meşhur görüşü cumhurla paralel olarak üç talâkın vaki olacağı yönündedir. Bununla birlikte Hanbelî müçtehitlerinden İbn Teymiyye ve İbn Kayyim, İbn Abbas hadisine dayanarak tek mecliste verilen üç talâkın yalnızca bir ric’î talâk sayılacağını güçlü biçimde savunmuştur.',
        evidence:
          'Meşhur görüşte sahâbe tatbikatı; muhalif tercihte ise Müslim’deki İbn Abbas hadisi ve Bakara 2/229’daki "boşama iki defadır (merretân)" ayetinin aşamalılık şartı.',
        reasoning:
          'Ailenin korunması (makâsıd) ile sözün bağlayıcılığı arasındaki gerilim, Hanbelî geleneğinde iki ayrı usûlî tercihin doğmasına yol açmıştır.',
        classicalSource: 'İbn Kudâme, el-Muğnî, X, 334–339; Buhûtî, Keşşâfü’l-Kınâ’, V, 245.',
      },
    },
    contemporaryNote:
      'Mısır (1929), Suriye, Ürdün, Fas ve pek çok İslam ülkesinin modern aile hukuku kanunları ile Din İşleri Yüksek Kurulu ve çağdaş fıkıh kurulları, aile birliğini koruma maslahatını ve İbn Abbas hadisini esas alarak aynı mecliste tek lafızla verilen üç talâkın bir ric’î talâk sayılması yönündeki tercihi benimsemiştir.',
    relatedKaideIds: ['kaide-2', 'kaide-3', 'kaide-19'],
  },
  {
    id: 'sut-akrabaligi-ve-emzirme-sayisi',
    code: 'FIK-26',
    title: 'Süt Akrabalığı (Radâ’) ve Haramlık Doğuran Emzirme Sayısı',
    arabicTitle: 'الرضاع المحرِّم وعدد الرضعات',
    domain: 'Aile Hukuku',
    consensusStatus: 'İhtilaflı Mesele',
    readMinutes: 7,
    summary:
      'Evlenme engeli doğuran süt emzirmenin (radâ’) asgarî miktarı konusunda tek bir yudumu yeterli görenler ile beş ayrı doyurucu emzirmeyi şart koşanların usûlî mukayesesi.',
    introProse:
      'Kur’ân-ı Kerîm, süt anneleri ve süt kardeşlerini evlenilmesi haram olan mahremler arasında saymış; Sünnet ise "Nesep sebebiyle haram olanlar süt sebebiyle de haram olur" genel kuralını koymuştur. İslam hukukçuları bu hükmün iki yaş (bazılarına göre otuz ay) içindeki emzirmelerde geçerli olduğu hususunda büyük ölçüde birleşirken, haramlığın sabit olması için ne kadar süt emilmesi gerektiği noktasında iki ana yaklaşıma ayrılmıştır: Ayetin mutlak ifadesini esas alan Hanefî ve Mâlikîler ile tahsis edici haber-i vâhidleri esas alan Şâfiî ve Hanbelîler.',
    pullQuote: {
      text: 'Ayet mutlak olarak "sizi emziren anneleriniz" buyurmuştur; süt akrabalığında belirleyici olan çocuğun beslenme çağında sütün mideye ulaşmasıdır.',
      attribution: 'Serahsî, el-Mebsût, Kitâbü’r-Radâ’',
    },
    primaryTexts: [
      {
        type: 'Ayet',
        reference: 'Nisâ Sûresi, 4/23',
        text: 'Sizi emziren süt anneleriniz ve süt kız kardeşleriniz size haram kılındı.',
      },
      {
        type: 'Hadis',
        reference: 'Müslim, Radâ’, 17',
        text: 'Bir veya iki defa emmek (veya bir-iki yudum çekmek) haramlık doğurmaz.',
      },
      {
        type: 'Hadis',
        reference: 'Müslim, Radâ’, 24',
        text: 'Hz. Âişe rivayet etti: Kur’an’da indirilenler arasında on belirli emzirmenin haramlık doğurduğu vardı; sonra bu beş belirli emzirme ile neshedildi.',
      },
    ],
    opinions: {
      hanefi: {
        madhhab: 'hanefi',
        rulingSummary: 'Emzirme süresi içinde (30 ay) az veya çok bir kez dahi sütün mideye ulaşması haramlık doğurur.',
        detailedRuling:
          'Hanefî mezhebine göre emzirme sayısında alt sınır yoktur; çocuğun süt emme çağında (İmam Ebû Hanîfe’ye göre 30 ay, İmâmeyn’e göre 24 ay) bir damla dahi olsa sütün boğazdan geçip mideye ulaşmasıyla süt akrabalığı kesin olarak sabit olur.',
        evidence:
          'Nisâ 4/23 ayetindeki "sizi emzirenler" ifadesinin herhangi bir sayı kaydı olmaksızın mutlak gelmesi.',
        reasoning:
          'Hanefî usûlüne göre Kur’an’ın kat’î ve mutlak hükmü, meşhur derecesine ulaşmamış haber-i vâhid ile takyit edilemez; ayrıca mahremiyet konusunda ihtiyat asıldır.',
        classicalSource: 'Kâsânî, Bedâyiu’s-Sanâyi’, IV, 5–10; Merğînânî, el-Hidâye, I, 215–218.',
      },
      safii: {
        madhhab: 'safii',
        rulingSummary: 'İki yaş içinde birbirinden ayrı beş doyurucu emzirme gerçekleşmedikçe haramlık doğmaz.',
        detailedRuling:
          'Şâfiî mezhebine göre süt akrabalığının oluşması için çocuğun kamerî iki yaşını doldurmamış olması ve örfen birbirinden ayrı sayılan beş ayrı seferde emip doyması (hamse radâ’ât ma’lûmât) şarttır; şüphe hâlinde haramlık sabit olmaz.',
        evidence:
          'Müslim’de yer alan Hz. Âişe’nin beş emzirme rivayeti ve "Bir-iki emme haramlık doğurmaz" hadisi.',
        reasoning:
          'Kur’an’daki mutlak hüküm, sahih Sünnet ile açıklanıp kayıtlanabilir. Çocuğun etini ve kemiğini besleyecek gerçek bir beslenme bağı ancak tekrarlanan doyurucu emzirmelerle oluşur.',
        classicalSource: 'Nevevî, el-Mecmû’, XVIII, 213–224; Şirbînî, Muğni’l-Muhtâc, V, 118–126.',
      },
      maliki: {
        madhhab: 'maliki',
        rulingSummary: 'İki yıl (ve birkaç aylık esneklik) içinde tek bir yudum dahi haramlık doğurur.',
        detailedRuling:
          'Mâlikî mezhebi de Hanefîler gibi sayı şartı aramaz; süt çocuğunun karnına ulaşan az veya çok her anne sütü evlenme engeli doğurur. Sütün memeden emilmesiyle kaşık veya kap yoluyla içirilmesi arasında fark yoktur.',
        evidence:
          'Nisâ 4/23 ayetinin zahiri ve Medine ehlinin beş emzirme rivayetiyle amel etmemesi.',
        reasoning:
          'Beş emzirme rivayetinin tilaveti mensuh olup Medine ameliyle desteklenmediğinden, ayetin mutlak hükmü ve nikâh ihtiyatı esas alınır.',
        classicalSource: 'Mâlik, el-Muvatta’, Radâ’, 1–12; İbn Rüşd, Bidâyetü’l-Müctehid, II, 34–37.',
      },
      hanbeli: {
        madhhab: 'hanbeli',
        rulingSummary: 'Mezhebin sahih ve müftâ bih görüşüne göre iki yaş içinde beş ayrı emzirme şarttır.',
        detailedRuling:
          'Hanbelî mezhebinde İmam Ahmed’den üç farklı rivayet (bir, üç ve beş emzirme) nakledilse de mezhebin tercih edilen görüşü, Şâfiîlerde olduğu gibi iki yaş içinde beş ayrı emzirmenin gerçekleşmesiyle süt akrabalığının sabit olacağıdır.',
        evidence:
          'Müslim’deki "Bir-iki emme haram kılmaz" hadisi ve Hz. Âişe’nin beş emzirme rivayeti.',
        reasoning:
          'Sahih hadislerin açık ifadesi ayetteki mücmel "emzirme" kavramının hukukî sınırını belirler; böylece belirsiz veya tesadüfî temaslarla gereksiz nikâh engelleri doğmaz.',
        classicalSource: 'İbn Kudâme, el-Muğnî, XI, 310–318; Buhûtî, Keşşâfü’l-Kınâ’, V, 444–450.',
      },
    },
    contemporaryNote:
      'Modern tıpta prematüre bebekler için kurulan "anne sütü bankaları" (milk banks), bağışçı annelerin kimliklerinin karıştırılması hâlinde ileride süt kardeşliği tespiti sorununa yol açtığı için İslam Fıkıh Akademisi tarafından ancak donör-alıcı kayıtlarının kesin biçimde tutulduğu ve tek bağışçıdan temin edildiği şeffaf sistemler çerçevesinde değerlendirilmektedir.',
    relatedKaideIds: ['kaide-4', 'kaide-20', 'kaide-27'],
  },
  {
    id: 'sufa-hakki-ve-komsuluk',
    code: 'FIK-27',
    title: 'Şuf’a (Önalım) Hakkının Kapsamı ve Komşuluk Önceliği',
    arabicTitle: 'حق الشفعة ونطاقه بين الشريك والجار',
    domain: 'Muamelat',
    consensusStatus: 'İhtilaflı Mesele',
    readMinutes: 7,
    summary:
      'Satışa çıkarılan bir gayrimenkulde öncelikli satın alma (şuf’a) hakkının yalnızca hisseli ortağa mı yoksa bitişik komşuya da mı tanınacağı üzerine dört mezhebin mülkiyet dengesi.',
    introProse:
      'Şuf’a (önalım hakkı), bir taşınmazın üçüncü bir şahsa satılması hâlinde, satış bedeli karşılığında öncelikle ortak veya komşu tarafından mülkiyete alınabilmesini sağlayan istisnaî bir mülkiyet müdahalesidir. Bu hakkın gayesi, istenmeyen bir yabancı ortağın veya komşunun yol açabileceği daimî komşuluk ve ortaklık zararını (mefsedetini) önlemektir. Dört mezhep, taksim edilmemiş müşterek taşınmazlarda ortağın şuf’a hakkında ittifak ederken; bu hakkın bitişik komşuya (câr-ı mülâsık) teşmil edilip edilmeyeceği noktasında mülkiyet serbestisi ile zararın def’i arasında farklı dengeler kurmuştur.',
    pullQuote: {
      text: 'Şuf’a, ortaklık ve yakın komşuluktan doğabilecek daimî zararı gidermek için teşrî’ kılınmış bir öncelik hakkıdır.',
      attribution: 'Kâsânî, Bedâyiu’s-Sanâyi’, Kitâbü’ş-Şuf’a',
    },
    primaryTexts: [
      {
        type: 'Hadis',
        reference: 'Buhârî, Şuf’a, 1; Müslim, Müsâkât, 134',
        text: 'Resûlullah (s.a.v.) bölünmemiş her ortak malda şuf’aya hükmetti; sınırlar belirlenip yollar ayrıldığında artık şuf’a yoktur.',
      },
      {
        type: 'Hadis',
        reference: 'Buhârî, Hiyel, 14; Ebû Dâvûd, Büyû’, 73',
        text: 'Komşu, bitişik olması sebebiyle (satılan mülkte) daha fazla hak sahibidir.',
      },
      {
        type: 'İcmâ / Eser',
        reference: 'Mecelle-i Ahkâm-ı Adliyye, md. 1008',
        text: 'Şuf’anın sebepleri üçtür: Satılan malda ortak olmak (halît), irtifak hakkında ortak olmak ve bitişik komşu olmak.',
      },
    ],
    opinions: {
      hanefi: {
        madhhab: 'hanefi',
        rulingSummary: 'Hisseli ortak, ortak geçit/su hakkı sahibi ve bitişik komşu sırasıyla şuf’a hakkına sahiptir.',
        detailedRuling:
          'Hanefî mezhebine göre gayrimenkullerde şuf’a üç derecede işler: Önce satılan mülkteki hisseli ortak (şerîk-i halît), sonra ortak yol veya su arkı gibi irtifak hakkı ortağı, üçüncü olarak da bitişik komşu (câr-ı mülâsık). Bu hak satışı öğrenir öğrenmez derhal (taleb-i muvâsebe) talep edilmelidir.',
        evidence:
          '"Komşu yakınlığı sebebiyle daha hak sahibidir" hadisi ve zararın def’i ilkesi.',
        reasoning:
          'Ortaklıkta doğan zarar bitişik komşulukta da sürekli biçimde yaşanabilir. "Sınırlar ayrıldığında şuf’a yoktur" hadisi ise komşuluk değil, ortaklık kaynaklı önceliğin bitişine hamledilir.',
        classicalSource: 'Kâsânî, Bedâyiu’s-Sanâyi’, V, 4–12; Merğînânî, el-Hidâye, III, 250–256.',
      },
      safii: {
        madhhab: 'safii',
        rulingSummary: 'Şuf’a yalnızca taksim edilmemiş müşterek taşınmazdaki hisseli ortağa aittir; komşuya tanınmaz.',
        detailedRuling:
          'Şâfiî mezhebine göre şuf’a hakkı yalnızca bölünmeye elverişli, müşterek (şâyi’) mülkiyetteki ortak için geçerlidir. Sınırları ayrılmış müstakil bir taşınmazda bitişik komşunun veya sadece geçit hakkı ortağının şuf’a hakkı yoktur.',
        evidence:
          'Buhârî’deki "Sınırlar belirlenip yollar ayrıldığında artık şuf’a yoktur" hadisinin açık ve kesin hükmü.',
        reasoning:
          'Şuf’a, alıcının mülkiyet hakkına rızası dışında müdahale eden istisnaî bir hükümdür; bu nedenle yalnızca nassla kesin sabit olan müşterek ortaklık sınırında tutulmalıdır.',
        classicalSource: 'Nevevî, el-Mecmû’, XIV, 283–296; Şirbînî, Muğni’l-Muhtâc, III, 296–304.',
      },
      maliki: {
        madhhab: 'maliki',
        rulingSummary: 'Sadece taksim edilmemiş müşterek taşınmazda ortağa sabit olur; bitişik komşuya tanınmaz.',
        detailedRuling:
          'Mâlikî mezhebinde şuf’a yalnızca müşterek gayrimenkul ve buna bağlı ağaç/meyve hisselerindeki ortaklar için geçerlidir. Sınırları ayrılmış komşunun şuf’a hakkı kabul edilmez; ancak hakkın kullanım süresi Hanefîlerdeki gibi anlık değil, makul bir süre (bir yıla kadar) esnek bırakılır.',
        evidence:
          'el-Muvatta’daki "Sınırlar ayrıldığında şuf’a yoktur" hadisi ve Medine yargı uygulaması.',
        reasoning:
          'Komşuya şuf’a tanınması emlak piyasasında alım-satım serbestisini ve mülk sahibinin malını dilediğine satma hakkını aşırı biçimde kısıtlar.',
        classicalSource: 'Mâlik, el-Muvatta’, Şuf’a, 1–4; İbn Rüşd, Bidâyetü’l-Müctehid, II, 254–258.',
      },
      hanbeli: {
        madhhab: 'hanbeli',
        rulingSummary: 'Yalnızca bölünmemiş müşterek taşınmazdaki ortak için geçerlidir; komşuya şuf’a yoktur.',
        detailedRuling:
          'Hanbelî mezhebi de Şâfiî ve Mâlikîlerle birlikte şuf’ayı taksim edilmemiş ortak mülkiyete hasreder. Komşunun ortak yol veya su hakkı bulunmadıkça bitişiklik sebebiyle önalım hakkı doğmaz (ortak geçit hakkı bulunan komşuya dair İbn Teymiyye’nin cevaz tercihi mevcuttur).',
        evidence:
          'Buhârî ve Müslim’deki sınırların ayrılması hadisinin zahiri.',
        reasoning:
          'Ortaklığın zorunlu kıldığı taksim masrafı ve kullanım çatışması, müstakil komşulukta aynı şiddette mevcut değildir.',
        classicalSource: 'İbn Kudâme, el-Muğnî, VII, 434–446; Buhûtî, Keşşâfü’l-Kınâ’, IV, 128–136.',
      },
    },
    contemporaryNote:
      'Modern Türk Medenî Kanunu’ndaki yasal önalım (şuf’a) hakkı, cumhurun (Şâfiî, Mâlikî, Hanbelî) yaklaşımına paralel biçimde yalnızca paylı mülkiyetteki paydaşlara tanınmakta; Osmanlı Mecelle’sinde yer alan komşuluk şuf’ası ise modern kent yapısında tapu işlemlerini kilitlediği gerekçesiyle kanun dışı bırakılmıştır.',
    relatedKaideIds: ['kaide-19', 'kaide-20', 'kaide-36'],
  },
  {
    id: 'mudarebe-ve-zarar-paylasimi',
    code: 'FIK-28',
    title: 'Mudârebe (Emek-Sermaye Ortaklığı) ve Zararın Paylaşımı',
    arabicTitle: 'عقد المضاربة وضمان الخسارة',
    domain: 'Muamelat',
    consensusStatus: 'Mezhep İçi Farklılaşma',
    readMinutes: 8,
    summary:
      'Sermayenin bir taraftan, işletme emeğinin diğer taraftan konulduğu mudârebe ortaklığında kâr-zarar dağılımı, aynî sermaye konulması ve işletmecinin yetki sınırları.',
    introProse:
      'Mudârebe (Mâlikî ve Şâfiî ıstılahında kırâd), faizsiz İslam iktisadının en köklü finansman ve girişimcilik modelidir. Bir tarafın nakit sermaye (re’sü’l-mâl), diğer tarafın ise ticari tecrübe ve emek koyduğu bu akitte dört mezhep temel ilke üzerinde ittifak eder: Kâr önceden anlaşılan oransal paylara göre bölüşülür; girişimcinin kasıt veya kusuru yoksa malî zarar yalnızca sermayedara, emek kaybı ise girişimciye aittir. Bununla birlikte sermayenin nakit dışı (urûz) mallardan oluşması, süreli/kayıtlı mudârebe ve girişimcinin masraf hakkı gibi kritik ayrıntılarda mezhepler ayrışır.',
    pullQuote: {
      text: 'Mudârib elindeki sermayede emîndir; kâr gerçekleşirse emeğiyle ortak olur, zarar doğarsa kusuru bulunmadıkça tazminle sorumlu tutulamaz.',
      attribution: 'Serahsî, el-Mebsût, Kitâbü’l-Mudârebe',
    },
    primaryTexts: [
      {
        type: 'Ayet',
        reference: 'Müzzemmil Sûresi, 73/20',
        text: 'Diğer bir kısmı ise Allah’ın lütfundan rızık aramak üzere yeryüzünde dolaşırlar.',
      },
      {
        type: 'İcmâ / Eser',
        reference: 'Mâlik, el-Muvatta’, Kırâd, 1',
        text: 'Hz. Ömer, Hz. Osman, İbn Mes’ûd ve Hz. Abbas’ın yetim mallarını ve kendi sermayelerini mudârebe yoluyla işlettikleri sahâbe icmâı ile sabittir.',
      },
      {
        type: 'İcmâ / Eser',
        reference: 'İbn Rüşd, Bidâyetü’l-Müctehid, II, 236',
        text: 'Müslümanlar, kârın oransal olarak belirlenmesi ve kusursuz zararın sermayedara ait olması şartıyla mudârebenin cevazında icmâ etmiştir.',
      },
    ],
    opinions: {
      hanefi: {
        madhhab: 'hanefi',
        rulingSummary: 'Sermaye nakit olmalıdır; süre, mekân veya mal türüyle kayıtlı (mukayyed) mudârebe caizdir.',
        detailedRuling:
          'Hanefî mezhebine göre mudârebe sermayesi nakit para olmalıdır; ticaret malı (urûz) doğrudan sermaye yapılamaz. Ancak sermayedar akdi belirli bir süre, şehir veya mal türüyle sınırlandırabilir (mukayyed mudârebe). Kâr ancak tasfiye ve sermayenin korunması sonrası kesinleşir; mudârib seyahat masraflarını şirket malından karşılayabilir.',
        evidence:
          'Sahâbe icmâı ve ticaret örfünün gerektirdiği istihsan delili.',
        reasoning:
          'Sermayedarın risk yönetimi yapabilmesi için yer, zaman ve sektör sınırlaması koyması meşru bir ticarî tedbirdir; aynî malın sermaye sayılması ise değerleme belirsizliği (cehâlet) doğurur.',
        classicalSource: 'Kâsânî, Bedâyiu’s-Sanâyi’, VI, 79–98; Merğînânî, el-Hidâye, III, 202–210.',
      },
      safii: {
        madhhab: 'safii',
        rulingSummary: 'Sermaye nakit olmalı ve akit dar ticarî kısıtlamalara (süre, tek mal) bağlanmamalıdır.',
        detailedRuling:
          'Şâfiî mezhebi, mudârebenin istisnaî bir ruhsat akdi olduğu gerekçesiyle sıkı şartlar arar: Sermaye nakit olmalı, sermayedar belirli bir süre veya tedariki nadir tek bir mal türü dayatarak girişimcinin ticaret imkânını daraltmamalıdır. Mudâribin normal yaşam giderleri kendisine aittir.',
        evidence:
          'Mudârebenin aslen belirsiz emek karşılığı belirsiz kâr içeren istisnaî bir akit oluşu.',
        reasoning:
          'Kıyas dışı cevaz verilen akitler, garar artışı doğuracak ek kayıtlarla zorlaştırılmamalı; girişimci piyasa şartlarına göre serbestçe hareket edebilmelidir.',
        classicalSource: 'Nevevî, el-Mecmû’, XV, 118–138; Şirbînî, Muğni’l-Muhtâc, III, 398–410.',
      },
      maliki: {
        madhhab: 'maliki',
        rulingSummary: 'Sermaye nakit olmalı; ancak örfe uygun sektörel yönlendirme ve seyahat masrafı caizdir.',
        detailedRuling:
          'Mâlikî mezhebinde sermaye nakit olmalıdır (malın satılıp bedelinin sermaye yapılması vekâletle mümkündür). Sermayedarın piyasada yaygın bir mal grubunu belirlemesi caizdir; ancak akit belirli bir vade ile daraltılıp kâr oluşmadan tasfiyeye zorlanmamalıdır. Kusuru olmayan girişimciye zarar yükleyen şart akdi bozar.',
        evidence:
          'Medine ticaret geleneği (el-Muvatta’, Kitâbü’l-Kırâd) ve adalet dengesi.',
        reasoning:
          'Sermayedar ile girişimci arasındaki hakkaniyetin korunması için ne girişimcinin tazminle ezilmesine ne de sermayenin belirsiz değerlemelerle riske atılmasına izin verilir.',
        classicalSource: 'Mâlik, el-Muvatta’, Kırâd, 1–15; Desûkî, Hâşiyetü’d-Desûkî, III, 517–530.',
      },
      hanbeli: {
        madhhab: 'hanbeli',
        rulingSummary: 'Süre ve sektör kısıtlamaları caizdir; aynî malın (urûz) değer biçilerek sermaye yapılmasına cevaz veren görüş vardır.',
        detailedRuling:
          'Hanbelî mezhebi akit şartlarında en geniş esnekliği tanır: Süreli veya belirli sektöre tahsisli mudârebe geçerlidir. İmam Ahmed’den nakledilen tercih edilir bir rivayete göre, ticaret malları (urûz) akit anındaki piyasa kıymeti belirlenerek mudârebe sermayesi olarak da konulabilir.',
        evidence:
          '"Müslümanlar, helâli haram veya haramı helâl kılmadıkça şartlarına bağlıdır" hadisi ve akitlerde ibaha aslı.',
        reasoning:
          'Sermayenin akit anında piyasa değeriyle sabitlenmesi cehâleti ortadan kaldırır ve reel ekonomideki ticarî stokların finansmana katılmasını kolaylaştırır.',
        classicalSource: 'İbn Kudâme, el-Muğnî, VII, 134–162; İbn Müflih, el-Fürû’, VII, 200.',
      },
    },
    contemporaryNote:
      'Katılım bankalarının "katılma hesapları" ve girişim sermayesi yatırım fonları (GSYF), çok sayıda tasarruf sahibinin sermayesini tek havuzda toplayan "müşterek mudârebe" (mudârebe-i müştereke) modeline dayanır. AAOIFI standartları, Hanefî ve Hanbelî yaklaşımlarının esnekliğini esas alarak vade ve sektör sınırlı mudârebeyi meşru kabul etmekte, ancak sermaye veya sabit kâr garantisi verilmesini kesinlikle yasaklamaktadır.',
    relatedKaideIds: ['kaide-3', 'kaide-8', 'kaide-36', 'kaide-43'],
  },
  {
    id: 'haber-i-vahid-kiyas-ve-umumul-belva',
    code: 'FIK-29',
    title: 'Haber-i Vâhid’in Umûmü’l-Belvâ ve Kıyâs Karşısındaki Hücciyeti',
    arabicTitle: 'حجية خبر الواحد عند تعارضه مع القياس أو عموم البلوى',
    domain: 'Usûl & Metodoloji',
    consensusStatus: 'İhtilaflı Mesele',
    readMinutes: 9,
    summary:
      'Mütevâtir derecesine ulaşmayan sahih bir hadisin (haber-i vâhid), herkesi ilgilendiren gündelik meselelerde (umûmü’l-belvâ), Medine amelinde veya kıyâs-ı celî karşısında nasıl değerlendirileceği.',
    introProse:
      'Fıkıh mezhepleri arasındaki pek çok füru’ ihtilafının kökünde, tek veya birkaç râvi yoluyla nakledilen sahih hadislerin (haber-i vâhid) amelî hükümlerdeki kabul şartları yatar. Dört mezhep de prensipte sahih haber-i vâhid ile amel edilmesinin vacip olduğunda hemfikirdir. Ancak bu haber, toplumun tamamının her gün karşılaştığı bir konuya (umûmü’l-belvâ) taalluk ettiğinde, yerleşik Medine uygulamasına aykırı düştüğünde ya da Kur’an ve Sünnetin genel kurallarından çıkarılmış güçlü bir kıyâsla (kıyâs-ı celî) çatıştığında hangi metodun önceleneceği usûl-i fıkhın en derin ayrım noktalarındandır.',
    pullQuote: {
      text: 'Haber-i vâhid senedi sahih olduğu sürece başlı başına delildir; onu kıyâs veya belirli bir şehrin ameliyle reddetmek doğru değildir.',
      attribution: 'İmâm eş-Şâfiî, er-Risâle, Bâbü’l-Hücce fî Tesbîti Haberi’l-Vâhid',
    },
    primaryTexts: [
      {
        type: 'Ayet',
        reference: 'Tevbe Sûresi, 9/122',
        text: 'Her topluluktan bir grup dinde derin bilgi edinmek ve döndüklerinde kavimlerini uyarmak için geride kalmalıdır.',
      },
      {
        type: 'Hadis',
        reference: 'Tirmizî, İlim, 7; Ebû Dâvûd, İlim, 10',
        text: 'Bizden bir söz işitip onu işittiği gibi başkasına ulaştıran kimsenin Allah yüzünü ak etsin; nice kendisine tebliğ edilen, bizzat işitenden daha kavrayışlıdır.',
      },
      {
        type: 'İcmâ / Eser',
        reference: 'Şâfiî, er-Risâle, s. 401–420',
        text: 'Hz. Peygamber (s.a.v.) Muâz b. Cebel gibi tekil elçileri valilik ve fetva göreviyle bölgelere göndermiş, halkı onların tebliğiyle amel etmekle yükümlü kılmıştır.',
      },
    ],
    opinions: {
      hanefi: {
        madhhab: 'hanefi',
        rulingSummary: 'Umûmü’l-belvâda, râvinin kendi ameline aykırılıkta ve fakih olmayan râvinin kıyâsa zıt rivayetinde haber-i vâhid sınırlandırılır.',
        detailedRuling:
          'Hanefî usûlüne göre haber-i vâhidle amel etmek için üç özel metin-tenkit şartı aranır: (1) Râvi kendi rivayetine aykırı amel etmemiş olmalıdır; (2) Mesele herkesin her gün muhtaç olduğu umûmü’l-belvâ alanında ise rivayetin meşhur olması beklenir; (3) Râvi fıkıh derinliğiyle tanınmayan biri ise rivayeti şer’î küllî kaidelere ve kıyâs-ı celîye aykırı düşmemelidir.',
        evidence:
          'Hz. Ömer ve Hz. Âişe’nin bazı tekil rivayetleri Kur’an’ın genel ilkelerine ve yerleşik sahâbe uygulamasına arz ederek tenkit etmeleri.',
        reasoning:
          'Herkesin günde defalarca karşılaştığı bir hükmün yalnızca tek bir râvi tarafından nakledilip çoğunlukça bilinmemesi, o haberin mensuh veya şâz olma ihtimalini güçlendirir.',
        classicalSource: 'Serahsî, el-Mebsût, I, 77; İbnü’l-Hümâm, Fethu’l-Kadîr, I, 310.',
      },
      safii: {
        madhhab: 'safii',
        rulingSummary: 'Senedi muttasıl ve râvileri sika olan her haber-i vâhid, kıyâsa ve yerel amele mutlak olarak takdim edilir.',
        detailedRuling:
          'Şâfiî usûlünde senedi sahih (muttasıl, âdil ve zâbit râvilerle nakledilen) her haber-i vâhid bağlayıcı hüccettir. Umûmü’l-belvâ, râvinin fakih olmaması veya kıyâsa muhalefet gibi ek şartlarla sahih hadis terk edilemez; bilakis nassın bulunduğu yerde kıyâs düşer.',
        evidence:
          'Tevbe 9/122 ayeti, Hz. Peygamber’in tekil elçiler göndermesi ve "Tebliğ edilen, işitenden daha kavrayışlı olabilir" hadisi.',
        reasoning:
          'Kıyâs beşerî bir istinbat, sahih hadis ise nebevî beyandır; râvinin fıkıh derecesini bahane etmek, hadis nakil zincirinin objektif ölçütlerini zedeler.',
        classicalSource: 'Şâfiî, er-Risâle, s. 369–460; Nevevî, el-Mecmû’, I, 63–65.',
      },
      maliki: {
        madhhab: 'maliki',
        rulingSummary: 'Sahih haber-i vâhid kabul edilir; ancak Medine halkının kesintisiz ameline (amel-i ehl-i Medîne) aykırıysa Medine ameli öncelenir.',
        detailedRuling:
          'Mâlikî usûlüne göre haber-i vâhid güçlü bir delildir; fakat Hz. Peygamber’in yaşadığı Medine’de binlerce sahâbe ve tabiînin nesilden nesile uyguladığı naklî amele (amel-i ehl-i Medîne) ters düşen tekil bir rivayet, mütevâtir mesabesindeki toplu uygulamaya tercih edilemez. Ayrıca şer’î küllî kaidelere ve maslahata arz edilir.',
        evidence:
          'İmam Mâlik’in Leys b. Sa’d’a yazdığı mektup ve el-Muvatta’daki Medine tatbikatı yöntemi.',
        reasoning:
          'Binlerce kişinin binlerce kişiden fiilen devraldığı kesintisiz amel, tek kişinin tek kişiden sözlü aktarımından sübût bakımından daha kuvvetlidir.',
        classicalSource: 'Şâtıbî, el-Muvâfakât, III, 64–78; İbn Rüşd, Bidâyetü’l-Müctehid, I, 12.',
      },
      hanbeli: {
        madhhab: 'hanbeli',
        rulingSummary: 'Sahih haber-i vâhid (hatta zayıf olmayan mürsel rivayet) her hâlükârda kıyâsa ve re’ye öncelenir.',
        detailedRuling:
          'Hanbelî usûlüne göre Hz. Peygamber’den sahih veya hasen senetle gelen her haber-i vâhid umûmü’l-belvâ veya kıyâs gerekçesiyle asla reddedilmez. İmam Ahmed, kıyâs yerine mürsel ve sahâbe fetvasını dahi önceleyen sıkı bir eser (hadis) metodolojisi izler.',
        evidence:
          'Sahâbenin kıble değişikliği gibi umûmî bir ibadette dahi tek kişinin (haber-i vâhid) bildirmesiyle namaz içinde yön değiştirmeleri.',
        reasoning:
          'Kıyâs ancak hiçbir nass ve eser bulunmadığında başvurulan zarurî bir yöntemdir; sabit bir rivayet varken kıyâsa gitmek aslı bırakıp fer’e yönelmektir.',
        classicalSource: 'İbn Kudâme, el-Muğnî, I, 18; Merdâvî, el-İnsâf, XI, 165.',
      },
    },
    contemporaryNote:
      'Çağdaş hadis ve fıkıh metodolojisi araştırmalarında, dört mezhebin bu farklı kabul kriterleri bir çelişki değil, "sened kritiği" (Şâfiî/Hanbelî) ile "metin, bağlam ve küllî makâsıd kritiği" (Hanefî/Mâlikî) arasındaki tamamlayıcı ilmî denetim mekanizmaları olarak okunmaktadır.',
    relatedKaideIds: ['kaide-4', 'kaide-36'],
  },
  {
    id: 'telfik-ve-mezhep-taklidi',
    code: 'FIK-30',
    title: 'Telfîk (Mezhepler Arası Görüş Birleştirme) ve Taklîdin Sınırları',
    arabicTitle: 'حكم التلفيق وتتبع الرخص في الفقه الإسلامي',
    domain: 'Usûl & Metodoloji',
    consensusStatus: 'İhtilaflı Mesele',
    readMinutes: 8,
    summary:
      'Tek bir ibadet veya hukukî işlemde farklı mezheplerin kolay görüşlerini bir araya getirmenin (telfîk) geçerliliği, ruhsat takibi ve çağdaş kanunlaştırmalardaki yeri.',
    introProse:
      'Fıkıh mezheplerinin teşekkülünden sonra, bir mükellefin veya kanun koyucunun tek bir meselede birden fazla mezhebin görüşünü birleştirerek hiçbir müçtehidin bütünüyle onaylamadığı karma bir uygulama ortaya çıkarmasına "telfîk" adı verilir. Örneğin abdestte başın dörtte birinden azını meshedip (Şâfiî), aynı abdestle eşine dokunduğunda abdestinin bozulmadığını kabul ederek (Hanefî) namaz kılmak klasik bir telfîk örneğidir. Usûlcüler keyfî ruhsat avcılığını (tetebbuu’r-ruhas) yasaklarken, gerçek ihtiyaç ve kanunlaştırma maslahatında mezhepler arası geçişin sınırlarını titizlikle tartışmıştır.',
    pullQuote: {
      text: 'Tek bir ibadet veya akitte, birleştirildiğinde taklit edilen imamlardan hiçbirinin sahih saymadığı bir şekil ortaya çıkaran telfîk muteber değildir.',
      attribution: 'İbn Âbidîn, Reddü’l-Muhtâr, Mukaddime',
    },
    primaryTexts: [
      {
        type: 'Ayet',
        reference: 'Bakara Sûresi, 2/185',
        text: 'Allah sizin için kolaylık ister, zorluk istemez.',
      },
      {
        type: 'Ayet',
        reference: 'Nisâ Sûresi, 4/59',
        text: 'Herhangi bir hususta anlaşmazlığa düşerseniz, onu Allah’a ve Resûlü’ne götürün.',
      },
      {
        type: 'İcmâ / Eser',
        reference: 'Şâtıbî, el-Muvâfakât, IV, 134–142',
        text: 'Delil ve maslahat gözetmeksizin yalnızca hevâya uyarak her mezhebin en kolay görüşünü seçmek (tetebbuu’r-ruhas), mükellefiyet bağını çözmek anlamına gelir.',
      },
    ],
    opinions: {
      hanefi: {
        madhhab: 'hanefi',
        rulingSummary: 'Tek bir işlemde hiçbir müçtehidin onaylamadığı karma yapı doğuran telfîk bâtıldır; farklı işlemlerde geçiş caizdir.',
        detailedRuling:
          'Müteahhirîn Hanefî usûlcülerine göre tek bir ibadet veya akdin cüzlerinde iki mezhebi çelişik biçimde birleştiren telfîk geçersizdir. Ancak birbirinden bağımsız iki ayrı meselede (örneğin abdestte bir mezhebe, ticarette zaruret gereği başka bir mezhebe uymak) veya devletin maslahat gereği kanunlaştırmasında başka mezhepten yararlanmak caizdir.',
        evidence:
          'İcmâa muhalif üçüncü bir karma hükmün ihdas edilemeyeceği prensibi.',
        reasoning:
          'Her mezhebin iç tutarlılığı bir bütün teşkil eder; bir hükmün şartlarını alıp sonuçlarını reddetmek hukuk mantığını bozar. Bununla birlikte umûmî hâcet hâlinde teysîr ilkesi devreye girer.',
        classicalSource: 'İbn Âbidîn, Reddü’l-Muhtâr, I, 75–78; İbnü’l-Hümâm, Fethu’l-Kadîr, VII, 256.',
      },
      safii: {
        madhhab: 'safii',
        rulingSummary: 'Keyfî ruhsat takibi ve tek işlemde çelişkili telfîk haramdır; zaruret veya delil gereği intikal caizdir.',
        detailedRuling:
          'Şâfiî âlimleri, belirli bir mezhebe bağlı kimsenin başka bir mezhebe geçebileceğini ancak tek bir ibadet veya akdin rükünlerini parçalayarak hiçbir mezhebe göre sahih olmayan bir sonuç üretmesinin (telfîk) ve sırf nefsanî kolaylık için ruhsat toplamanın caiz olmadığını belirtir.',
        evidence:
          'Mükellefiyetin keyfîleştirilmesini yasaklayan şer’î esaslar ve İbn Hacer el-Heytemî’nin fetva usûlü.',
        reasoning:
          'Mezhep çeşitliliği rahmet ve ilmî zenginliktir; ancak şahsî hevâya göre parça seçmek dinî sorumluluk bilincini zayıflatır.',
        classicalSource: 'İbn Hacer el-Heytemî, Tuhfetü’l-Muhtâc, X, 110–115; Nevevî, el-Mecmû’, I, 55.',
      },
      maliki: {
        madhhab: 'maliki',
        rulingSummary: 'Hevâya dayalı ruhsat avcılığı yasaktır; ancak gerçek meşakkat ve maslahat hâlinde başka mezhebin görüşüyle amel caizdir.',
        detailedRuling:
          'Mâlikî geleneğinde (Karâfî ve Şâtıbî) telfîkin yasaklanma sebebi, taklit edilen mezheplerin tümünün bâtıl saydığı bir işleme düşülmesi veya dinle oyun oynama (telâub) durumudur. Gerçek bir ihtiyaç (hâcet), hüküm birliği veya toplumsal maslahat söz konusu olduğunda diğer mezheplerin delili kuvvetli görüşlerinden istifade edilebilir.',
        evidence:
          'Şâtıbî’nin el-Muvâfakât’taki makâsıd ve meşakkatin giderilmesi tahlili.',
        reasoning:
          'Şer’î hükümlerin gayesi meşakkat üretmek değil kulların maslahatını gerçekleştirmektir; dolayısıyla maslahata dayalı yöntemli tercih keyfî telfîkten ayrılır.',
        classicalSource: 'Şâtıbî, el-Muvâfakât, IV, 134–146; Desûkî, Hâşiyetü’d-Desûkî, I, 20.',
      },
      hanbeli: {
        madhhab: 'hanbeli',
        rulingSummary: 'Avamın belirli tek mezhebe bağlanması zorunlu değildir; ancak delilsiz ve çelişkili ruhsat toplamak memnudur.',
        detailedRuling:
          'Hanbelî usûlünde tek bir mezhebe körü körüne bağlanmak (taassup) eleştirilir; kişinin güvendiği âlimlerin delili kuvvetli fetvalarıyla amel etmesi caizdir. Ne var ki aynı işlemde iki mezhebin birbiriyle çelişen yanlarını keyfî biçimde birleştirmek (telfîk) veya yalnızca en kolay görüşleri toplamak caiz görülmez.',
        evidence:
          'Sahâbe devrinde halkın tek bir müçtehide kilitlenmeden farklı sahâbîlere fetva sorması.',
        reasoning:
          'Aslolan mezhep değil şer’î delile tabi olmaktır; dolayısıyla delil veya gerçek zaruret temelli geçiş meşru, hevâ temelli karma uygulama ise yasaktır.',
        classicalSource: 'İbn Kudâme, el-Muğnî, XIV, 14; Merdâvî, el-İnsâf, XI, 194.',
      },
    },
    contemporaryNote:
      '1917 tarihli Osmanlı Hukuk-ı Aile Kararnamesi’nden günümüzün İslam İşbirliği Teşkilatı Fıkıh Akademisi ve Din İşleri Yüksek Kurulu kararlarına kadar modern fıkıh kurulları, keyfî bireysel telfîki reddetmekle birlikte "seçmeci içtihat" (el-ictihâdü’l-intikâî) yöntemiyle dört mezhep mirası içinden çağın maslahatına ve delile en uygun görüşü tercih etmeyi temel metodoloji olarak kullanmaktadır.',
    relatedKaideIds: ['kaide-17', 'kaide-21', 'kaide-32', 'kaide-58'],
  },
  {
    id: 'organ-ve-doku-nakli',
    code: 'FIK-31',
    title: 'Organ ve Doku Naklinin Fıkhî Hükmü',
    arabicTitle: 'حكم نقل وزراعة الأعضاء البشرية',
    domain: 'Güncel Meseleler',
    consensusStatus: 'İhtilaflı Mesele',
    readMinutes: 8,
    summary:
      'İnsan bedeninin dokunulmazlığı ve mülkiyet dışı oluşu (kerâmetü’l-insân) ile hayatın kurtarılması (hıfzü’n-nefs) makâsıdı arasında organ ve doku naklinin fıkhî çerçevesi.',
    introProse:
      'Modern tıp teknolojisinin organ ve doku naklini hayata geçirmesi, İslam hukukunun iki temel ilkesini hassas bir dengede buluşturmuştur: Bir yanda insan bedeninin gerek hayattayken gerek vefatından sonra dokunulmaz, kutsal ve alım-satıma konu olamaz (gayr-ı mütekavvim) oluşu; diğer yanda ise bir insanın hayatını kurtarmanın bütün insanlığı kurtarmak gibi görülmesi ve zaruretlerin memnu olan şeyleri kendi miktarınca mubah kılması. Klasik fıkıh kitaplarında doğrudan organ nakli geçmemekle birlikte, dört mezhebin kemik/diş nakli, ölüye tıbbî müdahale ve zaruret sınırları konusundaki ilkeleri çağdaş fetvaların omurgasını oluşturur.',
    pullQuote: {
      text: 'Dirinin hayatını kurtarma maslahatı kesinlik taşıdığında, ölünün beden dokunulmazlığı zaruret miktarınca ertelenebilir; ancak insan uzvu hiçbir şartta ticaret malı kılınamaz.',
      attribution: 'İslam Fıkıh Akademisi (Mecma’u’l-Fıkhi’l-İslâmî), 1988 Cidde Kararı',
    },
    primaryTexts: [
      {
        type: 'Ayet',
        reference: 'Mâide Sûresi, 5/32',
        text: 'Kim bir canı kurtarırsa, bütün insanları kurtarmış gibi olur.',
      },
      {
        type: 'Ayet',
        reference: 'İsrâ Sûresi, 17/70',
        text: 'Andolsun biz insanoğlunu son derece şerefli ve üstün kıldık.',
      },
      {
        type: 'Hadis',
        reference: 'Ebû Dâvûd, Cenâiz, 60; İbn Mâce, Cenâiz, 63',
        text: 'Ölünün kemiğini kırmak, dirinin kemiğini kırmak gibidir.',
      },
    ],
    opinions: {
      hanefi: {
        madhhab: 'hanefi',
        rulingSummary: 'İnsan uzvu kural olarak alım-satıma ve kullanıma kapalıdır; ancak hayati zaruretle ve bedelsiz olarak şartlı cevaz verilir.',
        detailedRuling:
          'Klasik Hanefî fıkhında insan uzvunun kerâmeti sebebiyle kullanılması aslen yasaktır. Ancak çağdaş Hanefî âlimleri, Mecelle’nin "Zaruretler memnu olan şeyleri mübah kılar" (md. 21) ve "Zarar-ı eşedd, zarar-ı ehaff ile izâle olunur" (md. 27) kaidelerine dayanarak, hayati tehlike, başka tıbbî çarenin bulunmaması, vericinin hayatını tehlikeye atmaması ve hiçbir maddî bedel alınmaması şartıyla organ naklini caiz görmüştür.',
        evidence:
          'Mâide 5/32 ayeti ve annesinin karnındaki canlı bebeği kurtarmak için ölü annenin karnının yarılmasına cevaz veren klasik Hanefî fetvaları.',
        reasoning:
          'Diri insanın hayatını kurtarmak, ölü bedeninin dokunulmazlığından daha ağır bir maslahattır; ancak istisna zaruret ölçüsüyle ve ticarî olmama kaydıyla sınırlı kalır.',
        classicalSource: 'İbn Âbidîn, Reddü’l-Muhtâr, II, 238 & V, 58; Kâsânî, Bedâyiu’s-Sanâyi’, V, 125.',
      },
      safii: {
        madhhab: 'safii',
        rulingSummary: 'Canın korunması (hıfzü’n-nefs) önceliklidir; ölüden veya vericiye hayati zarar vermeden canlıdan nakil caizdir.',
        detailedRuling:
          'Klasik Şâfiî fıkhında zaruret hâlinde insan kemiğinin tedavi amaçlı eklenmesine ve ölüden canlı cenini kurtarmaya yönelik açık cevaz kayıtları bulunur. Bu usûlî zemin üzerine bina edilen çağdaş Şâfiî yaklaşımlar, vericinin yaşamını ve temel fonksiyonlarını riske atmayan, rızaya dayalı ve bedelsiz organ naklini meşru kabul eder.',
        evidence:
          'Nevevî’nin el-Mecmû’da zaruret hâlinde kemik eklenmesi ve canlıyı kurtarmak için ölüye müdahale konusundaki metinleri.',
        reasoning:
          'Şeriatın beş zarurî gayesi içinde canın korunması üst sıradadır; tıbbî olarak yüksek başarı ihtimali bulunan nakil, ağır zararı hafif zararla giderme ilkesine uygundur.',
        classicalSource: 'Nevevî, el-Mecmû’, III, 145–148; Şirbînî, Muğni’l-Muhtâc, I, 405.',
      },
      maliki: {
        madhhab: 'maliki',
        rulingSummary: 'Maslahat-ı mürsele ve zaruret ilkeleri uyarınca rıza, bedelsizlik ve hayati ihtiyaç şartıyla caizdir.',
        detailedRuling:
          'Mâlikî fıkhında insan bedenine zarar vermek haram olmakla birlikte, maslahat-ı mürsele ve hıfzü’n-nefs prensibi gereği, beyin ölümü tıbben kesinleşmiş ve vasiyeti/yakınlarının izni bulunan kimselerden veya canlı vericinin hayatını tehdit etmeyen çift organlardan (böbrek gibi) bedelsiz nakil yapılması caiz görülür.',
        evidence:
          'Şâtıbî’nin zarûriyyât hiyerarşisi ve Mâlikî fıkhında zararın giderilmesi (izâletü’d-darar) prensibi.',
        reasoning:
          'İslam hukukunun küllî gayesi hayatı muhafaza etmektir; rızaya dayalı ve gönüllü organ bağışı, toplumsal dayanışma (îsâr) ve can kurtarma maslahatını gerçekleştirir.',
        classicalSource: 'Şâtıbî, el-Muvâfakât, II, 17–25; Desûkî, Hâşiyetü’d-Desûkî, I, 429.',
      },
      hanbeli: {
        madhhab: 'hanbeli',
        rulingSummary: 'Sedd-i zerâi’ gereği organ ticareti kesin haramdır; zaruret, rıza ve tıbbî ehliyet şartıyla nakil caizdir.',
        detailedRuling:
          'Hanbelî geleneğinde ölünün hürmetine azamî hassasiyet gösterilmekle birlikte, diri bir Müslümanın hayatını veya temel bir organ fonksiyonunu kurtarma zarureti doğduğunda tıbbî müdahaleye izin verilir. Organın para karşılığı satılması veya yoksulların istismar edilmesine yol açacak uygulamalar sedd-i zerâi’ gereği kesinlikle haramdır.',
        evidence:
          'İbn Kudâme’nin zaruret ve canı kurtarma önceliğine dair fıkhî kuralları ve sedd-i zerâi’ ilkesi.',
        reasoning:
          'Can kurtarma maslahatı ile insan onurunun ticarileştirilmesi riski arasında kesin bir sınır çizilerek yalnızca gönüllü ve tıbben zorunlu nakle ruhsat verilir.',
        classicalSource: 'İbn Kudâme, el-Muğnî, III, 504; Buhûtî, Keşşâfü’l-Kınâ’, II, 140.',
      },
    },
    contemporaryNote:
      'Din İşleri Yüksek Kurulu (1980 tarihli ve 396 sayılı karar) ile İslam İşbirliği Teşkilatı Uluslararası İslam Fıkıh Akademisi (1988), şu şartlarla organ ve doku naklinin caiz olduğuna hükmetmiştir: (1) Hayati zaruretin bulunması, (2) Organın para veya menfaat karşılığı satılmaması, (3) Canlı vericinin hayatını veya temel işlevlerini tehlikeye atmaması, (4) Ölüden nakilde tıbbî ölümün uzman heyetçe kesinleştirilmesi ve kişinin önceden rızası yahut varislerinin izni. Nesil karışıklığına yol açan üreme hücrelerinin nakli ise ittifakla haram sayılmıştır.',
    relatedKaideIds: ['kaide-19', 'kaide-21', 'kaide-22', 'kaide-27'],
  },
  {
    id: 'sigorta-garar-ve-tekaful',
    code: 'FIK-32',
    title: 'Sigorta Akdi, Garar İlkesi ve Tekâfül (Katılım Sigortacılığı)',
    arabicTitle: 'حكم التأمين التجاري والتأمين التعاوني التكافلي',
    domain: 'Güncel Meseleler',
    consensusStatus: 'İhtilaflı Mesele',
    readMinutes: 9,
    summary:
      'Geleneksel ticarî sigortadaki aşırı belirsizlik (garar-ı fâhiş) tartışması ile teberru’ ve yardımlaşma esasına dayalı katılım sigortacılığının (tekâfül) fıkhî temelleri.',
    introProse:
      'Modern ekonomik hayatta kaza, yangın, sağlık ve ticari taşımacılık risklerini yönetmek için geliştirilen sigorta (te’mîn) akdi, klasik fıkıh kitaplarında doğrudan müstakil bir akit olarak yer almayan yeni (nâzile) muamelat kurumlarındandır. Tartışmanın merkezinde iki soru bulunur: Prim karşılığı belirsiz bir hasar tazminatı taahhüt eden geleneksel ticarî sigorta, muâvaza (karşılıklı değişim) akdi olarak "garar-ı fâhiş" (aşırı belirsizlik) ve faiz şüphesi taşır mı? İkinci olarak, katılımcıların riski teberru’ (bağış) havuzunda paylaştığı kooperatif/katılım sigortası (tekâfül) bu sakıncaları nasıl aşmaktadır?',
    pullQuote: {
      text: 'Karşılıklı değişim (muâvaza) akitlerinde akdi bozan belirsizlik (garar), yardımlaşma ve bağış (teberru’) esaslı dayanışma fonlarında müsamaha ile karşılanır.',
      attribution: 'Vehbe ez-Zühaylî, el-Fıkhu’l-İslâmî ve Edilletüh, Akdü’t-Te’mîn',
    },
    primaryTexts: [
      {
        type: 'Ayet',
        reference: 'Mâide Sûresi, 5/2',
        text: 'İyilik ve takva hususunda yardımlaşın; günah ve haksızlık konusunda yardımlaşmayın.',
      },
      {
        type: 'Hadis',
        reference: 'Müslim, Büyû’, 4',
        text: 'Resûlullah (s.a.v.) garar (aşırı belirsizlik ve risk içeren) satışını yasakladı.',
      },
      {
        type: 'Hadis',
        reference: 'Buhârî, Şirket, 1',
        text: 'Eş’arîler seferde veya Medine’de yiyecekleri azaldığında bütün ellerindekini tek bir yaygıda toplar, sonra aralarında eşitçe paylaşırlardı. Onlar bendendir, ben de onlardanım.',
      },
    ],
    opinions: {
      hanefi: {
        madhhab: 'hanefi',
        rulingSummary: 'Klasik ticarî sigorta muâvazadaki garar sebebiyle tartışmalıdır; teberru’ ve dayanışma esaslı tekâfül caizdir.',
        detailedRuling:
          'İbn Âbidîn’in deniz ticareti bağlamındaki "sükûre" (sigorta) değerlendirmesinden itibaren Hanefî geleneğinde, karşılıklı bedel değişimine dayalı ticarî sigortada ödenen prim ile alınacak tazminat arasındaki yüksek belirsizlik (garar) ve fonların faizli araçlarda değerlendirilmesi temel itiraz noktası olmuştur. Buna karşılık katılımcıların teberru’ havuzu oluşturduğu tekâfül (katılım sigortası) ve kanunen zorunlu tutulan sigortalar (zaruret/hâcet gereği) caiz görülür.',
        evidence:
          'İbn Âbidîn’in Reddü’l-Muhtâr’daki deniz sigortası tahlili ve Hanefî fıkhında "teberru’ akitlerinde garar akdi bozmaz" ilkesi.',
        reasoning:
          'Muâvaza akdinde taraflardan birinin diğerinin kaybı üzerinden kâr elde etmesi garar ve kumâr benzerliği taşırken, katılımcıların birbirine destek olduğu teberru’ havuzunda bu mahzur ortadan kalkar.',
        classicalSource: 'İbn Âbidîn, Reddü’l-Muhtâr, IV, 170–172; Zühaylî, el-Fıkhu’l-İslâmî, V, 3418–3435.',
      },
      safii: {
        madhhab: 'safii',
        rulingSummary: 'Muâvaza akdinde garar-ı fâhiş akdi geçersiz kılar; ancak tekâfül ve teâvünî (yardımlaşma) sigorta meşrudur.',
        detailedRuling:
          'Şâfiî muamelat usûlünde bedelli (muâvaza) sözleşmelerde her iki ivazın da varlığı ve miktarının bilinmesi temel şarttır. Ticarî sigortada hasarın gerçekleşip gerçekleşmeyeceği ve miktarı belirsiz olduğundan klasik muâvaza şartları sağlanmaz; buna mukabil yardımlaşma esaslı katılım sigortası (tekâfül) ve işveren-çalışan sosyal güvenlik fonları caiz kabul edilir.',
        evidence:
          'Müslim’deki garar yasağı hadisi ve Şâfiî fıkhında bedelli akitlerle teberru’ akitleri arasındaki hüküm ayrımı.',
        reasoning:
          'Sigorta şirketinin kâr amaçlı risk satın alması yerine, vekâlet veya mudârebe ücretiyle dayanışma havuzunu yönetmesi Şâfiî akit teorisiyle tam uyumludur.',
        classicalSource: 'Nevevî, el-Mecmû’, IX, 258; Şirbînî, Muğni’l-Muhtâc, II, 332.',
      },
      maliki: {
        madhhab: 'maliki',
        rulingSummary: 'Teberru’ ve hibe akitlerinde garara müsamaha gösterilir; tekâfül modeli Mâlikî fıkhıyla güçlü biçimde örtüşür.',
        detailedRuling:
          'Mâlikî mezhebi, dört mezhep içinde teberru’ (bağış, kefalet, vakıf, iltizâmü’t-teberru’) işlemlerinde belirsizliğe (garar) en geniş esnekliği tanıyan ekoldür. Bu sebeple çağdaş tekâfül (katılım sigortacılığı) modeli, büyük ölçüde Mâlikî fıkhındaki "iltizâmü’t-teberru’" (bağış taahhüdünün bağlayıcılığı) prensibi üzerine inşa edilmiştir.',
        evidence:
          'İmam Mâlik’in teberru’ taahhütlerinin bağlayıcılığına ve Eş’arîlerin dayanışma uygulamasına dayanan Mâlikî kaideleri.',
        reasoning:
          'Garar yasağı kâr amaçlı alım-satımlardaki haksız kazancı ve çekişmeyi önlemek içindir; toplumsal riski ortaklaşa üstlenen yardımlaşma fonları ise maslahat-ı umûmiyyeye hizmet eder.',
        classicalSource: 'İbn Rüşd, Bidâyetü’l-Müctehid, II, 156–162; Karâfî, ez-Zehîre, VI, 250.',
      },
      hanbeli: {
        madhhab: 'hanbeli',
        rulingSummary: 'Ticarî sigorta garar ve faiz gerekçesiyle caiz görülmez; tekâfül ve zorunlu sosyal sigortalar caizdir.',
        detailedRuling:
          'Hanbelî fıkhında akitlerde aslolan ibaha olmakla birlikte, açık nassla yasaklanan garar-ı fâhiş ve ribâ şüphesi taşıyan ticarî sigorta caiz kabul edilmez. Buna karşılık katılımcıların riski paylaştığı, fonların faizsiz enstrümanlarda değerlendirildiği ve teknik fazlanın katılımcılara iade edildiği tekâfül sigortacılığı ile devletin zorunlu kıldığı sigortalar meşru görülür.',
        evidence:
          'Garar yasağı hadisi ve klasik fıkıhtaki "âkıle" (diyet tazmininde topluluk dayanışması) müessesesi.',
        reasoning:
          'Modern risk yönetimi ihtiyacı (hâcet) inkâr edilemez; ancak bu ihtiyaç faizli ve gararlı ticarî model yerine İslam’ın âkıle ve yardımlaşma ruhuna uygun tekâfül yapısıyla karşılanmalıdır.',
        classicalSource: 'İbn Kudâme, el-Muğnî, VI, 290; Zühaylî, el-Fıkhu’l-İslâmî, V, 3425.',
      },
    },
    contemporaryNote:
      'İslam İşbirliği Teşkilatı Fıkıh Akademisi (1985), AAOIFI Şer’î Standartları (Standart No: 26) ve Türkiye’deki Din İşleri Yüksek Kurulu kararları; ticarî sigortadaki garar ve faiz sakıncasını aşmak üzere "katılım sigortacılığı" (tekâfül) modelini meşru alternatif olarak onaylamış, kanunen zorunlu olan trafik ve sağlık sigortalarının ise katılım sigortası imkânı yoksa zaruret/hâcet çerçevesinde yaptırılabileceğini belirtmiştir.',
    relatedKaideIds: ['kaide-3', 'kaide-19', 'kaide-32', 'kaide-36'],
  },
];
