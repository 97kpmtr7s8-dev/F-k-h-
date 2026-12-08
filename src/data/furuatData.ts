import type { FuruatKitab, FuruatQuarter } from '../types/fiqh';

export interface FuruatQuarterMeta {
  id: FuruatQuarter;
  roman: string;
  title: string;
  arabicTitle: string;
  subtitle: string;
  scopeNote: string;
}

export const FURUAT_QUARTERS: FuruatQuarterMeta[] = [
  {
    id: 'İbâdât',
    roman: 'I',
    title: 'İbâdât',
    arabicTitle: 'ربع العبادات',
    subtitle: 'Tahâret, Namaz, Zekât, Oruç, Hac ve Kurban',
    scopeNote:
      'Kulun Rabbiyle olan doğrudan kulluk bağını düzenleyen, taabbüdî yönü ağır basan aslî amelî hükümler bölümü.',
  },
  {
    id: 'Muâmelât',
    roman: 'II',
    title: 'Muâmelât',
    arabicTitle: 'ربع المعاملات',
    subtitle: 'Büyû’, İcâre, Şirket, Teminat, Şuf’a ve Vakıf',
    scopeNote:
      'Mülkiyet, borçlar, ticaret sözleşmeleri, ortaklıklar ve tazmin sorumluluğunu adalet ile garar yasağı ekseninde düzenleyen hukuk alanı.',
  },
  {
    id: 'Münâkehât',
    roman: 'III',
    title: 'Münâkehât ve Ferâiz',
    arabicTitle: 'ربع المناكحات والفرائض',
    subtitle: 'Nikâh, Talâk, Radâ’, Nafaka, Miras ve Vasiyet',
    scopeNote:
      'Ailenin kuruluşu, eşlerin karşılıklı hak ve yükümlülükleri, nesep ve süt akrabalığı ile tereke paylaşımını tanzim eden şahsî ahvâl hukuku.',
  },
  {
    id: 'Ukûbât ve Kazâ',
    roman: 'IV',
    title: 'Ukûbât, Kazâ ve Siyer',
    arabicTitle: 'ربع العقوبات والقضاء والسير',
    subtitle: 'Cinâyât, Hudûd, Yargılama, İspat ve Kamu Hukuku',
    scopeNote:
      'Toplum güvenliğini, can ve mal dokunulmazlığını, adil yargılama usûlünü ve devletlerarası antlaşmaları belirleyen kamu hukuku bölümü.',
  },
];

