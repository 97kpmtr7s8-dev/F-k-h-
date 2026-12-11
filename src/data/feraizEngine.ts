export type DeceasedGender = 'male' | 'female';
export type FeraizMadhhabRule = 'hanefi' | 'cumhur';

export interface FeraizHeirCounts {
  hasSpouse: boolean;
  wifeCount: number; // 1–4 when deceasedGender === 'male'
  sons: number;
  daughters: number;
  sonSons: number;
  sonDaughters: number;
  father: boolean;
  mother: boolean;
  grandfather: boolean;
  grandmother: boolean;
  fullBrothers: number;
  fullSisters: number;
  paternalBrothers: number;
  paternalSisters: number;
  maternalBrothers: number;
  maternalSisters: number;
}

export interface FeraizInput {
  deceasedGender: DeceasedGender;
  madhhabRule: FeraizMadhhabRule;
  estateAmount: number;
  funeralCost: number;
  debts: number;
  bequest: number;
  heirs: FeraizHeirCounts;
}

export interface Frac {
  n: number;
  d: number;
}

export type ShareBasis =
  | 'Ashâbü’l-Ferâiz (Farz)'
  | 'Asabe bi’n-Nefs'
  | 'Asabe bi’l-Gayr'
  | 'Asabe mea’l-Gayr'
  | 'Farz + Asabe'
  | 'Ömeriyyeteyn (Sülüs-i Bâkî)'
  | 'Mukâseme (Cumhur Dede Usûlü)'
  | 'Müştereke (Hımâriyye Teşrîki)'
  | 'Ekderiyye (Cumhur İstisnası)'
  | 'Farz + Redd';

export interface HeirShareRow {
  id: string;
  label: string;
  arabicLabel: string;
  count: number;
  basis: ShareBasis;
  originalFraction: Frac;
  finalFraction: Frac;
  perPersonFraction: Frac;
  percentage: number;
  amount: number;
  perPersonAmount: number;
  evidence: string;
  note?: string;
}

export interface BlockedHeirRow {
  id: string;
  label: string;
  count: number;
  blockedBy: string;
  reason: string;
}

export interface FeraizResult {
  grossEstate: number;
  afterDebts: number;
  maxAllowedBequest: number;
  effectiveBequest: number;
  bequestExceedsOneThird: boolean;
  netEstate: number;
  aslMesela: number;
  finalDenominator: number;
  isAvl: boolean;
  isRedd: boolean;
  isOmeriyyeteyn: boolean;
  isCumhurGrandfatherMode: boolean;
  isMusterake: boolean;
  isEkderiyye: boolean;
  hasMadhhabDifference: boolean;
  madhhabDifferenceHint: string | null;
  specialCaseBanner: string | null;
  shares: HeirShareRow[];
  blockedHeirs: BlockedHeirRow[];
  unallocatedFraction: Frac;
  unallocatedNote: string | null;
  totalDistributedFraction: Frac;
}

export interface FeraizPreset {
  id: string;
  title: string;
  subtitle: string;
  input: FeraizInput;
}

// ---------------------------------------------------------------------------
// Exact Rational Arithmetic Helpers
// ---------------------------------------------------------------------------

function gcd(a: number, b: number): number {
  let x = Math.abs(Math.round(a));
  let y = Math.abs(Math.round(b));
  while (y !== 0) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
}

function lcm(a: number, b: number): number {
  if (a === 0 || b === 0) return 0;
  return Math.abs(Math.round(a) * Math.round(b)) / gcd(a, b);
}

export function frac(n: number, d = 1): Frac {
  if (n === 0) return { n: 0, d: 1 };
  const sign = d < 0 ? -1 : 1;
  const g = gcd(n, d);
  return { n: (sign * Math.round(n)) / g, d: Math.abs(Math.round(d)) / g };
}

function fAdd(a: Frac, b: Frac): Frac {
  return frac(a.n * b.d + b.n * a.d, a.d * b.d);
}

function fSub(a: Frac, b: Frac): Frac {
  return frac(a.n * b.d - b.n * a.d, a.d * b.d);
}

function fMul(a: Frac, b: Frac): Frac {
  return frac(a.n * b.n, a.d * b.d);
}

function fDiv(a: Frac, b: Frac): Frac {
  return frac(a.n * b.d, a.d * b.n);
}

function fCmp(a: Frac, b: Frac): number {
  return a.n * b.d - b.n * a.d;
}

function fMin(a: Frac, b: Frac): Frac {
  return fCmp(a, b) <= 0 ? a : b;
}

export function formatFrac(f: Frac): string {
  if (f.n === 0) return '0';
  if (f.d === 1) return `${f.n}`;
  return `${f.n}/${f.d}`;
}

const ZERO = frac(0, 1);
const ONE = frac(1, 1);

interface WorkingRow {
  id: string;
  label: string;
  arabicLabel: string;
  count: number;
  isSpouse: boolean;
  basis: ShareBasis;
  originalFraction: Frac;
  finalFraction: Frac;
  evidence: string;
  note?: string;
}

