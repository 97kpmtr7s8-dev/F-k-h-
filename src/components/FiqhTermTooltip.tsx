import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { createPortal } from 'react-dom';
import { BookOpenText, ChevronDown, X } from 'lucide-react';
import { getTermDeepDive } from '../data/glossaryDeepDive';
import type { ScholarlyGlossaryEntry } from '../data/scholarlyTerms';

export const OPEN_TERIMLER_SOZLUGU_EVENT = 'mizan:open-terimler-sozlugu';
const ACTIVE_TOOLTIP_EVENT = 'mizan:fiqh-tooltip-open';

interface TooltipCoords {
  top: number;
  left: number;
  arrowLeft: number;
  placement: 'top' | 'bottom';
}

export interface FiqhTermTooltipProps {
  /** Exact surface substring as it appears in the source prose */
  surface: string;
  /** Matched fiqh glossary entry providing short definition & metadata */
  entry: ScholarlyGlossaryEntry;
}

/**
 * Archival hover-first Tooltip component for detected fiqh terms.
 * - Hover / keyboard focus shows a compact short-definition tooltip (after subtle hover intent).
 * - Clicking pins the tooltip open and reveals optional 'Derinlemesine Bakış' & glossary link.
 * - Dynamically resolves viewport edges, aligns directional caret, and never clashes with OS title tooltips.
 */