export const FURUAT_KITABLARI: FuruatKitab[] = [
  // ======================== I. İBÂDÂT ========================
  {
    id: 'kitabu-t-taharet',
    code: 'FUR-01',
    quarter: 'İbâdât',
    kitabTitle: 'Kitâbü’t-Tahâret',
    turkishTitle: 'Temizlik Hukuku',
    arabicTitle: 'كتاب الطهارة',
    summary:
      'İbadetlerin ön şartı olan hükmî (abdest, gusül, teyemmüm) ve hakikî (necâsetten arınma) temizliğin ölçülerini, suların tasnifini ve mesh ruhsatlarını inceleyen ilk klasik fıkıh kitabıdır.',
    pillarsOrConditions: [
      'Hades (hükmî kirlilik) ile habes (maddî necâset) arasındaki hukukî ayrım',
      'Mutlak suyun (mâ-i mutlak) temizleyici vasfı ve suyun hacim/vasıf ölçüleri',
      'Abdestin dört Kur’ânî rüknü (yüz, kollar, başın meshi, ayaklar) ve niyet/tertîb şartları',
      'Su bulunmadığında veya zarar tehlikesinde teyemmüm ve mest üzerine mesh ruhsatı',
    ],
    subBabs: [
      {
        title: 'Miyâh (Suların Tasnifi)',
        arabicTitle: 'باب المياه',
        focus: 'Mutlak, mukayyed, müsta’mel ve necâset karışmış suların temizleyicilik ölçütleri.',
      },
      {
        title: 'Vudû’ ve Nevâkıdü’l-Vudû’ (Abdest ve Bozanlar)',
        arabicTitle: 'باب الوضوء ونواقضه',
        focus: 'Abdestin farzları, sünnetleri ile kan çıkması ve ten teması gibi bozucu sebepler.',
      },
      {
        title: 'Mesh ale’l-Huffeyn (Mest ve Sargı Meshi)',
        arabicTitle: 'باب المسح على الخفين والجبيرة',
        focus: 'Mestin dayanıklılık ve yürümeye elverişlilik şartları, mukîm/misafir süreleri ve yara sargısı.',
      },
      {
        title: 'Gusül, Hayız ve Teyemmüm',
        arabicTitle: 'باب الغسل والحيض والتيمم',
        focus: 'Boy abdestini gerektiren hâller, özür hâlleri ve toprakla teyemmümün geçerlilik sınırları.',
      },
    ],
    keyRulings: [
      {
        heading: 'Abdestte Niyet ve Tertîb (Sıra)',
        ruling: 'Namazın anahtarı olan abdestte organların yıkanmasında niyet ve sıraya riayet temel tartışma alanıdır.',
        madhhabNuance: 'Şâfiî ve Hanbelîlerde niyet ve tertîb farzdır; Hanefîlerde sünnet, Mâlikîlerde niyet farz, tertîb sünnettir.',
      },
      {
        heading: 'Şüphe Hâlinde Abdestin Devamı',
        ruling: 'Abdestli olduğunu kesin bilen kimse bozulduğundan şüphe ederse istishâb gereği abdestli sayılır.',
        madhhabNuance: 'Hanefî, Şâfiî ve Hanbelîlerde yakîn şek ile zâil olmaz; Mâlikî mezhebinde ihtiyat gereği abdestin yenilenmesi istenir.',
      },
      {
        heading: 'Necâsetin İstihâle ile Temizlenmesi',
        ruling: 'Necis bir maddenin kimyasal yapısının tamamen değişip yeni bir maddeye dönüşmesi (istihâle) temizlenme sebebi olarak tartışılır.',
        madhhabNuance: 'Hanefî ve Mâlikîler istihâleyi genel temizleyici kabul ederken, Şâfiî ve Hanbelîler bunu yalnızca şarabın sirkeye dönüşmesi gibi nasslı istisnalara hasreder.',
      },
    ],
    madhhabSystematics:
      'Klasik fürû eserlerinin tamamı namaza hazırlık olması sebebiyle Kitâbü’t-Tahâret ile başlar. Hanefîler rükün sayısını ayetin zahiriyle sınırlı tutup sünnet-farz ayrımını keskinleştirirken, Şâfiî ve Hanbelîler hadislerle sabit niyet, tertîb ve muvalâtı rükünler arasına dâhil eder.',
    classicalRefs: [
      'Kâsânî, Bedâyiu’s-Sanâyi’, I, 3–88.',
      'Nevevî, el-Mecmû’, I, 78–490.',
      'İbn Rüşd, Bidâyetü’l-Müctehid, I, 18–92.',
      'İbn Kudâme, el-Muğnî, I, 16–390.',
    ],
    linkedMeseleIds: [
      'abdestte-kan-ve-ten-temasi',
      'mest-ve-corap-uzerine-mesh',
      'gida-katki-maddeleri-jelatin-ve-alkol',
    ],
    linkedKaideIds: ['kaide-4', 'kaide-17', 'kaide-18'],
    linkedUsulIds: ['kitap', 'sunnet', 'istishab'],
  },
  {
    id: 'kitabu-s-salat',
    code: 'FUR-02',
    quarter: 'İbâdât',
    kitabTitle: 'Kitâbü’s-Salât',
    turkishTitle: 'Namaz Hukuku',
    arabicTitle: 'كتاب الصلاة',
    summary:
      'Beş vakit namaz, cuma, bayram, cenaze ve nafile namazların vakit, şart, rükün, cemaat düzeni, sehiv secdesi ve seferîlik ruhsatlarını ele alan en hacimli ibadet kitabıdır.',
    pillarsOrConditions: [
      'Namazın dış şartları (tahâret, setr-i avret, istikbâl-i kıble, vakit, niyet)',
      'Namazın iç rükünleri (iftitâh tekbiri, kıyam, kıraat, rükû, sücûd, ka’de-i ahîre)',
      'Cemaat ve imamet ehliyeti ile imamın kıraat ve sehivde cemaati temsili',
      'Seferîlikte kasr, cem’, hastalık ve meşakkat hâllerinde teysîr ruhsatları',
    ],
    subBabs: [
      {
        title: 'Mevâkît ve Ezân (Vakitler ve Ezan)',
        arabicTitle: 'باب المواقيت والأذان',
        focus: 'Beş vakit namazın başlangıç-bitiş sınırları, kerâhet vakitleri ve ezanın hükmü.',
      },
      {
        title: 'Sıfatü’s-Salât (Namazın Kılınışı ve Rükünleri)',
        arabicTitle: 'باب صفة الصلاة',
        focus: 'Fâtiha kıraati, ta’dîl-i erkân, teşehhüd ve namazı bozan durumlar.',
      },
      {
        title: 'İmâmet, Cemâat ve Cuma',
        arabicTitle: 'باب الإمامة والجماعة والجمعة',
        focus: 'Cemaatle namazın hükmü, mesbûkun durumu, cuma şartları ve hutbe hükümleri.',
      },
      {
        title: 'Salâtü’l-Müsâfir ve’l-Marîz (Yolcu ve Hasta Namazı)',
        arabicTitle: 'باب صلاة المسافر والمريض',
        focus: 'Sefer mesafesi, kasr-ı salât, namazların cem’ edilmesi ve ima ile namaz.',
      },
    ],
    keyRulings: [
      {
        heading: 'Cemaatle Namazın Hükmü',
        ruling: 'Beş vakit namazın camide cemaatle edası İslam’ın en büyük şiarlarından biridir.',
        madhhabNuance: 'Hanefî ve Mâlikîlerde sünnet-i müekkede, Şâfiîlerde farz-ı kifâye, Hanbelîlerde ise özürsüz erkekler için vaciptir.',
      },
      {
        heading: 'Ta’dîl-i Erkân (Rükünlerde Sükûnet)',
        ruling: 'Rükû, kavme, secde ve celse esnasında uzuvların kısa bir an hareketsiz kalması gerekir.',
        madhhabNuance: 'Şâfiî, Mâlikî, Hanbelî ve Ebû Yûsuf’a göre farz; Ebû Hanîfe ve İmam Muhammed’e göre vaciptir.',
      },
      {
        heading: 'Yolculukta Namazların Kısaltılması (Kasr)',
        ruling: 'Dört rekâtlı farz namazlar sefer hâlinde iki rekât olarak eda edilir.',
        madhhabNuance: 'Hanefîlerde kasr vacip (azîmet), Cumhur’da ise tercihli ruhsattır.',
      },
    ],
    madhhabSystematics:
      'Namaz bahsinde Hanefîler "farz–vacip–sünnet" üçlü kademelendirmesiyle sehiv secdesi ve iade mekanizmasını hassaslaştırır; Şâfiî ve Hanbelîler ise rükün–sünnet ikili tasnifini ve sahih hadis metinlerindeki lafzî zahiri esas alır.',
    classicalRefs: [
      'Merğînânî, el-Hidâye, I, 42–92.',
      'Nevevî, el-Mecmû’, III, 2–520.',
      'Mâlik, el-Muvatta’, Vükûtü’s-Salât ve’l-Cum’a.',
      'İbn Kudâme, el-Muğnî, II, 4–410.',
    ],
    linkedMeseleIds: [
      'seferilik-ve-kasr',
      'cuma-namazi-sartlari',
      'namazlarin-cem-edilmesi',
      'namazda-fatiha-ve-imama-uyan',
    ],
    linkedKaideIds: ['kaide-2', 'kaide-17', 'kaide-18'],
    linkedUsulIds: ['sunnet', 'icma', 'istihsan'],
  },
  {
    id: 'kitabu-z-zekat',
    code: 'FUR-03',
    quarter: 'İbâdât',
    kitabTitle: 'Kitâbü’z-Zekât',
    turkishTitle: 'Zekât ve Malî İbadetler',
    arabicTitle: 'كتاب الزكاة',
    summary:
      'Malî arınma ve toplumsal adalet ibadeti olan zekâtın nisap ölçülerini, zekâta tabi mal kalemlerini, temlik şartını, fıtır sadakasını ve Tevbe 9/60’taki sekiz sarf yerini inceler.',
    pillarsOrConditions: [
      'Tam mülkiyet (mülk-i tâm), temel ihtiyaç fazlası olma ve nisaba ulaşma',
      'Nema (artıcı/üretken mal olma) vasfı ve kamerî bir yılın (havlen-i havl) geçmesi',
      'Zekâtın hak sahiplerine mülkiyet devriyle (temlik) ve niyetle ulaştırılması',
      'Borçların nisap hesabından düşülmesi ve ticaret mallarının cari değerlemesi',
    ],
    subBabs: [
      {
        title: 'Nisâb ve Şürûtü’z-Zekât',
        arabicTitle: 'باب نصاب الزكاة وشروطها',
        focus: 'Altın (85 gr) ve gümüş (595 gr) nisapları, borç indirimi ve havl şartı.',
      },
      {
        title: 'Zekâtü’l-Urûz ve’z-Zürû’ (Ticaret ve Tarım Malları)',
        arabicTitle: 'باب زكاة العروض والزروع',
        focus: 'Ticaret envanteri, öşür (1/10 ve 1/20), madenler ve çağdaş finansal varlıklar.',
      },
      {
        title: 'Mesârifü’z-Zekât (Sekiz Sarf Yeri)',
        arabicTitle: 'باب مصارف الزكاة',
        focus: 'Fakir, miskin, âmil, müellefe-i kulûb, borçlular, fî sebîlillâh ve yolda kalmışlar.',
      },
      {
        title: 'Sadakatü’l-Fıtr (Fitre)',
        arabicTitle: 'باب صدقة الفطر',
        focus: 'Ramazan sonunda vacip olan fıtır sadakasının miktarı ve nakit (kıymet) olarak ödenmesi.',
      },
    ],
    keyRulings: [
      {
        heading: 'Zekâtın Kıymet (Nakit Bedel) Olarak Ödenmesi',
        ruling: 'Zekât ve fıtır sadakasında aynî mal yerine parasal karşılığın verilmesi önemli bir fıkhî farktır.',
        madhhabNuance: 'Hanefî mezhebi fakirin menfaatine daha uygun olduğu gerekçesiyle kıymet ödemesini caiz görür; Cumhur (Şâfiî, Mâlikî, Hanbelî) aynî edayı asıl sayar.',
      },
      {
        heading: 'Kadının Ziynet Eşyalarının Zekâtı',
        ruling: 'Kadınların kullanım amaçlı altın ve gümüş takılarının zekâta tabi olup olmadığı tartışmalıdır.',
        madhhabNuance: 'Hanefîlerde mutlak olarak zekâta tabidir; Şâfiî, Mâlikî ve Hanbelîlerde ise örfî ölçüyü aşmayan mubah takılardan zekât gerekmez.',
      },
      {
        heading: 'Çocuk ve Akıl Hastasının Malından Zekât',
        ruling: 'Nisaba ulaşan küçük çocuk veya kısıtlı malında zekât yükümlülüğü malın mı yoksa mükellefin mi hakkıdır?',
        madhhabNuance: 'Cumhur (Şâfiî, Mâlikî, Hanbelî) malın hakkı sayarak zekât gerekir der; Hanefîler ibadet ehliyeti aradığından (öşür hariç) zekâtı vacip görmez.',
      },
    ],
    madhhabSystematics:
      'Hanefîler zekâtı fakirin ihtiyacını gideren malî bir ibadet olarak görüp nakit bedel ve temlik şartını öne çıkarırken, Mâlikî ve Şâfiîler malî yükümlülüğün mülkiyetin kendisine taalluk ettiğini vurgulayarak velînin çocuk malından zekât vermesini gerekli görür.',
    classicalRefs: [
      'Kâsânî, Bedâyiu’s-Sanâyi’, II, 2–74.',
      'Nevevî, el-Mecmû’, V, 325–530.',
      'Desûkî, Hâşiyetü’d-Desûkî, I, 430–505.',
      'İbn Kudâme, el-Muğnî, IV, 5–330.',
    ],
    linkedMeseleIds: ['zekatta-temlik-sarti', 'dijital-varliklar-ve-mal-kavrami'],
    linkedKaideIds: ['kaide-2', 'kaide-32', 'kaide-58'],
    linkedUsulIds: ['kitap', 'istihsan', 'mesalih-i-mursele'],
  },
  {
    id: 'kitabu-s-savm',
    code: 'FUR-04',
    quarter: 'İbâdât',
    kitabTitle: 'Kitâbü’s-Savm ve’l-İ’tikâf',
    turkishTitle: 'Oruç ve İ’tikâf Hukuku',
    arabicTitle: 'كتاب الصوم والاعتكاف',
    summary:
      'Ramazan orucu, hilalin tespiti, niyet vakti, orucu bozan ve bozmayan durumlar, kaza-kefaret ayrımı, fidye ve i’tikâf hükümlerini sistematik biçimde ele alır.',
    pillarsOrConditions: [
      'Fecr-i sâdıktan gün batımına kadar yeme, içme ve cinsî ilişkiden imsâk',
      'Orucun cinsini belirleyen niyetin vakti (geceden veya zevale kadar)',
      'Kaza gerektiren hâller ile kasten bozmada devreye giren kefaret ayrımı',
      'Hastalık, yolculuk, hamilelik, emzirme ve yaşlılıkta kaza/fidye ruhsatları',
    ],
    subBabs: [
      {
        title: 'Rü’yet-i Hilâl ve İhtilâf-ı Metâli’',
        arabicTitle: 'باب رؤية الهلال',
        focus: 'Ramazan ve bayram hilalinin şahitlik ve astronomik hesapla tespiti, ufuk ayrılığı.',
      },
      {
        title: 'Müfsidâtü’s-Savm (Orucu Bozanlar ve Tıbbî Hâller)',
        arabicTitle: 'باب ما يفسد الصوم وما لا يفسده',
        focus: 'Ağız, burun, damar veya vücut boşluklarına (cevf) ulaşan maddelerin fıkhî ölçüsü.',
      },
      {
        title: 'Kaza, Kefaret ve Fidye',
        arabicTitle: 'باب القضاء والكفارة والفدية',
        focus: 'Kasıtlı bozmada kefaretin kapsamı, yaşlılar ve kronik hastalar için fidye.',
      },
      {
        title: 'İ’tikâf ve Nafile Oruçlar',
        arabicTitle: 'باب الاعتكاف وصوم التطوع',
        focus: 'Ramazan’ın son on gününde mescitte i’tikâf ve oruç tutulması yasaklanan günler.',
      },
    ],
    keyRulings: [
      {
        heading: 'Ramazan Orucuna Niyet Vakti',
        ruling: 'Farz oruç için niyetin imsaktan önce mi yoksa gündüz de yapılabileceği hususu ayrışma noktasıdır.',
        madhhabNuance: 'Şâfiî, Mâlikî ve Hanbelîlerde geceden (tebyît) niyet şarttır; Hanefîlerde eda Ramazan orucunda kaba kuşluk (dahve-i kübrâ) vaktine kadar niyet caizdir.',
      },
      {
        heading: 'Yeme-İçme ile Kasten Bozmada Kefaret',
        ruling: 'Ramazan orucunun mazeretsiz olarak kasten yiyip içerek bozulması hâlinde kefaret gerekir mi?',
        madhhabNuance: 'Hanefî ve Mâlikîlerde hem yeme-içme hem cinsî ilişki kefaret gerektirir; Şâfiî ve Hanbelîlerde kefaret yalnızca cinsî ilişkiye mahsustur.',
      },
      {
        heading: 'Besleyici Olmayan Tıbbî Müdahaleler',
        ruling: 'Gıda ve beslenme amacı taşımayan iğne, göz damlası ve sprey gibi modern tedavilerin oruca etkisi.',
        madhhabNuance: 'Klasik "cevf" (mide/boşluk) ve "beslenme" ölçütleri ışığında çağdaş fıkıh kurulları besleyici olmayan enjeksiyon ve göz damlasının orucu bozmadığına hükmetmiştir.',
      },
    ],
    madhhabSystematics:
      'Oruç fıkhında Hanefî ve Mâlikîler "cevfe ulaşan her besin/deva" ile orucun mahiyetini bütüncül korurken, Şâfiî ve Hanbelîler kefaret gibi ağır yaptırımlarda kıyası daraltıp nassın zahirine (yalnızca hadiste geçen fiile) bağlı kalır.',
    classicalRefs: [
      'Merğînânî, el-Hidâye, I, 118–132.',
      'Nevevî, el-Mecmû’, VI, 248–460.',
      'İbn Rüşd, Bidâyetü’l-Müctehid, I, 286–315.',
      'İbn Kudâme, el-Muğnî, IV, 332–495.',
    ],
    linkedMeseleIds: ['oruc-ve-tibbi-mudahaleler', 'zaruret-ve-tibbi-mudahale'],
    linkedKaideIds: ['kaide-17', 'kaide-21', 'kaide-22'],
    linkedUsulIds: ['kitap', 'sunnet', 'kiyas'],
  },
  {
    id: 'kitabu-l-hac',
    code: 'FUR-05',
    quarter: 'İbâdât',
    kitabTitle: 'Kitâbü’l-Hac ve’l-Umre',
    turkishTitle: 'Hac ve Umre Hukuku',
    arabicTitle: 'كتاب الحج والعمرة',
    summary:
      'Ömürde bir kez gücü yetene farz olan hac ibadetinin mîkat, ihram, Arafat vakfesi, ziyaret tavafı, sa’y, şeytan taşlama ve ihram yasaklarının cezalarını (cinâyâtü’l-hac) düzenler.',
    pillarsOrConditions: [
      'Yol güvenliği, sağlık ve malî yeterlilik anlamında istitaat (güç yetirme) şartı',
      'İfrâd, temettu’ ve kırân hac türleri ile mîkat sınırlarından ihrama giriş',
      'Arafat vakfesi ve ziyaret tavafı başta olmak üzere hac rükünleri',
      'İhram yasaklarının veya vaciplerin ihlalinde dem (kurban) ve sadaka telafileri',
    ],
    subBabs: [
      {
        title: 'Mevâkît ve İhrâm',
        arabicTitle: 'باب المواقيت والإحرام',
        focus: 'Zaman ve mekân mîkatları, ihrama giriş niyeti, telbiye ve ihram yasakları.',
      },
      {
        title: 'Menâsikü’l-Hac (Vakfe, Tavaf, Sa’y, Remiy)',
        arabicTitle: 'باب مناسك الحج',
        focus: 'Arafat, Müzdelife, Mina, şeytan taşlama, tıraş ve veda tavafının sırası.',
      },
      {
        title: 'Cinâyâtü’l-Hac ve İhsâr (İhlal Cezaları ve Engellenme)',
        arabicTitle: 'باب الجنايات والإحصار',
        focus: 'Yasakların kasten veya unutarak ihlali, hedy kurbanı ve hacca gidememe (ihsâr).',
      },
      {
        title: 'Umre ve Bedel (Vekâletle Hac)',
        arabicTitle: 'باب العمرة والحج عن الغير',
        focus: 'Umrenin hükmü ile yaşlı veya vefat etmiş kimse adına vekâleten hac.',
      },
    ],
    keyRulings: [
      {
        heading: 'Haccın Fevrî (Derhal) veya Terâhî (Geniş Zamanlı) Oluşu',
        ruling: 'İmkanı oluşan mükellef ilk yıl mı hacca gitmelidir yoksa ömür boyu geniş zamanı mı vardır?',
        madhhabNuance: 'Hanefî (Ebû Yûsuf ve tercih edilen görüş), Mâlikî ve Hanbelîlerde fevrî (ilk fırsatta) gerekir; Şâfiîlerde ömür içine yayılan terâhî bir farzdır.',
      },
      {
        heading: 'Umrenin Hükmü',
        ruling: 'Ömürde bir kez umre yapmak farz mı yoksa müekked sünnet midir?',
        madhhabNuance: 'Şâfiî ve Hanbelîlerde farzdır; Hanefî ve Mâlikîlerde ise kuvvetli sünnet-i müekkededir.',
      },
      {
        heading: 'Safa-Merve Arası Sa’yın Derecesi',
        ruling: 'Sa’y haccın geçerlilik rüknü mü yoksa kurbanla telafi edilebilen vacibi midir?',
        madhhabNuance: 'Şâfiî, Mâlikî ve Hanbelîlerde rükündür; Hanefîlerde ise vacip olup terki hâlinde dem (kurban) ile telafi edilir.',
      },
    ],
    madhhabSystematics:
      'Hac menâsikinde Hanefîler "rükün–vacip–sünnet" tasnifi sayesinde birçok eksikliği ceza kurbanıyla (dem) telafi ederek haccın geçerliliğini koruma eğilimindedir; Şâfiîler ise tertîb ve rükün şartlarını daha geniş tutar.',
    classicalRefs: [
      'Kâsânî, Bedâyiu’s-Sanâyi’, II, 118–232.',
      'Nevevî, el-Mecmû’, VII, 2–480.',
      'İbn Rüşd, Bidâyetü’l-Müctehid, I, 320–392.',
      'İbn Kudâme, el-Muğnî, V, 5–450.',
    ],
    linkedMeseleIds: ['seferilik-ve-kasr', 'telfik-ve-mezhep-taklidi'],
    linkedKaideIds: ['kaide-17', 'kaide-18', 'kaide-21'],
    linkedUsulIds: ['kitap', 'sunnet', 'icma'],
  },
  {
    id: 'kitabu-l-udhiyye',
    code: 'FUR-06',
    quarter: 'İbâdât',
    kitabTitle: 'Kitâbü’l-Udhiyye ve’z-Zebâih',
    turkishTitle: 'Kurban, Kesim ve Helâl Gıda Hukuku',
    arabicTitle: 'كتاب الأضحية والذبائح والأطعمة',
    summary:
      'Kurban ibadeti, akîka, şer’î kesim (tezkiye) kuralları, avcılık ile yiyecek ve içeceklerde helâl-haram sınırlarını düzenleyen fıkıh bölümüdür.',
    pillarsOrConditions: [
      'Kurbanlık hayvanın cins, yaş ve kusursuzluk (sağlıklı olma) şartları',
      'Kurban bayramı günlerinde (eyyâm-ı nahr) kesim vakti ve kurbet niyeti',
      'Şer’î kesimde besmele, ehliyet ve boğazdaki hayati damarların kesilmesi',
      'Eşyada aslolan ibaha ilkesi ile habâis (zararlı/pis) ve sarhoş edicilerin haramlığı',
    ],
    subBabs: [
      {
        title: 'Udhiyye (Kurbanın Hükmü ve Ortaklık)',
        arabicTitle: 'باب الأضحية والاشتراك',
        focus: 'Kurbanın vacip veya sünnet oluşu, yedi kişilik büyükbaş ortaklığı ve etin taksimi.',
      },
      {
        title: 'Zebâih ve Sayd (Kesim Usûlü ve Avcılık)',
        arabicTitle: 'باب الذبائح والصيد',
        focus: 'Kesim anında besmele, mekanik/elektrikli sersemletme ve Ehl-i Kitab’ın kestikleri.',
      },
      {
        title: 'Et’ime ve Eşribe (Helâl Gıda ve Katkı Maddeleri)',
        arabicTitle: 'باب الأطعمة والأشربة',
        focus: 'Deniz ve kara hayvanlarının hükmü, alkol ve jelatin gibi modern gıda katkıları.',
      },
    ],
    keyRulings: [
      {
        heading: 'Kesim Esnasında Besmelenin Unutulması veya Kasten Terki',
        ruling: 'Hayvan boğazlanırken Allah’ın adını anmanın (tesmiye) ihmal edilmesi etin helâlliğini nasıl etkiler?',
        madhhabNuance: 'Hanefî, Mâlikî ve Hanbelîlerde kasten terk edilirse et yenmez, unutulursa helâldir; Şâfiîlerde ise besmele sünnet olup terki eti haram kılmaz.',
      },
      {
        heading: 'Deniz Ürünlerinin Helâlliği',
        ruling: 'Balık dışındaki kabuklu ve diğer deniz canlılarının tüketimi mezhepler arasında farklılık gösterir.',
        madhhabNuance: 'Mâlikî, Şâfiî ve Hanbelîlerin çoğunluğu bütün deniz canlılarını helâl görür; Hanefî mezhebi ise yalnızca balık suretinde olanları helâl sayar.',
      },
      {
        heading: 'Kurbanın Vacip veya Sünnet Oluşu',
        ruling: 'Malî gücü yerinde mükellef için kurbanın bağlayıcılık derecesi.',
        madhhabNuance: 'Hanefîlerde vacip, Şâfiî, Mâlikî ve Hanbelîlerde ise sünnet-i müekkededir.',
      },
    ],
    madhhabSystematics:
      'Gıda ve kesim hukukunda Hanefîler "habâis" (tabiatın tiksindiği şeyler) ilkesi ve ihtiyata dayalı kesim şartlarını öne çıkarırken, Mâlikî ve Şâfiîler "eşyada aslolan ibahadır" ve ayetlerin umûmî helâllik ifadelerini daha geniş uygular.',
    classicalRefs: [
      'Kâsânî, Bedâyiu’s-Sanâyi’, V, 35–80.',
      'Nevevî, el-Mecmû’, VIII, 383–440.',
      'İbn Rüşd, Bidâyetü’l-Müctehid, I, 429–465.',
      'İbn Kudâme, el-Muğnî, XIII, 290–400.',
    ],
    linkedMeseleIds: [
      'kurban-hukmu-ve-ortaklik',
      'gida-katki-maddeleri-jelatin-ve-alkol',
      'zaruret-ve-tibbi-mudahale',
    ],
    linkedKaideIds: ['kaide-2', 'kaide-21', 'kaide-36'],
    linkedUsulIds: ['kitap', 'sunnet', 'istishab'],
  },

  // ======================== II. MUÂMELÂT ========================
  {
    id: 'kitabu-l-buyu',
    code: 'FUR-07',
    quarter: 'Muâmelât',
    kitabTitle: 'Kitâbü’l-Büyû’',
    turkishTitle: 'Satım ve Ticaret Akitleri',
    arabicTitle: 'كتاب البيوع',
    summary:
      'İslam borçlar ve ticaret hukukunun merkezini oluşturan satım akdini, irade beyanını, muhayyerlikleri, faiz (ribâ) ve garar yasaklarını, selem, istisnâ’ ve murâbaha akitlerini düzenler.',
    pillarsOrConditions: [
      'Karşılıklı rızayı ifade eden icap ve kabul (veya teamülî teâtî) ile taraf ehliyeti',
      'Konunun (mebî’) mütekavvim mal olması, teslim edilebilirliği ve bedelin bilinmesi',
      'Ribâ (faiz) ve garar-ı fâhişten (aşırı belirsizlikten) arınmışlık',
      'Meclis, şart, ayıp ve görme (rü’yet) muhayyerlikleriyle tüketici koruması',
    ],
    subBabs: [
      {
        title: 'İn’ikâd, Sıhhat ve Hıyârât (Akit Kuruluşu ve Cayma Hakları)',
        arabicTitle: 'باب انعقاد البيع والخيارات',
        focus: 'Sözlü, yazılı ve elektronik icap-kabul ile ayıp, şart ve görme muhayyerliği.',
      },
      {
        title: 'Ribâ ve Sarf (Faiz Yasağı ve Para Mübadelesi)',
        arabicTitle: 'باب الربا والصرف',
        focus: 'Ribâ illeti, altın-gümüş ve döviz değişiminde peşinlik (kabz) şartı.',
      },
      {
        title: 'Büyû’-ı Fâside ve Memnû’a (Yasaklı Satışlar)',
        arabicTitle: 'باب البيوع الفاسدة والمنهي عنها',
        focus: 'Gararlı satışlar, bey’u’l-îne, bey’ bi’l-vefâ, teverruk ve kabz öncesi satış.',
      },
      {
        title: 'Selem, İstisnâ’ ve Murâbaha',
        arabicTitle: 'باب السلم والاستصناع والمرابحة',
        focus: 'Peşin bedelli ileri teslim (selem), siparişle imalat (istisnâ’) ve vadeli maliyet+kâr satışı.',
      },
    ],
    keyRulings: [
      {
        heading: 'Meclis Muhayyerliği (Hıyârü’l-Meclis)',
        ruling: 'İcap ve kabul tamamlandıktan sonra taraflar aynı mekândan ayrılmadıkça akdi tek taraflı feshedebilir mi?',
        madhhabNuance: 'Şâfiî ve Hanbelîlerde meclis muhayyerliği sabittir; Hanefî ve Mâlikîlerde ise icap-kabulle akit derhal bağlayıcı hâle gelir.',
      },
      {
        heading: 'Bâtıl ve Fâsid Akit Ayrımı',
        ruling: 'Akdin aslında değil de haricî vasfında (şart, belirsizlik vb.) eksiklik bulunması akdi tamamen yok mu sayar?',
        madhhabNuance: 'Hanefîler bâtıl ile düzeltilebilir fâsid akdi ayırır; Şâfiî, Mâlikî ve Hanbelîler muamelatta ikisini aynı hükümde birleştirir.',
      },
      {
        heading: 'Görmeden Satın Almada Görme Muhayyerliği',
        ruling: 'Alıcının fizikî olarak görmediği malı satın alması ve teslim sonrası cayma hakkı.',
        madhhabNuance: 'Hanefîler akdi sahih sayıp görme muhayyerliği tanır; Mâlikî ve Hanbelîler vasıfla satışı geçerli görür; Şâfiî mezhebi ise görme şartında daha temkinlidir.',
      },
    ],
    madhhabSystematics:
      'Hanefîler ticaret akışkanlığını korumak için istihsan, örf ve fâsid-bâtıl ayrımıyla geniş bir çözüm alanı üretir; Mâlikîler sedd-i zerâi’ ile hileli satışları engeller; Hanbelîler ise "akitlerde ibaha asıldır" kaidesiyle sözleşme şartlarında en geniş serbestiyi tanır.',
    classicalRefs: [
      'Kâsânî, Bedâyiu’s-Sanâyi’, V, 133–312.',
      'Şirbînî, Muğni’l-Muhtâc, II, 322–490.',
      'İbn Rüşd, Bidâyetü’l-Müctehid, II, 125–224.',
      'İbn Kudâme, el-Muğnî, VI, 6–430.',
    ],
    linkedMeseleIds: [
      'bey-bil-vefa',
      'istisna-akdi',
      'vadeli-satis-fiyat-farki',
      'selem-akdi-ve-standart-urun',
      'internetten-alisveris-ve-cayma-hakki',
    ],
    linkedKaideIds: ['kaide-3', 'kaide-32', 'kaide-36', 'kaide-43'],
    linkedUsulIds: ['istihsan', 'orf', 'sedd-i-zerai'],
  },
  {
    id: 'kitabu-l-icare',
    code: 'FUR-08',
    quarter: 'Muâmelât',
    kitabTitle: 'Kitâbü’l-İcâre',
    turkishTitle: 'Kira ve İş Hukuku',
    arabicTitle: 'كتاب الإجارة',
    summary:
      'Bir malın menfaatini (kira) veya bir kimsenin emeğini (iş akdi) belirli bir ücret karşılığında temlik etmeyi düzenleyen sözleşme hukukudur.',
    pillarsOrConditions: [
      'Kiralanan menfaatin veya işin cins, süre ve kapsam bakımından bilinmesi',
      'Ücretin (ecir) malum olması ve işçinin emeğinin karşılığının geciktirilmeden ödenmesi',
      'Ecîr-i hâs (özel çalışan) ile ecîr-i müşterek (serbest usta/yüklenici) tazmin ayrımı',
      'Kiralanan malın teslimi, ayıpsız kullanımı ve olağanüstü mazeretlerle fesih imkânı',
    ],
    subBabs: [
      {
        title: 'İcâretü’l-A’yân (Taşınır ve Taşınmaz Kirası)',
        arabicTitle: 'باب إجارة الأعيان',
        focus: 'Konut, iş yeri, araç ve arazi kirasında bakım sorumluluğu ve alt kira.',
      },
      {
        title: 'İcâretü’l-Eşhâs (İş ve Hizmet Akdi)',
        arabicTitle: 'باب إجارة الأشخاص',
        focus: 'Çalışanın mesai yükümlülüğü, ibadet hakları, ücret adaleti ve iş güvenliği.',
      },
      {
        title: 'Tazmin ve Fesih (Damânü’l-Ecîr ve’l-Özür)',
        arabicTitle: 'باب ضمان الأجير وفسخ الإجارة',
        focus: 'İşçinin veya ustanın elinde telef olan malın tazmini ile mücbir sebeple sözleşme feshi.',
      },
    ],
    keyRulings: [
      {
        heading: 'Taraflardan Birinin Vefatıyla Kira Akdinin Durumu',
        ruling: 'Kiracı veya kiraya verenin ölümü hâlinde kira sözleşmesi sona erer mi yoksa mirasçılara mı geçer?',
        madhhabNuance: 'Hanefîlerde şahsî menfaat bağı sebebiyle kira akdi vefatla sona erer; Cumhur (Şâfiî, Mâlikî, Hanbelî) ise kira akdinin mirasçılara intikal ederek süresince devam edeceğini savunur.',
      },
      {
        heading: 'Olağanüstü Mazeretle (Özür) Kira Feshi',
        ruling: 'İflas, seyahat veya ticaretin durması gibi beklenmedik ağır mazeretlerde kiracının fesih hakkı.',
        madhhabNuance: 'Hanefîler istihsan ve zararın izalesi ilkesiyle mazeret hâlinde fesih hakkı tanır; Cumhur ise akdin bağlayıcılığını koruyup yalnızca kiralanan malın hasarında feshe izin verir.',
      },
      {
        heading: 'İbadet ve Dinî Hizmetler Karşılığı Ücret',
        ruling: 'Kur’an öğretimi, imamlık ve müezzinlik gibi hizmetler için ücret/maaş alınmasının hükmü.',
        madhhabNuance: 'Müteahhirîn Hanefîler ve Cumhur, toplumsal ihtiyaç (hâcet) ve örf gereği vakit tahsisi karşılığında maaş alınmasını caiz görmüştür.',
      },
    ],
    madhhabSystematics:
      'Kira hukukunda Hanefîler menfaatin zamanla parça parça doğduğunu esas alarak özürle fesih ve ölümle sona erme gibi esnek sonuçlara ulaşır; Cumhur ise menfaati akit anında mülkiyete geçen bir hak sayıp sözleşme istikrarını önceler.',
    classicalRefs: [
      'Kâsânî, Bedâyiu’s-Sanâyi’, IV, 173–224.',
      'Şirbînî, Muğni’l-Muhtâc, III, 438–495.',
      'Desûkî, Hâşiyetü’d-Desûkî, IV, 2–55.',
      'İbn Kudâme, el-Muğnî, VIII, 6–130.',
    ],
    linkedMeseleIds: [
      'mesai-saatinde-ibadet-ve-is-hukuku',
      'dijital-varliklar-ve-mal-kavrami',
      'orf-ve-hukumlerin-degismesi',
    ],
    linkedKaideIds: ['kaide-19', 'kaide-36', 'kaide-43'],
    linkedUsulIds: ['istihsan', 'orf', 'mesalih-i-mursele'],
  },
  {
    id: 'kitabu-s-sirket',
    code: 'FUR-09',
    quarter: 'Muâmelât',
    kitabTitle: 'Kitâbü’ş-Şirket ve’l-Mudârebe',
    turkishTitle: 'Şirketler ve Emek-Sermaye Ortaklığı',
    arabicTitle: 'كتاب الشركة والمضاربة',
    summary:
      'Sermaye, emek ve itibar ortaklıklarının (inân, mufâvada, ebdân, vücûh) ve emek-sermaye ortaklığının (mudârebe/kırâd) kuruluş, yönetim ve kâr-zarar paylaşım ilkelerini inceler.',
    pillarsOrConditions: [
      'Ortakların kâr paylarının kesin meblağ değil, oransal (yüzde/kesir) olarak belirlenmesi',
      'Sermaye şirketlerinde zararın her hâlükârda sermaye payları oranında üstlenilmesi',
      'Mudârebede sermayedarın sermaye, girişimcinin emek riskini taşıması',
      'Ortakların birbirine karşı emîn ve vekil sıfatıyla dürüstlük ve hesap verebilirliği',
    ],
    subBabs: [
      {
        title: 'Şirketü’l-İnân ve’l-Mufâvada (Sermaye Ortaklıkları)',
        arabicTitle: 'باب شركة العنان والمفاوضة',
        focus: 'Farklı veya eşit sermaye paylarıyla kurulan ticarî şirketlerin yetki ve sorumlulukları.',
      },
      {
        title: 'Şirketü’l-Ebdân ve’l-Vücûh (Emek ve İtibar Ortaklığı)',
        arabicTitle: 'باب شركة الأبدان والوجوه',
        focus: 'Meslek erbabının ortak iş üstlenmesi ve kredi itibarına dayalı ticari ortaklık.',
      },
      {
        title: 'Mudârebe / Kırâd (Emek-Sermaye Ortaklığı)',
        arabicTitle: 'باب المضاربة (القراض)',
        focus: 'Mutlak ve mukayyed mudârebe, kârın tahakkuku ve sermaye güvenliği.',
      },
      {
        title: 'Müzâraa ve Müsâkât (Tarımsal Ortaklıklar)',
        arabicTitle: 'باب المزارعة والمساقاة',
        focus: 'Arazi sahibi ile çiftçi arasında ürün paylaşımına dayalı zirai ortaklıklar.',
      },
    ],
    keyRulings: [
      {
        heading: 'Kâr Payının Sermaye Oranından Farklı Belirlenmesi',
        ruling: 'Sermayeleri eşit olan ortaklar, daha fazla emek harcayan ortağa daha yüksek kâr oranı tanıyabilir mi?',
        madhhabNuance: 'Hanefî ve Hanbelîler emek farkı sebebiyle kârın sermayeden farklı oranlanmasını caiz görür; Şâfiî ve Mâlikîlerde ise kâr mutlaka sermaye oranına paralel olmalıdır.',
      },
      {
        heading: 'Emek (Ebdân) ve İtibar (Vücûh) Ortaklığının Geçerliliği',
        ruling: 'Sermaye koymaksızın sadece meslekî emek veya ticari itibar üzerinden ortaklık kurulabilir mi?',
        madhhabNuance: 'Hanefî ve Hanbelîler her ikisini, Mâlikîler ebdân ortaklığını caiz görür; Şâfiî mezhebi ise garar gerekçesiyle yalnızca inân şirketini geçerli sayar.',
      },
      {
        heading: 'Mudârebede Sabit Kâr veya Sermaye Garantisi',
        ruling: 'Sermayedara zarar durumunda anapara iadesi veya sabit getiri taahhüt edilebilir mi?',
        madhhabNuance: 'Dört mezhebin ittifakıyla anapara veya sabit kâr garantisi mudârebeyi faizli karza dönüştürdüğünden bâtıldır.',
      },
    ],
    madhhabSystematics:
      'Şirketler hukukunda Hanefî ve Hanbelîler ticaret hayatının çeşitliliğini karşılamak üzere farklı ortaklık türlerine ve esnek kâr dağılımına geniş alan açarken, Şâfiîler mal birleşimini esas alarak garar ihtimalini asgarîde tutar.',
    classicalRefs: [
      'Serahsî, el-Mebsût, XI, 151–220 & XXII, 18–90.',
      'Nevevî, el-Mecmû’, XV, 118–150.',
      'İbn Rüşd, Bidâyetü’l-Müctehid, II, 236–253.',
      'İbn Kudâme, el-Muğnî, VII, 108–190.',
    ],
    linkedMeseleIds: ['mudarebe-ve-zarar-paylasimi', 'bey-bil-vefa', 'vadeli-satis-fiyat-farki'],
    linkedKaideIds: ['kaide-3', 'kaide-8', 'kaide-36', 'kaide-43'],
    linkedUsulIds: ['icma', 'orf', 'istihsan'],
  },
  {
    id: 'kitabu-r-rehn',
    code: 'FUR-10',
    quarter: 'Muâmelât',
    kitabTitle: 'Kitâbü’r-Rehn, el-Kefâle ve’l-Havâle',
    turkishTitle: 'Teminat, Borç ve Alacak Transferi',
    arabicTitle: 'كتاب الرهن والكفالة والحوالة',
    summary:
      'Alacakların teminat altına alınmasını sağlayan rehin (ipotek), kefalet, borç nakli (havale), karz (ödünç) ve borçların değer koruma esaslarını ele alır.',
    pillarsOrConditions: [
      'Rehinde teminat malının satılabilir (mütekavvim) olması ve rehin alacaklısının menfaat yasağı',
      'Kefalette kefilin ödeme gücü ve alacaklıya karşı ek güvence oluşturması',
      'Havalede borcun asıl borçludan üçüncü şahsın zimmetine nakli',
      'Karz-ı hasende (faizsiz ödünç) mislî iade ve menfaat şartı yasağı',
    ],
    subBabs: [
      {
        title: 'Rehn (Taşınır Rehni ve İpotek)',
        arabicTitle: 'باب الرهن',
        focus: 'Kabzın (teslimin) bağlayıcılığı, merhûndan yararlanma yasağı ve rehnin paraya çevrilmesi.',
      },
      {
        title: 'Kefâle ve Damân (Şahsî Teminat)',
        arabicTitle: 'باب الكفالة والضمان',
        focus: 'Mala ve şahsa kefalet, kefalet karşılığı ücret ve banka teminat mektupları.',
      },
      {
        title: 'Havâle ve İbrâ (Borç Nakli ve Aklama)',
        arabicTitle: 'باب الحوالة والإبراء',
        focus: 'Mukayyed/mutlak havale, alacaklı rızası ve modern bankacılık havale işlemleri.',
      },
      {
        title: 'Karz ve Enflasyon Karşısında Borç İfası',
        arabicTitle: 'باب القرض وأداء الديون',
        focus: 'Ödünç verilen paranın vadesinde iadesi ve aşırı değer kaybında adalet dengesi.',
      },
    ],
    keyRulings: [
      {
        heading: 'Rehin Alacaklısının Merhûndan Yararlanması',
        ruling: 'Borcuna karşılık rehin alan kimse, borçlunun izniyle rehinli ev veya araçtan yararlanabilir mi?',
        madhhabNuance: 'Cumhur faizli menfaat şüphesiyle (sedd-i zerâi’) borç kaynaklı rehinde izne rağmen menfaati yasaklar; Hanefîler satım kaynaklı borçlarda izinle cevaz tartışması yapar.',
      },
      {
        heading: 'Kefalet Karşılığı Ücret Alınması',
        ruling: 'Kefil olan kişi veya finans kurumu bu kefalet karşılığında komisyon/ücret talep edebilir mi?',
        madhhabNuance: 'Dört mezhep klasik kefaleti teberru’ sayıp doğrudan ücreti yasaklar; çağdaş kurullar teminat mektuplarında yalnızca fiilî idarî masrafların tahsiline cevaz verir.',
      },
      {
        heading: 'Kâğıt Para Borçlarında Aşırı Enflasyon',
        ruling: 'Uzun vadeli para borçlarında paranın alım gücü aşırı düştüğünde nominal (mislî) bedel mi yoksa değerleme mi esastır?',
        madhhabNuance: 'Ebû Hanîfe ve Cumhur nominal mislîliği korurken, Ebû Yûsuf ve bazı Mâlikî âlimleri aşırı değer kaybında (kıyemîleşme) akit günündeki kıymeti esas almıştır.',
      },
    ],
    madhhabSystematics:
      'Teminat hukukunda dört mezhep alacaklının hakkını güvence altına alırken, rehin ve kefaletin gizli faiz mekanizmasına dönüşmesini engellemek üzere sıkı sedd-i zerâi’ ve menfaat yasağı ilkeleri geliştirmiştir.',
    classicalRefs: [
      'Merğînânî, el-Hidâye, IV, 128–160.',
      'Nevevî, el-Mecmû’, XII, 300–430.',
      'İbn Rüşd, Bidâyetü’l-Müctehid, II, 270–305.',
      'İbn Kudâme, el-Muğnî, VI, 444–540.',
    ],
    linkedMeseleIds: [
      'bey-bil-vefa',
      'enflasyon-ve-borclarin-odenmesi',
      'kredi-karti-ve-puanlar',
    ],
    linkedKaideIds: ['kaide-3', 'kaide-19', 'kaide-20', 'kaide-39'],
    linkedUsulIds: ['sedd-i-zerai', 'istihsan', 'orf'],
  },
  {
    id: 'kitabu-s-sufa',
    code: 'FUR-11',
    quarter: 'Muâmelât',
    kitabTitle: 'Kitâbü’ş-Şuf’a ve’l-Gasb',
    turkishTitle: 'Önalım, Haksız Fiil ve Tazmin Hukuku',
    arabicTitle: 'كتاب الشفعة والغصب والضمان',
    summary:
      'Taşınmazlarda öncelikli satın alma hakkını (şuf’a), başkalarının malına haksız el koymayı (gasb) ve haksız fiilden doğan maddî tazmin sorumluluğunu (damân ve itlâf) düzenler.',
    pillarsOrConditions: [
      'Şuf’anın ortaklık/komşuluk zararını önleme gayesi ve hak düşürücü talep süreleri',
      'Gasbedilen malın aynen iadesi; telef olmuşsa mislîlerde misliyle, kıyemîlerde kıymetiyle tazmini',
      'Doğrudan zarar veren (mübâşir) ile dolaylı sebep olan (mütesebbib) arasındaki kusur ayrımı',
      'Haksız fiilde "zarar izâle olunur" ve "tazminat zarar miktarıncadır" kuralları',
    ],
    subBabs: [
      {
        title: 'Şuf’a (Önalım Hakkı ve Dereceleri)',
        arabicTitle: 'باب الشفعة ومراتبها',
        focus: 'Hisseli ortak, irtifak ortağı ve bitişik komşunun öncelik sırası ve hileli düşürme yasağı.',
      },
      {
        title: 'Gasb ve İtlâf (Haksız El Koyma ve Mala Zarar)',
        arabicTitle: 'باب الغصب والإتلاف',
        focus: 'Haksız zilyedin sorumluluğu, değer artışları ve mülkiyetin korunması.',
      },
      {
        title: 'Mübâşeret ve Tesebbüb (Tazmin Sorumluluğu)',
        arabicTitle: 'باب الضمان بالمباشرة والتسبب',
        focus: 'Doğrudan fiil ile dolaylı sebep arasındaki kusur ve illiyet bağı ölçütleri.',
      },
    ],
    keyRulings: [
      {
        heading: 'Gasbedilen Malın Menfaatlerinin (Ecr-i Misil) Tazmini',
        ruling: 'Başkasının evini veya aracını haksız kullanan gâsıp, malı iade etmenin yanında kira bedeli de öder mi?',
        madhhabNuance: 'Şâfiî, Mâlikî ve Hanbelîlerde menfaat mütekavvim mal olduğundan ecr-i misil tazmini gerekir; klasik Hanefî görüşünde vakıf/yetim malı ve kiralık mülkler dışında tazmin gerekmez.',
      },
      {
        heading: 'Komşunun Şuf’a (Önalım) Hakkı',
        ruling: 'Sınırları ayrılmış müstakil bir taşınmaz satıldığında bitişik komşunun öncelik hakkı var mıdır?',
        madhhabNuance: 'Hanefîler bitişik komşuya üçüncü derecede şuf’a tanır; Şâfiî, Mâlikî ve Hanbelîler bunu yalnızca hisseli ortakla sınırlar.',
      },
      {
        heading: 'Zarar Verenin Kasıt Olmasa da Tazminle Yükümlülüğü',
        ruling: 'Hata veya dalgınlıkla başkasının malını kıran kimse maddî zararı tazmin eder mi?',
        madhhabNuance: 'Dört mezhebin ittifakıyla doğrudan itlâfta (mübâşeret) kasıt ve cezaî ehliyet aranmaksızın malî tazmin (damân) gerekir.',
      },
    ],
    madhhabSystematics:
      'Eşya ve tazminat hukukunda Mecelle’nin de esas aldığı "zarar izâle olunur" ve "mübâşir müteammid olmasa da zâmindir" ilkeleri etrafında mülkiyet güvenliği korunur; menfaatin mal sayılıp sayılmaması Hanefîler ile Cumhur arasındaki en belirgin farktır.',
    classicalRefs: [
      'Kâsânî, Bedâyiu’s-Sanâyi’, V, 4–30 & VII, 143–175.',
      'Nevevî, el-Mecmû’, XIV, 283–350.',
      'İbn Rüşd, Bidâyetü’l-Müctehid, II, 254–318.',
      'İbn Kudâme, el-Muğnî, VII, 360–455.',
    ],
    linkedMeseleIds: ['sufa-hakki-ve-komsuluk', 'dijital-varliklar-ve-mal-kavrami'],
    linkedKaideIds: ['kaide-19', 'kaide-20', 'kaide-27'],
    linkedUsulIds: ['sunnet', 'kiyas', 'mesalih-i-mursele'],
  },
  {
    id: 'kitabu-l-vakf',
    code: 'FUR-12',
    quarter: 'Muâmelât',
    kitabTitle: 'Kitâbü’l-Vakf, el-Hibe ve’l-Vekâlet',
    turkishTitle: 'Teberru’, Vakıf ve Temsil Hukuku',
    arabicTitle: 'كتاب الوقف والهبة والوكالة',
    summary:
      'İslam medeniyetinin sivil toplum ve hayır omurgasını kuran vakıf hukukunu, karşılıksız bağışları (hibe/sadaka), vekâleti ve dayanışma esaslı teberru’ fonlarını inceler.',
    pillarsOrConditions: [
      'Vakfın ebedîlik (te’bîd), malın alım-satımdan çıkarılması ve menfaatinin hayra tahsisi',
      'Vakfedenin meşru şartlarına (şart-ı vâkıf) riayet ilkesi',
      'Hibede mülkiyetin geçişi için kabz (teslim) şartı ve bağıştan dönmenin sınırları',
      'Vekilin müvekkil adına tasarruf sınırları ve temsil yetkisinin sona ermesi',
    ],
    subBabs: [
      {
        title: 'Vakf (Hayrî, Zürrî ve Para Vakıfları)',
        arabicTitle: 'باب الوقف',
        focus: 'Vakfın bağlayıcılığı, menkul ve nakit para vakıflarının meşruiyeti, mütevellî yönetimi.',
      },
      {
        title: 'Hibe ve Ömrâ (Karşılıksız Bağış)',
        arabicTitle: 'باب الهبة والصدقة',
        focus: 'Çocuklar arasında bağışta adalet, kabz şartı ve hibeden rücû engelleri.',
      },
      {
        title: 'Vekâlet ve Teberru’ Fonları',
        arabicTitle: 'باب الوكالة والالتزام بالتبرع',
        focus: 'Ücretli/ücretsiz vekâlet, teberru’ taahhüdünün bağlayıcılığı ve tekâfül modeli.',
      },
    ],
    keyRulings: [
      {
        heading: 'Vakfın Bağlayıcılığı (Lüzûm)',
        ruling: 'Kişi malını vakfettiğini beyan ettiğinde bundan tek taraflı dönebilir mi?',
        madhhabNuance: 'İmâmeyn (Ebû Yûsuf ve Muhammed), Şâfiî, Mâlikî ve Hanbelîlere göre vakıf derhal bağlayıcıdır; Ebû Hanîfe’ye göre ise hâkim kararı veya vasiyetle kesinleşir.',
      },
      {
        heading: 'Menkul ve Nakit Para Vakıfları',
        ruling: 'Taşınmaz dışında kitap, alet veya nakit para vakfedilebilir mi?',
        madhhabNuance: 'Mâlikîler ve Osmanlı devri Hanefî uleması (İmam Züfer görüşü ve teamül gereği) para vakıflarını caiz görmüştür; klasik Şâfiî görüşü ise tüketilmeden menfaat veren mallarla sınırlar.',
      },
      {
        heading: 'Çocuklar Arasında Hibede Eşitlik',
        ruling: 'Ebeveynin sağlığında çocuklarından birine diğerlerinden fazla mal bağışlamasının hükmü.',
        madhhabNuance: 'Hanbelîlerde eşitlik vaciptir; Hanefî, Şâfiî ve Mâlikîlerde ise haklı bir ihtiyaç/ilim sebebi yoksa ayrım yapmak mekruhtur.',
      },
    ],
    madhhabSystematics:
      'Vakıf ve teberru’ hukukunda Mâlikî mezhebi "süreli vakıf", "para vakfı" ve "teberru’ taahhüdünün bağlayıcılığı" ilkeleriyle en geniş esnekliği sunar; bu miras bugün katılım sigortacılığı (tekâfül) ve modern hayır fonlarına hukukî zemin oluşturur.',
    classicalRefs: [
      'Merğînânî, el-Hidâye, III, 13–24 & III, 212.',
      'Şirbînî, Muğni’l-Muhtâc, III, 522–560.',
      'Desûkî, Hâşiyetü’d-Desûkî, IV, 75–115.',
      'İbn Kudâme, el-Muğnî, VIII, 184–265.',
    ],
    linkedMeseleIds: ['sigorta-garar-ve-tekaful', 'zekatta-temlik-sarti'],
    linkedKaideIds: ['kaide-2', 'kaide-3', 'kaide-36', 'kaide-58'],
    linkedUsulIds: ['istihsan', 'mesalih-i-mursele', 'orf'],
  },

  // ======================== III. MÜNÂKEHÂT ========================
  {
    id: 'kitabu-n-nikah',
    code: 'FUR-13',
    quarter: 'Münâkehât',
    kitabTitle: 'Kitâbü’n-Nikâh',
    turkishTitle: 'Evlenme Hukuku',
    arabicTitle: 'كتاب النكاح',
    summary:
      'Ailenin hukukî temelini kuran nikâh akdinin rükünlerini, velâyet ve şahitlik şartlarını, mehir haklarını, küfüv (denklik) ölçütlerini ve sürekli-geçici evlenme engellerini düzenler.',
    pillarsOrConditions: [
      'Tarafların (veya velî/vekillerinin) açık icap ve kabulü ile rıza bütünlüğü',
      'Akdin aleniyetini sağlayan en az iki şahit veya ilan şartı',
      'Kadının şahsî malî güvencesi olan mehir (müsemmâ veya mehr-i misil)',
      'Kan, sıhriyet ve süt akrabalığından doğan ebedî veya geçici evlenme engellerinin bulunmaması',
    ],
    subBabs: [
      {
        title: 'Velâyet ve Kefâet (Velî İzni ve Denklik)',
        arabicTitle: 'باب الولاية والكفاءة',
        focus: 'Bâliğa kadının kendi başına nikâh akdedebilmesi, velînin itiraz hakkı ve denklik.',
      },
      {
        title: 'Muharremât (Evlenme Engelleri)',
        arabicTitle: 'باب المحرمات من النساء',
        focus: 'Nesep, hısımlık, süt akrabalığı ve din farkından doğan evlenme yasakları.',
      },
      {
        title: 'Mehir ve Nikâhta İleri Sürülen Şartlar',
        arabicTitle: 'باب المهر والشروط في النكاح',
        focus: 'Muaccel/müeccel mehir, halvet-i sahîha ve eşlerin evlilik sözleşmesine koyduğu ek şartlar.',
      },
    ],
    keyRulings: [
      {
        heading: 'Nikâhta Velînin İzni',
        ruling: 'Reşit ve akıllı bir kadının velîsinin izni olmadan yaptığı nikâh akdi sahih midir?',
        madhhabNuance: 'Şâfiî, Mâlikî ve Hanbelîlerde velî rükün/sıhhat şartıdır; Hanefîlerde reşit kadın kendi nikâhını kıyabilir (küfüv dışı evlilikte velînin itiraz hakkı saklıdır).',
      },
      {
        heading: 'Nikâh Sözleşmesine Ek Şartlar Konulması',
        ruling: 'Kadının eşine ikinci evlilik yapmama veya belirli bir şehirde oturma şartı koşmasının geçerliliği.',
        madhhabNuance: 'Hanbelî mezhebi bu tür meşru şartları bağlayıcı kabul eder ve ihlalinde kadına fesih hakkı tanır; Hanefî ve Şâfiîlerde nikâh sahih, ek şart bağlayıcı değildir.',
      },
      {
        heading: 'Şahitlik ile İlan (Aleniyet) Arasındaki İlişki',
        ruling: 'Nikâhın gizli kalmasını önleyen temel unsur iki şahit mi yoksa düğün ilanı mıdır?',
        madhhabNuance: 'Hanefî, Şâfiî ve Hanbelîlerde akit meclisinde iki şahit şarttır; Mâlikîlerde şahitlik düğün öncesinde duyuru (ilan) ile tamamlanır.',
      },
    ],
    madhhabSystematics:
      'Evlenme hukukunda Hanefîler kadının hukukî fiil ehliyetini malî akitlerdeki ehliyetine kıyas ederek en geniş bireysel iradeyi tanır; Mâlikîler aleniyet ve aile maslahatını, Hanbelîler ise nikâh içi şartların bağlayıcılığını öne çıkarır.',
    classicalRefs: [
      'Kâsânî, Bedâyiu’s-Sanâyi’, II, 229–332.',
      'Şirbînî, Muğni’l-Muhtâc, IV, 208–380.',
      'İbn Rüşd, Bidâyetü’l-Müctehid, II, 4–58.',
      'İbn Kudâme, el-Muğnî, IX, 340–510.',
    ],
    linkedMeseleIds: ['nikahta-velinin-izni', 'sut-akrabaligi-ve-emzirme-sayisi', 'evlilikte-maddi-sorumluluk-ve-nafaka'],
    linkedKaideIds: ['kaide-2', 'kaide-3', 'kaide-36'],
    linkedUsulIds: ['kitap', 'sunnet', 'kiyas'],
  },
  {
    id: 'kitabu-t-talak',
    code: 'FUR-14',
    quarter: 'Münâkehât',
    kitabTitle: 'Kitâbü’t-Talâk ve’l-Hul’',
    turkishTitle: 'Evliliğin Sona Ermesi ve Boşanma Hukuku',
    arabicTitle: 'كتاب الطلاق والخلع والعدة',
    summary:
      'Sünnî ve bid’î boşama, ric’î-bâin talâk ayrımı, şarta bağlı (ta’lîkî) talâk, kadının bedel karşılığı anlaşmalı ayrılması (hul’/muhâlea), hâkim kararıyla tefrîk ve iddet hükümlerini inceler.',
    pillarsOrConditions: [
      'Boşamanın öfke ve keyfîlikten korunarak aşamalı (sünnî) ve dönüşlü (ric’î) yürütülmesi',
      'Boşama ehliyeti: Akıl, buluğ ve zorlama (ikrah) altında olmama',
      'Kadının anlaşmalı boşanma (hul’) ve zarar/geçimsizlik hâlinde yargısal tefrîk hakkı',
      'Evliliğin sona ermesinden sonra nesep koruması ve barışma imkânı sağlayan iddet süresi',
    ],
    subBabs: [
      {
        title: 'Sünnî ve Bid’î Talâk (Üç Talâk Meselesi)',
        arabicTitle: 'باب طلاق السنة والبدعة',
        focus: 'Temizlik döneminde tek talâk usûlü ve aynı mecliste verilen üç talâkın hükmü.',
      },
      {
        title: 'Ta’lîk ve Tefvîz-i Talâk (Şartlı ve Yetkili Boşama)',
        arabicTitle: 'باب تعليق الطلاق وتفويضه',
        focus: 'Yemin maksatlı şartlı boşama ve kadına boşama yetkisi devri.',
      },
      {
        title: 'Hul’ (Muhâlea) ve Kazâî Tefrîk',
        arabicTitle: 'باب الخلع والتفريق القضائي',
        focus: 'Şiddetli geçimsizlik (şikâk), nafaka kesilmesi, kayıplık veya kusur sebebiyle hâkim boşaması.',
      },
      {
        title: 'Ric’at ve İddet',
        arabicTitle: 'باب الرجعة والعدة',
        focus: 'Dönüş hakkı, boşanma ve vefat iddetleri ile iddet nafakası.',
      },
    ],
    keyRulings: [
      {
        heading: 'Zorlama (İkrah) Altında Verilen Talâk',
        ruling: 'Ciddî tehdit ve baskı altında eşini boşamaya zorlanan kocanın talâkı geçerli midir?',
        madhhabNuance: 'Şâfiî, Mâlikî ve Hanbelîlerde rıza yokluğu sebebiyle geçersizdir; klasik Hanefî görüşünde ise kazaen geçerli sayılmıştır (modern kanunlar Cumhur görüşünü esas alır).',
      },
      {
        heading: 'Geçimsizlik ve Zarar Sebebiyle Kadının Boşanma Talebi',
        ruling: 'Eşinden maddî veya manevî zarar gören kadın hâkimden evliliğin feshini isteyebilir mi?',
        madhhabNuance: 'Mâlikî mezhebi hakem kurulu (Nisâ 4/35) ve zararın izalesi ilkesiyle en geniş yargısal tefrîk yetkisini tanır; Osmanlı Hukuk-ı Aile Kararnamesi de bu yöntemi benimsemiştir.',
      },
      {
        heading: 'Tek Mecliste Üç Talâk ve Şartlı Talâk',
        ruling: 'Tek seferde üç talâk telaffuzu veya yemin kastıyla şarta bağlı boşamanın sonucu.',
        madhhabNuance: 'Dört mezhep cumhuru lafzı geçerli sayarken, İbn Teymiyye ve çağdaş aile hukuku kurulları niyet/yemin kefareti ve tek ric’î talâk görüşünü tercih etmiştir.',
      },
    ],
    madhhabSystematics:
      'Boşanma hukukunda Hanefîler lafzın kesinliğine, Mâlikîler ise evlilikte zararın giderilmesine ve yargısal hakemlik kurumuna ağırlık verir; çağdaş Müslüman aile hukukları bu dört birikimi uzlaştırarak aileyi koruyan seçmeci çözümler üretmiştir.',
    classicalRefs: [
      'Merğînânî, el-Hidâye, I, 224–278.',
      'Nevevî, el-Mecmû’, XVII, 90–260.',
      'İbn Rüşd, Bidâyetü’l-Müctehid, II, 60–112.',
      'İbn Kudâme, el-Muğnî, X, 320–560.',
    ],
    linkedMeseleIds: ['sartli-ve-taliki-talak', 'uc-talakin-tek-lafizla-verilmesi'],
    linkedKaideIds: ['kaide-2', 'kaide-3', 'kaide-19', 'kaide-20'],
    linkedUsulIds: ['kitap', 'sunnet', 'mesalih-i-mursele'],
  },
  {
    id: 'kitabu-r-rada',
    code: 'FUR-15',
    quarter: 'Münâkehât',
    kitabTitle: 'Kitâbü’r-Radâ’, en-Nafaka ve’l-Hidâne',
    turkishTitle: 'Süt Akrabalığı, Nafaka ve Çocuk Bakımı',
    arabicTitle: 'كتاب الرضاع والنفقة والحضانة',
    summary:
      'Aile içi malî dayanışmayı (eş, çocuk ve ebeveyn nafakası), mal ayrılığı rejimini, süt akrabalığının hukukî sonuçlarını ve ayrılık hâlinde çocuğun bakım-gözetim (hidâne) haklarını düzenler.',
    pillarsOrConditions: [
      'Evlilik içinde kadının şahsî malvarlığı bağımsızlığı (mal ayrılığı rejimi)',
      'Eşin ve küçük çocukların gıda, giyim ve mesken ihtiyacının (nafaka) örfe göre karşılanması',
      'Süt akrabalığında iki yaş sınırı ve evlenme engeli doğuran emzirme ölçüsü',
      'Hidânede çocuğun üstün menfaati (maslahatü’l-mahdûn) ve ebeveyn gözetimi',
    ],
    subBabs: [
      {
        title: 'Radâ’ (Süt Akrabalığı ve Emzirme Süresi)',
        arabicTitle: 'باب الرضاع',
        focus: 'Haramlık doğuran emzirme sayısı, süre sınırı ve süt bankası tartışmaları.',
      },
      {
        title: 'Nafakatü’z-Zevce ve’l-Ekârib (Aile ve Akraba Nafakası)',
        arabicTitle: 'باب النفقات',
        focus: 'Evlilik nafakası, kadının kendi kazancının mülkiyeti ve muhtaç ana-baba nafakası.',
      },
      {
        title: 'Hidâne (Çocuğun Bakım ve Terbiyesi)',
        arabicTitle: 'باب الحضانة',
        focus: 'Boşanma sonrası çocuğun annede kalma süresi, yaş sınırları ve velînin görüşme hakkı.',
      },
    ],
    keyRulings: [
      {
        heading: 'Evlilikte Nafaka Miktarının Ölçüsü',
        ruling: 'Eş nafakası kocanın gelir durumuna göre mi yoksa her iki eşin sosyal konumuna göre mi takdir edilir?',
        madhhabNuance: 'Şâfiî ve Mâlikîler yalnızca kocanın malî gücünü, Hanbelîler ve Hanefîlerde müftâ bih görüş ise her iki eşin hâlini birlikte dikkate alır.',
      },
      {
        heading: 'Birikmiş Geçmiş Nafakanın Düşüp Düşmemesi',
        ruling: 'Kocanın zamanında ödemediği geçmiş nafaka borcu mahkeme kararı olmasa da borç olarak kalır mı?',
        madhhabNuance: 'Cumhur (Şâfiî, Mâlikî, Hanbelî) geçmiş nafakayı düşmeyen sabit borç sayar; Hanefîlerde ise hâkim takdiri veya rızalı anlaşma olmadıkça zamanla düşer.',
      },
      {
        heading: 'Hidâne (Anne Bakımı) Yaş Sınırı',
        ruling: 'Ayrılık hâlinde çocuk kaç yaşına kadar annenin bakımında kalır?',
        madhhabNuance: 'Hanefîlerde erkek çocuk 7, kız çocuk 9 yaşına kadar; Şâfiîlerde 7 yaşında çocuğa seçim hakkı; Mâlikîlerde kız evleninceye, erkek buluğa kadar annede kalır.',
      },
    ],
    madhhabSystematics:
      'Aile içi bakım ve nafaka hukukunda dört mezhep de kadının kendi malvarlığı üzerindeki mutlak mülkiyetini korur; çocuk bakımında (hidâne) ise yaş sınırları değişkenlik gösterse de nihai ölçüt her zaman çocuğun bedensel ve ahlâkî üstün yararıdır.',
    classicalRefs: [
      'Kâsânî, Bedâyiu’s-Sanâyi’, IV, 5–45.',
      'Şirbînî, Muğni’l-Muhtâc, V, 118–205.',
      'Desûkî, Hâşiyetü’d-Desûkî, II, 508–540.',
      'İbn Kudâme, el-Muğnî, XI, 310–425.',
    ],
    linkedMeseleIds: ['evlilikte-maddi-sorumluluk-ve-nafaka', 'sut-akrabaligi-ve-emzirme-sayisi'],
    linkedKaideIds: ['kaide-4', 'kaide-20', 'kaide-36'],
    linkedUsulIds: ['kitap', 'orf', 'mesalih-i-mursele'],
  },
  {
    id: 'kitabu-l-feraiz',
    code: 'FUR-16',
    quarter: 'Münâkehât',
    kitabTitle: 'Kitâbü’l-Ferâiz ve’l-Vesâyâ',
    turkishTitle: 'Miras ve Vasiyet Hukuku',
    arabicTitle: 'كتاب الفرائض والوصايا',
    summary:
      'Kur’ân-ı Kerîm’de payları bizzat takdir edilen miras hukukunu (ashâbü’l-ferâiz, asabe, zevü’l-erhâm, avl, red) ve terekenin üçte biriyle sınırlı vasiyet tasarruflarını inceleyen matematiksel fıkıh dalıdır.',
    pillarsOrConditions: [
      'Tereke sırası: Techîz-tekfîn, borçların ödenmesi, üçte bire kadar vasiyet, ardından miras taksimi',
      'Kur’an’da belirlenen altı kesirli pay (1/2, 1/4, 1/8, 2/3, 1/3, 1/6)',
      'Miras engelleri: Murisi kasten öldürme ve din ayrılığı',
      'Vasiyetin terekenin 1/3’ünü aşmaması ve diğer mirasçıların izni olmadan mirasçıya yapılmaması',
    ],
    subBabs: [
      {
        title: 'Ashâbü’l-Ferâiz ve Asabe',
        arabicTitle: 'باب أصحاب الفروض والعصبات',
        focus: 'Eş, ana-baba, çocuklar ve kardeşlerin sabit payları ile asabe öncelik sırası.',
      },
      {
        title: 'Hacb, Avl ve Red',
        arabicTitle: 'باب الحجب والعول والرد',
        focus: 'Yakın mirasçının uzağı düşürmesi, paylar toplamı 1’i aştığında (avl) veya eksik kaldığında (red) dengeleme.',
      },
      {
        title: 'Zevü’l-Erhâm (Diğer Kan Hısımları)',
        arabicTitle: 'باب ذوي الأرحام',
        focus: 'Asabe ve farz sahibi kalmadığında kızın çocukları, teyze ve dayı gibi akrabaların mirasçılığı.',
      },
      {
        title: 'Vesâyâ (Vasiyet ve Vacip Vasiyet)',
        arabicTitle: 'باب الوصايا',
        focus: 'Terekenin üçte biri sınırı, hayır vasiyetleri ve yetim torunlar için modern vacip vasiyet uygulaması.',
      },
    ],
    keyRulings: [
      {
        heading: 'Zevü’l-Erhâm’ın Mirasçılığı',
        ruling: 'Farz sahibi ve asabe mirasçı bulunmadığında tereke uzak kan akrabalarına mı yoksa devlet hazinesine (beytülmâl) mi kalır?',
        madhhabNuance: 'Hanefî ve Hanbelîlerde (ve müteahhirîn Şâfiî/Mâlikî tercihinde) zevü’l-erhâm hazineden önceliklidir; erken Şâfiî/Mâlikî görüşünde düzenli beytülmâle intikal eder.',
      },
      {
        heading: 'Dedeyle Birlikte Kardeşlerin Mirası',
        ruling: 'Baba hayatta değilken dede, ölenin kardeşlerini mirastan tamamen düşürür (hacb) mü yoksa paylaşır mı?',
        madhhabNuance: 'Ebû Hanîfe’ye göre dede baba hükmündedir ve kardeşleri tamamen hacbeder; İmâmeyn, Şâfiî, Mâlikî ve Hanbelîlere göre ise dede kardeşlerle birlikte mirasa katılır.',
      },
      {
        heading: 'Mirasçıya Vasiyetin Geçerliliği',
        ruling: 'Kişinin mirasçılarından birine diğerlerinden fazla pay bırakmak için yaptığı vasiyet geçerli midir?',
        madhhabNuance: 'Dört mezhebin ittifakıyla "Mirasçıya vasiyet yoktur" hadisi gereği diğer mirasçılar vefattan sonra icazet vermedikçe geçersizdir.',
      },
    ],
    madhhabSystematics:
      'Ferâiz ilmi, nassların en kesin ve kat’î olduğu alan olduğu için mezhepler arasında büyük oranda ittifak vardır; farklar esasen dede-kardeş ilişkisi, zevü’l-erhâm ve beytülmâl sıralamasında yoğunlaşır.',
    classicalRefs: [
      'Serahsî, el-Mebsût, XXIX, 136–210.',
      'Şirbînî, Muğni’l-Muhtâc, IV, 3–130.',
      'İbn Rüşd, Bidâyetü’l-Müctehid, II, 340–375.',
      'İbn Kudâme, el-Muğnî, IX, 4–170.',
    ],
    linkedMeseleIds: ['evlilikte-maddi-sorumluluk-ve-nafaka'],
    linkedKaideIds: ['kaide-2', 'kaide-4', 'kaide-58'],
    linkedUsulIds: ['kitap', 'sunnet', 'icma'],
  },

  // ======================== IV. UKÛBÂT, KAZÂ VE SİYER ========================
  {
    id: 'kitabu-l-cinayat',
    code: 'FUR-17',
    quarter: 'Ukûbât ve Kazâ',
    kitabTitle: 'Kitâbü’l-Cinâyât ve’d-Diyât',
    turkishTitle: 'Can ve Beden Dokunulmazlığı Hukuku',
    arabicTitle: 'كتاب الجنايات والديات',
    summary:
      'İnsan hayatına ve beden bütünlüğüne yönelik kasıtlı, kasta benzer (şibh-i amd) ve taksirli (hatâen) saldırıların cezaî ve malî sonuçlarını, kısas, diyet, af ve tıbbî mesuliyet sınırlarını düzenler.',
    pillarsOrConditions: [
      'Kasıtlı öldürmede kısas, diyet veya karşılıksız af (sulh) mekanizması',
      'Taksirli (hatâ) fiillerde kısas yerine diyet ve kefaret ile âkıle (sosyal dayanışma) paylaşımı',
      'Meşru müdafaa (def’-i sâil) ve zaruret hâllerinde cezaî sorumluluğun kalkması',
      'Tıbbî müdahalelerde ehliyet, hasta rızası ve tıp standartlarına uygunluk ölçütü',
    ],
    subBabs: [
      {
        title: 'Kısas ve Kasıt Dereceleri (Amd, Şibh-i Amd, Hatâ)',
        arabicTitle: 'باب القصاص وأنواع القتل',
        focus: 'Suçta kastın tespiti, öldürme aleti ölçütü ve mağdur yakınlarının af hakkı.',
      },
      {
        title: 'Diyât, Erş ve Âkıle (Maddî Tazmin ve Dayanışma)',
        arabicTitle: 'باب الديات والعاقلة',
        focus: 'Hayat ve uzuv kayıplarında diyet ölçüleri ile hatâen suçlarda toplumsal tazmin dayanışması.',
      },
      {
        title: 'Tıbbî Müdahale ve Hekim Mesuliyeti',
        arabicTitle: 'باب ضمان الطبيب والجناية على الأعضاء',
        focus: 'Ehliyetli hekimin hasta izniyle yaptığı müdahalelerde kusursuzluğun sınırları ve organ dokunulmazlığı.',
      },
    ],
    keyRulings: [
      {
        heading: 'Ehliyetli Hekimin Tıbbî Müdahalede Sorumluluğu',
        ruling: 'Tıbbî bilgisi yeterli bir hekim, hasta izni ve meslek kuralları içinde müdahale ettiğinde beklenmeyen zarardan sorumlu olur mu?',
        madhhabNuance: 'Dört mezhebin ittifakıyla ehliyet, izin ve özen şartlarına uyan hekim tazminle sorumlu tutulmaz; ehliyetsiz veya kusurlu müdahalede ise diyet/tazminat gerekir.',
      },
      {
        heading: 'Bir Kişinin Öldürülmesine Birden Fazla Failin İştiraki',
        ruling: 'Birden çok kişi kasten tek bir insanı öldürmeye katılırsa hepsine kısas uygulanır mı?',
        madhhabNuance: 'Hz. Ömer’in uygulamasına dayanarak dört mezhebin tamamı toplu cinayetlerin önlenmesi için bütün kasıtlı faillere kısas uygulanacağına hükmetmiştir.',
      },
      {
        heading: 'Kasten Öldürmede Kefaret',
        ruling: 'Kısastan affedilen kasıtlı öldürme failinin ayrıca dinî kefaret yükümlülüğü var mıdır?',
        madhhabNuance: 'Şâfiî mezhebi evleviyet kıyasıyla kefaret gerekir der; Hanefî, Mâlikî ve Hanbelîlerde ise kefaret yalnızca hatâen öldürmeye mahsustur.',
      },
    ],
    madhhabSystematics:
      'Cinâyât hukukunda insan hayatının dokunulmazlığı (hıfzü’n-nefs) en üst değer olarak korunurken, mağdur yakınlarına af ve sulh imkânı tanınarak onarıcı adalet ile caydırıcılık dengelenir.',
    classicalRefs: [
      'Kâsânî, Bedâyiu’s-Sanâyi’, VII, 233–315.',
      'Şirbînî, Muğni’l-Muhtâc, V, 210–390.',
      'İbn Rüşd, Bidâyetü’l-Müctehid, II, 396–430.',
      'İbn Kudâme, el-Muğnî, XI, 440–580.',
    ],
    linkedMeseleIds: ['organ-ve-doku-nakli', 'zaruret-ve-tibbi-mudahale', 'sigorta-garar-ve-tekaful'],
    linkedKaideIds: ['kaide-19', 'kaide-21', 'kaide-22', 'kaide-27'],
    linkedUsulIds: ['kitap', 'sunnet', 'mesalih-i-mursele'],
  },
  {
    id: 'kitabu-l-hudud',
    code: 'FUR-18',
    quarter: 'Ukûbât ve Kazâ',
    kitabTitle: 'Kitâbü’l-Hudûd ve’t-Ta’zîr',
    turkishTitle: 'Kamu Cezaları ve Ta’zîr Hukuku',
    arabicTitle: 'كتاب الحدود والتعزير',
    summary:
      'Kamu düzenini, namusu, mülkiyeti ve aklı korumaya yönelik nassla belirli had cezalarının son derece ağır ispat şartlarını, şüpheyle düşme kuralını ve hâkim takdirine bağlı ta’zîr yaptırımlarını inceler.',
    pillarsOrConditions: [
      '“Hadleri şüphelerle düşürünüz” (İdre’ü’l-hudûde bi’ş-şübehât) temel ceza hukuku ilkesi',
      'Hadlerin yalnızca meşru yargı otoritesi (devlet mahkemesi) tarafından infaz edilebilmesi',
      'Suçta ve cezada şahsîlik, ikrardan rücû hakkı ve özel hayatın gizliliğinin (tecessüs yasağı) korunması',
      'Hâkimin suçun ağırlığına ve ıslah maslahatına göre belirlediği esnek ta’zîr sistemi',
    ],
    subBabs: [
      {
        title: 'Şüphe ile Hadlerin Düşmesi (Dera’ü’l-Hudûd)',
        arabicTitle: 'باب درء الحدود بالشبهات',
        focus: 'Hüküm, fiil veya mülkiyet şüphesinin had cezasını düşürmesi ve suçsuzluk karinesi.',
      },
      {
        title: 'Sirkat, Kazif ve Şürb (Mülkiyet, İtibar ve Akıl Koruması)',
        arabicTitle: 'باب السرقة والقذف والشرب',
        focus: 'Hırsızlıkta nisap ve koruma (hırz) şartı, iftira cezası ve sarhoş edicilerin hükmü.',
      },
      {
        title: 'Ta’zîr ve Islah Yaptırımları',
        arabicTitle: 'باب التعزير',
        focus: 'Kamu yararı ve caydırıcılık ölçütlerine göre kınama, para cezası, hapis ve meslekten men.',
      },
    ],
    keyRulings: [
      {
        heading: 'Kıtlık ve Açlık Zaruretinde Hırsızlık Haddinin Düşmesi',
        ruling: 'Hayatta kalmak için yiyecek almak zorunda kalan kimseye had uygulanır mı?',
        madhhabNuance: 'Hz. Ömer’in kıtlık yılı uygulamasına dayanarak dört mezhebin ittifakıyla zaruret şüphesi haddi tamamen düşürür.',
      },
      {
        heading: 'İkrardan Rücû (İtiraftan Vazgeçme)',
        ruling: 'Sırf kendi ikrarıyla hakkında had hükmolunan kimse infazdan önce itirafından dönerse ne olur?',
        madhhabNuance: 'Hanefî, Şâfiî ve Hanbelîlerde rücû şüphe doğurduğundan had düşer; Mâlikîlerde makul bir şüphe açıklaması aranır.',
      },
      {
        heading: 'Malî (Para) Cezası ile Ta’zîr',
        ruling: 'Kamu düzenini ihlal eden fiillerde ta’zîr olarak idarî para cezası kesilebilir mi?',
        madhhabNuance: 'Ebû Yûsuf, Mâlikîler ve İbn Teymiyye/İbn Kayyim kamu maslahatına uygun malî ta’zîri caiz görür; bazı klasik fakihler ise kötüye kullanım endişesiyle çekinceli yaklaşır.',
      },
    ],
    madhhabSystematics:
      'İslam ceza hukukunun en ayırt edici özelliği, had cezalarının uygulanmasını neredeyse imkânsızlaştıracak düzeyde ağır ispat şartlarına ve şüpheyle düşme kuralına bağlayıp, gündelik yargılamayı esnek ve ıslah edici ta’zîr mekanizmasına bırakmasıdır.',
    classicalRefs: [
      'Kâsânî, Bedâyiu’s-Sanâyi’, VII, 33–95.',
      'Nevevî, el-Mecmû’, XX, 3–180.',
      'İbn Rüşd, Bidâyetü’l-Müctehid, II, 431–460.',
      'İbn Kudâme, el-Muğnî, XII, 300–525.',
    ],
    linkedMeseleIds: ['zaruret-ve-tibbi-mudahale', 'orf-ve-hukumlerin-degismesi'],
    linkedKaideIds: ['kaide-4', 'kaide-8', 'kaide-21', 'kaide-58'],
    linkedUsulIds: ['istishab', 'mesalih-i-mursele', 'sedd-i-zerai'],
  },
  {
    id: 'kitabu-l-kaza',
    code: 'FUR-19',
    quarter: 'Ukûbât ve Kazâ',
    kitabTitle: 'Kitâbü’l-Kazâ ve’ş-Şehâdât',
    turkishTitle: 'Yargılama Usûlü ve İspat Hukuku',
    arabicTitle: 'كتاب القضاء والدعاوى والبينات',
    summary:
      'Hâkimlik (kadılık) ehliyeti ve tarafsızlık adabını, dava şartlarını, ispat yükünü (beyyine, ikrar, yemin, karine ve yazılı belge) ile tahkîm (hakemlik) kurumunu düzenler.',
    pillarsOrConditions: [
      '“Beyyine müddeîye, yemin münkire aittir” temel ispat yükü dağılımı',
      'Hâkimin taraflar arasında mutlak eşitlik ve tarafsızlık (âdâbü’l-kâdî) ilkesi',
      'İspat vasıtaları: Şahitlik, ikrar, yemin, yazılı belge, bilirkişi ve kuvvetli karineler',
      'Tarafların rızasıyla sulh ve tahkîm (özel hakemlik) yoluyla uyuşmazlık çözümü',
    ],
    subBabs: [
      {
        title: 'Âdâbü’l-Kâdî (Hâkimlik Adabı ve Tarafsızlık)',
        arabicTitle: 'باب آداب القاضي',
        focus: 'Hâkimin hediye yasağı, öfkeliyken hüküm vermemesi ve iki tarafı dinlemeden karar almaması.',
      },
      {
        title: 'Da’vâ ve İspat Yükü (Beyyine ve Yemin)',
        arabicTitle: 'باب الدعوى والبينات',
        focus: 'Berâet-i zimmet aslı, davacı ve davalının tespiti ile yeminden kaçınma (nükûl).',
      },
      {
        title: 'Şehâdât, İkrâr ve Yazılı Belgeler',
        arabicTitle: 'باب الشهادات والإقرار والكتابة',
        focus: 'Şahidin adaleti (tezkiye), tek şahit + yemin tartışması ve resmî senetlerin delil değeri.',
      },
      {
        title: 'Tahkîm ve Sulh (Alternatif Uyuşmazlık Çözümü)',
        arabicTitle: 'باب التحكيم والصلح',
        focus: 'Ticari ve ailevî uyuşmazlıklarda hakem tayini ve hakem kararının bağlayıcılığı.',
      },
    ],
    keyRulings: [
      {
        heading: 'Tek Şahit ve Davacının Yemini ile Hüküm',
        ruling: 'Malî davalarda davacının iki şahit yerine tek bir adil şahit getirip kendi yeminiyle iddiasını ispatlaması geçerli midir?',
        madhhabNuance: 'Şâfiî, Mâlikî ve Hanbelîler Hz. Peygamber’in tatbikatına dayanarak malî haklarda kabul eder; Hanefîler ise ayetteki iki şahit kuralını esas alarak reddeder.',
      },
      {
        heading: 'Yazılı Belgelerin ve Resmî Kayıtların İspat Gücü',
        ruling: 'Sahtecilik şüphesinden uzak resmî yazılı sözleşme ve siciller şahitsiz delil sayılır mı?',
        madhhabNuance: 'Mâlikîler, Hanbelî müteahhirîni ve Mecelle (md. 1736), güvenilir resmî belge ve defterleri geçerli hüccet kabul eder.',
      },
      {
        heading: 'İçtihatla Verilen Yargı Kararının Kesinliği',
        ruling: 'İçtihat farklılığı bulunan bir meselede hâkimin verdiği hüküm ihtilafı sona erdirir mi?',
        madhhabNuance: 'Dört mezhebin ittifakıyla "Hükmü’l-hâkim yerfe’u’l-hilâf" (Hâkimin kararı içtihat ihtilafını ortadan kaldırır) ve nassa açıkça aykırı olmadıkça bozulamaz.',
      },
    ],
    madhhabSystematics:
      'Yargılama hukukunda Hanefîler şeklî ispat güvenliğini (şahitlik ve ikrar) sıkı tutarken, Mâlikî ve Hanbelîler (özellikle İbn Kayyim’in et-Turuku’l-Hükmiyye yaklaşımı) adalete ulaşmayı sağlayan her güçlü karine, bilirkişi raporu ve yazılı belgeye geniş delil değeri verir.',
    classicalRefs: [
      'Kâsânî, Bedâyiu’s-Sanâyi’, VII, 2–32.',
      'Şirbînî, Muğni’l-Muhtâc, VI, 256–390.',
      'Desûkî, Hâşiyetü’d-Desûkî, IV, 128–215.',
      'İbn Kudâme, el-Muğnî, XIV, 5–260.',
    ],
    linkedMeseleIds: ['haber-i-vahid-kiyas-ve-umumul-belva', 'telfik-ve-mezhep-taklidi'],
    linkedKaideIds: ['kaide-4', 'kaide-8', 'kaide-39', 'kaide-58'],
    linkedUsulIds: ['istishab', 'orf', 'mesalih-i-mursele'],
  },
  {
    id: 'kitabu-s-siyer',
    code: 'FUR-20',
    quarter: 'Ukûbât ve Kazâ',
    kitabTitle: 'Kitâbü’s-Siyer ve’s-Siyâsetü’ş-Şer’iyye',
    turkishTitle: 'Kamu Yönetimi ve Devletler Hukuku',
    arabicTitle: 'كتاب السير والسياسة الشرعية',
    summary:
      'Kamu idaresinin maslahata bağlılığını, uluslararası antlaşmaları, diplomasi ve eman hukukunu, sivil dokunulmazlığını, kamu maliyesini (beytülmâl) ve gayrimüslim vatandaşların haklarını inceler.',
    pillarsOrConditions: [
      'Kamu yönetiminin meşruiyet ölçütü: “Tebaa üzerine tasarruf maslahata menuttur” (Mecelle md. 58)',
      'Uluslararası antlaşmalara sadakat (ahde vefa) ve diplomatik dokunulmazlık',
      'Silahlı çatışmalarda sivil, kadın, çocuk, yaşlı, ibadethane ve çevre dokunulmazlığı',
      'İnanç ve hukuk özerkliği çerçevesinde vatandaşların can, mal ve vicdan güvenliği',
    ],
    subBabs: [
      {
        title: 'Siyâset-i Şer’iyye ve Kamu Maslahatı',
        arabicTitle: 'باب السياسة الشرعية والمصلحة العامة',
        focus: 'Devlet idaresinde şûra, liyakat, kamu kaynaklarının denetimi ve idarî düzenlemeler.',
      },
      {
        title: 'Muâhedât ve Emân (Antlaşmalar ve Diplomasi)',
        arabicTitle: 'باب المعاهدات والأمان',
        focus: 'Barış antlaşmaları, karşılıklılık (mütekabiliyet), elçilik dokunulmazlığı ve sığınma hakkı.',
      },
      {
        title: 'Beytülmâl ve Kamu Maliyesi',
        arabicTitle: 'باب بيت المال والخراج',
        focus: 'Kamu gelirlerinin adil toplanması ve sosyal refah harcamalarına tahsisi.',
      },
    ],
    keyRulings: [
      {
        heading: 'Devletlerarası İlişkilerde Aslî İlke (Barış mı Savaş mı?)',
        ruling: 'İslam devletler hukukunda diğer milletlerle ilişkilerde aslolan barış ve antlaşma mıdır?',
        madhhabNuance: 'Hanefî, Mâlikî ve Hanbelîlerin (özellikle İbn Teymiyye) çoğunluğuna göre ilişkilerde aslolan barıştır; savaş yalnızca saldırı ve savunma zaruretine bağlıdır.',
      },
      {
        heading: 'Uluslararası Antlaşmaların Bağlayıcılığı',
        ruling: 'Meşru biçimde imzalanan barış ve ticaret antlaşmaları tek taraflı bozulabilir mi?',
        madhhabNuance: 'Dört mezhebin ittifakıyla "Ahitlerinizi yerine getirin" (Mâide 5/1) emri gereği antlaşmalara riayet farzdır; ihlal edilmedikçe bozulamaz.',
      },
      {
        heading: 'Yöneticinin İhtilaflı Alanlarda Kanunlaştırma Yetkisi',
        ruling: 'Kamu düzeni ve yargı birliği için devlet başkanı mezhepler arası ihtilaflı bir görüşü kanunlaştırabilir mi?',
        madhhabNuance: 'Dört mezhep kamu maslahatı gereği kanunlaştırma yetkisini (Mecelle örneğindeki gibi) kabul eder; bu tasarruf açık nassa aykırı olmamakla kayıtlıdır.',
      },
    ],
    madhhabSystematics:
      'İmam Muhammed eş-Şeybânî’nin es-Siyerü’l-Kebîr’i ile bağımsız bir uluslararası hukuk disiplinine dönüşen bu alan, Hanefîlerde antlaşma ve ülkesellik esasıyla, Mâlikî ve Hanbelîlerde ise siyâset-i şer’iyye ve kamu maslahatı ilkeleriyle derinleştirilmiştir.',
    classicalRefs: [
      'Serahsî, el-Mebsût, X, 2–145.',
      'Mâverdî, el-Hâvi’l-Kebîr, XIV, 100–350.',
      'Şâtıbî, el-Muvâfakât, II, 17–40.',
      'İbn Kudâme, el-Muğnî, XIII, 3–220.',
    ],
    linkedMeseleIds: ['orf-ve-hukumlerin-degismesi', 'telfik-ve-mezhep-taklidi'],
    linkedKaideIds: ['kaide-27', 'kaide-39', 'kaide-58'],
    linkedUsulIds: ['mesalih-i-mursele', 'orf', 'sedd-i-zerai'],
  },
];
