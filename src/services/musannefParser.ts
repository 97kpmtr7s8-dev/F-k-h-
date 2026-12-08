import {
  MUSANNEF_ASAR_SECKISI,
  MUSANNEF_FIQH_BOOKS,
  resolveMusannefRefForOpinion,
  type MusannefAtharRecord,
  type MusannefKitabId,
  type ResolvedMusannefRef,
} from '../data/musannefIbnEbiSeybe';
import { SAHABE_PROFILES } from '../data/sahabeGorusleri';
import {
  buildMusannefShamelaSearchUrl,
  MUSANNEF_SHAMELA_BOOK_URL,
} from '../data/shamelaCitations';
import type { FiqhDomain, SahabeOpinion, SahabeProfile } from '../types/fiqh';

export type MusannefFilterMode =
  | 'all'
  | 'musannef-all'
  | 'musannef-verbatim';

export interface ParsedMusannefOpinionItem {
  sahabe: SahabeProfile;
  opinion: SahabeOpinion;
  musannefRef: ResolvedMusannefRef;
  kitabId: MusannefKitabId;
  hasDirectMusannefSource: boolean;
  hasVerbatimAthar: boolean;
  parsedIsnad: string[];
}

export interface ParsedShamelaNarration {
  id: string;
  narrationNumber?: string;
  kitabAr?: string;
  babAr?: string;
  detectedSahabeId?: string;
  detectedSahabeName: string;
  isnadChain: string[];
  isnadRaw: string;
  matnAr: string;
  domain: FiqhDomain;
  kitabId: MusannefKitabId;
  kitabTr: string;
  shamelaBookUrl: string;
  shamelaSearchUrl: string;
}

export interface MusannefParserStats {
  totalOpinions: number;
  directMusannefCount: number;
  verbatimAtharCount: number;
  byKitab: Record<MusannefKitabId, number>;
}

const DIRECT_MUSANNEF_REGEX = /İbn\s+Ebî\s+Şeybe|el-Musannef/i;

const KITAB_TITLE_TO_ID = new Map<string, MusannefKitabId>(
  MUSANNEF_FIQH_BOOKS.map((b) => [b.kitabTr, b.id]),
);

const ARABIC_SAHABE_DETECTORS: {
  id: string;
  name: string;
  patterns: RegExp[];
}[] = [
  {
    id: 'hz-omer',
    name: 'Hz. Ömer b. el-Hattâb',
    patterns: [
      /عمر\s+بن\s+الخطاب/,
      /(?:عن|قال|قضي)\s+عمر(?=\s|$|[،,:؛.«»])/,
    ],
  },
  {
    id: 'hz-ali',
    name: 'Hz. Ali b. Ebî Tâlib',
    patterns: [
      /علي\s+بن\s+ابي\s+طالب/,
      /(?:عن|قال|قضي)\s+علي(?=\s|$|[،,:؛.«»])/,
    ],
  },
  {
    id: 'hz-aise',
    name: 'Hz. Âişe bint Ebî Bekir',
    patterns: [/عائشه/],
  },
  {
    id: 'ibn-mesud',
    name: 'Abdullah b. Mes‘ûd',
    patterns: [
      /عبد\s*الله\s+بن\s+مسعود/,
      /ابن\s+مسعود/,
      /عن\s+عبد\s*الله(?=\s+(?:قال|انه|كان)|$|[،,:؛.])/,
    ],
  },
  {
    id: 'ibn-omer',
    name: 'Abdullah b. Ömer',
    patterns: [/عبد\s*الله\s+بن\s+عمر/, /ابن\s+عمر/],
  },
  {
    id: 'ibn-abbas',
    name: 'Abdullah b. Abbâs',
    patterns: [/عبد\s*الله\s+بن\s+عباس/, /ابن\s+عباس/],
  },
  {
    id: 'zeyd-bin-sabit',
    name: 'Zeyd b. Sâbit',
    patterns: [/زيد\s+بن\s+ثابت/, /عن\s+زيد(?=\s|$|[،,:؛.«»])/],
  },
  {
    id: 'hz-ebubekir',
    name: 'Hz. Ebû Bekir es-Sıddîk',
    patterns: [/ابو\s+بكر/, /ابي\s+بكر/],
  },
  {
    id: 'hz-osman',
    name: 'Hz. Osman b. Affân',
    patterns: [
      /عثمان\s+بن\s+عفان/,
      /(?:عن|قال|قضي)\s+عثمان(?=\s|$|[،,:؛.«»])/,
    ],
  },
  {
    id: 'muaz-bin-cebel',
    name: 'Muâz b. Cebel',
    patterns: [/معاذ\s+بن\s+جبل/, /عن\s+معاذ(?=\s|$|[،,:؛.«»])/],
  },
  {
    id: 'ebu-hureyre',
    name: 'Ebû Hüreyre ed-Devsî',
    patterns: [/ابو\s+هريره/, /ابي\s+هريره/],
  },
];

