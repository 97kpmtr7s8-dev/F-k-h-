import { FIQH_MESELELER } from './meseleler';
import { extractMeseleTerms } from './scholarlyTerms';
import { MECELLE_KAIDELERI } from './usulAndKaideler';
import type { FiqhDomain, FiqhMesele } from '../types/fiqh';

export type KavramRelationType =
  | 'delil-paydasligi'
  | 'sebep-benzerligi'
  | 'ortak-kaide'
  | 'kavram-kesisimi';

export interface KavramRelationMeta {
  id: KavramRelationType;
  label: string;
  shortLabel: string;
  description: string;
  color: string;
  strokeDasharray?: string;
}

export const KAVRAM_RELATION_META: Record<KavramRelationType, KavramRelationMeta> = {
  'delil-paydasligi': {
    id: 'delil-paydasligi',
    label: 'Delil Paydaşlığı',
    shortLabel: 'Delil Paydaşlığı',
    description: 'Ortak Kur’ân nassı, hadis dayanağı veya aynı usûl deliline (istihsan, örf, sedd-i zerâi’ vb.) dayanma.',
    color: '#14532D',
  },
  'sebep-benzerligi': {
    id: 'sebep-benzerligi',
    label: 'Sebep / İllet Benzerliği',
    shortLabel: 'Sebep Benzerliği',
    description: 'Aynı hukukî illet, meşakkat/zarar giderme gayesi veya makâsıd sebebine bina edilme.',
    color: '#1E3A5F',
  },
  'ortak-kaide': {
    id: 'ortak-kaide',
    label: 'Ortak Küllî Kaide',
    shortLabel: 'Ortak Kaide',
    description: 'Aynı Mecelle küllî kaidelerinin doğrudan hükmüne ve tatbikat alanına bağlanma.',
    color: '#9A3412',
    strokeDasharray: '6 3',
  },
  'kavram-kesisimi': {
    id: 'kavram-kesisimi',
    label: 'Kavramsal Kesişim',
    shortLabel: 'Kavram Kesişimi',
    description: 'Ortak fıkhî ıstılah ve teknik kavramların (garar, kabz, ruhsat, velâyet vb.) paylaşılması.',
    color: '#78350F',
    strokeDasharray: '2 3',
  },
};

export const DOMAIN_NODE_COLOR: Record<FiqhDomain, string> = {
  İbadet: '#14532D',
  Muamelat: '#1E3A5F',
  'Aile Hukuku': '#9A3412',
  'Miras Hukuku': '#854D0E',
  'Usûl & Metodoloji': '#5B21B6',
  'Güncel Meseleler': '#0F766E',
};

export interface KavramNode {
  id: string;
  mesele: FiqhMesele;
  degree: number;
  evidenceTags: string[];
  causeTags: string[];
  kaideNumbers: number[];
  termLabels: string[];
}

export interface KavramEdge {
  id: string;
  sourceId: string;
  targetId: string;
  primaryType: KavramRelationType;
  allTypes: KavramRelationType[];
  weight: number;
  sharedEvidence: string[];
  sharedCauses: string[];
  sharedKaideNumbers: number[];
  sharedTerms: string[];
  explanation: string;
}

export interface KavramGraphData {
  nodes: KavramNode[];
  edges: KavramEdge[];
  nodeMap: Map<string, KavramNode>;
  stats: {
    totalNodes: number;
    totalEdges: number;
    byType: Record<KavramRelationType, number>;
  };
}

interface PatternMotif {
  id: string;
  label: string;
  patterns: RegExp[];
}

