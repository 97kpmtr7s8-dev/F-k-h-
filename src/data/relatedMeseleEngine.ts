import { FIQH_MESELELER } from './meseleler';
import { extractMeseleTerms } from './scholarlyTerms';
import { MECELLE_KAIDELERI, USUL_SOURCES } from './usulAndKaideler';
import type { FiqhMesele, MecelleKaide, UsulSource } from '../types/fiqh';

export interface RelatedMeseleItem {
  mesele: FiqhMesele;
  score: number;
  relationType:
    | 'Ortak Kaide ve Kavram'
    | 'Ortak Usûl Ekseni'
    | 'Aynı Fıkıh Babı'
    | 'Kavramsal Kesişim';
  sharedKaideler: MecelleKaide[];
  sharedTermNames: string[];
  sharedUsulNames: string[];
  rationale: string;
}

export interface RelatedUsulItem {
  source: UsulSource;
  reason: string;
  matchStrength: number;
}

export interface RelatedRecommendations {
  meseleler: RelatedMeseleItem[];
  kaideler: MecelleKaide[];
  usulSources: RelatedUsulItem[];
}

function foldText(input: string): string {
  return input
    .toLocaleLowerCase('tr-TR')
    .replace(/[âàá]/g, 'a')
    .replace(/[îìíı]/g, 'i')
    .replace(/[ûùú]/g, 'u')
    .replace(/[’'`]/g, "'")
    .replace(/ş/g, 's')
    .replace(/ğ/g, 'g')
    .replace(/ç/g, 'c')
    .replace(/ö/g, 'o')
    .replace(/ü/g, 'u');
}

function collectMeseleCorpus(mesele: FiqhMesele): string {
  const parts = [
    mesele.title,
    mesele.domain,
    mesele.summary,
    mesele.introProse,
    mesele.pullQuote.text,
    mesele.contemporaryNote,
    ...mesele.primaryTexts.map((p) => `${p.type} ${p.text}`),
    ...Object.values(mesele.opinions).flatMap((op) => [
      op.rulingSummary,
      op.detailedRuling,
      op.evidence,
      op.reasoning,
    ]),
  ];
  return foldText(parts.join(' '));
}

interface UsulPatternSpec {
  id: string;
  stems: string[];
  weight: number;
  defaultReason: string;
}

const USUL_PATTERNS: UsulPatternSpec[] = [
  {
    id: 'istihsan',
    stems: ['istihsan', 'kiyas-i hafi', 'kıyas-ı hafî', 'istisnaen', 'kolaylik ve istisna'],
    weight: 4.0,
    defaultReason: 'Genel kuraldan (kıyas-ı celî) adalet ve ihtiyaç lehine istisna kurulmasında etkilidir.',
  },
  {
    id: 'mesalih-i-mursele',
    stems: ['maslahat', 'mesalih', 'istislah', 'kamu yarari', 'makasid', 'mefsedet'],
    weight: 3.8,
    defaultReason: 'Hükmün toplumsal fayda ve makâsıdu’ş-şerîa dengesinde değerlendirilmesini belirler.',
  },
  {
    id: 'orf',
    stems: ['orf', 'teamul', 'adet', 'piyasa', 'ticari uygulama', 'yerlesik'],
    weight: 3.8,
    defaultReason: 'Nassın mutlak bıraktığı ölçü ve akit şartlarının toplumsal teamülle tayininde kullanılır.',
  },
  {
    id: 'sedd-i-zerai',
    stems: ['sedd-i zerai', 'zerai', 'vesile', 'hile', 'faize kapi', 'onleyici', 'muvazaa'],
    weight: 4.2,
    defaultReason: 'Görünüşte mubah işlemlerin harama veya mefsedete araç kılınmasını önleme eksenidir.',
  },
  {
    id: 'istishab',
    stems: ['istishab', 'ibaha', 'beraet', 'aslolan', 'suphe', 'yakin', 'sek'],
    weight: 3.6,
    defaultReason: 'Aksine kesin delil bulunmadıkça aslî hükmün ve hukuk güvenliğinin sürdürülmesine dayanır.',
  },
  {
    id: 'kiyas',
    stems: ['kiyas', 'illet', 'makis', 'tahlil', 'benzerlik'],
    weight: 2.8,
    defaultReason: 'Ortak illet tespiti yoluyla nassla sabit hükmün yeni olgulara taşınmasında temel alınır.',
  },
  {
    id: 'icma',
    stems: ['icma', 'ittifak', 'cumhur', 'kolektif ictihad', 'fikih akademi'],
    weight: 2.4,
    defaultReason: 'Fakihlerin ittifak noktalarını ve ihtilaf sınırlarını tespit etmede esas alınır.',
  },
  {
    id: 'sunnet',
    stems: ['hadis', 'sunnet', 'haber-i vahid', 'rivayet', 'resulullah', 'nebevi'],
    weight: 1.5,
    defaultReason: 'Nebevi beyan ve haber-i vâhid yorum farkları mezhepler arası ayrışmanın ana kaynağıdır.',
  },
  {
    id: 'kitap',
    stems: ['ayet', 'kur\'an', 'kuran', 'nass', 'zahir', 'umum'],
    weight: 1.3,
    defaultReason: 'Âyetlerin lafzî delâlet derecesi ve tahsis imkânı hükmün omurgasını oluşturur.',
  },
];

function detectUsulSourcesForMesele(mesele: FiqhMesele, corpus: string): RelatedUsulItem[] {
  const results: RelatedUsulItem[] = [];

  for (const spec of USUL_PATTERNS) {
    const source = USUL_SOURCES.find((u) => u.id === spec.id);
    if (!source) continue;

    let hitCount = 0;
    for (const stem of spec.stems) {
      const foldedStem = foldText(stem);
      if (corpus.includes(foldedStem)) {
        hitCount += 1;
      }
    }

    if (hitCount > 0) {
      results.push({
        source,
        reason: spec.defaultReason,
        matchStrength: hitCount * spec.weight,
      });
    }
  }

  return results.sort((a, b) => b.matchStrength - a.matchStrength);
}

function getAllLinkedKaideIds(mesele: FiqhMesele): string[] {
  const set = new Set<string>(mesele.relatedKaideIds);
  for (const kaide of MECELLE_KAIDELERI) {
    if (kaide.relatedMeseleIds.includes(mesele.id)) {
      set.add(kaide.id);
    }
  }
  return Array.from(set);
}

function getRecommendedKaideler(mesele: FiqhMesele, corpus: string): MecelleKaide[] {
  const directIds = new Set(getAllLinkedKaideIds(mesele));
  const direct = MECELLE_KAIDELERI.filter((k) => directIds.has(k.id));

  if (direct.length >= 3) {
    return direct.slice(0, 4);
  }

  const clusterHints: { cluster: MecelleKaide['cluster']; stems: string[] }[] = [
    { cluster: 'Niyet ve Maksat', stems: ['niyet', 'maksat', 'makasid', 'hile', 'sart', 'akit'] },
    { cluster: 'Yakîn ve Şek', stems: ['yakin', 'sek', 'suphe', 'istishab', 'beraet', 'ispat'] },
    { cluster: 'Meşakkat ve Teysîr', stems: ['mesakkat', 'zaruret', 'ruhsat', 'kolaylik', 'sefer', 'hacet'] },
    { cluster: 'Zararın İzalesi', stems: ['zarar', 'mefsedet', 'garar', 'riba', 'faiz', 'sedd-i zerai'] },
    { cluster: 'Örf ve Âdet', stems: ['orf', 'adet', 'teamul', 'piyasa', 'dijital', 'ticari'] },
  ];

  const scoredExtras = MECELLE_KAIDELERI.filter((k) => !directIds.has(k.id))
    .map((kaide) => {
      let score = 0;
      const hint = clusterHints.find((c) => c.cluster === kaide.cluster);
      if (hint) {
        for (const stem of hint.stems) {
          if (corpus.includes(stem)) score += 2;
        }
      }
      if (kaide.isGrandMaxim) score += 0.5;
      return { kaide, score };
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((item) => item.kaide);

  return [...direct, ...scoredExtras].slice(0, 3);
}

export function getRelatedRecommendations(
  current: FiqhMesele,
  allMeseleler: FiqhMesele[] = FIQH_MESELELER,
): RelatedRecommendations {
  const currentCorpus = collectMeseleCorpus(current);
  const currentKaideIds = new Set(getAllLinkedKaideIds(current));
  const currentTerms = extractMeseleTerms(current);
  const currentTermIds = new Set(currentTerms.map((t) => t.id));
  const currentUsulAll = detectUsulSourcesForMesele(current, currentCorpus);
  const currentFeriiUsulIds = new Set(
    currentUsulAll
      .filter((u) => u.source.tier === 'Edille-i Fer’iyye' || u.source.id === 'kiyas')
      .slice(0, 4)
      .map((u) => u.source.id),
  );

  const candidates: RelatedMeseleItem[] = allMeseleler
    .filter((candidate) => candidate.id !== current.id)
    .map((candidate) => {
      const candidateCorpus = collectMeseleCorpus(candidate);
      const candidateKaideIds = getAllLinkedKaideIds(candidate);
      const sharedKaideler = MECELLE_KAIDELERI.filter(
        (k) => currentKaideIds.has(k.id) && candidateKaideIds.includes(k.id),
      );

      const candidateTerms = extractMeseleTerms(candidate);
      const sharedTerms = candidateTerms.filter((t) => currentTermIds.has(t.id));

      const candidateUsul = detectUsulSourcesForMesele(candidate, candidateCorpus);
      const sharedUsul = candidateUsul.filter((u) => currentFeriiUsulIds.has(u.source.id));

      const sameDomain = candidate.domain === current.domain;

      let score = 0;
      score += sharedKaideler.length * 6;
      score += Math.min(sharedTerms.length, 6) * 2.5;
      score += Math.min(sharedUsul.length, 3) * 3;
      if (sameDomain) score += 3.5;
      if (candidate.consensusStatus === current.consensusStatus) score += 0.4;

      let relationType: RelatedMeseleItem['relationType'] = 'Kavramsal Kesişim';
      if (sharedKaideler.length > 0) {
        relationType = 'Ortak Kaide ve Kavram';
      } else if (sharedUsul.length >= 2) {
        relationType = 'Ortak Usûl Ekseni';
      } else if (sameDomain) {
        relationType = 'Aynı Fıkıh Babı';
      }

      const rationaleParts: string[] = [];
      if (sharedKaideler.length > 0) {
        const kaideNums = sharedKaideler
          .slice(0, 2)
          .map((k) => `Mecelle md. ${k.articleNumber}`)
          .join(' & ');
        rationaleParts.push(`Ortak kaide: ${kaideNums}`);
      }
      if (sharedTerms.length > 0) {
        const topTermLabels = sharedTerms
          .slice(0, 2)
          .map((t) => t.term)
          .join(', ');
        rationaleParts.push(`Ortak kavram: ${topTermLabels}`);
      } else if (sharedUsul.length > 0) {
        const topUsulLabels = sharedUsul
          .slice(0, 2)
          .map((u) => u.source.name)
          .join(', ');
        rationaleParts.push(`Ortak usûl delili: ${topUsulLabels}`);
      }
      if (rationaleParts.length === 0 && sameDomain) {
        rationaleParts.push(`${candidate.domain} babında tamamlayıcı mukayese`);
      }

      return {
        mesele: candidate,
        score,
        relationType,
        sharedKaideler,
        sharedTermNames: sharedTerms.slice(0, 3).map((t) => t.term),
        sharedUsulNames: sharedUsul.slice(0, 2).map((u) => u.source.name),
        rationale: rationaleParts.join(' · '),
      };
    })
    .sort((a, b) => b.score - a.score);

  const kaideler = getRecommendedKaideler(current, currentCorpus);
  const usulSources = currentUsulAll.slice(0, 3);

  return {
    meseleler: candidates.slice(0, 3),
    kaideler,
    usulSources,
  };
}