export function FiqhTermTooltip({ surface, entry }: FiqhTermTooltipProps) {
  const [open, setOpen] = useState(false);
  const [visible, setVisible] = useState(false);
  const [pinned, setPinned] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [deepTab, setDeepTab] = useState<'tarih' | 'ekoller'>('tarih');
  const [coords, setCoords] = useState<TooltipCoords | null>(null);

  const triggerRef = useRef<HTMLSpanElement | null>(null);
  const tooltipRef = useRef<HTMLDivElement | null>(null);
  const openTimerRef = useRef<number | null>(null);
  const closeTimerRef = useRef<number | null>(null);
  const tooltipId = useId();

  const deepDive = useMemo(
    () => (expanded ? getTermDeepDive(entry) : null),
    [expanded, entry],
  );

  const clearTimers = useCallback(() => {
    if (openTimerRef.current !== null) {
      window.clearTimeout(openTimerRef.current);
      openTimerRef.current = null;
    }
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  const closeTooltip = useCallback(() => {
    clearTimers();
    setVisible(false);
    setPinned(false);
    setExpanded(false);
    setOpen(false);
  }, [clearTimers]);

  const notifyOpen = useCallback(() => {
    window.dispatchEvent(new CustomEvent<string>(ACTIVE_TOOLTIP_EVENT, { detail: tooltipId }));
  }, [tooltipId]);

  const openImmediately = useCallback(
    (asPinned = false) => {
      clearTimers();
      notifyOpen();
      if (asPinned) setPinned(true);
      setOpen(true);
    },
    [clearTimers, notifyOpen],
  );

  const scheduleHoverOpen = useCallback(() => {
    clearTimers();
    openTimerRef.current = window.setTimeout(() => {
      notifyOpen();
      setOpen(true);
    }, 85);
  }, [clearTimers, notifyOpen]);

  const scheduleHoverClose = useCallback(() => {
    clearTimers();
    closeTimerRef.current = window.setTimeout(() => {
      setVisible(false);
      setExpanded(false);
      setOpen(false);
    }, 150);
  }, [clearTimers]);

  const computePosition = useCallback(() => {
    const triggerEl = triggerRef.current;
    const tooltipEl = tooltipRef.current;
    if (!triggerEl) return;

    const triggerRect = triggerEl.getBoundingClientRect();
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const margin = 12;
    const gap = 10;

    const fallbackWidth = expanded ? 448 : pinned ? 356 : 324;
    const popWidth = tooltipEl
      ? tooltipEl.offsetWidth
      : Math.min(fallbackWidth, vw - margin * 2);
    const popHeight = tooltipEl ? tooltipEl.offsetHeight : expanded ? 350 : 175;

    const centerX = triggerRect.left + triggerRect.width / 2;
    const rawLeft = centerX - popWidth / 2;
    const left = Math.max(margin, Math.min(vw - popWidth - margin, rawLeft));
    const arrowLeft = Math.max(16, Math.min(popWidth - 16, centerX - left));

    const spaceAbove = triggerRect.top - 78;
    const spaceBelow = vh - triggerRect.bottom - margin;

    let placement: 'top' | 'bottom' = 'top';
    let top = triggerRect.top - popHeight - gap;

    if (spaceAbove < popHeight + gap && spaceBelow >= spaceAbove) {
      placement = 'bottom';
      top = triggerRect.bottom + gap;
    }

    const maxTop = Math.max(margin, vh - popHeight - margin);
    top = Math.max(margin, Math.min(maxTop, top));

    setCoords({ top, left, arrowLeft, placement });
  }, [expanded, pinned]);

  useLayoutEffect(() => {
    if (!open) return;
    computePosition();
    const raf = window.requestAnimationFrame(() => setVisible(true));
    return () => window.cancelAnimationFrame(raf);
  }, [open, pinned, expanded, deepTab, computePosition]);

  useEffect(() => {
    if (!open) return;

    const handleScroll = () => {
      if (!pinned && !expanded) {
        closeTooltip();
      } else {
        computePosition();
      }
    };

    const handleResize = () => computePosition();

    const handlePointerDown = (e: MouseEvent) => {
      const target = e.target as Node | null;
      if (
        target &&
        !triggerRef.current?.contains(target) &&
        !tooltipRef.current?.contains(target)
      ) {
        closeTooltip();
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopImmediatePropagation();
        closeTooltip();
        triggerRef.current?.blur();
      }
    };

    const handleOtherTooltipOpen = (e: Event) => {
      const custom = e as CustomEvent<string>;
      if (custom.detail !== tooltipId) {
        closeTooltip();
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize);
    document.addEventListener('mousedown', handlePointerDown);
    window.addEventListener('keydown', handleKeyDown, true);
    window.addEventListener(ACTIVE_TOOLTIP_EVENT, handleOtherTooltipOpen);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('mousedown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown, true);
      window.removeEventListener(ACTIVE_TOOLTIP_EVENT, handleOtherTooltipOpen);
    };
  }, [open, pinned, expanded, tooltipId, computePosition, closeTooltip]);

  useEffect(() => {
    return () => clearTimers();
  }, [clearTimers]);

  const handleMouseEnter = () => {
    if (open) {
      clearTimers();
      return;
    }
    scheduleHoverOpen();
  };

  const handleMouseLeave = () => {
    if (pinned || expanded) return;
    scheduleHoverClose();
  };

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (open && pinned) {
      closeTooltip();
    } else {
      openImmediately(true);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      if (open && pinned) {
        closeTooltip();
      } else {
        openImmediately(true);
      }
    }
  };

  const handleToggleExpand = (e: React.MouseEvent) => {
    e.stopPropagation();
    clearTimers();
    setExpanded((prev) => {
      const next = !prev;
      if (next) setPinned(true);
      return next;
    });
  };

  const isInteractiveMode = pinned || expanded;

  return (
    <>
      <span
        ref={triggerRef}
        role="button"
        tabIndex={0}
        aria-describedby={open ? tooltipId : undefined}
        aria-expanded={open}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onFocus={() => openImmediately(false)}
        onBlur={() => {
          if (!pinned && !expanded) scheduleHoverClose();
        }}
        onClick={handleClick}
        onKeyDown={handleKeyDown}
        className={`underline decoration-dotted underline-offset-[3px] rounded-[2px] cursor-help transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#14532D] ${
          open
            ? 'decoration-[#14532D] decoration-solid text-[#14532D] bg-[#14532D]/[0.10]'
            : 'decoration-[#14532D]/65 hover:decoration-[#14532D] hover:decoration-solid hover:text-[#14532D] hover:bg-[#14532D]/[0.07]'
        }`}
      >
        {surface}
      </span>

      {open &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            ref={tooltipRef}
            id={tooltipId}
            role={isInteractiveMode ? 'dialog' : 'tooltip'}
            aria-label={`${entry.term} kısa tanımı`}
            onMouseEnter={clearTimers}
            onMouseLeave={handleMouseLeave}
            style={
              coords
                ? { top: `${coords.top}px`, left: `${coords.left}px` }
                : { top: '-9999px', left: '-9999px' }
            }
            className={`fixed z-50 bg-white border border-[#D6CEBE] rounded-md shadow-xl p-3.5 sm:p-4 text-left not-italic font-normal text-[#1C1917] transition-[opacity,transform] duration-150 ease-out motion-reduce:transition-none ${
              visible
                ? 'opacity-100 translate-y-0'
                : coords?.placement === 'bottom'
                  ? 'opacity-0 -translate-y-1'
                  : 'opacity-0 translate-y-1'
            } ${
              expanded
                ? 'w-[min(452px,calc(100vw-24px))]'
                : isInteractiveMode
                  ? 'w-[min(356px,calc(100vw-24px))]'
                  : 'w-[min(324px,calc(100vw-24px))]'
            }`}
          >
            {/* Directional Caret Notch */}
            {coords && (
              <span
                aria-hidden="true"
                style={{ left: `${coords.arrowLeft - 5}px` }}
                className={`absolute w-2.5 h-2.5 bg-white border-[#D6CEBE] rotate-45 ${
                  coords.placement === 'top'
                    ? '-bottom-[6px] border-r border-b'
                    : '-top-[6px] border-l border-t'
                }`}
              />
            )}

            {/* Metadata Line (Zero static pills — clean typographic separators) */}
            <div className="flex items-center justify-between gap-2 text-[11px] text-[#57534E]">
              <div className="flex items-center gap-1.5 min-w-0">
                <span className="font-medium text-[#14532D] truncate">{entry.domain}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono text-[10.5px] text-[#78716C] whitespace-nowrap shrink-0">
                  Kök: {entry.root}
                </span>
              </div>

              {isInteractiveMode && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    closeTooltip();
                  }}
                  aria-label="Terim tanımını kapat"
                  className="p-0.5 text-[#78716C] hover:text-[#1C1917] transition-colors cursor-pointer shrink-0"
                >
                  <X className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              )}
            </div>

            {/* Term Heading + Arabic Original */}
            <div className="mt-1.5 flex items-baseline justify-between gap-3">
              <h4 className="font-serif text-[19px] font-semibold text-[#1C1917] leading-tight">
                {entry.term}
              </h4>
              <span
                dir="rtl"
                lang="ar"
                className="font-serif text-base text-[#14532D] shrink-0"
              >
                {entry.arabic}
              </span>
            </div>

            {/* Concise Short Definition */}
            <p className="mt-2 pt-2 border-t border-[#EFEAE0] text-[13px] text-[#292524] leading-relaxed">
              {entry.definition}
            </p>

            {/* Optional Brief Nuance */}
            {entry.nuance && (
              <p className="mt-2 pt-2 border-t border-[#EFEAE0] text-[12px] text-[#14532D] leading-relaxed">
                <span className="font-semibold">Not: </span>
                {entry.nuance}
              </p>
            )}

            {/* Interactive Deep-Dive & Glossary Footer */}
            <div className="mt-2.5 pt-2 border-t border-[#E3DDD1]">
              {isInteractiveMode ? (
                <>
                  <button
                    type="button"
                    aria-expanded={expanded}
                    onClick={handleToggleExpand}
                    className="w-full flex items-center justify-between gap-2 text-xs font-medium text-[#14532D] hover:text-[#0F3F22] transition-colors cursor-pointer py-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]"
                  >
                    <span className="whitespace-nowrap">
                      {expanded ? 'Derinlemesine Bakışı Daralt' : 'Derinlemesine Bakış'}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] text-[#57534E] font-normal whitespace-nowrap shrink-0">
                      <span>{expanded ? 'Özet görünüm' : 'Tarih & ekoller'}</span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 text-[#14532D] transition-transform duration-150 ${
                          expanded ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </span>
                  </button>

                  {expanded && deepDive && (
                    <div className="mt-2.5 pt-2.5 border-t border-[#EFEAE0] space-y-2.5">
                      <div
                        role="tablist"
                        aria-label="Derinlemesine inceleme sekmeleri"
                        className="grid grid-cols-2 p-0.5 bg-[#F1EDE4] border border-[#E3DDD1] rounded-md"
                      >
                        <button
                          type="button"
                          role="tab"
                          aria-selected={deepTab === 'tarih'}
                          onClick={(e) => {
                            e.stopPropagation();
                            setDeepTab('tarih');
                          }}
                          className={`px-2.5 py-1.5 text-[11px] font-medium rounded transition-colors whitespace-nowrap cursor-pointer ${
                            deepTab === 'tarih'
                              ? 'bg-white text-[#1C1917] shadow-xs'
                              : 'text-[#57534E] hover:text-[#1C1917]'
                          }`}
                        >
                          Tarihsel Gelişim
                        </button>
                        <button
                          type="button"
                          role="tab"
                          aria-selected={deepTab === 'ekoller'}
                          onClick={(e) => {
                            e.stopPropagation();
                            setDeepTab('ekoller');
                          }}
                          className={`px-2.5 py-1.5 text-[11px] font-medium rounded transition-colors whitespace-nowrap cursor-pointer ${
                            deepTab === 'ekoller'
                              ? 'bg-white text-[#1C1917] shadow-xs'
                              : 'text-[#57534E] hover:text-[#1C1917]'
                          }`}
                        >
                          Ekoller ({deepDive.schoolDifferences.length})
                        </button>
                      </div>

                      <div className="max-h-[38vh] overflow-y-auto pr-1 space-y-2">
                        {deepTab === 'tarih' ? (
                          <div className="space-y-2">
                            <p className="text-[12.5px] text-[#292524] leading-[1.68]">
                              {deepDive.historicalEvolution}
                            </p>
                            <p className="pt-2 border-t border-[#EFEAE0] font-serif italic text-[11.5px] text-[#57534E]">
                              Temel Kaynak: {deepDive.keyClassicalSource}
                            </p>
                          </div>
                        ) : (
                          <dl className="divide-y divide-[#EFEAE0]">
                            {deepDive.schoolDifferences.map((item) => (
                              <div key={item.school} className="py-2 first:pt-0 last:pb-0">
                                <dt className="text-[11.5px] font-semibold text-[#1E3A5F]">
                                  {item.school}
                                </dt>
                                <dd className="mt-0.5 text-[12px] text-[#292524] leading-relaxed">
                                  {item.stance}
                                </dd>
                              </div>
                            ))}
                          </dl>
                        )}
                      </div>
                    </div>
                  )}

                  <div className="mt-2 pt-2 border-t border-[#EFEAE0] flex items-center justify-between gap-2">
                    <span className="text-[10.5px] text-[#78716C]">
                      Sabitlendi · Kapatmak için ESC
                    </span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        closeTooltip();
                        window.dispatchEvent(
                          new CustomEvent<string>(OPEN_TERIMLER_SOZLUGU_EVENT, {
                            detail: entry.id,
                          }),
                        );
                      }}
                      className="inline-flex items-center gap-1 text-[11px] font-medium text-[#1E3A5F] hover:text-[#14532D] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <BookOpenText className="w-3 h-3" aria-hidden="true" />
                      <span>Sözlükte Aç</span>
                    </button>
                  </div>
                </>
              ) : (
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10.5px] text-[#78716C]">
                    Sabitlemek veya detay için tıklayın
                  </span>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      closeTooltip();
                      window.dispatchEvent(
                        new CustomEvent<string>(OPEN_TERIMLER_SOZLUGU_EVENT, {
                          detail: entry.id,
                        }),
                      );
                    }}
                    className="inline-flex items-center gap-1 text-[11px] font-medium text-[#1E3A5F] hover:text-[#14532D] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <BookOpenText className="w-3 h-3" aria-hidden="true" />
                    <span>Sözlükte Aç</span>
                  </button>
                </div>
              )}
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
