import type { FiqhDomain, FiqhMesele, MadhhabId } from '../types/fiqh';

export type ComparativeTopicId =
  | 'bey-bil-vefa-ve-finans'
  | 'akit-meclisi-ve-dijital-sozlesme'
  | 'para-vakiflari-ve-sosyal-finans'
  | 'mehir-nafaka-ve-aile-hukuku'
  | 'tibbi-zaruret-ve-biyoetik'
  | 'gayrimaddi-mulkiyet-ve-telif';

export type FrameworkPillarId =
  | 'tasavvur'
  | 'tarihsel-evrim'
  | 'kaynak-kritigi'
  | 'sabit-mutegayyir'
  | 'guncel-yansima'
  | 'sentez-rapor';

export type HistoricalLayerKey =
  | 'asriSaadet'
  | 'tesekkul'
  | 'klasikTedvin'
  | 'osmanliMecelle'
  | 'cagdasDonem';

export type ContinuityStatus = 'Sâbit İlke' | 'Esnek / İçtihadî' | 'Örfe Bağlı Dönüşüm';

export interface FrameworkPillar {
  id: FrameworkPillarId;
  order: string;
  title: string;
  arabicTitle: string;
  axisLabel: string;
  summary: string;
  keyQuestion: string;
  classicalTools: string[];
  contemporaryTools: string[];
  deliverable: string;
  cautionNote: string;
}

export interface HistoricalStageRecord {
  layer: HistoricalLayerKey;
  eraLabel: string;
  periodSpan: string;
  keyActors: string;
  coreDevelopment: string;
  turningPoint: string;
  primarySource: string;
}

export interface ComparativeMatrixRow {
  dimension: string;
  classicalForm: string;
  contemporaryReflection: string;
  continuity: ContinuityStatus;
  analyticBridge: string;
}

export interface ClassicalMadhhabAnchor {
  madhhab: MadhhabId;
  label: string;
  classicalPosition: string;
  usulBasis: string;
  keyWork: string;
}

export interface ComparativeTopicDossier {
  id: ComparativeTopicId;
  code: string;
  domain: FiqhDomain;
  title: string;
  shortTitle: string;
  arabicTitle: string;
  researchQuestion: string;
  classicalConcept: string;
  contemporaryCounterpart: string;
  executiveSummary: string;
  historicalStages: HistoricalStageRecord[];
  comparativeMatrix: ComparativeMatrixRow[];
  madhhabAnchors: ClassicalMadhhabAnchor[];
  sabitler: string[];
  mutegayyirler: string[];
  contemporaryInstitutions: {
    institution: string;
    reference: string;
    stance: string;
  }[];
  synthesisPreview: string;
  linkedMeseleId: string;
  linkedKaideIds: string[];
  linkedUsulIds: string[];
  linkedSahabeId: string;
}

export interface ComparativeTemplateDraft {
  id: string;
  sourceLabel: string;
  title: string;
  domain: FiqhDomain;
  researchQuestion: string;
  classicalTerm: string;
  contemporaryPhenomenon: string;
  eraAsriSaadet: string;
  eraTesekkul: string;
  eraKlasikTedvin: string;
  eraOsmanliMecelle: string;
  eraCagdas: string;
  compareTekyif: string;
  compareIlletMakasid: string;
  compareOrfKurum: string;
  compareSabitMutegayyir: string;
  classicalSources: string;
  contemporaryDecisions: string;
  synthesisAndRuling: string;
  updatedAt: string;
}

export const COMPARATIVE_FRAMEWORK_PILLARS: FrameworkPillar[] = [
  {
    id: 'tasavvur',
    order: '01',
    title: 'Kavramsal Tasavvur ve Fıkhî Tekyîf',
    arabicTitle: 'التصور المفاهيمي والتكييف الفقهي',
    axisLabel: 'Kavram & Kurum Eşleştirmesi',
    summary:
      'Klasik fıkıh literatüründeki hukukî kurum ile günümüzdeki sosyal, iktisadî veya teknolojik olgu arasındaki yapısal benzerlik ve ayrışma noktalarını nesnel biçimde tanımlar.',
    keyQuestion:
      'İncelenen güncel olgu, klasik fıkhın hangi akit veya hüküm kategorisine (mâl, menfaat, rehin, vekâlet, zaruret, velâyet) yapısal olarak tekabül ediyor?',
    classicalTools: [
      'el-Hükmü ale’ş-şey’i fer‘un an tasavvurih (Tasavvur önceliği)',
      'Akitlerin rükün ve şart ayrımı (Erkân / Şurût)',
      'Sözleşmede lafız yerine maksat ve mâna (Mecelle md. 3)',
    ],
    contemporaryTools: [
      'Disiplinlerarası teknik/hukukî rapor incelemesi',
      'Klasik form (sûret) ile iktisadî-hukukî işlev (hakikat) ayrımı',
      'Karşılaştırmalı kavram tablosu oluşturma',
    ],
    deliverable: 'Klasik kavram–güncel karşılık tanım kartı ve net araştırma sorusu.',
    cautionNote:
      'Yalnızca isim benzerliğine bakarak (örneğin modern kredi veya sigortayı şeklen eski bir akde benzeterek) hüküm kurmak anakronizme yol açar.',
  },
  {
    id: 'tarihsel-evrim',
    order: '02',
    title: 'Beş Dönemli Tarihsel Gelişim İzleği',
    arabicTitle: 'التتبع التاريخي لتطور المسألة',
    axisLabel: 'Diyakronik (Tarihsel) Analiz',
    summary:
      'Meselenin nassî çekirdeğinden başlayarak Sahâbe tatbikatı, Tâbiûn ekolleri, mezheplerin tedvîni, Osmanlı/Mecelle kanunlaştırması ve çağdaş akademi kararlarına uzanan kırılma noktalarını kronolojik olarak izler.',
    keyQuestion:
      'Hüküm tarihsel süreçte hangi sosyo-ekonomik veya kurumsal ihtiyaçlarla esnemiş, hangi noktalarda ilk nassî çizgisini korumuştur?',
    classicalTools: [
      'Asr-ı Saâdet ve Sahâbe âsârı (el-Musannef, el-Muvatta’)',
      'Dört mezhep ana metinleri ve tabakat içi tercih seyri',
      'Fetâvâ ve Nevâzil literatüründe bölgesel örf yansımaları',
    ],
    contemporaryTools: [
      '5 dönemli kırılma ve süreklilik kronolojisi',
      'Osmanlı kanunlaştırma (Mecelle, HAK) köprü analizi',
      '20.–21. yüzyıl fıkıh akademileri karar seyri',
    ],
    deliverable: 'Her dönem için aktör, dönüm noktası ve temel kaynak içeren 5 aşamalı izlek.',
    cautionNote:
      'Tarihsel bağlamı incelemek hükmü bütünüyle tarihselleştirmek değildir; maksat değişen uygulama biçimi ile kalıcı ilkeyi ayırt etmektir.',
  },
  {
    id: 'kaynak-kritigi',
    order: '03',
    title: 'Klasik Kaynak Kritiği ve Mezhep Mukayesesi',
    arabicTitle: 'نقد المصادر الكلاسيكية والمقارنة المذهبية',
    axisLabel: 'Senkronik (Mukayeseli) Analiz',
    summary:
      'Mezheplerin görüşlerini yalnızca sonuç cümleleriyle değil; mûteber kaynak hiyerarşisi (mutûn, şürûh, hâşiyeler) ve dayandıkları usûlî delillerle (illet, istihsan, maslahat) karşılaştırır.',
    keyQuestion:
      'Dört mezhep arasındaki ihtilaf nassın sübutundan mı, lafzî delâletten mi, yoksa usûl tercihinden (örf, maslahat, sedd-i zerâi‘) mi kaynaklanmaktadır?',
    classicalTools: [
      'Mezhep içi mûtemed / müftâ-bih görüş tespiti',
      'Muhalif delillerin (edille-i muârıza) adil biçimde aktarımı',
      'İbn Rüşd (Bidâye) ve Nevevî (el-Mecmû‘) tarzı sebebü’l-hilâf tahlili',
    ],
    contemporaryTools: [
      'Dört mezhep paralel delil ve gerekçe matrisi',
      'Klasik kaynakların tahkikli neşir ve cilt/sayfa doğrulaması',
      'Mezhep içi azınlık görüşlerinin (ör. İmam Züfer, İbn Teymiyye) bugüne potansiyeli',
    ],
    deliverable: 'Kaynak referanslı dört mezhep mukayese tablosu ve ihtilaf sebebi özeti.',
    cautionNote:
      'İkincil/güncel özetlerden alıntı yapıp klasik ana kaynağa (el-Mebsût, el-Ümm, el-Müdevvene, el-Muğnî) bizzat müracaat etmemek ciddi atıf hatalarına yol açar.',
  },
  {
    id: 'sabit-mutegayyir',
    order: '04',
    title: 'Sâbitât–Müteğayyirât ve İllet Testi',
    arabicTitle: 'تحليل الثوابت والمتغيرات وتحقيق المناط',
    axisLabel: 'Değişim & Süreklilik Ölçümü',
    summary:
      'Klasik hükümde değişmeyen şer‘î sabiteleri (sâbitât) zaman, mekân, teknoloji ve örfe bağlı olarak değişebilen unsurlardan (müteğayyirât) metodolojik ölçütlerle ayırır.',
    keyQuestion:
      'Klasik fakihlerin hükmü bina ettiği illet (menât) bugünkü kurumsal ve teknolojik yapıda hâlâ geçerli mi, yoksa örfün değişmesiyle hüküm de yeniden mi değerlendirilmeli?',
    classicalTools: [
      'Tahkîku’l-menât (İlletin yeni vakada gerçekleşip gerçekleşmediği testi)',
      'Mecelle md. 39 (Ezmânın teğayyürü ile ahkâmın teğayyürü)',
      'Taabbüdî (illeti akılla kavranamayan) ve ma‘kûlü’l-mâna ayrımı',
    ],
    contemporaryTools: [
      'Süreklilik vs. Dönüşüm ayrıştırma listesi',
      'Kurumsal güvence ve şeffaflığın klasik garar/cehalet riskine etkisi',
      'Bireysel zaruret ile toplumsal genel ihtiyaç (hâcet-i âmme) ayrımı',
    ],
    deliverable: 'Değişmeyen ilkeler (Sâbitât) ve dönüşen formlar (Müteğayyirât) karşılaştırma cetveli.',
    cautionNote:
      'Zamanın değişmesiyle değişen hükümler nassla sabit ibadet ve haramlar değil, örfe ve maslahata dayanan içtihadî hükümlerdir.',
  },
  {
    id: 'guncel-yansima',
    order: '05',
    title: 'Güncel Yansımalar, Makâsıd ve Kurul Kararları',
    arabicTitle: 'التطبيقات المعاصرة والمقاصد والقرارات المجمعية',
    axisLabel: 'Çağdaş Tatbikat & Hukuk',
    summary:
      'Meselenin günümüz finans, hukuk, tıp, aile veya dijital platform ekosistemindeki somut karşılıklarını; beş makâsıd (din, can, akıl, nesil, mal) ve çağdaş fıkıh kurulları ışığında irdeler.',
    keyQuestion:
      'Modern hukuk ve çağdaş fıkıh meclisleri (İİFA, AAOIFI, DİYK) bu meselede hangi ortak zemine veya ayrışmaya ulaşmıştır?',
    classicalTools: [
      'Makâsıdü’ş-şerîa: Zarûriyyât, Hâciyyât, Tahsîniyyât derecelendirmesi',
      'Def‘-i mefâsid celb-i menâfiden evlâdır (Mecelle md. 30)',
      'Sedd-i zerâi‘ ve feth-i zerâi‘ dengesi',
    ],
    contemporaryTools: [
      'İslam Fıkıh Akademisi (İİFA), AAOIFI ve Din İşleri Yüksek Kurulu karar analizi',
      'Pozitif hukuk mevzuatı ile uyum/gerilim noktalarının tespiti',
      'Sistemik risk, enflasyon, veri güvenliği veya etik denetim taraması',
    ],
    deliverable: 'Güncel yansıma analizi, makâsıd değerlendirmesi ve kurul kararları özeti.',
    cautionNote:
      'Modern uygulamayı değerlendirirken ideal teorik modeli değil, piyasadaki veya sahadaki fiilî işleyişi esas almak gerekir.',
  },
  {
    id: 'sentez-rapor',
    order: '06',
    title: 'Gerekçeli Sentez, Tercih ve Raporlama',
    arabicTitle: 'التركيب المعلل والترجيح والتقرير البحثي',
    axisLabel: 'Akademik Sonuç & Çıktı',
    summary:
      'Tarihsel izlek ve güncel karşılaştırmadan elde edilen bulguları; şartlı (mukayyed) hüküm, uygulama sınırları, açık araştırma soruları ve tam kaynakça ile akademik bir rapora dönüştürür.',
    keyQuestion:
      'Tüm klasik ve güncel veriler ışığında hangi görüş usûlen daha tutarlı, makâsıda daha uygun ve hangi şartlarla uygulanabilirdir?',
    classicalTools: [
      'Tercih ve telfîk sınırlarının gözetilmesi',
      'Hükm-i mukayyed (şartlı ve sınırlı hüküm formülasyonu)',
      'İhtiyat ve teysîr (kolaylaştırma) dengesi',
    ],
    contemporaryTools: [
      'Yapılandırılmış karşılaştırmalı analiz şablonu',
      'Defterim arşivi kaydı ve Markdown/yazdırılabilir rapor çıktısı',
      'Gelecek araştırmalar için metodolojik öneriler',
    ],
    deliverable: 'Kaydedilebilir, kopyalanabilir ve dışa aktarılabilir tam karşılaştırmalı araştırma raporu.',
    cautionNote:
      'Kişisel akademik sentez, ilmî bir araştırma metnidir; bağlayıcı resmî fetva veya kazâî hüküm yerine geçmediği belirtilmelidir.',
  },
];

