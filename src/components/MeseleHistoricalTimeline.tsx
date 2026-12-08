import { useEffect, useMemo, useRef, useState } from 'react';
import * as d3 from 'd3';
import {
  ArrowUpRight,
  BookmarkPlus,
  Check,
  ChevronLeft,
  ChevronRight,
  List,
  SlidersHorizontal,
} from 'lucide-react';
import { getHijriYearSpan } from '../data/hijriCalendarEngine';
import {
  ERA_META_MAP,
  TIMELINE_ERAS,
  getTimelineForMesele,
  type TimelineEraId,
  type TimelineMilestone,
} from '../data/meseleTimelineData';
import type { FiqhMesele } from '../types/fiqh';
import { GlossaryText } from './GlossaryText';

interface MeseleHistoricalTimelineProps {
  mesele: FiqhMesele;
  glossaryEnabled: boolean;
  onOpenKaide?: (kaideId: string) => void;
  onSaveTimelineNote?: (mesele: FiqhMesele, noteText: string) => void;
}

type ScaleMode = 'equidistant' | 'hijri-scale';
type DisplayMode = 'canvas' | 'ledger';

export function MeseleHistoricalTimeline({
  mesele,
  glossaryEnabled,
  onOpenKaide,
  onSaveTimelineNote,
}: MeseleHistoricalTimelineProps) {
  const allMilestones = useMemo(() => getTimelineForMesele(mesele), [mesele]);
  const [selectedEra, setSelectedEra] = useState<'all' | TimelineEraId>('all');
  const [scaleMode, setScaleMode] = useState<ScaleMode>('equidistant');
  const [displayMode, setDisplayMode] = useState<DisplayMode>('canvas');
  const [activeId, setActiveId] = useState<string>(() => allMilestones[0]?.id ?? '');
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [savedNotice, setSavedNotice] = useState(false);

  const svgRef = useRef<SVGSVGElement | null>(null);

  const visibleMilestones = useMemo(() => {
    if (selectedEra === 'all') return allMilestones;
    return allMilestones.filter((m) => m.era === selectedEra);
  }, [allMilestones, selectedEra]);

  // Reset state when mesele changes
  useEffect(() => {
    setSelectedEra('all');
    setActiveId(allMilestones[0]?.id ?? '');
    setHoveredId(null);
    setSavedNotice(false);
  }, [mesele.id, allMilestones]);

  // Keep activeId within currently filtered milestones
  useEffect(() => {
    if (
      visibleMilestones.length > 0 &&
      !visibleMilestones.some((m) => m.id === activeId)
    ) {
      setActiveId(visibleMilestones[0].id);
    }
  }, [visibleMilestones, activeId]);

  const inspectedId = hoveredId ?? activeId;
  const activeMilestone: TimelineMilestone | undefined =
    visibleMilestones.find((m) => m.id === inspectedId) ?? visibleMilestones[0];

  const activeIndex = visibleMilestones.findIndex((m) => m.id === activeId);

  const activeHijriSpan = useMemo(() => {
    if (!activeMilestone) return null;
    return getHijriYearSpan(Math.max(1, Math.round(activeMilestone.yearHijri)));
  }, [activeMilestone]);

  const chronologyBounds = useMemo(() => {
    if (allMilestones.length === 0) {
      return { firstHijri: 1, lastHijri: 1448, centurySpan: 15 };
    }
    const firstHijri = allMilestones[0].yearHijri;
    const lastHijri = allMilestones[allMilestones.length - 1].yearHijri;
    const firstC = Math.max(1, Math.ceil(firstHijri / 100));
    const lastC = Math.max(1, Math.ceil(lastHijri / 100));
    return {
      firstHijri,
      lastHijri,
      centurySpan: Math.max(1, lastC - firstC + 1),
    };
  }, [allMilestones]);

  const handleStep = (dir: -1 | 1) => {
    if (visibleMilestones.length === 0) return;
    const current = activeIndex >= 0 ? activeIndex : 0;
    const next = (current + dir + visibleMilestones.length) % visibleMilestones.length;
    setActiveId(visibleMilestones[next].id);
    setHoveredId(null);
  };

  const handleSaveToDefterim = () => {
    if (!onSaveTimelineNote || allMilestones.length === 0) return;
    const lines = allMilestones.map(
      (m, idx) =>
        `${idx + 1}. [${m.hijriLabel} / ${m.dateLabel} · ${m.hijriCentury}] ${m.title} (${m.actor}): ${m.legalShift}`,
    );
    const noteBody = `Hicrî Tarihsel Bağlam Kronolojisi (H. ${chronologyBounds.firstHijri}–${chronologyBounds.lastHijri}):\n${lines.join('\n')}`;
    onSaveTimelineNote(mesele, noteBody);
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2400);
  };

  // D3.js Interactive Hijri Chronological Timeline SVG
  useEffect(() => {
    if (displayMode !== 'canvas') return;
    const svgEl = svgRef.current;
    if (!svgEl || visibleMilestones.length === 0) return;

    const width = 880;
    const height = 256;
    const marginLeft = 62;
    const marginRight = 62;
    const spineY = 130;

    const svg = d3.select(svgEl);
    svg.attr('viewBox', `0 0 ${width} ${height}`);

    let root = svg.select<SVGGElement>('g.timeline-root');
    if (root.empty()) {
      root = svg.append('g').attr('class', 'timeline-root');
      root.append('g').attr('class', 'era-bands');
      root.append('g').attr('class', 'axis-layer');
      root.append('g').attr('class', 'spine-layer');
      root.append('g').attr('class', 'stems-layer');
      root.append('g').attr('class', 'nodes-layer');
      root.append('g').attr('class', 'labels-layer');
    }

    const minHijri = 1;
    const maxHijri = 1460;

    const hijriScale = d3
      .scaleLinear()
      .domain([minHijri, maxHijri])
      .range([marginLeft, width - marginRight]);

    const indexScale = d3
      .scaleLinear()
      .domain([0, Math.max(1, visibleMilestones.length - 1)])
      .range([marginLeft + 18, width - marginRight - 18]);

    const getX = (m: TimelineMilestone, i: number) => {
      if (visibleMilestones.length === 1) return width / 2;
      if (scaleMode === 'hijri-scale') {
        return hijriScale(Math.max(minHijri, Math.min(maxHijri, m.yearHijri)));
      }
      return indexScale(i);
    };

    const positioned = visibleMilestones.map((m, i) => ({
      ...m,
      index: i,
      x: getX(m, i),
      above: i % 2 === 0,
      color: ERA_META_MAP[m.era].color,
    }));

    // 1. Hijri Era Background Bands (shown in proportional Hijri year scale)
    const bandsG = root.select<SVGGElement>('g.era-bands');
    const bandData = scaleMode === 'hijri-scale' ? TIMELINE_ERAS : [];

    const bands = bandsG
      .selectAll<SVGGElement, (typeof TIMELINE_ERAS)[number]>('g.era-band')
      .data(bandData, (d) => d.id)
      .join('g')
      .attr('class', 'era-band');

    bands.each(function (d) {
      const g = d3.select(this);
      g.selectAll('*').remove();
      const x1 = hijriScale(Math.max(minHijri, d.startHijri));
      const x2 = hijriScale(Math.min(maxHijri, d.endHijri));
      const bandW = Math.max(0, x2 - x1);

      g.append('rect')
        .attr('x', x1)
        .attr('y', 16)
        .attr('width', bandW)
        .attr('height', height - 46)
        .attr('fill', d.bandFill)
        .attr('stroke', '#EFEAE0')
        .attr('stroke-width', 0.75);

      if (bandW > 68) {
        g.append('text')
          .attr('x', x1 + bandW / 2)
          .attr('y', 30)
          .attr('text-anchor', 'middle')
          .attr('font-size', '9.5px')
          .attr('font-weight', '600')
          .attr('fill', d.color)
          .attr('opacity', 0.8)
          .text(d.shortLabel);
      }
    });

    // 2. Bottom Hijri Axis (in proportional Hijri year scale) or subtle Hijri span rail
    const axisG = root.select<SVGGElement>('g.axis-layer');
    axisG.selectAll('*').remove();

    if (scaleMode === 'hijri-scale') {
      const hijriTicks = [1, 200, 400, 600, 800, 1000, 1200, 1448];
      const axis = d3
        .axisBottom(hijriScale)
        .tickValues(hijriTicks)
        .tickSize(5)
        .tickFormat((d) => `H. ${d}`);

      axisG
        .attr('transform', `translate(0, ${height - 28})`)
        .call(axis)
        .call((g) => g.select('.domain').attr('stroke', '#D6CEBE'))
        .call((g) => g.selectAll('.tick line').attr('stroke', '#CFC7B6'))
        .call((g) =>
          g
            .selectAll('.tick text')
            .attr('font-family', 'ui-monospace, SFMono-Regular, Menlo, monospace')
            .attr('font-size', '9.5px')
            .attr('fill', '#57534E'),
        );
    } else {
      axisG.attr('transform', 'translate(0, 0)');
    }

    // 3. Horizontal Spine + Active Progression Track
    const spineG = root.select<SVGGElement>('g.spine-layer');
    const firstX = positioned[0].x;
    const lastX = positioned[positioned.length - 1].x;
    const inspectedNode =
      positioned.find((p) => p.id === inspectedId) ?? positioned[0];

    spineG
      .selectAll<SVGLineElement, number>('line.base-spine')
      .data([1])
      .join('line')
      .attr('class', 'base-spine')
      .attr('x1', marginLeft)
      .attr('x2', width - marginRight)
      .attr('y1', spineY)
      .attr('y2', spineY)
      .attr('stroke', '#D6CEBE')
      .attr('stroke-width', 2)
      .attr('stroke-linecap', 'round');

    spineG
      .selectAll<SVGLineElement, number>('line.progress-spine')
      .data([1])
      .join('line')
      .attr('class', 'progress-spine')
      .transition()
      .duration(320)
      .ease(d3.easeCubicOut)
      .attr('x1', firstX)
      .attr('x2', inspectedNode.x)
      .attr('y1', spineY)
      .attr('y2', spineY)
      .attr('stroke', inspectedNode.color)
      .attr('stroke-width', 2.8)
      .attr('stroke-linecap', 'round');

    spineG
      .selectAll<SVGCircleElement, number>('circle.spine-cap')
      .data([firstX, lastX])
      .join('circle')
      .attr('class', 'spine-cap')
      .attr('cx', (d) => d)
      .attr('cy', spineY)
      .attr('r', 2.5)
      .attr('fill', '#A8A29E');

    // 4. Vertical Connector Stems
    const stemsG = root.select<SVGGElement>('g.stems-layer');
    const stemOffset = 46;

    stemsG
      .selectAll<SVGLineElement, (typeof positioned)[number]>('line.milestone-stem')
      .data(positioned, (d) => d.id)
      .join('line')
      .attr('class', 'milestone-stem')
      .transition()
      .duration(320)
      .ease(d3.easeCubicOut)
      .attr('x1', (d) => d.x)
      .attr('x2', (d) => d.x)
      .attr('y1', spineY)
      .attr('y2', (d) => (d.above ? spineY - stemOffset : spineY + stemOffset))
      .attr('stroke', (d) => (d.id === inspectedId ? d.color : '#D6CEBE'))
      .attr('stroke-width', (d) => (d.id === inspectedId ? 1.8 : 1.1))
      .attr('stroke-dasharray', (d) => (d.id === inspectedId ? null : '2 2'));

    // 5. Milestone Interactive Nodes
    const nodesG = root.select<SVGGElement>('g.nodes-layer');
    const nodeGroups = nodesG
      .selectAll<SVGGElement, (typeof positioned)[number]>('g.milestone-node')
      .data(positioned, (d) => d.id)
      .join(
        (enter) => {
          const g = enter
            .append('g')
            .attr('class', 'milestone-node')
            .style('cursor', 'pointer')
            .attr('transform', (d) => `translate(${d.x}, ${spineY})`);

          g.append('circle').attr('class', 'node-halo');
          g.append('circle').attr('class', 'node-dot');
          g.append('circle').attr('class', 'node-hit').attr('r', 18).attr('fill', 'transparent');
          return g;
        },
        (update) => update,
        (exit) => exit.remove(),
      );

    nodeGroups
      .on('mouseenter', (_event, d) => setHoveredId(d.id))
      .on('mouseleave', () => setHoveredId(null))
      .on('click', (_event, d) => {
        setActiveId(d.id);
        setHoveredId(null);
      })
      .transition()
      .duration(320)
      .ease(d3.easeCubicOut)
      .attr('transform', (d) => `translate(${d.x}, ${spineY})`);

    nodeGroups
      .select<SVGCircleElement>('circle.node-halo')
      .transition()
      .duration(240)
      .attr('r', (d) => (d.id === inspectedId ? 13 : 0))
      .attr('fill', (d) => d.color)
      .attr('fill-opacity', (d) => (d.id === inspectedId ? 0.14 : 0))
      .attr('stroke', (d) => d.color)
      .attr('stroke-opacity', (d) => (d.id === inspectedId ? 0.45 : 0))
      .attr('stroke-width', 1.2);

    nodeGroups
      .select<SVGCircleElement>('circle.node-dot')
      .transition()
      .duration(240)
      .attr('r', (d) => (d.id === inspectedId ? 7.4 : 5.5))
      .attr('fill', (d) => (d.id === inspectedId ? d.color : '#FFFFFF'))
      .attr('stroke', (d) => d.color)
      .attr('stroke-width', (d) => (d.id === inspectedId ? 2.4 : 2));

    // 6. Staggered Hijri-First Date & Title Labels above / below stems
    const labelsG = root.select<SVGGElement>('g.labels-layer');
    const labelGroups = labelsG
      .selectAll<SVGGElement, (typeof positioned)[number]>('g.milestone-label')
      .data(positioned, (d) => d.id)
      .join('g')
      .attr('class', 'milestone-label')
      .style('cursor', 'pointer')
      .on('mouseenter', (_event, d) => setHoveredId(d.id))
      .on('mouseleave', () => setHoveredId(null))
      .on('click', (_event, d) => {
        setActiveId(d.id);
        setHoveredId(null);
      });

    labelGroups
      .transition()
      .duration(320)
      .ease(d3.easeCubicOut)
      .attr('transform', (d) => {
        const y = d.above ? spineY - stemOffset - 10 : spineY + stemOffset + 16;
        return `translate(${d.x}, ${y})`;
      });

    labelGroups.each(function (d) {
      const g = d3.select(this);
      g.selectAll('*').remove();
      const isSelected = d.id === inspectedId;

      const anchor =
        d.x < 115 ? 'start' : d.x > width - 115 ? 'end' : 'middle';
      const dx = anchor === 'start' ? -10 : anchor === 'end' ? 10 : 0;

      const dateY = d.above ? -14 : 0;
      const titleY = d.above ? 1 : 15;

      // Primary line: Hijri date emphasized + subtle Miladi correspondence
      g.append('text')
        .attr('x', dx)
        .attr('y', dateY)
        .attr('text-anchor', anchor)
        .attr('font-family', 'ui-monospace, SFMono-Regular, Menlo, monospace')
        .attr('font-size', '10.2px')
        .attr('font-weight', isSelected ? '700' : '600')
        .attr('fill', isSelected ? d.color : '#1C1917')
        .text(`${d.hijriLabel} (${d.dateLabel})`);

      const caption =
        d.shortLabel.length > 26 ? `${d.shortLabel.slice(0, 25)}…` : d.shortLabel;

      g.append('text')
        .attr('x', dx)
        .attr('y', titleY)
        .attr('text-anchor', anchor)
        .attr('font-size', '11px')
        .attr('font-weight', isSelected ? '700' : '500')
        .attr('fill', isSelected ? '#1C1917' : '#57534E')
        .text(caption);
    });
  }, [visibleMilestones, scaleMode, inspectedId, displayMode]);

  const activeEraMeta = activeMilestone ? ERA_META_MAP[activeMilestone.era] : null;
  const availableEras = useMemo(() => {
    const present = new Set(allMilestones.map((m) => m.era));
    return TIMELINE_ERAS.filter((e) => present.has(e.id));
  }, [allMilestones]);

  return (
    <div
      className="bg-white border border-[#E3DDD1] rounded-md overflow-hidden"
      onKeyDown={(e) => {
        if (displayMode !== 'canvas') return;
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          handleStep(1);
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          handleStep(-1);
        }
      }}
    >
      {/* Top Archival Hijri Summary & View Mode Strip */}
      <div className="px-5 py-3 bg-[#F9F7F2] border-b border-[#E3DDD1] flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#57534E]">
          <span className="font-semibold text-[#14532D] font-mono tabular-nums">
            H. {chronologyBounds.firstHijri} – H. {chronologyBounds.lastHijri}
          </span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">{chronologyBounds.centurySpan} Hicrî Asırlık Seyir</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">{allMilestones.length} Tarihsel Aşama</span>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {onSaveTimelineNote && (
            <button
              type="button"
              onClick={handleSaveToDefterim}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                savedNotice
                  ? 'bg-[#14532D] text-white border-[#14532D]'
                  : 'bg-white text-[#1C1917] border-[#D6CEBE] hover:border-[#14532D] hover:text-[#14532D]'
              }`}
            >
              {savedNotice ? (
                <>
                  <Check className="w-3 h-3" aria-hidden="true" />
                  <span>Deftere Eklendi</span>
                </>
              ) : (
                <>
                  <BookmarkPlus className="w-3 h-3" aria-hidden="true" />
                  <span>Kronolojiyi Deftere Ekle</span>
                </>
              )}
            </button>
          )}

          <div
            role="tablist"
            aria-label="Kronoloji görünüm biçimi"
            className="inline-flex items-center p-0.5 bg-[#F1EDE4] border border-[#E3DDD1] rounded-md shrink-0"
          >
            <button
              type="button"
              role="tab"
              aria-selected={displayMode === 'canvas'}
              onClick={() => setDisplayMode('canvas')}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                displayMode === 'canvas'
                  ? 'bg-white text-[#1C1917] font-semibold shadow-xs'
                  : 'text-[#57534E] hover:text-[#1C1917]'
              }`}
            >
              <SlidersHorizontal className="w-3 h-3" aria-hidden="true" />
              <span>Hicrî Çizelge</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={displayMode === 'ledger'}
              onClick={() => setDisplayMode('ledger')}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                displayMode === 'ledger'
                  ? 'bg-white text-[#1C1917] font-semibold shadow-xs'
                  : 'text-[#57534E] hover:text-[#1C1917]'
              }`}
            >
              <List className="w-3 h-3" aria-hidden="true" />
              <span>Kronolojik Döküm</span>
            </button>
          </div>
        </div>
      </div>

      {/* Control Strip: Hijri Era Filter + Scale Mode Toggle */}
      <div className="px-5 py-3 bg-[#FAF8F3] border-b border-[#E3DDD1] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div
          role="tablist"
          aria-label="Hicrî dönem filtresi"
          className="flex items-center gap-1 overflow-x-auto pb-0.5"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedEra === 'all'}
            onClick={() => setSelectedEra('all')}
            className={`px-2.5 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              selectedEra === 'all'
                ? 'bg-[#1C1917] text-white'
                : 'text-[#57534E] hover:text-[#1C1917] hover:bg-[#EFEAE0]'
            }`}
          >
            Tüm Dönemler ({allMilestones.length})
          </button>
          {availableEras.map((era) => {
            const active = selectedEra === era.id;
            return (
              <button
                key={era.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedEra(era.id)}
                className={`px-2.5 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#14532D] text-white'
                    : 'text-[#57534E] hover:text-[#1C1917] hover:bg-[#EFEAE0]'
                }`}
              >
                {era.shortLabel}
              </button>
            );
          })}
        </div>

        {displayMode === 'canvas' && (
          <div
            role="group"
            aria-label="Hicrî zaman çizelgesi ölçek türü"
            className="inline-flex items-center p-0.5 bg-[#F1EDE4] border border-[#E3DDD1] rounded-md self-start sm:self-auto shrink-0"
          >
            <button
              type="button"
              aria-pressed={scaleMode === 'equidistant'}
              onClick={() => setScaleMode('equidistant')}
              className={`px-2.5 py-1 text-[11px] font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                scaleMode === 'equidistant'
                  ? 'bg-white text-[#1C1917] font-semibold shadow-xs'
                  : 'text-[#57534E] hover:text-[#1C1917]'
              }`}
            >
              Hicrî Sıra
            </button>
            <button
              type="button"
              aria-pressed={scaleMode === 'hijri-scale'}
              onClick={() => setScaleMode('hijri-scale')}
              className={`px-2.5 py-1 text-[11px] font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                scaleMode === 'hijri-scale'
                  ? 'bg-white text-[#14532D] font-semibold shadow-xs'
                  : 'text-[#57534E] hover:text-[#1C1917]'
              }`}
            >
              Hicrî Yıl Ölçeği (H. 1–1448)
            </button>
          </div>
        )}
      </div>

      {displayMode === 'canvas' ? (
        <>
          {/* Interactive D3.js Hijri Timeline Canvas */}
          <div className="px-3 sm:px-5 pt-4 pb-2 overflow-x-auto">
            <div className="min-w-[680px]">
              <svg
                ref={svgRef}
                role="img"
                aria-label={`${mesele.title} meselesinin Hicrî takvim üzerinden tarihsel bağlam kronolojisi`}
                className="w-full h-auto block select-none"
              />
            </div>
          </div>

          {/* Selected Milestone Detailed Historical Context Reading Strip */}
          {activeMilestone && activeEraMeta && (
            <div className="px-5 sm:px-6 py-5 bg-[#FAF8F3] border-t border-[#E3DDD1] space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#57534E]">
                  <span
                    className="font-mono font-semibold tabular-nums"
                    style={{ color: activeEraMeta.color }}
                  >
                    {activeMilestone.hijriLabel}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-medium text-[#1C1917]">
                    {activeMilestone.hijriCentury}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums text-[#78716C]">
                    {activeMilestone.dateLabel}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-semibold text-[#1C1917]">{activeEraMeta.label}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeMilestone.actor}</span>
                </div>

                {visibleMilestones.length > 1 && (
                  <div className="flex items-center gap-1.5 shrink-0">
                    <span className="font-mono text-[11px] text-[#78716C] tabular-nums mr-1">
                      {Math.max(
                        1,
                        visibleMilestones.findIndex((m) => m.id === activeMilestone.id) + 1,
                      )}
                      /{visibleMilestones.length}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleStep(-1)}
                      aria-label="Önceki Hicrî aşama"
                      className="inline-flex items-center justify-center w-8 h-8 rounded-md bg-white border border-[#D6CEBE] text-[#44403C] hover:border-[#14532D] hover:text-[#14532D] transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleStep(1)}
                      aria-label="Sonraki Hicrî aşama"
                      className="inline-flex items-center justify-center w-8 h-8 rounded-md bg-white border border-[#D6CEBE] text-[#44403C] hover:border-[#14532D] hover:text-[#14532D] transition-colors cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                )}
              </div>

              <div>
                <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#1C1917] leading-snug">
                  {activeMilestone.title}
                </h3>
                <p className="mt-2 text-sm text-[#292524] leading-[1.75]">
                  <GlossaryText text={activeMilestone.summary} enabled={glossaryEnabled} />
                </p>
              </div>

              {/* Three-column hairline-divided scholarly breakdown */}
              <div className="pt-3.5 border-t border-[#E3DDD1] grid grid-cols-1 md:grid-cols-12 gap-4 text-xs">
                <div className="md:col-span-4">
                  <span className="block font-semibold text-[#78350F] mb-1">
                    Tarihî ve Toplumsal Bağlam
                  </span>
                  <p className="text-[#44403C] leading-relaxed">
                    <GlossaryText
                      text={activeMilestone.historicalContext}
                      enabled={glossaryEnabled}
                    />
                  </p>
                </div>

                <div className="md:col-span-4 md:border-l md:border-[#E3DDD1] md:pl-4">
                  <span className="block font-semibold text-[#1E3A5F] mb-1">
                    Fıkhî Dönüm Noktası
                  </span>
                  <p className="text-[#44403C] leading-relaxed">
                    <GlossaryText
                      text={activeMilestone.legalShift}
                      enabled={glossaryEnabled}
                    />
                  </p>
                </div>

                <div className="md:col-span-4 md:border-l md:border-[#E3DDD1] md:pl-4 space-y-2">
                  <div>
                    <span className="block font-semibold text-[#57534E] mb-1">
                      Dönem Kaynağı
                    </span>
                    <p className="font-serif italic text-[#57534E] leading-relaxed">
                      {activeMilestone.sourceRef}
                    </p>
                  </div>

                  {activeHijriSpan && (
                    <p className="font-mono text-[11px] text-[#78716C] tabular-nums pt-1.5 border-t border-[#EFEAE0]">
                      H. {activeHijriSpan.hijriYear} yılı ({activeHijriSpan.totalDays} gün) ·{' '}
                      {activeHijriSpan.startSolar.formattedSolar} –{' '}
                      {activeHijriSpan.endSolar.formattedSolar}
                    </p>
                  )}

                  {activeMilestone.relatedKaideId && onOpenKaide && (
                    <button
                      type="button"
                      onClick={() => onOpenKaide(activeMilestone.relatedKaideId!)}
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#14532D] hover:text-[#0F3F22] underline underline-offset-4 decoration-[#14532D]/35 hover:decoration-[#14532D] cursor-pointer whitespace-nowrap"
                    >
                      <span>İlgili Mecelle Kaidesini İncele</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}
        </>
      ) : (
        /* Vertical Archival Hijri Chronological Ledger View */
        <ol className="divide-y divide-[#E3DDD1]">
          {visibleMilestones.map((m) => {
            const eraMeta = ERA_META_MAP[m.era];
            const isSelected = m.id === activeId;
            return (
              <li
                key={m.id}
                className={`px-5 sm:px-6 py-5 transition-colors ${
                  isSelected ? 'bg-[#FAF8F3]' : 'bg-white hover:bg-[#FAF8F3]/60'
                }`}
              >
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-start">
                  {/* Left Fixed Hijri Date & Century Column */}
                  <div className="sm:col-span-3 space-y-0.5">
                    <span
                      className="block font-mono text-sm font-semibold tabular-nums"
                      style={{ color: eraMeta.color }}
                    >
                      {m.hijriLabel}
                    </span>
                    <span className="block text-xs font-medium text-[#1C1917]">
                      {m.hijriCentury}
                    </span>
                    <span className="block font-mono text-[11px] text-[#78716C] tabular-nums">
                      {m.dateLabel} · {eraMeta.shortLabel}
                    </span>
                  </div>

                  {/* Right Historical Context & Doctrinal Content */}
                  <div className="sm:col-span-9 space-y-2.5">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-serif text-lg sm:text-xl font-semibold text-[#1C1917] leading-snug">
                        {m.title}
                      </h3>
                      <button
                        type="button"
                        onClick={() => {
                          setActiveId(m.id);
                          setDisplayMode('canvas');
                        }}
                        className="text-[11px] font-medium text-[#14532D] hover:text-[#0F3F22] underline underline-offset-4 decoration-[#14532D]/35 hover:decoration-[#14532D] whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Çizelgede Odaklan
                      </button>
                    </div>

                    <p className="text-xs text-[#57534E] font-medium">{m.actor}</p>

                    <p className="text-sm text-[#292524] leading-[1.72]">
                      <GlossaryText text={m.summary} enabled={glossaryEnabled} />
                    </p>

                    <div className="pt-2.5 border-t border-[#EFEAE0] grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                      <div>
                        <span className="font-semibold text-[#78350F]">Tarihî Bağlam: </span>
                        <span className="text-[#44403C]">
                          <GlossaryText
                            text={m.historicalContext}
                            enabled={glossaryEnabled}
                          />
                        </span>
                      </div>
                      <div>
                        <span className="font-semibold text-[#1E3A5F]">Fıkhî Dönüm Noktası: </span>
                        <span className="text-[#44403C]">
                          <GlossaryText text={m.legalShift} enabled={glossaryEnabled} />
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs text-[#78716C]">
                      <span className="font-serif italic">{m.sourceRef}</span>
                      {m.relatedKaideId && onOpenKaide && (
                        <button
                          type="button"
                          onClick={() => onOpenKaide(m.relatedKaideId!)}
                          className="inline-flex items-center gap-1 text-xs font-medium text-[#14532D] hover:text-[#0F3F22] underline underline-offset-4 decoration-[#14532D]/35 hover:decoration-[#14532D] cursor-pointer whitespace-nowrap"
                        >
                          <span>Mecelle Kaidesi</span>
                          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      )}
    </div>
  );
}