/** Remove Arabic diacritics (hareke/tashkil) for reliable matching */
function stripArabicDiacritics(text: string): string {
  return text
    .replace(/[\u064B-\u065F\u0670\u06D6-\u06ED]/g, '')
    .replace(/[أإآ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي');
}

function classifyArabicKitab(text: string): { kitabId: MusannefKitabId; domain: FiqhDomain } {
  const norm = stripArabicDiacritics(text);
  if (/فرايض|ميراث|جد|اخوه|عول|كلاله|ارحام|وصيه|يرث/.test(norm)) {
    return { kitabId: 'feraiz', domain: 'Miras Hukuku' };
  }
  if (/طلاق|عده|خلع|ايلاء|قروء|مطلقه|رجعه/.test(norm)) {
    return { kitabId: 'talak', domain: 'Aile Hukuku' };
  }
  if (/نكاح|مهر|صداق|ولي|رضاع|نفقه/.test(norm)) {
    return { kitabId: 'nikah', domain: 'Aile Hukuku' };
  }
  if (/زكاه|صدقه|حلي|يتيم|عشر|فطر/.test(norm)) {
    return { kitabId: 'zekat', domain: 'Muamelat' };
  }
  if (/صيام|صوم|رمضان|فجر|جنب|فديه/.test(norm)) {
    return { kitabId: 'siyam', domain: 'İbadet' };
  }
  if (/حج|عمره|مناسك|احرام|طواف|منى/.test(norm)) {
    return { kitabId: 'menasik', domain: 'İbadet' };
  }
  if (/طهار|وضوء|غسل|مسح|تيمم|ماء|نجاس|حيض/.test(norm)) {
    return { kitabId: 'taharat', domain: 'İbadet' };
  }
  if (/صلاه|صلوات|ركوع|رفع اليدين|قصر|جمع|جنايز|ميت|تراويح/.test(norm)) {
    return { kitabId: 'salavat', domain: 'İbadet' };
  }
  if (/حد|حدود|قطع|سرقه|خمر|شبهات|قصاص|ديه/.test(norm)) {
    return { kitabId: 'hudud-diyat', domain: 'Usûl & Metodoloji' };
  }
  return { kitabId: 'buyu-akdiye', domain: 'Muamelat' };
}

function resolveKitabId(ref: ResolvedMusannefRef): MusannefKitabId {
  if (ref.matchedAthar) return ref.matchedAthar.kitabId;
  return KITAB_TITLE_TO_ID.get(ref.kitabTr) ?? 'buyu-akdiye';
}

/**
 * Sample raw Shamela.ws (#9944) excerpts from Ibn Abi Shaybah's al-Musannaf
 * so researchers can test the parser with authentic classical formatting.
 */
export const SHAMELA_SAMPLE_EXCERPTS: {
  id: string;
  label: string;
  rawText: string;
}[] = [
  {
    id: 'sample-omer-talak-hudud',
    label: 'Örnek 1: Hz. Ömer & İbn Mes‘ûd (Hudûd ve Talâk)',
    rawText: `كتاب الحدود
باب في الرجل يسرق في المجاعة
28895 - حَدَّثَنَا وَكِيعٌ، عَنْ سُفْيَانَ، عَنْ هِشَامِ بْنِ عُرْوَةَ، عَنْ يَحْيَى بْنِ عَبْدِ الرَّحْمَنِ بْنِ حَاطِبٍ، عَنْ عُمَرَ قَالَ: «لَا قَطْعَ فِي عِذْقٍ وَلَا فِي عَامِ سَنَةٍ».

كتاب الطلاق
باب في الحامل المتوفى عنها زوجها
19112 - حَدَّثَنَا ابْنُ إِدْرِيسَ، عَنْ إِسْمَاعِيلَ بْنِ أَبِي خَالِدٍ، عَنِ الشَّعْبِيِّ، عَنْ مَسْرُوقٍ، عَنْ عَبْدِ اللَّهِ بْنِ مَسْعُودٍ قَالَ: «مَنْ شَاءَ بَاهَلْتُهُ أَنَّ سُورَةَ النِّسَاءِ الْقُصْرَى نَزَلَتْ بَعْدَ الْبَقَرَةِ».`,
  },
  {
    id: 'sample-feraiz-zekat',
    label: 'Örnek 2: Zeyd b. Sâbit & Hz. Âişe (Ferâiz ve Zekât)',
    rawText: `كتاب الفرائض
باب قول زيد بن ثابت في الجد مع الإخوة
31104 - حَدَّثَنَا هُشَيْمٌ، عَنْ يَحْيَى بْنِ سَعِيدٍ، عَنْ سَعِيدِ بْنِ الْمُسَيَّبِ، عَنْ زَيْدِ بْنِ ثَابِتٍ قَالَ: «يُقَاسِمُ الْجَدُّ الْإِخْوَةَ مَا كَانَتِ الْمُقَاسَمَةُ خَيْرًا لَهُ مِنَ الثُّلُثِ».

كتاب الزكاة
باب من قال ليس في الحلي زكاة
10248 - حَدَّثَنَا ابْنُ عُلَيَّةَ، عَنْ أَيُّوبَ، عَنِ الْقَاسِمِ بْنِ مُحَمَّدٍ، عَنْ عَائِشَةَ أَنَّهَا كَانَتْ تَلِي بَنَاتِ أَخِيهَا يَتَامَى فِي حَجْرِهَا، لَهُنَّ الْحُلِيُّ، فَلَا تُخْرِجُ مِنْ حُلِيِّهِنَّ الزَّكَاةَ.`,
  },
];

/**
 * MusannefParser Service
 *
 * Parses, indexes, and filters Sahâbe narrations (mevkûfât) from
 * Ibn Abi Shaybah's al-Musannaf (Shamela.ws #9944), supporting both
 * the structured application catalog and raw Shamela.ws Arabic text excerpts.
 */
export class MusannefParser {
  private static cachedCatalog: ParsedMusannefOpinionItem[] | null = null;

  /**
   * Splits a formatted or Arabic isnad string into an ordered array of transmitters (râvîler).
   */
  static parseIsnadChain(isnadText: string): string[] {
    if (!isnadText.trim()) return [];

    // Structured Turkish/archival arrow chain: "İbn Ebî Şeybe ← Vekî‘ ← ..."
    if (isnadText.includes('←')) {
      return isnadText
        .split('←')
        .map((s) => s.trim())
        .filter(Boolean);
    }

    // Raw Arabic isnad chain: "حدثنا وكيع، عن سفيان، عن..."
    const normalized = isnadText
      .replace(/^[\d٠-٩]+\s*[-–.)]\s*/, '')
      .replace(/،/g, ' ')
      .replace(
        /\s*(?:قَالَ|قَالَتْ|قال|قالت|يَقُولُ|يقول|قَضَى|قضى|كَانَ|كان|أَنَّهُ|أَنَّهَا|أنه|أنها)\s*:?\s*$/,
        '',
      )
      .replace(/\s+/g, ' ')
      .trim();

    const tokens = normalized
      .split(/(?:^|\s)(?:حَدَّثَنَا|حدثنا|ثنا|أَخْبَرَنَا|أخبرنا|أَنْبَأَنَا|أنبأنا|عَنْ|عَنِ|عن)\s+/u)
      .map((s) => s.replace(/^[\s،,.:؛-]+|[\s،,.:؛-]+$/g, '').trim())
      .filter((s) => s.length >= 2);

    return tokens.length > 0 ? ['İbn Ebî Şeybe', ...tokens] : [normalized];
  }

  /**
   * Builds and caches the indexed Musannef metadata for every Sahâbe opinion in the catalog.
   */
  static extractCatalogOpinions(): ParsedMusannefOpinionItem[] {
    if (this.cachedCatalog) return this.cachedCatalog;

    const items: ParsedMusannefOpinionItem[] = [];
    for (const sahabe of SAHABE_PROFILES) {
      for (const opinion of sahabe.opinions) {
        const musannefRef = resolveMusannefRefForOpinion(opinion);
        const kitabId = resolveKitabId(musannefRef);
        const hasVerbatimAthar = Boolean(musannefRef.matchedAthar);
        const hasDirectMusannefSource =
          hasVerbatimAthar || DIRECT_MUSANNEF_REGEX.test(opinion.classicalSource);
        const parsedIsnad = musannefRef.matchedAthar
          ? this.parseIsnadChain(musannefRef.matchedAthar.isnadSummary)
          : [];

        items.push({
          sahabe,
          opinion,
          musannefRef,
          kitabId,
          hasDirectMusannefSource,
          hasVerbatimAthar,
          parsedIsnad,
        });
      }
    }

    this.cachedCatalog = items;
    return items;
  }

  /**
   * Returns a parsed Musannef record for a single opinion.
   */
  static parseOpinion(
    sahabe: SahabeProfile,
    opinion: SahabeOpinion,
  ): ParsedMusannefOpinionItem {
    const found = this.extractCatalogOpinions().find(
      (item) => item.opinion.id === opinion.id,
    );
    if (found) return found;

    const musannefRef = resolveMusannefRefForOpinion(opinion);
    const kitabId = resolveKitabId(musannefRef);
    const hasVerbatimAthar = Boolean(musannefRef.matchedAthar);
    return {
      sahabe,
      opinion,
      musannefRef,
      kitabId,
      hasDirectMusannefSource:
        hasVerbatimAthar || DIRECT_MUSANNEF_REGEX.test(opinion.classicalSource),
      hasVerbatimAthar,
      parsedIsnad: musannefRef.matchedAthar
        ? this.parseIsnadChain(musannefRef.matchedAthar.isnadSummary)
        : [],
    };
  }

  /**
   * Filters catalog opinions according to the selected Musannef filter mode & optional Kitâb filter.
   */
  static filterCatalog(
    items: ParsedMusannefOpinionItem[],
    mode: MusannefFilterMode,
    kitabFilter: 'all' | MusannefKitabId = 'all',
  ): ParsedMusannefOpinionItem[] {
    return items.filter((item) => {
      if (mode === 'musannef-all' && !item.hasDirectMusannefSource) return false;
      if (mode === 'musannef-verbatim' && !item.hasVerbatimAthar) return false;
      if (mode !== 'all' && kitabFilter !== 'all' && item.kitabId !== kitabFilter) {
        return false;
      }
      return true;
    });
  }

  /**
   * Computes live counts across the catalog for the Musannef filter toolbar.
   */
  static getStats(items?: ParsedMusannefOpinionItem[]): MusannefParserStats {
    const source = items ?? this.extractCatalogOpinions();
    const byKitab: Record<MusannefKitabId, number> = {
      taharat: 0,
      salavat: 0,
      zekat: 0,
      siyam: 0,
      menasik: 0,
      nikah: 0,
      talak: 0,
      'buyu-akdiye': 0,
      'hudud-diyat': 0,
      feraiz: 0,
    };

    let directMusannefCount = 0;
    let verbatimAtharCount = 0;

    for (const item of source) {
      if (item.hasDirectMusannefSource) {
        directMusannefCount += 1;
        byKitab[item.kitabId] = (byKitab[item.kitabId] ?? 0) + 1;
      }
      if (item.hasVerbatimAthar) {
        verbatimAtharCount += 1;
      }
    }

    return {
      totalOpinions: source.length,
      directMusannefCount,
      verbatimAtharCount,
      byKitab,
    };
  }

  /**
   * Returns all curated verbatim Arabic+Turkish Musannef athar records with parsed isnad arrays.
   */
  static getCuratedAtharWithIsnads(): (MusannefAtharRecord & { parsedIsnad: string[] })[] {
    return MUSANNEF_ASAR_SECKISI.map((rec) => ({
      ...rec,
      parsedIsnad: this.parseIsnadChain(rec.isnadSummary),
    }));
  }

  /**
   * Parses raw Arabic text copied from Shamela.ws (#9944 - Musannef Ibn Abi Shaybah)
   * into structured Sahâbe kavil entries with narration numbers, kitâb/bâb headers,
   * split isnad chains, detected Companion, and Arabic matn.
   */
  static parseRawShamelaText(rawText: string): ParsedShamelaNarration[] {
    const lines = rawText
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean);

    const results: ParsedShamelaNarration[] = [];
    let currentKitabAr = '';
    let currentBabAr = '';

    for (let i = 0; i < lines.length; i += 1) {
      const line = lines[i];
      const norm = stripArabicDiacritics(line);

      // Detect Kitâb heading line
      if (/^\[?\s*كتاب\s+/.test(norm) && line.length < 90) {
        currentKitabAr = line.replace(/^\[|\]$/g, '').trim();
        continue;
      }

      // Detect Bâb heading line
      if (/^\[?\s*(?:باب|في|من قال|ما قالوا)\s+/.test(norm) && !/^\d/.test(line) && line.length < 120) {
        currentBabAr = line.replace(/^\[|\]$/g, '').trim();
        continue;
      }

      // Treat remaining substantive lines as narration blocks (with optional leading narration number)
      const numMatch = line.match(/^([0-9٠-٩]{1,6})\s*[-–.)]\s*(.+)$/);
      const narrationNumber = numMatch?.[1];
      const body = (numMatch?.[2] ?? line).trim();
      if (body.length < 12) continue;

      // Split isnad vs matn around classical quotation triggers ("قال:", "قالت:", "أنه", "أنها", «...»)
      let isnadRaw = '';
      let matnAr = body;

      const splitMatch = body.match(
        /^(.+?(?:قَالَ|قَالَتْ|قال|قالت|يَقُولُ|يقول|قَضَى|قضى|كَانَ|كان|أَنَّهُ|أَنَّهَا|أنه|أنها)\s*:?)\s*(.+)$/,
      );
      if (splitMatch) {
        isnadRaw = splitMatch[1].trim();
        matnAr = splitMatch[2].trim();
      }

      const combinedForDetection = `${currentKitabAr} ${currentBabAr} ${body}`;
      const normCombined = stripArabicDiacritics(combinedForDetection);

      // Detect Companion
      let detectedSahabeId: string | undefined;
      let detectedSahabeName = 'Sahâbî / Selef Kavli';
      for (const detector of ARABIC_SAHABE_DETECTORS) {
        if (detector.patterns.some((re) => re.test(normCombined))) {
          detectedSahabeId = detector.id;
          detectedSahabeName = detector.name;
          break;
        }
      }

      const { kitabId, domain } = classifyArabicKitab(combinedForDetection);
      const kitabMeta = MUSANNEF_FIQH_BOOKS.find((b) => b.id === kitabId);
      const isnadChain = isnadRaw ? this.parseIsnadChain(isnadRaw) : [];

      const searchSnippet = stripArabicDiacritics(matnAr)
        .replace(/[«»"'.،:؛]/g, '')
        .split(/\s+/)
        .slice(0, 6)
        .join(' ');

      results.push({
        id: `parsed-msn-${i + 1}-${narrationNumber ?? 'raw'}`,
        narrationNumber,
        kitabAr: currentKitabAr || kitabMeta?.kitabAr,
        babAr: currentBabAr || undefined,
        detectedSahabeId,
        detectedSahabeName,
        isnadChain,
        isnadRaw,
        matnAr,
        domain,
        kitabId,
        kitabTr: kitabMeta?.kitabTr ?? 'el-Musannef',
        shamelaBookUrl: MUSANNEF_SHAMELA_BOOK_URL,
        shamelaSearchUrl: buildMusannefShamelaSearchUrl(searchSnippet || currentBabAr || currentKitabAr),
      });
    }

    return results;
  }
}
