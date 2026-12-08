import type { DbTableSchema, LibraryEra, LibraryTopic } from '../types/fiqh';

export const LIBRARY_TOPICS: LibraryTopic[] = [
  'Genel Fıkıh & İbadet',
  'Muamelat & İslam İktisadı',
  'Aile Hukuku',
  'Fıkıh Usûlü & Makâsıd',
  'Kavâid & Kanunlaştırma',
  'Mukayeseli Fıkıh',
  'Kamu & Devletler Hukuku',
];

export const LIBRARY_DB_TABLES: DbTableSchema[] = [
  {
    id: 'eserler',
    tableName: 'eserler',
    title: 'Eserler (Klasik ve Modern Kaynaklar)',
    category: 'Çekirdek Varlık',
    summary:
      'Kütüphanedeki tüm klasik yazma/matbu metinler ile modern akademik çalışmaları tek bir birleşik envanterde tutan ana tablo.',
    columns: [
      {
        name: 'id',
        type: 'UUID',
        key: 'PK',
        nullable: false,
        description: 'Benzersiz eser tanımlayıcısı.',
      },
      {
        name: 'erisim_kodu',
        type: 'VARCHAR(20)',
        key: 'UNIQUE',
        nullable: false,
        description: 'Katalog arşiv kodu (ör. KAY-01, KAY-15).',
      },
      {
        name: 'baslik',
        type: 'VARCHAR(280)',
        nullable: false,
        description: 'Eserin tam Türkçe / transkripsiyonlu adı.',
      },
      {
        name: 'arapca_baslik',
        type: 'VARCHAR(280)',
        nullable: true,
        description: 'Klasik veya Arapça eserler için özgün Arapça başlık.',
      },
      {
        name: 'donem',
        type: 'donem_turu ENUM',
        nullable: false,
        description: 'Eserin tarihsel sınıflaması: klasik veya modern.',
      },
      {
        name: 'tur',
        type: 'eser_turu ENUM',
        nullable: false,
        description: 'Metin, şerh, hâşiye, usûl, kanunname, modern külliyat veya monografi.',
      },
      {
        name: 'dil',
        type: 'VARCHAR(40)',
        nullable: false,
        description: 'Telif dili (Arapça, Türkçe, Osmanlıca).',
      },
      {
        name: 'mezhep_id',
        type: 'SMALLINT',
        key: 'FK',
        nullable: true,
        references: 'mezhepler(id)',
        description: 'Eserin ait olduğu mezhep veya mukayeseli ekol.',
      },
      {
        name: 'cilt_sayisi',
        type: 'VARCHAR(40)',
        nullable: false,
        description: 'Cilt veya madde sayısı bilgisi.',
      },
      {
        name: 'yayin_veya_telif_yili',
        type: 'INTEGER',
        nullable: true,
        description: 'Kronolojik sıralama için Miladî telif veya ilk neşir yılı.',
      },
      {
        name: 'isnad_kunyesi',
        type: 'TEXT',
        nullable: false,
        description: 'Akademik atıf için hazır İSNAD 2. edisyon bibliyografya kaydı.',
      },
      {
        name: 'arama_vektoru',
        type: 'TSVECTOR',
        nullable: false,
        description: 'Başlık, özet ve metodoloji üzerinde Türkçe/Arapça tam metin arama indeksi.',
      },
    ],
    indexes: [
      'CREATE INDEX idx_eserler_donem_mezhep ON eserler (donem, mezhep_id);',
      'CREATE INDEX idx_eserler_arama_gin ON eserler USING GIN (arama_vektoru);',
    ],
  },
  {
    id: 'muellifler',
    tableName: 'muellifler',
    title: 'Müellifler ve Fakih Tabakâtı',
    category: 'Çekirdek Varlık',
    summary:
      'Klasik fakihler ile çağdaş İslam hukuku araştırmacılarını hicrî/miladî vefat tarihleri ve coğrafî ekolleriyle saklar.',
    columns: [
      {
        name: 'id',
        type: 'UUID',
        key: 'PK',
        nullable: false,
        description: 'Müellif birincil anahtarı.',
      },
      {
        name: 'tam_ad',
        type: 'VARCHAR(200)',
        nullable: false,
        description: 'Müellifin meşhur ve tam adı (ör. Şemsüleimme es-Serahsî).',
      },
      {
        name: 'vefat_hicri',
        type: 'SMALLINT',
        nullable: true,
        description: 'Klasik müellifler için Hicrî vefat yılı.',
      },
      {
        name: 'vefat_miladi',
        type: 'SMALLINT',
        nullable: true,
        description: 'Miladî vefat yılı (hayattaki çağdaş müellifler için NULL).',
      },
      {
        name: 'cografya',
        type: 'VARCHAR(120)',
        nullable: true,
        description: 'İlmî faaliyet bölgesi (Mâverâünnehir, Endülüs, İstanbul, Şam vb.).',
      },
      {
        name: 'tabaka',
        type: 'VARCHAR(80)',
        nullable: true,
        description: 'Müçtehit/fakih tabakası veya çağdaş akademisyen unvanı.',
      },
    ],
    indexes: ['CREATE INDEX idx_muellifler_vefat ON muellifler (vefat_miladi);'],
  },
  {
    id: 'eser_muellifleri',
    tableName: 'eser_muellifleri',
    title: 'Eser–Müellif Rolleri (Çoka-Çok)',
    category: 'İlişki Tablosu',
    summary:
      'Ortak telifleri, komisyon eserlerini (Mecelle Cemiyeti gibi) ve tahkik/tercüme rollerini ayırt eder.',
    columns: [
      {
        name: 'eser_id',
        type: 'UUID',
        key: 'PK, FK',
        nullable: false,
        references: 'eserler(id)',
        description: 'İlgili eser referansı.',
      },
      {
        name: 'muellif_id',
        type: 'UUID',
        key: 'PK, FK',
        nullable: false,
        references: 'muellifler(id)',
        description: 'İlgili müellif, muhakkik veya mütercim referansı.',
      },
      {
        name: 'rol',
        type: 'VARCHAR(32)',
        key: 'PK',
        nullable: false,
        description: 'katkı türü: muellif, muhakkik, mutercim, editor.',
      },
    ],
    indexes: ['CREATE INDEX idx_eser_muellif_id ON eser_muellifleri (muellif_id);'],
  },
  {
    id: 'konu_basliklari',
    tableName: 'konu_basliklari',
    title: 'Hiyerarşik Konu Başlıkları (Kitâb → Bâb → Fasıl)',
    category: 'Taksonomi',
    summary:
      'Klasik fıkıh babları ile modern hukuk konu başlıklarını ağaç yapısında (self-referencing FK) modelleyen konu taksonomisi.',
    columns: [
      {
        name: 'id',
        type: 'SERIAL',
        key: 'PK',
        nullable: false,
        description: 'Konu başlığı tanımlayıcısı.',
      },
      {
        name: 'slug',
        type: 'VARCHAR(100)',
        key: 'UNIQUE',
        nullable: false,
        description: 'URL ve API filtreleme anahtarı (ör. muamelat-islam-iktisadi).',
      },
      {
        name: 'ad',
        type: 'VARCHAR(160)',
        nullable: false,
        description: 'Konu başlığı adı (ör. Muamelat & İslam İktisadı).',
      },
      {
        name: 'klasik_bab_karsiligi',
        type: 'VARCHAR(160)',
        nullable: true,
        description: 'Klasik fıkıhtaki karşılığı (ör. Kitâbü’l-Büyû’, Kitâbü’n-Nikâh).',
      },
      {
        name: 'ust_konu_id',
        type: 'INTEGER',
        key: 'FK',
        nullable: true,
        references: 'konu_basliklari(id)',
        description: 'Alt başlıklar için üst konu referansı (hiyerarşik ağaç yapısı).',
      },
    ],
    indexes: ['CREATE INDEX idx_konu_ust_id ON konu_basliklari (ust_konu_id);'],
  },
  {
    id: 'eser_konulari',
    tableName: 'eser_konulari',
    title: 'Eser–Konu Eşleştirme Tablosu',
    category: 'İlişki Tablosu',
    summary:
      'Bir eserin birden çok konu başlığı altında (örneğin hem Muamelat hem Kavâid) hızlı ve indekslenmiş biçimde filtrelenmesini sağlar.',
    columns: [
      {
        name: 'eser_id',
        type: 'UUID',
        key: 'PK, FK',
        nullable: false,
        references: 'eserler(id)',
        description: 'Eşleştirilen eser ID.',
      },
      {
        name: 'konu_id',
        type: 'INTEGER',
        key: 'PK, FK',
        nullable: false,
        references: 'konu_basliklari(id)',
        description: 'Eşleştirilen konu başlığı ID.',
      },
      {
        name: 'ana_konu_mu',
        type: 'BOOLEAN',
        nullable: false,
        description: 'Bu konunun eserin birincil odak alanı olup olmadığını belirtir.',
      },
    ],
    indexes: [
      'CREATE INDEX idx_eser_konulari_konu ON eser_konulari (konu_id, ana_konu_mu DESC);',
    ],
  },
  {
    id: 'metin_serh_iliskileri',
    tableName: 'metin_serh_iliskileri',
    title: 'Metin–Şerh–Hâşiye Soy Ağacı',
    category: 'İlişki Tablosu',
    summary:
      'Klasik fıkıh literatürünün omurgasını oluşturan metin → şerh → hâşiye → muhtasar ve modern tahkik/tercüme zincirini kaydeder.',
    columns: [
      {
        name: 'id',
        type: 'SERIAL',
        key: 'PK',
        nullable: false,
        description: 'İlişki kaydı anahtarı.',
      },
      {
        name: 'ana_eser_id',
        type: 'UUID',
        key: 'FK',
        nullable: false,
        references: 'eserler(id)',
        description: 'Üzerine çalışma yapılan temel metin (ör. Bidâyetü’l-Mübtedî).',
      },
      {
        name: 'turev_eser_id',
        type: 'UUID',
        key: 'FK',
        nullable: false,
        references: 'eserler(id)',
        description: 'Şerh, hâşiye veya muhtasar eser (ör. el-Hidâye, Reddü’l-Muhtâr).',
      },
      {
        name: 'iliski_turu',
        type: 'iliski_tipi ENUM',
        nullable: false,
        description: 'serh, hasiye, muhtasar, talik, tercume veya elestirel_tahkik.',
      },
    ],
    indexes: [
      'CREATE UNIQUE INDEX uq_metin_serh_cift ON metin_serh_iliskileri (ana_eser_id, turev_eser_id);',
    ],
  },
  {
    id: 'dijital_nushalar',
    tableName: 'dijital_nushalar',
    title: 'Baskılar, Yazma Nüshalar ve Dijital Erişim',
    category: 'Erişim & Nüsha',
    summary:
      'Aynı eserin farklı tahkikli matbu baskılarını, Süleymaniye vb. yazma demirbaş numaralarını ve açık erişim dijital bağlantıları saklar.',
    columns: [
      {
        name: 'id',
        type: 'UUID',
        key: 'PK',
        nullable: false,
        description: 'Nüsha/baskı kayıt kimliği.',
      },
      {
        name: 'eser_id',
        type: 'UUID',
        key: 'FK',
        nullable: false,
        references: 'eserler(id)',
        description: 'Bağlı olduğu ana eser.',
      },
      {
        name: 'yayinevi_veya_kutuphane',
        type: 'VARCHAR(200)',
        nullable: false,
        description: 'Yayınevi adı veya yazma kütüphanesi koleksiyonu.',
      },
      {
        name: 'baski_yili',
        type: 'SMALLINT',
        nullable: true,
        description: 'Neşir yılı veya istinsah tarihi.',
      },
      {
        name: 'demirbas_veya_isbn',
        type: 'VARCHAR(80)',
        nullable: true,
        description: 'ISBN numarası veya yazma eser demirbaş kaydı.',
      },
      {
        name: 'erisim_turu',
        type: 'VARCHAR(32)',
        nullable: false,
        description: 'acik_erisim_pdf, xml_metin, yazma_tarama veya basili_referans.',
      },
    ],
    indexes: ['CREATE INDEX idx_nushalar_eser_id ON dijital_nushalar (eser_id);'],
  },
];

