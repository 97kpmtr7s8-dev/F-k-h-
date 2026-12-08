import { MADHHAB_META } from './meseleler';
import type { FiqhMesele, MadhhabOpinion } from '../types/fiqh';

export type NonHanefiMadhhabId = 'safii' | 'maliki' | 'hanbeli';

export type HukumPolarity =
  | 'obligatory'
  | 'recommended'
  | 'permissive'
  | 'disliked'
  | 'prohibitive'
  | 'conditional';

export type AlignmentLevel = 'ittifak' | 'kismi' | 'ayrisma';

export interface EvidencePillar {
  usulId: string;
  label: string;
  tier: 'Aslî Delil' | 'Fer’î Delil';
}

export interface HanefiBaselineAnalysis {
  hukumCategory: string;
  polarity: HukumPolarity;
  rulingSummary: string;
  conciseRuling: string;
  detailedRuling: string;
  evidencePillars: EvidencePillar[];
  evidenceText: string;
  reasoningText: string;
  classicalSource: string;
  primaryTextSummary: string;
}

export interface NonHanefiComparativeProfile {
  madhhab: NonHanefiMadhhabId;
  name: string;
  founder: string;
  era: string;
  methodSummary: string;
  hukumCategory: string;
  polarity: HukumPolarity;
  alignment: AlignmentLevel;
  alignmentLabel: string;
  rulingSummary: string;
  approachSummary: string;
  detailedRuling: string;
  contrastAxis: string;
  evidencePillars: EvidencePillar[];
  evidenceText: string;
  reasoningText: string;
  classicalSource: string;
}

export interface ComparativeSynthesis {
  clusterLabel: string;
  summarySentence: string;
  ittifakCount: number;
  kismiCount: number;
  ayrismaCount: number;
  sharedEvidencePillars: EvidencePillar[];
  distinctiveOtherPillars: EvidencePillar[];
}

export interface MukayeseliMezhepAnaliziResult {
  meseleCode: string;
  meseleTitle: string;
  hanefi: HanefiBaselineAnalysis;
  otherSchools: NonHanefiComparativeProfile[];
  synthesis: ComparativeSynthesis;
}

const NON_HANEFI_ORDER: NonHanefiMadhhabId[] = ['safii', 'maliki', 'hanbeli'];

interface EvidenceDetector {
  usulId: string;
  label: string;
  tier: 'Aslî Delil' | 'Fer’î Delil';
  pattern: RegExp;
}