const EVIDENCE_MOTIFS: PatternMotif[] = [
  {
    id: 'ev-bakara-riba',
    label: 'Bakara 2/275–282 (Alışveriş, Ribâ ve Borç Nassları)',
    patterns: [/bakara[^.\n]{0,20}(275|278|279|282)/, /\b2\/(275|278|279|282)\b/],
  },
  {
    id: 'ev-nisa-riza',
    label: 'Nisâ 4/29 (Karşılıklı Rıza ile Ticaret)',
    patterns: [/nis[aâ][^.\n]{0,16}29\b/, /\b4\/29\b/, /karşılıklı rıza/],
  },
  {
    id: 'ev-maide-ukud',
    label: 'Mâide 5/1 (Akitlere Vefa Emri)',
    patterns: [/m[aâ]ide[^.\n]{0,16}1\b/, /\b5\/1\b/, /akitlere vefa/, /evfû bi’l-ukûd/],
  },
  {
    id: 'ev-la-darar',
    label: '“Lâ darara ve lâ dırâra” (Zarar Yasağı Hadisi)',
    patterns: [/l[aâ]\s*darar/, /zarar vermek.*yoktur/, /zarara zararla/],
  },
  {
    id: 'ev-niyet-hadis',
    label: '“Ameller Niyetlere Göredir” Hadisi',
    patterns: [/ameller niyet/, /inneme’l-a’mâl/, /innemel amal/],
  },
  {
    id: 'ev-garar-hadis',
    label: 'Garar Satışını Yasaklayan Hadis (Müslim)',
    patterns: [/garar satışı/, /garar[ıi] yasakla/, /bey’u’l-garar/],
  },
  {
    id: 'ev-altin-gumus',
    label: 'Altı Sınıf Ribevî Mal Hadisi (Ubâde b. Sâmit)',
    patterns: [/altın.*gümüş.*buğday/, /altı sınıf/, /ribevî/, /peşin ve misli/],
  },
  {
    id: 'ev-istihsan-delil',
    label: 'İstihsan Delili (Genel Kıyastan Hakkaniyet İstisnası)',
    patterns: [/\bistihsan\b/, /kıyas-ı hafî/, /istihsanen/],
  },
  {
    id: 'ev-maslahat-delil',
    label: 'Mesâlih-i Mürsele ve Makâsıd İstidlâli',
    patterns: [/mesâlih-i mürsele/, /maslahat-ı mürsele/, /\bistislah\b/, /kamu yararı/],
  },
  {
    id: 'ev-sedd-delil',
    label: 'Sedd-i Zerâi’ (Önleyici Yasak Delili)',
    patterns: [/sedd-i zer/, /hîle-i şer/, /faize kapı/, /muvazaa/],
  },
  {
    id: 'ev-orf-delil',
    label: 'Sahih Örf ve Ticari Teamül Delili',
    patterns: [/\bsahih örf\b/, /\bteamül\b/, /\bâdet muhakkem\b/, /piyasa örfü/],
  },
  {
    id: 'ev-istishab-delil',
    label: 'İstishâb ve Berâet-i Asliyye Delili',
    patterns: [/\bistishâb\b/, /\bistishab\b/, /berâet-i zimmet/, /eşyada.*ibaha/],
  },
  {
    id: 'ev-hadis-tenkid',
    label: 'Haber-i Vâhid ve Sünnet Beyanı Yöntemi',
    patterns: [/haber-i vâhid/, /haber-i vahid/, /umûmü’l-belvâ/, /amel-i ehl-i medine/],
  },
  {
    id: 'ev-icma-delil',
    label: 'İcmâ ve Çağdaş Kolektif İçtihat (Fıkıh Akademileri)',
    patterns: [/fıkıh akademi/, /ictihâd-ı cemâî/, /ittifak/, /\bicmâ\b/],
  },
  {
    id: 'ev-maide-abdest',
    label: 'Mâide 5/6 ve Tahâret–Namaz Sünneti',
    patterns: [/m[aâ]ide[^.\n]{0,16}6\b/, /\b5\/6\b/, /mesh hadis/, /abdest ayet/, /teyemmüm/],
  },
  {
    id: 'ev-bakara-aile',
    label: 'Bakara 2/228–237 ve Talâk Sûresi Aile Nassları',
    patterns: [/bakara[^.\n]{0,20}(228|229|230|232|233|236|237)/, /tal[aâ]k[^.\n]{0,16}[1-7]\b/, /nis[aâ][^.\n]{0,16}(3|4|19|34|35)\b/, /velîsiz nikâh/],
  },
  {
    id: 'ev-tevbe-zekat',
    label: 'Tevbe 9/60 ve Zekât–Sadaka Hadisleri',
    patterns: [/tevbe[^.\n]{0,16}60\b/, /\b9\/60\b/, /sekiz sınıf/, /zekât.*nisap/, /sadaka.*hadis/],
  },
  {
    id: 'ev-kiyas-delil',
    label: 'Kıyas-ı Şer’î ve İllet Ortaklığı İstidlâli',
    patterns: [/kıyas-ı/, /kıyas yoluyla/, /kıyasen/, /illet birliği/, /müşterek illet/, /kıyasa göre/],
  },
  {
    id: 'ev-buhari-muslim',
    label: 'Sahîhayn (Buhârî–Müslim) Rivayet Paydaşlığı',
    patterns: [/buhârî/, /müslim/, /sahîhayn/, /müttefekun aleyh/],
  },
  {
    id: 'ev-zaruret-nass',
    label: 'Bakara 2/173–185 (Zaruret ve Kolaylık Nassları)',
    patterns: [/bakara[^.\n]{0,20}(173|184|185)/, /allah.*kolaylık diler/, /zaruretler mahzurlu/],
  },
];

