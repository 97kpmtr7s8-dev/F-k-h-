import { SAHABE_DEBATES, SAHABE_PROFILES } from './sahabeGorusleri';
import type {
  FiqhDomain,
  MadhhabId,
  SahabeDebate,
  SahabeOpinion,
  SahabeProfile,
  SahabeRegion,
} from '../types/fiqh';

export type SahabeNodeKind = 'sahabe' | 'madhhab';

export type SahabeEdgeType =
  | 'atif-istishad'
  | 'ittifak'
  | 'munazara'
  | 'mezhep-intikali';

export interface SahabeEdgeMeta {
  id: SahabeEdgeType;
  label: string;
  shortLabel: string;
  color: string;
  strokeDasharray?: string;
  directed: boolean;
  description: string;
}

export const SAHABE_EDGE_META: Record<SahabeEdgeType, SahabeEdgeMeta> = {
  'atif-istishad': {
    id: 'atif-istishad',
    label: 'Alıntı, İstişhad ve Tedris Akışı',
    shortLabel: 'Alıntı & İstişhad',
    color: '#14532D',
    directed: true,
    description:
      'Sahâbîler arasındaki doğrudan şûrâ istişaresi, hüküm atfı, istidrak (tashih) ve ilmî rivayet nakli.',
  },
  ittifak: {
    id: 'ittifak',
    label: 'Fikrî İttifak ve Ortak İçtihat',
    shortLabel: 'Fikrî İttifak',
    color: '#1E3A5F',
    directed: false,
    description:
      'Mukayeseli sahâbe münazaralarında aynı delil ve hüküm cephesinde buluşulan ortak içtihatlar.',
  },
  munazara: {
    id: 'munazara',
    label: 'İlmî Münazara ve İhtilaf',
    shortLabel: 'İlmî Münazara',
    color: '#9A3412',
    strokeDasharray: '6 3',
    directed: false,
    description:
      'Farklı usûl ve delil yaklaşımlarıyla karşılıklı ilmî müzakere ve içtihat ayrışması yaşanan meseleler.',
  },
  'mezhep-intikali': {
    id: 'mezhep-intikali',
    label: 'Mezheplere Alıntı ve İntikal',
    shortLabel: 'Mezhep İntikali',
    color: '#78350F',
    strokeDasharray: '2 3',
    directed: true,
    description:
      'Sahâbe fetvalarının ve içtihat metodolojisinin dört Sünnî fıkıh mezhebine doğrudan intikal çizgisi.',
  },
};

export const REGION_NODE_COLOR: Record<SahabeRegion, string> = {
  Medîne: '#14532D',
  Kûfe: '#1E3A5F',
  Mekke: '#9A3412',
  'Şam / Yemen': '#78350F',
};

export const MADHHAB_NODE_META: Record<
  MadhhabId,
  {
    nodeId: string;
    label: string;
    shortLabel: string;
    arabicName: string;
    founder: string;
    color: string;
    description: string;
  }
> = {
  hanefi: {
    nodeId: 'madhhab-hanefi',
    label: 'Hanefî Mezhebi',
    shortLabel: 'Hanefî',
    arabicName: 'المذهب الحنفي',
    founder: 'İmam Ebû Hanîfe (v. 150/767) · Kûfe',
    color: '#1E3A5F',
    description:
      'İbn Mes‘ûd ve Hz. Ali’nin Kûfe mirası ile Hz. Ömer’in ta‘lîl ve maslahat çizgisini re’y ve kıyas sistematiğiyle bütünleştirir.',
  },
  maliki: {
    nodeId: 'madhhab-maliki',
    label: 'Mâlikî Mezhebi',
    shortLabel: 'Mâlikî',
    arabicName: 'المذهب المالكي',
    founder: 'İmam Mâlik b. Enes (v. 179/795) · Medîne',
    color: '#14532D',
    description:
      'Hz. Ömer, Zeyd b. Sâbit, İbn Ömer ve Hz. Âişe’nin Medîne merkezli yaşayan uygulamasını (amel-i ehl-i Medîne) ve mesâlih-i mürseleyi esas alır.',
  },
  safii: {
    nodeId: 'madhhab-safii',
    label: 'Şâfiî Mezhebi',
    shortLabel: 'Şâfiî',
    arabicName: 'المذهب الشافعي',
    founder: 'İmam Muhammed b. İdrîs eş-Şâfiî (v. 204/820)',
    color: '#9A3412',
    description:
      'İbn Abbâs’ın Mekke tedris zinciri ile Medîne ve Irak fıkhını usûl-i fıkıh disiplini altında sentezler; Zeyd b. Sâbit’in ferâiz çizgisini benimser.',
  },
  hanbeli: {
    nodeId: 'madhhab-hanbeli',
    label: 'Hanbelî Mezhebi',
    shortLabel: 'Hanbelî',
    arabicName: 'المذهب الحنبلي',
    founder: 'İmam Ahmed b. Hanbel (v. 241/855) · Bağdat',
    color: '#78350F',
    description:
      'Sahâbe fetvalarını (fetâvâ’s-sahâbe) kıyasa takdim eden eser merkezli yaklaşımıyla Hulefâ-i Râşidîn ve müksirûn sahâbîlerin rivayetlerini merkeze alır.',
  },
};