export const COMPARATIVE_TOPIC_DOSSIERS: ComparativeTopicDossier[] = [
  {
    id: 'bey-bil-vefa-ve-finans',
    code: 'KRS-01',
    domain: 'Muamelat',
    title: 'Bey‘ bi’l-Vefâ Geleneği ve Modern Teminatlı İslamî Finansman',
    shortTitle: 'Bey‘ bi’l-Vefâ & İslamî Finans',
    arabicTitle: 'بيع الوفاء وتطبيقاته في التمويل الإسلامي المعاصر',
    researchQuestion:
      'Buhara ve Belh fakihlerinin borçluyu tefecilikten korumak için geliştirdiği bey‘ bi’l-vefâ kurumu, çağdaş katılım bankacılığındaki sukûk, murâbaha ve organize teverruk yapıları için meşru bir emsal mi yoksa şeklî bir hile (hîle-i şer‘iyye) sınırı mıdır?',
    classicalConcept: 'Bey‘ bi’l-Vefâ / Bey‘u’l-Uhde / Rehinli Satış (Mecelle md. 118)',
    contemporaryCounterpart: 'Geri Alım Vaadli Sukûk, Organize Teverruk, Gayrimenkul Teminatlı Finansman',
    executiveSummary:
      'Hicrî 5. yüzyılda Mâverâünnehir’de nakit darlığına çözüm olarak doğan bey‘ bi’l-vefâ, klasik fıkıhta “satış mı, rehin mi, yoksa bileşik akit mi?” tartışmasının merkezine yerleşti. Bugün İslamî finans mühendisliğinde akitlerin şeklî lafzı ile iktisadî özü arasındaki gerilimi çözümleyen en verimli tarihsel laboratuvardır.',
    historicalStages: [
      {
        layer: 'asriSaadet',
        eraLabel: 'Asr-ı Saâdet & Sahâbe',
        periodSpan: 'H. 1–100 / M. 622–719',
        keyActors: 'Hz. Ömer, Abdullah b. Mes‘ûd, İbn Ömer',
        coreDevelopment:
          'Faiz yasağının kesinleşmesi, “menfaat sağlayan her borcun ribâ sayılması” ilkesi ve rehin malından alacaklının izinsiz yararlanamaması kuralı yerleşti.',
        turningPoint:
          'Borç-menfaat ayrımı ve şeklî hilelerle faize kapı aralamanın (bey‘u’l-îne) yasaklanması.',
        primarySource: 'İbn Ebî Şeybe, el-Musannef, IV, 327; Mâlik, el-Muvatta’, Büyû‘, 86',
      },
      {
        layer: 'tesekkul',
        eraLabel: 'Teşekkül & Dört Mezhep',
        periodSpan: 'H. 100–300 / M. 719–912',
        keyActors: 'Ebû Hanîfe, İmam Mâlik, İmam Şâfiî, Ahmed b. Hanbel',
        coreDevelopment:
          'Satış akdine geri iade şartı eklenmesi dört mezhebin erken döneminde fasit veya bâtıl kabul edildi; Mâlikî ve Hanbelîler sedd-i zerâi‘ ilkesiyle faize giden satış hilelerini kapattı.',
        turningPoint:
          'Şartlı satış (şart-ı fâsid) ile rehin akdinin sınırlarının kesin biçimde ayrılması.',
        primarySource: 'Şeybânî, el-Asl, II, 412; Sahnûn, el-Müdevvene, III, 214',
      },
      {
        layer: 'klasikTedvin',
        eraLabel: 'Klasik Şerh & Fetâvâ',
        periodSpan: 'H. 400–900 / M. 1010–1495',
        keyActors: 'Buhara ve Belh Hanefîleri, Kâdîhân, İbn Nüceym, İbn Teymiyye',
        coreDevelopment:
          'Buhara’da borç piyasasının tıkanması üzerine Hanefî fakihleri “istihsan ve örf” gerekçesiyle bey‘ bi’l-vefâyı rehin hükmünde özel bir akit olarak kabul etti; Şâfiî ve Hanbelîler ise buna şiddetle itiraz etti.',
        turningPoint:
          'İktisadî zaruretin yeni bir karma akit (akd-i mürekkeb) doğurması ve “el-ibretü bi’l-makâsıd” tartışması.',
        primarySource: 'Kâdîhân, Fetâvâ, II, 178; İbn Teymiyye, Mecmûu’l-Fetâvâ, XXIX, 430',
      },
      {
        layer: 'osmanliMecelle',
        eraLabel: 'Osmanlı & Mecelle Dönemi',
        periodSpan: 'H. 950–1340 / M. 1543–1922',
        keyActors: 'Ebüssuûd Efendi, Mecelle Cemiyeti, Ali Haydar Efendi',
        coreDevelopment:
          'Mecelle (md. 118, 396–403) bey‘ bi’l-vefâyı kanunlaştırarak alıcının malı üçüncü kişiye satamayacağını, malın rehin hükmünde olduğunu ve semeresinden ancak izinle yararlanabileceğini hükme bağladı.',
        turningPoint:
          'Örfî bir fetva çözümünün modern hukuk sistematiğinde kanun maddesine dönüşmesi.',
        primarySource: 'Mecelle-i Ahkâm-ı Adliyye, md. 3, 118, 396–403; Dürerü’l-Hükkâm, I, 421',
      },
      {
        layer: 'cagdasDonem',
        eraLabel: 'Çağdaş Dönem & Kurullar',
        periodSpan: '1970–Günümüz',
        keyActors: 'İslam Fıkıh Akademisi (İİFA), AAOIFI, Din İşleri Yüksek Kurulu',
        coreDevelopment:
          'İİFA 1992 Cidde kararı (no. 66/4/7) bey‘ bi’l-vefânın hakikatte menfaat karşılığı karz (faizli kredi) hükmünde olduğuna hükmederek modern finansman aracı olarak kullanılmasını reddetti; gerçek varlık devrine dayalı icâre sukûkunu teşvik etti.',
        turningPoint:
          'Klasik rehin istisnasının modern bankacılıkta faizli repo ve teminatlı krediye dönüşme riskinin kapatılması.',
        primarySource: 'Mecelletü Mecmai’l-Fıkhi’l-İslâmî, Sayı 7, C. III, s. 9–215; AAOIFI Şer‘î Standart no. 17',
      },
    ],
    comparativeMatrix: [
      {
        dimension: 'Hukukî Nitelik (Tekyîf)',
        classicalForm:
          'Hanefîlerde satış ile rehin arasında “bileşik akit”; alıcı mülkiyeti tam devralmaz, satıcı bedeli iade edince malı geri alır.',
        contemporaryReflection:
          'Repo, geri alım vaadli (buy-back) sukûk ve organize teverruk işlemlerinde varlık devri çoğu kez yalnızca kâğıt üzerinde kalır.',
        continuity: 'Sâbit İlke',
        analyticBridge:
          'Mecelle md. 3 (“Akitlerde itibar lafızlara değil maksat ve mânalaradır”) hem klasik eleştiride hem çağdaş İİFA kararında ana ölçüttür.',
      },
      {
        dimension: 'İktisadî İhtiyaç ve Maslahat',
        classicalForm:
          'Mâverâünnehir çiftçi ve esnafının elindeki toprağı kaybetmeden likidite bulması için yerel bir teysîr çözümüydü.',
        contemporaryReflection:
          'Modern ekonomide KOBİ ve devlet likidite ihtiyacı çok daha karmaşık sermaye piyasaları ve kurumsal araçlarla karşılanmaktadır.',
        continuity: 'Örfe Bağlı Dönüşüm',
        analyticBridge:
          'Klasik dönemde alternatifsizlikten doğan istihsan, bugün ortaklık (müşâreke/mudârebe) ve gerçek icâre sukûku varken dar yorumlanır.',
      },
      {
        dimension: 'Teminat Malından Yararlanma',
        classicalForm:
          'Alıcının malın kirasından veya mahsulünden yararlanması, borçlunun açık izni şartıyla tartışmalı biçimde değerlendirilmiştir.',
        contemporaryReflection:
          'Sabit getirili ve anapara garantili geri alım taahhüdü içeren yapılar fiilen faizli kredi akışına dönüşmektedir.',
        continuity: 'Sâbit İlke',
        analyticBridge:
          'Anapara + sabit getiri garantisinin birleşmesi, isim ne olursa olsun ribâ-yı karz yasağına takılır.',
      },
      {
        dimension: 'Risk Paylaşımı (el-Ğurm bi’l-Ğunm)',
        classicalForm:
          'Mal helâk olduğunda borcun ne ölçüde düşeceği kıymet ve borç tutarı karşılaştırılarak rehin kurallarına göre belirlenirdi.',
        contemporaryReflection:
          'AAOIFI standartları sukûk sahiplerinin gerçek varlık mülkiyet riskini taşımasını ve nominal değerden geri alım taahhüdü verilmemesini şart koşar.',
        continuity: 'Sâbit İlke',
        analyticBridge:
          'Klasik “el-harâc bi’d-damân” (Mecelle md. 85) kaidesi çağdaş İslamî sermaye piyasalarının temel meşruiyet testidir.',
      },
    ],
    madhhabAnchors: [
      {
        madhhab: 'hanefi',
        label: 'Hanefî Mezhebi',
        classicalPosition:
          'Müteahhirîn uleması (Buhara/Belh) örf ve zaruret gerekçesiyle rehin hükmünde caiz gördü; Mecelle’ye taşındı.',
        usulBasis: 'İstihsan, Örf-i Hâs ve Hâcet-i Âmme',
        keyWork: 'Kâdîhân, Fetâvâ; İbn Âbidîn, Reddü’l-Muhtâr, V, 276',
      },
      {
        madhhab: 'maliki',
        label: 'Mâlikî Mezhebi',
        classicalPosition:
          'Faize ulaşan dolaylı yol (zerîa) olduğu gerekçesiyle bâtıl ve haram sayar.',
        usulBasis: 'Sedd-i Zerâi‘ ve Akitlerde Maksat Esası',
        keyWork: 'Desûkî, Hâşiye ale’ş-Şerhi’l-Kebîr, III, 76',
      },
      {
        madhhab: 'safii',
        label: 'Şâfiî Mezhebi',
        classicalPosition:
          'Akdin içine geri iade şartı dercedilirse fasittir; şart akdin dışında niyet olarak kalırsa (bey‘u’l-uhde) mekruh olmakla birlikte şeklen geçerlidir.',
        usulBasis: 'Zâhir-i Akit ve Şartların Sınırı',
        keyWork: 'Nevevî, Ravdatü’t-Tâlibîn, III, 419; Heytemî, Tuhfe, IV, 310',
      },
      {
        madhhab: 'hanbeli',
        label: 'Hanbelî Mezhebi',
        classicalPosition:
          'Geri satma şartı akdin muktezâsına aykırıdır ve faiz hilesidir; kesin olarak bâtıldır.',
        usulBasis: 'İbtâlü’l-Hiyel ve Sedd-i Zerâi‘',
        keyWork: 'İbn Kudâme, el-Muğnî, IV, 174; İbn Kayyim, İ‘lâmü’l-Muvakkiîn, III, 171',
      },
    ],
    sabitler: [
      'Menfaat sağlayan karzın (borcun) ribâ oluşu ve anapara + sabit getiri garantisinin yasağı.',
      'Akitlerde itibarın şeklî isimlere değil gerçek iktisadî maksat ve sonuçlara olması (Mecelle md. 3).',
      'Getiri hakkının mülkiyet riski ve sorumluluğuyla birlikte doğması (el-harâc bi’d-damân, Mecelle md. 85).',
    ],
    mutegayyirler: [
      'Finansman araçlarının kurumsal biçimi (bireysel toprak rehninden kurumsal varlığa dayalı sukûka geçiş).',
      'Teminat tescilinin tapu/merkezî kayıt sistemleriyle dijital ve şeffaf hâle gelmesi.',
      'Klasik dönemde zaruret sayılan nakit darboğazının bugün katılım ortaklığı alternatifleriyle çözülebilmesi.',
    ],
    contemporaryInstitutions: [
      {
        institution: 'İslam Fıkıh Akademisi (İİFA / Cidde)',
        reference: 'Karar No: 66 (4/7), 1992',
        stance:
          'Bey‘ bi’l-vefâ hakikatte menfaatli borç olduğu için şer‘an caiz değildir; modern finansmanda kullanılamaz.',
      },
      {
        institution: 'AAOIFI Şer‘î Kurulu',
        reference: 'Şer‘î Standart No: 17 (Yatırım Sukûku) & No: 30 (Teverruk)',
        stance:
          'Geri alım vaadi nominal değer üzerinden verilemez; piyasa değeri veya net varlık değeri esas alınmalıdır.',
      },
      {
        institution: 'Din İşleri Yüksek Kurulu (DİYK)',
        reference: 'Katılım Finansmanı Değerlendirmeleri',
        stance:
          'Gerçek ticaret ve mal mülkiyet devri olmaksızın salt nakit temini amaçlı şeklî alım-satım işlemleri meşru değildir.',
      },
    ],
    synthesisPreview:
      'Klasik bey‘ bi’l-vefâ tecrübesi, fıkhın ekonomik krizlere duyarsız kalmadığını göstermekle birlikte, müteahhirîn dönemindeki yerel istihsanın günümüz kurumsal finans piyasalarına doğrudan taşınması faizli krediyle aradaki sınırı silikleştirir. Çağdaş çözüm, şeklî geri alım satışları yerine gerçek varlık riskine dayanan ortaklık, icâre sukûku ve şeffaf murâbaha modelleridir.',
    linkedMeseleId: 'bey-bil-vefa',
    linkedKaideIds: ['kaide-3', 'kaide-39', 'kaide-85'],
    linkedUsulIds: ['istihsan', 'sedd-i-zerai', 'orf'],
    linkedSahabeId: 'ibn-mesud',
  },
  {
    id: 'akit-meclisi-ve-dijital-sozlesme',
    code: 'KRS-02',
    domain: 'Muamelat',
    title: 'Akitte Meclis Birliği (İttihâdü’l-Meclis) ve Dijital / Akıllı Sözleşmeler',
    shortTitle: 'Akit Meclisi & Akıllı Sözleşmeler',
    arabicTitle: 'اتحاد مجلس العقد والعقود الإلكترونية والذكية',
    researchQuestion:
      'Klasik fıkıhta fizikî ortamda yüzyüze icap-kabul üzerine kurulan “meclis birliği” ve “meclis muhayyerliği” kuralları, anlık çevrim içi ticaret ve blokzincir tabanlı akıllı sözleşmelerde (smart contracts) nasıl yeniden anlam kazanır?',
    classicalConcept: 'İttihâdü’l-Meclis, Hıyârü’l-Meclis, Kitâbet ve Risâlet ile Akit',
    contemporaryCounterpart: 'E-Ticaret, Tek Tıkla Sözleşme (Clickwrap), Otomatik İcra Eden Akıllı Sözleşmeler',
    executiveSummary:
      'Klasik fakihler fizikî buluşma dışında mektup (kitâbet) ve elçi (risâlet) yoluyla uzaktan akit kurulmasını ayrıntılı biçimde düzenlemişlerdi. Bu zengin birikim, bugün saniyeler içinde gerçekleşen elektronik ticarete ve kodla icra edilen akıllı sözleşmelere doğrudan kavramsal köprü sunar.',
    historicalStages: [
      {
        layer: 'asriSaadet',
        eraLabel: 'Asr-ı Saâdet & Sahâbe',
        periodSpan: 'H. 1–100 / M. 622–719',
        keyActors: 'Hz. Peygamber (s.a.v.), Abdullah b. Ömer, Ebû Hüreyre',
        coreDevelopment:
          '“Alıcı ve satıcı ayrılmadıkça muhayyerdir” (el-beyyi‘âni bi’l-hıyâr mâ lem yeteferrakâ) hadisi ile tarafların rızasının netleşmesi ve ticarette şeffaflık esas alındı.',
        turningPoint:
          'Rıza (terâzî) ilkesinin sözleşmenin temel kurucu unsuru olarak tesis edilmesi.',
        primarySource: 'Buhârî, Büyû‘, 42–46; Müslim, Büyû‘, 43–47',
      },
      {
        layer: 'tesekkul',
        eraLabel: 'Teşekkül & Dört Mezhep',
        periodSpan: 'H. 100–300 / M. 719–912',
        keyActors: 'Ebû Hanîfe, İmam Mâlik, İmam Şâfiî, Ahmed b. Hanbel',
        coreDevelopment:
          'Şâfiî ve Hanbelîler meclis ayrılıncaya kadar fizikî meclis muhayyerliğini kabul ederken; Hanefî ve Mâlikîler icap-kabul birleşince akdin bağlayıcı olduğunu, hadisteki ayrılmanın “sözle ayrılma” olduğunu savundu.',
        turningPoint:
          'İrade beyanının bağlayıcılık anı ile düşünme süresi (muhayyerlik) arasındaki metodolojik ayrım.',
        primarySource: 'Şâfiî, el-Ümm, III, 4; Kâsânî, Bedâi‘u’s-Sanâi‘, V, 137',
      },
      {
        layer: 'klasikTedvin',
        eraLabel: 'Klasik Şerh & Fetâvâ',
        periodSpan: 'H. 300–900 / M. 912–1495',
        keyActors: 'Serahsî, Kâsânî, Nevevî, İbn Kudâme',
        coreDevelopment:
          'Uzak şehirlerdeki tüccarların mektup (kitâbet) ve elçi (risâlet) aracılığıyla yaptığı akitlerde “mektubun ulaşıp okunduğu anın akit meclisi sayılması” teorisi geliştirildi.',
        turningPoint:
          'Meclis birliğinin fizikî mekândan “zaman ve iletişim birliğine” (hükmî meclis) genişlemesi.',
        primarySource: 'Serahsî, el-Mebsût, XIII, 19; Nevevî, el-Mecmû‘, IX, 167',
      },
      {
        layer: 'osmanliMecelle',
        eraLabel: 'Osmanlı & Mecelle Dönemi',
        periodSpan: 'H. 1285–1340 / M. 1869–1922',
        keyActors: 'Mecelle Cemiyeti, Mustafa Ahmed ez-Zerkâ’nın öncülleri',
        coreDevelopment:
          'Mecelle (md. 69, 173, 181–185) “mükâtebe muhâtebe gibidir” kuralını kanunlaştırarak telgraf ve posta yoluyla kurulan ticaret akitlerinin hukukî zeminini hazırladı.',
        turningPoint:
          'Yazılı ve uzaktan iletişim araçlarının sözlü beyanla eşdeğer görülmesi (md. 69).',
        primarySource: 'Mecelle-i Ahkâm-ı Adliyye, md. 69, 173, 182',
      },
      {
        layer: 'cagdasDonem',
        eraLabel: 'Çağdaş Dönem & Kurullar',
        periodSpan: '1990–Günümüz',
        keyActors: 'İslam Fıkıh Akademisi (İİFA), Modern E-Ticaret ve Borçlar Hukuku',
        coreDevelopment:
          'İİFA 1990 kararı (no. 52/3/6) telefon, faks ve internet üzerinden anlık iletişimi “hâzırlar arası akit”, e-posta gibi gecikmeli iletişimi ise “gâipler arası kitâbet akdi” olarak sınıflandırdı; günümüzde tüketici cayma hakkı klasik hıyârü’l-meclis/hıyârü’ş-şart ile paralel işlemektedir.',
        turningPoint:
          'Kod tabanlı otomatik akıllı sözleşmelerde hata (galat), öngörülemezlik ve irade sakatlığı tartışması.',
        primarySource: 'İİFA Karar No: 52 (3/6), Cidde 1990; ez-Zerkâ, el-Medhalü’l-Fıkhî, I, 430',
      },
    ],
    comparativeMatrix: [
      {
        dimension: 'Meclis Kavramı',
        classicalForm:
          'Tarafların aynı fizikî mekânda bulunması veya mektubun okunduğu oturum (hükmî meclis).',
        contemporaryReflection:
          'Aynı oturumda gerçekleşen dijital arayüz, video görüşmesi veya blokzincir işlem bloğu (zaman birliği).',
        continuity: 'Örfe Bağlı Dönüşüm',
        analyticBridge:
          'Meclisten maksat fizikî oda değil, icap ile kabul arasında irtibatın kopmaması ve rızanın belirginleşmesidir.',
      },
      {
        dimension: 'İrade Beyanı (Sîga)',
        classicalForm:
          'Sözlü icap-kabul, teamülî teâtî (el değiştirme), yazı (kitâbet) ve bilinen işaret.',
        contemporaryReflection:
          '“Satın Al” butonu, elektronik imza, kriptografik özel anahtar onayı ve API tetiklemesi.',
        continuity: 'Esnek / İçtihadî',
        analyticBridge:
          'Mecelle md. 69 (“Mükâtebe muhâtebe gibidir”) ve teâtî alış-verişi, rızayı açıkça gösteren dijital onayları kapsar.',
      },
      {
        dimension: 'Düşünme ve Cayma Hakkı',
        classicalForm:
          'Şâfiî/Hanbelîlerde meclis muhayyerliği; dört mezhepte şart muhayyerliği (hıyârü’ş-şart) ve görme muhayyerliği (hıyârü’r-rü’ye).',
        contemporaryReflection:
          'Mesafeli satış sözleşmelerinde 14 günlük yasal cayma hakkı ve iade güvencesi.',
        continuity: 'Sâbit İlke',
        analyticBridge:
          'Ürünü fizikî görmeden alan müşterinin korunması, klasik hıyârü’r-rü’ye ilkesinin modern hukuktaki karşılığıdır.',
      },
      {
        dimension: 'Akıllı Sözleşmede Otomatik İcra',
        classicalForm:
          'Akit sonrası ayıp, gabin veya mücbir sebep çıkarsa hâkim/ikâle yoluyla fesih ve tazmin mümkündü.',
        contemporaryReflection:
          'Değiştirilemez (immutable) kod, beklenmeyen yazılım hatası veya oracle manipülasyonunda dahi işlemi otomatik çalıştırabilir.',
        continuity: 'Sâbit İlke',
        analyticBridge:
          'Klasik “zarar izâle olunur” ve “hata/garar hâlinde fesih” ilkeleri, akıllı sözleşmelere durdurma/tahkim mekanizması eklenmesini zorunlu kılar.',
      },
    ],
    madhhabAnchors: [
      {
        madhhab: 'hanefi',
        label: 'Hanefî Mezhebi',
        classicalPosition:
          'İcap ve kabulün aynı mecliste birleşmesiyle akit tamam olur; yazılı/elçili akitlerde tebliğ meclisi esastır.',
        usulBasis: 'Teâtî, Örf ve Sözleşmede İstikrar',
        keyWork: 'Kâsânî, Bedâi‘u’s-Sanâi‘, V, 134–138; Mecelle md. 69, 173',
      },
      {
        madhhab: 'maliki',
        label: 'Mâlikî Mezhebi',
        classicalPosition:
          'Rızayı gösteren her örfî beyan geçerlidir; meclis muhayyerliğini reddedip akdin derhal bağlayıcı olmasını savunur.',
        usulBasis: 'Medîne Ameli ve Rızada Örf İlkesi',
        keyWork: 'İbn Rüşd, Bidâyetü’l-Müctehid, II, 169',
      },
      {
        madhhab: 'safii',
        label: 'Şâfiî Mezhebi',
        classicalPosition:
          'Klasik çizgide açık sîga (lafız) ve fizikî meclis muhayyerliği üzerinde hassasiyetle durur; müteahhirîn (Nevevî) örfî teâtîye alan açmıştır.',
        usulBasis: 'Nassın Zâhiri ve Rıza Güvencesi',
        keyWork: 'Nevevî, el-Mecmû‘, IX, 162–182',
      },
      {
        madhhab: 'hanbeli',
        label: 'Hanbelî Mezhebi',
        classicalPosition:
          'Hem meclis muhayyerliğini hem de akitlerde şart ve şekil serbestisini (el-asl fi’l-ukûd el-ibâha) birlikte benimser.',
        usulBasis: 'Sözleşme Özgürlüğü ve Hadis Metnine Bağlılık',
        keyWork: 'İbn Kudâme, el-Muğnî, IV, 5; İbn Teymiyye, el-Kavâidü’n-Nûrâniyye, s. 115',
      },
    ],
    sabitler: [
      'Akitlerde karşılıklı açık rıza (terâzî) ve tarafların ehliyeti.',
      'Bilinmezlik (fahiş cehalet/garar) ve hile/aldatmanın (tağrîr) önlenmesi.',
      'Ayıp veya yazılım hatası hâlinde mağduriyetin giderilmesi ve fesih/tazmin hakkı.',
    ],
    mutegayyirler: [
      'İletişim vasıtalarının fizikî meclisten elektronik arayüzlere ve kriptografik imzalara dönüşmesi.',
      'Kabz (teslim) kavramının dijital ürünlerde erişim anahtarı ve hesaba geçiş (hükmî kabz) biçimini alması.',
      'Cayma süresinin piyasa ve lojistik standartlarına göre yasal gün sayısıyla belirlenmesi.',
    ],
    contemporaryInstitutions: [
      {
        institution: 'İslam Fıkıh Akademisi (İİFA / Cidde)',
        reference: 'Karar No: 52 (3/6), 1990',
        stance:
          'Modern iletişim araçlarıyla yapılan sözleşmeler, anlık iletişimde meclis hükmünde, gecikmeli iletişimde kitâbet hükmünde sahih kabul edilir; sarf (döviz) işlemlerinde anlık hükmî kabz aranır.',
      },
      {
        institution: 'AAOIFI Şer‘î Kurulu',
        reference: 'Şer‘î Standart No: 1 (Döviz İşlemleri) & No: 18 (Kabz)',
        stance:
          'Elektronik banka kayıtları ve anlık mutabakatlar hükmî kabz yerine geçer.',
      },
    ],
    synthesisPreview:
      'Klasik fıkhın “kitâbet”, “teâtî” ve “hıyârü’r-rü’ye” kavramları modern e-ticaret ve elektronik sözleşmeler için şaşırtıcı derecede esnek bir hukukî altyapı sunar. Ancak blokzincir tabanlı akıllı sözleşmelerin şer‘an muteber sayılması için garar içermemesi, şartların taraflarca anlaşılır biçimde açıklanması ve kod hatasında hakem/iptal mekanizması barındırması şarttır.',
    linkedMeseleId: 'satista-zararli-ve-menfaatli-sartlar',
    linkedKaideIds: ['kaide-3', 'kaide-36', 'kaide-69'],
    linkedUsulIds: ['orf', 'istihsan', 'mesalih-i-mursele'],
    linkedSahabeId: 'ibn-omer',
  },
  {
    id: 'para-vakiflari-ve-sosyal-finans',
    code: 'KRS-03',
    domain: 'Muamelat',
    title: 'Osmanlı Para Vakıfları ve Çağdaş Sosyal Finans / Mikro-Finans Modelleri',
    shortTitle: 'Para Vakıfları & Sosyal Finans',
    arabicTitle: 'وقف النقود وتطبيقاته في التمويل الاجتماعي المعاصر',
    researchQuestion:
      'Klasik vakıf hukukundaki “ebedîlik ve taşınmaz (akar) şartı” nasıl aşılarak Osmanlı para vakıfları doğmuş, bu tarihî kurum bugünün sosyal finans, karz-ı hasen fonları ve katılım kitle fonlamasına nasıl ilham vermektedir?',
    classicalConcept: 'Vakfu’n-Nukûd (Para Vakfı), İstibdâl, Mudârebe ve Muâmele-i Şer‘iyye',
    contemporaryCounterpart: 'Nakit Vakıf Fonları (Cash Waqf Linked Sukuk), Karz-ı Hasen Sandıkları, Sosyal Mikro-Finans',
    executiveSummary:
      '16. yüzyılda Ebüssuûd Efendi ile İmam Birgivî arasındaki meşhur para vakıfları polemiği, klasik fıkıh tarihinin en canlı “teâmül/maslahat vs. lafzî kıyas” tartışmalarından biridir. Bugün Endonezya, Malezya ve Türkiye’de yeniden canlanan nakit vakıfları ve sosyal finans fonları bu tartışmanın doğrudan devamıdır.',
    historicalStages: [
      {
        layer: 'asriSaadet',
        eraLabel: 'Asr-ı Saâdet & Sahâbe',
        periodSpan: 'H. 1–100 / M. 622–719',
        keyActors: 'Hz. Ömer (Hayber arazisi), Hz. Osman (Rûme kuyusu), Hz. Ali',
        coreDevelopment:
          '“Aslını hapset, semeresini tasadduk et” nebevî ilkesiyle taşınmaz malların (arazi, kuyu, hurmalık) kamu yararına vakfedilmesi geleneği kuruldu.',
        turningPoint:
          'Kalıcı sosyal güvenlik ve kamu hizmeti finansmanının vakıf kurumuyla sivil alana taşınması.',
        primarySource: 'Buhârî, Şurût, 19; Müslim, Vasiyyet, 15',
      },
      {
        layer: 'tesekkul',
        eraLabel: 'Teşekkül & Dört Mezhep',
        periodSpan: 'H. 100–300 / M. 719–912',
        keyActors: 'Ebû Hanîfe, İmâmeyn, İmam Züfer, İmam Mâlik, İmam Şâfiî',
        coreDevelopment:
          'Cumhur, tüketilmeden yararlanılamadığı gerekçesiyle paranın vakfedilmesini caiz görmedi; ancak İmam Züfer paranın mudârebe ile işletilip kârının hayra harcanması şartıyla para vakfına cevaz verdi; Mâlikîlerde de karz amaçlı para vakfı görüşü yer aldı.',
        turningPoint:
          'İmam Züfer’in azınlık görüşünün yüzyıllar sonra dev bir kurumsal modelin fıkhî dayanağına dönüşmesi.',
        primarySource: 'İbnü’l-Hümâm, Fethu’l-Kadîr, VI, 218; Hattâb, Mevâhibü’l-Celîl, VI, 22',
      },
      {
        layer: 'klasikTedvin',
        eraLabel: 'Klasik Şerh & Fetâvâ',
        periodSpan: 'H. 400–850 / M. 1010–1446',
        keyActors: 'Ensârî, Burhâneddin el-Buhârî, Kâdîhân',
        coreDevelopment:
          'Taşınır (menkul) malların örf ve teâmül varsa vakfedilebileceği ilkesi (İmam Muhammed çizgisi) sistemleştirilerek kitap, silah ve nakdin vakfedilmesine kapı aralandı.',
        turningPoint:
          'Örfün (teâmül) taşınmaz şartına istisna getiren meşru bir delil olarak kabul edilmesi.',
        primarySource: 'İbn Âbidîn, Reddü’l-Muhtâr, IV, 363; Burhâneddin, el-Muhîtu’l-Burhânî, VI, 114',
      },
      {
        layer: 'osmanliMecelle',
        eraLabel: 'Osmanlı & Para Vakıfları Çağı',
        periodSpan: 'H. 900–1340 / M. 1495–1922',
        keyActors: 'Şeyhülislâm Ebüssuûd Efendi, Çivizâde, İmam Birgivî',
        coreDevelopment:
          'Rumeli ve Anadolu’da binlerce para vakfı kuruldu. Çivizâde ve Birgivî faize yol açtığı ve aslı tükendiği gerekçesiyle karşı çıkarken, Ebüssuûd Efendi kamu düzeni, toplumun teâmülü ve İmam Züfer’in görüşüyle para vakıflarını resmen savunup kanunlaştırdı.',
        turningPoint:
          'Klasik bir azınlık içtihadının (İmam Züfer) toplumsal maslahatla resmî devlet politikasına dönüşmesi.',
        primarySource: 'Ebüssuûd, Risâle fî Vakfi’n-Nukûd; Birgivî, es-Seyfü’s-Sârim',
      },
      {
        layer: 'cagdasDonem',
        eraLabel: 'Çağdaş Dönem & Kurullar',
        periodSpan: '2004–Günümüz',
        keyActors: 'İslam Fıkıh Akademisi (İİFA), AAOIFI, Modern İslam İktisadı Kurumları',
        coreDevelopment:
          'İİFA 2004 Maskat kararı (no. 140/6/15) nakit paranın karz-ı hasen veya helâl yatırım fonlarıyla işletilmek üzere vakfedilmesini resmen caiz gördü; bugün enflasyona karşı korumalı vakıf sukûku ve dijital mikro-finans havuzları uygulanmaktadır.',
        turningPoint:
          'Osmanlı’daki tartışmalı “muâmele-i şer‘iyye” yerine şeffaf katılım fonu, kira sertifikası ve karz-ı hasen araçlarına geçiş.',
        primarySource: 'İİFA Karar No: 140 (6/15), 2004; AAOIFI Şer‘î Standart No: 33 (Vakıf)',
      },
    ],
    comparativeMatrix: [
      {
        dimension: 'Vakıfta Ebedîlik (Te’bîd) İlkesi',
        classicalForm:
          'Klasik çoğunluk ebedîliği yalnızca taşınmaz aynın (toprak, bina) varlığıyla özdeşleştirmiştir.',
        contemporaryReflection:
          'Paranın kendisi değil “satın alma değeri / sermaye havuzu” (hükmî mislîlik) korunarak ebedîlik sağlanır.',
        continuity: 'Örfe Bağlı Dönüşüm',
        analyticBridge:
          'Aynî devamlılıktan “kıymet ve sermaye devamlılığına” geçiş, vakfın sosyal gaye (maslahat) özünü korur.',
      },
      {
        dimension: 'Sermayenin İşletilmesi ve Risk',
        classicalForm:
          'Osmanlı’da mudârebe ve tartışmalı muâmele-i şer‘iyye (sabit oranlı îne/istiglâl) yöntemleri kullanıldı.',
        contemporaryReflection:
          'Katılım endeksi hisseleri, kira sertifikaları (sukûk) ve profesyonel portföy yönetimi ile faizsiz getiri üretilir.',
        continuity: 'Sâbit İlke',
        analyticBridge:
          'İmam Birgivî’nin faiz hilesi eleştirisi bugün hâlâ geçerlidir: Nakit vakfı yalnızca gerçek, şer‘an helâl yatırımlarla işletilmelidir.',
      },
      {
        dimension: 'Enflasyon Karşısında Ana Paranın Korunması',
        classicalForm:
          'Altın ve gümüş sikke döneminde para değer aşınması tağşiş dönemleri dışında sınırlıydı.',
        contemporaryReflection:
          'İtibarî kâğıt parada enflasyon vakıf anaparasını eritebilir; gelir fazlasının bir kısmının anaparaya eklenmesi gerekir.',
        continuity: 'Örfe Bağlı Dönüşüm',
        analyticBridge:
          'Klasik “vakıf malının imar ve bakımı hayır harcamasından önce gelir” kaidesi bugün enflasyon telafi fonu olarak uygulanır.',
      },
      {
        dimension: 'Katılım ve Kapsayıcılık',
        classicalForm:
          'Taşınmaz vakıf yalnızca büyük mülk sahiplerine açıkken, para vakfı orta sınıf esnafın da hayra katılmasını sağladı.',
        contemporaryReflection:
          'Dijital mikro-bağış ve vakıf kitle fonlaması (crowdfunding) binlerce küçük birikimi kalıcı sosyal sermayeye dönüştürür.',
        continuity: 'Esnek / İçtihadî',
        analyticBridge:
          'Çoklu vâkıfın (hisse/pay şeklinde) aynı nakit vakıf havuzuna katılması çağdaş sosyal finansın en güçlü aracıdır.',
      },
    ],
    madhhabAnchors: [
      {
        madhhab: 'hanefi',
        label: 'Hanefî Mezhebi',
        classicalPosition:
          'İmam Züfer mudârebe yoluyla caiz gördü; Osmanlı uleması teâmül ve maslahatla bunu müftâ-bih hâle getirdi.',
        usulBasis: 'Teâmül (Yerleşik Örf) ve İstihsan',
        keyWork: 'İbn Âbidîn, Reddü’l-Muhtâr, IV, 364; Ebüssuûd, Risâle',
      },
      {
        madhhab: 'maliki',
        label: 'Mâlikî Mezhebi',
        classicalPosition:
          'Taşınırların ve özellikle karz-ı hasen için nakit paranın vakfedilmesine meşhur/kabul gören görüşle cevaz verir.',
        usulBasis: 'Mesâlih-i Mürsele ve Geçici Vakıf İmkânı',
        keyWork: 'Sahnûn, el-Müdevvene, IV, 421; Desûkî, Hâşiye, IV, 77',
      },
      {
        madhhab: 'safii',
        label: 'Şâfiî Mezhebi',
        classicalPosition:
          'Klasik mezhep görüşü, aynî olarak kalıcı olmadığından paranın vakfını geçersiz sayar (süs/kiralık sikke hariç).',
        usulBasis: 'Aynın Bâki Kalması Şartı',
        keyWork: 'Nevevî, Ravdatü’t-Tâlibîn, V, 314',
      },
      {
        madhhab: 'hanbeli',
        label: 'Hanbelî Mezhebi',
        classicalPosition:
          'Meşhur görüş caiz görmez; ancak İbn Teymiyye’den nakledilen rivayet ve bazı Hanbelîler karz amaçlı para vakfını sahih sayar.',
        usulBasis: 'Tebârru‘ Akitlerinde Genişlik ve Fayda İlkesi',
        keyWork: 'İbn Kudâme, el-Muğnî, VI, 232; Merdâvî, el-İnsâf, VII, 11',
      },
    ],
    sabitler: [
      'Vakıf gelirlerinin faizsiz, meşru ve şeffaf alanlardan elde edilmesi.',
      'Vâkıfın meşru şartına riayet (“Şart-ı vâkıf nass-ı şâri‘ gibidir”) ve mütevelli emanet sorumluluğu.',
      'Ana sermayenin korunması ve yalnızca kâr/semerenin yahut döner karz-ı hasen faydasının dağıtılması.',
    ],
    mutegayyirler: [
      'Vakıf konusunun taşınmazdan nakit sermaye, şirket hissesi ve fikrî mülkiyet gelirlerine genişlemesi.',
      'Sermaye işletme aracının yerel esnaf kredisinden denetimli katılım fonlarına ve sukûka dönüşmesi.',
      'Vakıf yönetiminin bireysel mütevellilikten kurumsal denetim ve kamuya açık dijital raporlamaya evrilmesi.',
    ],
    contemporaryInstitutions: [
      {
        institution: 'İslam Fıkıh Akademisi (İİFA / Maskat)',
        reference: 'Karar No: 140 (6/15), 2004',
        stance:
          'Nakit paranın karz-ı hasen vermek veya şer‘an caiz yatırım ortaklıklarıyla işletilip kârını hayra sarf etmek üzere vakfedilmesi caizdir.',
      },
      {
        institution: 'AAOIFI Şer‘î Kurulu',
        reference: 'Şer‘î Standart No: 33 (el-Vakf)',
        stance:
          'Nakit para, şirket payı ve yatırım sertifikalarının vakfedilmesini, anaparanın enflasyon ve riskten korunması şartıyla onaylar.',
      },
    ],
    synthesisPreview:
      'Para vakıfları tarihi, klasik fıkıh içinde bir azınlık görüşünün (İmam Züfer ve Mâlikî yaklaşımı) toplumsal ihtiyaç ve sahih örfle nasıl kurumsal bir medeniyet aracına dönüştüğünü kanıtlar. Günümüzde faiz hilelerinden arındırılmış nakit vakıfları, karz-ı hasen ve katılım fonlarıyla birleştirildiğinde İslam sosyal finansının en güçlü aracıdır.',
    linkedMeseleId: 'vakfin-baglayiciligi-ve-mulkiyeti',
    linkedKaideIds: ['kaide-36', 'kaide-39', 'kaide-58'],
    linkedUsulIds: ['orf', 'mesalih-i-mursele', 'istihsan'],
    linkedSahabeId: 'hz-omer',
  },
  {
    id: 'mehir-nafaka-ve-aile-hukuku',
    code: 'KRS-04',
    domain: 'Aile Hukuku',
    title: 'Mehir, Nafaka ve Modern Aile Hukukunda Mal Rejimi & Enflasyon',
    shortTitle: 'Mehir, Nafaka & Mal Rejimi',
    arabicTitle: 'المهر والنفقة والنظام المالي للأسرة المعاصرة',
    researchQuestion:
      'Klasik fıkhın “mal ayrılığı, kocanın tek taraflı nafaka yükümlülüğü ve mehir” eksenindeki aile maliyesi, kadının aktif iş hayatına katıldığı ve yüksek enflasyonun yaşandığı modern aile hukukunda nasıl dengelenir?',
    classicalConcept: 'Mehir (Muaccel/Müeccel), Nafaka-i Zevce, Mal Ayrılığı İlkesi',
    contemporaryCounterpart: 'Edinilmiş Mallara Katılma Rejimi, Müeccel Mehrin Enflasyon Güncellemesi, Yoksulluk Nafakası',
    executiveSummary:
      'İslam aile hukuku, kadına evlilikle birlikte bağımsız mülkiyet hakkı ve mehir/nafaka güvencesi tanıyarak döneminin çok ilerisinde bir ekonomik koruma oluşturdu. Günümüzde eşlerin ortak gelirle mal edinmesi ve müeccel mehrin kâğıt para enflasyonuyla erimesi, klasik kuralların makâsıd ve adalet ekseninde yeniden okunmasını gerektiriyor.',
    historicalStages: [
      {
        layer: 'asriSaadet',
        eraLabel: 'Asr-ı Saâdet & Sahâbe',
        periodSpan: 'H. 1–100 / M. 622–719',
        keyActors: 'Hz. Ömer, Hz. Âişe, İbn Mes‘ûd, Hz. Ali',
        coreDevelopment:
          'Mehir kadının şahsî mülkü (Nisâ 4/4) olarak kesinleşti; Hz. Ömer’in mehir üst sınırı koyma teklifine Kureyşli bir hanımın âyetle itiraz etmesi üzerine tavan sınırından vazgeçildi; nafaka kocanın mâlî sorumluluğu olarak yerleşti.',
        turningPoint:
          'Kadının evlilik içinde bağımsız malvarlığı (zimmet-i mâliyye) ve mehir güvencesinin nassla tescili.',
        primarySource: 'İbn Ebî Şeybe, el-Musannef, III, 487; Mâlik, el-Muvatta’, Nikâh, 8',
      },
      {
        layer: 'tesekkul',
        eraLabel: 'Teşekkül & Dört Mezhep',
        periodSpan: 'H. 100–300 / M. 719–912',
        keyActors: 'Ebû Hanîfe, İmam Mâlik, İmam Şâfiî, Ahmed b. Hanbel',
        coreDevelopment:
          'Mehir alt sınırı (Hanefî 10 dirhem, Mâlikî 3 dirhem, Şâfiî/Hanbelî mal değeri taşıyan her şey) ve nafakanın kocanın mı yoksa her iki eşin hâline göre mi takdir edileceği detaylandırıldı.',
        turningPoint:
          'Boşanma sonrası iddet nafakası ile evlilik içi nafaka arasındaki sınırların belirlenmesi ve kocanın nafaka aczinde tefrîk (yargısal boşanma) ihtilafı.',
        primarySource: 'Kâsânî, Bedâi‘u’s-Sanâi‘, II, 275; İbn Kudâme, el-Muğnî, VIII, 195',
      },
      {
        layer: 'klasikTedvin',
        eraLabel: 'Klasik Şerh & Fetâvâ',
        periodSpan: 'H. 300–900 / M. 912–1495',
        keyActors: 'Serahsî, Nevevî, İbn Kayyim, İbn Âbidîn’in öncülleri',
        coreDevelopment:
          'Müeccel mehrin (boşanma veya ölüm hâlinde ödenen kısım) yaygınlaşması, ev eşyalarının kime ait olduğu (metâ‘u’l-beyt) karineleri ve kadının ev içi emeğinin karşılığı tartışmaları fetâvâ kitaplarında geniş yer buldu.',
        turningPoint:
          'Müeccel mehrin boşanma karşısında kadını koruyan bir sosyal güvence mekanizmasına dönüşmesi.',
        primarySource: 'Serahsî, el-Mebsût, V, 180; İbn Kayyim, Zâdü’l-Me‘âd, V, 456',
      },
      {
        layer: 'osmanliMecelle',
        eraLabel: 'Osmanlı & Hukûk-ı Âile Kararnâmesi',
        periodSpan: 'H. 1336 / M. 1917',
        keyActors: 'Osmanlı Adliye Nezâreti Hukûk-ı Âile Komisyonu',
        coreDevelopment:
          '1917 Hukûk-ı Âile Kararnâmesi (md. 80–101), kocanın nafaka ödeyememesi hâlinde Hanefî çizgisinden ayrılarak Mâlikî/Şâfiî görüşüyle kadına yargısal boşanma hakkı tanıdı ve evlilik sözleşmesine şart eklemeyi (Hanbelî yaklaşımı) kanunlaştırdı.',
        turningPoint:
          'Mezhepler arası seçici kanunlaştırma (tahayyür) ile kadının mâlî ve hukukî mağduriyetinin giderilmesi.',
        primarySource: '1917 Hukûk-ı Âile Kararnâmesi, md. 38, 80–101, 126',
      },
      {
        layer: 'cagdasDonem',
        eraLabel: 'Çağdaş Dönem & Modern Hukuk',
        periodSpan: '1980–Günümüz',
        keyActors: 'Din İşleri Yüksek Kurulu, Avrupa Fetva Konseyi, İslam Ülkeleri Aile Kanunları',
        coreDevelopment:
          'Müeccel mehrin enflasyon karşısında satın alma gücünün korunması (altın/döviz veya endeksle belirlenmesi), boşanmada mut‘a tazminatı ve eşlerin ortak kazançla edindiği mallarda katkı payı/katılma alacağı fıkhî zeminde tartışılmaktadır.',
        turningPoint:
          'Evlilik içi ortak emek ve yüksek enflasyon karşısında klasik mal ayrılığı ile hakkaniyetli paylaşımın uzlaştırılması.',
        primarySource: 'İİFA Karar No: 115 (9/12); DİYK Mehir ve Enflasyon Kararları; Fas Müdevvenetü’l-Üsre md. 49',
      },
    ],
    comparativeMatrix: [
      {
        dimension: 'Mülkiyet ve Mal Rejimi',
        classicalForm:
          'Tam mal ayrılığı esastır; kadının getirdiği veya kazandığı mal yalnızca kendisine aittir, kocanın tasarruf hakkı yoktur.',
        contemporaryReflection:
          'Eşlerin müşterek çalışması ve ev içi emeğin değer üretmesi sebebiyle “edinilmiş mallara katılma” veya ortaklık sözleşmesi gündeme gelmiştir.',
        continuity: 'Esnek / İçtihadî',
        analyticBridge:
          'Klasik mal ayrılığı kadının mülkiyetini koruma amaçlıdır; eşlerin rızasıyla nikâhta veya evlilik içinde ortaklık/katkı sözleşmesi yapması Hanbelî ve Mâlikî (kadd ve si‘âye) birikimiyle uyumludur.',
      },
      {
        dimension: 'Müeccel Mehir ve Enflasyon',
        classicalForm:
          'Altın/gümüş (dirhem/dinar) üzerinden tayin edildiğinden yıllar geçse de değer kaybı yaşamazdı.',
        contemporaryReflection:
          'Kâğıt para olarak belirlenen müeccel mehir on yıllar sonra sembolik bir rakama düşerek koruma işlevini yitirmektedir.',
        continuity: 'Örfe Bağlı Dönüşüm',
        analyticBridge:
          'İbn Âbidîn’in paranın değer kaybında “akdin yapıldığı gündeki kıymet” (kıymet-i yevmi’l-akd) yaklaşımı bugün altın/endeksli mehir tavsiyesine temel oluşturur.',
      },
      {
        dimension: 'Boşanma Sonrası Maddî Güvence',
        classicalForm:
          'İddet nafakası + müeccel mehir + Kur’ânî “mut‘a” (Bakara 2/236, 241) tazminatı ile sağlanırdı.',
        contemporaryReflection:
          'Süresiz nafaka tartışmaları; birçok çağdaş fakih sınırsız aylık nafaka yerine makul toplu “mut‘a tazminatı” ve sosyal güvenlik desteğini önermektedir.',
        continuity: 'Sâbit İlke',
        analyticBridge:
          'Boşanan kadının mağdur edilmemesi sabit bir makâsıd ilkesidir; ödeme biçimi (iddet nafakası + hakkaniyetli mut‘a) içtihadî araçtır.',
      },
      {
        dimension: 'Çalışan Eşin Aile Bütçesine Katkısı',
        classicalForm:
          'Klasik toplumda hane gelirini tek başına koca sağladığından nafaka tümüyle kocaya yüklenmiştir.',
        contemporaryReflection:
          'Kadının dışarıda çalışması ve gönüllü katkısı yaygınlaşmış; rızaya dayalı bütçe paylaşımı ve ev işi dağılımı örfî anlaşmalara bağlanmıştır.',
        continuity: 'Esnek / İçtihadî',
        analyticBridge:
          'Kadının ev bütçesine katkısı hukuken zorunlu kılınamaz; ancak karşılıklı rıza ve maruf (Bakara 2/228) çerçevesinde paylaşım teşvik edilir.',
      },
    ],
    madhhabAnchors: [
      {
        madhhab: 'hanefi',
        label: 'Hanefî Mezhebi',
        classicalPosition:
          'Mehir alt sınırı 10 dirhem gümüştür; nafaka her iki eşin mâlî durumuna göre takdir edilir; mal ayrılığı esastır.',
        usulBasis: 'Nisap Kıyaslaması ve Örfî Denklik',
        keyWork: 'Kâsânî, Bedâi‘u’s-Sanâi‘, II, 275; İbn Âbidîn, III, 101',
      },
      {
        madhhab: 'maliki',
        label: 'Mâlikî Mezhebi',
        classicalPosition:
          'Mehir alt sınırı 3 dirhemdir; Kuzey Afrika Mâlikî örfünde kadının ev/tarım emeğine ortaklık payı tanıyan “el-kadd ve’s-si‘âye” içtihadı gelişmiştir.',
        usulBasis: 'Örf-i Amelî, Maslahat ve Hakkaniyet',
        keyWork: 'Desûkî, Hâşiye, II, 297; Fas Aile Kanunu (2004) md. 49',
      },
      {
        madhhab: 'safii',
        label: 'Şâfiî Mezhebi',
        classicalPosition:
          'Mehrin alt sınırı yoktur; boşanmada mut‘a tazminatını (kusursuz boşanan kadın için) vâcip sayar.',
        usulBasis: 'Kur’ân Nassının Umumu (Bakara 2/241)',
        keyWork: 'Nevevî, el-Minhâc; Şirbînî, Muğni’l-Muhtâc, IV, 366',
      },
      {
        madhhab: 'hanbeli',
        label: 'Hanbelî Mezhebi',
        classicalPosition:
          'Nikâh akdine kadının lehine olan (çalışma, ikamet, mâlî güvence gibi) ek şartların konulmasını ve bağlayıcılığını kabul eder.',
        usulBasis: 'Şartlara Vefa Hadisi ve Akit Serbestisi',
        keyWork: 'İbn Kudâme, el-Muğnî, VII, 92',
      },
    ],
    sabitler: [
      'Mehrin kadının müstakil ve dokunulmaz hakkı olması.',
      'Evlilik süresince ailenin geçim güvencesinin (nafaka) ihmal edilmemesi ve boşanmada adalet/ihsan ölçüsü.',
      'Kadının şahsî malvarlığı üzerinde bağımsız tasarruf ehliyeti.',
    ],
    mutegayyirler: [
      'Müeccel mehrin enflasyona karşı altın, döviz veya fiyat endeksiyle korunması.',
      'Ortak çalışma ile edinilen mallarda “kadd ve si‘âye” benzeri hakkaniyetli katkı payı sözleşmeleri.',
      'Boşanma sonrası mut‘a tazminatının modern sosyal güvenlik ve hukuk sistemleriyle entegre edilmesi.',
    ],
    contemporaryInstitutions: [
      {
        institution: 'Din İşleri Yüksek Kurulu (DİYK)',
        reference: 'Mehir, Nafaka ve Mal Paylaşımı Fetvaları',
        stance:
          'Müeccel mehrin değerini koruyacak biçimde altın vb. üzerinden belirlenmesini tavsiye eder; ortak kazançla alınan mallarda katkı oranında hak doğduğunu belirtir.',
      },
      {
        institution: 'Fas Aile Kanunu (Müdevvenetü’l-Üsre)',
        reference: 'Madde 49 (2004 Reformu)',
        stance:
          'Mâlikî “kadd ve si‘âye” geleneğine dayanarak eşlerin mal ayrılığını korurken evlilikte edinilen malların paylaşımı için ayrı sözleşme yapabilmesini kanunlaştırmıştır.',
      },
    ],
    synthesisPreview:
      'Klasik fıkhın mal ayrılığı ve mehir sistemi kadını koruma gayesi taşır; ancak yüksek enflasyon ve çift gelirli hane yapısı bu gayeyi gerçekleştirmek için enflasyona endeksli mehir, Şâfiî çizgisindeki mut‘a tazminatı ve Mâlikî “kadd ve si‘âye” geleneğinden beslenen adil katkı payı sözleşmeleriyle desteklenmelidir.',
    linkedMeseleId: 'evlilikte-maddi-sorumluluk-ve-nafaka',
    linkedKaideIds: ['kaide-19', 'kaide-36', 'kaide-39'],
    linkedUsulIds: ['orf', 'mesalih-i-mursele', 'istihsan'],
    linkedSahabeId: 'hz-aise',
  },
  {
    id: 'tibbi-zaruret-ve-biyoetik',
    code: 'KRS-05',
    domain: 'Güncel Meseleler',
    title: 'Klasik Zaruret Kuramı ve Çağdaş Biyoetik (Organ Nakli & Tıbbî Müdahale)',
    shortTitle: 'Zaruret & Çağdaş Biyoetik',
    arabicTitle: 'نظرية الضرورة الفقهية وقضايا الأخلاقيات الحيوية المعاصرة',
    researchQuestion:
      'Klasik fıkıhta açlık, can güvenliği ve yaralanma örnekleri etrafında şekillenen “zaruretler memnû olan şeyleri mübah kılar” ilkesi, beyin ölümü, organ nakli ve genetik/yapay zekâ destekli tıbbî müdahalelerde hangi etik sınırlarla uygulanır?',
    classicalConcept: 'Iztırâr (Zaruret), Tedâvî, Hürmetü’l-Meyyit, İrtikâb-ı Ehaffi’ş-Şerreyn',
    contemporaryCounterpart: 'Canlıdan ve Kadavradan Organ Nakli, Beyin Ölümü Kriteri, Gen Tedavisi ve Tıbbî Aydınlatılmış Onam',
    executiveSummary:
      'Klasik fakihler insan bedeninin Allah’ın emaneti olduğunu (hürmetü’l-âdemî) vurgularken aynı zamanda “bir insanı yaşatmanın tüm insanlığı yaşatmak gibi olduğu” (Mâide 5/32) ilkesi ve zaruret kaideleriyle hayat kurtarıcı müdahalelere kapı açmışlardı. Çağdaş biyoetik, bu iki yüksek değer arasındaki dengeyi modern tıp verileriyle yeniden kurmaktadır.',
    historicalStages: [
      {
        layer: 'asriSaadet',
        eraLabel: 'Asr-ı Saâdet & Sahâbe',
        periodSpan: 'H. 1–100 / M. 622–719',
        keyActors: 'Hz. Peygamber (s.a.v.), Hz. Ömer, Sa‘d b. Ebî Vakkâs',
        coreDevelopment:
          '“Tedavi olunuz; Allah şifasını yaratmadığı hiçbir hastalık indirmemiştir” hadisiyle tıp teşvik edildi; Arfece b. Es‘ad’a savaşta kopan burnunun yerine altından protez takma ruhsatı verildi; ölünün kemiğini kırmanın diri gibiliği ilkesiyle beden dokunulmazlığı korundu.',
        turningPoint:
          'Tedavi ruhsatı ile insan bedeninin saygınlığı (kerâmetü’l-insân) arasında ikili ilke çerçevesi.',
        primarySource: 'Ebû Dâvûd, Tıb, 1, Hâtem, 7; İbn Mâce, Cenâiz, 63',
      },
      {
        layer: 'tesekkul',
        eraLabel: 'Teşekkül & Dört Mezhep',
        periodSpan: 'H. 100–300 / M. 719–912',
        keyActors: 'Ebû Hanîfe, İmam Mâlik, İmam Şâfiî, Ahmed b. Hanbel',
        coreDevelopment:
          'Ölü annenin karnındaki canlı cenini kurtarmak için bedene cerrahî müdahale (şakk-ı batn) veya yutulan kıymetli malın çıkarılması gibi zaruret-hürmet çatışmaları tartışıldı; Şâfiî, Mâlikî ve Hanefîlerin çoğu canlı hayatı kurtarmayı üstün tuttu.',
        turningPoint:
          'Dirinin kesin hayat hakkının (hıfzü’n-nefs) ölünün beden bütünlüğüne (hürmetü’l-meyyit) öncelenmesi.',
        primarySource: 'Nevevî, el-Mecmû‘, V, 301; İbn Kudâme, el-Muğnî, II, 413',
      },
      {
        layer: 'klasikTedvin',
        eraLabel: 'Klasik Şerh & Kavâid',
        periodSpan: 'H. 400–900 / M. 1010–1495',
        keyActors: 'İzz b. Abdisselâm, Karâfî, Şâtıbî, İbn Nüceym',
        coreDevelopment:
          'Beş zarûriyyât hiyerarşisi (makâsıd), zaruretin miktarınca takdir edilmesi ve iki zarardan hafif olanın tercih edilmesi (ehvenü’ş-şerreyn) sistematik kavâid hukukuna dönüştürüldü.',
        turningPoint:
          'Bireysel ruhsatlardan kapsamlı “maslahat-mefsedet terazisi”ne geçiş.',
        primarySource: 'İzz b. Abdisselâm, Kavâidü’l-Ahkâm, I, 65; İbn Nüceym, el-Eşbâh, s. 85',
      },
      {
        layer: 'osmanliMecelle',
        eraLabel: 'Osmanlı & Mecelle Kaideleri',
        periodSpan: 'H. 1285–1340 / M. 1869–1922',
        keyActors: 'Mecelle Cemiyeti, Osmanlı Tıbbiye-i Şâhâne Fetvaları',
        coreDevelopment:
          'Mecelle md. 21 (“Zaruretler memnû olan şeyleri mübah kılar”), md. 22 (“Zaruretler kendi miktarlarınca takdir olunur”) ve md. 27–28 (“Ehven-i şerreyn”) kanunlaştı; tıp eğitimi için otopsi/teşrih ruhsatları tartışıldı.',
        turningPoint:
          'Modern tıp eğitimi ve cerrahî uygulamaların Mecelle zaruret kaideleriyle temellendirilmesi.',
        primarySource: 'Mecelle-i Ahkâm-ı Adliyye, md. 17, 21, 22, 27, 28',
      },
      {
        layer: 'cagdasDonem',
        eraLabel: 'Çağdaş Dönem & Biyoetik Kurulları',
        periodSpan: '1980–Günümüz',
        keyActors: 'İslam Fıkıh Akademisi (İİFA), Din İşleri Yüksek Kurulu, İslam Tıp Bilimleri Örgütü (IOMS)',
        coreDevelopment:
          'DİYK 1980 kararı ve İİFA 1988 Cidde kararı (no. 26/1/4); ticaret/satış konusu edilmemesi, vericiye hayatî zarar vermemesi ve tam rıza şartıyla canlıdan ve beyin ölümü gerçekleşmiş kadavradan organ naklini caiz gördü.',
        turningPoint:
          'Disiplinlerarası (fakih + uzman hekim) kolektif içtihat modelinin yerleşmesi.',
        primarySource: 'İİFA Karar No: 17 (1986) & No: 26 (1988); DİYK Organ Nakli Kararı (03.03.1980)',
      },
    ],
    comparativeMatrix: [
      {
        dimension: 'Beden Üzerinde Tasarruf Sınırı',
        classicalForm:
          'İnsan kendi bedeninin mutlak maliki değil emanetçisidir; bedenin parça parça satılması (bey‘u eczâi’l-âdemî) haramdır.',
        contemporaryReflection:
          'Organ satışı kesinlikle yasak kalırken, bedelsiz ve hayat kurtarıcı bağış (teberru‘) zaruret ve îsâr ilkesiyle meşru görülür.',
        continuity: 'Sâbit İlke',
        analyticBridge:
          'İnsan organının ticarî meta olamaması sabit ilkedir; rızaya dayalı karşılıksız bağış ise modern tıbbın sunduğu yeni yaşatma aracıdır.',
      },
      {
        dimension: 'Ölümün Tespiti',
        classicalForm:
          'Nefesin ve nabzın durması, gözün sabitlenmesi gibi döneminin klinik belirtileri (örf-i etıbbâ) esas alınırdı.',
        contemporaryReflection:
          'Yoğun bakım cihazları nedeniyle kalp-akciğer desteği sürerken “beyin sapı ölümü” modern tıbbî kriter olarak tartışılmaktadır.',
        continuity: 'Örfe Bağlı Dönüşüm',
        analyticBridge:
          'Ölüm belirtisinin tespiti nassî değil tıbbî (ehl-i hibre) bir olgudur; bu nedenle kesin, geri dönüşsüz uzman heyet raporu aranır.',
      },
      {
        dimension: 'Zaruret Ölçüsü ve İstismar Freni',
        classicalForm:
          'Zaruret yalnızca başka helâl çare kalmadığında ve ihtiyaç miktarınca geçerlidir (Mecelle md. 22).',
        contemporaryReflection:
          'Gen düzenleme (CRISPR) ve yapay zekâ tıbbında tedavi amaçlı müdahale teşvik edilirken, estetik/nesil mühendisliği ve insan onurunu zedeleyen deneyler sınırlanır.',
        continuity: 'Sâbit İlke',
        analyticBridge:
          'Zaruret ilkesi sınırsız serbesti değil, “tedavi” ile “keyfî müdahale” arasına çizilen hassas etik kalkandır.',
      },
      {
        dimension: 'Hekim Sorumluluğu (Damânü’t-Tabîb)',
        classicalForm:
          'Ehliyetli hekim hastanın izniyle tıp usulüne uygun tedavi yapar ve kusuru olmazsa tazminle sorumlu tutulmaz (Mecelle md. 92–93).',
        contemporaryReflection:
          'Aydınlatılmış onam, malpraktis sigortası ve yapay zekâ destekli teşhis sistemlerinde hekim-algoritma sorumluluk paylaşımı doğmuştur.',
        continuity: 'Esnek / İçtihadî',
        analyticBridge:
          'Klasik “ehliyet + izin + kusursuzluk” üçlüsü, bugün algoritmik karar desteğinde dahi nihai denetim sorumluluğunu insanda tutar.',
      },
    ],
    madhhabAnchors: [
      {
        madhhab: 'hanefi',
        label: 'Hanefî Mezhebi',
        classicalPosition:
          'İnsan parçalarının satımını ve kural olarak kullanımını men eder; ancak kesin zaruret ve hayat kurtarma hâlinde ehven-i şerreyn ilkesini işletir.',
        usulBasis: 'İstihsan-ı Zaruret ve Mecelle Kaideleri',
        keyWork: 'İbn Âbidîn, Reddü’l-Muhtâr, V, 215; Mecelle md. 21–28',
      },
      {
        madhhab: 'maliki',
        label: 'Mâlikî Mezhebi',
        classicalPosition:
          'Hıfzü’n-nefs (canın korunması) zarûriyyâtını merkeze alarak ağır toplumsal/bireysel zararın giderilmesinde maslahat-ı mürseleyi uygular.',
        usulBasis: 'Makâsıdü’ş-Şerîa ve Maslahat',
        keyWork: 'Şâtıbî, el-Muvâfakât, II, 17–25; Karâfî, el-Furûk',
      },
      {
        madhhab: 'safii',
        label: 'Şâfiî Mezhebi',
        classicalPosition:
          'Dirinin hayatını kurtarmak için ölünün karnının açılmasını ve zaruret hâlinde kemik/doku naklini (bazı kayıtlarla) klasik eserlerde en erken tartışan mezheptir.',
        usulBasis: 'Canın Korunmasının Ölü Hürmetine Önceliği',
        keyWork: 'Nevevî, el-Mecmû‘, V, 301; IX, 44',
      },
      {
        madhhab: 'hanbeli',
        label: 'Hanbelî Mezhebi',
        classicalPosition:
          'Zaruret sınırlarını sıkı tutar; ancak tıbbî tedavide maslahatın ağır bastığı durumlarda nassla çatışmayan çözümlere cevaz verir.',
        usulBasis: 'Zararın İzalesi ve İhtiyat İlkesi',
        keyWork: 'İbn Kudâme, el-Muğnî, II, 413; İbn Kayyim, et-Tıbbü’n-Nebevî',
      },
    ],
    sabitler: [
      'İnsan onuru (kerâmetü’l-insân) ve organ/dokuların kesinlikle ticarî meta hâline getirilememesi.',
      'Canlı vericinin hayatını veya temel işlevini tehlikeye atan müdahalenin haram oluşu (“Zarar kendi misliyle izâle olunmaz”, Mecelle md. 25).',
      'Genetik müdahalelerde nesep ve insan fıtratının korunması (Hıfzü’n-Nesl).',
    ],
    mutegayyirler: [
      'Ölüm ve iyileşme kriterlerinin modern tıp teknolojisi ve uzman heyetlerce güncellenmesi.',
      'Klasik basit cerrahî müdahaleden organ nakli, kök hücre ve hedefe yönelik gen tedavisine geçilmesi.',
      'Hekimin şahsî bilgi değerlendirmesinden çok disiplinli hastane etik kurullarına geçiş.',
    ],
    contemporaryInstitutions: [
      {
        institution: 'İslam Fıkıh Akademisi (İİFA / Cidde)',
        reference: 'Karar No: 26 (1/4), 1988',
        stance:
          'Karşılıksız olmak, rıza/vasiyet bulunmak ve vericiye zarar vermemek şartıyla canlıdan yenilenebilir veya çift organların ve kadavradan organların naklini caiz görmüştür.',
      },
      {
        institution: 'Din İşleri Yüksek Kurulu (DİYK)',
        reference: 'Karar Tarihi: 03.03.1980',
        stance:
          'Zaruret, tıbbî başarı kanaati, rıza ve ücret alınmaması şartlarıyla organ ve doku naklinin caiz olduğuna hükmetmiştir.',
      },
    ],
    synthesisPreview:
      'Klasik zaruret teorisi (Mecelle md. 21–28), çağdaş biyoetik meselelerde ne katı bir teknoloji karşıtlığına ne de sınırsız bir faydacılığa izin verir. Çerçeve nettir: Canı kurtaran ve insan onurunu koruyan tıbbî müdahale teşvik edilir; ticarileşme, nesep ihlali ve vericiye ağır zarar kesin biçimde reddedilir.',
    linkedMeseleId: 'organ-ve-doku-nakli',
    linkedKaideIds: ['kaide-21', 'kaide-22', 'kaide-25', 'kaide-28'],
    linkedUsulIds: ['mesalih-i-mursele', 'kiyas', 'sedd-i-zerai'],
    linkedSahabeId: 'hz-omer',
  },
  {
    id: 'gayrimaddi-mulkiyet-ve-telif',
    code: 'KRS-06',
    domain: 'Usûl & Metodoloji',
    title: 'Klasik Mâl–Menfaat Ayrımı ve Dijital Fikrî Mülkiyet (Telif, Patent, Yapay Zekâ)',
    shortTitle: 'Mâl-Menfaat & Dijital Telif',
    arabicTitle: 'مفهوم المال والمنفعة والملكية الفكرية في العصر الرقمي',
    researchQuestion:
      'Hanefîlerin “mâl” kavramını maddî eşya (ayn) ile sınırlayan klasik tanımı karşısında cumhurun menfaatleri mâl sayan yaklaşımı, yazılım, telif, patent ve yapay zekâ üretimi dijital varlıkların hukukî statüsünü nasıl belirler?',
    classicalConcept: 'Mâl-ı Mütekavvim, Menâfi‘ (Menfaatler), Hukûk-ı Mücerrede ve Örf',
    contemporaryCounterpart: 'Telif Hakları, Patent, Ticari Marka, Yazılım Lisansları, Dijital Veri ve Yapay Zekâ Çıktıları',
    executiveSummary:
      'Sanayi ve bilgi toplumunun en büyük serveti artık tarla veya altın değil; yazılım kodu, patent, marka değeri ve dijital içeriktir. Klasik fıkıhta “menfaatler ve mücerred haklar mal sayılır mı?” tartışması, günümüz fikrî mülkiyet hukukunun İslam hukuku içindeki meşruiyetini temellendiren anahtar usûl meselesidir.',
    historicalStages: [
      {
        layer: 'asriSaadet',
        eraLabel: 'Asr-ı Saâdet & Sahâbe',
        periodSpan: 'H. 1–100 / M. 622–719',
        keyActors: 'Hz. Peygamber (s.a.v.), Hz. Ömer, Zeyd b. Sâbit',
        coreDevelopment:
          'İnsanların emeğine ve malına haksız el uzatılması (bâtıl yollarla mal yemek, Nisâ 4/29) kesin biçimde yasaklandı; Kur’ân ve ilim öğretiminin toplumsal yaygınlaşması teşvik edilirken emek karşılığı hak gözetildi.',
        turningPoint:
          'Emeğin korunması ile ilmî bilginin ketmedilmemesi (gizlenmemesi) arasındaki ikili denge.',
        primarySource: 'Buhârî, İcâre, 16; Nisâ Sûresi, 4/29',
      },
      {
        layer: 'tesekkul',
        eraLabel: 'Teşekkül & Dört Mezhep',
        periodSpan: 'H. 100–300 / M. 719–912',
        keyActors: 'Ebû Hanîfe, İmam Mâlik, İmam Şâfiî, Ahmed b. Hanbel',
        coreDevelopment:
          'Hanefîler malı “elde tutulup saklanabilen maddî şey (ayn)” olarak tanımlayıp menfaatleri kural olarak mal kapsamı dışında bıraktı; Mâlikî, Şâfiî ve Hanbelî cumhuru ise “insanların değer verdiği ve meşru yarar sağlayan her şey” diyerek menfaatleri de mâl saydı.',
        turningPoint:
          'Mâl kavramının fizikî eşyaya mı yoksa iktisadî fayda ve örfe mi bağlanacağı ayrımı.',
        primarySource: 'Şâfiî, el-Ümm, IV, 30; Serahsî, el-Mebsût, XI, 78',
      },
      {
        layer: 'klasikTedvin',
        eraLabel: 'Klasik Şerh & Fetâvâ',
        periodSpan: 'H. 400–900 / M. 1010–1495',
        keyActors: 'İbn Nüceym, Süyûtî, İbn Âbidîn’in öncülleri',
        coreDevelopment:
          'Hanefî fakihleri de zamanla vakıf malları, yetim malı ve ticaret için hazırlanmış varlıklarda gasp edilen menfaatlerin tazminini kabul ederek örfün mal tanımını genişletmesine kapı açtı (hakk-ı gedik, hakk-ı hulu‘).',
        turningPoint:
          '“Mâliyet ancak insanların rağbeti ve örfüyle sabit olur” (et-temevvül bi-temevvüli’n-nâs) ilkesinin yerleşmesi.',
        primarySource: 'İbn Âbidîn, Reddü’l-Muhtâr, IV, 501–518',
      },
      {
        layer: 'osmanliMecelle',
        eraLabel: 'Osmanlı & Fikrî Mülkiyet Kanunları',
        periodSpan: 'H. 1274–1328 / M. 1857–1910',
        keyActors: 'Mecelle Cemiyeti, 1857 Telif Nizamnamesi, 1910 Hakk-ı Telif Kanunu',
        coreDevelopment:
          'Mecelle md. 126 klasik Hanefî tanımını korusa da Osmanlı Devleti 1857’den itibaren Telif Nizamnamesi ve 1910 Hakk-ı Telif Kanunu ile müellif haklarını resmen koruma altına aldı.',
        turningPoint:
          'Matbaa devrimiyle birlikte fikir emeğinin ilk kez yasal ve malî hak olarak kodlanması.',
        primarySource: 'Mecelle md. 126; 1326/1910 Hakk-ı Telif Kanunu; Ömer Nasuhi Bilmen, Istılahat, VI, 21',
      },
      {
        layer: 'cagdasDonem',
        eraLabel: 'Çağdaş Dönem & Dijital Çağ',
        periodSpan: '1988–Günümüz',
        keyActors: 'İslam Fıkıh Akademisi (İİFA), Mustafa ez-Zerkâ, Vehbe ez-Zühaylî',
        coreDevelopment:
          'İİFA 1988 Kuveyt kararı (no. 43/5/5) ticari unvan, marka, telif ve patent haklarını “çağdaş örfe göre malî değeri olan şer‘î haklar” olarak tanıdı ve korsan/izinsiz çoğaltmayı kul hakkı ihlali saydı; bugün yapay zekâ eğitim verileri ve dijital lisanslar aynı eksende incelenmektedir.',
        turningPoint:
          'Cumhurun geniş mâl tanımı ile Hanefî örf ilkesinin dijital ekonomi lehine birleşmesi.',
        primarySource: 'İİFA Karar No: 43 (5/5), Kuveyt 1988; ez-Zerkâ, el-Medhal, III, 122',
      },
    ],
    comparativeMatrix: [
      {
        dimension: 'Mâl (Mülkiyet Konusu) Tanımı',
        classicalForm:
          'Erken Hanefîlerde fizikî eşya (ayn); cumhurda ise meşru fayda ve örfî değer taşıyan her unsur.',
        contemporaryReflection:
          'Kaynak kodu, algoritma, dijital tasarım, marka ve patentler çağdaş ekonominin en yüksek değerli mallarıdır.',
        continuity: 'Örfe Bağlı Dönüşüm',
        analyticBridge:
          'Mâliyet örfî bir kavramdır; toplumun meşru yarar görüp bedel ödediği gayrimaddi varlıklar şer‘an mâl-ı mütekavvim hükmündedir.',
      },
      {
        dimension: 'İlmi Yayma vs. Telif Hakkı',
        classicalForm:
          'İlmi gizlemek (ketm-i ilm) yasaklanmış; ancak istinsah/kitap yazımı ve eğitimde ücret alınmasına sonradan fetva verilmiştir.',
        contemporaryReflection:
          'Telif hakkı ilmi gizlemek değil, müellifin/yazılımcının emeğini koruyarak yeni üretimlerin sürdürülebilirliğini sağlamaktır.',
        continuity: 'Sâbit İlke',
        analyticBridge:
          'Kişisel eğitim/alıntı serbestisi (adil kullanım) ile ticarî korsanlık yasağı, kamu yararı ile emek hakkını dengeler.',
      },
      {
        dimension: 'Korsan Çoğaltma ve Tazmin',
        classicalForm:
          'Gasp edilen aynî mal iade edilir veya misli/kıymeti tazmin edilirdi.',
        contemporaryReflection:
          'Lisanssız yazılım, izinsiz dijital kopya veya telifli veri setiyle ticarî model eğitimi mâlî hak ihlali (itlaf-ı menfaat) doğurur.',
        continuity: 'Sâbit İlke',
        analyticBridge:
          '“Zarar vermek de zarara zararla karşılık vermek de yoktur” (Mecelle md. 19) ilkesi dijital hak ihlallerini de kapsar.',
      },
      {
        dimension: 'Yapay Zekâ Üretimi Eserlerin Aidiyeti',
        classicalForm:
          'Eser ve üretim sorumluluğu akıl ve ehliyet sahibi insan fâile aittir; alet/hayvan bizzat hak sahibi olamaz.',
        contemporaryReflection:
          'Yapay zekâ aracı tek başına müellif olamaz; hak ve sorumluluk yönlendiren kullanıcı, geliştirici ve lisans sözleşmesine göre belirlenir.',
        continuity: 'Sâbit İlke',
        analyticBridge:
          'Klasik “ehliyet-i vücûb insan şahsına mahsustur” ilkesi, otonom sistemlerde mülkiyetin gerçek/tüzel kişilere izafe edilmesini gerektirir.',
      },
    ],
    madhhabAnchors: [
      {
        madhhab: 'hanefi',
        label: 'Hanefî Mezhebi',
        classicalPosition:
          'Erken dönemde malı ayn ile sınırladı; ancak geç dönem fakihleri (İbn Âbidîn) “mâliyet örfle belirlenir” ilkesiyle hakların mâlîleşmesine kapı araladı.',
        usulBasis: 'Örf ve Teâmül ile Mâliyet Genişlemesi',
        keyWork: 'İbn Âbidîn, Reddü’l-Muhtâr, IV, 501; Mecelle md. 36, 126',
      },
      {
        madhhab: 'maliki',
        label: 'Mâlikî Mezhebi',
        classicalPosition:
          'Menfaat ve hakları doğrudan mâl sayar; emeğin korunmasını kamu maslahatının parçası görür.',
        usulBasis: 'Geniş Mâl Tanımı ve Mesâlih-i Mürsele',
        keyWork: 'Şâtıbî, el-Muvâfakât, II, 17; Desûkî, Hâşiye, III, 2',
      },
      {
        madhhab: 'safii',
        label: 'Şâfiî Mezhebi',
        classicalPosition:
          'Menfaatleri kıymetli mâl kabul eder; izinsiz menfaat kullanımında (gasp) ecri-misil tazminine hükmeder.',
        usulBasis: 'Menfaatin Ayn Gibi Korunması',
        keyWork: 'Süyûtî, el-Eşbâh ve’n-Nezâir, s. 327; Nevevî, Ravda',
      },
      {
        madhhab: 'hanbeli',
        label: 'Hanbelî Mezhebi',
        classicalPosition:
          'Meşru fayda sağlayan her hakkı mâl kabul eder ve hakların devir/satış sözleşmelerinde geniş serbesti tanır.',
        usulBasis: 'Akitlerde İbâha ve Hakların Korunması',
        keyWork: 'İbn Kudâme, el-Muğnî, IV, 174; el-Buhûtî, Keşşâfü’l-Kınâ‘',
      },
    ],
    sabitler: [
      'İnsan emeğinin ve meşru iktisadî değerin haksız biçimde gasp edilememesi (Nisâ 4/29).',
      'Hak sahipliğinin ve hukukî sorumluluğun aletlere değil gerçek veya tüzel kişilere ait olması.',
      'Kamu menfaati ile bireysel mülkiyet arasında tekelciliği önleyen adil denge.',
    ],
    mutegayyirler: [
      'Mâl kavramının fizikî eşyadan dijital kod, telif, patent ve marka değerine genişlemesi.',
      'Telif koruma sürelerinin ve açık kaynak / adil kullanım sınırlarının yasal ve örfî olarak düzenlenmesi.',
      'Yapay zekâ eğitim verilerinde lisans ve telif paylaşım modellerinin gelişmesi.',
    ],
    contemporaryInstitutions: [
      {
        institution: 'İslam Fıkıh Akademisi (İİFA / Kuveyt)',
        reference: 'Karar No: 43 (5/5), 1988',
        stance:
          'Ticari isim, marka, telif ve patent hakları şer‘an korunan mâlî haklardır; devredilebilir, satılabilir ve izinsiz ihlali haramdır.',
      },
      {
        institution: 'Din İşleri Yüksek Kurulu (DİYK)',
        reference: 'Telif ve Yazılım Hakları Kararı',
        stance:
          'Hak sahibinin izni olmaksızın kitap, yazılım veya dijital eserleri çoğaltıp kullanmak kul hakkı ihlalidir ve caiz değildir.',
      },
    ],
    synthesisPreview:
      'Cumhurun menfaatleri mâl sayan yaklaşımı ile geç dönem Hanefî fakihlerinin örf ilkesi birleştiğinde, fikrî ve dijital mülkiyetin İslam hukukunda sağlam bir meşruiyet zemini olduğu görülür. İlmî alıntı ve kamu yararı istisnaları saklı kalmak üzere, yazılım, telif ve veri emeğinin korunması çağdaş “hıfzü’l-mâl” ilkesinin gereğidir.',
    linkedMeseleId: 'fikri-mulkiyet-telif-ve-patent',
    linkedKaideIds: ['kaide-19', 'kaide-36', 'kaide-39'],
    linkedUsulIds: ['orf', 'mesalih-i-mursele', 'kiyas'],
    linkedSahabeId: 'zeyd-bin-sabit',
  },
];

