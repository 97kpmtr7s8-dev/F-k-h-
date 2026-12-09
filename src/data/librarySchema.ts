import type { DbTableSchema, LibraryEra, LibraryTopic, SourceCategory } from '../types/fiqh';

export const LIBRARY_TOPICS: LibraryTopic[] = [
  'Kur’ân & Ahkâm Tefsiri',
  'Hadis & Sünnet Delilleri',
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
    id: 'kaynak_kategorileri',
    tableName: 'kaynak_kategorileri',
    title: 'Temel Kaynak Katmanları (Kur’ân → Hadis → Usûl → Fürû → Kavâid)',
    category: 'Taksonomi',
    summary:
      'İslam fıkhı kaynaklarını delil hiyerarşisine ve ilim dalına göre 5 ana katmanda (Kur’ân & Ahkâm Tefsiri, Temel Hadis Kitapları, Fıkıh Usûlü, Fürû-i Fıkıh, Kavâid & Çağdaş) sınıflandıran üst taksonomi tablosu.',
    columns: [
      {
        name: 'id',
        type: 'SMALLSERIAL',
        key: 'PK',
        nullable: false,
        description: 'Kaynak katmanı birincil anahtarı (1–5).',
      },
      {
        name: 'slug',
        type: 'VARCHAR(80)',
        key: 'UNIQUE',
        nullable: false,
        description: 'API ve sorgu filtresi için sabit anahtar (ör. kuran-ahkam-tefsiri, temel-hadis-kaynaklari).',
      },
      {
        name: 'ad',
        type: 'VARCHAR(140)',
        nullable: false,
        description: 'Kaynak kategorisi başlığı.',
      },
      {
        name: 'delil_sirasi',
        type: 'SMALLINT',
        nullable: false,
        description: 'Usûl-i fıkıh delil hiyerarşisindeki öncelik sırası (1: Kitâb, 2: Sünnet, 3: Usûl...).',
      },
      {
        name: 'alt_disiplinler',
        type: 'TEXT[]',
        nullable: false,
        description: 'Alt koleksiyonlar (Sahîhayn, Sünen-i Erbaa, Fukahâ/Mütekellimîn Usûlü vb.).',
      },
    ],
    indexes: ['CREATE UNIQUE INDEX uq_kaynak_kat_sira ON kaynak_kategorileri (delil_sirasi);'],
  },
  {
    id: 'eserler',
    tableName: 'eserler',
    title: 'Eserler (Kur’ân, Hadis, Usûl, Fürû ve Modern Külliyat)',
    category: 'Çekirdek Varlık',
    summary:
      'Dijital kütüphanedeki tüm Kur’ân ahkâm tefsirleri, Kütüb-i Sitte ve sünenler, ana fıkıh usûlü eserleri ile klasik/modern fıkıh metinlerini birleşik envanterde tutan ana tablo.',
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
        description: 'Katalog arşiv kodu (ör. KAY-01, KAY-34, KAY-56).',
      },
      {
        name: 'kaynak_kategori_id',
        type: 'SMALLINT',
        key: 'FK',
        nullable: false,
        references: 'kaynak_kategorileri(id)',
        description: 'Eserin bağlı olduğu temel kaynak katmanı (Kur’ân, Hadis, Usûl, Fürû, Kavâid).',
      },
      {
        name: 'alt_kategori',
        type: 'VARCHAR(120)',
        nullable: true,
        description: 'Özel sınıflama (Kütüb-i Sitte · Sahîhayn, Fukahâ Usûl Metodu, Hanefî Ahkâm Tefsiri vb.).',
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
        description: 'Mushaf/tefsir, hadis külliyatı, fıkıh usûlü, metin, şerh, hâşiye, kanunname veya monografi.',
      },
      {
        name: 'mezhep_id',
        type: 'SMALLINT',
        key: 'FK',
        nullable: true,
        references: 'mezhepler(id)',
        description: 'Eserin ait olduğu mezhep veya ortak kaynak alanı (Kur’ân/Hadis/Usûl).',
      },
      {
        name: 'yayin_veya_telif_yili',
        type: 'INTEGER',
        nullable: true,
        description: 'Kronolojik sıralama için Miladî telif veya vefat yılı.',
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
      'CREATE INDEX idx_eserler_kat_donem ON eserler (kaynak_kategori_id, donem);',
      'CREATE INDEX idx_eserler_donem_mezhep ON eserler (donem, mezhep_id);',
      'CREATE INDEX idx_eserler_arama_gin ON eserler USING GIN (arama_vektoru);',
    ],
  },
  {
    id: 'nass_referanslari',
    tableName: 'nass_referanslari',
    title: 'Kur’ân Âyetleri ve Hadis Rivâyetleri İndeksi',
    category: 'Çekirdek Varlık',
    summary:
      'Ahkâm âyetlerini (sûre/âyet numarası, nüzul sebebi) ve temel hadis kitaplarındaki rivâyetleri (kitâb, bâb, hadis rakamı, râvî, sıhhat derecesi) yapılandırılmış biçimde saklar.',
    columns: [
      {
        name: 'id',
        type: 'UUID',
        key: 'PK',
        nullable: false,
        description: 'Nass kaydı birincil anahtarı.',
      },
      {
        name: 'nass_turu',
        type: 'nass_tipi ENUM',
        nullable: false,
        description: 'ayet, merfu_hadis, mevkuf_sahabe_kavli veya maktu_tabiin.',
      },
      {
        name: 'kaynak_eser_id',
        type: 'UUID',
        key: 'FK',
        nullable: false,
        references: 'eserler(id)',
        description: 'Âyetin veya hadisin yer aldığı ana kaynak (Kur’ân, Sahîh-i Buhârî, el-Musannef vb.).',
      },
      {
        name: 'referans_kodu',
        type: 'VARCHAR(120)',
        nullable: false,
        description: 'Standart atıf adresi (ör. Bakara 2/275; Buhârî, Büyû‘, 42; Ebû Dâvûd, Talâk, 3).',
      },
      {
        name: 'arapca_metin',
        type: 'TEXT',
        nullable: false,
        description: 'Âyet veya hadisin harekeli özgün Arapça metni.',
      },
      {
        name: 'turkce_meal',
        type: 'TEXT',
        nullable: false,
        description: 'Akademik Türkçe çeviri / meal.',
      },
      {
        name: 'sihhat_derecesi',
        type: 'VARCHAR(40)',
        nullable: true,
        description: 'Hadisler için sıhhat hükmü (müttefekun_aleyh, sahih, hasen, zayif; âyetler için kati).',
      },
      {
        name: 'sahabi_ravi',
        type: 'VARCHAR(120)',
        nullable: true,
        description: 'Rivâyeti nakleden sahâbî (ör. Hz. Ömer, Hz. Âişe, Ebû Hüreyre, İbn Abbâs).',
      },
    ],
    indexes: [
      'CREATE INDEX idx_nass_tur_kaynak ON nass_referanslari (nass_turu, kaynak_eser_id);',
      'CREATE INDEX idx_nass_ref_kodu ON nass_referanslari (referans_kodu);',
    ],
  },
  {
    id: 'delil_atiflari',
    tableName: 'delil_atiflari',
    title: 'Delil–Mesele ve Usûl İstidlâl Bağlantıları',
    category: 'İlişki Tablosu',
    summary:
      'Kur’ân âyetleri ve temel hadis rivâyetlerinin hangi fıkıh usûlü kaidesiyle (âm-hâs, kıyas, tahsis, nesih) hangi fıkhî eser ve konu başlığına delil kılındığını eşleştirir.',
    columns: [
      {
        name: 'id',
        type: 'SERIAL',
        key: 'PK',
        nullable: false,
        description: 'Delil atıf kaydı kimliği.',
      },
      {
        name: 'nass_id',
        type: 'UUID',
        key: 'FK',
        nullable: false,
        references: 'nass_referanslari(id)',
        description: 'İstidlâl edilen Kur’ân âyeti veya hadis rivâyeti.',
      },
      {
        name: 'eser_id',
        type: 'UUID',
        key: 'FK',
        nullable: false,
        references: 'eserler(id)',
        description: 'Bu nassı yorumlayan ahkâm tefsiri, usûl veya fürû eseri.',
      },
      {
        name: 'konu_id',
        type: 'INTEGER',
        key: 'FK',
        nullable: false,
        references: 'konu_basliklari(id)',
        description: 'İlgili fıkıh konu başlığı (Kitâbü’l-Büyû‘, Nikâh, Ferâiz vb.).',
      },
      {
        name: 'istidlal_yonu',
        type: 'VARCHAR(60)',
        nullable: false,
        description: 'Delilin kullanım şekli: ibare, isare, kiyas, tahsis, takyid veya muaraza.',
      },
      {
        name: 'cilt_sayfa',
        type: 'VARCHAR(60)',
        nullable: true,
        description: 'İlgili eserdeki tam cilt/sayfa veya bab referansı.',
      },
    ],
    indexes: [
      'CREATE INDEX idx_delil_nass_konu ON delil_atiflari (nass_id, konu_id);',
      'CREATE INDEX idx_delil_eser ON delil_atiflari (eser_id);',
    ],
  },
  {
    id: 'muellifler',
    tableName: 'muellifler',
    title: 'Müellifler, Muhaddisler ve Fakih Tabakâtı',
    category: 'Çekirdek Varlık',
    summary:
      'Müfessirler, muhaddisler, usûlcüler, klasik fakihler ve çağdaş İslam hukuku araştırmacılarını hicrî/miladî vefat tarihleri ve coğrafî ekolleriyle saklar.',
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
        description: 'Müellifin meşhur ve tam adı (ör. İmam Buhârî, İmam Gazzâlî, Şemsüleimme es-Serahsî).',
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
        description: 'İlmî faaliyet bölgesi (Hicaz, Kûfe, Horasan, Mâverâünnehir, Endülüs, İstanbul vb.).',
      },
      {
        name: 'tabaka',
        type: 'VARCHAR(80)',
        nullable: true,
        description: 'Muhaddis, müfessir, usûlcü, mezhep imamı veya çağdaş akademisyen unvanı.',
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
        description: 'Katkı türü: muellif, muhakkik, mutercim, sarih, editor.',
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
      'Klasik fıkıh babları (Tahâret, Büyû‘, Nikâh, Ferâiz) ile usûl ve modern hukuk konu başlıklarını ağaç yapısında (self-referencing FK) modelleyen konu taksonomisi.',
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
        description: 'URL ve API filtreleme anahtarı (ör. kuran-ahkam-tefsiri, muamelat-islam-iktisadi).',
      },
      {
        name: 'ad',
        type: 'VARCHAR(160)',
        nullable: false,
        description: 'Konu başlığı adı.',
      },
      {
        name: 'klasik_bab_karsiligi',
        type: 'VARCHAR(160)',
        nullable: true,
        description: 'Klasik fıkıhtaki karşılığı (ör. Kitâbü’l-Büyû‘, Kitâbü’n-Nikâh, Edille-i Şer‘iyye).',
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
      'Bir eserin birden çok konu başlığı altında (örneğin hem Hadis & Sünnet Delilleri hem Mukayeseli Fıkıh) hızlı ve indekslenmiş biçimde filtrelenmesini sağlar.',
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
    title: 'Metin–Şerh–Hâşiye ve Tahric Soy Ağacı',
    category: 'İlişki Tablosu',
    summary:
      'Klasik İslam ilimleri literatürünün omurgasını oluşturan metin → şerh → hâşiye → muhtasar ve hadis tahrici (ör. el-Hidâye → Nasbü’r-Râye) zincirini kaydeder.',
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
        description: 'Üzerine çalışma yapılan temel metin (ör. Sahîh-i Buhârî, el-Hidâye, el-Müstasfâ).',
      },
      {
        name: 'turev_eser_id',
        type: 'UUID',
        key: 'FK',
        nullable: false,
        references: 'eserler(id)',
        description: 'Şerh, hâşiye, tahric veya muhtasar eser (ör. Fethu’l-Bârî, Nasbü’r-Râye, Ravzatü’n-Nâzır).',
      },
      {
        name: 'iliski_turu',
        type: 'iliski_tipi ENUM',
        nullable: false,
        description: 'serh, hasiye, tahric, muhtasar, talik, tercume veya elestirel_tahkik.',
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
      'Aynı eserin tahkikli matbu baskılarını, Shamela/DİA dijital kayıtlarını ve Süleymaniye vb. yazma demirbaş numaralarını saklar.',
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
        description: 'Yayınevi adı, Shamela arşivi veya yazma kütüphanesi koleksiyonu.',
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
        description: 'ISBN numarası, Shamela kitap ID veya yazma eser demirbaş kaydı.',
      },
      {
        name: 'erisim_turu',
        type: 'VARCHAR(32)',
        nullable: false,
        description: 'shamela_metin, acik_erisim_pdf, xml_metin, yazma_tarama veya basili_referans.',
      },
    ],
    indexes: ['CREATE INDEX idx_nushalar_eser_id ON dijital_nushalar (eser_id);'],
  },
];

