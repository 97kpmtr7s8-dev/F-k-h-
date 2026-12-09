import { useEffect, useMemo, useState } from 'react';
import { BookOpen, ExternalLink, Search } from 'lucide-react';
import {
  INDEPENDENT_SCHOLARS,
  SCHOLAR_USUL_COMPARISON,
} from '../data/farkliAlimler';
import {
  buildShamelaTopicUrl,
  resolveShamelaLinksForCitation,
} from '../data/shamelaCitations';
import type { AlimDistinctOpinion, FiqhDomain, IndependentScholar } from '../types/fiqh';
import { GlossaryText } from './GlossaryText';

interface FarkliAlimlerViewProps {
  highlightedOpinionId?: string | null;
}

const DOMAIN_FILTERS: ('Tümü' | FiqhDomain)[] = [
  'Tümü',
  'İbadet',
  'Muamelat',
  'Aile Hukuku',
  'Miras Hukuku',
  'Usûl & Metodoloji',
  'Güncel Meseleler',
];

interface FlattenedOpinion {
  scholar: IndependentScholar;
  opinion: AlimDistinctOpinion;
}

export function FarkliAlimlerView({ highlightedOpinionId }: FarkliAlimlerViewProps) {
  const [selectedScholarId, setSelectedScholarId] = useState<'all' | string>('all');
  const [selectedDomain, setSelectedDomain] = useState<'Tümü' | FiqhDomain>('Tümü');
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!highlightedOpinionId) return;
    setSelectedScholarId('all');
    setSelectedDomain('Tümü');
    setQuery('');
    const timer = setTimeout(() => {
      const el = document.getElementById(`alim-opinion-${highlightedOpinionId}`);
      if (el) {
        const y = el.getBoundingClientRect().top + window.scrollY - 104;
        window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
      }
    }, 60);
    return () => clearTimeout(timer);
  }, [highlightedOpinionId]);

  const visibleScholars = useMemo(() => {
    if (selectedScholarId === 'all') return INDEPENDENT_SCHOLARS;
    return INDEPENDENT_SCHOLARS.filter((s) => s.id === selectedScholarId);
  }, [selectedScholarId]);

  const totalOpinionsCount = useMemo(
    () => INDEPENDENT_SCHOLARS.reduce((sum, s) => sum + s.distinctOpinions.length, 0),
    [],
  );

  const domainCounts = useMemo(() => {
    const counts: Record<'Tümü' | FiqhDomain, number> = {
      Tümü: 0,
      İbadet: 0,
      Muamelat: 0,
      'Aile Hukuku': 0,
      'Miras Hukuku': 0,
      'Usûl & Metodoloji': 0,
      'Güncel Meseleler': 0,
    };
    for (const scholar of visibleScholars) {
      for (const opinion of scholar.distinctOpinions) {
        counts['Tümü'] += 1;
        counts[opinion.domain] += 1;
      }
    }
    return counts;
  }, [visibleScholars]);

  const filteredOpinions = useMemo<FlattenedOpinion[]>(() => {
    const q = query.trim().toLocaleLowerCase('tr');
    const items: FlattenedOpinion[] = [];

    for (const scholar of visibleScholars) {
      for (const opinion of scholar.distinctOpinions) {
        if (selectedDomain !== 'Tümü' && opinion.domain !== selectedDomain) continue;
        if (q) {
          const matched =
            opinion.title.toLocaleLowerCase('tr').includes(q) ||
            opinion.code.toLocaleLowerCase('tr').includes(q) ||
            opinion.scholarPosition.toLocaleLowerCase('tr').includes(q) ||
            opinion.majorityPosition.toLocaleLowerCase('tr').includes(q) ||
            opinion.evidenceAndMethod.toLocaleLowerCase('tr').includes(q) ||
            opinion.source.toLocaleLowerCase('tr').includes(q) ||
            scholar.name.toLocaleLowerCase('tr').includes(q) ||
            scholar.schoolAffiliation.toLocaleLowerCase('tr').includes(q);
          if (!matched) continue;
        }
        items.push({ scholar, opinion });
      }
    }

    return items;
  }, [visibleScholars, selectedDomain, query]);

  return (
    <div className="space-y-12">
      {/* Scholar Selection & Filter Toolbar */}
      <div className="bg-white border border-[#E3DDD1] rounded-md p-4 sm:p-5 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Âlim filtresi"
            className="inline-flex items-center p-1 bg-[#F1EDE4] border border-[#E3DDD1] rounded-md self-start overflow-x-auto max-w-full"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedScholarId === 'all'}
              onClick={() => setSelectedScholarId('all')}
              className={`px-3.5 py-2 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums ${
                selectedScholarId === 'all'
                  ? 'bg-white text-[#1C1917] shadow-xs'
                  : 'text-[#57534E] hover:text-[#1C1917]'
              }`}
            >
              Tümü ({INDEPENDENT_SCHOLARS.length} Âlim · {totalOpinionsCount} İçtihat)
            </button>
            {INDEPENDENT_SCHOLARS.map((scholar) => {
              const active = selectedScholarId === scholar.id;
              return (
                <button
                  key={scholar.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedScholarId(scholar.id)}
                  className={`px-3.5 py-2 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums ${
                    active
                      ? 'bg-white text-[#1C1917] shadow-xs'
                      : 'text-[#57534E] hover:text-[#1C1917]'
                  }`}
                >
                  {scholar.name} ({scholar.distinctOpinions.length})
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72 shrink-0">
            <Search
              className="w-4 h-4 text-[#78716C] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Âlim, görüş, kavram veya kaynak ara..."
              aria-label="Farklı düşünen âlimler içinde ara"
              className="w-full bg-[#F9F7F2] border border-[#D6CEBE] rounded-md pl-9 pr-3 py-2 text-sm text-[#1C1917] placeholder:text-[#A8A29E] focus:outline-2 focus:outline-[#14532D]"
            />
          </div>
        </div>

        <div className="pt-3 border-t border-[#EFEAE0] flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
            {DOMAIN_FILTERS.map((domain) => {
              const active = selectedDomain === domain;
              return (
                <button
                  key={domain}
                  type="button"
                  onClick={() => setSelectedDomain(domain)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums ${
                    active
                      ? 'bg-[#1C1917] text-white'
                      : 'bg-[#F1EDE4] text-[#57534E] hover:text-[#1C1917] hover:bg-[#E7E0D2]'
                  }`}
                >
                  <span>{domain}</span>
                  <span
                    className={`font-mono text-[11px] ${
                      active ? 'text-[#D6CEBE]' : 'text-[#78716C]'
                    }`}
                  >
                    {domainCounts[domain]}
                  </span>
                </button>
              );
            })}
          </div>
          <span className="text-xs text-[#57534E] tabular-nums">
            {filteredOpinions.length} münferid içtihat listeleniyor
          </span>
        </div>
      </div>

      {/* Scholar Monograph Profiles */}
      <section aria-label="Âlim profilleri ve usûl esasları" className="space-y-6">
        <div
          className={`grid grid-cols-1 ${
            visibleScholars.length > 1 ? 'lg:grid-cols-2' : ''
          } gap-6`}
        >
          {visibleScholars.map((scholar) => (
            <article
              key={scholar.id}
              className="bg-white border border-[#E3DDD1] rounded-md p-6 sm:p-7 flex flex-col justify-between"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#57534E] pb-3 border-b border-[#EFEAE0]">
                  <span className="font-medium text-[#14532D]">{scholar.schoolAffiliation}</span>
                  <span className="font-mono tabular-nums text-[#78716C]">
                    {scholar.lifespanHijri} · {scholar.lifespanMiladi} · {scholar.region}
                  </span>
                </div>

                <div className="mt-4">
                  <h3 className="font-serif text-3xl font-semibold text-[#1C1917] leading-tight">
                    {scholar.name}
                  </h3>
                  <p
                    dir="rtl"
                    lang="ar"
                    className="mt-1 font-serif text-lg text-[#78716C] text-left"
                  >
                    {scholar.arabicName}
                  </p>
                  <p className="mt-1.5 text-xs text-[#57534E]">{scholar.fullName}</p>
                </div>

                <p className="mt-4 text-sm sm:text-[15px] text-[#292524] leading-[1.72]">
                  <GlossaryText text={scholar.biography} />
                </p>

                <div className="mt-5 pt-4 border-t border-[#EFEAE0]">
                  <span className="block text-xs font-semibold text-[#1E3A5F] mb-1.5">
                    Dört Mezhepten Ayrıştığı Ana Eksen
                  </span>
                  <p className="text-xs sm:text-[13.5px] text-[#44403C] leading-relaxed">
                    <GlossaryText text={scholar.divergenceFromFourSchools} />
                  </p>
                </div>

                {/* Methodological Pillars */}
                <div className="mt-5 pt-4 border-t border-[#EFEAE0]">
                  <span className="block text-xs font-semibold text-[#1C1917] mb-3">
                    Usûlî İlkeleri
                  </span>
                  <dl className="divide-y divide-[#EFEAE0]">
                    {scholar.methodologicalPillars.map((pillar, idx) => (
                      <div key={idx} className="py-2.5 first:pt-0 last:pb-0">
                        <dt className="text-xs sm:text-[13px] font-semibold text-[#14532D]">
                          0{idx + 1}. {pillar.principle}
                        </dt>
                        <dd className="mt-1 text-xs text-[#44403C] leading-relaxed">
                          <GlossaryText text={pillar.explanation} />
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>

              {/* Key Works */}
              <div className="mt-5 pt-4 border-t border-[#EFEAE0]">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1C1917] mb-2">
                  <BookOpen className="w-3.5 h-3.5 text-[#14532D]" aria-hidden="true" />
                  <span>Başlıca Eserleri</span>
                </span>
                <ul className="space-y-1.5 text-xs text-[#44403C]">
                  {scholar.keyWorks.map((work) => (
                    <li key={work.title} className="leading-relaxed">
                      <span className="font-serif italic font-semibold text-[#1C1917]">
                        {work.title}:
                      </span>{' '}
                      {work.role}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Distinct Legal Opinions vs. Four-School Majority */}
      <section aria-label="Münferid fıkhî görüşler ve cumhur mukayesesi" className="space-y-6">
        <div className="pb-3 border-b border-[#D6CEBE] flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917]">
              Münferid Görüşler ve Cumhur Mukayesesi
            </h3>
            <p className="mt-1 text-sm text-[#57534E]">
              Dört mezhebin genel ağırlıklı kanaati ile müstakil müçtehitlerin özgün içtihatlarının
              delil temelli karşılaştırması.
            </p>
          </div>
          <span className="font-mono text-xs text-[#78716C] tabular-nums">
            {filteredOpinions.length} mesele
          </span>
        </div>

        {filteredOpinions.length === 0 ? (
          <div className="py-14 text-center bg-white border border-[#E3DDD1] rounded-md">
            <p className="font-serif text-2xl text-[#1C1917]">
              Aranan kriterlerde münferid görüş bulunamadı
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedScholarId('all');
                setSelectedDomain('Tümü');
                setQuery('');
              }}
              className="mt-4 px-4 py-2 text-xs font-medium text-white bg-[#14532D] rounded-md hover:bg-[#0F3F22] cursor-pointer"
            >
              Filtreyi Sıfırla
            </button>
          </div>
        ) : (
          <div className="space-y-7">
            {filteredOpinions.map(({ scholar, opinion }) => {
              const isHighlighted = highlightedOpinionId === opinion.id;
              return (
                <article
                  key={opinion.id}
                  id={`alim-opinion-${opinion.id}`}
                  className={`bg-white border rounded-md p-6 sm:p-8 transition-colors ${
                    isHighlighted ? 'border-[#14532D]' : 'border-[#E3DDD1]'
                  }`}
                >
                  {/* Unboxed Metadata */}
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#57534E]">
                    <span className="font-mono tabular-nums text-[#14532D] font-medium">
                      {opinion.code}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-semibold text-[#1E3A5F]">{scholar.name}</span>
                    <span aria-hidden="true">·</span>
                    <span>{opinion.domain}</span>
                  </div>

                  {/* Title & Arabic */}
                  <div className="mt-3 pb-5 border-b border-[#EFEAE0]">
                    <h4 className="font-serif text-2xl sm:text-[28px] font-semibold text-[#1C1917] leading-snug headline-balance">
                      {opinion.title}
                    </h4>
                    <div className="mt-1.5 flex flex-wrap items-baseline justify-between gap-3">
                      <p
                        dir="rtl"
                        lang="ar"
                        className="font-serif text-lg text-[#78716C] text-left"
                      >
                        {opinion.arabicTitle}
                      </p>
                      <a
                        href={buildShamelaTopicUrl(opinion.arabicTitle)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#14532D] hover:text-[#0F3F22] underline underline-offset-4 decoration-[#14532D]/35 hover:decoration-[#14532D] whitespace-nowrap shrink-0"
                      >
                        <span>Shamela.ws’de Ara</span>
                        <ExternalLink className="w-3 h-3" aria-hidden="true" />
                      </a>
                    </div>
                  </div>

                  {/* Side-by-Side Comparison: Four Schools vs. Scholar */}
                  <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="p-5 bg-[#F9F7F2] border border-[#E3DDD1] rounded-md">
                      <span className="block text-xs font-semibold text-[#57534E] pb-2.5 border-b border-[#E3DDD1]">
                        Dört Mezhep / Cumhur Görüşü
                      </span>
                      <p className="mt-3 text-sm sm:text-[15px] text-[#44403C] leading-[1.72]">
                        <GlossaryText text={opinion.majorityPosition} />
                      </p>
                    </div>

                    <div className="p-5 bg-[#F9F7F2] border border-[#14532D]/35 rounded-md">
                      <span className="block text-xs font-semibold text-[#14532D] pb-2.5 border-b border-[#E3DDD1]">
                        {scholar.name} Tercihi (Münferid İçtihat)
                      </span>
                      <p className="mt-3 text-sm sm:text-[15px] text-[#1C1917] leading-[1.72] font-medium">
                        <GlossaryText text={opinion.scholarPosition} />
                      </p>
                    </div>
                  </div>

                  {/* Methodological Reasoning, Source & Modern Impact */}
                  <div className="mt-6 pt-5 border-t border-[#EFEAE0] space-y-3">
                    <div>
                      <span className="block text-xs font-semibold text-[#1C1917] mb-1">
                        Usûlî Gerekçe ve Delil Tahlili
                      </span>
                      <p className="text-sm text-[#44403C] leading-relaxed">
                        <GlossaryText text={opinion.evidenceAndMethod} />
                      </p>
                    </div>

                    {opinion.modernImpact && (
                      <div>
                        <span className="block text-xs font-semibold text-[#1E3A5F] mb-1">
                          Çağdaş Hukuk ve Kanunlaştırmaya Tesiri
                        </span>
                        <p className="text-sm text-[#44403C] leading-relaxed">
                          <GlossaryText text={opinion.modernImpact} />
                        </p>
                      </div>
                    )}

                    <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                      <p className="font-serif italic text-xs text-[#57534E]">
                        Kaynak: {opinion.source}
                      </p>
                      <div className="flex flex-wrap items-center gap-3">
                        {resolveShamelaLinksForCitation(
                          opinion.source,
                          opinion.arabicTitle,
                        ).map((link) => (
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
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* Comparative Methodological Matrix: 4 Schools vs İbn Hazm vs İbn Teymiyye */}
      <section className="pt-4 border-t border-[#D6CEBE]">
        <div className="mb-5">
          <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917]">
            Usûlî Yaklaşım Mukayesesi: Cumhur · İbn Hazm · İbn Teymiyye
          </h3>
          <p className="mt-1 text-sm text-[#57534E]">
            İki müstakil âlimin hem dört mezhepten hem de birbirlerinden ayrıldığı temel metodoloji
            eksenleri.
          </p>
        </div>

        <div className="bg-white border border-[#E3DDD1] rounded-md overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[720px]">
              <thead>
                <tr className="bg-[#F1EDE4]/70 border-b border-[#E3DDD1] text-xs font-semibold text-[#57534E]">
                  <th className="py-3.5 px-4 w-[18%]">Usûl Ekseni</th>
                  <th className="py-3.5 px-4 w-[27%]">Dört Mezhep (Genel)</th>
                  <th className="py-3.5 px-4 w-[27.5%] text-[#14532D]">İbn Hazm (Zâhirî)</th>
                  <th className="py-3.5 px-4 w-[27.5%] text-[#1E3A5F]">
                    İbn Teymiyye (İhtiyârât)
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EFEAE0] text-xs sm:text-[13.5px]">
                {SCHOLAR_USUL_COMPARISON.map((row) => (
                  <tr key={row.axis} className="align-top">
                    <td className="py-4 px-4 font-semibold text-[#1C1917]">{row.axis}</td>
                    <td className="py-4 px-4 text-[#44403C] leading-relaxed">{row.fourSchools}</td>
                    <td className="py-4 px-4 text-[#292524] leading-relaxed">{row.ibnHazm}</td>
                    <td className="py-4 px-4 text-[#292524] leading-relaxed">{row.ibnTeymiyye}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}
