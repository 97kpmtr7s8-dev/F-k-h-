import { useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Check,
  FilePlus2,
  RotateCcw,
  Search,
} from 'lucide-react';
import {
  SAHABE_TERM_CATEGORIES,
  SAHABE_TERMS,
  type SahabeTerm,
  type SahabeTermCategory,
} from '../data/sahabeTerimleri';
import type { FiqhDomain } from '../types/fiqh';
import { GlossaryText } from './GlossaryText';

export interface SahabeTerimleriSozluguPanelProps {
  onSelectSahabe?: (sahabeId: string) => void;
  onSaveTermNote?: (
    title: string,
    domain: FiqhDomain | 'Genel Not',
    citationRef: string,
    content: string,
  ) => void;
}

function getTurkishInitial(word: string): string {
  const first = word.trim().charAt(0).toLocaleUpperCase('tr');
  if (first === 'Â') return 'A';
  if (first === 'Î') return 'İ';
  if (first === 'Û') return 'U';
  return first;
}

export function SahabeTerimleriSozluguPanel({
  onSelectSahabe,
  onSaveTermNote,
}: SahabeTerimleriSozluguPanelProps) {
  const [selectedCategory, setSelectedCategory] = useState<'Tümü' | SahabeTermCategory>('Tümü');
  const [selectedLetter, setSelectedLetter] = useState<'Tümü' | string>('Tümü');
  const [query, setQuery] = useState('');
  const [activeTermId, setActiveTermId] = useState<string>(SAHABE_TERMS[0].id);
  const [savedTermId, setSavedTermId] = useState<string | null>(null);

  const termById = useMemo(() => {
    const map = new Map<string, SahabeTerm>();
    for (const item of SAHABE_TERMS) {
      map.set(item.id, item);
    }
    return map;
  }, []);

  const categoryCounts = useMemo(() => {
    const counts: Record<'Tümü' | SahabeTermCategory, number> = {
      Tümü: SAHABE_TERMS.length,
      'Sahâbe Tabakaları ve Vasıflar': 0,
      'Fetvâ, Rivayet ve İstinbat': 0,
      'Kamu Hukuku ve Malî Kurumlar': 0,
      'Ferâiz ve Aile Istılahları': 0,
      'İlim Merkezleri ve Tedris': 0,
    };
    for (const item of SAHABE_TERMS) {
      counts[item.category] += 1;
    }
    return counts;
  }, []);

  const availableLetters = useMemo(() => {
    const set = new Set<string>();
    for (const item of SAHABE_TERMS) {
      set.add(getTurkishInitial(item.term));
    }
    return Array.from(set).sort((a, b) => a.localeCompare(b, 'tr'));
  }, []);

  const filteredTerms = useMemo(() => {
    const q = query.trim().toLocaleLowerCase('tr');
    return SAHABE_TERMS.filter((item) => {
      if (selectedCategory !== 'Tümü' && item.category !== selectedCategory) return false;
      if (selectedLetter !== 'Tümü' && getTurkishInitial(item.term) !== selectedLetter) {
        return false;
      }
      if (!q) return true;
      const hay = [
        item.term,
        item.arabic,
        item.root,
        item.category,
        item.shortDefinition,
        item.detailedExplanation,
        item.historicalContext,
        item.classicalExample,
        item.source,
        ...item.associatedSahabe.map((s) => s.name),
      ]
        .join(' ')
        .toLocaleLowerCase('tr');
      return hay.includes(q);
    });
  }, [selectedCategory, selectedLetter, query]);

  const activeTerm = useMemo<SahabeTerm | null>(() => {
    if (filteredTerms.length === 0) return null;
    return filteredTerms.find((t) => t.id === activeTermId) ?? filteredTerms[0];
  }, [filteredTerms, activeTermId]);

  const handleJumpToTerm = (termId: string) => {
    const target = termById.get(termId);
    if (!target) return;
    if (selectedCategory !== 'Tümü' && target.category !== selectedCategory) {
      setSelectedCategory('Tümü');
    }
    if (selectedLetter !== 'Tümü' && getTurkishInitial(target.term) !== selectedLetter) {
      setSelectedLetter('Tümü');
    }
    if (query.trim()) {
      setQuery('');
    }
    setActiveTermId(target.id);
  };

  const handleResetFilters = () => {
    setSelectedCategory('Tümü');
    setSelectedLetter('Tümü');
    setQuery('');
  };

  const handleSaveTerm = (term: SahabeTerm) => {
    if (!onSaveTermNote) return;
    const content = [
      `Terim: ${term.term} (${term.arabic}) · Kök: ${term.root}`,
      `Kategori: ${term.category}`,
      '',
      `Tanım:\n${term.shortDefinition}\n\n${term.detailedExplanation}`,
      '',
      `Sahâbe Dönemi Tarihsel Bağlamı:\n${term.historicalContext}`,
      '',
      `Klasik Uygulama Misali:\n${term.classicalExample}`,
    ].join('\n');

    const domain: FiqhDomain | 'Genel Not' =
      term.category === 'Ferâiz ve Aile Istılahları'
        ? 'Miras Hukuku'
        : term.category === 'Kamu Hukuku ve Malî Kurumlar'
          ? 'Muamelat'
          : 'Usûl & Metodoloji';

    onSaveTermNote(`Sahâbe Istılahı: ${term.term}`, domain, term.source, content);
    setSavedTermId(term.id);
    window.setTimeout(() => setSavedTermId(null), 2200);
  };

  const hasActiveFilter =
    selectedCategory !== 'Tümü' || selectedLetter !== 'Tümü' || query.trim().length > 0;

  return (
    <section aria-label="Sahâbe Dönemi Terimleri Sözlüğü" className="space-y-6">
      {/* Header & Filter Bar */}
      <div className="bg-white border border-[#E3DDD1] rounded-md p-4 sm:p-5 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-[#57534E]">
              Hicrî I. Asır Fıkıh, Hadis ve Kamu Hukuku Istılahları
            </p>
            <h2 className="mt-0.5 font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917]">
              Sahâbe Dönemi Terimleri Sözlüğü
            </h2>
          </div>

          <div className="flex items-center gap-2 w-full lg:w-auto">
            <div className="relative flex-1 lg:w-72">
              <Search
                className="w-4 h-4 text-[#78716C] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Terim, kök, sahâbî veya kavram ara..."
                aria-label="Sahâbe dönemi terimleri içinde ara"
                className="w-full bg-[#FAF8F3] border border-[#D6CEBE] rounded-md pl-9 pr-3 py-1.5 text-sm text-[#1C1917] placeholder:text-[#A8A29E] focus:outline-2 focus:outline-[#14532D]"
              />
            </div>

            {hasActiveFilter && (
              <button
                type="button"
                onClick={handleResetFilters}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-[#57534E] hover:text-[#1C1917] bg-[#F1EDE4] hover:bg-[#E7E0D2] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Sıfırla</span>
              </button>
            )}
          </div>
        </div>

        {/* Category Filter Row */}
        <div className="pt-3 border-t border-[#EFEAE0] flex items-center gap-1.5 overflow-x-auto pb-1">
          {(['Tümü', ...SAHABE_TERM_CATEGORIES] as ('Tümü' | SahabeTermCategory)[]).map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums ${
                  active
                    ? 'bg-[#14532D] text-white border-[#14532D]'
                    : 'bg-white text-[#44403C] border-[#E3DDD1] hover:border-[#14532D]/60 hover:text-[#1C1917]'
                }`}
              >
                {cat} ({categoryCounts[cat]})
              </button>
            );
          })}
        </div>

        {/* Alphabetical Quick-Jump Index */}
        <div className="pt-3 border-t border-[#EFEAE0] flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1">
            <span className="text-[11px] font-medium text-[#78716C] mr-1">Harf Dizini:</span>
            <button
              type="button"
              onClick={() => setSelectedLetter('Tümü')}
              className={`px-2 py-0.5 text-xs font-medium rounded transition-colors cursor-pointer ${
                selectedLetter === 'Tümü'
                  ? 'bg-[#1C1917] text-white'
                  : 'text-[#57534E] hover:bg-[#F1EDE4] hover:text-[#1C1917]'
              }`}
            >
              Tümü
            </button>
            {availableLetters.map((letter) => {
              const active = selectedLetter === letter;
              return (
                <button
                  key={letter}
                  type="button"
                  onClick={() => setSelectedLetter(letter)}
                  className={`w-6 h-6 inline-flex items-center justify-center text-xs font-mono font-medium rounded transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#14532D] text-white'
                      : 'text-[#57534E] hover:bg-[#F1EDE4] hover:text-[#1C1917]'
                  }`}
                >
                  {letter}
                </button>
              );
            })}
          </div>

          <span className="text-xs font-mono text-[#78716C] tabular-nums">
            {filteredTerms.length} / {SAHABE_TERMS.length} terim
          </span>
        </div>
      </div>

      {/* Master-Detail Glossary Workbench */}
      {filteredTerms.length === 0 ? (
        <div className="py-12 text-center bg-white border border-[#E3DDD1] rounded-md px-5">
          <p className="font-serif text-xl text-[#1C1917]">Eşleşen sahâbe dönemi terimi bulunamadı</p>
          <p className="mt-1 text-xs text-[#57534E]">
            Arama ifadesini değiştirin veya kategori/harf filtrelerini sıfırlayın.
          </p>
          <button
            type="button"
            onClick={handleResetFilters}
            className="mt-4 px-4 py-2 text-xs font-medium text-white bg-[#14532D] rounded-md cursor-pointer"
          >
            Tüm {SAHABE_TERMS.length} Terimi Göster
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Term Index List (5 cols) */}
          <div className="lg:col-span-5 bg-white border border-[#E3DDD1] rounded-md overflow-hidden">
            <div className="px-4 py-3 bg-[#FAF8F3] border-b border-[#E3DDD1] flex items-center justify-between text-xs text-[#57534E]">
              <span className="font-semibold">Istılah Fihristi</span>
              <span className="font-mono tabular-nums">{filteredTerms.length} madde</span>
            </div>
            <div
              role="listbox"
              aria-label="Sahâbe dönemi terimleri listesi"
              className="divide-y divide-[#EFEAE0] max-h-[640px] overflow-y-auto"
            >
              {filteredTerms.map((item) => {
                const isSelected = activeTerm?.id === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onClick={() => setActiveTermId(item.id)}
                    className={`w-full text-left px-4 py-3.5 transition-colors cursor-pointer block ${
                      isSelected
                        ? 'bg-[#FAF8F3] ring-1 ring-inset ring-[#14532D]/35'
                        : 'bg-white hover:bg-[#FAF8F3]/60'
                    }`}
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <span
                        className={`font-serif text-base font-semibold leading-snug ${
                          isSelected ? 'text-[#14532D]' : 'text-[#1C1917]'
                        }`}
                      >
                        {item.term}
                      </span>
                      <span
                        dir="rtl"
                        lang="ar"
                        className="font-serif text-sm text-[#78716C] shrink-0"
                      >
                        {item.arabic}
                      </span>
                    </div>
                    <p className="mt-0.5 text-[11px] font-medium text-[#78716C]">
                      {item.category}
                    </p>
                    <p className="mt-1 text-xs text-[#44403C] line-clamp-2 leading-relaxed">
                      {item.shortDefinition}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Column: Detailed Archival Reading Sheet (7 cols) */}
          {activeTerm && (
            <article className="lg:col-span-7 bg-white border border-[#E3DDD1] rounded-md p-6 sm:p-8 space-y-6 lg:sticky lg:top-24">
              {/* Term Header */}
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-5 border-b border-[#EFEAE0]">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#57534E]">
                    <span className="font-semibold text-[#14532D]">{activeTerm.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>
                      Kök:{' '}
                      <span dir="rtl" lang="ar" className="font-serif text-sm text-[#1C1917]">
                        {activeTerm.root}
                      </span>
                    </span>
                  </div>
                  <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917] leading-snug">
                    {activeTerm.term}
                  </h3>
                </div>

                <div className="flex flex-col items-start sm:items-end gap-2 shrink-0">
                  <p dir="rtl" lang="ar" className="font-serif text-2xl text-[#57534E]">
                    {activeTerm.arabic}
                  </p>
                  {onSaveTermNote && (
                    <button
                      type="button"
                      onClick={() => handleSaveTerm(activeTerm)}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        savedTermId === activeTerm.id
                          ? 'bg-[#14532D] text-white border-[#14532D]'
                          : 'bg-[#FAF8F3] text-[#1C1917] border-[#D6CEBE] hover:border-[#14532D] hover:text-[#14532D]'
                      }`}
                    >
                      {savedTermId === activeTerm.id ? (
                        <>
                          <Check className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Defterim’e Kaydedildi</span>
                        </>
                      ) : (
                        <>
                          <FilePlus2 className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Terimi Notlara Kaydet</span>
                        </>
                      )}
                    </button>
                  )}
                </div>
              </div>

              {/* Definition & Detailed Explanation */}
              <div className="space-y-3">
                <p className="text-sm sm:text-base font-medium text-[#1C1917] leading-relaxed">
                  {activeTerm.shortDefinition}
                </p>
                <p className="text-xs sm:text-sm text-[#44403C] leading-relaxed">
                  <GlossaryText text={activeTerm.detailedExplanation} />
                </p>
              </div>

              {/* Historical Context + Classical Example */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 bg-[#FAF8F3] border border-[#E3DDD1] rounded-md space-y-1.5">
                  <p className="text-[11px] font-semibold text-[#14532D]">
                    Sahâbe Dönemi Tarihsel Bağlamı
                  </p>
                  <p className="text-xs sm:text-[13px] text-[#292524] leading-relaxed">
                    <GlossaryText text={activeTerm.historicalContext} />
                  </p>
                </div>

                <div className="p-4 bg-[#FAF8F3] border border-[#E3DDD1] rounded-md space-y-1.5">
                  <p className="text-[11px] font-semibold text-[#1E3A5F]">
                    Klasik Uygulama Misali
                  </p>
                  <p className="text-xs sm:text-[13px] text-[#292524] leading-relaxed">
                    <GlossaryText text={activeTerm.classicalExample} />
                  </p>
                </div>
              </div>

              {/* Associated Companions Cross-Links */}
              {activeTerm.associatedSahabe.length > 0 && (
                <div className="pt-4 border-t border-[#EFEAE0] space-y-2">
                  <p className="text-xs font-semibold text-[#57534E]">
                    İlişkili Müctehid Sahâbîler
                  </p>
                  <div className="flex flex-wrap items-center gap-2">
                    {activeTerm.associatedSahabe.map((person) =>
                      person.id && onSelectSahabe ? (
                        <button
                          key={person.name}
                          type="button"
                          onClick={() => onSelectSahabe(person.id!)}
                          className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-[#14532D] bg-[#FAF8F3] hover:bg-[#F1EDE4] border border-[#D6CEBE] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <span>{person.name}</span>
                          <ArrowRight className="w-3 h-3" aria-hidden="true" />
                        </button>
                      ) : (
                        <span
                          key={person.name}
                          className="px-2.5 py-1 text-xs text-[#44403C] bg-[#FAF8F3] border border-[#E3DDD1] rounded-md"
                        >
                          {person.name}
                        </span>
                      ),
                    )}
                  </div>
                </div>
              )}

              {/* Related Terms Cross-Navigation */}
              {activeTerm.relatedTermIds.length > 0 && (
                <div className="pt-4 border-t border-[#EFEAE0] space-y-2">
                  <p className="text-xs font-semibold text-[#57534E]">
                    Bağlantılı Sahâbe Terimleri
                  </p>
                  <div className="flex flex-wrap items-center gap-2">
                    {activeTerm.relatedTermIds.map((relId) => {
                      const rel = termById.get(relId);
                      if (!rel) return null;
                      return (
                        <button
                          key={rel.id}
                          type="button"
                          onClick={() => handleJumpToTerm(rel.id)}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-[#1E3A5F] bg-white hover:bg-[#FAF8F3] border border-[#D6CEBE] hover:border-[#1E3A5F]/60 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <span>{rel.term}</span>
                          <ArrowRight className="w-3 h-3" aria-hidden="true" />
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Source Footer */}
              <div className="pt-4 border-t border-[#EFEAE0] flex items-center gap-1.5 text-xs text-[#57534E]">
                <BookOpen className="w-3.5 h-3.5 text-[#78716C] shrink-0" aria-hidden="true" />
                <span>{activeTerm.source}</span>
              </div>
            </article>
          )}
        </div>
      )}
    </section>
  );
}
