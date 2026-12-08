import type {
  FiqhDomain,
  IntraMadhhabDispute,
  IntraMadhhabPosition,
  MadhhabId,
} from '../types/fiqh';

export type CompactPositionTuple = [
  scholars: string,
  label: string,
  ruling: string,
  evidence: string,
  source: string,
];

export interface CompactIntraDisputeInput {
  id: string;
  code: string;
  madhhab: MadhhabId;
  domain: FiqhDomain;
  title: string;
  arabicTitle: string;
  axis: string;
  summary: string;
  p1: CompactPositionTuple;
  p2: CompactPositionTuple;
  muftaBih: string;
  tercihReason: string;
}

function toPosition(t: CompactPositionTuple): IntraMadhhabPosition {
  return {
    scholars: t[0],
    label: t[1],
    ruling: t[2],
    evidence: t[3],
    source: t[4],
  };
}

export function buildIntraDispute(input: CompactIntraDisputeInput): IntraMadhhabDispute {
  return {
    id: input.id,
    code: input.code,
    madhhab: input.madhhab,
    domain: input.domain,
    title: input.title,
    arabicTitle: input.arabicTitle,
    axis: input.axis,
    summary: input.summary,
    positions: [toPosition(input.p1), toPosition(input.p2)],
    muftaBih: input.muftaBih,
    tercihReason: input.tercihReason,
  };
}
