import type { FiqhDomain, SahabeOpinion, SahabeReceptionType } from '../../types/fiqh';

export type SahabeOpinionSeed = [
  index: number,
  domain: FiqhDomain,
  title: string,
  arabicTitle: string,
  reception: SahabeReceptionType,
  ruling: string,
  evidenceAndMethod: string,
  madhhabReflection: string,
  classicalSource: string,
  linkedMeseleId?: string,
  linkedKaideId?: string,
];

export function buildSahabeOpinionList(
  prefix: string,
  startCodeNumber: number,
  seeds: SahabeOpinionSeed[],
): SahabeOpinion[] {
  return seeds.map((seed, offset) => {
    const [
      index,
      domain,
      title,
      arabicTitle,
      reception,
      ruling,
      evidenceAndMethod,
      madhhabReflection,
      classicalSource,
      linkedMeseleId,
      linkedKaideId,
    ] = seed;
    const codeNum = startCodeNumber + offset;
    const code = `SHB-${codeNum < 100 ? String(codeNum).padStart(2, '0') : String(codeNum)}`;
    return {
      id: `shb-${prefix}-${index}`,
      code,
      domain,
      title,
      arabicTitle,
      reception,
      ruling,
      evidenceAndMethod,
      madhhabReflection,
      classicalSource,
      ...(linkedMeseleId ? { linkedMeseleId } : {}),
      ...(linkedKaideId ? { linkedKaideId } : {}),
    };
  });
}
