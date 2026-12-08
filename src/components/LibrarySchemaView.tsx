import { useMemo, useState } from 'react';
import { Check, Copy, Database, Download } from 'lucide-react';
import {
  buildTopicFilterSql,
  LIBRARY_DB_TABLES,
  LIBRARY_TOPICS,
  POSTGRES_DDL_SQL,
} from '../data/librarySchema';
import type { ClassicalWork, LibraryEra, LibraryTopic } from '../types/fiqh';

interface LibrarySchemaViewProps {
  works: ClassicalWork[];
}

export function LibrarySchemaView({ works }: LibrarySchemaViewProps) {
  const [selectedTableId, setSelectedTableId] = useState<string>(LIBRARY_DB_TABLES[0].id);
  const [simTopic, setSimTopic] = useState<'Tümü' | LibraryTopic>('Muamelat & İslam İktisadı');
  const [simEra, setSimEra] = useState<'Tümü' | LibraryEra>('Tümü');
  const [copiedDdl, setCopiedDdl] = useState(false);
  const [copiedSql, setCopiedSql] = useState(false);

  const activeTable =
    LIBRARY_DB_TABLES.find((t) => t.id === selectedTableId) ?? LIBRARY_DB_TABLES[0];

  const generatedSql = useMemo(
    () => buildTopicFilterSql(simTopic, simEra),
    [simTopic, simEra],
  );

  const matchedWorks = useMemo(() => {
    return works.filter((w) => {
      if (simEra !== 'Tümü' && w.era !== simEra) return false;
      if (simTopic !== 'Tümü' && !w.topics.includes(simTopic)) return false;
      return true;
    });
  }, [works, simEra, simTopic]);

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
    const fullScript = `${POSTGRES_DDL_SQL}\n-- Örnek Konu Bazlı Filtreleme Sorgusu\n${generatedSql}\n`;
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

  return (
    <div className="space-y-14">
      {/* Architecture Overview & Export Actions */}
      <section className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 pb-6 border-b border-[#E3DDD1]">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-[#57534E] mb-2">
            İlişkisel Veritabanı Tasarımı · 3NF Normalizasyon · PostgreSQL 16+
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1C1917] leading-tight">
            Dijital Fıkıh Kütüphanesi Veritabanı Şeması
          </h2>
          <p className="mt-2 text-sm text-[#44403C] leading-relaxed">
            Klasik ve modern fıkıh eserlerini, hiyerarşik konu taksonomisini (Kitâb → Bâb →
            Fasıl), çoka-çok konu eşleştirmelerini ve metin–şerh–hâşiye soy ağacını modelleyen
            7 tablolu ilişkisel veritabanı mimarisi.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={handleCopyDdl}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-[#1C1917] bg-white border border-[#D6CEBE] hover:border-[#14532D] rounded-md transition-colors cursor-pointer whitespace-nowrap"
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
            onClick={handleDownloadSql}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-white bg-[#14532D] hover:bg-[#0F3F22] rounded-md transition-colors cursor-pointer whitespace-nowrap"
          >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Şemayı İndir (.sql)</span>
          </button>
        </div>
      </section>

      {/* Interactive Table & Column Inspector */}
      <section>
        <div className="mb-5">
          <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917]">
            01. Tablo ve İlişki Mimarisi ({LIBRARY_DB_TABLES.length} Tablo)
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
                    <span className="font-mono text-[#14532D] font-medium">
                      0{idx + 1}. {tbl.tableName}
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

      {/* Live Topic-Filtered SQL Query Simulator */}
      <section className="pt-4 border-t border-[#D6CEBE]">
        <div className="mb-6">
          <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917]">
            02. Konu Başlığına Göre Canlı Sorgu Önizlemesi
          </h3>
          <p className="text-sm text-[#57534E] mt-1">
            Konu başlığı ve dönem seçerek şemanın ürettiği SQL sorgusunu ve katalogdaki eşleşen
            kayıtları anlık test edin.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Query Controls + Generated SQL */}
          <div className="lg:col-span-7 bg-white border border-[#E3DDD1] rounded-md p-6 space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="schema-sim-topic"
                  className="block text-xs font-medium text-[#57534E] mb-1.5"
                >
                  Konu Başlığı (konu_basliklari.slug)
                </label>
                <select
                  id="schema-sim-topic"
                  value={simTopic}
                  onChange={(e) => setSimTopic(e.target.value as 'Tümü' | LibraryTopic)}
                  className="w-full bg-[#F9F7F2] border border-[#D6CEBE] rounded-md px-3 py-2 text-sm text-[#1C1917] focus:outline-2 focus:outline-[#14532D]"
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
                  className="w-full bg-[#F9F7F2] border border-[#D6CEBE] rounded-md px-3 py-2 text-sm text-[#1C1917] focus:outline-2 focus:outline-[#14532D]"
                >
                  <option value="Tümü">Klasik ve Modern (Tümü)</option>
                  <option value="Klasik">Yalnızca Klasik Eserler</option>
                  <option value="Modern">Yalnızca Modern Eserler</option>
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
                        {w.era} · {w.madhhab}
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

      {/* Complete PostgreSQL DDL Code Reference */}
      <section className="pt-4 border-t border-[#D6CEBE]">
        <div className="flex flex-wrap items-baseline justify-between gap-3 mb-4">
          <div>
            <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917]">
              03. Tam PostgreSQL DDL Şeması
            </h3>
            <p className="text-sm text-[#57534E] mt-1">
              ENUM tanımları, hiyerarşik konu ağacı, Türkçe tam metin arama (TSVECTOR/GIN) ve
              metin–şerh ilişkileriyle kuruluma hazır SQL betiği.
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
