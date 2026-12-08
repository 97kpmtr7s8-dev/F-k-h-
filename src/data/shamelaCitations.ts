import { normalizeString } from './scholarlyTerms';

export interface ShamelaCitationLink {
  label: string;
  url: string;
  bookId?: string;
}

interface VerifiedShamelaSource {
  patterns: string[];
  label: string;
  url: string;
  bookId?: string;
}

/**
 * Verified Shamela.ws book URLs matching CLASSICAL_WORKS plus safe Shamela Arabic
 * search URLs for secondary classical references cited across meseleler.
 */
const VERIFIED_SHAMELA_SOURCES: VerifiedShamelaSource[] = [
  {
    patterns: ['el-mebsut', 'mebsut'],
    label: 'el-Mebsût (Shamela)',
    url: 'https://shamela.ws/book/5423',
    bookId: '5423',
  },
  {
    patterns: ['bedayiu', 'bedayi'],
    label: 'Bedâyiu’s-Sanâyi’ (Shamela)',
    url: 'https://shamela.ws/book/8183',
    bookId: '8183',
  },
  {
    patterns: ['el-hidaye', 'hidaye'],
    label: 'el-Hidâye (Shamela)',
    url: 'https://shamela.ws/book/11820',
    bookId: '11820',
  },
  {
    patterns: ['reddül-muhtar', 'reddul-muhtar', 'ibn abidin'],
    label: 'Reddü’l-Muhtâr (Shamela)',
    url: 'https://shamela.ws/book/21613',
    bookId: '21613',
  },
  {
    patterns: ['fethul-kadir', "fethu'l-kadir"],
    label: 'Fethu’l-Kadîr (Shamela)',
    url: 'https://shamela.ws/book/21744',
    bookId: '21744',
  },
  {
    patterns: ['el-bahrur-raik', "el-bahrü'r-raik", "bahrü'r-raik"],
    label: 'el-Bahrü’r-Râik (Shamela)',
    url: 'https://shamela.ws/book/12227',
    bookId: '12227',
  },
  {
    patterns: ['el-ihtiyar', 'mevsili'],
    label: 'el-İhtiyâr (Shamela)',
    url: 'https://shamela.ws/book/1066',
    bookId: '1066',
  },
  {
    patterns: ['mecelle'],
    label: 'Mecelle (Shamela)',
    url: 'https://shamela.ws/book/8502',
    bookId: '8502',
  },
  {
    patterns: ['el-umm', 'el-ümm'],
    label: 'el-Ümm (Shamela)',
    url: 'https://shamela.ws/book/1655',
    bookId: '1655',
  },
  {
    patterns: ['er-risale'],
    label: 'er-Risâle (Shamela)',
    url: 'https://shamela.ws/book/8180',
    bookId: '8180',
  },
  {
    patterns: ['el-mecmu'],
    label: 'el-Mecmû’ (Shamela)',
    url: 'https://shamela.ws/book/2186',
    bookId: '2186',
  },
  {
    patterns: ['el-havil-kebir', "el-havi'l-kebir", 'maverdi'],
    label: 'el-Hâvi’l-Kebîr (Shamela)',
    url: 'https://shamela.ws/book/6157',
    bookId: '6157',
  },
  {
    patterns: ['tuhfetul-muhtac', "tuhfetü'l-muhtac", 'heytemi'],
    label: 'Tuhfetü’l-Muhtâc (Shamela)',
    url: 'https://shamela.ws/book/9059',
    bookId: '9059',
  },
  {
    patterns: ['mugnil-muhtac', "mugni'l-muhtac", "muğni'l-muhtac", 'şirbini'],
    label: 'Muğni’l-Muhtâc (Shamela)',
    url: 'https://shamela.ws/book/11444',
    bookId: '11444',
  },
  {
    patterns: ['el-muvatta', 'muvatta'],
    label: 'el-Muvatta’ (Shamela)',
    url: 'https://shamela.ws/book/1699',
    bookId: '1699',
  },
  {
    patterns: ['el-mudevvene', 'el-müdevvene', 'müdevvene'],
    label: 'el-Müdevvene (Shamela)',
    url: 'https://shamela.ws/book/587',
    bookId: '587',
  },
  {
    patterns: ['bidayetul-muctehid', "bidayetü'l-müctehid", 'ibn rüşd'],
    label: 'Bidâyetü’l-Müctehid (Shamela)',
    url: 'https://shamela.ws/book/21739',
    bookId: '21739',
  },
  {
    patterns: ['mevahibul-celil', "mevahibü'l-celil", 'hattab'],
    label: 'Mevâhibü’l-Celîl (Shamela)',
    url: 'https://shamela.ws/book/569',
    bookId: '569',
  },
  {
    patterns: ['hasiyetud-desuki', 'desuki', 'derdir', "eş-şerhu'l-kebir"],
    label: 'Hâşiyetü’d-Desûkî (Shamela)',
    url: 'https://shamela.ws/book/21604',
    bookId: '21604',
  },
  {
    patterns: ['el-muvafakat', 'şatıbi'],
    label: 'el-Muvâfakât (Shamela)',
    url: 'https://shamela.ws/book/11435',
    bookId: '11435',
  },
  {
    patterns: ['el-mugni', 'el-muğni', 'ibn kudame'],
    label: 'el-Muğnî (Shamela)',
    url: 'https://shamela.ws/book/6910',
    bookId: '6910',
  },
  {
    patterns: ['el-furu', 'ibn müflih'],
    label: 'el-Fürû’ (Shamela)',
    url: 'https://shamela.ws/book/12052',
    bookId: '12052',
  },
  {
    patterns: ['el-insaf', 'merdavi'],
    label: 'el-İnsâf (Shamela)',
    url: 'https://shamela.ws/book/19228',
    bookId: '19228',
  },
  {
    patterns: ['kessaful-kina', "keşşafü'l-kına", 'buhuti'],
    label: 'Keşşâfü’l-Kınâ’ (Shamela)',
    url: 'https://shamela.ws/book/21642',
    bookId: '21642',
  },
  {
    patterns: ['zuhayli', 'zühayli', "el-fıkhu'l-islami"],
    label: 'el-Fıkhu’l-İslâmî (Shamela)',
    url: 'https://shamela.ws/book/384',
    bookId: '384',
  },
  {
    patterns: ['el-musannef', 'ibn ebi şeybe', 'ibn ebî şeybe', 'musannef ibn'],
    label: 'el-Musannef · İbn Ebî Şeybe (Shamela #9944)',
    url: 'https://shamela.ws/book/9944',
    bookId: '9944',
  },
  // Secondary classical works & Sahâbe âsâr collections linked via live Shamela Arabic search
  {
    patterns: ['abdürrezzak', 'abdurrezzak'],
    label: 'el-Musannef · Abdürrezzâk (Shamela’da Ara)',
    url: `https://shamela.ws/search?q=${encodeURIComponent('مصنف عبد الرزاق الصنعاني')}`,
  },
  {
    patterns: ['beyhaki', 'es-sünenü’l-kübra', "es-sünenü'l-kübrâ", 'sünenü’l-kübra'],
    label: 'es-Sünenü’l-Kübrâ · Beyhakî (Shamela’da Ara)',
    url: `https://shamela.ws/search?q=${encodeURIComponent('السنن الكبرى للبيهقي')}`,
  },
  {
    patterns: ["i'lamü'l-muvakkiin", 'i‘lâmü’l-muvakkiîn', 'ilamul-muvakkiin'],
    label: 'İ‘lâmü’l-Muvakkiîn (Shamela’da Ara)',
    url: `https://shamela.ws/search?q=${encodeURIComponent('إعلام الموقعين عن رب العالمين ابن القيم')}`,
  },
  {
    patterns: ['el-istizkar', 'istizkâr'],
    label: 'el-İstizkâr · İbn Abdilber (Shamela’da Ara)',
    url: `https://shamela.ws/search?q=${encodeURIComponent('الاستذكار ابن عبد البر')}`,
  },
  {
    patterns: ['kitabü’l-harac', "kitabü'l-harac", 'ebû yûsuf', 'ebu yusuf'],
    label: 'Kitâbü’l-Harâc · Ebû Yûsuf (Shamela’da Ara)',
    url: `https://shamela.ws/search?q=${encodeURIComponent('كتاب الخراج أبو يوسف')}`,
  },
  {
    patterns: ['el-icabe', 'zerkeşi', 'zerkeşî'],
    label: 'el-İcâbe · Zerkeşî (Shamela’da Ara)',
    url: `https://shamela.ws/search?q=${encodeURIComponent('الإجابة لإيراد ما استدركته عائشة على الصحابة')}`,
  },
  {
    patterns: ['el-muhalla', 'muhalla', 'ibn hazm'],
    label: 'el-Muhallâ (Shamela’da Ara)',
    url: `https://shamela.ws/search?q=${encodeURIComponent('المحلى بالآثار ابن حزم')}`,
  },
  {
    patterns: ["mecmuu'l-fetava", 'mecmuul-fetava', 'ibn teymiyye'],
    label: 'Mecmûu’l-Fetâvâ (Shamela’da Ara)',
    url: `https://shamela.ws/search?q=${encodeURIComponent('مجموع الفتاوى ابن تيمية')}`,
  },
  {
    patterns: ["ravzatü't-talibin", "ravdatü't-talibin"],
    label: 'Ravdatü’t-Tâlibîn (Shamela’da Ara)',
    url: `https://shamela.ws/search?q=${encodeURIComponent('روضة الطالبين النووي')}`,
  },
  {
    patterns: ["nihayetü'l-muhtac", 'remli'],
    label: 'Nihâyetü’l-Muhtâc (Shamela’da Ara)',
    url: `https://shamela.ws/search?q=${encodeURIComponent('نهاية المحتاج الرملي')}`,
  },
  {
    patterns: ["zadü'l-mead", 'ibn kayyim'],
    label: 'Zâdü’l-Meâd (Shamela’da Ara)',
    url: `https://shamela.ws/search?q=${encodeURIComponent('زاد المعاد ابن القيم')}`,
  },
  {
    patterns: ['ez-zehire', 'karafi'],
    label: 'ez-Zehîre (Shamela’da Ara)',
    url: `https://shamela.ws/search?q=${encodeURIComponent('الذخيرة القرافي')}`,
  },
  {
    patterns: ['el-kafi', 'ibn abdilber'],
    label: 'el-Kâfî (Shamela’da Ara)',
    url: `https://shamela.ws/search?q=${encodeURIComponent('الكافي في فقه أهل المدينة ابن عبد البر')}`,
  },
  {
    patterns: ['el-ezkar', 'şerhu sahihi müslim'],
    label: 'Nevevî Külliyatı (Shamela’da Ara)',
    url: `https://shamela.ws/search?q=${encodeURIComponent('النووي الأذكار')}`,
  },
];

