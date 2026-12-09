import type { ClassicalWork, SourceCategory } from '../types/fiqh';

export interface SourceCategoryMeta {
  id: SourceCategory;
  slug: string;
  order: string;
  arabicTitle: string;
  shortLabel: string;
  authorityRank: string;
  description: string;
  subDisciplines: string[];
  recommendedOrderNote: string;
}

export const SOURCE_CATEGORIES: SourceCategory[] = [
  'Kur’ân & Ahkâm Tefsiri',
  'Temel Hadis Kaynakları',
  'Fıkıh Usûlü Eserleri',
  'Fürû-i Fıkıh & Mezhepler',
  'Kavâid & Çağdaş Araştırmalar',
];

export const SOURCE_CATEGORY_META: SourceCategoryMeta[] = [
  {
    id: 'Kur’ân & Ahkâm Tefsiri',
    slug: 'kuran-ahkam-tefsiri',
    order: '01',
    arabicTitle: 'القرآن الكريم وتفاسير آيات الأحكام',
    shortLabel: 'Kur’ân & Tefsir',
    authorityRank: 'Birincil Aslî Kaynak (Kitâb)',
    description:
      'İslam hukukunun mutlak ve bağlayıcı ilk kaynağı olan Kur’ân-ı Kerîm ile ahkâm âyetlerini fıkhî istinbat, nüzul sebebi ve mezhepler arası delâlet açısından inceleyen temel ahkâm tefsirleri.',
    subDisciplines: [
      'Mushaf ve Ahkâm Âyetleri Fihristi',
      'Mezhep Eksenli Ahkâm Tefsirleri (Hanefî, Mâlikî, Şâfiî)',
      'Rivâyet ve Sebeb-i Nüzûl Tefsirleri',
      'Nâsih–Mensûh ve Kur’ân İlimleri',
    ],
    recommendedOrderNote:
      'Araştırmaya ilgili ahkâm âyetlerinin lafzî delâleti, sebeb-i nüzûlü ve sahâbe tefsiri (Taberî, Cessâs, İbnü’l-Arabî, Kurtubî) ile başlanır.',
  },
  {
    id: 'Temel Hadis Kaynakları',
    slug: 'temel-hadis-kaynaklari',
    order: '02',
    arabicTitle: 'مصادر الحديث النبوي وأحاديث الأحكام',
    shortLabel: 'Temel Hadis',
    authorityRank: 'İkincil Aslî Kaynak (Sünnet)',
    description:
      'Kütüb-i Sitte (Sahîhayn ve Sünen-i Erbaa), Müsned/Musannef koleksiyonları ve fıkıh bablarına göre tertip edilmiş ahkâm hadisleri ile tahric şaheserleri.',
    subDisciplines: [
      'Sahîhayn (Buhârî ve Müslim)',
      'Sünen-i Erbaa (Ebû Dâvûd, Tirmizî, Nesâî, İbn Mâce)',
      'Müsned, Muvatta’ ve Musannef (Sahâbe Âsârı)',
      'Ahkâm Hadisleri ve Hadis Tahric Eserleri',
    ],
    recommendedOrderNote:
      'Rivâyetler önce Sahîhayn ve Sünen-i Erbaa’dan tespit edilir; ardından Bülûğu’l-Merâm, es-Sünenü’l-Kübrâ ve Nasbü’r-Râye ile sıhhat ve fıkhî ihtilaf tahrici yapılır.',
  },
  {
    id: 'Fıkıh Usûlü Eserleri',
    slug: 'fikih-usulu-eserleri',
    order: '03',
    arabicTitle: 'أصول الفقه ومقاصد الشريعة',
    shortLabel: 'Fıkıh Usûlü',
    authorityRank: 'Metodoloji ve İstinbat Çerçevesi',
    description:
      'Nasslardan hüküm çıkarma kurallarını (delâlet, icmâ, kıyas, istihsan, maslahat, örf, makâsıd) Fukahâ (Hanefî), Mütekellimîn, Memzûc (Karma) ve Makâsıd metotlarıyla işleyen kurucu usûl eserleri.',
    subDisciplines: [
      'Kurucu Dönem (er-Risâle)',
      'Fukahâ / Hanefî Metodu (Cessâs, Pezdevî, Serahsî)',
      'Mütekellimîn Metodu (Gazzâlî, Âmidî, Karâfî, İbn Kudâme)',
      'Memzûc Metod ve Makâsıdü’ş-Şerîa (İbnü’l-Hümâm, Şâtıbî)',
    ],
    recommendedOrderNote:
      'Mezhepler arası ihtilafın usûlî sebebini çözmek için Fukahâ ve Mütekellimîn metodunun temel metinleri karşılaştırmalı okunur.',
  },
  {
    id: 'Fürû-i Fıkıh & Mezhepler',
    slug: 'furu-fikih-mezhepler',
    order: '04',
    arabicTitle: 'فروع الفقه والموسوعات المذهبية',
    shortLabel: 'Fürû-i Fıkıh',
    authorityRank: 'Mezhep Doktrini ve Uygulama',
    description:
      'Hanefî, Mâlikî, Şâfiî ve Hanbelî mezheplerinin ana metinleri (mutûn), ansiklopedik şerhleri (şürûh), hâşiyeleri ve mukayeseli hilâf külliyatları.',
    subDisciplines: [
      'Hanefî Metin–Şerh–Hâşiye Zinciri',
      'Mâlikî ve Şâfiî Tahrîr Külliyatı',
      'Hanbelî Mezhebi ve Mukayeseli Hilâf Eserleri',
      'Fetâvâ ve Nevâzil Literatürü',
    ],
    recommendedOrderNote:
      'Her mezhepte son dönem mûtemed/müftâ-bih kaynak (İbn Âbidîn, Desûkî, Heytemî/Şirbînî, Buhûtî) erken dönem kurucu metinlerle birlikte çapraz kontrol edilir.',
  },
  {
    id: 'Kavâid & Çağdaş Araştırmalar',
    slug: 'kavaid-cagdas-arastirmalar',
    order: '05',
    arabicTitle: 'القواعد الفقهية والتقنين والدراسات المعاصرة',
    shortLabel: 'Kavâid & Çağdaş',
    authorityRank: 'Kanunlaştırma ve Güncel Sentez',
    description:
      'Osmanlı kanunlaştırması (Mecelle), küllî fıkıh kaideleri, modern mukayeseli İslam hukuku külliyatları ve çağdaş akademik monografiler.',
    subDisciplines: [
      'Mecelle ve Osmanlı Kanunnâmeleri',
      'Küllî Kaideler (el-Eşbâh ve’n-Nezâir)',
      'Modern Mukayeseli Külliyatlar',
      'Çağdaş Nevâzil ve Akademik Monografiler',
    ],
    recommendedOrderNote:
      'Klasik birikimin güncel meselelere ve modern hukuk sistematiğine aktarımı için kanunlaştırma metinleri ile çağdaş araştırmalar birlikte incelenir.',
  },
];

