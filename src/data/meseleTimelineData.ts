import { getHijriYearSpan } from './hijriCalendarEngine';
import { MECELLE_KAIDELERI } from './usulAndKaideler';
import type { FiqhDomain, FiqhMesele, MadhhabId } from '../types/fiqh';

export type TimelineEraId =
  | 'asri-saadet'
  | 'tesekkul'
  | 'klasik-tedvin'
  | 'osmanli-mecelle'
  | 'cagdas';

export interface TimelineMilestone {
  id: string;
  era: TimelineEraId;
  yearHijri: number;
  yearMiladi: number;
  hijriLabel: string;
  hijriCentury: string;
  dateLabel: string;
  isnadDualLabel: string;
  shortLabel: string;
  title: string;
  actor: string;
  historicalContext: string;
  summary: string;
  legalShift: string;
  sourceRef: string;
  madhhab?: MadhhabId;
  relatedKaideId?: string;
}

export interface TimelineEraMeta {
  id: TimelineEraId;
  label: string;
  shortLabel: string;
  hijriSpanLabel: string;
  miladiSpanLabel: string;
  color: string;
  bandFill: string;
  startHijri: number;
  endHijri: number;
  startYear: number;
  endYear: number;
}

export const TIMELINE_ERAS: TimelineEraMeta[] = [
  {
    id: 'asri-saadet',
    label: 'Asr-ı Saâdet ve Sahâbe',
    shortLabel: 'Asr-ı Saâdet',
    hijriSpanLabel: 'H. 1–100',
    miladiSpanLabel: 'M. 622–719',
    color: '#14532D',
    bandFill: 'rgba(20, 83, 45, 0.05)',
    startHijri: 1,
    endHijri: 100,
    startYear: 622,
    endYear: 719,
  },
  {
    id: 'tesekkul',
    label: 'Teşekkül ve Dört Mezhep',
    shortLabel: 'Teşekkül',
    hijriSpanLabel: 'H. 100–280',
    miladiSpanLabel: 'M. 719–893',
    color: '#1E3A5F',
    bandFill: 'rgba(30, 58, 95, 0.05)',
    startHijri: 100,
    endHijri: 280,
    startYear: 719,
    endYear: 893,
  },
  {
    id: 'klasik-tedvin',
    label: 'Klasik Tedvîn ve Şerh',
    shortLabel: 'Klasik Tedvîn',
    hijriSpanLabel: 'H. 280–900',
    miladiSpanLabel: 'M. 893–1495',
    color: '#854D0E',
    bandFill: 'rgba(133, 77, 14, 0.045)',
    startHijri: 280,
    endHijri: 900,
    startYear: 893,
    endYear: 1495,
  },
  {
    id: 'osmanli-mecelle',
    label: 'Osmanlı ve Mecelle Dönemi',
    shortLabel: 'Osmanlı / Mecelle',
    hijriSpanLabel: 'H. 900–1348',
    miladiSpanLabel: 'M. 1495–1930',
    color: '#9A3412',
    bandFill: 'rgba(154, 52, 18, 0.045)',
    startHijri: 900,
    endHijri: 1348,
    startYear: 1495,
    endYear: 1930,
  },
  {
    id: 'cagdas',
    label: 'Çağdaş Fıkıh Kurulları',
    shortLabel: 'Çağdaş Dönem',
    hijriSpanLabel: 'H. 1348–1448',
    miladiSpanLabel: 'M. 1930–2026',
    color: '#44403C',
    bandFill: 'rgba(68, 64, 60, 0.04)',
    startHijri: 1348,
    endHijri: 1448,
    startYear: 1930,
    endYear: 2026,
  },
];

export const ERA_META_MAP: Record<TimelineEraId, TimelineEraMeta> = TIMELINE_ERAS.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<TimelineEraId, TimelineEraMeta>,
);

const ROMAN_CENTURIES = [
  'I',
  'II',
  'III',
  'IV',
  'V',
  'VI',
  'VII',
  'VIII',
  'IX',
  'X',
  'XI',
  'XII',
  'XIII',
  'XIV',
  'XV',
  'XVI',
];

export function formatHijriCenturyRoman(yearHijri: number): string {
  const c = Math.max(1, Math.min(16, Math.ceil(yearHijri / 100)));
  return `H. ${ROMAN_CENTURIES[c - 1]}. Asır`;
}

function makeMilestone(
  input: Omit<TimelineMilestone, 'yearMiladi' | 'hijriCentury' | 'isnadDualLabel'> & {
    yearMiladi?: number;
  },
): TimelineMilestone {
  const span = getHijriYearSpan(Math.max(1, Math.round(input.yearHijri)));
  const yearMiladi = input.yearMiladi ?? span.dominantSolarYear;
  return {
    ...input,
    yearMiladi,
    hijriCentury: formatHijriCenturyRoman(input.yearHijri),
    isnadDualLabel: `H. ${input.yearHijri} / M. ${yearMiladi}`,
  };
}

/**
 * Curated Hijri historical context timelines for flagship meseleler across all 5 fiqh domains.
 */