export const POSTGRES_DDL_SQL = `-- Mîzân — İslam Fıkhı Dijital Kütüphanesi Veritabanı Şeması (PostgreSQL 16+)
-- Klasik ve modern eserler, hiyerarşik konu başlıkları ve metin-şerh-hâşiye ilişkileri

CREATE TYPE donem_turu AS ENUM ('klasik', 'modern');

CREATE TYPE eser_turu AS ENUM (
  'fikih_metni',
  'serh_mebsut',
  'hasiye',
  'fikih_usulu',
  'kanunname',
  'modern_kulliyat',
  'monografi_inceleme'
);

CREATE TYPE iliski_tipi AS ENUM (
  'serh',
  'hasiye',
  'muhtasar',
  'talik',
  'tercume',
  'elestirel_tahkik'
);

CREATE TABLE mezhepler (
  id SMALLSERIAL PRIMARY KEY,
  ad VARCHAR(80) NOT NULL UNIQUE,
  kurucu_imam VARCHAR(140),
  usul_ozeti TEXT
);

CREATE TABLE muellifler (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tam_ad VARCHAR(200) NOT NULL,
  vefat_hicri SMALLINT,
  vefat_miladi SMALLINT,
  cografya VARCHAR(120),
  tabaka VARCHAR(80)
);

CREATE TABLE eserler (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  erisim_kodu VARCHAR(20) NOT NULL UNIQUE,
  baslik VARCHAR(280) NOT NULL,
  arapca_baslik VARCHAR(280),
  donem donem_turu NOT NULL,
  tur eser_turu NOT NULL,
  dil VARCHAR(40) NOT NULL DEFAULT 'Arapça',
  mezhep_id SMALLINT REFERENCES mezhepler(id) ON DELETE SET NULL,
  cilt_sayisi VARCHAR(40) NOT NULL,
  yayin_veya_telif_yili INTEGER,
  onemi TEXT NOT NULL,
  metodoloji TEXT,
  isnad_kunyesi TEXT NOT NULL,
  arama_vektoru TSVECTOR GENERATED ALWAYS AS (
    to_tsvector('turkish', coalesce(baslik, '') || ' ' || coalesce(onemi, '') || ' ' || coalesce(metodoloji, ''))
  ) STORED,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE eser_muellifleri (
  eser_id UUID NOT NULL REFERENCES eserler(id) ON DELETE CASCADE,
  muellif_id UUID NOT NULL REFERENCES muellifler(id) ON DELETE CASCADE,
  rol VARCHAR(32) NOT NULL DEFAULT 'muellif',
  PRIMARY KEY (eser_id, muellif_id, rol)
);

-- Hiyerarşik Konu Başlıkları (Kitâb -> Bâb -> Fasıl)
CREATE TABLE konu_basliklari (
  id SERIAL PRIMARY KEY,
  slug VARCHAR(100) NOT NULL UNIQUE,
  ad VARCHAR(160) NOT NULL,
  klasik_bab_karsiligi VARCHAR(160),
  ust_konu_id INTEGER REFERENCES konu_basliklari(id) ON DELETE SET NULL
);

CREATE TABLE eser_konulari (
  eser_id UUID NOT NULL REFERENCES eserler(id) ON DELETE CASCADE,
  konu_id INTEGER NOT NULL REFERENCES konu_basliklari(id) ON DELETE CASCADE,
  ana_konu_mu BOOLEAN NOT NULL DEFAULT FALSE,
  PRIMARY KEY (eser_id, konu_id)
);

-- Metin -> Şerh -> Hâşiye Literatür Zinciri
CREATE TABLE metin_serh_iliskileri (
  id SERIAL PRIMARY KEY,
  ana_eser_id UUID NOT NULL REFERENCES eserler(id) ON DELETE CASCADE,
  turev_eser_id UUID NOT NULL REFERENCES eserler(id) ON DELETE CASCADE,
  iliski_turu iliski_tipi NOT NULL,
  CONSTRAINT chk_farkli_eser CHECK (ana_eser_id <> turev_eser_id),
  UNIQUE (ana_eser_id, turev_eser_id)
);

CREATE TABLE dijital_nushalar (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  eser_id UUID NOT NULL REFERENCES eserler(id) ON DELETE CASCADE,
  yayinevi_veya_kutuphane VARCHAR(200) NOT NULL,
  baski_yili SMALLINT,
  demirbas_veya_isbn VARCHAR(80),
  erisim_turu VARCHAR(32) NOT NULL DEFAULT 'basili_referans'
);

-- Performans ve Konu Filtreleme İndeksleri
CREATE INDEX idx_eserler_donem_mezhep ON eserler (donem, mezhep_id);
CREATE INDEX idx_eserler_arama_gin ON eserler USING GIN (arama_vektoru);
CREATE INDEX idx_muellifler_vefat ON muellifler (vefat_miladi);
CREATE INDEX idx_konu_ust_id ON konu_basliklari (ust_konu_id);
CREATE INDEX idx_eser_konulari_konu ON eser_konulari (konu_id, ana_konu_mu DESC);
CREATE INDEX idx_nushalar_eser_id ON dijital_nushalar (eser_id);
`;

