import { useEffect, useMemo, useRef, useState } from 'react';
import { BookOpenText, ChevronDown, RotateCcw, Search, X } from 'lucide-react';
import { getTermDeepDive } from '../data/glossaryDeepDive';
import {
  SCHOLARLY_GLOSSARY,
  type ScholarlyGlossaryEntry,
} from '../data/scholarlyTerms';

interface TerimlerSozluguProps {
  /** Optional list of terms detected in the currently open mesele */
  meseleTerms?: ScholarlyGlossaryEntry[];
  /** Optional title of the currently open mesele */
  meseleTitle?: string;
  /** Optional term ID to highlight, expand, and scroll into view */
  initialTermId?: string | null;
  /** Render mode: full-page section or compact drawer body */
  variant?: 'page' | 'drawer';
  /** Optional toggle for inline click-tooltips inside MeseleDetailView */
  tooltipsEnabled?: boolean;
  onToggleTooltips?: () => void;
  /** Close callback when rendered inside a slide-over drawer */
  onClose?: () => void;
}

function getTurkishInitial(term: string): string {
  const first = term.trim().charAt(0).toLocaleUpperCase('tr');
  if (first === 'Â') return 'A';
  if (first === 'Î') return 'İ';
  if (first === 'Û') return 'U';
  return first;
}