const CURATED_TIMELINES: Record<string, TimelineMilestone[]> = {
  'seferilik-ve-kasr': [
    makeMilestone({
      id: 'sf-1',
      era: 'asri-saadet',
      yearHijri: 4,
      yearMiladi: 626,
      hijriLabel: 'H. 4–5',
      dateLabel: 'M. 626',
      shortLabel: 'Nisâ 4/101 & Nebevî Tatbikat',
      title: 'Sefer Namazının Meşruiyeti ve Nebevî Tatbikat',
      actor: 'Hz. Peygamber (s.a.v.) & Sahâbe',
      historicalContext:
        'Medine döneminin ilk yıllarında seferî yolculuklar ve gazveler yoğunlaşırken, ibadetlerde kolaylaştırma (teysîr) ilkesi doğrudan vahiy ve nebevî uygulama ile kurumsallaştı.',
      summary:
        'Nisâ Sûresi 101. ayetinin nüzulü ve Resûlullah’ın (s.a.v.) bütün yolculuklarında dört rekâtlı farz namazları iki rekât kılmasıyla sefer ruhsatının aslî zemini kuruldu.',
      legalShift: 'Güven ortamında dahi kasrın "Allah’ın bir sadakası" olarak sürdürülmesi yerleşti.',
      sourceRef: 'Nisâ 4/101; Müslim, Salâtü’l-müsâfirîn, 4',
    }),
    makeMilestone({
      id: 'sf-2',
      era: 'asri-saadet',
      yearHijri: 68,
      yearMiladi: 687,
      hijriLabel: 'H. 65–73',
      dateLabel: 'M. 685–692',
      shortLabel: '4 Berîd Sahâbe Ölçütü',
      title: 'İbn Ömer ve İbn Abbas’ın Mesafe Takdiri',
      actor: 'Abdullah b. Ömer & Abdullah b. Abbas',
      historicalContext:
        'Hicrî I. asrın ikinci yarısında İslam coğrafyasının Hicaz’dan Şam, Irak ve Mısır’a genişlemesi, şehirler arası seyahatlerde nesnel bir sefer ölçütü ihtiyacını doğurdu.',
      summary:
        'Hicaz’daki sahâbe fakihleri seferin alt sınırını dört berîd (yaklaşık 16 fersah / ~81–89 km) olarak uygulayarak ibadette ölçülebilir bir mesafe ölçütü geliştirdi.',
      legalShift: 'Sübjektif yorgunluk yerine ölçülebilir coğrafî sınır fikri ilk kez belirlendi.',
      sourceRef: 'Buhârî, Taksîrü’s-salât, 4',
    }),
    makeMilestone({
      id: 'sf-3',
      era: 'tesekkul',
      yearHijri: 150,
      yearMiladi: 767,
      hijriLabel: 'ö. H. 150',
      dateLabel: 'M. 767',
      shortLabel: 'Hanefî Azîmet & 3 Merhale',
      title: 'Kûfe Ekolünde Kasrın Azîmet ve 3 Günlük Yürüyüşle Tayini',
      actor: 'İmâm-ı A’zam Ebû Hanîfe',
      historicalContext:
        'Abbâsî hilafetinin erken devrinde Kûfe ve Bağdat’taki canlı kervan ticareti içinde Ebû Hanîfe, ibadet hükümlerini kıyas ve istihsan tutarlılığıyla sistemleştirdi.',
      summary:
        'Ebû Hanîfe, sefer namazının aslen iki rekât farz kılındığını belirterek kasrı "vacip/azîmet" şeklinde niteledi ve mesafeyi örfî üç günlük yürüyüş (~90 km) ile çerçeveledi.',
      legalShift: 'Kasrın ihtiyarî ruhsat değil yolcuya mahsus aslî görev olduğu doktrini sistemleşti.',
      sourceRef: 'Serahsî, el-Mebsût, I, 235; Kâsânî, Bedâyiu’s-Sanâyi’, I, 91',
      madhhab: 'hanefi',
    }),
    makeMilestone({
      id: 'sf-4',
      era: 'tesekkul',
      yearHijri: 204,
      yearMiladi: 820,
      hijriLabel: 'H. 179–204',
      dateLabel: 'M. 795–820',
      shortLabel: 'Mâlikî & Şâfiî Ruhsat Dengesi',
      title: 'İki Merhale (4 Berîd) ve Ruhsat-Sünnet Ayrımı',
      actor: 'İmâm Mâlik (ö. H. 179) & İmâm Şâfiî (ö. H. 204)',
      historicalContext:
        'Hicrî II–III. asırda Medine ve Mısır fıkıh halkalarında hadis-amel dengesi kurulurken, sefer ruhsatının şartları ve ahlâkî sınırları tafsilatlı biçimde ayrıştırıldı.',
      summary:
        'Mâlikî ve Şâfiî ekolleri dört berîd mesafesinde birleşirken, Mâlikîler kasrı müekked sünnet, Şâfiîler ve ardından Ahmed b. Hanbel ise yolcuya seçim hakkı tanıyan faziletli ruhsat olarak sistematize etti.',
      legalShift: 'Ruhsatın mubah yolculuk şartına bağlanması (masiyet seferinde ruhsatın düşmesi) eklendi.',
      sourceRef: 'Sahnûn, el-Müdevvene, I, 118; Nevevî, el-Mecmû’, IV, 321',
      madhhab: 'safii',
    }),
    makeMilestone({
      id: 'sf-5',
      era: 'klasik-tedvin',
      yearHijri: 720,
      yearMiladi: 1320,
      hijriLabel: 'H. 720',
      dateLabel: 'M. 1320',
      shortLabel: 'İbn Teymiyye Örf Tezi',
      title: 'Sabit Kilometre Yerine Örfî Yolculuk Ölçütü Tartışması',
      actor: 'Takıyyüddîn İbn Teymiyye (ö. H. 728)',
      historicalContext:
        'Memlükler devrinde Şam ve Kahire arasındaki ilmî tartışmalarda klasik mezhep sınırlarını yeniden sorgulayan müstakil içtihat akımları belirginleşti.',
      summary:
        'İbn Teymiyye, nasslarda kesin kilometre sınırı bulunmadığını ileri sürerek toplumun örfünde "yolculuk" sayılan her gidişin seferîlik doğurduğu alternatif ictihadı kaleme aldı.',
      legalShift: 'Sabit mesafe ekolüne karşı örf merkezli yorum klasik literatürde güçlü bir alternatif oluşturdu.',
      sourceRef: 'İbn Teymiyye, Mecmûu’l-Fetâvâ, XXIV, 16–41',
    }),
    makeMilestone({
      id: 'sf-6',
      era: 'cagdas',
      yearHijri: 1416,
      yearMiladi: 1995,
      hijriLabel: 'H. 1416–1448',
      dateLabel: 'M. 1995–2026',
      shortLabel: 'Hızlı Ulaşım & Kurul Kararları',
      title: 'Uçak ve Hızlı Tren Çağında ~90 km Ölçütünün Korunması',
      actor: 'İslam Fıkıh Akademisi & Diyanet İşleri Yüksek Kurulu',
      historicalContext:
        'Hicrî XV. asırda havayolu ve hızlı trenle kıtalar arası yolculukların saatlere inmesi, klasik merhale/berîd ölçütünün günümüzdeki geçerliliğini kurumsal fetva gündemine taşıdı.',
      summary:
        'Modern ulaşımın süreyi kısaltması karşısında çağdaş fetva kurulları, sübjektif zorluk tartışmalarını önlemek ve hukukî istikrar sağlamak adına ~90 km mesafe ölçütünü esas almaya devam etti.',
      legalShift: 'Modern ulaşımda mesafe mi meşakkat mi tartışması nesnel kilometre standardı lehine dengelendi.',
      sourceRef: 'Diyanet İşleri Yüksek Kurulu Fetvaları; İslam Fıkıh Akademisi Kararları',
      relatedKaideId: 'kaide-17',
    }),
  ],
  'bey-bil-vefa': [
    makeMilestone({
      id: 'bv-1',
      era: 'asri-saadet',
      yearHijri: 9,
      yearMiladi: 630,
      hijriLabel: 'H. 8–9',
      dateLabel: 'M. 630',
      shortLabel: 'Ribâ & Menfaat Yasağı',
      title: 'Borçta Fazlalık (Karzda Menfaat) Yasağının Vaz’ı',
      actor: 'Kur’an ve Sünnet Zemini',
      historicalContext:
        'Mekke’nin fethi sonrası Hicaz ticaret ağında Câhiliye faiz uygulamalarının tasfiye edilmesiyle borç ve satım akitleri kesin ilkelerle birbirinden ayrıldı.',
      summary:
        'Bakara 2/275–279 ayetleriyle ribâ kesin biçimde haram kılındı; rehnedilen maldan alacaklının bedelsiz yararlanmasının faiz şüphesi taşıdığı ilkesi yerleşti.',
      legalShift: 'Borç akdi ile kazanç amaçlı satış akdinin kesin çizgilerle ayrılması esas alındı.',
      sourceRef: 'Bakara 2/275; Beyhakî, es-Sünenü’l-Kübrâ, V, 350',
    }),
    makeMilestone({
      id: 'bv-2',
      era: 'tesekkul',
      yearHijri: 179,
      yearMiladi: 795,
      hijriLabel: 'H. 150–241',
      dateLabel: 'M. 767–855',
      shortLabel: 'Şartlı Satım Sınırları',
      title: 'İlk Mezhep İmamlarında Geri Alım Şartının Fâsid Görülmesi',
      actor: 'Ebû Hanîfe, Mâlik, Şâfiî & Ahmed b. Hanbel',
      historicalContext:
        'Hicrî II–III. asırda Irak, Hicaz ve Mısır ticaret merkezlerinde satım sözleşmelerinin temel unsurları ve geçersiz kılan şartlar (şurût-ı müfside) tedvin edildi.',
      summary:
        'Teşekkül dönemi imamları, "parayı geri getirdiğimde malı bana iade edeceksin" şartının mülkiyetin kesin devrine aykırı olduğunu belirterek bu tür şartlı satımları fâsid veya bâtıl saydı.',
      legalShift: 'Klasik satım akdinde mülkiyetin kayıtsız şartsız intikali kuralı pekiştirildi.',
      sourceRef: 'İbn Kudâme, el-Muğnî, IV, 175; Sahnûn, el-Müdevvene, III, 134',
    }),
    makeMilestone({
      id: 'bv-3',
      era: 'klasik-tedvin',
      yearHijri: 472,
      yearMiladi: 1080,
      hijriLabel: 'H. V. Asır (~472)',
      dateLabel: 'M. 1080',
      shortLabel: 'Buhara & Belh Fakihleri',
      title: 'Mâverâünnehir’de Bey’ bi’l-Vefâ’nın İhtiyaçla Doğuşu',
      actor: 'Buhara ve Belh Hanefî Fakihleri',
      historicalContext:
        'Hicrî V. asırda Karahanlı ve Selçuklu hâkimiyetindeki Mâverâünnehir’de nakit likidite darlığı ve yüksek borçluluk, faize düşmeden teminatlı kredi arayışlarını tetikledi.',
      summary:
        'Orta Asya ticaret hayatında borçların artması üzerine Buhara fakihleri, halkı açık faizden korumak gayesiyle vefa satışını "örf ve hâcet" temelli bir ara akit olarak tanımladı.',
      legalShift: 'Rehin ile sahih satım arasında karma ("akd-i mürekkeb") bir hukukî nitelendirme geliştirildi.',
      sourceRef: 'Kâdîhân, Fetâvâ, II, 198; İbn Nüceym, el-Bahrü’r-Râik, VI, 8',
      madhhab: 'hanefi',
    }),
    makeMilestone({
      id: 'bv-4',
      era: 'klasik-tedvin',
      yearHijri: 720,
      yearMiladi: 1320,
      hijriLabel: 'H. 720',
      dateLabel: 'M. 1320',
      shortLabel: 'İbn Teymiyye Sedd-i Zerâi’ Tenkidi',
      title: 'Vefa Satışının Faiz Hîlesi Olarak Reddedilmesi',
      actor: 'İbn Teymiyye & Mâlikî-Hanbelî Ekolü',
      historicalContext:
        'Hicrî VIII. asırda Şam ve Mısır ticaret çevrelerinde yaygınlaşan hîle-i şer’iyye tartışmaları, sözleşmelerin şeklî adı ile gerçek iktisadî maksadı arasındaki gerilimi derinleştirdi.',
      summary:
        'Mâlikî ve Hanbelî fakihleri ile İbn Teymiyye, vefa satışının görünüşte alım-satım ancak iktisadî hakikatte menfaat getiren borç olduğunu vurgulayarak sedd-i zerâi’ gereği geçersiz saydı.',
      legalShift: 'Akitlerde lafza değil gerçek maksada itibar kuralı vefa satışına karşı işletildi.',
      sourceRef: 'İbn Teymiyye, Mecmûu’l-Fetâvâ, XXIX, 30–35',
      madhhab: 'hanbeli',
    }),
    makeMilestone({
      id: 'bv-5',
      era: 'osmanli-mecelle',
      yearHijri: 1286,
      yearMiladi: 1869,
      hijriLabel: 'H. 1286',
      dateLabel: 'M. 1869',
      shortLabel: 'Mecelle md. 118 & 396–403',
      title: 'Osmanlı Mecellesinde Bey’ bi’l-Vefâ’nın Kanunlaşması',
      actor: 'Ahmed Cevdet Paşa & Mecelle Cemiyeti',
      historicalContext:
        'Tanzimat sonrası Osmanlı Nizâmiye mahkemeleri için standart bir medenî kanun hazırlanırken, asırlık Buhara ve Osmanlı şer’iyye sicili pratiği kanun maddelerine aktarıldı.',
      summary:
        'Mecelle-i Ahkâm-ı Adliyye’nin Kitâbü’l-Büyû’ bölümünde bey’ bi’l-vefâ resmî bir akit türü olarak düzenlendi; alıcının maldan yararlanması sahih satım yönüne, üçüncü kişiye satamaması ise rehin yönüne bağlandı.',
      legalShift: 'Vefa satışı ilk kez modern kanun maddeleriyle pozitif hukuk metnine dönüştü.',
      sourceRef: 'Mecelle-i Ahkâm-ı Adliyye, md. 118, 396–403; Ali Haydar, Dürerü’l-Hükkâm, I, 385',
      relatedKaideId: 'kaide-3',
    }),
    makeMilestone({
      id: 'bv-6',
      era: 'cagdas',
      yearHijri: 1412,
      yearMiladi: 1992,
      hijriLabel: 'H. 1412–1448',
      dateLabel: 'M. 1992–2026',
      shortLabel: 'IIFA Karar No: 66/4/7',
      title: 'Çağdaş Fıkıh Akademisinin Repo ve Vefa Satışı Kararı',
      actor: 'İslam Fıkıh Akademisi (Cidde)',
      historicalContext:
        'Hicrî XV. asırda İslamî bankacılık ve uluslararası sukûk piyasalarının büyümesiyle geri alım taahhütlü finansman ürünlerinin şer’î denetimi zorunlu hâle geldi.',
      summary:
        'Cidde İslam Fıkıh Akademisi 1412/1992 tarihli kararında bey’ bi’l-vefâ’nın hakikatte menfaat sağlayan karz olduğu gerekçesiyle caiz olmadığına hükmetti; modern sukûk ve repo yapılarına sınır çizdi.',
      legalShift: 'Katılım finansında geri alım taahhütlü yapılarda mülkiyet riskinin devri şartı yerleşti.',
      sourceRef: 'Mecmau’l-Fıkhi’l-İslâmî (Cidde), 7. Dönem Karar No: 66 (4/7)',
    }),
  ],
  'nikahta-velinin-izni': [
    makeMilestone({
      id: 'nv-1',
      era: 'asri-saadet',
      yearHijri: 2,
      yearMiladi: 624,
      hijriLabel: 'H. 2–10',
      dateLabel: 'M. 624–632',
      shortLabel: 'Bakara 2/232 & Velâyet Hadisleri',
      title: 'Kadının Evlilikte İradesi ve Velînin Koruyucu Rolünün Teşrîi',
      actor: 'Kur’an ve Sünnet Zemini',
      historicalContext:
        'Câhiliye döneminde kadının iradesini yok sayan evlilik pratikleri kaldırılarak, hem kadının açık rızasını hem de aile dayanışmasını gözeten yeni bir nikâh hukuku inşa edildi.',
      summary:
        'Bakara 2/232 ayeti kadınların rızasıyla evlenmelerine engel olunmamasını emrederken, "Velîsiz nikâh olmaz" ve "Dul kadın kendi nefsi üzerinde velîsinden daha hak sahibidir" hadisleri iki farklı yorum eksenine zemin hazırladı.',
      legalShift: 'Kadının kendi rızası evliliğin zorunlu şartı kılınırken velînin rolü koruyucu denetim eksenine taşındı.',
      sourceRef: 'Bakara 2/232; Müslim, Nikâh, 66; Ebû Dâvûd, Nikâh, 20',
    }),
    makeMilestone({
      id: 'nv-2',
      era: 'tesekkul',
      yearHijri: 150,
      yearMiladi: 767,
      hijriLabel: 'ö. H. 150',
      dateLabel: 'M. 767',
      shortLabel: 'Hanefî Tam Ehliyet Tezi',
      title: 'Bâliğa ve Reşîd Kadının Kendi Nikâhını Akdedebilmesi',
      actor: 'İmâm-ı A’zam Ebû Hanîfe',
      historicalContext:
        'Hicrî II. asırda Kûfe’nin kozmopolit şehir yaşamında Ebû Hanîfe, malî sözleşmelerde tam ehliyete sahip yetişkin kadının şahsî hukukta da aynı ehliyete sahip olması gerektiği ilkesini savundu.',
      summary:
        'Ebû Hanîfe, akıl-bâliğ kadının velîsi olmaksızın kendi nikâh akdini bizzat kurabileceğine hükmetti; ancak denk olmayan (gayr-ı küfüv) evlilikte velîye fesih/itiraz hakkı tanıdı.',
      legalShift: 'Medenî ehliyet ile nikâh ehliyeti arasında kıyas kurularak kadının irade özerkliği öne çıkarıldı.',
      sourceRef: 'Serahsî, el-Mebsût, V, 10–14; Merğînânî, el-Hidâye, I, 191',
      madhhab: 'hanefi',
    }),
    makeMilestone({
      id: 'nv-3',
      era: 'tesekkul',
      yearHijri: 204,
      yearMiladi: 820,
      hijriLabel: 'H. 179–241',
      dateLabel: 'M. 795–855',
      shortLabel: 'Cumhurun Velî Şartı',
      title: 'Mâlikî, Şâfiî ve Hanbelî Ekollerinde Velînin Sıhhat Şartı Olması',
      actor: 'İmâm Mâlik, İmâm Şâfiî & Ahmed b. Hanbel',
      historicalContext:
        'Medine, Mısır ve Bağdat’taki hadis ve eser merkezli fıkıh meclislerinde evliliğin yalnızca bireysel bir akit değil iki aileyi birleştiren toplumsal bir bağ olduğu vurgulandı.',
      summary:
        'Cumhur imamlar, "Velîsiz nikâh yoktur" hadisinin zâhirine dayanarak kadın ister bâkire ister dul olsun nikâh akdinde velînin veya yetkili hâkimin bulunmasını sıhhat şartı saydı.',
      legalShift: 'Velînin izniyle kadının rızasının birleştiği çift kademeli koruma modeli cumhur doktrini oldu.',
      sourceRef: 'Şâfiî, el-Ümm, V, 12; İbn Kudâme, el-Muğnî, IX, 345',
      madhhab: 'safii',
    }),
    makeMilestone({
      id: 'nv-4',
      era: 'klasik-tedvin',
      yearHijri: 587,
      yearMiladi: 1191,
      hijriLabel: 'ö. H. 587',
      dateLabel: 'M. 1191',
      shortLabel: 'Kefâet & Velî İtiraz Dengesi',
      title: 'Klasik Hanefî Şerhlerinde Zâhirü’r-Rivâye ve Kefâet Sistemi',
      actor: 'Alâüddîn el-Kâsânî & Burhâneddîn el-Merğînânî',
      historicalContext:
        'Hicrî VI. asırda Halep, Şam ve Semerkand medreselerinde Hanefî ekol içi görüşler (Ebû Hanîfe–İmam Muhammed farkı) kefâet (denklik) ölçütüyle dengelendi.',
      summary:
        'Kâsânî ve Merğînânî, yetişkin kadının nikâhını geçerli sayan Hanefî görüşünü tahkim ederken, mehir-i misl ve kefâet şartlarıyla istismarın önüne geçen yargısal mekanizmaları detaylandırdı.',
      legalShift: 'Kadının bağımsız nikâh hakkı ile velînin ailevî koruma gözetimi hukukî dengeye kavuşturuldu.',
      sourceRef: 'Kâsânî, Bedâyiu’s-Sanâyi’, II, 247–253',
    }),
    makeMilestone({
      id: 'nv-5',
      era: 'osmanli-mecelle',
      yearHijri: 1336,
      yearMiladi: 1917,
      hijriLabel: 'H. 1336',
      dateLabel: 'M. 1917',
      shortLabel: 'Hukûk-ı Âile Kararnâmesi',
      title: 'Osmanlı Hukûk-ı Âile Kararnâmesinde Velâyet ve Resmî Nikâh',
      actor: 'Osmanlı Adliye Nezâreti & Fetvahâne',
      historicalContext:
        'I. Dünya Savaşı yıllarında İslam dünyasının ilk kapsamlı aile hukuku kodu olan 1336/1917 Kararnâmesi hazırlanırken dört mezhebin maslahata uygun görüşlerinden yararlanıldı.',
      summary:
        'Kararnâme, evlenme yaşını ve rüşd sınırını kanunla belirleyerek reşîd kadının kendi iradesiyle nikâhlanabilmesini kabul etti; velînin haksız engellemesi (adl) hâlinde kadının hâkime başvurabilmesini güvenceye aldı.',
      legalShift: 'Aile velâyeti devletin tescil ve yargı denetimi altına alınarak keyfî engellemeler sınırlandırıldı.',
      sourceRef: '1917 Tarihli Hukûk-ı Âile Kararnâmesi, md. 4–12, 47',
    }),
    makeMilestone({
      id: 'nv-6',
      era: 'cagdas',
      yearHijri: 1425,
      yearMiladi: 2004,
      hijriLabel: 'H. 1425–1448',
      dateLabel: 'M. 2004–2026',
      shortLabel: 'Çağdaş Aile Kodları & Fetvalar',
      title: 'Modern İslam Dünyasında Rıza Esası ve Aile İstişaresi',
      actor: 'Çağdaş Fıkıh Kurulları & Medenî Kanunlar',
      historicalContext:
        'Hicrî XV. asırda kadınların eğitim ve iktisadî hayata geniş katılımı ile resmî evlilik tescili, klasik velâyet tartışmalarını rıza ve ailevî uzlaşı dengesinde yeniden şekillendirdi.',
      summary:
        'Fas (2004 Müdevvene) gibi modern kodlar ve çağdaş fetva kurulları reşîd kadının kendi nikâh akdini kurabilmesini esas alırken, aile huzuru için velînin rızasını almayı ahlâkî/örfî tavsiye olarak sürdürdü.',
      legalShift: 'Resmî tescil ve kadın iradesinin dokunulmazlığı çağdaş uygulamanın ortak zemini oldu.',
      sourceRef: 'Diyanet İşleri Yüksek Kurulu; 2004 Fas Aile Kanunu (Müdevvene)',
    }),
  ],
  'zekatta-temlik-sarti': [
    makeMilestone({
      id: 'zk-1',
      era: 'asri-saadet',
      yearHijri: 9,
      yearMiladi: 630,
      hijriLabel: 'H. 9',
      dateLabel: 'M. 630',
      shortLabel: 'Tevbe 9/60 Sekiz Sınıf',
      title: 'Zekât Masraflarının Kur’an ile Tahsis Edilmesi',
      actor: 'Hz. Peygamber (s.a.v.) & Zekât Âmilleri',
      historicalContext:
        'Medine İslam devletinin kurumsallaşmasıyla Hicrî 9. yılda zekât memurları (âmiller) kabilelere gönderildi ve kamu gelirlerinin harcama kalemleri vahiy ile sınırlandırıldı.',
      summary:
        'Tevbe Sûresi 60. ayetindeki "İnneme’s-sadakâtü li’l-fukarâi..." ifadesi zekâtın verileceği sekiz sınıfı belirledi; ayetteki "lâm" harf-i cerri sonraki asırlarda temlik şartı tartışmasının merkezine oturdu.',
      legalShift: 'Zekâtın genel hayır işlerinden ayrıştırılarak belirli hak sahiplerine tahsisi anayasal kural oldu.',
      sourceRef: 'Tevbe 9/60; Buhârî, Zekât, 1',
    }),
    makeMilestone({
      id: 'zk-2',
      era: 'tesekkul',
      yearHijri: 150,
      yearMiladi: 767,
      hijriLabel: 'H. 150–204',
      dateLabel: 'M. 767–820',
      shortLabel: 'Hanefî & Şâfiî Temlik Doktrini',
      title: 'Zekâtta Hak Sahibine Mülkiyet Devri (Temlik) Şartı',
      actor: 'İmâm Ebû Hanîfe & İmâm Şâfiî',
      historicalContext:
        'Hicrî II–III. asırda beytülmâl idaresinin gelişmesiyle kamu altyapı harcamaları (köprü, cami, su yolu) ile yoksullara mahsus zekât fonlarının karışmaması için hukukî sınırlar çizildi.',
      summary:
        'Hanefî ve Şâfiî mezhepleri, ayetteki "lâm" edatının mülkiyet (temlik) ifade ettiğini belirterek zekâtın doğrudan müstehak kişinin mülkiyetine geçirilmesini şart koştu.',
      legalShift: 'Zekât fonunun vakıf ve genel kamu bütçelerinden hukuken ayrılması güvence altına alındı.',
      sourceRef: 'Kâsânî, Bedâyiu’s-Sanâyi’, II, 39; Şâfiî, el-Ümm, II, 74',
      madhhab: 'hanefi',
    }),
    makeMilestone({
      id: 'zk-3',
      era: 'klasik-tedvin',
      yearHijri: 483,
      yearMiladi: 1090,
      hijriLabel: 'ö. H. 483',
      dateLabel: 'M. 1090',
      shortLabel: 'Fî Sebîlillâh & Hîletü’t-Temlîk',
      title: 'Klasik Şerhlerde Kurumsal İhtiyaçlar ve Vekâletle Temlik',
      actor: 'Şemsüleimme es-Serahsî & İmam Gazzâlî',
      historicalContext:
        'Hicrî V–VI. asırda Nizâmiye medreseleri ve büyük vakıf hastanelerinin yaygınlaşması, ilim talebeleri ve muhtaçlara yönelik kurumsal desteklerin zekâtla ilişkisini gündeme getirdi.',
      summary:
        'Serahsî ve klasik fakihler temlik şartını korurken, fakirin vekili aracılığıyla veya doğrudan eğitim/barınma bursu şeklinde şahsî mülkiyet devrini sağlayan meşru usulleri açıkladı.',
      legalShift: 'Kurumsal organizasyonların zekâtı fakir adına vekâleten kabzedip dağıtabilme modeli gelişti.',
      sourceRef: 'Serahsî, el-Mebsût, II, 202; Nevevî, el-Mecmû’, VI, 185',
    }),
    makeMilestone({
      id: 'zk-4',
      era: 'osmanli-mecelle',
      yearHijri: 1252,
      yearMiladi: 1836,
      hijriLabel: 'ö. H. 1252',
      dateLabel: 'M. 1836',
      shortLabel: 'İbn Âbidîn & Vakıf Ayrımı',
      title: 'Geç Osmanlı Literatüründe Zekât–Vakıf Görev Bölüşümü',
      actor: 'İbn Âbidîn & Osmanlı Fetva Geleneği',
      historicalContext:
        'Hicrî XIII. asırda Osmanlı şehir hayatında imaret, mektep ve hastaneler vakıflar üzerinden yürütülürken zekâtın doğrudan nakdî fakir desteğine odaklanması korundu.',
      summary:
        'İbn Âbidîn, cami ve okul inşaatı gibi genel hizmetlerin zekâtla değil vakıf ve sadaka-i câriye ile finanse edilmesi gerektiğini, ancak ilim talebelerine şahsî temlik yapılabileceğini vurguladı.',
      legalShift: 'Altyapı yatırımları vakfa, bireysel yoksulluk giderimi zekâta tahsis edildi.',
      sourceRef: 'İbn Âbidîn, Reddü’l-Muhtâr, II, 343–347',
    }),
    makeMilestone({
      id: 'zk-5',
      era: 'cagdas',
      yearHijri: 1406,
      yearMiladi: 1986,
      hijriLabel: 'H. 1406–1448',
      dateLabel: 'M. 1986–2026',
      shortLabel: 'Çağdaş Zekât Kurumları & Burslar',
      title: 'Kurumsal Yardım Fonları ve "Fî Sebîlillâh" Kapsamı',
      actor: 'İslam Fıkıh Akademisi & Uluslararası Zekât Kurumları',
      historicalContext:
        'Hicrî XV. asırda küresel insani krizler, mülteci yardımları ve şeffaf dijital bağış platformları, zekâtın kurumsal fonlar eliyle dağıtım standartlarını ön plana çıkardı.',
      summary:
        'Çağdaş kurullar, güvenilir yardım kuruluşlarının mükellefin vekili sıfatıyla zekât toplayıp ihtiyaç sahiplerine (nakit, gıda kartı, eğitim bursu) temlik etmesini caiz gördü; idari gider payını sıkı oranlarla sınırladı.',
      legalShift: 'Dijital bağış ve yardım kartları üzerinden şahsî temlik standardı uluslararası fıkıh ölçütü hâline geldi.',
      sourceRef: 'IIFA Karar No: 15 (3/3); Diyanet İşleri Yüksek Kurulu Zekât Kararları',
    }),
  ],
  'istisna-akdi': [
    makeMilestone({
      id: 'is-1',
      era: 'asri-saadet',
      yearHijri: 7,
      yearMiladi: 628,
      hijriLabel: 'H. 7–8',
      dateLabel: 'M. 628–629',
      shortLabel: 'Nebevî Yüzük & Minber Siparişi',
      title: 'Henüz İmal Edilmemiş Eser Siparişinin Sünnet Temeli',
      actor: 'Hz. Peygamber (s.a.v.)',
      historicalContext:
        'Medine’de devlet yazışmaları için mühür yüzüğü ve Mescid-i Nebevî için ahşap minber ihtiyacı, zanaatkârlara sipariş üzerine üretim yaptırma pratiğini doğurdu.',
      summary:
        'Resûlullah’ın (s.a.v.) gümüş mühür yüzüğü ve üç basamaklı minber sipariş etmesi, akit anında mevcut olmayan bir eserin vasıfları belirlenerek yaptırılmasına temel oluşturdu.',
      legalShift: 'Ma’dûmun (mevcut olmayan malın) satışı yasağından zanaat üretimi lehine ilk istisna zemini doğdu.',
      sourceRef: 'Buhârî, Libâs, 46; Buhârî, Büyû’, 32',
    }),
    makeMilestone({
      id: 'is-2',
      era: 'tesekkul',
      yearHijri: 150,
      yearMiladi: 767,
      hijriLabel: 'H. 150–189',
      dateLabel: 'M. 767–805',
      shortLabel: 'Hanefî İstihsanı & İmam Ebû Yûsuf',
      title: 'İstisnâ’ Akdinin İstihsan Yoluyla Müstakil Akit Sayılması',
      actor: 'Ebû Hanîfe, Ebû Yûsuf & İmam Muhammed',
      historicalContext:
        'Hicrî II. asırda Bağdat ve Kûfe’nin gelişen zanaat, dokuma ve metal işçiliği piyasasında peşin ödeme gerektirmeyen esnek bir üretim sözleşmesine yoğun ihtiyaç duyuldu.',
      summary:
        'Ebû Hanîfe istisnâ’ akdini teamül ve ihtiyaç sebebiyle istihsanen müstakil bir satım akdi kabul etti; İmâm Ebû Yûsuf ise imalatçının mağdur olmaması için eserin vasıflara uygun tesliminde akdin bağlayıcı (lâzım) olacağı görüşünü geliştirdi.',
      legalShift: 'Hanefî istihsanı, klasik selem şartlarını aşan özgün bir eser sözleşmesi kurumu üretti.',
      sourceRef: 'Serahsî, el-Mebsût, XII, 138; Kâsânî, Bedâyi’, V, 2',
      madhhab: 'hanefi',
    }),
    makeMilestone({
      id: 'is-3',
      era: 'tesekkul',
      yearHijri: 204,
      yearMiladi: 820,
      hijriLabel: 'H. 179–241',
      dateLabel: 'M. 795–855',
      shortLabel: 'Cumhurun Selem Şartı',
      title: 'Mâlikî, Şâfiî ve Hanbelîlerde İstisnâ’nın Selem Kapsamında Görülmesi',
      actor: 'İmâm Mâlik, İmâm Şâfiî & Ahmed b. Hanbel',
      historicalContext:
        'Kıyas tutarlılığını ve garar yasağını önceleyen diğer üç ekol, üretilmemiş mal üzerindeki sözleşmeleri bilinen selem akdi kalıbına bağlamayı tercih etti.',
      summary:
        'Cumhur fakihler, istisnâ’yı ayrı bir akit türü saymak yerine selem akdi hükümlerine tâbi tutarak bedelin peşin ödenmesi ve kesin teslim vadesinin belirlenmesini aradı.',
      legalShift: 'Üretim sözleşmelerinde gararı önleme (selem) ile piyasa esnekliği (istihsan) arasında ekol farkı oluştu.',
      sourceRef: 'Nevevî, el-Mecmû’, XIII, 96; İbn Kudâme, el-Muğnî, IV, 312',
      madhhab: 'safii',
    }),
    makeMilestone({
      id: 'is-4',
      era: 'osmanli-mecelle',
      yearHijri: 1286,
      yearMiladi: 1869,
      hijriLabel: 'H. 1286',
      dateLabel: 'M. 1869',
      shortLabel: 'Mecelle md. 388–392',
      title: 'Mecelle’de Ebû Yûsuf Görüşünün Kanunlaşması',
      actor: 'Ahmed Cevdet Paşa & Mecelle Cemiyeti',
      historicalContext:
        'Hicrî XIII. asrın son çeyreğinde Osmanlı’da sanayi atölyeleri, tersaneler ve büyük inşaat taahhütleri için bağlayıcı sözleşme güvencesi zorunlu hâle geldi.',
      summary:
        'Mecelle-i Ahkâm-ı Adliyye (md. 388–392), istisnâ’ akdinin kurulduğu andan itibaren her iki taraf için bağlayıcı (lâzım) olduğuna dair Ebû Yûsuf görüşünü kanunlaştırarak müteahhit ve siparişçi güvenliğini sağladı.',
      legalShift: 'Hanefî mezhep içi bir tercih olan bağlayıcılık görüşü Osmanlı pozitif hukukunun temel normu oldu.',
      sourceRef: 'Mecelle-i Ahkâm-ı Adliyye, md. 124, 388–392',
      relatedKaideId: 'kaide-36',
    }),
    makeMilestone({
      id: 'is-5',
      era: 'cagdas',
      yearHijri: 1412,
      yearMiladi: 1992,
      hijriLabel: 'H. 1412–1448',
      dateLabel: 'M. 1992–2026',
      shortLabel: 'IIFA Karar No: 65 & Paralel İstisnâ’',
      title: 'Modern Altyapı, İnşaat ve Katılım Finansmanında İstisnâ’',
      actor: 'İslam Fıkıh Akademisi (Cidde) & AAOIFI',
      historicalContext:
        'Hicrî XV. asırda büyük ölçekli enerji, konut, gemi ve yazılım projelerinin faizsiz finansmanı için esnek ödeme planlı eser sözleşmeleri küresel standart hâline geldi.',
      summary:
        'Cidde İslam Fıkıh Akademisi (Karar No: 65/3/7) bedelin taksitlendirilebildiği bağlayıcı istisnâ’ akdini ve gecikme cezası şartını onayladı; paralel istisnâ’ katılım finansının ana enstrümanlarından biri oldu.',
      legalShift: 'Klasik Hanefî istihsanı küresel İslamî proje finansmanının temel hukukî yapısına dönüştü.',
      sourceRef: 'IIFA Karar No: 65 (3/7), 1992; AAOIFI Şer’î Standart No: 11',
    }),
  ],
  'orf-ve-hukumlerin-degismesi': [
    makeMilestone({
      id: 'or-1',
      era: 'asri-saadet',
      yearHijri: 8,
      yearMiladi: 629,
      hijriLabel: 'H. 1–11',
      dateLabel: 'M. 622–632',
      shortLabel: 'Ma’rûf İlkesi & Hind Hadisi',
      title: 'Kur’an’da Ma’rûf ve Sünnette Örfe Atıf',
      actor: 'Hz. Peygamber (s.a.v.)',
      historicalContext:
        'Medine toplumunda nafaka, ticaret ve aile içi hakların takdirinde sabit rakamlar yerine toplumun makul ve adil örfüne (bi’l-ma’rûf) atıf yapıldı.',
      summary:
        'A’râf 7/199 ayeti ve Resûlullah’ın (s.a.v.) Hind bint Utbe’ye "kendine ve çocuklarına örfe göre yetecek kadar al" buyruğu, sahih örfün hukukî ölçü olarak tanınmasının ilk kaynağını oluşturdu.',
      legalShift: 'Nassların sınırlamadığı alanlarda yerel ve zamansal makul örfün belirleyici olduğu yerleşti.',
      sourceRef: 'A’râf 7/199; Buhârî, Nafakât, 9',
    }),
    makeMilestone({
      id: 'or-2',
      era: 'tesekkul',
      yearHijri: 182,
      yearMiladi: 798,
      hijriLabel: 'ö. H. 182',
      dateLabel: 'M. 798',
      shortLabel: 'Ebû Yûsuf’un Örf Değişimi Kuralı',
      title: 'Örfe Dayalı Nass ve İctihadın Zamanla Değişmesi Teorisi',
      actor: 'İmâm Ebû Yûsuf (Kâdılkudât)',
      historicalContext:
        'Abbâsî başkenti Bağdat’ta başkadılık yapan Ebû Yûsuf, Hicaz’daki eski ölçüm birimleriyle (keyl/tartı) Irak piyasalarının farklı ticari teamüllerini uzlaştırmak durumundaydı.',
      summary:
        'Ebû Yûsuf, ölçüm birimine dair rivayetin dönemindeki örfe dayandığını belirterek, piyasada tartı/ölçü örfü değiştiğinde fıkhî uygulamanın da yeni örfe göre şekilleneceğini savundu.',
      legalShift: 'Örfe müstenid hükümlerin örfün değişmesiyle güncellenebileceği ilkesi erken dönemde kuruldu.',
      sourceRef: 'Serahsî, el-Mebsût, XII, 142; İbn Âbidîn, Neşrü’l-Arf, II, 118',
      madhhab: 'hanefi',
    }),
    makeMilestone({
      id: 'or-3',
      era: 'klasik-tedvin',
      yearHijri: 684,
      yearMiladi: 1285,
      hijriLabel: 'H. 684–790',
      dateLabel: 'M. 1285–1388',
      shortLabel: 'Karâfî & Şâtıbî Sistematiği',
      title: 'Örfe Dayalı Fetvalarda Donukluğun Reddi ve Makâsıd Sınırı',
      actor: 'Şihâbüddîn el-Karâfî & Ebû İshâk eş-Şâtıbî',
      historicalContext:
        'Hicrî VII–VIII. asırda Kahire ve Gırnata’da değişen iktisadî ve idarî koşullar karşısında, müftünün yaşadığı çağın örfünü bilmeden fetva vermesinin doğurduğu sakıncalar teorize edildi.',
      summary:
        'Karâfî el-Furûk’ta örfe dayalı hükümlerde eski kitaplara donukça bağlı kalmanın sapma olacağını ilan etti; Şâtıbî ise değişen âdetler ile sabit şer’î gayeler (makâsıd) arasındaki sınırı çizdi.',
      legalShift: 'Değişebilir (örfî/maslahî) hükümler ile değişmez (taabbüdî/kat’î) hükümler metodolojik olarak ayrıldı.',
      sourceRef: 'Karâfî, el-Furûk, I, 176; Şâtıbî, el-Muvâfakât, II, 283',
      madhhab: 'maliki',
    }),
    makeMilestone({
      id: 'or-4',
      era: 'osmanli-mecelle',
      yearHijri: 1252,
      yearMiladi: 1836,
      hijriLabel: 'H. 1252–1286',
      dateLabel: 'M. 1836–1869',
      shortLabel: 'Neşrü’l-Arf & Mecelle md. 36–45',
      title: 'İbn Âbidîn’in Örf Risalesi ve Mecelle Küllî Kaideleri',
      actor: 'İbn Âbidîn & Mecelle Cemiyeti',
      historicalContext:
        'Hicrî XIII. asırda Şam’dan İstanbul’a uzanan Osmanlı modernleşme sürecinde yeni ticaret, para ve sözleşme usulleri klasik fıkıh kaideleriyle sistemleştirildi.',
      summary:
        'İbn Âbidîn müstakil "Neşrü’l-Arf" risalesinde örfün hükümlere etkisini kurallara bağladı; Mecelle ise "Âdet muhakkemdir" (md. 36) ve "Ezmânın tegayyürü ile ahkâmın tegayyürü inkâr olunamaz" (md. 39) maddelerini kanunlaştırdı.',
      legalShift: 'Örf ve zamanın değişimi, pozitif hukukta kodifiye edilmiş anayasal yorum kaidelerine dönüştü.',
      sourceRef: 'İbn Âbidîn, Mecmûatü Resâil, II, 114; Mecelle, md. 36–45',
      relatedKaideId: 'kaide-39',
    }),
    makeMilestone({
      id: 'or-5',
      era: 'cagdas',
      yearHijri: 1410,
      yearMiladi: 1990,
      hijriLabel: 'H. 1410–1448',
      dateLabel: 'M. 1990–2026',
      shortLabel: 'Dijital & Finansal Teamüller',
      title: 'Çağdaş Sözleşme, Bankacılık ve Elektronik Ticaret Örfü',
      actor: 'İslam Fıkıh Akademisi & Çağdaş Usûlcüler',
      historicalContext:
        'Hicrî XV. asırda elektronik sözleşmeler, banka havalesiyle hükmen kabz ve dijital faturalandırma küresel ticari örfün parçası hâline geldi.',
      summary:
        'Çağdaş kurullar, nasslara aykırı olmayan küresel ticaret ve iletişim teamüllerini (elektronik icap-kabul, hesaplar arası havale ile kabz) sahih örf kapsamında değerlendirerek fıkhî geçerlilik tanıdı.',
      legalShift: 'Sahih örf ilkesi, klasik fıkhın dijital ve kurumsal iktisada uyum köprüsü hâline geldi.',
      sourceRef: 'IIFA Karar No: 52 (3/6) Elektronik Akitler & Karar No: 53 (4/6) Hükmen Kabz',
    }),
  ],
  'vadeli-satis-fiyat-farki': [
    makeMilestone({
      id: 'vs-1',
      era: 'asri-saadet',
      yearHijri: 9,
      yearMiladi: 630,
      hijriLabel: 'H. 8–9',
      dateLabel: 'M. 630',
      shortLabel: 'Bakara 2/275 & İki Satış Hadisi',
      title: 'Alışverişin Helâl, Ribânın Haram Kılınması',
      actor: 'Kur’an ve Sünnet Zemini',
      historicalContext:
        'Hicaz ticaretinde peşin satış ile kervan dönemlerine bağlı vadeli satış yaygınken, vade sonunda borcu katlayarak artıran Câhiliye ribâsı yasaklandı.',
      summary:
        'Bakara 2/275 satım ile ribâyı ayırdı; "Bir satış içinde iki satış yasağı" (bey’ateyn fî bey’a) hadisi ise akit meclisinde tek ve kesin bir fiyat üzerinde anlaşma zorunluluğunun kaynağı oldu.',
      legalShift: 'Baştan belirlenmiş sabit vadeli satış ile vade sonrası gecikme faizi birbirinden ayrıldı.',
      sourceRef: 'Bakara 2/275; Tirmizî, Büyû’, 18',
    }),
    makeMilestone({
      id: 'vs-2',
      era: 'tesekkul',
      yearHijri: 150,
      yearMiladi: 767,
      hijriLabel: 'H. 150–241',
      dateLabel: 'M. 767–855',
      shortLabel: 'Dört Mezhebin Cevaz İttifakı',
      title: 'Akit Meclisinde Sabitlenen Vadeli Fiyat Farkının Meşruiyeti',
      actor: 'Ebû Hanîfe, Mâlik, Şâfiî & Ahmed b. Hanbel',
      historicalContext:
        'Hicrî II–III. asırda uzun mesafeli kervan ticaretinde alıcıların vade ihtiyacı ile satıcıların sermaye maliyeti, hukukî istikrar içinde uzlaştırıldı.',
      summary:
        'Dört mezhep imamı, taraflar akit meclisinden ayrılmadan peşin veya vadeli tek bir kesin fiyat üzerinde anlaştıkları takdirde vadeli fiyatın peşin fiyattan yüksek olmasının caiz olduğunda birleşti.',
      legalShift: 'Satım bedelinde vadenin fiyat unsuruna dahil olması (vade payı) ile borç faizi kesin biçimde ayrıştırıldı.',
      sourceRef: 'Serahsî, el-Mebsût, XIII, 7; İbn Kudâme, el-Muğnî, IV, 169',
      madhhab: 'hanefi',
    }),
    makeMilestone({
      id: 'vs-3',
      era: 'klasik-tedvin',
      yearHijri: 595,
      yearMiladi: 1198,
      hijriLabel: 'ö. H. 595',
      dateLabel: 'M. 1198',
      shortLabel: 'İbn Rüşd & Garar Tahlili',
      title: 'Belirsizlik (Cehâlet) Yasağının Vadeli Satışta Sınırlandırılması',
      actor: 'İbn Rüşd el-Hafîd & Klasik Şârihler',
      historicalContext:
        'Hicrî VI. asırda Endülüs ve Doğu İslam dünyasında mukayeseli hilâfiyyat literatürü, iki fiyatlı tekliflerin hangi noktada belirsizlik (garar) doğurduğunu netleştirdi.',
      summary:
        'İbn Rüşd, "peşin şu kadar, vadeli bu kadar" şeklinde iki seçenek sunulup biri seçilmeden ayrılmanın belirsizlik sebebiyle yasaklandığını, ancak mecliste vadeli fiyat kesinleştirilirse akdin sahih olduğunu izah etti.',
      legalShift: 'Teklif aşamasındaki çift fiyat ile akit aşamasındaki kesin tek fiyat ayrımı doktrine yerleşti.',
      sourceRef: 'İbn Rüşd, Bidâyetü’l-Müctehid, II, 154',
      madhhab: 'maliki',
    }),
    makeMilestone({
      id: 'vs-4',
      era: 'osmanli-mecelle',
      yearHijri: 1286,
      yearMiladi: 1869,
      hijriLabel: 'H. 1286',
      dateLabel: 'M. 1869',
      shortLabel: 'Mecelle md. 245–246',
      title: 'Mecelle’de Taksitli ve Vadeli Satışın Pozitif Düzenlemesi',
      actor: 'Mecelle Cemiyeti',
      historicalContext:
        'Hicrî XIII. asırda Osmanlı iç ticaretinde taksitli (müneccem) satışların artmasıyla vade başlangıcı, kesin fiyat ve temerrüt kuralları kanun maddelerine geçirildi.',
      summary:
        'Mecelle md. 245–246, vadenin ve taksitlerin malûm olması şartıyla vadeli ve taksitli satımın sahih olduğunu hükme bağladı; vade sonunda ödenmeyen borca sonradan faiz eklenmesine izin vermedi.',
      legalShift: 'Sabit vadeli satışın geçerliliği ve vade sonrası faiz yasağı kanun metniyle tescil edildi.',
      sourceRef: 'Mecelle-i Ahkâm-ı Adliyye, md. 245–246',
      relatedKaideId: 'kaide-3',
    }),
    makeMilestone({
      id: 'vs-5',
      era: 'cagdas',
      yearHijri: 1410,
      yearMiladi: 1990,
      hijriLabel: 'H. 1410–1448',
      dateLabel: 'M. 1990–2026',
      shortLabel: 'IIFA Karar No: 51 (Taksitli Satış)',
      title: 'Çağdaş Taksitli Ticaret ve Katılım Bankacılığı Murâbahası',
      actor: 'İslam Fıkıh Akademisi (Cidde)',
      historicalContext:
        'Hicrî XV. asırda tüketici finansmanı ve katılım bankalarının murâbaha uygulamaları yaygınlaşırken, vadeli satış ile faizli kredi arasındaki hukukî sınırlar uluslararası kararlarla sabitlendi.',
      summary:
        'İslam Fıkıh Akademisi 1410/1990 tarihli 51 sayılı kararında, vade karşılığında peşin fiyattan yüksek sabit taksitli satışın caiz olduğunu, ancak gecikme hâlinde borcun faizle artırılamayacağını karara bağladı.',
      legalShift: 'Vadeli satış (bey’ bi’t-taksît) ve murâbaha, çağdaş faizsiz finansmanın ana omurgası oldu.',
      sourceRef: 'IIFA Karar No: 51 (2/6), 1990',
    }),
  ],
  'dijital-varliklar-ve-mal-kavrami': [
    makeMilestone({
      id: 'dv-1',
      era: 'asri-saadet',
      yearHijri: 10,
      yearMiladi: 631,
      hijriLabel: 'H. 10',
      dateLabel: 'M. 631',
      shortLabel: 'Emvâl & Hakların Korunması',
      title: 'Kur’an’da Malın ve Karşılıklı Rızaya Dayalı Ticaretin Çerçevesi',
      actor: 'Nisâ 4/29 & Nebevî Pazar Hukuku',
      historicalContext:
        'Medine pazarının kurulmasıyla hile, garar ve haksız kazanç yasaklandı; ticari mübadelenin meşruiyet zemini karşılıklı rıza ve gerçek fayda üzerine kuruldu.',
      summary:
        'Nisâ 4/29 ayeti karşılıklı rızaya dayalı meşru ticareti esas alıp bâtıl yolla mal yemeyi yasakladı; şer’î "mâl" kavramının sınırları sonraki asırlarda örf ve fayda ölçütleriyle açımlandı.',
      legalShift: 'Mal edinmede rıza, meşruiyet ve garardan arınmışlık temel anayasal ilkeler oldu.',
      sourceRef: 'Nisâ 4/29; Müslim, Büyû’, 4',
    }),
    makeMilestone({
      id: 'dv-2',
      era: 'tesekkul',
      yearHijri: 179,
      yearMiladi: 795,
      hijriLabel: 'H. 150–204',
      dateLabel: 'M. 767–820',
      shortLabel: 'Ayn vs. Menfaat Ayrımı',
      title: 'Hanefî Maddî Mal Tanımı ile Cumhurun Menfaat Yaklaşımı',
      actor: 'Ebû Hanîfe, İmâm Mâlik & İmâm Şâfiî',
      historicalContext:
        'Hicrî II–III. asırda kira (icâre), hizmet ve geçiş hakları gibi soyut iktisadî değerlerin tazmin ve miras hukukundaki yeri, mal teorisinin iki ana okulunu ortaya çıkardı.',
      summary:
        'Erken Hanefî fıkhı malı "fizikî varlığı olup depolanabilen şey" (ayn) şeklinde tanımlarken; Mâlikî, Şâfiî ve Hanbelî ekolleri iktisadî değer taşıyan menfaat ve hakları da doğrudan mal kapsamına aldı.',
      legalShift: 'Gayrimaddi hakların mülkiyete konu olup olamayacağının teorik temeli atıldı.',
      sourceRef: 'Şâfiî, el-Ümm, III, 4; Serahsî, el-Mebsût, XI, 78',
    }),
    makeMilestone({
      id: 'dv-3',
      era: 'klasik-tedvin',
      yearHijri: 790,
      yearMiladi: 1388,
      hijriLabel: 'H. 782–790',
      dateLabel: 'M. 1380–1388',
      shortLabel: 'Örfî Mütekavvimiyet',
      title: 'Klasik Şerhlerde Örfün Mal Değerini Tayin Etmesi',
      actor: 'Şâtıbî (ö. H. 790) & İbn Nüceym (ö. H. 970)',
      historicalContext:
        'Hicrî VIII–X. asırda ticari senetlerin (süftece), vakıf gediklerinin ve kullanım haklarının tedavülü, mal olma niteliğinin (temevvül) toplumsal örfle oluştuğu fikrini güçlendirdi.',
      summary:
        'Klasik fakihler bir şeyin mal sayılmasında (temevvül) toplumun ona iktisadî kıymet atfetmesini ve meşru fayda sunmasını belirleyici ölçüt olarak geliştirdi.',
      legalShift: 'Fizikî madde ötesinde toplumsal örfün iktisadî değer yaratma gücü tanındı.',
      sourceRef: 'İbn Nüceym, el-Eşbâh ve’n-Nezâir, s. 93',
    }),
    makeMilestone({
      id: 'dv-4',
      era: 'osmanli-mecelle',
      yearHijri: 1286,
      yearMiladi: 1869,
      hijriLabel: 'H. 1286',
      dateLabel: 'M. 1869',
      shortLabel: 'Mecelle md. 126 & Telif Hakkı',
      title: 'Mecelle’nin Mal Tanımı ve Geç Osmanlı Fikrî Mülkiyet Tartışmaları',
      actor: 'Mecelle Cemiyeti & Son Dönem Osmanlı Fakihleri',
      historicalContext:
        'Matbaa, telif hakkı nizamnâmeleri ve ticari marka kavramlarının Hicrî XIII. asırda Osmanlı hukukuna girmesiyle soyut hakların malî kıymeti yeniden değerlendirildi.',
      summary:
        'Mecelle md. 126 malı insan tabiatının meylettiği ve ihtiyaç zamanı için saklanabilen şey olarak tanımladı; matbaa ve telif hukukunun yaygınlaşmasıyla gayrimaddi hakların mal niteliği yeniden yorumlandı.',
      legalShift: 'Telif, patent ve ticari itibar (hava parası/hulu) hakları mütekavvim mal tartışmasına girdi.',
      sourceRef: 'Mecelle, md. 126; Ali Haydar, Dürerü’l-Hükkâm, I, 115',
      relatedKaideId: 'kaide-36',
    }),
    makeMilestone({
      id: 'dv-5',
      era: 'cagdas',
      yearHijri: 1409,
      yearMiladi: 1988,
      hijriLabel: 'H. 1409',
      dateLabel: 'M. 1988',
      shortLabel: 'IIFA Gayrimaddi Haklar Kararı',
      title: 'Telif, Marka ve Yazılım Haklarının Şer’î Mal Kabul Edilmesi',
      actor: 'İslam Fıkıh Akademisi (Kuveyt, 5. Dönem)',
      historicalContext:
        'Hicrî XV. asrın başında bilgi ekonomisi ve bilgisayar yazılımlarının yükselmesi üzerine gayrimaddi hakların şer’î mülkiyet statüsü uluslararası düzeyde karara bağlandı.',
      summary:
        'İslam Fıkıh Akademisi, ticari isim, marka, telif ve fikrî hakların çağdaş örfte korunmaya değer malî kıymet taşıdığına ve alım-satıma konu olabileceğine hükmetti.',
      legalShift: 'Cumhurun menfaat-mal teorisi küresel çağdaş fıkıhta ortak standart hâline geldi.',
      sourceRef: 'IIFA Karar No: 43 (5/5), 1988',
    }),
    makeMilestone({
      id: 'dv-6',
      era: 'cagdas',
      yearHijri: 1445,
      yearMiladi: 2024,
      hijriLabel: 'H. 1439–1448',
      dateLabel: 'M. 2017–2026',
      shortLabel: 'Kripto & Blokzincir Değerlendirmesi',
      title: 'Kripto Varlıklar, Tokenlar ve Dijital Mülkiyet Analizleri',
      actor: 'Diyanet, AAOIFI & Çağdaş İslam İktisadı Kurulları',
      historicalContext:
        'Blokzincir, merkeziyetsiz kripto varlıklar ve dijital tokenların yaygınlaşması, klasik semeniyet (para olma) ve mütekavvim mal ölçütlerinin yeni nesil varlıklara tatbikini gerektirdi.',
      summary:
        'Blokzincir varlıklarının "mâl" mı yoksa "para (semen)" mı olduğu, aşırı oynaklık (garar) ve kamu denetimi eksikliği ekseninde incelenmeye başlandı; fayda üreten dijital ürünler ile spekülatif tokenlar ayrıştırıldı.',
      legalShift: 'Yazılım ve dijital hizmetler mal sayılırken, kripto paralarda temevvül ve garar denetimi öne çıktı.',
      sourceRef: 'Diyanet İşleri Yüksek Kurulu (2017) & Güncel Akademik Tebliğler',
    }),
  ],
  'zaruret-ve-tibbi-mudahale': [
    makeMilestone({
      id: 'zt-1',
      era: 'asri-saadet',
      yearHijri: 2,
      yearMiladi: 624,
      hijriLabel: 'H. 2–8',
      dateLabel: 'M. 624–629',
      shortLabel: 'Bakara 2/173 Zaruret Ruhsatı',
      title: 'Hayatî Tehlike Hâlinde Haramların Mubah Kılınması',
      actor: 'Kur’an ve Sünnet Zemini',
      historicalContext:
        'Vahiy döneminde canın korunması (hıfzü’n-nefs) en üst öncelik kabul edilerek, zorunlu hâllerde yasakların sınırını aşmadan istisna uygulanabileceği hükme bağlandı.',
      summary:
        'Bakara 2/173 ayeti başkasının hakkına saldırmamak ve ölçüyü aşmamak şartıyla darda kalanın haramdan yararlanabileceğini bildirdi; Resûlullah’ın (s.a.v.) "Tedavi olunuz" emri tıp hukukuna yön verdi.',
      legalShift: 'Canın korunması ilkesi ile haram-helâl sınırları arasında ölçülü ruhsat dengesi kuruldu.',
      sourceRef: 'Bakara 2/173; Ebû Dâvûd, Tıb, 1',
    }),
    makeMilestone({
      id: 'zt-2',
      era: 'tesekkul',
      yearHijri: 179,
      yearMiladi: 795,
      hijriLabel: 'H. 150–241',
      dateLabel: 'M. 767–855',
      shortLabel: 'Haramla Tedavi Tartışması',
      title: 'Dört Mezhepte İlaç ve Tıbbî Zaruretin Sınırları',
      actor: 'Ebû Hanîfe, Mâlik, Şâfiî & Ahmed b. Hanbel',
      historicalContext:
        'Hicrî II–III. asırda Abbâsî tıp tercümeleri ve bîmâristanların gelişmesiyle, alkol veya necis madde içeren terkiplerle tedavinin fıkhî hükmü tartışıldı.',
      summary:
        'Mezhepler açık sarhoş ediciyle tedaviyi kural olarak yasaklarken, Şâfiî ve sonraki Hanefî fakihleri helâl alternatifi bulunmayan ve uzman hekimce kesin şifa/hayat kurtarma öngörülen hâllerde zaruret istisnasını tanımladı.',
      legalShift: 'Alternatifsizlik ve uzman hekim tespiti tıbbî zaruretin iki temel hukukî şartı hâline geldi.',
      sourceRef: 'Nevevî, el-Mecmû’, IX, 50; Kâsânî, Bedâyi’, V, 113',
    }),
    makeMilestone({
      id: 'zt-3',
      era: 'klasik-tedvin',
      yearHijri: 660,
      yearMiladi: 1262,
      hijriLabel: 'ö. H. 660',
      dateLabel: 'M. 1262',
      shortLabel: 'İzz b. Abdüsselâm Maslahat Ölçeği',
      title: 'Menfaat–Mefsedet Tercihinin Tıp ve Zaruret Hukukuna Uygulanması',
      actor: 'İzzüddîn b. Abdüsselâm (ö. H. 660)',
      historicalContext:
        'Hicrî VII. asırda Eyyûbî–Memlük döneminin büyük hastanelerinde cerrahi müdahaleler artarken, zararların derecelendirilmesi (ehven-i şerreyn) teorik temele oturtuldu.',
      summary:
        'İzz b. Abdüsselâm Kavâidü’l-Ahkâm’da hayatı kurtarmaya yönelik tıbbî müdahalelerde iki zarardan hafif olanın tercih edilmesini ve zaruretin kendi miktarıyla sınırlandırılmasını sistemleştirdi.',
      legalShift: 'Tıbbî müdahalelerde fayda-zarar muvazenesi bağımsız bir fıkhî değerlendirme modeline kavuştu.',
      sourceRef: 'İzz b. Abdüsselâm, Kavâidü’l-Ahkâm, I, 80–95',
    }),
    makeMilestone({
      id: 'zt-4',
      era: 'osmanli-mecelle',
      yearHijri: 1286,
      yearMiladi: 1869,
      hijriLabel: 'H. 970–1286',
      dateLabel: 'M. 1563–1869',
      shortLabel: 'Mecelle md. 21–22 (Zaruret)',
      title: 'Zaruret Kaidelerinin İbn Nüceym ve Mecelle’de Kanunlaşması',
      actor: 'İbn Nüceym (ö. H. 970) & Mecelle Cemiyeti',
      historicalContext:
        'Osmanlı hukuk geleneğinde kavâid literatürü zirveye ulaştı ve zaruret-ölçülülük dengesi herkesin başvurabileceği özlü kanun maddeleri hâline getirildi.',
      summary:
        '"Zaruretler memnû olan şeyleri mubah kılar" (md. 21) ve "Zaruretler kendi miktarlarınca takdir olunur" (md. 22) ilkeleri hem klasik şerhlerde hem Mecelle’nin mukaddimesinde kodifiye edildi.',
      legalShift: 'Zaruret ruhsatının sınırsız bir serbestiye dönüşmesini önleyen orantılılık kuralı kanunlaştı.',
      sourceRef: 'İbn Nüceym, el-Eşbâh, s. 85; Mecelle, md. 21, 22, 32',
      relatedKaideId: 'kaide-21',
    }),
    makeMilestone({
      id: 'zt-5',
      era: 'cagdas',
      yearHijri: 1408,
      yearMiladi: 1988,
      hijriLabel: 'H. 1408–1448',
      dateLabel: 'M. 1988–2026',
      shortLabel: 'Organ Nakli, Aşı & Biyoetik Kararları',
      title: 'Çağdaş Biyoetikte Organ Nakli, İlaç Katkıları ve İstihâle',
      actor: 'İslam Fıkıh Akademisi (Cidde) & İslam Tıp Bilimleri Örgütü (IOMS)',
      historicalContext:
        'Hicrî XV. asırda organ transplantasyonu, biyoteknolojik aşılar ve genetik tedavilerin yaygınlaşması, fakihler ile tıp uzmanlarının ortak biyoetik konseylerinde buluşmasını sağladı.',
      summary:
        'Cidde İslam Fıkıh Akademisi (Karar No: 26/1/4) rıza ve ticari olmama şartıyla organ nakline cevaz verdi; kimyasal dönüşüm (istihâle) ve zaruret ilkeleri modern ilaç ve aşılara uygulandı.',
      legalShift: 'Disiplinlerarası tıp-fıkıh kurulları çağdaş biyoetik içtihadının kurumsal standardı oldu.',
      sourceRef: 'IIFA Karar No: 26 (1/4), 1988; IOMS Tıbbî Fıkıh Sempozyumları',
    }),
  ],
  'uc-talakin-tek-lafizla-verilmesi': [
    makeMilestone({
      id: 'ut-1',
      era: 'asri-saadet',
      yearHijri: 11,
      yearMiladi: 632,
      hijriLabel: 'H. 11–15',
      dateLabel: 'M. 632–636',
      shortLabel: 'Nebevî Dönem & Tek Talâk',
      title: 'Asr-ı Saâdet ve Hz. Ebû Bekir Döneminde Tek Boşama Tatbikatı',
      actor: 'Hz. Peygamber (s.a.v.) & Hz. Ebû Bekir',
      historicalContext:
        'Hicrî I. asrın ilk on beş yılında Medine toplumunda aile birliğini koruyan sünnî boşama (zamana yayılmış ric’î talâk) esastı.',
      summary:
        'İbn Abbas’ın Müslim’deki rivayetine göre Resûlullah (s.a.v.), Hz. Ebû Bekir ve Hz. Ömer’in ilk iki yılında tek lafızla söylenen üç talâk bir talâk olarak uygulanıyordu.',
      legalShift: 'Boşamanın zamana yayılarak (sünnî talâk) eşlere dönüş imkânı bırakılması asıldı.',
      sourceRef: 'Müslim, Talâk, 15–17',
    }),
    makeMilestone({
      id: 'ut-2',
      era: 'asri-saadet',
      yearHijri: 16,
      yearMiladi: 637,
      hijriLabel: 'H. 16',
      dateLabel: 'M. 637',
      shortLabel: 'Hz. Ömer’in Caydırıcı Hükmü',
      title: 'Hz. Ömer’in Üç Talâkı Üç Olarak Geçerli Sayması',
      actor: 'Hz. Ömer b. Hattâb (r.a.)',
      historicalContext:
        'Fetihlerle birlikte nüfusun artması ve aile hukukunda aceleci boşama sözlerinin yaygınlaşması üzerine halife Hz. Ömer toplumsal disiplin tedbirine başvurdu.',
      summary:
        'İnsanların boşama konusunda aceleci davranmaya başlaması üzerine Hz. Ömer, caydırıcı bir tedbir olarak tek seferde verilen üç talâkı üç boşama şeklinde infaz etti.',
      legalShift: 'Sahâbe uygulamasında idarî siyaset ile daimî fıkhî hüküm tartışmasının ilk düğümü oluştu.',
      sourceRef: 'Müslim, Talâk, 15; Muvatta’, Talâk, 1',
    }),
    makeMilestone({
      id: 'ut-3',
      era: 'tesekkul',
      yearHijri: 190,
      yearMiladi: 806,
      hijriLabel: 'H. 150–241',
      dateLabel: 'M. 767–855',
      shortLabel: 'Dört Mezhep Cumhur İttifakı',
      title: 'Dört Sünnî Mezhebin Üç Talâkın Vukuunda Birleşmesi',
      actor: 'Ebû Hanîfe, Mâlik, Şâfiî & Ahmed b. Hanbel',
      historicalContext:
        'Hicrî II–III. asırda kadılık mahkemelerinde yerleşen kaza birliği ve sahâbenin Hz. Ömer uygulamasına sükût etmesi, dört mezhep arasında nadir bir ittifak doğurdu.',
      summary:
        'Dört mezhep imamı, Hz. Ömer’in uygulamasına sahâbenin sükût etmesini icmâ ve yerleşik kaza hükmü kabul ederek bir mecliste üç talâkın üç boşama doğurduğunda ittifak etti.',
      legalShift: 'Beynûnet-i kübrâ (kesin ayrılık) hükmü klasik fıkhın hâkim doktrini hâline geldi.',
      sourceRef: 'Kâsânî, Bedâyi’, III, 97; İbn Kudâme, el-Muğnî, VII, 368',
    }),
    makeMilestone({
      id: 'ut-4',
      era: 'klasik-tedvin',
      yearHijri: 720,
      yearMiladi: 1320,
      hijriLabel: 'H. 720',
      dateLabel: 'M. 1320',
      shortLabel: 'İbn Teymiyye & İbn Kayyim',
      title: 'Tek Lafızla Üç Talâkın Bir Ric’î Talâk Sayılması İçtihadı',
      actor: 'İbn Teymiyye (ö. H. 728) & İbn Kayyim (ö. H. 751)',
      historicalContext:
        'Memlük dönemi Şam’ında fevrî boşamaların ardından başvurulan hülle evliliklerinin toplumsal bir krize dönüşmesi, bu meselede köklü bir yeniden değerlendirmeyi tetikledi.',
      summary:
        'İbn Teymiyye, Hz. Ömer’in kararının dönemsel bir ta’zîr tedbiri olduğunu, ailelerin hülle musibetinden kurtarılması için asıl nebevî tatbikata (tek talâk) dönülmesi gerektiğini savundu.',
      legalShift: 'Dört mezhep ittifakına karşı aile bütünlüğünü koruyan güçlü bir karşı içtihat kaleme alındı.',
      sourceRef: 'İbn Teymiyye, Mecmûu’l-Fetâvâ, XXXIII, 8–26',
    }),
    makeMilestone({
      id: 'ut-5',
      era: 'osmanli-mecelle',
      yearHijri: 1347,
      yearMiladi: 1929,
      hijriLabel: 'H. 1347',
      dateLabel: 'M. 1929',
      shortLabel: 'Mısır Aile Kanunu Reformu',
      title: 'İbn Teymiyye Görüşünün Modern Kanunlaştırmaya Girişi',
      actor: '1929 Tarihli 25 Sayılı Mısır Kanunu',
      historicalContext:
        'Hicrî XIV. asrın ortasında İslam dünyasında modern aile kanunları hazırlanırken, klasik miras içinden aile bütünlüğünü en iyi koruyan görüşlerin seçilmesi (tahayyür) yöntemi benimsendi.',
      summary:
        '1347/1929’da Mısır Ahvâl-i Şahsiyye Kanunu’nun 3. maddesi, sayıya bağlanan veya tekrarlanan tek meclis talâkının yalnızca bir talâk doğuracağını yasalaştırdı; ardından Suriye, Ürdün ve Fas benzer maddeler kabul etti.',
      legalShift: 'Münferid bir klasik içtihat, İslam dünyası aile kanunlarının çoğunluk normuna dönüştü.',
      sourceRef: 'Mısır 1929/25 Sayılı Kanun, md. 3',
    }),
    makeMilestone({
      id: 'ut-6',
      era: 'cagdas',
      yearHijri: 1436,
      yearMiladi: 2015,
      hijriLabel: 'H. 1421–1448',
      dateLabel: 'M. 2000–2026',
      shortLabel: 'Çağdaş Fetva Kurulları',
      title: 'Fevrî Boşamalarda Tek Ric’î Talâk ve Resmî Tescil Vurgusu',
      actor: 'Diyanet İşleri Yüksek Kurulu & Çağdaş Kurullar',
      historicalContext:
        'Hicrî XV. asırda iletişim kanallarının hızlanması (telefon, mesajla boşama) ve aile danışmanlığının gelişmesi, fevrî boşamalarda koruyucu fıkıh yaklaşımını güçlendirdi.',
      summary:
        'Günümüz fetva kurulları aile bütünlüğünü muhafaza etmek amacıyla öfke anında veya peş peşe tek mecliste telaffuz edilen üç talâkı tek ric’î boşama olarak değerlendirme eğilimini güçlendirdi.',
      legalShift: 'Makâsıd-ı şerîa (neslin ve ailenin korunması) eksenli tercih yaygınlaştı.',
      sourceRef: 'Diyanet İşleri Yüksek Kurulu Güncel Aile Fetvaları',
    }),
  ],
};