export const MUSANNEF_SHAMELA_BOOK_URL = 'https://shamela.ws/book/9944';
export const MUSANNEF_SHAMELA_BOOK_ID = '9944';

/**
 * Resolves a classical source citation string (e.g. "Kâsânî, Bedâyiu’s-Sanâyi’, I, 270; Merğînânî, el-Hidâye, I, 65.")
 * into up to 2 verified Shamela.ws book/search links.
 */
export function resolveShamelaLinksForCitation(
  citationText: string,
  arabicTopicFallback?: string,
): ShamelaCitationLink[] {
  const norm = normalizeString(citationText);
  const matched: ShamelaCitationLink[] = [];
  const seenUrls = new Set<string>();

  for (const src of VERIFIED_SHAMELA_SOURCES) {
    if (src.patterns.some((p) => norm.includes(normalizeString(p)))) {
      if (!seenUrls.has(src.url)) {
        seenUrls.add(src.url);
        matched.push({ label: src.label, url: src.url, bookId: src.bookId });
        if (matched.length >= 2) break;
      }
    }
  }

  if (matched.length === 0) {
    const query = arabicTopicFallback?.trim() || citationText.trim();
    matched.push({
      label: 'Shamela.ws’de Ara',
      url: `https://shamela.ws/search?q=${encodeURIComponent(query)}`,
    });
  }

  return matched;
}

/**
 * Builds a live Shamela.ws Arabic search link for a mesele's Arabic topic heading.
 */
export function buildShamelaTopicUrl(arabicTitle: string): string {
  return `https://shamela.ws/search?q=${encodeURIComponent(arabicTitle.trim())}`;
}

/**
 * Builds a targeted Shamela.ws search URL for a specific chapter/narration in Musannef Ibn Abi Shaybah.
 */
export function buildMusannefShamelaSearchUrl(arabicKeywords: string): string {
  const cleaned = arabicKeywords.trim();
  const query = cleaned
    ? `ابن أبي شيبة ${cleaned}`
    : 'الكتاب المصنف في الأحاديث والآثار ابن أبي شيبة';
  return `https://shamela.ws/search?q=${encodeURIComponent(query)}`;
}
