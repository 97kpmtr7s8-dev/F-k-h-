export type MadhhabId = 'hanefi' | 'safii' | 'maliki' | 'hanbeli';

export type FiqhDomain =
  | 'İbadet'
  | 'Muamelat'
  | 'Aile Hukuku'
  | 'Miras Hukuku'
  | 'Usûl & Metodoloji'
  | 'Güncel Meseleler';

export type NavSection =
  | 'meseleler'
  | 'mukayese'
  | 'sahabe'
  | 'tabiin'
  | 'furuat'
  | 'miras'
  | 'zekat'
  | 'hanimlar'
  | 'usul'
  | 'kaideler'
  | 'kaynaklar'
  | 'defterim';

export interface MadhhabOpinion {
  madhhab: MadhhabId;
  rulingSummary: string;
  detailedRuling: string;
  evidence: string;
  reasoning: string;
  classicalSource: string;
}

export interface FiqhMesele {
  id: string;
  code: string;
  title: string;
  arabicTitle: string;
  domain: FiqhDomain;
  consensusStatus: 'İttifakla Sabit' | 'İhtilaflı Mesele' | 'Mezhep İçi Farklılaşma';
  readMinutes: number;
  summary: string;
  introProse: string;
  pullQuote: {
    text: string;
    attribution: string;
  };
  primaryTexts: {
    type: 'Ayet' | 'Hadis' | 'İcmâ / Eser';
    reference: string;
    text: string;
  }[];
  opinions: Record<MadhhabId, MadhhabOpinion>;
  contemporaryNote: string;
  relatedKaideIds: string[];
  featured?: boolean;
}

export type UsulAcceptance =
  | 'Aslî Hüccet'
  | 'Geniş Kabul'
  | 'Şartlı Kabul'
  | 'Farklı Tasnif / Red';

export interface UsulSource {
  id: string;
  order: string;
  name: string;
  arabicName: string;
  tier: 'Edille-i Asliyye' | 'Edille-i Fer’iyye';
  shortDefinition: string;
  detailedExplanation: string;
  pillars: string[];
  classicalExample: string;
  contemporaryExample: string;
  madhhabStance: Record<
    MadhhabId,
    {
      level: UsulAcceptance;
      note: string;
    }
  >;
}

export interface HukumItem {
  id: string;
  group: 'Teklîfî Hüküm' | 'Vaz’î Hüküm';
  name: string;
  arabic: string;
  definition: string;
  hanefiNuance: string;
  example: string;
}

export type KaideCluster =
  | 'Mukaddime ve Tarif'
  | 'Niyet ve Maksat'
  | 'Yakîn ve Şek'
  | 'Meşakkat ve Teysîr'
  | 'Zararın İzalesi'
  | 'Örf ve Âdet'
  | 'Tasarruf ve Tâbiiyyet'
  | 'Kelâm ve İrade Yorumu'
  | 'İspat ve Yargılama'
  | 'Tazmin ve Sorumluluk';

export interface MecelleKaide {
  id: string;
  articleNumber: number;
  isGrandMaxim: boolean;
  cluster: KaideCluster;
  arabicText: string;
  turkishText: string;
  modernMeaning: string;
  commentary: string;
  exceptions: string[];
  applications: {
    context: string;
    detail: string;
  }[];
  relatedMeseleIds: string[];
}

export type LibraryEra = 'Klasik' | 'Modern';

export type SourceCategory =
  | 'Kur’ân & Ahkâm Tefsiri'
  | 'Temel Hadis Kaynakları'
  | 'Fıkıh Usûlü Eserleri'
  | 'Fürû-i Fıkıh & Mezhepler'
  | 'Kavâid & Çağdaş Araştırmalar';

