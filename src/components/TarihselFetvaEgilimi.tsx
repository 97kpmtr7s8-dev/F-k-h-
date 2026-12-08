import { useEffect, useMemo, useRef, useState } from 'react';
import * as d3 from 'd3';
import {
  BookmarkPlus,
  Check,
  ChevronLeft,
  ChevronRight,
  GitCompareArrows,
  List,
  TrendingUp,
} from 'lucide-react';
import {
  buildTarihselFetvaEgilimi,
  type FatwaEraPoint,
  type FatwaPeriodId,
  type FatwaStanceBand,
} from '../data/tarihselFetvaEgilimiEngine';
import type { FiqhMesele } from '../types/fiqh';
import { GlossaryText } from './GlossaryText';

interface TarihselFetvaEgilimiProps {
  mesele: FiqhMesele;
  glossaryEnabled: boolean;
  onSaveTrendNote: (mesele: FiqhMesele, noteText: string) => void;
}

type ViewMode = 'chart' | 'ledger';

const BAND_TEXT_CLASS: Record<FatwaStanceBand, string> = {
  teysir: 'text-[#14532D]',
  dengeli: 'text-[#1E3A5F]',
  azimet: 'text-[#9A3412]',
};

const BAND_HEX: Record<FatwaStanceBand, string> = {
  teysir: '#14532D',
  dengeli: '#1E3A5F',
  azimet: '#9A3412',
};

