import { useEffect, useMemo, useRef, useState } from 'react';
import * as d3 from 'd3';
import {
  ArrowUpRight,
  BookmarkPlus,
  Check,
  List,
  GitBranch,
} from 'lucide-react';
import {
  buildDelilHiyerarsisi,
  type EvidenceTierId,
  type EvidenceTierNode,
  type FlowPerspective,
  type TierActivation,
} from '../data/delilHiyerarsisiEngine';
import { MADHHAB_META } from '../data/meseleler';
import type { FiqhMesele } from '../types/fiqh';
import { GlossaryText } from './GlossaryText';

interface DelilHiyerarsisiFlowchartProps {
  mesele: FiqhMesele;
  glossaryEnabled: boolean;
  onOpenUsulSource: (sourceId: string) => void;
  onSaveFlowNote: (mesele: FiqhMesele, noteText: string) => void;
}

type SelectedNodeId = EvidenceTierId | 'hukum';
type DisplayMode = 'flowchart' | 'outline';

const PERSPECTIVE_TABS: { id: FlowPerspective; label: string }[] = [
  { id: 'all', label: 'Dört Mezhep' },
  { id: 'hanefi', label: 'Hanefî' },
  { id: 'safii', label: 'Şâfiî' },
  { id: 'maliki', label: 'Mâlikî' },
  { id: 'hanbeli', label: 'Hanbelî' },
];

const ACTIVATION_COLORS: Record<
  TierActivation,
  { stroke: string; fill: string; text: string; linkStroke: string; badge: string }
> = {
  direct: {
    stroke: '#14532D',
    fill: '#FFFFFF',
    text: '#14532D',
    linkStroke: '#14532D',
    badge: 'Doğrudan',
  },
  supporting: {
    stroke: '#1E3A5F',
    fill: '#FAF8F3',
    text: '#1E3A5F',
    linkStroke: '#1E3A5F',
    badge: 'Destekleyici',
  },
  silent: {
    stroke: '#D6CEBE',
    fill: '#F5F2EB',
    text: '#78716C',
    linkStroke: '#D6CEBE',
    badge: 'Zikredilmedi',
  },
};

function wrapSvgText(text: string, maxCharsPerLine: number, maxLines: number): string[] {
  const words = text.trim().split(/\s+/);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (candidate.length <= maxCharsPerLine) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      current = word;
      if (lines.length === maxLines - 1) break;
    }
  }

  if (current && lines.length < maxLines) {
    lines.push(current);
  }

  // Append ellipsis if truncated
  const consumedWords = lines.join(' ').split(/\s+/).length;
  if (consumedWords < words.length && lines.length > 0) {
    const lastIdx = lines.length - 1;
    lines[lastIdx] = `${lines[lastIdx].replace(/[.,;:!?…]+$/, '').slice(0, maxCharsPerLine - 1)}…`;
  }

  return lines;
}

