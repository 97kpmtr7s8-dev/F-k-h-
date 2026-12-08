import { MECELLE_KAIDELERI } from './usulAndKaideler';
import type { FiqhMesele, MecelleKaide } from '../types/fiqh';

export type KaideMatchKind = 'Doğrudan İlişkili' | 'Mecelle Atfı' | 'Otomatik Eşleşme';

export interface RelatedKaideMatch {
  kaide: MecelleKaide;
  kind: KaideMatchKind;
  reason: string;
  score: number;
}

interface SemanticRule {
  kaideId: string;
  patterns: RegExp[];
  reason: string;
}

const SEMANTIC_KAIDE_RULES: SemanticRule[] = [
  {
    kaideId: 'kaide-2',
    patterns: [/\bniyet\b/, /\bmaksat\b/, /\bmakâsıd\b/, /\bkasd/, /\bhile-i şer/],
    reason: 'Meseledeki niyet ve maksat vurgusu (el-Umûru bi-makâsıdihâ).',
  },
  {
    kaideId: 'kaide-3',
    patterns: [/\bakit\b/, /\bsözleşme\b/, /\belfâz\b/, /\blafız\b/, /\bmeânî\b/, /\bhile\b/],
    reason: 'Akitlerde lafızdan ziyade maksat ve iktisadî mânaya itibar ilkesi.',
  },
  {
    kaideId: 'kaide-4',
    patterns: [/\bşek\b/, /\bşüphe\b/, /\byakîn\b/, /\bistishâb\b/, /\bistishab\b/],
    reason: 'Şüphe ve yakîn dengesi (el-Yakîn lâ yezûlü bi’ş-şek).',
  },
  {
    kaideId: 'kaide-8',
    patterns: [/\bberâet/, /\bberaet/, /\bsuçsuzluk\b/, /\bmasumiyet\b/, /\bborçsuzluk\b/],
    reason: 'Aslî sorumluluk yokluğu (Berâet-i zimmet asıldır).',
  },
  {
    kaideId: 'kaide-17',
    patterns: [/\bmeşakkat\b/, /\bzorluk\b/, /\bruhsat\b/, /\bkolaylık\b/, /\bteysîr\b/],
    reason: 'Meşakkat ve kolaylaştırma ilkesi (Meşakkat teysîri celbeder).',
  },
  {
    kaideId: 'kaide-19',
    patterns: [/\bzarar\b/, /\bızrar\b/, /\bzararın izale/],
    reason: 'Zararın yasaklanması (Zarar ve mukâbele bi’z-zarar yoktur).',
  },
  {
    kaideId: 'kaide-20',
    patterns: [/\bzarar izale\b/, /\btelafi\b/, /\bgideril/, /\bzararın gideril/],
    reason: 'Oluşan zararın giderilmesi esası (Zarar izâle olunur).',
  },
  {
    kaideId: 'kaide-21',
    patterns: [/\bzaruret\b/, /\bzarûret\b/, /\bhayatî tehlike\b/, /\btıbbî müdahale\b/],
    reason: 'Zaruret hâlinde yasakların ruhsata dönüşmesi (Zarûretler memnû olan şeyleri mübâh kılar).',
  },
  {
    kaideId: 'kaide-22',
    patterns: [/\bzaruret\b/, /\bmiktarınca\b/, /\bölçülülük\b/, /\bsınır/],
    reason: 'Zaruretin kendi ölçüsüyle sınırlandırılması (Zarûretler kendi miktarlarınca takdir olunur).',
  },
  {
    kaideId: 'kaide-26',
    patterns: [/\bkamu yararı\b/, /\bzarar-ı âmm\b/, /\btoplum\b/, /\bmaslahat-ı âmme\b/],
    reason: 'Genel zararı önlemek için özel zarara katlanma ilkesi.',
  },
  {
    kaideId: 'kaide-30',
    patterns: [/\bmefsedet\b/, /\bsedd-i zer/, /\bmaslahat\b/, /\brisk\b/],
    reason: 'Mefsedetin defi maslahatın celbinden evlâdır ilkesi.',
  },
  {
    kaideId: 'kaide-32',
    patterns: [/\bhâcet\b/, /\bhacet\b/, /\bhâciyyât\b/, /\bihtiyaç\b/, /\bistihsan\b/],
    reason: 'Umumî ihtiyacın zaruret menzilesine indirilmesi (Hâcet zarûret menzilesine tenzil olunur).',
  },
  {
    kaideId: 'kaide-36',
    patterns: [/\börf\b/, /\bâdet\b/, /\badet\b/, /\bteamül\b/, /\bpiyasa\b/],
    reason: 'Sahih örf ve ticari teamülün hakem kılınması (Âdet muhakkemdir).',
  },
  {
    kaideId: 'kaide-39',
    patterns: [/\bteğayyür\b/, /\bzamanın değiş/, /\bçağdaş\b/, /\bmodern\b/, /\bdijital\b/],
    reason: 'Örfe dayalı hükümlerin zamanla yenilenmesi (Ezmânın teğayyürü ile ahkâmın teğayyürü).',
  },
  {
    kaideId: 'kaide-45',
    patterns: [/\börf\b/, /\bşart\b/, /\bteamül\b/],
    reason: 'Örfen belirlenen hususun açık şart gibi bağlayıcı olması.',
  },
  {
    kaideId: 'kaide-58',
    patterns: [/\bdevlet\b/, /\bkamu\b/, /\bidare\b/, /\bveliyyü’l-emr\b/, /\bkanun\b/, /\bregülasyon\b/],
    reason: 'Kamu otoritesinin tasarruflarının maslahata bağlı olması.',
  },
  {
    kaideId: 'kaide-76',
    patterns: [/\bbeyyine\b/, /\bispat\b/, /\bşahit\b/, /\byemin\b/, /\bdava\b/, /\bmahkeme\b/],
    reason: 'İspat yükü ve yargılama usûlü (Beyyine müddeî için, yemin münkir üzerinedir).',
  },
  {
    kaideId: 'kaide-83',
    patterns: [/\bşart\b/, /\bvaat\b/, /\btaahhüt\b/],
    reason: 'Meşru şartlara riayet yükümlülüğü (Bikaderi’l-imkân şarta mürâât olunmak lâzım gelir).',
  },
  {
    kaideId: 'kaide-85',
    patterns: [/\brisk\b/, /\bgarar\b/, /\bkâr\b/, /\bzarar\b/, /\bmudârabe\b/, /\bortaklık\b/],
    reason: 'Nimet-külfet ve risk-getiri dengesi (Bir şeyin nef’i zamânı mukâbelesindedir).',
  },
  {
    kaideId: 'kaide-88',
    patterns: [/\btazmin\b/, /\bsorumluluk\b/, /\bkusur\b/, /\bkülfet\b/],
    reason: 'Külfet nimete, nimet külfete göredir ilkesi.',
  },
  {
    kaideId: 'kaide-92',
    patterns: [/\btazmin\b/, /\btelef\b/, /\bmübâşir\b/, /\botonom\b/, /\bkaza\b/],
    reason: 'Doğrudan fiil ile zarara sebep olanın tazmin sorumluluğu (Mübâşir müteammid olmasa da zâmindir).',
  },
  {
    kaideId: 'kaide-96',
    patterns: [/\bmülkiyet\b/, /\bizin\b/, /\btasarruf\b/, /\bvekil\b/, /\btelif\b/],
    reason: 'Başkasının mülkünde izinsiz tasarruf yasağı.',
  },
];

