import type { FiqhMesele } from '../types/fiqh';
import { buildMesele } from './meseleBuilder';

export const MESELELER_USUL_200: FiqhMesele[] = [
  buildMesele({
    id: 'icma-i-sukuti-hucciyeti',
    code: 'FIK-155',
    title: 'İcmâ-ı Sükûtî’nin (Sükûtla Gerçekleşen İcmânın) Hücciyeti',
    arabicTitle: 'حجية الإجماع السكوتي وشروط انعقاده',
    domain: 'Usûl & Metodoloji',
    summary:
      'Bir asırdaki bazı müçtehitlerin belirli bir hüküm beyan etmesi ve mesele kendilerine ulaştığı hâlde diğer müçtehitlerin itiraz etmeyip susmasıyla icmâ oluşup oluşmayacağı tartışması.',
    introProse:
      'Fıkıh usûlünde sarih (açık sözlü) icmânın bağlayıcı delil olduğu hususunda dört mezhep ittifak etmiştir. Buna karşılık bir sahâbînin veya müçtehidin görüşünün yaygınlaşması karşısında çağdaşı diğer âlimlerin reddetmeyip sükût etmesi (icmâ-ı sükûtî) etrafında derin bir metodolojik ayrışma vardır. Susmanın rıza mı yoksa ihtiyat, korku yahut içtihatta tereddüt mü ifade ettiği sorusu mezheplerin icmâ anlayışını belirler.',
    quote: [
      'Sâkite bir söz nispet edilmez; ancak beyânın zaruri olduğu yerde sükût beyân hükmündedir.',
      'Mecelle-i Ahkâm-ı Adliyye, Madde 67',
    ],
    texts: [
      [
        'Ayet',
        'Nisâ Sûresi, 4/115',
        'Kim kendisine doğru yol besbelli olduktan sonra Peygamber’e karşı çıkar ve müminlerin yolundan başkasına uyarsa, onu yöneldiği yolda bırakırız.',
      ],
      [
        'İcmâ / Eser',
        'Pezdevî, Kenzü’l-Vüsûl, III, 240',
        'Hüküm ve fetva makamında bulunan âlimlerin şöhret bulan bir içtihat karşısında susmaları, o hükmün şer’î geçerliliğine dair zımnî bir onay taşır.',
      ],
    ],
    hanefi: [
      'Kat’î olmasa da bağlayıcı icmâ ve şer’î hüccettir.',
      'Hanefî usûlcülerinin cumhuruna göre (özellikle Kerhî, Cessâs ve Pezdevî) mesele yaygınlaşıp yeterli teemmül süresi geçtiği ve susmaya zorlayıcı bir baskı bulunmadığı takdirde sükûtî icmâ geçerli bir icmâ ve bağlayıcı delildir.',
      'Bâtıl veya hatalı bir hüküm karşısında müçtehitlerin susması dinî sorumlulukla bağdaşmaz; dolayısıyla sükût, karîne-i hâl ile muvafakate delâlet eder.',
      'Sahâbe döneminde miras, vakıf ve yargılama konularındaki pek çok yerleşik hüküm sükûtî icmâ ile sabit olmuştur.',
      'Serahsî, Usûl, I, 303–305; Pezdevî, Usûl, III, 240.',
    ],
    safii: [
      'İcmâ sayılmaz; zannî bir hüccet olup olmadığı mezhep içinde ihtilaflıdır.',
      'İmâm Şâfiî ve Bakıllânî gibi mütekellimîn usûlcülerine göre sükûtî icmâ ne hakiki icmâdır ne de kesin hüccettir; ancak Âmidî ve bazı Şâfiîler bunu zannî hüccet olarak değerlendirmiştir.',
      'Susma; çekinme, konuyu henüz araştırmamış olma, meselenin içtihadî olduğuna inanma veya başkasının itiraz edeceğini düşünme gibi çok sayıda ihtimale açıktır.',
      'İhtimalin bulunduğu yerde kat’î delil oluşmaz; bu yüzden susan kimseye belirli bir görüş nispet edilemez.',
      'Gazzâlî, el-Müstasfâ, I, 191; Âmidî, el-İhkâm, I, 319–325.',
    ],
    maliki: [
      'Mücerred sükût icmâ değildir; ancak yaygın uygulamayla desteklenirse kuvvetli delildir.',
      'Mâlikî usûlcülerinin çoğu sükûtî icmâyı kesin icmâ değil zannî delil kabul eder; şayet sükûta fiilî uygulama (amel) eşlik ederse bağlayıcılığı güçlenir.',
      'Medine toplumunun kesintisiz ameli sözlü onaydan daha güçlü bir karîne oluşturur; oysa tek başına susmak muvafakati kesinleştirmez.',
      'Mâlikî metodolojisinde toplumsal tatbikat ve maslahat karînesi, soyut sükût teorisinin önüne geçer.',
      'Bâcî, İhkâmü’l-Fusûl, s. 466; Karâfî, Şerhu Tenkîhi’l-Fusûl, s. 327.',
    ],
    hanbeli: [
      'Şartları oluştuğunda geçerli icmâ ve bağlayıcı hüccettir.',
      'İmâm Ahmed b. Hanbel’den gelen meşhur rivayet ve İbn Kudâme’nin tercihine göre bir görüş yaygınlaşıp inkâr edilmeden o asır kapandığında sükûtî icmâ hem icmâ hem de bağlayıcı hüccet sayılır.',
      'Sahâbenin tamamının her meselede tek tek sözlü beyanını nakletmek fiilen imkânsızdır; bu nedenle sükûtî icmâyı reddetmek icmâ kapısını büyük ölçüde daraltır.',
      'Zorlama veya takiyye bulunmadığı hâlde hakikati gizlemek adil müçtehitlere yakışmaz; dolayısıyla susmaları zımnî ikrardır.',
      'İbn Kudâme, Ravzatü’n-Nâzır, I, 412–416; Tûfî, Şerhu Muhtasari’r-Ravza, III, 91.',
    ],
    contemporaryNote:
      'Çağdaş uluslararası fıkıh akademilerinde (İslam Fıkıh Akademisi, Avrupa Fetva Konseyi) alınan kararlara karşı dünyanın diğer bölgelerindeki âlimlerin itiraz etmemesi, modern anlamda yeni bir "kurumsal sükûtî icmâ" tartışmasını doğurmuştur.',
    kaideIds: ['kaide-4', 'kaide-67', 'kaide-72'],
  }),

  buildMesele({
    id: 'amel-i-ehl-i-medine-delil-degeri',
    code: 'FIK-156',
    title: 'Amel-i Ehl-i Medîne’nin (Medine Halkının Uygulamasının) Delil Değeri',
    arabicTitle: 'حجية عمل أهل المدينة في أصول الفقه',
    domain: 'Usûl & Metodoloji',
    summary:
      'Medine’deki sahâbe, tâbiîn ve tebe-i tâbiîn âlimlerinin kesintisiz fiilî uygulamasının haber-i vâhid ve kıyas karşısındaki otoritesi.',
    introProse:
      'İmâm Mâlik’in fıkıh metodolojisini diğer ekollerden ayıran en özgün delil, Amel-i Ehl-i Medîne (Medinelilerin yerleşik uygulaması) kavramıdır. Hicret yurdu ve vahyin nâzil olduğu merkez olan Medine’de binlerce sahâbînin Hz. Peygamber’den görerek devraldığı pratikler (ezan, sâ’ ve müd ölçüleri, vakıf uygulamaları gibi), Mâlikîlere göre tek bir râvinin aktardığı haber-i vâhidden daha güvenilir bir toplumsal tevatür niteliği taşır.',
    quote: [
      'Bin kişinin bin kişiden görerek naklettiği uygulama, tek bir kişinin tek kişiden aktardığı rivayetten daha sağlamdır.',
      'İmâm Mâlik’in Leys b. Sa’d’a Mektubu (Kâdî İyâz, Tertîbü’l-Medârik)',
    ],
    texts: [
      [
        'Hadis',
        'Buhârî, Fezâilü’l-Medîne, 10; Müslim, Hac, 487',
        'Körüğün demirin pasını temizlediği gibi Medine de kendi içindeki kötülükleri dışarı atar.',
      ],
      [
        'İcmâ / Eser',
        'Kâdî İyâz, Tertîbü’l-Medârik, I, 66',
        'Medine ameli iki kısımdır: Nakle (tevkîfe) dayanan amel icmâ gibi bağlayıcıdır; içtihada dayanan amel ise tercih sebebidir.',
      ],
    ],
    hanefi: [
      'Mücerred Medine ameli tek başına bağlayıcı icmâ değildir.',
      'Hanefî usûlcülere göre icmâ bütün İslam beldelerindeki müçtehitlerin ittifakıyla oluşur; sahâbe Kûfe, Basra, Şam ve Mısır’a dağıldığı için yalnızca Medine halkının uygulaması diğer beldeleri bağlamaz.',
      'İbn Mes’ûd, Hz. Ali, Muâz b. Cebel ve Ebû Mûsâ el-Eş’arî gibi büyük fakih sahâbîler Medine dışında ilim halkaları kurmuştur.',
      'Ümmetin hatadan korunmuşluğu (ismet) bir şehre değil, ümmetin bütününe verilmiştir.',
      'Serahsî, Usûl, I, 314; Cessâs, el-Fusûl fi’l-Usûl, III, 315.',
    ],
    safii: [
      'Bağımsız bir şer’î delil değildir; sahih haber-i vâhid Medine ameline takdim edilir.',
      'İmâm Şâfiî el-Ümm ve er-Risâle’de, Medine’de dahi farklı görüşlerin bulunduğunu belirterek tek bir şehrin uygulamasının sahih sünneti reddetme gerekçesi olamayacağını savunur.',
      'Sahâbe fetihlerle birlikte çeşitli merkezlere yerleşmiş, sünnetin bir kısmı Medine dışındaki râviler aracılığıyla muhafaza edilmiştir.',
      'Delil otoritesi coğrafî mekâna değil, senedi sahih nassa ve ümmetin genel icmâına aittir.',
      'Şâfiî, el-Ümm (İhtilâfu Mâlik), VII, 200–215; Gazzâlî, el-Müstasfâ, I, 187.',
    ],
    maliki: [
      'Nakle dayalı Medine ameli tevatür gücündedir ve haber-i vâhide takdim edilir.',
      'Mâlikî mezhebi Medine amelini ikiye ayırır: Ezan lafızları, ölçüler ve namaz vakitleri gibi Hz. Peygamber’den topluca devralınan "naklî amel" kat’î delildir ve haber-i vâhide tercih edilir; "içtihadî amel" ise diğer içtihatlar arasında güçlü bir tercih sebebidir.',
      'Hz. Peygamber hayatının son on yılını Medine’de geçirmiş, ahkâmın büyük bölümü orada fiilen tatbik edilmiştir.',
      'Canlı ve kesintisiz toplumsal tevatür, tek râvinin zapt hatasına veya nesh edilmiş bir rivayeti aktarmasına kıyasla çok daha güvenilirdir.',
      'Kâdî İyâz, Tertîbü’l-Medârik, I, 64–72; Şâtıbî, el-Muvâfakât, III, 64.',
    ],
    hanbeli: [
      'Bağlayıcı icmâ değildir; ancak naklî hususlarda kuvvetli bir karîne sayılır.',
      'Hanbelî cumhuruna göre yalnızca Medine halkının ittifakı icmâ teşkil etmez; fakat İbn Teymiyye naklî Medine amelinin (ölçü birimleri, ezan vb.) ümmetçe kabul gören güçlü bir şahitlik olduğunu vurgular.',
      'Ümmetin masumiyetine dair nasslar bütün müminleri kapsar, sadece Medine ile sınırlı değildir.',
      'Sahih hadis sabit olduğunda hiçbir şehrin özel içtihadıyla terk edilemez; ancak tevatür seviyesindeki fiilî sünnet mutlaka dikkate alınır.',
      'İbn Kudâme, Ravzatü’n-Nâzır, I, 396; İbn Teymiyye, Mecmûu’l-Fetâvâ, XX, 294–320.',
    ],
    contemporaryNote:
      'Modern hukuk ve hadis araştırmalarında Amel-i Ehl-i Medîne tartışması, "yaşayan gelenek" (sünnet-i mütevâtire-i ameliyye) ile yazılı rivayetler arasındaki ilişkiyi anlamada kilit bir tarihsel model olarak incelenmektedir.',
    kaideIds: ['kaide-4', 'kaide-36', 'kaide-41'],
  }),

  buildMesele({
    id: 'istishab-delili-ispat-ve-def',
    code: 'FIK-157',
    title: 'İstishâb (Mevcut Durumun Korunması) Delilinin İspat ve Def’ Gücü',
    arabicTitle: 'حجية الاستصحاب في الدفع والإثبات',
    domain: 'Usûl & Metodoloji',
    summary:
      'Geçmişte sabit olan bir durumun aksine delil bulunmadıkça devam ettiğine hükmetmenin (istishâb) yalnızca mevcut hakkı korumada mı (def’) yoksa yeni hak kazandırmada mı (ispat) geçerli olduğu.',
    introProse:
      'İstishâb, geçmişte varlığı veya yokluğu sabit olan bir hukukî durumun, değiştiğine dair geçerli bir delil ortaya çıkıncaya kadar aynı hâl üzere devam ettiğine hükmetmektir. "Şek ile yakîn zâil olmaz" ve "Asıl olan bekâdır" kaideleri istishâbın doğrudan ürünüdür. Bununla birlikte dört mezhep, istishâbın yalnızca eski hakkı müdafaa etmekte mi geçerli olduğu yoksa kayıp kişinin (mefkûd) başkasından yeni miras kazanması gibi yeni haklar da doğurup doğuramayacağı konusunda ayrışır.',
    quote: [
      'İstishâb, sabit olan bir hakkı korumak (def’) için geçerli bir hüccettir; fakat yeni bir hakkı sıfırdan tesis etmek (ispat) için tek başına delil olmaz.',
      'Serahsî, Usûlü’s-Serahsî, II, 224',
    ],
    texts: [
      [
        'Hadis',
        'Buhârî, Vudû’, 4; Müslim, Hayız, 98',
        'Biriniz namazda bir şey hissettiğinde ses işitmedikçe veya koku duymadıkça namazdan çıkmasın.',
      ],
      [
        'İcmâ / Eser',
        'Mecelle, Madde 4 & 5',
        'Şek ile yakîn zâil olmaz. Bir şeyin bulunduğu hal üzere kalması asıldır.',
      ],
    ],
    hanefi: [
      'İstishâb def’ için hüccettir, ispat için hüccet değildir (İstishâb-ı hâl).',
      'Hanefî mezhebinin çoğunluğuna göre istishâb yalnızca mevcut hakları korur (örneğin kayıp kişinin kendi malı mirasçılarına dağıtılmaz ve eşi boşanmaz); ancak yeni bir hak doğurmaz (kayıp kişi bu sürede ölen akrabasından doğrudan mirasçı olmaz, payı ihtiyatla bekletilir).',
      'Bir durumun geçmişte sabit olması, gelecekte yeni bir mülkiyet sebebi doğmasına değil, sadece mevcut durumun sebepsiz yere kaldırılmamasına delâlet eder.',
      'İstishâb son başvuru kaynağı olduğundan (âhirü medâriki’l-fetvâ), yeni hak tesisinde pozitif bir sebep aranır.',
      'Pezdevî, Usûl, IV, 108; İbn Nüceym, el-Eşbâh ve’n-Nezâir, s. 51–56.',
    ],
    safii: [
      'Hem def’ hem de ispat konusunda mutlak hüccettir.',
      'Şâfiî mezhebine göre mefkûdun (kayıp kişinin) hayatta olduğu asıl kabul edildiğinden, yalnızca kendi mülkü korunmakla kalmaz; kayıp olduğu süre içinde vefat eden yakınlarından da miras hakkı kazanır.',
      'Yakînle sabit olan hayat vasfı, ölüm delili gelmedikçe tam hukukî sonuçlarını doğurmaya devam eder; hayatı bir yönüyle var sayıp diğer yönüyle yok saymak tenakuzdur.',
      'Abdestin devamlılığına hükmeden sahih hadis, istishâbın tam geçerliliğine işaret eder.',
      'Gazzâlî, el-Müstasfâ, I, 158; Süyûtî, el-Eşbâh ve’n-Nezâir, s. 51.',
    ],
    maliki: [
      'Berâet-i asliyye ve eşyada ibaha yönüyle geniş biçimde hüccettir; mefkûdda ihtiyat uygulanır.',
      'Mâlikî mezhebi istishâbı özellikle zimmetin borçtan berî olması (berâet-i zimmet) ve ibadetlerde yakînin korunmasında güçlü delil kabul eder; mefkûdun mirasçılığında ise malı dört yıllık araştırma süresince emanette tutar.',
      'Şer’î hükümlerde istikrar ve maslahat, şüpheyle hak kaybını önlemeyi gerektirir.',
      'Aynı zamanda şahitlik ve karîne ile desteklenmeyen yeni mülkiyet iddialarında ihtiyat ilkesi gözetilir.',
      'Karâfî, Şerhu Tenkîhi’l-Fusûl, s. 447; Şâtıbî, el-Muvâfakât, III, 118.',
    ],
    hanbeli: [
      'Hem def’ hem de ispat için geçerli şer’î delildir.',
      'Hanbelî usûlcüleri (İbn Kudâme, İbn Kayyim) istishâbı en geniş biçimde kullanan ekollerdendir: Eşyada aslolan ibaha, akitlerde aslolan sıhhat ve mevcut hukukî statünün tam devamlılığı ilkesini benimserler.',
      'Aklî ve şer’î devamlılık (bekâ), aksi sabit oluncaya kadar hem mevcut hakkı korur hem de o statüye bağlı yeni hakların iktisabına elverişlidir.',
      'Kur’ân’ın "Yeryüzündeki her şeyi sizin için yarattı" (Bakara 2/29) beyanı, haramlığına delil bulunmayan konularda istishâb-ı ibahayı temellendirir.',
      'İbn Kudâme, Ravzatü’n-Nâzır, I, 437–444; İbn Kayyim, İ’lâmü’l-Muvakkiîn, I, 339.',
    ],
    contemporaryNote:
      'Modern hukuktaki "masumiyet karinesi" (berâet-i zimmet asıldır), "hukukî güvenlik" ve gaiplik kararları, doğrudan fıkıh usûlündeki istishâb teorisinin çağdaş hukuk sistemlerindeki karşılıklarıdır.',
    kaideIds: ['kaide-4', 'kaide-5', 'kaide-8'],
  }),

  buildMesele({
    id: 'mursel-hadisin-delil-degeri',
    code: 'FIK-158',
    title: 'Mürsel Hadisin Fıkıhta Delil Olarak Kullanılması',
    arabicTitle: 'حجية الحديث المرسل في استنباط الأحكام',
    domain: 'Usûl & Metodoloji',
    summary:
      'Bir tâbiînin aradaki sahâbîyi zikretmeksizin doğrudan "Resûlullah (s.a.v.) şöyle buyurdu" diyerek aktardığı mürsel rivayetin şer’î hüküm çıkarmada hüccet kabul edilip edilmeyeceği.',
    introProse:
      'Hadis ve fıkıh usûlü arasındaki en verimli kesişim noktalarından biri mürsel hadisin (senedinde sahâbî halkası düşmüş rivayetin) değeridir. İlk üç neslin (sahâbe, tâbiîn ve tebe-i tâbiîn) güvenilirliğine odaklanan erken dönem fakihleri ile isnadın muttasıl olmasını mutlak şart koşan İmâm Şâfiî’nin metodolojisi bu noktada ayrışmış, bu ayrışma abdest, namaz ve muamelattaki onlarca fürû meselesine doğrudan yansımıştır.',
    quote: [
      'Güvenilir (sika) bir kimsenin, râvisini anmadan doğrudan "Resûlullah buyurdu" demesi, onun nezdinde rivayetin sıhhatine duyduğu kesin güvenin en güçlü delilidir.',
      'Cessâs, el-Fusûl fi’l-Usûl, III, 146',
    ],
    texts: [
      [
        'Hadis',
        'Buhârî, Şehâdât, 9; Müslim, Fezâilü’s-sahâbe, 210',
        'İnsanların en hayırlısı benim asrımda yaşayanlardır; sonra onları takip edenler, sonra da onları takip edenlerdir.',
      ],
      [
        'İcmâ / Eser',
        'Müslim, el-Câmiu’s-Sahîh, Mukaddime, I, 30',
        'Mürsel rivayet, bizim ve haber ilmi ehline göre tek başına hüccet değildir.',
      ],
    ],
    hanefi: [
      'İlk üç neslin (sahâbe, tâbiîn, tebe-i tâbiîn) mürseli mutlak olarak hüccettir.',
      'Hanefî mezhebine göre adalet ve zapt sahibi bir tâbiînin veya tebe-i tâbiînin seneddeki râviyi atlayarak doğrudan Hz. Peygamber’den aktardığı mürsel hadis, müsned hadis gibi delildir. Örneğin namazda kahkahanın abdesti bozması mürsel rivayetle sabit görülür.',
      'Sika bir râvinin "Resûlullah dedi" diye kesin ifade kullanması, aldığı kaynağın güvenilirliğine şehadet etmesi demektir; zira bu nesillerde yalan yaygın değildir.',
      'Râvinin ismini zikretmekle sorumluluğu ona devretmek yerine, bizzat nakli üstlenmesi daha yüksek bir güvence sayılmıştır.',
      'Serahsî, Usûl, I, 359–363; Pezdevî, Usûl, III, 4–10.',
    ],
    safii: [
      'Tek başına hüccet değildir; başka bir delil veya karîne ile desteklenirse kabul edilir.',
      'İmâm Şâfiî’ye göre büyük tâbiîlerin (Saîd b. Müseyyeb gibi) mürseli ancak dört destekten biri bulunursa hüccet olur: Başka bir müsned rivayet, başka bir mürsel tarîk, sahâbe kavli veya ulemânın çoğunun fetvası.',
      'Senedde düşürülen şahsın mutlaka sahâbî olduğu kesin değildir; zayıf bir tâbiî de olabilir. Râvinin adaleti bilinmeden rivayete hüküm bina edilemez.',
      'İsnadın kesintisizliği (ittisâl), haber-i vâhidin kabulünde objektif denetim standardıdır.',
      'Şâfiî, er-Risâle, s. 461–466; Nevevî, et-Takrîb, s. 34.',
    ],
    maliki: [
      'Sika râvinin mürseli delildir; Muvatta’da yaygın biçimde kullanılmıştır.',
      'İmâm Mâlik ve Mâlikî cumhuruna göre güvenilir tâbiîlerin mürsel ve belâğ türü rivayetleri hüküm çıkarmada geçerli delildir; özellikle Medine ameliyle uyumlu olduğunda kuvveti daha da artar.',
      'İmâm Mâlik, yalnızca sika olduğunu bildiği hocalardan irsâl yapar; erken nesil âlimlerinin sika olmayan kimseden gizleyerek rivayet etmesi ahlâken beklenmez.',
      'Rivayet metninin Medine pratiği ve fıkıh ilkeleriyle uyumu, seneddeki düşüklüğü telafi eden güçlü bir doğrulama aracıdır.',
      'Bâcî, İhkâmü’l-Fusûl, s. 368; İbn Abdilber, et-Temhîd, I, 2–12.',
    ],
    hanbeli: [
      'Zayıf rivayete ve kıyasa tercih edilir; ancak muttasıl sahih hadis seviyesinde değildir.',
      'İmâm Ahmed b. Hanbel’in meşhur uygulamasına göre bir konuda sahih muttasıl hadis yoksa, mürsel hadis kıyas ve re’ye tercih edilir. İbn Kudâme gibi bazı Hanbelî usûlcüleri ise Şâfiî’ye yaklaşarak mürselin tek başına kesin hüccet olmadığını belirtmiştir.',
      'İmâm Ahmed’in metodu "zayıf hadis (mürsel dahil) kişinin re’yinden evlâdır" prensibine dayanır.',
      'Böylece nassın gölgesinde kalmak, salt aklî kıyasa başvurmaya tercih edilir.',
      'İbn Kudâme, Ravzatü’n-Nâzır, I, 315; İbn Kayyim, İ’lâmü’l-Muvakkiîn, I, 31.',
    ],
    contemporaryNote:
      'Mürsel hadis tartışması, erken dönem İslam hukuk tarihinde rivayet metinlerinin yazıya geçirilme süreçleri ve fıkhî ekollerin (Ehl-i Re’y vs. Ehl-i Hadis) kaynak tenkidi standartlarını kavramak açısından merkezî bir öneme sahiptir.',
    kaideIds: ['kaide-4', 'kaide-72', 'kaide-74'],
  }),

  buildMesele({
    id: 'am-lafzin-delaleti-ve-tahsisi',
    code: 'FIK-159',
    title: 'Âm Lafzın Delâleti (Kat’î mi Zannî mi?) ve Haber-i Vâhid ile Tahsîsi',
    arabicTitle: 'دلالة العام وتخصيصه بخبر الواحد والقياس',
    domain: 'Usûl & Metodoloji',
    summary:
      'Kur’ân ve mütevâtir sünnetteki genel (âm) ifadelerin kapsamına giren bütün fertlere delâletinin kesin mi yoksa zannî mi olduğu ve haber-i vâhid yahut kıyasla daraltılıp daraltılamayacağı.',
    introProse:
      'Fıkıh mezhepleri arasındaki en büyük fürû farklılıklarının (örneğin Besmele’siz kesilen hayvan, namazda Fâtiha, zekât nisabı ve hibe şartları) arkasında çoğu zaman lafız teorisi yatar. Hanefîlerin "âm lafzın delâleti kat’îdir" ilkesi ile cumhurun (Şâfiî, Mâlikî, Hanbelî) "âm lafzın delâleti zannîdir" yaklaşımı, Kur’ân’ın genel hükümleriyle haber-i vâhid arasındaki ilişkiyi iki farklı sistemde kurgular.',
    quote: [
      'Tahsis görmemiş genel bir Kur’ân lafzı bütün fertlerini kesinlik (kat’iyet) üzere kapsar; bu yüzden zannî olan haber-i vâhid ile başlangıçta sınırlandırılamaz.',
      'Serahsî, Usûlü’s-Serahsî, I, 132',
    ],
    texts: [
      [
        'Ayet',
        'En’âm Sûresi, 6/121',
        'Üzerine Allah’ın adı anılmadan kesilen hayvanlardan yemeyiniz.',
      ],
      [
        'Ayet',
        'Müzzemmil Sûresi, 73/20',
        'Kur’ân’dan kolayınıza geleni okuyun.',
      ],
    ],
    hanefi: [
      'Tahsis edilmemiş âm lafzın delâleti kat’îdir; ilk aşamada haber-i vâhid ile tahsis edilemez.',
      'Hanefî usûlüne göre Kur’ân’daki genel bir ifade (âm) hiçbir kat’î delille tahsis edilmemişse bütün fertlerini kesin olarak kapsar. Bu sebeple zannî olan haber-i vâhid veya kıyas, onu başlangıçta tahsis edemez; ancak kat’î bir delille bir kez tahsis edildikten sonra zannîleşir ve diğer haber-i vâhidlerle de tahsis edilebilir.',
      'Kat’î olan bir delil, kendisinden daha zayıf (zannî) bir delil ile daraltılırsa, hüküm gücü bakımından denklik bozulur.',
      'Örneğin Müzzemmil 73/20 ayetindeki "kolayınıza geleni okuyun" emri genel ve kat’î olduğundan, "Fâtiha’sız namaz olmaz" haber-i vâhidi bunu neshedemez/tahsis edemez; ancak vacip hükmünü sabit kılar.',
      'Pezdevî, Usûl, I, 286–295; Serahsî, Usûl, I, 132–144.',
    ],
    safii: [
      'Âm lafzın delâleti zannîdir; sahih haber-i vâhid ve kıyas ile doğrudan tahsis edilebilir.',
      'Şâfiî mezhebine göre Kur’ân’ın genel ifadeleri tahsis ihtimaline her zaman açıktır; bu yüzden sünnetten sahih bir haber-i vâhid geldiğinde Kur’ân’ın âm lafzını beyan ve tahsis eder.',
      'Tahsis, nesh (hükmü kaldırma) değil, beyandır (muradı açıklama). Hz. Peygamber’in temel görevi de Kur’ân’ı beyan etmektir (Nahl 16/44).',
      'Sahâbe uygulamasında pek çok Kur’ân umûmu (örneğin mirasta katilin ve kâfirin dışlanması) haber-i vâhidlerle tahsis edilmiştir.',
      'Şâfiî, er-Risâle, s. 64–73; Gazzâlî, el-Müstasfâ, II, 66–75.',
    ],
    maliki: [
      'Âm lafzın delâleti zannîdir; haber-i vâhid, kıyas ve maslahatla tahsis edilebilir.',
      'Mâlikî usûlü cumhurla paralel olarak Kur’ân’ın genel hükümlerinin sahih haber-i vâhid, sahih kıyas ve Medine ameli ile tahsis edilebileceğini kabul eder.',
      'Şer’î nasslar bir bütün oluşturur; özel (hâs) nass, genel (âm) nassı iptal etmez, bilakis iki nassı birden amel edilebilir hâle getirir.',
      'İki delille birlikte amel etmek (cem’ ve te’lif), birini tamamen dışlamaktan evlâdır.',
      'Bâcî, İhkâmü’l-Fusûl, s. 244–256; Karâfî, Şerhu Tenkîhi’l-Fusûl, s. 208.',
    ],
    hanbeli: [
      'Âm lafız zannîdir; sahih haber-i vâhid ve celî kıyasla tahsisi caizdir.',
      'Hanbelî mezhebi de âm lafzın haber-i vâhid ile tahsis edilebileceğini savunur; nitekim Hz. Peygamber’in "Hala ve teyze üzerine nikâhlanılmaz" hadisi Nisâ 4/24 ayetinin genel ifadesini tahsis etmiştir.',
      'Özel delilin (hâs) genel delile (âm) takdim edilmesi dilin ve hukuk yorumunun tabii gereğidir.',
      'Sahih hadisi "Kur’ân’ın umumuna aykırı" gerekçesiyle reddetmek sünnetin beyan fonksiyonunu zedeler.',
      'İbn Kudâme, Ravzatü’n-Nâzır, II, 610–628.',
    ],
    contemporaryNote:
      'Modern hukuktaki "özel kanun genel kanunu sınırlandırır" (lex specialis derogat legi generali) ilkesi ile anayasa–kanun normlar hiyerarşisi arasındaki gerilim, klasik usûldeki âm–hâs ve kat’î–zannî tartışmasının doğrudan hukuk teorisi karşılığıdır.',
    kaideIds: ['kaide-2', 'kaide-60', 'kaide-64'],
  }),

  buildMesele({
    id: 'mutlak-emrin-fevr-veya-terahi-ifadesi',
    code: 'FIK-160',
    title: 'Mutlak Emrin (Emr-i Mutlak) Fevr mi Terâhî mi İfade Ettiği',
    arabicTitle: 'دلالة الأمر المطلق على الفور أو التراخي',
    domain: 'Usûl & Metodoloji',
    summary:
      'Zaman kaydı taşımayan ilâhî bir emrin derhâl (fevr) yerine getirilmesinin mi yoksa geniş bir zaman dilimine yayılarak (terâhî) eda edilmesinin mi gerekli olduğu.',
    introProse:
      'Kur’ân ve Sünnet’te belirli bir vakitle sınırlandırılmadan gelen emirlerin (örneğin hac, keffâretler, adaklar ve kaçırılan oruçların kazası) ilk imkân anında mı yoksa ömür boyu geniş zaman içinde mi yerine getirilmesi gerektiği, usûl-i fıkhın en pratik dil tartışmalarından biridir. Bu usûlî tercih, özellikle haccın ve keffâretlerin geciktirilmesinin günah olup olmadığı noktasında doğrudan amelî sonuçlar doğurur.',
    quote: [
      'Emir sıygası mücerred olarak fiilin yerine getirilmesini (taleb-i mâhiyet) ister; zaman kaydı ancak haricî bir karîne ile sabit olur.',
      'Gazzâlî, el-Müstasfâ, II, 17',
    ],
    texts: [
      [
        'Ayet',
        'Âl-i İmrân Sûresi, 3/133',
        'Rabbinizin bağışlamasına ve genişliği göklerle yer kadar olan cennete koşuşun.',
      ],
      [
        'Ayet',
        'Bakara Sûresi, 2/184',
        'Sizden kim hasta veya yolcu olursa tutamadığı günler sayısınca başka günlerde tutsun.',
      ],
    ],
    hanefi: [
      'Mezhep içinde iki görüş vardır: Kerhî ve Ebû Yûsuf’a göre terâhî (geniş zaman), İmâm Muhammed ve bazılarına göre fevr.',
      'Hanefî usûlcülerinin çoğunluğu (Serahsî, Pezdevî) mutlak emrin sadece fiilin aslını istediğini, vakte dair ne fevr ne de terâhîye delâlet ettiğini; dolayısıyla delil olmadıkça geniş zamanda yapılabileceğini (ancak ölümden önce eda edilmesi gerektiğini) savunur. Bununla birlikte Ebû Yûsuf ve Hanefî fukahâsının önemli bir kesimi hac gibi ibadetlerde ihtiyaten fevr görüşünü tercih etmiştir.',
      'Dil bakımından "yap" emri zaman zarfı içermez; zamanı daraltmak ilave bir delil gerektirir.',
      'Hac ve kaza oruçlarında geciktirme sırasında ölüm riski bulunduğundan acele etmek (mübâdere) dinî ihtiyat gereğidir.',
      'Serahsî, Usûl, I, 26–32; İbnü’l-Hümâm, et-Tahrîr, I, 326.',
    ],
    safii: [
      'Mutlak emir terâhî (geniş zaman) ifade eder; acele etmek ise müstehaptır.',
      'Şâfiî usûlüne göre zamanla kayıtlanmayan emir yalnızca fiilin gerçekleşmesini talep eder; mükellef ömrü içinde bunu yerine getirdiğinde emre uymuş olur. Bu nedenle Şâfiîlere göre hac ve oruç kazası fevrî değil terâhî üzeredir.',
      'Arap dilinde "su ver" veya "şu işi yap" sözü zaman belirtmediği sürece sadece eylemin kendisini hedefler; nitekim Hz. Peygamber de hac farz olduktan sonra hemen o yıl değil, ertesi yıl haccetmiştir.',
      'Hayırlarda yarışmayı emreden ayetler vücub değil nedb (teşvik) ifade eder.',
      'Şîrâzî, el-Lüma’, s. 24; Âmidî, el-İhkâm, II, 175–180.',
    ],
    maliki: [
      'Meşhur görüşe göre fevr ifade eder; özellikle hacda ve keffâretlerde geciktirmemek gerekir.',
      'Mâlikîlerin çoğunluğu (İbnü’l-Kassâr ve Mâlikî fukahâsının meşhur tercihine göre) mutlak emrin derhâl yerine getirilmesini (fevr) gerekli görür; bazı Mâlikî usûlcüler (Bâcî) ise vakf veya terâhî görüşünü savunmuştur.',
      'Âl-i İmrân 3/133 ve Bakara 2/148 ("hayırlarda yarışın") ayetleri ve Hz. Âdem’e secde etmeyen İblis’in hemen kınanması emrin derhâl yerine getirilmesi gerektiğini gösterir.',
      'Ölüm vakti belirsiz olduğundan geciktirme, farzın tamamen zayi olması tehlikesini taşır.',
      'Karâfî, Şerhu Tenkîhi’l-Fusûl, s. 136; Bâcî, İhkâmü’l-Fusûl, s. 199.',
    ],
    hanbeli: [
      'Mutlak emir fevr (derhâl ifa) ifade eder; özürsüz geciktirmek caiz değildir.',
      'Hanbelî mezhebine göre şer’î bir emir zaman kaydı olmadan geldiğinde ilk imkân anında (fevren) yerine getirilmesi vaciptir. Buna bağlı olarak hac, zekât ve keffâretlerin özürsüz ertelenmesi günah sayılır.',
      'Efendisinin "su getir" emrini geciktiren hizmetçi dil ve örfte itaatsiz sayılır; aynı şekilde emrin geciktirilmesine cevaz vermek, süresiz ertelemeye kapı aralar.',
      'İnsanın eceli meçhul olduğundan geciktirme, sorumluluktan kaçınma riskini barındırır.',
      'İbn Kudâme, Ravzatü’n-Nâzır, II, 535–542.',
    ],
    contemporaryNote:
      'İbadet borçları (kaza oruçları, birikmiş zekât, hac) ile hukukî sözleşmelerdeki "makul süre / derhâl ifa" borçlarının yorumlanmasında bu klasik usûlî ayrım güncelliğini korumaktadır.',
    kaideIds: ['kaide-17', 'kaide-18', 'kaide-60'],
  }),

  buildMesele({
    id: 'nehyin-fesad-ve-butlana-delaleti',
    code: 'FIK-161',
    title: 'Nehyin (Yasağın) Akdin Fesadına mı Butlanına mı Delâlet Ettiği (Fâsid–Bâtıl Ayrımı)',
    arabicTitle: 'اقتضاء النهي للفساد والفرق بين الفاسد والباطل',
    domain: 'Usûl & Metodoloji',
    summary:
      'Şer’an yasaklanmış bir işlemin tamamen yok hükmünde (bâtıl) mi sayılacağı, yoksa yasak vasfa ilişkin olduğunda kısmen hukukî sonuç doğuran fâsid bir akit mi oluşturacağı.',
    introProse:
      'İslam borçlar ve sözleşmeler hukukunun mimarisini en derinden etkileyen usûl tartışmalarından biri, nehyin (yasağın) hukukî sonuçlarıdır. Cumhur (Şâfiî, Mâlikî, Hanbelî) hukukî geçersizliği tek bir kategoride (bâtıl = fâsid) toplarken, Hanefîler yasağın akdin özüne mi yoksa haricî bir vasfına mı yöneldiğini ayırt ederek ikili bir geçersizlik teorisi (bâtıl vs. fâsid) geliştirmiştir.',
    quote: [
      'Aslı meşru olup vasfı itibarıyla yasaklanan akit fâsiddir; yasak vasfı giderildiğinde sahihe dönüşür ve kabz ile mülkiyet ifade eder.',
      'Kâsânî, Bedâyiu’s-Sanâyi’, V, 299',
    ],
    texts: [
      [
        'Hadis',
        'Buhârî, Sulh, 5; Müslim, Akdiye, 18',
        'Kim bizim bu işimizde (dinimizde) ondan olmayan bir şey ortaya çıkarırsa o reddedilmiştir.',
      ],
      [
        'Hadis',
        'Buhârî, Büyû’, 58; Müslim, Büyû’, 11',
        'Resûlullah (s.a.v.) cuma ezanı okunduğunda alışveriş yapmayı ve belirsiz (garar) satışları yasakladı.',
      ],
    ],
    hanefi: [
      'Bâtıl ile fâsid ayrıdır: Rükne/asla yönelen nehiy butlanı, vasfa yönelen nehiy fesadı, mücâvir (haricî) unsura yönelen nehiy ise keraheti gerektirir.',
      'Hanefî mezhebine göre domuz veya leş satışı gibi rükün/konu eksikliği taşıyan işlem "bâtıl" olup hiçbir sonuç doğurmaz. Faiz şartı veya meçhul vade gibi vasfî sakatlık taşıyan işlem "fâsid"dir; fesat sebebi giderilirse sahih olur ve teslimle (kabz) habîs de olsa mülkiyet doğurur. Cuma ezanı vaktindeki satış gibi akdin dışındaki bir yasak ise akdi bozmaz, yalnızca günah (tahrîmen mekruh) doğurur.',
      'Nehiy, yasaklanan fiilin şer’an tasavvur edilebilir ve var olduğunu (meşruiyet-i asl) varsayar; aksi hâlde sırf yok olan bir şey yasaklanmaz.',
      'Bu ince ayrım, ticaret hayatında tarafların haklarının tamamen zayi olmasını önler ve akdin ıslahına (kurtarılmasına) imkân tanır.',
      'Serahsî, Usûl, I, 80–95; Pezdevî, Usûl, I, 241–260.',
    ],
    safii: [
      'Fâsid ile bâtıl eş anlamlıdır; akdin kendisine veya lâzım vasfına yönelen nehiy mutlak butlan doğurur.',
      'Şâfiî mezhebine göre ibadetlerde de muamelatta da fâsid ve bâtıl aynı şeydir (yalnızca hac ve kitâbet gibi birkaç istisna hariç). Yasak akdin zatına veya ayrılmaz vasfına yönelmişse akit geçersizdir; ancak cuma vaktinde satış gibi akdin dışındaki bir sebebe (emr-i hâricî) yönelmişse akit sahih fakat günahkâr olur.',
      '"Dinimizde olmayan amel reddedilmiştir" hadisi, yasaklanan işlemin hukuken geçersiz (merdûd) olduğunu açıkça ifade eder.',
      'Şâri’in yasakladığı bir işleme mülkiyet gibi şer’î sonuçlar bağlamak, yasağın maksadıyla çelişir.',
      'Gazzâlî, el-Müstasfâ, II, 26–32; Şîrâzî, el-Lüma’, s. 29.',
    ],
    maliki: [
      'Prensipte bâtıl ve fâsid birdir; ancak muamelatta bazı sakat akitlerde kabz sonrası kısmi sonuçlar (havâle-i kıymet) tanınır.',
      'Mâlikî mezhebi teoride fâsid ile bâtılı bir görse de uygulamada Hanefîlere yaklaşan pragmatik çözümler geliştirir: Fâsid satışta mal alıcının elinde telef olur veya değişirse, akdin tamamen iptali yerine misli/kıymeti ödenerek mülkiyet tazmini işletilir.',
      'Yasaklanan akit geçersizdir; fakat fiilen el değiştirmiş mallarda tarafların mağdur olmaması için maslahat ve adalet dengesi gözetilir.',
      'Cuma ezanı vaktindeki satış ise Mâlikîlerin meşhur görüşüne göre (Hanefî ve Şâfiî’den farklı olarak) feshedilir.',
      'Karâfî, el-Furûk, II, 82; İbn Rüşd, Bidâyetü’l-Müctehid, II, 178.',
    ],
    hanbeli: [
      'Fâsid ile bâtıl eş anlamlıdır; nehiy hem zatî hem de haricî sebebe yönelse dahi (cuma satışı dahil) akdi bâtıl kılar.',
      'Hanbelî mezhebine göre nehiy mutlak olarak fesad ve butlan doğurur. İster ribâlı satış gibi akdin vasfına, ister cuma ezanı vaktindeki satış veya gasp edilmiş yerde namaz kılmak gibi eşzamanlı yasağa ilişkin olsun, yasaklanan işlem geçersizdir.',
      'İtaat ile isyan aynı fiilde birleşemez; şer’an yasaklanan bir fiilin sahih ve geçerli sayılması tenakuzdur.',
      'Bu yaklaşım, nassların yasaklayıcı hükmünü hiçbir taviz vermeden tam koruma altına alır.',
      'İbn Kudâme, Ravzatü’n-Nâzır, II, 560–572.',
    ],
    contemporaryNote:
      'Modern borçlar hukukundaki "kesin hükümsüzlük (butlan)" ile "iptal edilebilirlik / kısmi butlan" ayrımı, Hanefî usûlündeki bâtıl–fâsid teorisiyle dikkate değer bir kavramsal paralellik taşır.',
    kaideIds: ['kaide-3', 'kaide-19', 'kaide-30'],
  }),

  buildMesele({
    id: 'nesh-kuran-ve-sunnet-iliskisi',
    code: 'FIK-162',
    title: 'Neshin Kur’ân ile Mütevâtir/Âhâd Sünnet Arasında Cereyan Etmesi',
    arabicTitle: 'نسخ القرآن بالسنة المتواترة والآحاد عند الأصوليين',
    domain: 'Usûl & Metodoloji',
    summary:
      'Kur’ân’ın bir hükmünün Sünnet ile, Sünnet’in bir hükmünün de Kur’ân ile neshedilip neshedilemeyeceği konusunda İmâm Şâfiî ile diğer üç mezhep arasındaki köklü metodoloji ayrılığı.',
    introProse:
      'Vahyin yirmi üç yıllık tedrîcî iniş sürecinde bazı şer’î hükümlerin daha sonra gelen bir vahiy ile kaldırılması (nesh) dört mezhepçe kabul edilen bir hakikattir. Asıl usûlî ihtilaf, nâsih ile mensûh arasındaki kaynak hiyerarşisindedir: Mütevâtir veya meşhur Sünnet bir Kur’ân ayetini neshedebilir mi, yahut Kur’ân doğrudan bir Sünneti neshedebilir mi? Bu tartışma, Kur’ân ile Sünnet’in vahiy otoritesi bakımından nasıl konumlandırıldığını gösterir.',
    quote: [
      'Kur’ân’ı ancak yine Kur’ân nesheder; Sünnet Kur’ân’ın açıklayıcısıdır, onun hükmünü kaldırıcısı değildir.',
      'İmâm Şâfiî, er-Risâle, s. 106',
    ],
    texts: [
      [
        'Ayet',
        'Bakara Sûresi, 2/106',
        'Biz bir ayeti nesheder veya unutturursak, mutlaka ondan daha hayırlısını veya bir benzerini getiririz.',
      ],
      [
        'Hadis',
        'Ebû Dâvûd, Vesâyâ, 6; Tirmizî, Vesâyâ, 5',
        'Şüphesiz Allah her hak sahibine hakkını vermiştir; artık mirasçıya vasiyet yoktur.',
      ],
    ],
    hanefi: [
      'Kur’ân mütevâtir ve meşhur Sünnetle neshedilebilir; haber-i vâhid ile neshedilemez.',
      'Hanefî usûlüne göre hem Kur’ân hem de Sünnet ilâhî vahye dayanır (biri metlüv, diğeri gayr-i metlüv vahiydir). Bu yüzden mütevâtir veya meşhur Sünnet Kur’ân’ı neshedebilir (örneğin "Mirasçıya vasiyet yoktur" hadisinin Bakara 2/180’i neshi gibi); fakat zannî olan haber-i vâhid kat’î Kur’ân’ı neshedemez.',
      'Nâsih ile mensûhun güç bakımından denk olması yeterlidir; mütevâtir ve meşhur Sünnet de sübût açısından güçlü olduğundan bu şartı sağlar.',
      'Kur’ân’ın Sünnet’i neshetmesi (örneğin Kudüs kıblesinin Kâbe’ye çevrilmesi) ise evleviyetle caizdir.',
      'Serahsî, Usûl, II, 67–78; Pezdevî, Usûl, III, 198–206.',
    ],
    safii: [
      'Kur’ân yalnızca Kur’ân ile, Sünnet de yalnızca Sünnet ile neshedilir.',
      'İmâm Şâfiî’ye göre Kur’ân’ın bir hükmü Sünnet ile (mütevâtir olsa dahi) neshedilemez; aynı şekilde Sünnet’in bir hükmü de doğrudan Kur’ân ile değil, ancak ona eşlik eden yeni bir Sünnetle neshedilir.',
      'Bakara 2/106 ayetindeki "ondan daha hayırlısını veya benzerini getiririz" ifadesi, Kur’ân’ın benzerinin ancak yine Kur’ân olabileceğini gösterir. Sünnetin görevi Kur’ân’ı neshetmek değil beyan etmektir.',
      'Örneğin "Mirasçıya vasiyet yoktur" hadisi, Bakara 2/180’i tek başına neshetmemiş, miras ayetlerinin (Nisâ 4/11–12) onu neshettiğini beyan etmiştir.',
      'Şâfiî, er-Risâle, s. 106–113; Şîrâzî, el-Lüma’, s. 58.',
    ],
    maliki: [
      'Mütevâtir Sünnet Kur’ân’ı, Kur’ân da Sünnet’i neshedebilir; haber-i vâhid ise Kur’ân’ı neshedemez.',
      'Mâlikî cumhuruna göre aklen ve şer’an mütevâtir Sünnetin Kur’ân’ı neshetmesi caizdir; çünkü her ikisinin de gerçek kaynağı Allah’ın vahyidir (Necm 53/3–4).',
      'Kur’ân’ın Sünnet’i neshettiği sabit örnekler vardır (Kudüs’e yönelme, Ramazan gecelerinde eşlere yaklaşma yasağının Bakara 2/187 ile kaldırılması gibi).',
      'Bakara 2/106’daki "daha hayırlı" ifadesi lafzın üstünlüğüne değil, hükmün mükellefler için daha faydalı olmasına işaret eder.',
      'Bâcî, İhkâmü’l-Fusûl, s. 412–418; Karâfî, Şerhu Tenkîhi’l-Fusûl, s. 312.',
    ],
    hanbeli: [
      'Kur’ân Sünnet’i neshedebilir; Sünnetin Kur’ân’ı neshi konusunda iki rivayet vardır.',
      'İmâm Ahmed’den gelen bir rivayet İmâm Şâfiî gibi Sünnetin Kur’ân’ı neshedemeyeceği yönündedir; İbn Kudâme ve pek çok Hanbelî usûlcüsü ise aklen caiz olduğunu, fiilen ise mütevâtir Sünnetle vukuunun tartışmalı olduğunu kaydeder. Haber-i vâhid ile Kur’ân neshi ise ittifakla reddedilir.',
      'Vahiy birliği ilkesi gereği şer’î hükümlerde asıl nâsih Allah Teâlâ’dır; Peygamber yalnızca tebliğ edicidir.',
      'Bununla birlikte fiilî örneklerin çoğunda Kur’ân ayetini nesheden yine başka bir Kur’ân ayetidir; Sünnet bunu teyit eder.',
      'İbn Kudâme, Ravzatü’n-Nâzır, I, 240–248.',
    ],
    contemporaryNote:
      'Çağdaş Kur’ân ve Sünnet çalışmalarında nesh kapsamının erken dönemdeki kadar geniş olmadığı, pek çok örneğin aslında "tahsis" veya "tedrîcî teşri" kapsamında anlaşılması gerektiği (Şah Veliyyullah ed-Dihlevî’nin 5 ayete indirmesi gibi) ağırlık kazanmaktadır.',
    kaideIds: ['kaide-2', 'kaide-60', 'kaide-61'],
  }),

  buildMesele({
    id: 'muctehidin-ictihadinda-isabeti',
    code: 'FIK-163',
    title: 'Müçtehidin İçtihadında İsabeti (Musavvibe vs. Muhattie Tartışması)',
    arabicTitle: 'تصويب المجتهد وتخطئته في المسائل الظنية',
    domain: 'Usûl & Metodoloji',
    summary:
      'Hakkında kesin nass bulunmayan zannî fıkıh meselelerinde Allah katında tek bir doğru hüküm mü vardır (Muhattie), yoksa samimiyetle içtihat eden her müçtehit isabet mi etmiştir (Musavvibe)?',
    introProse:
      'İslam hukuk felsefesindeki çoğulculuğun ve mezhepler arası hoşgörünün teorik temeli "tasvîb ve tahtie" (isabet ettirme ve hata nispet etme) meselesidir. Bir konuda farklı hükümlere ulaşan dört müçtehitten yalnızca biri mi hakka isabet etmiştir, yoksa her birinin içtihadı kendi mükellefleri açısından Allah’ın muradı mıdır? Bu derin epistemolojik soru, fıkhî ihtilaf ahlâkını şekillendirir.',
    quote: [
      'Bizim görüşümüz hata ihtimali taşıyan doğrudur; muhalifimizin görüşü ise doğru olma ihtimali taşıyan hatadır.',
      'İmâm Şâfiî’ye nispet edilen meşhur fıkıh düsturu',
    ],
    texts: [
      [
        'Hadis',
        'Buhârî, İ’tisâm, 21; Müslim, Akdiye, 15',
        'Hâkim içtihat eder de isabet ederse ona iki ecir vardır; içtihat eder de hata ederse ona bir ecir vardır.',
      ],
      [
        'Ayet',
        'Enbiyâ Sûresi, 21/79',
        'Biz o (hükmü) Süleyman’a kavrattık; bununla birlikte her birine hüküm (hikmet) ve ilim verdik.',
      ],
    ],
    hanefi: [
      'Muhattie esastır: Allah katında hak birdir; ancak hata eden müçtehit günahkâr değil, tek ecirle mükâfatlandırılır.',
      'Hanefî usûlcülerinin cumhuruna göre (Pezdevî, Serahsî, Cessâs) zannî meselelerde Allah katında belirli tek bir doğru (hak) vardır. Müçtehit ona ulaşmakla değil, bütün gücüyle aramakla mükelleftir; bu yüzden hata etse de isabet etmiş gibi mâzur ve me’cûrdur ("başlangıçta isabet, sonuçta hata").',
      'Buhârî ve Müslim’deki hadis, müçtehidi açıkça "isabet eden" ve "hata eden" şeklinde ikiye ayırmıştır; herkes isabet etmiş olsaydı "hata" kavramının anlamı kalmazdı.',
      'Aynı fiilin aynı anda hem helâl hem haram olması (iki zıddın içtimaı) aklen çelişkilidir; hak tek olmakla birlikte zannî delillerin doğası gereği gizlidir.',
      'Serahsî, Usûl, II, 134–138; Pezdevî, Usûl, IV, 25–34.',
    ],
    safii: [
      'İmâm Şâfiî ve cumhur Muhattie görüşündedir; Gazzâlî ve Bakıllânî ise Musavvibe’yi benimsemiştir.',
      'İmâm Şâfiî’nin yerleşik görüşüne göre her meselede Allah katında tek bir doğru vardır; isabet eden iki, hata eden bir sevap alır. Buna karşılık Gazzâlî gibi Eş’arî-Şâfiî usûlcüleri "zannî meselelerde belirli tek bir hüküm yoktur, hüküm müçtehidin zannına tabidir" diyerek Musavvibe görüşünü savunmuştur.',
      'Muhattie tarafı Enbiyâ 21/79 ("Süleyman’a kavrattık") ayetine ve iki ecir hadisine dayanır.',
      'Gazzâlî ise isabetin müçtehidin delili araştırma vazifesini eksiksiz yerine getirmesi anlamına geldiğini vurgular.',
      'Gazzâlî, el-Müstasfâ, II, 363–374; Âmidî, el-İhkâm, IV, 183–195.',
    ],
    maliki: [
      'İmâm Mâlik ve çoğunluk Muhattie’dir; ancak bazı Mâlikî kelâmcılar (İbnü’l-Bâkıllânî) Musavvibe’yi tercih etmiştir.',
      'Mâlikî fukahâsının ağırlıklı görüşü, Allah katında tek bir hakikatin bulunduğu ve müçtehidin ona ulaşmaya çalıştığı yönündedir; bununla birlikte içtihadî meselelerde hiçbir müçtehidin diğerini inkâr edemeyeceği ("İçtihadî meselelerde inkâr yoktur") ilkesi kesinlikle korunur.',
      'İmâm Mâlik’in Halife Mansûr’un Muvatta’yı tek resmî kanun yapma teklifini reddetmesi, hak tek olsa da beşerî içtihadın çoğulcu doğasını kabul ettiğini gösterir.',
      'Hata eden müçtehidin mâzur sayılması, fıkıhta ilmî özgürlüğün teminatıdır.',
      'Bâcî, İhkâmü’l-Fusûl, s. 709; Karâfî, el-Furûk, II, 103.',
    ],
    hanbeli: [
      'Allah katında doğru tektir (Muhattie); müçtehit gücü ölçüsünde araştırdığında sorumluluktan kurtulur.',
      'Hanbelî mezhebine göre ister usûlde ister fürûda olsun hak tektir ve müçtehitler bu hakikati deliller aracılığıyla bulmaya çalışırlar. Doğruyu bulan iki ecir, bulamayan bir ecir alır; ancak hata etti diye kınanmaz.',
      'Hz. Peygamber’in "Kıbleyi araştırıp yanılanın namazı geçerlidir" örneğinde olduğu gibi, Kâbe tek bir yöndedir fakat samimi gayret kişiyi sorumluluktan kurtarır.',
      'Bu anlayış hem hakikatin nesnelliğini korur hem de müçtehitler arasında nezaket ve meşru ihtilaf zeminini sağlar.',
      'İbn Kudâme, Ravzatü’n-Nâzır, II, 976–984; İbn Teymiyye, Mecmûu’l-Fetâvâ, XIX, 207.',
    ],
    contemporaryNote:
      'Bu klasik tartışma, günümüzde dinî çoğulculuk, mezhepler arası nezaket (edebü’l-ihtilâf) ve farklı fetva kurullarının aynı konuda farklı kararlar alabilmesinin meşruiyet zemini olarak temel referans kabul edilmektedir.',
    kaideIds: ['kaide-2', 'kaide-16', 'kaide-60'],
  }),

  buildMesele({
    id: 'ictihadin-bolunebilirligi-tecezzi',
    code: 'FIK-164',
    title: 'İçtihadın Bölünebilirliği (Tecezzi-i İçtihad) ve Çağdaş Kolektif İçtihad',
    arabicTitle: 'تجزؤ الاجتهاد والاجتهاد الجماعي المعاصر',
    domain: 'Usûl & Metodoloji',
    summary:
      'Bir âlimin fıkhın tüm alanlarında mutlak müçtehit olmadan yalnızca uzmanlaştığı belirli bir dalda (örneğin miras, tıp veya finans fıkhı) içtihat edip edemeyeceği.',
    introProse:
      'Klasik fıkıh usûlünde mutlak müçtehit olmak için Arap dili, Kur’ân ve Sünnet ilimleri, icmâ mevzileri ve kıyas melekesi gibi ağır şartlar aranır. Ancak bilgi dallarının son derece derinleştiği ve teknik uzmanlıkların arttığı çağlarda, bir fakihin tüm fıkıh bablarında değil de yalnızca ihtisaslaştığı tek bir alanda (tecezzi-i içtihad) içtihat ehliyetine sahip olup olamayacağı sorusu, çağdaş kolektif içtihat kurumlarının (fıkıh akademilerinin) hukukî temelini oluşturmaktadır.',
    quote: [
      'Bir kimsenin miras (ferâiz) hukukunda tam içtihat melekesine ulaşıp diğer bablarda uzmanlaşmamış olması mümkündür; nitekim pek çok sahâbî belirli alanlarda öne çıkmıştır.',
      'Gazzâlî, el-Müstasfâ, II, 353',
    ],
    texts: [
      [
        'Ayet',
        'Nahl Sûresi, 16/43',
        'Eğer bilmiyorsanız zikir (ilim) ehline sorun.',
      ],
      [
        'İcmâ / Eser',
        'İbn Abdilber, Câmiu Beyâni’l-İlm, II, 829',
        'İmâm Mâlik’e kırk mesele sorulduğunda otuz altısına "bilmiyorum" (lâ edrî) diye cevap vermiştir.',
      ],
    ],
    hanefi: [
      'Müteahhirûn Hanefîlerin çoğu (İbnü’l-Hümâm, İbn Emîr el-Hâc) tecezziyi caiz görür; bazıları tüm alanlarda meleke arar.',
      'Klasik Hanefî tabakat sistemindeki "mesâilde müçtehit" ve "mezhepte müçtehit" dereceleri fiilen kısmi içtihadın kabulüdür. İbnü’l-Hümâm, bir âlimin belirli bir konunun bütün delil ve illetlerini kuşatması hâlinde o meselede içtihat edebileceğini açıkça savunur.',
      'Her meselenin delilleri kendi bağlamında tespit edilebilir; bir alanda uzmanlaşmak için tüm hukuk dallarını ezbere bilmek zorunlu değildir.',
      'Ancak usûl-i fıkıh melekesi ve şeriatın genel maksatlarına (külli kaidelere) vukûfiyet asgarî şart olarak korunmalıdır.',
      'İbnü’l-Hümâm, et-Tahrîr, III, 294; İbn Âbidîn, Şerhu Ukûdi Resmi’l-Müftî, s. 24.',
    ],
    safii: [
      'Cumhur Şâfiîlere (Gazzâlî, Nevevî, Râzî, Âmidî) göre içtihadın bölünmesi caiz ve vâkidir.',
      'Şâfiî usûlcülerinin büyük çoğunluğuna göre bir kimse yalnızca miras, zekât veya ticaret hukuku gibi bir bapta gerekli tüm nasslara, icmâ noktalarına ve kıyas kurallarına hâkimse o alanda içtihat edebilir.',
      'Sahâbe ve mezhep imamları dahi bazı meselelerde "bilmiyorum" diyerek tevakkuf etmişlerdir; eğer tüm meseleleri bilmek şart olsaydı hiçbir imam müçtehit sayılmazdı.',
      'İçtihat, mesele bazında delillerden hüküm çıkarma melekesidir; bu meleke bir alanda tam olarak teşekkül edebilir.',
      'Gazzâlî, el-Müstasfâ, II, 353; Zerkêşî, el-Bahru’l-Muhît, VI, 206.',
    ],
    maliki: [
      'Çoğunluk (Karâfî, Şâtıbî’nin şartlı kabulü) belirli bir bapta uzmanlık içi içtihadı mümkün görür.',
      'Mâlikî usûlünde Karâfî ve İbnü’l-Hâcib içtihadın bölünebileceğini kabul eder. Şâtıbî ise bir konunun diğer fıkıh konularıyla irtibatına dikkat çekerek, şeriatın genel maksatlarına (makâsıd) hâkimiyet şartıyla uzmanlık alanına münhasır içtihadı meşru görür.',
      'Şer’î hükümler birbiriyle irtibatlı bir sistem oluşturur; bu nedenle kısmi müçtehidin makâsıd ve genel kaideler çerçevesini gözetmesi elzemdir.',
      'Uzmanlık alanı dışındaki konularda ise diğer fakihlere müracaat (şûrâ) esastır.',
      'Şâtıbî, el-Muvâfakât, IV, 114–117; Karâfî, Şerhu Tenkîhi’l-Fusûl, s. 438.',
    ],
    hanbeli: [
      'İbn Kudâme, İbn Teymiyye ve İbn Kayyim’e göre içtihadın bölünmesi (tecezzi) kesinlikle caizdir.',
      'Hanbelî mezhebi tecezzi-i içtihadı en güçlü biçimde savunan ekoldür. İbn Kayyim, her müçtehidin her meselede aynı seviyede olmasının gerekmediğini, belirli bir alanda delilleri kuşatan kimsenin o konuda tam içtihat yetkisine sahip olduğunu ifade eder.',
      'İlim ve meleke bölünebilen bir vasıftır; tıpkı bir tabibin yalnız göz hastalıklarında uzmanlaşması gibi bir fakih de belirli bir fıkıh dalında derinleşebilir.',
      'Bu ilke, içtihat kapısının her çağda canlı ve işlevsel kalmasını sağlar.',
      'İbn Kudâme, Ravzatü’n-Nâzır, II, 962; İbn Kayyim, İ’lâmü’l-Muvakkiîn, IV, 216.',
    ],
    contemporaryNote:
      'İslam İşbirliği Teşkilatı İslam Fıkıh Akademisi (Cidde), Din İşleri Yüksek Kurulu ve AAOIFI gibi çağdaş kurumlar, fakihlerle tıp, finans, genetik ve bilişim uzmanlarını bir araya getirerek "kolektif içtihat" (el-ictihâdü’l-cemâî) modelini doğrudan tecezzi-i içtihat ilkesi üzerine kurmaktadır.',
    kaideIds: ['kaide-17', 'kaide-39', 'kaide-58'],
  }),

  buildMesele({
    id: 'kiyasta-illetin-tespiti-ve-talil',
    code: 'FIK-165',
    title: 'Kıyasta İlletin Tespiti, Ta’lîl-i Ahkâm ve İlletin Değişmesi',
    arabicTitle: 'مسالك العلة وتعليل الأحكام ودوران الحكم مع علته',
    domain: 'Usûl & Metodoloji',
    summary:
      'Şer’î hükümlerin akılla kavranabilir bir illete dayanıp dayanmadığı (ta’lîl), illetin hikmetten farkı ve "hüküm illetiyle birlikte var olur ve yok olur" kaidesinin sınırları.',
    introProse:
      'Kıyasın kalbi olan illet (hükmün konuluş gerekçesi olan açık ve istikrarlı vasıf), nasslarda açıkça geçmeyen yeni meselelere hüküm üretmenin anahtarıdır. Dört mezhep de muamelat hükümlerinin illete bağlanabileceğini (ta’lîl) kabul etmekle birlikte, illetin tespit yolları (mesâlikü’l-ille), ibadet ve hadlerde kıyasın sınırı ile illet yerine hikmetin esas alınıp alınamayacağı konusunda önemli nüanslar barındırır.',
    quote: [
      'Hüküm, kendi illetiyle birlikte döner; illet bulunduğunda hüküm de bulunur, illet ortadan kalktığında hüküm de kalkar.',
      'Klasik Usûl-i Fıkıh Kaidesi (el-Hükmü yedûru mea’l-illeti vücûden ve ademen)',
    ],
    texts: [
      [
        'Ayet',
        'Haşr Sûresi, 59/2',
        'Ey akıl ve basiret sahipleri, ibret alın (kıyas ve muhakeme yapın)!',
      ],
      [
        'Hadis',
        'Ebû Dâvûd, Akdiye, 11; Tirmizî, Ahkâm, 3',
        'Muâz b. Cebel Yemen’e giderken "Kitap ve Sünnette bulamazsan ne ile hükmedersin?" sorusuna "Kendi re’yimle içtihat ederim" cevabını verdi; Resûlullah bunu tasvip etti.',
      ],
    ],
    hanefi: [
      'Muamelatta geniş ta’lîl ve istihsan dengesi kurulur; hadler, keffâretler ve mukadderâtta kıyas işlemez.',
      'Hanefî usûlüne göre illetin mutlaka açık (zâhir), istikrarlı (münzabit) ve başkasına geçebilir (müteaddî) olması gerekir. Kıyasta illetin varlığı bazen adalet ve maslahatı zedelerse "istihsan" (gizli kıyas veya maslahat gereği istisna) devreye girer. Had cezaları ve keffâretler ise şüpheyle düştüğü için kıyasla genişletilemez.',
      'Mücerred hikmet (örneğin yolculuktaki meşakkat) kişiden kişiye değiştiği için hüküm hikmete değil, münzabit illete (sefer vasfına) bağlanır.',
      'İstihsan mekanizması, katı kıyasçılığın doğurabileceği toplumsal zorlukları önleyen bir denge sibobudur.',
      'Serahsî, Usûl, II, 144–208; Debûsî, Takvîmü’l-Edille, s. 285.',
    ],
    safii: [
      'Kıyas, ibadetlerin aslı hariç hadler ve keffâretler dahil geniş bir sahada işletilir; illetin nass veya münasebetle tespiti esastır.',
      'Şâfiî mezhebi kıyasın sınırlarını objektif illet teorisi (sebr ve taksîm, münasebet, deveran) üzerine kurar; istihsanı ise keyfîlik riski taşıdığı gerekçesiyle müstakil delil saymaz. Kefen soyucunun (nebbâş) hırsızlık haddine kıyaslanması gibi cezai sahalarda da kıyas kabul edilir.',
      'Kıyas, şer’î nassın manasını benzerine taşımaktır; şer’î bir nassın illeti sabit olduğunda sahası daraltılmamalıdır.',
      'Gazzâlî, illetin makâsıd-ı hamse (din, can, akıl, nesil, malın korunması) ile uyumlu "münasip vasıf" olmasını kıyasın en sağlam temeli sayar.',
      'Şâfiî, er-Risâle, s. 477–505; Gazzâlî, Şifâü’l-Galîl, s. 142–180.',
    ],
    maliki: [
      'Ta’lîl-i ahkâm maslahat-ı mürsele ve makâsıd ekseninde en geniş biçimde uygulanır.',
      'Mâlikî mezhebi, kıyasın illetini yalnızca dar lafzî benzerlikle değil, Şâri’in gözettiği genel maslahat ve hikmet (makâsıdü’ş-şerîa) çerçevesinde değerlendirir. Belli bir nassa bağlanamayan fakat dinin genel gayelerine uygun maslahatlar "mesâlih-i mürsele" olarak kabul edilir.',
      'Şâtıbî’nin ispatladığı üzere bütün şer’î hükümler kulların dünya ve ahiret maslahatlarını gerçekleştirmek için konulmuştur.',
      'Bu yüzden illetin yanında hikmetin ve fiilin doğuracağı sonuçların (meâlâtü’l-ef’âl) hesaba katılması zorunludur.',
      'Şâtıbî, el-Muvâfakât, II, 6–25; Karâfî, Şerhu Tenkîhi’l-Fusûl, s. 384–405.',
    ],
    hanbeli: [
      'Kıyas sahih delildir; ancak nasslara ve sahâbe fetvalarına tam sadakat şartıyla ikincil sırada kullanılır.',
      'Hanbelî usûlünde kıyas meşru bir kaynak olmakla birlikte İbn Kayyim’in vurguladığı üzere şeriatta "kıyasa aykırı" hiçbir nass yoktur; hakiki kıyas her zaman şeriatın adalet ölçüsüyle örtüşür. Fâsid kıyas ise nassın ruhuna aykırı benzetmedir.',
      'Şeriat benzerleri eşit, farklıları ayrı hükme bağlar; bu sebeple sahih illet tespiti adaletin kendisidir.',
      'Hadler ve keffâretlerde illet açıkça biliniyorsa kıyas yapılabilir; ancak taabbüdî ibadetlerde yalnızca nassla yetinilir.',
      'İbn Kudâme, Ravzatü’n-Nâzır, II, 760–810; İbn Kayyim, İ’lâmü’l-Muvakkiîn, I, 132–150.',
    ],
    contemporaryNote:
      'Finansal türevlerin ribâ illetine kıyası, yeni uyuşturucu maddelerin hamr (sarhoşluk) illetine kıyası ve dijital sahteciliğin tazir/dolandırıcılık hükümlerine kıyası, çağdaş fıkhın en yoğun kullandığı ta’lîl uygulamalarıdır.',
    kaideIds: ['kaide-2', 'kaide-17', 'kaide-21'],
  }),

  buildMesele({
    id: 'seri-hukumler-farz-vacip-ayrimi',
    code: 'FIK-166',
    title: 'Şer’î Hükümlerin Taksimi: Farz–Vacip Ayrımı (Hanefîler vs. Cumhur)',
    arabicTitle: 'الفرق بين الفرض والواجب عند الحنفية والجمهور',
    domain: 'Usûl & Metodoloji',
    summary:
      'Kesin (kat’î) delille sabit olan yükümlülük (farz) ile zannî delille sabit olan yükümlülüğün (vacip) ayrı kategoriler olarak tasnif edilmesinin itikadî ve fıkhî sonuçları.',
    introProse:
      'Teklîfî hükümlerin tasnifinde cumhur (Şâfiî, Mâlikî, Hanbelî) beşli bir şema (farz/vacip, mendup, mubah, mekruh, haram) benimserken, Hanefî usûlcüleri delilin bilgi değerini (kat’î–zannî) esas alarak yedi kademeli bir sınıflandırma geliştirmiştir: Farz, vacip, sünnet, müstehap, mubah, tenzîhen mekruh, tahrîmen mekruh ve haram. Bu ayrım yalnızca terminolojik bir fark değil; vitir namazı, namazda Fâtiha okumak ve kurban kesmek gibi meselelerde inkârın hükmünü ve ibadetin geçerliliğini doğrudan etkileyen derin bir usûl sistemidir.',
    quote: [
      'Farz hem ilim (kesin itikad) hem de amel gerektirir; vacip ise zannî delille sabit olduğundan yalnızca amel gerektirir, inkâr eden tekfir edilmez.',
      'Pezdevî, Kenzü’l-Vüsûl, II, 305',
    ],
    texts: [
      [
        'Ayet',
        'Bakara Sûresi, 2/43',
        'Namazı dosdoğru kılın, zekâtı verin.',
      ],
      [
        'Hadis',
        'Ebû Dâvûd, Vitr, 2; Tirmizî, Vitr, 2',
        'Şüphesiz Allah size bir namaz daha ziyade etmiştir ki o da vitir namazıdır.',
      ],
    ],
    hanefi: [
      'Farz ve vacip ayrı iki hükümdür: Farz kat’î delille, vacip zannî delille sabit olan bağlayıcı taleptir.',
      'Hanefî mezhebine göre Kur’ân’ın sarih ayeti, mütevâtir sünnet veya icmâ ile kesin olarak emredilen fiil "farz"dır; terki ibadeti bâtıl kılar, inkârı küfürdür. Haber-i vâhid veya te’vile açık nassla kesin biçimde emredilen fiil ise "vacip"tir (vitir, fıtır sadakası, namazda Fâtiha gibi); terki günah olup namazda sehiv secdesi gerektirir ama ibadeti bozmaz ve inkârı küfür sayılmaz.',
      'Bilgi değeri farklı olan iki delilin (kat’î ve zannî) hem itikadî hem de amelî sonuçlarını aynı kefeye koymak ilmî dakikliğe aykırıdır.',
      'Aynı ayrım yasaklar için de işletilir: Kat’î delille yasaklanan "haram", zannî delille yasaklanan ise "tahrîmen mekruh"tur.',
      'Serahsî, Usûl, I, 110–115; İbn Nüceym, Fethu’l-Gaffâr, II, 45.',
    ],
    safii: [
      'Farz ile vacip eş anlamlıdır; kesin talep ifade eden her hüküm aynı kategoridedir (hac hariç).',
      'Şâfiî mezhebine göre ister kat’î ister zannî delille sabit olsun, Şâri’in kesin biçimde (câzim olarak) yapmasını istediği her fiil hem farz hem vaciptir. Yalnızca hac ibadetinde rükün (farz) ile dem (kurban) ile telafi edilebilen yükümlülük (vacip) arasında ıstılahî bir ayrım yapılır.',
      'Teklîfî hüküm, talebin kesinliğine göre belirlenir; delilin sübût derecesi (mütevâtir veya haber-i vâhid) hükmün bağlayıcılık vasfını değiştirmez.',
      'İnkârın küfür sayılması ise zaten "zarûrât-ı dîniyye" (dinden olduğu kesin bilinenler) ölçütüne göre ayrıca tespit edilir.',
      'Gazzâlî, el-Müstasfâ, I, 66; Nevevî, el-Mecmû’, I, 12.',
    ],
    maliki: [
      'Farz ve vacip aynı hükümdür; ancak hac menâsikinde rükün ve vacip ayrımı uygulanır.',
      'Mâlikî usûlü de cumhurla birlikte farz ve vacibi tek bir kategori (vücub) sayar. İbadetlerde terk edilmesi hâlinde ibadeti geçersiz kılan esaslara "farz/rükün", daha hafif müeyyideli yükümlülüklere ise (özellikle hacda) "vacip" adı verilir.',
      'Şer’î hükümlerde beşli tasnif (vücub, nedb, ibaha, kerahet, tahrim) dil ve şeriat mantığı açısından daha yalın ve tutarlıdır.',
      'Haber-i vâhid ile sabit olan kesin bir emrin bağlayıcılığı, Kur’ân ile sabit olan emrin amelî bağlayıcılığından aşağı değildir.',
      'Karâfî, Şerhu Tenkîhi’l-Fusûl, s. 72; Şâtıbî, el-Muvâfakât, I, 110.',
    ],
    hanbeli: [
      'Meşhur görüşe göre farz ve vacip eş anlamlıdır; İmâm Ahmed’den gelen bir rivayette Hanefîlere yakın bir ayrım zikredilir.',
      'Hanbelî mezhebinin ağırlıklı görüşünde farz ve vacip aynı anlama gelir. Bununla birlikte namazın rükünleri ile sehiv secdesiyle telafi edilebilen "namazın vacipleri" (teşehhüd, tesbihler gibi) arasında pratik bir derece farkı gözetilir.',
      'İmâm Ahmed’in "Kur’ân’da olanlara farz, Sünnet’te olanlara vacip" şeklindeki bazı ifadeleri terminolojik hassasiyetten kaynaklanır.',
      'İbadetlerde sehiv secdesiyle telafi edilebilen unsurların rükünlerden ayrılması, uygulama kolaylığı bakımından Hanefî sistemine yaklaşır.',
      'İbn Kudâme, Ravzatü’n-Nâzır, I, 108–112; İbn Teymiyye, Mecmûu’l-Fetâvâ, XX, 106.',
    ],
    contemporaryNote:
      'Türkçe dinî kültürde ve eğitimde Hanefîlerin yedi kademeli tasnifi (farz, vacip, sünnet, tahrîmen/tenzîhen mekruh) yerleşik hâle gelmiş olup, tekfir sınırını daraltarak yalnızca kat’î delille sabit farzların inkârına tahsis etmesi bakımından itikadî hoşgörüye büyük katkı sağlamıştır.',
    kaideIds: ['kaide-4', 'kaide-17', 'kaide-60'],
  }),
];
