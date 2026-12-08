import { MADHHAB_META } from './meseleler';
import type { FiqhMesele, MadhhabId } from '../types/fiqh';

export type FatwaPeriodId = 'klasik' | 'orta' | 'osmanli' | 'modern';

export type FatwaStanceBand = 'azimet' | 'dengeli' | 'teysir';

export interface FatwaEraPoint {
  id: FatwaPeriodId;
  order: number;
  eraLabel: string;
  shortEraLabel: string;
  hijriSpan: string;
  miladiSpan: string;
  /** Qualitative vertical coordinate (0 = strong Azîmet/İhtiyat, 50 = Dengeli, 100 = strong Teysîr/Maslahat) */
  generalPosition: number;
  hanefiPosition: number;
  cumhurPosition: number;
  stanceBand: FatwaStanceBand;
  stanceLabel: string;
  prevailingFatwa: string;
  turningFactor: string;
  dominantAuthorities: string;
  keySource: string;
}

export interface TarihselFetvaEgilimiData {
  meseleCode: string;
  meseleTitle: string;
  trendDirection: 'teysire-yonelim' | 'ihtiyata-yonelim' | 'istikrarli' | 'dengelenme';
  trendLabel: string;
  trendSummary: string;
  startBandLabel: string;
  endBandLabel: string;
  eras: FatwaEraPoint[];
}

const BAND_LABELS: Record<FatwaStanceBand, string> = {
  azimet: 'İhtiyat ve Azîmet Ağırlıklı',
  dengeli: 'Dengeli ve Şartlı Tatbikat',
  teysir: 'Teysîr ve Maslahat Ağırlıklı',
};

function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, Math.round(val)));
}

function positionToBand(pos: number): FatwaStanceBand {
  if (pos <= 36) return 'azimet';
  if (pos >= 64) return 'teysir';
  return 'dengeli';
}

function firstSentence(text: string, maxLen = 190): string {
  const cleaned = text.trim().replace(/\s+/g, ' ');
  if (!cleaned) return '';
  const match = cleaned.match(/^(.+?[.!?])(?:\s|$)/);
  const candidate = match && match[1].length >= 26 ? match[1] : cleaned;
  if (candidate.length <= maxLen) return candidate;
  const cut = candidate.slice(0, maxLen - 1);
  const lastSpace = cut.lastIndexOf(' ');
  return `${cut.slice(0, lastSpace > 80 ? lastSpace : maxLen - 1)}…`;
}

/**
 * Evaluates a text's qualitative lean on the Azîmet/İhtiyat (low) <-> Teysîr/Maslahat (high) axis.
 * Uses Turkish-safe stem patterns (avoiding ASCII \b breakage around ç/ğ/ı/ö/ş/ü/â/î/û).
 */
