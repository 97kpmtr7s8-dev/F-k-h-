import type { FiqhMesele } from '../types/fiqh';
import { buildMesele } from './meseleBuilder';

export const MESELELER_MIRAS_EK: FiqhMesele[] = [
  buildMesele({
    id: 'dede-ile-birlikte-kardeslerin-mirasciligi',
    code: 'MRS-01',
    title: 'Dede ile Birlikte Öz ve Baba Bir Kardeşlerin Mirasçılığı',
    arabicTitle: 'ميراث الجد مع الإخوة الأشقاء ولأب',
    domain: 'Miras Hukuku',
    summary:
      'Baba hayatta değilken murisin babasının babası (sahih dede) ile öz veya baba bir kardeşlerin bir arada bulunması hâlinde dedenin kardeşleri mirastan düşürüp düşürmeyeceği (hacb) yoksa onlarla paylaşım (mukâseme) mı yapacağı ihtilafı.',
    introProse:
      'İlm-i ferâizin sahâbe döneminden itibaren en meşhur ve teknik ihtilaflarından biri dede ile kardeşlerin içtimâıdır. Kur’an-ı Kerîm’de babanın kardeşleri mirastan düşürdüğü açıkça anlaşılırken, babanın bulunmadığı durumda dedenin tam anlamıyla baba yerine geçip geçmeyeceği sahâbe arasında Hz. Ebû Bekir ile Hz. Zeyd b. Sâbit ve Hz. Ali arasında farklı çözümlere konu olmuştur.',
    quote: [
      'Dede baba hükmündedir; nitekim Kur’an dedeye de "eb" (baba) ismini vermiştir. Nasıl ki baba kardeşleri hacbederse dede de hacbeder.',
      'Serahsî, el-Mebsût, Kitâbü’l-Ferâiz, XXIX, 179',
    ],
    texts: [
      [
        'Ayet',
        'Yûsuf Sûresi, 12/38',
        'Atalarım İbrahim, İshak ve Yakub’un dinine uydum (âyette dedelere "âbâ" denilmiştir).',
      ],
      [
        'İcmâ / Eser',
        'Buhârî, Ferâiz, 9',
        'Hz. Ebû Bekir (r.a.) dedeyi baba gibi değerlendirerek kardeşleri hacbetmiş; Hz. Zeyd b. Sâbit ve Hz. Ali ise dedeyi kardeşlerle ortak etmiştir.',
      ],
    ],
    hanefi: [
      'İmam Ebû Hanîfe’ye göre (müftâ bih) sahih dede baba hükmündedir ve öz ile baba bir kardeşleri mirastan tamamen düşürür (hacb-ı hırmân).',
      'Ebû Hanîfe, Hz. Ebû Bekir ve İbn Abbas’ın görüşünü esas alarak babanın yokluğunda dedenin onun bütün hukukî sıfatlarını devraldığını savunur; İmâmeyn (Ebû Yûsuf ve Muhammed) ise bu meselede Cumhur’un mukâseme görüşüne katılmıştır.',
      'Dedenin doğrudan "eb" (baba) lafzının kapsamına girmesi ve nesep bağının usûl üstünlüğü.',
      'Hanefî mezhebinde fetvaya esas görüş Ebû Hanîfe’nin kavli olup işlem basitliği ve usûl önceliği sağlar.',
      'Serahsî, el-Mebsût, XXIX, 178–182; Secâvendî, es-Sirâciyye, s. 24.',
    ],
    safii: [
      'Dede kardeşleri hacbetmez; aralarında paylaşım (mukâseme) yapılır ve dedeye mukâseme ile terekenin 1/3’ünden (ashâbü’l-ferâiz varsa kalanın 1/3’ü veya terekenin 1/6’sından) en hayırlısı verilir.',
      'İmam Şâfiî, ferâiz ilminin otoritesi kabul edilen Hz. Zeyd b. Sâbit’in sistemini esas alır. Dede kardeşlerle aynı derecede (baba vasıtasıyla) murise bağlandığı için onları tamamen dışlayamaz.',
      'Hz. Peygamber’in "Ümmetimin ferâizi en iyi bileni Zeyd b. Sâbit’tir" hadisi ve Hz. Zeyd’in tatbikatı.',
      'Kardeşler murise baba yoluyla bağlandığı gibi dede de baba yoluyla bağlanır; bu yüzden tam hacb yerine dengeli paylaşım adildir.',
      'Şâfiî, el-Ümm, IV, 96; Nevevî, Ravdatü’t-Tâlibîn, VI, 26–33.',
    ],
    maliki: [
      'Dede kardeşleri düşürmez; Hz. Zeyd b. Sâbit usûlüne göre dedeye mukâseme veya 1/3 (diğer pay sahipleri varsa kalanın 1/3’ü yahut 1/6) seçeneklerinden en lehe olanı verilir.',
      'Mâlikî mezhebi Medine fıkıh geleneği gereği Hz. Zeyd b. Sâbit’in paylaşım sistemini benimser; dede hiçbir durumda terekenin altıda birinin altına düşürülmez.',
      'Medine fakihlerinin kesintisiz ameli ve Hz. Zeyd b. Sâbit’in ferâiz metodu.',
      'Hem dedenin saygınlığını ve asgarî 1/6 güvencesini korur hem de murisin kardeşlerini tamamen mahrum bırakmaz.',
      'İmam Mâlik, el-Muvatta, Ferâiz, 6; Derdîr, eş-Şerhu’l-Kebîr, IV, 469.',
    ],
    hanbeli: [
      'Mezhebin meşhur görüşüne göre dede kardeşleri hacbetmez; mukâseme ile 1/3 (ashâbü’l-ferâiz varsa kalanın 1/3’ü veya 1/6) arasından dede için en avantajlı olan pay seçilir.',
      'İmam Ahmed b. Hanbel, Hz. Zeyd b. Sâbit’in yöntemini esas almıştır; ancak İbn Teymiyye ve İbn Kayyim gibi sonraki Hanbelî âlimler Hz. Ebû Bekir ve Ebû Hanîfe’nin hacb görüşünü daha sahih bulmuştur.',
      'Hz. Zeyd b. Sâbit’in sahâbe nezdindeki ferâiz otoritesi ve derece eşitliği ilkesi.',
      'Dede ile kardeşler arasındaki yakınlık bağını gözeterek karşılıklı mağduriyeti önler.',
      'İbn Kudâme, el-Muğnî, VI, 217–226.',
    ],
    contemporaryNote:
      'Çağdaş İslam ülkelerinin miras kanunlarının çoğunda (örneğin Mısır 1943 Miras Kanunu ve Suriye Ahvâl-i Şahsiyye Kanunu) kardeşleri korumak amacıyla Cumhur ve İmâmeyn’in paylaşım (mukâseme) görüşü kanunlaştırılmıştır.',
    kaideIds: ['kaide-14', 'kaide-16', 'kaide-59'],
  }),

  buildMesele({
    id: 'zevul-erhamin-mirasciligi',
    code: 'MRS-02',
    title: 'Zevü’l-Erhâm’ın (Üçüncü Derece Akrabaların) Mirasçılığı',
    arabicTitle: 'توريث ذوي الأرحام ومرتبتهم في الميراث',
    domain: 'Miras Hukuku',
    summary:
      'Murisin arkasında belirli pay sahibi (ashâbü’l-ferâiz) veya asabe bulunmadığında kızın çocukları, teyze, dayı ve hala gibi zevü’l-erhâm akrabalarının mı yoksa devlet hazinesinin (beytülmâl) mi mirasçı olacağı meselesi.',
    introProse:
      'İslam miras hukukunda mirasçılar genel olarak ashâbü’l-ferâiz ve asabe olarak sıralanır. Bu iki gruptan kimsenin bulunmadığı (veya sadece eşin bulunduğu) durumda, anne tarafından veya kadın aracılığıyla bağlanan yakın akrabaların (zevü’l-erhâm) terekeyi devralıp devralamayacağı konusunda klasik dönem mezhepleri ile müteahhirûn fakihleri arasında tarihî bir gelişim yaşanmıştır.',
    quote: [
      'Akrabalık bağı olanlar Allah’ın kitabında birbirlerine daha yakındır; vârisi olmayan kimsenin dayısı onun vârisidir.',
      'Enfâl 8/75 ve Ebû Dâvûd, Ferâiz, 9 (el-Hâlü vârisü men lâ vârise leh)',
    ],
    texts: [
      [
        'Ayet',
        'Enfâl Sûresi, 8/75',
        'Akrabalar (ülü’l-erhâm), Allah’ın kitabında birbirlerine (mirasçılıkta) diğer müminlerden daha önceliklidir.',
      ],
      [
        'Hadis',
        'Ebû Dâvûd, Ferâiz, 9; Tirmizî, Ferâiz, 12',
        'Dayı, (ashâbü’l-ferâiz ve asabeden) vârisi bulunmayan kimsenin vârisidir.',
      ],
    ],
    hanefi: [
      'Zevü’l-erhâm kesin olarak mirasçıdır; ashâbü’l-ferâiz ve asabe yoksa terekenin tamamını (eş varsa eşin payından kalanı) "ehl-i karâbet" usûlüne göre alırlar.',
      'Hanefî mezhebi, yakın akrabaları (kızın çocukları, kız kardeş çocukları, hala, teyze, dayı) dört sınıf (sınıf-ı evvelden râbia) sıralamasıyla devlete (beytülmâle) takdim eder.',
      'Enfâl 8/75 ayeti ve "Dayı vârisi olmayanın vârisidir" hadisi.',
      'Akrabalık bağı hem İslam kardeşliğini hem kan bağını birleştirdiği için hazineden önceliklidir.',
      'Serahsî, el-Mebsût, XXX, 2–12; Secâvendî, es-Sirâciyye, s. 41.',
    ],
    safii: [
      'Mütekaddim Şâfiî görüşte beytülmâl düzenli işliyorsa tereke hazineye kalır; müteahhirûn Şâfiî fakihler (müftâ bih) beytülmâl intizamı bozulduğunda zevü’l-erhâmın mirasçı olacağına fetva vermiştir.',
      'İmam Şâfiî’nin aslî kavlinde Kur’an’da payı zikredilmeyen zevü’l-erhâm yerine düzenli beytülmâl öncelenirken, H. IV. asırdan itibaren Şâfiî uleması beytülmâlin adil dağıtılamaması sebebiyle ehl-i tenzîl usûlüyle zevü’l-erhâmın mirasçılığını esas almıştır.',
      'Kur’an’da sabit ferâiz sıralamasının muhafazası; hazine intizamı bozulunca maslahat ve akrabalık önceliği.',
      'Müteahhirûn dönemi tercihi, mirasın kaybolmasını önleyip yakın akrabaları korur.',
      'Nevevî, Minhâcü’t-Tâlibîn, s. 184; Şirbînî, Muğni’l-Muhtâc, III, 4–6.',
    ],
    maliki: [
      'Klasik Mâlikî görüşte tereke düzenli beytülmâle intikal eder; ancak sonraki Mâlikî fakihler hazine düzeni bozulduğunda zevü’l-erhâmın öncelikli olduğu yönünde fetva vermiştir.',
      'İmam Mâlik, Medine geleneğine ve Zeyd b. Sâbit’in uygulamasına dayanarak zevü’l-erhâma miras vermemiş; fakat sonraki dönem Mâlikî mahkemeleri kamu hazinesinin klasik beytülmâl niteliğini yitirmesi üzerine akrabalara miras hakkı tanımıştır.',
      'Zeyd b. Sâbit’in uygulaması ve kamu maslahatı ilkesi.',
      'Kurumsal şartların değişmesiyle (teğayyür-i ahvâl) fetvanın akraba lehine güncellenmesine tipik örnektir.',
      'İbn Rüşd, Bidâyetü’l-Müctehid, II, 349; Desûkî, Hâşiye, IV, 480.',
    ],
    hanbeli: [
      'Zevü’l-erhâm mirasçıdır; ashâbü’l-ferâiz ve asabe bulunmadığında "ehl-i tenzîl" (her birini murise bağlayan asıl mirasçının yerine koyma) yöntemiyle miras alırlar.',
      'İmam Ahmed b. Hanbel, Hz. Ömer, Hz. Ali ve İbn Mes’ûd’un kavillerine dayanarak zevü’l-erhâmın hazineden önce geldiğini hükme bağlamıştır.',
      'Enfâl 8/75 ve "Dayı vârisi olmayanın vârisidir" hadisi.',
      'Aile ve akraba dayanışmasını devlet mülkiyetine üstün tutan fıtrî adalet prensibi.',
      'İbn Kudâme, el-Muğnî, VI, 240–248.',
    ],
    contemporaryNote:
      'Günümüzde bütün İslam fıkıh kurulları ve çağdaş İslam aile/miras kanunları, zevü’l-erhâmın devlet hazinesinden önce mirasçı olduğu konusunda fiilî ittifak hâlindedir.',
    kaideIds: ['kaide-39', 'kaide-58', 'kaide-59'],
  }),

  buildMesele({
    id: 'avl-ve-redd-uygulamasi',
    code: 'MRS-03',
    title: 'Avl (Payların Aşması) ve Red (Artan Payın İadesi) Uygulaması',
    arabicTitle: 'مسألة العول والرد في الفرائض',
    domain: 'Miras Hukuku',
    summary:
      'Ashâbü’l-ferâizin Kur’an’da belirlenen paylarının toplamı terekeyi aştığında (Avl) orantılı azaltma yapılması ve paylar toplamı terekenin altında kalıp asabe bulunmadığında (Redd) artan kısmın kimlere iade edileceği meselesi.',
    introProse:
      'Miras hesaplamalarında bazen mirasçıların Kur’an’la sabit hisselerinin toplamı 1 tamı aşar (örneğin koca 1/2 + iki öz kız kardeş 2/3 = 7/6); bazen de 1 tamın altında kalır ve kalanı alacak asabe bulunmaz (örneğin anne 1/6 + tek kız 1/2 = 4/6). İlk durumda Hz. Ömer’in sahâbe istişaresiyle tesis ettiği "Avl" ilkesi, ikinci durumda ise artan payın dağıtımı ("Redd") devreye girer.',
    quote: [
      'Tereke bütün hak sahiplerinin payını tam karşılamaya yetmediğinde, alacaklıların iflas masasında orantılı paylaşması gibi bütün paylar aynı oranda küçültülür (Avl).',
      'Hz. Ömer’in sahâbe şûrasında karara bağladığı ictihad (Beyhakî, es-Sünenü’l-Kübrâ, VI, 253)',
    ],
    texts: [
      [
        'Ayet',
        'Nisâ Sûresi, 4/11–12',
        'Anne, baba, çocuklar ve eşler için belirlenen kesin kesirli paylar (1/2, 1/4, 1/8, 2/3, 1/3, 1/6).',
      ],
      [
        'İcmâ / Eser',
        'Dârimî, Ferâiz, 38',
        'Hz. Ömer (r.a.) koca ve iki kız kardeş meselesinde sahâbeyle istişare ederek ilk kez Avl (6’nın 7’ye çıkarılması) uygulamasını başlattı.',
      ],
    ],
    hanefi: [
      'Avl caiz ve bağlayıcıdır; Redd uygulamasında ise artan pay, eşler dışındaki ashâbü’l-ferâize hisseleri oranında iade edilir.',
      'Hanefî mezhebi hem Avl hem Redd mekanizmasını kabul eder; ancak evlilik bağı ölümle sona erip kan bağı taşımadığı için koca ve zevceyi Redd’e dâhil etmez. Hiç başka akraba yoksa (müteahhirûn fetvasıyla) eşe de reddedilir.',
      'Sahâbe icmâı (Avl), Enfal 8/75 (kan bağı önceliği) ve borçlarda garâme (orantılı paylaşım) kıyası.',
      'Payların orantılı ayarlanması hiçbir mirasçının hakkını tamamen iptal etmeden adaleti tesis eder.',
      'Serahsî, el-Mebsût, XXIX, 152–160; Secâvendî, es-Sirâciyye, s. 34–38.',
    ],
    safii: [
      'Avl kabul edilir; Redd konusunda klasik Şâfiî görüşü artanın düzenli beytülmâle kalması yönündeyken, müteahhirûn fakihler eşler dışındaki ashâbü’l-ferâize Redd ile fetva vermiştir.',
      'İmam Şâfiî, Kur’an’da payı belirlenen mirasçılara ilave yapılmasını hazine düzenliyken uygun görmemiş; ancak beytülmâl intizamı bozulunca Nevevî ve sonraki Şâfiîler eş dışındaki ferâiz sahiplerine iadeyi tercih etmiştir.',
      'Avl’de Hz. Ömer dönemi sahâbe istişaresi; Redd’de beytülmâlin hakkaniyet şartı.',
      'Hukukî metinlere sadakat ile sosyal gerçeklik arasında dengeli bir geçiş sunar.',
      'Nevevî, Ravdatü’t-Tâlibîn, VI, 48–52.',
    ],
    maliki: [
      'Avl dört mezheple ittifakla kabul edilir; Redd’de klasik Mâlikî mezhebi artanı beytülmâle ayırırken sonraki fakihler eşler dışındaki akrabalara Redd yoluna gitmiştir.',
      'Mâlikî mezhebi, Avl’ün 6, 12 ve 24 asıllarında (örneğin 6→7,8,9,10; 12→13,15,17; 24→27) matematiksel adaleti sağladığını kabul eder.',
      'Medine fıkıh geleneği ve kamu hazinesi ilkesi.',
      'Sabit hisseler arasında çatışma doğduğunda eşitlikçi fedakârlık (avl) esas alınır.',
      'İbn Rüşd, Bidâyetü’l-Müctehid, II, 344–348.',
    ],
    hanbeli: [
      'Hem Avl hem de eşler dışındaki ashâbü’l-ferâize Redd kesin olarak uygulanır.',
      'İmam Ahmed b. Hanbel, Hz. Ali, Hz. Ömer ve İbn Mes’ûd’un uygulamalarına dayanarak eşlerin Redd dışında tutulduğu, kan bağı taşıyan ashâbü’l-ferâizin ise kalan terekeyi hisseleri oranında paylaştığı görüşü benimsemiştir.',
      'Sahâbe cumhurunun Avl ve Redd uygulaması.',
      'Kan bağına sahip yakınların hazineden öncelikli olması fıkhî adaletin gereğidir.',
      'İbn Kudâme, el-Muğnî, VI, 198–206.',
    ],
    contemporaryNote:
      'Çağdaş İslam miras hukuku uygulamalarının tamamında Avl standart olarak uygulanmakta; Redd’de ise (örneğin Mısır ve Ürdün kanunlarında) başka hiçbir akraba kalmadığında eşin de artan payı alabilmesine imkân tanınmaktadır.',
    kaideIds: ['kaide-16', 'kaide-27', 'kaide-58'],
  }),

  buildMesele({
    id: 'musereke-himariyye-meselesi',
    code: 'MRS-04',
    title: 'Müşereke (Himarîyye) Meselesinde Öz ve Anne Bir Kardeşlerin Ortaklığı',
    arabicTitle: 'المسألة المشركة (الحمارية)',
    domain: 'Miras Hukuku',
    summary:
      'Ölen kadının geride kocası, annesi, iki veya daha fazla anne bir kardeşi ve bir ya da daha fazla öz erkek kardeşi kaldığında, terekeden pay kalmayan öz kardeşlerin anne bir kardeşlerin 1/3’lük payına ortak edilip edilmeyeceği ihtilafı.',
    introProse:
      'Ferâiz tarihinin en dikkat çekici içtihat dönüşümlerinden biri olan Müşereke (Himarîyye) meselesinde, koca 1/2, anne 1/6 ve anne bir kardeşler 1/3 aldığında terekenin tamamı tükenmekte, murisle hem anne hem baba bir olan öz erkek kardeşlere asabe olarak hiçbir şey kalmamaktadır. Hz. Ömer ilk yıl öz kardeşlere pay vermezken, ertesi yıl "Babamızı merkep farz etseniz bile aynı anneden değil miyiz?" itirazı üzerine onları 1/3’e ortak etmiştir.',
    quote: [
      'O hüküm o günkü içtihadımıza göre verilmişti; bu hüküm ise bugünkü içtihadımıza göredir (İçtihat ile önceki içtihat nakzolunmaz).',
      'Hz. Ömer (r.a.) — Mecelle md. 16’nın tarihî kaynağı (Beyhakî, es-Sünenü’l-Kübrâ, VI, 256)',
    ],
    texts: [
      [
        'Ayet',
        'Nisâ Sûresi, 4/12',
        'Eğer anne bir kardeşler birden fazlaysa üçte bir (1/3) payda ortaktırlar.',
      ],
      [
        'Hadis',
        'Buhârî, Ferâiz, 5; Müslim, Ferâiz, 2',
        'Ferâiz paylarını hak sahiplerine verin; geriye ne kalırsa en yakın erkek asabeye aittir.',
      ],
    ],
    hanefi: [
      'Ortaklık (teşrîk) yapılmaz: Koca 1/2, anne 1/6, anne bir kardeşler 1/3 alır; öz erkek kardeşler asabe oldukları ve artan pay kalmadığı için mirastan pay alamaz.',
      'Hanefî mezhebi hadisteki açık sıralamayı ("önce ferâiz payları, kalan asabeye") titizlikle uygular; öz kardeşlerin asabe sıfatı sebebiyle payın tükenmesi hâlinde sükût etmesi ferâiz sisteminin tutarlılığıdır.',
      '"Ferâizi ehline verin, kalan en yakın erkeğindir" hadisi ve Hz. Ali ile İbn Mes’ûd’un kavli.',
      'Asabe sıfatıyla bazen bütün terekeyi alma avantajına sahip olan öz kardeş, pay kalmadığında da bu sıfatın külfetine katlanır (nimet-külfet dengesi).',
      'Serahsî, el-Mebsût, XXIX, 157; İbn Âbidîn, Reddü’l-Muhtâr, VI, 782.',
    ],
    safii: [
      'Teşrîk (ortaklık) yapılır: Öz kardeşler, anne bağı sebebiyle anne bir kardeşlerin 1/3’lük hissesine erkek-kadın eşit biçimde ortak edilir.',
      'İmam Şâfiî, Hz. Ömer’in ikinci içtihadını, Hz. Osman ve Hz. Zeyd b. Sâbit’in kavlini esas alarak öz kardeşlerin baba bağı avantajının onları anne bağından mahrum etmesinin adaletle bağdaşmayacağını belirtir.',
      'Hz. Ömer’in ikinci fetvası ve Nisâ 4/12’deki "anne bağıyla ortaklık" mânası.',
      'Daha güçlü akrabalık bağına (hem anne hem baba) sahip olanın, daha zayıf bağa (sadece anne) sahip olandan daha kötü duruma düşmesi önlenir.',
      'Şâfiî, el-Ümm, IV, 93; Nevevî, Ravdatü’t-Tâlibîn, VI, 22.',
    ],
    maliki: [
      'Teşrîk (ortaklık) esastır: Öz kardeşler anne bir kardeşlerle 1/3’lük payı baş sayısına göre eşit paylaşırlar.',
      'Mâlikî mezhebi, Medine fıkhı ve Hz. Ömer’in nihaî içtihadı doğrultusunda öz kardeşlerin anne ortaklığını korur.',
      'Hz. Ömer’in ikinci içtihadı, Hz. Zeyd b. Sâbit tatbikatı ve adalet/maslahat ilkesi.',
      'Aynı anneyi paylaşan öz kardeşin sırf babası da ortak diye mirastan dışlanması hakkaniyetle bağdaşmaz.',
      'İmam Mâlik, el-Muvatta, Ferâiz, 5; Derdîr, eş-Şerhu’l-Kebîr, IV, 466.',
    ],
    hanbeli: [
      'Ortaklık yapılmaz: Öz kardeşler asabe oldukları için artan pay kalmayınca düşerler; 1/3 yalnızca anne bir kardeşlere aittir.',
      'İmam Ahmed b. Hanbel, Hz. Ali, İbn Abbas ve Ebû Mûsâ el-Eş’arî’nin rivayetlerine dayanarak ferâiz hadisinin lafzî düzenini korur.',
      '"Kalan en yakın erkek asabenindir" hadisinin zahiri ve sahâbe eserleri.',
      'Ferâiz payları tevkîfîdir; asabe olan bir grubun ferâiz payına dâhil edilmesi nassın sınırını aşar.',
      'İbn Kudâme, el-Muğnî, VI, 211–215.',
    ],
    contemporaryNote:
      'Müşereke meselesi, hem Mecelle md. 16 ("İçtihat ile içtihat nakzolunmaz") kaidesinin doğuş zemini hem de çağdaş İslam miras kanunlarında (Mısır, Suriye, Fas) Mâlikî-Şâfiî hakkaniyet çözümünün tercih edildiği örnek bir meseledir.',
    kaideIds: ['kaide-16', 'kaide-14', 'kaide-88'],
  }),

  buildMesele({
    id: 'omeriyyeteyn-garraveyn-meselesi',
    code: 'MRS-05',
    title: 'Ömeriyyeteyn (Garrâveyn) Meselesinde Annenin Payı',
    arabicTitle: 'المسألتان العمريتان (الغراوان)',
    domain: 'Miras Hukuku',
    summary:
      'Muris geride yalnızca eşini (koca veya zevce), annesini ve babasını bıraktığında, annenin bütün terekenin 1/3’ünü mü yoksa eşin payı çıkarıldıktan sonra kalanın 1/3’ünü (sülüs-i bâkî) mü alacağı meselesi.',
    introProse:
      'Nisâ 4/11 ayetinde murisin çocuğu ve birden fazla kardeşi yoksa annenin 1/3 alacağı bildirilir. Ancak anne-baba ile birlikte eş de mirasçıysa, anneye bütün terekenin 1/3’ü verildiğinde (örneğin koca 1/2 = 3/6, anne 1/3 = 2/6, baba kalan 1/6) anne babanın iki katı pay almış olmaktadır. Hz. Ömer ve sahâbe cumhuru, anne-baba arasındaki 1:2 Kur’ânî dengesini korumak için anneye "kalanın üçte birini" takdir etmiştir.',
    quote: [
      'Anne ile baba tek başlarına kaldıklarında payları 1’e 2 oranındadır; eşin bulunması hâlinde de eşin payı ayrıldıktan sonra kalan terekede aynı oran korunur.',
      'İbn Kudâme, el-Muğnî, VI, 189',
    ],
    texts: [
      [
        'Ayet',
        'Nisâ Sûresi, 4/11',
        'Eğer ölenin çocuğu yoksa ve ona anne-babası mirasçı oluyorsa annesinin payı üçte birdir (1/3).',
      ],
      [
        'İcmâ / Eser',
        'Beyhakî, es-Sünenü’l-Kübrâ, VI, 228',
        'Hz. Ömer, Hz. Osman, Hz. Zeyd b. Sâbit ve İbn Mes’ûd her iki Ömeriyye meselesinde de anneye kalanın 1/3’üyle hükmetmiştir.',
      ],
    ],
    hanefi: [
      'Her iki surette de (koca + anne + baba veya zevce + anne + baba) anne, eşin payı çıktıktan sonra kalanın 1/3’ünü alır.',
      'Buna göre koca + anne + baba durumunda paylar koca 3/6, anne 1/6, baba 2/6; zevce + anne + baba durumunda ise zevce 1/4, anne 1/4 (kalan 3/4’ün 1/3’ü), baba 2/4 olarak paylaştırılır.',
      'Hz. Ömer’in sahâbe cumhurunca benimsenen içtihadı ve Nisâ 4/11’in "ona anne-babası mirasçı oluyorsa" kaydı.',
      'Aynı derecedeki kadın-erkek (anne-baba) mirasçılar arasında kadının erkeğin iki katı pay alması ferâiz sistematiğine aykırıdır.',
      'Serahsî, el-Mebsût, XXIX, 146; Secâvendî, es-Sirâciyye, s. 13.',
    ],
    safii: [
      'Anne her iki meselede de eşin payından sonra geriye kalanın 1/3’ünü (sülüs-i bâkî) alır.',
      'İmam Şâfiî, sahâbe cumhurunun ittifakına yakın bu içtihadını esas alarak anne-baba arasındaki 1:2 oranının eşin katılımıyla bozulmayacağını savunur.',
      'Hz. Ömer, Hz. Osman ve Hz. Zeyd b. Sâbit’in uygulaması.',
      'Nisâ 4/11’deki 1/3 payı, anne-babanın paylaşacağı kısmın (kalan terekenin) üçte biri anlamındadır.',
      'Nevevî, Ravdatü’t-Tâlibîn, VI, 14.',
    ],
    maliki: [
      'Anne her iki surette de eşin payından arta kalan terekenin üçte birini alır; baba ise kalanın üçte ikisini alır.',
      'Mâlikî mezhebi, Medine fıkhı ve dört mezhebin ittifakı gereği Ömeriyyeteyn çözümünü kesin kural olarak uygular.',
      'Medine ameli ve sahâbe cumhuru uygulaması.',
      'Kur’ânî miras dengesinin bütüncül yorumunu temsil eder.',
      'İmam Mâlik, el-Muvatta, Ferâiz, 2; Derdîr, eş-Şerhu’l-Kebîr, IV, 461.',
    ],
    hanbeli: [
      'Mezhebin kesin görüşüne göre anne, eşin hissesi verildikten sonra kalanın 1/3’ünü alır.',
      'Dört Sünnî mezhep bu meselede tamamen ittifak hâlindedir; yalnızca sahâbeden İbn Abbas ayetin zahirine dayanarak annenin tüm terekenin 1/3’ünü alacağını savunmuş, ancak amel dört mezhebin ittifakıyla yerleşmiştir.',
      'Hz. Ömer’in içtihadı ve dört mezhebin ittifakı.',
      'Ayetlerin lafzî okunması yerine ferâiz sisteminin iç dengesini (makâsıd) esas alır.',
      'İbn Kudâme, el-Muğnî, VI, 188–190.',
    ],
    contemporaryNote:
      'Ömeriyyeteyn kuralı, günümüz İslam miras hukuku uygulamalarında ve ferâiz hesaplama yazılımlarında dört mezhebin ittifakıyla standart kural olarak uygulanmaktadır.',
    kaideIds: ['kaide-2', 'kaide-14', 'kaide-16'],
  }),

  buildMesele({
    id: 'vasiyet-i-vacibe-torunlarin-mirasi',
    code: 'MRS-06',
    title: 'Vasiyet-i Vâcibe (Babası veya Annesi Önce Ölen Torunların Hakkı)',
    arabicTitle: 'الوصية الواجبة للأحفاد',
    domain: 'Miras Hukuku',
    summary:
      'Murisin hayattayken vefat eden oğlunun veya kızının çocuklarının (torunların), hayatta olan amca/halalar sebebiyle hacb edilerek mirastan tamamen mahrum kalmasını önlemek üzere terekeden 1/3 sınırında zorunlu vasiyet (vasiyet-i vâcibe) ayrılması meselesi.',
    introProse:
      'Klasik ferâiz kurallarına göre "en yakın derece uzak dereceyi hacbeder" ilkesi gereği murisin hayatta olan oğlu, daha önce vefat etmiş diğer oğlunun çocuklarını (yetim torunları) mirastan düşürür. Yetim kalan torunların ekonomik mağduriyetini gidermek amacıyla XX. yüzyılda İslam hukukçuları, Bakara 2/180 ayeti ve İbn Hazm’ın yorumundan hareketle 1/3 sınırını aşmayan "vasiyet-i vâcibe" (kanunî zorunlu vasiyet) kurumunu geliştirmiştir.',
    quote: [
      'Mirastan mahrum kalan yetim torunlara, vefat eden anne-babalarının hayatta olsaydı alacağı payı (terekenin 1/3’ünü aşmamak şartıyla) zorunlu vasiyet olarak takdir etmek kamu maslahatına ve veliyyü’l-emrin adalet görevine uygundur.',
      'Çağdaş İslam Miras Kanunları Gerekçesi (1946 Mısır Vasiyet Kanunu, md. 76–79)',
    ],
    texts: [
      [
        'Ayet',
        'Bakara Sûresi, 2/180',
        'Birinize ölüm geldiği zaman, eğer bir mal bırakacaksa anne-babaya ve yakın akrabaya (el-akrebîn) maruf ölçüde vasiyet etmesi farz kılındı.',
      ],
      [
        'Ayet',
        'Nisâ Sûresi, 4/8',
        'Miras taksiminde (mirasçı olmayan) akrabalar, yetimler ve yoksullar hazır bulunursa onlara da ondan rızıklandırıp güzel söz söyleyin.',
      ],
    ],
    hanefi: [
      'Klasik Hanefî fıkhında hayattaki oğul torunları hacbeder ve zorunlu vasiyet yoktur; ancak dedenin hayattayken yetim torunlarına 1/3 sınırında vasiyet bırakması şiddetle tavsiye (müstehap) edilir.',
      'Klasik Hanefî fakihler Bakara 2/180’in miras ayetleriyle neshedildiğini kabul eder; bununla birlikte murisin iradî vasiyet veya hibe yoluyla yetim torunlarını gözetmesini teşvik eder.',
      'Derece yakınlığı (akrebü’d-derece) kuralı ve "Mirasçıya vasiyet yoktur" hadisi.',
      'Kur’ânî miras sıralamasını bozmadan iradî vasiyetle toplumsal dengeyi korur.',
      'İbn Âbidîn, Reddü’l-Muhtâr, VI, 650–654.',
    ],
    safii: [
      'Klasik Şâfiî mezhebinde torunlar amcalarıyla birlikte mirasçı olamaz; zorunlu vasiyet değil, müstehap vasiyet ve Nisâ 4/8 gereği gönüllü ikram (rızıklandırma) geçerlidir.',
      'İmam Şâfiî, mirasçı olmayan yakın akrabalara vasiyet yapılmasının kuvvetli bir müstehap olduğunu ancak kazâî bir zorunluluk (vücûb) olmadığını belirtir.',
      'Miras ayetlerinin kesin dağılımı ve vasiyetin rızaya dayalı bir teberru akdi olması.',
      'Tereke üzerindeki mülkiyet hakkını devlet müdahalesiyle zorunlu kılmaktan kaçınır.',
      'Nevevî, el-Mecmû’, XVI, 142.',
    ],
    maliki: [
      'Klasik Mâlikî fıkhında vasiyet-i vâcibe yoktur; ancak sonraki dönem Mâlikî hukukçular kamu maslahatı (mesâlih-i mürsele) ve yetimi koruma gayesiyle devletin 1/3 sınırında düzenleme yapabileceğini savunmuştur.',
      'Mâlikî usûlündeki mesâlih-i mürsele ve sedd-i zerâi’ ilkeleri, Fas ve Tunus gibi Mâlikî geleneğine sahip ülkelerde vasiyet-i vâcibenin kanunlaşmasına metodolojik zemin sağlamıştır.',
      'Mesâlih-i mürsele ve Mecelle md. 58 (kamu tasarrufunun maslahata bağlılığı).',
      'Kur’ânî miras paylarını değiştirmeden 1/3 vasiyet alanını kullanarak yetim mağduriyetini giderir.',
      'İbn Cüzey, el-Kavânînü’l-Fıkhiyye, s. 270; Fas Müdevvenetü’l-Üsra, md. 369.',
    ],
    hanbeli: [
      'Klasik Hanbelî mezhebinde de hacb geçerlidir; ancak bazı tâbiîn (Mesrûk, Tâvûs, İbn Cerîr) ve İbn Hazm’ın "mirasçı olmayan akrabaya vasiyet farzdır" görüşü çağdaş tartışmalarda kaynak gösterilmiştir.',
      'İmam Ahmed’den nakledilen meşhur görüş vasiyetin müstehap olduğu yönündedir; bununla birlikte ihtiyaç sahibi yetim akrabaların gözetilmesi güçlü bir dinî görev sayılır.',
      'Bakara 2/180 ve Nisâ 4/8’in ahlâkî-hukukî delaleti.',
      'Zorunlu vasiyet tartışmasında nassın sınırı ile sosyal adalet arasında titiz bir denge aranır.',
      'İbn Kudâme, el-Muğnî, VI, 138–141.',
    ],
    contemporaryNote:
      'Mısır (1946), Suriye, Ürdün, Fas, Tunus ve Kuveyt gibi pek çok ülkede "vasiyet-i vâcibe" kanunlaşmış; Diyanet İşleri Yüksek Kurulu ve İslam Fıkıh Akademisi ise dedenin sağlığında 1/3 sınırında vasiyet bırakmasını tavsiye ederken, kanunî zorunlu vasiyetin 1/3 sınırını aşmaması şartıyla maslahat temelli bir çözüm olarak tartışılabileceğini vurgulamıştır.',
    kaideIds: ['kaide-20', 'kaide-39', 'kaide-58'],
  }),

  buildMesele({
    id: 'mirasciya-vasiyet-ve-sulus-siniri',
    code: 'MRS-07',
    title: 'Mirasçıya Vasiyet ve Terekenin Üçte Birini (Sülüs) Aşan Vasiyet',
    arabicTitle: 'الوصية للوارث والوصية بما زاد على الثلث',
    domain: 'Miras Hukuku',
    summary:
      'Murisin yasal mirasçılarından birine ayrıca vasiyet bırakmasının veya yabancı birine terekenin üçte birinden fazlasını vasiyet etmesinin hükmü ve diğer mirasçıların onayının (icazet) ne zaman geçerli olacağı meselesi.',
    introProse:
      'İslam miras hukuku, murise malının ancak üçte birinde (sülüs) ölüm sonrası tasarruf (vasiyet) yetkisi tanır; kalan üçte ikiyi mirasçıların dokunulmaz hakkı olarak güvenceye alır. Ayrıca mirasçılar arasında adaletsizlik ve husumet doğmaması için "Mirasçıya vasiyet yoktur" ilkesi getirilmiştir. Diğer mirasçıların rıza ve icazet vermesi hâlinde bu vasiyetlerin geçerliliği dört mezhepte dakik şartlara bağlanmıştır.',
    quote: [
      'Allah her hak sahibine hakkını (miras payını) vermiştir; artık mirasçıya vasiyet yoktur. Ancak diğer mirasçıların rızası müstesnadır.',
      'Ebû Dâvûd, Vesâyâ, 6; Dârekutnî, Sünen, IV, 97',
    ],
    texts: [
      [
        'Hadis',
        'Buhârî, Vesâyâ, 2; Müslim, Vasiyye, 5',
        'Sa’d b. Ebî Vakkâs’a: "Üçte bir (1/3); üçte bir bile çoktur. Mirasçılarını zengin bırakman, insanlara el açan yoksullar olarak bırakmandan hayırlıdır."',
      ],
      [
        'Hadis',
        'Ebû Dâvûd, Vesâyâ, 6; Tirmizî, Vesâyâ, 5',
        'Şüphesiz Allah her hak sahibine hakkını vermiştir; dolayısıyla mirasçı için vasiyet yoktur.',
      ],
    ],
    hanefi: [
      'Mirasçıya yapılan veya 1/3’ü aşan vasiyet mevkuf (askıda) olarak kurulur; diğer mirasçılar murisin vefatından sonra rıza ve icazet verirse geçerli (nâfiz) olur.',
      'Hanefîlere göre murisin sağlığında verilen izin bağlayıcı değildir; çünkü mirasçıların hak sahipliği ancak ölümle doğar ve kişi hayattayken utanma/baskı sebebiyle onay vermiş olabilir.',
      '"Ancak mirasçıların izin vermesi müstesna" rivayeti ve hakkın ölümle doğması kuralı.',
      'Aile içi rıza varsa serbestliği korur, rıza yoksa 1/3 sınırı ve mirasçı eşitliğini kesin güvenceye alır.',
      'Kâsânî, Bedâiu’s-Sanâi’, VII, 337; Mergînânî, el-Hidâye, IV, 232.',
    ],
    safii: [
      'Mirasçıya veya 1/3’ü aşan miktara yapılan vasiyet, diğer mirasçıların murisin ölümünden sonraki icazetine bağlıdır; izin vermezlerse 1/3’ü aşan kısım ve mirasçıya vasiyet geçersizdir.',
      'Şâfiî mezhebinde icazet ancak ölümden sonra hüküm doğurur; izin veren mirasçının kendi payı oranında vasiyet geçerli olur, izin vermeyenin payına dokunulmaz.',
      'Sa’d b. Ebî Vakkâs hadisi ve "Mirasçıya vasiyet yoktur" hadisi.',
      'İzin veren mirasçının kendi mülkiyetinden feragati caiz, izin vermeyenin hakkına müdahale haramdır.',
      'Nevevî, Ravdatü’t-Tâlibîn, VI, 98–103.',
    ],
    maliki: [
      'Mirasçıya vasiyet ve 1/3’ü aşan vasiyet diğer mirasçıların iznine bağlıdır; ancak Mâlikîlerde mirasçının muris ölüm hastalığındayken (maraz-ı mevt) verdiği izin de bağlayıcı sayılabilir.',
      'Mâlikî mezhebi, izni yeni bir hibe (bağış) değil, mevcut vasiyetin icazeti olarak değerlendirir; sağlıklı iken verilen izinden ise dönülebilir.',
      'Medine uygulaması ve hak sahiplerinin tasarruf yetkisi.',
      'İcazeti veren mirasçının özgür iradesini ve aile içi mutabakatı gözetir.',
      'Derdîr, eş-Şerhu’l-Kebîr, IV, 427–430.',
    ],
    hanbeli: [
      'Mirasçıya veya 1/3’ten fazlasına vasiyet, ancak diğer mirasçıların ölümden sonraki rızasıyla geçerli olur; sağlıklı iken verilen rızadan dönmek caizdir.',
      'İmam Ahmed, mirasçıların hakkının vefatla kesinleştiğini belirterek icazetin geçerlilik vaktini ölüm sonrası olarak sınırlar.',
      'Vasiyet hadisleri ve mülkiyet hakkının ölümle intikali.',
      'Mirasçıları kayırmayı ve terekeyi mirasçılardan kaçırmayı kesin biçimde engeller.',
      'İbn Kudâme, el-Muğnî, VI, 58–64.',
    ],
    contemporaryNote:
      'Günümüz hukukunda saklı pay (mahfuz hisse) müessesesiyle paralellik taşıyan 1/3 vasiyet sınırı, aile bireylerinin ekonomik güvencesini korurken hayır kurumlarına ve vakıflara destek imkânını da açık tutmaktadır.',
    kaideIds: ['kaide-19', 'kaide-57', 'kaide-96'],
  }),

  buildMesele({
    id: 'murisi-oldurmenin-mirasa-engelligi',
    code: 'MRS-08',
    title: 'Murisi Öldürmenin Mirasa Engelliği (Kasıt, Hata ve Tesebbüb Ayrımı)',
    arabicTitle: 'قتل المورث وأثره في المنع من الميراث',
    domain: 'Miras Hukuku',
    summary:
      'Mirasçının murisini öldürmesinin mirastan mahrumiyet sebebi olduğu ittifakla sabitken; taksirle/hata ile öldürmenin (örneğin trafik kazası) veya dolaylı sebebiyetin (tesebbüb) mirasa engel olup olmayacağı ihtilafı.',
    introProse:
      '"Katil mirasçı olamaz" hadisi ve Mecelle md. 99 ("Bir kimse bir şeyi vaktinden evvel isticâl eyler ise mahrumiyetle muâteb olur") kaidesi gereği, murisini haksız ve kasten öldüren kimsenin mirastan mahrum olacağı ittifakla sabittir. Ancak kasıtsız hata (örneğin bir trafik kazasında sürücü olan oğlun babasının vefatına sebebiyet vermesi) hâlinde dört mezhep belirgin biçimde ayrışmaktadır.',
    quote: [
      'Bir kimse bir şeyi vaktinden evvel acele ederek (gayrimeşru yolla) elde etmeye kalkışırsa, ondan mahrum bırakılmakla cezalandırılır.',
      'Mecelle-i Ahkâm-ı Adliyye, md. 99',
    ],
    texts: [
      [
        'Hadis',
        'Tirmizî, Ferâiz, 17; İbn Mâce, Ferâiz, 8',
        'Katil için (öldürdüğü murisin terekesinden) hiçbir miras payı yoktur (Leyse li’l-kâtil şey’ün).',
      ],
      [
        'İcmâ / Eser',
        'İbn Münzir, el-İcmâ’, s. 73',
        'Fakihler, murisini kasten ve haksız yere öldüren kimsenin ona mirasçı olamayacağı hususunda icmâ etmiştir.',
      ],
    ],
    hanefi: [
      'Kısas veya keffâret gerektiren doğrudan öldürmeler (kasıt, şibh-i amd, hata ve hata hükmündeki fiiller) mirasa engeldir; dolaylı sebebiyet (tesebbüb) ve meşru müdafaa ise engel değildir.',
      'Hanefî mezhebinde doğrudan (mübâşir) öldürme kasıtsız bile olsa mirasa mânidir; ancak kuyu kazma gibi dolaylı sebebiyet (tesebbüb) veya çocuğun/akıl hastasının fiili mirastan mahrumiyet doğurmaz.',
      '"Katil mirasçı olamaz" hadisi ve cezaî sorumluluk (kısas/keffâret) ölçütü.',
      'Kastın gizlenmesi ihtimaline karşı (sedd-i zerâi’) doğrudan fiili kapsar, dolaylı sebebiyeti ayırır.',
      'Serahsî, el-Mebsût, XXX, 42–45; Secâvendî, es-Sirâciyye, s. 9.',
    ],
    safii: [
      'En sıkı yaklaşım: Haklı-haksız, kasıtlı-hatalı, doğrudan veya dolaylı her türlü öldürme mutlak surette mirasa engeldir.',
      'İmam Şâfiî hadisin lafzını ("el-kâtil") umumî olarak değerlendirir; hataen öldüren kişi, çocuk ve hatta meşru hak kullanımıyla ölüme yol açan dahi miras alamaz.',
      'Hadisin mutlak ve umumî lafzı ile öldürmeye karşı azamî caydırıcılık.',
      'Miras uğruna suistimal kapısını hiçbir istisnaya yer bırakmadan kapatır.',
      'Nevevî, Ravdatü’t-Tâlibîn, VI, 8–10.',
    ],
    maliki: [
      'Sadece kasten ve haksız yere öldürme (amd-i udvân) mirasa engeldir; hata ile (taksirle) öldüren mirasçı olur, yalnızca kendisinin sebep olduğu diyete ortak olamaz.',
      'İmam Mâlik, mirastan mahrumiyetin "vaktinden evvel isticâl" (mirası erkenden ele geçirme suistimali) cezası olduğunu, dolayısıyla kastı bulunmayan hatalı failin (örneğin kaza yapan sürücünün) mirastan mahrum edilmemesi gerektiğini belirtir.',
      'Kasıt-hata ayrımı ve "Hata ile yaptıklarınızda size günah yoktur" (Ahzâb 33/5) ilkesi.',
      'Özellikle modern trafik ve iş kazalarında kasıtsız olarak yakınının vefatına sebep olan kişinin çifte mağduriyetini önleyen en hakkaniyetli yaklaşımdır.',
      'İmam Mâlik, el-Muvatta, Ukûl, 12; Derdîr, eş-Şerhu’l-Kebîr, IV, 485.',
    ],
    hanbeli: [
      'Kısas, diyet veya keffâret gerektiren haksız öldürmeler (kasıt, hata, tesebbüb) mirasa engeldir; meşru müdafaa veya görev icabı haklı öldürme ise engel değildir.',
      'Hanbelî mezhebi, öldürmenin tazmin veya ceza doğurup doğurmamasına (mazmûn olup olmamasına) bakar.',
      'Hadisin genel hükmü ile haksızlık/tazmin (damân) şartının birleştirilmesi.',
      'Haklı fiilleri korurken hukuken kusurlu bütün öldürmeleri miras dışı bırakır.',
      'İbn Kudâme, el-Muğnî, VI, 294–299.',
    ],
    contemporaryNote:
      'Modern İslam miras kanunları (Mısır, Suriye, Ürdün, Fas) ve çağdaş fetva kurulları, özellikle trafik kazaları gibi kasıtsız olaylarda adaleti sağlamak için Mâlikî mezhebinin "yalnızca kasten ve haksız öldürme mirasa engeldir" görüşünü benimsemektedir.',
    kaideIds: ['kaide-2', 'kaide-92', 'kaide-99'],
  }),

  buildMesele({
    id: 'din-ayriliginin-mirasa-etkisi',
    code: 'MRS-09',
    title: 'Din Ayrılığının (İhtilâfü’d-Dîn) Mirasa Etkisi ve Gayrimüslim Yakına Vasiyet',
    arabicTitle: 'اختلاف الدين في الميراث والوصية لغير المسلم',
    domain: 'Miras Hukuku',
    summary:
      'Müslüman ile gayrimüslim akrabalar arasında karşılıklı kanunî mirasçılığın (tevarüs) hükmü ile terekenin üçte biri (1/3) sınırında vasiyet veya sağlığında hibe yoluyla gayrimüslim yakınların gözetilmesi meselesi.',
    introProse:
      'İslam miras hukukunda mirasçılık, sadece kan bağından ibaret değil aynı zamanda ortak hukukî-dinî dayanışma (velâyet ve nusret) sorumluluğuna dayalı bir kurumdur. Bu sebeple dört mezhep, sahih hadis uyarınca Müslüman ile gayrimüslim arasında doğrudan mirasçılık olmayacağında ittifak etmiş; buna karşılık insanî ve ailevî vefa gereği gayrimüslim anne-baba, eş veya akrabaya 1/3 sınırında vasiyet bırakılmasını caiz görmüştür.',
    quote: [
      'Din ayrılığı kanunî mirasçılığa engeldir; ancak Müslümanın gayrimüslim anne-babasına veya eşine iyilik etmesi, sağlığında hibe yapması ve malının üçte birini vasiyet etmesi meşrudur.',
      'İbn Kudâme, el-Muğnî, VI, 122 ve 293',
    ],
    texts: [
      [
        'Hadis',
        'Buhârî, Ferâiz, 26; Müslim, Ferâiz, 1',
        'Müslüman kâfire, kâfir de Müslümana mirasçı olamaz (Lâ yerisü’l-müslimü’l-kâfira ve lâ’l-kâfirü’l-müslime).',
      ],
      [
        'Ayet',
        'Mümtehine Sûresi, 60/8',
        'Allah, din konusunda sizinle savaşmayan ve sizi yurtlarınızdan çıkarmayan kimselere iyilik etmenizi ve onlara adaletli davranmanızı yasaklamaz.',
      ],
    ],
    hanefi: [
      'Müslüman ile gayrimüslim birbirine kanunen mirasçı olamaz; ancak Müslümanın gayrimüslim yakınına terekesinin 1/3’üne kadar vasiyet etmesi tamamen caizdir.',
      'Hanefî mezhebi hadisin kesin lafzıyla karşılıklı mirasçılığı men eder; bununla birlikte Ehl-i kitap eş veya gayrimüslim anne-babanın geçim güvencesinin vasiyet ve hibe yoluyla sağlanabileceğini vurgular.',
      'Buhârî ve Müslim hadisi ile Mümtehine 60/8’in iyilik ve adalet emri.',
      'Mirasçılık şartı olan dinî velâyeti korurken ailevî vefa ve insânî adaleti vasiyetle temin eder.',
      'Serahsî, el-Mebsût, XXX, 30–34; Kâsânî, Bedâiu’s-Sanâi’, VII, 340.',
    ],
    safii: [
      'Din ayrılığı iki taraflı kesin miras engelidir; harbî olmayan gayrimüslim akrabaya 1/3 sınırında vasiyet ve hibe ise sahihtir.',
      'Şâfiî mezhebi, Müslümanın gayrimüslim yakınına mirasçı olamayacağı konusunda icmâ bulunduğunu kaydeder.',
      'Sahih hadis ve sahâbe uygulaması.',
      'Hukukî miras düzeni ile ahlâkî sıla-i rahim alanı birbirinden ayrılır.',
      'Nevevî, el-Mecmû’, XVI, 145.',
    ],
    maliki: [
      'Karşılıklı mirasçılık caiz değildir; ancak gayrimüslim eşe veya anne-babaya terekenin üçte biri içinde vasiyet bırakmak caiz ve teşvik edilen bir iyiliktir.',
      'Mâlikî mezhebi, bilhassa Ehl-i kitap kadınla evli olan Müslüman erkeğin, vefatı hâlinde eşinin mağdur olmaması için 1/3 vasiyet hakkını kullanabileceğini belirtir.',
      'Sahih hadis ve sıla-i rahim maslahatı.',
      'Karma evliliklerde ve sonradan ihtida edenlerin aile ilişkilerinde zararı önler.',
      'Derdîr, eş-Şerhu’l-Kebîr, IV, 434 ve 485.',
    ],
    hanbeli: [
      'Mezhebin meşhur görüşüne göre iki taraf da birbirine mirasçı olamaz; vasiyet ve hibe caizdir. Ancak İbn Teymiyye ve İbn Kayyim, bazı sahâbîlerden (Muâz b. Cebel, Muâviye) nakledilen görüşle Müslümanın gayrimüslim yakınına mirasçı olabileceğini tercih etmiştir.',
      'Dört mezhep ana gövdesi karşılıklı engelde birleşirken, Hanbelî çizgisindeki bu fer’î tartışma çağdaş Batı ülkelerinde yaşayan mühtedîler bağlamında sıkça incelenmektedir.',
      'Buhârî hadisi; İbn Teymiyye’de ise "İslam yücedir, üstüne çıkılmaz" prensibi.',
      'Dört mezhep ittifakı esas olmakla birlikte vasiyet mekanizması her iki taraf için fiilî çözüm üretir.',
      'İbn Kudâme, el-Muğnî, VI, 292; İbn Kayyim, Ahkâmü Ehli’z-Zimme, II, 853.',
    ],
    contemporaryNote:
      'Avrupa Fetva ve Araştırma Konseyi (ECFR) ve uluslararası fıkıh kurulları, Müslüman olmayan ülkelerde yaşayan Müslümanların gayrimüslim eş veya ebeveynlerinin mağdur olmaması için 1/3 sınırında resmî vasiyet düzenlemelerini önemle tavsiye etmektedir.',
    kaideIds: ['kaide-14', 'kaide-20', 'kaide-57'],
  }),

  buildMesele({
    id: 'cenin-ve-mefkudun-mirasi',
    code: 'MRS-10',
    title: 'Cenin (Doğmamış Çocuk) ve Mefkûd (Kayıp Kişi) İçin Tereke İhtiyatı',
    arabicTitle: 'ميراث الحمل والمفقود والاحتياط في التركة',
    domain: 'Miras Hukuku',
    summary:
      'Muris vefat ettiğinde anne karnında bulunan ceninin ve hayatta olup olmadığı bilinmeyen kayıp (mefkûd) mirasçının payının tereke taksiminde nasıl ihtiyatla ayrılacağı meselesi.',
    introProse:
      'Mirasçılığın temel şartlarından biri, mirasçının murisin vefatı anında hakikaten veya hükmen hayatta olmasıdır. Anne karnındaki cenin sağ doğması şartıyla mirasçıdır; kendisinden haber alınamayan kayıp (mefkûd) kişi ise istishâb delili gereği hâkim ölümüne hükmedinceye kadar hayatta kabul edilir. Bu iki durumda tereke paylaşımı bekletilebilir veya diğer mirasçılara kesin hak ettikleri en az pay verilip cenin/mefkûd için en yüksek ihtimal ihtiyatla emanette tutulur.',
    quote: [
      'Bir şeyin bulunduğu hâl üzere kalması asıldır (İstishâb); mefkûd hayatta kabul edilir, ancak başkasına mirasçı olması için hayatının kesinleşmesi beklenir.',
      'Mecelle md. 5 ve Serahsî, el-Mebsût, XI, 35',
    ],
    texts: [
      [
        'Hadis',
        'Ebû Dâvûd, Ferâiz, 15; İbn Mâce, Ferâiz, 17',
        'Doğan çocuk ses çıkarırsa (istihlâl / canlılık belirtisi gösterirse) mirasçı olur.',
      ],
      [
        'İcmâ / Eser',
        'İbn Münzir, el-İcmâ’, s. 72',
        'Fakihler, murisin ölümü anında mevcut olup sonradan sağ doğan ceninin mirasçı olacağında icmâ etmiştir.',
      ],
    ],
    hanefi: [
      'Cenin için en yüksek ihtimalli (bir erkek veya bir kız çocuğundan hangisi fazla pay alıyorsa) pay ayrılır; mefkûd ise istishâb gereği kendi malında hayatta sayılır, başkasının terekesindeki payı ise akıbeti belli oluncaya kadar emanette tutulur.',
      'Hanefî mezhebi istishâbı savunma delili (hüccet-i dâfia) saydığı için mefkûdun kendi malı paylaştırılmaz; başkasından düşecek miras payı ise kesinleşinceye kadar yed-i eminde bekletilir.',
      'İstihlâl hadisi ve istishâb-ı hâl (Mecelle md. 4–5).',
      'Hem mevcut mirasçıların hakkını bekletmeden teslim eder hem de doğmamış veya kayıp kişinin hakkını tam güvenceye alır.',
      'Secâvendî, es-Sirâciyye, s. 46–50; İbn Âbidîn, Reddü’l-Muhtâr, VI, 795.',
    ],
    safii: [
      'Cenin konusunda ikiz/çoğul gebelik ihtimali de gözetilerek doğumun beklenmesi evlâ görülür; dağıtım yapılırsa diğer mirasçılara kesin en düşük pay (el-yakin) verilir, geri kalanı bekletilir.',
      'Şâfiî mezhebinde mefkûd hakkında hâkim ictihadına göre ölüm karinesi oluşuncaya kadar payı emanette tutulur.',
      'Yakîn-şek dengesi (el-yakîn lâ yezûlü bi’ş-şek) ve ihtiyat ilkesi.',
      'Cenin sayısının klasik dönemde bilinememesi sebebiyle en yüksek ihtiyat uygulanmıştır.',
      'Nevevî, Ravdatü’t-Tâlibîn, VI, 63–69.',
    ],
    maliki: [
      'Cenin doğuncaya kadar tereke taksimi ertelenir; mefkûd için ise savaş/afet gibi ölüm tehlikesi bulunan durumlarda kısa süre (1–4 yıl), olağan kaybolmada hâkim takdiri ve araştırma sonrası gaiplik hükmü verilir.',
      'Mâlikî mezhebi, mefkûdun bekleme süresinde aile ve terekenin süresiz kilitlenmesini önleyen en pratik ve gerçekçi ölçüleri geliştirmiştir.',
      'Hz. Ömer’in kayıp kişi hakkındaki 4 yıl tatbikatı ve zararın izalesi (Mecelle md. 20).',
      'Terekenin ve ailenin yıllarca muallakta kalmasından doğacak zararı önler.',
      'Derdîr, eş-Şerhu’l-Kebîr, IV, 482–484.',
    ],
    hanbeli: [
      'Cenin için en yüksek ihtimalli (iki erkek veya iki kız) pay ayrılır; mefkûd için ölüm tehlikesi yüksek durumlarda (savaş, gemi batması vb.) 4 yıl, olağan durumlarda hâkim araştırmasıyla gaiplik hükmü verilir.',
      'Hanbelî mezhebi de Mâlikîler gibi tehlike durumuna göre bekleme süresini kısa tutarak mirasçıların mağduriyetini sınırlar.',
      'Hz. Ömer’in uygulaması ve yakîn-ihtiyat dengesi.',
      'Hukuk güvenliği ile pratik adalet arasında dengeli süreler belirler.',
      'İbn Kudâme, el-Muğnî, VI, 252–264.',
    ],
    contemporaryNote:
      'Modern tıp (ultrasonografi ile cenin sayısının ve cinsiyetinin kesin tespiti) sayesinde cenin payı bugün kolayca belirlenmekte; mefkûd konusunda ise Mâlikî-Hanbelî yaklaşımına paralel olarak modern medenî hukuktaki gaiplik kararları esas alınmaktadır.',
    kaideIds: ['kaide-4', 'kaide-5', 'kaide-10', 'kaide-75'],
  }),

  buildMesele({
    id: 'hayatta-mal-paylastirma-ve-cocuklar-arasi-esitlik',
    code: 'MRS-11',
    title: 'Hayatta İken Çocuklara Mal Paylaştırma (Hibe) ve Eşitlik Yükümlülüğü',
    arabicTitle: 'التسوية بين الأولاد في العطية والهبة حال الحياة',
    domain: 'Miras Hukuku',
    summary:
      'Anne-babanın vefatından önce sağlığında malını çocukları arasında paylaştırmasının (hibe) miras hukukuyla ilişkisi, kız-erkek eşitliğinin hükmü ve kız çocuklarını mirastan mahrum bırakmak için yapılan muvazaalı devirlerin geçersizliği.',
    introProse:
      'Uygulamada en sık karşılaşılan miras uyuşmazlıklarından biri, ebeveynin sağlığında mallarını çocuklarından yalnızca bir kısmına (özellikle sadece erkek çocuklara) devretmesidir. İslam hukuku, kişinin sağlığında malında tasarruf hakkını tanımakla birlikte, çocukları arasında haksız ayrımcılık yapmasını Nu’mân b. Beşîr hadisiyle yasaklamış; miras kaçırma kastıyla yapılan göstermelik (muvazaalı) satışları ise Mecelle md. 3 gereği bâtıl veya haksız saymıştır.',
    quote: [
      'Allah’tan korkun ve çocuklarınız arasında (bağış ve hibede) adaleti/eşitliği gözetin! Ben zulme şahitlik etmem.',
      'Hz. Peygamber (s.a.v.) — Buhârî, Hibe, 12–13; Müslim, Hibât, 13',
    ],
    texts: [
      [
        'Hadis',
        'Buhârî, Hibe, 13; Müslim, Hibât, 13',
        'Beşîr b. Sa’d sadece bir oğluna bağış yapıp Hz. Peygamber’i şahit tutmak isteyince: "Bütün çocuklarına aynısını verdin mi?" diye sordu; "Hayır" deyince "Öyleyse geri al, ben zulme şahit olmam" buyurdu.',
      ],
      [
        'Hadis',
        'Beyhakî, es-Sünenü’l-Kübrâ, VI, 177',
        'Çocuklarınıza bağışta bulunurken aralarında eşit davranın; eğer birini üstün tutacak olsaydım kadınları (kız çocuklarını) üstün tutardım.',
      ],
    ],
    hanefi: [
      'Sağlıktaki hibede çocuklar arasında kız-erkek eşitliği gözetmek kuvvetli sünnet/müstehaptır (İmam Ebû Yûsuf’a göre miras kaçırma niyeti varsa vaciptir); meşru sebep olmaksızın birini mahrum etmek tahrîmen mekruh/günahtır.',
      'Hanefî mezhebinde (İmam Muhammed’in tercihi ve müftâ bih) hibe mirastan farklı olduğundan kız ve erkek çocuklara eşit verilmesi esastır; ancak miras kaçırma kastıyla yapılan haksız devir hukuken geçerli görülse de ağır dinî vebal doğurur.',
      'Nu’mân b. Beşîr hadisi ve "Hibede kız-erkek eşitliği" (Ebû Yûsuf tercihi).',
      'Kişinin sağlığındaki mülkiyet serbestisi ile aile içi adalet ve sıla-i rahim dengelenir.',
      'İbn Âbidîn, Reddü’l-Muhtâr, V, 696; Kâsânî, Bedâiu’s-Sanâi’, VI, 127.',
    ],
    safii: [
      'Çocuklara yapılan bağışlarda kız ve erkek arasında mutlak eşitlik gözetmek sünnettir; haklı bir ihtiyaç/mazeret olmaksızın ayrım yapmak mekruhtur.',
      'Şâfiî mezhebi, sağlığında yapılan hibenin miras olmadığını, bu yüzden kız ve erkeğe eşit pay verilmesinin en faziletli olduğunu belirtir.',
      'Nu’mân b. Beşîr hadisi ve Hz. Peygamber’in "geri al" tavsiyesi.',
      'Kardeşler arasında kin ve kırgınlık oluşmasını (sedd-i zerâi’) önler.',
      'Nevevî, Ravdatü’t-Tâlibîn, V, 378.',
    ],
    maliki: [
      'Çocuklar arasında adaletli davranmak esastır; bütün malını bir çocuğa verip diğerlerini mahrum bırakmak haram/caiz değildir, ancak belirli bir çocuğa gerçek ihtiyacı (hastalık, ilim, geçim darlığı) sebebiyle makul destek verilebilir.',
      'Mâlikî mezhebi, bilhassa mirasçıları mahrum bırakmaya yönelik muvazaalı satış ve bağışları sedd-i zerâi’ ilkesiyle şiddetle reddeder.',
      'Nu’mân b. Beşîr hadisi ve sedd-i zerâi’ prensibi.',
      'Hukukî biçim arkasına saklanarak miras hukukunun dolanılmasına engel olur.',
      'Derdîr, eş-Şerhu’l-Kebîr, IV, 106.',
    ],
    hanbeli: [
      'Çocuklar arasında bağışta adaletli davranmak farzdır (vâcip); haksız yere bir çocuğa fazla verilirse diğerlerine de denkleştirilmesi veya hibenin geri alınması gerekir.',
      'İmam Ahmed b. Hanbel, Hz. Peygamber’in ayrımcılığı açıkça "cevr" (zulüm) diye nitelemesine dayanarak adaleti bağlayıcı bir yükümlülük kabul eder; ancak Hanbelîler ölçüyü miras oranına (2:1) göre belirlerken İbn Teymiyye ihtiyaca göre dengeyi gözetir.',
      '"Ben zulme şahitlik etmem" hadisinin zâhirî vücûb delaleti.',
      'Aile içi adaleti salt ahlâkî tavsiye değil bağlayıcı hukuk kuralı hâline getirir.',
      'İbn Kudâme, el-Muğnî, VI, 52–56.',
    ],
    contemporaryNote:
      'Diyanet İşleri Yüksek Kurulu ve çağdaş fetva mercileri, anne-babanın sağlığında mal paylaştırması hâlinde kız-erkek ayrımı yapmadan eşit davranması gerektiğini, kız çocuklarını mirastan mahrum etmek amacıyla tapuda göstermelik satış (muris muvazaası) yapılmasının kesinlikle haram ve kul hakkı ihlali olduğunu vurgulamaktadır.',
    kaideIds: ['kaide-2', 'kaide-3', 'kaide-19', 'kaide-57'],
  }),

  buildMesele({
    id: 'maraz-i-mevt-tasarruflari-ve-far-talaki',
    code: 'MRS-12',
    title: 'Ölüm Hastalığında (Maraz-ı Mevt) Tasarruflar ve Miras Kaçırmak İçin Boşama (Fâr Talâkı)',
    arabicTitle: 'تصرفات المريض مرض الموت وطلاق الفارّ',
    domain: 'Miras Hukuku',
    summary:
      'Ölüm döşeğindeki hastanın yaptığı bağış/satışların terekenin 1/3’ü ile sınırlandırılması ve eşini mirastan mahrum bırakmak amacıyla ölüm hastalığında boşayan kocanın (talâku’l-fâr) ardından boşanan kadının miras hakkı.',
    introProse:
      'Kişinin ölümüyle sonuçlanan ağır hastalık (maraz-ı mevt) dönemine girildiğinde, alacaklıların ve mirasçıların tereke üzerindeki hakkı fiilen taalluk etmeye başlar. Bu sebeple hastanın karşılıksız bağışları (hibe, ibra, piyasa değerinin çok altında satış) vasiyet hükmünde sayılarak terekenin 1/3’ü ile sınırlandırılır. Aynı şekilde koca, ölüm hastalığında eşini mirastan mahrum etmek için bâin talâkla boşarsa, Mecelle md. 99 ve sedd-i zerâi’ gereği kadının miras hakkı korunur.',
    quote: [
      'Kötü niyetle eşini mirastan mahrum etmek için ölüm hastalığında boşayan kimsenin maksadı kendisine tersine çevrilir ve kadın mirasçı olmaya devam eder.',
      'Hz. Osman’ın Abdurrahman b. Avf davasındaki hükmü (Muvatta, Talâk, 17)',
    ],
    texts: [
      [
        'İcmâ / Eser',
        'Muvatta, Talâk, 17; Beyhakî, es-Sünenü’l-Kübrâ, VII, 362',
        'Abdurrahman b. Avf (r.a.) ölüm hastalığında hanımı Tümâdır’ı boşayıp vefat edince, Hz. Osman (r.a.) kadını ona mirasçı kıldı.',
      ],
      [
        'Hadis',
        'İbn Mâce, Vesâyâ, 5; Ebû Dâvûd, Büyû’, 71',
        'İslam’da zarar vermek de zarara zararla karşılık vermek de yoktur; ölüm hastalığındaki teberru vasiyet (1/3) hükmündedir.',
      ],
    ],
    hanefi: [
      'Maraz-ı mevtte yapılan teberrular terekenin 1/3’ünden geçerlidir; ölüm hastalığında eşini bâin talâkla boşayan koca, kadının iddeti bitmeden vefat ederse kadın mirasçı olur.',
      'Hanefî mezhebinde kocanın kötü niyetine (mirastan kaçırma) karşı kadının hakkı iddet süresince korunur; ancak boşama kadının talebiyle (muhâlaa) olmuşsa mirasçılık doğmaz.',
      'Hz. Osman ve Hz. Ömer’in uygulamaları, Mecelle md. 99 ve md. 1595 (maraz-ı mevt tanımı).',
      'Hem kocanın mirastan kaçırma hilesini engeller hem de iddet bitimiyle evlilik bağının kesin sona ermesi kuralını korur.',
      'Serahsî, el-Mebsût, VI, 128–134; Ali Haydar Efendi, Dürerü’l-Hükkâm, IV, 114.',
    ],
    safii: [
      'Maraz-ı mevtte yapılan bağışlar 1/3 vasiyet sınırına tabidir; ancak İmam Şâfiî’nin cedîd (son) görüşüne göre bâin talâkla evlilik tamamen bittiğinden kadın artık mirasçı olamaz.',
      'Şâfiî mezhebi teberrular konusunda diğer mezheplerle ittifak hâlindedir; fâr talâkında ise kadîm görüşte mirasçılığı kabul ederken cedîd görüşte zahirî nikâh bağının kopmasını esas almıştır.',
      'Nikâh akdinin bâin talâkla sona ermesi ve zahirî hukukî statünün esas alınması.',
      'Hukukî hükümleri gizli niyet varsayımına değil, objektif evlilik bağının varlığına dayandırır.',
      'Nevevî, Ravdatü’t-Tâlibîn, VIII, 122.',
    ],
    maliki: [
      'Ölüm hastalığındaki bağışlar 1/3 ile sınırlıdır; fâr talâkında ise kadın iddeti bitse ve hatta başka biriyle evlense bile o hastalıktan ölen kocasına mirasçı olur.',
      'Mâlikî mezhebi, kötü niyetli boşama hilesini (sedd-i zerâi’) en güçlü biçimde cezalandırarak kadının miras hakkını iddetle sınırlamaz.',
      'Hz. Osman’ın Tümâdır’ı iddeti bittikten sonra dahi mirasçı kılması ve sedd-i zerâi’.',
      'Hukukun arkasından dolanarak eşin saklı miras hakkını gasp etme girişimini tamamen etkisiz kılar.',
      'İmam Mâlik, el-Muvatta, Talâk, 17; Derdîr, eş-Şerhu’l-Kebîr, II, 412.',
    ],
    hanbeli: [
      'Maraz-ı mevt bağışları 1/3’ü aşamaz; fâr talâkında kadın başka bir erkekle evlenmediği sürece iddeti bitmiş olsa dahi mirasçı olur.',
      'Hanbelî mezhebi, kadının yeniden evlenmemesi kaydıyla miras hakkını koruyarak Hanefî ile Mâlikî görüşü arasında dengeli bir orta yol izler.',
      'Hz. Osman uygulaması, sedd-i zerâi’ ve yeni evlilikle önceki bağın fiilen sona ermesi.',
      'Kötü niyetli boşamayı önlerken kadının yeni bir evlilik kurmasıyla doğacak çifte miras çelişkisini giderir.',
      'İbn Kudâme, el-Muğnî, VI, 281–286.',
    ],
    contemporaryNote:
      'Mecelle’nin 1595–1605. maddelerinde kanunlaşan "maraz-ı mevt" (ölüm hastalığı) ölçütleri, bugün de miras hukukunda murisin vefat öncesi muvazaalı devirlerinin iptali ve aile haklarının korunmasında temel fıkhî referans olarak kullanılmaktadır.',
    kaideIds: ['kaide-2', 'kaide-3', 'kaide-30', 'kaide-99'],
  }),
];