export function TarihselFetvaEgilimi({
  mesele,
  glossaryEnabled,
  onSaveTrendNote,
}: TarihselFetvaEgilimiProps) {
  const trendData = useMemo(() => buildTarihselFetvaEgilimi(mesele), [mesele]);
  const [selectedEraId, setSelectedEraId] = useState<FatwaPeriodId>('modern');
  const [hoveredEraId, setHoveredEraId] = useState<FatwaPeriodId | null>(null);
  const [showSchoolLines, setShowSchoolLines] = useState(true);
  const [viewMode, setViewMode] = useState<ViewMode>('chart');
  const [saved, setSaved] = useState(false);

  const svgRef = useRef<SVGSVGElement | null>(null);

  const activeEraId = hoveredEraId ?? selectedEraId;
  const activeEra: FatwaEraPoint =
    trendData.eras.find((e) => e.id === activeEraId) ?? trendData.eras[3];
  const selectedIndex = trendData.eras.findIndex((e) => e.id === selectedEraId);

  const handleStep = (dir: -1 | 1) => {
    const idx = selectedIndex >= 0 ? selectedIndex : 0;
    const next = (idx + dir + trendData.eras.length) % trendData.eras.length;
    setSelectedEraId(trendData.eras[next].id);
    setHoveredEraId(null);
  };

  const handleSaveTrend = () => {
    const lines = [
      `${mesele.code} — ${mesele.title} (Tarihsel Fetva Eğilimi)`,
      `Genel Yönelim: ${trendData.trendLabel}`,
      trendData.trendSummary,
      '',
      ...trendData.eras.map(
        (era) =>
          `${era.order}. ${era.eraLabel} (${era.hijriSpan} / ${era.miladiSpan}) — [${era.stanceLabel}]: ${era.prevailingFatwa}`,
      ),
    ];
    onSaveTrendNote(mesele, lines.join('\n'));
    setSaved(true);
    setTimeout(() => setSaved(false), 2400);
  };

  // D3.js Interactive Historical Fatwa Inclination Timeline Chart
  useEffect(() => {
    if (viewMode !== 'chart') return;
    const svgEl = svgRef.current;
    if (!svgEl) return;

    const width = 880;
    const height = 286;
    const marginTop = 26;
    const marginRight = 48;
    const marginBottom = 60;
    const marginLeft = 148;
    const innerW = width - marginLeft - marginRight;
    const innerH = height - marginTop - marginBottom;

    const svg = d3.select(svgEl);
    svg.attr('viewBox', `0 0 ${width} ${height}`);
    svg.selectAll('*').remove();

    const g = svg
      .append('g')
      .attr('transform', `translate(${marginLeft}, ${marginTop})`);

    const xScale = d3
      .scalePoint<FatwaPeriodId>()
      .domain(trendData.eras.map((e) => e.id))
      .range([28, innerW - 28])
      .padding(0.12);

    const yScale = d3.scaleLinear().domain([0, 100]).range([innerH, 0]);

    // 1. Qualitative Archival Stance Bands (Teysîr / Dengeli / Azîmet)
    const bands: {
      id: FatwaStanceBand;
      label: string;
      subLabel: string;
      y0: number;
      y1: number;
      fill: string;
      textColor: string;
    }[] = [
      {
        id: 'teysir',
        label: 'Teysîr ve Maslahat',
        subLabel: 'Ruhsat · Örf · Esneklik',
        y0: 66,
        y1: 100,
        fill: 'rgba(20, 83, 45, 0.045)',
        textColor: '#14532D',
      },
      {
        id: 'dengeli',
        label: 'Dengeli / Kayıtlı',
        subLabel: 'Şartlı Cevaz · Delil Dengesi',
        y0: 34,
        y1: 66,
        fill: 'rgba(30, 58, 95, 0.025)',
        textColor: '#1E3A5F',
      },
      {
        id: 'azimet',
        label: 'İhtiyat ve Azîmet',
        subLabel: 'Sıkı Yorum · Sedd-i Zerâi’',
        y0: 0,
        y1: 34,
        fill: 'rgba(154, 52, 18, 0.04)',
        textColor: '#9A3412',
      },
    ];

    const bandsLayer = g.append('g').attr('class', 'stance-bands');
    for (const band of bands) {
      const top = yScale(band.y1);
      const bottom = yScale(band.y0);
      bandsLayer
        .append('rect')
        .attr('x', 0)
        .attr('y', top)
        .attr('width', innerW)
        .attr('height', bottom - top)
        .attr('fill', band.fill);

      const midY = (top + bottom) / 2;
      bandsLayer
        .append('text')
        .attr('x', -14)
        .attr('y', midY - 4)
        .attr('text-anchor', 'end')
        .attr('fill', band.textColor)
        .attr('font-size', 11.5)
        .attr('font-weight', 600)
        .text(band.label);

      bandsLayer
        .append('text')
        .attr('x', -14)
        .attr('y', midY + 11)
        .attr('text-anchor', 'end')
        .attr('fill', '#78716C')
        .attr('font-size', 9.75)
        .text(band.subLabel);
    }

    // Subtle horizontal band dividers
    [34, 66].forEach((threshold) => {
      g.append('line')
        .attr('x1', 0)
        .attr('x2', innerW)
        .attr('y1', yScale(threshold))
        .attr('y2', yScale(threshold))
        .attr('stroke', '#E3DDD1')
        .attr('stroke-width', 1)
        .attr('stroke-dasharray', '3 4');
    });

    // Chart outer bottom & left hairlines
    g.append('line')
      .attr('x1', 0)
      .attr('x2', innerW)
      .attr('y1', innerH)
      .attr('y2', innerH)
      .attr('stroke', '#D6CEBE')
      .attr('stroke-width', 1.2);

    g.append('line')
      .attr('x1', 0)
      .attr('x2', 0)
      .attr('y1', 0)
      .attr('y2', innerH)
      .attr('stroke', '#D6CEBE')
      .attr('stroke-width', 1.2);

    // 2. Vertical Era Columns & Hijri/Miladi X-Axis Labels
    const axisLayer = g.append('g').attr('class', 'era-axis');
    trendData.eras.forEach((era) => {
      const cx = xScale(era.id) ?? 0;
      const isActive = era.id === activeEraId;

      axisLayer
        .append('line')
        .attr('x1', cx)
        .attr('x2', cx)
        .attr('y1', 0)
        .attr('y2', innerH)
        .attr('stroke', isActive ? '#14532D' : '#EAE4D8')
        .attr('stroke-width', isActive ? 1.2 : 1)
        .attr('stroke-dasharray', isActive ? 'none' : '2 3')
        .attr('opacity', isActive ? 0.45 : 0.9);

      axisLayer
        .append('text')
        .attr('x', cx)
        .attr('y', innerH + 20)
        .attr('text-anchor', 'middle')
        .attr('fill', isActive ? '#14532D' : '#1C1917')
        .attr('font-family', 'Georgia, serif')
        .attr('font-size', 13)
        .attr('font-weight', isActive ? 700 : 600)
        .text(era.shortEraLabel);

      axisLayer
        .append('text')
        .attr('x', cx)
        .attr('y', innerH + 36)
        .attr('text-anchor', 'middle')
        .attr('fill', '#57534E')
        .attr('font-family', 'ui-monospace, SFMono-Regular, Menlo, monospace')
        .attr('font-size', 10)
        .text(era.hijriSpan);

      axisLayer
        .append('text')
        .attr('x', cx)
        .attr('y', innerH + 49)
        .attr('text-anchor', 'middle')
        .attr('fill', '#78716C')
        .attr('font-size', 9.5)
        .text(era.miladiSpan);
    });

    // 3. Optional Hanefî & Cumhur Secondary Trajectories
    if (showSchoolLines) {
      const hanefiLineGen = d3
        .line<FatwaEraPoint>()
        .x((d) => xScale(d.id) ?? 0)
        .y((d) => yScale(d.hanefiPosition))
        .curve(d3.curveMonotoneX);

      const cumhurLineGen = d3
        .line<FatwaEraPoint>()
        .x((d) => xScale(d.id) ?? 0)
        .y((d) => yScale(d.cumhurPosition))
        .curve(d3.curveMonotoneX);

      g.append('path')
        .datum(trendData.eras)
        .attr('d', hanefiLineGen)
        .attr('fill', 'none')
        .attr('stroke', '#1E3A5F')
        .attr('stroke-width', 1.5)
        .attr('stroke-dasharray', '5 4')
        .attr('opacity', 0.72);

      g.append('path')
        .datum(trendData.eras)
        .attr('d', cumhurLineGen)
        .attr('fill', 'none')
        .attr('stroke', '#78350F')
        .attr('stroke-width', 1.5)
        .attr('stroke-dasharray', '2 4')
        .attr('opacity', 0.72);
    }

    // 4. Primary General Fatwa Trajectory Area + Smooth Monotone Curve
    const areaGen = d3
      .area<FatwaEraPoint>()
      .x((d) => xScale(d.id) ?? 0)
      .y0(yScale(50))
      .y1((d) => yScale(d.generalPosition))
      .curve(d3.curveMonotoneX);

    g.append('path')
      .datum(trendData.eras)
      .attr('d', areaGen)
      .attr('fill', 'rgba(20, 83, 45, 0.065)');

    const primaryLineGen = d3
      .line<FatwaEraPoint>()
      .x((d) => xScale(d.id) ?? 0)
      .y((d) => yScale(d.generalPosition))
      .curve(d3.curveMonotoneX);

    const primaryPath = g
      .append('path')
      .datum(trendData.eras)
      .attr('d', primaryLineGen)
      .attr('fill', 'none')
      .attr('stroke', '#14532D')
      .attr('stroke-width', 2.6);

    const totalLen = primaryPath.node()?.getTotalLength() ?? 0;
    if (totalLen > 0) {
      primaryPath
        .attr('stroke-dasharray', `${totalLen} ${totalLen}`)
        .attr('stroke-dashoffset', totalLen)
        .transition()
        .duration(420)
        .ease(d3.easeCubicOut)
        .attr('stroke-dashoffset', 0)
        .on('end', () => {
          primaryPath.attr('stroke-dasharray', null);
        });
    }

    // 5. Interactive Era Nodes
    const nodesLayer = g.append('g').attr('class', 'era-nodes');
    trendData.eras.forEach((era) => {
      const cx = xScale(era.id) ?? 0;
      const cy = yScale(era.generalPosition);
      const isSelected = era.id === selectedEraId;
      const isHovered = era.id === hoveredEraId;
      const isFocused = isSelected || isHovered;
      const nodeColor = BAND_HEX[era.stanceBand];

      const nodeG = nodesLayer
        .append('g')
        .attr('transform', `translate(${cx}, ${cy})`)
        .attr('role', 'button')
        .attr('tabindex', 0)
        .attr('aria-label', `${era.eraLabel} (${era.hijriSpan}): ${era.stanceLabel}`)
        .style('cursor', 'pointer')
        .on('mouseenter', () => setHoveredEraId(era.id))
        .on('mouseleave', () => setHoveredEraId(null))
        .on('click', () => setSelectedEraId(era.id))
        .on('keydown', (event: KeyboardEvent) => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            setSelectedEraId(era.id);
          }
        });

      // Invisible enlarged hit target for effortless clicking
      nodeG.append('circle').attr('r', 18).attr('fill', 'transparent');

      // Outer subtle ring when focused
      if (isFocused) {
        nodeG
          .append('circle')
          .attr('r', 11.5)
          .attr('fill', 'rgba(20, 83, 45, 0.1)')
          .attr('stroke', nodeColor)
          .attr('stroke-width', 1.2);
      }

      nodeG
        .append('circle')
        .attr('r', isFocused ? 7 : 5.5)
        .attr('fill', isFocused ? nodeColor : '#FFFFFF')
        .attr('stroke', nodeColor)
        .attr('stroke-width', 2.2);

      // Compact stance annotation above/below node
      const labelAbove = cy > 44;
      nodeG
        .append('text')
        .attr('x', 0)
        .attr('y', labelAbove ? -15 : 22)
        .attr('text-anchor', 'middle')
        .attr('fill', isFocused ? nodeColor : '#57534E')
        .attr('font-size', 10.25)
        .attr('font-weight', isFocused ? 700 : 500)
        .text(
          era.stanceBand === 'teysir'
            ? 'Teysîr'
            : era.stanceBand === 'azimet'
              ? 'Azîmet'
              : 'Dengeli',
        );
    });
  }, [viewMode, trendData, selectedEraId, hoveredEraId, activeEraId, showSchoolLines]);

  return (
    <div className="bg-white border border-[#E3DDD1] rounded-md overflow-hidden">
      {/* Header & Controls */}
      <div className="px-5 sm:px-6 py-4 bg-[#FAF8F3] border-b border-[#E3DDD1] space-y-3.5">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#57534E]">
              <span className="font-semibold text-[#14532D]">{trendData.trendLabel}</span>
              <span aria-hidden="true">·</span>
              <span>
                {trendData.startBandLabel} → {trendData.endBandLabel}
              </span>
            </div>
            <p className="mt-1.5 text-sm text-[#292524] leading-relaxed max-w-3xl">
              <GlossaryText text={trendData.trendSummary} enabled={glossaryEnabled} />
            </p>
          </div>

          <button
            type="button"
            onClick={handleSaveTrend}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-[#14532D] hover:bg-[#0F3F22] rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 self-start focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]"
          >
            {saved ? (
              <>
                <Check className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Deftere Eklendi</span>
              </>
            ) : (
              <>
                <BookmarkPlus className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Eğilimi Kaydet</span>
              </>
            )}
          </button>
        </div>

        {/* Toolbar: Era Tabs, School Overlay Toggle, Chart/Ledger Mode */}
        <div className="pt-3 border-t border-[#EAE4D8] flex flex-wrap items-center justify-between gap-3">
          <div
            role="tablist"
            aria-label="Tarihsel dönem seçimi"
            className="inline-flex items-center p-0.5 bg-[#F1EDE4] border border-[#E3DDD1] rounded-md overflow-x-auto max-w-full"
          >
            {trendData.eras.map((era) => {
              const active = selectedEraId === era.id;
              return (
                <button
                  key={era.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setSelectedEraId(era.id);
                    setHoveredEraId(null);
                  }}
                  className={`px-3 py-1 text-xs font-medium rounded transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#14532D] ${
                    active
                      ? 'bg-white text-[#1C1917] shadow-xs font-semibold'
                      : 'text-[#57534E] hover:text-[#1C1917]'
                  }`}
                >
                  {era.shortEraLabel}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {viewMode === 'chart' && (
              <button
                type="button"
                aria-pressed={showSchoolLines}
                onClick={() => setShowSchoolLines((prev) => !prev)}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-md border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  showSchoolLines
                    ? 'bg-[#1E3A5F]/[0.08] text-[#1E3A5F] border-[#1E3A5F]/35'
                    : 'bg-white text-[#57534E] border-[#D6CEBE] hover:text-[#1C1917]'
                }`}
              >
                <GitCompareArrows className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Hanefî &amp; Cumhur Çizgisi</span>
              </button>
            )}

            <div
              role="tablist"
              aria-label="Fetva eğilimi görünüm modu"
              className="inline-flex items-center p-0.5 bg-[#F1EDE4] border border-[#E3DDD1] rounded-md"
            >
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === 'chart'}
                onClick={() => setViewMode('chart')}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  viewMode === 'chart'
                    ? 'bg-white text-[#1C1917] shadow-xs font-semibold'
                    : 'text-[#57534E] hover:text-[#1C1917]'
                }`}
              >
                <TrendingUp className="w-3 h-3" aria-hidden="true" />
                <span>Zaman Çizelgesi</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === 'ledger'}
                onClick={() => setViewMode('ledger')}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  viewMode === 'ledger'
                    ? 'bg-white text-[#1C1917] shadow-xs font-semibold'
                    : 'text-[#57534E] hover:text-[#1C1917]'
                }`}
              >
                <List className="w-3 h-3" aria-hidden="true" />
                <span>Dönem Dökümü</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* D3 Chart Surface or Tabular Ledger */}
      {viewMode === 'chart' ? (
        <div className="px-3 sm:px-5 pt-4 pb-3 border-b border-[#E3DDD1] bg-[#FCFBF8]">
          <div className="overflow-x-auto">
            <svg
              ref={svgRef}
              role="img"
              aria-label={`${mesele.title} için Klasik, Orta Dönem, Osmanlı ve Modern dönem tarihsel fetva eğilimi zaman çizelgesi`}
              className="w-full min-w-[660px] h-auto block select-none"
            />
          </div>

          {/* Unboxed Legend & Prev/Next Era Stepper */}
          <div className="mt-2 pt-3 border-t border-[#EFEAE0] px-2 flex flex-wrap items-center justify-between gap-3 text-xs text-[#57534E]">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block w-4 h-0.5 bg-[#14532D]" aria-hidden="true" />
                <span>Genel Fetva Meyli</span>
              </span>
              {showSchoolLines && (
                <>
                  <span className="inline-flex items-center gap-1.5">
                    <span
                      className="inline-block w-4 border-t-2 border-dashed border-[#1E3A5F]"
                      aria-hidden="true"
                    />
                    <span>Hanefî Çizgisi</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span
                      className="inline-block w-4 border-t-2 border-dotted border-[#78350F]"
                      aria-hidden="true"
                    />
                    <span>Cumhur Çizgisi</span>
                  </span>
                </>
              )}
            </div>

            <div className="inline-flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => handleStep(-1)}
                aria-label="Önceki dönem"
                className="inline-flex items-center gap-1 px-2 py-1 text-[11px] font-medium text-[#57534E] hover:text-[#1C1917] hover:bg-[#F1EDE4] rounded transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <ChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Önceki</span>
              </button>
              <span className="font-mono text-[11px] text-[#78716C] tabular-nums">
                {activeEra.order}/4
              </span>
              <button
                type="button"
                onClick={() => handleStep(1)}
                aria-label="Sonraki dönem"
                className="inline-flex items-center gap-1 px-2 py-1 text-[11px] font-medium text-[#57534E] hover:text-[#1C1917] hover:bg-[#F1EDE4] rounded transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>Sonraki</span>
                <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="px-5 sm:px-6 py-4 border-b border-[#E3DDD1] divide-y divide-[#EFEAE0]">
          {trendData.eras.map((era) => {
            const isSelected = era.id === selectedEraId;
            return (
              <div
                key={era.id}
                className={`py-3.5 first:pt-1 last:pb-1 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 ${
                  isSelected ? 'bg-[#FAF8F3] -mx-3 px-3 rounded-md' : ''
                }`}
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-baseline gap-x-2 text-xs text-[#57534E]">
                    <span className="font-mono font-semibold text-[#14532D]">0{era.order}.</span>
                    <button
                      type="button"
                      onClick={() => setSelectedEraId(era.id)}
                      className="font-serif text-lg font-semibold text-[#1C1917] hover:text-[#14532D] cursor-pointer text-left"
                    >
                      {era.eraLabel}
                    </button>
                    <span className="font-mono text-[11px] text-[#78716C]">
                      {era.hijriSpan} · {era.miladiSpan}
                    </span>
                  </div>
                  <p className="mt-1 text-xs sm:text-sm text-[#44403C] leading-relaxed">
                    <GlossaryText text={era.prevailingFatwa} enabled={glossaryEnabled} />
                  </p>
                </div>
                <span
                  className={`text-xs font-semibold whitespace-nowrap shrink-0 ${
                    BAND_TEXT_CLASS[era.stanceBand]
                  }`}
                >
                  {era.stanceLabel}
                </span>
              </div>
            );
          })}
        </div>
      )}

      {/* Selected Era Deep Detail Inspector */}
      <div className="px-5 sm:px-6 py-5 bg-white">
        <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-[#EFEAE0]">
          <div>
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#57534E]">
              <span className="font-mono font-semibold text-[#14532D] tabular-nums">
                Dönem 0{activeEra.order}
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-mono text-[11px] tabular-nums">
                {activeEra.hijriSpan} ({activeEra.miladiSpan})
              </span>
            </div>
            <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#1C1917] mt-0.5">
              {activeEra.eraLabel}
            </h3>
          </div>

          <span className={`text-xs font-semibold ${BAND_TEXT_CLASS[activeEra.stanceBand]}`}>
            {activeEra.stanceLabel}
          </span>
        </div>

        <dl className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-5 text-sm">
          <div>
            <dt className="text-xs font-semibold text-[#57534E] mb-1">
              Dönemin Hâkim Fetva Eğilimi
            </dt>
            <dd className="text-[#292524] leading-relaxed">
              <GlossaryText text={activeEra.prevailingFatwa} enabled={glossaryEnabled} />
            </dd>
          </div>

          <div>
            <dt className="text-xs font-semibold text-[#57534E] mb-1">
              Eğilimi Belirleyen Usûlî ve Tarihî Etken
            </dt>
            <dd className="text-[#44403C] leading-relaxed">
              <GlossaryText text={activeEra.turningFactor} enabled={glossaryEnabled} />
            </dd>
          </div>
        </dl>

        <div className="mt-4 pt-3.5 border-t border-[#EFEAE0] flex flex-wrap items-center justify-between gap-3 text-xs text-[#57534E]">
          <span>
            <span className="font-semibold text-[#1C1917]">Öne Çıkan Otoriteler: </span>
            {activeEra.dominantAuthorities}
          </span>
          <span className="font-serif italic text-[#78716C]">Kaynak: {activeEra.keySource}</span>
        </div>
      </div>
    </div>
  );
}