export const POSTGRES_DDL_SQL = `-- Mîzân — İslam Fıkhı Temel Kaynaklar Dijital Kütüphanesi Veritabanı Şeması (PostgreSQL 16+)
-- Kur'ân & Ahkâm Tefsirleri, Temel Hadis Kitapları (Kütüb-i Sitte / Sünen / Musannef),
-- Ana Fıkıh Usûlü Eserleri, Fürû-i Fıkıh ve Kavâid / Çağdaş Araştırmalar

CREATE TYPE donem_turu AS ENUM ('klasik', 'modern');

CREATE TYPE eser_turu AS ENUM (
  'mushaf_ahkam_tefsiri',
  'hadis_kulliyati_sunen',
  'fikih_usulu',
  'fikih_metni',
  'serh_mebsut',
  'hasiye',
  'kanunname',
  'modern_kulliyat',
  'monografi_inceleme'
);

CREATE TYPE nass_tipi AS ENUM (
  'ayet',
  'merfu_hadis',
  'mevkuf_sahabe_kavli',
  'maktu_tabiin'
);

CREATE TYPE iliski_tipi AS ENUM (
  'serh',
  'hasiye',
  'tahric',
  'muhtasar',
  'talik',
  'tercume',
  'elestirel_tahkik'
);

CREATE TABLE kaynak_kategorileri (
  id SMALLSERIAL PRIMARY KEY,
  slug VARCHAR(80) NOT NULL UNIQUE,
  ad VARCHAR(140) NOT NULL,
  delil_sirasi SMALLINT NOT NULL UNIQUE,
  alt_disiplinler TEXT[] NOT NULL DEFAULT '{}'
);

INSERT INTO kaynak_kategorileri (slug, ad, delil_sirasi, alt_disiplinler) VALUES
  ('kuran-ahkam-tefsiri', 'Kur’ân & Ahkâm Tefsiri', 1, ARRAY['Mushaf', 'Ahkâm Tefsirleri', 'Rivâyet Tefsiri']),
  ('temel-hadis-kaynaklari', 'Temel Hadis Kaynakları', 2, ARRAY['Sahîhayn', 'Sünen-i Erbaa', 'Müsned & Musannef', 'Ahkâm Hadisleri & Tahric']),
  ('fikih-usulu-eserleri', 'Fıkıh Usûlü Eserleri', 3, ARRAY['Fukahâ Metodu', 'Mütekellimîn Metodu', 'Memzûc Metod', 'Makâsıd']),
  ('furu-fikih-mezhepler', 'Fürû-i Fıkıh & Mezhepler', 4, ARRAY['Hanefî', 'Mâlikî', 'Şâfiî', 'Hanbelî']),
  ('kavaid-cagdas-arastirmalar', 'Kavâid & Çağdaş Araştırmalar', 5, ARRAY['Mecelle', 'Küllî Kaideler', 'Modern Külliyat']);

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
  kaynak_kategori_id SMALLINT NOT NULL REFERENCES kaynak_kategorileri(id) ON DELETE RESTRICT,
  alt_kategori VARCHAR(120),
  baslik VARCHAR(280) NOT NULL,
  arapca_baslik VARCHAR(280),
  donem donem_turu NOT NULL,
  tur eser_turu NOT NULL,
  dil VARCHAR(40) NOT NULL DEFAULT 'Arapça',
  mezhep_id SMALLINT REFERENCES mezhepler(id) ON DELETE SET NULL,
  cilt_sayisi VARCHAR(60) NOT NULL,
  yayin_veya_telif_yili INTEGER,
  onemi TEXT NOT NULL,
  metodoloji TEXT,
  isnad_kunyesi TEXT NOT NULL,
  arama_vektoru TSVECTOR GENERATED ALWAYS AS (
    to_tsvector('turkish', coalesce(baslik, '') || ' ' || coalesce(onemi, '') || ' ' || coalesce(metodoloji, ''))
  ) STORED,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Kur'ân Âyetleri, Hadis Rivâyetleri ve Sahâbe Âsârı İndeksi
CREATE TABLE nass_referanslari (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  nass_turu nass_tipi NOT NULL,
  kaynak_eser_id UUID NOT NULL REFERENCES eserler(id) ON DELETE CASCADE,
  referans_kodu VARCHAR(120) NOT NULL,
  arapca_metin TEXT NOT NULL,
  turkce_meal TEXT NOT NULL,
  sihhat_derecesi VARCHAR(40),
  sahabi_ravi VARCHAR(120)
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

-- Kur'ân / Hadis Nassı <-> Eser / Konu İstidlâl Bağlantısı
CREATE TABLE delil_atiflari (
  id SERIAL PRIMARY KEY,
  nass_id UUID NOT NULL REFERENCES nass_referanslari(id) ON DELETE CASCADE,
  eser_id UUID NOT NULL REFERENCES eserler(id) ON DELETE CASCADE,
  konu_id INTEGER NOT NULL REFERENCES konu_basliklari(id) ON DELETE CASCADE,
  istidlal_yonu VARCHAR(60) NOT NULL DEFAULT 'ibare',
  cilt_sayfa VARCHAR(60)
);

-- Metin -> Şerh -> Hâşiye -> Tahric Literatür Zinciri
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

-- Performans, Kaynak Katmanı ve Konu Filtreleme İndeksleri
CREATE INDEX idx_eserler_kat_donem ON eserler (kaynak_kategori_id, donem);
CREATE INDEX idx_eserler_donem_mezhep ON eserler (donem, mezhep_id);
CREATE INDEX idx_eserler_arama_gin ON eserler USING GIN (arama_vektoru);
CREATE INDEX idx_nass_tur_kaynak ON nass_referanslari (nass_turu, kaynak_eser_id);
CREATE INDEX idx_nass_ref_kodu ON nass_referanslari (referans_kodu);
CREATE INDEX idx_delil_nass_konu ON delil_atiflari (nass_id, konu_id);
CREATE INDEX idx_delil_eser ON delil_atiflari (eser_id);
CREATE INDEX idx_muellifler_vefat ON muellifler (vefat_miladi);
CREATE INDEX idx_konu_ust_id ON konu_basliklari (ust_konu_id);
CREATE INDEX idx_eser_konulari_konu ON eser_konulari (konu_id, ana_konu_mu DESC);
CREATE INDEX idx_nushalar_eser_id ON dijital_nushalar (eser_id);
`;