export function createDraftFromDossier(dossier: ComparativeTopicDossier): ComparativeTemplateDraft {
  const byLayer = (key: HistoricalLayerKey) => {
    const stage = dossier.historicalStages.find((s) => s.layer === key);
    if (!stage) return '';
    return `${stage.coreDevelopment} [Dönüm noktası: ${stage.turningPoint} — Kaynak: ${stage.primarySource}]`;
  };

  return {
    id: `draft-${dossier.id}-${Date.now()}`,
    sourceLabel: `Örnek Dosya · ${dossier.code}`,
    title: dossier.title,
    domain: dossier.domain,
    researchQuestion: dossier.researchQuestion,
    classicalTerm: dossier.classicalConcept,
    contemporaryPhenomenon: dossier.contemporaryCounterpart,
    eraAsriSaadet: byLayer('asriSaadet'),
    eraTesekkul: byLayer('tesekkul'),
    eraKlasikTedvin: byLayer('klasikTedvin'),
    eraOsmanliMecelle: byLayer('osmanliMecelle'),
    eraCagdas: byLayer('cagdasDonem'),
    compareTekyif: dossier.comparativeMatrix[0]
      ? `Klasik: ${dossier.comparativeMatrix[0].classicalForm}\nGüncel: ${dossier.comparativeMatrix[0].contemporaryReflection}\nKöprü: ${dossier.comparativeMatrix[0].analyticBridge}`
      : '',
    compareIlletMakasid: dossier.comparativeMatrix[1]
      ? `Klasik: ${dossier.comparativeMatrix[1].classicalForm}\nGüncel: ${dossier.comparativeMatrix[1].contemporaryReflection}\nKöprü: ${dossier.comparativeMatrix[1].analyticBridge}`
      : '',
    compareOrfKurum: dossier.comparativeMatrix[2]
      ? `Klasik: ${dossier.comparativeMatrix[2].classicalForm}\nGüncel: ${dossier.comparativeMatrix[2].contemporaryReflection}\nKöprü: ${dossier.comparativeMatrix[2].analyticBridge}`
      : '',
    compareSabitMutegayyir: `Sâbit İlkeler:\n- ${dossier.sabitler.join('\n- ')}\n\nDeğişen / Örfe Bağlı Unsurlar:\n- ${dossier.mutegayyirler.join('\n- ')}`,
    classicalSources: dossier.madhhabAnchors
      .map((a) => `${a.label}: ${a.keyWork} (${a.usulBasis})`)
      .join('\n'),
    contemporaryDecisions: dossier.contemporaryInstitutions
      .map((inst) => `${inst.institution} (${inst.reference}): ${inst.stance}`)
      .join('\n'),
    synthesisAndRuling: dossier.synthesisPreview,
    updatedAt: new Date().toLocaleDateString('tr-TR'),
  };
}