export function TerimlerSozlugu({
  meseleTerms,
  meseleTitle,
  initialTermId = null,
  variant = 'page',
  tooltipsEnabled,
  onToggleTooltips,
  onClose,
}: TerimlerSozluguProps) {
  const hasMeseleScope = Boolean(meseleTerms && meseleTerms.length > 0);
  const [scope, setScope] = useState<'mesele' | 'all'>(() =>
    hasMeseleScope && !initialTermId ? 'mesele' : 'all',
  );
  const [query, setQuery] = useState('');
  const [selectedDomain, setSelectedDomain] = useState<string>('Tümü');
  const [selectedLetter, setSelectedLetter] = useState<string>('Tümü');
  const [expandedDeepId, setExpandedDeepId] = useState<string | null>(initialTermId);
  const [activeHighlightedId, setActiveHighlightedId] = useState<string | null>(initialTermId);

  const searchInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!initialTermId) return;
    const inMesele = meseleTerms?.some((t) => t.id === initialTermId) ?? false;
    setScope(inMesele ? 'mesele' : 'all');
    setQuery('');
    setSelectedDomain('Tümü');
    setSelectedLetter('Tümü');
    setExpandedDeepId(initialTermId);
    setActiveHighlightedId(initialTermId);

    const timer = window.setTimeout(() => {
      const el = document.getElementById(`terim-sozluk-item-${initialTermId}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 80);

    return () => window.clearTimeout(timer);
  }, [initialTermId, meseleTerms]);

  const sourceList = useMemo<ScholarlyGlossaryEntry[]>(() => {
    if (scope === 'mesele' && meseleTerms && meseleTerms.length > 0) {
      return meseleTerms;
    }
    return SCHOLARLY_GLOSSARY;
  }, [scope, meseleTerms]);

  const domains = useMemo(() => {
    const unique = Array.from(new Set(sourceList.map((item) => item.domain)));
    return ['Tümü', ...unique.sort((a, b) => a.localeCompare(b, 'tr'))];
  }, [sourceList]);

  const letters = useMemo(() => {
    const unique = Array.from(
      new Set(sourceList.map((item) => getTurkishInitial(item.term))),
    );
    return ['Tümü', ...unique.sort((a, b) => a.localeCompare(b, 'tr'))];
  }, [sourceList]);

  const filteredTerms = useMemo(() => {
    const q = query.trim().toLocaleLowerCase('tr');
    return sourceList
      .filter((item) => {
        if (selectedDomain !== 'Tümü' && item.domain !== selectedDomain) return false;
        if (selectedLetter !== 'Tümü' && getTurkishInitial(item.term) !== selectedLetter) {
          return false;
        }
        if (!q) return true;
        return (
          item.term.toLocaleLowerCase('tr').includes(q) ||
          item.arabic.toLocaleLowerCase('tr').includes(q) ||
          item.root.toLocaleLowerCase('tr').includes(q) ||
          item.domain.toLocaleLowerCase('tr').includes(q) ||
          item.definition.toLocaleLowerCase('tr').includes(q) ||
          (item.nuance?.toLocaleLowerCase('tr').includes(q) ?? false)
        );
      })
      .sort((a, b) => a.term.localeCompare(b.term, 'tr'));
  }, [sourceList, query, selectedDomain, selectedLetter]);

  const hasFilter =
    query.trim() !== '' || selectedDomain !== 'Tümü' || selectedLetter !== 'Tümü';

  const handleResetFilters = () => {
    setQuery('');
    setSelectedDomain('Tümü');
    setSelectedLetter('Tümü');
  };

  return (
    <div className={variant === 'drawer' ? 'flex flex-col h-full' : 'space-y-6'}>
      {/* Header */}
      <div
        className={
          variant === 'drawer'
            ? 'px-5 sm:px-6 py-4 bg-[#FAF8F3] border-b border-[#E3DDD1] space-y-3 shrink-0'
            : 'bg-white border border-[#E3DDD1] rounded-md p-6 space-y-4'
        }
      >
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-xs font-medium text-[#14532D] mb-1">
              <BookOpenText className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Terimler Sözlüğü</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums text-[#57534E]">
                {SCHOLARLY_GLOSSARY.length} fıkıh ıstılahı
              </span>
            </div>
            <h2
              className={`font-serif font-semibold text-[#1C1917] leading-tight ${
                variant === 'drawer' ? 'text-2xl' : 'text-2xl sm:text-3xl'
              }`}
            >
              Fıkıh ve Usûl Terimleri Sözlüğü
            </h2>
            {meseleTitle && (
              <p className="mt-1 text-xs text-[#57534E] truncate">
                Aktif mesele: <span className="font-medium text-[#1C1917]">{meseleTitle}</span>
              </p>
            )}
          </div>

          {variant === 'drawer' && onClose && (
            <button
              type="button"
              onClick={onClose}
              aria-label="Terimler Sözlüğünü kapat"
              className="inline-flex items-center justify-center w-9 h-9 rounded-md text-[#57534E] hover:text-[#1C1917] hover:bg-[#EFEAE0] transition-colors cursor-pointer shrink-0"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          )}
        </div>

        {/* Scope Switcher + Inline Tooltip Toggle (when used with MeseleDetailView) */}
        {(hasMeseleScope || typeof tooltipsEnabled === 'boolean') && (
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            {hasMeseleScope && (
              <div
                role="tablist"
                aria-label="Sözlük kapsamı"
                className="inline-flex items-center p-0.5 bg-[#F1EDE4] border border-[#E3DDD1] rounded-md"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={scope === 'mesele'}
                  onClick={() => {
                    setScope('mesele');
                    setSelectedDomain('Tümü');
                    setSelectedLetter('Tümü');
                  }}
                  className={`px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums ${
                    scope === 'mesele'
                      ? 'bg-white text-[#14532D] font-semibold shadow-xs'
                      : 'text-[#57534E] hover:text-[#1C1917]'
                  }`}
                >
                  Bu Meselede ({meseleTerms?.length ?? 0})
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={scope === 'all'}
                  onClick={() => {
                    setScope('all');
                    setSelectedDomain('Tümü');
                    setSelectedLetter('Tümü');
                  }}
                  className={`px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums ${
                    scope === 'all'
                      ? 'bg-white text-[#1C1917] font-semibold shadow-xs'
                      : 'text-[#57534E] hover:text-[#1C1917]'
                  }`}
                >
                  Tüm Sözlük ({SCHOLARLY_GLOSSARY.length})
                </button>
              </div>
            )}

            {typeof tooltipsEnabled === 'boolean' && onToggleTooltips && (
              <button
                type="button"
                aria-pressed={tooltipsEnabled}
                onClick={onToggleTooltips}
                className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  tooltipsEnabled
                    ? 'bg-[#14532D]/[0.08] text-[#14532D] border-[#14532D]/35'
                    : 'bg-white text-[#57534E] border-[#D6CEBE] hover:text-[#1C1917]'
                }`}
              >
                {tooltipsEnabled ? 'Metin İçi İpuçları Açık' : 'Metin İçi İpuçları Kapalı'}
              </button>
            )}
          </div>
        )}

        {/* Search Input + Filters */}
        <div className="space-y-2.5">
          <div className="relative">
            <Search
              className="w-4 h-4 text-[#78716C] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              ref={searchInputRef}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Terim, Arapça yazılış, kök veya tanım ara..."
              aria-label="Terimler Sözlüğünde ara"
              className="w-full bg-white border border-[#D6CEBE] rounded-md pl-9 pr-3 py-2 text-sm text-[#1C1917] placeholder:text-[#A8A29E] focus:outline-2 focus:outline-[#14532D]"
            />
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
            {domains.map((domain) => {
              const active = selectedDomain === domain;
              return (
                <button
                  key={domain}
                  type="button"
                  onClick={() => setSelectedDomain(domain)}
                  className={`px-2.5 py-1 text-[11.5px] font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#1C1917] text-white'
                      : 'bg-[#F1EDE4] text-[#57534E] hover:text-[#1C1917] hover:bg-[#E7E0D2]'
                  }`}
                >
                  {domain}
                </button>
              );
            })}
          </div>

          {letters.length > 5 && (
            <div
              aria-label="Alfabetik harf filtresi"
              className="flex flex-wrap items-center gap-0.5 pt-1 border-t border-[#EFEAE0]"
            >
              {letters.map((letter) => {
                const active = selectedLetter === letter;
                return (
                  <button
                    key={letter}
                    type="button"
                    onClick={() => setSelectedLetter(letter)}
                    className={`px-2 py-0.5 text-[11px] font-mono font-medium rounded transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#14532D] text-white'
                        : 'text-[#57534E] hover:bg-[#EFEAE0] hover:text-[#1C1917]'
                    }`}
                  >
                    {letter}
                  </button>
                );
              })}
            </div>
          )}

          <div className="flex items-center justify-between gap-2 text-[11.5px] text-[#57534E] tabular-nums">
            <span>
              <strong className="text-[#1C1917]">{filteredTerms.length}</strong> /{' '}
              {sourceList.length} terim gösteriliyor
            </span>
            {hasFilter && (
              <button
                type="button"
                onClick={handleResetFilters}
                className="inline-flex items-center gap-1 font-medium text-[#14532D] hover:underline cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" aria-hidden="true" />
                <span>Sıfırla</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Dictionary Entries List */}
      <div
        className={
          variant === 'drawer'
            ? 'flex-1 overflow-y-auto px-5 sm:px-6 py-3 divide-y divide-[#EFEAE0]'
            : 'bg-white border border-[#E3DDD1] rounded-md divide-y divide-[#EFEAE0] px-5 sm:px-7'
        }
      >
        {filteredTerms.length === 0 ? (
          <div className="py-12 text-center">
            <p className="font-serif text-xl text-[#1C1917]">Eşleşen fıkıh terimi bulunamadı</p>
            <button
              type="button"
              onClick={handleResetFilters}
              className="mt-4 px-4 py-2 text-xs font-medium text-white bg-[#14532D] rounded-md hover:bg-[#0F3F22] cursor-pointer"
            >
              Filtreyi Temizle
            </button>
          </div>
        ) : (
          filteredTerms.map((entry) => {
            const isDeepOpen = expandedDeepId === entry.id;
            const isHighlighted = activeHighlightedId === entry.id;
            const deepDive = isDeepOpen ? getTermDeepDive(entry) : null;

            return (
              <article
                key={entry.id}
                id={`terim-sozluk-item-${entry.id}`}
                className={`py-4 transition-colors ${
                  isHighlighted ? 'bg-[#14532D]/[0.04] -mx-3 px-3 rounded-md' : ''
                }`}
              >
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="font-serif text-xl font-semibold text-[#1C1917] leading-snug">
                    {entry.term}
                  </h3>
                  <span dir="rtl" lang="ar" className="font-serif text-lg text-[#14532D] shrink-0">
                    {entry.arabic}
                  </span>
                </div>

                <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] text-[#78716C]">
                  <span className="font-mono">Kök: {entry.root}</span>
                  <span aria-hidden="true">·</span>
                  <span>{entry.domain}</span>
                </div>

                <p className="mt-2.5 text-sm text-[#292524] leading-[1.7]">{entry.definition}</p>

                {entry.nuance && (
                  <p className="mt-2 text-xs text-[#14532D] leading-relaxed">
                    <span className="font-semibold">Not: </span>
                    {entry.nuance}
                  </p>
                )}

                <div className="mt-2.5 pt-2 border-t border-[#F1EDE4]">
                  <button
                    type="button"
                    aria-expanded={isDeepOpen}
                    onClick={() => {
                      setActiveHighlightedId(entry.id);
                      setExpandedDeepId((prev) => (prev === entry.id ? null : entry.id));
                    }}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1E3A5F] hover:text-[#14532D] transition-colors cursor-pointer"
                  >
                    <span>
                      {isDeepOpen
                        ? 'Tarihsel Gelişim ve Ekolleri Gizle'
                        : 'Derinlemesine Bakış (Tarihçe & Ekoller)'}
                    </span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-150 ${
                        isDeepOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {isDeepOpen && deepDive && (
                    <div className="mt-3 p-3.5 bg-[#FAF8F3] border border-[#E3DDD1] rounded-md space-y-3 text-xs">
                      <div>
                        <span className="block font-semibold text-[#1C1917] mb-1">
                          Usûl-i Fıkıhtaki Tarihsel Gelişimi
                        </span>
                        <p className="text-[#44403C] leading-relaxed">
                          {deepDive.historicalEvolution}
                        </p>
                      </div>

                      <div className="pt-2.5 border-t border-[#E8E2D6]">
                        <span className="block font-semibold text-[#1C1917] mb-1.5">
                          Ekoller Arası Tanımlama Farkları
                        </span>
                        <dl className="space-y-1.5">
                          {deepDive.schoolDifferences.map((diff) => (
                            <div key={diff.school}>
                              <dt className="font-semibold text-[#1E3A5F]">{diff.school}</dt>
                              <dd className="text-[#44403C] leading-relaxed">{diff.stance}</dd>
                            </div>
                          ))}
                        </dl>
                      </div>

                      <p className="pt-2 border-t border-[#E8E2D6] font-serif italic text-[11px] text-[#78716C]">
                        Kaynak: {deepDive.keyClassicalSource}
                      </p>
                    </div>
                  )}
                </div>
              </article>
            );
          })
        )}
      </div>
    </div>
  );
}

interface TerimlerSozluguDrawerProps {
  open: boolean;
  meseleTerms?: ScholarlyGlossaryEntry[];
  meseleTitle?: string;
  initialTermId?: string | null;
  tooltipsEnabled?: boolean;
  onToggleTooltips?: () => void;
  onClose: () => void;
}

export function TerimlerSozluguDrawer({
  open,
  meseleTerms,
  meseleTitle,
  initialTermId,
  tooltipsEnabled,
  onToggleTooltips,
  onClose,
}: TerimlerSozluguDrawerProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Fıkıh Terimleri Sözlüğü"
      className="fixed inset-0 z-50 flex justify-end bg-[#1C1917]/40 backdrop-blur-[1px]"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[520px] h-full bg-white border-l border-[#D6CEBE] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <TerimlerSozlugu
          variant="drawer"
          meseleTerms={meseleTerms}
          meseleTitle={meseleTitle}
          initialTermId={initialTermId}
          tooltipsEnabled={tooltipsEnabled}
          onToggleTooltips={onToggleTooltips}
          onClose={onClose}
        />
      </div>
    </div>
  );
}