const CAUSE_MOTIFS: PatternMotif[] = [
  {
    id: 'cs-mesakkat',
    label: 'Meşakkat ve Teysîr (Zorluğun Kolaylaştırması)',
    patterns: [/\bmeşakkat\b/, /\bruhsat\b/, /\bteysîr\b/, /\bkolaylık\b/, /seferî/],
  },
  {
    id: 'cs-garar',
    label: 'Garar, Cehâlet ve Belirsizliğin Giderilmesi',
    patterns: [/\bgarar\b/, /\bcehâlet\b/, /\bbelirsizlik\b/, /\bspekülasyon\b/, /\bmuhayyer/],
  },
  {
    id: 'cs-riba',
    label: 'Ribâ, Vade Farkı ve Haksız Kazanç Yasağı',
    patterns: [/\bribâ\b/, /\briba\b/, /\bfaiz\b/, /\bvade farkı\b/, /\bkredi\b/, /\bîne\b/, /\bteverruk\b/],
  },
  {
    id: 'cs-zarar-def',
    label: 'Zararın İzalesi ve Mefsedetin Önlenmesi',
    patterns: [/\bzarar\b/, /\bmefsedet\b/, /\bdarar\b/, /\btazmin\b/, /\bsorumluluk\b/],
  },
  {
    id: 'cs-mulkiyet-kabz',
    label: 'Mülkiyet İntikali, Kabz ve Teminat İlişkisi',
    patterns: [/\bkabz\b/, /\btemlik\b/, /\bmülkiyet\b/, /\brehin\b/, /\bkefalet\b/, /\bhavale\b/],
  },
  {
    id: 'cs-niyet-irade',
    label: 'Akit ve Tasarrufta Niyet, Rıza ve İrade Sıhhati',
    patterns: [/\bniyet\b/, /\brıza\b/, /\bikrâh\b/, /\bikrah\b/, /\bmaksat\b/, /\birade\b/],
  },
  {
    id: 'cs-yakin-ispat',
    label: 'Yakîn–Şek Dengesi ve İspat Hukuku Güvenliği',
    patterns: [/\byakîn\b/, /\bşüphe\b/, /\bbeyyine\b/, /\bispat\b/, /\bşahit\b/, /\byemin\b/],
  },
  {
    id: 'cs-aile-nesil',
    label: 'Aile Birliğinin, Nafakanın ve Neslin Korunması',
    patterns: [/\bnafaka\b/, /\bmehir\b/, /\biddet\b/, /\bvelî\b/, /\bveli\b/, /\bhidâne\b/, /\bnesep\b/, /\btalâk\b/],
  },
  {
    id: 'cs-semeniyet',
    label: 'Semeniyet (Para / Mübadele Aracı) ve Değer Ölçüsü',
    patterns: [/\bsemeniyet\b/, /\bkripto\b/, /\baltın\b/, /\bgümüş\b/, /\bnisap\b/, /\benflasyon\b/],
  },
  {
    id: 'cs-can-tip',
    label: 'Canın, Sıhhatin ve İnsan Onurunun Korunması',
    patterns: [/\btıbbî\b/, /\borgan\b/, /\bgenetik\b/, /\bhayatî\b/, /\bzaruret\b/, /\btedavi\b/],
  },
  {
    id: 'cs-ibadet-vakit',
    label: 'İbadet Vakti, Şartı ve Taabbüdî Ölçülerin Korunması',
    patterns: [/\bnamaz\b/, /\boruç\b/, /\bzekât\b/, /\bhac\b/, /\babdest\b/, /\btaabbüdî\b/],
  },
  {
    id: 'cs-kamu-duzeni',
    label: 'Kamu Maslahatı, Dijital Dönüşüm ve Siyâset-i Şer’iyye',
    patterns: [/\bdevlet\b/, /\bkamu\b/, /\bdijital\b/, /\byapay zekâ\b/, /\bregülasyon\b/, /\bsiyâset-i şer/],
  },
];

// Exclude overly ubiquitous terms from creating noisy generic edges
const GENERIC_TERM_IDS = new Set([
  'ictihad',
  'nass',
  'farz',
  'vacip',
  'haram',
  'mubah',
  'mekruh',
  'mendup',
  'akit',
  'sihhat',
]);

const REVERSE_KAIDE_BY_MESELE = new Map<string, number[]>();
for (const k of MECELLE_KAIDELERI) {
  for (const mId of k.relatedMeseleIds) {
    const arr = REVERSE_KAIDE_BY_MESELE.get(mId);
    if (arr) arr.push(k.articleNumber);
    else REVERSE_KAIDE_BY_MESELE.set(mId, [k.articleNumber]);
  }
}