const EVIDENCE_DETECTORS: EvidenceDetector[] = [
  {
    usulId: 'kitap',
    label: 'Kitâb (Kur’ân Nassı)',
    tier: 'Aslî Delil',
    pattern:
      /\b(ayet|âyet|kur['’]?[aâ]n|sûre|sure|kitâb|nass[ıiuü]|bakara|nis[aâ]|m[aâ]ide|en['’]?[aâ]m|tevbe|n[uû]r|ahz[aâ]b|tal[aâ]k|hucur[aâ]t|cum['’]?a|isra|isr[aâ]|hac|müzzemmil)\b/i,
  },
  {
    usulId: 'sunnet',
    label: 'Sünnet / Hadis',
    tier: 'Aslî Delil',
    pattern:
      /\b(hadis|sünnet|res[uû]lullah|hz\.\s*peygamber|neb[iî]|rivayet|buh[aâ]r[iî]|müslim|tirmiz[iî]|eb[uû]\s*d[aâ]v[uû]d|nes[aâ][iî]|ibn\s*m[aâ]ce|müsned|muvatta|haber-i\s*v[aâ]hid|merf[uû]|tatbikat)\b/i,
  },
  {
    usulId: 'icma',
    label: 'İcmâ / Sahâbe Kavli',
    tier: 'Aslî Delil',
    pattern:
      /\b(icm[aâ]|sah[aâ]be|hulef[aâ]|hz\.\s*(ömer|eb[uû]\s*bekir|osman|ali|âişe|aişe)|ibn\s*(ömer|abbas|mes['’]?ud)|selef|cumhur|ittifak|eser|mevkuf)\b/i,
  },
  {
    usulId: 'kiyas',
    label: 'Kıyas ve Ta’lîl',
    tier: 'Aslî Delil',
    pattern:
      /\b(kıyas|illet|ta['’]?l[iî]l|benzerlik|kıyasen|mak[iî]s|müm[aâ]selet|hüküm\s*genişlet)\b/i,
  },
  {
    usulId: 'istihsan',
    label: 'İstihsan',
    tier: 'Fer’î Delil',
    pattern:
      /\b(istihsan|teys[iî]r|kolaylık|um[uû]m[üu]['’]?l-belv[aâ]|zaruret|h[aâ]cet|ihtiyaç|ref['’]-i\s*harac)\b/i,
  },
  {
    usulId: 'mesalih-i-mursele',
    label: 'Mesâlih-i Mürsele',
    tier: 'Fer’î Delil',
    pattern:
      /\b(maslahat|mes[aâ]lih|istislah|kamu\s*yarar|toplumsal\s*yarar|mak[aâ]sıd|mafsedet|zararın\s*izalesi|amel-i\s*ehl-i\s*med[iî]ne|medine\s*ehlinin)\b/i,
  },
  {
    usulId: 'orf',
    label: 'Örf ve Âdet',
    tier: 'Fer’î Delil',
    pattern:
      /\b(örf|âdet|adet|teamül|ticari\s*gelenek|piyasa\s*teamül|yaygın\s*uygulama|mu['’]?[aâ]t[aâ]t)\b/i,
  },
  {
    usulId: 'sedd-i-zerai',
    label: 'Sedd-i Zerâi’',
    tier: 'Fer’î Delil',
    pattern:
      /\b(sedd-i\s*zer[aâ]i|ihtiyat|suistimal|h[iî]le|kötüye\s*kullan|önleyici|fitne|kapıyı\s*kapat|harama\s*vesile)\b/i,
  },
  {
    usulId: 'istishab',
    label: 'İstishâb / Aslî İbâha',
    tier: 'Fer’î Delil',
    pattern:
      /\b(istish[aâ]b|ber[aâ]et-i\s*asliyye|ib[aâ]ha-i\s*asliyye|as[ıi]l\s*olan\s*(serbestlik|ib[aâ]ha|temizlik|mubah|ber[aâ]et|geçerlilik)|yak[iî]n\s*şek\s*ile)\b/i,
  },
];

function extractFirstSentence(text: string): string {
  const cleaned = text.trim().replace(/\s+/g, ' ');
  if (!cleaned) return '';
  const match = cleaned.match(/^(.+?[.!?])(?:\s|$)/);
  if (match && match[1].length >= 28) {
    return match[1];
  }
  if (cleaned.length <= 210) return cleaned;
  const cut = cleaned.slice(0, 205);
  const lastSpace = cut.lastIndexOf(' ');
  return `${cut.slice(0, lastSpace > 120 ? lastSpace : 205)}…`;
}

function classifyRuling(summary: string, detailed: string): {
  category: string;
  polarity: HukumPolarity;
} {
  const primary = summary.toLocaleLowerCase('tr');
  const fallback = `${summary} ${extractFirstSentence(detailed)}`.toLocaleLowerCase('tr');

  const evaluate = (
    text: string,
  ): { category: string; polarity: HukumPolarity } | null => {
    // 1. Explicit prohibitive / invalid patterns (checked before positive stems to prevent negation flips)
    if (
      /\b(haramdır|haram\b|bâtıldır|bâtıl\b|batıldır|geçersizdir|geçersiz\b|fâsiddir|fasiddir|fâsittir|caiz\s+değildir|câiz\s+değildir|sahih\s+değildir|mün['’]?akid\s+olmaz|yasaktır|yasaklanmıştır|men\s+edilmiştir|haram\s+kılınmıştır)\b/.test(
        text,
      )
    ) {
      return { category: 'Haram / Bâtıl / Yasaklayıcı', polarity: 'prohibitive' };
    }

    // 2. Disliked / precautionary restriction
    if (
      /\b(tahrîmen\s+mekruh|tahrimen\s+mekruh|mekruhtur|mekruh\b|kerâhet|tenzîhen\s+mekruh|hoş\s+görülmez)\b/.test(
        text,
      )
    ) {
      return { category: 'Mekrûh / İhtiyatlı', polarity: 'disliked' };
    }

    // 3. Explicit negation of obligation -> permissive or recommended
    if (
      /\b(farz\s+değildir|vacip\s+değildir|vâcip\s+değildir|şart\s+değildir|gerekmez|bozmaz|bozulmaz|engel\s+değildir|kaza\s+gerekmez|sorumlu\s+değildir)\b/.test(
        text,
      )
    ) {
      if (/\b(sünnet|müstehap|mendup|efdal|faziletli|evlâ)\b/.test(text)) {
        return { category: 'Sünnet / Müstehap', polarity: 'recommended' };
      }
      return { category: 'Caiz / Ruhsat / Muafiyet', polarity: 'permissive' };
    }

    // 4. Conditional validity / bounded permissibility
    if (
      /\b(şartıyla\s+caiz|şartıyla\s+geçerli|şartıyla\s+sahih|kayıtlı\s+olarak|zaruret\s+hâlinde\s+caiz|istisnai\s+olarak|belirli\s+şartlarla|sınırlı\s+olarak|ayrım\s+yapar|duruma\s+göre)\b/.test(
        text,
      )
    ) {
      return { category: 'Şartlı / Mukayyed Cevaz', polarity: 'conditional' };
    }

    // 5. Obligatory / binding condition / pillar
    if (
      /\b(farzdır|farz\b|vaciptir|vâciptir|vacip\b|vâcip\b|zorunludur|şarttır|rükündür|rükün\b|azîmettir|azîmet\b|bozulur|bozar|kaza\s+gerekir|keffâret\s+gerekir|tazmin\s+gerekir|gerekir|mecburdur|bağlayıcıdır|vâki\s+olur|düşer)\b/.test(
        text,
      )
    ) {
      return { category: 'Farz / Vâcip / Bağlayıcı', polarity: 'obligatory' };
    }

    // 6. Recommended / sunnah
    if (
      /\b(sünnettir|sünnet\b|müstehaptır|müstehap\b|menduptur|mendup\b|faziletlidir|efdaldir|evlâdır|tavsiye\s+edilir)\b/.test(
        text,
      )
    ) {
      return { category: 'Sünnet / Müstehap', polarity: 'recommended' };
    }

    // 7. Permissive / valid / rukhsah
    if (
      /\b(caizdir|câizdir|caiz\b|mubahtır|mübahtır|mubah\b|mübah\b|ruhsattır|ruhsat\b|geçerlidir|sahihtir|helâldir|helaldir|serbesttir|yeterlidir|mümkin|mümkündür|itibar\s+edilir|kabul\s+edilir)\b/.test(
        text,
      )
    ) {
      return { category: 'Caiz / Mubah / Ruhsat', polarity: 'permissive' };
    }

    return null;
  };

  return (
    evaluate(primary) ??
    evaluate(fallback) ?? {
      category: 'Tafsîlî / Mukayyed Hüküm',
      polarity: 'conditional',
    }
  );
}

function detectEvidencePillars(
  opinion: MadhhabOpinion,
  mesele: FiqhMesele,
): EvidencePillar[] {
  const combined = `${opinion.evidence} ${opinion.reasoning}`;
  const found: EvidencePillar[] = [];
  const seen = new Set<string>();

  for (const det of EVIDENCE_DETECTORS) {
    if (det.pattern.test(combined)) {
      seen.add(det.usulId);
      found.push({ usulId: det.usulId, label: det.label, tier: det.tier });
    }
  }

  // If no explicit primary text keyword was matched in opinion text, inspect shared primaryTexts
  if (found.length === 0) {
    for (const pt of mesele.primaryTexts) {
      if (pt.type === 'Ayet' && !seen.has('kitap')) {
        seen.add('kitap');
        found.push({ usulId: 'kitap', label: 'Kitâb (Kur’ân Nassı)', tier: 'Aslî Delil' });
      } else if (pt.type === 'Hadis' && !seen.has('sunnet')) {
        seen.add('sunnet');
        found.push({ usulId: 'sunnet', label: 'Sünnet / Hadis', tier: 'Aslî Delil' });
      } else if (pt.type === 'İcmâ / Eser' && !seen.has('icma')) {
        seen.add('icma');
        found.push({ usulId: 'icma', label: 'İcmâ / Sahâbe Kavli', tier: 'Aslî Delil' });
      }
    }
  }

  // Ensure school-native methodological fallback if still very sparse
  if (found.length < 2) {
    const fallbackBySchool: Record<MadhhabOpinion['madhhab'], EvidencePillar> = {
      hanefi: { usulId: 'kiyas', label: 'Kıyas ve Ta’lîl', tier: 'Aslî Delil' },
      safii: { usulId: 'sunnet', label: 'Sünnet / Hadis', tier: 'Aslî Delil' },
      maliki: {
        usulId: 'mesalih-i-mursele',
        label: 'Mesâlih-i Mürsele',
        tier: 'Fer’î Delil',
      },
      hanbeli: { usulId: 'icma', label: 'İcmâ / Sahâbe Kavli', tier: 'Aslî Delil' },
    };
    const fb = fallbackBySchool[opinion.madhhab];
    if (!seen.has(fb.usulId)) {
      found.push(fb);
    }
  }

  return found.slice(0, 4);
}

const STOP_WORDS = new Set([
  've',
  'veya',
  'ile',
  'için',
  'göre',
  'olan',
  'olarak',
  'bir',
  'bu',
  'de',
  'da',
  'ki',
  'en',
  'daha',
  'ancak',
  'fakat',
  'ama',
  'hâlinde',
  'halinde',
  'üzerine',
  'kabul',
  'edilir',
  'mezhebine',
  'mezhebi',
  'hanefî',
  'şâfiî',
  'mâlikî',
  'hanbelî',
]);

function tokenizeMeaningful(text: string): Set<string> {
  const words = text
    .toLocaleLowerCase('tr')
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .split(/\s+/)
    .filter((w) => w.length >= 4 && !STOP_WORDS.has(w));
  return new Set(words);
}

function jaccardOverlap(a: Set<string>, b: Set<string>): number {
  if (a.size === 0 || b.size === 0) return 0;
  let shared = 0;
  for (const w of a) {
    if (b.has(w)) shared += 1;
  }
  const union = a.size + b.size - shared;
  return union === 0 ? 0 : shared / union;
}

function computeAlignment(
  hanefiPol: HukumPolarity,
  otherPol: HukumPolarity,
  hanefiSummary: string,
  otherSummary: string,
  consensusStatus: FiqhMesele['consensusStatus'],
): { alignment: AlignmentLevel; alignmentLabel: string } {
  if (consensusStatus === 'İttifakla Sabit') {
    return {
      alignment: 'ittifak',
      alignmentLabel: 'Hükümde İttifak · Delilde Nüans',
    };
  }

  const overlap = jaccardOverlap(
    tokenizeMeaningful(hanefiSummary),
    tokenizeMeaningful(otherSummary),
  );

  if (hanefiPol === otherPol) {
    if (overlap >= 0.14 || hanefiPol !== 'conditional') {
      return {
        alignment: 'ittifak',
        alignmentLabel: 'Ana Hükümde Paralel · Şartta Nüans',
      };
    }
    return {
      alignment: 'kismi',
      alignmentLabel: 'Şart ve Kapsamda Farklılaşma',
    };
  }

  // Strongly opposing pairs
  const isOpposite =
    (hanefiPol === 'permissive' &&
      (otherPol === 'prohibitive' || otherPol === 'obligatory')) ||
    (otherPol === 'permissive' &&
      (hanefiPol === 'prohibitive' || hanefiPol === 'obligatory')) ||
    (hanefiPol === 'obligatory' && otherPol === 'prohibitive') ||
    (otherPol === 'obligatory' && hanefiPol === 'prohibitive') ||
    (hanefiPol === 'recommended' && otherPol === 'prohibitive') ||
    (otherPol === 'recommended' && hanefiPol === 'prohibitive');

  if (isOpposite) {
    return {
      alignment: 'ayrisma',
      alignmentLabel: 'Temel Hükümde Ayrışma',
    };
  }

  // Adjacent degrees (e.g., obligatory vs recommended, disliked vs prohibitive, conditional vs permissive)
  return {
    alignment: 'kismi',
    alignmentLabel: 'Derece ve Şartta Farklılaşma',
  };
}

function buildContrastAxis(
  madhhab: NonHanefiMadhhabId,
  alignment: AlignmentLevel,
  hanefiPillars: EvidencePillar[],
  otherPillars: EvidencePillar[],
  otherOpinion: MadhhabOpinion,
): string {
  const schoolName = MADHHAB_META[madhhab].name;
  const hanefiIds = new Set(hanefiPillars.map((p) => p.usulId));
  const uniqueOther = otherPillars.filter((p) => !hanefiIds.has(p.usulId));
  const leadReasoning = extractFirstSentence(otherOpinion.reasoning);

  const methodAngle =
    uniqueOther.length > 0
      ? `${uniqueOther.map((p) => p.label).join(' ve ')} vurgusuyla`
      : madhhab === 'safii'
        ? 'nassın zâhiri ve kurallı kıyas ölçütüyle'
        : madhhab === 'maliki'
          ? 'maslahat, sedd-i zerâi’ ve Medine teamülü ekseniyle'
          : 'eser ve sahâbe fetvasına öncelik veren çizgiyle';

  if (alignment === 'ittifak') {
    return `${schoolName} mezhebi temel sonuçta Hanefî çizgisine paralel bir konum alır; ancak ${methodAngle} gerekçelendirme ve uygulama detaylarında özgün bir çerçeve kurar. ${leadReasoning}`;
  }

  if (alignment === 'kismi') {
    return `${schoolName} ekolü meselede Hanefî yaklaşımıyla kısmen kesişmekle birlikte, ${methodAngle} hükmün derecesini veya geçerlilik şartlarını farklı biçimde sınırlandırır. ${leadReasoning}`;
  }

  return `${schoolName} mezhebi bu meselede Hanefî ictihadından temel hüküm düzeyinde ayrışır ve ${methodAngle} karşıt bir fıkhî sonuca ulaşır. ${leadReasoning}`;
}

function summarizePrimaryTexts(mesele: FiqhMesele): string {
  const counts: Record<string, number> = {};
  for (const pt of mesele.primaryTexts) {
    counts[pt.type] = (counts[pt.type] || 0) + 1;
  }
  const parts = Object.entries(counts).map(([type, count]) => `${count} ${type}`);
  return parts.length > 0 ? parts.join(' · ') : 'Klasik fıkıh delilleri';
}

export function analyzeComparativeMadhhabs(
  mesele: FiqhMesele,
): MukayeseliMezhepAnaliziResult {
  const hanefiOp = mesele.opinions.hanefi;
  const hanefiClass = classifyRuling(hanefiOp.rulingSummary, hanefiOp.detailedRuling);
  const hanefiPillars = detectEvidencePillars(hanefiOp, mesele);

  const hanefi: HanefiBaselineAnalysis = {
    hukumCategory: hanefiClass.category,
    polarity: hanefiClass.polarity,
    rulingSummary: hanefiOp.rulingSummary,
    conciseRuling: extractFirstSentence(hanefiOp.detailedRuling),
    detailedRuling: hanefiOp.detailedRuling,
    evidencePillars: hanefiPillars,
    evidenceText: hanefiOp.evidence,
    reasoningText: hanefiOp.reasoning,
    classicalSource: hanefiOp.classicalSource,
    primaryTextSummary: summarizePrimaryTexts(mesele),
  };

  const otherSchools: NonHanefiComparativeProfile[] = NON_HANEFI_ORDER.map((id) => {
    const op = mesele.opinions[id];
    const meta = MADHHAB_META[id];
    const cls = classifyRuling(op.rulingSummary, op.detailedRuling);
    const pillars = detectEvidencePillars(op, mesele);
    const { alignment, alignmentLabel } = computeAlignment(
      hanefi.polarity,
      cls.polarity,
      hanefiOp.rulingSummary,
      op.rulingSummary,
      mesele.consensusStatus,
    );

    return {
      madhhab: id,
      name: meta.name,
      founder: meta.founder,
      era: meta.era,
      methodSummary: meta.methodSummary,
      hukumCategory: cls.category,
      polarity: cls.polarity,
      alignment,
      alignmentLabel,
      rulingSummary: op.rulingSummary,
      approachSummary: extractFirstSentence(op.detailedRuling),
      detailedRuling: op.detailedRuling,
      contrastAxis: buildContrastAxis(id, alignment, hanefiPillars, pillars, op),
      evidencePillars: pillars,
      evidenceText: op.evidence,
      reasoningText: op.reasoning,
      classicalSource: op.classicalSource,
    };
  });

  const ittifakSchools = otherSchools.filter((s) => s.alignment === 'ittifak');
  const kismiSchools = otherSchools.filter((s) => s.alignment === 'kismi');
  const ayrismaSchools = otherSchools.filter((s) => s.alignment === 'ayrisma');

  // Shared evidence pillars (present in Hanefi and at least 2 of the other 3 schools)
  const pillarCounts = new Map<string, { pillar: EvidencePillar; count: number }>();
  for (const s of otherSchools) {
    for (const p of s.evidencePillars) {
      const existing = pillarCounts.get(p.usulId);
      if (existing) {
        existing.count += 1;
      } else {
        pillarCounts.set(p.usulId, { pillar: p, count: 1 });
      }
    }
  }

  const hanefiPillarIds = new Set(hanefiPillars.map((p) => p.usulId));
  const sharedEvidencePillars: EvidencePillar[] = [];
  const distinctiveOtherPillars: EvidencePillar[] = [];

  for (const [id, entry] of pillarCounts.entries()) {
    if (hanefiPillarIds.has(id) && entry.count >= 2) {
      sharedEvidencePillars.push(entry.pillar);
    } else if (!hanefiPillarIds.has(id)) {
      distinctiveOtherPillars.push(entry.pillar);
    }
  }

  const formatNames = (list: NonHanefiComparativeProfile[]) => {
    const names = list.map((s) => s.name);
    if (names.length === 1) return names[0];
    if (names.length === 2) return `${names[0]} ve ${names[1]}`;
    return `${names.slice(0, -1).join(', ')} ve ${names[names.length - 1]}`;
  };

  let clusterLabel: string;
  let summarySentence: string;

  if (ittifakSchools.length === 3) {
    clusterLabel = 'Dört Mezhep Temel Hükümde Mutabık';
    summarySentence =
      'Şâfiî, Mâlikî ve Hanbelî mezhepleri ana hüküm doğrultusunda Hanefî çizgisiyle buluşur; aralarındaki farklılaşma daha çok delil önceliği, şartların kapsamı ve uygulama inceliklerinde yoğunlaşır.';
  } else if (ayrismaSchools.length === 3) {
    const otherPolarities = new Set(ayrismaSchools.map((s) => s.polarity));
    if (otherPolarities.size === 1) {
      clusterLabel = 'Cumhur (Şâfiî · Mâlikî · Hanbelî) Ortak Çizgide';
      summarySentence =
        'Şâfiî, Mâlikî ve Hanbelî mezhepleri cumhur olarak ortak bir hüküm ekseninde birleşirken, Hanefî mezhebi kendine özgü istidlâl ve usûl tercihleriyle müstakil bir konum alır.';
    } else {
      clusterLabel = 'Hanefî ile Diğer Üç Mezhep Arasında Belirgin Ayrışma';
      summarySentence =
        'Diğer üç mezhep bu meselede Hanefî yaklaşımından temel hüküm düzeyinde ayrılmakta; her biri kendi nass yorumu ve usûl ilkeleri doğrultusunda farklı bir fıkhî çözüm sunmaktadır.';
    }
  } else if (ayrismaSchools.length > 0 && ittifakSchools.length > 0) {
    clusterLabel = 'İki Kutuplu Mezhep Dağılımı';
    summarySentence = `${formatNames(ittifakSchools)} ${
      ittifakSchools.length === 1 ? 'mezhebi' : 'mezhepleri'
    } temel hükümde Hanefî çizgisine yakın dururken, ${formatNames(ayrismaSchools)} ${
      ayrismaSchools.length === 1 ? 'mezhebi' : 'mezhepleri'
    } doğrudan karşıt bir hüküm benimser${
      kismiSchools.length > 0
        ? `; ${formatNames(kismiSchools)} ise ara ve şartlı bir tutum izler.`
        : '.'
    }`;
  } else if (kismiSchools.length >= 2) {
    clusterLabel = 'Şart ve Derece Eksenli Kademeli Farklılaşma';
    summarySentence = `Diğer üç mezhep bu konuda keskin bir zıtlıktan ziyade hükmün derecesi ve uygulama şartlarında ayrışır: ${formatNames(kismiSchools)} Hanefî çizgisine kıyasla kapsamı daraltan veya farklı kayıtlara bağlayan yaklaşımlar geliştirir.`;
  } else if (ayrismaSchools.length > 0) {
    clusterLabel = 'Kısmi Ayrışma ve Mukayyed Yaklaşımlar';
    summarySentence = `${formatNames(ayrismaSchools)} ${
      ayrismaSchools.length === 1 ? 'mezhebi' : 'mezhepleri'
    } Hanefî hükmünden temelden ayrılırken, ${formatNames(kismiSchools)} ${
      kismiSchools.length === 1 ? 'mezhebi' : 'mezhepleri'
    } şartlar ve delil önceliği bakımından ara bir fıkhî denge kurar.`;
  } else {
    clusterLabel = 'Ağırlıklı Yakınlık · Uygulama Nüansları';
    summarySentence = `${formatNames(ittifakSchools)} ${
      ittifakSchools.length === 1 ? 'mezhebi' : 'mezhepleri'
    } ana hükümde Hanefî yaklaşımıyla örtüşür; ${formatNames(kismiSchools)} ise hüküm derecesi veya tali şartlarda farklılaşır.`;
  }

  return {
    meseleCode: mesele.code,
    meseleTitle: mesele.title,
    hanefi,
    otherSchools,
    synthesis: {
      clusterLabel,
      summarySentence,
      ittifakCount: ittifakSchools.length,
      kismiCount: kismiSchools.length,
      ayrismaCount: ayrismaSchools.length,
      sharedEvidencePillars:
        sharedEvidencePillars.length > 0 ? sharedEvidencePillars : hanefiPillars.slice(0, 2),
      distinctiveOtherPillars: distinctiveOtherPillars.slice(0, 3),
    },
  };
}