export type LibraryTopic =
  | 'Kur’ân & Ahkâm Tefsiri'
  | 'Hadis & Sünnet Delilleri'
  | 'Genel Fıkıh & İbadet'
  | 'Muamelat & İslam İktisadı'
  | 'Aile Hukuku'
  | 'Fıkıh Usûlü & Makâsıd'
  | 'Kavâid & Kanunlaştırma'
  | 'Mukayeseli Fıkıh'
  | 'Kamu & Devletler Hukuku';

export interface ClassicalWork {
  id: string;
  accession: string;
  title: string;
  author: string;
  era: LibraryEra;
  sourceCategory?: SourceCategory;
  subCategory?: string;
  deathHijri?: number;
  deathMiladi?: number;
  publicationYear?: number;
  centuryHijri: string;
  language: 'Arapça' | 'Türkçe' | 'Osmanlıca / Türkçe';
  madhhab:
    | 'Kur’ân / Tefsir'
    | 'Hadis / Sünnet'
    | 'Hanefî'
    | 'Şâfiî'
    | 'Mâlikî'
    | 'Hanbelî'
    | 'Usûl / Müşterek'
    | 'Osmanlı Kanunlaştırma'
    | 'Mukayeseli / Çağdaş';
  genre:
    | 'Mushaf / Ahkâm Tefsiri'
    | 'Hadis Külliyatı / Sünen'
    | 'Fıkıh Metni'
    | 'Şerh / Mebsût'
    | 'Hâşiye'
    | 'Fıkıh Usûlü'
    | 'Kanunname'
    | 'Modern Külliyat'
    | 'Monografi / İnceleme';
  topics: LibraryTopic[];
  commentaryOf?: string;
  volumes: string;
  significance: string;
  methodology: string;
  isnadCitation: string;
  webUrl?: string;
  webLabel?: string;
  shamelaUrl?: string;
  shamelaLabel?: string;
}

export interface FihristChapter {
  number: string;
  titleTr: string;
  arabicTitle: string;
  volumeHint: string;
  subtopics: string[];
}

export interface WorkFihrist {
  workId: string;
  editionNote: string;
  chapters: FihristChapter[];
}

export interface DbColumn {
  name: string;
  type: string;
  key?: 'PK' | 'FK' | 'UNIQUE' | 'PK, FK';
  nullable: boolean;
  description: string;
  references?: string;
}

export interface DbTableSchema {
  id: string;
  tableName: string;
  title: string;
  category: 'Çekirdek Varlık' | 'Taksonomi' | 'İlişki Tablosu' | 'Erişim & Nüsha';
  summary: string;
  columns: DbColumn[];
  indexes: string[];
}

export interface GlossaryTerm {
  id: string;
  term: string;
  arabic: string;
  root: string;
  domain: string;
  definition: string;
  nuance?: string;
}

export interface ResearchNote {
  id: string;
  title: string;
  domain: FiqhDomain | 'Genel Not';
  citationRef: string;
  content: string;
  linkedMeseleId?: string;
  updatedAt: string;
}

export interface IntraMadhhabPosition {
  scholars: string;
  label: string;
  ruling: string;
  evidence: string;
  source: string;
}

export interface IntraMadhhabDispute {
  id: string;
  code: string;
  madhhab: MadhhabId;
  domain: FiqhDomain;
  title: string;
  arabicTitle: string;
  axis: string;
  summary: string;
  positions: [IntraMadhhabPosition, IntraMadhhabPosition];
  muftaBih: string;
  tercihReason: string;
}

export interface TercihTermGroup {
  madhhab: MadhhabId;
  terms: {
    term: string;
    meaning: string;
  }[];
}

export type CatalogTab =
  | 'mukayese'
  | 'mezhep-karsilastir'
  | 'mezhep-ici'
  | 'farkli-alimler'
  | 'kavram-haritasi';

export interface AlimDistinctOpinion {
  id: string;
  code: string;
  domain: FiqhDomain;
  title: string;
  arabicTitle: string;
  majorityPosition: string;
  scholarPosition: string;
  evidenceAndMethod: string;
  source: string;
  modernImpact?: string;
}

