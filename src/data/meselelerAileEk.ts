import type { FiqhMesele } from '../types/fiqh';
import { buildMesele } from './meseleBuilder';

export const MESELELER_AILE_EK: FiqhMesele[] = [
  buildMesele({
    id: 'nikahta-sahitlik-ve-ilan',
    code: 'FIK-72',
    title: 'Nikâh Akdinde Şahitlik Şartı mı Yoksa Evliliğin İlanı mı Esastır?',
    arabicTitle: 'الإشهاد على عقد النكاح أم الإعلان في المذاهب الأربعة',
    domain: 'Aile Hukuku',
    summary:
      'Nikâhın sahih olması için akit esnasında iki şahidin hazır bulunmasının mı, yoksa Mâlikî mezhebindeki gibi evliliğin toplumca bilinmesinin (ilan) mi şart olduğu.',
    introProse:
      'İslam aile hukuku evliliği gizli ilişkilerden ayırmak için şahitlik (işhâd) ve ilanı esas almıştır. Ancak akit anında iki şahidin hazır bulunmasının sıhhat rüknü olup olmadığı ve kadınların nikâhta şahitlik ehliyeti konusunda dört mezhep önemli nüanslar ortaya koymuştur.',
    quote: [
      'Nikâhı ilan ediniz, mescitlerde kıyınız ve onun için def çalınız.',
      'Tirmizî, Nikâh, 6; İbn Mâce, Nikâh, 20',
    ],
    texts: [
      ['Hadis', 'Tirmizî, Nikâh, 14', 'Veli ve iki âdil şahit olmaksızın nikâh sahih olmaz.'],
      ['Hadis', 'Tirmizî, Nikâh, 6', 'Helâl (evlilik) ile haram arasındaki ayırıcı sınır, evliliğin duyurulması ve ilan edilmesidir.'],
    ],
    hanefi: [
      'Akit meclisinde 2 erkek veya 1 erkek + 2 kadın şahit şarttır; adalet vasfı şart değildir.',
      'Hanefîlere göre nikâh akdi sırasında müslüman, akıl-bâliğ iki erkek veya bir erkek ile iki kadın şahidin hazır bulunması sıhhat şartıdır; şahitlerin fâsık olmaması (adalet) şart koşulmaz.',
      'Bakara 2/282’deki "iki erkek, yoksa bir erkek ve iki kadın" şahitlik ölçüsü ve "şahitsiz nikâh olmaz" hadisi.',
      'Nikâhta şahitlik hem ilanı hem de nesep ve mehir haklarının ispatını sağlar; fâsıkın da şahitliği akdi kurar.',
      'Merğînânî, el-Hidâye, I, 185; Kâsânî, II, 252.',
    ],
    safii: [
      'Akit anında iki âdil erkek müslüman şahit şarttır; kadın şahit nikâhta geçerli değildir.',
      'Şâfiî mezhebine göre nikâhın sahih olması için bizzat akit meclisinde işiten, gören, hür, müslüman ve âdil iki erkek şahit bulunmalıdır; kadınların şahitliğiyle nikâh kurulmaz.',
      '"Veli ve iki âdil şahit olmadan nikâh olmaz" hadisi ve Zührî’nin "nikâhta kadın şahitliği caiz değildir" rivayeti.',
      'Nikâh, malî akitlerden farklı olarak nesep ve ırz hukukunu ilgilendirdiği için en yüksek şahitlik standardı aranır.',
      'Nevevî, el-Mecmû’, XVI, 175–186.',
    ],
    maliki: [
      'Akit anında şahitlik şart değil menduptur; asıl sıhhat şartı zifaftan önce evliliğin ilanıdır.',
      'Mâlikî mezhebine göre nikâh akit anında şahitsiz kıyılıp zifaftan önce iki âdil şahitle veya düğün/ilanla topluma duyurulursa sahih olur; gizli tutma (sır nikâhı) şartı ise nikâhı batıl kılar.',
      '"Nikâhı ilan ediniz" hadisi ve Medine ehlinin gizli nikâhı (nikâhu’s-sırr) kesinlikle reddetmesi.',
      'Şahitliğin gayesi gizliliği ortadan kaldırmaktır; toplumun bilmesi (ilan) bu gayeyi iki şahitten daha güçlü sağlar.',
      'Desûkî, Hâşiye, II, 216–218; İbn Rüşd, II, 17.',
    ],
    hanbeli: [
      'Akit anında iki âdil erkek müslüman şahit sıhhat şartıdır.',
      'Hanbelî mezhebi de Şâfiîler gibi akit meclisinde iki âdil erkek müslüman şahidin hazır bulunmasını sıhhat şartı kabul eder; gizli tutulması şahit olsa bile mekruhtur.',
      'İbn Abbas ve Hz. Âişe’den nakledilen "iki âdil şahit olmadan nikâh olmaz" hadisi.',
      'Şahitlik hem akdin ciddiyetini hem de ileride inkâr ihtimaline karşı kadın ve çocuk haklarını güvence altına alır.',
      'İbn Kudâme, el-Muğnî, IX, 347–351.',
    ],
    contemporaryNote:
      'Resmî nikâh memuru ve şahitler huzurunda yapılan tescil ile aile çevresine duyuru, dört mezhebin hem şahitlik hem de ilan şartlarını bir arada yerine getiren en güvenli uygulamadır; gizli/kayıtsız nikâhlar kadın ve nesep haklarını zedelediği için çağdaş kurullarca reddedilir.',
    kaideIds: ['kaide-19', 'kaide-36', 'kaide-76'],
  }),
  buildMesele({
    id: 'nikahta-kefaet-denklik',
    code: 'FIK-73',
    title: 'Evlilikte Denklik (Kefâet) Şartının Kapsamı ve Hukukî Sonucu',
    arabicTitle: 'الكفاءة في النكاح ومعاييرها بين المذاهب',
    domain: 'Aile Hukuku',
    summary:
      'Evlilikte eşler arasında aranan denkliğin (kefâet) yalnız din ve ahlâkta mı yoksa soy, meslek ve malî güçte de mi geçerli olduğu ve sıhhat mi yoksa lüzum şartı mı sayıldığı.',
    introProse:
      'İslam hukuku, evliliğin huzur ve sürekliliğini korumak amacıyla "kefâet" (denklik) kurumunu geliştirmiştir. Dört mezhep denkliğin erkek tarafında (kadına denk olması) aranacağında hemfikirdir; ancak hangi kriterlerin kefâete dâhil olduğu konusunda Mâlikîlerin yalnızca din ve ahlâkı esas alması ile Hanefîlerin sosyoekonomik örfü dikkate alması arasında belirgin bir metodoloji farkı vardır.',
    quote: [
      'Allah katında en üstününüz takvaca en ileri olanınızdır.',
      'Hucurât Sûresi, 49/13',
    ],
    texts: [
      ['Ayet', 'Hucurât Sûresi, 49/13', 'Şüphesiz Allah katında en değerli olanınız, O’na karşı gelmekten en çok sakınanızdır.'],
      ['Hadis', 'Tirmizî, Nikâh, 3', 'Dininden ve ahlâkından razı olduğunuz bir kimse size dünür gelirse onu evlendirin.'],
    ],
    hanefi: [
      'Din, ahlâk, malî güç (mehir ve nafaka) ve örfî meslek/soy denkliği lüzum şartıdır.',
      'Hanefî mezhebine göre kefâet nikâhın sıhhat değil lüzum (bağlayıcılık) şartıdır; yetişkin kadın velisinden izinsiz kendine denk olmayan biriyle evlenirse velinin hâkime başvurarak fesih isteme hakkı vardır.',
      'Örfî uyumsuzlukların boşanmaya ve aile huzursuzluğuna yol açmasını önleme maslahatı.',
      'Kefâet, kadının ve ailesinin örfen mağdur olmasını önleyen koruyucu bir denetim mekanizmasıdır; rıza varsa düşer.',
      'Merğînânî, el-Hidâye, I, 196–198; Kâsânî, II, 317.',
    ],
    safii: [
      'Din/iffet, kusurdan selâmet, soy ve meslek denkliği aranır; ancak malî zenginlik şart değildir.',
      'Şâfiî mezhebine göre kefâet kadının ve velilerin hakkıdır; mal zenginliği gelip geçici olduğu için kefâet ölçüsü sayılmaz, fakat dinî salâh ve toplumsal saygınlık gözetilir. Kadın ve veli razıysa denk olmayanla evlilik sahihtir.',
      'Hz. Peygamber’in din ve ahlâkı öne çıkaran tavsiyeleri ile örfî uyum ilkesi.',
      'Kefâet şer’î bir engel değil, tarafların rızasıyla düşebilen koruyucu bir haktır.',
      'Nevevî, Ravdatü’t-Tâlibîn, VII, 76–82.',
    ],
    maliki: [
      'Kefâette yalnız dinî salâh (dindarlık/ahlâk) ve ağır ayıplardan selâmet aranır; soy ve mal ölçüt değildir.',
      'Mâlikî mezhebi İslam’ın eşitlik ilkesini doğrudan esas alır: Müslüman, iffetli ve evliliğe engel ağır kusuru bulunmayan her erkek her müslüman kadına denktir; soy, zenginlik veya meslek üstünlüğü kefâet kriteri değildir.',
      'Hucurât 49/13 ayeti ve "Dininden ve ahlâkından razı olduğunuz kişiyi evlendirin" hadisi.',
      'İslam kabile ve sınıf ayrıcalıklarını kaldırmıştır; evlilikte tek gerçek denklik din ve güzel ahlâktır.',
      'Desûkî, Hâşiye, II, 248–250; İbn Rüşd, II, 15.',
    ],
    hanbeli: [
      'Meşhur görüşte din, soy, meslek ve malî yeterlilik gözetilir; ancak din asıl ölçüttür.',
      'Hanbelî mezhebinde kefâet lüzum şartıdır; kadın ve veliler razı olursa denk olmayanla nikâh geçerlidir. İmam Ahmed’den yalnız dinin esas olduğuna dair ikinci bir rivayet de nakledilmiştir.',
      'Hz. Ömer’in "soylu kadınları ancak denkleriyle evlendirin" sözü ile Tirmizî hadisi.',
      'Uyum ve süreklilik için örfî denklik dikkate alınır, fakat dinî denklik vazgeçilmezdir.',
      'İbn Kudâme, el-Muğnî, IX, 383–394.',
    ],
    contemporaryNote:
      'Günümüzde sınıf ve soy temelli statüler büyük ölçüde kalktığından çağdaş aile hukuku çalışmaları Mâlikî mezhebinin "din, ahlâk ve karakter uyumu" merkezli kefâet anlayışını ön plana çıkarmakta, eğitim ve kültürel uyumu ise rehberlik unsuru olarak değerlendirmektedir.',
    kaideIds: ['kaide-36', 'kaide-39', 'kaide-19'],
  }),
  buildMesele({
    id: 'mehrin-alt-siniri',
    code: 'FIK-74',
    title: 'Mehrin Asgarî Miktarı ve Eğitim/Hizmetin Mehir Olması',
    arabicTitle: 'أقل المهر وجعل تعليم القرآن أو المنفعة مهراً',
    domain: 'Aile Hukuku',
    summary:
      'Evlilikte erkeğin kadına ödemekle yükümlü olduğu mehrin şer’î bir alt sınırının bulunup bulunmadığı ve Kur’ân öğretmek gibi maddî olmayan menfaatlerin mehir sayılıp sayılmayacağı.',
    introProse:
      'Nisâ 4/4 ayetiyle kadının müstakil mülkiyet hakkı olarak sabit kılınan mehir, nikâhın zorunlu bir malî sonucudur. Mehrin bir üst sınırı olmadığında icmâ vardır; ihtilaf, alt sınırın 10 dirhem veya 3 dirhem gibi sabit bir tutar mı olduğu yoksa demir yüzük/Kur’ân öğretimi gibi her kıymetli şeyin mehir olabileceği üzerinedir.',
    quote: [
      'Kadınlara mehirlerini gönül hoşnutluğuyla (nihle olarak) veriniz.',
      'Nisâ Sûresi, 4/4',
    ],
    texts: [
      ['Ayet', 'Nisâ Sûresi, 4/24', 'Bunların dışındakileri, iffetli yaşamak ve zina etmemek şartıyla mallarınızla (bi-emvâliküm) istemeniz size helâl kılındı.'],
      ['Hadis', 'Buhârî, Nikâh, 50', 'Demir bir yüzük dahi olsa bir şey ara; (bulamayınca) "Ezberindeki Kur’ân sûrelerini öğretmen karşılığında onu sana nikâhladım."'],
    ],
    hanefi: [
      'Asgarî mehir 10 dirhem gümüştür (~29–32 g gümüş); Kur’ân öğretmek gibi ibadet menfaatleri mehir olmaz.',
      'Hanefî mezhebine göre mehrin alt sınırı 10 dirhem gümüş (veya değeri) olup bundan azı kararlaştırılırsa 10 dirheme tamamlanır. Kur’ân öğretimi gibi taat/ibadetler karşılığında ücret alınmayacağı için mehir olarak tayin edilmez (ancak mehr-i misil gerekir).',
      'Câbir’den nakledilen "On dirhemden aşağı mehir yoktur" rivayeti ve Nisâ 4/24’teki "mallarınızla" kaydı.',
      'Kadının onurunu ve malî güvencesini korumak için mehir sembolik sıfır değerine indirilemez.',
      'Merğînânî, el-Hidâye, I, 199; Kâsânî, II, 275.',
    ],
    safii: [
      'Alt sınır yoktur; alım-satıma konu olabilen her az veya çok mal ile Kur’ân öğretimi gibi menfaatler mehir olabilir.',
      'Şâfiî mezhebine göre mehrin kesin bir asgarî sınırı yoktur; değer taşıyan her mal (hatta demir yüzük) ve meşru hizmet/menfaat (Kur’ân öğretimi, meslekî hizmet) mehir olarak belirlenebilir.',
      'Buhârî’deki "demir bir yüzük dahi olsa" ve "ezberindeki Kur’ân’ı öğretme karşılığı" sahih hadisi.',
      'Evliliği kolaylaştırmak ve maddî imkânı kısıtlı gençlerin önünü açmak nebevî sünnettir.',
      'Nevevî, Ravdatü’t-Tâlibîn, VII, 250–256.',
    ],
    maliki: [
      'Asgarî mehir çeyrek dinar altın (~1,06 g) veya 3 dirhem gümüştür; menfaat tek başına mehir olmaz.',
      'Mâlikî mezhebi mehrin alt sınırını hırsızlık haddinin nisabı olan çeyrek dinar altın veya üç dirhem gümüş olarak takdir eder; bundan daha düşük bir miktar geçerli sayılmaz.',
      'Nisâ 4/24’teki "mal" kaydı ile şer’an itibar edilen en küçük mal kıymetinin çeyrek dinar olması.',
      'Mehir, evlilik akdinin ciddiyetini gösteren gerçek bir malî değer taşımalıdır.',
      'Desûkî, Hâşiye, II, 296–299; İbn Rüşd, II, 21.',
    ],
    hanbeli: [
      'Alt sınır yoktur; az da olsa mal değeri taşıyan her şey ve meşru menfaatler mehir olabilir.',
      'Hanbelî mezhebi de Şâfiîler gibi mehrin sabit bir alt sınırının bulunmadığını, demir yüzük kadar küçük bir malın ya da Kur’ân/ilim öğretimi gibi faydalı bir hizmetin mehir sayılabileceğini kabul eder.',
      'Buhârî ve Müslim’deki sahih hadis ile "En bereketli nikâh külfeti en az olandır" buyruğu.',
      'Nassın açıkça izin verdiği kolaylığı sonradan rakamsal alt sınırlarla daraltmak doğru değildir.',
      'İbn Kudâme, el-Muğnî, X, 102–109.',
    ],
    contemporaryNote:
      'Günümüzde mehir, evlilik birliği içinde kadının malî güvencesini destekleyen bir hak olduğundan, aşırı yük getirmeyen ancak kadına gerçek bir ekonomik güvence sağlayan (altın veya enflasyona dayanıklı kıymet üzerinden) makul bir tutarın belirlenmesi tavsiye edilmektedir.',
    kaideIds: ['kaide-36', 'kaide-17', 'kaide-83'],
  }),
  buildMesele({
    id: 'nikah-akdinde-kadinin-ozel-sartlari',
    code: 'FIK-75',
    title: 'Nikâh Akdinde Kadının İleri Sürdüğü Özel Şartlar (İkinci Eş Yasağı, Şehir vb.)',
    arabicTitle: 'الشروط في عقد النكاح كشرط ألا يتزوج عليها أو لا يخرجها من بلدها',
    domain: 'Aile Hukuku',
    summary:
      'Evlilik sözleşmesine kadının kendi şehrinden çıkarılmaması, çalışmasına izin verilmesi veya üzerine ikinci evlilik yapılmaması gibi şartların konulmasının geçerliliği.',
    introProse:
      'Nikâh sözleşmesi kurulurken kadının kendi lehine özel şartlar (üzerine evlenmeme, eğitimini sürdürme, aynı şehirde ikamet etme gibi) eklemesi, aile hukukundaki sözleşme özgürlüğü sınırlarının en önemli sınavıdır. Hanbelî mezhebi bu şartları tamamen bağlayıcı sayarak kadına fesih hakkı tanırken, diğer üç mezhep bunları akde aykırı bularak geçersiz sayar (ancak Hanefîlerde tefvîz-i talâk yoluyla aynı sonuç elde edilir).',
    quote: [
      'Yerine getirilmeye en layık olan şartlar, kendisiyle evlilik helâl kılınan (nikâh anında verilen) şartlardır.',
      'Buhârî, Şürût, 6; Müslim, Nikâh, 63',
    ],
    texts: [
      ['Hadis', 'Buhârî, Şürût, 6', 'Şartların ifasına en layık olanı, kendisiyle nikâhı helâl kıldığınız şartlardır.'],
      ['Hadis', 'Buhârî, Şürût, 13', 'Allah’ın kitabında bulunmayan her şart batıldır.'],
    ],
    hanefi: [
      'Şart batıldır, nikâh sahihtir; ancak "üzerime evlenirsen boşama yetkisi bende olsun" (tefvîz) geçerlidir.',
      'Hanefî mezhebine göre ikinci evlilik yapmama veya şehirden çıkarmama gibi şartlar doğrudan nikâha eklenirse şart geçersiz sayılır, nikâh sahih kalır. Fakat bu husus "tefvîz-i talâk" (boşama yetkisinin kadına devri) şeklinde bağlanırsa tamamen geçerli ve bağlayıcı olur.',
      'Helâli (mübah ikinci evliliği) doğrudan yasaklayan şartın muktezâ-yı akde aykırı görülmesi.',
      'Doğrudan yasaklama yerine şartlı boşama yetkisi (tefvîz) vermek, şer’î helâli haram kılmadan kadını hukuken korur.',
      'Kâsânî, Bedâyiu’s-Sanâyi’, II, 259; İbn Âbidîn, III, 131.',
    ],
    safii: [
      'Nikâhın gereği olmayan bu tür kısıtlayıcı şartlar batıldır; nikâh sahih olarak devam eder.',
      'Şâfiî mezhebine göre erkeğe mübah olan bir hakkı (sefer, ikinci evlilik vb.) sınırlayan şartlar geçersizdir; ancak böyle bir şart mehir miktarını etkilediyse kadın mehr-i misil talep edebilir.',
      '"Allah’ın kitabında bulunmayan her şart batıldır" hadisi.',
      'Nikâhın hak ve ödevleri şer’an belirlenmiştir; taraflar bu aslî dengeyi değiştiren ek kayıt koyamaz.',
      'Nevevî, Ravdatü’t-Tâlibîn, VII, 267–271.',
    ],
    maliki: [
      'Doğrudan konulan şart geçersiz ve mekruhtur; ancak talâka veya boşama yetkisine (temlîk) bağlanırsa geçerlidir.',
      'Mâlikî mezhebinde yalın olarak konulan şart kazaen bağlayıcı değildir (diyaneten söze uymak müstehaptır). Fakat erkek "üzerine evlenirsem işin kendi elindedir" diye taahhüt ederse bu şart bağlayıcı olur ve kadın boşanma hakkını kullanabilir.',
      'Medine uygulaması ve kadının mağduriyetini önleyen talâk-ı muallak mekanizması.',
      'Boşama yetkisine bağlanan şart, kadının evlilik öncesi güvencesini fiilen teminat altına alır.',
      'Desûkî, Hâşiye, II, 237–238.',
    ],
    hanbeli: [
      'Bu şartların tamamı sahih ve bağlayıcıdır; koca şartı ihlal ederse kadının nikâhı fesih hakkı doğar.',
      'Hanbelî mezhebine göre kadına somut fayda sağlayan (şehirden çıkarmama, üzerine evlenmeme, eğitimine devam etme) her şart geçerli ve bağlayıcıdır. Koca bu şarta uymazsa kadın doğrudan mahkemeye başvurarak nikâhı feshedebilir.',
      'Buhârî ve Müslim’deki "İfasına en layık şartlar nikâh şartlarıdır" hadisi ve Hz. Ömer’in "Haklar şartların kesiştiği yerdedir" hükmü.',
      'Bu şartlar helâli haram kılmaz; yalnızca kadına, beklentisi bozulduğunda evlilikten ayrılma seçeneği tanır.',
      'İbn Kudâme, el-Muğnî, IX, 483–489.',
    ],
    contemporaryNote:
      '1917 Osmanlı Hukuk-ı Aile Kararnamesi (md. 38) ve çağdaş İslam aile kanunlarının büyük kısmı, kadının evlilik öncesi makul güvencelerini koruyan Hanbelî içtihadını (ve Hanefî tefvîz-i talâk mekanizmasını) kanunlaştırmıştır.',
    kaideIds: ['kaide-83', 'kaide-36', 'kaide-19'],
  }),
  buildMesele({
    id: 'kocanin-nafaka-aczi-sebebiyle-tefrik',
    code: 'FIK-76',
    title: 'Kocanın Nafaka Ödememesi veya Aczi Sebebiyle Yargısal Boşanma (Tefrîk)',
    arabicTitle: 'التفريق بين الزوجين لعدم الإنفاق أو الإعسار',
    domain: 'Aile Hukuku',
    summary:
      'Kocanın fakirlik veya ihmal sebebiyle eşinin temel geçimini (nafaka) sağlayamaması hâlinde kadının hâkime başvurarak evliliği feshettirme (tefrîk) hakkının bulunup bulunmadığı.',
    introProse:
      'İslam hukuku ailenin geçim (nafaka) yükümlülüğünü kocaya vermiştir. Koca fakirlikten dolayı nafakayı karşılayamaz veya ödeme gücü olduğu hâlde imtina ederse kadın boşanma talep edebilir mi? Bu meselede Hanefî mezhebinin sabır ve borçlanma yaklaşımı ile cumhurun (Şâfiî, Mâlikî, Hanbelî) zararı giderme amaçlı tefrîk içtihadı keskin biçimde ayrılır.',
    quote: [
      'Ya iyilikle tutmak ya da güzellikle serbest bırakmaktır; zarar vermek için onları alıkoymayın.',
      'Bakara Sûresi, 2/229 & 231',
    ],
    texts: [
      ['Ayet', 'Talâk Sûresi, 65/7', 'İmkânı geniş olan genişliğine göre nafaka versin; rızkı daraltılmış olan da Allah’ın kendisine verdiğinden versin.'],
      ['Ayet', 'Bakara Sûresi, 2/231', 'Haklarına tecavüz etmek ve zarar vermek maksadıyla onları alıkoymayın.'],
    ],
    hanefi: [
      'Fakirlik ve aciz sebebiyle hâkim boşayamaz; koca adına borçlanma izni verir, zenginleşince tahsil edilir.',
      'Hanefî mezhebine göre kocanın yoksulluğu sebebiyle hâkim evliliği feshedemez; ancak hâkim kadına koca zimmetine borçlanma yetkisi verir, imkânı olduğu hâlde vermeyen kocanın malına haciz koyar veya tazir cezası uygular.',
      'Talâk 65/7 ayetinin darlık hâlinde sabır ve kolaylık emretmesi, sahâbe döneminde fakirlikten boşanma hükmü verilmemesi.',
      'Fakirlik kasıtlı bir zulüm değildir; evlilik kurumu geçici ekonomik darlıklarda korunmalıdır.',
      'Merğînânî, el-Hidâye, II, 43; İbn Âbidîn, III, 594.',
    ],
    safii: [
      'Koca asgarî nafakayı karşılayamıyorsa 3 gün mühlet verilir; yine sağlayamazsa kadın nikâhı feshedebilir.',
      'Şâfiî mezhebine göre koca en temel geçim (gıda, barınma) nafakasını temin etmekten aciz kalırsa, kadının talebi üzerine hâkim 3 gün süre tanır; aciz sürerse evlilik feshedilir.',
      'Bakara 2/231’deki "zarar vermek için alıkoymayın" ayeti ve Hz. Ömer’in ordu komutanlarına "Ya nafaka gönderin ya boşayın" talimatı.',
      'Nafakasız bırakılmak kadının hayatını ve onurunu tehdit eden ağır bir zarardır (darar); zarar izale edilmelidir.',
      'Nevevî, Ravdatü’t-Tâlibîn, IX, 84–90.',
    ],
    maliki: [
      'Hâkim kocaya makul bir mühlet (1 aya kadar) tanır; nafaka temin edemezse ric‘î talâkla boşar.',
      'Mâlikî mezhebine göre koca nafaka ödemez veya aciz kalırsa hâkim durumuna göre uygun bir süre verir; süre sonunda ödeme gerçekleşmezse kadının zarara uğramaması için tefrîk (boşama) kararı verir.',
      'Bakara 2/229’daki "ya iyilikle tutma ya güzellikle bırakma" ilkesi ve Saîd b. el-Müseyyeb’in "Bu sünnettir" kavli.',
      'Evlilikte temel geçimin sağlanamaması, iyilikle tutma (imsâk bi-ma’rûf) şartının çökmesidir.',
      'Desûkî, Hâşiye, II, 517–520.',
    ],
    hanbeli: [
      'Koca aciz kalır veya malı olup nafaka vermezse hâkim kadının talebiyle evliliği fesheder.',
      'Hanbelî mezhebine göre nafaka temel evlilik hakkıdır; kocanın malından tahsil imkânı yoksa ve kadın sabretmeye razı değilse hâkim evliliği feshederek kadının mağduriyetini giderir.',
      'Hz. Ömer ve Hz. Ali’nin nafaka göndermeyen gaip kocalar hakkındaki kararları ile "zarar vermek yoktur" hadisi.',
      'Nafakasız nikâhta kalmaya zorlamak kadına ağır bedensel ve ahlâkî zarar yükler.',
      'İbn Kudâme, el-Muğnî, XI, 360–367.',
    ],
    contemporaryNote:
      'Osmanlı Hukuk-ı Aile Kararnamesi’nden itibaren bütün modern İslam aile hukuku düzenlemeleri, kadının açlık ve sahipsizlik mağduriyetini önlemek amacıyla cumhurun (Mâlikî, Şâfiî, Hanbelî) tefrîk içtihadını benimsemiştir.',
    kaideIds: ['kaide-19', 'kaide-20', 'kaide-17'],
  }),
  buildMesele({
    id: 'muhalaa-anlasmali-bosanma',
    code: 'FIK-77',
    title: 'Muhâlaa (Hul‘ / Bedelli Boşanma) Fesih midir Yoksa Talâk mıdır?',
    arabicTitle: 'الخلع هل هو فسخ أم طلاق بائن',
    domain: 'Aile Hukuku',
    summary:
      'Kadının kocasına mehrini veya belirli bir bedeli iade ederek evliliği sonlandırmasının (hul‘/muhâlaa) üç boşama hakkından birini eksilten bâin talâk mı yoksa fesih mi sayılacağı.',
    introProse:
      'Bakara 2/229 ayeti ve Sâbit b. Kays’ın eşinin bahçesini iade ederek ayrılması hadisiyle sabit olan hul‘ (muhâlaa), kadına geçimsizlik hâlinde evliliği sonlandırma yolu sunar. Bu ayrılığın hukukî niteliğinin "bâin talâk" mı yoksa "akit feshi" mi olduğu, eşler ileride yeniden evlenmek istediklerinde üç talâk hakkının eksilip eksilmeyeceğini belirler.',
    quote: [
      'Sâbit b. Kays’a: "Bahçeyi geri al ve onu bir talâkla serbest bırak."',
      'Buhârî, Talâk, 12',
    ],
    texts: [
      ['Ayet', 'Bakara Sûresi, 2/229', 'Allah’ın sınırlarını koruyamayacaklarından korkarlarsa, kadının (ayrılmak için) fidye vermesinde ikisine de günah yoktur.'],
      ['Hadis', 'Buhârî, Talâk, 12', 'Sâbit b. Kays’ın eşi: "Onun dininde ve ahlâkında bir kusur görmüyorum, fakat İslam’da nankörlükten korkuyorum" deyince Resûlullah bahçeyi geri verip ayrılmalarını emretti.'],
    ],
    hanefi: [
      'Bir bâin talâktır (talâk sayısından eksilir); iddeti tam üç hayız dönemidir.',
      'Hanefî mezhebine göre muhâlaa karşılıklı rızayla yapılan bir bâin talâktır; üç boşama hakkından birini düşürür ve eşler iddet içinde ancak yeni nikâh ve mehirle dönebilirler.',
      'Hz. Peygamber’in Sâbit b. Kays’a "onu bir talâkla boşa" (tallıkhâ tatlîkaten) buyurması.',
      'Evliliği sonlandıran lafız talâk hükmünü taşır; kadının bedel ödemesi ise erkeğin tek taraflı rücu (ric‘at) hakkını ortadan kaldırarak ayrılığı bâin kılar.',
      'Merğînânî, el-Hidâye, II, 13–16; Kâsânî, III, 145.',
    ],
    safii: [
      'Cedîd görüşe göre bir bâin talâktır; Kadîm görüşte ise fesih sayılır.',
      'Şâfiî mezhebinin meşhur (cedîd) görüşüne göre hul‘ bir bâin talâktır ve üç talâk hakkından düşer; İmam Şâfiî’nin kadîm görüşünde ise talâk lafzı kullanılmadıkça fesih niteliğindedir.',
      'Buhârî’deki Sâbit b. Kays hadisinin lafzı ve sahâbeden Hz. Osman ile Hz. Ali’nin değerlendirmesi.',
      'Hul‘ karşılığında kadının kendini kurtarması, erkeğin ric‘at yetkisini kapatan bâin bir boşamadır.',
      'Nevevî, Ravdatü’t-Tâlibîn, VII, 378–384.',
    ],
    maliki: [
      'Bir bâin talâktır; iddeti üç temizlik (kur’) süresidir ve koca kadına zorluk çıkararak bedel alamaz.',
      'Mâlikî mezhebine göre hul‘ bir bâin talâktır. Eğer koca kadına eziyet ederek (ızrâr) hul‘a zorlamışsa boşanma geçerli olur, fakat kocanın aldığı bedeli kadına iade etmesi zorunludur.',
      'Bakara 2/229 ayetinin talâk ayetleri bağlamında yer alması ve zulüm yasağı.',
      'Kadına baskı kurarak mehrini elinden almak haramdır; bu durumda hul‘un bedel kısmı iptal edilir.',
      'Desûkî, Hâşiye, II, 349–353.',
    ],
    hanbeli: [
      'Talâk lafzı ve niyeti yoksa fesihtir (üç talâk sayısından eksilmez); İbn Teymiyye iddetini bir hayız sayar.',
      'Hanbelî mezhebine göre muhâlaa talâk sözüyle değil "hul‘/fesih" lafzıyla yapılırsa akdin feshidir ve üç boşama hakkından sayılmaz; böylece eşler ileride yeniden evlendiklerinde talâk hakları eksilmemiş olur.',
      'İbn Abbas’ın Bakara 2/229–230 tefsiri: İki talâktan sonra fidye (hul‘), ardından üçüncü talâk zikredilmiştir; dolayısıyla hul‘ talâk değildir.',
      'Hul‘u fesih saymak, pişman olup yeniden yuva kurmak isteyen aileler için telafi kapısını açık tutar.',
      'İbn Kudâme, el-Muğnî, X, 274–282.',
    ],
    contemporaryNote:
      'Çağdaş birçok İslam ülkesinin aile hukuku kanununda, kadının şiddetli geçimsizlik hâlinde kocanın rızası olmasa dahi mehrini iade ederek hâkim kararıyla ayrılabilmesine (yargısal hul‘) imkân tanınmış ve bu konuda Sâbit b. Kays hadisi ile Mâlikî-Hanbelî yaklaşımları esas alınmıştır.',
    kaideIds: ['kaide-3', 'kaide-19', 'kaide-20'],
  }),
  buildMesele({
    id: 'kocanin-kaybolmasi-mefkud-ve-iddet',
    code: 'FIK-78',
    title: 'Kaybolan Kocanın (Mefkûd) Eşinin Bekleme Süresi ve Yeniden Evlenmesi',
    arabicTitle: 'مدة انتظار زوجة المفقود والتفريق للغيبة',
    domain: 'Aile Hukuku',
    summary:
      'Savaşta, afette veya normal yolculukta kaybolup kendisinden haber alınamayan (mefkûd) kocanın eşinin boşanma veya ölüm hükmü için ne kadar bekleyeceği.',
    introProse:
      'Hayatta mı ölü mü olduğu bilinmeyen kayıp şahsa (mefkûd) dair hükümler, istishâb delili ile kadının mağduriyetini giderme maslahatı arasında ciddi bir gerilim barındırır. Hanefî ve Şâfiîler istishâb (aslen sağ oluşu) gereği uzun bekleme süreleri öngörürken, Mâlikî ve Hanbelîler Hz. Ömer’in 4 yıl içtihadını esas alarak kadını ömür boyu askıda kalmaktan korumuştur.',
    quote: [
      'Kocasından haber alınamayan kadın dört yıl bekler, ardından dört ay on gün vefat iddeti tutar ve dilerse yeniden evlenebilir.',
      'Hz. Ömer’in kazâî içtihadı (Muvatta’, Talâk, 52; Buhârî, Talâk, 22)',
    ],
    texts: [
      ['İcmâ / Eser', 'Muvatta’, Talâk, 52', 'Hz. Ömer, kaybolan kocanın eşinin dört yıl beklemesine, sonra ölüm iddeti tutup evlenebilmesine hükmetti.'],
      ['İcmâ / Eser', 'Buhârî, Talâk, 22', 'İbnü’l-Müseyyeb: Savaş safında kaybolan bir yıl bekler.'],
    ],
    hanefi: [
      'Zâhirü’r-rivâyede akranlarının ölümü (60–90 yaş) beklenir; müteahhirûn zaruret gereği Mâlikî görüşüyle fetva vermiştir.',
      'Klasik Hanefî görüşüne göre istishâb delili gereği kişinin ölümü kesinleşmeden eşi evlenemez (yaşıtlarının vefat ettiği 70–90 yaş beklenir). Ancak Osmanlı Hukuk-ı Aile Kararnamesi’nde ve müteahhir Hanefîlerde kadının ağır mağduriyeti sebebiyle Mâlikî mezhebinin 4 yıl (savaşta 1 yıl) hükmüyle fetva verilmiştir.',
      'İstishâb-ı hâl kaidesi ("Yakîn şek ile zâil olmaz", Mecelle md. 4).',
      'Klasik usûl kesin bilgiyi korurken, müteahhirûn umûmî meşakkat sebebiyle Mâlikî çözümüne geçmiştir.',
      'Merğînânî, el-Hidâye, II, 175; İbn Âbidîn, IV, 296.',
    ],
    safii: [
      'Cedîd görüşte kesin ölüm bilgisi veya akranlarının ölümü beklenir; Kadîm görüşte 4 yıldır.',
      'İmam Şâfiî’nin kadîm (Bağdat) görüşü Hz. Ömer’in 4 yıl hükmüne uygundur; cedîd (Mısır) görüşünde ise evlilik yakînle sabit olduğu için ölüm haberi kesinleşmedikçe boşanma olmaz (fakat nafaka kesilirse nafaka aczinden tefrîk yapılabilir).',
      'İstishâb prensibi ve nikâh bağının şüpheyle çözülemeyeceği kuralı.',
      'Şâfiî mezhebinde kadın, nafaka kesilmesi yolunu kullanarak pratikte daha kısa sürede tefrîk alabilir.',
      'Nevevî, Ravdatü’t-Tâlibîn, VIII, 405–410.',
    ],
    maliki: [
      'Normal şartlarda 4 yıl, savaş veya afet hâlinde 1 yıl araştırma ardından ölüm iddeti tutup evlenebilir.',
      'Mâlikî mezhebine göre hâkim gerekli soruşturmayı yaptıktan sonra normal kaybolmada 4 yıl, savaş veya ağır afet ortamında kaybolmada 1 yıl (veya hemen tahkikat sonrası) bekletir; ardından kadın 4 ay 10 gün iddet tutarak serbest kalır.',
      'Hz. Ömer, Hz. Osman ve İbn Abbas’ın ittifakla uyguladığı 4 yıl fetvası.',
      'Kadını belirsiz bir ömür boyu askıda bırakmak ağır zarar (darar) ve fitne sebebidir; dört yıl makul araştırma süresidir.',
      'Desûkî, Hâşiye, II, 480–484; İbn Rüşd, II, 64.',
    ],
    hanbeli: [
      'Ölüm ihtimali baskınsa (savaş, gemi kazası) 4 yıl; normal kaybolmada hâkimin ictihadına göre makul süre beklenir.',
      'Hanbelî mezhebi kaybolmanın şartlarını ayırır: Savaş, deniz kazası veya afet gibi ölüm ihtimalinin yüksek olduğu kaybolmalarda 4 yıl beklenip ölüm iddeti tutulur; ayrıca nafaka/terk zararı varsa 6 aydan sonra tefrîk istenebilir.',
      'Hz. Ömer’in 4 yıl hükmü ve sahâbenin buna muhalefet etmemesi.',
      'Hem kocanın dönüş ihtimali hem de kadının insanca yaşama hakkı dengelenir.',
      'İbn Kudâme, el-Muğnî, XI, 240–248.',
    ],
    contemporaryNote:
      'Modern Türk Medenî Kanunu’ndaki gaiplik (ölüm tehlikesinde 1 yıl, uzun süre haber alınamamada 5 yıl) düzenlemesi, Mâlikî ve Hanbelî mezheplerinin (ve 1917 Osmanlı Kararnamesi’nin) pratik çözüm modeliyle büyük ölçüde örtüşür.',
    kaideIds: ['kaide-4', 'kaide-17', 'kaide-20'],
  }),
  buildMesele({
    id: 'iddet-icinde-kur-kavrami',
    code: 'FIK-79',
    title: 'Boşanma İddetinde "Üç Kur’" Kavramının Anlamı: Hayız mı Temizlik mi?',
    arabicTitle: 'المراد بثلاثة قروء في عدة المطلقة بين الحيض والطهر',
    domain: 'Aile Hukuku',
    summary:
      'Bakara 2/228 ayetinde boşanan kadının bekleme süresi olarak zikredilen "selâsete kurû’" (üç kur’) ifadesinin üç âdet (hayız) dönemi mi yoksa üç temizlik (tuhr) dönemi mi olduğu.',
    introProse:
      'Arap dilinde hem hayız hem de temizlik (tuhr) anlamına gelen "kur’" (çoğulu kurû’) kelimesi, usûl-i fıkıhta müşterek lafızların (eş sesli kelimelerin) hukukî sonuç üretmesine dair en klasik örnektir. Bu iki yorum, boşanma iddetinin pratikte yaklaşık yarım ay daha kısa veya uzun sürmesine ve ric‘at (dönüş) süresinin tam olarak ne zaman biteceğine doğrudan etki eder.',
    quote: [
      'Boşanmış kadınlar kendi başlarına üç kur’ (hayız / temizlik) süresi beklerler.',
      'Bakara Sûresi, 2/228',
    ],
    texts: [
      ['Ayet', 'Bakara Sûresi, 2/228', 'Boşanmış kadınlar kendi başlarına üç kur’ beklerler; Allah’ın rahimlerinde yarattığını gizlemeleri onlara helâl olmaz.'],
      ['Hadis', 'Ebû Dâvûd, Tahâret, 110', 'Fâtıma bint Ebî Hubeyş’e: "Kur’ (âdet) günlerinde namazı bırak."'],
    ],
    hanefi: [
      'Kur’ "hayız" demektir; iddet tam üç hayız döneminin bitip temizlenmesiyle sona erer.',
      'Hanefî mezhebine göre boşanma temizlik döneminde gerçekleşmişse o temizlik sayılmaz; ardından gelen üç tam hayız döneminin tamamlanmasıyla iddet biter.',
      'Dört Halife (Ebû Bekir, Ömer, Osman, Ali) ve İbn Mes’ûd’un "kur’ hayızdır" tefsiri ile "kur’ günlerinde namazı bırak" hadisi.',
      'Ayetteki "üç" sayısı ancak tam üç dönemi (eksiksiz üç hayız) kapsadığında hakiki anlamına ulaşır; temizlik esas alınırsa boşanılan temizlik yarım kalır.',
      'Merğînânî, el-Hidâye, II, 26; Kâsânî, III, 192.',
    ],
    safii: [
      'Kur’ "temizlik" (tuhr) demektir; boşanmanın gerçekleştiği temizlik 1. kur’ sayılır, 3. hayız başlayınca iddet biter.',
      'Şâfiî mezhebine göre kadın temizlik hâlinde boşandığında o temizliğin kalan kısmı birinci kur’ sayılır; ardından ikinci ve üçüncü temizlik geçip üçüncü hayız kanaması başladığı anda iddet tamamlanmış olur.',
      'Hz. Âişe, İbn Ömer ve Zeyd b. Sâbit’in "kur’ temizliktir" fetvası ile Talâk 65/1 ayetindeki "iddetlerine (temizliklerine) doğru boşayın" işareti.',
      'Kur’ kelimesi etimolojik olarak kanın rahimde toplanması (temizlik) anlamına gelir; ayrıca sünnî boşama temizlikte yapıldığı için süre buradan başlar.',
      'Nevevî, Ravdatü’t-Tâlibîn, VIII, 366–369.',
    ],
    maliki: [
      'Kur’ "temizlik" (tuhr) demektir; üçüncü hayızın başlamasıyla iddet sona erer.',
      'Mâlikî mezhebi de Şâfiîler gibi Hz. Âişe, İbn Ömer ve Medine fakihlerinin (Fukahâ-i Seb‘a) "kur’ = tuhr (temizlik)" görüşünü esas alır.',
      'Medine ehlinin ittifaklı uygulaması ve Muvatta’daki Hz. Âişe rivayeti.',
      'Ayetin lafzında "selâsete" müzekker kelimesiyle kullanılması müzekker olan "tuhr"a delâlet eder.',
      'Muvatta’, Talâk, 58; Desûkî, II, 470.',
    ],
    hanbeli: [
      'Meşhur görüşte kur’ "hayız" demektir; üç tam hayızın sona ermesiyle iddet biter.',
      'Hanbelî mezhebinde İmam Ahmed’in son ve tercih edilen görüşü (Hanefîler gibi) kur’un hayız anlamına geldiği yönündedir; üçüncü hayızdan temizlenmekle iddet sona erer.',
      'Hz. Ömer, Hz. Ali ve İbn Mes’ûd’un sahih rivayetleri ile namazı bırakma hadisindeki kur’ kullanımı.',
      'İddetin maksadı rahmin gebelikten berî olduğunu kesinleştirmektir; bunu gösteren alâmet ise hayızdır.',
      'İbn Kudâme, el-Muğnî, XI, 196–201.',
    ],
    contemporaryNote:
      'Modern hukukta 300 günlük standart iddet süresi tıbbî raporla kaldırılabilirken, dinî iddet (ve eşlerin ric‘at imkânı) bakımından bu klasik ayrım, boşanma sonrası yeni evlilik tarihini ve nafaka süresini belirleyen temel ölçü olmayı sürdürmektedir.',
    kaideIds: ['kaide-12', 'kaide-4', 'kaide-60'],
  }),
  buildMesele({
    id: 'bosanma-sonrasi-cocuk-velayeti-hidane',
    code: 'FIK-80',
    title: 'Boşanma Sonrası Çocuğun Bakımı (Hidâne) Yaşı ve Annenin Önceliği',
    arabicTitle: 'الحضانة بعد الطلاق وسن انتهائها وحق التخيير',
    domain: 'Aile Hukuku',
    summary:
      'Boşanma sonrasında küçük çocuğun bakım ve gözetim hakkının (hidâne) hangi yaşa kadar anneye ait olduğu ve çocuğa anne-baba arasında seçme hakkı (tahyîr) tanınıp tanınmayacağı.',
    introProse:
      'İslam aile hukuku, boşanma hâlinde çocuğun üstün yararını koruyarak erken çocukluk döneminde bakım ve şefkat hakkını (hidâne) öncelikle anneye vermiştir. Dört mezhep annenin önceliğinde ittifak eder; ancak hidâne süresinin hangi yaşta sona ereceği ve temyiz çağına gelen çocuğa anne-baba arasında tercih hakkı tanınıp tanınmayacağı noktasında farklı pedagogik ölçüler benimsemiştir.',
    quote: [
      'Evlenmediğin sürece bu çocuğun bakımına sen herkesten daha hak sahibisin.',
      'Ebû Dâvûd, Talâk, 35; Ahmed b. Hanbel, Müsned, II, 182',
    ],
    texts: [
      ['Hadis', 'Ebû Dâvûd, Talâk, 35', 'Boşandığı kocası çocuğunu elinden almak isteyen anneye Resûlullah: "Başkasıyla evlenmediğin sürece ona sen daha hak sahibisin" buyurdu.'],
      ['Hadis', 'Tirmizî, Ahkâm, 21', 'Hz. Peygamber, temyiz çağına gelmiş bir çocuğu anne ve babası arasında muhayyer bıraktı; çocuk annesinin elini tuttu.'],
    ],
    hanefi: [
      'Erkek çocuk 7 (kendi işini görene kadar), kız çocuk bulûğ (~9–11) yaşına kadar annede kalır; seçme hakkı yoktur.',
      'Hanefî mezhebine göre anne yeniden evlenmedikçe erkek çocuğa kendi yeme-giyinme ihtiyacını görene dek (yaklaşık 7 yaş), kız çocuğa ise ev içi eğitim ve korunma gereği bulûğa kadar bakar; ardından eğitim ve gözetim için babaya geçer.',
      'Çocuğun henüz menfaatini tam takdir edememesi sebebiyle seçme hakkı (tahyîr) yerine şefkat/eğitim aşamalarının gözetilmesi.',
      'Küçük yaşta anne şefkati, ileri yaşta ise toplumsal ve meslekî rehberlik/koruma ihtiyacı esas alınır.',
      'Merğînânî, el-Hidâye, II, 37–39; İbn Âbidîn, III, 566.',
    ],
    safii: [
      '7–8 yaşına (temyiz çağına) kadar annede kalır; ardından hem erkek hem kız çocuğa anne-baba arasında seçme hakkı verilir.',
      'Şâfiî mezhebine göre temyiz çağına (7–8 yaş) kadar hidâne annenindir; bu yaştan sonra hem erkek hem kız çocuğa kiminle kalmak istediği sorulur ve çocuk kimi seçerse ona verilir.',
      'Tirmizî ve Ebû Dâvûd’da Hz. Peygamber’in çocuğu anne-babası arasında muhayyer bırakması hadisi.',
      'Temyiz yaşındaki çocuk kimin yanında daha huzurlu ve güvende olduğunu hissedebilir; üstün yararı seçimiyle korunur.',
      'Nevevî, Ravdatü’t-Tâlibîn, IX, 102–107.',
    ],
    maliki: [
      'Erkek çocuk bulûğa (ergenliğe) kadar, kız çocuk ise evlenip zifafa girene kadar annede kalır.',
      'Mâlikî mezhebi annenin şefkat ve bakım alanını en geniş tutan ekoldür: Anne ehil olduğu sürece erkek çocuk bulûğa, kız çocuk ise evleninceye kadar annesinin yanında kalır; seçme hakkı aranmaz.',
      'Annenin şefkat ve sabrının özellikle kız çocuğun bütün gençlik döneminde vazgeçilmez olması.',
      'Çocuğun maddî nafakasını baba karşılamaya devam ederken, manevî ve günlük bakım anne yanında daha istikrarlı sürer.',
      'Desûkî, Hâşiye, II, 526–529.',
    ],
    hanbeli: [
      '7 yaşına kadar annededir; 7 yaşından sonra erkek çocuk seçer, kız çocuk babaya geçer.',
      'Hanbelî mezhebine göre 7 yaşına kadar hem erkek hem kız çocuk annede kalır; 7 yaşında erkek çocuğa anne-baba arasında seçme hakkı verilir, kız çocuk ise korunma ve evlilik hazırlığı için babaya teslim edilir.',
      'Tirmizî’deki muhayyerlik hadisi (erkek çocuk hakkında varid olmuştur).',
      'Hadisin zahirine riayet edilerek erkek çocukta seçme hakkı, kız çocukta ise babanın koruma velayeti öne çıkarılmıştır.',
      'İbn Kudâme, el-Muğnî, XI, 412–420.',
    ],
    contemporaryNote:
      'Çağdaş aile mahkemeleri ve İslam ülkelerindeki yeni aile kanunları, sabit yaş sınırlarının ötesinde "çocuğun üstün menfaati" ilkesini merkeze almakta; Mâlikî mezhebinin anneye geniş süre tanıyan ve Şâfiî mezhebinin çocuğun görüşünü dinleyen yaklaşımlarını birlikte uygulamaktadır.',
    kaideIds: ['kaide-19', 'kaide-58', 'kaide-36'],
  }),
  buildMesele({
    id: 'varise-vasiyet-yasağı-ve-icazet',
    code: 'FIK-81',
    title: 'Mirasçıya (Vârise) Vasiyet Yapmanın Hükmü ve Diğer Mirasçıların İzni',
    arabicTitle: 'الوصية للوارث وإجازة بقية الورثة لها',
    domain: 'Aile Hukuku',
    summary:
      'Ölüm öncesi yapılan vasiyetle yasal mirasçılardan birine ekstra pay verilmesinin geçerliliği ve diğer mirasçıların ölüm sonrası vereceği onayın (icazet) hukukî değeri.',
    introProse:
      'İslam miras hukuku (ferâiz), miras paylarını Kur’ân’da kesin oranlarla belirleyerek aile içi adaletsizliği önlemiş, vasiyeti ise mirasçı olmayanlar için terekenin en fazla üçte biriyle (sülüs) sınırlandırmıştır. Mirasçıya yapılan vasiyet diğer mirasçıların rızasıyla geçerli olur mu, yoksa tamamen batıl mıdır? Bu nokta dört mezhepte (özellikle Mâlikî ve Zahirî çizgiyle) incelikli ayrılıklar taşır.',
    quote: [
      'Allah her hak sahibine hakkını vermiştir; dolayısıyla vârise (mirasçıya) vasiyet yoktur (diğer mirasçılar razı olmadıkça).',
      'Ebû Dâvûd, Vesâyâ, 6; Dârekutnî, IV, 152',
    ],
    texts: [
      ['Ayet', 'Nisâ Sûresi, 4/11', '(Miras paylaşımı) yapılan vasiyetin yerine getirilmesi ve borçların ödenmesinden sonradır.'],
      ['Hadis', 'Buhârî, Vesâyâ, 2', 'Sa’d b. Ebî Vakkâs’a: "Üçte bir (vasiyet et); üçte bir bile çoktur."'],
    ],
    hanefi: [
      'Mevkuftur (askıdadır); ölümden sonra diğer reşit mirasçılar izin (icazet) verirse geçerli olur, vermezse batıldır.',
      'Hanefî mezhebine göre mirasçıya yapılan vasiyet veya terekenin üçte birini aşan vasiyet, murisin ölümünden sonra diğer mirasçıların rızasına (icazet) bağlıdır; onay verenlerin payından düşülerek infaz edilir.',
      'Dârekutnî’de İbn Abbas’tan nakledilen "diğer mirasçıların rızası müstesna" ziyadesi.',
      'Vasiyet yasağının illeti diğer mirasçıların hakkını korumaktır; hak sahibi kendi hakkından rızasıyla vazgeçebilir.',
      'Merğînânî, el-Hidâye, IV, 232; Kâsânî, VII, 336.',
    ],
    safii: [
      'Diğer mirasçıların ölümden sonra vereceği icazetle geçerli olur; icazet verilmezse batıldır.',
      'Şâfiî mezhebi de mirasçıya yapılan vasiyetin diğer reşit mirasçıların ölüm sonrası onayıyla infaz edileceğini kabul eder; ancak ölüm öncesi verilen rıza bağlayıcı değildir (ölümden sonra dönülebilir).',
      'Mirasçıların hakkının murisin vefatıyla doğması prensibi.',
      'Hak doğmadan önce yapılan feragat bağlamaz; ölümden sonraki rıza ise geçerli bir temliktir.',
      'Nevevî, Ravdatü’t-Tâlibîn, VI, 95–98.',
    ],
    maliki: [
      'Vasiyet olarak batıldır; ancak diğer mirasçılar ölümden sonra rıza gösterirse yeni bir hibe (bağış) olarak geçerlidir.',
      'Mâlikî mezhebine göre mirasçıya vasiyet özünde geçersizdir; şayet diğer mirasçılar vefattan sonra bunu onaylarsa, bu onay murisin vasiyetini canlandırmaz, mirasçıların kendi paylarından yaptıkları yeni bir hibe sayılır.',
      'Hadisteki "vârise vasiyet yoktur" mutlak yasağı.',
      'Hukukî sonuç pratikte benzer olsa da yeni hibe sayıldığı için hibe şartlarına (kabz vb.) tâbi olur.',
      'Desûkî, Hâşiye, IV, 427.',
    ],
    hanbeli: [
      'Mirasçıya vasiyet haram/mekruhtur; ancak diğer mirasçılar ölüm sonrası icazet verirse geçerli olur.',
      'Hanbelî mezhebine göre diğer mirasçılar ölümden sonra onaylarsa vasiyet muristen gelen geçerli bir vasiyet olarak infaz edilir; onaylamazlarsa hükümsüzdür.',
      'İbn Abbas’tan nakledilen icazet istisnası ve sahâbe fetvaları.',
      'Mirasçıların rızası, aile içi husumet ve hak ihlali illetini ortadan kaldırır.',
      'İbn Kudâme, el-Muğnî, VIII, 405–410.',
    ],
    contemporaryNote:
      'Özel bakıma muhtaç veya engelli bir çocuğa diğer kardeşlerin rızasıyla daha fazla destek bırakmak isteyen aileler için, ölüm sonrası mirasçı rızasına dayalı çözüm veya sağlığında adil ihtiyaç giderimi çağdaş miras rehberliğinde sıkça önerilmektedir.',
    kaideIds: ['kaide-19', 'kaide-51', 'kaide-83'],
  }),
  buildMesele({
    id: 'mirasta-dede-ve-kardeslerin-durumu',
    code: 'FIK-82',
    title: 'Miras Hukukunda (Ferâiz) Dedenin Kardeşleri Düşürmesi (Hacb) Meselesi',
    arabicTitle: 'ميراث الجد مع الإخوة بين الحجب والمقاسمة',
    domain: 'Aile Hukuku',
    summary:
      'Ölen kimsenin babası hayatta olmayıp dedesi (baba babası) ile öz/baba bir kardeşleri birlikte mirasçı olduğunda, dedenin baba gibi kardeşleri tamamen düşürüp düşürmeyeceği.',
    introProse:
      'İslam miras hukukunun (ferâiz) en çetin ve meşhur içtihat alanı "el-Cedd mea’l-İhve" (dede ile kardeşlerin birlikte mirasçılığı) meselesidir. Kur’ân ve Sünnette bu konuda açık nass bulunmadığından, Hz. Ebû Bekir ile Hz. Zeyd b. Sâbit / Hz. Ali’nin sahâbe dönemindeki içtihat ayrılığı, Ebû Hanîfe ile diğer üç mezhep arasında farklı miras hesaplama sistemleri doğurmuştur.',
    quote: [
      'Kim cehennem çukurlarına yaklaşmak istiyorsa dede ile kardeşlerin mirası hakkında kolayca hüküm versin (meselenin ilmî hassasiyetine işaret).',
      'Hz. Ali’den nakledilen meşhur ihtar (Dârimî, Ferâiz, 12)',
    ],
    texts: [
      ['Ayet', 'Yûsuf Sûresi, 12/38', 'Atalarım (âbâî) İbrahim, İshak ve Yakub’un dinine uydum. (Dedenin baba hükmünde sayılmasına delil)'],
      ['İcmâ / Eser', 'Buhârî, Ferâiz, 9', 'İbn Abbas: Dede benim çocuğumun çocuğuna mirasçı olur da ben niye onunla kardeşleri eşit tutayım? O tıpkı baba gibidir.'],
    ],
    hanefi: [
      'Ebû Hanîfe’ye (müftâ bih) göre dede tıpkı baba gibidir ve tüm kardeşleri mirastan tamamen düşürür (hacb).',
      'İmam Ebû Hanîfe’ye göre baba bulunmadığında baba babası (dede) her yönüyle babanın yerine geçer ve öz, baba bir ve anne bir kardeşlerin tamamını mirastan hacbeder. İmâmeyn (Ebû Yûsuf ve Muhammed) ise cumhura katılarak dedeyi kardeşlerle ortak etmiştir.',
      'Hz. Ebû Bekir es-Sıddîk, İbn Abbas ve Hz. Âişe’nin görüşü ile Kur’ân’da dedeye "eb" (baba) denilmesi.',
      'Dede usûl (kök) silsilesindendir; kardeşler ise baba vasıtasıyla ölene bağlanır. Asıl (dede) varken fer’ (kardeş) önüne geçemez.',
      'Merğînânî, el-Hidâye, IV, 250; Serahsî, el-Mebsût, XXIX, 179.',
    ],
    safii: [
      'Dede kardeşleri düşürmez; dede ile öz/baba bir kardeşler birlikte mirasçı olur (Zeyd b. Sâbit metodu).',
      'Şâfiî mezhebine göre dede yalnız anne bir kardeşleri düşürür; öz ve baba bir kardeşlerle birlikte mirasçı olur. Dede, kardeşlerle eşit paylaşım (mukâseme) ile terekenin 1/3’ü (başka farz sahibi varsa kalanın 1/3’ü veya tüm terekenin 1/6’sı) arasından hangisi lehineyse onu alır.',
      'Ferâiz ilminde Hz. Peygamber’in övdüğü Zeyd b. Sâbit’in içtihadı.',
      'Hem dede hem kardeşler ölene aynı aracıyla (baba yoluyla) birer derece mesafededir; bu yüzden biri diğerini tamamen mahrum edemez.',
      'Nevevî, Ravdatü’t-Tâlibîn, VI, 27–38.',
    ],
    maliki: [
      'Dede öz ve baba bir kardeşleri düşürmez; Zeyd b. Sâbit’in mukâseme ve 1/3–1/6 karşılaştırması uygulanır.',
      'Mâlikî mezhebi de Medine’nin ferâiz üstadı Zeyd b. Sâbit’in metodunu esas alarak dedeyi öz ve baba bir kardeşlerle birlikte mirasçı kılar ve dede lehine en avantajlı payı (mukâseme, 1/3 veya 1/6) verir.',
      'Muvatta’daki Medine tatbikatı ve Zeyd b. Sâbit içtihadı.',
      'Ailede aynı derecede yakın olan dede ile kardeşler arasında dengeli paylaşım adaletlidir.',
      'Desûkî, Hâşiye, IV, 468–473.',
    ],
    hanbeli: [
      'Dede öz ve baba bir kardeşlerle birlikte mirasçı olur (Zeyd b. Sâbit metodu).',
      'Hanbelî mezhebi de Şâfiî ve Mâlikîlerle aynı şekilde dedenin öz ve baba bir kardeşleri hacbetmeyeceğini, mukâseme ile 1/3 (veya 1/6) arasından dedeye en yüksek payın verileceğini kabul eder.',
      'Zeyd b. Sâbit’in ferâizdeki otoritesi ("Ümmetimin ferâizi en iyi bileni Zeyd’dir" hadisi).',
      'Hem dede hem kardeşin babaya eşit uzaklıkta olması ortak mirasçılığı gerektirir.',
      'İbn Kudâme, el-Muğnî, IX, 40–55.',
    ],
    contemporaryNote:
      'Çağdaş İslam miras kanunlarında her iki sahâbe içtihadı da ilmî saygınlığını korumakta; Mısır ve Suriye gibi ülkelerde Zeyd b. Sâbit (cumhur) metodu, bazı Hanefî kaynaklı uygulamalarda ise Ebû Hanîfe’nin sadeleştirilmiş hacb hükmü esas alınmaktadır.',
    kaideIds: ['kaide-4', 'kaide-58', 'kaide-36'],
  }),
  buildMesele({
    id: 'mirasta-red-ve-zevil-erham',
    code: 'FIK-83',
    title: 'Mirasta Artan Payın İadesi (Red) ve Zevî’l-Erhâmın Mirasçılığı',
    arabicTitle: 'الرد على ذوي الفروض وتوريث ذوي الأرحام',
    domain: 'Aile Hukuku',
    summary:
      'Farz mirasçılar paylarını aldıktan sonra asabe (erkek hısım) bulunmayıp tereke arttığında veya hiç farz/asabe mirasçı kalmadığında, artan malın akrabalara mı (red / zevî’l-erhâm) yoksa devlet hazinesine mi (beytülmâl) kalacağı.',
    introProse:
      'Ölen kimsenin geride yalnızca kızı, kız kardeşi, annesi veya dayısı/halası/torunu (kızının çocuğu) gibi yakınları kaldığında terekenin kalan kısmının kime verileceği büyük bir aile hukuku meselesidir. Klasik Şâfiî ve Mâlikîler düzenli devlet hazinesine (beytülmâl) öncelik verirken, Hanefî ve Hanbelîler kan bağı akrabalığını (red ve zevî’l-erhâm) hazineye takdim etmiştir.',
    quote: [
      'Akraba olanlar (ülü’l-erhâm) Allah’ın kitabında birbirlerine (mirasçılıkta) daha yakındırlar.',
      'Enfâl Sûresi, 8/75; Ahzâb Sûresi, 33/6',
    ],
    texts: [
      ['Ayet', 'Enfâl Sûresi, 8/75', 'Kan bağıyla akraba olanlar Allah’ın kitabına göre birbirlerine daha evlâdır.'],
      ['Hadis', 'Tirmizî, Ferâiz, 12', 'Dayı, (başka yakın) mirasçısı olmayan kimsenin mirasçısıdır.'],
    ],
    hanefi: [
      'Artan tereke eş dışındaki farz mirasçılara oranla iade edilir (red); hiçbiri yoksa zevî’l-erhâm mirasçı olur.',
      'Hanefî mezhebine göre asabe yoksa artan tereke hazineye gitmez, karı-koca hariç kan bağı bulunan farz mirasçılara payları oranında dağıtılır (red). Farz ve asabe mirasçı hiç yoksa kızın çocukları, dayı, teyze, hala gibi zevî’l-erhâm mirasçı olur.',
      'Enfâl 8/75 ayeti, "Dayı vârisi olmayanın vârisidir" hadisi ve Hz. Ömer, Hz. Ali ile İbn Mes’ûd’un uygulaması.',
      'Kan bağı taşıyan yakın akrabalar (anne, kız, dayı, torun) varken malın devlet hazinesine aktarılması akrabalık hikmetine aykırıdır.',
      'Merğînânî, el-Hidâye, IV, 255; Serahsî, XXIX, 192.',
    ],
    safii: [
      'Klasik görüşte düzenli beytülmâl varsa hazineye gider; müteahhir Şâfiîler beytülmâl düzeni bozulunca red ve zevî’l-erhâma hükmetmiştir.',
      'İmam Şâfiî’nin asıl görüşünde, adil işleyen bir beytülmâl varsa artan tereke hazineye kalır. Ancak Hicrî 4. asırdan itibaren müteahhir Şâfiî fakihler (Nevevî dâhil) hazine düzeninin bozulması sebebiyle red ve zevî’l-erhâmın mirasçılığı ile fetva vermiştir.',
      'Zeyd b. Sâbit’in asabe dışındakilerin artanı almayacağına dair görüşü ve müteahhirûnun maslahat tercihi.',
      'Adil kamu hazinesi tüm müslümanların ortak güvencesidir; bu düzen işlemediğinde kan akrabaları evlâdır.',
      'Nevevî, Ravdatü’t-Tâlibîn, VI, 48–54.',
    ],
    maliki: [
      'Klasik görüşte artan tereke beytülmâle aittir; müteahhir Mâlikîler de bozulan hazine sebebiyle akrabalara iadeyi kabul etmiştir.',
      'Mâlikî mezhebinin asıl görüşü Zeyd b. Sâbit çizgisinde olup artan malın beytülmâle bırakılmasıdır; ancak sonraki dönem Mâlikî fakihleri de Şâfiîler gibi hazine güvencesi zayıfladığında akrabalara red ve zevî’l-erhâm mirasçılığını tercih etmiştir.',
      'Medine’de Zeyd b. Sâbit ve İmam Mâlik’in uygulaması.',
      'Kamusal dayanışma kurumu ile akrabalık hakkı tarihsel şartlara göre dengelenmiştir.',
      'Desûkî, Hâşiye, IV, 463–465.',
    ],
    hanbeli: [
      'Artan tereke (eş hariç) farz mirasçılara reddedilir; hiçbiri yoksa zevî’l-erhâm mirasçı olur.',
      'Hanbelî mezhebi de Hanefîler gibi beytülmâl düzenli olsa dahi kan akrabalarının hazineden öncelikli olduğunu kabul eder; artanı farz mirasçılara iade eder ve zevî’l-erhâmı mirasçı sayar.',
      'Enfâl 8/75 ayeti ve "Dayı vârisi olmayanın vârisidir" hadisi.',
      'Yakın akrabalarla dayanışma, müslüman toplumun umumî hazinesinden önce gelir.',
      'İbn Kudâme, el-Muğnî, IX, 82–96.',
    ],
    contemporaryNote:
      'Bugün hem İslam ülkelerindeki modern miras kanunları hem de çağdaş fetva kurulları, Hanefî ve Hanbelî mezhepleri ile müteahhir Şâfiî-Mâlikîlerin ittifak ettiği "red ve zevî’l-erhâmın mirasçılığı" (hatta başka hiçbir akraba yoksa sağ kalan eşe red) ilkesini uygulamaktadır.',
    kaideIds: ['kaide-39', 'kaide-58', 'kaide-19'],
  }),
  buildMesele({
    id: 'sarhosun-ve-ikrah-altinda-bosama',
    code: 'FIK-72B',
    title: 'Sarhoşun (Sekrân) ve Baskı Altındakinin (Mükreh) Boşamasının Geçerliliği',
    arabicTitle: 'طلاق السكران والمكره بين الوقوع والبطلان',
    domain: 'Aile Hukuku',
    summary:
      'Aklını yitirecek derecede sarhoş olan veya ağır tehdit ve zorlama (ikrah) altında eşini boşayan kimsenin talâkının hukuken geçerli sayılıp sayılmayacağı.',
    introProse:
      'Boşama (talâk) iradeye dayalı ağır bir hukukî tasarruftur. Zorlama (ikrah) altında yapılan boşamada Hanefîler ile cumhur (Şâfiî, Mâlikî, Hanbelî) arasında temel bir irade teorisi farkı vardır; sarhoşun boşamasında ise "kendi suçuyla aklını giderdiği için cezaen geçerli sayma" ile "irade yokluğundan geçersiz sayma" görüşleri karşı karşıya gelir.',
    quote: [
      'Zorlama (iğlâk / ikrah) altında boşama ve köle azadı geçerli değildir.',
      'Ebû Dâvûd, Talâk, 16; İbn Mâce, Talâk, 16',
    ],
    texts: [
      ['Hadis', 'İbn Mâce, Talâk, 16', 'Ümmetimden hata, unutma ve zorlandıkları (ikrah) şeylerin sorumluluğu kaldırılmıştır.'],
      ['Hadis', 'Ebû Dâvûd, Talâk, 16', 'İğlâk (zorlama veya aklı kilitleyen aşırı öfke/baskı) hâlinde talâk yoktur.'],
    ],
    hanefi: [
      'Haram yoldan sarhoş olanın ve ikrah altındakinin boşaması kazaen geçerlidir (ancak Züfer ve Tahâvî sarhoşta geçersiz der).',
      'Klasik Hanefî görüşüne göre haram içkiyle sarhoş olan kişi kendi kusuruyla bu hâle geldiğinden cezaen boşaması geçerli sayılır; ikrah altındaki kişi de tehditten kurtulmak için "ihtiyar" (seçim) ile konuştuğu için boşaması geçerli görülür. (İlaçla/zorla sarhoş olanın boşaması ise geçersizdir.)',
      'İkrahın rızayı kaldırsa da iradî seçimi (kasdı) yok etmemesi ve sarhoşa caydırıcı ceza (zecr) uygulaması.',
      'Boşama şaka ile bile geçerli olan ciddî bir sözlü tasarruf olduğundan kasıtlı telaffuz sonuç doğurur.',
      'Merğînânî, el-Hidâye, I, 229–231; Kâsânî, III, 99.',
    ],
    safii: [
      'İkrah altındakinin boşaması kesinlikle batıldır; haram içkiyle sarhoş olanın boşaması meşhur görüşte geçerlidir.',
      'Şâfiî mezhebine göre ölüm veya ağır zarar tehdidi (ikrah) altında yapılan boşama batıldır. Haram yolla sarhoş olanın boşaması ise caydırıcılık gerekçesiyle meşhur görüşte geçerli (Müzenî’ye göre geçersiz) kabul edilir.',
      '"Zorlama hâlinde talâk yoktur" hadisi ile sarhoşun cezaî sorumluluğu.',
      'Tehdit altındaki kimsenin sözü gerçek iradeye dayanmaz; bu yüzden hiçbir hukukî sonuç doğurmaz.',
      'Nevevî, Ravdatü’t-Tâlibîn, VIII, 11–16.',
    ],
    maliki: [
      'İkrah altındakinin boşaması batıldır; haram sarhoşun boşaması meşhur görüşte geçerlidir (fakat bilinci tamamen kapalıysa geçersiz).',
      'Mâlikî mezhebi de ikrah altındaki boşamayı tamamen geçersiz sayar; sarhoşlukta ise kişi söylediğini hiç idrak edemeyecek (mecnun) derecede şuurunu yitirmişse boşama vaki olmaz, kısmen farkındaysa cezaen vaki olur.',
      'Hz. Ömer’in zorla boşatılan adamın nikâhını sürdürme hükmü ve şuur ölçütü.',
      'Rıza ve irade bulunmayan baskı altındaki sözler hukuken yok hükmündedir.',
      'Desûkî, Hâşiye, II, 365–368.',
    ],
    hanbeli: [
      'İkrah altındakinin boşaması batıldır; sarhoşun boşaması da tercih edilen görüşe göre geçersizdir.',
      'Hanbelî mezhebine göre zorlama (ikrah) altında yapılan talâk kesinlikle geçersizdir. Sarhoşun boşaması konusunda da (İmam Ahmed’in tercih edilen rivayeti ve İbn Teymiyye’nin görüşüne göre) akıl ve irade yokluğu sebebiyle boşama vaki olmaz.',
      'Hz. Osman’ın "Delinin ve sarhoşun boşaması geçerli değildir" kavli (Buhârî, Talâk, 11) ve ikrah hadisi.',
      'Aileyi yıkmak, günah işleyen kocayı değil masum eşi ve çocukları cezalandırmak olur; sarhoşa had cezası uygulanır ama nikâhı yıkılmaz.',
      'İbn Kudâme, el-Muğnî, X, 344–352.',
    ],
    contemporaryNote:
      '1917 Osmanlı Hukuk-ı Aile Kararnamesi (md. 104–105), Diyanet İşleri Yüksek Kurulu ve modern İslam aile kanunlarının tamamı, Hz. Osman’ın ve Hanbelî mezhebinin görüşünü esas alarak hem ikrah hem de akıl-iradeyi gideren sarhoşluk hâlindeki boşamaları geçersiz saymaktadır.',
    kaideIds: ['kaide-2', 'kaide-3', 'kaide-19'],
  }),
  buildMesele({
    id: 'kadin-kocanin-kusuru-sebebiyle-fesih',
    code: 'FIK-73B',
    title: 'Eşlerdeki Ağır Hastalık ve Kusurlar Sebebiyle Nikâhın Feshi',
    arabicTitle: 'التفريق للعيوب والأمراض الخطيرة في أحد الزوجين',
    domain: 'Aile Hukuku',
    summary:
      'Eşlerden birinde akıl hastalığı, cüzzam, ağır bulaşıcı hastalık veya evlilik hayatına engel fiziksel kusur çıktığında diğer eşin nikâhı feshetme hakkının kapsamı.',
    introProse:
      'Evlilikte eşlerin fiziksel ve ruhsal sağlığı aile birliğinin sürdürülebilirliği için temel önem taşır. Cinsel iktidarsızlık dışındaki akıl hastalığı (cünûn), cüzzam, alaca hastalığı (baras) ve günümüzdeki ağır bulaşıcı hastalıklar sebebiyle kadının (veya erkeğin) nikâhın feshini isteyip isteyemeyeceği konusunda Ebû Hanîfe ile cumhur arasında belirgin bir fark vardır.',
    quote: [
      'Aile hukukunda zarar (darar) izale edilir; evlilik hayatının aslî gayesini imkânsız kılan ağır kusurda fesih hakkı doğar.',
      'İbn Kayyim, Zâdü’l-Me‘âd, V, 166; Desûkî, II, 277',
    ],
    texts: [
      ['Hadis', 'Muvatta’, Nikâh, 24', 'Hz. Ömer: "Bir adam akıl hastalığı, cüzzam veya baras bulunan bir kadınla evlenirse, kusuru bilmediği için muhayyerdir."'],
      ['Hadis', 'İbn Mâce, Ahkâm, 17', 'İslam’da zarar vermek de zarara zararla karşılık vermek de yoktur.'],
    ],
    hanefi: [
      'Ebû Hanîfe ve Ebû Yûsuf yalnız cinsel kusurlarda kadına fesih hakkı tanır; İmam Muhammed akıl hastalığı ve cüzzamı da ekler.',
      'Hanefî mezhebinde Ebû Hanîfe erkeğin zaten boşama hakkı olduğunu belirterek feshi yalnız kadının kocadaki cinsel kusurlarına hasretmiştir. İmam Muhammed ise akıl hastalığı, cüzzam ve ağır bulaşıcı hastalıklarda da kadının fesih hakkını kabul etmiş ve Osmanlı Kararnamesi (md. 122) bunu kanunlaştırmıştır.',
      'İmam Muhammed’in zararın giderilmesi (def‘-i darar) ilkesiyle yaptığı istihsan.',
      'Bulaşıcı ve tehlikeli hastalıklarla birlikte yaşamaya zorlamak kadına ağır sağlık ve hayat riski yükler.',
      'Merğînânî, el-Hidâye, II, 24; İbn Âbidîn, III, 501.',
    ],
    safii: [
      'Her iki eş de akıl hastalığı, cüzzam, baras ve cinsel engeller sebebiyle nikâhın feshini isteyebilir.',
      'Şâfiî mezhebine göre sayılan yedi temel kusur (akıl hastalığı, cüzzam, baras ve dört cinsel kusur) eşlerden hangisinde bulunursa bulunsun, bunu önceden bilmeyen ve razı olmayan diğer eş nikâhı feshettirebilir.',
      'Hz. Ömer’in akıl hastalığı, cüzzam ve baras sebebiyle fesih hükmü.',
      'Bu ağır hastalıklar evlilikten beklenen ülfet, şefkat ve nesil gayesini kökten zedeler.',
      'Nevevî, Ravdatü’t-Tâlibîn, VII, 169–177.',
    ],
    maliki: [
      '13 civarında ağır bedensel, ruhsal ve bulaşıcı hastalıkta hem kadın hem erkek fesih isteyebilir.',
      'Mâlikî mezhebi kusurların kapsamını geniş tutar; akıl hastalığı, cüzzam, baras, cinsel engeller ve nefrete/bulaşmaya yol açan ağır hastalıklar sebebiyle (akıl hastalığında tedavi için 1 yıl beklenerek) hâkim evliliği fesheder.',
      'Hz. Ömer’in uygulaması ve "zarar izale edilir" (lâ darara) küllî kaidesi.',
      'Hastalığın niteliği evlilik birliğini çekilmez veya tehlikeli kılıyorsa fesih kaçınılmazdır.',
      'Desûkî, Hâşiye, II, 277–282.',
    ],
    hanbeli: [
      'Ağır akıl, cilt ve cinsel hastalıklarda her iki tarafın da fesih hakkı vardır (İbn Kayyim her ağır kusura teşmil eder).',
      'Hanbelî mezhebine göre cünûn, cüzzam, baras, basur/idrar tutamama gibi ağır kusurlar ile cinsel engellerde her iki taraf fesih isteyebilir. İbn Kayyim ise eşlerin birbirinden nefret etmesine veya zarar görmesine yol açan her türlü gizli ağır hastalığı bu kapsama almıştır.',
      'Hz. Ömer’in hükmü ve satım akdindeki ayıp muhayyerliğine yapılan evleviyet kıyası.',
      'Bir maldaki kusurda dahi iade hakkı varken, ömür boyu sürecek evlilikteki ağır hastalıkta fesih hakkı evleviyetle tanınır.',
      'İbn Kudâme, el-Muğnî, X, 57–67.',
    ],
    contemporaryNote:
      'Günümüzde HIV/AIDS, ağır bulaşıcı hastalıklar, ağır şizofreni ve kronik bağımlılıklar gibi evlilik birliğini ve eşin sağlığını tehdit eden durumlarda, İmam Muhammed, Mâlikî ve Hanbelî (İbn Kayyim) içtihadı doğrultusunda yargısal boşanma (tefrîk) meşru kabul edilmektedir.',
    kaideIds: ['kaide-19', 'kaide-20', 'kaide-17'],
  }),
  buildMesele({
    id: 'kiz-cocuklarin-kucuk-yasta-evlendirilmesi',
    code: 'FIK-74B',
    title: 'Evlilik Ehliyetinde Bulûğ Yaşı ve Velinin Küçükleri Evlendirme Yetkisi (İcbâr)',
    arabicTitle: 'أهلية الزواج وتزويج الصغير والصغيرة بين المذاهب',
    domain: 'Aile Hukuku',
    summary:
      'Evlilikte babanın/dedenin küçük çocukları rızaları olmadan evlendirme (velâyet-i icbâr) yetkisinin kapsamı, bulûğa erdiklerinde fesih hakkı (hıyârü’l-bulûğ) ve bu yetkinin sınırları.',
    introProse:
      'Klasik fıkıh kitaplarında "velâyet-i icbâr" başlığı altında incelenen bu mesele, İslam aile hukukunda ergenlik ve rüşd şartının evlilik ehliyetiyle ilişkisini ortaya koyar. İbn Şübrüme ve Ebû Bekir el-Esamm gibi erken dönem fakihleri bulûğdan önce evliliği tamamen reddederken, dört mezhep de bu yetkiyi dar şartlara bağlamış ve Hanefîler baba-dede dışındaki velilerin evlendirmesinde "bulûğ muhayyerliği" (hıyârü’l-bulûğ) tanımıştır.',
    quote: [
      'Yetimleri nikâh çağına (belaga’n-nikâh) erişinceye kadar deneyin; onlarda rüşd (olgunluk) görürseniz mallarını kendilerine verin.',
      'Nisâ Sûresi, 4/6',
    ],
    texts: [
      ['Ayet', 'Nisâ Sûresi, 4/6', 'Nikâh çağına (belaga’n-nikâh) ulaşmalarıyla birlikte rüşd (akıl ve olgunluk) şartına işaret edilir.'],
      ['Hadis', 'Buhârî, Nikâh, 42', 'Dul kadın açık izni olmadan, bekâr kız da kendi rızası/izni alınmadan evlendirilemez.'],
    ],
    hanefi: [
      'Yetişkin kadında rıza esastır (icbâr yoktur); küçükte baba/dede dışındaki velinin akdinde bulûğda fesih hakkı (hıyârü’l-bulûğ) vardır.',
      'Hanefî mezhebine göre bulûğa ermiş yetişkin kız veya erkek üzerinde babanın dahi zorla evlendirme (icbâr) yetkisi kesinlikle yoktur. Küçük yaşta amca/kardeş gibi velilerce yapılan akitlerde ise çocuk bulûğa erdiğinde tek taraflı fesih hakkına (hıyârü’l-bulûğ) sahiptir.',
      'Buhârî’deki "Bekâr kızın izni alınır" hadisi ile yetişkin kişinin tam fiil ehliyeti.',
      'Yetişkin kadın malî sözleşmelerde tam ehliyetli olduğuna göre kendi hayatını ilgilendiren evlilikte evleviyetle rızası şarttır.',
      'Merğînânî, el-Hidâye, I, 191–194; Kâsânî, II, 241.',
    ],
    safii: [
      'Yalnız baba ve dede belirli sıkı maslahat şartlarıyla (denklik, mehr-i misil, düşmanlık olmaması) yetkili görülmüştür.',
      'Şâfiî mezhebinde baba ve dede dışındaki hiçbir veli küçüğü evlendiremez; baba için de yedi sıkı maslahat şartı (denk eş, mehr-i misil, zarar bulunmaması) aranır ve kızın bulûğdan önce evlendirilmemesi müstehap görülür.',
      'Çocuğun maslahatını koruma ilkesi ve babanın şefkat karinesi.',
      'Şartlardan biri (ör. denklik veya mehr-i misil) eksikse akit doğrudan batıl olur.',
      'Nevevî, Ravdatü’t-Tâlibîn, VII, 45–52.',
    ],
    maliki: [
      'Yalnız baba (ve vasisi) sıkı maslahat şartıyla yetkilidir; ancak zifafın fiziksel/ruhsal olgunluk olmadan yapılması haramdır.',
      'Mâlikî mezhebinde de baba dışındaki hiçbir velinin küçükler üzerinde yetkisi yoktur; ayrıca fiziksel ve ruhsal olarak evliliğe hazır olmayan kızın zifafa zorlanması zarar yasağı gereği haramdır.',
      'Medine uygulaması ve "zarar vermek yoktur" (lâ darara) hadisi.',
      'Evliliğin gayesi sükûnet ve merhamettir; olgunluk olmadan fiilî evlilik zarar doğurur.',
      'Desûkî, Hâşiye, II, 222–225.',
    ],
    hanbeli: [
      'Baba dışındaki veliler küçüğü evlendiremez; 9 yaş sonrası (veya bulûğda) kızın rızasının alınması şartı (ikinci rivayet) öne çıkar.',
      'Hanbelî mezhebinde İmam Ahmed’in ikinci bir rivayetine ve İbn Teymiyye’nin tercihine göre babanın bile yetişkin/bâliğ kızı rızası olmadan evlendirmesi kesinlikle haram ve geçersizdir.',
      'Müslim’deki "Bekâr kızdan kendi nefsi hakkında izin istenir" hadisi.',
      'Zorla evlendirme kadının ömür boyu mutluluğunu zedeleyen bir zulümdür.',
      'İbn Kudâme, el-Muğnî, IX, 398–405.',
    ],
    contemporaryNote:
      '1917 Osmanlı Hukuk-ı Aile Kararnamesi (md. 4–7) ve Diyanet İşleri Yüksek Kurulu, Nisâ 4/6’daki "nikâh çağı ve rüşd" ilkesi ile İbn Şübrüme’nin görüşünü ve kamu maslahatını esas alarak ergenlik ve psikolojik-hukukî olgunluk (rüşd) yaşına ulaşmadan çocukların evlendirilmesini dinen ve hukuken yasaklamıştır.',
    kaideIds: ['kaide-19', 'kaide-58', 'kaide-39'],
  }),
  buildMesele({
    id: 'kocanin-evlilik-ici-zarari-siddet-tefrik',
    code: 'FIK-75B',
    title: 'Şiddetli Geçimsizlik ve Zarar (Darar / Şikâk) Sebebiyle Hakem Yoluyla Boşanma',
    arabicTitle: 'التفريق للضرر والشقاق وسلطة الحكمين في الطلاق',
    domain: 'Aile Hukuku',
    summary:
      'Kocanın eşine fiziksel veya sözlü eziyet etmesi yahut ailede şiddetli geçimsizlik (şikâk) çıkması hâlinde, Nisâ 4/35 ayetindeki aile hakemlerinin kocanın rızası olmadan evliliği sonlandırma yetkisi.',
    introProse:
      'Nisâ Sûresi’nin 35. ayeti, eşler arasında derin anlaşmazlık (şikâk) çıktığında her iki aileden birer hakem gönderilmesini emreder. Bu hakemlerin (ve hâkimin) koca boşamaya yanaşmasa dahi evliliği sona erdirme (tefrîk) yetkisine sahip olup olmadığı, Mâlikî mezhebinin "zarar sebebiyle boşanma" doktrini ile Hanefî-Şâfiî vekâlet teorisi arasındaki en önemli ayrımlardan biridir.',
    quote: [
      'Eğer karı kocanın aralarının açılmasından korkarsanız, erkeğin ailesinden bir hakem ve kadının ailesinden bir hakem gönderin.',
      'Nisâ Sûresi, 4/35',
    ],
    texts: [
      ['Ayet', 'Nisâ Sûresi, 4/35', 'İkisi (hakemler) barıştırmak isterlerse Allah aralarını uzlaştırır.'],
      ['İcmâ / Eser', 'Muvatta’, Talâk, 51', 'Hz. Ali’nin hakemlere: "Görevinizin ne olduğunu biliyor musunuz? Uygun görürseniz birleştirir, uygun görürseniz ayırırsınız" demesi.'],
    ],
    hanefi: [
      'Hakemler eşlerin vekili hükmündedir; koca yetki vermedikçe tek taraflı boşayamazlar, hâkim kocayı tazirle ıslah eder.',
      'Klasik Hanefî görüşüne göre boşama yetkisi kocaya aittir; hakemler arabuluculuk yapar ve koca açıkça vekâlet vermedikçe boşama kararı veremez. Ancak müteahhir Hanefîler (ve 1917 Osmanlı Kararnamesi md. 130) kadının şiddet mağduriyetini önlemek için Mâlikî görüşünü kanunlaştırmıştır.',
      'Talâkın kocanın elinde olduğu hadisi ve hakemlerin arabulucu (vekil) sıfatı.',
      'Klasik dönemde kocanın zulmü hâkimin cezaî yaptırımlarıyla (tazir, hapis) önlenmeye çalışılmıştır.',
      'Kâsânî, Bedâyiu’s-Sanâyi’, II, 334; İbn Âbidîn, III, 202.',
    ],
    safii: [
      'Meşhur görüşte hakemler eşlerin vekilidir; ikinci görüşte (kavl-i cedîd içi vech) hâkimin görevlendirdiği hakem (hâkim) sıfatıyla ayırabilirler.',
      'Şâfiî mezhebinde ağırlıklı görüş hakemlerin vekil olduğu yönündedir; ancak güçlü ikinci bir içtihada göre hakemler bizzat hâkim yetkisi taşır ve barışma imkânı kalmadığında kocanın rızası olmasa da tefrîk kararı verebilirler.',
      'Nisâ 4/35 ayetindeki "hakem" (yargıç) kelimesinin lafzî anlamı ile vekâlet tartışması.',
      'Ayette "vekil" değil "hakem" tabirinin seçilmesi karar verme yetkisine işaret eder.',
      'Nevevî, Ravdatü’t-Tâlibîn, VII, 367–372.',
    ],
    maliki: [
      'Kadın şiddet veya hakaret (darar) ispatlarsa hâkim doğrudan boşar; şikâkta ise hakemler kocanın rızası olmadan tefrîk kararı verir.',
      'Mâlikî mezhebine göre kocanın eşine eziyet etmesi, dövmesi, hakaret etmesi veya sebepsiz terk etmesi hâlinde hâkim doğrudan bâin talâkla boşar. Geçimsizlik (şikâk) hâlinde ise atanan iki hakem barıştıramazsa koca razı olmasa dahi kesin olarak evliliği sonlandırır.',
      'Nisâ 4/35 ayetindeki "hakem" lafzı, Hz. Ali, Hz. Osman ve İbn Abbas’ın hakemlere ayırma yetkisi veren uygulamaları.',
      'İslam’da zarar izale edilir; eziyet gören bir kadını kocanın rızasına mahkûm etmek zulmü sürdürmektir.',
      'Desûkî, Hâşiye, II, 345–348; İbn Rüşd, II, 78.',
    ],
    hanbeli: [
      'Meşhur ikinci rivayete (ve İbn Teymiyye’ye) göre hakemler hâkim yetkisine sahiptir ve zararda evliliği ayırabilir.',
      'Hanbelî mezhebinde İmam Ahmed’den iki rivayet vardır; İbn Kudâme ve İbn Teymiyye’nin güçlü bulduğu çizgiye göre hakemler (ve hâkim), kadına eziyet ve şiddetli geçimsizlik hâlinde kocanın rızası aranmaksızın ayrılık kararı verebilir.',
      'Hz. Ali’nin hakemlere "Uygun görürseniz ayırırsınız" talimatı ve "lâ darara" hadisi.',
      'Hakemlik görevi yalnızca nasihat etmek değil, çözümsüz krizi adaletle karara bağlamaktır.',
      'İbn Kudâme, el-Muğnî, X, 259–264.',
    ],
    contemporaryNote:
      '1917 Osmanlı Hukuk-ı Aile Kararnamesi’nin 130. maddesiyle hukuk sistemimize giren ve bugün tüm modern İslam aile yasalarında yer alan "şiddetli geçimsizlik ve zarar sebebiyle yargısal boşanma", doğrudan Mâlikî mezhebinin kadını koruyan bu içtihadına dayanmaktadır.',
    kaideIds: ['kaide-19', 'kaide-20', 'kaide-58'],
  }),
  buildMesele({
    id: 'evlilikte-zina-suclamasi-ve-nesep-reddi',
    code: 'FIK-76B',
    title: 'Liân (Lanetleşme) ve Modern DNA Testlerinin Nesep İspatındaki Rolü',
    arabicTitle: 'اللعان ونفي النسب وحجية البصمة الوراثية (DNA)',
    domain: 'Aile Hukuku',
    summary:
      'Kocanın eşine zina isnadı veya doğan çocuğun nesebini reddetmesi hâlinde uygulanan liân usûlü, liân sonrası ebedî evlenme yasağı ve modern genetik (DNA) testlerinin fıkhî değeri.',
    introProse:
      'Nûr Sûresi’nin 6–9. ayetlerinde düzenlenmiş olan liân (hâkim huzurunda karşılıklı yeminleşme), hem kadını ispatsız iftiradan koruyan hem de çocuğun nesebine dair krizi çözen bir usûldür. Liân ile ayrılan eşlerin bir daha evlenip evlenemeyeceği (ebedî haramlık) konusunda Hanefîler ile cumhur arasında fark bulunmakta; çağımızda ise DNA testlerinin liân yerine geçip geçmeyeceği tartışılmaktadır.',
    quote: [
      'Çocuk evlilik yatağına (firâşa) aittir; zina edene ise mahrumiyet vardır.',
      'Buhârî, Ferâiz, 18; Müslim, Radâ‘, 36',
    ],
    texts: [
      ['Ayet', 'Nûr Sûresi, 24/6–7', 'Eşlerine zina isnat edip kendilerinden başka şahitleri olmayanların şahitliği, doğru söylediğine dair dört defa Allah adına yemin etmesi ve beşincide yalan söylüyorsa Allah’ın lanetinin üzerine olmasını dilemesidir.'],
      ['Hadis', 'Buhârî, Talâk, 31', 'Sehl b. Sa’d: Liân yapan karı-koca hakkında sünnet, aralarının ayrılması ve bir daha asla birleşmemeleridir.'],
    ],
    hanefi: [
      'Liân ile hâkim bâin talâk kararı verir; koca sonradan kendisini yalanlarsa (ekzebe nefseh) yeniden evlenebilirler.',
      'Hanefî mezhebine göre liân kendi başına ebedî haramlık doğurmaz; koca sonradan iftira ettiğini itiraf eder ve kazf (iftira) cezasını çekerse yeni nikâhla yeniden evlenmeleri caiz olur.',
      'Ebedî haramlığın ancak kesin nassla (nesep, sıhriyet, süt) sabit olacağı; yalan itirafıyla liânın hükmünün kalkması.',
      'Pişman olan kocanın hatasını itiraf edip kadının şerefini iade etmesi hâlinde ailenin yeniden kurulma kapısı açık bırakılır.',
      'Merğînânî, el-Hidâye, II, 22–24; Kâsânî, III, 244.',
    ],
    safii: [
      'Koca yeminini tamamladığı anda araları derhal ayrılır ve bir daha ebediyen evlenemezler.',
      'Şâfiî mezhebine göre liân yeminleriyle nikâh fesholur ve koca sonradan kendisini yalanlasa dahi eşler arasına ebedî evlenme engeli (hürmet-i müebbede) girer.',
      'Buhârî ve Ebû Dâvûd’daki "Liân yapan iki kişi ebediyen bir araya gelemez" sahih hadisi.',
      'Karşılıklı lanet ve ağır şeref ithamı, evlilik için gereken güven ve saygı zeminini geri dönülmez biçimde yıkar.',
      'Nevevî, Ravdatü’t-Tâlibîn, VIII, 326–331.',
    ],
    maliki: [
      'Liânla birlikte aralarında ebedî evlenme yasağı doğar; koca itiraf etse dahi tekrar evlenemezler.',
      'Mâlikî mezhebi de Sehl b. Sa’d hadisi ve Hz. Ömer’in uygulamasına dayanarak liân yapan eşlerin bir daha hiçbir surette nikâhlanamayacağına hükmeder.',
      'Muvatta’, Talâk, 35 ve Hz. Ömer’in "Bir daha asla birleşemezler" kararı.',
      'Liân, aile mahremiyetini ve karşılıklı güveni tamamen tüketen ağır bir ayrılıktır.',
      'Desûkî, Hâşiye, II, 456.',
    ],
    hanbeli: [
      'Liân yeminleri tamamlanınca evlilik fesholur ve aralarında ebedî haramlık sabit olur.',
      'Hanbelî mezhebi de Şâfiî ve Mâlikîlerle aynı şekilde liânın ebedî ayrılık doğurduğunu kabul eder; koca sonradan yalan söylediğini ikrar ederse nesep sabit olur ama eski eşiyle yeniden evlenemez.',
      'Sehl b. Sa’d ve İbn Ömer hadislerinin sarih metni.',
      'Nebevî sünnetteki ebedî ayrılık hükmü, yalan yere liânı caydırıcı bir müeyyide görevi de görür.',
      'İbn Kudâme, el-Muğnî, XI, 146–150.',
    ],
    contemporaryNote:
      'İslam Fıkıh Akademisi (2002, 16. dönem kararı), modern DNA (genetik parmak izi) testlerinin kayıp çocukların tespiti, hastanede karışan bebekler ve felaket kimliklendirmelerinde kesin karine olarak kullanılabileceğini; ancak meşru evlilik içinde doğan çocuğun nesebini keyfî şüpheyle sarsmak için şer’î firâş ve liân kuralının önüne geçirilemeyeceğini karara bağlamıştır.',
    kaideIds: ['kaide-4', 'kaide-76', 'kaide-19'],
  }),
];
