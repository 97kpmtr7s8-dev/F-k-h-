import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  Search,
} from 'lucide-react';
import { MECELLE_KAIDELERI } from '../data/usulAndKaideler';
import type { FiqhMesele, KaideCluster } from '../types/fiqh';
import { EditorialImage } from './EditorialImage';
import { MecelleAnalizPanel } from './MecelleAnalizPanel';

interface KaidelerViewProps {
  initialKaideId?: string | null;
  bookmarkedKaideIds: string[];
  onToggleKaideBookmark: (id: string) => void;
  onOpenMesele: (mesele: FiqhMesele) => void;
  onOpenUsulSource?: (sourceId: string) => void;
  onSaveKaideNote?: (title: string, citationRef: string, content: string) => void;
}

type ArticleRange = 'all' | '1-25' | '26-50' | '51-75' | '76-100';

const CLUSTER_FILTERS: ('Tümü' | 'Kavâid-i Hamse' | KaideCluster)[] = [
  'Tümü',
  'Kavâid-i Hamse',
  'Mukaddime ve Tarif',
  'Niyet ve Maksat',
  'Yakîn ve Şek',
  'Meşakkat ve Teysîr',
  'Zararın İzalesi',
  'Örf ve Âdet',
  'Tasarruf ve Tâbiiyyet',
  'Kelâm ve İrade Yorumu',
  'İspat ve Yargılama',
  'Tazmin ve Sorumluluk',
];

const ARTICLE_RANGES: { id: ArticleRange; label: string; min: number; max: number }[] = [
  { id: 'all', label: 'Tümü (1–100)', min: 1, max: 100 },
  { id: '1-25', label: 'Md. 1–25', min: 1, max: 25 },
  { id: '26-50', label: 'Md. 26–50', min: 26, max: 50 },
  { id: '51-75', label: 'Md. 51–75', min: 51, max: 75 },
  { id: '76-100', label: 'Md. 76–100', min: 76, max: 100 },
];

