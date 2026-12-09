import { useMemo, useState } from 'react';
import { ArrowRight, Check, Copy, Database, Download, FileJson } from 'lucide-react';
import {
  buildTopicFilterSql,
  LIBRARY_DB_TABLES,
  LIBRARY_TOPICS,
  POSTGRES_DDL_SQL,
} from '../data/librarySchema';
import {
  resolveSourceCategory,
  SOURCE_CATEGORIES,
  SOURCE_CATEGORY_META,
} from '../data/primarySourcesCatalog';
import type { ClassicalWork, LibraryEra, LibraryTopic, SourceCategory } from '../types/fiqh';

interface LibrarySchemaViewProps {
  works: ClassicalWork[];
  onOpenCategoryInLibrary?: (category: SourceCategory) => void;
}

export function LibrarySchemaView({
  works,
  onOpenCategoryInLibrary,
}: LibrarySchemaViewProps) {
  const [selectedTableId, setSelectedTableId] = useState<string>(LIBRARY_DB_TABLES[0].id);
  const [activeTaxonomyId, setActiveTaxonomyId] = useState<SourceCategory>(SOURCE_CATEGORIES[0]);
  const [simSourceCategory, setSimSourceCategory] = useState<'Tümü' | SourceCategory>('Tümü');
  const [simTopic, setSimTopic] = useState<'Tümü' | LibraryTopic>('Tümü');
  const [simEra, setSimEra] = useState<'Tümü' | LibraryEra>('Tümü');
  const [copiedDdl, setCopiedDdl] = useState(false);
  const [copiedSql, setCopiedSql] = useState(false);

  const activeTable =
    LIBRARY_DB_TABLES.find((t) => t.id === selectedTableId) ?? LIBRARY_DB_TABLES[0];

  const activeTaxonomy =
    SOURCE_CATEGORY_META.find((c) => c.id === activeTaxonomyId) ?? SOURCE_CATEGORY_META[0];

  const categoryCounts = useMemo(() => {
    const counts: Record<SourceCategory, number> = {
      'Kur’ân & Ahkâm Tefsiri': 0,
      'Temel Hadis Kaynakları': 0,
      'Fıkıh Usûlü Eserleri': 0,
      'Fürû-i Fıkıh & Mezhepler': 0,
      'Kavâid & Çağdaş Araştırmalar': 0,
    };
    for (const w of works) {
      const cat = resolveSourceCategory(w);
      counts[cat] = (counts[cat] ?? 0) + 1;
    }
    return counts;
  }, [works]);

  const activeTaxonomyWorks = useMemo(
    () => works.filter((w) => resolveSourceCategory(w) === activeTaxonomy.id),
    [works, activeTaxonomy.id],
  );

  const generatedSql = useMemo(
    () => buildTopicFilterSql(simTopic, simEra, simSourceCategory),
    [simTopic, simEra, simSourceCategory],
  );

  const matchedWorks = useMemo(() => {
    return works.filter((w) => {
      if (simSourceCategory !== 'Tümü' && resolveSourceCategory(w) !== simSourceCategory) {
        return false;
      }
      if (simEra !== 'Tümü' && w.era !== simEra) return false;
      if (simTopic !== 'Tümü' && !w.topics.includes(simTopic)) return false;
      return true;
    });
  }, [works, simSourceCategory, simEra, simTopic]);

  const handleCopyDdl = async () => {
    try {
      await navigator.clipboard.writeText(POSTGRES_DDL_SQL);
      setCopiedDdl(true);
      setTimeout(() => setCopiedDdl(false), 2200);
    } catch {
      setCopiedDdl(false);
    }
  };

  const handleCopyQuery = async () => {
    try {
      await navigator.clipboard.writeText(generatedSql);
      setCopiedSql(true);
      setTimeout(() => setCopiedSql(false), 2000);
    } catch {
      setCopiedSql(false);
    }
  };

  const handleDownloadSql = () => {
    const fullScript = `${POSTGRES_DDL_SQL}\n-- Örnek Kaynak Katmanı ve Konu Bazlı Filtreleme Sorgusu\n${generatedSql}\n`;
    const blob = new Blob([fullScript], { type: 'text/sql;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'mizan-fikih-kutuphane-semasi.sql';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleDownloadJsonCatalog = () => {
    const payload = {
      schemaVersion: '2.0',
      generatedAt: new Date().toISOString(),
      sourceCategories: SOURCE_CATEGORY_META.map((cat) => ({
        order: cat.order,
        slug: cat.slug,
        title: cat.id,
        arabicTitle: cat.arabicTitle,
        authorityRank: cat.authorityRank,
        subDisciplines: cat.subDisciplines,
        workCount: categoryCounts[cat.id],
      })),
      tables: LIBRARY_DB_TABLES.map((t) => ({
        tableName: t.tableName,
        category: t.category,
        columns: t.columns,
        indexes: t.indexes,
      })),
      works: works.map((w) => ({
        accession: w.accession,
        sourceCategory: resolveSourceCategory(w),
        subCategory: w.subCategory ?? null,
        title: w.title,
        author: w.author,
        era: w.era,
        madhhab: w.madhhab,
        genre: w.genre,
        deathHijri: w.deathHijri ?? null,
        deathMiladi: w.deathMiladi ?? null,
        publicationYear: w.publicationYear ?? null,
        topics: w.topics,
        volumes: w.volumes,
        isnadCitation: w.isnadCitation,
        shamelaUrl: w.shamelaUrl ?? null,
      })),
    };

    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'mizan-temel-kaynaklar-katalogu.json';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-14">
      {/* Architecture Overview & Export Actions */}
      <section className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 pb-6 border-b border-[#E3DDD1]">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-[#57534E] mb-2">
            İlişkisel Veritabanı &amp; Dijital Kütüphane Mimarisi · 3NF Normalizasyon · PostgreSQL 16+
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1C1917] leading-tight">
            Temel Kaynaklar Taksonomisi ve Veritabanı Şeması
          </h2>
          <p className="mt-2 text-sm text-[#44403C] leading-relaxed">
            Kur’ân-ı Kerîm &amp; ahkâm tefsirleri, temel hadis kitapları (Kütüb-i Sitte, Müsned,
            Musannef, ahkâm hadisleri), ana fıkıh usûlü eserleri ve dört mezhep fürû külliyatını
            birlikte kategorize eden {LIBRARY_DB_TABLES.length} tablolu ilişkisel veritabanı yapısı.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={handleCopyDdl}
            className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-[#1C1917] bg-white border border-[#D6CEBE] hover:border-[#14532D] rounded-md transition-colors cursor-pointer whitespace-nowrap"
          >
            {copiedDdl ? (
              <>
                <Check className="w-3.5 h-3.5 text-[#14532D]" aria-hidden="true" />
                <span>DDL Kopyalandı</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                <span>PostgreSQL DDL Kopyala</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleDownloadJsonCatalog}
            className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-[#1E3A5F] bg-white border border-[#D6CEBE] hover:border-[#1E3A5F] rounded-md transition-colors cursor-pointer whitespace-nowrap"
          >
            <FileJson className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Kataloğu İndir (.json)</span>
          </button>

          <button
            type="button"
            onClick={handleDownloadSql}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-white bg-[#14532D] hover:bg-[#0F3F22] rounded-md transition-colors cursor-pointer whitespace-nowrap"
          >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Şemayı İndir (.sql)</span>
          </button>
        </div>
      </section>

      {/* 01. 5-Tier Digital Library Categorization Architecture */}
      <section className="space-y-6">
        <div>
          <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917]">
            01. Beş Katmanlı Temel Kaynak Sınıflandırma Yapısı
          </h3>
          <p className="text-sm text-[#57534E] mt-1">
            Delil hiyerarşisine göre kurgulanan dijital kütüphane katmanlarından birini seçerek
            alt disiplinlerini, araştırma sırasını ve kayıtlı temel eserleri inceleyin.
          </p>
        </div>

        {/* 5-Tier Interactive Selector Strip */}
        <div
          role="tablist"
          aria-label="Beş katmanlı kaynak sınıflaması"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5"
        >
          {SOURCE_CATEGORY_META.map((cat) => {
            const active = cat.id === activeTaxonomy.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTaxonomyId(cat.id)}
                className={`text-left px-4 py-3.5 rounded-md border transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#14532D] border-[#14532D] text-white'
                    : 'bg-white border-[#E3DDD1] text-[#1C1917] hover:bg-[#F1EDE4]'
                }`}
              >
                <div
                  className={`flex items-center justify-between text-[11px] font-mono tabular-nums ${
                    active ? 'text-white/80' : 'text-[#78716C]'
                  }`}
                >
                  <span>Katman {cat.order}</span>
                  <span>{categoryCounts[cat.id]} eser</span>
                </div>
                <p className="mt-1.5 font-serif text-base font-semibold leading-snug">
                  {cat.shortLabel}
                </p>
                <p
                  className={`mt-1 text-[11px] leading-snug ${
                    active ? 'text-white/80' : 'text-[#57534E]'
                  }`}
                >
                  {cat.authorityRank}
                </p>
              </button>
            );
          })}
        </div>

        {/* Active Tier Architectural Folio */}
        <div className="bg-white border border-[#E3DDD1] rounded-md p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-3 pb-5 border-b border-[#E3DDD1]">
            <div>
              <p className="text-xs text-[#57534E]">
                <span className="font-mono text-[#14532D] tabular-nums">
                  Katman {activeTaxonomy.order}
                </span>
                <span className="mx-2 text-[#D6CEBE]" aria-hidden="true">
                  ·
                </span>
                <span>{activeTaxonomy.authorityRank}</span>
                <span className="mx-2 text-[#D6CEBE]" aria-hidden="true">
                  ·
                </span>
                <span className="font-mono text-[#78716C]">slug: {activeTaxonomy.slug}</span>
              </p>
              <h4 className="mt-1.5 font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917]">
                {activeTaxonomy.id}
              </h4>
            </div>
            <p dir="rtl" lang="ar" className="font-arabic text-xl text-[#14532D] shrink-0">
              {activeTaxonomy.arabicTitle}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-5">
              <p className="text-sm text-[#292524] leading-[1.75]">{activeTaxonomy.description}</p>

              <div className="space-y-2 pt-3 border-t border-[#E3DDD1]">
                <p className="text-xs font-semibold text-[#1C1917]">Alt Koleksiyonlar ve Tasnif</p>
                <ul className="space-y-1.5 text-sm text-[#44403C]">
                  {activeTaxonomy.subDisciplines.map((sub, idx) => (
                    <li key={sub} className="flex items-baseline gap-2.5">
                      <span className="font-mono text-[11px] text-[#78716C] tabular-nums">
                        0{idx + 1}.
                      </span>
                      <span>{sub}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-3 border-t border-[#E3DDD1] space-y-1">
                <p className="text-xs font-medium text-[#1E3A5F]">Araştırma Başvuru Sırası</p>
                <p className="text-xs sm:text-sm text-[#44403C] leading-relaxed">
                  {activeTaxonomy.recommendedOrderNote}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                {onOpenCategoryInLibrary && (
                  <button
                    type="button"
                    onClick={() => onOpenCategoryInLibrary(activeTaxonomy.id)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-white bg-[#14532D] hover:bg-[#0F3F22] rounded-md transition-colors cursor-pointer"
                  >
                    <span>Kütüphanede Bu Katmanı Aç</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => {
                    setSimSourceCategory(activeTaxonomy.id);
                    setSimTopic('Tümü');
                  }}
                  className="text-xs font-medium text-[#1E3A5F] hover:underline underline-offset-4 cursor-pointer"
                >
                  SQL Sorgu Önizlemesine Aktar
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 border-t lg:border-t-0 lg:border-l border-[#E3DDD1] pt-5 lg:pt-0 lg:pl-7">
              <div className="flex items-baseline justify-between pb-3 border-b border-[#E3DDD1]">
                <p className="text-xs font-semibold text-[#1C1917]">
                  Bu Katmandaki Kayıtlı Eserler
                </p>
                <span className="font-mono text-xs text-[#14532D] tabular-nums">
                  {activeTaxonomyWorks.length} eser
                </span>
              </div>
              <ul className="divide-y divide-[#EFEAE0] max-h-[340px] overflow-y-auto pr-1">
                {activeTaxonomyWorks.map((w) => (
                  <li key={w.id} className="py-3 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-xs text-[#78716C]">
                        <span className="font-mono text-[#14532D] tabular-nums">{w.accession}</span>
                        {w.subCategory && (
                          <>
                            <span className="mx-1.5" aria-hidden="true">
                              ·
                            </span>
                            <span>{w.subCategory}</span>
                          </>
                        )}
                      </p>
                      <p className="text-sm font-semibold text-[#1C1917] mt-0.5">{w.title}</p>
                      <p className="text-xs text-[#57534E]">{w.author}</p>
                    </div>
                    <span className="font-mono text-[11px] text-[#78716C] whitespace-nowrap shrink-0 tabular-nums">
                      {w.deathHijri ? `ö. ${w.deathHijri}/${w.deathMiladi}` : w.centuryHijri}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 02. Interactive Table & Column Inspector */}
      <section className="pt-4 border-t border-[#D6CEBE]">
        <div className="mb-5">
          <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917]">
            02. İlişkisel Tablo ve Bağlantı Mimarisi ({LIBRARY_DB_TABLES.length} Tablo)
          </h3>
          <p className="text-sm text-[#57534E] mt-1">
            Sol dizinden bir tablo seçerek sütun tiplerini, yabancı anahtar (FK) bağlantılarını ve
            indeks tanımlarını inceleyin.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Table List Rail */}
          <div className="lg:col-span-4 divide-y divide-[#E3DDD1] border-y border-[#E3DDD1]">
            {LIBRARY_DB_TABLES.map((tbl, idx) => {
              const active = tbl.id === activeTable.id;
              return (
                <button
                  key={tbl.id}
                  type="button"
                  onClick={() => setSelectedTableId(tbl.id)}
                  className={`w-full text-left py-3.5 px-4 transition-colors cursor-pointer ${
                    active ? 'bg-white' : 'hover:bg-[#F1EDE4]/60'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-xs mb-1">
                    <span className="font-mono text-[#14532D] font-medium tabular-nums">
                      {String(idx + 1).padStart(2, '0')}. {tbl.tableName}
                    </span>
                    <span className="text-[#78716C]">{tbl.category}</span>
                  </div>
                  <p
                    className={`text-sm leading-snug ${
                      active ? 'text-[#1C1917] font-semibold' : 'text-[#44403C]'
                    }`}
                  >
                    {tbl.title}
                  </p>
                  <span className="mt-1 block font-mono text-[11px] text-[#78716C] tabular-nums">
                    {tbl.columns.length} sütun · {tbl.indexes.length} indeks
                  </span>
                </button>
              );
            })}
          </div>

          {/* Selected Table Detailed Schema View */}
          <div className="lg:col-span-8 bg-white border border-[#E3DDD1] rounded-md overflow-hidden">
            <div className="p-6 border-b border-[#EFEAE0]">
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <Database className="w-4 h-4 text-[#14532D]" aria-hidden="true" />
                  <h4 className="font-mono text-lg font-semibold text-[#1C1917]">
                    {activeTable.tableName}
                  </h4>
                </div>
                <span className="text-xs text-[#57534E]">{activeTable.category}</span>
              </div>
              <p className="mt-2 font-serif text-xl font-semibold text-[#1C1917]">
                {activeTable.title}
              </p>
              <p className="mt-1.5 text-sm text-[#44403C] leading-relaxed">
                {activeTable.summary}
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[600px]">
                <thead>
                  <tr className="bg-[#F1EDE4]/70 border-b border-[#E3DDD1] text-xs font-semibold text-[#57534E]">
                    <th className="py-3 px-4">Sütun</th>
                    <th className="py-3 px-4">Veri Tipi</th>
                    <th className="py-3 px-4">Anahtar / Kısıt</th>
                    <th className="py-3 px-4">Açıklama</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EFEAE0] text-sm">
                  {activeTable.columns.map((col) => (
                    <tr key={col.name} className="align-top">
                      <td className="py-3 px-4 font-mono text-xs font-medium text-[#1C1917] whitespace-nowrap">
                        {col.name}
                      </td>
                      <td className="py-3 px-4 font-mono text-xs text-[#1E3A5F] whitespace-nowrap">
                        {col.type}
                      </td>
                      <td className="py-3 px-4 font-mono text-[11px] text-[#57534E] whitespace-nowrap">
                        {col.key ? (
                          <span className="text-[#14532D] font-semibold">{col.key}</span>
                        ) : (
                          <span>{col.nullable ? 'NULL' : 'NOT NULL'}</span>
                        )}
                        {col.references && (
                          <span className="block text-[10.5px] text-[#78716C] mt-0.5">
                            → {col.references}
                          </span>
                        )}
                      </td>
                      <td className="py-3 px-4 text-xs sm:text-[13px] text-[#44403C] leading-relaxed">
                        {col.description}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {activeTable.indexes.length > 0 && (
              <div className="p-5 bg-[#F9F7F2] border-t border-[#E3DDD1]">
                <span className="block text-xs font-semibold text-[#57534E] mb-2">
                  Tanımlı İndeksler
                </span>
                <div className="space-y-1.5">
                  {activeTable.indexes.map((idxSql, i) => (
                    <code
                      key={i}
                      className="block font-mono text-xs text-[#1C1917] bg-white border border-[#E3DDD1] rounded px-3 py-2 overflow-x-auto"
                    >
                      {idxSql}
                    </code>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 03. Live Category & Topic-Filtered SQL Query Simulator */}
      <section className="pt-4 border-t border-[#D6CEBE]">
        <div className="mb-6">
          <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917]">
            03. Kaynak Katmanı ve Konu Başlığına Göre Canlı SQL Sorgusu
          </h3>
          <p className="text-sm text-[#57534E] mt-1">
            Temel kaynak katmanı (Kur’ân, Hadis, Usûl, Fürû, Kavâid), konu başlığı ve dönem seçerek
            şemanın ürettiği PostgreSQL sorgusunu ve katalogdaki eşleşen kayıtları anlık test edin.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Query Controls + Generated SQL */}
          <div className="lg:col-span-7 bg-white border border-[#E3DDD1] rounded-md p-6 space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label
                  htmlFor="schema-sim-cat"
                  className="block text-xs font-medium text-[#57534E] mb-1.5"
                >
                  Kaynak Katmanı (kaynak_kategorileri)
                </label>
                <select
                  id="schema-sim-cat"
                  value={simSourceCategory}
                  onChange={(e) =>
                    setSimSourceCategory(e.target.value as 'Tümü' | SourceCategory)
                  }
                  className="w-full bg-[#F9F7F2] border border-[#D6CEBE] rounded-md px-3 py-2 text-xs sm:text-sm text-[#1C1917] focus:outline-2 focus:outline-[#14532D]"
                >
                  <option value="Tümü">Tüm Katmanlar (5)</option>
                  {SOURCE_CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="schema-sim-topic"
                  className="block text-xs font-medium text-[#57534E] mb-1.5"
                >
                  Konu Başlığı (konu_basliklari)
                </label>
                <select
                  id="schema-sim-topic"
                  value={simTopic}
                  onChange={(e) => setSimTopic(e.target.value as 'Tümü' | LibraryTopic)}
                  className="w-full bg-[#F9F7F2] border border-[#D6CEBE] rounded-md px-3 py-2 text-xs sm:text-sm text-[#1C1917] focus:outline-2 focus:outline-[#14532D]"
                >
                  <option value="Tümü">Tüm Konu Başlıkları</option>
                  {LIBRARY_TOPICS.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="schema-sim-era"
                  className="block text-xs font-medium text-[#57534E] mb-1.5"
                >
                  Eser Dönemi (eserler.donem)
                </label>
                <select
                  id="schema-sim-era"
                  value={simEra}
                  onChange={(e) => setSimEra(e.target.value as 'Tümü' | LibraryEra)}
                  className="w-full bg-[#F9F7F2] border border-[#D6CEBE] rounded-md px-3 py-2 text-xs sm:text-sm text-[#1C1917] focus:outline-2 focus:outline-[#14532D]"
                >
                  <option value="Tümü">Klasik ve Modern</option>
                  <option value="Klasik">Yalnızca Klasik</option>
                  <option value="Modern">Yalnızca Modern</option>
                </select>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="text-xs font-semibold text-[#57534E]">
                  Üretilen PostgreSQL Sorgusu
                </span>
                <button
                  type="button"
                  onClick={handleCopyQuery}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#14532D] hover:text-[#0F3F22] cursor-pointer"
                >
                  {copiedSql ? (
                    <>
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Kopyalandı</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Sorguyu Kopyala</span>
                    </>
                  )}
                </button>
              </div>
              <pre className="p-4 bg-[#1C1917] text-[#F5F2EB] font-mono text-xs leading-relaxed rounded-md overflow-x-auto">
                <code>{generatedSql}</code>
              </pre>
            </div>
          </div>

          {/* Live Matching Rows */}
          <div className="lg:col-span-5 bg-white border border-[#E3DDD1] rounded-md p-6">
            <div className="flex items-baseline justify-between gap-2 pb-3 border-b border-[#EFEAE0] mb-3">
              <h4 className="font-serif text-xl font-semibold text-[#1C1917]">
                Sorgu Sonucu Kayıtları
              </h4>
              <span className="font-mono text-xs text-[#14532D] tabular-nums">
                {matchedWorks.length} eser
              </span>
            </div>

            {matchedWorks.length === 0 ? (
              <p className="text-sm text-[#57534E] py-6 text-center">
                Seçili kriterlerle eşleşen kayıt bulunmuyor.
              </p>
            ) : (
              <ul className="divide-y divide-[#EFEAE0] max-h-[340px] overflow-y-auto pr-1">
                {matchedWorks.map((w) => (
                  <li key={w.id} className="py-3 first:pt-0 last:pb-0">
                    <div className="flex items-center justify-between gap-2 text-[11px] text-[#57534E]">
                      <span className="font-mono text-[#14532D] tabular-nums">{w.accession}</span>
                      <span>
                        {resolveSourceCategory(w)} · {w.era}
                      </span>
                    </div>
                    <p className="mt-0.5 text-sm font-semibold text-[#1C1917]">{w.title}</p>
                    <p className="text-xs text-[#57534E]">{w.author}</p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </section>

      {/* 04. Complete PostgreSQL DDL Code Reference */}
      <section className="pt-4 border-t border-[#D6CEBE]">
        <div className="flex flex-wrap items-baseline justify-between gap-3 mb-4">
          <div>
            <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917]">
              04. Tam PostgreSQL DDL Şeması
            </h3>
            <p className="text-sm text-[#57534E] mt-1">
              Temel kaynak katmanları, Kur’ân/Hadis nass indeksi, delil atıf bağlantıları,
              hiyerarşik konu ağacı, Türkçe tam metin arama (TSVECTOR/GIN) ve metin–şerh
              ilişkileriyle kuruluma hazır SQL betiği.
            </p>
          </div>
        </div>
        <pre className="p-5 bg-[#1C1917] text-[#F5F2EB] font-mono text-xs leading-[1.7] rounded-md overflow-x-auto max-h-[460px]">
          <code>{POSTGRES_DDL_SQL}</code>
        </pre>
      </section>
    </div>
  );
}