const TOPIC_SLUG_MAP: Record<LibraryTopic, string> = {
  'Kur’ân & Ahkâm Tefsiri': 'kuran-ahkam-tefsiri',
  'Hadis & Sünnet Delilleri': 'hadis-sunnet-delilleri',
  'Genel Fıkıh & İbadet': 'genel-fikih-ibadet',
  'Muamelat & İslam İktisadı': 'muamelat-islam-iktisadi',
  'Aile Hukuku': 'aile-hukuku',
  'Fıkıh Usûlü & Makâsıd': 'fikih-usulu-makasid',
  'Kavâid & Kanunlaştırma': 'kavaid-kanunlastirma',
  'Mukayeseli Fıkıh': 'mukayeseli-fikih',
  'Kamu & Devletler Hukuku': 'kamu-devletler-hukuku',
};

const SOURCE_CATEGORY_SLUG_MAP: Record<SourceCategory, string> = {
  'Kur’ân & Ahkâm Tefsiri': 'kuran-ahkam-tefsiri',
  'Temel Hadis Kaynakları': 'temel-hadis-kaynaklari',
  'Fıkıh Usûlü Eserleri': 'fikih-usulu-eserleri',
  'Fürû-i Fıkıh & Mezhepler': 'furu-fikih-mezhepler',
  'Kavâid & Çağdaş Araştırmalar': 'kavaid-cagdas-arastirmalar',
};