export interface IndependentScholar {
  id: string;
  name: string;
  fullName: string;
  arabicName: string;
  lifespanHijri: string;
  lifespanMiladi: string;
  region: string;
  schoolAffiliation: string;
  epithet: string;
  biography: string;
  methodologicalPillars: {
    principle: string;
    explanation: string;
  }[];
  divergenceFromFourSchools: string;
  keyWorks: {
    title: string;
    role: string;
  }[];
  distinctOpinions: AlimDistinctOpinion[];
}

export type WorkflowPhaseGroup =
  | 'Hazırlık ve Tasavvur'
  | 'Nass ve Delâlet'
  | 'İstinbat ve Denetim'
  | 'Tercih ve Hüküm';

export type ResearchCaseId = 'elektronik-akit' | 'organ-nakli';

export interface WorkflowDecisionGate {
  question: string;
  yesPath: string;
  noPath: string;
}

export interface WorkflowStage {
  id: string;
  stepNumber: string;
  shortTitle: string;
  title: string;
  arabicTitle: string;
  phase: WorkflowPhaseGroup;
  summary: string;
  classicalMaxim: {
    text: string;
    meaning: string;
    source: string;
  };
  checklistItems: {
    id: string;
    label: string;
    detail: string;
  }[];
  usulPrinciples: string[];
  pitfalls: string[];
  keyReferences: string[];
  decisionGate?: WorkflowDecisionGate;
  caseApplications: Record<
    ResearchCaseId,
    {
      analysis: string;
      outcome: string;
    }
  >;
}

export type UsulPrincipleGroup =
  | 'Lafzî Delâlet ve Yorum'
  | 'Teâruz ve Tercih'
  | 'Ta’lîl, Kıyas ve Makâsıd'
  | 'Akademik Etik ve Kaynak Kritiği';

export interface MethodologyPrinciple {
  id: string;
  code: string;
  group: UsulPrincipleGroup;
  title: string;
  arabic: string;
  definition: string;
  applicationRule: string;
  example: string;
  madhhabNote?: string;
}

export interface ResearchCaseStudy {
  id: ResearchCaseId;
  title: string;
  domain: string;
  question: string;
  finalRulingSummary: string;
}

export type FuruatQuarter =
  | 'İbâdât'
  | 'Muâmelât'
  | 'Münâkehât'
  | 'Ukûbât ve Kazâ';

export interface FuruatSubBab {
  title: string;
  arabicTitle: string;
  focus: string;
}

export interface FuruatKeyRuling {
  heading: string;
  ruling: string;
  madhhabNuance: string;
}

export interface FuruatKitab {
  id: string;
  code: string;
  quarter: FuruatQuarter;
  kitabTitle: string;
  turkishTitle: string;
  arabicTitle: string;
  summary: string;
  pillarsOrConditions: string[];
  subBabs: FuruatSubBab[];
  keyRulings: FuruatKeyRuling[];
  madhhabSystematics: string;
  classicalRefs: string[];
  linkedMeseleIds: string[];
  linkedKaideIds: string[];
  linkedUsulIds: string[];
}

export type SahabeRegion = 'Medîne' | 'Kûfe' | 'Mekke' | 'Şam / Yemen';

export type SahabeReceptionType =
  | 'İcmâ ile Benimsendi'
  | 'Cumhur Benimsedi'
  | 'Hanefîler Benimsedi'
  | 'Mezhepler Arası Bölünme'
  | 'Münferid Sahâbe İçtihadı';

export interface SahabeOpinion {
  id: string;
  code: string;
  domain: FiqhDomain;
  title: string;
  arabicTitle: string;
  reception: SahabeReceptionType;
  ruling: string;
  evidenceAndMethod: string;
  madhhabReflection: string;
  classicalSource: string;
  linkedMeseleId?: string;
  linkedKaideId?: string;
}