const KAIDE_ID_TO_NUM = new Map<string, number>(
  MECELLE_KAIDELERI.map((k) => [k.id, k.articleNumber]),
);

function buildCorpus(m: FiqhMesele): string {
  const parts = [
    m.title,
    m.summary,
    m.introProse,
    m.contemporaryNote,
    m.pullQuote.text,
    ...m.primaryTexts.map((p) => `${p.type} ${p.reference} ${p.text}`),
    ...Object.values(m.opinions).flatMap((op) => [
      op.rulingSummary,
      op.detailedRuling,
      op.evidence,
      op.reasoning,
      op.classicalSource,
    ]),
  ];
  return parts.join(' ').toLocaleLowerCase('tr');
}

function intersect<T>(a: readonly T[], bSet: Set<T>): T[] {
  const out: T[] = [];
  for (const item of a) {
    if (bSet.has(item)) out.push(item);
  }
  return out;
}

let cachedGraph: KavramGraphData | null = null;

/**
 * Builds (and memoizes) the full scholarly relationship graph across all FIQH_MESELELER.
 * Keeps top strongly supported links per mesele so the interactive D3 map remains
 * legible, meaningful, and faithful to genuine fiqh intersections.
 */
export function buildFikhiKavramGraph(
  allMeseleler: FiqhMesele[] = FIQH_MESELELER,
): KavramGraphData {
  if (allMeseleler === FIQH_MESELELER && cachedGraph) {
    return cachedGraph;
  }

  interface Profile {
    mesele: FiqhMesele;
    evidenceIds: string[];
    evidenceSet: Set<string>;
    causeIds: string[];
    causeSet: Set<string>;
    kaideNums: number[];
    kaideSet: Set<number>;
    termIds: string[];
    termSet: Set<string>;
    termLabels: string[];
  }

  const evidenceLabelById = new Map(EVIDENCE_MOTIFS.map((e) => [e.id, e.label]));
  const causeLabelById = new Map(CAUSE_MOTIFS.map((c) => [c.id, c.label]));
  const termLabelById = new Map<string, string>();

  const profiles: Profile[] = allMeseleler.map((m) => {
    const corpus = buildCorpus(m);

    const evidenceIds = EVIDENCE_MOTIFS.filter((ev) =>
      ev.patterns.some((re) => re.test(corpus)),
    ).map((ev) => ev.id);

    const causeIds = CAUSE_MOTIFS.filter((cs) =>
      cs.patterns.some((re) => re.test(corpus)),
    ).map((cs) => cs.id);

    const kaideNumSet = new Set<number>();
    for (const kId of m.relatedKaideIds) {
      const num = KAIDE_ID_TO_NUM.get(kId);
      if (num !== undefined) kaideNumSet.add(num);
    }
    for (const num of REVERSE_KAIDE_BY_MESELE.get(m.id) ?? []) {
      kaideNumSet.add(num);
    }
    const kaideNums = Array.from(kaideNumSet).sort((a, b) => a - b);

    const extractedTerms = extractMeseleTerms(m).filter((t) => !GENERIC_TERM_IDS.has(t.id));
    for (const t of extractedTerms) {
      termLabelById.set(t.id, t.term);
    }
    const termIds = extractedTerms.map((t) => t.id);

    return {
      mesele: m,
      evidenceIds,
      evidenceSet: new Set(evidenceIds),
      causeIds,
      causeSet: new Set(causeIds),
      kaideNums,
      kaideSet: kaideNumSet,
      termIds,
      termSet: new Set(termIds),
      termLabels: extractedTerms.map((t) => t.term),
    };
  });

  // Compute pairwise candidate edges
  const candidatesByNode = new Map<string, KavramEdge[]>();
  for (const p of profiles) {
    candidatesByNode.set(p.mesele.id, []);
  }

  for (let i = 0; i < profiles.length; i += 1) {
    const a = profiles[i];
    for (let j = i + 1; j < profiles.length; j += 1) {
      const b = profiles[j];

      const sharedEvIds = intersect(a.evidenceIds, b.evidenceSet);
      const sharedCauseIds = intersect(a.causeIds, b.causeSet);
      const sharedKaides = intersect(a.kaideNums, b.kaideSet);
      const sharedTermIds = intersect(a.termIds, b.termSet);

      const evScore = sharedEvIds.length * 4.1;
      const causeScore = sharedCauseIds.length * 3.3;
      const kaideScore = sharedKaides.length * 3.5;
      const termScore = Math.min(sharedTermIds.length, 5) * 1.85;
      const domainBonus = a.mesele.domain === b.mesele.domain ? 1.2 : 0;

      const rawScore = evScore + causeScore + kaideScore + termScore + domainBonus;
      if (rawScore < 6.5) continue;

      const typeScores: { type: KavramRelationType; score: number }[] = [];
      if (sharedEvIds.length > 0) {
        typeScores.push({ type: 'delil-paydasligi', score: evScore });
      }
      if (sharedCauseIds.length > 0) {
        typeScores.push({ type: 'sebep-benzerligi', score: causeScore });
      }
      if (sharedKaides.length > 0) {
        typeScores.push({ type: 'ortak-kaide', score: kaideScore });
      }
      if (sharedTermIds.length >= 2) {
        typeScores.push({ type: 'kavram-kesisimi', score: termScore });
      }

      if (typeScores.length === 0) continue;
      typeScores.sort((x, y) => y.score - x.score);

      const primaryType = typeScores[0].type;
      const allTypes = typeScores.map((t) => t.type);

      const sharedEvidence = sharedEvIds
        .map((id) => evidenceLabelById.get(id) ?? id)
        .slice(0, 3);
      const sharedCauses = sharedCauseIds
        .map((id) => causeLabelById.get(id) ?? id)
        .slice(0, 3);
      const sharedTerms = sharedTermIds
        .map((id) => termLabelById.get(id) ?? id)
        .slice(0, 4);

      const parts: string[] = [];
      if (sharedEvidence.length > 0) {
        parts.push(`Ortak delil: ${sharedEvidence[0]}`);
      }
      if (sharedCauses.length > 0) {
        parts.push(`Ortak sebep/illet: ${sharedCauses[0]}`);
      }
      if (sharedKaides.length > 0) {
        parts.push(
          `Ortak kaide: Mecelle md. ${sharedKaides.slice(0, 3).join(', ')}`,
        );
      }
      if (parts.length < 2 && sharedTerms.length > 0) {
        parts.push(`Ortak kavramlar: ${sharedTerms.slice(0, 3).join(', ')}`);
      }

      const edge: KavramEdge = {
        id: `${a.mesele.id}__${b.mesele.id}`,
        sourceId: a.mesele.id,
        targetId: b.mesele.id,
        primaryType,
        allTypes,
        weight: Math.min(10, Math.round(rawScore * 10) / 10),
        sharedEvidence,
        sharedCauses,
        sharedKaideNumbers: sharedKaides.slice(0, 4),
        sharedTerms,
        explanation: parts.join(' · '),
      };

      candidatesByNode.get(a.mesele.id)!.push(edge);
      candidatesByNode.get(b.mesele.id)!.push(edge);
    }
  }

  // Keep up to top 6 strongest edges per node (union) so every mesele is richly connected
  // without creating an unreadable hairball.
  const selectedEdgesMap = new Map<string, KavramEdge>();
  for (const [, list] of candidatesByNode) {
    list.sort((x, y) => y.weight - x.weight);
    for (const e of list.slice(0, 6)) {
      selectedEdgesMap.set(e.id, e);
    }
  }

  const edges = Array.from(selectedEdgesMap.values()).sort((a, b) => b.weight - a.weight);

  const degreeMap = new Map<string, number>();
  const byType: Record<KavramRelationType, number> = {
    'delil-paydasligi': 0,
    'sebep-benzerligi': 0,
    'ortak-kaide': 0,
    'kavram-kesisimi': 0,
  };

  for (const e of edges) {
    degreeMap.set(e.sourceId, (degreeMap.get(e.sourceId) ?? 0) + 1);
    degreeMap.set(e.targetId, (degreeMap.get(e.targetId) ?? 0) + 1);
    byType[e.primaryType] += 1;
  }

  const nodes: KavramNode[] = profiles.map((p) => ({
    id: p.mesele.id,
    mesele: p.mesele,
    degree: degreeMap.get(p.mesele.id) ?? 0,
    evidenceTags: p.evidenceIds.map((id) => evidenceLabelById.get(id) ?? id),
    causeTags: p.causeIds.map((id) => causeLabelById.get(id) ?? id),
    kaideNumbers: p.kaideNums,
    termLabels: p.termLabels,
  }));

  const nodeMap = new Map<string, KavramNode>(nodes.map((n) => [n.id, n]));

  const graph: KavramGraphData = {
    nodes,
    edges,
    nodeMap,
    stats: {
      totalNodes: nodes.length,
      totalEdges: edges.length,
      byType,
    },
  };

  if (allMeseleler === FIQH_MESELELER) {
    cachedGraph = graph;
  }

  return graph;
}