export interface SahabeGraphNode {
  id: string;
  kind: SahabeNodeKind;
  label: string;
  shortLabel: string;
  arabicName: string;
  subtitle: string;
  color: string;
  region?: SahabeRegion;
  deathHijri?: string;
  profile?: SahabeProfile;
  madhhabId?: MadhhabId;
  opinionCount: number;
  citationIn: number;
  citationOut: number;
  agreementCount: number;
  debateCount: number;
  totalDegree: number;
}

export interface SahabeCitationEvidence {
  sahabeId: string;
  sahabeName: string;
  opinion: SahabeOpinion;
}

export interface SahabeGraphEdge {
  id: string;
  sourceId: string;
  targetId: string;
  type: SahabeEdgeType;
  weight: number;
  domains: FiqhDomain[];
  title: string;
  summary: string;
  classicalBasis?: string;
  debates: SahabeDebate[];
  citedOpinions: SahabeCitationEvidence[];
}

export interface SahabeNetworkGraph {
  nodes: SahabeGraphNode[];
  edges: SahabeGraphEdge[];
  nodeMap: Map<string, SahabeGraphNode>;
}

/** Alias patterns to accurately match each of the 10 profiled Companions inside text & debate participant strings */
const COMPANION_MATCHERS: Record<string, { shortLabel: string; patterns: RegExp[] }> = {
  'hz-omer': {
    shortLabel: 'Hz. Ömer',
    patterns: [/\bHz\.?\s*Ömer\b/i, /\bÖmer\s+b\.?\s*el-Hattâb\b/i],
  },
  'hz-ali': {
    shortLabel: 'Hz. Ali',
    patterns: [/\bHz\.?\s*Ali\b/i, /\bAli\s+b\.?\s*Ebî\s*Tâlib\b/i],
  },
  'hz-aise': {
    shortLabel: 'Hz. Âişe',
    patterns: [/\bHz\.?\s*Âişe\b/i, /\bÂişe\s+bint\b/i],
  },
  'ibn-mesud': {
    shortLabel: 'İbn Mes‘ûd',
    patterns: [/\bAbdullah\s+b\.?\s*Mes[‘'’]?ûd\b/i, /\bİbn\s+Mes[‘'’]?ûd\b/i],
  },
  'ibn-omer': {
    shortLabel: 'İbn Ömer',
    patterns: [/\bAbdullah\s+b\.?\s*Ömer\b/i, /\bİbn\s+Ömer\b/i],
  },
  'ibn-abbas': {
    shortLabel: 'İbn Abbâs',
    patterns: [/\bAbdullah\s+b\.?\s*Abbâs\b/i, /\bİbn\s+Abbâs\b/i],
  },
  'zeyd-bin-sabit': {
    shortLabel: 'Zeyd b. Sâbit',
    patterns: [/\bZeyd\s+b\.?\s*Sâbit\b/i, /\bZeyd’in\b/i],
  },
  'hz-ebubekir': {
    shortLabel: 'Hz. Ebû Bekir',
    patterns: [/\bHz\.?\s*Ebû\s*Bekir\b/i, /\bEbû\s+Bekir\b/i],
  },
  'hz-osman': {
    shortLabel: 'Hz. Osman',
    patterns: [/\bHz\.?\s*Osman\b/i, /\bOsman\s+b\.?\s*Affân\b/i],
  },
  'muaz-bin-cebel': {
    shortLabel: 'Muâz b. Cebel',
    patterns: [/\bMuâz\s+b\.?\s*Cebel\b/i, /\bMuâz’ın\b/i],
  },
  'ebu-hureyre': {
    shortLabel: 'Ebû Hüreyre',
    patterns: [/\bEbû\s+Hüreyre\b/i, /\bEbu\s+Hureyre\b/i],
  },
};