function evaluateStanceSignal(text: string): number {
  const lower = text.toLocaleLowerCase('tr');
  let score = 50;

  // Teysîr / Facilitation / Maslahat / Örf / Modern Practicality stems
  const teysirStems = [
    /(ruhsat|teys[iî]r|kolayl|esnek|serbest|m[uü]bah|caizdir|c[aâ]izdir|ge[cç]erlidir|sahihtir|bozmaz|gerekmez|muaft[ıi]r|yeterlidir)/g,
    /(istihsan|maslahat|örf|team[uü]l|um[uû]m[üu]['’]?l-belv|h[aâ]cet|zaruret|ihtiya[cç]|köpr[uü]|destek|genişlet|modern|dijital|kurumsal|kanunlaştır|benimsen|uygulanmakta|tercih edil)/g,
  ];
  for (const re of teysirStems) {
    const count = (lower.match(re) ?? []).length;
    score += Math.min(28, count * 8);
  }

  // Azîmet / Strictness / Precautionary / Prohibitive stems
  const azimetStems = [
    /(haramd[ıi]r|haram\s|b[aâ]t[ıi]l|f[aâ]sid|f[aâ]sit|ge[cç]ersiz|yasak|caiz de[gğ]il|c[aâ]iz de[gğ]il|sahih de[gğ]il|men edil|bozulur|bozar|m[uü]n['’]?akid olmaz)/g,
    /(az[iî]met|vaciptir|v[aâ]ciptir|farzd[ıi]r|zorunlu|kesin şart|[şs]artt[ıi]r|r[uü]k[uü]n|ihtiyat|sedd-i\s*zer|tahr[iî]men|s[ıi]k[ıi]|kat[ıi]|tevk[iî]f[iî]|engel|k[ıi]s[ıi]tla)/g,
  ];
  for (const re of azimetStems) {
    const count = (lower.match(re) ?? []).length;
    score -= Math.min(30, count * 8);
  }

  // Explicit conditional phrasing moderates extreme positions slightly toward the balanced band
  if (
    /(şart[ıi]yla|kay[ıi]tl[ıi]|belirli [şs]art|s[ıi]n[ıi]rl[ıi] olarak|ayr[ıi]m yapar|mevkuf|ask[ıi]da|icazet)/.test(
      lower,
    )
  ) {
    score = score * 0.78 + 50 * 0.22;
  }

  return clamp(score, 12, 88);
}

function extractAuthorsFromSources(mesele: FiqhMesele, schools: MadhhabId[]): string {
  const names: string[] = [];
  const seen = new Set<string>();
  for (const id of schools) {
    const src = mesele.opinions[id].classicalSource;
    const segments = src.split(';');
    for (const seg of segments) {
      const author = seg.split(',')[0]?.trim();
      if (author && author.length >= 3 && author.length <= 32 && !seen.has(author)) {
        seen.add(author);
        names.push(author);
      }
      if (names.length >= 3) break;
    }
    if (names.length >= 3) break;
  }
  return names.length > 0 ? names.join(', ') : 'Dört Mezhep Müellifleri';
}

function detectModernInstitutions(contemporaryNote: string): string {
  const lower = contemporaryNote.toLocaleLowerCase('tr');
  const insts: string[] = [];
  if (/diyanet|diyk|din\s+işleri\s+yüksek\s+kurulu/.test(lower)) {
    insts.push('Din İşleri Yüksek Kurulu (DİYK)');
  }
  if (/islam\s+fıkıh\s+akademi|mecma|oic|iifa/.test(lower)) {
    insts.push('İslam Fıkıh Akademisi (IIFA)');
  }
  if (/aaoifi|katılım\s+finans|katılım\s+banka/.test(lower)) {
    insts.push('AAOIFI ve Katılım Finans Kurulları');
  }
  if (/aile\s+kanun|hukuk-ı\s+aile|medeni\s+kanun|mısır|suriye|ürdün/.test(lower)) {
    insts.push('Çağdaş İslam Aile Kanunları');
  }
  if (/avrupa\s+fetva|ecfr/.test(lower)) {
    insts.push('Avrupa Fetva ve Araştırma Konseyi');
  }
  if (insts.length === 0) {
    insts.push('İslam Fıkıh Akademisi, DİYK ve Çağdaş Fıkıh Heyetleri');
  }
  return insts.slice(0, 2).join(' · ');
}

export function buildTarihselFetvaEgilimi(
  mesele: FiqhMesele,
): TarihselFetvaEgilimiData {
  const hanefiBase = evaluateStanceSignal(
    `${mesele.opinions.hanefi.rulingSummary} ${mesele.opinions.hanefi.reasoning}`,
  );
  const safiiBase = evaluateStanceSignal(
    `${mesele.opinions.safii.rulingSummary} ${mesele.opinions.safii.reasoning}`,
  );
  const malikiBase = evaluateStanceSignal(
    `${mesele.opinions.maliki.rulingSummary} ${mesele.opinions.maliki.reasoning}`,
  );
  const hanbeliBase = evaluateStanceSignal(
    `${mesele.opinions.hanbeli.rulingSummary} ${mesele.opinions.hanbeli.reasoning}`,
  );

  const cumhurClassical = clamp((safiiBase + malikiBase + hanbeliBase) / 3, 12, 88);
  const generalClassical = clamp((hanefiBase + safiiBase + malikiBase + hanbeliBase) / 4, 12, 88);

  // Era 2: Orta Dönem (H. V–IX. Asır — Şerh, Tahrîr ve Müteahhirûn Tercihleri)
  const fullReasoning = `${mesele.introProse} ${mesele.opinions.hanefi.reasoning} ${mesele.opinions.maliki.reasoning} ${mesele.opinions.safii.reasoning} ${mesele.opinions.hanbeli.reasoning}`.toLocaleLowerCase('tr');
  const hasLateTeysirDrivers =
    /(örf|um[uû]m[üu]['’]?l-belv|zaruret|maslahat|istihsan|kolayl|teys[iî]r|h[aâ]cet)/.test(
      fullReasoning,
    );
  const hasStrictDrivers =
    /(sedd-i\s*zer|ihtiyat|suistimal|h[iî]le|fitne|tevk[iî]f[iî])/.test(fullReasoning);

  const ortaShift =
    mesele.consensusStatus === 'İttifakla Sabit'
      ? 0
      : hasLateTeysirDrivers && !hasStrictDrivers
        ? 8
        : hasStrictDrivers && !hasLateTeysirDrivers
          ? -7
          : mesele.domain === 'Muamelat'
            ? 6
            : mesele.domain === 'İbadet'
              ? -3
              : 3;

  const generalOrta = clamp(generalClassical + ortaShift, 12, 88);
  const hanefiOrta = clamp(
    hanefiBase + (mesele.domain === 'Muamelat' || hasLateTeysirDrivers ? 7 : ortaShift),
    12,
    88,
  );
  const cumhurOrta = clamp(
    cumhurClassical + (hasStrictDrivers ? -6 : Math.round(ortaShift * 0.7)),
    12,
    88,
  );

  // Era 3: Osmanlı & Kanunlaştırma Dönemi (H. X–XIII. Asır — Şeyhülislâmlık, Mecelle, 1917 HAK)
  const osmanliDomainShift =
    mesele.consensusStatus === 'İttifakla Sabit'
      ? 0
      : mesele.domain === 'Muamelat'
        ? 9
        : mesele.domain === 'Aile Hukuku'
          ? 10
          : mesele.domain === 'Güncel Meseleler'
            ? 8
            : mesele.domain === 'Usûl & Metodoloji'
              ? 5
              : 1;

  const generalOsmanli = clamp(generalOrta + osmanliDomainShift, 14, 88);
  const hanefiOsmanli = clamp(
    hanefiOrta + (mesele.domain === 'Muamelat' ? 8 : mesele.domain === 'Aile Hukuku' ? 6 : 2),
    14,
    88,
  );
  const cumhurOsmanli = clamp(
    cumhurOrta + (mesele.domain === 'Aile Hukuku' ? 9 : Math.round(osmanliDomainShift * 0.6)),
    14,
    88,
  );

  // Era 4: Modern / Çağdaş Dönem (H. XIV–XV. Asır — Kurumsal Fetva Heyetleri)
  const modernSignal = evaluateStanceSignal(mesele.contemporaryNote);
  const generalModern =
    mesele.consensusStatus === 'İttifakla Sabit'
      ? clamp(Math.round(generalClassical * 0.6 + modernSignal * 0.4), 12, 88)
      : clamp(Math.round(generalOsmanli * 0.25 + modernSignal * 0.75), 12, 90);

  const hanefiModern = clamp(
    Math.round(hanefiOsmanli * 0.35 + generalModern * 0.65),
    12,
    90,
  );
  const cumhurModern = clamp(
    Math.round(cumhurOsmanli * 0.35 + generalModern * 0.65),
    12,
    90,
  );

  const klasikBand = positionToBand(generalClassical);
  const ortaBand = positionToBand(generalOrta);
  const osmanliBand = positionToBand(generalOsmanli);
  const modernBand = positionToBand(generalModern);

  const classicalAuthors = extractAuthorsFromSources(mesele, [
    'hanefi',
    'safii',
    'maliki',
    'hanbeli',
  ]);
  const modernActors = detectModernInstitutions(mesele.contemporaryNote);

  const osmanliContextByDomain: Record<
    FiqhMesele['domain'],
    { fatwa: string; factor: string; authorities: string; source: string }
  > = {
    Muamelat: {
      fatwa:
        'Osmanlı fetva mecmuaları ve Mecelle-i Ahkâm-ı Adliyye ile ticari örf ve işlem güvenliğini gözeten müftâ bih tercihler kanunlaştırıldı.',
      factor:
        'Ticari sözleşmelerin standartlaşması, "Âdet muhakkemdir" ve "Hâcet zaruret menzilesindedir" kaidelerinin yargıda kurumsallaşması.',
      authorities: 'Ebüssuûd Efendi, İbn Âbidîn, Ahmed Cevdet Paşa (Mecelle Cemiyeti)',
      source: 'Mecelle-i Ahkâm-ı Adliyye (1869–1876); İbn Âbidîn, Reddü’l-Muhtâr',
    },
    'Aile Hukuku': {
      fatwa:
        'Klasik Hanefî uygulamanın yanında, aile içi zararı önlemek amacıyla 1917 Hukûk-ı Âile Kararnâmesi’yle Mâlikî ve Hanbelî ruhsatlarına kapı aralandı.',
      factor:
        'Evlilik birliğinin korunması, kadının mağduriyetinin giderilmesi ve kazâî denetimin (tefrîk/şart) güçlendirilmesi ihtiyacı.',
      authorities: 'Osmanlı Meşîhat Makamı, İbn Âbidîn, Hukûk-ı Âile Komisyonu',
      source: '1917 Hukûk-ı Âile Kararnâmesi; Ömer Nasuhi Bilmen, Istılâhât-ı Fıkhiyye Kamusu',
    },
    'Miras Hukuku': {
      fatwa:
        'Osmanlı kassâmlık mahkemeleri ve şer’iyye sicillerinde es-Sirâciyye şerhleri esas alınırken, maraz-ı mevt tasarrufları Mecelle maddeleriyle disiplin altına alındı.',
      factor:
        'Kur’ânî farz paylarının muhafazası ile yetim, kadın ve uzak akrabaların (zevü’l-erhâm) tereke haklarının yargısal güvenceye bağlanması.',
      authorities: 'Secâvendî geleneği, Seyyid Şerîf Cürcânî, İbn Âbidîn, Osmanlı Kassâm Kadıları',
      source: 'es-Sirâciyye ve Şerhü’s-Sirâciyye; İbn Âbidîn, Reddü’l-Muhtâr (Kitâbü’l-Ferâiz)',
    },
    İbadet: {
      fatwa:
        'İbadetlerde tevkîfîlik ilkesi titizlikle korunurken, zaruret ve şehirleşme kaynaklı kolaylıklar müteahhirûn hâşiyeleriyle belirginleştirildi.',
      factor:
        'Hac, yolculuk ve cami uygulamalarında mezhep içi müftâ bih görüşün istikrarlı biçimde fetvaya esas alınması.',
      authorities: 'İbn Nüceym, İbn Âbidîn, Desûkî, Buhûtî',
      source: 'Reddü’l-Muhtâr; Hâşiyetü’d-Desûkî; Keşşâfü’l-Kınâ’',
    },
    'Usûl & Metodoloji': {
      fatwa:
        'Usûl tartışmaları küllî kaideler (Mecelle’nin ilk 100 maddesi) ve tahrîr-i mezhep ilkeleri etrafında sistematik yargı ölçütlerine dönüştürüldü.',
      factor:
        'Farklı mezhep kavilleri arasında delil gücü ve zamanın maslahatına göre tercîh yapma ihtiyacının artması.',
      authorities: 'İbn Nüceym, Hâdimî, Ahmed Cevdet Paşa, Ali Haydar Efendi',
      source: 'el-Eşbâh ve’n-Nezâir; Mecelle-i Ahkâm-ı Adliyye Mukaddimesi',
    },
    'Güncel Meseleler': {
      fatwa:
        'Geç dönem fetva kurulları ve Meşîhat fetvaları, yeni ortaya çıkan sosyal ve iktisadî olguları kıyas, örf ve maslahat çerçevesinde değerlendirmeye başladı.',
      factor:
        'Modernleşme ve kurumsal dönüşüm karşısında klasik fıkıh birikimini yeni meselelere uyarlama zarureti.',
      authorities: 'İbn Âbidîn, Osmanlı Meşîhat Fetvahânesi, İlk Dönem Islahatçı Fakihler',
      source: 'İbn Âbidîn, Mecmûatü’r-Resâil; Fetâvâ-yı Hindiyye ve Meşîhat Fetvaları',
    },
  };

  const osmanliInfo = osmanliContextByDomain[mesele.domain];

  const eras: FatwaEraPoint[] = [
    {
      id: 'klasik',
      order: 1,
      eraLabel: 'Klasik Dönem',
      shortEraLabel: 'Klasik',
      hijriSpan: 'H. I–IV. Asır',
      miladiSpan: 'M. 7–10. yy',
      generalPosition: generalClassical,
      hanefiPosition: hanefiBase,
      cumhurPosition: cumhurClassical,
      stanceBand: klasikBand,
      stanceLabel: BAND_LABELS[klasikBand],
      prevailingFatwa: `Kurucu mezhep imamları meselede "${mesele.opinions.hanefi.rulingSummary}" (Hanefî) ile "${mesele.opinions.safii.rulingSummary}" (Şâfiî) ekseninde aslî nasslara dayalı temel çerçeveyi belirledi.`,
      turningFactor:
        mesele.consensusStatus === 'İttifakla Sabit'
          ? 'Kitap, sahih Sünnet ve sahâbe icmâı üzerinden ana hükümde erken dönem ittifakının teşekkülü.'
          : 'Nassların lafzî delâleti, haber-i vâhid şartları ve kıyas–istihsan dengesindeki usûl farklılıkları.',
      dominantAuthorities: `${MADHHAB_META.hanefi.founder}, ${MADHHAB_META.maliki.founder}, ${MADHHAB_META.safii.founder}, ${MADHHAB_META.hanbeli.founder}`,
      keySource: `${mesele.opinions.hanefi.classicalSource.split(';')[0]} · ${mesele.opinions.maliki.classicalSource.split(';')[0]}`,
    },
    {
      id: 'orta',
      order: 2,
      eraLabel: 'Orta Dönem (Şerh ve Tahrîr)',
      shortEraLabel: 'Orta Dönem',
      hijriSpan: 'H. V–IX. Asır',
      miladiSpan: 'M. 11–15. yy',
      generalPosition: generalOrta,
      hanefiPosition: hanefiOrta,
      cumhurPosition: cumhurOrta,
      stanceBand: ortaBand,
      stanceLabel: BAND_LABELS[ortaBand],
      prevailingFatwa:
        ortaShift > 2
          ? 'Şerh ve tahrîr döneminde müteahhirûn fakihler, umûmü’l-belvâ, örf ve maslahat gerekçeleriyle uygulamada daha esnek müftâ bih tercihleri öne çıkardı.'
          : ortaShift < -2
            ? 'Klasik şârihler ve mukayeseli fıkıh müellifleri, suistimalleri önlemek ve nass disiplinini korumak adına şartları netleştiren ihtiyatlı çerçeveyi tahkim etti.'
            : 'Büyük şerh ve mebsût müellifleri mezhep içi rivayetleri tasnif ederek ana hükümdeki dengeli ve delilli istikrarı sistemleştirdi.',
      turningFactor:
        'Mezheplerin medrese ve yargı kurumlarında oturması, "râcih / esah / meşhur" tercih sistematiğinin gelişmesi.',
      dominantAuthorities: classicalAuthors,
      keySource: `${mesele.opinions.safii.classicalSource.split(';')[0]} · ${mesele.opinions.hanbeli.classicalSource.split(';')[0]}`,
    },
    {
      id: 'osmanli',
      order: 3,
      eraLabel: 'Osmanlı ve Kanunlaştırma',
      shortEraLabel: 'Osmanlı / Mecelle',
      hijriSpan: 'H. X–XIII. Asır',
      miladiSpan: 'M. 16–19. yy',
      generalPosition: generalOsmanli,
      hanefiPosition: hanefiOsmanli,
      cumhurPosition: cumhurOsmanli,
      stanceBand: osmanliBand,
      stanceLabel: BAND_LABELS[osmanliBand],
      prevailingFatwa: osmanliInfo.fatwa,
      turningFactor: osmanliInfo.factor,
      dominantAuthorities: osmanliInfo.authorities,
      keySource: osmanliInfo.source,
    },
    {
      id: 'modern',
      order: 4,
      eraLabel: 'Modern / Çağdaş Dönem',
      shortEraLabel: 'Modern',
      hijriSpan: 'H. XIV–XV. Asır',
      miladiSpan: 'M. 20–21. yy',
      generalPosition: generalModern,
      hanefiPosition: hanefiModern,
      cumhurPosition: cumhurModern,
      stanceBand: modernBand,
      stanceLabel: BAND_LABELS[modernBand],
      prevailingFatwa: firstSentence(mesele.contemporaryNote, 210),
      turningFactor:
        'Bireysel fetva yerine kolektif ictihad (fıkıh akademileri ve kurulları) ile dört mezhep birikiminden maslahat ve makâsıd eksenli mukayeseli seçki yapılması.',
      dominantAuthorities: modernActors,
      keySource: `${modernActors} · Güncel Fıkıh Kararları`,
    },
  ];

  // Overall trend classification from Klasik -> Modern
  const delta = generalModern - generalClassical;
  const maxSwing = Math.max(
    Math.abs(generalOrta - generalClassical),
    Math.abs(generalOsmanli - generalOrta),
    Math.abs(generalModern - generalOsmanli),
  );
  let trendDirection: TarihselFetvaEgilimiData['trendDirection'];
  let trendLabel: string;
  let trendSummary: string;

  if (delta >= 9) {
    trendDirection = 'teysire-yonelim';
    trendLabel = 'Azîmetten Teysîre Doğru Esneme';
    trendSummary = `Tarihsel süreçte fetva meyli, ${BAND_LABELS[klasikBand].toLocaleLowerCase('tr')} başlangıçtan özellikle kanunlaştırma ve çağdaş heyet kararlarıyla ${BAND_LABELS[modernBand].toLocaleLowerCase('tr')} bir çizgiye doğru genişlemiştir.`;
  } else if (delta <= -9) {
    trendDirection = 'ihtiyata-yonelim';
    trendLabel = 'İhtiyat ve Koruyucu Çerçeveye Sıkılaşma';
    trendSummary = `Modern döneme gelindiğinde hak kayıplarını ve suistimalleri önlemek amacıyla fetva eğilimi, erken dönem yaklaşımlarına kıyasla daha ihtiyatlı ve kurumsal denetimli bir zemine yönelmiştir.`;
  } else if (maxSwing >= 8) {
    trendDirection = 'dengelenme';
    trendLabel = 'Dönemsel Evrilme ve Dengelenme';
    trendSummary =
      'Orta dönem şerh geleneği ile kanunlaştırma sürecinde farklı vurgular öne çıkmış, çağdaş fıkıh kurulları ise klasik nass bağlılığı ile güncel maslahat arasında dengeli bir orta yol tesis etmiştir.';
  } else {
    trendDirection = 'istikrarli';
    trendLabel = 'Klasik Çizgide İstikrarlı Süreklilik';
    trendSummary = `Klasik dönemden modern döneme kadar bu meseledeki fetva meyli ${BAND_LABELS[klasikBand].toLocaleLowerCase('tr')} eksende istikrarını korumuş; çağdaş kurullar da temel fıkhî çerçeveyi muhafaza etmiştir.`;
  }

  return {
    meseleCode: mesele.code,
    meseleTitle: mesele.title,
    trendDirection,
    trendLabel,
    trendSummary,
    startBandLabel: BAND_LABELS[klasikBand],
    endBandLabel: BAND_LABELS[modernBand],
    eras,
  };
}
