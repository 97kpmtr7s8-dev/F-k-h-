import { useEffect, useMemo, useState } from 'react';
import {
  ArrowUpRight,
  BookmarkPlus,
  Check,
  ExternalLink,
  Search,
  X,
} from 'lucide-react';
import { FURUAT_KITABLARI, FURUAT_QUARTERS } from '../data/furuatData';
import { FIQH_MESELELER } from '../data/meseleler';
import {
  buildShamelaTopicUrl,
  resolveShamelaLinksForCitation,
} from '../data/shamelaCitations';
import { MECELLE_KAIDELERI, USUL_SOURCES } from '../data/usulAndKaideler';
import type { FiqhMesele, FuruatKitab, FuruatQuarter } from '../types/fiqh';
import { GlossaryText } from './GlossaryText';

interface FuruatViewProps {
  initialKitabId?: string | null;
  onOpenMesele: (mesele: FiqhMesele) => void;
  onOpenKaide: (kaideId: string) => void;
  onOpenUsulSource: (sourceId: string) => void;
  onSaveKitabNote?: (title: string, citationRef: string, content: string) => void;
}

export function FuruatView({
  initialKitabId,
  onOpenMesele,
  onOpenKaide,
  onOpenUsulSource,
  onSaveKitabNote,
}: FuruatViewProps) {
  const [selectedQuarter, setSelectedQuarter] = useState<'Tümü' | FuruatQuarter>('Tümü');
  const [query, setQuery] = useState('');
  const [selectedKitabId, setSelectedKitabId] = useState<string>(
    initialKitabId ?? FURUAT_KITABLARI[0].id,
  );
  const [savedKitabId, setSavedKitabId] = useState<string | null>(null);

  useEffect(() => {
    if (!initialKitabId) return;
    const match = FURUAT_KITABLARI.find((k) => k.id === initialKitabId);
    if (match) {
      setSelectedQuarter('Tümü');
      setQuery('');
      setSelectedKitabId(match.id);
    }
  }, [initialKitabId]);

  const filteredKitablar = useMemo(() => {
    const q = query.trim().toLocaleLowerCase('tr');
    return FURUAT_KITABLARI.filter((kitab) => {
      if (selectedQuarter !== 'Tümü' && kitab.quarter !== selectedQuarter) {
        return false;
      }
      if (!q) return true;
      return (
        kitab.kitabTitle.toLocaleLowerCase('tr').includes(q) ||
        kitab.turkishTitle.toLocaleLowerCase('tr').includes(q) ||
        kitab.code.toLocaleLowerCase('tr').includes(q) ||
        kitab.summary.toLocaleLowerCase('tr').includes(q) ||
        kitab.subBabs.some(
          (b) =>
            b.title.toLocaleLowerCase('tr').includes(q) ||
            b.focus.toLocaleLowerCase('tr').includes(q),
        ) ||
        kitab.keyRulings.some(
          (r) =>
            r.heading.toLocaleLowerCase('tr').includes(q) ||
            r.ruling.toLocaleLowerCase('tr').includes(q) ||
            r.madhhabNuance.toLocaleLowerCase('tr').includes(q),
        )
      );
    });
  }, [selectedQuarter, query]);

  const activeKitab: FuruatKitab | null = useMemo(() => {
    if (filteredKitablar.length === 0) return null;
    return (
      filteredKitablar.find((k) => k.id === selectedKitabId) ?? filteredKitablar[0]
    );
  }, [filteredKitablar, selectedKitabId]);

  const totalSubBabs = useMemo(
    () => FURUAT_KITABLARI.reduce((acc, k) => acc + k.subBabs.length, 0),
    [],
  );

  const quarterCounts = useMemo(() => {
    const map: Record<FuruatQuarter, number> = {
      İbâdât: 0,
      Muâmelât: 0,
      Münâkehât: 0,
      'Ukûbât ve Kazâ': 0,
    };
    for (const k of FURUAT_KITABLARI) {
      map[k.quarter] += 1;
    }
    return map;
  }, []);

  const activeQuarterMeta = activeKitab
    ? FURUAT_QUARTERS.find((q) => q.id === activeKitab.quarter) ?? FURUAT_QUARTERS[0]
    : null;

  const linkedMeseleler = useMemo(() => {
    if (!activeKitab) return [];
    return FIQH_MESELELER.filter((m) => activeKitab.linkedMeseleIds.includes(m.id));
  }, [activeKitab]);

  const linkedKaideler = useMemo(() => {
    if (!activeKitab) return [];
    return MECELLE_KAIDELERI.filter((k) => activeKitab.linkedKaideIds.includes(k.id));
  }, [activeKitab]);

  const linkedUsulSources = useMemo(() => {
    if (!activeKitab) return [];
    return USUL_SOURCES.filter((u) => activeKitab.linkedUsulIds.includes(u.id));
  }, [activeKitab]);

  const handleSaveToDefterim = (kitab: FuruatKitab) => {
    if (!onSaveKitabNote) return;
    const content = [
      `${kitab.kitabTitle} (${kitab.turkishTitle}) — ${kitab.quarter}`,
      '',
      kitab.summary,
      '',
      'Temel Rükün ve Esaslar:',
      ...kitab.pillarsOrConditions.map((p, idx) => `${idx + 1}. ${p}`),
      '',
      'Öne Çıkan Fürû Hükümleri:',
      ...kitab.keyRulings.map(
        (r) => `• ${r.heading}: ${r.ruling} (${r.madhhabNuance})`,
      ),
      '',
      `Mezheplerin Sistematik Yaklaşımı: ${kitab.madhhabSystematics}`,
    ].join('\n');

    onSaveKitabNote(
      `${kitab.code} Fürûât Özeti: ${kitab.kitabTitle}`,
      kitab.classicalRefs[0] ?? `${kitab.code} · Fürû-i Fıkıh Külliyatı`,
      content,
    );
    setSavedKitabId(kitab.id);
    setTimeout(() => setSavedKitabId(null), 2400);
  };

  return (
    <div className="max-w-[1240px] mx-auto px-5 sm:px-8 pt-10 pb-20 space-y-10">
      {/* Archival Section Header */}
      <header className="pb-8 border-b border-[#E3DDD1]">
        <p className="text-xs font-medium text-[#57534E] mb-3">
          Fürû-i Fıkıh Külliyatı · 4 Klasik Rubu’ · {FURUAT_KITABLARI.length} Kitâb ·{' '}
          <span className="tabular-nums">{totalSubBabs}</span> Alt Bâb
        </p>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl">
            <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#1C1917] leading-[1.08] tracking-tight headline-balance">
              Fürûât: Klasik Fıkıh Kitâb ve Bâb Sistemi
            </h1>
            <p className="mt-4 text-base text-[#44403C] leading-relaxed">
              Usûl-i fıkhın amelî hayata yansıması olan fürû-i fıkhı; İbâdât, Muâmelât, Münâkehât
              ve Ukûbât-Kazâ dörtlü tasnifi içinde alt bâbları, temel hükümleri, dört mezhep
              sistematiği ve ilişkili mukayeseli meselelerle birlikte inceleyin.
            </p>
          </div>

          <div className="text-left lg:text-right shrink-0">
            <p dir="rtl" lang="ar" className="font-serif text-2xl sm:text-3xl text-[#57534E]">
              الفروع الفقهية على الأبواب
            </p>
            <p className="text-xs text-[#78716C] mt-1">
              Klasik müdevvenat tertibine göre sistematik fıkıh dizini
            </p>
          </div>
        </div>

        {/* 4-Column Classical Quarter (Rubu') Selector Strip */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-y border-[#E3DDD1] divide-y sm:divide-y-0 sm:divide-x divide-[#E3DDD1]">
          {FURUAT_QUARTERS.map((q) => {
            const active = selectedQuarter === q.id;
            return (
              <button
                key={q.id}
                type="button"
                aria-pressed={active}
                onClick={() =>
                  setSelectedQuarter((prev) => (prev === q.id ? 'Tümü' : q.id))
                }
                className={`text-left py-4 px-4 first:lg:pl-0 last:lg:pr-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D] ${
                  active ? 'bg-[#14532D]/[0.05]' : 'hover:bg-[#F1EDE4]/60'
                }`}
              >
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-mono text-xs font-medium text-[#14532D] tabular-nums">
                    {q.roman}. Rubu’ · {quarterCounts[q.id]} Kitâb
                  </span>
                  <span dir="rtl" lang="ar" className="font-serif text-sm text-[#78716C]">
                    {q.arabicTitle}
                  </span>
                </div>
                <span
                  className={`mt-1.5 block font-serif text-xl font-semibold transition-colors ${
                    active ? 'text-[#14532D]' : 'text-[#1C1917]'
                  }`}
                >
                  {q.title}
                </span>
                <span className="mt-1 block text-xs text-[#57534E] leading-snug">
                  {q.subtitle}
                </span>
              </button>
            );
          })}
        </div>
      </header>

      {/* Filter & Search Utility Strip */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="Fürûât bölüm filtresi"
          className="inline-flex items-center p-1 bg-[#F1EDE4] border border-[#E3DDD1] rounded-md overflow-x-auto max-w-full"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedQuarter === 'Tümü'}
            onClick={() => setSelectedQuarter('Tümü')}
            className={`px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              selectedQuarter === 'Tümü'
                ? 'bg-white text-[#1C1917] shadow-xs font-semibold'
                : 'text-[#57534E] hover:text-[#1C1917]'
            }`}
          >
            Tümü ({FURUAT_KITABLARI.length})
          </button>
          {FURUAT_QUARTERS.map((q) => {
            const active = selectedQuarter === q.id;
            return (
              <button
                key={q.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedQuarter(q.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-white text-[#1C1917] shadow-xs font-semibold'
                    : 'text-[#57534E] hover:text-[#1C1917]'
                }`}
              >
                {q.id} ({quarterCounts[q.id]})
              </button>
            );
          })}
        </div>

        <div className="relative w-full md:w-80">
          <Search
            className="w-4 h-4 text-[#78716C] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Kitâb, bâb veya hüküm ara..."
            aria-label="Fürûât içinde ara"
            className="w-full bg-white border border-[#D6CEBE] rounded-md pl-9 pr-9 py-2 text-sm text-[#1C1917] placeholder:text-[#A8A29E] focus:outline-2 focus:outline-[#14532D]"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Aramayı temizle"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#78716C] hover:text-[#1C1917] cursor-pointer"
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {/* Master-Detail Editorial Workspace */}
      {filteredKitablar.length === 0 ? (
        <div className="bg-white border border-[#E3DDD1] rounded-md p-10 text-center space-y-3">
          <p className="font-serif text-2xl font-semibold text-[#1C1917]">
            Eşleşen Fürûât Kitâbı bulunamadı
          </p>
          <p className="text-sm text-[#57534E]">
            Arama ifadenizi sadeleştirin veya tüm bölümleri yeniden listeleyin.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setSelectedQuarter('Tümü');
            }}
            className="mt-2 inline-flex items-center px-4 py-2 text-xs font-medium text-white bg-[#14532D] hover:bg-[#0F3F22] rounded-md transition-colors cursor-pointer"
          >
            Filtreleri Sıfırla
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Index Rail: Kitâb Catalog */}
          <aside
            aria-label="Fürûât kitâbları dizini"
            className="lg:col-span-4 lg:sticky lg:top-20"
          >
            <div className="flex items-baseline justify-between gap-2 pb-3 border-b border-[#D6CEBE]">
              <h2 className="font-serif text-lg font-semibold text-[#1C1917]">
                Kitâb Dizini
              </h2>
              <span className="font-mono text-[11px] text-[#78716C] tabular-nums">
                {filteredKitablar.length} / {FURUAT_KITABLARI.length}
              </span>
            </div>

            <ul className="divide-y divide-[#EFEAE0] border-b border-[#E3DDD1] lg:max-h-[calc(100vh-11rem)] lg:overflow-y-auto">
              {filteredKitablar.map((kitab) => {
                const isSelected = activeKitab?.id === kitab.id;
                return (
                  <li key={kitab.id}>
                    <button
                      type="button"
                      aria-current={isSelected ? 'true' : undefined}
                      onClick={() => setSelectedKitabId(kitab.id)}
                      className={`w-full text-left px-3.5 py-3.5 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#14532D] ${
                        isSelected
                          ? 'bg-white text-[#1C1917]'
                          : 'hover:bg-[#F1EDE4]/70 text-[#44403C]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 text-[11px] text-[#78716C] mb-1">
                        <span className="font-mono tabular-nums text-[#14532D] font-medium">
                          {kitab.code} · {kitab.quarter}
                        </span>
                        <span className="font-mono tabular-nums">
                          {kitab.subBabs.length} bâb
                        </span>
                      </div>

                      <div className="flex items-baseline justify-between gap-3">
                        <span
                          className={`font-serif text-[18px] leading-snug ${
                            isSelected
                              ? 'font-semibold text-[#14532D]'
                              : 'font-semibold text-[#1C1917]'
                          }`}
                        >
                          {kitab.kitabTitle}
                        </span>
                        <span
                          dir="rtl"
                          lang="ar"
                          className="font-serif text-sm text-[#78716C] shrink-0"
                        >
                          {kitab.arabicTitle}
                        </span>
                      </div>

                      <p className="mt-0.5 text-xs text-[#57534E]">
                        {kitab.turkishTitle}
                      </p>
                    </button>
                  </li>
                );
              })}
            </ul>
          </aside>

          {/* Right Study Folio */}
          {activeKitab && (
            <article className="lg:col-span-8 bg-white border border-[#E3DDD1] rounded-md p-6 sm:p-8 space-y-9">
              {/* Folio Header */}
              <div className="pb-7 border-b border-[#E3DDD1]">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#57534E]">
                    <span className="font-mono text-[11px] font-medium text-[#14532D] tabular-nums">
                      {activeKitab.code}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>
                      {activeQuarterMeta?.roman}. Rubu’ ({activeKitab.quarter})
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{activeKitab.subBabs.length} Alt Bâb</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">
                      {linkedMeseleler.length} Mukayeseli Mesele
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    {onSaveKitabNote && (
                      <button
                        type="button"
                        onClick={() => handleSaveToDefterim(activeKitab)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#1C1917] bg-[#FAF8F3] border border-[#D6CEBE] hover:border-[#14532D] hover:text-[#14532D] rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0"
                      >
                        {savedKitabId === activeKitab.id ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-[#14532D]" aria-hidden="true" />
                            <span>Deftere Eklendi</span>
                          </>
                        ) : (
                          <>
                            <BookmarkPlus className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Deftere Aktar</span>
                          </>
                        )}
                      </button>
                    )}

                    <a
                      href={buildShamelaTopicUrl(activeKitab.arabicTitle)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#14532D] bg-[#14532D]/[0.06] border border-[#14532D]/25 hover:bg-[#14532D]/[0.12] rounded-md transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>Shamela.ws’de Ara</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1C1917] leading-tight">
                  {activeKitab.kitabTitle}
                </h2>

                <div className="mt-2 flex flex-wrap items-baseline justify-between gap-3">
                  <p className="text-base font-medium text-[#1E3A5F]">
                    {activeKitab.turkishTitle}
                  </p>
                  <p
                    dir="rtl"
                    lang="ar"
                    className="font-serif text-xl sm:text-2xl text-[#57534E]"
                  >
                    {activeKitab.arabicTitle}
                  </p>
                </div>

                <p className="mt-4 text-[15.5px] text-[#292524] leading-[1.78] max-w-prose">
                  <GlossaryText text={activeKitab.summary} />
                </p>
              </div>

              {/* 01. Pillars & Conditions */}
              <section className="space-y-4">
                <h3 className="font-serif text-2xl font-semibold text-[#1C1917]">
                  01. Temel Rükün, Şart ve Hukukî Esaslar
                </h3>
                <ol className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {activeKitab.pillarsOrConditions.map((item, idx) => (
                    <li
                      key={idx}
                      className="p-4 bg-[#FAF8F3] border border-[#EFEAE0] rounded-md"
                    >
                      <span className="block font-mono text-[11px] font-medium text-[#14532D] tabular-nums mb-1.5">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <p className="text-sm text-[#292524] leading-relaxed">
                        <GlossaryText text={item} />
                      </p>
                    </li>
                  ))}
                </ol>
              </section>

              {/* 02. Classical Sub-Babs */}
              <section className="pt-8 border-t border-[#E3DDD1] space-y-4">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="font-serif text-2xl font-semibold text-[#1C1917]">
                    02. Klasik Alt Bâblar (Bâb Tertibi)
                  </h3>
                  <span className="font-mono text-[11px] text-[#78716C] tabular-nums">
                    {activeKitab.subBabs.length} alt bâb
                  </span>
                </div>

                <ul className="divide-y divide-[#EFEAE0] border-y border-[#E3DDD1]">
                  {activeKitab.subBabs.map((bab, idx) => (
                    <li key={bab.title} className="py-4">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <div className="flex items-baseline gap-2.5">
                          <span className="font-mono text-xs text-[#14532D] tabular-nums">
                            {String(idx + 1).padStart(2, '0')}.
                          </span>
                          <h4 className="font-serif text-lg font-semibold text-[#1C1917]">
                            {bab.title}
                          </h4>
                        </div>
                        <span
                          dir="rtl"
                          lang="ar"
                          className="font-serif text-sm text-[#78716C]"
                        >
                          {bab.arabicTitle}
                        </span>
                      </div>
                      <p className="mt-1.5 pl-6 text-sm text-[#44403C] leading-relaxed">
                        <GlossaryText text={bab.focus} />
                      </p>
                    </li>
                  ))}
                </ul>
              </section>

              {/* 03. Core Substantive Rulings & Madhhab Systematics */}
              <section className="pt-8 border-t border-[#E3DDD1] space-y-5">
                <h3 className="font-serif text-2xl font-semibold text-[#1C1917]">
                  03. Öne Çıkan Fürû Hükümleri ve Mezhep Mukayesesi
                </h3>

                <div className="space-y-4">
                  {activeKitab.keyRulings.map((item) => (
                    <div
                      key={item.heading}
                      className="p-5 bg-[#FAF8F3] border border-[#E3DDD1] rounded-md space-y-2.5"
                    >
                      <h4 className="font-serif text-lg font-semibold text-[#1C1917]">
                        {item.heading}
                      </h4>
                      <p className="text-sm text-[#292524] leading-relaxed">
                        <GlossaryText text={item.ruling} />
                      </p>
                      <p className="pt-2.5 border-t border-[#E8E2D6] text-sm text-[#14532D] leading-relaxed">
                        <span className="font-semibold text-[#1E3A5F]">Mezhep Vurgusu: </span>
                        <GlossaryText text={item.madhhabNuance} />
                      </p>
                    </div>
                  ))}
                </div>

                <div className="pt-4 border-t border-[#EFEAE0]">
                  <span className="block text-xs font-semibold text-[#1E3A5F] mb-1.5">
                    Dört Mezhebin Bu Kitâbtaki Sistematik Yaklaşımı
                  </span>
                  <p className="text-sm text-[#44403C] leading-[1.75]">
                    <GlossaryText text={activeKitab.madhhabSystematics} />
                  </p>
                </div>
              </section>

              {/* 04. Cross-References: Linked Meseleler, Usûl, Kaideler & Classical Refs */}
              <section className="pt-8 border-t border-[#E3DDD1] space-y-7">
                <h3 className="font-serif text-2xl font-semibold text-[#1C1917]">
                  04. Arşiv Bağlantıları ve Klasik Kaynaklar
                </h3>

                {/* Linked Mukayeseli Meseleler */}
                {linkedMeseleler.length > 0 && (
                  <div className="space-y-3">
                    <div className="flex items-baseline justify-between gap-2">
                      <h4 className="text-xs font-semibold text-[#57534E]">
                        Bu Kitâba Bağlı Mukayeseli Meseleler
                      </h4>
                      <span className="font-mono text-[11px] text-[#78716C] tabular-nums">
                        {linkedMeseleler.length} dosya
                      </span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      {linkedMeseleler.map((m) => (
                        <button
                          key={m.id}
                          type="button"
                          onClick={() => onOpenMesele(m)}
                          className="group text-left p-4 bg-[#FAF8F3] border border-[#E3DDD1] hover:border-[#14532D] rounded-md transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]"
                        >
                          <div className="flex items-center justify-between gap-2 text-[11px] text-[#78716C] mb-1.5">
                            <span className="font-mono text-[#14532D] font-medium tabular-nums">
                              {m.code} · {m.domain}
                            </span>
                            <ArrowUpRight
                              className="w-3.5 h-3.5 text-[#78716C] group-hover:text-[#14532D] transition-colors shrink-0"
                              aria-hidden="true"
                            />
                          </div>
                          <p className="font-serif text-base font-semibold text-[#1C1917] group-hover:text-[#14532D] leading-snug">
                            {m.title}
                          </p>
                          <p className="mt-1 text-xs text-[#57534E] line-clamp-2 leading-relaxed">
                            {m.summary}
                          </p>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Linked Usul & Mecelle Kaideleri */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
                  <div>
                    <h4 className="text-xs font-semibold text-[#57534E] mb-2.5">
                      İlgili Usûl Delilleri
                    </h4>
                    <ul className="divide-y divide-[#EFEAE0] border-y border-[#EFEAE0]">
                      {linkedUsulSources.map((src) => (
                        <li key={src.id}>
                          <button
                            type="button"
                            onClick={() => onOpenUsulSource(src.id)}
                            className="w-full py-2.5 flex items-center justify-between gap-2 text-left group cursor-pointer"
                          >
                            <span className="text-sm font-medium text-[#1C1917] group-hover:text-[#14532D] transition-colors">
                              <span className="font-mono text-xs text-[#14532D] mr-2 tabular-nums">
                                {src.order}
                              </span>
                              {src.name}
                            </span>
                            <ArrowUpRight
                              className="w-3.5 h-3.5 text-[#78716C] group-hover:text-[#14532D] shrink-0"
                              aria-hidden="true"
                            />
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-xs font-semibold text-[#57534E] mb-2.5">
                      İlgili Mecelle Kaideleri
                    </h4>
                    <ul className="divide-y divide-[#EFEAE0] border-y border-[#EFEAE0]">
                      {linkedKaideler.map((kaide) => (
                        <li key={kaide.id}>
                          <button
                            type="button"
                            onClick={() => onOpenKaide(kaide.id)}
                            className="w-full py-2.5 flex items-start justify-between gap-2 text-left group cursor-pointer"
                          >
                            <span className="text-sm text-[#1C1917] group-hover:text-[#14532D] transition-colors leading-snug">
                              <span className="font-mono text-xs text-[#14532D] mr-2 tabular-nums">
                                md. {kaide.articleNumber}
                              </span>
                              {kaide.turkishText}
                            </span>
                            <ArrowUpRight
                              className="w-3.5 h-3.5 text-[#78716C] group-hover:text-[#14532D] shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Classical Source Citations with Shamela.ws Links */}
                <div className="pt-4 border-t border-[#EFEAE0]">
                  <h4 className="text-xs font-semibold text-[#57534E] mb-3">
                    Klasik Dört Mezhep Ana Kaynakları
                  </h4>
                  <ul className="space-y-2.5">
                    {activeKitab.classicalRefs.map((refText) => {
                      const links = resolveShamelaLinksForCitation(
                        refText,
                        activeKitab.arabicTitle,
                      );
                      return (
                        <li
                          key={refText}
                          className="flex flex-wrap items-baseline justify-between gap-2 text-sm pb-2 border-b border-[#F3EFE6] last:border-b-0 last:pb-0"
                        >
                          <span className="font-serif italic text-[#44403C]">
                            {refText}
                          </span>
                          <div className="flex flex-wrap items-center gap-3">
                            {links.map((link) => (
                              <a
                                key={link.url}
                                href={link.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 text-xs font-medium text-[#14532D] hover:text-[#0F3F22] underline underline-offset-4 decoration-[#14532D]/35 hover:decoration-[#14532D] whitespace-nowrap"
                              >
                                <span>{link.label}</span>
                                <ExternalLink className="w-3 h-3" aria-hidden="true" />
                              </a>
                            ))}
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </section>
            </article>
          )}
        </div>
      )}
    </div>
  );
}
