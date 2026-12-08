import { useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { getRelatedRecommendations } from '../data/relatedMeseleEngine';
import type { FiqhMesele } from '../types/fiqh';
import { FikhiKavramHaritasi } from './FikhiKavramHaritasi';

interface RelatedMeselelerSectionProps {
  mesele: FiqhMesele;
  zenMode?: boolean;
  onSelectMesele: (mesele: FiqhMesele) => void;
  onOpenKaide: (kaideId: string) => void;
  onOpenUsulSource: (sourceId: string) => void;
}

type RelatedFilter = 'all' | 'meseleler' | 'usul' | 'harita';

export function RelatedMeselelerSection({
  mesele,
  zenMode = false,
  onSelectMesele,
  onOpenKaide,
  onOpenUsulSource,
}: RelatedMeselelerSectionProps) {
  const [filter, setFilter] = useState<RelatedFilter>('all');

  const recommendations = useMemo(
    () => getRelatedRecommendations(mesele),
    [mesele],
  );

  const showMeseleler = filter === 'all' || filter === 'meseleler';
  const showUsulAndKaideler = filter === 'all' || filter === 'usul';

  return (
    <section
      aria-labelledby="alakali-meseleler-baslik"
      className="mt-14 pt-10 border-t border-[#D6CEBE]"
    >
      {/* Editorial Section Header + Interactive Filter */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <p className="text-xs font-medium text-[#57534E] mb-1.5">
            Kavramsal Çapraz Başvuru · {recommendations.meseleler.length} Mesele ·{' '}
            {recommendations.usulSources.length} Usûl Delili · {recommendations.kaideler.length}{' '}
            Kaide
          </p>
          <h2
            id="alakali-meseleler-baslik"
            className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917] leading-tight"
          >
            07. Alakalı Meseleler ve Usûl Kaideleri
          </h2>
          <p className="text-sm text-[#57534E] mt-1 max-w-2xl">
            Bu meseleyle ortak fıkıh kaidelerini, istinbat delillerini ve kavramsal ekseni paylaşan
            tamamlayıcı incelemeler.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Alakalı içerik filtresi"
          className="inline-flex items-center p-1 bg-[#F1EDE4] border border-[#E3DDD1] rounded-md self-start sm:self-auto overflow-x-auto max-w-full"
        >
          {(
            [
              { id: 'all', label: 'Tümü' },
              { id: 'meseleler', label: 'Alakalı Meseleler' },
              { id: 'usul', label: 'Usûl & Kaideler' },
              { id: 'harita', label: 'Kavram Haritası' },
            ] as const
          ).map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(tab.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#14532D] ${
                  active
                    ? 'bg-white text-[#1C1917] shadow-xs font-semibold'
                    : 'text-[#57534E] hover:text-[#1C1917]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Interactive Focused Fiqh Concept Map */}
      {filter === 'harita' && (
        <FikhiKavramHaritasi
          mode="focused"
          initialFocusMeseleId={mesele.id}
          onSelectMesele={onSelectMesele}
          onOpenKaide={onOpenKaide}
        />
      )}

      {/* Band 1: Conceptually Linked Meseleler */}
      {showMeseleler && recommendations.meseleler.length > 0 && (
        <div
          className={`grid gap-6 ${
            zenMode ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1 md:grid-cols-3'
          }`}
        >
          {recommendations.meseleler.map((item) => (
            <button
              key={item.mesele.id}
              type="button"
              onClick={() => onSelectMesele(item.mesele)}
              className="group text-left bg-white border border-[#E3DDD1] hover:border-[#14532D] rounded-md p-6 flex flex-col justify-between transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs text-[#57534E] mb-3">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 min-w-0">
                    <span className="font-mono text-[11px] font-medium text-[#14532D] tabular-nums">
                      {item.mesele.code}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{item.mesele.domain}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{item.mesele.readMinutes} dk</span>
                  </div>
                  <ArrowUpRight
                    className="w-4 h-4 text-[#78716C] group-hover:text-[#14532D] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0"
                    aria-hidden="true"
                  />
                </div>

                <h3 className="font-serif text-xl font-semibold text-[#1C1917] group-hover:text-[#14532D] transition-colors leading-snug">
                  {item.mesele.title}
                </h3>

                <p
                  dir="rtl"
                  lang="ar"
                  className="mt-1 font-serif text-sm text-[#78716C] text-left truncate"
                >
                  {item.mesele.arabicTitle}
                </p>

                <p className="mt-3 text-sm text-[#44403C] leading-relaxed line-clamp-3">
                  {item.mesele.summary}
                </p>
              </div>

              <div className="mt-5 pt-3.5 border-t border-[#EFEAE0]">
                <span className="block text-[11px] font-semibold text-[#1E3A5F]">
                  {item.relationType}
                </span>
                <p className="mt-0.5 text-xs text-[#57534E] leading-relaxed">
                  {item.rationale}
                </p>
              </div>
            </button>
          ))}
        </div>
      )}

      {/* Band 2: Related Usûl Sources & Mecelle Kaideleri */}
      {showUsulAndKaideler && (
        <div
          className={`${showMeseleler ? 'mt-10 pt-8 border-t border-[#E3DDD1]' : ''} grid gap-8 ${
            zenMode ? 'grid-cols-1' : 'grid-cols-1 lg:grid-cols-2 lg:gap-12'
          }`}
        >
          {/* Left Column: Related Usûl Sources (Edille-i Şer'iyye) */}
          <div>
            <div className="flex items-baseline justify-between gap-2 mb-4">
              <h3 className="font-serif text-xl font-semibold text-[#1C1917]">
                Bu Meselede İşleyen Usûl Delilleri
              </h3>
              <span className="font-mono text-[11px] text-[#78716C] tabular-nums">
                {recommendations.usulSources.length} delil
              </span>
            </div>

            <ul className="divide-y divide-[#EFEAE0] border-y border-[#E3DDD1]">
              {recommendations.usulSources.map(({ source, reason }) => (
                <li key={source.id}>
                  <button
                    type="button"
                    onClick={() => onOpenUsulSource(source.id)}
                    className="w-full py-4 text-left group flex items-start justify-between gap-4 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]"
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-x-2 text-xs text-[#78716C] mb-1">
                        <span className="font-mono text-[11px] text-[#14532D] tabular-nums">
                          {source.order}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{source.tier}</span>
                      </div>

                      <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                        <span className="font-serif text-lg font-semibold text-[#1C1917] group-hover:text-[#14532D] transition-colors">
                          {source.name}
                        </span>
                        <span
                          dir="rtl"
                          lang="ar"
                          className="font-serif text-sm text-[#78716C]"
                        >
                          {source.arabicName}
                        </span>
                      </div>

                      <p className="mt-1.5 text-xs text-[#57534E] leading-relaxed">
                        {reason}
                      </p>
                    </div>

                    <ArrowUpRight
                      className="w-4 h-4 text-[#78716C] group-hover:text-[#14532D] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0 mt-1"
                      aria-hidden="true"
                    />
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Column: Related Mecelle Maxims (Fıkıh Kaideleri) */}
          <div>
            <div className="flex items-baseline justify-between gap-2 mb-4">
              <h3 className="font-serif text-xl font-semibold text-[#1C1917]">
                İlişkili Fıkıh ve Usûl Kaideleri
              </h3>
              <span className="font-mono text-[11px] text-[#78716C] tabular-nums">
                {recommendations.kaideler.length} kaide
              </span>
            </div>

            <ul className="divide-y divide-[#EFEAE0] border-y border-[#E3DDD1]">
              {recommendations.kaideler.map((kaide) => (
                <li key={kaide.id}>
                  <button
                    type="button"
                    onClick={() => onOpenKaide(kaide.id)}
                    className="w-full py-4 text-left group flex items-start justify-between gap-4 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]"
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-x-2 text-xs text-[#78716C] mb-1">
                        <span className="font-mono text-[11px] text-[#14532D] tabular-nums">
                          Mecelle md. {kaide.articleNumber}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{kaide.cluster}</span>
                        {kaide.isGrandMaxim && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="text-[#1E3A5F] font-medium">Küllî Kaide</span>
                          </>
                        )}
                      </div>

                      <p className="font-serif text-lg font-semibold text-[#1C1917] group-hover:text-[#14532D] transition-colors leading-snug">
                        {kaide.turkishText}
                      </p>

                      <p
                        dir="rtl"
                        lang="ar"
                        className="mt-0.5 font-serif text-sm text-[#78716C] text-left"
                      >
                        {kaide.arabicText}
                      </p>

                      <p className="mt-1.5 text-xs text-[#57534E] leading-relaxed">
                        {kaide.modernMeaning}
                      </p>
                    </div>

                    <ArrowUpRight
                      className="w-4 h-4 text-[#78716C] group-hover:text-[#14532D] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0 mt-1"
                      aria-hidden="true"
                    />
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </section>
  );
}