interface AuthorDateInfo {
  pattern: RegExp;
  author: string;
  yearHijri: number;
  yearMiladi: number;
  hijriLabel: string;
  era: TimelineEraId;
  contextNote: string;
}

const CLASSICAL_AUTHOR_CHRONOLOGY: AuthorDateInfo[] = [
  {
    pattern: /Mâlik|Muvatta’|Müdevvene|Sahnûn/i,
    author: 'İmâm Mâlik / Sahnûn (Mâlikî Tedvîn)',
    yearHijri: 240,
    yearMiladi: 854,
    hijriLabel: 'H. 179–240',
    era: 'tesekkul',
    contextNote: 'Kayrevan ve Medine halkalarında Mâlikî fıkhının el-Müdevvene ile sistemleştiği dönem.',
  },
  {
    pattern: /Şâfiî|el-Ümm/i,
    author: 'İmâm Şâfiî (Şâfiî Tedvîn)',
    yearHijri: 204,
    yearMiladi: 820,
    hijriLabel: 'ö. H. 204',
    era: 'tesekkul',
    contextNote: 'Bağdat’tan Kahire’ye uzanan usûl-i fıkıh ve el-Ümm tedvîninin tamamlandığı dönem.',
  },
  {
    pattern: /Şeybânî|el-Asl|Ebû Yûsuf/i,
    author: 'Ebû Yûsuf & İmâm Muhammed',
    yearHijri: 189,
    yearMiladi: 805,
    hijriLabel: 'ö. H. 189',
    era: 'tesekkul',
    contextNote: 'Abbâsî yargı teşkilatı içinde Zâhirü’r-Rivâye metinlerinin yazıya geçirildiği dönem.',
  },
  {
    pattern: /Serahsî|Mebsût/i,
    author: 'Şemsüleimme es-Serahsî',
    yearHijri: 483,
    yearMiladi: 1090,
    hijriLabel: 'ö. H. 483',
    era: 'klasik-tedvin',
    contextNote: 'Hicrî V. asırda Mâverâünnehir’de Karahanlı dönemi Hanefî şerh ve delillendirme zirvesi.',
  },
  {
    pattern: /Gazzâlî|Mustasfâ|Vasît/i,
    author: 'İmâm Gazzâlî',
    yearHijri: 505,
    yearMiladi: 1111,
    hijriLabel: 'ö. H. 505',
    era: 'klasik-tedvin',
    contextNote: 'Selçuklu Nizâmiye medreselerinde usûl, makâsıd ve Şâfiî fürû sistematiğinin olgunlaştığı dönem.',
  },
  {
    pattern: /Kâsânî|Bedâyi/i,
    author: 'Alâüddîn el-Kâsânî',
    yearHijri: 587,
    yearMiladi: 1191,
    hijriLabel: 'ö. H. 587',
    era: 'klasik-tedvin',
    contextNote: 'Hicrî VI. asırda Halep ve Anadolu’da Hanefî hukukunun sistematik tasnif dönemi.',
  },
  {
    pattern: /Merğînânî|Hidâye/i,
    author: 'Burhâneddîn el-Merğînânî',
    yearHijri: 593,
    yearMiladi: 1197,
    hijriLabel: 'ö. H. 593',
    era: 'klasik-tedvin',
    contextNote: 'Semerkand medrese geleneğinde el-Hidâye etrafında mukayeseli ders metinlerinin yerleştiği dönem.',
  },
  {
    pattern: /İbn Rüşd|Bidâyet/i,
    author: 'İbn Rüşd el-Hafîd',
    yearHijri: 595,
    yearMiladi: 1198,
    hijriLabel: 'ö. H. 595',
    era: 'klasik-tedvin',
    contextNote: 'Muvahhidler dönemi Endülüs’te mezhepler arası ihtilaf sebeplerinin tahlil edildiği dönem.',
  },
  {
    pattern: /İbn Kudâme|Muğnî/i,
    author: 'Muvaffakuddîn İbn Kudâme',
    yearHijri: 620,
    yearMiladi: 1223,
    hijriLabel: 'ö. H. 620',
    era: 'klasik-tedvin',
    contextNote: 'Hicrî VII. asırda Eyyûbî Şam’ında dört mezhebi delilleriyle kıyaslayan el-Muğnî dönemi.',
  },
  {
    pattern: /Nevevî|Mecmû’|Minhâc/i,
    author: 'İmâm en-Nevevî',
    yearHijri: 676,
    yearMiladi: 1277,
    hijriLabel: 'ö. H. 676',
    era: 'klasik-tedvin',
    contextNote: 'Şam Dârülhadis medreselerinde Şâfiî mezhebinin tenkîh ve tercih eserlerinin yazıldığı dönem.',
  },
  {
    pattern: /Karâfî|Furûk/i,
    author: 'Şihâbüddîn el-Karâfî',
    yearHijri: 684,
    yearMiladi: 1285,
    hijriLabel: 'ö. H. 684',
    era: 'klasik-tedvin',
    contextNote: 'Memlük Kahiresi’nde kavâid ve furûk (hukukî ayrımlar) ilminin zirveye ulaştığı dönem.',
  },
  {
    pattern: /İbn Teymiyye|Fetâvâ/i,
    author: 'Takıyyüddîn İbn Teymiyye',
    yearHijri: 728,
    yearMiladi: 1328,
    hijriLabel: 'ö. H. 728',
    era: 'klasik-tedvin',
    contextNote: 'Hicrî VIII. asırda Şam ve Mısır’da nass-makâsıd eksenli bağımsız tercihlerin tartışıldığı dönem.',
  },
  {
    pattern: /Şâtıbî|Muvâfakât/i,
    author: 'Ebû İshâk eş-Şâtıbî',
    yearHijri: 790,
    yearMiladi: 1388,
    hijriLabel: 'ö. H. 790',
    era: 'klasik-tedvin',
    contextNote: 'Gırnata’da makâsıdü’ş-şerîa ilminin müstakil usûl kuramına dönüştüğü dönem.',
  },
  {
    pattern: /İbnü’l-Hümâm|Fethu’l-Kadîr/i,
    author: 'Kemâlüddîn İbnü’l-Hümâm',
    yearHijri: 861,
    yearMiladi: 1457,
    hijriLabel: 'ö. H. 861',
    era: 'klasik-tedvin',
    contextNote: 'Hicrî IX. asırda Kahire’de hadis tahrîci ve delil tenkidiyle el-Hidâye’nin şerh edildiği dönem.',
  },
  {
    pattern: /İbn Nüceym|Bahrü’r-Râik|Eşbâh/i,
    author: 'Zeynüddîn İbn Nüceym',
    yearHijri: 970,
    yearMiladi: 1563,
    hijriLabel: 'ö. H. 970',
    era: 'osmanli-mecelle',
    contextNote: 'Osmanlı Mısır’ında kavâid-i fıkhiyyenin küllî kurallar hâlinde sistemleştirildiği dönem.',
  },
  {
    pattern: /Hatîb eş-Şirbînî|Muğni’l-Muhtâc/i,
    author: 'Hatîb eş-Şirbînî',
    yearHijri: 977,
    yearMiladi: 1570,
    hijriLabel: 'ö. H. 977',
    era: 'osmanli-mecelle',
    contextNote: 'Hicrî X. asırda Ezher merkezli Şâfiî müftâ bih şerhlerinin istikrar kazandığı dönem.',
  },
  {
    pattern: /Buhûtî|Keşşâfü’l-Kınâ/i,
    author: 'Mansûr el-Buhûtî',
    yearHijri: 1051,
    yearMiladi: 1641,
    hijriLabel: 'ö. H. 1051',
    era: 'osmanli-mecelle',
    contextNote: 'Hicrî XI. asırda Kahire’de müteahhirîn Hanbelî fıkhının standart şerhlerinin tamamlandığı dönem.',
  },
  {
    pattern: /Desûkî|Hâşiye/i,
    author: 'Muhammed ed-Desûkî',
    yearHijri: 1230,
    yearMiladi: 1815,
    hijriLabel: 'ö. H. 1230',
    era: 'osmanli-mecelle',
    contextNote: 'Hicrî XIII. asrın başında Mâlikî hâşiye geleneğinin fetva pratiğini sabitlediği dönem.',
  },
  {
    pattern: /İbn Âbidîn|Reddü’l-Muhtâr/i,
    author: 'İbn Âbidîn',
    yearHijri: 1252,
    yearMiladi: 1836,
    hijriLabel: 'ö. H. 1252',
    era: 'osmanli-mecelle',
    contextNote: 'Hicrî XIII. asırda Şam’da Hanefî fetva birikiminin Reddü’l-Muhtâr ile nihai tahrîre ulaştığı dönem.',
  },
];