export function createDraftFromMesele(mesele: FiqhMesele): ComparativeTemplateDraft {
  const primaryTextSummary = mesele.primaryTexts
    .map((pt) => `${pt.type} (${pt.reference}): ${pt.text}`)
    .join(' ');

  return {
    id: `draft-mesele-${mesele.id}-${Date.now()}`,
    sourceLabel: `Mîzân Arşivi · ${mesele.code}`,
    title: `${mesele.title} — Klasik ve Güncel Karşılaştırmalı İnceleme`,
    domain: mesele.domain,
    researchQuestion: `${mesele.title} meselesinde dört mezhebin klasik delil ve gerekçeleri, günümüz hukukî/sosyal şartlarında nasıl bir süreklilik ve dönüşüm göstermektedir?`,
    classicalTerm: `${mesele.title} (${mesele.arabicTitle})`,
    contemporaryPhenomenon: mesele.contemporaryNote.slice(0, 180),
    eraAsriSaadet: primaryTextSummary || 'İlgili Kur’ân âyetleri, nebevî sünnet ve sahâbe tatbikatını buraya işleyin.',
    eraTesekkul: `Hanefî: ${mesele.opinions.hanefi.rulingSummary} | Mâlikî: ${mesele.opinions.maliki.rulingSummary} | Şâfiî: ${mesele.opinions.safii.rulingSummary} | Hanbelî: ${mesele.opinions.hanbeli.rulingSummary}`,
    eraKlasikTedvin: `Temel usûlî gerekçeler: Hanefî (${mesele.opinions.hanefi.reasoning}) · Şâfiî (${mesele.opinions.safii.reasoning})`,
    eraOsmanliMecelle: `İlgili Mecelle kaideleri ve Osmanlı kanunlaştırma/fetâvâ geleneğindeki yansımalarını not edin (${mesele.relatedKaideIds.join(', ') || 'Mecelle kaideleri'}).`,
    eraCagdas: mesele.contemporaryNote,
    compareTekyif: `Klasik Mesele Özeti: ${mesele.summary}\nGüncel Bağlam: ${mesele.contemporaryNote}`,
    compareIlletMakasid: `Klasik Delil/İllet Ekseni: ${mesele.opinions.hanefi.evidence} / ${mesele.opinions.maliki.evidence}\nMakâsıd Değerlendirmesi: (Hıfzü’d-dîn, nefs, akl, nesl, mâl açısından tahlil edin.)`,
    compareOrfKurum: 'Klasik uygulamadaki örfî/kurumsal şartlar ile günümüz kurumsal mekanizmaları arasındaki farkları yazın.',
    compareSabitMutegayyir:
      'Sâbit İlkeler:\n- Nassla sabit temel hüküm ve makâsıd...\n\nDeğişen / Örfe Bağlı Unsurlar:\n- Zaman, teknoloji ve kurumsal yapıya bağlı tatbikat biçimleri...',
    classicalSources: [
      `Hanefî: ${mesele.opinions.hanefi.classicalSource}`,
      `Mâlikî: ${mesele.opinions.maliki.classicalSource}`,
      `Şâfiî: ${mesele.opinions.safii.classicalSource}`,
      `Hanbelî: ${mesele.opinions.hanbeli.classicalSource}`,
    ].join('\n'),
    contemporaryDecisions:
      'İslam Fıkıh Akademisi (İİFA), AAOIFI, Din İşleri Yüksek Kurulu (DİYK) veya modern hukuk düzenlemelerindeki ilgili kararları ekleyin.',
    synthesisAndRuling: `${mesele.pullQuote.text} (${mesele.pullQuote.attribution})\n\nAraştırmacı Sentezi: Klasik kaynaklar ile güncel yansımalar ışığında gerekçeli tercih ve şartlı (mukayyed) uygulama sınırlarınızı buraya yazın.`,
    updatedAt: new Date().toLocaleDateString('tr-TR'),
  };
}

