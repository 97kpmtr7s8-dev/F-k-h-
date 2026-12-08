import { useEffect, useMemo, useRef, useState } from 'react';
import * as d3 from 'd3';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
  Compass,
  FilePlus2,
  Focus,
  GitFork,
  Layers,
  Minus,
  Plus,
  RotateCcw,
  X,
} from 'lucide-react';
import {
  buildSahabeNetworkGraph,
  MADHHAB_NODE_META,
  REGION_NODE_COLOR,
  SAHABE_EDGE_META,
  type SahabeEdgeType,
  type SahabeGraphEdge,
  type SahabeGraphNode,
} from '../data/sahabeNetworkEngine';
import type { FiqhDomain, SahabeRegion } from '../types/fiqh';

export interface SahabeAtifAgiGraphProps {
  onOpenSahabe: (sahabeId: string) => void;
  onOpenOpinion: (sahabeId: string, opinionId: string) => void;
  onOpenDebate: (debateCode: string) => void;
  onSaveNetworkNote?: (
    title: string,
    domain: FiqhDomain | 'Genel Not',
    citationRef: string,
    content: string,
  ) => void;
}

interface SimNode extends d3.SimulationNodeDatum {
  id: string;
  data: SahabeGraphNode;
  radius: number;
  isSelected: boolean;
}

interface SimLink extends d3.SimulationLinkDatum<SimNode> {
  id: string;
  edge: SahabeGraphEdge;
  curveIndex: number;
  curveCount: number;
}

const DOMAIN_FILTERS: ('Tümü' | FiqhDomain)[] = [
  'Tümü',
  'İbadet',
  'Muamelat',
  'Aile Hukuku',
  'Miras Hukuku',
  'Usûl & Metodoloji',
];

const EDGE_FILTERS: ('Tümü' | SahabeEdgeType)[] = [
  'Tümü',
  'atif-istishad',
  'ittifak',
  'munazara',
  'mezhep-intikali',
];

const REGION_ANCHORS: Record<SahabeRegion, { x: number; y: number }> = {
  Medîne: { x: 0.42, y: 0.44 },
  Kûfe: { x: 0.66, y: 0.34 },
  Mekke: { x: 0.30, y: 0.68 },
  'Şam / Yemen': { x: 0.64, y: 0.68 },
};

const MADHHAB_ANCHORS: Record<string, { x: number; y: number }> = {
  'madhhab-hanefi': { x: 0.87, y: 0.22 },
  'madhhab-maliki': { x: 0.13, y: 0.24 },
  'madhhab-safii': { x: 0.13, y: 0.80 },
  'madhhab-hanbeli': { x: 0.87, y: 0.80 },
};

function computeCurvedPath(
  sx: number,
  sy: number,
  tx: number,
  ty: number,
  sourceRadius: number,
  targetRadius: number,
  curveOffset: number,
  isDirected: boolean,
): string {
  const dx = tx - sx;
  const dy = ty - sy;
  const dist = Math.hypot(dx, dy) || 1;
  const ux = dx / dist;
  const uy = dy / dist;

  // Normal vector for smooth arc separation when multiple edge types connect the same pair
  const nx = -uy;
  const ny = ux;

  const midX = (sx + tx) / 2 + nx * curveOffset;
  const midY = (sy + ty) / 2 + ny * curveOffset;

  // Trim start and end cleanly at node rims so arrowheads sit flush against target rim
  const startTrim = sourceRadius + 4;
  const endTrim = targetRadius + (isDirected ? 11 : 4);

  const sdx = midX - sx;
  const sdy = midY - sy;
  const sLen = Math.hypot(sdx, sdy) || 1;
  const x1 = sx + (sdx / sLen) * startTrim;
  const y1 = sy + (sdy / sLen) * startTrim;

  const edx = tx - midX;
  const edy = ty - midY;
  const eLen = Math.hypot(edx, edy) || 1;
  const x2 = tx - (edx / eLen) * endTrim;
  const y2 = ty - (edy / eLen) * endTrim;

  return `M ${x1.toFixed(1)} ${y1.toFixed(1)} Q ${midX.toFixed(1)} ${midY.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`;
}