const TOPIC_SLUG_MAP: Record<LibraryTopic, string> = {
  'Genel Fıkıh & İbadet': 'genel-fikih-ibadet',
  'Muamelat & İslam İktisadı': 'muamelat-islam-iktisadi',
  'Aile Hukuku': 'aile-hukuku',
  'Fıkıh Usûlü & Makâsıd': 'fikih-usulu-makasid',
  'Kavâid & Kanunlaştırma': 'kavaid-kanunlastirma',
  'Mukayeseli Fıkıh': 'mukayeseli-fikih',
  'Kamu & Devletler Hukuku': 'kamu-devletler-hukuku',
};

export function buildTopicFilterSql(
  topic: 'Tümü' | LibraryTopic,
  era: 'Tümü' | LibraryEra,
): string {
  const conditions: string[] = [];
  if (topic !== 'Tümü') {
    conditions.push(`k.slug = '${TOPIC_SLUG_MAP[topic]}'`);
  }
  if (era !== 'Tümü') {
    conditions.push(`e.donem = '${era === 'Klasik' ? 'klasik' : 'modern'}'`);
  }

  const whereClause =
    conditions.length > 0 ? `\nWHERE ${conditions.join('\n  AND ')}` : '';

  return `SELECT
  e.erisim_kodu,
  e.baslik,
  e.donem,
  m.tam_ad AS muellif,
  mz.ad AS mezhep,
  array_agg(DISTINCT k.ad) AS konu_basliklari
FROM eserler e
JOIN eser_muellifleri em ON em.eser_id = e.id AND em.rol = 'muellif'
JOIN muellifler m ON m.id = em.muellif_id
LEFT JOIN mezhepler mz ON mz.id = e.mezhep_id
JOIN eser_konulari ek ON ek.eser_id = e.id
JOIN konu_basliklari k ON k.id = ek.konu_id${whereClause}
GROUP BY e.id, m.tam_ad, mz.ad
ORDER BY e.yayin_veya_telif_yili ASC NULLS LAST;`;
}