export function calculateFeraiz(input: FeraizInput): FeraizResult {
  const grossEstate = Math.max(0, Number.isFinite(input.estateAmount) ? input.estateAmount : 0);
  const funeralCost = Math.max(0, Number.isFinite(input.funeralCost) ? input.funeralCost : 0);
  const debts = Math.max(0, Number.isFinite(input.debts) ? input.debts : 0);
  const requestedBequest = Math.max(0, Number.isFinite(input.bequest) ? input.bequest : 0);

  const afterDebts = Math.max(0, grossEstate - funeralCost - debts);
  const maxAllowedBequest = afterDebts / 3;
  const bequestExceedsOneThird = requestedBequest > maxAllowedBequest + 0.01;
  const effectiveBequest = Math.min(requestedBequest, maxAllowedBequest);
  const netEstate = Math.max(0, afterDebts - effectiveBequest);

  const h = input.heirs;
  const wifeCount = input.deceasedGender === 'male' ? Math.max(1, Math.min(4, h.wifeCount || 1)) : 1;

  const hasSons = h.sons > 0;
  const hasDaughters = h.daughters > 0;
  const hasSonSons = !hasSons && h.sonSons > 0;
  const hasSonDaughtersActive =
    !hasSons && h.sonDaughters > 0 && (h.daughters < 2 || h.sonSons > 0);

  const hasMaleDescendant = hasSons || hasSonSons;
  const hasFemaleDescendant = hasDaughters || hasSonDaughtersActive;
  const hasAnyDescendant = hasMaleDescendant || hasFemaleDescendant;

  const totalMaternal = h.maternalBrothers + h.maternalSisters;
  const totalSiblingsCount =
    h.fullBrothers +
    h.fullSisters +
    h.paternalBrothers +
    h.paternalSisters +
    totalMaternal;

  const blockedHeirs: BlockedHeirRow[] = [];

  // 1. Track Blocked Heirs (Hacb-ı Hırmân)
  if (h.sonSons > 0 && hasSons) {
    blockedHeirs.push({
      id: 'sonSons',
      label: 'Oğlun Oğlu (Torun)',
      count: h.sonSons,
      blockedBy: 'Oğul',
      reason: 'En yakın derece uzak dereceyi hacbeder (oğul varken oğlun oğlu miras alamaz).',
    });
  }
  if (h.sonDaughters > 0 && hasSons) {
    blockedHeirs.push({
      id: 'sonDaughters',
      label: 'Oğlun Kızı (Torun)',
      count: h.sonDaughters,
      blockedBy: 'Oğul',
      reason: 'Murisin öz oğlu mevcut olduğundan torunlar hacb-ı hırmân ile düşer.',
    });
  } else if (h.sonDaughters > 0 && !hasSons && h.daughters >= 2 && h.sonSons === 0) {
    blockedHeirs.push({
      id: 'sonDaughters',
      label: 'Oğlun Kızı (Torun)',
      count: h.sonDaughters,
      blockedBy: 'İki veya daha fazla öz kız',
      reason:
        'Öz kızlar 2/3 payı doldurduğu ve yanında asabe yapacak erkek torun bulunmadığı için düşer.',
    });
  }

  const grandfatherActive = h.grandfather && !h.father;
  if (h.grandfather && h.father) {
    blockedHeirs.push({
      id: 'grandfather',
      label: 'Dede (Babanın Babası)',
      count: 1,
      blockedBy: 'Baba',
      reason: 'Baba hayattayken dede hacb-ı hırmân ile düşer.',
    });
  }

  const grandmotherActive = h.grandmother && !h.mother;
  if (h.grandmother && h.mother) {
    blockedHeirs.push({
      id: 'grandmother',
      label: 'Nine (Anneanne / Babaanne)',
      count: 1,
      blockedBy: 'Anne',
      reason: 'Anne hayattayken her iki taraftan sahih nineler hacbedilir.',
    });
  }

  // Maternal siblings blocked by ANY descendant (son, daughter, son's child) OR father OR grandfather
  const maternalActive = totalMaternal > 0 && !hasAnyDescendant && !h.father && !grandfatherActive;
  if (totalMaternal > 0 && !maternalActive) {
    const blocker = hasAnyDescendant
      ? 'Fürû (Çocuk / Torun)'
      : h.father
        ? 'Baba'
        : 'Dede';
    if (h.maternalBrothers > 0) {
      blockedHeirs.push({
        id: 'maternalBrothers',
        label: 'Anne Bir Erkek Kardeş',
        count: h.maternalBrothers,
        blockedBy: blocker,
        reason:
          'Anne bir erkek kardeşler (kelâle), fürû (kız çocuk dâhil) veya erkek usûl (baba/dede) varsa ittifakla düşer.',
      });
    }
    if (h.maternalSisters > 0) {
      blockedHeirs.push({
        id: 'maternalSisters',
        label: 'Anne Bir Kız Kardeş',
        count: h.maternalSisters,
        blockedBy: blocker,
        reason:
          'Anne bir kız kardeşler (kelâle), fürû (kız çocuk dâhil) veya erkek usûl (baba/dede) varsa ittifakla düşer.',
      });
    }
  }

  const hasAnyFullOrPaternalSibling =
    h.fullBrothers > 0 ||
    h.fullSisters > 0 ||
    h.paternalBrothers > 0 ||
    h.paternalSisters > 0;

  // Detect Hanefî vs. Cumhur classic sibling disputes
  let hasMadhhabDifference = false;
  let madhhabDifferenceHint: string | null = null;

  // Classic Dispute 1: Grandfather + Full/Paternal Siblings (incl. Ekderiyye)
  const isGrandfatherSiblingsScenario =
    grandfatherActive && !hasMaleDescendant && hasAnyFullOrPaternalSibling;

  // Classic Dispute 2: el-Ekderiyye (Husband + Mother + Grandfather + 1 Full or Paternal Sister)
  const isEkderiyyeCandidate =
    input.deceasedGender === 'female' &&
    h.hasSpouse &&
    h.mother &&
    grandfatherActive &&
    !hasAnyDescendant &&
    totalMaternal === 0 &&
    ((h.fullSisters === 1 &&
      h.fullBrothers === 0 &&
      h.paternalBrothers === 0 &&
      h.paternalSisters === 0) ||
      (h.paternalSisters === 1 &&
        h.paternalBrothers === 0 &&
        h.fullBrothers === 0 &&
        h.fullSisters === 0));

  // Classic Dispute 3: el-Müştereke / el-Hımâriyye (Husband + Mother/Grandmother + 2+ Maternal + Full Brothers)
  const isMusterakeCandidate =
    input.deceasedGender === 'female' &&
    h.hasSpouse &&
    (h.mother || grandmotherActive) &&
    !hasAnyDescendant &&
    !h.father &&
    !grandfatherActive &&
    maternalActive &&
    totalMaternal >= 2 &&
    h.fullBrothers > 0;

  if (isEkderiyyeCandidate) {
    hasMadhhabDifference = true;
    madhhabDifferenceHint =
      input.madhhabRule === 'hanefi'
        ? 'Ekderiyye senaryosu: Hanefî usûlünde dede kız kardeşi hacbeder. Cumhur (Şâfiî/Mâlikî/Hanbelî) usûlüne geçerek 27 paydalı Ekderiyye paylaşımını görebilirsiniz.'
        : 'Ekderiyye senaryosu: Cumhur usûlünde kız kardeş 4/27 alır. Hanefî usûlüne geçerek dedenin kız kardeşi hacbettiği paylaşımı kıyaslayabilirsiniz.';
  } else if (isGrandfatherSiblingsScenario) {
    hasMadhhabDifference = true;
    madhhabDifferenceHint =
      input.madhhabRule === 'hanefi'
        ? 'Dede ve kardeşler meselesi: Hanefî usûlünde (Ebû Hanîfe) dede kardeşleri hacbeder. Cumhur usûlüne geçerek Zeyd b. Sâbit mukâseme hesabını kıyaslayabilirsiniz.'
        : 'Dede ve kardeşler meselesi: Cumhur usûlünde dede kardeşlerle mukâsemeye girer. Hanefî usûlüne geçerek hacb sonucunu kıyaslayabilirsiniz.';
  } else if (isMusterakeCandidate) {
    hasMadhhabDifference = true;
    madhhabDifferenceHint =
      input.madhhabRule === 'hanefi'
        ? 'Müştereke (Hımâriyye) meselesi: Hanefî ve Hanbelî’de öz kardeşler istiğrâk sebebiyle 0 alır. Cumhur (Şâfiî/Mâlikî) usûlüne geçerek 1/3 ortaklığını (teşrîk) görebilirsiniz.'
        : 'Müştereke (Hımâriyye) meselesi: Şâfiî ve Mâlikî usûlünde öz kardeşler anne bir kardeşlerle 1/3’e eşit ortak olur. Hanefî usûlüne geçerek farkı kıyaslayabilirsiniz.';
  }

  // Full siblings blocked by male descendant, father, or (in Hanefî) grandfather
  const fullSiblingsBlockedByHanefiGrandfather =
    input.madhhabRule === 'hanefi' && grandfatherActive && !hasMaleDescendant && !h.father;
  const fullSiblingsActive =
    (h.fullBrothers > 0 || h.fullSisters > 0) &&
    !hasMaleDescendant &&
    !h.father &&
    !fullSiblingsBlockedByHanefiGrandfather;

  if ((h.fullBrothers > 0 || h.fullSisters > 0) && !fullSiblingsActive) {
    const blocker = hasSons
      ? 'Oğul'
      : hasSonSons
        ? 'Oğlun Oğlu'
        : h.father
          ? 'Baba'
          : 'Dede (Ebû Hanîfe kavli)';
    const reason = fullSiblingsBlockedByHanefiGrandfather
      ? 'Hanefî mezhebinde (Ebû Hanîfe) dede baba hükmünde olup öz kardeşleri hacbeder. Cumhur usûlüne geçerek mukâseme farkını görebilirsiniz.'
      : `${blocker} mevcut olduğundan öz kardeşler hacb-ı hırmân ile düşer.`;

    if (h.fullBrothers > 0) {
      blockedHeirs.push({
        id: 'fullBrothers',
        label: 'Öz Erkek Kardeş',
        count: h.fullBrothers,
        blockedBy: blocker,
        reason,
      });
    }
    if (h.fullSisters > 0) {
      blockedHeirs.push({
        id: 'fullSisters',
        label: 'Öz Kız Kardeş',
        count: h.fullSisters,
        blockedBy: blocker,
        reason,
      });
    }
  }

  const fullSistersAsabeMealGayr =
    fullSiblingsActive && h.fullBrothers === 0 && h.fullSisters > 0 && hasFemaleDescendant;

  const triggerCumhurGrandfather =
    input.madhhabRule === 'cumhur' &&
    grandfatherActive &&
    !hasMaleDescendant &&
    hasAnyFullOrPaternalSibling;

  // Note: In Cumhur Grandfather mode, paternal siblings enter el-Muâdde calculation first
  // and their blocking is resolved after the grandfather's share is computed.
  const paternalBlockedStandard =
    hasMaleDescendant ||
    h.father ||
    (input.madhhabRule === 'hanefi' && grandfatherActive) ||
    (!triggerCumhurGrandfather && fullSiblingsActive && h.fullBrothers > 0) ||
    (!triggerCumhurGrandfather && fullSistersAsabeMealGayr);

  const paternalBrothersActive = h.paternalBrothers > 0 && !paternalBlockedStandard;
  const paternalSistersBlockedByTwoFullSisters =
    !triggerCumhurGrandfather &&
    !paternalBlockedStandard &&
    h.paternalSisters > 0 &&
    h.paternalBrothers === 0 &&
    fullSiblingsActive &&
    h.fullSisters >= 2;
  const paternalSistersActive =
    h.paternalSisters > 0 && !paternalBlockedStandard && !paternalSistersBlockedByTwoFullSisters;

  const isAhulMubarek =
    !triggerCumhurGrandfather &&
    fullSiblingsActive &&
    h.fullBrothers === 0 &&
    h.fullSisters >= 2 &&
    !hasFemaleDescendant &&
    paternalBrothersActive &&
    paternalSistersActive;

  if ((h.paternalBrothers > 0 || h.paternalSisters > 0) && paternalBlockedStandard) {
    const blocker = hasSons
      ? 'Oğul'
      : hasSonSons
        ? 'Oğlun Oğlu'
        : h.father
          ? 'Baba'
          : input.madhhabRule === 'hanefi' && grandfatherActive
            ? 'Dede (Hanefî usûlü)'
            : h.fullBrothers > 0
              ? 'Öz Erkek Kardeş'
              : 'Öz Kız Kardeş (Asabe mea’l-gayr)';
    if (h.paternalBrothers > 0) {
      blockedHeirs.push({
        id: 'paternalBrothers',
        label: 'Baba Bir Erkek Kardeş',
        count: h.paternalBrothers,
        blockedBy: blocker,
        reason: `${blocker} mevcut olduğundan baba bir erkek kardeşler hacbedilir.`,
      });
    }
    if (h.paternalSisters > 0) {
      blockedHeirs.push({
        id: 'paternalSisters',
        label: 'Baba Bir Kız Kardeş',
        count: h.paternalSisters,
        blockedBy: blocker,
        reason: `${blocker} mevcut olduğundan baba bir kız kardeşler hacbedilir.`,
      });
    }
  } else if (paternalSistersBlockedByTwoFullSisters) {
    blockedHeirs.push({
      id: 'paternalSisters',
      label: 'Baba Bir Kız Kardeş',
      count: h.paternalSisters,
      blockedBy: 'İki veya daha fazla öz kız kardeş',
      reason:
        'Öz kız kardeşler 2/3 payı tamamladığı ve yanında asabe yapacak baba bir erkek kardeş bulunmadığı için düşer.',
    });
  }

  const workingRows: WorkingRow[] = [];
  let isOmeriyyeteyn = false;
  let isCumhurGrandfatherMode = false;
  let isMusterake = false;
  let isEkderiyye = false;
  let specialCaseBanner: string | null = null;
  let forcedAslMesela: number | null = null;
  let forcedFinalDenominator: number | null = null;
  let forcedIsAvl = false;

  // Check Ömeriyyeteyn: Only Spouse + Mother + Father (no descendants, no siblings)
  const omeriyyeteynCandidate =
    h.hasSpouse &&
    h.mother &&
    h.father &&
    !hasAnyDescendant &&
    totalSiblingsCount === 0;

  if (omeriyyeteynCandidate) {
    isOmeriyyeteyn = true;
    specialCaseBanner =
      'Ömeriyyeteyn (Garrâveyn) Meselesi: Eşin payı ayrıldıktan sonra kalan terekenin 1/3’ü anneye, 2/3’ü babaya verilerek anne-baba arasındaki 1:2 Kur’ânî dengesi korunmuştur.';

    const spouseShare = input.deceasedGender === 'female' ? frac(1, 2) : frac(1, 4);
    const remainderAfterSpouse = fSub(ONE, spouseShare);
    const motherShare = fMul(remainderAfterSpouse, frac(1, 3));
    const fatherShare = fSub(remainderAfterSpouse, motherShare);

    workingRows.push({
      id: 'spouse',
      label:
        input.deceasedGender === 'female'
          ? 'Koca (Zevc)'
          : wifeCount > 1
            ? `Eşler (${wifeCount} Zevce)`
            : 'Eş (Zevce)',
      arabicLabel: input.deceasedGender === 'female' ? 'الزوج' : 'الزوجة',
      count: wifeCount,
      isSpouse: true,
      basis: 'Ashâbü’l-Ferâiz (Farz)',
      originalFraction: spouseShare,
      finalFraction: spouseShare,
      evidence: 'Nisâ 4/12 (Çocuk bulunmadığından tam eş payı)',
    });
    workingRows.push({
      id: 'mother',
      label: 'Anne (Ümm)',
      arabicLabel: 'الأم',
      count: 1,
      isSpouse: false,
      basis: 'Ömeriyyeteyn (Sülüs-i Bâkî)',
      originalFraction: motherShare,
      finalFraction: motherShare,
      evidence: 'Nisâ 4/11 ve Hz. Ömer’in dört mezhepçe benimsenen içtihadı (kalanın 1/3’ü)',
    });
    workingRows.push({
      id: 'father',
      label: 'Baba (Eb)',
      arabicLabel: 'الأب',
      count: 1,
      isSpouse: false,
      basis: 'Asabe bi’n-Nefs',
      originalFraction: fatherShare,
      finalFraction: fatherShare,
      evidence: 'Nisâ 4/11 (Eş ve anneden arta kalan 2/3)',
    });
  } else if (isEkderiyyeCandidate && input.madhhabRule === 'cumhur') {
    // =========================================================================
    // SPECIAL CASE: EL-EKDERİYYE (Cumhur: Şâfiî, Mâlikî, Hanbelî · Zeyd b. Sâbit)
    // =========================================================================
    isEkderiyye = true;
    isCumhurGrandfatherMode = true;
    forcedAslMesela = 6;
    forcedFinalDenominator = 27;
    forcedIsAvl = true;

    const isFullSister = h.fullSisters === 1;
    specialCaseBanner =
      'el-Ekderiyye Meselesi (Cumhur İstisnası): Koca (1/2), Anne (1/3), Dede (1/6) ve Tek Kız Kardeş (1/2) için önce Avl (6 → 9) yapılır; ardından Dede (1/9) ile Kız Kardeşin (3/9) toplam 4/9 hissesi birleştirilip 2:1 oranıyla taksim edilerek payda 27’ye çıkarılır (Koca 9/27, Anne 6/27, Dede 8/27, Kız Kardeş 4/27).';

    workingRows.push({
      id: 'spouse',
      label: 'Koca (Zevc)',
      arabicLabel: 'الزوج',
      count: 1,
      isSpouse: true,
      basis: 'Ekderiyye (Cumhur İstisnası)',
      originalFraction: frac(1, 2),
      finalFraction: frac(9, 27),
      evidence: 'Nisâ 4/12 (Avl sonrası 3/9 = 9/27)',
      note: 'Asl-ı mes’ele 6’dan 9’a avledildikten sonra 27 paydada 9 hisse alır.',
    });
    workingRows.push({
      id: 'mother',
      label: 'Anne (Ümm)',
      arabicLabel: 'الأم',
      count: 1,
      isSpouse: false,
      basis: 'Ekderiyye (Cumhur İstisnası)',
      originalFraction: frac(1, 3),
      finalFraction: frac(6, 27),
      evidence: 'Nisâ 4/11 (Tek kardeş olduğundan 1/3; Avl sonrası 2/9 = 6/27)',
      note: 'Avl ve tashîh sonrasında 27 paydada 6 hisse alır.',
    });
    workingRows.push({
      id: 'grandfather',
      label: 'Dede (Babanın Babası)',
      arabicLabel: 'الجد',
      count: 1,
      isSpouse: false,
      basis: 'Ekderiyye (Cumhur İstisnası)',
      originalFraction: frac(1, 6),
      finalFraction: frac(8, 27),
      evidence: 'Hz. Zeyd b. Sâbit metodu (Dede 1/9 + Kız Kardeş 3/9 = 4/9 → 2:1 paylaşımıyla 8/27)',
      note: 'Kız kardeşin farzı ile dedenin hissesi toplanıp 2:1 bölüştürülür.',
    });
    workingRows.push({
      id: isFullSister ? 'fullSisters' : 'paternalSisters',
      label: isFullSister ? 'Öz Kız Kardeş' : 'Baba Bir Kız Kardeş',
      arabicLabel: isFullSister ? 'الأخت الشقيقة' : 'الأخت لأب',
      count: 1,
      isSpouse: false,
      basis: 'Ekderiyye (Cumhur İstisnası)',
      originalFraction: frac(1, 2),
      finalFraction: frac(4, 27),
      evidence: 'Nisâ 4/176 ve Ekderiyye istisnası (Dede ile 4/9’u 1:2 paylaşarak 4/27)',
      note: 'Dede yanında kız kardeşin farz sahibi kılınıp avle sebep olduğu tek istisnaî meseledir.',
    });
  } else if (isMusterakeCandidate && input.madhhabRule === 'cumhur') {
    // =========================================================================
    // SPECIAL CASE: EL-MÜŞTEREKE / EL-HIMÂRİYYE (Şâfiî & Mâlikî)
    // =========================================================================
    isMusterake = true;
    const totalSharedCount = totalMaternal + h.fullBrothers + h.fullSisters;
    specialCaseBanner =
      `el-Müştereke (el-Hımâriyye / el-Haceriyye) Meselesi — Şâfiî ve Mâlikî Usûlü: Koca (1/2) ve ${h.mother ? 'Anne' : 'Nine'} (1/6) hisselerinden sonra kalan 1/3 paya anne bir kardeşler ile öz kardeşler (${totalSharedCount} kişi) aynı anneyi paylaştıkları gerekçesiyle erkek–kadın eşit (1:1) ortak edilmiştir.`;

    workingRows.push({
      id: 'spouse',
      label: 'Koca (Zevc)',
      arabicLabel: 'الزوج',
      count: 1,
      isSpouse: true,
      basis: 'Ashâbü’l-Ferâiz (Farz)',
      originalFraction: frac(1, 2),
      finalFraction: frac(1, 2),
      evidence: 'Nisâ 4/12 (Çocuk bulunmadığından 1/2)',
    });
    if (h.mother) {
      workingRows.push({
        id: 'mother',
        label: 'Anne (Ümm)',
        arabicLabel: 'الأم',
        count: 1,
        isSpouse: false,
        basis: 'Ashâbü’l-Ferâiz (Farz)',
        originalFraction: frac(1, 6),
        finalFraction: frac(1, 6),
        evidence: 'Nisâ 4/11 (2+ kardeş bulunduğu için 1/6)',
      });
    } else if (grandmotherActive) {
      workingRows.push({
        id: 'grandmother',
        label: 'Nine (Sahih Nine)',
        arabicLabel: 'الجدة',
        count: 1,
        isSpouse: false,
        basis: 'Ashâbü’l-Ferâiz (Farz)',
        originalFraction: frac(1, 6),
        finalFraction: frac(1, 6),
        evidence: 'Sünnet ve icmâ (Anne olmadığında 1/6)',
      });
    }

    const oneThird = frac(1, 3);
    if (h.maternalBrothers > 0) {
      const share = fMul(oneThird, frac(h.maternalBrothers, totalSharedCount));
      workingRows.push({
        id: 'maternalBrothers',
        label:
          h.maternalBrothers === 1
            ? 'Anne Bir Erkek Kardeş'
            : `Anne Bir Erkek Kardeşler (${h.maternalBrothers})`,
        arabicLabel: 'الأخ لأم',
        count: h.maternalBrothers,
        isSpouse: false,
        basis: 'Müştereke (Hımâriyye Teşrîki)',
        originalFraction: share,
        finalFraction: share,
        evidence: 'Nisâ 4/12 ve Müştereke teşrîki (1/3 hissesinde öz kardeşlerle 1:1 eşit ortak)',
      });
    }
    if (h.maternalSisters > 0) {
      const share = fMul(oneThird, frac(h.maternalSisters, totalSharedCount));
      workingRows.push({
        id: 'maternalSisters',
        label:
          h.maternalSisters === 1
            ? 'Anne Bir Kız Kardeş'
            : `Anne Bir Kız Kardeşler (${h.maternalSisters})`,
        arabicLabel: 'الأخت لأم',
        count: h.maternalSisters,
        isSpouse: false,
        basis: 'Müştereke (Hımâriyye Teşrîki)',
        originalFraction: share,
        finalFraction: share,
        evidence: 'Nisâ 4/12 ve Müştereke teşrîki (1/3 hissesinde öz kardeşlerle 1:1 eşit ortak)',
      });
    }
    if (h.fullBrothers > 0) {
      const share = fMul(oneThird, frac(h.fullBrothers, totalSharedCount));
      workingRows.push({
        id: 'fullBrothers',
        label:
          h.fullBrothers === 1 ? 'Öz Erkek Kardeş' : `Öz Erkek Kardeşler (${h.fullBrothers})`,
        arabicLabel: 'الأخ الشقيق',
        count: h.fullBrothers,
        isSpouse: false,
        basis: 'Müştereke (Hımâriyye Teşrîki)',
        originalFraction: share,
        finalFraction: share,
        evidence:
          'Hz. Ömer’in ikinci içtihadı, Şâfiî ve Mâlikî görüşü (anne bağıyla 1/3’e eşit ortaklık)',
        note: 'Hanefî ve Hanbelî usûlünde öz erkek kardeşler asabe olup kalan bulunmadığından 0 alır.',
      });
    }
    if (h.fullSisters > 0) {
      const share = fMul(oneThird, frac(h.fullSisters, totalSharedCount));
      workingRows.push({
        id: 'fullSisters',
        label: h.fullSisters === 1 ? 'Öz Kız Kardeş' : `Öz Kız Kardeşler (${h.fullSisters})`,
        arabicLabel: 'الأخت الشقيقة',
        count: h.fullSisters,
        isSpouse: false,
        basis: 'Müştereke (Hımâriyye Teşrîki)',
        originalFraction: share,
        finalFraction: share,
        evidence:
          'Müştereke teşrîki (anne bağı esas alındığından öz kız kardeşler de 1/3’e 1:1 eşit katılır)',
      });
    }
  } else {
    // =========================================================================
    // STANDARD ASHÂBÜ'L-FERÂİZ FIXED SHARES
    // =========================================================================
    if (h.hasSpouse) {
      const spouseShare =
        input.deceasedGender === 'female'
          ? hasAnyDescendant
            ? frac(1, 4)
            : frac(1, 2)
          : hasAnyDescendant
            ? frac(1, 8)
            : frac(1, 4);
      workingRows.push({
        id: 'spouse',
        label:
          input.deceasedGender === 'female'
            ? 'Koca (Zevc)'
            : wifeCount > 1
              ? `Eşler (${wifeCount} Zevce)`
              : 'Eş (Zevce)',
        arabicLabel: input.deceasedGender === 'female' ? 'الزوج' : 'الزوجة',
        count: wifeCount,
        isSpouse: true,
        basis: 'Ashâbü’l-Ferâiz (Farz)',
        originalFraction: spouseShare,
        finalFraction: spouseShare,
        evidence: hasAnyDescendant
          ? 'Nisâ 4/12 (Fürû bulunduğu için indirimli eş payı)'
          : 'Nisâ 4/12 (Fürû bulunmadığı için tam eş payı)',
      });
    }

    if (h.mother) {
      const reducedMother = hasAnyDescendant || totalSiblingsCount >= 2;
      const motherShare = reducedMother ? frac(1, 6) : frac(1, 3);
      workingRows.push({
        id: 'mother',
        label: 'Anne (Ümm)',
        arabicLabel: 'الأم',
        count: 1,
        isSpouse: false,
        basis: 'Ashâbü’l-Ferâiz (Farz)',
        originalFraction: motherShare,
        finalFraction: motherShare,
        evidence: hasAnyDescendant
          ? 'Nisâ 4/11 (Çocuk/torun bulunduğu için 1/6)'
          : totalSiblingsCount >= 2
            ? 'Nisâ 4/11 (İki veya daha fazla kardeş bulunduğu için 1/6 — hacb-ı noksan)'
            : 'Nisâ 4/11 (Çocuk ve çoklu kardeş olmadığı için 1/3)',
        note:
          !hasAnyDescendant && totalSiblingsCount >= 2 && (h.father || fullSiblingsBlockedByHanefiGrandfather)
            ? 'Kardeşler baba/dede sebebiyle kendileri miras alamasalar bile annenin payını 1/3’ten 1/6’ya düşürürler.'
            : undefined,
      });
    }

    if (grandmotherActive) {
      workingRows.push({
        id: 'grandmother',
        label: 'Nine (Sahih Nine)',
        arabicLabel: 'الجدة',
        count: 1,
        isSpouse: false,
        basis: 'Ashâbü’l-Ferâiz (Farz)',
        originalFraction: frac(1, 6),
        finalFraction: frac(1, 6),
        evidence: 'Sünnet ve sahâbe icmâı (Anne olmadığında 1/6)',
      });
    }

    if (hasDaughters && !hasSons) {
      const daughterShare = h.daughters === 1 ? frac(1, 2) : frac(2, 3);
      workingRows.push({
        id: 'daughters',
        label: h.daughters === 1 ? 'Kız Çocuk' : `Kız Çocuklar (${h.daughters})`,
        arabicLabel: 'البنت',
        count: h.daughters,
        isSpouse: false,
        basis: 'Ashâbü’l-Ferâiz (Farz)',
        originalFraction: daughterShare,
        finalFraction: daughterShare,
        evidence:
          h.daughters === 1
            ? 'Nisâ 4/11 (Tek kız ve oğul olmadığında 1/2)'
            : 'Nisâ 4/11 (İki veya daha fazla kız, oğul olmadığında 2/3)',
      });
    }

    if (hasSonDaughtersActive && !hasSonSons) {
      const sdShare =
        h.daughters === 1 ? frac(1, 6) : h.sonDaughters === 1 ? frac(1, 2) : frac(2, 3);
      workingRows.push({
        id: 'sonDaughters',
        label: h.sonDaughters === 1 ? 'Oğlun Kızı' : `Oğlun Kızları (${h.sonDaughters})`,
        arabicLabel: 'بنت الابن',
        count: h.sonDaughters,
        isSpouse: false,
        basis: 'Ashâbü’l-Ferâiz (Farz)',
        originalFraction: sdShare,
        finalFraction: sdShare,
        evidence:
          h.daughters === 1
            ? 'Buhârî, Ferâiz, 12 (Tek kızın yanında 2/3’e tamamlamak için 1/6 — tekmiletü’s-sülüseyn)'
            : 'Nisâ 4/11 kıyası (Öz kız ve erkek torun olmadığında kız hükmünde)',
      });
    }

    // Maternal Brothers & Sisters (Equal 1:1 sharing!)
    if (maternalActive) {
      const matPool = totalMaternal === 1 ? frac(1, 6) : frac(1, 3);
      if (h.maternalBrothers > 0) {
        const mbShare = fMul(matPool, frac(h.maternalBrothers, totalMaternal));
        workingRows.push({
          id: 'maternalBrothers',
          label:
            h.maternalBrothers === 1
              ? 'Anne Bir Erkek Kardeş'
              : `Anne Bir Erkek Kardeşler (${h.maternalBrothers})`,
          arabicLabel: 'الأخ لأم',
          count: h.maternalBrothers,
          isSpouse: false,
          basis: 'Ashâbü’l-Ferâiz (Farz)',
          originalFraction: mbShare,
          finalFraction: mbShare,
          evidence:
            totalMaternal === 1
              ? 'Nisâ 4/12 (Kelâle hâlinde tek anne bir kardeş 1/6)'
              : 'Nisâ 4/12 (2+ anne bir kardeş 1/3’te erkek–kadın tamamen eşit 1:1 ortak)',
        });
      }
      if (h.maternalSisters > 0) {
        const msShare = fMul(matPool, frac(h.maternalSisters, totalMaternal));
        workingRows.push({
          id: 'maternalSisters',
          label:
            h.maternalSisters === 1
              ? 'Anne Bir Kız Kardeş'
              : `Anne Bir Kız Kardeşler (${h.maternalSisters})`,
          arabicLabel: 'الأخت لأم',
          count: h.maternalSisters,
          isSpouse: false,
          basis: 'Ashâbü’l-Ferâiz (Farz)',
          originalFraction: msShare,
          finalFraction: msShare,
          evidence:
            totalMaternal === 1
              ? 'Nisâ 4/12 (Kelâle hâlinde tek anne bir kız kardeş 1/6)'
              : 'Nisâ 4/12 (2+ anne bir kardeş 1/3’te erkek–kadın tamamen eşit 1:1 ortak)',
        });
      }
    }

    // Father fixed share if descendants exist
    if (h.father && hasAnyDescendant) {
      workingRows.push({
        id: 'father',
        label: 'Baba (Eb)',
        arabicLabel: 'الأب',
        count: 1,
        isSpouse: false,
        basis: 'Ashâbü’l-Ferâiz (Farz)',
        originalFraction: frac(1, 6),
        finalFraction: frac(1, 6),
        evidence: hasMaleDescendant
          ? 'Nisâ 4/11 (Erkek fürû bulunduğu için sabit 1/6)'
          : 'Nisâ 4/11 (Yalnızca kız fürû bulunduğundan sabit 1/6 + artan varsa asabe)',
      });
    }

    // =========================================================================
    // CUMHUR GRANDFATHER + FULL / PATERNAL SIBLINGS (with el-Muâdde)
    // =========================================================================
    if (triggerCumhurGrandfather) {
      isCumhurGrandfatherMode = true;
      const hasBothFullAndPaternal =
        (h.fullBrothers > 0 || h.fullSisters > 0) &&
        (h.paternalBrothers > 0 || h.paternalSisters > 0);

      specialCaseBanner = hasBothFullAndPaternal
        ? 'Cumhur (Şâfiî / Mâlikî · Zeyd b. Sâbit) Dede–Kardeşler ve el-Muâdde Usûlü: Dede kardeşleri hacbetmez; baba bir kardeşler dedenin hissesini belirlemek için sayıma (muâdde) katılır, ardından öz kardeşler kendi haklarını öncelikle alır.'
        : 'Cumhur (Şâfiî / Mâlikî · Zeyd b. Sâbit) Dede–Kardeşler Usûlü: Dede kardeşleri hacbetmez; mukâseme, (kalanın) 1/3’ü veya 1/6 seçeneklerinden dede lehine en yüksek pay seçilir.';

      const otherFixedSum = workingRows.reduce((acc, r) => fAdd(acc, r.originalFraction), ZERO);
      const hasOtherFixed = fCmp(otherFixedSum, ZERO) > 0;
      const remBeforeGF = fCmp(ONE, otherFixedSum) > 0 ? fSub(ONE, otherFixedSum) : ZERO;

      // In Zeyd b. Sâbit el-Muâdde, ALL full + paternal siblings count against the grandfather
      const fullUnits = h.fullBrothers * 2 + h.fullSisters;
      const patUnits = h.paternalBrothers * 2 + h.paternalSisters;
      const sibUnits = fullUnits + patUnits;
      const totalMukUnits = 2 + sibUnits;

      let gfShare: Frac;
      let gfMethodNote: string;

      if (!hasOtherFixed) {
        const mukaseme = frac(2, totalMukUnits);
        const oneThird = frac(1, 3);
        if (fCmp(mukaseme, oneThird) >= 0) {
          gfShare = mukaseme;
          gfMethodNote = `Mukâseme (${formatFrac(mukaseme)}) 1/3’ten avantajlı olduğu için dede kardeşlerle paylaşıma girdi.`;
        } else {
          gfShare = oneThird;
          gfMethodNote = `Terekenin 1/3’ü mukâsemeden (${formatFrac(mukaseme)}) yüksek olduğu için dedeye 1/3 verildi.`;
        }
      } else {
        const oneSixth = frac(1, 6);
        const thirdOfRem = fMul(remBeforeGF, frac(1, 3));
        const mukOfRem = fMul(remBeforeGF, frac(2, totalMukUnits));

        gfShare = oneSixth;
        gfMethodNote = 'Asgarî güvence olarak terekenin 1/6’sı dede için en avantajlı seçenektir.';
        if (fCmp(thirdOfRem, gfShare) > 0) {
          gfShare = thirdOfRem;
          gfMethodNote = 'Diğer paylardan arta kalanın 1/3’ü dede için en avantajlı seçenektir.';
        }
        if (fCmp(mukOfRem, gfShare) > 0) {
          gfShare = mukOfRem;
          gfMethodNote =
            'Kalan tereke üzerinde kardeşlerle mukâseme dede için en avantajlı seçenektir.';
        }
      }

      workingRows.push({
        id: 'grandfather',
        label: 'Dede (Babanın Babası)',
        arabicLabel: 'الجد',
        count: 1,
        isSpouse: false,
        basis: 'Mukâseme (Cumhur Dede Usûlü)',
        originalFraction: gfShare,
        finalFraction: gfShare,
        evidence: 'Hz. Zeyd b. Sâbit metodu (Şâfiî, Mâlikî ve Hanbelî meşhur görüşü)',
        note: gfMethodNote,
      });

      const remAfterGF = fCmp(remBeforeGF, gfShare) > 0 ? fSub(remBeforeGF, gfShare) : ZERO;

      if (fCmp(remAfterGF, ZERO) <= 0) {
        // Grandfather's 1/6 + fixed shares exhausted the estate (istiğrâk)
        const pushExhausted = (id: string, label: string, count: number) => {
          blockedHeirs.push({
            id,
            label,
            count,
            blockedBy: 'Ashâbü’l-Ferâiz ve Dede (İstiğrâk)',
            reason:
              'Sabit paylar ve dedenin asgarî 1/6 hissesi terekeyi doldurduğu için kardeşlere arta kalan pay kalmadı.',
          });
        };
        if (h.fullBrothers > 0) pushExhausted('fullBrothers', 'Öz Erkek Kardeş', h.fullBrothers);
        if (h.fullSisters > 0) pushExhausted('fullSisters', 'Öz Kız Kardeş', h.fullSisters);
        if (h.paternalBrothers > 0)
          pushExhausted('paternalBrothers', 'Baba Bir Erkek Kardeş', h.paternalBrothers);
        if (h.paternalSisters > 0)
          pushExhausted('paternalSisters', 'Baba Bir Kız Kardeş', h.paternalSisters);
      } else if (h.fullBrothers > 0) {
        // Case A: Full brothers take all of remAfterGF with full sisters (2:1); paternal siblings blocked after muâdde
        const fbShare = fMul(remAfterGF, frac(h.fullBrothers * 2, fullUnits));
        workingRows.push({
          id: 'fullBrothers',
          label:
            h.fullBrothers === 1 ? 'Öz Erkek Kardeş' : `Öz Erkek Kardeşler (${h.fullBrothers})`,
          arabicLabel: 'الأخ الشقيق',
          count: h.fullBrothers,
          isSpouse: false,
          basis: 'Mukâseme (Cumhur Dede Usûlü)',
          originalFraction: fbShare,
          finalFraction: fbShare,
          evidence: 'Dede ile paylaşım sonrası asabe hissesi (2:1 oranı)',
        });
        if (h.fullSisters > 0) {
          const fsShare = fMul(remAfterGF, frac(h.fullSisters, fullUnits));
          workingRows.push({
            id: 'fullSisters',
            label: h.fullSisters === 1 ? 'Öz Kız Kardeş' : `Öz Kız Kardeşler (${h.fullSisters})`,
            arabicLabel: 'الأخت الشقيقة',
            count: h.fullSisters,
            isSpouse: false,
            basis: 'Mukâseme (Cumhur Dede Usûlü)',
            originalFraction: fsShare,
            finalFraction: fsShare,
            evidence: 'Öz erkek kardeşle asabe bi’l-gayr (2:1 oranı)',
          });
        }
        if (h.paternalBrothers > 0) {
          blockedHeirs.push({
            id: 'paternalBrothers',
            label: 'Baba Bir Erkek Kardeş',
            count: h.paternalBrothers,
            blockedBy: 'Öz Erkek Kardeş (Muâdde sonrası)',
            reason:
              'el-Muâdde kuralıyla dedenin payını azaltmak için sayıma katıldı, ardından öz erkek kardeş tarafından hacbedildi.',
          });
        }
        if (h.paternalSisters > 0) {
          blockedHeirs.push({
            id: 'paternalSisters',
            label: 'Baba Bir Kız Kardeş',
            count: h.paternalSisters,
            blockedBy: 'Öz Erkek Kardeş (Muâdde sonrası)',
            reason:
              'el-Muâdde kuralıyla dedenin payını azaltmak için sayıma katıldı, ardından öz erkek kardeş tarafından hacbedildi.',
          });
        }
      } else if (h.fullSisters > 0 && hasFemaleDescendant) {
        // Case B: Full sisters asabe mea'l-gayr take all of remAfterGF; paternal siblings blocked after muâdde
        workingRows.push({
          id: 'fullSisters',
          label: h.fullSisters === 1 ? 'Öz Kız Kardeş' : `Öz Kız Kardeşler (${h.fullSisters})`,
          arabicLabel: 'الأخت الشقيقة',
          count: h.fullSisters,
          isSpouse: false,
          basis: 'Asabe mea’l-Gayr',
          originalFraction: remAfterGF,
          finalFraction: remAfterGF,
          evidence: 'Kız çocukla birlikte asabe mea’l-gayr olarak dededen arta kalanın tamamını alır',
        });
        if (h.paternalBrothers > 0) {
          blockedHeirs.push({
            id: 'paternalBrothers',
            label: 'Baba Bir Erkek Kardeş',
            count: h.paternalBrothers,
            blockedBy: 'Öz Kız Kardeş (Asabe mea’l-gayr · Muâdde sonrası)',
            reason:
              'Muâdde hesabına katıldıktan sonra kız çocuklarla asabe olan öz kız kardeş tarafından hacbedildi.',
          });
        }
        if (h.paternalSisters > 0) {
          blockedHeirs.push({
            id: 'paternalSisters',
            label: 'Baba Bir Kız Kardeş',
            count: h.paternalSisters,
            blockedBy: 'Öz Kız Kardeş (Asabe mea’l-gayr · Muâdde sonrası)',
            reason:
              'Muâdde hesabına katıldıktan sonra kız çocuklarla asabe olan öz kız kardeş tarafından hacbedildi.',
          });
        }
      } else if (h.fullSisters > 0) {
        // Case C: Full sisters without full brothers and without female descendants
        if (patUnits === 0) {
          workingRows.push({
            id: 'fullSisters',
            label: h.fullSisters === 1 ? 'Öz Kız Kardeş' : `Öz Kız Kardeşler (${h.fullSisters})`,
            arabicLabel: 'الأخت الشقيقة',
            count: h.fullSisters,
            isSpouse: false,
            basis: 'Mukâseme (Cumhur Dede Usûlü)',
            originalFraction: remAfterGF,
            finalFraction: remAfterGF,
            evidence: 'Dede ile mukâseme sonrası öz kız kardeş(ler)in payı',
          });
        } else {
          // el-Muâdde: Full sister(s) first take up to 1/2 (if 1) or 2/3 (if 2+), surplus passes to paternal siblings
          const ceiling = h.fullSisters === 1 ? frac(1, 2) : frac(2, 3);
          const fsActual = fMin(remAfterGF, ceiling);
          workingRows.push({
            id: 'fullSisters',
            label: h.fullSisters === 1 ? 'Öz Kız Kardeş' : `Öz Kız Kardeşler (${h.fullSisters})`,
            arabicLabel: 'الأخت الشقيقة',
            count: h.fullSisters,
            isSpouse: false,
            basis: 'Mukâseme (Cumhur Dede Usûlü)',
            originalFraction: fsActual,
            finalFraction: fsActual,
            evidence:
              h.fullSisters === 1
                ? 'el-Muâdde kuralı: Dede hissesini aldıktan sonra tek öz kız kardeş öncelikle 1/2 tavanına kadar payını alır'
                : 'el-Muâdde kuralı: Dede hissesini aldıktan sonra 2+ öz kız kardeş öncelikle 2/3 tavanına kadar payını alır',
          });

          const remAfterFullSisters = fSub(remAfterGF, fsActual);
          if (fCmp(remAfterFullSisters, ZERO) > 0) {
            if (h.paternalBrothers > 0) {
              const pbShare = fMul(remAfterFullSisters, frac(h.paternalBrothers * 2, patUnits));
              workingRows.push({
                id: 'paternalBrothers',
                label:
                  h.paternalBrothers === 1
                    ? 'Baba Bir Erkek Kardeş'
                    : `Baba Bir Erkek Kardeşler (${h.paternalBrothers})`,
                arabicLabel: 'الأخ لأب',
                count: h.paternalBrothers,
                isSpouse: false,
                basis: 'Mukâseme (Cumhur Dede Usûlü)',
                originalFraction: pbShare,
                finalFraction: pbShare,
                evidence: 'el-Muâdde sonrası öz kız kardeşten arta kalan bakiye (2:1 oranı)',
              });
              if (h.paternalSisters > 0) {
                const psShare = fMul(remAfterFullSisters, frac(h.paternalSisters, patUnits));
                workingRows.push({
                  id: 'paternalSisters',
                  label:
                    h.paternalSisters === 1
                      ? 'Baba Bir Kız Kardeş'
                      : `Baba Bir Kız Kardeşler (${h.paternalSisters})`,
                  arabicLabel: 'الأخت لأب',
                  count: h.paternalSisters,
                  isSpouse: false,
                  basis: 'Mukâseme (Cumhur Dede Usûlü)',
                  originalFraction: psShare,
                  finalFraction: psShare,
                  evidence: 'el-Muâdde sonrası baba bir erkek kardeşle asabe bi’l-gayr (1:2)',
                });
              }
            } else if (h.paternalSisters > 0) {
              if (h.fullSisters >= 2) {
                blockedHeirs.push({
                  id: 'paternalSisters',
                  label: 'Baba Bir Kız Kardeş',
                  count: h.paternalSisters,
                  blockedBy: 'İki veya daha fazla öz kız kardeş (Muâdde sonrası)',
                  reason:
                    'Öz kız kardeşler 2/3 tavanını doldurduğundan ve baba bir erkek kardeş olmadığından pay alamaz.',
                });
              } else {
                const psActual = fMin(remAfterFullSisters, frac(1, 6));
                workingRows.push({
                  id: 'paternalSisters',
                  label:
                    h.paternalSisters === 1
                      ? 'Baba Bir Kız Kardeş'
                      : `Baba Bir Kız Kardeşler (${h.paternalSisters})`,
                  arabicLabel: 'الأخت لأب',
                  count: h.paternalSisters,
                  isSpouse: false,
                  basis: 'Mukâseme (Cumhur Dede Usûlü)',
                  originalFraction: psActual,
                  finalFraction: psActual,
                  evidence:
                    'el-Muâdde sonrası tek öz kız kardeşin 1/2 hissesinden arta kalan bakiye (en fazla 1/6 tekmile)',
                });
              }
            }
          } else {
            if (h.paternalBrothers > 0) {
              blockedHeirs.push({
                id: 'paternalBrothers',
                label: 'Baba Bir Erkek Kardeş',
                count: h.paternalBrothers,
                blockedBy: 'Öz Kız Kardeş (Muâdde sonrası bakiye kalmadı)',
                reason:
                  'el-Muâdde hesabına katıldı; ancak dede ve öz kız kardeş paylarını aldıktan sonra arta kalan bakiye bulunmadı.',
              });
            }
            if (h.paternalSisters > 0) {
              blockedHeirs.push({
                id: 'paternalSisters',
                label: 'Baba Bir Kız Kardeş',
                count: h.paternalSisters,
                blockedBy: 'Öz Kız Kardeş (Muâdde sonrası bakiye kalmadı)',
                reason:
                  'el-Muâdde hesabına katıldı; ancak dede ve öz kız kardeş paylarını aldıktan sonra arta kalan bakiye bulunmadı.',
              });
            }
          }
        }
      } else {
        // Case D: Only paternal siblings with grandfather
        if (h.paternalBrothers > 0) {
          const pbShare = fMul(remAfterGF, frac(h.paternalBrothers * 2, patUnits));
          workingRows.push({
            id: 'paternalBrothers',
            label:
              h.paternalBrothers === 1
                ? 'Baba Bir Erkek Kardeş'
                : `Baba Bir Erkek Kardeşler (${h.paternalBrothers})`,
            arabicLabel: 'الأخ لأب',
            count: h.paternalBrothers,
            isSpouse: false,
            basis: 'Mukâseme (Cumhur Dede Usûlü)',
            originalFraction: pbShare,
            finalFraction: pbShare,
            evidence: 'Dede ile mukâseme sonrası baba bir erkek kardeş payı',
          });
        }
        if (h.paternalSisters > 0) {
          const psShare = fMul(remAfterGF, frac(h.paternalSisters, patUnits));
          workingRows.push({
            id: 'paternalSisters',
            label:
              h.paternalSisters === 1
                ? 'Baba Bir Kız Kardeş'
                : `Baba Bir Kız Kardeşler (${h.paternalSisters})`,
            arabicLabel: 'الأخت لأب',
            count: h.paternalSisters,
            isSpouse: false,
            basis: 'Mukâseme (Cumhur Dede Usûlü)',
            originalFraction: psShare,
            finalFraction: psShare,
            evidence: 'Dede ile mukâseme sonrası baba bir kız kardeş payı',
          });
        }
      }
    } else {
      // =======================================================================
      // STANDARD NON-GRANDFATHER-MUKASEME PATH
      // =======================================================================
      if (grandfatherActive && hasAnyDescendant) {
        workingRows.push({
          id: 'grandfather',
          label: 'Dede (Babanın Babası)',
          arabicLabel: 'الجد',
          count: 1,
          isSpouse: false,
          basis: 'Ashâbü’l-Ferâiz (Farz)',
          originalFraction: frac(1, 6),
          finalFraction: frac(1, 6),
          evidence: 'Baba bulunmadığında babanın yerine geçerek 1/6 (+ artan varsa asabe)',
        });
      }

      // Full sisters fixed share (when no full brothers & not asabe mea'l-gayr)
      if (fullSiblingsActive && h.fullBrothers === 0 && h.fullSisters > 0 && !fullSistersAsabeMealGayr) {
        const fsShare = h.fullSisters === 1 ? frac(1, 2) : frac(2, 3);
        workingRows.push({
          id: 'fullSisters',
          label: h.fullSisters === 1 ? 'Öz Kız Kardeş' : `Öz Kız Kardeşler (${h.fullSisters})`,
          arabicLabel: 'الأخت الشقيقة',
          count: h.fullSisters,
          isSpouse: false,
          basis: 'Ashâbü’l-Ferâiz (Farz)',
          originalFraction: fsShare,
          finalFraction: fsShare,
          evidence:
            h.fullSisters === 1
              ? 'Nisâ 4/176 (Kelâle hâlinde tek öz kız kardeş 1/2)'
              : 'Nisâ 4/176 (İki veya daha fazla öz kız kardeş 2/3)',
        });
      }

      // Paternal sisters fixed share
      const paternalSistersAsabeMealGayr =
        paternalSistersActive && !paternalBrothersActive && hasFemaleDescendant;

      if (paternalSistersActive && !paternalBrothersActive && !paternalSistersAsabeMealGayr) {
        const psShare =
          fullSiblingsActive && h.fullSisters === 1
            ? frac(1, 6)
            : h.paternalSisters === 1
              ? frac(1, 2)
              : frac(2, 3);
        workingRows.push({
          id: 'paternalSisters',
          label:
            h.paternalSisters === 1
              ? 'Baba Bir Kız Kardeş'
              : `Baba Bir Kız Kardeşler (${h.paternalSisters})`,
          arabicLabel: 'الأخت لأب',
          count: h.paternalSisters,
          isSpouse: false,
          basis: 'Ashâbü’l-Ferâiz (Farz)',
          originalFraction: psShare,
          finalFraction: psShare,
          evidence:
            fullSiblingsActive && h.fullSisters === 1
              ? 'Tek öz kız kardeşin yanında 2/3’e tamamlamak üzere 1/6 (tekmiletü’s-sülüseyn)'
              : 'Nisâ 4/176 (Öz kardeş olmadığında baba bir kız kardeşler öz kız kardeş hükmündedir)',
        });
      }

      // Calculate Remainder for Asabe
      const sumFixed = workingRows.reduce((acc, r) => fAdd(acc, r.originalFraction), ZERO);
      const remainder = fSub(ONE, sumFixed);

      if (fCmp(remainder, ZERO) > 0) {
        // Priority 1: Sons (+ Daughters asabe bi'l-gayr)
        if (hasSons) {
          const totalUnits = h.sons * 2 + h.daughters;
          const sonsShare = fMul(remainder, frac(h.sons * 2, totalUnits));
          workingRows.push({
            id: 'sons',
            label: h.sons === 1 ? 'Oğul' : `Oğullar (${h.sons})`,
            arabicLabel: 'الابن',
            count: h.sons,
            isSpouse: false,
            basis: 'Asabe bi’n-Nefs',
            originalFraction: sonsShare,
            finalFraction: sonsShare,
            evidence:
              h.daughters > 0
                ? 'Nisâ 4/11 (Kız kardeşleriyle birlikte erkeğe iki, kıza bir pay — 2:1)'
                : 'Nisâ 4/11 ve Buhârî, Ferâiz, 5 (Kalan terekenin tamamı asabe olarak oğula)',
          });
          if (h.daughters > 0) {
            const dShare = fMul(remainder, frac(h.daughters, totalUnits));
            workingRows.push({
              id: 'daughters',
              label: h.daughters === 1 ? 'Kız Çocuk' : `Kız Çocuklar (${h.daughters})`,
              arabicLabel: 'البنت',
              count: h.daughters,
              isSpouse: false,
              basis: 'Asabe bi’l-Gayr',
              originalFraction: dShare,
              finalFraction: dShare,
              evidence: 'Nisâ 4/11 (Erkek kardeşiyle birlikte asabe bi’l-gayr, 1:2 oranı)',
            });
          }
        }
        // Priority 2: SonSons (+ SonDaughters asabe bi'l-gayr)
        else if (hasSonSons) {
          const totalUnits = h.sonSons * 2 + (hasSonDaughtersActive ? h.sonDaughters : 0);
          const ssShare = fMul(remainder, frac(h.sonSons * 2, totalUnits));
          workingRows.push({
            id: 'sonSons',
            label: h.sonSons === 1 ? 'Oğlun Oğlu' : `Oğlun Oğulları (${h.sonSons})`,
            arabicLabel: 'ابن الابن',
            count: h.sonSons,
            isSpouse: false,
            basis: 'Asabe bi’n-Nefs',
            originalFraction: ssShare,
            finalFraction: ssShare,
            evidence: 'Oğul bulunmadığında en yakın erkek fürû asabesi olarak kalanı alır',
          });
          if (hasSonDaughtersActive) {
            const sdShare = fMul(remainder, frac(h.sonDaughters, totalUnits));
            workingRows.push({
              id: 'sonDaughters',
              label: h.sonDaughters === 1 ? 'Oğlun Kızı' : `Oğlun Kızları (${h.sonDaughters})`,
              arabicLabel: 'بنت الابن',
              count: h.sonDaughters,
              isSpouse: false,
              basis: 'Asabe bi’l-Gayr',
              originalFraction: sdShare,
              finalFraction: sdShare,
              evidence: 'Aynı derecedeki erkek torunla birlikte asabe bi’l-gayr (2:1)',
            });
          }
        }
        // Priority 3: Father as Asabe (either pure asabe or 1/6 + asabe)
        else if (h.father) {
          const existingFather = workingRows.find((r) => r.id === 'father');
          if (existingFather) {
            existingFather.originalFraction = fAdd(existingFather.originalFraction, remainder);
            existingFather.finalFraction = existingFather.originalFraction;
            existingFather.basis = 'Farz + Asabe';
            existingFather.note = `Sabit 1/6 payına ilaveten kalan ${formatFrac(remainder)} asabe olarak eklendi.`;
          } else {
            workingRows.push({
              id: 'father',
              label: 'Baba (Eb)',
              arabicLabel: 'الأب',
              count: 1,
              isSpouse: false,
              basis: 'Asabe bi’n-Nefs',
              originalFraction: remainder,
              finalFraction: remainder,
              evidence: 'Fürû bulunmadığında en yakın erkek usûl asabesi olarak kalanı alır',
            });
          }
        }
        // Priority 4: Grandfather as Asabe
        else if (grandfatherActive) {
          const existingGF = workingRows.find((r) => r.id === 'grandfather');
          if (existingGF) {
            existingGF.originalFraction = fAdd(existingGF.originalFraction, remainder);
            existingGF.finalFraction = existingGF.originalFraction;
            existingGF.basis = 'Farz + Asabe';
            existingGF.note = `Sabit 1/6 payına ilaveten kalan ${formatFrac(remainder)} asabe olarak eklendi.`;
          } else {
            workingRows.push({
              id: 'grandfather',
              label: 'Dede (Babanın Babası)',
              arabicLabel: 'الجد',
              count: 1,
              isSpouse: false,
              basis: 'Asabe bi’n-Nefs',
              originalFraction: remainder,
              finalFraction: remainder,
              evidence: 'Baba bulunmadığında asabe olarak arta kalan terekeyi alır',
            });
          }
        }
        // Priority 5: Full Brothers (+ Full Sisters asabe bi'l-gayr)
        else if (fullSiblingsActive && h.fullBrothers > 0) {
          const totalUnits = h.fullBrothers * 2 + h.fullSisters;
          const fbShare = fMul(remainder, frac(h.fullBrothers * 2, totalUnits));
          workingRows.push({
            id: 'fullBrothers',
            label:
              h.fullBrothers === 1 ? 'Öz Erkek Kardeş' : `Öz Erkek Kardeşler (${h.fullBrothers})`,
            arabicLabel: 'الأخ الشقيق',
            count: h.fullBrothers,
            isSpouse: false,
            basis: 'Asabe bi’n-Nefs',
            originalFraction: fbShare,
            finalFraction: fbShare,
            evidence: 'Nisâ 4/176 (Usûl ve erkek fürû olmadığında kalan asabe öz kardeşlerindir)',
          });
          if (h.fullSisters > 0) {
            const fsShare = fMul(remainder, frac(h.fullSisters, totalUnits));
            workingRows.push({
              id: 'fullSisters',
              label: h.fullSisters === 1 ? 'Öz Kız Kardeş' : `Öz Kız Kardeşler (${h.fullSisters})`,
              arabicLabel: 'الأخت الشقيقة',
              count: h.fullSisters,
              isSpouse: false,
              basis: 'Asabe bi’l-Gayr',
              originalFraction: fsShare,
              finalFraction: fsShare,
              evidence: 'Nisâ 4/176 (Öz erkek kardeşiyle asabe bi’l-gayr, 2:1 oranı)',
            });
          }
        }
        // Priority 6: Full Sisters asabe mea'l-gayr (with female descendants)
        else if (fullSistersAsabeMealGayr) {
          workingRows.push({
            id: 'fullSisters',
            label: h.fullSisters === 1 ? 'Öz Kız Kardeş' : `Öz Kız Kardeşler (${h.fullSisters})`,
            arabicLabel: 'الأخت الشقيقة',
            count: h.fullSisters,
            isSpouse: false,
            basis: 'Asabe mea’l-Gayr',
            originalFraction: remainder,
            finalFraction: remainder,
            evidence:
              'Buhârî, Ferâiz, 12 ("Kız kardeşleri kızlarla birlikte asabe kılın" kaidesi)',
            note: 'Öz kız kardeş, kız çocuklarla birlikte asabe olarak öz erkek kardeş hükmüne geçer ve baba bir kardeşleri hacbeder.',
          });
        }
        // Priority 7: Paternal Brothers (+ Paternal Sisters)
        else if (paternalBrothersActive) {
          const totalUnits = h.paternalBrothers * 2 + (paternalSistersActive ? h.paternalSisters : 0);
          const pbShare = fMul(remainder, frac(h.paternalBrothers * 2, totalUnits));
          if (isAhulMubarek) {
            specialCaseBanner =
              'el-Ahü’l-Mübârek (Kutlu Kardeş) Kuralı: İki veya daha fazla öz kız kardeş 2/3 payı doldurduğu için normalde düşecek olan baba bir kız kardeş, yanında baba bir erkek kardeş bulunduğu için asabe bi’l-gayr sıfatıyla mirasa ortak olmuştur.';
          }
          workingRows.push({
            id: 'paternalBrothers',
            label:
              h.paternalBrothers === 1
                ? 'Baba Bir Erkek Kardeş'
                : `Baba Bir Erkek Kardeşler (${h.paternalBrothers})`,
            arabicLabel: 'الأخ لأب',
            count: h.paternalBrothers,
            isSpouse: false,
            basis: 'Asabe bi’n-Nefs',
            originalFraction: pbShare,
            finalFraction: pbShare,
            evidence: 'Nisâ 4/176 (Öz erkek kardeş bulunmadığında baba bir kardeş asabedir)',
            note: isAhulMubarek
              ? 'el-Ahü’l-Mübârek: Baba bir kız kardeşini düşmekten kurtararak kalan terekeyi 2:1 paylaştırır.'
              : undefined,
          });
          if (paternalSistersActive) {
            const psShare = fMul(remainder, frac(h.paternalSisters, totalUnits));
            workingRows.push({
              id: 'paternalSisters',
              label:
                h.paternalSisters === 1
                  ? 'Baba Bir Kız Kardeş'
                  : `Baba Bir Kız Kardeşler (${h.paternalSisters})`,
              arabicLabel: 'الأخت لأب',
              count: h.paternalSisters,
              isSpouse: false,
              basis: 'Asabe bi’l-Gayr',
              originalFraction: psShare,
              finalFraction: psShare,
              evidence: 'Baba bir erkek kardeşle birlikte asabe bi’l-gayr (2:1)',
              note: isAhulMubarek
                ? 'İki+ öz kız kardeş varken baba bir erkek kardeş sayesinde (el-Ahü’l-Mübârek) mirastan pay aldı.'
                : undefined,
            });
          }
        }
        // Priority 8: Paternal Sisters asabe mea'l-gayr
        else if (paternalSistersAsabeMealGayr) {
          workingRows.push({
            id: 'paternalSisters',
            label:
              h.paternalSisters === 1
                ? 'Baba Bir Kız Kardeş'
                : `Baba Bir Kız Kardeşler (${h.paternalSisters})`,
            arabicLabel: 'الأخت لأب',
            count: h.paternalSisters,
            isSpouse: false,
            basis: 'Asabe mea’l-Gayr',
            originalFraction: remainder,
            finalFraction: remainder,
            evidence: 'Kız çocukların yanında öz kardeş bulunmadığında asabe mea’l-gayr',
          });
        }
      } else {
        // Remainder <= 0 (İstiğrâk): Report any unblocked asabe siblings explicitly so they never vanish silently
        const istigrakSuffix = isMusterakeCandidate
          ? ' Hanefî ve Hanbelî usûlünde öz kardeşlere bakiye kalmaz; Cumhur (Şâfiî/Mâlikî) usûlüne geçerek el-Müştereke (Hımâriyye) ortaklığını görebilirsiniz.'
          : ' Ashâbü’l-ferâiz payları terekeyi tamamen doldurduğu (istiğrâk) için asabe olarak arta kalan hisse bulunmamaktadır.';

        if (fullSiblingsActive && h.fullBrothers > 0) {
          blockedHeirs.push({
            id: 'fullBrothers',
            label: 'Öz Erkek Kardeş',
            count: h.fullBrothers,
            blockedBy: isMusterakeCandidate
              ? 'Ashâbü’l-Ferâiz (İstiğrâk · Müştereke)'
              : 'Ashâbü’l-Ferâiz (İstiğrâk)',
            reason: `Sabit payların toplamı terekeyi doldurdu (${formatFrac(sumFixed)}).${istigrakSuffix}`,
          });
          if (h.fullSisters > 0) {
            blockedHeirs.push({
              id: 'fullSisters',
              label: 'Öz Kız Kardeş',
              count: h.fullSisters,
              blockedBy: isMusterakeCandidate
                ? 'Ashâbü’l-Ferâiz (İstiğrâk · Müştereke)'
                : 'Ashâbü’l-Ferâiz (İstiğrâk)',
              reason: `Öz erkek kardeşle asabe olduğundan sabit paylar terekeyi doldurunca bakiye kalmadı.${istigrakSuffix}`,
            });
          }
        } else if (fullSistersAsabeMealGayr) {
          blockedHeirs.push({
            id: 'fullSisters',
            label: 'Öz Kız Kardeş (Asabe mea’l-gayr)',
            count: h.fullSisters,
            blockedBy: 'Ashâbü’l-Ferâiz (İstiğrâk)',
            reason:
              'Kız çocuklarla asabe mea’l-gayr konumundadır; sabit paylar terekeyi doldurduğu için bakiye kalmadı.',
          });
        } else if (paternalBrothersActive) {
          blockedHeirs.push({
            id: 'paternalBrothers',
            label: 'Baba Bir Erkek Kardeş',
            count: h.paternalBrothers,
            blockedBy: 'Ashâbü’l-Ferâiz (İstiğrâk)',
            reason:
              'Sabit payların toplamı terekeyi doldurduğu (istiğrâk) için baba bir erkek kardeş asabe olarak pay alamaz.',
          });
          if (paternalSistersActive) {
            blockedHeirs.push({
              id: 'paternalSisters',
              label: 'Baba Bir Kız Kardeş',
              count: h.paternalSisters,
              blockedBy: 'Ashâbü’l-Ferâiz (İstiğrâk)',
              reason:
                'Baba bir erkek kardeşle asabe bi’l-gayr konumunda olduğundan sabit paylar terekeyi doldurunca bakiye kalmadı (bu durum klasik ferâizde el-Ahü’l-Meş’ûm / uğursuz kardeş örneğidir).',
            });
          }
        } else if (paternalSistersAsabeMealGayr) {
          blockedHeirs.push({
            id: 'paternalSisters',
            label: 'Baba Bir Kız Kardeş (Asabe mea’l-gayr)',
            count: h.paternalSisters,
            blockedBy: 'Ashâbü’l-Ferâiz (İstiğrâk)',
            reason:
              'Kız çocuklarla asabe mea’l-gayr konumundadır; sabit paylar terekeyi doldurduğu için bakiye kalmadı.',
          });
        }
      }
    }
  }

  // Compute Asl-ı Mes'ele (LCM of original denominators)
  const aslMesela =
    forcedAslMesela ?? workingRows.reduce((acc, row) => lcm(acc, row.originalFraction.d), 1);
  const rawTotal = workingRows.reduce((acc, row) => fAdd(acc, row.originalFraction), ZERO);

  let isAvl = forcedIsAvl;
  let isRedd = false;
  let finalDenominator = forcedFinalDenominator ?? aslMesela;
  let unallocatedFraction = ZERO;
  let unallocatedNote: string | null = null;

  if (!isEkderiyye) {
    // Handle Avl (sum > 1)
    if (fCmp(rawTotal, ONE) > 0) {
      isAvl = true;
      const totalUnits = Math.round((rawTotal.n * aslMesela) / rawTotal.d);
      finalDenominator = totalUnits;
      for (const row of workingRows) {
        const units = Math.round((row.originalFraction.n * aslMesela) / row.originalFraction.d);
        row.finalFraction = frac(units, totalUnits);
        row.note = `Avl sebebiyle payda ${aslMesela}’dan ${totalUnits}’e çıkarılarak orantılı azaltıldı (${formatFrac(row.originalFraction)} → ${formatFrac(row.finalFraction)}).`;
      }
      specialCaseBanner =
        specialCaseBanner ??
        `Avl Uygulaması: Ashâbü’l-ferâiz paylarının toplamı (${formatFrac(rawTotal)}) terekeyi aştığı için asl-ı mes’ele ${aslMesela}’dan ${totalUnits}’e çıkarılarak bütün paylar eşit oranda küçültüldü.`;
    }
    // Handle Redd (sum < 1 and no Asabe consumed the remainder)
    else if (workingRows.length > 0 && fCmp(rawTotal, ONE) < 0) {
      const nonSpouseRows = workingRows.filter((r) => !r.isSpouse);
      const spouseRow = workingRows.find((r) => r.isSpouse);

      if (nonSpouseRows.length > 0) {
        isRedd = true;
        const spouseShare = spouseRow ? spouseRow.originalFraction : ZERO;
        const nonSpouseSum = nonSpouseRows.reduce((acc, r) => fAdd(acc, r.originalFraction), ZERO);
        const distributableToNonSpouse = fSub(ONE, spouseShare);

        for (const row of nonSpouseRows) {
          const ratio = fDiv(row.originalFraction, nonSpouseSum);
          row.finalFraction = fMul(distributableToNonSpouse, ratio);
          row.basis = 'Farz + Redd';
          row.note = `Asabe bulunmadığından artan pay eşler dışındaki ashâbü’l-ferâize hisseleri oranında iade edildi (${formatFrac(row.originalFraction)} → ${formatFrac(row.finalFraction)}).`;
        }

        finalDenominator = workingRows.reduce((acc, row) => lcm(acc, row.finalFraction.d), 1);
        specialCaseBanner =
          specialCaseBanner ??
          `Redd Uygulaması: Sabit paylar toplamı (${formatFrac(rawTotal)}) terekenin altında kalıp asabe bulunmadığından, artan ${formatFrac(fSub(ONE, rawTotal))} pay kan bağı taşıyan ashâbü’l-ferâize hisseleri oranında iade edildi.`;
      } else if (spouseRow) {
        unallocatedFraction = fSub(ONE, spouseRow.originalFraction);
        unallocatedNote = `Terekede yalnızca eş bulunduğundan eşin sabit payı (${formatFrac(spouseRow.originalFraction)}) ayrılmıştır. Kalan ${formatFrac(unallocatedFraction)} kısım klasik fıkıhta zevü’l-erhâm akrabalarına (yoksa beytülmâle), çağdaş miras kanunlarında ise başka akraba yoksa eşe intikal eder.`;
      }
    } else if (workingRows.length === 0) {
      unallocatedFraction = ONE;
      unallocatedNote =
        'Seçili ashâbü’l-ferâiz veya asabe vârisi bulunmamaktadır. Tereke sırasıyla zevü’l-erhâm akrabalarına, yoksa kamu hazinesine (beytülmâl) intikal eder.';
    } else {
      finalDenominator = workingRows.reduce((acc, row) => lcm(acc, row.finalFraction.d), 1);
    }
  }

  const shares: HeirShareRow[] = workingRows.map((row) => {
    const perPersonFraction = fDiv(row.finalFraction, frac(row.count, 1));
    const ratio = row.finalFraction.n / row.finalFraction.d;
    const amount = netEstate * ratio;
    const perPersonAmount = amount / row.count;
    return {
      id: row.id,
      label: row.label,
      arabicLabel: row.arabicLabel,
      count: row.count,
      basis: row.basis,
      originalFraction: row.originalFraction,
      finalFraction: row.finalFraction,
      perPersonFraction,
      percentage: ratio * 100,
      amount,
      perPersonAmount,
      evidence: row.evidence,
      note: row.note,
    };
  });

  const totalDistributedFraction = shares.reduce((acc, s) => fAdd(acc, s.finalFraction), ZERO);

  return {
    grossEstate,
    afterDebts,
    maxAllowedBequest,
    effectiveBequest,
    bequestExceedsOneThird,
    netEstate,
    aslMesela,
    finalDenominator,
    isAvl,
    isRedd,
    isOmeriyyeteyn,
    isCumhurGrandfatherMode,
    isMusterake,
    isEkderiyye,
    hasMadhhabDifference,
    madhhabDifferenceHint,
    specialCaseBanner,
    shares,
    blockedHeirs,
    unallocatedFraction,
    unallocatedNote,
    totalDistributedFraction,
  };
}