const MADHHAB_MATCHERS: Record<MadhhabId, RegExp[]> = {
  hanefi: [/Hanefî/i, /Ebû\s+Hanîfe/i, /İmâmeyn/i, /Kûfe\s+fıkh/i, /dört\s+(?:Sünnî\s+)?mezhe/i, /icmâ/i],
  maliki: [/Mâlikî/i, /İmam\s+Mâlik/i, /Medîne\s+fıkh/i, /Cumhur/i, /dört\s+(?:Sünnî\s+)?mezhe/i, /icmâ/i],
  safii: [/Şâfiî/i, /Cumhur/i, /dört\s+(?:Sünnî\s+)?mezhe/i, /icmâ/i],
  hanbeli: [/Hanbelî/i, /Ahmed\s+b\.?\s*Hanbel/i, /Cumhur/i, /dört\s+(?:Sünnî\s+)?mezhe/i, /icmâ/i],
};

interface CuratedCitationFlow {
  sourceId: string;
  targetId: string;
  title: string;
  summary: string;
  classicalBasis: string;
  domains: FiqhDomain[];
  baseWeight: number;
}

/**
 * Historically documented Companion-to-Companion intellectual flows, consultations,
 * juristic citations (istişhad), and critical revisions (istidrak).
 */
const CURATED_CITATION_FLOWS: CuratedCitationFlow[] = [
  {
    sourceId: 'hz-ebubekir',
    targetId: 'hz-omer',
    title: 'Hilâfet Şûrâsı ve Kurumsal Fıkıh Devri',
    summary:
      'Hz. Ebû Bekir’in ridde harbi, cem‘-i Kur’ân ve devlet otoritesi konusundaki kurucu kararları Hz. Ömer’in şûrâ ve siyâset-i şer‘iyye içtihadının doğrudan zeminini oluşturmuştur.',
    classicalBasis: 'Buhârî, Fedâilü’l-Kur’ân, 3; İbn Kayyim, İ‘lâmü’l-Muvakkiîn, I, 16',
    domains: ['Usûl & Metodoloji', 'Muamelat', 'Miras Hukuku'],
    baseWeight: 5,
  },
  {
    sourceId: 'hz-ebubekir',
    targetId: 'zeyd-bin-sabit',
    title: 'Cem‘-i Kur’ân ve Ferâiz Tedvin Görevlendirmesi',
    summary:
      'Hz. Ebû Bekir, Kur’ân’ın iki kapak arasında cem‘ edilmesi görevini doğrudan Zeyd b. Sâbit’e tevdi ederek Medîne ilim halkasının metin ve ferâiz otoritesini kurumsallaştırmıştır.',
    classicalBasis: 'Buhârî, Tefsîr (Tevbe), 20; Ferâiz, 1',
    domains: ['Usûl & Metodoloji', 'Miras Hukuku'],
    baseWeight: 4,
  },
  {
    sourceId: 'hz-ali',
    targetId: 'hz-omer',
    title: 'Kazâî İstişare ve Ceza-Miras Müzakereleri',
    summary:
      'Hz. Ömer çetin kazâî dosyalarda (hamile veya akıl hastasına had, altı aylık gebelik nesebi, şûrâ kararları) sıkça Hz. Ali’ye danışmış; “Ali olmasaydı Ömer helâk olurdu” sözüyle onun isabetli istidlaline atıfta bulunmuştur.',
    classicalBasis: 'Mâlik, el-Muvatta’, Hudûd, 11; İbn Abdilber, el-İstîâb, III, 1103',
    domains: ['Aile Hukuku', 'Miras Hukuku', 'Usûl & Metodoloji'],
    baseWeight: 6,
  },
  {
    sourceId: 'zeyd-bin-sabit',
    targetId: 'hz-omer',
    title: 'Medîne Kazâsında Ferâiz ve Miras Danışmanlığı',
    summary:
      'Hz. Ömer, Medîne’den ayrıldığında yerine Zeyd b. Sâbit’i vekil bırakmış; Ömeriyyeteyn, Avl ve Müşereke gibi miras davalarında Zeyd’in matematiksel ferâiz çözümlerini istişareyle uygulamaya geçirmiştir.',
    classicalBasis: 'Beyhakî, es-Sünenü’l-Kübrâ, VI, 227–255',
    domains: ['Miras Hukuku'],
    baseWeight: 5,
  },
  {
    sourceId: 'hz-omer',
    targetId: 'ibn-mesud',
    title: 'Kûfe Fıkıh Mektebinin Teşkili ve İlmî İstişhad',
    summary:
      'Hz. Ömer, Abdullah b. Mes‘ûd’u “Kûfelileri kendime tercih ederek onu size gönderdim” diyerek Kûfe’ye muallim ve hazine sorumlusu tayin etmiş; İbn Mes‘ûd da birçok fetvasında Hz. Ömer’in içtihat çizgisine dayanmıştır.',
    classicalBasis: 'İbn Sa‘d, et-Tabakât, VI, 7; İbn Kayyim, İ‘lâm, I, 18',
    domains: ['Muamelat', 'Aile Hukuku', 'İbadet', 'Usûl & Metodoloji'],
    baseWeight: 5,
  },
  {
    sourceId: 'hz-omer',
    targetId: 'ibn-abbas',
    title: 'Büyük Şûrâ Meclisinde Genç Müctehidin Yetişmesi',
    summary:
      'Hz. Ömer, genç yaşına rağmen İbn Abbâs’ı Bedir ashabının bulunduğu istişare meclisine almış; tefsir ve fıkıh müzakerelerinde onun görüşüne başvurarak Mekke mektebinin ufkunu beslemiştir.',
    classicalBasis: 'Buhârî, Tefsîr (Nasr), 1; İbn Hacer, el-İsâbe, IV, 125',
    domains: ['Usûl & Metodoloji', 'Miras Hukuku', 'Aile Hukuku'],
    baseWeight: 4,
  },
  {
    sourceId: 'hz-omer',
    targetId: 'ibn-omer',
    title: 'Medîne Rivayet Zinciri ve Sünnet Hassasiyeti',
    summary:
      'Abdullah b. Ömer, babası Hz. Ömer’in Medîne’deki tatbikat ve fetvalarını en yakından müşahede eden râvi olarak, özellikle ibadet, hac ve talâk konularında onun uygulamalarını sonraki nesle aktarmıştır.',
    classicalBasis: 'Mâlik, el-Muvatta’, Talâk, 1; Hac, 14',
    domains: ['İbadet', 'Aile Hukuku'],
    baseWeight: 5,
  },
  {
    sourceId: 'hz-aise',
    targetId: 'ibn-omer',
    title: 'İstidrak ve Metin Tenkidi Yoluyla Rivayet Tashihi',
    summary:
      'Hz. Âişe, İbn Ömer’in naklettiği bazı haberleri (ölüye ağlanması sebebiyle azap edilmesi, ev/kadın uğursuzluğu vb.) Kur’ân’ın küllî ilkeleri ışığında tashih ederek metin tenkidi geleneğini başlatmıştır.',
    classicalBasis: 'Zerkeşî, el-İcâbe li-Îrâdi me’stedrekethü Âişe ale’s-Sahâbe, s. 72–95',
    domains: ['Usûl & Metodoloji', 'İbadet', 'Aile Hukuku'],
    baseWeight: 5,
  },
  {
    sourceId: 'hz-aise',
    targetId: 'ibn-abbas',
    title: 'Aile Fıkhı ve Hane-i Saâdet Sünnetinin Aktarımı',
    summary:
      'İbn Abbâs, Hz. Peygamber’in aile içi uygulamaları, hac menâsiki ve gece ibadetlerine dair inceliklerde Hz. Âişe’nin rivayetlerine müracaat etmiş ve onun ilmini takdirle zikretmiştir.',
    classicalBasis: 'Buhârî, Hac, 120; Müslim, Hayız, 32',
    domains: ['İbadet', 'Aile Hukuku'],
    baseWeight: 4,
  },
  {
    sourceId: 'hz-osman',
    targetId: 'zeyd-bin-sabit',
    title: 'Mushaf İstinsah Heyeti ve Medîne Kazâ Ortaklığı',
    summary:
      'Hz. Osman, Mushafların istinsah edilip ana merkezlere gönderilmesi heyetine Zeyd b. Sâbit’i başkan tayin etmiş; ayrıca miras ve vakıf davalarında onun fetvalarıyla amel etmiştir.',
    classicalBasis: 'Buhârî, Fedâilü’l-Kur’ân, 3; Beyhakî, VI, 255',
    domains: ['Usûl & Metodoloji', 'Miras Hukuku', 'Muamelat'],
    baseWeight: 4,
  },
  {
    sourceId: 'ibn-mesud',
    targetId: 'hz-ali',
    title: 'Kûfe Fıkıh Birikiminin Bütünleşmesi',
    summary:
      'İbn Mes‘ûd’un Kûfe’de kurduğu ilim halkası Hz. Ali’nin hilafet merkezini Kûfe’ye taşımasıyla pekişmiş; iki sahâbînin talebeleri (Alkame, Esved, Şüreyh) ortak bir Irak fıkıh damarı oluşturmuştur.',
    classicalBasis: 'İbn Sa‘d, et-Tabakât, VI, 12; Serahsî, el-Mebsût, I, 4',
    domains: ['İbadet', 'Muamelat', 'Miras Hukuku'],
    baseWeight: 5,
  },
  {
    sourceId: 'muaz-bin-cebel',
    targetId: 'hz-omer',
    title: 'İçtihat Metodolojisi ve Kamu Maliyesi İstişaresi',
    summary:
      'Hz. Ömer, Sevâd arazisi gibi büyük kamu maliyesi kararlarında ve Şam bölgesindeki fıkıh tedrisatında Muâz b. Cebel’in makâsıd ve re’y temelli görüşlerine başvurmuştur.',
    classicalBasis: 'Ebû Yûsuf, Kitâbü’l-Harâc, s. 26; Ebû Dâvûd, Akdiye, 11',
    domains: ['Muamelat', 'Usûl & Metodoloji', 'İbadet'],
    baseWeight: 4,
  },
  {
    sourceId: 'hz-ebubekir',
    targetId: 'hz-aise',
    title: 'İlk Nesil Fıkıh ve Rivayet Mirası',
    summary:
      'Hz. Âişe, babası Hz. Ebû Bekir’in sünnet ve fıkıh birikimini doğrudan devralarak Medîne’de yarım asra yakın fetva ve hadis tedrisatını sürdürmüştür.',
    classicalBasis: 'Buhârî, Menâkıbü’l-Ensâr, 45; İbn Sa‘d, VIII, 66',
    domains: ['İbadet', 'Aile Hukuku', 'Miras Hukuku'],
    baseWeight: 3,
  },
  {
    sourceId: 'zeyd-bin-sabit',
    targetId: 'ibn-omer',
    title: 'Medîne Fıkıh Geleneğinde Ortak Ekol Akışı',
    summary:
      'Zeyd b. Sâbit ve Abdullah b. Ömer, Medîne fıkhının iki temel direği olarak Tâbiûn fakihlerine (Fukahâ-i Seb‘a) doğrudan kaynaklık etmişlerdir.',
    classicalBasis: 'İbn Kayyim, İ‘lâmü’l-Muvakkiîn, I, 21; Mâlik, el-Muvatta’',
    domains: ['Miras Hukuku', 'İbadet', 'Muamelat'],
    baseWeight: 4,
  },
  {
    sourceId: 'hz-ali',
    targetId: 'ibn-abbas',
    title: 'Tefsir, Kazâ ve İçtihat Müzakereleri',
    summary:
      'İbn Abbâs, Hz. Ali’nin hilafeti döneminde Basra valiliği ve Haricîlerle ilmî münazara görevini üstlenmiş; pek çok fıkhî meselede Hz. Ali’nin kazâî birikiminden istifade etmiştir.',
    classicalBasis: 'Hâkim, el-Müstedrek, II, 150; İbn Abdilber, el-İstîâb, III, 935',
    domains: ['Usûl & Metodoloji', 'Aile Hukuku', 'Miras Hukuku'],
    baseWeight: 4,
  },
  {
    sourceId: 'hz-omer',
    targetId: 'hz-osman',
    title: 'Râşid Halifeler Arası İdarî ve Hukukî Süreklilik',
    summary:
      'Hz. Osman, hilafetinde Hz. Ömer’in tesis ettiği dîvân, vakıf, harâc ve aile hukuku uygulamalarını (üç talâk, Müşereke, nikâh-miras düzeni) büyük ölçüde sürdürerek istikrar sağlamıştır.',
    classicalBasis: 'Belâzürî, Fütûhu’l-Büldân, s. 268; Beyhakî, VI, 255',
    domains: ['Muamelat', 'Aile Hukuku', 'Miras Hukuku'],
    baseWeight: 4,
  },
];

