import type { FiqhDomain, FiqhMesele, IntraMadhhabDispute, MadhhabId } from '../types/fiqh';

export type StanceCategory =
  | 'Vücûb / İlzam'
  | 'Cevâz / Ruhsat'
  | 'Şartlı / Mukayyed'
  | 'Kerâhet / İhtiyat'
  | 'Men’ / Butlan';

export const SCHOOL_ORDER: MadhhabId[] = ['hanefi', 'maliki', 'safii', 'hanbeli'];

export const SCHOOL_COLORS: Record<MadhhabId, string> = {
  hanefi: '#14532D',
  maliki: '#92400E',
  safii: '#1E3A5F',
  hanbeli: '#9A3412',
};

export const DOMAIN_ORDER: FiqhDomain[] = [
  'İbadet',
  'Muamelat',
  'Aile Hukuku',
  'Miras Hukuku',
  'Usûl & Metodoloji',
  'Güncel Meseleler',
];

export const STANCE_ORDER: StanceCategory[] = [
  'Vücûb / İlzam',
  'Cevâz / Ruhsat',
  'Şartlı / Mukayyed',
  'Kerâhet / İhtiyat',
  'Men’ / Butlan',
];

export const STANCE_META: Record<
  StanceCategory,
  {
    label: StanceCategory;
    shortLabel: string;
    description: string;
    color: string;
  }
> = {
  'Vücûb / İlzam': {
    label: 'Vücûb / İlzam',
    shortLabel: 'Vücûb',
    description: 'Farz, vacip, sıhhat şartı, rükün veya hukukî bağlayıcılık hükmü.',
    color: '#14532D',
  },
  'Cevâz / Ruhsat': {
    label: 'Cevâz / Ruhsat',
    shortLabel: 'Cevâz',
    description: 'Caiz, sahih, sünnet, müstehap veya genişletici ruhsat yaklaşımı.',
    color: '#0F766E',
  },
  'Şartlı / Mukayyed': {
    label: 'Şartlı / Mukayyed',
    shortLabel: 'Şartlı',
    description: 'Belirli kayıt, örf, maslahat veya tafsilata bağlı olarak verilen hüküm.',
    color: '#1E3A5F',
  },
  'Kerâhet / İhtiyat': {
    label: 'Kerâhet / İhtiyat',
    shortLabel: 'Kerâhet',
    description: 'Mekruh, ihtiyatlı kaçınma veya sedd-i zerâi’ temelli sınırlandırma.',
    color: '#92400E',
  },
  'Men’ / Butlan': {
    label: 'Men’ / Butlan',
    shortLabel: 'Men’',
    description: 'Haram, bâtıl, fâsid, geçersizlik veya kesin men’ hükmü.',
    color: '#9A3412',
  },
};

export interface AnalyzedMesele {
  mesele: FiqhMesele;
  stances: Record<MadhhabId, StanceCategory>;
  distinctStanceCount: number;
  soloMadhhab: MadhhabId | null;
  divergenceLevel: 'İttifak' | 'İkili Ayrışma' | 'Çoklu İhtilaf';
}

export interface PairwiseRelation {
  a: MadhhabId;
  b: MadhhabId;
  key: string;
  divergeMeseleler: AnalyzedMesele[];
  agreeMeseleler: AnalyzedMesele[];
  divergeCount: number;
  agreeCount: number;
  total: number;
  divergeRate: number;
}

export interface DomainSchoolCell {
  domain: FiqhDomain;
  madhhab: MadhhabId;
  totalMeseleler: number;
  allMeseleler: AnalyzedMesele[];
  divergingMeseleler: AnalyzedMesele[];
  soloDivergenceMeseleler: AnalyzedMesele[];
  prohibitiveMeseleler: AnalyzedMesele[];
  stanceCounts: Record<StanceCategory, number>;
  intraDisputes: IntraMadhhabDispute[];
}

export interface SchoolAggregateProfile {
  madhhab: MadhhabId;
  total: number;
  stanceCounts: Record<StanceCategory, number>;
  soloMeseleler: AnalyzedMesele[];
  divergingMeseleler: AnalyzedMesele[];
  intraDisputes: IntraMadhhabDispute[];
}

export interface IhtilafMapAnalytics {
  analyzed: AnalyzedMesele[];
  chordDivergenceMatrix: number[][];
  chordAgreementMatrix: number[][];
  pairs: PairwiseRelation[];
  pairLookup: Record<string, PairwiseRelation>;
  matrixCells: DomainSchoolCell[];
  schoolProfiles: Record<MadhhabId, SchoolAggregateProfile>;
  summary: {
    totalMeseleler: number;
    multiDivergenceCount: number;
    soloDivergenceCount: number;
    intraTotalCount: number;
    mostDivergentPair: PairwiseRelation | null;
    closestPair: PairwiseRelation | null;
  };
}

