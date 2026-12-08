import { MADHHAB_META } from './meseleler';
import type { FiqhMesele, MadhhabId } from '../types/fiqh';

export type EvidenceTierId = 'kitap' | 'sunnet' | 'icma' | 'kiyas';
export type FlowPerspective = 'all' | MadhhabId;
export type TierActivation = 'direct' | 'supporting' | 'silent';

export interface HierarchyEvidenceQuote {
  label: string;
  reference: string;
  text: string;
}

export interface EvidenceTierNode {
  id: EvidenceTierId;
  rank: 'I' | 'II' | 'III' | 'IV';
  order: number;
  title: string;
  shortTitle: string;
  arabicTitle: string;
  usulSourceId: string;
  activation: TierActivation;
  activationLabel: string;
  /** Short 1–2 line summary displayed on the intermediate D3 bridge node */
  bridgeTitle: string;
  bridgeSubtitle: string;
  /** Detailed scholarly role explanation shown in the inspector */
  methodologicalRole: string;
  /** Exact quotes / excerpts from primaryTexts or the school's evidence */
  quotes: HierarchyEvidenceQuote[];
  /** Auxiliary fer'î methods detected (mainly for Kıyas / İstinbat tier) */
  auxiliaryMethods: { usulId: string; label: string }[];
  /** Which of the 4 madhhabs actively cite this tier in this mesele */
  citingMadhhabs: MadhhabId[];
}

export interface RulingOutcomeNode {
  id: 'hukum';
  perspective: FlowPerspective;
  title: string;
  subtitle: string;
  rulingSummary: string;
  detailedText: string;
  classicalSource: string;
  activeTierCount: number;
}

export interface DelilHiyerarsisiFlowData {
  meseleCode: string;
  meseleTitle: string;
  perspective: FlowPerspective;
  perspectiveLabel: string;
  tiers: EvidenceTierNode[];
  outcome: RulingOutcomeNode;
  dominantTierId: EvidenceTierId;
  dominantTierLabel: string;
  flowNarrative: string;
}

const ALL_MADHHABS: MadhhabId[] = ['hanefi', 'safii', 'maliki', 'hanbeli'];

