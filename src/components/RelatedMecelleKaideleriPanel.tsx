import { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, ChevronDown, Scale } from 'lucide-react';
import {
  resolveRelatedMecelleKaideleri,
  type KaideMatchKind,
  type RelatedKaideMatch,
} from '../data/relatedKaideEngine';
import type { FiqhMesele } from '../types/fiqh';
import { GlossaryText } from './GlossaryText';

interface RelatedMecelleKaideleriPanelProps {
  mesele: FiqhMesele;
  onOpenKaide: (kaideId: string) => void;
  variant?: 'rail' | 'inline';
  glossaryEnabled?: boolean;
}

type PanelFilter = 'all' | 'grand' | 'direct' | 'auto';

function matchKindClass(kind: KaideMatchKind): string {
  if (kind === 'Doğrudan İlişkili') return 'text-[#14532D] font-medium';
  if (kind === 'Mecelle Atfı') return 'text-[#1E3A5F] font-medium';
  return 'text-[#9A3412] font-medium';
}

export function RelatedMecelleKaideleriPanel({
  mesele,
  onOpenKaide,
  variant = 'rail',
  glossaryEnabled = true,
}: RelatedMecelleKaideleriPanelProps) {
  const [filter, setFilter] = useState<PanelFilter>('all');
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [showAllInRail, setShowAllInRail] = useState(false);

  useEffect(() => {
    setFilter('all');
    setExpandedId(null);
    setShowAllInRail(false);
  }, [mesele.id]);

  const matches = useMemo<RelatedKaideMatch[]>(
    () => resolveRelatedMecelleKaideleri(mesele),
    [mesele],
  );

  const counts = useMemo(() => {
    let grand = 0;
    let direct = 0;
    let auto = 0;
    for (const m of matches) {
      if (m.kaide.isGrandMaxim) grand += 1;
      if (m.kind === 'Doğrudan İlişkili' || m.kind === 'Mecelle Atfı') direct += 1;
      if (m.kind === 'Otomatik Eşleşme') auto += 1;
    }
    return { grand, direct, auto };
  }, [matches]);

  const effectiveFilter: PanelFilter =
    (filter === 'grand' && counts.grand === 0) ||
    (filter === 'direct' && counts.direct === 0) ||
    (filter === 'auto' && counts.auto === 0)
      ? 'all'
      : filter;

  const filteredMatches = useMemo(() => {
    if (effectiveFilter === 'grand') return matches.filter((m) => m.kaide.isGrandMaxim);
    if (effectiveFilter === 'direct') {
      return matches.filter(
        (m) => m.kind === 'Doğrudan İlişkili' || m.kind === 'Mecelle Atfı',
      );
    }
    if (effectiveFilter === 'auto') {
      return matches.filter((m) => m.kind === 'Otomatik Eşleşme');
    }
    return matches;
  }, [matches, effectiveFilter]);

  if (matches.length === 0) return null;

  const isInline = variant === 'inline';
  const railCap = 5;
  const visibleMatches =
    !isInline && !showAllInRail && filteredMatches.length > railCap
      ? filteredMatches.slice(0, railCap)
      : filteredMatches;
  const hiddenCount = filteredMatches.length - visibleMatches.length;

  const filterButtons: { id: PanelFilter; label: string; count: number }[] = [
    { id: 'all', label: 'Tümü', count: matches.length },
    ...(counts.grand > 0
      ? [{ id: 'grand' as const, label: 'Kavâid-i Hamse', count: counts.grand }]
      : []),
    ...(counts.direct > 0 && counts.auto > 0
      ? [
          { id: 'direct' as const, label: 'Doğrudan', count: counts.direct },
          { id: 'auto' as const, label: 'Otomatik', count: counts.auto },
        ]
      : []),
  ];

  return (
    <section
      aria-label="İlgili Mecelle Kaideleri"
      className={
        isInline
          ? 'pt-8 border-t border-[#D6CEBE]'
          : 'border-t border-[#D6CEBE] pt-5'
      }
    >
      <div className="flex items-baseline justify-between gap-3 mb-1.5">
        <div className="flex items-center gap-2 min-w-0">
          <Scale className="w-4 h-4 text-[#14532D] shrink-0" aria-hidden="true" />
          <h3
            className={
              isInline
                ? 'font-serif text-2xl font-semibold text-[#1C1917]'
                : 'font-serif text-xl font-semibold text-[#1C1917]'
            }
          >
            İlgili Mecelle Kaideleri
          </h3>
        </div>
        <span className="font-mono text-[11px] text-[#78716C] tabular-nums shrink-0 whitespace-nowrap">
          {matches.length} kaide
        </span>
      </div>

      <p className="text-xs text-[#57534E] leading-relaxed mb-3.5">
        Bu mesele ile doğrudan bağlantılı veya usûlî gerekçelerden otomatik tespit edilen küllî kaideler. Şerh sayfasına geçmek için kaideye tıklayın.
      </p>

      {filterButtons.length > 1 && (
        <div
          role="tablist"
          aria-label="Kaide bağlantısı filtresi"
          className="flex flex-wrap items-center gap-1.5 mb-3.5"
        >
          {filterButtons.map((btn) => {
            const active = effectiveFilter === btn.id;
            return (
              <button
                key={btn.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setFilter(btn.id);
                  setShowAllInRail(false);
                }}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#14532D] text-white border-[#14532D]'
                    : 'bg-white text-[#44403C] border-[#D6CEBE] hover:border-[#14532D] hover:text-[#14532D]'
                }`}
              >
                <span>{btn.label}</span>
                <span
                  className={`font-mono text-[10px] tabular-nums ${
                    active ? 'text-white/80' : 'text-[#78716C]'
                  }`}
                >
                  {btn.count}
                </span>
              </button>
            );
          })}
        </div>
      )}

      <ul
        className={
          isInline
            ? 'grid grid-cols-1 md:grid-cols-2 gap-4'
            : 'space-y-2.5'
        }
      >
        {visibleMatches.map((item) => {
          const { kaide } = item;
          const isExpanded = expandedId === kaide.id;

          return (
            <li
              key={kaide.id}
              className="bg-white border border-[#E3DDD1] hover:border-[#14532D]/60 rounded-md transition-colors overflow-hidden"
            >
              <button
                type="button"
                onClick={() => onOpenKaide(kaide.id)}
                className="w-full text-left p-3.5 group cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#14532D]"
              >
                <div className="flex items-start justify-between gap-2 mb-1.5">
                  <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-[11px] text-[#78716C] min-w-0">
                    <span className="font-mono font-semibold tabular-nums text-[#14532D]">
                      Madde {kaide.articleNumber}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="truncate">{kaide.cluster}</span>
                    {kaide.isGrandMaxim && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="font-semibold text-[#1E3A5F]">
                          Kavâid-i Hamse
                        </span>
                      </>
                    )}
                  </div>

                  <ArrowUpRight
                    className="w-4 h-4 text-[#78716C] group-hover:text-[#14532D] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                </div>

                <p className="font-serif text-[15.5px] font-semibold text-[#1C1917] group-hover:text-[#14532D] leading-snug transition-colors">
                  {kaide.turkishText}
                </p>

                <div className="mt-1.5 flex items-center justify-between gap-2 text-[11px]">
                  <span className={matchKindClass(item.kind)}>{item.kind}</span>
                  <span className="text-[#78716C] group-hover:text-[#14532D] transition-colors whitespace-nowrap">
                    Kaideye git
                  </span>
                </div>
              </button>

              <div className="border-t border-[#EFEAE0] bg-[#FAF8F3] px-3.5 py-2">
                <button
                  type="button"
                  aria-expanded={isExpanded}
                  onClick={() =>
                    setExpandedId((prev) => (prev === kaide.id ? null : kaide.id))
                  }
                  className="w-full flex items-center justify-between gap-2 text-[11px] font-medium text-[#57534E] hover:text-[#14532D] transition-colors cursor-pointer"
                >
                  <span>
                    {isExpanded ? 'Şerh Önizlemesini Gizle' : 'Arapça Aslı ve İlişki Gerekçesi'}
                  </span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-150 shrink-0 ${
                      isExpanded ? 'rotate-180 text-[#14532D]' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {isExpanded && (
                  <div className="mt-2.5 pt-2.5 border-t border-[#E8E2D6] space-y-2.5">
                    <p
                      dir="rtl"
                      lang="ar"
                      className="font-serif text-base text-[#1C1917] leading-relaxed text-right"
                    >
                      {kaide.arabicText}
                    </p>

                    <p className="text-xs text-[#292524] leading-relaxed">
                      <GlossaryText text={kaide.modernMeaning} enabled={glossaryEnabled} />
                    </p>

                    <p className="text-[11.5px] text-[#57534E] leading-relaxed">
                      <span className="font-semibold text-[#1E3A5F]">Bağlantı: </span>
                      <GlossaryText text={item.reason} enabled={glossaryEnabled} />
                    </p>

                    <div className="pt-1 flex justify-end">
                      <button
                        type="button"
                        onClick={() => onOpenKaide(kaide.id)}
                        className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#14532D] hover:text-[#0F3F22] hover:underline cursor-pointer whitespace-nowrap"
                      >
                        <span>Madde {kaide.articleNumber} Şerhine Geç</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </li>
          );
        })}
      </ul>

      {!isInline && hiddenCount > 0 && (
        <button
          type="button"
          onClick={() => setShowAllInRail(true)}
          className="mt-3 w-full py-2 px-3 text-xs font-medium text-[#14532D] bg-[#FAF8F3] hover:bg-[#F1EDE4] border border-[#E3DDD1] rounded-md transition-colors cursor-pointer"
        >
          Tüm İlgili Kaideleri Göster (+{hiddenCount} kaide)
        </button>
      )}
      {!isInline && showAllInRail && filteredMatches.length > railCap && (
        <button
          type="button"
          onClick={() => setShowAllInRail(false)}
          className="mt-3 w-full py-2 px-3 text-xs font-medium text-[#57534E] bg-[#FAF8F3] hover:bg-[#F1EDE4] border border-[#E3DDD1] rounded-md transition-colors cursor-pointer"
        >
          Listeyi Daralt
        </button>
      )}
    </section>
  );
}