const DOMAIN_HISTORICAL_BACKDROPS: Record<
  FiqhDomain,
  Record<TimelineEraId, string>
> = {
  İbadet: {
    'asri-saadet':
      'Hicrî I. asrın ilk on yılında Medine toplumunda ibadet vakitleri, şartları ve ruhsatları vahiy ile nebevî tatbikat üzerinden doğrudan öğretildi.',
    tesekkul:
      'Hicrî II–III. asırda İslam coğrafyasının farklı iklim ve şehirlerine yayılmasıyla ibadetlerde kolaylaştırma ve ihtiyat ölçüleri ekolleşti.',
    'klasik-tedvin':
      'Hicrî V–VIII. asırda büyük medrese halkalarında ibadet fıkhının illetleri, istisnaları ve mezhepler arası delil dengesi şerh literatürüyle sistemleşti.',
    'osmanli-mecelle':
      'Hicrî X–XIV. asırda Osmanlı fetvahâne pratiği ve müteahhirîn hâşiyeleri ibadet hükümlerinde fetvaya esas (müftâ bih) uygulamaları sabitledi.',
    cagdas:
      'Hicrî XV. asırda küresel ulaşım, modern çalışma hayatı ve tıp teknolojisi karşısında ibadet kolaylıkları kolektif fıkıh kurullarınca değerlendirilmektedir.',
  },
  Muamelat: {
    'asri-saadet':
      'Hicrî I. asırda Medine pazarında ribâ, garar ve haksız kazanç yasaklanarak karşılıklı rıza ve sözleşmeye vefa ilkeleri tesis edildi.',
    tesekkul:
      'Hicrî II–III. asırda Kûfe, Basra, Medine ve Kahire ticaret ağlarının büyümesiyle satım, kira, şirket ve teminat sözleşmeleri sistemli hukuk kalıplarına kavuştu.',
    'klasik-tedvin':
      'Hicrî V–VIII. asırda bölgeler arası kervan ve deniz ticareti, klasik fakihleri örf, hâcet ve sedd-i zerâi’ dengesinde yeni akit çözümleri geliştirmeye yöneltti.',
    'osmanli-mecelle':
      'Hicrî XIII. asırda (H. 1286–1293) Osmanlı Mecelle-i Ahkâm-ı Adliyye ile İslam borçlar ve muamelat hukuku ilk kez modern kanun maddeleri hâlinde tedvin edildi.',
    cagdas:
      'Hicrî XV. asırda katılım bankacılığı, e-ticaret ve uluslararası sözleşme standartları çerçevesinde klasik muamelat ilkeleri yeniden tatbik edilmektedir.',
  },
  'Aile Hukuku': {
    'asri-saadet':
      'Hicrî I. asırda Câhiliye aile pratikleri ıslah edilerek nikâh, mehir, nafaka ve boşama süreçleri adalet ve rıza güvencesine bağlandı.',
    tesekkul:
      'Hicrî II–III. asırda şehir toplumlarının aile meseleleri etrafında velâyet, kefâet, iddet ve nafaka hükümleri dört mezhebin usûlüne göre ayrıştı.',
    'klasik-tedvin':
      'Hicrî V–VIII. asırda kadılık mahkemelerinin artan aile davaları, mezhep içi tercihlerin ve aile bütünlüğünü gözeten koruyucu yorumların yazılmasına yol açtı.',
    'osmanli-mecelle':
      'Hicrî XIV. asırda Osmanlı Hukûk-ı Âile Kararnâmesi (H. 1336) ve şer’iyye sicili uygulamalarıyla aile hukuku ilk kez resmî tescil ve kanunlaştırma sürecine girdi.',
    cagdas:
      'Hicrî XV. asırda resmî nikâh tescili, kadın ve çocuk haklarının korunması ile makâsıd odaklı aile danışmanlığı çağdaş fetva kurullarının ana eksenidir.',
  },
  'Miras Hukuku': {
    'asri-saadet':
      'Hicrî I. asırda Nisâ Sûresi 11–12 ve 176. ayetleriyle Câhiliye mirası lağvedilerek kadınlar, çocuklar, anne-baba ve eşler için kesin kesirli Kur’ânî ferâiz payları tesis edildi.',
    tesekkul:
      'Hicrî II–III. asırda sahâbe fakihlerinin (Hz. Ömer, Zeyd b. Sâbit, Hz. Ali, İbn Mes’ûd) Avl, Redd, Ömeriyyeteyn ve dede-kardeşler içtihatları dört mezhebin ferâiz sistematiğine dönüştü.',
    'klasik-tedvin':
      'Hicrî V–VIII. asırda Secâvendî’nin es-Sirâciyye’si ve Rahbî’nin er-Rahbiyye’si ile ilm-i ferâiz müstakil bir hukuk ve hesap disiplini hâlinde tedvin edilip şerh edildi.',
    'osmanli-mecelle':
      'Hicrî X–XIV. asırda Osmanlı kassâmlık (tereke taksimi) mahkemeleri, es-Sirâciyye şerhleri ve Mecelle’nin maraz-ı mevt maddeleriyle miras uygulamaları kurumsal standarda kavuştu.',
    cagdas:
      'Hicrî XV. asırda çağdaş İslam miras kanunları ve uluslararası fıkıh kurulları, vasiyet-i vâcibe, muris muvazaası ve modern gaiplik/tıp verileri ışığında ferâiz adaletini korumaktadır.',
  },
  'Usûl & Metodoloji': {
    'asri-saadet':
      'Hicrî I. asırda vahiy ve sünnet ışığında sahâbe fakihlerinin karşılaştıkları yeni olaylara (nevâzil) istişare ve re’y ile çözüm üretmesi usûlün fiilî temelini attı.',
    tesekkul:
      'Hicrî II–III. asırda ehl-i re’y ve ehl-i hadis tartışmaları olgunlaştı; İmâm Şâfiî’nin er-Risâle’si (ö. H. 204) ile fıkıh usûlü bağımsız bir bilim olarak tedvin edildi.',
    'klasik-tedvin':
      'Hicrî V–VIII. asırda mütekellimîn ve fukahâ usûl yöntemleri sentezlendi; Gazzâlî ve Şâtıbî ile makâsıdü’ş-şerîa kuramı zirveye ulaştı.',
    'osmanli-mecelle':
      'Hicrî X–XIII. asırda İbn Nüceym’in kavâid derlemesi ve Mecelle’nin ilk 99 küllî kaidesiyle usûl prensipleri yargısal ilkelere dönüştürüldü.',
    cagdas:
      'Hicrî XV. asırda klasik usûl delilleri (kıyas, maslahat, istihsan, örf), teknoloji ve küresel hukuk sorunlarına disiplinlerarası kolektif içtihatla uygulanmaktadır.',
  },
  'Güncel Meseleler': {
    'asri-saadet':
      'Hicrî I. asırda doğrudan bugünkü teknik biçimiyle mevcut olmayan bu meselelerin temelini oluşturan küllî nasslar (canın, malın ve adaletin korunması) vaz’ edildi.',
    tesekkul:
      'Hicrî II–III. asırda dört mezhep imamı, çağdaş nevâzil için bugün kıyas aslı (makîsün aleyh) teşkil eden zaruret, mal, mülkiyet ve sorumluluk kategorilerini kurdu.',
    'klasik-tedvin':
      'Hicrî V–VIII. asırda klasik fakihler değişen tıp, finans ve şehir hayatı karşısında maslahat, istihâle ve örf araçlarını işleyerek esnek istinbat geleneğini genişletti.',
    'osmanli-mecelle':
      'Hicrî XIII–XIV. asırda modern kurumlar ve teknik yeniliklerle ilk karşılaşma sürecinde Mecelle küllî kaideleri (md. 2, 17, 21, 36, 39) temel başvuru çerçevesi oldu.',
    cagdas:
      'Hicrî XV. asırda uluslararası fıkıh akademileri ve disiplinlerarası uzman kurulları, güncel teknik veriler ışığında kurumsal içtihat kararları üretmektedir.',
  },
};