export const EMPTY_HEIRS: FeraizHeirCounts = {
  hasSpouse: false,
  wifeCount: 1,
  sons: 0,
  daughters: 0,
  sonSons: 0,
  sonDaughters: 0,
  father: false,
  mother: false,
  grandfather: false,
  grandmother: false,
  fullBrothers: 0,
  fullSisters: 0,
  paternalBrothers: 0,
  paternalSisters: 0,
  maternalBrothers: 0,
  maternalSisters: 0,
};

export const FERAIZ_PRESETS: FeraizPreset[] = [
  {
    id: 'standart-aile',
    title: 'Standart Aile',
    subtitle: 'Eş + Anne + Baba + 1 Oğul + 2 Kız',
    input: {
      deceasedGender: 'male',
      madhhabRule: 'hanefi',
      estateAmount: 1200000,
      funeralCost: 20000,
      debts: 80000,
      bequest: 100000,
      heirs: {
        ...EMPTY_HEIRS,
        hasSpouse: true,
        mother: true,
        father: true,
        sons: 1,
        daughters: 2,
      },
    },
  },
  {
    id: 'kardesler-asabe-2-1',
    title: 'Öz Kardeşler (2:1)',
    subtitle: 'Anne + 1 Öz Erkek + 2 Öz Kız Kardeş',
    input: {
      deceasedGender: 'male',
      madhhabRule: 'hanefi',
      estateAmount: 1200000,
      funeralCost: 0,
      debts: 0,
      bequest: 0,
      heirs: {
        ...EMPTY_HEIRS,
        mother: true,
        fullBrothers: 1,
        fullSisters: 2,
      },
    },
  },
  {
    id: 'asabe-meal-gayr',
    title: 'Asabe mea’l-Gayr',
    subtitle: '1 Kız + 1 Öz Kız Kardeş + 1 Baba Bir Erkek',
    input: {
      deceasedGender: 'male',
      madhhabRule: 'hanefi',
      estateAmount: 1000000,
      funeralCost: 0,
      debts: 0,
      bequest: 0,
      heirs: {
        ...EMPTY_HEIRS,
        daughters: 1,
        fullSisters: 1,
        paternalBrothers: 1,
      },
    },
  },
  {
    id: 'musterake-himariyye',
    title: 'Müştereke (Hımâriyye)',
    subtitle: 'Koca + Anne + 2 Anne Bir + 2 Öz Erkek Kardeş',
    input: {
      deceasedGender: 'female',
      madhhabRule: 'cumhur',
      estateAmount: 1200000,
      funeralCost: 0,
      debts: 0,
      bequest: 0,
      heirs: {
        ...EMPTY_HEIRS,
        hasSpouse: true,
        mother: true,
        maternalBrothers: 1,
        maternalSisters: 1,
        fullBrothers: 2,
      },
    },
  },
  {
    id: 'ekderiyye',
    title: 'Ekderiyye (27 Payda)',
    subtitle: 'Koca + Anne + Dede + 1 Öz Kız Kardeş',
    input: {
      deceasedGender: 'female',
      madhhabRule: 'cumhur',
      estateAmount: 2700000,
      funeralCost: 0,
      debts: 0,
      bequest: 0,
      heirs: {
        ...EMPTY_HEIRS,
        hasSpouse: true,
        mother: true,
        grandfather: true,
        fullSisters: 1,
      },
    },
  },
  {
    id: 'dede-kardesler',
    title: 'Dede ve Kardeşler',
    subtitle: 'Hanefî (Hacb) vs. Cumhur (Mukâseme)',
    input: {
      deceasedGender: 'male',
      madhhabRule: 'cumhur',
      estateAmount: 900000,
      funeralCost: 0,
      debts: 0,
      bequest: 0,
      heirs: {
        ...EMPTY_HEIRS,
        grandfather: true,
        fullBrothers: 2,
      },
    },
  },
  {
    id: 'avl-ornegi',
    title: 'Avl (6 → 8)',
    subtitle: 'Koca + Anne + 2 Öz Kız Kardeş',
    input: {
      deceasedGender: 'female',
      madhhabRule: 'hanefi',
      estateAmount: 800000,
      funeralCost: 0,
      debts: 0,
      bequest: 0,
      heirs: {
        ...EMPTY_HEIRS,
        hasSpouse: true,
        mother: true,
        fullSisters: 2,
      },
    },
  },
  {
    id: 'omeriyyeteyn',
    title: 'Ömeriyyeteyn',
    subtitle: 'Koca + Anne + Baba (Sülüs-i Bâkî)',
    input: {
      deceasedGender: 'female',
      madhhabRule: 'hanefi',
      estateAmount: 600000,
      funeralCost: 0,
      debts: 0,
      bequest: 0,
      heirs: {
        ...EMPTY_HEIRS,
        hasSpouse: true,
        mother: true,
        father: true,
      },
    },
  },
];

