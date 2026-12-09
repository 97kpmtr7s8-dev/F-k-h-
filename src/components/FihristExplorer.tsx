import { useEffect, useMemo, useState } from 'react';
import { Check, Copy, ListTree, Search, X } from 'lucide-react';
import { getWorkFihrist } from '../data/libraryFihrist';
import type { ClassicalWork, FihristChapter } from '../types/fiqh';

const MADHHAB_FILTERS: ('Tümü' | ClassicalWork['madhhab'])[] = [
  'Tümü',
  'Kur’ân / Tefsir',
  'Hadis / Sünnet',
  'Hanefî',
  'Şâfiî',
  'Mâlikî',
  'Hanbelî',
  'Usûl / Müşterek',
  'Osmanlı Kanunlaştırma',
  'Mukayeseli / Çağdaş',
];

function chapterMatchesQuery(chapter: FihristChapter, normalizedQuery: string): boolean {
  if (!normalizedQuery) return true;
  return (
    chapter.titleTr.toLocaleLowerCase('tr').includes(normalizedQuery) ||
    chapter.arabicTitle.toLocaleLowerCase('tr').includes(normalizedQuery) ||
    chapter.volumeHint.toLocaleLowerCase('tr').includes(normalizedQuery) ||
    chapter.subtopics.some((s) => s.toLocaleLowerCase('tr').includes(normalizedQuery))
  );
}

interface FihristPanelProps {
  work: ClassicalWork;
  initialQuery?: string;
}

function FihristPanel({ work, initialQuery = '' }: FihristPanelProps) {
  const [chapterQuery, setChapterQuery] = useState(initialQuery);
  const [copiedChapterKey, setCopiedChapterKey] = useState<string | null>(null);

  useEffect(() => {
    setChapterQuery(initialQuery);
  }, [work.id, initialQuery]);

  const fihrist = useMemo(() => getWorkFihrist(work), [work]);

  const filteredChapters = useMemo(() => {
    const q = chapterQuery.trim().toLocaleLowerCase('tr');
    if (!q) return fihrist.chapters;
    return fihrist.chapters.filter((ch) => chapterMatchesQuery(ch, q));
  }, [fihrist.chapters, chapterQuery]);

  const handleCopyArabicHeading = async (chapter: FihristChapter) => {
    const key = `${work.id}-${chapter.number}`;
    try {
      await navigator.clipboard.writeText(chapter.arabicTitle);
      setCopiedChapterKey(key);
      window.setTimeout(() => setCopiedChapterKey(null), 1800);
    } catch {
      setCopiedChapterKey(null);
    }
  };

  return (
    <div className="space-y-5">
      {/* Work Bibliographic Banner */}
      <div className="pb-5 border-b border-[#E3DDD1] space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#57534E]">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono tabular-nums font-medium text-[#14532D]">
              {work.accession}
            </span>
            <span aria-hidden="true">·</span>
            <span>{work.madhhab}</span>
            <span aria-hidden="true">·</span>
            <span>{work.volumes}</span>
            <span aria-hidden="true">·</span>
            <span>{work.language}</span>
          </div>
          <span className="font-mono text-[11px] text-[#78716C] tabular-nums">
            {fihrist.chapters.length} ana bölüm
          </span>
        </div>

        <div className="min-w-0">
          <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917] leading-snug">
            {work.title}
          </h3>
          <p className="mt-1 text-sm text-[#44403C]">{work.author}</p>
          <p className="mt-1.5 text-xs text-[#78716C]">{fihrist.editionNote}</p>
        </div>
      </div>

      {/* Chapter Search Strip */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search
            className="w-4 h-4 text-[#78716C] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={chapterQuery}
            onChange={(e) => setChapterQuery(e.target.value)}
            placeholder="Bu fihristte bab, konu veya Arapça başlık ara..."
            aria-label="Fihrist içinde ara"
            className="w-full bg-[#F9F7F2] border border-[#D6CEBE] rounded-md pl-9 pr-3 py-2 text-xs sm:text-sm text-[#1C1917] placeholder:text-[#A8A29E] focus:outline-2 focus:outline-[#14532D]"
          />
        </div>

        <p className="text-xs text-[#78716C] tabular-nums">
          {filteredChapters.length} / {fihrist.chapters.length} bölüm gösteriliyor
        </p>
      </div>

      {/* Hairline-Separated Turkish + Arabic Fihrist Rows */}
      {filteredChapters.length === 0 ? (
        <div className="py-10 text-center border border-[#EFEAE0] rounded-md bg-[#FAF8F3]">
          <p className="font-serif text-xl text-[#1C1917]">Eşleşen fihrist bölümü bulunamadı</p>
          <button
            type="button"
            onClick={() => setChapterQuery('')}
            className="mt-3 text-xs font-medium text-[#14532D] hover:underline cursor-pointer"
          >
            Tüm bölümleri göster
          </button>
        </div>
      ) : (
        <ol className="divide-y divide-[#EFEAE0] border-y border-[#E3DDD1]">
          {filteredChapters.map((chapter) => {
            const copyKey = `${work.id}-${chapter.number}`;
            const isCopied = copiedChapterKey === copyKey;

            return (
              <li
                key={chapter.number}
                className="py-4 flex flex-col md:flex-row md:items-start justify-between gap-4"
              >
                <div className="flex items-start gap-4 min-w-0 flex-1">
                  <div className="w-16 shrink-0 pt-0.5">
                    <span className="block font-mono text-xs font-semibold text-[#14532D] tabular-nums">
                      {chapter.number}
                    </span>
                    <span className="block font-mono text-[11px] text-[#78716C] mt-0.5">
                      {chapter.volumeHint}
                    </span>
                  </div>

                  <div className="min-w-0 flex-1">
                    <h4 className="font-serif text-xl font-semibold text-[#1C1917] leading-snug">
                      {chapter.titleTr}
                    </h4>
                    <p
                      dir="rtl"
                      lang="ar"
                      className="mt-1 font-serif text-base text-[#14532D] text-left"
                    >
                      {chapter.arabicTitle}
                    </p>
                    <p className="mt-2 text-xs text-[#57534E] leading-relaxed">
                      {chapter.subtopics.join(' · ')}
                    </p>
                  </div>
                </div>

                <div className="flex items-center shrink-0 pl-20 md:pl-0">
                  <button
                    type="button"
                    onClick={() => handleCopyArabicHeading(chapter)}
                    title="Arapça bab başlığını kopyala"
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-medium text-[#57534E] hover:text-[#1C1917] border border-[#E3DDD1] hover:border-[#D6CEBE] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {isCopied ? (
                      <>
                        <Check className="w-3 h-3 text-[#14532D]" aria-hidden="true" />
                        <span className="text-[#14532D]">Arapça Kopyalandı</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" aria-hidden="true" />
                        <span>Arapça Başlık</span>
                      </>
                    )}
                  </button>
                </div>
              </li>
            );
          })}
        </ol>
      )}
    </div>
  );
}