export function buildTopicFilterSql(
  topic: 'Tümü' | LibraryTopic,
  era: 'Tümü' | LibraryEra,
  sourceCategory: 'Tümü' | SourceCategory = 'Tümü',
): string {
  const conditions: string[] = [];
  if (sourceCategory !== 'Tümü') {
    conditions.push(`kk.slug = '${SOURCE_CATEGORY_SLUG_MAP[sourceCategory]}'`);
  }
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
  kk.ad AS kaynak_kategorisi,
  e.alt_kategori,
  e.baslik,
  m.tam_ad AS muellif,
  mz.ad AS mezhep_veya_alan,
  array_agg(DISTINCT k.ad) AS konu_basliklari
FROM eserler e
JOIN kaynak_kategorileri kk ON kk.id = e.kaynak_kategori_id
JOIN eser_muellifleri em ON em.eser_id = e.id AND em.rol = 'muellif'
JOIN muellifler m ON m.id = em.muellif_id
LEFT JOIN mezhepler mz ON mz.id = e.mezhep_id
JOIN eser_konulari ek ON ek.eser_id = e.id
JOIN konu_basliklari k ON k.id = ek.konu_id${whereClause}
GROUP BY e.id, kk.ad, kk.delil_sirasi, m.tam_ad, mz.ad
ORDER BY kk.delil_sirasi ASC, e.yayin_veya_telif_yili ASC NULLS LAST;`;
}
