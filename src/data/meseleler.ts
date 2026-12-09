import type { FiqhMesele, MadhhabId } from '../types/fiqh';
import { EK_MESELELER } from './ekMeseleler';
import { GUNLUK_MESELELER } from './gunlukMeseleler';
import { MESELELER_AILE_EK } from './meselelerAileEk';
import { MESELELER_IBADET_EK } from './meselelerIbadetEk';
import { MESELELER_MIRAS_EK } from './meselelerMirasEk';
import { MESELELER_MUAMELAT_EK } from './meselelerMuamelatEk';
import { MESELELER_USUL_GUNCEL_EK } from './meselelerUsulGuncelEk';
import { MESELELER_IBADET_200 } from './meselelerIbadet200';
import { MESELELER_MUAMELAT_200 } from './meselelerMuamelat200';
import { MESELELER_AILE_200 } from './meselelerAile200';
import { MESELELER_MIRAS_200 } from './meselelerMiras200';
import { MESELELER_USUL_200 } from './meselelerUsul200';
import { MESELELER_GUNCEL_200 } from './meselelerGuncel200';

export const MADHHAB_META: Record<
  MadhhabId,
  { name: string; founder: string; era: string; methodSummary: string }
> = {
  hanefi: {
    name: 'Hanefî',
    founder: 'İmâm-ı A’zam Ebû Hanîfe',
    era: 'ö. 150/767 · Kûfe / Bağdat',
    methodSummary: 'Re’y, kıyas, istihsan ve örf merkezli sistematik istinbat geleneği.',
  },
  safii: {
    name: 'Şâfiî',
    founder: 'İmâm Muhammed b. İdrîs eş-Şâfiî',
    era: 'ö. 204/820 · Mekke / Kahire',
    methodSummary: 'Nassın zâhiri, sahih haber-i vâhid ve kurallı kıyas dengesi.',
  },
  maliki: {
    name: 'Mâlikî',
    founder: 'İmâm Mâlik b. Enes',
    era: 'ö. 179/795 · Medine',
    methodSummary: 'Amel-i ehl-i Medîne, mesâlih-i mürsele ve sedd-i zerâi’ odaklı fıkıh.',
  },
  hanbeli: {
    name: 'Hanbelî',
    founder: 'İmâm Ahmed b. Hanbel',
    era: 'ö. 241/855 · Bağdat',
    methodSummary: 'Hadis ve sahâbe fetvasına öncelik veren eser merkezli içtihat.',
  },
};