export interface AshabFeraizRefRow {
  heir: string;
  arabic: string;
  shares: string;
  conditions: string;
  evidence: string;
}

export const ASHAB_FERAIZ_REFERENCE: AshabFeraizRefRow[] = [
  {
    heir: 'Koca (Zevc)',
    arabic: 'الزوج',
    shares: '1/2 veya 1/4',
    conditions: 'Murisin çocuğu/torunu yoksa 1/2; varsa 1/4 alır.',
    evidence: 'Nisâ Sûresi, 4/12',
  },
  {
    heir: 'Eş (Zevce)',
    arabic: 'الزوجة',
    shares: '1/4 veya 1/8',
    conditions: 'Murisin çocuğu/torunu yoksa 1/4; varsa 1/8 alır (birden fazlaysa paylaşılır).',
    evidence: 'Nisâ Sûresi, 4/12',
  },
  {
    heir: 'Baba (Eb)',
    arabic: 'الأب',
    shares: '1/6 · 1/6+Asabe · Asabe',
    conditions: 'Erkek fürû varsa 1/6; sadece kız fürû varsa 1/6 + kalan; fürû yoksa tam asabe.',
    evidence: 'Nisâ Sûresi, 4/11',
  },
  {
    heir: 'Anne (Ümm)',
    arabic: 'الأم',
    shares: '1/3 · 1/6 · Sülüs-i Bâkî',
    conditions:
      'Fürû veya 2+ kardeş (hacb edilseler bile) varsa 1/6; yoksa 1/3; Ömeriyyeteyn’de kalanın 1/3’ü.',
    evidence: 'Nisâ Sûresi, 4/11',
  },
  {
    heir: 'Kız Çocuk (Bint)',
    arabic: 'البنت',
    shares: '1/2 · 2/3 · Asabe (1:2)',
    conditions: 'Oğul yoksa tek kız 1/2, 2+ kız 2/3; oğul varsa 2:1 oranıyla asabe bi’l-gayr.',
    evidence: 'Nisâ Sûresi, 4/11',
  },
  {
    heir: 'Oğlun Kızı (Bintü’l-İbn)',
    arabic: 'بنت الابن',
    shares: '1/2 · 2/3 · 1/6 · Asabe',
    conditions: 'Oğul yoksa: öz kız yoksa kız gibi; 1 öz kız varsa 1/6; erkek torunla asabe.',
    evidence: 'Buhârî, Ferâiz, 12',
  },
  {
    heir: 'Öz Erkek Kardeş (Asabe)',
    arabic: 'الأخ الشقيق',
    shares: 'Asabe (2:1) · Müştereke',
    conditions:
      'Erkek fürû, baba (ve Hanefî’de dede) yoksa kalan terekeyi asabe olarak alır; Şâfiî/Mâlikî Müştereke’de 1/3’e ortak olur.',
    evidence: 'Nisâ Sûresi, 4/176',
  },
  {
    heir: 'Öz Kız Kardeş (5 Hâl)',
    arabic: 'الأخت الشقيقة',
    shares: '1/2 · 2/3 · Asabe · Ekderiyye',
    conditions:
      'Baba ve erkek fürû yoksa: tek 1/2, 2+ ise 2/3; öz erkekle asabe bi’l-gayr (1:2); kız çocukla asabe mea’l-gayr.',
    evidence: 'Nisâ Sûresi, 4/176',
  },
  {
    heir: 'Baba Bir Erkek Kardeş (Asabe)',
    arabic: 'الأخ لأب',
    shares: 'Asabe (2:1) · Ahü’l-Mübârek',
    conditions:
      'Öz erkek kardeş ve asabe öz kız kardeş yoksa kalanı alır; 2+ öz kız kardeş varken baba bir kız kardeşi düşmekten kurtarır.',
    evidence: 'Nisâ Sûresi, 4/176',
  },
  {
    heir: 'Baba Bir Kız Kardeş (6 Hâl)',
    arabic: 'الأخت لأب',
    shares: '1/2 · 2/3 · 1/6 · Asabe',
    conditions:
      'Öz erkek kardeş yoksa: tek öz kız kardeşin yanında 1/6 tekmile; öz kardeş yoksa 1/2–2/3; baba bir erkekle 1:2 asabe; kızla asabe mea’l-gayr.',
    evidence: 'Nisâ Sûresi, 4/176',
  },
  {
    heir: 'Anne Bir Erkek & Kız Kardeş',
    arabic: 'الإخوة لأم',
    shares: '1/6 veya 1/3 (1:1 Eşit)',
    conditions:
      'Fürû (kız dâhil), baba ve dede yoksa: tek kişi 1/6, 2+ kişi 1/3’te erkek–kadın tamamen eşit (1:1) paylaşır; öz kardeş onları hacbetmez.',
    evidence: 'Nisâ Sûresi, 4/12',
  },
  {
    heir: 'Sahih Dede',
    arabic: 'الجد الصحيح',
    shares: '1/6 · Asabe · Mukâseme',
    conditions:
      'Baba yoksa babanın yerine geçer; kardeşlerle ilişkide Hanefî (hacb) vs. Cumhur (mukâseme / muâdde / Ekderiyye).',
    evidence: 'İcmâ ve sahâbe tatbikatı',
  },
  {
    heir: 'Sahih Nine',
    arabic: 'الجدة الصحيحة',
    shares: '1/6',
    conditions: 'Anne hayatta değilse anneanne ve babaanne 1/6 hissesini paylaşır.',
    evidence: 'Ebû Dâvûd, Ferâiz, 5; İcmâ',
  },
];