export function SahabeAtifAgiGraph({
  onOpenSahabe,
  onOpenOpinion,
  onOpenDebate,
  onSaveNetworkNote,
}: SahabeAtifAgiGraphProps) {
  const [domainFilter, setDomainFilter] = useState<'Tümü' | FiqhDomain>('Tümü');
  const [edgeFilter, setEdgeFilter] = useState<'Tümü' | SahabeEdgeType>('Tümü');
  const [showMadhhabs, setShowMadhhabs] = useState<boolean>(true);
  const [egoOnly, setEgoOnly] = useState<boolean>(false);
  const [selectedNodeId, setSelectedNodeId] = useState<string>('hz-omer');
  const [selectedEdgeId, setSelectedEdgeId] = useState<string | null>(null);
  const [layoutSeed, setLayoutSeed] = useState<number>(0);
  const [savedNoticeId, setSavedNoticeId] = useState<string | null>(null);
  const [hoveredInfo, setHoveredInfo] = useState<
    | { kind: 'node'; node: SahabeGraphNode }
    | { kind: 'edge'; edge: SahabeGraphEdge; source: SahabeGraphNode; target: SahabeGraphNode }
    | null
  >(null);

  const svgRef = useRef<SVGSVGElement | null>(null);
  const zoomBehaviorRef = useRef<d3.ZoomBehavior<SVGSVGElement, unknown> | null>(null);

  const fullGraph = useMemo(
    () => buildSahabeNetworkGraph(domainFilter),
    [domainFilter],
  );

  // If user specifically selects 'mezhep-intikali' filter, make sure madhhab nodes are visible
  const effectiveShowMadhhabs = showMadhhabs || edgeFilter === 'mezhep-intikali';

  // Build visible subgraph based on active filters & ego focus mode
  const activeSubgraph = useMemo(() => {
    const allowedNodeIds = new Set(
      fullGraph.nodes
        .filter((n) => effectiveShowMadhhabs || n.kind === 'sahabe')
        .map((n) => n.id),
    );

    const matchingEdges = fullGraph.edges.filter((e) => {
      if (!allowedNodeIds.has(e.sourceId) || !allowedNodeIds.has(e.targetId)) {
        return false;
      }
      if (edgeFilter !== 'Tümü' && e.type !== edgeFilter) return false;
      return true;
    });

    if (egoOnly && selectedNodeId && allowedNodeIds.has(selectedNodeId)) {
      const incident = matchingEdges.filter(
        (e) => e.sourceId === selectedNodeId || e.targetId === selectedNodeId,
      );
      const neighborIds = new Set<string>([selectedNodeId]);
      for (const e of incident) {
        neighborIds.add(e.sourceId);
        neighborIds.add(e.targetId);
      }
      const subNodes = fullGraph.nodes.filter((n) => neighborIds.has(n.id));
      return { nodes: subNodes, edges: incident };
    }

    const subNodes = fullGraph.nodes.filter((n) => allowedNodeIds.has(n.id));
    return { nodes: subNodes, edges: matchingEdges };
  }, [fullGraph, effectiveShowMadhhabs, edgeFilter, egoOnly, selectedNodeId]);

  const activeNode = useMemo(() => {
    const candidate = fullGraph.nodeMap.get(selectedNodeId);
    if (candidate && (effectiveShowMadhhabs || candidate.kind === 'sahabe')) {
      return candidate;
    }
    return activeSubgraph.nodes[0] ?? null;
  }, [fullGraph.nodeMap, selectedNodeId, effectiveShowMadhhabs, activeSubgraph.nodes]);

  const activeEdge = useMemo(() => {
    if (!selectedEdgeId) return null;
    return activeSubgraph.edges.find((e) => e.id === selectedEdgeId) ?? null;
  }, [activeSubgraph.edges, selectedEdgeId]);

  const activeNodeEdges = useMemo(() => {
    if (!activeNode) return [];
    return activeSubgraph.edges
      .filter((e) => e.sourceId === activeNode.id || e.targetId === activeNode.id)
      .sort((a, b) => b.weight - a.weight);
  }, [activeSubgraph.edges, activeNode]);

  // Edge type counts for the active domain
  const edgeTypeCounts = useMemo(() => {
    const counts: Record<'Tümü' | SahabeEdgeType, number> = {
      Tümü: 0,
      'atif-istishad': 0,
      ittifak: 0,
      munazara: 0,
      'mezhep-intikali': 0,
    };
    for (const e of fullGraph.edges) {
      if (!effectiveShowMadhhabs && e.type === 'mezhep-intikali') continue;
      counts[e.type] += 1;
      counts.Tümü += 1;
    }
    return counts;
  }, [fullGraph.edges, effectiveShowMadhhabs]);

  // Render D3.js Interactive Force-Directed Graph
  useEffect(() => {
    const svgEl = svgRef.current;
    if (!svgEl) return;

    const width = 840;
    const height = 560;

    const svg = d3.select(svgEl);
    svg.selectAll('*').remove();
    svg.attr('viewBox', `0 0 ${width} ${height}`);

    // Arrowhead markers for directed edges
    const defs = svg.append('defs');
    (['atif-istishad', 'mezhep-intikali'] as SahabeEdgeType[]).forEach((edgeType) => {
      const color = SAHABE_EDGE_META[edgeType].color;
      defs
        .append('marker')
        .attr('id', `arrow-${edgeType}`)
        .attr('viewBox', '0 -4.5 9 9')
        .attr('refX', 7.5)
        .attr('refY', 0)
        .attr('markerWidth', 6.5)
        .attr('markerHeight', 6.5)
        .attr('orient', 'auto')
        .append('path')
        .attr('d', 'M0,-4L8.5,0L0,4Z')
        .attr('fill', color);
    });

    // Subtle archival drafting backdrop
    const bgLayer = svg
      .append('g')
      .attr('class', 'drafting-bg')
      .attr('pointer-events', 'none');

    bgLayer
      .append('circle')
      .attr('cx', width / 2)
      .attr('cy', height / 2)
      .attr('r', 175)
      .attr('fill', 'none')
      .attr('stroke', '#E8E2D6')
      .attr('stroke-width', 1)
      .attr('stroke-dasharray', '3 6');

    if (effectiveShowMadhhabs && !egoOnly) {
      bgLayer
        .append('circle')
        .attr('cx', width / 2)
        .attr('cy', height / 2)
        .attr('r', 255)
        .attr('fill', 'none')
        .attr('stroke', '#EFEAE0')
        .attr('stroke-width', 1)
        .attr('stroke-dasharray', '2 6');
    }

    bgLayer
      .append('line')
      .attr('x1', width / 2)
      .attr('y1', 18)
      .attr('x2', width / 2)
      .attr('y2', height - 18)
      .attr('stroke', '#ECE6DA')
      .attr('stroke-width', 1)
      .attr('stroke-dasharray', '3 6');

    bgLayer
      .append('line')
      .attr('x1', 18)
      .attr('y1', height / 2)
      .attr('x2', width - 18)
      .attr('y2', height / 2)
      .attr('stroke', '#ECE6DA')
      .attr('stroke-width', 1)
      .attr('stroke-dasharray', '3 6');

    const viewport = svg.append('g').attr('class', 'viewport-layer');

    const zoom = d3
      .zoom<SVGSVGElement, unknown>()
      .scaleExtent([0.5, 2.6])
      .on('zoom', (event) => {
        viewport.attr('transform', event.transform.toString());
      });

    svg.call(zoom);
    zoomBehaviorRef.current = zoom;

    // Prepare simulation nodes
    const simNodes: SimNode[] = activeSubgraph.nodes.map((node, idx) => {
      const isSelected = node.id === activeNode?.id;
      const angle = (idx / Math.max(1, activeSubgraph.nodes.length)) * Math.PI * 2;
      let anchorX = width / 2;
      let anchorY = height / 2;

      if (!egoOnly) {
        if (node.kind === 'madhhab' && MADHHAB_ANCHORS[node.id]) {
          anchorX = MADHHAB_ANCHORS[node.id].x * width;
          anchorY = MADHHAB_ANCHORS[node.id].y * height;
        } else if (node.region && REGION_ANCHORS[node.region]) {
          anchorX = REGION_ANCHORS[node.region].x * width;
          anchorY = REGION_ANCHORS[node.region].y * height;
        }
      }

      const spread = egoOnly ? (isSelected ? 0 : 185) : node.kind === 'madhhab' ? 12 : 85;
      const baseRadius =
        node.kind === 'madhhab'
          ? 20
          : Math.max(16, Math.min(25, 14.5 + node.totalDegree * 0.65));

      return {
        id: node.id,
        data: node,
        radius: isSelected ? baseRadius + 2.5 : baseRadius,
        isSelected,
        x: anchorX + Math.cos(angle + layoutSeed * 0.4) * spread,
        y: anchorY + Math.sin(angle + layoutSeed * 0.4) * spread,
        ...(egoOnly && isSelected ? { fx: width / 2, fy: height / 2 } : {}),
      };
    });

    const nodeById = new Map(simNodes.map((n) => [n.id, n]));

    // Group edges by unordered node pair so parallel links arc apart cleanly
    const pairBuckets = new Map<string, SahabeGraphEdge[]>();
    for (const edge of activeSubgraph.edges) {
      if (!nodeById.has(edge.sourceId) || !nodeById.has(edge.targetId)) continue;
      const key =
        edge.sourceId < edge.targetId
          ? `${edge.sourceId}__${edge.targetId}`
          : `${edge.targetId}__${edge.sourceId}`;
      const bucket = pairBuckets.get(key) ?? [];
      bucket.push(edge);
      pairBuckets.set(key, bucket);
    }

    const simLinks: SimLink[] = [];
    for (const bucket of pairBuckets.values()) {
      bucket.forEach((edge, idx) => {
        simLinks.push({
          id: edge.id,
          edge,
          source: edge.sourceId,
          target: edge.targetId,
          curveIndex: idx,
          curveCount: bucket.length,
        });
      });
    }

    // Adjacency map for crisp hover focus
    const adjacency = new Map<string, Set<string>>();
    for (const n of simNodes) adjacency.set(n.id, new Set([n.id]));
    for (const l of simLinks) {
      adjacency.get(l.edge.sourceId)?.add(l.edge.targetId);
      adjacency.get(l.edge.targetId)?.add(l.edge.sourceId);
    }

    // D3 Force Simulation
    const simulation = d3
      .forceSimulation<SimNode>(simNodes)
      .force(
        'link',
        d3
          .forceLink<SimNode, SimLink>(simLinks)
          .id((d) => d.id)
          .distance((d) => {
            if (egoOnly) return 190;
            if (d.edge.type === 'mezhep-intikali') return 215;
            return Math.max(120, 195 - d.edge.weight * 5);
          })
          .strength((d) => (d.edge.type === 'mezhep-intikali' ? 0.12 : 0.24)),
      )
      .force('charge', d3.forceManyBody().strength(egoOnly ? -620 : -520))
      .force('center', d3.forceCenter(width / 2, height / 2).strength(0.06))
      .force(
        'collision',
        d3.forceCollide<SimNode>().radius((d) => d.radius + 34),
      );

    if (!egoOnly) {
      simulation
        .force(
          'x',
          d3
            .forceX<SimNode>((d) => {
              if (d.data.kind === 'madhhab' && MADHHAB_ANCHORS[d.id]) {
                return MADHHAB_ANCHORS[d.id].x * width;
              }
              if (d.data.region && REGION_ANCHORS[d.data.region]) {
                return REGION_ANCHORS[d.data.region].x * width;
              }
              return width / 2;
            })
            .strength((d) => (d.data.kind === 'madhhab' ? 0.32 : 0.14)),
        )
        .force(
          'y',
          d3
            .forceY<SimNode>((d) => {
              if (d.data.kind === 'madhhab' && MADHHAB_ANCHORS[d.id]) {
                return MADHHAB_ANCHORS[d.id].y * height;
              }
              if (d.data.region && REGION_ANCHORS[d.data.region]) {
                return REGION_ANCHORS[d.data.region].y * height;
              }
              return height / 2;
            })
            .strength((d) => (d.data.kind === 'madhhab' ? 0.32 : 0.14)),
        );
    }

    // Deterministic warm-up so initial frame lands clean and legible
    simulation.stop();
    for (let i = 0; i < 160; i += 1) {
      simulation.tick();
    }

    const linkGroup = viewport.append('g').attr('class', 'links-layer');
    const hitLinkGroup = viewport.append('g').attr('class', 'hit-links-layer');
    const nodeGroup = viewport.append('g').attr('class', 'nodes-layer');
    const labelGroup = viewport.append('g').attr('class', 'labels-layer');

    const baseLinkOpacity = (l: SimLink): number => {
      if (selectedEdgeId) return l.id === selectedEdgeId ? 0.98 : 0.1;
      const touchesSelected =
        activeNode &&
        (l.edge.sourceId === activeNode.id || l.edge.targetId === activeNode.id);
      if (touchesSelected) {
        return l.edge.type === 'mezhep-intikali' ? 0.78 : 0.9;
      }
      if (edgeFilter === 'Tümü') {
        return l.edge.type === 'mezhep-intikali' ? 0.12 : 0.16;
      }
      return l.edge.type === 'mezhep-intikali' ? 0.36 : 0.44;
    };

    const baseLinkWidth = (l: SimLink): number => {
      if (l.id === selectedEdgeId) return 3.4;
      if (l.edge.type === 'mezhep-intikali') {
        return Math.max(1.2, Math.min(2.6, 0.9 + l.edge.weight * 0.22));
      }
      return Math.max(1.4, Math.min(3.2, 1.0 + l.edge.weight * 0.24));
    };

    const visibleLinks = linkGroup
      .selectAll<SVGPathElement, SimLink>('path')
      .data(simLinks)
      .join('path')
      .attr('fill', 'none')
      .attr('stroke', (d) => SAHABE_EDGE_META[d.edge.type].color)
      .attr('stroke-dasharray', (d) => SAHABE_EDGE_META[d.edge.type].strokeDasharray ?? null)
      .attr('stroke-width', baseLinkWidth)
      .attr('stroke-opacity', baseLinkOpacity)
      .attr('marker-end', (d) =>
        SAHABE_EDGE_META[d.edge.type].directed ? `url(#arrow-${d.edge.type})` : null,
      )
      .attr('pointer-events', 'none');

    // Invisible wide hit paths so clicking or hovering curved links feels effortless
    const hitLinks = hitLinkGroup
      .selectAll<SVGPathElement, SimLink>('path')
      .data(simLinks)
      .join('path')
      .attr('fill', 'none')
      .attr('stroke', 'transparent')
      .attr('stroke-width', 14)
      .style('cursor', 'pointer')
      .on('mouseenter', (_, d) => {
        const src = fullGraph.nodeMap.get(d.edge.sourceId);
        const tgt = fullGraph.nodeMap.get(d.edge.targetId);
        if (src && tgt) {
          setHoveredInfo({ kind: 'edge', edge: d.edge, source: src, target: tgt });
        }
        visibleLinks
          .attr('stroke-opacity', (l) => (l.id === d.id ? 1 : 0.1))
          .attr('stroke-width', (l) => (l.id === d.id ? 3.8 : baseLinkWidth(l)));
        nodeGroups.attr('opacity', (n) =>
          n.id === d.edge.sourceId || n.id === d.edge.targetId ? 1 : 0.28,
        );
        labelGroups.attr('opacity', (n) =>
          n.id === d.edge.sourceId || n.id === d.edge.targetId ? 1 : 0.22,
        );
      })
      .on('mouseleave', () => {
        setHoveredInfo(null);
        visibleLinks
          .attr('stroke-opacity', baseLinkOpacity)
          .attr('stroke-width', baseLinkWidth);
        nodeGroups.attr('opacity', 1);
        labelGroups.attr('opacity', 1);
      })
      .on('click', (event, d) => {
        event.stopPropagation();
        setSelectedEdgeId(d.id);
      });

    // Node groups (circle for Sahâbî, rounded architectural square for Madhhab)
    const nodeGroups = nodeGroup
      .selectAll<SVGGElement, SimNode>('g')
      .data(simNodes)
      .join('g')
      .style('cursor', 'pointer')
      .on('mouseenter', (_, d) => {
        setHoveredInfo({ kind: 'node', node: d.data });
        const neighbors = adjacency.get(d.id) ?? new Set([d.id]);
        nodeGroups.attr('opacity', (n) => (neighbors.has(n.id) ? 1 : 0.22));
        labelGroups.attr('opacity', (n) => (neighbors.has(n.id) ? 1 : 0.16));
        visibleLinks.attr('stroke-opacity', (l) =>
          l.edge.sourceId === d.id || l.edge.targetId === d.id ? 0.96 : 0.08,
        );
      })
      .on('mouseleave', () => {
        setHoveredInfo(null);
        nodeGroups.attr('opacity', 1);
        labelGroups.attr('opacity', 1);
        visibleLinks.attr('stroke-opacity', baseLinkOpacity);
      })
      .on('click', (event, d) => {
        event.stopPropagation();
        setSelectedNodeId(d.id);
        setSelectedEdgeId(null);
      });

    // Render distinct node geometries
    nodeGroups.each(function (d) {
      const g = d3.select(this);
      if (d.data.kind === 'sahabe') {
        // Outer selection halo when active
        if (d.isSelected) {
          g.append('circle')
            .attr('r', d.radius + 5)
            .attr('fill', 'none')
            .attr('stroke', '#1C1917')
            .attr('stroke-width', 1.5)
            .attr('stroke-dasharray', '3 2');
        }
        // Main archival circle
        g.append('circle')
          .attr('r', d.radius)
          .attr('fill', d.data.color)
          .attr('stroke', '#FAF8F3')
          .attr('stroke-width', 2.4);

        // Subtle inner ring for manuscript medallion aesthetic
        g.append('circle')
          .attr('r', Math.max(8, d.radius - 4.5))
          .attr('fill', 'none')
          .attr('stroke', 'rgba(255,255,255,0.34)')
          .attr('stroke-width', 1);

        // Tabular fatwa count inside medallion
        g.append('text')
          .text(String(d.data.opinionCount))
          .attr('text-anchor', 'middle')
          .attr('dominant-baseline', 'central')
          .attr('font-size', 10.5)
          .attr('font-weight', 600)
          .attr('font-family', 'ui-monospace, SFMono-Regular, Menlo, monospace')
          .attr('fill', '#FFFFFF')
          .attr('pointer-events', 'none');
      } else {
        // Madhhab architectural rounded-square node
        const size = d.radius * 1.75;
        if (d.isSelected) {
          g.append('rect')
            .attr('x', -size / 2 - 4)
            .attr('y', -size / 2 - 4)
            .attr('width', size + 8)
            .attr('height', size + 8)
            .attr('rx', 7)
            .attr('fill', 'none')
            .attr('stroke', '#1C1917')
            .attr('stroke-width', 1.5)
            .attr('stroke-dasharray', '3 2');
        }
        g.append('rect')
          .attr('x', -size / 2)
          .attr('y', -size / 2)
          .attr('width', size)
          .attr('height', size)
          .attr('rx', 5)
          .attr('fill', '#FFFFFF')
          .attr('stroke', d.data.color)
          .attr('stroke-width', 2.4);

        g.append('text')
          .text(d.data.shortLabel.slice(0, 3).toLocaleUpperCase('tr'))
          .attr('text-anchor', 'middle')
          .attr('dominant-baseline', 'central')
          .attr('font-size', 9.5)
          .attr('font-weight', 700)
          .attr('fill', d.data.color)
          .attr('pointer-events', 'none');
      }
    });

    // Smooth D3 drag interaction
    const dragBehavior = d3
      .drag<SVGGElement, SimNode>()
      .on('start', (event, d) => {
        if (!event.active) simulation.alphaTarget(0.22).restart();
        d.fx = d.x;
        d.fy = d.y;
      })
      .on('drag', (event, d) => {
        d.fx = event.x;
        d.fy = event.y;
      })
      .on('end', (event, d) => {
        if (!event.active) simulation.alphaTarget(0);
        if (!(egoOnly && d.isSelected)) {
          d.fx = null;
          d.fy = null;
        }
      });

    nodeGroups.call(dragBehavior);

    // Crisp labels beneath every node with archival paper halo
    const labelGroups = labelGroup
      .selectAll<SVGGElement, SimNode>('g')
      .data(simNodes)
      .join('g')
      .attr('pointer-events', 'none');

    labelGroups
      .append('text')
      .text((d) => d.data.shortLabel)
      .attr('y', (d) => d.radius + 14)
      .attr('text-anchor', 'middle')
      .attr('font-size', (d) => (d.isSelected ? 12 : 11))
      .attr('font-weight', (d) => (d.isSelected ? 700 : 600))
      .attr('fill', (d) => (d.isSelected ? '#1C1917' : '#292524'))
      .attr('paint-order', 'stroke')
      .attr('stroke', '#FAF8F3')
      .attr('stroke-width', 4)
      .attr('stroke-linejoin', 'round');

    labelGroups
      .append('text')
      .text((d) =>
        d.data.kind === 'sahabe'
          ? `${d.data.region} · ${d.data.deathHijri}`
          : 'Sünnî Mezhep',
      )
      .attr('y', (d) => d.radius + 25.5)
      .attr('text-anchor', 'middle')
      .attr('font-size', 9.2)
      .attr('font-weight', 500)
      .attr('fill', '#78716C')
      .attr('paint-order', 'stroke')
      .attr('stroke', '#FAF8F3')
      .attr('stroke-width', 3.5)
      .attr('stroke-linejoin', 'round');

    const getPathString = (d: SimLink): string => {
      const s = d.source as SimNode;
      const t = d.target as SimNode;
      const sx = s.x ?? 0;
      const sy = s.y ?? 0;
      const tx = t.x ?? 0;
      const ty = t.y ?? 0;

      // Spread multiple links between the same pair symmetrically; give single directed links a gentle organic curve
      let offset = 0;
      if (d.curveCount === 1) {
        offset = SAHABE_EDGE_META[d.edge.type].directed ? 18 : 0;
      } else {
        const centered = d.curveIndex - (d.curveCount - 1) / 2;
        offset = centered * 32;
      }

      // Ensure canonical sign direction so curves don't collapse on opposite directed edges
      const sign = d.edge.sourceId < d.edge.targetId ? 1 : -1;
      return computeCurvedPath(
        sx,
        sy,
        tx,
        ty,
        s.radius,
        t.radius,
        offset * sign,
        SAHABE_EDGE_META[d.edge.type].directed,
      );
    };

    const updatePositions = () => {
      visibleLinks.attr('d', getPathString);
      hitLinks.attr('d', getPathString);
      nodeGroups.attr('transform', (d) => `translate(${(d.x ?? 0).toFixed(1)},${(d.y ?? 0).toFixed(1)})`);
      labelGroups.attr('transform', (d) => `translate(${(d.x ?? 0).toFixed(1)},${(d.y ?? 0).toFixed(1)})`);
    };

    updatePositions();
    simulation.on('tick', updatePositions);

    svg.on('click', () => {
      setSelectedEdgeId(null);
    });

    return () => {
      simulation.stop();
    };
  }, [
    activeSubgraph,
    activeNode,
    selectedEdgeId,
    edgeFilter,
    egoOnly,
    effectiveShowMadhhabs,
    layoutSeed,
    fullGraph.nodeMap,
  ]);

  const handleZoom = (factor: number) => {
    const svgEl = svgRef.current;
    const zoom = zoomBehaviorRef.current;
    if (!svgEl || !zoom) return;
    d3.select(svgEl).transition().duration(180).call(zoom.scaleBy, factor);
  };

  const handleResetView = () => {
    const svgEl = svgRef.current;
    const zoom = zoomBehaviorRef.current;
    if (svgEl && zoom) {
      d3.select(svgEl).transition().duration(200).call(zoom.transform, d3.zoomIdentity);
    }
    setLayoutSeed((s) => s + 1);
  };

  const handleSaveEdgeAnalysis = (edge: SahabeGraphEdge) => {
    if (!onSaveNetworkNote) return;
    const src = fullGraph.nodeMap.get(edge.sourceId);
    const tgt = fullGraph.nodeMap.get(edge.targetId);
    if (!src || !tgt) return;

    const lines = [
      `İlişki Türü: ${SAHABE_EDGE_META[edge.type].label}`,
      `Bağ Hattı: ${src.label} ${SAHABE_EDGE_META[edge.type].directed ? '→' : '↔'} ${tgt.label}`,
      '',
      `Özet:\n${edge.summary}`,
    ];
    if (edge.debates.length > 0) {
      lines.push(
        '',
        `İlgili Sahâbe İhtilafları (${edge.debates.length}):`,
        ...edge.debates.map((d) => `- ${d.code}: ${d.title} (${d.domain})`),
      );
    }
    if (edge.citedOpinions.length > 0) {
      lines.push(
        '',
        `İlgili Fetvâ Atıfları (${edge.citedOpinions.length}):`,
        ...edge.citedOpinions.slice(0, 8).map(
          (c) => `- ${c.opinion.code} (${c.sahabeName}): ${c.opinion.title}`,
        ),
      );
    }

    onSaveNetworkNote(
      `Alıntı Ağı · ${edge.title}`,
      edge.domains[0] ?? 'Genel Not',
      edge.classicalBasis ?? 'Sahâbe Fikrî Akışkanlık ve Alıntı Ağı',
      lines.join('\n'),
    );
    setSavedNoticeId(edge.id);
    window.setTimeout(() => setSavedNoticeId(null), 2200);
  };

  return (
    <section aria-label="Sahâbe Fikrî Akışkanlık ve Alıntı Ağı" className="space-y-6">
      {/* Header & Filter Controls Card */}
      <div className="bg-white border border-[#E3DDD1] rounded-md p-5 sm:p-6 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-4 border-b border-[#EFEAE0]">
          <div>
            <p className="text-xs font-medium text-[#14532D] flex items-center gap-1.5">
              <GitFork className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>
                D3.js Zorlamalı İlişki Grafiği ·{' '}
                <span className="font-mono tabular-nums">{activeSubgraph.nodes.length}</span> düğüm ·{' '}
                <span className="font-mono tabular-nums">{activeSubgraph.edges.length}</span> ilmî bağ
              </span>
            </p>
            <h2 className="mt-1 font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917] headline-balance">
              Sahâbe Fikrî Akışkanlık ve Alıntı Ağı
            </h2>
            <p className="mt-1.5 text-sm text-[#57534E] max-w-3xl leading-relaxed">
              Müctehid sahâbîler arasındaki <strong>şûrâ ve istişhad akışını</strong>, 30 tarihî
              münazaradan türetilen <strong>fikrî ittifak</strong> ve <strong>ilmî ihtilaf</strong>{' '}
              hatlarını ve{' '}
              {fullGraph.nodes
                .filter((n) => n.kind === 'sahabe')
                .reduce((sum, n) => sum + n.opinionCount, 0)}{' '}
              sahâbe fetvasının <strong>dört Sünnî mezhebe intikalini</strong> etkileşimli ağ
              üzerinde inceleyin.
            </p>
          </div>

          {/* Interactive View Mode Controls */}
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              aria-pressed={effectiveShowMadhhabs}
              onClick={() => {
                if (edgeFilter === 'mezhep-intikali') {
                  setEdgeFilter('Tümü');
                  setShowMadhhabs(false);
                } else {
                  setShowMadhhabs((prev) => !prev);
                }
                setSelectedEdgeId(null);
              }}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                effectiveShowMadhhabs
                  ? 'bg-[#78350F] text-white border-[#78350F]'
                  : 'bg-[#FAF8F3] text-[#1C1917] border-[#D6CEBE] hover:border-[#78350F]'
              }`}
            >
              <Layers className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Mezhep İntikali Halkası</span>
            </button>

            <button
              type="button"
              aria-pressed={egoOnly}
              onClick={() => setEgoOnly((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                egoOnly
                  ? 'bg-[#14532D] text-white border-[#14532D]'
                  : 'bg-white text-[#1C1917] border-[#D6CEBE] hover:border-[#14532D]'
              }`}
            >
              <Focus className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{egoOnly ? 'Odak Ağı: Açık' : 'Seçili Düğüme Odaklan'}</span>
            </button>
          </div>
        </div>

        {/* Row 1: Relationship Type Filter */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div
            role="group"
            aria-label="Bağ türü filtresi"
            className="flex flex-wrap items-center gap-1.5"
          >
            {EDGE_FILTERS.map((rel) => {
              const active = edgeFilter === rel;
              const meta = rel === 'Tümü' ? null : SAHABE_EDGE_META[rel];
              const count = edgeTypeCounts[rel];
              return (
                <button
                  key={rel}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    setEdgeFilter(rel);
                    if (rel === 'mezhep-intikali') setShowMadhhabs(true);
                    setSelectedEdgeId(null);
                  }}
                  className={`inline-flex items-center gap-2 px-3 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#1C1917] text-white border-[#1C1917]'
                      : 'bg-[#FAF8F3] text-[#44403C] border-[#E3DDD1] hover:border-[#14532D] hover:text-[#1C1917]'
                  }`}
                >
                  {meta && (
                    <svg
                      width="18"
                      height="8"
                      viewBox="0 0 18 8"
                      aria-hidden="true"
                      className="shrink-0"
                    >
                      <line
                        x1="0"
                        y1="4"
                        x2={meta.directed ? '13' : '18'}
                        y2="4"
                        stroke={active ? '#FFFFFF' : meta.color}
                        strokeWidth="2"
                        strokeDasharray={meta.strokeDasharray}
                      />
                      {meta.directed && (
                        <polygon
                          points="12,1.5 18,4 12,6.5"
                          fill={active ? '#FFFFFF' : meta.color}
                        />
                      )}
                    </svg>
                  )}
                  <span>{rel === 'Tümü' ? 'Tüm Bağlar' : meta!.shortLabel}</span>
                  <span className="font-mono text-[11px] tabular-nums opacity-75">
                    ({count})
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Row 2: Domain Filter + Region Legend */}
        <div className="pt-3 border-t border-[#EFEAE0] flex flex-wrap items-center justify-between gap-3">
          <div
            className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0"
            role="group"
            aria-label="Fıkıh alanı filtresi"
          >
            <span className="text-xs font-medium text-[#78716C] mr-1 whitespace-nowrap shrink-0">
              Fıkıh Alanı:
            </span>
            {DOMAIN_FILTERS.map((dom) => {
              const active = domainFilter === dom;
              return (
                <button
                  key={dom}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    setDomainFilter(dom);
                    setSelectedEdgeId(null);
                  }}
                  className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#F1EDE4] text-[#14532D] font-semibold'
                      : 'text-[#57534E] hover:bg-[#FAF8F3] hover:text-[#1C1917]'
                  }`}
                >
                  {dom}
                </button>
              );
            })}
          </div>

          {/* Unboxed Clean Legend */}
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-[#57534E]">
            {(Object.entries(REGION_NODE_COLOR) as [SahabeRegion, string][]).map(
              ([region, color]) => (
                <span key={region} className="inline-flex items-center gap-1.5">
                  <span
                    className="w-2.5 h-2.5 rounded-full inline-block shrink-0"
                    style={{ backgroundColor: color }}
                    aria-hidden="true"
                  />
                  <span>{region}</span>
                </span>
              ),
            )}
            {effectiveShowMadhhabs && (
              <span className="inline-flex items-center gap-1.5">
                <span
                  className="w-2.5 h-2.5 rounded-[2px] border-[1.5px] border-[#78350F] bg-white inline-block shrink-0"
                  aria-hidden="true"
                />
                <span>Mezhep</span>
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Main Two-Zone Interactive Stage: 8-Col D3 Force Canvas + 4-Col Archival Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: D3 Force-Directed Graph Canvas */}
        <div className="lg:col-span-8 bg-[#FAF8F3] border border-[#E3DDD1] rounded-md overflow-hidden relative">
          {/* Zoom & Re-layout Controls */}
          <div className="absolute top-3 right-3 z-10 flex items-center gap-1 bg-white/95 border border-[#D6CEBE] rounded-md p-1">
            <button
              type="button"
              onClick={() => handleZoom(1.25)}
              aria-label="Yakınlaştır"
              title="Yakınlaştır"
              className="p-1.5 text-[#44403C] hover:text-[#14532D] hover:bg-[#FAF8F3] rounded cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => handleZoom(0.8)}
              aria-label="Uzaklaştır"
              title="Uzaklaştır"
              className="p-1.5 text-[#44403C] hover:text-[#14532D] hover:bg-[#FAF8F3] rounded cursor-pointer"
            >
              <Minus className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleResetView}
              aria-label="Yerleşimi sıfırla"
              title="Yerleşimi sıfırla"
              className="p-1.5 text-[#44403C] hover:text-[#14532D] hover:bg-[#FAF8F3] rounded cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>

          {/* Quiet Top-Left Canvas Guidance */}
          <div className="absolute top-3 left-3 z-10 pointer-events-none hidden sm:block">
            <p className="text-[11px] text-[#78716C] bg-[#FAF8F3]/90 px-2 py-0.5 rounded">
              Daire içi rakam: fetva sayısı · Düğümleri sürükleyin veya bağlara tıklayın
            </p>
          </div>

          <svg
            ref={svgRef}
            role="img"
            aria-label="Sahâbe görüşleri arası fikrî akışkanlık ve alıntı ağı zorlamalı grafiği"
            className="w-full block select-none h-[480px] sm:h-[560px]"
          />

          {/* Bottom Hover Caption Strip */}
          <div className="border-t border-[#E3DDD1] bg-white px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-[11.5px] text-[#57534E]">
            {hoveredInfo?.kind === 'node' ? (
              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 min-w-0">
                <span className="font-semibold text-[#1C1917]">{hoveredInfo.node.label}</span>
                <span aria-hidden="true">·</span>
                <span>{hoveredInfo.node.subtitle}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums text-[#14532D]">
                  {hoveredInfo.node.kind === 'sahabe'
                    ? `${hoveredInfo.node.opinionCount} fetva · ${hoveredInfo.node.agreementCount} ittifak · ${hoveredInfo.node.debateCount} münazara`
                    : `${hoveredInfo.node.opinionCount} sahâbe içtihadı intikali`}
                </span>
              </div>
            ) : hoveredInfo?.kind === 'edge' ? (
              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 min-w-0">
                <span
                  className="font-semibold shrink-0"
                  style={{ color: SAHABE_EDGE_META[hoveredInfo.edge.type].color }}
                >
                  {SAHABE_EDGE_META[hoveredInfo.edge.type].shortLabel}:
                </span>
                <span className="font-medium text-[#1C1917] shrink-0">
                  {hoveredInfo.source.shortLabel}{' '}
                  {SAHABE_EDGE_META[hoveredInfo.edge.type].directed ? '→' : '↔'}{' '}
                  {hoveredInfo.target.shortLabel}
                </span>
                <span aria-hidden="true">·</span>
                <span className="truncate">{hoveredInfo.edge.title}</span>
              </div>
            ) : (
              <span>
                Bir sahâbî düğümüne tıklayarak ilmî etkileşim ağını, eğri bağ çizgilerine tıklayarak
                ortak münazaraları ve fetvâ atıflarını inceleyin.
              </span>
            )}
          </div>
        </div>

        {/* Right: Archival Inspector Rail (4 cols) */}
        <aside className="lg:col-span-4 bg-white border border-[#E3DDD1] rounded-md p-5 space-y-5">
          {activeEdge ? (
            /* ==================== EDGE DETAIL INSPECTOR ==================== */
            (() => {
              const src = fullGraph.nodeMap.get(activeEdge.sourceId);
              const tgt = fullGraph.nodeMap.get(activeEdge.targetId);
              if (!src || !tgt) return null;
              const meta = SAHABE_EDGE_META[activeEdge.type];
              const isSaved = savedNoticeId === activeEdge.id;

              return (
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-2 pb-3 border-b border-[#EFEAE0]">
                    <div>
                      <p className="text-[11px] font-semibold" style={{ color: meta.color }}>
                        {meta.label}
                      </p>
                      <h3 className="mt-1 font-serif text-xl font-semibold text-[#1C1917] leading-snug">
                        {src.shortLabel} {meta.directed ? '→' : '↔'} {tgt.shortLabel}
                      </h3>
                      <p className="mt-1 text-xs font-medium text-[#44403C]">
                        {activeEdge.title}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedEdgeId(null)}
                      aria-label="Bağ incelemesini kapat"
                      className="p-1 text-[#78716C] hover:text-[#1C1917] cursor-pointer"
                    >
                      <X className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>

                  <p className="text-xs sm:text-[13px] text-[#292524] leading-relaxed">
                    {activeEdge.summary}
                  </p>

                  {activeEdge.domains.length > 0 && (
                    <p className="text-[11px] text-[#57534E]">
                      <strong className="text-[#1C1917]">Fıkıh Alanları: </strong>
                      {activeEdge.domains.join(' · ')}
                    </p>
                  )}

                  {activeEdge.classicalBasis && (
                    <p className="text-[11px] text-[#57534E] flex items-start gap-1.5">
                      <BookOpen className="w-3.5 h-3.5 text-[#78716C] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{activeEdge.classicalBasis}</span>
                    </p>
                  )}

                  {/* Linked Historical Debates on this Edge */}
                  {activeEdge.debates.length > 0 && (
                    <div className="pt-3 border-t border-[#EFEAE0] space-y-2.5">
                      <div className="flex items-baseline justify-between">
                        <h4 className="font-serif text-base font-semibold text-[#1C1917]">
                          {activeEdge.type === 'ittifak'
                            ? 'Ortak Buluşulan İhtilaflar'
                            : 'Karşıt Görüşlü Münazaralar'}
                        </h4>
                        <span className="font-mono text-[11px] text-[#78716C] tabular-nums">
                          {activeEdge.debates.length} mesele
                        </span>
                      </div>
                      <ul className="space-y-2 max-h-[250px] overflow-y-auto pr-1">
                        {activeEdge.debates.map((d) => (
                          <li
                            key={d.id}
                            className="p-3 bg-[#FAF8F3] border border-[#E3DDD1] rounded-md space-y-1.5"
                          >
                            <div className="flex items-center justify-between gap-2 text-[10.5px] text-[#57534E]">
                              <span className="font-mono font-semibold text-[#14532D] tabular-nums">
                                {d.code}
                              </span>
                              <span>{d.domain}</span>
                            </div>
                            <p className="font-serif text-sm font-semibold text-[#1C1917] leading-snug">
                              {d.title}
                            </p>
                            <button
                              type="button"
                              onClick={() => onOpenDebate(d.code)}
                              className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#14532D] hover:underline cursor-pointer"
                            >
                              <span>İhtilaf Dosyasını Aç</span>
                              <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Linked Cited Opinions on this Edge */}
                  {activeEdge.citedOpinions.length > 0 && (
                    <div className="pt-3 border-t border-[#EFEAE0] space-y-2.5">
                      <div className="flex items-baseline justify-between">
                        <h4 className="font-serif text-base font-semibold text-[#1C1917]">
                          İlgili Sahâbe Fetvâları
                        </h4>
                        <span className="font-mono text-[11px] text-[#78716C] tabular-nums">
                          {activeEdge.citedOpinions.length} kayıt
                        </span>
                      </div>
                      <ul className="space-y-2 max-h-[240px] overflow-y-auto pr-1">
                        {activeEdge.citedOpinions.map((item) => (
                          <li
                            key={item.opinion.id}
                            className="p-3 bg-[#FAF8F3] border border-[#E3DDD1] rounded-md space-y-1"
                          >
                            <div className="flex items-center justify-between gap-2 text-[10.5px] text-[#57534E]">
                              <span className="font-mono font-semibold text-[#14532D] tabular-nums">
                                {item.opinion.code}
                              </span>
                              <span>{item.opinion.domain}</span>
                            </div>
                            <p className="font-serif text-sm font-semibold text-[#1C1917] leading-snug">
                              {item.opinion.title}
                            </p>
                            <p className="text-[11px] text-[#57534E] line-clamp-2">
                              {item.opinion.madhhabReflection}
                            </p>
                            <button
                              type="button"
                              onClick={() => onOpenOpinion(item.sahabeId, item.opinion.id)}
                              className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#14532D] hover:underline cursor-pointer pt-0.5"
                            >
                              <span>Fetvâya Git</span>
                              <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Quick Endpoint Navigation + Save Note */}
                  <div className="pt-3 border-t border-[#EFEAE0] flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-[11px]">
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedNodeId(src.id);
                          setSelectedEdgeId(null);
                        }}
                        className="font-medium text-[#1E3A5F] hover:underline cursor-pointer"
                      >
                        {src.shortLabel}
                      </button>
                      <span className="text-[#A8A29E]" aria-hidden="true">
                        /
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedNodeId(tgt.id);
                          setSelectedEdgeId(null);
                        }}
                        className="font-medium text-[#1E3A5F] hover:underline cursor-pointer"
                      >
                        {tgt.shortLabel}
                      </button>
                    </div>

                    {onSaveNetworkNote && (
                      <button
                        type="button"
                        onClick={() => handleSaveEdgeAnalysis(activeEdge)}
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          isSaved
                            ? 'bg-[#14532D] text-white border-[#14532D]'
                            : 'bg-[#FAF8F3] text-[#1C1917] border-[#D6CEBE] hover:border-[#14532D] hover:text-[#14532D]'
                        }`}
                      >
                        {isSaved ? (
                          <>
                            <Check className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Kaydedildi</span>
                          </>
                        ) : (
                          <>
                            <FilePlus2 className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Defterim’e Kaydet</span>
                          </>
                        )}
                      </button>
                    )}
                  </div>
                </div>
              );
            })()
          ) : activeNode ? (
            /* ==================== NODE DETAIL INSPECTOR ==================== */
            <div className="space-y-4">
              <div className="pb-3.5 border-b border-[#EFEAE0]">
                <div className="flex items-baseline justify-between gap-2 text-[11px] text-[#57534E]">
                  <span className="font-medium" style={{ color: activeNode.color }}>
                    {activeNode.kind === 'sahabe'
                      ? `${activeNode.region} İlim Merkezi`
                      : 'Klasik Fıkıh Mezhebi'}
                  </span>
                  <span dir="rtl" lang="ar" className="font-serif text-sm text-[#78716C]">
                    {activeNode.arabicName}
                  </span>
                </div>
                <h3 className="mt-1 font-serif text-xl font-semibold text-[#1C1917] leading-snug">
                  {activeNode.label}
                </h3>
                <p className="mt-0.5 text-xs text-[#57534E]">{activeNode.subtitle}</p>
                <p className="mt-2 text-xs text-[#44403C] leading-relaxed">
                  {activeNode.kind === 'sahabe'
                    ? activeNode.profile?.methodologySummary
                    : activeNode.madhhabId
                      ? MADHHAB_NODE_META[activeNode.madhhabId].description
                      : ''}
                </p>

                {/* Tabular Network Centrality Summary */}
                {activeNode.kind === 'sahabe' ? (
                  <dl className="mt-3 pt-3 border-t border-[#EFEAE0] grid grid-cols-3 gap-2 text-center">
                    <div>
                      <dt className="text-[10.5px] text-[#78716C]">Fetvâ</dt>
                      <dd className="font-mono text-sm font-semibold text-[#1C1917] tabular-nums">
                        {activeNode.opinionCount}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[10.5px] text-[#78716C]">İttifak</dt>
                      <dd className="font-mono text-sm font-semibold text-[#1E3A5F] tabular-nums">
                        {activeNode.agreementCount}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[10.5px] text-[#78716C]">Münazara</dt>
                      <dd className="font-mono text-sm font-semibold text-[#9A3412] tabular-nums">
                        {activeNode.debateCount}
                      </dd>
                    </div>
                  </dl>
                ) : (
                  <p className="mt-2.5 text-xs text-[#14532D] font-mono tabular-nums">
                    {activeNode.opinionCount} sahâbe içtihadıyla doğrudan irtibatlı
                  </p>
                )}

                <div className="mt-3.5 flex flex-wrap items-center gap-2">
                  {activeNode.kind === 'sahabe' && (
                    <button
                      type="button"
                      onClick={() => onOpenSahabe(activeNode.id)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-[#14532D] hover:bg-[#0F3F22] rounded-md transition-colors whitespace-nowrap cursor-pointer"
                    >
                      <span>Profil ve Fetvâları Aç</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => setEgoOnly((prev) => !prev)}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-[#1E3A5F] bg-[#FAF8F3] hover:bg-[#F1EDE4] border border-[#D6CEBE] rounded-md transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <Compass className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{egoOnly ? 'Tüm Ağa Dön' : 'Bağlarını İzole Et'}</span>
                  </button>
                </div>
              </div>

              {/* Connected Nodes & Edges List */}
              <div>
                <div className="flex items-baseline justify-between gap-2 mb-2.5">
                  <h4 className="font-serif text-base font-semibold text-[#1C1917]">
                    Doğrudan İlmî Bağlar
                  </h4>
                  <span className="font-mono text-[11px] text-[#78716C] tabular-nums">
                    {activeNodeEdges.length} bağ
                  </span>
                </div>

                {activeNodeEdges.length === 0 ? (
                  <p className="text-xs text-[#57534E] leading-relaxed">
                    Seçili fıkıh alanı ve bağ türü filtresinde bu düğüme bağlı kayıt bulunmuyor.
                  </p>
                ) : (
                  <ul className="space-y-2 max-h-[300px] overflow-y-auto pr-1">
                    {activeNodeEdges.map((edge) => {
                      const otherId =
                        edge.sourceId === activeNode.id ? edge.targetId : edge.sourceId;
                      const otherNode = fullGraph.nodeMap.get(otherId);
                      if (!otherNode) return null;
                      const meta = SAHABE_EDGE_META[edge.type];
                      const directionArrow = !meta.directed
                        ? '↔'
                        : edge.sourceId === activeNode.id
                          ? '→'
                          : '←';

                      return (
                        <li
                          key={edge.id}
                          className="p-3 bg-[#FAF8F3] border border-[#E3DDD1] hover:border-[#14532D]/60 rounded-md transition-colors space-y-1.5"
                        >
                          <div className="flex items-center justify-between gap-2 text-[10.5px]">
                            <span className="font-semibold" style={{ color: meta.color }}>
                              {meta.shortLabel}
                            </span>
                            <span className="font-mono text-[#78716C] tabular-nums">
                              {edge.debates.length > 0
                                ? `${edge.debates.length} ihtilaf`
                                : edge.citedOpinions.length > 0
                                  ? `${edge.citedOpinions.length} fetva`
                                  : 'İlmî hat'}
                            </span>
                          </div>

                          <button
                            type="button"
                            onClick={() => {
                              setSelectedNodeId(otherNode.id);
                              setSelectedEdgeId(null);
                            }}
                            className="block text-left font-serif text-sm font-semibold text-[#1C1917] hover:text-[#14532D] leading-snug cursor-pointer"
                          >
                            {directionArrow} {otherNode.label}
                          </button>

                          <p className="text-[11px] text-[#57534E] leading-relaxed line-clamp-2">
                            {edge.summary}
                          </p>

                          <div className="pt-0.5 flex items-center justify-between gap-2 text-[11px]">
                            <button
                              type="button"
                              onClick={() => setSelectedEdgeId(edge.id)}
                              className="font-semibold text-[#14532D] hover:underline cursor-pointer whitespace-nowrap"
                            >
                              Bağ Ayrıntısını İncele
                            </button>
                            {otherNode.kind === 'sahabe' && (
                              <button
                                type="button"
                                onClick={() => onOpenSahabe(otherNode.id)}
                                className="inline-flex items-center gap-0.5 text-[#57534E] hover:text-[#1C1917] hover:underline cursor-pointer whitespace-nowrap"
                              >
                                <span>Fetvâlar</span>
                                <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                              </button>
                            )}
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            </div>
          ) : null}
        </aside>
      </div>
    </section>
  );
}