export function createBlankComparativeDraft(): ComparativeTemplateDraft {
  return {
    id: `draft-custom-${Date.now()}`,
    sourceLabel: 'Özel Araştırma Şablonu',
    title: '',
    domain: 'Muamelat',
    researchQuestion: '',
    classicalTerm: '',
    contemporaryPhenomenon: '',
    eraAsriSaadet: '',
    eraTesekkul: '',
    eraKlasikTedvin: '',
    eraOsmanliMecelle: '',
    eraCagdas: '',
    compareTekyif: '',
    compareIlletMakasid: '',
    compareOrfKurum: '',
    compareSabitMutegayyir: '',
    classicalSources: '',
    contemporaryDecisions: '',
    synthesisAndRuling: '',
    updatedAt: new Date().toLocaleDateString('tr-TR'),
  };
}

export function buildComparativeMarkdownReport(draft: ComparativeTemplateDraft): string {
  const safe = (v: string, fallback = '— (Henüz doldurulmadı)') => (v.trim() ? v.trim() : fallback);

  return [
    `# ${safe(draft.title, 'Klasik ve Güncel Fıkıh Karşılaştırmalı Araştırma Raporu')}`,
    ``,
    `- **Kaynak Şablon:** ${draft.sourceLabel}`,
    `- **Fıkıh Alanı:** ${draft.domain}`,
    `- **Tarih:** ${draft.updatedAt}`,
    ``,
    `## 1. Araştırma Künyesi ve Kavramsal Tasavvur`,
    `- **Ana Araştırma Sorusu:** ${safe(draft.researchQuestion)}`,
    `- **Klasik Fıkıh Kavramı / Kurumu:** ${safe(draft.classicalTerm)}`,
    `- **Güncel Karşılık / Modern Olgu:** ${safe(draft.contemporaryPhenomenon)}`,
    ``,
    `## 2. Beş Dönemli Tarihsel Gelişim İzleği`,
    `### 2.1. Asr-ı Saâdet ve Sahâbe Dönemi`,
    safe(draft.eraAsriSaadet),
    ``,
    `### 2.2. Teşekkül ve Dört Mezhep Dönemi`,
    safe(draft.eraTesekkul),
    ``,
    `### 2.3. Klasik Şerh, Hâşiye ve Fetâvâ Dönemi`,
    safe(draft.eraKlasikTedvin),
    ``,
    `### 2.4. Osmanlı ve Mecelle Kanunlaştırma Dönemi`,
    safe(draft.eraOsmanliMecelle),
    ``,
    `### 2.5. Çağdaş Dönem ve Fıkıh Kurulları`,
    safe(draft.eraCagdas),
    ``,
    `## 3. Klasik–Güncel Karşılaştırma Analizi`,
    `### 3.1. Hukukî Nitelik (Tekyîf) Karşılaştırması`,
    safe(draft.compareTekyif),
    ``,
    `### 3.2. İllet, Maslahat ve Makâsıd İncelemesi`,
    safe(draft.compareIlletMakasid),
    ``,
    `### 3.3. Örf, Teamül ve Kurumsal Yapı Dönüşümü`,
    safe(draft.compareOrfKurum),
    ``,
    `### 3.4. Sâbitât (Değişmeyen İlkeler) ve Müteğayyirât (Dönüşen Biçimler)`,
    safe(draft.compareSabitMutegayyir),
    ``,
    `## 4. Klasik Kaynaklar ve Çağdaş Kurul Kararları`,
    `### Klasik Ana Kaynaklar`,
    safe(draft.classicalSources),
    ``,
    `### Çağdaş Kurul Kararları ve Modern Hukuk Referansları`,
    safe(draft.contemporaryDecisions),
    ``,
    `## 5. Gerekçeli Sentez ve Mukayyed Hüküm Değerlendirmesi`,
    safe(draft.synthesisAndRuling),
    ``,
    `---`,
    `*Not: Bu metin Mîzân İslam Fıkhı Araştırmaları karşılaştırmalı şablonu ile oluşturulmuş akademik çalışma taslağıdır; şahsî fetva makamı yerine geçmez.*`,
  ].join('\n');
}