const KAIDE_BY_ID = new Map<string, MecelleKaide>(
  MECELLE_KAIDELERI.map((k) => [k.id, k]),
);

const KAIDE_BY_ARTICLE = new Map<number, MecelleKaide>(
  MECELLE_KAIDELERI.map((k) => [k.articleNumber, k]),
);

function buildSearchCorpus(mesele: FiqhMesele): string {
  const parts = [
    mesele.title,
    mesele.summary,
    mesele.introProse,
    mesele.contemporaryNote,
    mesele.pullQuote.text,
    ...mesele.primaryTexts.map((p) => `${p.reference} ${p.text}`),
    ...Object.values(mesele.opinions).flatMap((op) => [
      op.rulingSummary,
      op.detailedRuling,
      op.evidence,
      op.reasoning,
      op.classicalSource,
    ]),
  ];
  return parts.join(' ').toLocaleLowerCase('tr');
}

export function resolveRelatedMecelleKaideleri(mesele: FiqhMesele): RelatedKaideMatch[] {
  const found = new Map<string, RelatedKaideMatch>();

  for (const id of mesele.relatedKaideIds) {
    const kaide = KAIDE_BY_ID.get(id);
    if (!kaide) continue;
    found.set(kaide.id, {
      kaide,
      kind: 'Doğrudan İlişkili',
      reason: kaide.isGrandMaxim
        ? `Bu meselenin temel fıkhî dayanaklarından biri olan Kavâid-i Hamse kaidesi (${kaide.cluster}).`
        : `Bu meselenin istidlâl ve hüküm kurgusunda doğrudan esas alınan küllî kaide (${kaide.cluster}).`,
      score: 100 + (kaide.isGrandMaxim ? 10 : 0),
    });
  }

  for (const kaide of MECELLE_KAIDELERI) {
    if (found.has(kaide.id)) continue;
    if (kaide.relatedMeseleIds.includes(mesele.id)) {
      found.set(kaide.id, {
        kaide,
        kind: 'Mecelle Atfı',
        reason: `Mecelle Madde ${kaide.articleNumber} şerhinde bu meseleye doğrudan tatbikat örneği olarak atıf yapılmaktadır.`,
        score: 85 + (kaide.isGrandMaxim ? 8 : 0),
      });
    }
  }

  const corpus = buildSearchCorpus(mesele);

  const explicitArticleRegex = /\b(?:mecelle[^.\n]{0,24}?(?:md\.|madde)\s*|madde\s+)(\d{1,3})\b/g;
  let match: RegExpExecArray | null;
  while ((match = explicitArticleRegex.exec(corpus)) !== null) {
    const num = Number(match[1]);
    const kaide = KAIDE_BY_ARTICLE.get(num);
    if (kaide && !found.has(kaide.id)) {
      found.set(kaide.id, {
        kaide,
        kind: 'Mecelle Atfı',
        reason: `Mesele metninde veya mezhep gerekçelerinde Mecelle Madde ${num} açıkça zikredilmektedir.`,
        score: 90,
      });
    }
  }

  const autoCandidates: RelatedKaideMatch[] = [];
  for (const rule of SEMANTIC_KAIDE_RULES) {
    if (found.has(rule.kaideId)) continue;
    const kaide = KAIDE_BY_ID.get(rule.kaideId);
    if (!kaide) continue;

    let hitCount = 0;
    for (const pattern of rule.patterns) {
      if (pattern.test(corpus)) hitCount += 1;
    }

    if (hitCount >= 2 || (hitCount === 1 && found.size < 3)) {
      autoCandidates.push({
        kaide,
        kind: 'Otomatik Eşleşme',
        reason: rule.reason,
        score: 50 + hitCount * 12 + (kaide.isGrandMaxim ? 6 : 0),
      });
    }
  }

  autoCandidates.sort((a, b) => b.score - a.score || a.kaide.articleNumber - b.kaide.articleNumber);
  const maxAuto = Math.max(0, Math.min(2, 6 - found.size));
  for (const candidate of autoCandidates.slice(0, maxAuto)) {
    found.set(candidate.kaide.id, candidate);
  }

  return Array.from(found.values()).sort(
    (a, b) => b.score - a.score || a.kaide.articleNumber - b.kaide.articleNumber,
  );
}
