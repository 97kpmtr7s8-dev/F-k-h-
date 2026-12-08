import { useEffect, useMemo, useState } from 'react';
import { ChevronDown, ChevronUp, ExternalLink, Search } from 'lucide-react';
import { MADHHAB_META } from '../data/meseleler';
import {
  MEZHEP_ICI_IHTILAFLAR,
  TERCIH_TERM_GROUPS,
} from '../data/mezhepIciIhtilaflar';
import {
  buildShamelaTopicUrl,
  resolveShamelaLinksForCitation,
} from '../data/shamelaCitations';
import type { FiqhDomain, MadhhabId } from '../types/fiqh';
import { GlossaryText } from './GlossaryText';

interface MezhepIciViewProps {
  highlightedId?: string | null;
  selectedSchools?: MadhhabId[];
  onResetSchools?: () => void;
}

const ALL_SCHOOLS: MadhhabId[] = ['hanefi', 'maliki', 'safii', 'hanbeli'];

const DOMAIN_FILTERS: ('Tümü' | FiqhDomain)[] = [
  'Tümü',
  'İbadet',
  'Muamelat',
  'Aile Hukuku',
  'Usûl & Metodoloji',
  'Güncel Meseleler',
];

export function MezhepIciView({
  highlightedId,
  selectedSchools = ALL_SCHOOLS,
  onResetSchools,
}: MezhepIciViewProps) {
  const [selectedDomain, setSelectedDomain] = useState<'Tümü' | FiqhDomain>('Tümü');
  const [query, setQuery] = useState('');
  const [showTerms, setShowTerms] = useState(true);

  useEffect(() => {
    if (!highlightedId) return;
    setSelectedDomain('Tümü');
    setQuery('');
    const timer = setTimeout(() => {
      const el = document.getElementById(`intra-${highlightedId}`);
      if (el) {
        const y = el.getBoundingClientRect().top + window.scrollY - 104;
        window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
      }
    }, 60);
    return () => clearTimeout(timer);
  }, [highlightedId]);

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
    for (const item of MEZHEP_ICI_IHTILAFLAR) {
      if (!selectedSchools.includes(item.madhhab)) continue;
      counts.Tümü += 1;
      counts[item.domain] = (counts[item.domain] ?? 0) + 1;
    }
    return counts;
  }, [selectedSchools]);

  const filtered = useMemo(() => {
    const q = query.trim().toLocaleLowerCase('tr');
    return MEZHEP_ICI_IHTILAFLAR.filter((item) => {
      if (!selectedSchools.includes(item.madhhab)) return false;
      if (selectedDomain !== 'Tümü' && item.domain !== selectedDomain) return false;
      if (!q) return true;
      return (
        item.title.toLocaleLowerCase('tr').includes(q) ||
        item.summary.toLocaleLowerCase('tr').includes(q) ||
        item.axis.toLocaleLowerCase('tr').includes(q) ||
        item.code.toLocaleLowerCase('tr').includes(q) ||
        item.domain.toLocaleLowerCase('tr').includes(q) ||
        item.muftaBih.toLocaleLowerCase('tr').includes(q) ||
        item.positions.some(
          (p) =>
            p.scholars.toLocaleLowerCase('tr').includes(q) ||
            p.ruling.toLocaleLowerCase('tr').includes(q),
        )
      );
    });
  }, [selectedSchools, selectedDomain, query]);

  return (
    <div className="space-y-10">
      {/* Domain Filter Controls + Search & Active Count Bar */}
      <div className="space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
            {DOMAIN_FILTERS.map((domain) => {
              const active = selectedDomain === domain;
              return (
                <button
                  key={domain}
                  type="button"
                  onClick={() => setSelectedDomain(domain)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#1C1917] text-white'
                      : 'bg-[#F1EDE4] text-[#57534E] hover:text-[#1C1917] hover:bg-[#E7E0D2]'
                  }`}
                >
                  <span>{domain}</span>
                  <span
                    className={`ml-1.5 font-mono text-[11px] tabular-nums ${
                      active ? 'text-[#D6CEBE]' : 'text-[#78716C]'
                    }`}
                  >
                    ({domainCounts[domain]})
                  </span>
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
              placeholder="İmam, görüş veya mesele ara..."
              aria-label="Mezhep içi ihtilaflar içinde ara"
              className="w-full bg-white border border-[#D6CEBE] rounded-md pl-9 pr-3 py-2 text-sm text-[#1C1917] placeholder:text-[#A8A29E] focus:outline-2 focus:outline-[#14532D]"
            />
          </div>
        </div>

        <p className="text-xs text-[#57534E] tabular-nums">
          {filtered.length} / {MEZHEP_ICI_IHTILAFLAR.length} mezhep içi ihtilaf dosyası
          listeleniyor
        </p>
      </div>

      {/* Dispute Cards */}
      {filtered.length === 0 ? (
        <div className="py-14 text-center bg-white border border-[#E3DDD1] rounded-md">
          <p className="font-serif text-2xl text-[#1C1917]">
            Eşleşen mezhep içi ihtilaf bulunamadı
          </p>
          <button
            type="button"
            onClick={() => {
              onResetSchools?.();
              setSelectedDomain('Tümü');
              setQuery('');
            }}
            className="mt-4 px-4 py-2 text-xs font-medium text-white bg-[#14532D] rounded-md hover:bg-[#0F3F22] cursor-pointer"
          >
            Filtreyi Sıfırla
          </button>
        </div>
      ) : (
        <div className="space-y-8">
          {filtered.map((dispute) => {
            const schoolName = MADHHAB_META[dispute.madhhab].name;
            const isHighlighted = highlightedId === dispute.id;
            return (
              <article
                key={dispute.id}
                id={`intra-${dispute.id}`}
                className={`bg-white border rounded-md p-6 sm:p-8 transition-colors ${
                  isHighlighted ? 'border-[#14532D]' : 'border-[#E3DDD1]'
                }`}
              >
                {/* Unboxed Scholarly Metadata */}
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#57534E]">
                  <span className="font-mono tabular-nums text-[#14532D] font-medium">
                    {dispute.code}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-semibold text-[#1E3A5F]">{schoolName} Mezhebi İçi</span>
                  <span aria-hidden="true">·</span>
                  <span>{dispute.domain}</span>
                  <span aria-hidden="true">·</span>
                  <span>{dispute.axis}</span>
                </div>

                {/* Title & Arabic */}
                <div className="mt-3 pb-5 border-b border-[#EFEAE0]">
                  <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917] leading-snug headline-balance">
                    {dispute.title}
                  </h3>
                  <div className="mt-1.5 flex flex-wrap items-baseline justify-between gap-3">
                    <p
                      dir="rtl"
                      lang="ar"
                      className="font-serif text-lg text-[#78716C] text-left"
                    >
                      {dispute.arabicTitle}
                    </p>
                    <a
                      href={buildShamelaTopicUrl(dispute.arabicTitle)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#14532D] hover:text-[#0F3F22] underline underline-offset-4 decoration-[#14532D]/35 hover:decoration-[#14532D] whitespace-nowrap shrink-0"
                    >
                      <span>Shamela.ws’de Ara</span>
                      <ExternalLink className="w-3 h-3" aria-hidden="true" />
                    </a>
                  </div>
                  <p className="mt-3 text-sm sm:text-[15px] text-[#44403C] leading-relaxed max-w-3xl">
                    <GlossaryText text={dispute.summary} />
                  </p>
                </div>

                {/* Side-by-Side Internal Positions */}
                <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                  {dispute.positions.map((pos, index) => (
                    <div
                      key={index}
                      className="p-5 bg-[#F9F7F2] border border-[#E3DDD1] rounded-md flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-[#E3DDD1]">
                          <span className="font-mono text-[11px] text-[#78716C] tabular-nums">
                            0{index + 1}. Taraf · {pos.label}
                          </span>
                        </div>

                        <p className="mt-3 text-sm font-semibold text-[#1C1917]">
                          {pos.scholars}
                        </p>

                        <p className="mt-2.5 text-[15px] text-[#292524] leading-[1.72]">
                          <GlossaryText text={pos.ruling} />
                        </p>

                        <div className="mt-4 pt-3 border-t border-[#E8E2D6]">
                          <span className="block text-xs font-semibold text-[#57534E] mb-1">
                            Delil ve Gerekçe
                          </span>
                          <p className="text-xs sm:text-[13.5px] text-[#44403C] leading-relaxed">
                            <GlossaryText text={pos.evidence} />
                          </p>
                        </div>
                      </div>

                      <div className="mt-4 pt-3 border-t border-[#E8E2D6] space-y-2">
                        <p className="font-serif italic text-xs text-[#57534E]">
                          Kaynak: {pos.source}
                        </p>
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                          {resolveShamelaLinksForCitation(pos.source, dispute.arabicTitle).map(
                            (link) => (
                              <a
                                key={link.url}
                                href={link.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 text-[11px] font-medium text-[#14532D] hover:text-[#0F3F22] underline underline-offset-4 decoration-[#14532D]/35 hover:decoration-[#14532D] whitespace-nowrap"
                              >
                                <span>{link.label}</span>
                                <ExternalLink className="w-3 h-3" aria-hidden="true" />
                              </a>
                            ),
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Mufta Bih & Tercih Synthesis */}
                <div className="mt-6 pt-5 border-t border-[#EFEAE0] grid grid-cols-1 lg:grid-cols-12 gap-4">
                  <div className="lg:col-span-5">
                    <span className="block text-xs font-semibold text-[#14532D] mb-1">
                      Fetvaya Esas Görüş (Müftâ Bih)
                    </span>
                    <p className="text-sm font-medium text-[#1C1917] leading-relaxed">
                      <GlossaryText text={dispute.muftaBih} />
                    </p>
                  </div>
                  <div className="lg:col-span-7">
                    <span className="block text-xs font-semibold text-[#57534E] mb-1">
                      Usûlî Tercih Gerekçesi
                    </span>
                    <p className="text-sm text-[#44403C] leading-relaxed">
                      <GlossaryText text={dispute.tercihReason} />
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Reference Table: Internal Tercih Terminology across 4 Madhhabs */}
      <section className="pt-4 border-t border-[#D6CEBE]">
        <button
          type="button"
          onClick={() => setShowTerms((prev) => !prev)}
          aria-expanded={showTerms}
          className="w-full flex items-center justify-between gap-4 py-2 text-left cursor-pointer group"
        >
          <div>
            <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917] group-hover:text-[#14532D] transition-colors">
              Mezhep İçi Tercih ve Fetva Usûlü Istılahları
            </h3>
            <p className="text-sm text-[#57534E] mt-1">
              Dört mezhebin kendi içindeki farklı rivayet ve görüşleri derecelendirmek için
              kullandığı temel kavramlar.
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#57534E] whitespace-nowrap shrink-0">
            <span>{showTerms ? 'Gizle' : 'Göster'}</span>
            {showTerms ? (
              <ChevronUp className="w-4 h-4" aria-hidden="true" />
            ) : (
              <ChevronDown className="w-4 h-4" aria-hidden="true" />
            )}
          </span>
        </button>

        {showTerms && (
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            {TERCIH_TERM_GROUPS.map((group) => (
              <div
                key={group.madhhab}
                className="bg-white border border-[#E3DDD1] rounded-md p-6"
              >
                <div className="pb-3 border-b border-[#EFEAE0] flex items-baseline justify-between gap-2">
                  <h4 className="font-serif text-2xl font-semibold text-[#1C1917]">
                    {MADHHAB_META[group.madhhab].name} Tercih Sistemi
                  </h4>
                  <span className="text-xs text-[#78716C]">
                    {MADHHAB_META[group.madhhab].era}
                  </span>
                </div>
                <dl className="mt-4 divide-y divide-[#EFEAE0]">
                  {group.terms.map((t, i) => (
                    <div key={i} className="py-3 first:pt-0 last:pb-0">
                      <dt className="text-sm font-semibold text-[#14532D]">{t.term}</dt>
                      <dd className="mt-1 text-xs sm:text-[13.5px] text-[#44403C] leading-relaxed">
                        <GlossaryText text={t.meaning} />
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