const TIER_PATTERNS: Record<EvidenceTierId, RegExp> = {
  kitap:
    /\b(ayet|âyet|kur['’]?[aâ]n|sûre|sure|kitâb|kitap|nass[ıiuü]|bakara|nis[aâ]|m[aâ]ide|en['’]?[aâ]m|tevbe|n[uû]r|ahz[aâ]b|tal[aâ]k|hucur[aâ]t|cum['’]?a|isr[aâ]|hac|müzzemmil|tahr[iî]m|ş[uû]r[aâ]|lokm[aâ]n|kehf|y[uû]suf|fetih)\b/i,
  sunnet:
    /\b(hadis|sünnet|res[uû]lullah|hz\.\s*peygamber|neb[iî]|rivayet|buh[aâ]r[iî]|müslim|tirmiz[iî]|eb[uû]\s*d[aâ]v[uû]d|nes[aâ][iî]|ibn\s*m[aâ]ce|müsned|muvatta|haber-i\s*v[aâ]hid|merf[uû]|nebev[iî]|tatbikat)\b/i,
  icma:
    /\b(icm[aâ]|sah[aâ]be|hulef[aâ]|hz\.\s*(ömer|eb[uû]\s*bekir|osman|ali|âişe|aişe)|ibn\s*(ömer|abbas|mes['’]?ud)|selef|cumhur|ittifak|eser|mevkuf|medine\s*ehli|amel-i\s*ehl-i\s*med[iî]ne|fetva)\b/i,
  kiyas:
    /\b(kıyas|illet|ta['’]?l[iî]l|benzerlik|istihsan|maslahat|mes[aâ]lih|istislah|örf|âdet|sedd-i\s*zer[aâ]i|istish[aâ]b|mak[aâ]sıd|teys[iî]r|zaruret|um[uû]m[üu]['’]?l-belv[aâ]|h[aâ]cet|ihtiyat|ib[aâ]ha)\b/i,
};

const AUXILIARY_DETECTORS: { usulId: string; label: string; pattern: RegExp }[] = [
  {
    usulId: 'istihsan',
    label: 'İstihsan',
    pattern: /\b(istihsan|um[uû]m[üu]['’]?l-belv[aâ]|teys[iî]r|zaruret|h[aâ]cet)\b/i,
  },
  {
    usulId: 'mesalih-i-mursele',
    label: 'Mesâlih-i Mürsele',
    pattern: /\b(maslahat|mes[aâ]lih|istislah|kamu\s*yarar|mak[aâ]sıd|mafsedet)\b/i,
  },
  {
    usulId: 'orf',
    label: 'Örf ve Âdet',
    pattern: /\b(örf|âdet|teamül|piyasa\s*teamül|mu['’]?[aâ]t[aâ]t)\b/i,
  },
  {
    usulId: 'sedd-i-zerai',
    label: 'Sedd-i Zerâi’',
    pattern: /\b(sedd-i\s*zer[aâ]i|suistimal|h[iî]le|ihtiyat|fitne|harama\s*vesile)\b/i,
  },
  {
    usulId: 'istishab',
    label: 'İstishâb',
    pattern: /\b(istish[aâ]b|ber[aâ]et-i\s*asliyye|ib[aâ]ha-i\s*asliyye|yak[iî]n)\b/i,
  },
];

function firstSentence(text: string, maxLen = 155): string {
  const cleaned = text.trim().replace(/\s+/g, ' ');
  if (!cleaned) return '';
  const match = cleaned.match(/^(.+?[.!?])(?:\s|$)/);
  const candidate = match && match[1].length >= 24 ? match[1] : cleaned;
  if (candidate.length <= maxLen) return candidate;
  const cut = candidate.slice(0, maxLen - 1);
  const lastSpace = cut.lastIndexOf(' ');
  return `${cut.slice(0, lastSpace > 60 ? lastSpace : maxLen - 1)}…`;
}

function compactLabel(text: string, maxLen = 42): string {
  const cleaned = text.trim().replace(/\s+/g, ' ');
  if (cleaned.length <= maxLen) return cleaned;
  const cut = cleaned.slice(0, maxLen - 1);
  const lastSpace = cut.lastIndexOf(' ');
  return `${cut.slice(0, lastSpace > 18 ? lastSpace : maxLen - 1)}…`;
}

function detectAuxiliaryMethods(text: string): { usulId: string; label: string }[] {
  const found: { usulId: string; label: string }[] = [];
  for (const det of AUXILIARY_DETECTORS) {
    if (det.pattern.test(text)) {
      found.push({ usulId: det.usulId, label: det.label });
    }
  }
  return found.slice(0, 3);
}

function getCitingMadhhabs(mesele: FiqhMesele, tier: EvidenceTierId): MadhhabId[] {
  const pat = TIER_PATTERNS[tier];
  const hasPrimaryType =
    (tier === 'kitap' && mesele.primaryTexts.some((t) => t.type === 'Ayet')) ||
    (tier === 'sunnet' && mesele.primaryTexts.some((t) => t.type === 'Hadis')) ||
    (tier === 'icma' && mesele.primaryTexts.some((t) => t.type === 'İcmâ / Eser'));

  const citing = ALL_MADHHABS.filter((id) => {
    const op = mesele.opinions[id];
    return pat.test(`${op.evidence} ${op.reasoning}`);
  });

  if (citing.length === 0 && hasPrimaryType) {
    return [...ALL_MADHHABS];
  }
  if (tier === 'kiyas' && citing.length === 0) {
    return ['hanefi', 'safii'];
  }
  return citing;
}

export function buildDelilHiyerarsisi(
  mesele: FiqhMesele,
  perspective: FlowPerspective = 'all',
): DelilHiyerarsisiFlowData {
  const activeSchools: MadhhabId[] =
    perspective === 'all' ? ALL_MADHHABS : [perspective];

  const combinedCorpus = activeSchools
    .map((id) => `${mesele.opinions[id].evidence} ${mesele.opinions[id].reasoning}`)
    .join(' ');

  const ayetTexts = mesele.primaryTexts.filter((t) => t.type === 'Ayet');
  const hadisTexts = mesele.primaryTexts.filter((t) => t.type === 'Hadis');
  const icmaTexts = mesele.primaryTexts.filter((t) => t.type === 'İcmâ / Eser');

  const auxMethods = detectAuxiliaryMethods(combinedCorpus);

  const buildTier = (tierId: EvidenceTierId): EvidenceTierNode => {
    const citingMadhhabs = getCitingMadhhabs(mesele, tierId);
    const matchesCorpus = TIER_PATTERNS[tierId].test(combinedCorpus);

    if (tierId === 'kitap') {
      const hasPrimary = ayetTexts.length > 0;
      const activation: TierActivation =
        hasPrimary && (perspective === 'all' || matchesCorpus)
          ? 'direct'
          : hasPrimary || matchesCorpus
            ? 'supporting'
            : 'silent';

      const quotes: HierarchyEvidenceQuote[] = ayetTexts.map((a) => ({
        label: 'Kur’ân Nassı',
        reference: a.reference,
        text: a.text,
      }));

      if (perspective !== 'all' && matchesCorpus) {
        const op = mesele.opinions[perspective];
        quotes.push({
          label: `${MADHHAB_META[perspective].name} Delil Okuması`,
          reference: op.classicalSource,
          text: op.evidence,
        });
      }

      return {
        id: 'kitap',
        rank: 'I',
        order: 1,
        title: 'Kitâb (Kur’ân-ı Kerîm)',
        shortTitle: 'Kitâb',
        arabicTitle: 'الكتاب',
        usulSourceId: 'kitap',
        activation,
        activationLabel:
          activation === 'direct'
            ? 'Doğrudan Aslî Dayanak'
            : activation === 'supporting'
              ? 'Genel Nassî Çerçeve'
              : 'Doğrudan Âyet Zikredilmedi',
        bridgeTitle: hasPrimary
          ? compactLabel(ayetTexts[0].reference, 36)
          : matchesCorpus
            ? 'Genel Kur’ânî İlke'
            : 'Doğrudan Nass Yok',
        bridgeSubtitle: hasPrimary
          ? compactLabel(ayetTexts[0].text, 54)
          : matchesCorpus
            ? 'Âyet delâleti üzerinden istidlâl'
            : 'Hüküm Sünnet ve içtihatla sabit',
        methodologicalRole:
          activation === 'direct'
            ? `Şer’î deliller hiyerarşisinin ilk mertebesi olan Kitâb, bu meselede ${
                hasPrimary ? ayetTexts.map((a) => a.reference).join(' ve ') : 'ilgili âyet delâleti'
              } üzerinden hükmün bağlayıcı temelini oluşturur.`
            : activation === 'supporting'
              ? 'Bu meselede hükmün tafsîlâtı ağırlıklı olarak Sünnet ve içtihatla şekillenmekle birlikte Kur’ân’ın genel ilkeleri üst çerçeve olarak işletilir.'
              : 'Bu meselede doğrudan lafzî bir âyet zikredilmemekte; hüküm hiyerarşinin sonraki basamakları olan Sünnet, İcmâ ve Kıyas üzerinden kurulmaktadır.',
        quotes,
        auxiliaryMethods: [],
        citingMadhhabs,
      };
    }

    if (tierId === 'sunnet') {
      const hasPrimary = hadisTexts.length > 0;
      const activation: TierActivation =
        (hasPrimary && (perspective === 'all' || matchesCorpus)) ||
        (perspective !== 'all' && matchesCorpus)
          ? 'direct'
          : hasPrimary
            ? 'supporting'
            : 'silent';

      const quotes: HierarchyEvidenceQuote[] = hadisTexts.map((h) => ({
        label: 'Hadîs-i Şerîf',
        reference: h.reference,
        text: h.text,
      }));

      if (perspective !== 'all' && matchesCorpus) {
        const op = mesele.opinions[perspective];
        quotes.push({
          label: `${MADHHAB_META[perspective].name} Sünnet İstidlâli`,
          reference: op.classicalSource,
          text: op.evidence,
        });
      }

      return {
        id: 'sunnet',
        rank: 'II',
        order: 2,
        title: 'Sünnet (Hadîs-i Şerîf)',
        shortTitle: 'Sünnet',
        arabicTitle: 'السنة',
        usulSourceId: 'sunnet',
        activation,
        activationLabel:
          activation === 'direct'
            ? 'Doğrudan Nebevî Delil'
            : activation === 'supporting'
              ? 'Beyân ve Teyit Delili'
              : 'Doğrudan Hadis Zikredilmedi',
        bridgeTitle: hasPrimary
          ? compactLabel(hadisTexts[0].reference, 36)
          : matchesCorpus
            ? 'Nebevî Rivayet & Tatbikat'
            : 'Müstakil Hadis Kaydı Yok',
        bridgeSubtitle: hasPrimary
          ? compactLabel(hadisTexts[0].text, 54)
          : matchesCorpus
            ? compactLabel(firstSentence(combinedCorpus, 60), 54)
            : 'Küllî kaide ve kıyas ağırlıklı',
        methodologicalRole:
          activation === 'direct'
            ? `İkinci aslî kaynak olan Sünnet, ${
                hasPrimary ? hadisTexts.map((h) => h.reference).join(' ve ') : 'ilgili nebevî rivayetler'
              } aracılığıyla hükmün sınırlarını, şartlarını ve uygulama biçimini beyan eder.`
            : activation === 'supporting'
              ? 'Meselede yer alan nebevî rivayetler genel yönelimi desteklemekte, mezhepler rivayetin kapsamı ve tahsis sınırları üzerinde farklılaşmaktadır.'
              : 'Meseleye özgü doğrudan bir hadis nakli yerine Kur’ânî ilkeler, icmâ veya kıyas mekanizması öne çıkmaktadır.',
        quotes,
        auxiliaryMethods: [],
        citingMadhhabs,
      };
    }

    if (tierId === 'icma') {
      const hasPrimary = icmaTexts.length > 0;
      const isConsensus = mesele.consensusStatus === 'İttifakla Sabit';
      const activation: TierActivation =
        isConsensus || (hasPrimary && (perspective === 'all' || matchesCorpus))
          ? 'direct'
          : hasPrimary || matchesCorpus
            ? 'supporting'
            : 'silent';

      const quotes: HierarchyEvidenceQuote[] = icmaTexts.map((ic) => ({
        label: 'İcmâ / Sahâbe Eseri',
        reference: ic.reference,
        text: ic.text,
      }));

      if (perspective !== 'all' && matchesCorpus) {
        const op = mesele.opinions[perspective];
        quotes.push({
          label: `${MADHHAB_META[perspective].name} İcmâ / Eser Kaydı`,
          reference: op.classicalSource,
          text: op.evidence,
        });
      }

      return {
        id: 'icma',
        rank: 'III',
        order: 3,
        title: 'İcmâ ve Sahâbe Tatbikatı',
        shortTitle: 'İcmâ',
        arabicTitle: 'الإجماع',
        usulSourceId: 'icma',
        activation,
        activationLabel:
          activation === 'direct'
            ? isConsensus
              ? 'İttifakla Sabit Hüccet'
              : 'Doğrudan İcmâ / Eser Dayanağı'
            : activation === 'supporting'
              ? 'Sahâbe Kavli / Selef Teamülü'
              : 'İhtilaflı Alan · İcmâ Yok',
        bridgeTitle: hasPrimary
          ? compactLabel(icmaTexts[0].reference, 36)
          : isConsensus
            ? 'Dört Mezhep İttifakı'
            : matchesCorpus
              ? 'Sahâbe Kavli ve Teamül'
              : 'İcmâ Oluşmayan İhtilaf',
        bridgeSubtitle: hasPrimary
          ? compactLabel(icmaTexts[0].text, 54)
          : isConsensus
            ? 'Ana hükümde ümmet ve fakihler mutabık'
            : matchesCorpus
              ? 'Hulefâ-yi Râşidîn ve selef tatbikatı'
              : 'Fakihler arası ictihadî ayrışma',
        methodologicalRole:
          activation === 'direct'
            ? isConsensus
              ? 'Fakihlerin ana hüküm üzerinde ittifak etmesi (icmâ), bu meselede hükmü kat’î bir istikrar zeminine taşır.'
              : 'Sahâbe uygulaması ve erken dönem selef nakilleri, nassın tarihsel tatbikini ve bağlayıcı yorum çerçevesini belirler.'
            : activation === 'supporting'
              ? 'Tam icmâ bulunmamakla birlikte sahâbe fetvaları ve Medine/Kûfe tatbikatı tercih sebebi olarak delil zincirine katılır.'
              : 'Bu meselede kesin bir icmâ sabit olmadığından hüküm kıyâsî istidlâl ve mezhep usûllerine göre çeşitlenir.',
        quotes,
        auxiliaryMethods: [],
        citingMadhhabs,
      };
    }

    // Tier IV: Kıyas & Fer'î İstinbat
    const isDirectKiyas =
      matchesCorpus ||
      auxMethods.length > 0 ||
      (perspective !== 'all' && mesele.opinions[perspective].reasoning.length > 0);
    const activation: TierActivation = isDirectKiyas ? 'direct' : 'supporting';

    const reasoningExcerpt =
      perspective === 'all'
        ? firstSentence(mesele.opinions.hanefi.reasoning, 130)
        : firstSentence(mesele.opinions[perspective].reasoning, 150);

    const kiyasQuotes: HierarchyEvidenceQuote[] =
      perspective === 'all'
        ? ALL_MADHHABS.map((id) => ({
            label: `${MADHHAB_META[id].name} İstidlâl ve Ta’lîli`,
            reference: mesele.opinions[id].classicalSource,
            text: mesele.opinions[id].reasoning,
          }))
        : [
            {
              label: `${MADHHAB_META[perspective].name} Kıyas ve Usûl Gerekçesi`,
              reference: mesele.opinions[perspective].classicalSource,
              text: mesele.opinions[perspective].reasoning,
            },
          ];

    const bridgeTitle =
      auxMethods.length > 0
        ? compactLabel(`Kıyas · ${auxMethods.map((m) => m.label).join(' · ')}`, 38)
        : 'Kıyas ve İllet Tahlili';

    return {
      id: 'kiyas',
      rank: 'IV',
      order: 4,
      title: 'Kıyas ve İçtihadî İstidlâl',
      shortTitle: 'Kıyas',
      arabicTitle: 'القياس',
      usulSourceId: 'kiyas',
      activation,
      activationLabel:
        auxMethods.length > 0
          ? `Kıyas + ${auxMethods[0].label}`
          : 'İllet ve Ta’lîl İstidlâli',
      bridgeTitle,
      bridgeSubtitle: compactLabel(reasoningExcerpt, 54),
      methodologicalRole:
        perspective === 'all'
          ? `Dördüncü aslî delil olan Kıyas ve fer’î istinbat yöntemleri${
              auxMethods.length > 0
                ? ` (${auxMethods.map((m) => m.label).join(', ')})`
                : ''
            }, nassların illetini tespit ederek dört mezhebin meseleye özgü hükmünü netleştirir.`
          : `${MADHHAB_META[perspective].name} mezhebi, nassların illetini ve usûl kaidelerini${
              auxMethods.length > 0
                ? ` özellikle ${auxMethods.map((m) => m.label).join(' ve ')} ilkeleriyle`
                : ''
            } birleştirerek bu meseledeki kesin fıkhî hükmü istinbat eder.`,
      quotes: kiyasQuotes,
      auxiliaryMethods: auxMethods,
      citingMadhhabs,
    };
  };

  const tiers: EvidenceTierNode[] = [
    buildTier('kitap'),
    buildTier('sunnet'),
    buildTier('icma'),
    buildTier('kiyas'),
  ];

  // Determine the highest-ranked active (direct) tier in classical priority order
  const dominantTier =
    tiers.find((t) => t.activation === 'direct') ??
    tiers.find((t) => t.activation === 'supporting') ??
    tiers[3];

  const activeTierCount = tiers.filter((t) => t.activation !== 'silent').length;

  const outcome: RulingOutcomeNode =
    perspective === 'all'
      ? {
          id: 'hukum',
          perspective: 'all',
          title: 'Fıkhî Hüküm Sentezi',
          subtitle: `${mesele.consensusStatus} · 4 Mezhep`,
          rulingSummary: firstSentence(mesele.summary, 130),
          detailedText: mesele.summary,
          classicalSource: `${mesele.opinions.hanefi.classicalSource} · ${mesele.opinions.safii.classicalSource}`,
          activeTierCount,
        }
      : {
          id: 'hukum',
          perspective,
          title: `${MADHHAB_META[perspective].name} Hükmü`,
          subtitle: MADHHAB_META[perspective].founder,
          rulingSummary: mesele.opinions[perspective].rulingSummary,
          detailedText: mesele.opinions[perspective].detailedRuling,
          classicalSource: mesele.opinions[perspective].classicalSource,
          activeTierCount,
        };

  const directNames = tiers
    .filter((t) => t.activation === 'direct')
    .map((t) => t.shortTitle);

  const perspectiveLabel =
    perspective === 'all'
      ? 'Dört Mezhep Ortak Akışı'
      : `${MADHHAB_META[perspective].name} Mezhebi Akışı`;

  const flowNarrative =
    directNames.length > 0
      ? `${perspectiveLabel} içinde hüküm doğrudan ${directNames.join(', ')} basamaklarına dayanmakta; hiyerarşinin belirleyici ana kaynağı ${dominantTier.title} olarak öne çıkmaktadır.`
      : `${perspectiveLabel} içinde deliller kıyas ve destekleyici istidlâl kanalları üzerinden hükme bağlanmaktadır.`;

  return {
    meseleCode: mesele.code,
    meseleTitle: mesele.title,
    perspective,
    perspectiveLabel,
    tiers,
    outcome,
    dominantTierId: dominantTier.id,
    dominantTierLabel: dominantTier.title,
    flowNarrative,
  };
}