function extractMatchingCompanionIds(text: string): string[] {
  const matched: string[] = [];
  for (const [id, cfg] of Object.entries(COMPANION_MATCHERS)) {
    if (cfg.patterns.some((re) => re.test(text))) {
      matched.push(id);
    }
  }
  return matched;
}

function pairKey(a: string, b: string): string {
  return a < b ? `${a}__${b}` : `${b}__${a}`;
}

export function buildSahabeNetworkGraph(
  domainFilter: 'Tümü' | FiqhDomain = 'Tümü',
): SahabeNetworkGraph {
  const profileById = new Map<string, SahabeProfile>(
    SAHABE_PROFILES.map((p) => [p.id, p]),
  );

  // Filter debates by domain if active
  const activeDebates =
    domainFilter === 'Tümü'
      ? SAHABE_DEBATES
      : SAHABE_DEBATES.filter((d) => d.domain === domainFilter);

  const edges: SahabeGraphEdge[] = [];

  // 1) DIRECTED CITATION & INTELLECTUAL FLUIDITY EDGES (curated + dynamic fatwa text cross-references)
  const citationMap = new Map<
    string,
    {
      sourceId: string;
      targetId: string;
      title: string;
      summary: string;
      classicalBasis?: string;
      domains: Set<FiqhDomain>;
      baseWeight: number;
      citedOpinions: SahabeCitationEvidence[];
    }
  >();

  for (const flow of CURATED_CITATION_FLOWS) {
    if (domainFilter !== 'Tümü' && !flow.domains.includes(domainFilter)) continue;
    const key = `${flow.sourceId}->${flow.targetId}`;
    citationMap.set(key, {
      sourceId: flow.sourceId,
      targetId: flow.targetId,
      title: flow.title,
      summary: flow.summary,
      classicalBasis: flow.classicalBasis,
      domains: new Set(flow.domains),
      baseWeight: flow.baseWeight,
      citedOpinions: [],
    });
  }

  // Scan all Sahâbe fatwas to attach real cross-Companion citations (when Companion B's fatwa references Companion A)
  for (const profile of SAHABE_PROFILES) {
    for (const op of profile.opinions) {
      if (domainFilter !== 'Tümü' && op.domain !== domainFilter) continue;
      const textToScan = `${op.ruling} ${op.evidenceAndMethod}`;
      const mentioned = extractMatchingCompanionIds(textToScan).filter(
        (id) => id !== profile.id,
      );

      for (const referencedId of mentioned) {
        const directKey = `${referencedId}->${profile.id}`;
        const reverseKey = `${profile.id}->${referencedId}`;
        const existing = citationMap.get(directKey) ?? citationMap.get(reverseKey);

        if (existing) {
          existing.domains.add(op.domain);
          if (!existing.citedOpinions.some((item) => item.opinion.id === op.id)) {
            existing.citedOpinions.push({
              sahabeId: profile.id,
              sahabeName: profile.name,
              opinion: op,
            });
          }
        } else {
          const refProfile = profileById.get(referencedId);
          if (refProfile) {
            citationMap.set(directKey, {
              sourceId: referencedId,
              targetId: profile.id,
              title: `${COMPANION_MATCHERS[referencedId].shortLabel} → ${COMPANION_MATCHERS[profile.id].shortLabel} Fetvâ Atfı`,
              summary: `${profile.name}, ilgili içtihadında ${refProfile.name} ile doğrudan ilmî bağ veya istişhad ilişkisi kurmaktadır.`,
              classicalBasis: op.classicalSource,
              domains: new Set([op.domain]),
              baseWeight: 2,
              citedOpinions: [
                {
                  sahabeId: profile.id,
                  sahabeName: profile.name,
                  opinion: op,
                },
              ],
            });
          }
        }
      }
    }
  }

  for (const [key, item] of citationMap.entries()) {
    edges.push({
      id: `cite:${key}`,
      sourceId: item.sourceId,
      targetId: item.targetId,
      type: 'atif-istishad',
      weight: item.baseWeight + item.citedOpinions.length * 1.5,
      domains: Array.from(item.domains),
      title: item.title,
      summary: item.summary,
      classicalBasis: item.classicalBasis,
      debates: [],
      citedOpinions: item.citedOpinions,
    });
  }

  // 2) AGREEMENT (İTTİFAK) & 3) DEBATE (MÜNAZARA) EDGES FROM ALL SAHABE_DEBATES
  const agreementAcc = new Map<
    string,
    { a: string; b: string; debates: SahabeDebate[]; domains: Set<FiqhDomain> }
  >();
  const debateAcc = new Map<
    string,
    { a: string; b: string; debates: SahabeDebate[]; domains: Set<FiqhDomain> }
  >();

  for (const d of activeDebates) {
    const sideAIds = extractMatchingCompanionIds(d.sideA.companions);
    const sideBIds = extractMatchingCompanionIds(d.sideB.companions);

    // Same-side pairs => Fikrî İttifak
    const addSameSide = (ids: string[]) => {
      for (let i = 0; i < ids.length; i += 1) {
        for (let j = i + 1; j < ids.length; j += 1) {
          const [u, v] = ids[i] < ids[j] ? [ids[i], ids[j]] : [ids[j], ids[i]];
          const pk = pairKey(u, v);
          let entry = agreementAcc.get(pk);
          if (!entry) {
            entry = { a: u, b: v, debates: [], domains: new Set() };
            agreementAcc.set(pk, entry);
          }
          if (!entry.debates.some((x) => x.id === d.id)) {
            entry.debates.push(d);
            entry.domains.add(d.domain);
          }
        }
      }
    };
    addSameSide(sideAIds);
    addSameSide(sideBIds);

    // Cross-side pairs => İlmî Münazara
    for (const u of sideAIds) {
      for (const v of sideBIds) {
        if (u === v) continue;
        const [a, b] = u < v ? [u, v] : [v, u];
        const pk = pairKey(a, b);
        let entry = debateAcc.get(pk);
        if (!entry) {
          entry = { a, b, debates: [], domains: new Set() };
          debateAcc.set(pk, entry);
        }
        if (!entry.debates.some((x) => x.id === d.id)) {
          entry.debates.push(d);
          entry.domains.add(d.domain);
        }
      }
    }
  }

  for (const [pk, entry] of agreementAcc.entries()) {
    const labelA = COMPANION_MATCHERS[entry.a]?.shortLabel ?? entry.a;
    const labelB = COMPANION_MATCHERS[entry.b]?.shortLabel ?? entry.b;
    edges.push({
      id: `agree:${pk}`,
      sourceId: entry.a,
      targetId: entry.b,
      type: 'ittifak',
      weight: entry.debates.length * 1.6,
      domains: Array.from(entry.domains),
      title: `${labelA} & ${labelB} — Ortak İçtihat Cephesi`,
      summary: `${labelA} ve ${labelB}, ${entry.debates.length} farklı tarihî müzakerede aynı fıkhî hüküm ve istidlal ekseninde buluşmuştur.`,
      debates: entry.debates,
      citedOpinions: [],
    });
  }

  for (const [pk, entry] of debateAcc.entries()) {
    const labelA = COMPANION_MATCHERS[entry.a]?.shortLabel ?? entry.a;
    const labelB = COMPANION_MATCHERS[entry.b]?.shortLabel ?? entry.b;
    edges.push({
      id: `debate:${pk}`,
      sourceId: entry.a,
      targetId: entry.b,
      type: 'munazara',
      weight: entry.debates.length * 1.8,
      domains: Array.from(entry.domains),
      title: `${labelA} ↔ ${labelB} — İlmî Münazara Hattı`,
      summary: `${labelA} ile ${labelB} arasında ${entry.debates.length} klasik fıkıh meselesinde usûl ve delil tercihine dayalı verimli içtihat ihtilafı kayda geçmiştir.`,
      debates: entry.debates,
      citedOpinions: [],
    });
  }

  // 4) COMPANION -> MADHHAB RECEPTION FLOWS (primary historical lineages backed by dynamic fatwa citations)
  const PRIMARY_MADHHAB_LINEAGES: Record<MadhhabId, string[]> = {
    hanefi: ['ibn-mesud', 'hz-ali', 'hz-omer', 'hz-ebubekir', 'muaz-bin-cebel'],
    maliki: ['hz-omer', 'ibn-omer', 'zeyd-bin-sabit', 'hz-aise', 'hz-osman'],
    safii: ['ibn-abbas', 'zeyd-bin-sabit', 'hz-aise', 'hz-omer', 'ibn-omer'],
    hanbeli: ['hz-omer', 'hz-ali', 'hz-ebubekir', 'hz-osman', 'ibn-omer', 'ibn-abbas'],
  };

  const madhhabIds: MadhhabId[] = ['hanefi', 'maliki', 'safii', 'hanbeli'];
  for (const profile of SAHABE_PROFILES) {
    for (const mId of madhhabIds) {
      if (!PRIMARY_MADHHAB_LINEAGES[mId].includes(profile.id)) continue;

      const patterns = MADHHAB_MATCHERS[mId];
      const matchedOpinions: SahabeCitationEvidence[] = [];
      const domains = new Set<FiqhDomain>();

      for (const op of profile.opinions) {
        if (domainFilter !== 'Tümü' && op.domain !== domainFilter) continue;
        if (patterns.some((re) => re.test(op.madhhabReflection))) {
          matchedOpinions.push({
            sahabeId: profile.id,
            sahabeName: profile.name,
            opinion: op,
          });
          domains.add(op.domain);
        }
      }

      if (matchedOpinions.length >= 1) {
        const mMeta = MADHHAB_NODE_META[mId];
        edges.push({
          id: `madhhab:${profile.id}->${mMeta.nodeId}`,
          sourceId: profile.id,
          targetId: mMeta.nodeId,
          type: 'mezhep-intikali',
          weight: matchedOpinions.length,
          domains: Array.from(domains),
          title: `${COMPANION_MATCHERS[profile.id].shortLabel} → ${mMeta.label}`,
          summary: `${profile.name} kaynaklı ${matchedOpinions.length} içtihat, ${mMeta.label} fıkıh müktesebatında doğrudan kurucu kaynak veya tercih edilen hüküm olarak yankı bulmuştur.`,
          classicalBasis: profile.madhhabLegacy,
          debates: [],
          citedOpinions: matchedOpinions,
        });
      }
    }
  }

  // Compute node degree & citation statistics
  const nodes: SahabeGraphNode[] = [];

  for (const profile of SAHABE_PROFILES) {
    const filteredOpinionCount =
      domainFilter === 'Tümü'
        ? profile.opinions.length
        : profile.opinions.filter((o) => o.domain === domainFilter).length;

    let citationIn = 0;
    let citationOut = 0;
    let agreementCount = 0;
    let debateCount = 0;

    for (const e of edges) {
      if (e.type === 'atif-istishad') {
        if (e.sourceId === profile.id) citationOut += 1;
        if (e.targetId === profile.id) citationIn += 1;
      } else if (e.type === 'ittifak') {
        if (e.sourceId === profile.id || e.targetId === profile.id) {
          agreementCount += e.debates.length;
        }
      } else if (e.type === 'munazara') {
        if (e.sourceId === profile.id || e.targetId === profile.id) {
          debateCount += e.debates.length;
        }
      }
    }

    const totalDegree = edges.filter(
      (e) =>
        e.type !== 'mezhep-intikali' &&
        (e.sourceId === profile.id || e.targetId === profile.id),
    ).length;

    nodes.push({
      id: profile.id,
      kind: 'sahabe',
      label: profile.name,
      shortLabel: COMPANION_MATCHERS[profile.id]?.shortLabel ?? profile.name,
      arabicName: profile.arabicName,
      subtitle: `${profile.region} · ${profile.deathHijri}/${profile.deathMiladi}`,
      color: REGION_NODE_COLOR[profile.region],
      region: profile.region,
      deathHijri: profile.deathHijri,
      profile,
      opinionCount: filteredOpinionCount,
      citationIn,
      citationOut,
      agreementCount,
      debateCount,
      totalDegree,
    });
  }

  for (const mId of madhhabIds) {
    const mMeta = MADHHAB_NODE_META[mId];
    const incoming = edges.filter(
      (e) => e.type === 'mezhep-intikali' && e.targetId === mMeta.nodeId,
    );
    const totalAdoptedOpinions = incoming.reduce(
      (sum, e) => sum + e.citedOpinions.length,
      0,
    );

    nodes.push({
      id: mMeta.nodeId,
      kind: 'madhhab',
      label: mMeta.label,
      shortLabel: mMeta.shortLabel,
      arabicName: mMeta.arabicName,
      subtitle: mMeta.founder,
      color: mMeta.color,
      madhhabId: mId,
      opinionCount: totalAdoptedOpinions,
      citationIn: incoming.length,
      citationOut: 0,
      agreementCount: 0,
      debateCount: 0,
      totalDegree: incoming.length,
    });
  }

  const nodeMap = new Map(nodes.map((n) => [n.id, n]));
  return { nodes, edges, nodeMap };
}