export interface SahabeProfile {
  id: string;
  name: string;
  fullName: string;
  arabicName: string;
  epithet: string;
  deathHijri: string;
  deathMiladi: string;
  region: SahabeRegion;
  fatwaRank:
    | 'Müksirûn (En Çok Fetva Veren 7 Sahâbî)'
    | 'Hulefâ-i Râşidîn / Müctehid Sahâbî'
    | 'Müksirûn fi’l-Hadîs · Müctehid Sahâbî';
  methodologySummary: string;
  biography: string;
  keyPrinciples: string[];
  tabiunChain: string;
  madhhabLegacy: string;
  opinions: SahabeOpinion[];
}

export interface SahabeDebateSide {
  companions: string;
  stance: string;
  evidence: string;
  adoptedBy: string;
}

export interface SahabeDebate {
  id: string;
  code: string;
  domain: FiqhDomain;
  title: string;
  arabicTitle: string;
  context: string;
  sideA: SahabeDebateSide;
  sideB: SahabeDebateSide;
  historicalOutcome: string;
  source: string;
  linkedMeseleId?: string;
}

export type TabiinRegion = 'Medîne' | 'Kûfe' | 'Mekke' | 'Basra' | 'Yemen / Şam';

export type TabiinSchoolAxis = 'Ehl-i Hadîs / Eser' | 'Ehl-i Re’y / Kıyas' | 'Denge / Cem Ekolü';

export type TabiinReceptionType =
  | 'Dört Mezhep Benimsedi'
  | 'Cumhur Benimsedi'
  | 'Hanefî Çizgisi Benimsedi'
  | 'Mâlikî Çizgisi Benimsedi'
  | 'Mezhepler Arası Bölünme'
  | 'Münferid Tâbiî İçtihadı';

export interface TabiinOpinion {
  id: string;
  code: string;
  domain: FiqhDomain;
  title: string;
  arabicTitle: string;
  reception: TabiinReceptionType;
  ruling: string;
  evidenceAndMethod: string;
  madhhabReflection: string;
  classicalSource: string;
  linkedSahabeId?: string;
  linkedMeseleId?: string;
  linkedKaideId?: string;
}

export interface TabiinProfile {
  id: string;
  name: string;
  fullName: string;
  arabicName: string;
  epithet: string;
  deathHijri: string;
  deathMiladi: string;
  region: TabiinRegion;
  schoolAxis: TabiinSchoolAxis;
  tabaka: 'Kibâr-ı Tâbiîn (Büyük Tâbiûn)' | 'Vüstâ Tâbiîn (Orta Tabaka)' | 'Sıgâr-ı Tâbiîn (Küçük Tâbiûn)';
  sahabeTeachers: { name: string; sahabeId?: string }[];
  madhhabStudents: string;
  biography: string;
  methodologySummary: string;
  keyPrinciples: string[];
  opinions: TabiinOpinion[];
}

export interface TabiinDebateSide {
  scholars: string;
  regionLabel: string;
  stance: string;
  evidence: string;
  adoptedBy: string;
}

export interface TabiinDebate {
  id: string;
  code: string;
  domain: FiqhDomain;
  title: string;
  arabicTitle: string;
  context: string;
  sideA: TabiinDebateSide;
  sideB: TabiinDebateSide;
  historicalOutcome: string;
  source: string;
  linkedMeseleId?: string;
}

export interface FukahaSebaEntry {
  order: number;
  name: string;
  arabicName: string;
  deathHijri: string;
  deathMiladi: string;
  primaryTeachers: string;
  distinctiveRole: string;
  linkedTabiinId?: string;
}

export interface TabiinCenterLineage {
  region: TabiinRegion;
  arabicRegion: string;
  axis: TabiinSchoolAxis;
  sahabeRoots: string;
  keyTabiin: string;
  madhhabHarvest: string;
  distinguishingTrait: string;
}

export interface TabiinUsulRow {
  madhhab: MadhhabId;
  madhhabLabel: string;
  kavlTabiiStance: string;
  murselHadithStance: string;
  keyReason: string;
}