export const TEREKE_TASFIYE_STEPS = [
  {
    step: '01',
    title: 'Techîz ve Tekfîn (Cenaze Masrafları)',
    detail:
      'Murisin vefatından defnine kadar örfe uygun ve israftan uzak zorunlu cenaze giderleri terekeden ilk sırada karşılanır.',
  },
  {
    step: '02',
    title: 'Borçların İfası (Kul ve Allah Hakları)',
    detail:
      'Rehinli alacaklar başta olmak üzere şahsî borçlar (ve Cumhur’a göre ödenmemiş zekât/keffâret borçları) terekeden eksiksiz ödenir.',
  },
  {
    step: '03',
    title: 'Üçte Bir (1/3) Sınırında Vasiyetin Tenfizi',
    detail:
      'Borçlardan arta kalan net terekenin en fazla üçte biri (1/3) oranında yabancıya yapılan meşru vasiyetler yerine getirilir.',
  },
  {
    step: '04',
    title: 'Kalan Sâfî Terekenin Vârisler Arasında Taksimi',
    detail:
      'Önce Ashâbü’l-Ferâiz, ardından Asabe (yoksa Redd), hiçbirinin bulunmaması hâlinde Zevü’l-Erhâm sırasıyla miras paylaştırılır.',
  },
];