export function resolveSourceCategory(work: ClassicalWork): SourceCategory {
  if (work.sourceCategory) return work.sourceCategory;
  if (work.madhhab === 'Kur’ân / Tefsir' || work.genre === 'Mushaf / Ahkâm Tefsiri') {
    return 'Kur’ân & Ahkâm Tefsiri';
  }
  if (
    work.madhhab === 'Hadis / Sünnet' ||
    work.genre === 'Hadis Külliyatı / Sünen' ||
    work.id === 'musannef-ibn-ebi-seybe'
  ) {
    return 'Temel Hadis Kaynakları';
  }
  if (work.genre === 'Fıkıh Usûlü') {
    return 'Fıkıh Usûlü Eserleri';
  }
  if (
    work.era === 'Modern' ||
    work.genre === 'Kanunname' ||
    work.genre === 'Modern Külliyat' ||
    work.genre === 'Monografi / İnceleme'
  ) {
    return 'Kavâid & Çağdaş Araştırmalar';
  }
  return 'Fürû-i Fıkıh & Mezhepler';
}

export const PRIMARY_FOUNDATIONAL_WORKS: ClassicalWork[] = [
  // ─── 1. KUR'ÂN-I KERÎM & AHKÂM TEFSİRLERİ (KAY-34 .. KAY-38) ───
  {
    id: 'kuran-i-kerim-ahkam',
    accession: 'KAY-34',
    title: 'el-Kur’ânü’l-Kerîm (Ahkâm Âyetleri ve Fıkhî İndeks)',
    author: 'Vahy-i İlâhî · İslam Hukukunun Birincil Kaynağı',
    era: 'Klasik',
    sourceCategory: 'Kur’ân & Ahkâm Tefsiri',
    subCategory: 'Mushaf · Aslî Nass',
    deathHijri: 11,
    deathMiladi: 632,
    centuryHijri: '1. Asır (H.)',
    language: 'Arapça',
    madhhab: 'Kur’ân / Tefsir',
    genre: 'Mushaf / Ahkâm Tefsiri',
    topics: [
      'Kur’ân & Ahkâm Tefsiri',
      'Genel Fıkıh & İbadet',
      'Aile Hukuku',
      'Muamelat & İslam İktisadı',
    ],
    volumes: '114 Sûre · ~500 Ahkâm Âyeti',
    significance:
      'İslam hukukunun mutlak ve nihaî norm kaynağıdır. İbadetler, aile hukuku, miras (ferâiz), borçlar/ribâ yasağı, ukûbât ve adalet ilkeleri Bakara, Nisâ, Mâide, Nûr ve Talâk sûreleri başta olmak üzere ahkâm âyetlerinde vaz‘ edilmiştir.',
    methodology:
      'Hükümlerin ekseriyeti küllî ilkeler ve makâsıd düzeyinde verilirken; miras payları, iddet süreleri ve had cezaları gibi alanlarda tafsîlî düzenlemeler içerir.',
    isnadCitation:
      'Kur’ân-ı Kerîm (Medîne Mushafı / Diyanet İşleri Başkanlığı Neşri). Ankara: DİB Yayınları.',
    webUrl: 'https://kuran.diyanet.gov.tr',
    webLabel: 'Diyanet Kur’ân Portalı',
    shamelaUrl: 'https://shamela.ws/category/1',
    shamelaLabel: 'Shamela.ws Tefsir & Kur’ân Bölümü',
  },
  {
    id: 'ahkamul-kuran-cessas',
    accession: 'KAY-35',
    title: 'Ahkâmü’l-Kur’ân',
    author: 'Ebû Bekir Ahmed b. Ali er-Râzî el-Cessâs',
    era: 'Klasik',
    sourceCategory: 'Kur’ân & Ahkâm Tefsiri',
    subCategory: 'Hanefî Ahkâm Tefsiri',
    deathHijri: 370,
    deathMiladi: 981,
    centuryHijri: '4. Asır (H.)',
    language: 'Arapça',
    madhhab: 'Kur’ân / Tefsir',
    genre: 'Mushaf / Ahkâm Tefsiri',
    topics: ['Kur’ân & Ahkâm Tefsiri', 'Mukayeseli Fıkıh', 'Fıkıh Usûlü & Makâsıd'],
    volumes: '5 Cilt',
    significance:
      'Günümüze tam olarak ulaşan en erken ve en kapsamlı Hanefî ahkâm tefsiridir. Fıkıh konularını sûre tertibine göre işlerken Ebû Hanîfe, İmâmeyn, Mâlik ve Şâfiî arasındaki delil tartışmalarını ayrıntılı olarak tahlil eder.',
    methodology:
      'Her ahkâm âyetini fıkhî başlıklar (bâb) altında inceler; âm-hâs, nesih, sünnetin Kur’ân’ı beyanı ve kıyas kurallarını doğrudan âyet metnine uygular.',
    isnadCitation:
      'Cessâs, Ebû Bekir Ahmed b. Ali er-Râzî. Ahkâmü’l-Kur’ân. thk. Muhammed es-Sâdık Kamhâvî. 5 Cilt. Beyrut: Dâru İhyâi’t-Türâsi’l-Arabî, 1985.',
    shamelaUrl: 'https://shamela.ws/book/23579',
    shamelaLabel: 'Shamela.ws Sayfasında Oku',
  },
  {
    id: 'ahkamul-kuran-ibnul-arabi',
    accession: 'KAY-36',
    title: 'Ahkâmü’l-Kur’ân',
    author: 'Kâdî Ebû Bekir Muhammed b. Abdillâh İbnü’l-Arabî',
    era: 'Klasik',
    sourceCategory: 'Kur’ân & Ahkâm Tefsiri',
    subCategory: 'Mâlikî Ahkâm Tefsiri',
    deathHijri: 543,
    deathMiladi: 1148,
    centuryHijri: '6. Asır (H.)',
    language: 'Arapça',
    madhhab: 'Kur’ân / Tefsir',
    genre: 'Mushaf / Ahkâm Tefsiri',
    topics: ['Kur’ân & Ahkâm Tefsiri', 'Mukayeseli Fıkıh', 'Aile Hukuku'],
    volumes: '4 Cilt',
    significance:
      'Mâlikî fıkıh ekolünün Endülüs’te zirveye ulaşan klasik ahkâm tefsiridir. Her âyetten çıkarılabilecek fıkhî meseleleri numaralandırarak sistematik biçimde inceler.',
    methodology:
      'Önce âyetin Arap dili ve kırâat vecihlerini çözer, ardından ilgili meseleleri madde madde sıralayarak Mâlikî doktrinini Şâfiî ve Hanefî görüşleriyle mukayese eder.',
    isnadCitation:
      'İbnü’l-Arabî, Ebû Bekir Muhammed b. Abdillâh. Ahkâmü’l-Kur’ân. thk. Muhammed Abdülkâdir Atâ. 4 Cilt. Beyrut: Dâru’l-Kütübi’l-İlmiyye, 2003.',
    shamelaUrl: 'https://shamela.ws/book/20855',
    shamelaLabel: 'Shamela.ws Sayfasında Oku',
  },
  {
    id: 'el-cami-li-ahkami-kuran-kurtubi',
    accession: 'KAY-37',
    title: 'el-Câmi‘ li-Ahkâmi’l-Kur’ân (Kurtubî Tefsiri)',
    author: 'Ebû Abdillâh Muhammed b. Ahmed el-Kurtubî',
    era: 'Klasik',
    sourceCategory: 'Kur’ân & Ahkâm Tefsiri',
    subCategory: 'Ansiklopedik Ahkâm Tefsiri',
    deathHijri: 671,
    deathMiladi: 1273,
    centuryHijri: '7. Asır (H.)',
    language: 'Arapça',
    madhhab: 'Kur’ân / Tefsir',
    genre: 'Mushaf / Ahkâm Tefsiri',
    topics: ['Kur’ân & Ahkâm Tefsiri', 'Mukayeseli Fıkıh', 'Genel Fıkıh & İbadet'],
    volumes: '20 Cilt',
    significance:
      'Tüm Kur’ân sûrelerini baştan sona fıkhî ahkâm ekseninde tefsir eden en meşhur ansiklopedik tefsirdir. Taassuptan uzak mukayeseli üslubuyla dört mezhep araştırmacılarının ortak başvuru kaynağıdır.',
    methodology:
      'Her âyeti numaralı meselelere (mes’ele) ayırır; nüzul sebebi, hadis tahrici, dil tahlili ve sahâbe-tâbiûn görüşlerini eksiksiz aktarır.',
    isnadCitation:
      'Kurtubî, Ebû Abdillâh Muhammed b. Ahmed. el-Câmi‘ li-Ahkâmi’l-Kur’ân. thk. Ahmed el-Berdûnî – İbrâhim Etfayyiş. 20 Cilt. Kahire: Dâru’l-Kütübi’l-Mısriyye, 1964.',
    shamelaUrl: 'https://shamela.ws/book/20855',
    shamelaLabel: 'Shamela.ws Ahkâm Tefsirleri',
    webUrl: 'https://islamansiklopedisi.org.tr/el-cami-li-ahkamil-kuran',
    webLabel: 'TDV İslâm Ansiklopedisi',
  },
  {
    id: 'camiul-beyan-taberi',
    accession: 'KAY-38',
    title: 'Câmi‘u’l-Beyân an Te’vîli Âyi’l-Kur’ân (Taberî Tefsiri)',
    author: 'Ebû Ca‘fer Muhammed b. Cerîr et-Taberî',
    era: 'Klasik',
    sourceCategory: 'Kur’ân & Ahkâm Tefsiri',
    subCategory: 'Rivâyet & İsnadlı Tefsir',
    deathHijri: 310,
    deathMiladi: 923,
    centuryHijri: '4. Asır (H.)',
    language: 'Arapça',
    madhhab: 'Kur’ân / Tefsir',
    genre: 'Mushaf / Ahkâm Tefsiri',
    topics: ['Kur’ân & Ahkâm Tefsiri', 'Mukayeseli Fıkıh'],
    volumes: '24 Cilt',
    significance:
      'Sahâbe ve Tâbiûn döneminin Kur’ân yorumlarını tam isnadlarıyla koruyan en büyük rivâyet tefsiridir. Ahkâm âyetlerinin ilk nesillerde nasıl anlaşıldığını tespit etmek için vazgeçilmezdir.',
    methodology:
      'Önce tüm rivâyetleri senetleriyle gruplandırır, ardından Arap dili ve şer‘î bütünlük ölçütleriyle kendi tercihini (es-savâb inde’nâ) gerekçelendirir.',
    isnadCitation:
      'Taberî, Ebû Ca‘fer Muhammed b. Cerîr. Câmi‘u’l-Beyân an Te’vîli Âyi’l-Kur’ân. thk. Abdullah b. Abdülmuhsin et-Türkî. 24 Cilt. Kahire: Dâru Hicr, 2001.',
    shamelaUrl: 'https://shamela.ws/book/7798',
    shamelaLabel: 'Shamela.ws Sayfasında Oku',
  },

  // ─── 2. TEMEL HADİS KİTAPLARI (KÜTÜB-İ SİTTE + MÜSNED + AHKÂM HADİSLERİ) (KAY-39 .. KAY-48) ───
  {
    id: 'sahih-i-buhari',
    accession: 'KAY-39',
    title: 'el-Câmi‘u’s-Sahîh (Sahîh-i Buhârî)',
    author: 'Ebû Abdillâh Muhammed b. İsmâîl el-Buhârî',
    era: 'Klasik',
    sourceCategory: 'Temel Hadis Kaynakları',
    subCategory: 'Kütüb-i Sitte · Sahîhayn',
    deathHijri: 256,
    deathMiladi: 870,
    centuryHijri: '3. Asır (H.)',
    language: 'Arapça',
    madhhab: 'Hadis / Sünnet',
    genre: 'Hadis Külliyatı / Sünen',
    topics: ['Hadis & Sünnet Delilleri', 'Genel Fıkıh & İbadet', 'Muamelat & İslam İktisadı'],
    volumes: '9 Cilt · 97 Kitâb · 7.563 Hadis',
    significance:
      'Kur’ân-ı Kerîm’den sonra en sahih kaynak olarak kabul edilen Kütüb-i Sitte’nin zirve eseridir. İmam Buhârî’nin bab başlıkları (“Fıkhu’l-Buhârî fî terâcimih”) başlı başına derin bir fıkıh istinbatı niteliğindedir.',
    methodology:
      'Senedin ittisalinde râvilerin birbirleriyle bizzat görüşmüş olmasını (likâ) şart koşar; hadisleri fıkhî istidlâl amacıyla birden çok babda takti‘ ederek kullanır.',
    isnadCitation:
      'Buhârî, Ebû Abdillâh Muhammed b. İsmâîl. el-Câmi‘u’s-Sahîh. thk. Muhammed Züheyr b. Nâsır. 9 Cilt. Beyrut: Dâru Tavki’n-Necât, 1422.',
    shamelaUrl: 'https://shamela.ws/book/1681',
    shamelaLabel: 'Shamela.ws Sayfasında Oku',
  },
  {
    id: 'sahih-i-muslim',
    accession: 'KAY-40',
    title: 'el-Câmi‘u’s-Sahîh (Sahîh-i Müslim)',
    author: 'Ebü’l-Hüseyn Müslim b. el-Haccâc el-Kuşeyrî',
    era: 'Klasik',
    sourceCategory: 'Temel Hadis Kaynakları',
    subCategory: 'Kütüb-i Sitte · Sahîhayn',
    deathHijri: 261,
    deathMiladi: 875,
    centuryHijri: '3. Asır (H.)',
    language: 'Arapça',
    madhhab: 'Hadis / Sünnet',
    genre: 'Hadis Külliyatı / Sünen',
    topics: ['Hadis & Sünnet Delilleri', 'Genel Fıkıh & İbadet', 'Aile Hukuku'],
    volumes: '5 Cilt · 54 Kitâb · 3.033 Mükerrersiz Hadis',
    significance:
      'Sahîhayn’ın ikincisi olup bir hadisin tüm tariklerini ve lafız farklılıklarını tek bir başlık altında toplamasıyla fıkhî karşılaştırmalarda eşsiz bir metin bütünlüğü sunar.',
    methodology:
      'Hadisleri bölmeden tam metin hâlinde verir; isnad ve lafız farklarını “haddesenâ” / “ahberenâ” hassasiyetiyle mukayeseli olarak sıralar.',
    isnadCitation:
      'Müslim, Ebü’l-Hüseyn Müslim b. el-Haccâc. el-Câmi‘u’s-Sahîh. thk. Muhammed Fuâd Abdülbâkî. 5 Cilt. Beyrut: Dâru İhyâi’t-Türâsi’l-Arabî, 1955.',
    shamelaUrl: 'https://shamela.ws/book/1727',
    shamelaLabel: 'Shamela.ws Sayfasında Oku',
  },
  {
    id: 'sunen-i-ebi-davud',
    accession: 'KAY-41',
    title: 'es-Sünen (Sünen-i Ebî Dâvûd)',
    author: 'Ebû Dâvûd Süleyman b. el-Eş‘as es-Sicistânî',
    era: 'Klasik',
    sourceCategory: 'Temel Hadis Kaynakları',
    subCategory: 'Kütüb-i Sitte · Sünen-i Erbaa',
    deathHijri: 275,
    deathMiladi: 889,
    centuryHijri: '3. Asır (H.)',
    language: 'Arapça',
    madhhab: 'Hadis / Sünnet',
    genre: 'Hadis Külliyatı / Sünen',
    topics: ['Hadis & Sünnet Delilleri', 'Genel Fıkıh & İbadet', 'Kamu & Devletler Hukuku'],
    volumes: '4 Cilt · 4.800–5.274 Hadis',
    significance:
      'Sırf ahkâm hadislerini derlemeye tahsis edilmiş en temel sünen eseridir. Fakihlerin delil getirdiği merfû ve meşhur ahkâm rivâyetlerini doğrudan fıkıh babları altında toplar.',
    methodology:
      'Fıkhî tartışmalara mesnet teşkil eden sahih, hasen ve amel edilen zayıf rivâyetleri bir araya getirir; ciddi zayıflık gördüğü rivâyetlere bizzat işaret eder.',
    isnadCitation:
      'Ebû Dâvûd, Süleyman b. el-Eş‘as es-Sicistânî. es-Sünen. thk. Şuayb el-Arnaût – Muhammed Kâmil Karabelli. 7 Cilt. Şam: Dâru’r-Risâleti’l-Âlemiyye, 2009.',
    shamelaUrl: 'https://shamela.ws/book/1726',
    shamelaLabel: 'Shamela.ws Sayfasında Oku',
  },
  {
    id: 'sunen-i-tirmizi',
    accession: 'KAY-42',
    title: 'el-Câmi‘u’s-Sahîh (Sünen-i Tirmizî)',
    author: 'Ebû Îsâ Muhammed b. Îsâ et-Tirmizî',
    era: 'Klasik',
    sourceCategory: 'Temel Hadis Kaynakları',
    subCategory: 'Kütüb-i Sitte · Sünen-i Erbaa',
    deathHijri: 279,
    deathMiladi: 892,
    centuryHijri: '3. Asır (H.)',
    language: 'Arapça',
    madhhab: 'Hadis / Sünnet',
    genre: 'Hadis Külliyatı / Sünen',
    topics: ['Hadis & Sünnet Delilleri', 'Mukayeseli Fıkıh', 'Genel Fıkıh & İbadet'],
    volumes: '5 Cilt · 3.956 Hadis',
    significance:
      'Her hadisin ardından sahâbe, tâbiûn ve dört mezhep imamlarının (Süfyân es-Sevrî, İmam Mâlik, İmam Şâfiî, Ahmed b. Hanbel, İshâk b. Râhûye) o hadisle nasıl amel ettiğini zikreden en kapsamlı mukayeseli hadis-fıkıh kaynağıdır.',
    methodology:
      'Hasen hadis ıstılahını sistemleştirmiş; her hadisin sıhhat değerlendirmesiyle birlikte “ve’l-amelu alâ hâzâ inde ehli’l-ilm” diyerek fıkhî uygulama haritasını vermiştir.',
    isnadCitation:
      'Tirmizî, Ebû Îsâ Muhammed b. Îsâ. el-Câmi‘u’l-Kebîr (es-Sünen). thk. Beşşâr Avvâd Ma‘rûf. 6 Cilt. Beyrut: Dâru’l-Ğarbi’l-İslâmî, 1996.',
    shamelaUrl: 'https://shamela.ws/book/1435',
    shamelaLabel: 'Shamela.ws Sayfasında Oku',
  },
  {
    id: 'sunen-i-nesai',
    accession: 'KAY-43',
    title: 'es-Sünenü’s-Suğrâ (el-Müctebâ / Sünen-i Nesâî)',
    author: 'Ebû Abdirrahmân Ahmed b. Şuayb en-Nesâî',
    era: 'Klasik',
    sourceCategory: 'Temel Hadis Kaynakları',
    subCategory: 'Kütüb-i Sitte · Sünen-i Erbaa',
    deathHijri: 303,
    deathMiladi: 915,
    centuryHijri: '4. Asır (H.)',
    language: 'Arapça',
    madhhab: 'Hadis / Sünnet',
    genre: 'Hadis Külliyatı / Sünen',
    topics: ['Hadis & Sünnet Delilleri', 'Genel Fıkıh & İbadet', 'Muamelat & İslam İktisadı'],
    volumes: '8 Cilt · 5.761 Hadis',
    significance:
      'Sünen-i Erbaa içinde râvî tenkidi şartları en sıkı olan ve ince fıkhî hükümleri (ilelü’l-hadîs ve bab incelikleri) en hassas biçimde sergileyen temel sünen eseridir.',
    methodology:
      'Aynı hadisin farklı isnad ve metin tariklerini peş peşe vererek fıkhî nüansların ve metin illetlerinin kolayca görülmesini sağlar.',
    isnadCitation:
      'Nesâî, Ebû Abdirrahmân Ahmed b. Şuayb. es-Sünen (el-Müctebâ). thk. Abdülfettâh Ebû Gudde. 8 Cilt. Halep: Mektebü’l-Matbûâti’l-İslâmiyye, 1986.',
    shamelaUrl: 'https://shamela.ws/book/829',
    shamelaLabel: 'Shamela.ws Sayfasında Oku',
  },
  {
    id: 'sunen-i-ibn-mace',
    accession: 'KAY-44',
    title: 'es-Sünen (Sünen-i İbn Mâce)',
    author: 'Ebû Abdillâh Muhammed b. Yezîd İbn Mâce el-Kazvînî',
    era: 'Klasik',
    sourceCategory: 'Temel Hadis Kaynakları',
    subCategory: 'Kütüb-i Sitte · Sünen-i Erbaa',
    deathHijri: 273,
    deathMiladi: 887,
    centuryHijri: '3. Asır (H.)',
    language: 'Arapça',
    madhhab: 'Hadis / Sünnet',
    genre: 'Hadis Külliyatı / Sünen',
    topics: ['Hadis & Sünnet Delilleri', 'Genel Fıkıh & İbadet', 'Aile Hukuku'],
    volumes: '2 Cilt · 4.341 Hadis',
    significance:
      'Kütüb-i Sitte’nin altıncı kitabı olup güzel tertibi, tekrarsız fıkıh babları ve diğer beş kitapta bulunmayan zevâid rivâyetleriyle ahkâm araştırmalarında önemli tamamlayıcı rol oynar.',
    methodology:
      'Sünnetin hücciyetine dair kapsamlı bir mukaddime ile başlar; ardından klasik fıkıh bablarına uygun kısa ve düzenli başlıklarla ilerler.',
    isnadCitation:
      'İbn Mâce, Ebû Abdillâh Muhammed b. Yezîd. es-Sünen. thk. Muhammed Fuâd Abdülbâkî. 2 Cilt. Kahire: Dâru İhyâi’l-Kütübi’l-Arabiyye, 1952.',
    shamelaUrl: 'https://shamela.ws/book/1197',
    shamelaLabel: 'Shamela.ws Sayfasında Oku',
  },
  {
    id: 'musned-ahmed-bin-hanbel',
    accession: 'KAY-45',
    title: 'el-Müsned (Müsned-i Ahmed b. Hanbel)',
    author: 'Ebû Abdillâh Ahmed b. Muhammed b. Hanbel',
    era: 'Klasik',
    sourceCategory: 'Temel Hadis Kaynakları',
    subCategory: 'Müsned Koleksiyonu',
    deathHijri: 241,
    deathMiladi: 855,
    centuryHijri: '3. Asır (H.)',
    language: 'Arapça',
    madhhab: 'Hadis / Sünnet',
    genre: 'Hadis Külliyatı / Sünen',
    topics: ['Hadis & Sünnet Delilleri', 'Genel Fıkıh & İbadet', 'Mukayeseli Fıkıh'],
    volumes: '50 Cilt (Arnaût thk.) · ~27.600 Hadis',
    significance:
      'Sahâbe isimlerine göre (ale’r-ricâl) tasnif edilmiş en büyük hadis ansiklopedisidir. Kütüb-i Sitte dışındaki pek çok fıkhî delilin ve sahâbe rivâyet zincirinin ana deposudur.',
    methodology:
      'Önce Aşere-i Mübeşşere, ardından Ehl-i Beyt, Mekkeli, Medîneli, Kûfeli, Basralı ve Şamlı sahâbîlerin rivâyetlerini müstakil bölümler hâlinde derler.',
    isnadCitation:
      'Ahmed b. Hanbel, Ebû Abdillâh. el-Müsned. thk. Şuayb el-Arnaût vd. 50 Cilt. Beyrut: Müessesetü’r-Risâle, 2001.',
    shamelaUrl: 'https://shamela.ws/book/25794',
    shamelaLabel: 'Shamela.ws Sayfasında Oku',
  },
  {
    id: 'es-sunenul-kubra-beyhaki',
    accession: 'KAY-46',
    title: 'es-Sünenü’l-Kübrâ',
    author: 'Ebû Bekir Ahmed b. el-Hüseyn el-Beyhakî',
    era: 'Klasik',
    sourceCategory: 'Temel Hadis Kaynakları',
    subCategory: 'Fıkhî Sünen & Delil Arşivi',
    deathHijri: 458,
    deathMiladi: 1066,
    centuryHijri: '5. Asır (H.)',
    language: 'Arapça',
    madhhab: 'Hadis / Sünnet',
    genre: 'Hadis Külliyatı / Sünen',
    topics: ['Hadis & Sünnet Delilleri', 'Mukayeseli Fıkıh', 'Genel Fıkıh & İbadet'],
    volumes: '10 Cilt · ~21.000 Rivâyet',
    significance:
      'Ahkâm hadisleri ile sahâbe-tâbiûn âsârını fıkıh bablarına göre en kapsamlı biçimde birleştiren büyük sünen ansiklopedisidir. Özellikle Şâfiî fıkhının hadis delillerini ve muhalif rivâyet tenkitlerini içerir.',
    methodology:
      'Her fıkhî hüküm için merfû hadisleri, mevkûf sahâbe kavillerini ve sened değerlendirmelerini (illet, şâhid, mütâbaat) birlikte sunar.',
    isnadCitation:
      'Beyhakî, Ebû Bekir Ahmed b. el-Hüseyn. es-Sünenü’l-Kübrâ. thk. Muhammed Abdülkâdir Atâ. 10 Cilt. Beyrut: Dâru’l-Kütübi’l-İlmiyye, 2003.',
    shamelaUrl: 'https://shamela.ws/book/7861',
    shamelaLabel: 'Shamela.ws Sayfasında Oku',
  },
  {
    id: 'bulugul-meram-ibn-hacer',
    accession: 'KAY-47',
    title: 'Bülûğu’l-Merâm min Edilleti’l-Ahkâm',
    author: 'Şihâbeddin Ebü’l-Fazl Ahmed b. Ali İbn Hacer el-Askalânî',
    era: 'Klasik',
    sourceCategory: 'Temel Hadis Kaynakları',
    subCategory: 'Ahkâm Hadisleri Özeti',
    deathHijri: 852,
    deathMiladi: 1449,
    centuryHijri: '9. Asır (H.)',
    language: 'Arapça',
    madhhab: 'Hadis / Sünnet',
    genre: 'Hadis Külliyatı / Sünen',
    topics: ['Hadis & Sünnet Delilleri', 'Genel Fıkıh & İbadet', 'Mukayeseli Fıkıh'],
    volumes: '1 Cilt · ~1.568 Ahkâm Hadisi',
    significance:
      'Fıkhın tahâretten yargı ve ahlâka kadar tüm bablarındaki temel ahkâm hadislerini en özlü biçimde derleyen ve her hadisin kaynak-sıhhat hükmünü veren klasik el kitabıdır (Sübülü’s-Selâm şerhiyle meşhurdur).',
    methodology:
      'Mükerrer isnadları çıkararak doğrudan fıkhî hükme delâlet eden en sahih metni seçer ve “müttefekun aleyh”, “sahîh”, “hasen” gibi dereceleri veciz biçimde belirtir.',
    isnadCitation:
      'İbn Hacer el-Askalânî, Ahmed b. Ali. Bülûğu’l-Merâm min Edilleti’l-Ahkâm. thk. Mâhir Yâsîn el-Fahl. Riyad: Dâru’l-Kabes, 2014.',
    shamelaUrl: 'https://shamela.ws/book/12826',
    shamelaLabel: 'Shamela.ws Sayfasında Oku',
  },
  {
    id: 'nasbur-raye-zeylai',
    accession: 'KAY-48',
    title: 'Nasbü’r-Râye li-Ehâdîsi’l-Hidâye',
    author: 'Cemâleddin Ebû Muhammed Abdullah b. Yûsuf ez-Zeylaî',
    era: 'Klasik',
    sourceCategory: 'Temel Hadis Kaynakları',
    subCategory: 'Fıkıh Hadisleri Tahrici',
    deathHijri: 762,
    deathMiladi: 1360,
    centuryHijri: '8. Asır (H.)',
    language: 'Arapça',
    madhhab: 'Hadis / Sünnet',
    genre: 'Hadis Külliyatı / Sünen',
    topics: ['Hadis & Sünnet Delilleri', 'Mukayeseli Fıkıh'],
    commentaryOf: 'Merğînânî, el-Hidâye hadislerinin tahrici',
    volumes: '4 Cilt',
    significance:
      'Hanefî fıkıh kitaplarında (özellikle el-Hidâye’de) geçen tüm hadis ve sahâbe âsârının Kütüb-i Sitte ve musanneflerden tarafsız ve son derece titiz biçimde tahricini yapan şaheserdir.',
    methodology:
      'Hem Hanefî delillerini hem de “Ehâdîsü’l-husûm” başlığı altında muhalif mezheplerin (Şâfiî/Mâlikî/Hanbelî) hadislerini eksiksiz tahric eder.',
    isnadCitation:
      'Zeylaî, Cemâleddin Abdullah b. Yûsuf. Nasbü’r-Râye li-Ehâdîsi’l-Hidâye. thk. Muhammed Avvâme. 4 Cilt. Beyrut: Müessesetü’r-Reyyân, 1997.',
    shamelaUrl: 'https://shamela.ws/book/12120',
    shamelaLabel: 'Shamela.ws Sayfasında Oku',
  },

  // ─── 3. ANA FIKIH USÛLÜ ESERLERİ (FUKAHÂ · MÜTEKELLİMÎN · MEMZÛC) (KAY-49 .. KAY-56) ───
  {
    id: 'el-fusul-fil-usul-cessas',
    accession: 'KAY-49',
    title: 'el-Fusûl fi’l-Usûl',
    author: 'Ebû Bekir Ahmed b. Ali er-Râzî el-Cessâs',
    era: 'Klasik',
    sourceCategory: 'Fıkıh Usûlü Eserleri',
    subCategory: 'Fukahâ / Hanefî Usûl Metodu',
    deathHijri: 370,
    deathMiladi: 981,
    centuryHijri: '4. Asır (H.)',
    language: 'Arapça',
    madhhab: 'Usûl / Müşterek',
    genre: 'Fıkıh Usûlü',
    topics: ['Fıkıh Usûlü & Makâsıd', 'Mukayeseli Fıkıh'],
    volumes: '4 Cilt',
    significance:
      'Hanefî (Fukahâ) fıkıh usûlünün günümüze tam ulaşan en eski kurucu eseridir. İmam Şâfiî’nin er-Risâle’sinden sonra erken dönem Irak usûl teorisini (âm-hâs, haber-i vâhid, istihsan, kıyas) sistemleştirmiştir.',
    methodology:
      'Fıkhî fürû meselelerinden hareketle usûl kurallarını tümevarımsal biçimde inşa eder ve Mu‘tezilî/Şâfiî usûlcülerle ilmî tartışmalar yürütür.',
    isnadCitation:
      'Cessâs, Ebû Bekir Ahmed b. Ali er-Râzî. el-Fusûl fi’l-Usûl. thk. Uceyl Câsim en-Neşemî. 4 Cilt. Kuveyt: Vizâretü’l-Evkâf, 1994.',
    shamelaUrl: 'https://shamela.ws/book/9460',
    shamelaLabel: 'Shamela.ws Sayfasında Oku',
  },
  {
    id: 'kenzul-vusul-pezdevi',
    accession: 'KAY-50',
    title: 'Kenzü’l-Vüsûl ilâ Ma‘rifeti’l-Usûl (Usûlü’l-Pezdevî)',
    author: 'Fahru’l-İslâm Ebü’l-Hasen Ali b. Muhammed el-Pezdevî',
    era: 'Klasik',
    sourceCategory: 'Fıkıh Usûlü Eserleri',
    subCategory: 'Fukahâ / Hanefî Usûl Metodu',
    deathHijri: 482,
    deathMiladi: 1089,
    centuryHijri: '5. Asır (H.)',
    language: 'Arapça',
    madhhab: 'Usûl / Müşterek',
    genre: 'Fıkıh Usûlü',
    topics: ['Fıkıh Usûlü & Makâsıd'],
    volumes: '4 Cilt (Keşfü’l-Esrâr şerhiyle)',
    significance:
      'Mâverâünnehir Hanefî usûl geleneğinin en otoriter temel metnidir. Abdülazîz el-Buhârî’nin Keşfü’l-Esrâr şerhiyle birlikte yüzyıllarca Osmanlı medreselerinde ana usûl kaynağı olarak okutulmuştur.',
    methodology:
      'Lafızların dörtlü delâlet taksimini (zâhir-nass-müfesser-muhkem; ibâre-işâre-delâlet-iktizâ) ve ehliyet teorisini (ehliyetü’l-vücûb ve’l-edâ) kusursuz bir mimariyle formüle eder.',
    isnadCitation:
      'Pezdevî, Fahru’l-İslâm Ali b. Muhammed. Kenzü’l-Vüsûl ilâ Ma‘rifeti’l-Usûl (Abdülazîz el-Buhârî, Keşfü’l-Esrâr ile birlikte). 4 Cilt. Beyrut: Dâru’l-Kitâbi’l-İslâmî, t.y.',
    shamelaUrl: 'https://shamela.ws/book/12892',
    shamelaLabel: 'Shamela.ws Sayfasında Oku',
  },
  {
    id: 'usulus-serahsi',
    accession: 'KAY-51',
    title: 'Usûlü’s-Serahsî',
    author: 'Şemsüleimme Ebû Bekr Muhammed b. Ahmed es-Serahsî',
    era: 'Klasik',
    sourceCategory: 'Fıkıh Usûlü Eserleri',
    subCategory: 'Fukahâ / Hanefî Usûl Metodu',
    deathHijri: 483,
    deathMiladi: 1090,
    centuryHijri: '5. Asır (H.)',
    language: 'Arapça',
    madhhab: 'Usûl / Müşterek',
    genre: 'Fıkıh Usûlü',
    topics: ['Fıkıh Usûlü & Makâsıd'],
    volumes: '2 Cilt',
    significance:
      'Fukahâ metodunun en akıcı, en anlaşılır ve en zengin örneklendirmelere sahip klasik usûl şaheseridir. İstihsan, örf, haber-i vâhidin Kur’ân’a arzı ve illetin tahsisi konularında ana referanstır.',
    methodology:
      'el-Mebsût’taki derin fürû birikimini usûl teorisine yansıtarak her metodolojik kuralı somut hukuk vakalarıyla ispatlar.',
    isnadCitation:
      'Serahsî, Ebû Bekr Muhammed b. Ahmed. Usûlü’s-Serahsî. thk. Ebü’l-Vefâ el-Efgânî. 2 Cilt. Beyrut: Dâru’l-Ma‘rife, 1993.',
    shamelaUrl: 'https://shamela.ws/book/12627',
    shamelaLabel: 'Shamela.ws Sayfasında Oku',
  },
  {
    id: 'el-mustasfa-gazzali',
    accession: 'KAY-52',
    title: 'el-Müstasfâ min İlmi’l-Usûl',
    author: 'Hüccetü’l-İslâm Ebû Hâmid Muhammed b. Muhammed el-Gazzâlî',
    era: 'Klasik',
    sourceCategory: 'Fıkıh Usûlü Eserleri',
    subCategory: 'Mütekellimîn Metodu · Dört Kutup',
    deathHijri: 505,
    deathMiladi: 1111,
    centuryHijri: '6. Asır (H.)',
    language: 'Arapça',
    madhhab: 'Usûl / Müşterek',
    genre: 'Fıkıh Usûlü',
    topics: ['Fıkıh Usûlü & Makâsıd'],
    volumes: '2 Cilt',
    significance:
      'Mütekellimîn usûl metodunun dört temel direğinden biridir. Mantık mukaddimesini usûle entegre etmiş ve “Beş Zarûriyyât” (din, nefs, akl, nesl, mâl) eksenli makâsıd teorisinin ilk sistematik çerçevesini çizmiştir.',
    methodology:
      'Usûl ilmini dört ana eksende (hüküm / semere, deliller / müsmir, istinbat yolları / istismâr, müctehid / müstesmir) felsefî ve mantıkî tutarlılıkla kurgular.',
    isnadCitation:
      'Gazzâlî, Ebû Hâmid Muhammed b. Muhammed. el-Müstasfâ min İlmi’l-Usûl. thk. Muhammed Abdüsselâm Abdüşşâfî. Beyrut: Dâru’l-Kütübi’l-İlmiyye, 1993.',
    shamelaUrl: 'https://shamela.ws/book/5612',
    shamelaLabel: 'Shamela.ws Sayfasında Oku',
  },
  {
    id: 'el-ihkam-amidi',
    accession: 'KAY-53',
    title: 'el-İhkâm fî Usûli’l-Ahkâm',
    author: 'Seyfeddin Ebü’l-Hasen Ali b. Ebî Ali el-Âmidî',
    era: 'Klasik',
    sourceCategory: 'Fıkıh Usûlü Eserleri',
    subCategory: 'Mütekellimîn Metodu · Tercih & Cedel',
    deathHijri: 631,
    deathMiladi: 1233,
    centuryHijri: '7. Asır (H.)',
    language: 'Arapça',
    madhhab: 'Usûl / Müşterek',
    genre: 'Fıkıh Usûlü',
    topics: ['Fıkıh Usûlü & Makâsıd', 'Mukayeseli Fıkıh'],
    volumes: '4 Cilt',
    significance:
      'Mütekellimîn usûlünün bütün birikimini özetleyen ve özellikle “teâruz ve tercih” (delillerin çatışması ve üstünlük ölçütleri) alanında İslam hukuk tarihinin en ayrıntılı analizini sunan başyapıttır.',
    methodology:
      'Diyalektik (cedel) ve kelâmî tahlil üslubuyla her usûl meselesindeki tüm mezhep iddialarını, itirazları ve cevapları eksiksiz biçimde tartar.',
    isnadCitation:
      'Âmidî, Seyfeddin Ali b. Ebî Ali. el-İhkâm fî Usûli’l-Ahkâm. thk. Abdürrezzâk Afîfî. 4 Cilt. Riyad: Dâru’s-Samî‘î, 2003.',
    shamelaUrl: 'https://shamela.ws/book/9035',
    shamelaLabel: 'Shamela.ws Sayfasında Oku',
  },
  {
    id: 'ravzatun-nazir-ibn-kudame',
    accession: 'KAY-54',
    title: 'Ravzatü’n-Nâzır ve Cünnetü’l-Münâzır',
    author: 'Muvaffakuddin İbn Kudâme el-Makdisî',
    era: 'Klasik',
    sourceCategory: 'Fıkıh Usûlü Eserleri',
    subCategory: 'Hanbelî Usûl Metodu',
    deathHijri: 620,
    deathMiladi: 1223,
    centuryHijri: '7. Asır (H.)',
    language: 'Arapça',
    madhhab: 'Usûl / Müşterek',
    genre: 'Fıkıh Usûlü',
    topics: ['Fıkıh Usûlü & Makâsıd'],
    commentaryOf: 'Gazzâlî, el-Müstasfâ tertibi üzerine Hanbelî usûl sentezi',
    volumes: '2 Cilt',
    significance:
      'Hanbelî mezhebinin en meşhur ve en çok şerh edilen usûl-i fıkıh ders kitabıdır. Sahâbî kavlinin hücciyeti, istishâb ve sünnete bağlılık ilkelerini veciz bir üslupla ortaya koyar.',
    methodology:
      'el-Müstasfâ’nın sistematiğini esas alırken Ahmed b. Hanbel’in usûl tercihlerini ve selef yaklaşımını merkeze yerleştirir.',
    isnadCitation:
      'İbn Kudâme, Muvaffakuddin Abdullah b. Ahmed. Ravzatü’n-Nâzır ve Cünnetü’l-Münâzır. thk. Abdülkerîm en-Nemle. 2 Cilt. Riyad: Mektebetü’r-Rüşd, 1993.',
    shamelaUrl: 'https://shamela.ws/book/806',
    shamelaLabel: 'Shamela.ws Sayfasında Oku',
  },
  {
    id: 'serhu-tenkihil-fusul-karafi',
    accession: 'KAY-55',
    title: 'Şerhu Tenkîhi’l-Fusûl (ve el-Furûk)',
    author: 'Şihâbeddin Ebü’l-Abbâs Ahmed b. İdrîs el-Karâfî',
    era: 'Klasik',
    sourceCategory: 'Fıkıh Usûlü Eserleri',
    subCategory: 'Mâlikî Usûl & Furûk Metodu',
    deathHijri: 684,
    deathMiladi: 1285,
    centuryHijri: '7. Asır (H.)',
    language: 'Arapça',
    madhhab: 'Usûl / Müşterek',
    genre: 'Fıkıh Usûlü',
    topics: ['Fıkıh Usûlü & Makâsıd', 'Kavâid & Kanunlaştırma'],
    volumes: '1 Cilt',
    significance:
      'Mâlikî usûlünün en parlak sentez eseridir. Sedd-i zerâi‘, mesâlih-i mürsele, örfün değişmesiyle fetvanın değişmesi ve Hz. Peygamber’in tebliğ–fetva–kazâ–imâmet tasarruflarının ayrımı konularında çığır açmıştır.',
    methodology:
      'Usûl kuralları ile küllî kavâid ve ince hukuk ayrımları (furûk) arasında doğrudan köprü kurar.',
    isnadCitation:
      'Karâfî, Şihâbeddin Ahmed b. İdrîs. Şerhu Tenkîhi’l-Fusûl. thk. Tâhâ Abdürraûf Sa‘d. Kahire: Şeriketü’t-Tıbâati’l-Fenniyye, 1973.',
    shamelaUrl: 'https://shamela.ws/book/20593',
    shamelaLabel: 'Shamela.ws Sayfasında Oku',
  },
  {
    id: 'et-tahrir-ibnul-humam',
    accession: 'KAY-56',
    title: 'et-Tahrîr fî Usûli’l-Fıkh',
    author: 'Kemâleddin Muhammed b. Abdilvâhid İbnü’l-Hümâm',
    era: 'Klasik',
    sourceCategory: 'Fıkıh Usûlü Eserleri',
    subCategory: 'Memzûc (Karma) Usûl Metodu',
    deathHijri: 861,
    deathMiladi: 1457,
    centuryHijri: '9. Asır (H.)',
    language: 'Arapça',
    madhhab: 'Usûl / Müşterek',
    genre: 'Fıkıh Usûlü',
    topics: ['Fıkıh Usûlü & Makâsıd', 'Mukayeseli Fıkıh'],
    volumes: '3 Cilt (et-Takrîr ve’t-Tahbîr şerhiyle)',
    significance:
      'Hanefî (Fukahâ) ve Şâfiî (Mütekellimîn) usûl geleneklerini aynı metinde birleştiren “Memzûc / Karma Metod”un zirve eseridir. Osmanlı ilmiye geleneğinde yüksek düzey mukayeseli usûl referansıdır.',
    methodology:
      'Her usûl tartışmasında iki ana metodun delillerini yoğun ve analitik bir dille karşılaştırır; İbn Emîr Hâc (et-Takrîr) ve Emîr Pâdişah (Teysîrü’t-Tahrîr) şerhleriyle okunur.',
    isnadCitation:
      'İbnü’l-Hümâm, Kemâleddin Muhammed. et-Tahrîr fî Usûli’l-Fıkh (İbn Emîr Hâc, et-Takrîr ve’t-Tahbîr ile). 3 Cilt. Beyrut: Dâru’l-Kütübi’l-İlmiyye, 1983.',
    shamelaUrl: 'https://shamela.ws/book/21783',
    shamelaLabel: 'Shamela.ws Sayfasında Oku',
  },
];