function extractFirstSentence(text: string, maxLen = 210): string {
  const cleaned = text.trim();
  const dotIdx = cleaned.indexOf('. ');
  const candidate = dotIdx > 40 && dotIdx < maxLen ? cleaned.slice(0, dotIdx + 1) : cleaned;
  if (candidate.length <= maxLen) return candidate;
  return `${candidate.slice(0, maxLen - 1).trimEnd()}…`;
}

/**
 * Generates an authentic, Hijri-chronologically ordered historical context timeline for any FiqhMesele,
 * using curated timelines where available and extracting exact primary texts, four-school Hijri milestones,
 * cited classical jurists, Mecelle codification (H. 1286–1293), and contemporary council positions (H. XV. asır).
 */
export function getTimelineForMesele(mesele: FiqhMesele): TimelineMilestone[] {
  if (CURATED_TIMELINES[mesele.id]) {
    return CURATED_TIMELINES[mesele.id];
  }

  const backdrops = DOMAIN_HISTORICAL_BACKDROPS[mesele.domain];
  const milestones: TimelineMilestone[] = [];

  // 1. Asr-ı Saâdet — Primary Textual Foundation (H. 1–11)
  const primaryText = mesele.primaryTexts[0];
  const secondaryText = mesele.primaryTexts[1];
  milestones.push(
    makeMilestone({
      id: `${mesele.id}-t1`,
      era: 'asri-saadet',
      yearHijri: 7,
      yearMiladi: 628,
      hijriLabel: 'H. 1–11',
      dateLabel: 'M. 622–632',
      shortLabel: primaryText ? `${primaryText.type} Zemini` : 'Nassî Temel',
      title: primaryText
        ? `Nassî Temel: ${primaryText.reference}`
        : 'Asr-ı Saâdet ve İlk Şer’î Çerçeve',
      actor: 'Kur’an, Sünnet ve Sahâbe Tatbikatı',
      historicalContext: backdrops['asri-saadet'],
      summary: primaryText
        ? `“${primaryText.text}” nassı meselenin ilk teşrîî hareket noktasını oluşturdu.${
            secondaryText
              ? ` Buna ${secondaryText.reference} rivayeti ve sahâbe uygulamaları eşlik etti.`
              : ''
          }`
        : extractFirstSentence(mesele.introProse),
      legalShift:
        'Meselenin kurucu ilke ve sınırları Hicrî I. asırda nass ve sahâbe tatbikatıyla ortaya konuldu.',
      sourceRef: mesele.primaryTexts.map((p) => p.reference).slice(0, 2).join('; '),
    }),
  );

  // 2. Teşekkül — Early Hanefî / Mâlikî Positioning (H. 150–179)
  milestones.push(
    makeMilestone({
      id: `${mesele.id}-t2`,
      era: 'tesekkul',
      yearHijri: 158,
      yearMiladi: 775,
      hijriLabel: 'H. 150–179',
      dateLabel: 'M. 767–795',
      shortLabel: 'Hanefî & Mâlikî Temel',
      title: 'Kûfe ve Medine Ekollerinde İlk Sistematik Formülasyon',
      actor: 'İmâm Ebû Hanîfe (ö. H. 150) & İmâm Mâlik (ö. H. 179)',
      historicalContext: backdrops.tesekkul,
      summary: `Hanefî ekolü “${mesele.opinions.hanefi.rulingSummary}” ilkesini benimserken; Medine merkezli Mâlikî ekolü “${mesele.opinions.maliki.rulingSummary}” çerçevesini geliştirdi.`,
      legalShift: extractFirstSentence(mesele.opinions.hanefi.reasoning, 175),
      sourceRef: mesele.opinions.hanefi.classicalSource,
      madhhab: 'hanefi',
    }),
  );

  // 3. Teşekkül — Şâfiî & Hanbelî Crystallization (H. 204–241)
  milestones.push(
    makeMilestone({
      id: `${mesele.id}-t3`,
      era: 'tesekkul',
      yearHijri: 223,
      yearMiladi: 838,
      hijriLabel: 'H. 204–241',
      dateLabel: 'M. 820–855',
      shortLabel: 'Şâfiî & Hanbelî Ayrışması',
      title: 'Nass-Kıyas Dengesi ve Eser Merkezli İçtihatların Netleşmesi',
      actor: 'İmâm Şâfiî (ö. H. 204) & İmâm Ahmed b. Hanbel (ö. H. 241)',
      historicalContext:
        'Hicrî III. asrın ilk yarısında er-Risâle ile usûl kaideleri yazılı hâle gelirken, hadis külliyatlarının derlenmesi eser merkezli istinbatı güçlendirdi.',
      summary: `Şâfiî mezhebi “${mesele.opinions.safii.rulingSummary}” görüşünü usûlî delaletle temellendirdi; Hanbelî ekolü ise “${mesele.opinions.hanbeli.rulingSummary}” çizgisini sahâbe eserleriyle tahkim etti.`,
      legalShift: extractFirstSentence(mesele.opinions.safii.reasoning, 175),
      sourceRef: mesele.opinions.safii.classicalSource,
      madhhab: 'safii',
    }),
  );

  // 4. Klasik Tedvîn — Match actual cited classical jurist from the mesele's sources
  const combinedSources = [
    mesele.opinions.hanefi.classicalSource,
    mesele.opinions.safii.classicalSource,
    mesele.opinions.maliki.classicalSource,
    mesele.opinions.hanbeli.classicalSource,
    mesele.pullQuote.attribution,
  ].join(' | ');

  const matchedClassic =
    CLASSICAL_AUTHOR_CHRONOLOGY.find(
      (a) => a.era === 'klasik-tedvin' && a.pattern.test(combinedSources),
    ) ?? {
      author: 'Klasik Şerh ve Mebsût Müellifleri (Serahsî, Nevevî, İbn Kudâme)',
      yearHijri: 617,
      yearMiladi: 1220,
      hijriLabel: 'H. VI–VII. Asır',
      era: 'klasik-tedvin' as const,
      contextNote: backdrops['klasik-tedvin'],
    };

  milestones.push(
    makeMilestone({
      id: `${mesele.id}-t4`,
      era: 'klasik-tedvin',
      yearHijri: matchedClassic.yearHijri,
      yearMiladi: matchedClassic.yearMiladi,
      hijriLabel: matchedClassic.hijriLabel,
      dateLabel: `M. ${matchedClassic.yearMiladi}`,
      shortLabel: matchedClassic.author.includes('Klasik Şerh')
        ? 'Klasik Şerh Tedvîni'
        : `${matchedClassic.author.split(' ').slice(-1)[0]} Tedvîni`,
      title: `Klasik Şerh ve Mukayeseli Tahriç Dönemi (${matchedClassic.author})`,
      actor: matchedClassic.author,
      historicalContext: matchedClassic.contextNote,
      summary: `Mezhep içi görüşler şerh ve mebsût geleneğinde delilleriyle mukayese edildi; “${mesele.pullQuote.text}” ilkesi etrafında meselenin istisnaları ve şartları tedvin edildi.`,
      legalShift: extractFirstSentence(mesele.opinions.maliki.reasoning, 175),
      sourceRef: mesele.pullQuote.attribution,
    }),
  );

  // 5. Osmanlı & Mecelle Dönemi — Linked Mecelle articles or later classical consolidation
  const linkedKaideler = MECELLE_KAIDELERI.filter((k) =>
    mesele.relatedKaideIds.includes(k.id),
  );
  const matchedOttoman = CLASSICAL_AUTHOR_CHRONOLOGY.find(
    (a) => a.era === 'osmanli-mecelle' && a.pattern.test(combinedSources),
  );

  if (linkedKaideler.length > 0) {
    const kaideNumbers = linkedKaideler.map((k) => `md. ${k.articleNumber}`).join(', ');
    const leadKaide = linkedKaideler[0];
    milestones.push(
      makeMilestone({
        id: `${mesele.id}-t5`,
        era: 'osmanli-mecelle',
        yearHijri: 1286,
        yearMiladi: 1869,
        hijriLabel: 'H. 1286–1293',
        dateLabel: 'M. 1869–1876',
        shortLabel: `Mecelle (${kaideNumbers})`,
        title: 'Osmanlı Kanunlaştırması ve Mecelle Kaideleriyle Çerçevelenme',
        actor: matchedOttoman
          ? `${matchedOttoman.author} & Mecelle Cemiyeti`
          : 'Ahmed Cevdet Paşa & Mecelle Cemiyeti',
        historicalContext: backdrops['osmanli-mecelle'],
        summary: `Geç klasik hâşiye birikimi Osmanlı kanunlaştırma hareketinde küllî kaidelere dönüştürüldü. Özellikle “${leadKaide.turkishText}” (Mecelle md. ${leadKaide.articleNumber}) kaidesi bu meselenin tatbikinde belirleyici hukuk ölçüsü oldu.`,
        legalShift: leadKaide.modernMeaning,
        sourceRef: `Mecelle-i Ahkâm-ı Adliyye (${kaideNumbers})${
          matchedOttoman ? `; ${matchedOttoman.author}` : ''
        }`,
        relatedKaideId: leadKaide.id,
      }),
    );
  } else {
    milestones.push(
      makeMilestone({
        id: `${mesele.id}-t5`,
        era: 'osmanli-mecelle',
        yearHijri: matchedOttoman ? matchedOttoman.yearHijri : 1252,
        yearMiladi: matchedOttoman ? matchedOttoman.yearMiladi : 1836,
        hijriLabel: matchedOttoman ? matchedOttoman.hijriLabel : 'ö. H. 1252',
        dateLabel: matchedOttoman ? `M. ${matchedOttoman.yearMiladi}` : 'M. 1836',
        shortLabel: matchedOttoman ? matchedOttoman.author : 'Müteahhirîn Tercihi',
        title: 'Müteahhirîn Dönemi ve Müftâ Bih Görüşlerin İstikrarı',
        actor: matchedOttoman ? matchedOttoman.author : 'İbn Âbidîn ve Osmanlı Fetva Geleneği',
        historicalContext: matchedOttoman
          ? matchedOttoman.contextNote
          : backdrops['osmanli-mecelle'],
        summary:
          'Geç klasik dönem fakihleri ve şeyhülislamlık fetva mecmuaları, değişen şehir hayatı ve kamu ihtiyaçlarını dikkate alarak mezhep içindeki müftâ bih (fetvaya esas) görüşleri netleştirdi.',
        legalShift: extractFirstSentence(mesele.opinions.hanbeli.reasoning, 175),
        sourceRef: mesele.opinions.hanbeli.classicalSource,
      }),
    );
  }

  // 6. Çağdaş Dönem — Contemporary Councils & Modern Application (H. 1405–1448)
  milestones.push(
    makeMilestone({
      id: `${mesele.id}-t6`,
      era: 'cagdas',
      yearHijri: 1444,
      yearMiladi: 2022,
      hijriLabel: 'H. 1405–1448',
      dateLabel: 'M. 1985–2026',
      shortLabel: 'Çağdaş Fıkıh Kurulları',
      title: 'Çağdaş Tatbikat ve Kolektif İçtihat Kurulları',
      actor: 'İslam Fıkıh Akademisi & Diyanet İşleri Yüksek Kurulu',
      historicalContext: backdrops.cagdas,
      summary: mesele.contemporaryNote,
      legalShift:
        'Klasik dört mezhep mirası modern kurumsal yapılar, teknik veriler ve makâsıd dengesi ışığında yeniden değerlendirilmektedir.',
      sourceRef: 'Çağdaş Fıkıh Akademileri ve Fetva Kurulları Kararları',
    }),
  );

  return milestones.sort((a, b) => a.yearHijri - b.yearHijri);
}