interface WorkFihristModalProps {
  work: ClassicalWork;
  onClose: () => void;
}

export function WorkFihristModal({ work, onClose }: WorkFihristModalProps) {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${work.title} Türkçe Fihristi`}
      onClick={onClose}
      className="fixed inset-0 z-50 bg-[#1C1917]/55 backdrop-blur-[2px] flex items-center justify-center p-4 sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[880px] max-h-[88vh] bg-white border border-[#D6CEBE] rounded-md shadow-xl flex flex-col overflow-hidden"
      >
        <div className="px-6 py-3.5 bg-[#FAF8F3] border-b border-[#E3DDD1] flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs font-medium text-[#14532D]">
            <ListTree className="w-4 h-4" aria-hidden="true" />
            <span>Türkçe Eser Fihristi</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fihrist penceresini kapat"
            className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-[#57534E] hover:text-[#1C1917] rounded transition-colors cursor-pointer"
          >
            <span>Kapat</span>
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto flex-1">
          <FihristPanel work={work} />
        </div>
      </div>
    </div>
  );
}

interface LibraryFihristTabProps {
  works: ClassicalWork[];
}

export function LibraryFihristTab({ works }: LibraryFihristTabProps) {
  const [globalQuery, setGlobalQuery] = useState('');
  const [madhhabFilter, setMadhhabFilter] = useState<'Tümü' | ClassicalWork['madhhab']>('Tümü');
  const [selectedWorkId, setSelectedWorkId] = useState<string>(works[0]?.id ?? '');

  const normalizedQuery = globalQuery.trim().toLocaleLowerCase('tr');

  const matchingWorks = useMemo(() => {
    return works.filter((w) => {
      if (madhhabFilter !== 'Tümü' && w.madhhab !== madhhabFilter) return false;
      if (!normalizedQuery) return true;
      const fihrist = getWorkFihrist(w);
      return (
        w.title.toLocaleLowerCase('tr').includes(normalizedQuery) ||
        w.author.toLocaleLowerCase('tr').includes(normalizedQuery) ||
        w.accession.toLocaleLowerCase('tr').includes(normalizedQuery) ||
        fihrist.chapters.some((ch) => chapterMatchesQuery(ch, normalizedQuery))
      );
    });
  }, [works, madhhabFilter, normalizedQuery]);

  const activeWork = useMemo(() => {
    return matchingWorks.find((w) => w.id === selectedWorkId) ?? matchingWorks[0] ?? null;
  }, [matchingWorks, selectedWorkId]);

  const totalChaptersCount = useMemo(() => {
    return works.reduce((acc, w) => acc + getWorkFihrist(w).chapters.length, 0);
  }, [works]);

  return (
    <section className="space-y-6">
      {/* Top Cross-Book Fihrist Search & Madhhab Filter */}
      <div className="bg-white border border-[#E3DDD1] rounded-md p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-2xl font-semibold text-[#1C1917]">
            Türkçe Kaynak Fihristleri Dizini
          </h2>
          <p className="mt-1 text-xs sm:text-sm text-[#57534E]">
            {works.length} kaynağın {totalChaptersCount} ana bölümünü, Arapça bab başlıkları ve alt
            konularıyla birlikte Türkçe olarak inceleyin.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center gap-3 shrink-0">
          <select
            aria-label="Mezhebe göre fihrist filtrele"
            value={madhhabFilter}
            onChange={(e) =>
              setMadhhabFilter(e.target.value as 'Tümü' | ClassicalWork['madhhab'])
            }
            className="bg-[#F9F7F2] border border-[#D6CEBE] rounded-md px-3 py-2 text-xs font-medium text-[#1C1917] focus:outline-2 focus:outline-[#14532D]"
          >
            {MADHHAB_FILTERS.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>

          <div className="relative w-full sm:w-80">
            <Search
              className="w-4 h-4 text-[#78716C] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={globalQuery}
              onChange={(e) => setGlobalQuery(e.target.value)}
              placeholder="Tüm fihristlerde konu veya bab ara..."
              aria-label="Tüm kaynak fihristlerinde ara"
              className="w-full bg-[#F9F7F2] border border-[#D6CEBE] rounded-md pl-9 pr-3 py-2 text-sm text-[#1C1917] placeholder:text-[#A8A29E] focus:outline-2 focus:outline-[#14532D]"
            />
          </div>
        </div>
      </div>

      {/* Master-Detail Fihrist Workspace */}
      {matchingWorks.length === 0 ? (
        <div className="py-14 text-center bg-white border border-[#E3DDD1] rounded-md">
          <p className="font-serif text-2xl text-[#1C1917]">
            Aranan bölümle eşleşen kaynak fihristi bulunamadı
          </p>
          <button
            type="button"
            onClick={() => {
              setGlobalQuery('');
              setMadhhabFilter('Tümü');
            }}
            className="mt-4 px-4 py-2 text-xs font-medium text-white bg-[#14532D] rounded-md hover:bg-[#0F3F22] cursor-pointer"
          >
            Filtreyi Temizle
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Rail: Selectable Works List */}
          <aside className="lg:col-span-4 bg-white border border-[#E3DDD1] rounded-md overflow-hidden">
            <div className="px-4 py-3 bg-[#FAF8F3] border-b border-[#E3DDD1] flex items-center justify-between text-xs text-[#57534E]">
              <span className="font-medium text-[#1C1917]">Kaynaklar</span>
              <span className="font-mono tabular-nums">{matchingWorks.length} eser</span>
            </div>

            <ul className="divide-y divide-[#EFEAE0] max-h-[680px] overflow-y-auto">
              {matchingWorks.map((work) => {
                const isSelected = activeWork?.id === work.id;
                const fihrist = getWorkFihrist(work);

                return (
                  <li key={work.id}>
                    <button
                      type="button"
                      onClick={() => setSelectedWorkId(work.id)}
                      className={`w-full text-left px-4 py-3.5 transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-[#14532D]/[0.07]'
                          : 'hover:bg-[#FAF8F3]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 text-[11px] text-[#78716C] mb-1">
                        <span className="font-mono tabular-nums text-[#14532D] font-medium">
                          {work.accession} · {work.madhhab}
                        </span>
                        <span className="font-mono tabular-nums">
                          {fihrist.chapters.length} bölüm
                        </span>
                      </div>
                      <p
                        className={`font-serif text-lg font-semibold leading-snug ${
                          isSelected ? 'text-[#14532D]' : 'text-[#1C1917]'
                        }`}
                      >
                        {work.title}
                      </p>
                      <div className="mt-1 flex items-center justify-between gap-2 text-xs text-[#57534E]">
                        <span className="truncate">{work.author}</span>
                        <span className="font-mono text-[10px] text-[#78716C] shrink-0">
                          {work.language === 'Arapça' ? 'AR' : 'TR'}
                        </span>
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>
          </aside>

          {/* Right Reading Canvas: Selected Work's Turkish Fihrist */}
          <div className="lg:col-span-8 bg-white border border-[#E3DDD1] rounded-md p-6">
            {activeWork && (
              <FihristPanel
                work={activeWork}
                initialQuery={
                  normalizedQuery &&
                  !activeWork.title.toLocaleLowerCase('tr').includes(normalizedQuery) &&
                  !activeWork.author.toLocaleLowerCase('tr').includes(normalizedQuery)
                    ? globalQuery
                    : ''
                }
              />
            )}
          </div>
        </div>
      )}
    </section>
  );
}
