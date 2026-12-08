import type { FiqhDomain, FiqhMesele, MadhhabId, MadhhabOpinion } from '../types/fiqh';

export type OpinionTuple = [
  rulingSummary: string,
  detailedRuling: string,
  evidence: string,
  reasoning: string,
  classicalSource: string,
];

export type PrimaryTextTuple = [
  type: 'Ayet' | 'Hadis' | 'İcmâ / Eser',
  reference: string,
  text: string,
];

export interface CompactMeseleInput {
  id: string;
  code: string;
  title: string;
  arabicTitle: string;
  domain: FiqhDomain;
  consensusStatus?: FiqhMesele['consensusStatus'];
  readMinutes?: number;
  summary: string;
  introProse: string;
  quote: [text: string, attribution: string];
  texts: PrimaryTextTuple[];
  hanefi: OpinionTuple;
  safii: OpinionTuple;
  maliki: OpinionTuple;
  hanbeli: OpinionTuple;
  contemporaryNote: string;
  kaideIds: string[];
}

function makeOpinion(madhhab: MadhhabId, tuple: OpinionTuple): MadhhabOpinion {
  const [rulingSummary, detailedRuling, evidence, reasoning, classicalSource] = tuple;
  return {
    madhhab,
    rulingSummary,
    detailedRuling,
    evidence,
    reasoning,
    classicalSource,
  };
}

export function buildMesele(input: CompactMeseleInput): FiqhMesele {
  return {
    id: input.id,
    code: input.code,
    title: input.title,
    arabicTitle: input.arabicTitle,
    domain: input.domain,
    consensusStatus: input.consensusStatus ?? 'İhtilaflı Mesele',
    readMinutes: input.readMinutes ?? 6,
    summary: input.summary,
    introProse: input.introProse,
    pullQuote: {
      text: input.quote[0],
      attribution: input.quote[1],
    },
    primaryTexts: input.texts.map(([type, reference, text]) => ({
      type,
      reference,
      text,
    })),
    opinions: {
      hanefi: makeOpinion('hanefi', input.hanefi),
      safii: makeOpinion('safii', input.safii),
      maliki: makeOpinion('maliki', input.maliki),
      hanbeli: makeOpinion('hanbeli', input.hanbeli),
    },
    contemporaryNote: input.contemporaryNote,
    relatedKaideIds: input.kaideIds,
  };
}