export function classifyOpinionStance(rulingSummary: string): StanceCategory {
  const t = rulingSummary.toLocaleLowerCase('tr');

  if (
    /(haram|bâtıl|batıl|caiz değil|geçersiz|sahih değil|fâsid|fasid|fasit|yasak|menedil|kabul edilmez|müfsid|bozulur|sayılmaz|düşmez|verilmez|yapılmaz|edilemez|olmaz)/.test(
      t,
    )
  ) {
    return 'Men’ / Butlan';
  }
  if (
    /(mekruh|mekrûh|kerâhet|kerahet|tenzîhen|tahrîmen|ihtiyat|sedd-i zer|sakınıl)/.test(t)
  ) {
    return 'Kerâhet / İhtiyat';
  }
  if (
    /(ancak|şartıyla|şartla|şartı ile|kaydıyla|sadece|yalnızca|durumunda|halinde|hâlinde|ihtilaflı|kısmen|zaruret|meşru|şartlı|mukayyed)/.test(
      t,
    )
  ) {
    return 'Şartlı / Mukayyed';
  }
  if (
    /(farz|vacip|vâcip|şarttır|zorunlu|gerekir|rükn|azîmet|bağlayıcı|lazım|lâzım|ödenir|gerekli|tazmin edilir|mesul)/.test(
      t,
    )
  ) {
    return 'Vücûb / İlzam';
  }
  if (
    /(caiz|câiz|sahih|geçerli|mübah|mübâh|helal|helâl|serbest|sünnet|müstehap|mendup|efdal|evlâ|ruhsat|bozulmaz|bozmaz|gerekmez|şart değildir|serbesttir|mümkün|yeterli)/.test(
      t,
    )
  ) {
    return 'Cevâz / Ruhsat';
  }

  return 'Şartlı / Mukayyed';
}

function emptyStanceCounts(): Record<StanceCategory, number> {
  return {
    'Vücûb / İlzam': 0,
    'Cevâz / Ruhsat': 0,
    'Şartlı / Mukayyed': 0,
    'Kerâhet / İhtiyat': 0,
    'Men’ / Butlan': 0,
  };
}

export function getPairKey(a: MadhhabId, b: MadhhabId): string {
  const idxA = SCHOOL_ORDER.indexOf(a);
  const idxB = SCHOOL_ORDER.indexOf(b);
  return idxA <= idxB ? `${a}__${b}` : `${b}__${a}`;
}