export function KaidelerView({
  initialKaideId,
  bookmarkedKaideIds,
  onToggleKaideBookmark,
  onOpenMesele,
  onOpenUsulSource,
  onSaveKaideNote,
}: KaidelerViewProps) {
  const [cluster, setCluster] = useState<'Tümü' | 'Kavâid-i Hamse' | KaideCluster>('Tümü');
  const [range, setRange] = useState<ArticleRange>('all');
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState<string>(
    initialKaideId ?? MECELLE_KAIDELERI[1].id,
  );
  const readingSheetRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (initialKaideId) {
      setSelectedId(initialKaideId);
      setCluster('Tümü');
      setRange('all');
      setQuery('');
      const timer = window.setTimeout(() => {
        readingSheetRef.current?.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });
      }, 90);
      return () => window.clearTimeout(timer);
    }
  }, [initialKaideId]);

  const activeRangeDef =
    ARTICLE_RANGES.find((r) => r.id === range) ?? ARTICLE_RANGES[0];

  const filtered = useMemo(() => {
    const q = query.trim().toLocaleLowerCase('tr');
    return MECELLE_KAIDELERI.filter((k) => {
      if (k.articleNumber < activeRangeDef.min || k.articleNumber > activeRangeDef.max) {
        return false;
      }
      if (cluster === 'Kavâid-i Hamse' && !k.isGrandMaxim) return false;
      if (cluster !== 'Tümü' && cluster !== 'Kavâid-i Hamse' && k.cluster !== cluster) {
        return false;
      }
      if (!q) return true;
      return (
        k.turkishText.toLocaleLowerCase('tr').includes(q) ||
        k.modernMeaning.toLocaleLowerCase('tr').includes(q) ||
        k.commentary.toLocaleLowerCase('tr').includes(q) ||
        k.arabicText.includes(q) ||
        `madde ${k.articleNumber}`.includes(q) ||
        String(k.articleNumber) === q
      );
    });
  }, [cluster, query, activeRangeDef.min, activeRangeDef.max]);

  const activeIndex = useMemo(() => {
    const idx = filtered.findIndex((k) => k.id === selectedId);
    return idx >= 0 ? idx : 0;
  }, [filtered, selectedId]);

  const activeKaide = filtered[activeIndex] ?? MECELLE_KAIDELERI[0];
  const prevKaide = activeIndex > 0 ? filtered[activeIndex - 1] : null;
  const nextKaide =
    activeIndex >= 0 && activeIndex < filtered.length - 1
      ? filtered[activeIndex + 1]
      : null;

  const isSaved = bookmarkedKaideIds.includes(activeKaide.id);

  const handleJumpToKaide = (targetId: string) => {
    const isVisibleInCurrentFilter = filtered.some((k) => k.id === targetId);
    if (!isVisibleInCurrentFilter) {
      setCluster('Tümü');
      setRange('all');
      setQuery('');
    }
    setSelectedId(targetId);
    readingSheetRef.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  };

  return (
    <div className="max-w-[1240px] mx-auto px-5 sm:px-8 pt-10 pb-20 space-y-12">
      {/* Editorial Intro + Mecelle Scales Archival Visual */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch pb-10 border-b border-[#E3DDD1]">
        <div className="lg:col-span-7 flex flex-col justify-center">
          <p className="text-xs font-medium text-[#57534E] mb-3">
            Mecelle-i Ahkâm-ı Adliyye · İlk 100 Madde · Analiz ve Misallendirme
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#1C1917] leading-[1.1] headline-balance">
            Mecelle Küllî Kaideleri: Analiz ve Misallendirme
          </h1>
          <p className="mt-4 text-base text-[#44403C] leading-relaxed max-w-xl">
            Mecelle’nin 1. maddesinden 100. maddesine kadar bütün küllî kaidelerini seçin; her
            kaidenin hukukî tanımını, dayandığı usûl prensibini, şer’î senedini ve ilgili fıkhî
            meselelerden güncel tatbikat örneklerini etkileşimli olarak inceleyin.
          </p>
        </div>

        <div className="lg:col-span-5">
          <EditorialImage
            src="/src/assets/images/archive_mecelle_scales_1796286271181.jpg"
            alt="Antika pirinç adalet terazisi ve koyu yeşil deri ciltli Osmanlı kanunnamesi"
            figureLabel="Fig. 3"
            caption="Mîzân ve tedvin geleneği — Mecelle ilk 100 madde usûlî analiz ve misallendirme koleksiyonu."
            aspectClass="aspect-[4/3]"
          />
        </div>
      </section>

      {/* Filter Toolbar */}
      <section className="space-y-5">
        {/* Range + Search Row */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-1.5">
            {ARTICLE_RANGES.map((item) => {
              const active = range === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setRange(item.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums ${
                    active
                      ? 'bg-[#14532D] text-white border-[#14532D]'
                      : 'bg-white text-[#44403C] border-[#E3DDD1] hover:border-[#14532D]/50 hover:text-[#1C1917]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <span className="ml-2 font-mono text-xs text-[#78716C] tabular-nums">
              {filtered.length} / {MECELLE_KAIDELERI.length} madde
            </span>
          </div>

          <div className="relative w-full md:w-72 shrink-0">
            <Search
              className="w-4 h-4 text-[#78716C] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Madde no (örn. 36, 85) veya kaide ara..."
              aria-label="Kaideler içinde ara"
              className="w-full bg-white border border-[#D6CEBE] rounded-md pl-9 pr-3 py-2 text-sm text-[#1C1917] placeholder:text-[#A8A29E] focus:outline-2 focus:outline-[#14532D]"
            />
          </div>
        </div>

        {/* Cluster Filter Strip */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
          {CLUSTER_FILTERS.map((item) => {
            const active = cluster === item;
            return (
              <button
                key={item}
                type="button"
                onClick={() => setCluster(item)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#1C1917] text-white'
                    : 'bg-[#F1EDE4] text-[#57534E] hover:text-[#1C1917] hover:bg-[#E7E0D2]'
                }`}
              >
                {item}
              </button>
            );
          })}
        </div>

        {filtered.length === 0 ? (
          <div className="py-14 text-center bg-white border border-[#E3DDD1] rounded-md">
            <p className="font-serif text-2xl text-[#1C1917]">Eşleşen madde bulunamadı</p>
            <button
              type="button"
              onClick={() => {
                setCluster('Tümü');
                setRange('all');
                setQuery('');
              }}
              className="mt-4 px-4 py-2 text-xs font-medium text-white bg-[#14532D] rounded-md hover:bg-[#0F3F22] cursor-pointer"
            >
              Tüm 100 Maddeyi Göster
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Scrollable Index List (4 cols) */}
            <div className="lg:col-span-4 divide-y divide-[#E3DDD1] border-y border-[#E3DDD1] lg:max-h-[960px] lg:overflow-y-auto lg:pr-1">
              {filtered.map((kaide) => {
                const selected = kaide.id === activeKaide.id;
                return (
                  <button
                    key={kaide.id}
                    type="button"
                    onClick={() => setSelectedId(kaide.id)}
                    className={`w-full text-left py-3.5 px-3.5 transition-colors cursor-pointer ${
                      selected ? 'bg-white' : 'hover:bg-[#F1EDE4]/60'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 text-xs text-[#57534E] mb-1">
                      <span className="font-mono tabular-nums text-[#14532D] font-medium whitespace-nowrap">
                        Madde {kaide.articleNumber}
                      </span>
                      <span className="truncate text-[11px]">
                        {kaide.isGrandMaxim ? 'Kavâid-i Hamse' : kaide.cluster}
                      </span>
                    </div>
                    <p
                      className={`font-serif text-[17px] leading-snug ${
                        selected
                          ? 'text-[#14532D] font-semibold'
                          : 'text-[#1C1917] font-medium'
                      }`}
                    >
                      {kaide.turkishText}
                    </p>
                    <p className="mt-1 text-xs text-[#57534E] line-clamp-1">
                      {kaide.modernMeaning}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Right Deep Maxim Commentary + Analiz ve Misallendirme Panel (8 cols) */}
            <div
              ref={readingSheetRef}
              className="lg:col-span-8 bg-white border border-[#E3DDD1] rounded-md p-6 sm:p-8 scroll-mt-24"
            >
              <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#EFEAE0]">
                <div className="text-xs text-[#57534E] flex flex-wrap items-center gap-x-2 gap-y-1">
                  <span className="font-mono tabular-nums text-[#14532D] font-medium">
                    Mecelle · Madde {activeKaide.articleNumber} / 100
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{activeKaide.cluster}</span>
                  {activeKaide.isGrandMaxim && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="font-semibold text-[#1E3A5F]">Beş Temel Kaideden Biri</span>
                    </>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => onToggleKaideBookmark(activeKaide.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isSaved
                      ? 'bg-[#14532D] text-white'
                      : 'bg-[#F1EDE4] text-[#1C1917] hover:bg-[#E5DEC9]'
                  }`}
                >
                  {isSaved ? (
                    <>
                      <BookmarkCheck className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Kayıtlı</span>
                    </>
                  ) : (
                    <>
                      <Bookmark className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Deftere Kaydet</span>
                    </>
                  )}
                </button>
              </div>

              <h2 className="mt-5 font-serif text-3xl sm:text-4xl font-semibold text-[#1C1917] leading-tight headline-balance">
                “{activeKaide.turkishText}”
              </h2>

              <p dir="rtl" lang="ar" className="mt-3 font-serif text-2xl text-[#57534E] text-left">
                {activeKaide.arabicText}
              </p>

              {/* Interactive Analiz ve Misallendirme Panel */}
              <MecelleAnalizPanel
                key={activeKaide.id}
                kaide={activeKaide}
                onSelectKaide={handleJumpToKaide}
                onOpenMesele={onOpenMesele}
                onOpenUsulSource={onOpenUsulSource}
                onSaveAnalysisNote={onSaveKaideNote}
              />

              {/* Sequential Previous / Next Article Controls */}
              <div className="mt-8 pt-5 border-t border-[#EFEAE0] flex items-center justify-between gap-3">
                <button
                  type="button"
                  disabled={!prevKaide}
                  onClick={() => prevKaide && handleJumpToKaide(prevKaide.id)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-[#F9F7F2] border border-[#E3DDD1] rounded-md text-[#292524] hover:border-[#14532D]/50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{prevKaide ? `Madde ${prevKaide.articleNumber}` : 'Başlangıç'}</span>
                </button>

                <span className="font-mono text-xs text-[#78716C] tabular-nums">
                  {activeIndex + 1} / {filtered.length}
                </span>

                <button
                  type="button"
                  disabled={!nextKaide}
                  onClick={() => nextKaide && handleJumpToKaide(nextKaide.id)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-[#F9F7F2] border border-[#E3DDD1] rounded-md text-[#292524] hover:border-[#14532D]/50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>{nextKaide ? `Madde ${nextKaide.articleNumber}` : 'Son Madde'}</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