export function DelilHiyerarsisiFlowchart({
  mesele,
  glossaryEnabled,
  onOpenUsulSource,
  onSaveFlowNote,
}: DelilHiyerarsisiFlowchartProps) {
  const [perspective, setPerspective] = useState<FlowPerspective>('all');
  const [displayMode, setDisplayMode] = useState<DisplayMode>('flowchart');
  const [selectedNodeId, setSelectedNodeId] = useState<SelectedNodeId>('kitap');
  const [hoveredNodeId, setHoveredNodeId] = useState<SelectedNodeId | null>(null);
  const [saved, setSaved] = useState(false);

  const svgRef = useRef<SVGSVGElement | null>(null);

  const flowData = useMemo(
    () => buildDelilHiyerarsisi(mesele, perspective),
    [mesele, perspective],
  );

  // Sync default selected tier to the highest active tier when mesele or perspective changes
  useEffect(() => {
    setSelectedNodeId(flowData.dominantTierId);
    setHoveredNodeId(null);
  }, [mesele.id, flowData.dominantTierId]);

  const activeInspectId = hoveredNodeId ?? selectedNodeId;
  const activeTier: EvidenceTierNode | null =
    activeInspectId === 'hukum'
      ? null
      : (flowData.tiers.find((t) => t.id === activeInspectId) ?? flowData.tiers[0]);

  const handleSaveToDefterim = () => {
    const lines: string[] = [
      `${mesele.code} — ${mesele.title} (Delil Hiyerarşisi · ${flowData.perspectiveLabel})`,
      flowData.flowNarrative,
      '',
    ];
    for (const tier of flowData.tiers) {
      lines.push(
        `${tier.rank}. ${tier.title} [${tier.activationLabel}]: ${tier.bridgeTitle} — ${tier.methodologicalRole}`,
      );
    }
    lines.push(
      '',
      `Netice (${flowData.outcome.title}): ${flowData.outcome.rulingSummary}`,
      `Kaynak: ${flowData.outcome.classicalSource}`,
    );
    onSaveFlowNote(mesele, lines.join('\n'));
    setSaved(true);
    setTimeout(() => setSaved(false), 2400);
  };

  // D3.js Dynamic Evidence Hierarchy Flowchart Renderer
  useEffect(() => {
    if (displayMode !== 'flowchart') return;
    const svgEl = svgRef.current;
    if (!svgEl) return;

    const width = 920;
    const height = 408;

    const col1X = 42;
    const col1W = 204;
    const col2X = 304;
    const col2W = 296;
    const col3X = 668;
    const col3W = 226;
    const rowH = 66;
    const rowYs = [88, 176, 264, 352];
    const outcomeTopY = 114;
    const outcomeH = 212;

    const svg = d3.select(svgEl);
    svg.attr('viewBox', `0 0 ${width} ${height}`);
    svg.selectAll('*').remove();

    // SVG Arrowhead Markers for D3 flow paths
    const defs = svg.append('defs');
    const markerSpecs: { id: string; color: string }[] = [
      { id: 'arrow-direct', color: '#14532D' },
      { id: 'arrow-supporting', color: '#1E3A5F' },
      { id: 'arrow-silent', color: '#CFC7B7' },
      { id: 'arrow-spine', color: '#A8A29E' },
    ];
    for (const spec of markerSpecs) {
      defs
        .append('marker')
        .attr('id', spec.id)
        .attr('viewBox', '0 -4 8 8')
        .attr('refX', 7)
        .attr('refY', 0)
        .attr('markerWidth', 6)
        .attr('markerHeight', 6)
        .attr('orient', 'auto')
        .append('path')
        .attr('d', 'M0,-3.5L7,0L0,3.5')
        .attr('fill', spec.color);
    }

    // Subtle Archival Column Headers (clean title case, no all-caps shouting)
    const headersLayer = svg.append('g').attr('class', 'headers-layer');
    const columnHeaders = [
      { x: col1X, text: '1. Edille-i Erbaa Tertibi' },
      { x: col2X, text: '2. Meseleye Özgü Dayanak ve İstidlâl' },
      { x: col3X, text: '3. Fıkhî Hüküm Neticesi' },
    ];
    headersLayer
      .selectAll('text')
      .data(columnHeaders)
      .enter()
      .append('text')
      .attr('x', (d) => d.x)
      .attr('y', 28)
      .attr('fill', '#57534E')
      .attr('font-size', 11.5)
      .attr('font-weight', 600)
      .text((d) => d.text);

    headersLayer
      .append('line')
      .attr('x1', 18)
      .attr('x2', width - 22)
      .attr('y1', 40)
      .attr('y2', 40)
      .attr('stroke', '#EAE4D8')
      .attr('stroke-width', 1);

    // Vertical Classical Precedence Spine (I -> II -> III -> IV)
    const spineLayer = svg.append('g').attr('class', 'precedence-spine');
    spineLayer
      .append('line')
      .attr('x1', 21)
      .attr('x2', 21)
      .attr('y1', rowYs[0])
      .attr('y2', rowYs[3] - 4)
      .attr('stroke', '#D6CEBE')
      .attr('stroke-width', 1.25)
      .attr('marker-end', 'url(#arrow-spine)');

    rowYs.forEach((cy, idx) => {
      const tier = flowData.tiers[idx];
      const colors = ACTIVATION_COLORS[tier.activation];
      spineLayer
        .append('circle')
        .attr('cx', 21)
        .attr('cy', cy)
        .attr('r', tier.activation === 'direct' ? 4.5 : 3.5)
        .attr('fill', tier.activation === 'silent' ? '#F5F2EB' : colors.stroke)
        .attr('stroke', colors.stroke)
        .attr('stroke-width', 1.25);
    });

    // D3 Link Generator for Horizontal Smooth Bezier Flow Streams
    const linkGen = d3
      .linkHorizontal<{ source: [number, number]; target: [number, number] }, [number, number]>()
      .x((d) => d[0])
      .y((d) => d[1]);

    const linksLayer = svg.append('g').attr('class', 'links-layer');

    flowData.tiers.forEach((tier, idx) => {
      const cy = rowYs[idx];
      const colors = ACTIVATION_COLORS[tier.activation];
      const isFocused =
        activeInspectId === 'hukum'
          ? tier.activation !== 'silent'
          : activeInspectId === tier.id;
      const dimmed = activeInspectId !== 'hukum' && activeInspectId !== tier.id;

      const markerId =
        tier.activation === 'direct'
          ? 'url(#arrow-direct)'
          : tier.activation === 'supporting'
            ? 'url(#arrow-supporting)'
            : 'url(#arrow-silent)';

      const strokeW =
        tier.activation === 'direct'
          ? isFocused
            ? 2.6
            : 1.9
          : tier.activation === 'supporting'
            ? isFocused
              ? 2
              : 1.4
            : 1;

      const linkOpacity = dimmed ? 0.25 : tier.activation === 'silent' ? 0.55 : 0.92;

      // Link 1: Column 1 (Usul Tier) -> Column 2 (Specific Evidence Bridge)
      const path1 = linksLayer
        .append('path')
        .attr(
          'd',
          linkGen({
            source: [col1X + col1W, cy],
            target: [col2X - 4, cy],
          }) ?? '',
        )
        .attr('fill', 'none')
        .attr('stroke', colors.linkStroke)
        .attr('stroke-width', strokeW)
        .attr('stroke-dasharray', tier.activation === 'silent' ? '4 4' : null)
        .attr('opacity', 0)
        .attr('marker-end', markerId);

      path1
        .transition()
        .duration(220)
        .ease(d3.easeCubicOut)
        .attr('opacity', linkOpacity);

      // Link 2: Column 2 (Specific Evidence Bridge) -> Column 3 (Ruling Outcome)
      const targetAnchorY = outcomeTopY + 52 + idx * 36;
      const path2 = linksLayer
        .append('path')
        .attr(
          'd',
          linkGen({
            source: [col2X + col2W, cy],
            target: [col3X - 4, targetAnchorY],
          }) ?? '',
        )
        .attr('fill', 'none')
        .attr('stroke', colors.linkStroke)
        .attr('stroke-width', strokeW)
        .attr('stroke-dasharray', tier.activation === 'silent' ? '4 4' : null)
        .attr('opacity', 0)
        .attr('marker-end', markerId);

      path2
        .transition()
        .duration(260)
        .ease(d3.easeCubicOut)
        .attr('opacity', linkOpacity);
    });

    // Render Column 1 (Edille-i Erbaa Tiers) & Column 2 (Mesele-Specific Bridge Nodes)
    const nodesLayer = svg.append('g').attr('class', 'nodes-layer');

    flowData.tiers.forEach((tier, idx) => {
      const cy = rowYs[idx];
      const topY = cy - rowH / 2;
      const colors = ACTIVATION_COLORS[tier.activation];
      const isSelected = selectedNodeId === tier.id;
      const isHovered = hoveredNodeId === tier.id;
      const isHighlighted = isSelected || isHovered;
      const dimmed = activeInspectId !== 'hukum' && activeInspectId !== tier.id;

      // Column 1 Group
      const g1 = nodesLayer
        .append('g')
        .attr('transform', `translate(${col1X}, ${topY})`)
        .attr('role', 'button')
        .attr('tabindex', 0)
        .attr('aria-label', `${tier.rank}. ${tier.title} — ${tier.activationLabel}`)
        .style('cursor', 'pointer')
        .style('opacity', dimmed ? 0.55 : 1)
        .on('mouseenter', () => setHoveredNodeId(tier.id))
        .on('mouseleave', () => setHoveredNodeId(null))
        .on('click', () => setSelectedNodeId(tier.id))
        .on('keydown', (event: KeyboardEvent) => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            setSelectedNodeId(tier.id);
          }
        });

      g1.append('rect')
        .attr('width', col1W)
        .attr('height', rowH)
        .attr('rx', 6)
        .attr('fill', isHighlighted ? '#FFFFFF' : colors.fill)
        .attr('stroke', isHighlighted ? colors.stroke : tier.activation === 'direct' ? '#14532D' : colors.stroke)
        .attr('stroke-width', isHighlighted ? 2.2 : tier.activation === 'direct' ? 1.4 : 1.1)
        .attr('stroke-dasharray', tier.activation === 'silent' && !isHighlighted ? '4 3' : null);

      g1.append('text')
        .attr('x', 13)
        .attr('y', 22)
        .attr('fill', colors.text)
        .attr('font-family', 'ui-monospace, SFMono-Regular, Menlo, monospace')
        .attr('font-size', 11)
        .attr('font-weight', 700)
        .text(`${tier.rank}. Basamak`);

      g1.append('text')
        .attr('x', col1W - 13)
        .attr('y', 22)
        .attr('text-anchor', 'end')
        .attr('fill', '#78716C')
        .attr('font-family', 'Georgia, serif')
        .attr('font-size', 12)
        .text(tier.arabicTitle);

      g1.append('text')
        .attr('x', 13)
        .attr('y', 42)
        .attr('fill', tier.activation === 'silent' ? '#57534E' : '#1C1917')
        .attr('font-family', 'Georgia, serif')
        .attr('font-size', 15.5)
        .attr('font-weight', 600)
        .text(tier.shortTitle);

      g1.append('text')
        .attr('x', 13)
        .attr('y', 57)
        .attr('fill', colors.text)
        .attr('font-size', 10.5)
        .attr('font-weight', 500)
        .text(colors.badge);

      // Column 2 Group (Mesele-Specific Bridge Evidence Node)
      const g2 = nodesLayer
        .append('g')
        .attr('transform', `translate(${col2X}, ${topY})`)
        .attr('role', 'button')
        .attr('tabindex', 0)
        .attr('aria-label', `${tier.shortTitle} dayanağı: ${tier.bridgeTitle}`)
        .style('cursor', 'pointer')
        .style('opacity', dimmed ? 0.55 : 1)
        .on('mouseenter', () => setHoveredNodeId(tier.id))
        .on('mouseleave', () => setHoveredNodeId(null))
        .on('click', () => setSelectedNodeId(tier.id))
        .on('keydown', (event: KeyboardEvent) => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            setSelectedNodeId(tier.id);
          }
        });

      g2.append('rect')
        .attr('width', col2W)
        .attr('height', rowH)
        .attr('rx', 6)
        .attr('fill', isHighlighted ? '#FFFFFF' : colors.fill)
        .attr('stroke', isHighlighted ? colors.stroke : colors.stroke)
        .attr('stroke-width', isHighlighted ? 2.1 : 1.15)
        .attr('stroke-dasharray', tier.activation === 'silent' && !isHighlighted ? '4 3' : null);

      g2.append('text')
        .attr('x', 14)
        .attr('y', 24)
        .attr('fill', tier.activation === 'silent' ? '#57534E' : '#1C1917')
        .attr('font-size', 12)
        .attr('font-weight', 600)
        .text(tier.bridgeTitle);

      g2.append('text')
        .attr('x', 14)
        .attr('y', 42)
        .attr('fill', '#57534E')
        .attr('font-size', 10.75)
        .text(tier.bridgeSubtitle);

      const madhhabCountText =
        tier.citingMadhhabs.length > 0
          ? `${tier.citingMadhhabs.map((m) => MADHHAB_META[m].name).join(' · ')}`
          : 'Müstakil nass kaydı yok';

      g2.append('text')
        .attr('x', 14)
        .attr('y', 57)
        .attr('fill', '#78716C')
        .attr('font-size', 10)
        .text(madhhabCountText);
    });

    // Column 3: Converging Fıkhî Hüküm Outcome Node
    const outcomeSelected = selectedNodeId === 'hukum';
    const outcomeHovered = hoveredNodeId === 'hukum';
    const gOutcome = nodesLayer
      .append('g')
      .attr('transform', `translate(${col3X}, ${outcomeTopY})`)
      .attr('role', 'button')
      .attr('tabindex', 0)
      .attr('aria-label', `${flowData.outcome.title}: ${flowData.outcome.rulingSummary}`)
      .style('cursor', 'pointer')
      .on('mouseenter', () => setHoveredNodeId('hukum'))
      .on('mouseleave', () => setHoveredNodeId(null))
      .on('click', () => setSelectedNodeId('hukum'))
      .on('keydown', (event: KeyboardEvent) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          setSelectedNodeId('hukum');
        }
      });

    gOutcome
      .append('rect')
      .attr('width', col3W)
      .attr('height', outcomeH)
      .attr('rx', 6)
      .attr('fill', '#FAF8F3')
      .attr('stroke', '#14532D')
      .attr('stroke-width', outcomeSelected || outcomeHovered ? 2.4 : 1.6);

    gOutcome
      .append('text')
      .attr('x', 16)
      .attr('y', 24)
      .attr('fill', '#14532D')
      .attr('font-family', 'ui-monospace, SFMono-Regular, Menlo, monospace')
      .attr('font-size', 10.5)
      .attr('font-weight', 600)
      .text(`${flowData.meseleCode} · Hükm-i Şer’î`);

    gOutcome
      .append('text')
      .attr('x', 16)
      .attr('y', 48)
      .attr('fill', '#1C1917')
      .attr('font-family', 'Georgia, serif')
      .attr('font-size', 17.5)
      .attr('font-weight', 600)
      .text(flowData.outcome.title);

    gOutcome
      .append('line')
      .attr('x1', 16)
      .attr('x2', col3W - 16)
      .attr('y1', 60)
      .attr('y2', 60)
      .attr('stroke', '#E3DDD1')
      .attr('stroke-width', 1);

    const wrappedRuling = wrapSvgText(flowData.outcome.rulingSummary, 29, 6);
    const rulingTextEl = gOutcome
      .append('text')
      .attr('x', 16)
      .attr('y', 80)
      .attr('fill', '#292524')
      .attr('font-size', 11.75)
      .attr('font-weight', 500);

    wrappedRuling.forEach((line, i) => {
      rulingTextEl
        .append('tspan')
        .attr('x', 16)
        .attr('dy', i === 0 ? 0 : 16.5)
        .text(line);
    });

    gOutcome
      .append('line')
      .attr('x1', 16)
      .attr('x2', col3W - 16)
      .attr('y1', outcomeH - 34)
      .attr('y2', outcomeH - 34)
      .attr('stroke', '#E3DDD1')
      .attr('stroke-width', 1);

    gOutcome
      .append('text')
      .attr('x', 16)
      .attr('y', outcomeH - 14)
      .attr('fill', '#14532D')
      .attr('font-family', 'ui-monospace, SFMono-Regular, Menlo, monospace')
      .attr('font-size', 10.5)
      .attr('font-weight', 600)
      .text(`${flowData.outcome.activeTierCount}/4 Delil Basamağı Aktif`);
  }, [displayMode, flowData, selectedNodeId, hoveredNodeId, activeInspectId]);

  return (
    <div className="bg-white border border-[#E3DDD1] rounded-md overflow-hidden">
      {/* Archival Control Bar */}
      <div className="px-5 sm:px-6 py-4 bg-[#FAF8F3] border-b border-[#E3DDD1] space-y-3.5">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#57534E]">
              <span className="font-semibold text-[#14532D]">
                {flowData.perspectiveLabel}
              </span>
              <span aria-hidden="true">·</span>
              <span>Ana Dayanak: {flowData.dominantTierLabel}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono text-[11px] tabular-nums">
                {flowData.outcome.activeTierCount}/4 Basamak Aktif
              </span>
            </div>
            <p className="mt-1.5 text-sm text-[#292524] leading-relaxed max-w-3xl">
              <GlossaryText text={flowData.flowNarrative} enabled={glossaryEnabled} />
            </p>
          </div>

          <button
            type="button"
            onClick={handleSaveToDefterim}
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
                <span>Hiyerarşiyi Kaydet</span>
              </>
            )}
          </button>
        </div>

        {/* Perspective (Madhhab) Selector + Display Mode Switch */}
        <div className="pt-3 border-t border-[#EAE4D8] flex flex-wrap items-center justify-between gap-3">
          <div
            role="tablist"
            aria-label="Hüküm kaynağı mezhep seçimi"
            className="inline-flex items-center p-0.5 bg-[#F1EDE4] border border-[#E3DDD1] rounded-md overflow-x-auto max-w-full"
          >
            {PERSPECTIVE_TABS.map((tab) => {
              const active = perspective === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setPerspective(tab.id)}
                  className={`px-3 py-1 text-xs font-medium rounded transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#14532D] ${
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

          <div
            role="tablist"
            aria-label="Görselleştirme biçimi"
            className="inline-flex items-center p-0.5 bg-[#F1EDE4] border border-[#E3DDD1] rounded-md shrink-0"
          >
            <button
              type="button"
              role="tab"
              aria-selected={displayMode === 'flowchart'}
              onClick={() => setDisplayMode('flowchart')}
              className={`inline-flex items-center gap-1.5 px-3 py-1 text-xs font-medium rounded transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#14532D] ${
                displayMode === 'flowchart'
                  ? 'bg-white text-[#1C1917] shadow-xs font-semibold'
                  : 'text-[#57534E] hover:text-[#1C1917]'
              }`}
            >
              <GitBranch className="w-3 h-3" aria-hidden="true" />
              <span>Akış Şeması</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={displayMode === 'outline'}
              onClick={() => setDisplayMode('outline')}
              className={`inline-flex items-center gap-1.5 px-3 py-1 text-xs font-medium rounded transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#14532D] ${
                displayMode === 'outline'
                  ? 'bg-white text-[#1C1917] shadow-xs font-semibold'
                  : 'text-[#57534E] hover:text-[#1C1917]'
              }`}
            >
              <List className="w-3 h-3" aria-hidden="true" />
              <span>Hiyerarşi Dökümü</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Visualization Surface */}
      {displayMode === 'flowchart' ? (
        <div className="px-3 sm:px-5 pt-4 pb-3 border-b border-[#E3DDD1] bg-[#FCFBF8]">
          <div className="overflow-x-auto">
            <svg
              ref={svgRef}
              role="img"
              aria-label={`${mesele.title} için Kitap, Sünnet, İcma ve Kıyas delil hiyerarşisi akış şeması`}
              className="w-full min-w-[700px] h-auto block select-none"
            />
          </div>

          {/* Unboxed Legend & Quick Tier Stepper */}
          <div className="mt-3 pt-3 border-t border-[#EFEAE0] px-2 flex flex-wrap items-center justify-between gap-3 text-xs text-[#57534E]">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block w-4 h-0.5 bg-[#14532D]" aria-hidden="true" />
                <span>Doğrudan Dayanak</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block w-4 h-0.5 bg-[#1E3A5F]" aria-hidden="true" />
                <span>Destekleyici / Zımnî</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span
                  className="inline-block w-4 border-t border-dashed border-[#A8A29E]"
                  aria-hidden="true"
                />
                <span>Doğrudan Zikredilmedi</span>
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {(
                [
                  { id: 'kitap', label: 'I. Kitâb' },
                  { id: 'sunnet', label: 'II. Sünnet' },
                  { id: 'icma', label: 'III. İcmâ' },
                  { id: 'kiyas', label: 'IV. Kıyas' },
                  { id: 'hukum', label: 'Netice' },
                ] as const
              ).map((item) => {
                const active = selectedNodeId === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedNodeId(item.id)}
                    className={`px-2 py-0.5 text-[11px] font-medium rounded transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-[#1C1917] text-white'
                        : 'text-[#57534E] hover:text-[#14532D] hover:bg-[#F1EDE4]'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      ) : (
        /* Accessible Structured Outline View */
        <div className="px-5 sm:px-6 py-4 border-b border-[#E3DDD1] divide-y divide-[#EFEAE0]">
          {flowData.tiers.map((tier) => (
            <div
              key={tier.id}
              className="py-3.5 first:pt-1 last:pb-1 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2"
            >
              <div className="min-w-0">
                <div className="flex flex-wrap items-baseline gap-x-2 text-sm">
                  <span className="font-mono text-xs font-semibold text-[#14532D]">
                    {tier.rank}.
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedNodeId(tier.id)}
                    className="font-serif text-lg font-semibold text-[#1C1917] hover:text-[#14532D] cursor-pointer text-left"
                  >
                    {tier.title}
                  </button>
                  <span dir="rtl" lang="ar" className="font-serif text-sm text-[#78716C]">
                    {tier.arabicTitle}
                  </span>
                </div>
                <p className="mt-1 text-xs text-[#44403C] leading-relaxed">
                  <GlossaryText text={tier.methodologicalRole} enabled={glossaryEnabled} />
                </p>
              </div>
              <span
                className={`text-xs font-semibold whitespace-nowrap shrink-0 ${
                  tier.activation === 'direct'
                    ? 'text-[#14532D]'
                    : tier.activation === 'supporting'
                      ? 'text-[#1E3A5F]'
                      : 'text-[#78716C]'
                }`}
              >
                {tier.activationLabel}
              </span>
            </div>
          ))}
        </div>
      )}

      {/* Selected Node Deep Scholarly Inspector */}
      <div className="px-5 sm:px-6 py-5 bg-white">
        {activeTier ? (
          <div className="space-y-4">
            <div className="flex flex-wrap items-baseline justify-between gap-3 pb-3 border-b border-[#EFEAE0]">
              <div>
                <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#57534E]">
                  <span className="font-mono font-semibold text-[#14532D]">
                    {activeTier.rank}. Delil Basamağı
                  </span>
                  <span aria-hidden="true">·</span>
                  <span
                    className={`font-semibold ${
                      activeTier.activation === 'direct'
                        ? 'text-[#14532D]'
                        : activeTier.activation === 'supporting'
                          ? 'text-[#1E3A5F]'
                          : 'text-[#78716C]'
                    }`}
                  >
                    {activeTier.activationLabel}
                  </span>
                </div>
                <div className="mt-1 flex flex-wrap items-baseline gap-2.5">
                  <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#1C1917]">
                    {activeTier.title}
                  </h3>
                  <span dir="rtl" lang="ar" className="font-serif text-lg text-[#78716C]">
                    {activeTier.arabicTitle}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onOpenUsulSource(activeTier.usulSourceId)}
                className="inline-flex items-center gap-1 text-xs font-medium text-[#14532D] hover:text-[#0F3F22] underline underline-offset-4 decoration-[#14532D]/35 hover:decoration-[#14532D] cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>Usûl Bölümünde İncele</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>

            <p className="text-sm text-[#292524] leading-relaxed">
              <GlossaryText text={activeTier.methodologicalRole} enabled={glossaryEnabled} />
            </p>

            {/* Auxiliary Fer'i Methods (when Kıyas tier is inspected) */}
            {activeTier.auxiliaryMethods.length > 0 && (
              <div className="text-xs text-[#57534E] flex flex-wrap items-center gap-x-2 gap-y-1">
                <span className="font-semibold text-[#1C1917]">
                  Eşlik Eden Fer’î İstinbat Delilleri:
                </span>
                {activeTier.auxiliaryMethods.map((aux, idx) => (
                  <span key={aux.usulId} className="inline-flex items-center gap-2">
                    {idx > 0 && (
                      <span aria-hidden="true" className="text-[#A8A29E]">
                        ·
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={() => onOpenUsulSource(aux.usulId)}
                      className="text-[#1E3A5F] hover:text-[#14532D] underline underline-offset-4 decoration-[#1E3A5F]/35 cursor-pointer"
                    >
                      {aux.label}
                    </button>
                  </span>
                ))}
              </div>
            )}

            {/* Specific Primary Texts / School Excerpts */}
            {activeTier.quotes.length > 0 && (
              <div className="pt-2 space-y-3">
                <span className="block text-xs font-semibold text-[#57534E]">
                  Bu Basamaktaki Metin ve İstidlâl Dayanakları
                </span>
                <ul className="divide-y divide-[#EFEAE0] border-y border-[#EFEAE0]">
                  {activeTier.quotes.map((q, idx) => (
                    <li key={idx} className="py-3">
                      <div className="text-xs text-[#57534E] mb-1">
                        <span className="font-semibold text-[#1E3A5F]">{q.label}</span>
                        <span className="mx-1.5" aria-hidden="true">
                          ·
                        </span>
                        <span className="font-serif italic">{q.reference}</span>
                      </div>
                      <p className="text-sm text-[#292524] leading-relaxed">
                        <GlossaryText text={q.text} enabled={glossaryEnabled} />
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Citing Madhhabs Footer */}
            <div className="pt-1 flex flex-wrap items-center justify-between gap-2 text-xs text-[#57534E]">
              <span>
                <span className="font-semibold text-[#1C1917]">
                  Bu Basamağa Atıf Yapan Mezhepler:{' '}
                </span>
                {activeTier.citingMadhhabs.length > 0
                  ? activeTier.citingMadhhabs.map((m) => MADHHAB_META[m].name).join(' · ')
                  : 'Doğrudan müstakil atıf tespit edilmedi'}
              </span>
            </div>
          </div>
        ) : (
          /* Ruling Outcome Node Inspector */
          <div className="space-y-3">
            <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-[#EFEAE0]">
              <div>
                <span className="font-mono text-xs font-semibold text-[#14532D]">
                  Hiyerarşi Neticesi · {flowData.perspectiveLabel}
                </span>
                <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#1C1917] mt-0.5">
                  {flowData.outcome.title}
                </h3>
              </div>
              <span className="text-xs text-[#78716C]">{flowData.outcome.subtitle}</span>
            </div>

            <p className="text-sm sm:text-[15px] font-semibold text-[#14532D] leading-snug">
              <GlossaryText text={flowData.outcome.rulingSummary} enabled={glossaryEnabled} />
            </p>
            <p className="text-sm text-[#292524] leading-relaxed">
              <GlossaryText text={flowData.outcome.detailedText} enabled={glossaryEnabled} />
            </p>
            <p className="font-serif italic text-xs text-[#78716C]">
              Kaynak: {flowData.outcome.classicalSource}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