export const FIQH_MESELELER: FiqhMesele[] = [
  {
    id: 'seferilik-ve-kasr',
    code: 'FIK-01',
    title: 'Seferîlik Mesafesi ve Namazların Kasrı',
    arabicTitle: 'مسافة القصر وحكم صلاة المسافر',
    domain: 'İbadet',
    consensusStatus: 'İhtilaflı Mesele',
    readMinutes: 7,
    featured: true,
    summary:
      'Yolculuk hâlinde dört rekâtlı farz namazların iki rekât kılınmasının hükmü (azîmet mi ruhsat mı) ve asgarî yolculuk mesafesinin tespiti üzerine dört mezhebin delil tahlili.',
    introProse:
      'İslam ibadet hukukunda kolaylaştırma (teysîr) ilkesinin en belirgin tatbik alanlarından biri sefer ruhsatıdır. Fakihler dört rekâtlı farz namazların yolculukta iki rekât kılınabileceği hususunda ittifak etmekle birlikte, bunun yolcu için bağlayıcı bir vecibe (azîmet) mi yoksa tercihe bağlı bir kolaylık (ruhsat) mı olduğu ve sefer hâlinin hangi mesafeyle başlayacağı noktasında farklı içtihatlar geliştirmiştir. Bu ayrışma, nasslardaki meşakkat illetinin örfî zaman ölçüsüyle mi yoksa sabit mesafe ölçüsüyle mi sınırlandırılacağı sorusuna dayanır.',
    pullQuote: {
      text: 'Meşakkat teysîri celb eder; ancak ibadetlerde ölçü, ferdi zorluk derecesi değil, şer’in zâbit kıldığı sefer vasfıdır.',
      attribution: 'Serahsî, el-Mebsût, Kitâbü’s-Salât',
    },
    primaryTexts: [
      {
        type: 'Ayet',
        reference: 'Nisâ Sûresi, 4/101',
        text: 'Yeryüzünde sefere çıktığınız zaman, kâfirlerin size kötülük etmesinden endişe ederseniz, namazı kısaltmanızda size bir günah yoktur.',
      },
      {
        type: 'Hadis',
        reference: 'Müslim, Salâtü’l-müsâfirîn, 4',
        text: 'Hz. Ömer’in sorusu üzerine Resûlullah (s.a.v.) şöyle buyurdu: Bu, Allah’ın size verdiği bir sadakadır; O’nun sadakasını kabul ediniz.',
      },
      {
        type: 'İcmâ / Eser',
        reference: 'Buhârî, Taksîrü’s-salât, 4',
        text: 'İbn Ömer ve İbn Abbas dört berîdlik (yaklaşık 16 fersah) yolculuklarda namazı kısaltır ve oruçlarını bozarlardı.',
      },
    ],
    opinions: {
      hanefi: {
        madhhab: 'hanefi',
        rulingSummary: 'Kasr vaciptir (azîmet); mesafe 3 günlük yürüyüş (~90 km).',
        detailedRuling:
          'Hanefî mezhebine göre seferî olan kimsenin dört rekâtlı farz namazları iki rekât olarak kılması vaciptir; bilerek dört rekât kılması tahrîmen mekruhtur. Asgarî mesafe deve yürüyüşü veya yaya yürüyüşüyle üç merhale (yaklaşık 18 fersah / ~90 km) olarak takdir edilir.',
        evidence:
          'Hz. Âişe’den rivayet edilen "Namaz ilk farz kılındığında ikişer rekât idi; sefer namazı öylece bırakıldı, hazar namazına ilave yapıldı" hadisi ve mestler üzerine üç gün meshetme süresiyle yapılan kıyas.',
        reasoning:
          'Sefer namazı aslî hâli üzere iki rekâttır; dolayısıyla iki rekât kılmak bir indirim değil, yolcuya tahsis edilmiş aslî görevdir. Süre ölçüsü olarak örfte yerleşmiş üç günlük seyahat birimi esas alınır.',
        classicalSource: 'Kâsânî, Bedâyiu’s-Sanâyi’, I, 91–94; Merğînânî, el-Hidâye, I, 80.',
      },
      safii: {
        madhhab: 'safii',
        rulingSummary: 'Kasr ruhsattır; mesafe 2 merhale / 4 berîd (~81–89 km).',
        detailedRuling:
          'Şâfiî mezhebine göre namazı kısaltmak ruhsattır; yolcu isterse iki rekât kısaltır, isterse dört rekât tamamlar. Ancak üç merhaleyi aşan yolculuklarda ihtilaftan kurtulmak için kasr daha faziletlidir. Mesafe 16 fersah (4 berîd / iki merhale) olarak belirlenir.',
        evidence:
          'Nisâ 4/101 ayetindeki "size bir günah yoktur" (fe-leyse aleyküm cünâhun) ifadesi ibaha ve ruhsat bildirir. İbn Ömer ve İbn Abbas’ın dört berîdlik uygulamaları sahâbe tefsiri niteliğindedir.',
        reasoning:
          'Ruhsatın tabiatı mükellefe seçim hakkı tanımaktır. Seferin mubah bir maksada dayanması şart koşulur; masiyet yolculuğunda ruhsat işlemez.',
        classicalSource: 'Nevevî, el-Mecmû’, IV, 321–338; Şîrâzî, el-Mühezzeb, I, 102.',
      },
      maliki: {
        madhhab: 'maliki',
        rulingSummary: 'Kasr müekked sünnettir; mesafe 4 berîd (~81–89 km).',
        detailedRuling:
          'Mâlikî mezhebinde meşhur görüşe göre kasr kuvvetli bir sünnettir; tam kılmak caiz olmakla birlikte mekruh veya hilâf-ı evlâ görülür. Mesafe dört berîd (48 Hâşimî mili) olarak belirlenir.',
        evidence:
          'Resûlullah’ın (s.a.v.) bütün yolculuklarında devamlı surette namazları iki rekât kılmış olması ve Medine amelinin bu yönde istikrar kazanması.',
        reasoning:
          'Peygamber’in fiilî devamlılığı sünnet-i müekkede derecesini sabit kılar; bununla birlikte tam kılanın namazının bâtıl olduğuna dair kati bir yasak bulunmamaktadır.',
        classicalSource: 'İbn Rüşd, Bidâyetü’l-Müctehid, I, 166–170; Sahnûn, el-Müdevvene, I, 118.',
      },
      hanbeli: {
        madhhab: 'hanbeli',
        rulingSummary: 'Kasr ruhsattır ve tam kılmaktan efdaldir; mesafe 4 berîd (~81–89 km).',
        detailedRuling:
          'Hanbelî mezhebine göre kasr caiz bir ruhsat olup tam kılmaktan daha faziletlidir. Yolcunun tam kılması mekruh olmamakla birlikte sünnete muhaliftir. Mesafe dört berîd (16 fersah) olarak kabul edilir.',
        evidence:
          'Hz. Peygamber’in "Allah’ın sadakasını kabul ediniz" buyruğu teşvik ve tercih ifade eder; Hz. Osman’ın Mina’da namazı tam kılması ise kasrın vücubiyetine engel teşkil eder.',
        reasoning:
          'Sahâbenin farklı uygulamaları (Hz. Osman ve Hz. Âişe’nin tam kılması) kasrın zorunlu değil, teşvik edilmiş bir ruhsat olduğunu gösterir.',
        classicalSource: 'İbn Kudâme, el-Muğnî, III, 104–112.',
      },
    },
    contemporaryNote:
      'Modern ulaşım vasıtalarının (uçak, yüksek hızlı tren) 90 km mesafeyi bir saatten kısa sürede katetmesi, mesafenin mi yoksa zamanın mı esas alınacağı tartışmasını yeniden gündeme taşımıştır. Günümüzde Diyanet İşleri Yüksek Kurulu ve İslam Fıkıh Akademisi’nin ağırlıklı görüşü, sübjektif meşakkat yerine objektif hukukî güvenlik sağlayan ~90 km mesafe ölçüsünün korunması yönündedir.',
    relatedKaideIds: ['kaide-17', 'kaide-18', 'kaide-36'],
  },
  {
    id: 'bey-bil-vefa',
    code: 'FIK-02',
    title: 'Bey’ bi’l-Vefâ ve Modern Teminatlı Finansman',
    arabicTitle: 'بيع الوفاء وحكمه في المعاملات المالية',
    domain: 'Muamelat',
    consensusStatus: 'İhtilaflı Mesele',
    readMinutes: 8,
    summary:
      'Satıcının bedeli iade ettiğinde malı geri alma şartıyla yaptığı satış akdinin hukukî mahiyeti: Gerçek bir satım mı, rehin mi, yoksa karma (mürekkep) bir akit mi?',
    introProse:
      'Hicrî beşinci asırda Mâverâünnehir ve Belh çevresinde artan borçlanma ihtiyacı karşısında, faizsiz finansman temini amacıyla geliştirilen bey’ bi’l-vefâ (vefaen satış), klasik fıkıh tarihinin en dikkat çekici hukukî inşalarından biridir. Satıcı taşınmazını alıcıya teslim ederek nakit elde eder; borcunu geri ödediğinde malını geri alma hakkını saklı tutar. Bu akdin fâsid satış mı, sahih rehin mi, yoksa kendine özgü karma bir sözleşme mi olduğu yüzyıllar boyu yoğun tartışmalara konu olmuş ve Mecelle-i Ahkâm-ı Adliyye’de kanunlaşmıştır.',
    pullQuote: {
      text: 'Akitlerde itibar makâsıd ve meânîyedir; elfâz ve mebânîye değildir.',
      attribution: 'Mecelle-i Ahkâm-ı Adliyye, Madde 3',
    },
    primaryTexts: [
      {
        type: 'Ayet',
        reference: 'Bakara Sûresi, 2/275',
        text: 'Allah alışverişi helâl, faizi ise haram kılmıştır.',
      },
      {
        type: 'Hadis',
        reference: 'Beyhakî, es-Sünenü’l-kübrâ, V, 350',
        text: 'Menfaat sağlayan her karz (ödünç) ribâdır. (Fıkıh literatüründe istidlâl edilen meşhur ilke)',
      },
      {
        type: 'İcmâ / Eser',
        reference: 'Mecelle, Madde 118 & 396–403',
        text: 'Bey’ bi’l-vefâ, bir kimse bir malı âhara, semenini reddettikte geri almak üzere satmaktır ki bazı vecihle sahih bey’, bazı vecihle fâsid bey’ ve bazı vecihle rehin hükmündedir.',
      },
    ],
    opinions: {
      hanefi: {
        madhhab: 'hanefi',
        rulingSummary: 'Müteahhirûn nezdinde rehin / karma akit olarak caizdir (Mecelle).',
        detailedRuling:
          'Mütekaddimûn Hanefîlerin bir kısmı akdi fâsid satış sayarken, Belh ve Semerkand fakihleri ile Mecelle bunu "mürekkep akit" (hem bey’ hem rehin hükümleri taşıyan) olarak kabul etmiştir. Buna göre alıcı maldan yararlanabilir ancak malı üçüncü şahsa satamaz; satıcı da bedeli ödediğinde malı geri alabilir.',
        evidence:
          'İhtiyaç (hâcet) umûmîleştiğinde zaruret menzilesine iner (Mecelle md. 32) ilkesi ve örfî teamül.',
        reasoning:
          'Toplumun kredi ihtiyacını faize bulaşmadan karşılayacak hukukî bir teminat mekanizmasına duyulan zaruret, istihsan yoluyla bu akdin rehin hükümlerine yaklaştırılmasını gerektirmiştir.',
        classicalSource: 'İbn Âbidîn, Reddü’l-Muhtâr, V, 276–279; Ali Haydar Efendi, Dürerü’l-Hükkâm, I, 421.',
      },
      safii: {
        madhhab: 'safii',
        rulingSummary: 'Şart akdin içine dercedilirse akit bâtıldır; ayrıca vaat olursa ihtilaflı.',
        detailedRuling:
          'Şâfiî mezhebinin mu’temed görüşüne göre geri alma şartı akdin metnine dahil edildiğinde mülkiyetin kesinliğine (muktezâ-yı akit) aykırı olduğundan satım akdi bâtıl olur. Şart akit dışında bağlayıcı olmayan bir vaat şeklinde kalırsa akit zahiren sahih görülür.',
        evidence:
          'Akdin tabiatı (muktezâsı) tam ve süresiz mülkiyet intikalidir; bunu kısıtlayan şartlar fâsid şart hükmündedir.',
        reasoning:
          'Şâfiî usûlünde akitlerin lafız ve zahirî rükünleri esas alınır; rehin maksadını bey’ kalıbıyla gizlemek hîle-i şer’iyye tehlikesi doğurur.',
        classicalSource: 'Nevevî, Ravzatü’t-Tâlibîn, III, 402; Heytemî, Tuhfetü’l-Muhtâc, IV, 319.',
      },
      maliki: {
        madhhab: 'maliki',
        rulingSummary: 'Sedd-i zerâi’ ilkesi gereği faize vesile olduğundan caiz değildir.',
        detailedRuling:
          'Mâlikî mezhebi, bey’ bi’l-vefâ akdini (bey’u’s-sünyâ olarak da anılır) menfaat getiren borca (karz-ı cerr-i menfaat) dolaylı yol açtığı gerekçesiyle bâtıl kabul eder.',
        evidence:
          'Sedd-i zerâi’ (harama giden yolların kapatılması) prensibi ve İbn Ömer’in şüpheli satış biçimlerini yasaklayan rivayetleri.',
        reasoning:
          'Alıcının, satıcıya verdiği para karşılığında malın semeresinden (kira veya ürününden) faydalanması fiilen faizli kredi sonucunu doğurur; bu nedenle şeklî satış lafzı işlemi meşrulaştırmaz.',
        classicalSource: 'Karâfî, el-Furûk, III, 266; Desûkî, Hâşiye, III, 77.',
      },
      hanbeli: {
        madhhab: 'hanbeli',
        rulingSummary: 'Faiz hilesi niteliği taşıdığından sahih değildir.',
        detailedRuling:
          'Hanbelî fakihleri (özellikle İbn Teymiyye ve İbn Kayyim), bey’ bi’l-vefâ’nın hakikatte faizli ödünç sözleşmesi olduğunu, sadece bey’ adıyla perdelendiğini belirterek akdi geçersiz sayarlar.',
        evidence:
          'Akitlerde itibar kasda ve hakikate göredir; tarafların gerçek kastı alım-satım değil, teminatlı ve menfaatli borçlanmadır.',
        reasoning:
          'Haram olan bir sonucun meşru bir akit ismi altında elde edilmesi (hîle) dinen muteber değildir.',
        classicalSource: 'İbn Teymiyye, Mecmûu’l-Fetâvâ, XXIX, 334; İbn Kayyim, İ’lâmü’l-Muvakkiîn, III, 178.',
      },
    },
    contemporaryNote:
      'İslam İşbirliği Teşkilatı Uluslararası İslam Fıkıh Akademisi (Cidde, 1992, Karar No: 66/4/7), bey’ bi’l-vefâ’nın hakikatte menfaat sağlayan bir borçlanma işlemi olduğunu tespit ederek çağdaş finansal işlemlerde faizli krediye alternatif olarak kullanılmasını caiz görmemiştir. Bunun yerine murâbaha, icâre ve sukûk gibi şeffaf teminatlı enstrümanlar tercih edilir.',
    relatedKaideIds: ['kaide-2', 'kaide-3', 'kaide-32'],
  },
  {
    id: 'nikahta-velinin-izni',
    code: 'FIK-03',
    title: 'Nikâhta Velînin İzni ve Akdin Sıhhati',
    arabicTitle: 'ولاية النكاح وأثرها في صحة العقد',
    domain: 'Aile Hukuku',
    consensusStatus: 'İhtilaflı Mesele',
    readMinutes: 6,
    summary:
      'Akıl bâliğ ve reşîd bir kadının velîsinin izni olmaksızın kendi nikâh akdini bizzat icra etmesinin geçerliliği ve denklik (kefâet) ilkesinin rolü.',
    introProse:
      'İslam aile hukukunda evlilik akdi, hem şahsî hukuk hem de toplumsal nizam bakımından yüksek öneme sahiptir. Fakihler erkeğin kendi nikâhını akdedebileceğinde ittifak etmekle birlikte, akıl bâliğ bir kadının velîsinin izni olmaksızın evlenip evlenemeyeceği konusunda iki temel ekole ayrılmıştır. Bu ihtilaf, kadının mâlî konulardaki tam tasarruf ehliyetinin evlilik akdine kıyas edilip edilemeyeceği ile ilgili hadislerin sahihliği ve delalet derecesi etrafında şekillenir.',
    pullQuote: {
      text: 'Kendi malı üzerinde tam tasarruf ehliyetine sahip olan reşîd kadın, bizzat kendisine ait olan nikâh hakkında da söz sahibidir.',
      attribution: 'Merğînânî, el-Hidâye, Kitâbü’n-Nikâh',
    },
    primaryTexts: [
      {
        type: 'Ayet',
        reference: 'Bakara Sûresi, 2/232',
        text: 'Boşanan kadınlar iddetlerini doldurduklarında, aralarında meşru şekilde anlaştıkları takdirde, eski kocalarıyla evlenmelerine engel olmayın.',
      },
      {
        type: 'Hadis',
        reference: 'Ebû Dâvûd, Nikâh, 20; Tirmizî, Nikâh, 14',
        text: 'Velîsiz nikâh olmaz. (Lâ nikâha illâ bi-veliyyin)',
      },
      {
        type: 'Hadis',
        reference: 'Müslim, Nikâh, 66',
        text: 'Dul kadın kendi nefsi hakkında velîsinden daha çok hak sahibidir; bekâr kızın ise kendisinden izin istenir.',
      },
    ],
    opinions: {
      hanefi: {
        madhhab: 'hanefi',
        rulingSummary: 'Akıl bâliğ kadın kendi nikâhını akdedebilir; denk (küfüv) değilse velînin fesih hakkı vardır.',
        detailedRuling:
          'Ebû Hanîfe ve Ebû Yûsuf’a göre akıl bâliğ kadın (bekâr veya dul) velîsinin izni olmadan evlenebilir ve nikâh sahih olur. Ancak kadın kendine denk olmayan (gayr-i küfüv) biriyle veya mehr-i misilden az bir mehirle evlenirse, asabe velîlerin hâkime başvurarak akdi feshettirme hakkı doğar.',
        evidence:
          'Bakara 2/230 ve 2/232 ayetlerinde nikâh fiilinin doğrudan kadına izafe edilmesi ("tenkiha", "yenkihne") ve Müslim’deki "kendi nefsi hakkında velîsinden daha hak sahibidir" hadisi.',
        reasoning:
          'Mâlî akitlerde tam edâ ehliyetine sahip reşîd bir şahsın, şahsî statüsüne dair bir akitte ehliyetsiz sayılması tutarsızdır. "Velîsiz nikâh olmaz" hadisi ise küçüklere, akıl hastalarına veya kemal şartına hamledilir.',
        classicalSource: 'Serahsî, el-Mebsût, V, 10–14; İbnü’l-Hümâm, Fethu’l-Kadîr, III, 255.',
      },
      safii: {
        madhhab: 'safii',
        rulingSummary: 'Velînin izni ve akde bizzat katılımı nikâhın sıhhat şartıdır.',
        detailedRuling:
          'Şâfiî mezhebine göre kadın ister bekâr ister dul olsun kendi nikâhını bizzat kıyamaz ve başkasını da velî kılamaz; nikâh akdini mutlaka velî (baba, dede, erkek kardeş veya yoksa hâkim) icra etmelidir. Velîsiz kıyılan nikâh bâtıldır.',
        evidence:
          '"Velîsiz nikâh olmaz" ve Hz. Âişe’den gelen "Hangi kadın velîsinin izni olmaksızın evlenirse nikâhı bâtıldır" hadisleri.',
        reasoning:
          'Nikâh akdi sadece iki şahsı değil, iki ailenin nesep ve itibarını ilgilendirir; velâyet şartı kadının sosyal ve hukukî menfaatlerini koruyan bir güvence mekanizmasıdır.',
        classicalSource: 'Şâfiî, el-Ümm, V, 13–18; Nevevî, Minhâcü’t-Tâlibîn, s. 206.',
      },
      maliki: {
        madhhab: 'maliki',
        rulingSummary: 'Velî nikâhın sıhhat şartıdır; velînin haksız engellemesi (adl) hâlinde yetki hâkime geçer.',
        detailedRuling:
          'Mâlikî mezhebinde velî bulunmaksızın kıyılan nikâh geçersizdir ve zifaf gerçekleşmemişse feshedilir. Ancak velî geçerli bir sebep olmaksızın denk bir adayla evlenmeye engel olursa (adl), kadın kadıya başvurur ve nikâhı kadı kıyar.',
        evidence:
          'Bakara 2/232 ayetinin muhatabının velîler olması, evlilikte velînin rolünü teyit eder; nitekim engel olmamaları emredilmiştir.',
        reasoning:
          'Velînin denetimi, kadının tecrübesizlik veya duygusal baskı altında mağdur olmasını önlemek için meşru kılınmış bir koruma yetkisidir.',
        classicalSource: 'İbn Rüşd, Bidâyetü’l-Müctehid, II, 9–14; Halîl b. İshâk, Muhtasar, s. 95.',
      },
      hanbeli: {
        madhhab: 'hanbeli',
        rulingSummary: 'Velînin varlığı nikâhın sıhhat şartıdır; onsuz akit geçersizdir.',
        detailedRuling:
          'Hanbelî mezhebine göre reşîd olsa bile kadın kendi nikâhını akdedemez; velînin veya vekilinin icabı/kabulü şarttır. Velî bulunmazsa veya haksız yere reddederse yetki yargı makamına (sultan/hâkim) intikal eder.',
        evidence:
          '"Velî ve iki adil şahit olmaksızın nikâh sahih değildir" hadisi ve Hz. Ömer ile Hz. Ali’den nakledilen fetvalar.',
        reasoning:
          'Hadislerin sarih ifadeleri, nikâhta velâyetin sadece tavsiye değil, kurucu bir geçerlilik şartı olduğunu gösterir.',
        classicalSource: 'İbn Kudâme, el-Muğnî, IX, 345–352.',
      },
    },
    contemporaryNote:
      '1917 tarihli Osmanlı Hukuk-ı Aile Kararnamesi (md. 47) Hanefî içtihadını esas alarak reşîd kadının kendi rızasıyla evlenebilmesini, ancak küfüv bulunmaması hâlinde velînin yargı yoluna başvurabilmesini kanunlaştırmıştır. Günümüz aile hukuku çalışmalarında, ailenin rızası ahlâkî ve toplumsal bir maslahat olarak teşvik edilmekle birlikte, reşîd kadının iradesi kurucu unsur kabul edilmektedir.',
    relatedKaideIds: ['kaide-2', 'kaide-19', 'kaide-36'],
  },
  {
    id: 'zekatta-temlik-sarti',
    code: 'FIK-04',
    title: 'Zekâtta Temlik Şartı ve Kurumsal Yardım Fonları',
    arabicTitle: 'اشتراط التمليك في الزكاة وأثره في العمل المؤسسي',
    domain: 'İbadet',
    consensusStatus: 'Mezhep İçi Farklılaşma',
    readMinutes: 6,
    summary:
      'Zekâtın geçerliliği için fakirin doğrudan mülkiyetine geçirilmesi (temlik) zorunlu mudur? Hastane, okul, burs fonu ve hayır kurumlarına zekât verilmesinin fıkhî çerçevesi.',
    introProse:
      'Zekât ibadetinin hem malî bir mükellefiyet hem de sosyal adalet aracı olması, onun sarf yerlerinin (masârif-i zekât) dikkatle belirlenmesini gerektirir. Tevbe Sûresi 60. ayette zikredilen sekiz sınıfın başında fakirler ve miskinler yer alır. Klasik fıkıh doktrininde zekâtın edâ edilmiş sayılması için malın doğrudan hak sahibinin mülkiyetine geçirilmesi (temlik) ilkesi merkezi bir yer tutar. Çağımızda kurumsal yardım dernekleri, eğitim bursları ve âfet fonlarının yaygınlaşmasıyla birlikte, temlik şartının kapsamı ve "fî sebîlillâh" kategorisinin sınırları yeniden ele alınmaktadır.',
    pullQuote: {
      text: 'Zekâtın rüknü, malı fakirin mülkiyetine intikal ettirmektir; dolayısıyla sadece yemek yedirmek (ibaha) ile temlik gerçekleşmiş sayılmaz.',
      attribution: 'Kâsânî, Bedâyiu’s-Sanâyi’, II, 39',
    },
    primaryTexts: [
      {
        type: 'Ayet',
        reference: 'Tevbe Sûresi, 9/60',
        text: 'Sadakalar (zekâtlar) Allah’tan bir farz olarak ancak fakirlere, miskinlere, zekât memurlarına, kalpleri İslam’a ısındırılacaklara, kölelere, borçlulara, Allah yolundakilere ve yolda kalmışlara mahsustur.',
      },
      {
        type: 'Ayet',
        reference: 'Bakara Sûresi, 2/43',
        text: 'Namazı dosdoğru kılın, zekâtı verin (âtü’z-zekâte).',
      },
    ],
    opinions: {
      hanefi: {
        madhhab: 'hanefi',
        rulingSummary: 'Temlik kesin şarttır; ancak vakıf/kurum vekâlet yoluyla fakire temlik edebilir.',
        detailedRuling:
          'Hanefî mezhebine göre zekâtın geçerli olabilmesi için malın bizzat müstehak olan fakirin mülkiyetine geçirilmesi (temlik) şarttır. Cami, köprü, hastane inşaatına veya ölülerin tekfinine doğrudan zekât verilmez. Ancak güvenilir bir kurum zekât verenin vekili olarak parayı alıp muhtaçlara (öğrenci bursu, gıda/nakit desteği gibi) temlik ederse zekât sahih olur.',
        evidence:
          'Ayet-i kerîmedeki "îta" (vermek) ve "li’l-fukarâi" ibaresindeki "lâm-ı temlik" harf-i cerri mülkiyet intikalini zorunlu kılar.',
        reasoning:
          'Zekâtın amacı muhtaç kimsenin kendi hür iradesiyle temel ihtiyaçlarını giderebilmesidir; temlik olmadan yapılan umûmî hayırlar infak ve sadaka-i câriye kapsamına girer.',
        classicalSource: 'İbn Nüceym, el-Bahrü’r-Râik, II, 217; İbn Âbidîn, Reddü’l-Muhtâr, II, 344.',
      },
      safii: {
        madhhab: 'safii',
        rulingSummary: 'Fakir ve miskinler için temlik şarttır; mevcut sınıflara dağıtım gözetilir.',
        detailedRuling:
          'Şâfiî mezhebinde de ilk dört sınıf (fakirler, miskinler, âmiller, müellefe-i kulûb) açısından temlik şarttır. Borçlular ve "fî sebîlillâh" kategorisinde ise harcamanın ilgili amaca tahsisi yeterlidir; ancak kamu yararına genel binalar bu kapsama dahil edilmez.',
        evidence:
          'Tevbe 9/60 ayetinin ilk dört sınıfında "lâm" (mülkiyet), son dört sınıfında ise "fî" (zarfiyet/tahsis) edatının kullanılması.',
        reasoning:
          'Kur’an üslubundaki harf-i cerr değişikliği, ilk gruplarda şahsî mülkiyeti, sonraki gruplarda ise belirli maslahata tahsisi işaret eder.',
        classicalSource: 'Nevevî, el-Mecmû’, VI, 185–214.',
      },
      maliki: {
        madhhab: 'maliki',
        rulingSummary: 'Mülkiyet intikali esastır; borçlu adına doğrudan alacaklıya ödeme caizdir.',
        detailedRuling:
          'Mâlikî mezhebine göre fakir ve miskine verilen zekâtta temlik gerekir; ancak borçlu olan kimsenin borcunu onun adına doğrudan alacaklısına ödemek sahih kabul edilir. Zekâtın tek bir sınıfa veya ihtiyaç önceliğine göre dağıtılması caizdir.',
        evidence:
          'Zekâtın temel maksadı olan "iğnâ" (muhtaçlıktan kurtarma) ilkesi ve maslahat gözetimi.',
        reasoning:
          'Maslahat-ı mürsele yaklaşımı, muhtaçların en acil ihtiyacının giderilmesini şeklî merasimlerin önüne koyar; ancak genel kamu yatırımları zekât dışı kaynaklardan (beytülmal, vakıf) finanse edilmelidir.',
        classicalSource: 'Desûkî, Hâşiye ale’ş-Şerhi’l-Kebîr, I, 492–498.',
      },
      hanbeli: {
        madhhab: 'hanbeli',
        rulingSummary: 'Fakirlerde temlik şarttır; "fî sebîlillâh" hac ve ilim yolunu da içine alabilir.',
        detailedRuling:
          'Hanbelî mezhebi de fakir ve miskinlere temliki şart koşar. Bununla birlikte bazı Hanbelî fakihleri ve çağdaş âlimler, "fî sebîlillâh" kavramının sadece askerî müdafaayı değil, dinî eğitim, davet ve ilim talebelerini de kapsayabileceğini ifade etmiştir.',
        evidence:
          'İbn Kudâme’nin zekâtın hacca gücü yetmeyenlere verilebileceğine dair Ahmed b. Hanbel’den aktardığı rivayetler.',
        reasoning:
          'Ayet metninin geniş anlam alanı, şer’î sınırlar içinde kalmak kaydıyla ümmetin temel dinî ve ilmî ihtiyaçlarını karşılamaya elverişlidir.',
        classicalSource: 'İbn Kudâme, el-Muğnî, IX, 312–328.',
      },
    },
    contemporaryNote:
      'Çağdaş kurumsal zekât yönetiminde Hanefî vekâlet (tevkîl) teorisi hayati bir köprü vazifesi görmektedir: Yardım kuruluşları bağışçıdan aldığı zekâtı ayrı bir hesapta tutarak, vekil sıfatıyla doğrudan ihtiyaç sahiplerinin veya bursiyer öğrencilerin hesaplarına/ellerine temlik ettiklerinde dört mezhebin de temel hassasiyeti gözetilmiş olur.',
    relatedKaideIds: ['kaide-2', 'kaide-17', 'kaide-58'],
  },
  {
    id: 'istisna-akdi',
    code: 'FIK-05',
    title: 'İstisnâ’ (Eser / İmalat) Akdi ve Bağlayıcılığı',
    arabicTitle: 'عقد الاستصناع ولزومه في الفقه الإسلامي',
    domain: 'Muamelat',
    consensusStatus: 'İhtilaflı Mesele',
    readMinutes: 7,
    summary:
      'Henüz mevcut olmayan bir eşyanın sanat ve emekle imal edilmesi sözleşmesinin (istisnâ’) kıyas dışı (istihsanla) meşruiyeti ve günümüz inşaat, yazılım ile sanayi projelerindeki yeri.',
    introProse:
      'Klasik İslam sözleşme hukukunda genel kural (kıyas), akit esnasında mevcut olmayan bir şeyin (ma’dûm) satışa konu edilememesidir. Ancak tarih boyunca zanaat, mimari, gemi inşası ve teçhizat üretimi gibi alanlarda alıcının sipariş vererek imalat talep etmesi kaçınılmaz bir iktisadî gerçeklik olmuştur. Hanefî fakihleri bu sözleşmeyi istihsan ve yerleşik teamül (teâmül) deliliyle bağımsız bir akit türü olarak sistemleştirirken, diğer mezhepler selem akdi çatısı altında değerlendirmiştir.',
    pullQuote: {
      text: 'İstisnâ’, kıyasa aykırı görünse de insanların asırlardır süregelen icmâ-ı amelîsi ve ihtiyacı sebebiyle istihsanen sahih kılınmıştır.',
      attribution: 'Kâsânî, Bedâyiu’s-Sanâyi’, V, 2–4',
    },
    primaryTexts: [
      {
        type: 'Hadis',
        reference: 'Buhârî, Büyû’, 32; Müslim, Libâs, 55',
        text: 'Hz. Peygamber (s.a.v.) kendisi için gümüş bir yüzük ve mescid için ahşap bir minber yapılmasını sipariş etmiştir.',
      },
      {
        type: 'İcmâ / Eser',
        reference: 'Mecelle, Madde 388–392',
        text: 'Bir kimse ehl-i sanattan birine "bana şu kadar kuruşa şöyle bir şey yap" deyip o dahi kabul etse istisnâ’an bey’ mün’akit olur ve bundan sonra taraflardan biri rücû edemez.',
      },
    ],
    opinions: {
      hanefi: {
        madhhab: 'hanefi',
        rulingSummary: 'Bağımsız bir akit olarak istihsanen caizdir; bedelin peşin ödenmesi şart değildir.',
        detailedRuling:
          'Hanefî mezhebine göre istisnâ’ başlı başına bir sözleşme türüdür. Selem akdinden farklı olarak bedelin (semenin) mecliste peşin ödenmesi gerekmez; taksitli veya teslimde ödenebilir. Bağlayıcılık konusunda Ebû Hanîfe eseri görmeden tarafların dönebileceğini söylerken, Ebû Yûsuf ve Mecelle (md. 392) akit kurulduğu andan itibaren her iki taraf için de bağlayıcı (lâzım) olduğunu benimsemiştir.',
        evidence:
          'Hz. Peygamber’in minber ve yüzük siparişi ile ümmetin kesintisiz teamülü (örf-i âmm) üzerine kurulu istihsan.',
        reasoning:
          'İmalat sektörü ve toplumsal iş bölümü peşin ödeme zorunluluğu olmaksızın sipariş vermeyi gerektirir; Ebû Yûsuf’un bağlayıcılık içtihadı ise sanatkârı zarardan korur.',
        classicalSource: 'Serahsî, el-Mebsût, XII, 138–142; Mecelle, md. 388–392.',
      },
      safii: {
        madhhab: 'safii',
        rulingSummary: 'Bağımsız istisnâ’ akdi kabul edilmez; selem şartları taşınırsa selem olarak geçerlidir.',
        detailedRuling:
          'Şâfiî mezhebine göre mevcut olmayan bir malın siparişi ancak selem akdi şartlarına (bedelin akit meclisinde peşin ödenmesi ve vadenin tayini gibi) uyulduğu takdirde sahih olur.',
        evidence:
          '"Yanında olmayan şeyi satma" hadisinin umûmu ve selemin istisnaî ruhsat olarak belirli şartlara bağlanması.',
        reasoning:
          'Mevcut olmayan malda belirsizlik (garar) riski yüksektir; bu risk ancak bedelin peşin tespiti ve vasıfların tam belirlenmesiyle dengelenebilir.',
        classicalSource: 'Nevevî, el-Mecmû’, IX, 258; Şirbînî, Muğni’l-Muhtâc, II, 102.',
      },
      maliki: {
        madhhab: 'maliki',
        rulingSummary: 'Selem hükümlerine tabidir; ancak bedelin üç güne kadar tehiri caiz görülür.',
        detailedRuling:
          'Mâlikî mezhebi de sipariş üzerine üretimi selem çatısı altında değerlendirir. Ancak Şâfiîlerden farklı olarak bedelin mecliste hemen ödenmesi yerine üç güne kadar geciktirilmesine cevaz verir ve imalatçının belirli biri olarak şart koşulmamasını arar.',
        evidence:
          'Borcun borçla satışı (bey’u’l-kâlî bi’l-kâlî) yasağı.',
        reasoning:
          'Hem malın hem de bedelin vadeye bırakılması borç-borç mübadelesi doğuracağından, selem disiplini içinde tutulması gerekir.',
        classicalSource: 'İbn Cüzey, el-Kavânînü’l-Fıkhiyye, s. 244; Desûkî, Hâşiye, III, 198.',
      },
      hanbeli: {
        madhhab: 'hanbeli',
        rulingSummary: 'Selem veya iş akdi (icâre) çerçevesinde değerlendirilir; vasıflar açık olmalıdır.',
        detailedRuling:
          'Hanbelî mezhebinde malzeme imalatçıdan ise işlem selem kurallarına tabi tutulur; malzeme sipariş verenden ise akit emek sözleşmesi (icâre) olarak sahih kabul edilir.',
        evidence:
          'Selem hadisleri ve akitlerde gararın giderilmesi ilkesi.',
        reasoning:
          'Hukukî belirlilik açısından ya malın teslimi garanti altına alınmalı (selem) ya da emeğin karşılığı netleştirilmelidir (icâre).',
        classicalSource: 'İbn Kudâme, el-Muğnî, VI, 385–390.',
      },
    },
    contemporaryNote:
      'İslam Fıkıh Akademisi (1992, Karar No: 65/3/7) Hanefî mezhebinin ve Mecelle’nin (Ebû Yûsuf) içtihadını benimseyerek istisnâ’ akdinin bağlayıcı olduğunu, bedelin taksitlendirilebileceğini ve gecikme durumunda cezai şart (şart-ı cezâî) konulabileceğini karara bağlamıştır. Günümüzde altyapı projeleri, toplu konut, savunma sanayii ve özel yazılım geliştirme sözleşmeleri istisnâ’ ve paralel istisnâ’ modeliyle yürütülmektedir.',
    relatedKaideIds: ['kaide-36', 'kaide-37', 'kaide-32'],
  },
  {
    id: 'orf-ve-hukumlerin-degismesi',
    code: 'FIK-06',
    title: 'Örf ve Âdetin Hükümlerin Değişmesine Etkisi',
    arabicTitle: 'أثر العرف والعادة في تغير الأحكام الاجتهادية',
    domain: 'Usûl & Metodoloji',
    consensusStatus: 'İttifakla Sabit',
    readMinutes: 8,
    summary:
      'Zamanın değişmesiyle hangi fıkhî hükümler değişebilir, hangileri sabit kalır? İbn Âbidîn’in Neşrü’l-arf risalesi ve Mecelle’nin 39. maddesi çerçevesinde sabiteler ve değişkenler.',
    introProse:
      'İslam hukukunun farklı coğrafya ve çağlarda hayatiyetini korumasının en önemli usûlî dayanağı, değişmez nassî hükümler ile örfe ve maslahata bağlı içtihadî hükümler arasında yaptığı dakik ayrımdır. Mecelle’nin 39. maddesinde veciz biçimde ifade edilen "Ezmânın teğayyürü ile ahkâmın teğayyürü inkâr olunamaz" kaidesi, şer’î sabitelerin gevşetilmesi anlamına değil; doğrudan örf, teamül veya zamanın şartlarına bina edilmiş içtihatların ilgili örf değiştiğinde yenilenmesi anlamına gelir.',
    pullQuote: {
      text: 'Müftünün sadece kitapların zahirine bakıp kendi çağının insanlarının hâl ve örfünü bilmeden fetva vermesi, pek çok hakkın zayi olmasına yol açar.',
      attribution: 'İbn Âbidîn, Neşrü’l-arf fî binâi ba’di’l-ahkâm ale’l-örf',
    },
    primaryTexts: [
      {
        type: 'Ayet',
        reference: 'A’râf Sûresi, 7/199',
        text: 'Affa sarıl, ma’rûfu (iyiliği ve yerleşik güzel örfü) emret ve cahillerden yüz çevir.',
      },
      {
        type: 'İcmâ / Eser',
        reference: 'Ahmed b. Hanbel, Müsned, I, 379 (İbn Mes’ûd kavli)',
        text: 'Müslümanların güzel gördüğü şey Allah katında da güzeldir.',
      },
      {
        type: 'İcmâ / Eser',
        reference: 'Mecelle, Madde 36 & 39',
        text: 'Âdet muhakkemdir. Ezmânın teğayyürü ile ahkâmın teğayyürü inkâr olunamaz.',
      },
    ],
    opinions: {
      hanefi: {
        madhhab: 'hanefi',
        rulingSummary: 'Örf, istihsan ve içtihat yenilenmesinin temel kaynağıdır; fâsid örf geçersizdir.',
        detailedRuling:
          'Hanefî usûlünde sahih örf (nassa aykırı olmayan yerleşik uygulama), mutlak nassı takyid edebilir, kıyası terk ettirebilir ve akitlerde açıkça yazılmayan hususları şart kılmış gibi hükme bağlar. İbn Âbidîn, "ihtilâf-ı asr ve zaman" kavramıyla mütekaddimûn ile müteahhirûn arasındaki pek çok farkın hakikatte delil ihtilafı değil, örf değişikliği olduğunu ispatlamıştır.',
        evidence:
          'İstihsan delili, Ebû Yûsuf’un "nass örfe dayanıyorsa örf değişince hüküm de değişir" yaklaşımı ve Kur’an öğretimi karşılığı ücret alma fetvası.',
        reasoning:
          'İbadetler, hadler ve açık nasslarla belirlenmiş miras payları gibi sabiteler asla değişmez; buna karşılık ticaret usulleri, mehir çeşitleri, teslim şekilleri ve şahitlerin tezkiyesi gibi örfe dayalı hükümler yeni örfe göre güncellenir.',
        classicalSource: 'İbn Âbidîn, Mecmûatü’r-Resâil (Neşrü’l-arf), II, 114–147; Serahsî, Usûl, II, 200.',
      },
      safii: {
        madhhab: 'safii',
        rulingSummary: 'İmâm Şâfiî’nin Kadîm (Bağdat) ve Cedîd (Mısır) görüşleri örfün etkisinin somut örneğidir.',
        detailedRuling:
          'Şâfiî mezhebi örfü müstakil bir şer’î delil olarak saymamakla birlikte, lafızların yorumu, akitlerin kapsamı, kabz (teslim) şekilleri ve nafaka takdiri gibi alanlarda belirleyici ölçüt kabul eder. İmâm Şâfiî’nin Mısır’a geçtikten sonra pek çok içtihadını yenilemesi toplumsal yapı ve örf farkının bir tezahürüdür.',
        evidence:
          'Nassın mutlak bıraktığı (örneğin nafaka miktarı veya hırz/koruma ölçüsü) alanlarda örfe müracaat zarureti.',
        reasoning:
          'Şâri’in sınırını çizmediği her kavramda o toplumun dili ve yerleşik uygulaması hakem kılınır.',
        classicalSource: 'Süyûtî, el-Eşbâh ve’n-Nezâir, s. 89–101.',
      },
      maliki: {
        madhhab: 'maliki',
        rulingSummary: 'Örf, Medine ameli ve maslahat teorisiyle bütünleşik güçlü bir kaynaktır.',
        detailedRuling:
          'Mâlikî mezhebi, örf ve âdete en geniş alanı açan mezheplerden biridir. Özellikle Karâfî ve Şâtıbî, örfe dayalı hükümlerin örfün zevaliyle birlikte değişmesinin icmâ ile sabit olduğunu ve donuk taklidin dinin maksatlarına zarar vereceğini vurgular.',
        evidence:
          'Makâsıdü’ş-şerîa ve Medine halkının yerleşik amelinin hüccet kabul edilmesi.',
        reasoning:
          'Örf değiştiği hâlde eski fetvada ısrar etmek, hukukî adalet ilkesine ve şer’in kolaylık gayesine ters düşer.',
        classicalSource: 'Karâfî, el-İhkâm fî Temyîzi’l-Fetâvâ, s. 218; Şâtıbî, el-Muvâfakât, II, 283.',
      },
      hanbeli: {
        madhhab: 'hanbeli',
        rulingSummary: 'Akitlerde ve muamelatta nassa aykırı olmayan her örf ve şart geçerlidir.',
        detailedRuling:
          'Hanbelî mezhebi akit özgürlüğünü (eşyada ve akitlerde aslolan ibahadır) en geniş biçimde savunduğu için, ticaret örflerini ve toplumsal sözleşme kalıplarını nassla çelişmediği sürece geçerli sayar. İbn Kayyim, fetvanın zaman, mekân, hâl ve âdete göre değişmesine müstakil bir bölüm ayırmıştır.',
        evidence:
          'Mâide 5/1 ("Ey iman edenler, akitleri yerine getirin") ayetinin umûmu ve İbn Kayyim’in şer’î siyaset tahlilleri.',
        reasoning:
          'Değişim dinin asıllarında değil, maslahatın tahakkuk etme biçimlerindedir.',
        classicalSource: 'İbn Kayyim, İ’lâmü’l-Muvakkiîn, III, 14–16; İbn Teymiyye, Mecmûu’l-Fetâvâ, XXIX, 15.',
      },
    },
    contemporaryNote:
      'Elektronik ticarette teslim (kabz) anı, dijital imza ile irade beyanı ve elektronik fatura geçerliliği gibi modern hukuk meseleleri, doğrudan Mecelle’nin 36–45. maddelerinde kodifiye edilen örf ilkeleri üzerinden çözüme kavuşturulmaktadır.',
    relatedKaideIds: ['kaide-36', 'kaide-39', 'kaide-43'],
  },
  {
    id: 'vadeli-satis-fiyat-farki',
    code: 'FIK-07',
    title: 'Vadeli Satışta Fiyat Farkı (Bey’ bi’t-Taksît)',
    arabicTitle: 'البيع بالتقسيط وزيادة الثمن لأجل الأجل',
    domain: 'Muamelat',
    consensusStatus: 'İttifakla Sabit',
    readMinutes: 5,
    summary:
      'Malın peşin fiyatı ile vadeli/taksitli fiyatı arasındaki farkın ribâ sayılıp sayılmadığı, akdin kesinleştirilmesi şartı ve gecikme farkının hükmü.',
    introProse:
      'Ticaret hayatında bir malın peşin bedeli ile vadeli bedeli arasında fark bulunması en sık karşılaşılan uygulamalardandır. Dört mezhep de mal alım-satımında, akit anında toplam bedelin ve ödeme takviminin kesinleştirilmesi şartıyla vadeli fiyatın peşin fiyattan yüksek olmasını caiz görmüştür. Ancak akit kurulduktan sonra borcun ödenmemesi hâlinde vade uzatımı karşılığında borca ilave yapılması (gecikme faizi), ittifakla haram olan câhiliye ribâsıdır.',
    pullQuote: {
      text: 'Ticarette zamana bedelden bir pay verilebilir; ancak sabit olmuş bir para borcuna zaman karşılığı fazlalık eklenmesi kat’î ribâdır.',
      attribution: 'Klasik Fıkıh Kaidesi (Li’l-eceli kıstün mine’s-semen)',
    },
    primaryTexts: [
      {
        type: 'Ayet',
        reference: 'Bakara Sûresi, 2/282',
        text: 'Ey iman edenler! Belirli bir süre için birbirinize borçlandığınız zaman onu yazın.',
      },
      {
        type: 'Hadis',
        reference: 'Ebû Dâvûd, Büyû’, 53; Tirmizî, Büyû’, 18',
        text: 'Resûlullah (s.a.v.) bir satış içinde iki satıştan (bey’ateyn fî bey’atin) nehyetti.',
      },
    ],
    opinions: {
      hanefi: {
        madhhab: 'hanefi',
        rulingSummary: 'Mecliste tek fiyat üzerinde kesin anlaşma şartıyla caizdir.',
        detailedRuling:
          'Peşin 1000, vadeli 1200 diye teklif sunulup alıcı akit meclisinden ayrılmadan "vadeli 1200’e aldım" diyerek tek bir fiyat üzerinde kesin anlaşırsa satış sahih olur. Fiyat muallak bırakılırsa akit fâsid olur.',
        evidence:
          'Bakara 2/275’in ticaret serbestisi; "bir satışta iki satış" yasağının fiyat belirsizliğine (cehâlet) hamledilmesi.',
        reasoning:
          'Mal ile para mübadelesinde (bey’) ribâ illeti (cins birliği) bulunmaz; dolayısıyla vade farkı malın bedelinin ayrılmaz bir parçasıdır.',
        classicalSource: 'Serahsî, el-Mebsût, XIII, 7–8; Kâsânî, Bedâyiu’s-Sanâyi’, V, 158.',
      },
      safii: {
        madhhab: 'safii',
        rulingSummary: 'Belirsizlik giderildiği ve tek bedel belirlendiği takdirde caizdir.',
        detailedRuling:
          'Şâfiî mezhebine göre taraflar peşin ve vadeli alternatifleri müzakere edebilir; ancak icap ve kabul anında mutlaka tek bir bedel ve belirli bir vade tespit edilmelidir. Aksi hâlde garar sebebiyle akit bâtıldır.',
        evidence:
          'Alım-satımın rıza (terâdî) esasına dayanması (Nisâ 4/29).',
        reasoning:
          'Akit kurulurken fiyatı netleştirilen vadeli satışta ne cehâlet ne de karz (ödünç) faizi söz konusudur.',
        classicalSource: 'Nevevî, el-Mecmû’, IX, 326.',
      },
      maliki: {
        madhhab: 'maliki',
        rulingSummary: 'Caizdir; ancak îne satışına (malın tekrar satıcıya peşin ucuza satılmasına) dönüşmemelidir.',
        detailedRuling:
          'Mâlikî mezhebi vadeli satışta fiyat farkını meşru görür; fakat malı vadeli pahalı satıp aynı malı satıcının hemen peşin daha ucuza geri alması (bey’u’l-îne) sedd-i zerâi’ gereği kesinlikle haramdır.',
        evidence:
          'Medine ticaret örfü ve ribâya giden dolaylı yolların kapatılması.',
        reasoning:
          'Gerçek ticaret ile nakit finansman maskesi altındaki faizli kredi birbirinden kesin sınırlarla ayrılmalıdır.',
        classicalSource: 'İbn Rüşd, Bidâyetü’l-Müctehid, II, 154.',
      },
      hanbeli: {
        madhhab: 'hanbeli',
        rulingSummary: 'Sahih ticaret akdidir; vade bitiminde borca gecikme artışı konulamaz.',
        detailedRuling:
          'Hanbelî mezhebi taksitli satışta fiyat artışını caiz kabul eder; fakat vadesi gelen taksit ödenmediğinde yeni süre karşılığı borç artışı (ribâ-yı nesîe) kesin olarak yasaktır.',
        evidence:
          'Câhiliye ribâsının özü olan "ya öde ya artır" (immâ en takdiye ve immâ en türbiye) yasağı.',
        reasoning:
          'Satış akdinin kurulumundaki fiyat takdiri serbesttir; kurulum sonrası borcun kendi kendine artması ise ribâdır.',
        classicalSource: 'İbn Kudâme, el-Muğnî, VI, 333.',
      },
    },
    contemporaryNote:
      'Katılım bankacılığındaki murâbaha (kâr beyanlı vadeli satış) işlemleri bu dört mezhep ittifakına dayanır. Kritik hukukî sınır, malın satıcı/kurum tarafından gerçekten temellük edilmesi ve gecikme hâlinde borçludan kâr/faiz adıyla gelir yazılmamasıdır.',
    relatedKaideIds: ['kaide-2', 'kaide-3', 'kaide-19'],
  },
  {
    id: 'cuma-namazi-sartlari',
    code: 'FIK-08',
    title: 'Cuma Namazının Sıhhat Şartları ve Şehir (Mısr) Kavramı',
    arabicTitle: 'شروط صحة الجمعة ومفهوم المصر والعدد',
    domain: 'İbadet',
    consensusStatus: 'İhtilaflı Mesele',
    readMinutes: 6,
    summary:
      'Cuma namazının geçerliliği için gerekli asgarî cemaat sayısı (3, 12 veya 40), yerleşim biriminin şehir (mısr) niteliği ve izin-i âm şartının mukayesesi.',
    introProse:
      'Cuma namazı haftalık toplu ibadet ve ümmet şuurunun simgesidir. Müslümanlar farziyetinde ittifak etmekle birlikte, Cuma’nın hangi yerleşim birimlerinde ve en az kaç kişilik cemaatle sahih olacağı konusunda mezhepler arasında kayda değer içtihat farklılıkları oluşmuştur. Özellikle küçük yerleşimler, kırsal bölgeler veya gayrimüslim ülkelerdeki Müslüman topluluklar açısından bu şartların fıkhî dayanakları büyük pratik önem taşır.',
    pullQuote: {
      text: 'Cuma, sadece ferdî bir namaz değil, yerleşik bir beldenin alenî ve ortak şiarıdır.',
      attribution: 'İbn Rüşd, Bidâyetü’l-Müctehid, Kitâbü’s-Salât',
    },
    primaryTexts: [
      {
        type: 'Ayet',
        reference: 'Cuma Sûresi, 62/9',
        text: 'Ey iman edenler! Cuma günü namaz için çağrı yapıldığı zaman, hemen Allah’ın zikrine koşun ve alışverişi bırakın.',
      },
      {
        type: 'Hadis',
        reference: 'Ebû Dâvûd, Salât, 209',
        text: 'Cuma namazı dört kişi hariç her Müslümana cemaatle farzdır: köle, kadın, çocuk ve hasta.',
      },
    ],
    opinions: {
      hanefi: {
        madhhab: 'hanefi',
        rulingSummary: 'Şehir (mısr) veya şehir hükmünde yerleşim, devlet/yetkili izni ve imam hariç 3 kişi.',
        detailedRuling:
          'Ebû Hanîfe’ye göre Cuma’nın sıhhati için yerleşim yerinin mısr (şehir veya büyük yerleşim merkezi) olması, devlet başkanının veya yetkilendirdiği kimsenin izni, hutbe, vakit, herkese açıklık (izn-i âm) ve imam dışında en az 3 muktedî (Ebû Yûsuf’a göre 2) gerekir.',
        evidence:
          'Hz. Ali’nin "Cuma ve teşrik ancak büyük şehirlerde (mısr-ı câmi’) olur" sözü ve Arapçada en az çoğulun 3 olması.',
        reasoning:
          'Cuma toplumsal bir şiar olduğundan dağınık göçebe topluluklarda değil, sabit idarî ve sosyal düzeni bulunan yerleşimlerde eda edilir.',
        classicalSource: 'Merğînânî, el-Hidâye, I, 82–84; İbn Âbidîn, Reddü’l-Muhtâr, II, 137–151.',
      },
      safii: {
        madhhab: 'safii',
        rulingSummary: 'Şehir şartı yoktur (köyde de kılınır); ancak en az 40 mukim mükellef şarttır.',
        detailedRuling:
          'Şâfiî mezhebine göre yerleşimin şehir olması veya devlet izni şart değildir; sabit meskenleri bulunan köylerde de Cuma kılınır. Ancak cemaatte Cuma ile mükellef, akıl bâliğ, hür ve orada mukim en az 40 erkeğin bulunması şarttır.',
        evidence:
          'Medine’de ilk Cuma namazının Es’ad b. Zürâre imamlığında 40 kişiyle kılındığına dair Ka’b b. Mâlik rivayeti (Ebû Dâvûd, Salât, 211).',
        reasoning:
          'İlk sahâbe uygulamasındaki sayı, şer’î asgarî cemaat ölçüsü olarak esas alınmıştır.',
        classicalSource: 'Nevevî, el-Mecmû’, IV, 495–505.',
      },
      maliki: {
        madhhab: 'maliki',
        rulingSummary: 'Sabit yerleşim ve imam hariç en az 12 mukim kişi yeterlidir.',
        detailedRuling:
          'Mâlikî mezhebi de şehir şartını aramaz; kalıcı yerleşim bulunan beldelerde imam dışında en az 12 mukim kişinin bulunmasıyla Cuma sahih olur. Devlet izni sıhhat şartı değildir.',
        evidence:
          'Cuma Sûresi 11. ayetin nüzul sebebine dair rivayette, ticaret kervanı geldiğinde mescitte Resûlullah ile birlikte 12 kişinin kaldığı ve namazın tamamlandığı bilgisi (Buhârî, Cuma, 38).',
        reasoning:
          'Hz. Peygamber’in 12 kişiyle hutbe ve namaza devam etmesi bu sayının yeterliliğine kesin delildir.',
        classicalSource: 'Sahnûn, el-Müdevvene, I, 152; İbn Rüşd, Bidâyetü’l-Müctehid, I, 158.',
      },
      hanbeli: {
        madhhab: 'hanbeli',
        rulingSummary: 'Devlet izni ve şehir şartı yoktur; meşhur görüşe göre 40 (bir rivayette 3) kişi şarttır.',
        detailedRuling:
          'Hanbelî mezhebinin meşhur görüşü Şâfiîlere paralel olarak 40 mukim kişi şartını arar; ancak Ahmed b. Hanbel’den gelen diğer bir rivayet ve İbn Teymiyye’nin tercihi 3 kişiyle Cuma’nın sahih olacağı yönündedir.',
        evidence:
          'Medine’deki 40 kişi rivayeti ile "üç kişi bulunan bir yerde namaz ikame edilir" hadisi.',
        reasoning:
          'Mescit ve yerleşik cemaat vasfı ön plandadır; siyasî izin şartı aranmaz.',
        classicalSource: 'İbn Kudâme, el-Muğnî, III, 203–208.',
      },
    },
    contemporaryNote:
      'Modern dönemde ulaşım ve iletişim imkânlarıyla köylerin dahi idarî teşkilata ve camiye kavuşması sebebiyle, Hanefî fıkhındaki "mısr" şartı geniş yorumlanmakta; gayrimüslim ülkelerde yaşayan Müslümanların ise kendi cemaat temsilcilerinin organizasyonuyla ve izn-i âm (herkese açıklık) esasıyla Cuma kılmaları ittifakla sahih kabul edilmektedir.',
    relatedKaideIds: ['kaide-17', 'kaide-36'],
  },
  {
    id: 'sartli-ve-taliki-talak',
    code: 'FIK-09',
    title: 'Boşamada Şartlı (Ta’lîkî) Talâkın Hukukî Sonucu',
    arabicTitle: 'الطلاق المعلق على شرط وحكم الحلف بالطلاق',
    domain: 'Aile Hukuku',
    consensusStatus: 'İhtilaflı Mesele',
    readMinutes: 7,
    summary:
      'Kocanın boşamayı bir şarta veya yemin niyetiyle bir fiilin yapılıp yapılmamasına bağlaması durumunda talâkın vaki olup olmayacağı üzerine klasik cumhur ve yemin yaklaşımı mukayesesi.',
    introProse:
      'İslam aile hukukunda boşama (talâk) iradesi, ailenin devamlılığı bakımından en hassas tasarruflardandır. Tarih boyunca uygulamada sıkça karşılaşılan "Şu işi yaparsan boşsun" şeklindeki şartlı boşamalar (ta’lîkî talâk), sözün zahirine mi yoksa konuşanın yemin ve caydırma maksadına mı itibar edileceği sorusunu doğurmuştur. Dört mezhebin meşhur görüşü şart gerçekleştiğinde boşamanın vaki olacağı yönündeyken, bazı müçtehitler ve modern İslam aile kanunları yemin maksatlı ta’lîkleri boşama değil yemin kefareti olarak değerlendirmiştir.',
    pullQuote: {
      text: 'Boşamaya yemin eden kimsenin hakikatte boşamayı değil, muhatabı bir işten sakındırmayı kastetmesi hâlinde akitlerdeki maksat ilkesi dikkate alınmalıdır.',
      attribution: 'İbn Teymiyye, Mecmûu’l-Fetâvâ, XXXIII, 46',
    },
    primaryTexts: [
      {
        type: 'Ayet',
        reference: 'Mâide Sûresi, 5/89',
        text: 'Allah sizi kasıtsız yeminlerinizden sorumlu tutmaz; fakat bile bile yaptığınız yeminlerden sorumlu tutar. Bunun kefareti on yoksulu doyurmaktır.',
      },
      {
        type: 'Hadis',
        reference: 'Buhârî, Bed’ü’l-vahy, 1',
        text: 'Ameller ancak niyetlere göredir ve herkes için ancak niyet ettiği şey vardır.',
      },
    ],
    opinions: {
      hanefi: {
        madhhab: 'hanefi',
        rulingSummary: 'Şart gerçekleştiğinde talâk vaki olur; ancak ta’lîk esnasında mülk (evlilik) mevcut olmalıdır.',
        detailedRuling:
          'Hanefî mezhebine göre mevcut bir evlilikte koca boşamayı geleceğe ait mümkün bir şarta bağlarsa ve bu şart tahakkuk ederse, kocanın kastı ister boşama ister yemin olsun talâk meydana gelir. Evlilikten önce yapılan ta’lîk ise evliliğe izafe edilirse geçerli sayılır.',
        evidence:
          'Sahâbeden İbn Ömer ve İbn Mes’ûd’un şartlı boşamayı geçerli sayan uygulamaları ile lafzın bağlayıcılığı.',
        reasoning:
          'Boşama iradesi ciddi ve oyun kaldırmayan bir tasarruftur; şartlı beyanın hukukî sonucunu tanımamak aile bağının hafife alınmasına yol açar.',
        classicalSource: 'Merğînânî, el-Hidâye, I, 248; İbn Âbidîn, Reddü’l-Muhtâr, III, 344.',
      },
      safii: {
        madhhab: 'safii',
        rulingSummary: 'Mevcut evlilikte şarta bağlı boşama, şart gerçekleşince vaki olur.',
        detailedRuling:
          'Şâfiî mezhebine göre de evli bir erkeğin boşamayı şarta bağlaması geçerlidir ve şart oluştuğu an talâk gerçekleşir. Evlenmeden önce "evlenirsem boş olsun" şeklindeki ta’lîk ise "mülk olmadan talâk olmaz" hadisi gereği geçersizdir.',
        evidence:
          'Tirmizî’deki "Ademoğlunun malik olmadığı şeyde boşaması yoktur" hadisi ve lafızların zahirî delaleti.',
        reasoning:
          'Şâfiî usûlünde sarih talâk lafzı niyete muhtaç olmaksızın hüküm doğurur; şartın eklenmesi hükmü sadece o şartın gerçekleşme anına erteler.',
        classicalSource: 'Şâfiî, el-Ümm, V, 261; Nevevî, Ravzatü’t-Tâlibîn, VIII, 129.',
      },
      maliki: {
        madhhab: 'maliki',
        rulingSummary: 'Şart gerçekleştiğinde boşama vaki olur; imkânsız veya geçmiş şartlarda derhal vukuu tartışılır.',
        detailedRuling:
          'Mâlikî mezhebi de cumhura katılarak şartlı talâkın şartın tahakkukuyla meydana geleceğini kabul eder. Kocanın şarta bağladıktan sonra bundan tek taraflı rücû etmesi mümkün değildir.',
        evidence:
          'İmam Mâlik’in el-Muvatta’da naklettiği Medine sahâbe ve tabiîn fetvaları.',
        reasoning:
          'Boşama yetkisinin keyfî ve yemin aracı olarak kullanılmasını engellemek için beyanın sonucu işletilir.',
        classicalSource: 'İmam Mâlik, el-Muvatta’, Talâk, 16; Desûkî, Hâşiye, II, 401.',
      },
      hanbeli: {
        madhhab: 'hanbeli',
        rulingSummary: 'Mezhebin meşhur görüşü cumhur gibidir; İbn Teymiyye ve İbn Kayyim yemin niyetini ayırır.',
        detailedRuling:
          'Klasik Hanbelî mezhebinde şartlı talâk şart oluşunca vaki olur. Ancak Hanbelî geleneği içinde İbn Teymiyye ve İbn Kayyim, sırf teşvik veya sakındırma (yemin) maksadıyla söylenen şartlı boşamanın talâk değil yemin hükmünde olduğunu ve bozulduğunda sadece yemin kefareti gerekeceğini savunmuştur.',
        evidence:
          '"Ameller niyetlere göredir" hadisi, Tâvûs ve bazı selef âlimlerinin görüşleri.',
        reasoning:
          'Ailenin korunması (hıfz-ı nesil ve aile birliği) makâsıd açısından esastır; boşamayı hiç arzulamayan bir kimsenin yemin üslubundaki sözüyle yuvasının yıkılması niyet kaidesiyle bağdaşmaz.',
        classicalSource: 'İbn Kudâme, el-Muğnî, X, 456; İbn Kayyim, İ’lâmü’l-Muvakkiîn, III, 51–78.',
      },
    },
    contemporaryNote:
      'Mısır (1929), Suriye, Ürdün ve pek çok İslam ülkesinin modern ahvâl-i şahsiyye kanunları ile Türkiye’de Diyanet İşleri Yüksek Kurulu’nun fetvaları, yemin veya engelleme maksadıyla söylenen şartlı boşamalarda İbn Teymiyye’nin yaklaşımını tercih ederek talâkın vaki olmayacağını, ancak yemin kefareti gerekeceğini benimsemiştir.',
    relatedKaideIds: ['kaide-2', 'kaide-3', 'kaide-19'],
  },
  {
    id: 'dijital-varliklar-ve-mal-kavrami',
    code: 'FIK-10',
    title: 'Dijital Varlıklar ve Gayrimaddi Hakların Mal (Mâl) Niteliği',
    arabicTitle: 'المالية في الحقوق المعنوية والأصول الرقمية',
    domain: 'Güncel Meseleler',
    consensusStatus: 'İhtilaflı Mesele',
    readMinutes: 7,
    summary:
      'Yazılım lisansları, telif hakları, alan adları ve dijital varlıkların fıkhî anlamda "mütekavvim mal" sayılıp sayılamayacağı: Hanefî ayn-menfaat ayrımı ile Cumhurun menfaat teorisi.',
    introProse:
      'Klasik İslam eşya hukukunda "mâl" kavramının tanımı, modern gayrimaddi haklar (fikrî mülkiyet, telif, patent, yazılım ve dijital varlıklar) tartışmasının merkezinde yer alır. Mütekaddimûn Hanefî fakihleri mal olabilmek için fiziken ihraz ve biriktirilebilme (iddihar) vasfını ararken, Şâfiî, Mâlikî ve Hanbelî mezhepleri ile müteahhirûn Hanefîlerin bir bölümü, örfte iktisadî değer taşıyan meşru menfaatleri de mal kapsamına dahil etmiştir.',
    pullQuote: {
      text: 'Bir şeyin mal (mütemevvel) oluşu, insanların ona meyletmesi, örfen kıymet biçmesi ve şer’an yararlanılmasının mubah olmasıyla sabit olur.',
      attribution: 'İbn Âbidîn, Reddü’l-Muhtâr, IV, 501',
    },
    primaryTexts: [
      {
        type: 'Ayet',
        reference: 'Nisâ Sûresi, 4/29',
        text: 'Ey iman edenler! Mallarınızı aranızda bâtıl yollarla yemeyin; ancak karşılıklı rızaya dayanan ticaret müstesnadır.',
      },
      {
        type: 'İcmâ / Eser',
        reference: 'Mecelle, Madde 126',
        text: 'Mâl, tab’-ı insanî mâil olup da vakt-i hâcet için iddihar olunabilen şeydir ki menkul ve gayrimenkule şâmildir.',
      },
    ],
    opinions: {
      hanefi: {
        madhhab: 'hanefi',
        rulingSummary: 'Mütekaddimûnda fiziki ayn esastır; müteahhirûnda örfî kıymet taşıyan haklar mal sayılır.',
        detailedRuling:
          'Klasik Hanefî doktrininde (ve Mecelle md. 126’da) mal, fiziken elde tutulabilen ve saklanabilen maddi varlıklara (ayn) hasredilmiş, soyut menfaat ve haklar kural olarak mal sayılmamıştır. Ancak İbn Nüceym ve İbn Âbidîn gibi sonraki Hanefî fakihleri, örfte alım-satıma konu olan hakların (gedik, hava parası, intifa gibi) mal hükmü alacağını kabul ederek gayrimaddi mülkiyete kapı aralamıştır.',
        evidence:
          'Örfün (teâmül) malî kıymet belirlemedeki rolü (Mecelle md. 36) ve emeğin korunması ilkesi.',
        reasoning:
          'İktisadî değerin kaynağı sadece madde değil, insan emeği ve toplumun ona izafe ettiği hukukî faydadır; bu nedenle dijital ve fikrî hakların korunması zorunludur.',
        classicalSource: 'İbn Nüceym, el-Eşbâh ve’n-Nezâir, s. 244; Mustafa Ahmed ez-Zerkâ, el-Medhal, III, 118.',
      },
      safii: {
        madhhab: 'safii',
        rulingSummary: 'Ekonomik değer taşıyan her meşru menfaat ve hak maldır; alım-satımı ve tazmini geçerlidir.',
        detailedRuling:
          'Şâfiî mezhebine göre maddi varlığı bulunmasa dahi, şer’an yararlanılması mubah olan ve insanlar arasında bedel karşılığı mübadele edilen her türlü menfaat ve hak mal niteliğindedir. Dolayısıyla izinsiz kullanımı gasp ve tazmin gerektirir.',
        evidence:
          'Kira (icâre) akdinde satılan şeyin bizzat menfaat olması ve menfaatin mehir kılınabilmesi.',
        reasoning:
          'İnsanların maddi eşyaya değer vermesinin asıl sebebi zaten o eşyadan elde edilen faydadır; faydanın kendisi doğrudan iktisadî kıymet taşır.',
        classicalSource: 'Süyûtî, el-Eşbâh ve’n-Nezâir, s. 327; Şirbînî, Muğni’l-Muhtâc, II, 332.',
      },
      maliki: {
        madhhab: 'maliki',
        rulingSummary: 'Fayda sağlayan ve örfte kıymet taşıyan gayrimaddi haklar mal kapsamındadır.',
        detailedRuling:
          'Mâlikî mezhebi de menfaatleri ve hakları mal sayar; haksız yere telif, marka veya dijital emeği ihlal edenin tazminat yükümlülüğü altında olduğunu kabul eder.',
        evidence:
          'Maslahat ilkesi ve haksız kazancın (ekl-i emvâl bi’l-bâtıl) önlenmesi.',
        reasoning:
          'Fikrî ve dijital üretimin hukuken korunmaması, ilmî ve teknolojik üretimi sekteye uğratarak toplumsal zarara yol açar.',
        classicalSource: 'Şâtıbî, el-Muvâfakât, II, 17; Karâfî, el-Furûk, III, 208.',
      },
      hanbeli: {
        madhhab: 'hanbeli',
        rulingSummary: 'Meşru menfaatler maldır; ancak aşırı garar (spekülatif belirsizlik) taşımamalıdır.',
        detailedRuling:
          'Hanbelî mezhebi menfaatleri ve gayrimaddi hakları mal olarak kabul eder ve bunlara dair her türlü meşru sözleşmeyi geçerli görür. Ancak karşılığı ve iktisadî dayanağı belirsiz, kumar ve aşırı garar niteliğindeki dijital enstrümanlara karşı temkinlidir.',
        evidence:
          'Sözleşme serbestisi ilkesi ve garar yasağı (Müslim, Büyû’, 4).',
        reasoning:
          'Yazılım, telif, patent ve dijital hizmetler açık bir emek ve fayda karşılığı olduğundan tam mal statüsündedir; buna karşılık spekülatif belirsizlikler ayrı değerlendirilmelidir.',
        classicalSource: 'İbn Kudâme, el-Muğnî, VI, 240; İbn Teymiyye, Mecmûu’l-Fetâvâ, XXIX, 132.',
      },
    },
    contemporaryNote:
      'İslam Fıkıh Akademisi (Kuveyt, 1988, Karar No: 43/5/5) telif, patent, marka ve yazılım haklarının şer’an muteber malî haklar olduğunu, izinsiz kopyalanmasının hak ihlali ve kul hakkı teşkil ettiğini karara bağlamıştır. Kripto varlıklar konusunda ise para (semeniyet) niteliği, devlet güvencesi ve aşırı garar riski tartışmaları fıkıh kurullarında sürmektedir.',
    relatedKaideIds: ['kaide-19', 'kaide-20', 'kaide-36'],
  },
  {
    id: 'zaruret-ve-tibbi-mudahale',
    code: 'FIK-11',
    title: 'Zaruret Hâlinde Haramlardan Yararlanma ve Tıbbî Müdahale',
    arabicTitle: 'الضرورة الشرعية وضوابط التداوي والمستجدات الطبية',
    domain: 'Güncel Meseleler',
    consensusStatus: 'Mezhep İçi Farklılaşma',
    readMinutes: 6,
    summary:
      'Hayatî tehlike ve tedavi zarureti hâlinde dinen yasaklanmış maddelerle tedavi, organ nakli ve bedene müdahale sınırlarının Mecelle zaruret kaideleri ışığında tahlili.',
    introProse:
      'İslam hukukunun beş temel gayesinden (zarûriyyât-ı hamse) biri canın korunmasıdır (hıfz-ı nefs). Modern tıbbın ulaştığı organ nakli, biyoteknolojik ilaçlar ve acil cerrahi müdahaleler, klasik fıkhın "haramla tedavi" ve "insan bedeninin dokunulmazlığı" ilkeleriyle zaruret prensibi arasındaki hassas dengeyi gündeme getirir. Mecelle’nin 21 ve 22. maddeleri bu dengeyi iki temel kuralla çerçeveler: "Zaruretler memnu olan şeyleri mübah kılar" ve "Zaruretler kendi miktarlarınca takdir olunur."',
    pullQuote: {
      text: 'Zaruretler memnu olan şeyleri mübah kılar; ancak zaruret, kendi miktarınca takdir olunur ve aslî yasağı bütünüyle ortadan kaldırmaz.',
      attribution: 'Mecelle-i Ahkâm-ı Adliyye, Madde 21–22',
    },
    primaryTexts: [
      {
        type: 'Ayet',
        reference: 'Bakara Sûresi, 2/173',
        text: 'Kim çaresiz kalırsa, başkasının hakkına saldırmamak ve sınırı aşmamak şartıyla (haramdan yemesinde) ona bir günah yoktur.',
      },
      {
        type: 'Ayet',
        reference: 'Mâide Sûresi, 5/32',
        text: 'Kim bir canı kurtarırsa, bütün insanları kurtarmış gibi olur.',
      },
      {
        type: 'Hadis',
        reference: 'Ebû Dâvûd, Tıb, 11',
        text: 'Ey Allah’ın kulları, tedavi olun; zira Allah her hastalığın şifasını da yaratmıştır. Ancak haram ile tedavi olmayın.',
      },
    ],
    opinions: {
      hanefi: {
        madhhab: 'hanefi',
        rulingSummary: 'Helâl alternatifi bulunmadığı uzman hekimce sabit olursa zaruret miktarınca caizdir.',
        detailedRuling:
          'Hanefî mezhebinde esas olan helâl maddelerle tedavidir. Ancak güvenilir ve uzman bir hekim, hayatın veya bir uzvun kurtarılması için haram veya necis bir maddeyi içeren ilacın tek çare olduğunu ve helâl muadilinin bulunmadığını tespit ederse, zaruret ölçüsünde kullanımı caiz görülür (istihâle geçiren maddeler zaten temiz sayılır).',
        evidence:
          'Bakara 2/173 ayetindeki zaruret ruhsatı ve canın korunmasının önceliği.',
        reasoning:
          'Açlıktan ölmek üzere olan kimseye haram gıdanın mubah olması gibi, ölümcül veya ağır hastalıkta da tedavinin kesin gerekliliği aynı illete tabidir.',
        classicalSource: 'İbn Âbidîn, Reddü’l-Muhtâr, I, 210 & V, 228; el-Fetâva’l-Hindiyye, V, 355.',
      },
      safii: {
        madhhab: 'safii',
        rulingSummary: 'Sarhoş edici saf içki dışında, helâl alternatifi yoksa zaruret hâlinde tedavi caizdir.',
        detailedRuling:
          'Şâfiî mezhebi saf hamr (şarap) ile tedaviyi yasaklamakla birlikte, başka maddelerle karışmış veya dönüştürülmüş ilaçların ve diğer necis maddelerin helâl alternatifi bulunmadığı takdirde uzman hekim tavsiyesiyle kullanılmasını caiz görür.',
        evidence:
          'Ureyneliler hadisi ve iki zarardan daha hafif olanının tercih edilmesi (ehven-i şer) ilkesi.',
        reasoning:
          'İnsan hayatının devamlılığı, kaçınılması mümkün olmayan haram yasağından daha üstün bir maslahattır.',
        classicalSource: 'Nevevî, el-Mecmû’, IX, 50–55.',
      },
      maliki: {
        madhhab: 'maliki',
        rulingSummary: 'Haramla tedavide ihtiyatlıdır; ancak hayatî tehlike ve organ kaybında zaruret hükmü işler.',
        detailedRuling:
          'Mâlikî mezhebi genel olarak haram maddelerle tedaviyi men eder; fakat hastanın helâk olması veya ağır bir sakatlık riski kesinleştiğinde zaruret ilkesi devreye girerek tedaviye ruhsat tanır.',
        evidence:
          'İmam Mâlik’in zaruret sınırlarını sıkı tutması ve makâsıd hiyerarşisi (zarûriyyât > hâciyyât).',
        reasoning:
          'Sıradan rahatsızlıklarda ruhsatın genişletilmesi harama alışkanlık doğurur; ruhsat yalnızca gerçek zaruret hâllerine tahsis edilir.',
        classicalSource: 'İbn Rüşd, el-Beyân ve’t-Tahsîl, XVIII, 560; Desûkî, Hâşiye, II, 115.',
      },
      hanbeli: {
        madhhab: 'hanbeli',
        rulingSummary: 'Klasik görüş haramla tedaviyi reddeder; çağdaş uygulamada istihâle ve hayatî zaruret ayrımı yapılır.',
        detailedRuling:
          'Klasik Hanbelî doktrini "Allah ümmetimin şifasını haramda kılmamıştır" rivayeti sebebiyle haram maddelerle tedaviyi kural olarak caiz görmez. Ancak maddenin kimyasal dönüşüme (istihâle) uğraması veya kesin hayatî tehlike hâlinde çağdaş Hanbelî fıkıh çevreleri de zaruret ruhsatını işletir.',
        evidence:
          'Buhârî’nin İbn Mes’ûd’dan naklettiği rivayet ve Ebû Dâvûd’daki haramla tedavi yasağı.',
        reasoning:
          'Gıda ile açlığın giderilmesi kesin iken ilacın şifa vermesi zannîdir; bu yüzden haram ilaca ancak tıbbî kesinlik ve tam zaruret hâlinde cevaz verilir.',
        classicalSource: 'İbn Kudâme, el-Muğnî, XIII, 342; İbn Kayyim, Zâdü’l-Meâd, IV, 155.',
      },
    },
    contemporaryNote:
      'Türkiye Diyanet İşleri Yüksek Kurulu (1980) ve İslam Fıkıh Akademisi (1988), ticari bir menfaat gözetilmemesi, vericinin hayatını tehlikeye atmaması (veya vefat sonrası rıza/vasiyet bulunması) ve tıbbî zaruret şartlarıyla organ ve doku naklinin caiz olduğuna hükmetmiştir.',
    relatedKaideIds: ['kaide-21', 'kaide-22', 'kaide-27'],
  },
  {
    id: 'selem-akdi-ve-standart-urun',
    code: 'FIK-12',
    title: 'Selem Akdinde Teslim Vadesi ve Standart Ürün Şartı',
    arabicTitle: 'عقد السلم وشروط المسلَم فيه ورأس المال',
    domain: 'Muamelat',
    consensusStatus: 'İhtilaflı Mesele',
    readMinutes: 6,
    summary:
      'Bedeli peşin, malı vadeli satış (selem) akdinde malın standart (mislî) olma şartı, tarım ve sanayi finansmanındaki rolü ve vade süresi üzerine mezhep farkları.',
    introProse:
      'Selem akdi, bir malın bedelinin sözleşme meclisinde peşin ödenip, vasıfları kesin olarak belirlenmiş malın ileri bir tarihte teslim edilmesini konu alan istisnaî bir satım sözleşmesidir. Hz. Peygamber (s.a.v.) Medine’ye hicret ettiğinde halkın meyveler üzerinde bir-iki yıl vadeli selem yaptığını görmüş ve bu işlemi "belirli ölçü, belirli tartı ve belirli vade" şartlarına bağlayarak meşrulaştırmıştır. Selem, özellikle tarım üreticilerinin ve küçük işletmelerin faizsiz işletme sermayesi elde etmesinde klasik dönemden bugüne kritik bir enstrümandır.',
    pullQuote: {
      text: 'Kim bir malda selem yaparsa; belirli ölçü, belirli tartı ve belirli bir vade üzerine selem yapsın.',
      attribution: 'Buhârî, Selem, 1–2; Müslim, Müsâkât, 127',
    },
    primaryTexts: [
      {
        type: 'Ayet',
        reference: 'Bakara Sûresi, 2/282',
        text: 'İbn Abbas (r.a.) şöyle demiştir: Şahitlik ederim ki belirlenmiş vadeye kadar yapılan selem, Allah’ın kitabında helâl kılınmıştır (Bakara 2/282 ayetini okuyarak).',
      },
      {
        type: 'Hadis',
        reference: 'Buhârî, Selem, 2',
        text: 'Belirli ölçü, belirli tartı ve belirli vade üzerine selem yapınız.',
      },
    ],
    opinions: {
      hanefi: {
        madhhab: 'hanefi',
        rulingSummary: 'Malın akit anından teslim anına kadar piyasada mevcut bulunması ve en az bir ay vade şarttır.',
        detailedRuling:
          'Hanefî mezhebine göre selem yapılacak malın cins, nev’i, sıfat ve miktarı nizâı (çekişmeyi) önleyecek derecede belirlenmeli, bedel (re’sü’l-mâl) mecliste peşin ödenmeli, teslim vadesi en az bir ay olmalı ve mal akit vaktinden teslim vaktine kadar piyasada tedarik edilebilir olmalıdır.',
        evidence:
          'Selem hadisindeki "ecel-i ma’lûm" (belirli vade) şartı ve gararın (belirsizlik) önlenmesi.',
        reasoning:
          'Malın teslim anında tedarik edilememesi ihtimalini sıfırlamak ve alıcı-satıcı arasındaki çekişmeyi engellemek için sıkı belirlilik kuralları öngörülmüştür.',
        classicalSource: 'Kâsânî, Bedâyiu’s-Sanâyi’, V, 201–212; Merğînânî, el-Hidâye, III, 71.',
      },
      safii: {
        madhhab: 'safii',
        rulingSummary: 'Peşin (hâl) selem de caizdir; malın sadece teslim vaktinde piyasada bulunması yeterlidir.',
        detailedRuling:
          'Şâfiî mezhebi, Hanefîlerden farklı olarak malın akit anında piyasada mevcut olmasını şart koşmaz; teslim tarihinde bulunmasının muhtemel olması yeterlidir. Ayrıca peşin teslimli selem de (selem-i hâl) geçerli kabul edilir.',
        evidence:
          'Vadeli teslim caiz olduğuna göre gararı daha az olan peşin teslim evleviyetle caizdir.',
        reasoning:
          'Üreticiye hasat öncesi finansman sağlamak selemin asıl hikmetidir; malın akit anında piyasada bulunmasını aramak tarım selemini aşırı daraltır.',
        classicalSource: 'Nevevî, el-Mecmû’, XII, 12–28.',
      },
      maliki: {
        madhhab: 'maliki',
        rulingSummary: 'En az 15 gün vade gerekir; bedelin ödenmesi en fazla 3 gün geciktirilebilir.',
        detailedRuling:
          'Mâlikî mezhebinde selemde vade (piyasa fiyatlarının değişmesine imkân tanıyacak asgarî ~15 gün) şarttır; ancak bedelin mecliste hemen teslimi yerine 3 güne kadar tehiri örfen peşin hükmünde sayılır. Malın teslim tarihinde piyasada mevcut olması yeterlidir.',
        evidence:
          'Medine ticaret geleneği ve "az gecikme peşin hükmündedir" kuralı.',
        reasoning:
          'Üç günlük ödeme kolaylığı, pratik ticaretteki sayım, nakil ve havale işlemlerini kolaylaştırır.',
        classicalSource: 'İbn Rüşd, Bidâyetü’l-Müctehid, II, 202–207.',
      },
      hanbeli: {
        madhhab: 'hanbeli',
        rulingSummary: 'Belirli vade ve bedelin mecliste peşin ödenmesi şarttır; teslim vaktinde bulunması yeterlidir.',
        detailedRuling:
          'Hanbelî mezhebi de malın sadece teslim zamanında piyasada bulunmasını yeterli görür, bedelin mecliste tam olarak kabzedilmesini ve standart niteliklerinin (vasıf, ölçü, miktar) tam tayin edilmesini şart koşar.',
        evidence:
          'Buhârî ve Müslim’deki selem hadisinin zahiri.',
        reasoning:
          'Hem üreticinin nakit ihtiyacını karşılar hem de alıcının teslim riskini standart tanımlarla güvence altına alır.',
        classicalSource: 'İbn Kudâme, el-Muğnî, VI, 385–408.',
      },
    },
    contemporaryNote:
      'Modern tarım ve emtia borsalarındaki standart sanayi ürünleri için "paralel selem" (müvâzî selem) modeli geliştirilmiştir. Klasik selemde malı teslim almadan üçüncü kişiye satmak yasak olduğundan, finans kurumu paralel ve bağımsız bir ikinci selem akdi yaparak fiyat riskini yönetebilir.',
    relatedKaideIds: ['kaide-32', 'kaide-36', 'kaide-19'],
  },
  ...GUNLUK_MESELELER,
  ...EK_MESELELER,
  ...MESELELER_IBADET_EK,
  ...MESELELER_MUAMELAT_EK,
  ...MESELELER_AILE_EK,
  ...MESELELER_MIRAS_EK,
  ...MESELELER_USUL_GUNCEL_EK,
  ...MESELELER_IBADET_200,
  ...MESELELER_MUAMELAT_200,
  ...MESELELER_AILE_200,
  ...MESELELER_MIRAS_200,
  ...MESELELER_USUL_200,
  ...MESELELER_GUNCEL_200,
];