export function buildIhtilafMapAnalytics(
  meseleler: FiqhMesele[],
  intraDisputes: IntraMadhhabDispute[],
): IhtilafMapAnalytics {
  const analyzed: AnalyzedMesele[] = meseleler.map((mesele) => {
    const stances: Record<MadhhabId, StanceCategory> = {
      hanefi: classifyOpinionStance(mesele.opinions.hanefi.rulingSummary),
      maliki: classifyOpinionStance(mesele.opinions.maliki.rulingSummary),
      safii: classifyOpinionStance(mesele.opinions.safii.rulingSummary),
      hanbeli: classifyOpinionStance(mesele.opinions.hanbeli.rulingSummary),
    };

    const frequency = new Map<StanceCategory, MadhhabId[]>();
    for (const s of SCHOOL_ORDER) {
      const cat = stances[s];
      const list = frequency.get(cat) ?? [];
      list.push(s);
      frequency.set(cat, list);
    }

    const distinctStanceCount = frequency.size;

    // Detect classical "infirâd" (3 madhhabs share one stance, 1 stands apart)
    let soloMadhhab: MadhhabId | null = null;
    if (distinctStanceCount === 2) {
      for (const schools of frequency.values()) {
        if (schools.length === 1) {
          soloMadhhab = schools[0];
        }
      }
    }

    const divergenceLevel: AnalyzedMesele['divergenceLevel'] =
      distinctStanceCount === 1
        ? 'İttifak'
        : distinctStanceCount === 2
          ? 'İkili Ayrışma'
          : 'Çoklu İhtilaf';

    return {
      mesele,
      stances,
      distinctStanceCount,
      soloMadhhab,
      divergenceLevel,
    };
  });

  // 4x4 matrices for d3.chord()
  const chordDivergenceMatrix = SCHOOL_ORDER.map(() => SCHOOL_ORDER.map(() => 0));
  const chordAgreementMatrix = SCHOOL_ORDER.map(() => SCHOOL_ORDER.map(() => 0));

  const pairs: PairwiseRelation[] = [];
  const pairLookup: Record<string, PairwiseRelation> = {};

  for (let i = 0; i < SCHOOL_ORDER.length; i++) {
    for (let j = i + 1; j < SCHOOL_ORDER.length; j++) {
      const a = SCHOOL_ORDER[i];
      const b = SCHOOL_ORDER[j];
      const divergeMeseleler: AnalyzedMesele[] = [];
      const agreeMeseleler: AnalyzedMesele[] = [];

      for (const item of analyzed) {
        if (item.stances[a] !== item.stances[b]) {
          divergeMeseleler.push(item);
        } else {
          agreeMeseleler.push(item);
        }
      }

      chordDivergenceMatrix[i][j] = divergeMeseleler.length;
      chordDivergenceMatrix[j][i] = divergeMeseleler.length;
      chordAgreementMatrix[i][j] = agreeMeseleler.length;
      chordAgreementMatrix[j][i] = agreeMeseleler.length;

      const key = getPairKey(a, b);
      const total = analyzed.length;
      const relation: PairwiseRelation = {
        a,
        b,
        key,
        divergeMeseleler,
        agreeMeseleler,
        divergeCount: divergeMeseleler.length,
        agreeCount: agreeMeseleler.length,
        total,
        divergeRate: total > 0 ? Math.round((divergeMeseleler.length / total) * 100) : 0,
      };
      pairs.push(relation);
      pairLookup[key] = relation;
    }
  }

  // School aggregate profiles
  const schoolProfiles = {} as Record<MadhhabId, SchoolAggregateProfile>;
  for (const s of SCHOOL_ORDER) {
    const stanceCounts = emptyStanceCounts();
    const soloMeseleler: AnalyzedMesele[] = [];
    const divergingMeseleler: AnalyzedMesele[] = [];

    for (const item of analyzed) {
      stanceCounts[item.stances[s]] += 1;
      if (item.soloMadhhab === s) {
        soloMeseleler.push(item);
      }
      if (item.distinctStanceCount > 1) {
        divergingMeseleler.push(item);
      }
    }

    schoolProfiles[s] = {
      madhhab: s,
      total: analyzed.length,
      stanceCounts,
      soloMeseleler,
      divergingMeseleler,
      intraDisputes: intraDisputes.filter((d) => d.madhhab === s),
    };
  }

  // Domain x School Heatmap Cells
  const matrixCells: DomainSchoolCell[] = [];
  for (const domain of DOMAIN_ORDER) {
    const domainItems = analyzed.filter((a) => a.mesele.domain === domain);
    for (const madhhab of SCHOOL_ORDER) {
      const stanceCounts = emptyStanceCounts();
      const divergingMeseleler: AnalyzedMesele[] = [];
      const soloDivergenceMeseleler: AnalyzedMesele[] = [];
      const prohibitiveMeseleler: AnalyzedMesele[] = [];

      for (const item of domainItems) {
        const st = item.stances[madhhab];
        stanceCounts[st] += 1;
        if (item.distinctStanceCount > 1) {
          divergingMeseleler.push(item);
        }
        if (item.soloMadhhab === madhhab) {
          soloDivergenceMeseleler.push(item);
        }
        if (st === 'Men’ / Butlan' || st === 'Kerâhet / İhtiyat') {
          prohibitiveMeseleler.push(item);
        }
      }

      matrixCells.push({
        domain,
        madhhab,
        totalMeseleler: domainItems.length,
        allMeseleler: domainItems,
        divergingMeseleler,
        soloDivergenceMeseleler,
        prohibitiveMeseleler,
        stanceCounts,
        intraDisputes: intraDisputes.filter(
          (d) => d.domain === domain && d.madhhab === madhhab,
        ),
      });
    }
  }

  const sortedByDivergence = [...pairs].sort((x, y) => y.divergeCount - x.divergeCount);
  const sortedByAgreement = [...pairs].sort((x, y) => y.agreeCount - x.agreeCount);

  return {
    analyzed,
    chordDivergenceMatrix,
    chordAgreementMatrix,
    pairs,
    pairLookup,
    matrixCells,
    schoolProfiles,
    summary: {
      totalMeseleler: analyzed.length,
      multiDivergenceCount: analyzed.filter((a) => a.distinctStanceCount >= 2).length,
      soloDivergenceCount: analyzed.filter((a) => a.soloMadhhab !== null).length,
      intraTotalCount: intraDisputes.length,
      mostDivergentPair: sortedByDivergence[0] ?? null,
      closestPair: sortedByAgreement[0] ?? null,
    },
  };
}
