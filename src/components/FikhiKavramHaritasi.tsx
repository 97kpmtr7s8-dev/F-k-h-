import { useEffect, useMemo, useRef, useState } from 'react';
import * as d3 from 'd3';
import {
  ArrowRight,
  ArrowUpRight,
  Compass,
  Focus,
  Minus,
  Network,
  Plus,
  RotateCcw,
  Search,
  X,
} from 'lucide-react';
import {
  buildFikhiKavramGraph,
  DOMAIN_NODE_COLOR,
  KAVRAM_RELATION_META,
  type KavramEdge,
  type KavramNode,
  type KavramRelationType,
} from '../data/fikhiKavramHaritasiEngine';
import type { FiqhDomain, FiqhMesele } from '../types/fiqh';

interface FikhiKavramHaritasiProps {
  onSelectMesele: (mesele: FiqhMesele) => void;
  onOpenKaide?: (kaideId: string) => void;
  /** When provided, starts focused on this mesele (used in MeseleDetailView embedded mode) */
  initialFocusMeseleId?: string | null;
  mode?: 'full' | 'focused';
}

interface SimNode extends d3.SimulationNodeDatum {
  id: string;
  data: KavramNode;
  radius: number;
  isCenter: boolean;
}

interface SimLink extends d3.SimulationLinkDatum<SimNode> {
  id: string;
  edge: KavramEdge;
}

const DOMAIN_OPTIONS: ('Tümü' | FiqhDomain)[] = [
  'Tümü',
  'İbadet',
  'Muamelat',
  'Aile Hukuku',
  'Miras Hukuku',
  'Usûl & Metodoloji',
  'Güncel Meseleler',
];

const RELATION_OPTIONS: ('Tümü' | KavramRelationType)[] = [
  'Tümü',
  'delil-paydasligi',
  'sebep-benzerligi',
  'ortak-kaide',
  'kavram-kesisimi',
];

const DENSITY_OPTIONS = [
  { id: 28, label: '28 Merkez' },
  { id: 56, label: '56 Mesele' },
  { id: 120, label: 'Tümü (112)' },
] as const;

const DOMAIN_CLUSTER_ANCHOR: Record<FiqhDomain, { x: number; y: number }> = {
  İbadet: { x: 0.22, y: 0.28 },
  Muamelat: { x: 0.78, y: 0.28 },
  'Aile Hukuku': { x: 0.22, y: 0.74 },
  'Miras Hukuku': { x: 0.50, y: 0.78 },
  'Usûl & Metodoloji': { x: 0.50, y: 0.34 },
  'Güncel Meseleler': { x: 0.78, y: 0.74 },
};

function shortTitle(title: string, maxLen = 28): string {
  if (title.length <= maxLen) return title;
  return `${title.slice(0, maxLen - 1).trimEnd()}…`;
}

export function FikhiKavramHaritasi({
  onSelectMesele,
  onOpenKaide,
  initialFocusMeseleId = null,
  mode = 'full',
}: FikhiKavramHaritasiProps) {
  const isEmbedded = mode === 'focused';
  const fullGraph = useMemo(() => buildFikhiKavramGraph(), []);

  const defaultFocusId = useMemo(() => {
    if (initialFocusMeseleId && fullGraph.nodeMap.has(initialFocusMeseleId)) {
      return initialFocusMeseleId;
    }
    const sorted = [...fullGraph.nodes].sort((a, b) => b.degree - a.degree);
    return sorted[0]?.id ?? fullGraph.nodes[0]?.id ?? '';
  }, [fullGraph, initialFocusMeseleId]);

  const [domainFilter, setDomainFilter] = useState<'Tümü' | FiqhDomain>('Tümü');
  const [relationFilter, setRelationFilter] = useState<'Tümü' | KavramRelationType>('Tümü');
  const [nodeCap, setNodeCap] = useState<number>(28);
  const [egoOnly, setEgoOnly] = useState<boolean>(isEmbedded);
  const [selectedNodeId, setSelectedNodeId] = useState<string>(defaultFocusId);
  const [selectedEdgeId, setSelectedEdgeId] = useState<string | null>(null);
  const [hoveredInfo, setHoveredInfo] = useState<
    | { kind: 'node'; node: KavramNode }
    | { kind: 'edge'; edge: KavramEdge; source: KavramNode; target: KavramNode }
    | null
  >(null);
  const [searchText, setSearchText] = useState('');

  const svgRef = useRef<SVGSVGElement | null>(null);
  const zoomBehaviorRef = useRef<d3.ZoomBehavior<SVGSVGElement, unknown> | null>(null);

  // Sync focus when embedded mesele changes
  useEffect(() => {
    if (initialFocusMeseleId && fullGraph.nodeMap.has(initialFocusMeseleId)) {
      setSelectedNodeId(initialFocusMeseleId);
      setSelectedEdgeId(null);
      if (isEmbedded) {
        setEgoOnly(true);
        setDomainFilter('Tümü');
        setRelationFilter('Tümü');
      }
    }
  }, [initialFocusMeseleId, isEmbedded, fullGraph]);

  // Search suggestions for jumping to any of the 100 meseleler
  const searchMatches = useMemo(() => {
    const q = searchText.trim().toLocaleLowerCase('tr');
    if (!q) return [];
    return fullGraph.nodes
      .filter(
        (n) =>
          n.mesele.title.toLocaleLowerCase('tr').includes(q) ||
          n.mesele.code.toLocaleLowerCase('tr').includes(q) ||
          n.mesele.domain.toLocaleLowerCase('tr').includes(q),
      )
      .slice(0, 6);
  }, [fullGraph.nodes, searchText]);

  // Compute active subgraph (nodes + edges) based on filters & ego mode
  const activeSubgraph = useMemo(() => {
    const matchingEdges = fullGraph.edges.filter((e) => {
      if (relationFilter !== 'Tümü' && !e.allTypes.includes(relationFilter)) {
        return false;
      }
      return true;
    });

    if (egoOnly && selectedNodeId && fullGraph.nodeMap.has(selectedNodeId)) {
      const incident = matchingEdges
        .filter((e) => e.sourceId === selectedNodeId || e.targetId === selectedNodeId)
        .slice(0, 14);
      const idSet = new Set<string>([selectedNodeId]);
      for (const e of incident) {
        idSet.add(e.sourceId);
        idSet.add(e.targetId);
      }
      const subNodes = Array.from(idSet)
        .map((id) => fullGraph.nodeMap.get(id))
        .filter((n): n is KavramNode => Boolean(n));
      // Also include inter-neighbor edges for richer clustering (limited for clarity)
      const subEdges = matchingEdges
        .filter((e) => idSet.has(e.sourceId) && idSet.has(e.targetId))
        .slice(0, 32);

      return { nodes: subNodes, edges: subEdges };
    }

    const domainNodes = fullGraph.nodes.filter(
      (n) => domainFilter === 'Tümü' || n.mesele.domain === domainFilter,
    );

    const cappedNodes = [...domainNodes]
      .sort((a, b) => {
        if (a.id === selectedNodeId) return -1;
        if (b.id === selectedNodeId) return 1;
        return b.degree - a.degree;
      })
      .slice(0, domainFilter === 'Tümü' ? nodeCap : domainNodes.length);

    const allowedIds = new Set(cappedNodes.map((n) => n.id));
    const subEdges = matchingEdges.filter(
      (e) => allowedIds.has(e.sourceId) && allowedIds.has(e.targetId),
    );

    return { nodes: cappedNodes, edges: subEdges };
  }, [fullGraph, domainFilter, relationFilter, nodeCap, egoOnly, selectedNodeId]);

  const activeNode = fullGraph.nodeMap.get(selectedNodeId) ?? activeSubgraph.nodes[0] ?? null;

  const activeNodeEdges = useMemo(() => {
    if (!activeNode) return [];
    return fullGraph.edges
      .filter((e) => {
        if (e.sourceId !== activeNode.id && e.targetId !== activeNode.id) return false;
        if (relationFilter !== 'Tümü' && !e.allTypes.includes(relationFilter)) return false;
        return true;
      })
      .sort((a, b) => b.weight - a.weight);
  }, [fullGraph.edges, activeNode, relationFilter]);

  const activeEdge = useMemo(() => {
    if (!selectedEdgeId) return null;
    return fullGraph.edges.find((e) => e.id === selectedEdgeId) ?? null;
  }, [fullGraph.edges, selectedEdgeId]);

  // Render D3.js Interactive Force-Directed Concept Map
  useEffect(() => {
    const svgEl = svgRef.current;
    if (!svgEl) return;

    const width = 820;
    const height = isEmbedded ? 460 : 560;

    const svg = d3.select(svgEl);
    svg.selectAll('*').remove();
    svg.attr('viewBox', `0 0 ${width} ${height}`);

    // Background archival drafting grid lines
    const bgLayer = svg.append('g').attr('class', 'drafting-bg').attr('pointer-events', 'none');
    bgLayer
      .append('line')
      .attr('x1', width / 2)
      .attr('y1', 20)
      .attr('x2', width / 2)
      .attr('y2', height - 20)
      .attr('stroke', '#E8E2D6')
      .attr('stroke-width', 1)
      .attr('stroke-dasharray', '3 5');
    bgLayer
      .append('line')
      .attr('x1', 20)
      .attr('y1', height / 2)
      .attr('x2', width - 20)
      .attr('y2', height / 2)
      .attr('stroke', '#E8E2D6')
      .attr('stroke-width', 1)
      .attr('stroke-dasharray', '3 5');

    const viewport = svg.append('g').attr('class', 'viewport-layer');

    // Zoom & pan
    const zoom = d3
      .zoom<SVGSVGElement, unknown>()
      .scaleExtent([0.45, 2.8])
      .on('zoom', (event) => {
        viewport.attr('transform', event.transform.toString());
      });

    svg.call(zoom);
    zoomBehaviorRef.current = zoom;

    const simNodes: SimNode[] = activeSubgraph.nodes.map((node, idx) => {
      const isCenter = node.id === selectedNodeId;
      const anchor = DOMAIN_CLUSTER_ANCHOR[node.mesele.domain];
      const angle = (idx / Math.max(1, activeSubgraph.nodes.length)) * Math.PI * 2;
      const spread = egoOnly ? (isCenter ? 0 : 165) : 110;
      const baseX = egoOnly ? width / 2 : anchor.x * width;
      const baseY = egoOnly ? height / 2 : anchor.y * height;

      return {
        id: node.id,
        data: node,
        radius: egoOnly
          ? isCenter
            ? 17
            : 11
          : Math.max(7.5, Math.min(14.5, 6.5 + node.degree * 0.65)),
        isCenter,
        x: baseX + Math.cos(angle) * spread,
        y: baseY + Math.sin(angle) * spread,
        ...(egoOnly && isCenter ? { fx: width / 2, fy: height / 2 } : {}),
      };
    });

    const nodeById = new Map(simNodes.map((n) => [n.id, n]));
    const simLinks: SimLink[] = activeSubgraph.edges
      .filter((e) => nodeById.has(e.sourceId) && nodeById.has(e.targetId))
      .map((e) => ({
        id: e.id,
        edge: e,
        source: e.sourceId,
        target: e.targetId,
      }));

    // Build adjacency lookup for hover highlighting
    const adjacency = new Map<string, Set<string>>();
    for (const n of simNodes) adjacency.set(n.id, new Set([n.id]));
    for (const l of simLinks) {
      adjacency.get(l.edge.sourceId)?.add(l.edge.targetId);
      adjacency.get(l.edge.targetId)?.add(l.edge.sourceId);
    }

    const simulation = d3
      .forceSimulation<SimNode>(simNodes)
      .force(
        'link',
        d3
          .forceLink<SimNode, SimLink>(simLinks)
          .id((d) => d.id)
          .distance((d) => (egoOnly ? 165 : Math.max(85, 165 - d.edge.weight * 7)))
          .strength((d) => (egoOnly ? 0.45 : Math.min(0.6, 0.16 + d.edge.weight * 0.03))),
      )
      .force('charge', d3.forceManyBody().strength(egoOnly ? -420 : -240))
      .force('center', d3.forceCenter(width / 2, height / 2))
      .force(
        'collision',
        d3.forceCollide<SimNode>().radius((d) => d.radius + (egoOnly ? 32 : 18)),
      );

    if (!egoOnly && domainFilter === 'Tümü') {
      simulation
        .force(
          'x',
          d3.forceX<SimNode>((d) => DOMAIN_CLUSTER_ANCHOR[d.data.mesele.domain].x * width).strength(0.08),
        )
        .force(
          'y',
          d3.forceY<SimNode>((d) => DOMAIN_CLUSTER_ANCHOR[d.data.mesele.domain].y * height).strength(0.08),
        );
    }

    // Run deterministic warm-up ticks so initial frame renders already organized
    simulation.stop();
    for (let i = 0; i < 120; i += 1) {
      simulation.tick();
    }

    const linkGroup = viewport.append('g').attr('class', 'links-layer');
    const hitLinkGroup = viewport.append('g').attr('class', 'hit-links-layer');
    const nodeGroup = viewport.append('g').attr('class', 'nodes-layer');
    const labelGroup = viewport.append('g').attr('class', 'labels-layer');

    const getEdgeDisplayType = (edge: KavramEdge): KavramRelationType =>
      relationFilter !== 'Tümü' && edge.allTypes.includes(relationFilter)
        ? relationFilter
        : edge.primaryType;

    const visibleLinks = linkGroup
      .selectAll<SVGLineElement, SimLink>('line')
      .data(simLinks)
      .join('line')
      .attr('stroke', (d) => KAVRAM_RELATION_META[getEdgeDisplayType(d.edge)].color)
      .attr(
        'stroke-dasharray',
        (d) => KAVRAM_RELATION_META[getEdgeDisplayType(d.edge)].strokeDasharray ?? null,
      )
      .attr('stroke-width', (d) =>
        d.id === selectedEdgeId
          ? 3.2
          : Math.max(1.2, Math.min(2.8, 0.9 + d.edge.weight * 0.18)),
      )
      .attr('stroke-opacity', (d) => {
        if (selectedEdgeId) return d.id === selectedEdgeId ? 0.95 : 0.18;
        if (selectedNodeId && (d.edge.sourceId === selectedNodeId || d.edge.targetId === selectedNodeId)) {
          return 0.85;
        }
        return egoOnly ? 0.55 : 0.34;
      })
      .attr('pointer-events', 'none');

    // Invisible wide hit targets so clicking any edge is easy
    const hitLinks = hitLinkGroup
      .selectAll<SVGLineElement, SimLink>('line')
      .data(simLinks)
      .join('line')
      .attr('stroke', 'transparent')
      .attr('stroke-width', 12)
      .style('cursor', 'pointer')
      .on('mouseenter', (_, d) => {
        const src = fullGraph.nodeMap.get(d.edge.sourceId);
        const tgt = fullGraph.nodeMap.get(d.edge.targetId);
        if (src && tgt) {
          setHoveredInfo({ kind: 'edge', edge: d.edge, source: src, target: tgt });
        }
        visibleLinks
          .attr('stroke-opacity', (l) => (l.id === d.id ? 1 : 0.14))
          .attr('stroke-width', (l) =>
            l.id === d.id ? 3.5 : Math.max(1.1, Math.min(2.4, 0.9 + l.edge.weight * 0.15)),
          );
      })
      .on('mouseleave', () => {
        setHoveredInfo(null);
        visibleLinks
          .attr('stroke-opacity', (l) => {
            if (selectedEdgeId) return l.id === selectedEdgeId ? 0.95 : 0.18;
            if (
              selectedNodeId &&
              (l.edge.sourceId === selectedNodeId || l.edge.targetId === selectedNodeId)
            ) {
              return 0.85;
            }
            return egoOnly ? 0.55 : 0.34;
          })
          .attr('stroke-width', (l) =>
            l.id === selectedEdgeId
              ? 3.2
              : Math.max(1.2, Math.min(2.8, 0.9 + l.edge.weight * 0.18)),
          );
      })
      .on('click', (event, d) => {
        event.stopPropagation();
        setSelectedEdgeId(d.id);
      });

    const nodeCircles = nodeGroup
      .selectAll<SVGCircleElement, SimNode>('circle')
      .data(simNodes)
      .join('circle')
      .attr('r', (d) => d.radius)
      .attr('fill', (d) => DOMAIN_NODE_COLOR[d.data.mesele.domain])
      .attr('stroke', (d) => (d.id === selectedNodeId ? '#1C1917' : '#FFFFFF'))
      .attr('stroke-width', (d) => (d.id === selectedNodeId ? 3 : 2))
      .style('cursor', 'pointer')
      .on('mouseenter', (_, d) => {
        setHoveredInfo({ kind: 'node', node: d.data });
        const neighbors = adjacency.get(d.id) ?? new Set([d.id]);
        nodeCircles.attr('opacity', (n) => (neighbors.has(n.id) ? 1 : 0.22));
        nodeLabels.attr('opacity', (n) => (neighbors.has(n.id) ? 1 : 0.16));
        visibleLinks.attr('stroke-opacity', (l) =>
          l.edge.sourceId === d.id || l.edge.targetId === d.id ? 0.95 : 0.08,
        );
      })
      .on('mouseleave', () => {
        setHoveredInfo(null);
        nodeCircles.attr('opacity', 1);
        nodeLabels.attr('opacity', 1);
        visibleLinks.attr('stroke-opacity', (l) => {
          if (selectedEdgeId) return l.id === selectedEdgeId ? 0.95 : 0.18;
          if (
            selectedNodeId &&
            (l.edge.sourceId === selectedNodeId || l.edge.targetId === selectedNodeId)
          ) {
            return 0.85;
          }
          return egoOnly ? 0.55 : 0.34;
        });
      })
      .on('click', (event, d) => {
        event.stopPropagation();
        setSelectedNodeId(d.id);
        setSelectedEdgeId(null);
      });

    // Drag nodes smoothly
    const dragBehavior = d3
      .drag<SVGCircleElement, SimNode>()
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
        if (!(egoOnly && d.isCenter)) {
          d.fx = null;
          d.fy = null;
        }
      });

    nodeCircles.call(dragBehavior);

    // Smart Labels: in ego mode label all nodes; in full mode label selected, its direct neighbors, or top hubs
    const directNeighborsOfSelected = adjacency.get(selectedNodeId) ?? new Set<string>();
    const shouldShowLabel = (d: SimNode): boolean => {
      if (egoOnly) return true;
      if (simNodes.length <= 32) return true;
      if (d.id === selectedNodeId || directNeighborsOfSelected.has(d.id)) return true;
      return d.data.degree >= 9;
    };

    const nodeLabels = labelGroup
      .selectAll<SVGTextElement, SimNode>('text')
      .data(simNodes.filter(shouldShowLabel))
      .join('text')
      .text((d) =>
        egoOnly
          ? `${d.data.mesele.code} · ${shortTitle(d.data.mesele.title, d.isCenter ? 32 : 24)}`
          : shortTitle(d.data.mesele.title, d.id === selectedNodeId ? 30 : 20),
      )
      .attr('font-size', (d) => (d.id === selectedNodeId ? 11.5 : 10))
      .attr('font-weight', (d) => (d.id === selectedNodeId ? 600 : 500))
      .attr('fill', (d) => (d.id === selectedNodeId ? '#1C1917' : '#44403C'))
      .attr('text-anchor', 'middle')
      .attr('paint-order', 'stroke')
      .attr('stroke', '#FAF8F3')
      .attr('stroke-width', 3.5)
      .attr('stroke-linejoin', 'round')
      .attr('pointer-events', 'none');

    const updatePositions = () => {
      visibleLinks
        .attr('x1', (d) => (d.source as SimNode).x ?? 0)
        .attr('y1', (d) => (d.source as SimNode).y ?? 0)
        .attr('x2', (d) => (d.target as SimNode).x ?? 0)
        .attr('y2', (d) => (d.target as SimNode).y ?? 0);

      hitLinks
        .attr('x1', (d) => (d.source as SimNode).x ?? 0)
        .attr('y1', (d) => (d.source as SimNode).y ?? 0)
        .attr('x2', (d) => (d.target as SimNode).x ?? 0)
        .attr('y2', (d) => (d.target as SimNode).y ?? 0);

      nodeCircles.attr('cx', (d) => d.x ?? 0).attr('cy', (d) => d.y ?? 0);

      nodeLabels
        .attr('x', (d) => d.x ?? 0)
        .attr('y', (d) => (d.y ?? 0) + d.radius + 13);
    };

    updatePositions();
    simulation.on('tick', updatePositions);

    svg.on('click', () => {
      setSelectedEdgeId(null);
    });

    return () => {
      simulation.stop();
    };
  }, [activeSubgraph, selectedNodeId, selectedEdgeId, relationFilter, domainFilter, egoOnly, isEmbedded, fullGraph.nodeMap]);

  const handleZoom = (factor: number) => {
    const svgEl = svgRef.current;
    const zoom = zoomBehaviorRef.current;
    if (!svgEl || !zoom) return;
    d3.select(svgEl).transition().duration(180).call(zoom.scaleBy, factor);
  };

  const handleResetZoom = () => {
    const svgEl = svgRef.current;
    const zoom = zoomBehaviorRef.current;
    if (!svgEl || !zoom) return;
    d3.select(svgEl).transition().duration(200).call(zoom.transform, d3.zoomIdentity);
  };

  return (
    <section
      aria-label="Fıkhî Kavram Haritası"
      className="space-y-6"
    >
      {/* Header & Controls Bar */}
      <div className="bg-white border border-[#E3DDD1] rounded-md p-5 sm:p-6 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-4 border-b border-[#EFEAE0]">
          <div>
            <div className="flex items-center gap-2 text-xs font-medium text-[#14532D]">
              <Network className="w-3.5 h-3.5" aria-hidden="true" />
              <span>
                D3.js İlişkisel Fıkıh Ağı ·{' '}
                <span className="font-mono tabular-nums">{activeSubgraph.nodes.length}</span> mesele ·{' '}
                <span className="font-mono tabular-nums">{activeSubgraph.edges.length}</span> bağ
              </span>
            </div>
            <h2
              className={
                isEmbedded
                  ? 'mt-1 font-serif text-2xl font-semibold text-[#1C1917]'
                  : 'mt-1 font-serif text-3xl font-semibold text-[#1C1917]'
              }
            >
              Fıkhî Kavram Haritası
            </h2>
            <p className="mt-1 text-sm text-[#57534E] max-w-2xl leading-relaxed">
              Meseleler arasındaki <strong>delil paydaşlığı</strong>,{' '}
              <strong>sebep / illet benzerliği</strong>, <strong>ortak Mecelle kaidesi</strong> ve{' '}
              <strong>kavramsal kesişim</strong> bağlarını etkileşimli ağ üzerinde inceleyin;
              herhangi bir düğüme veya bağ çizgisine tıklayarak fıkhî gerekçesini görün.
            </p>
          </div>

          {!isEmbedded && (
            <div className="relative w-full lg:w-72 shrink-0">
              <Search
                className="w-3.5 h-3.5 text-[#78716C] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                placeholder="Mesele ara ve haritada odakla..."
                className="w-full pl-8 pr-3 py-2 text-xs bg-[#FAF8F3] border border-[#D6CEBE] rounded-md text-[#1C1917] placeholder:text-[#78716C] focus:outline-2 focus:outline-[#14532D]"
              />
              {searchMatches.length > 0 && (
                <ul className="absolute z-30 mt-1 w-full bg-white border border-[#D6CEBE] rounded-md shadow-lg divide-y divide-[#EFEAE0]">
                  {searchMatches.map((node) => (
                    <li key={node.id}>
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedNodeId(node.id);
                          setSelectedEdgeId(null);
                          setDomainFilter('Tümü');
                          setEgoOnly(true);
                          setSearchText('');
                        }}
                        className="w-full text-left px-3 py-2 hover:bg-[#FAF8F3] transition-colors cursor-pointer"
                      >
                        <span className="block font-mono text-[10.5px] text-[#14532D] tabular-nums">
                          {node.mesele.code} · {node.mesele.domain}
                        </span>
                        <span className="block text-xs font-medium text-[#1C1917] truncate">
                          {node.mesele.title}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>

        {/* Relation Type Filter + Domain / Density Controls */}
        <div className="flex flex-col gap-3">
          {/* Row 1: Relationship Type Filter */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div
              role="group"
              aria-label="İlişki türü filtresi"
              className="flex flex-wrap items-center gap-1.5"
            >
              {RELATION_OPTIONS.map((rel) => {
                const active = relationFilter === rel;
                const meta = rel === 'Tümü' ? null : KAVRAM_RELATION_META[rel];
                return (
                  <button
                    key={rel}
                    type="button"
                    aria-pressed={active}
                    onClick={() => {
                      setRelationFilter(rel);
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
                        width="16"
                        height="6"
                        viewBox="0 0 16 6"
                        aria-hidden="true"
                        className="shrink-0"
                      >
                        <line
                          x1="0"
                          y1="3"
                          x2="16"
                          y2="3"
                          stroke={active ? '#FFFFFF' : meta.color}
                          strokeWidth="2.2"
                          strokeDasharray={meta.strokeDasharray}
                        />
                      </svg>
                    )}
                    <span>{rel === 'Tümü' ? 'Tüm İlişkiler' : meta!.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Ego-network focus toggle */}
            {!isEmbedded && (
              <div className="flex flex-wrap items-center gap-2">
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
                  <span>{egoOnly ? 'Odak Ağı: Açık' : 'Seçili Meseleye Odaklan'}</span>
                </button>
              </div>
            )}
          </div>

          {/* Row 2: Domain & Density Filter (Full Mode only when not in egoOnly) */}
          {!isEmbedded && !egoOnly && (
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#EFEAE0]">
              <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Fıkıh alanı">
                {DOMAIN_OPTIONS.map((dom) => {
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
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'bg-[#14532D] text-white border-[#14532D]'
                          : 'bg-white text-[#57534E] border-[#E3DDD1] hover:border-[#14532D] hover:text-[#1C1917]'
                      }`}
                    >
                      {dom !== 'Tümü' && (
                        <span
                          className="w-2 h-2 rounded-sm shrink-0"
                          style={{
                            backgroundColor: active ? '#FFFFFF' : DOMAIN_NODE_COLOR[dom],
                          }}
                          aria-hidden="true"
                        />
                      )}
                      <span>{dom}</span>
                    </button>
                  );
                })}
              </div>

              {domainFilter === 'Tümü' && (
                <div className="inline-flex items-center p-0.5 bg-[#F1EDE4] border border-[#E3DDD1] rounded-md">
                  {DENSITY_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      aria-pressed={nodeCap === opt.id}
                      onClick={() => setNodeCap(opt.id)}
                      className={`px-2.5 py-1 text-[11px] font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        nodeCap === opt.id
                          ? 'bg-white text-[#1C1917] shadow-xs'
                          : 'text-[#57534E] hover:text-[#1C1917]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Main Two-Zone Interactive Stage (8 cols SVG Canvas + 4 cols Inspector Rail) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Interactive D3 Force Canvas */}
        <div className="lg:col-span-8 bg-[#FAF8F3] border border-[#E3DDD1] rounded-md overflow-hidden relative">
          {/* Zoom Controls Overlay */}
          <div className="absolute top-3 right-3 z-10 flex items-center gap-1 bg-white/95 border border-[#D6CEBE] rounded-md p-1">
            <button
              type="button"
              onClick={() => handleZoom(1.25)}
              aria-label="Yakınlaştır"
              className="p-1.5 text-[#44403C] hover:text-[#14532D] hover:bg-[#FAF8F3] rounded cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => handleZoom(0.8)}
              aria-label="Uzaklaştır"
              className="p-1.5 text-[#44403C] hover:text-[#14532D] hover:bg-[#FAF8F3] rounded cursor-pointer"
            >
              <Minus className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleResetZoom}
              aria-label="Görünümü sıfırla"
              className="p-1.5 text-[#44403C] hover:text-[#14532D] hover:bg-[#FAF8F3] rounded cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>

          <svg
            ref={svgRef}
            role="img"
            aria-label="Meseleler arası fıkhî ilişki ağı diyagramı"
            className={`w-full block select-none ${
              isEmbedded ? 'h-[420px] sm:h-[460px]' : 'h-[480px] sm:h-[560px]'
            }`}
          />

          {/* Quiet Floating Hover Readout / Legend Strip */}
          <div className="border-t border-[#E3DDD1] bg-white px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#57534E]">
            {hoveredInfo?.kind === 'node' ? (
              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 min-w-0">
                <span className="font-mono font-semibold text-[#14532D] tabular-nums">
                  {hoveredInfo.node.mesele.code}
                </span>
                <span className="font-semibold text-[#1C1917] truncate">
                  {hoveredInfo.node.mesele.title}
                </span>
                <span aria-hidden="true">·</span>
                <span>{hoveredInfo.node.mesele.domain}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">
                  {hoveredInfo.node.degree} doğrudan bağ
                </span>
              </div>
            ) : hoveredInfo?.kind === 'edge' ? (
              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 min-w-0">
                <span
                  className="font-semibold"
                  style={{ color: KAVRAM_RELATION_META[hoveredInfo.edge.primaryType].color }}
                >
                  {KAVRAM_RELATION_META[hoveredInfo.edge.primaryType].label}:
                </span>
                <span className="text-[#1C1917] font-medium truncate">
                  {hoveredInfo.source.mesele.code} ↔ {hoveredInfo.target.mesele.code}
                </span>
                <span aria-hidden="true">·</span>
                <span className="truncate">{hoveredInfo.edge.explanation}</span>
              </div>
            ) : (
              <span>
                Düğümleri sürükleyebilir, kaydırma tekerleğiyle yakınlaştırabilir, bağ çizgilerine
                tıklayarak ortak delil ve sebepleri inceleyebilirsiniz.
              </span>
            )}
          </div>
        </div>

        {/* Right: Relationship Inspector Rail (4 cols) */}
        <aside className="lg:col-span-4 bg-white border border-[#E3DDD1] rounded-md p-5 space-y-5">
          {activeEdge ? (
            /* ==================== EDGE DETAIL INSPECTOR ==================== */
            (() => {
              const src = fullGraph.nodeMap.get(activeEdge.sourceId);
              const tgt = fullGraph.nodeMap.get(activeEdge.targetId);
              if (!src || !tgt) return null;
              const relMeta = KAVRAM_RELATION_META[activeEdge.primaryType];

              return (
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-2 pb-3 border-b border-[#EFEAE0]">
                    <div>
                      <p className="text-[11px] font-semibold" style={{ color: relMeta.color }}>
                        İki Mesele Arasındaki Fıkhî Bağ · {relMeta.label}
                      </p>
                      <h3 className="mt-1 font-serif text-xl font-semibold text-[#1C1917] leading-snug">
                        {src.mesele.code} ↔ {tgt.mesele.code}
                      </h3>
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

                  {/* Both Endpoints */}
                  <div className="space-y-2">
                    {[src, tgt].map((endpoint) => (
                      <div
                        key={endpoint.id}
                        className="p-3 bg-[#FAF8F3] border border-[#E3DDD1] rounded-md flex items-start justify-between gap-2"
                      >
                        <div className="min-w-0">
                          <span className="block font-mono text-[10.5px] text-[#78716C] tabular-nums">
                            {endpoint.mesele.code} · {endpoint.mesele.domain}
                          </span>
                          <p className="font-serif text-sm font-semibold text-[#1C1917] leading-snug">
                            {endpoint.mesele.title}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onSelectMesele(endpoint.mesele)}
                          className="inline-flex items-center gap-0.5 text-[11px] font-medium text-[#14532D] hover:underline shrink-0 whitespace-nowrap cursor-pointer mt-0.5"
                        >
                          <span>Aç</span>
                          <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                        </button>
                      </div>
                    ))}
                  </div>

                  {/* Shared Evidence */}
                  {activeEdge.sharedEvidence.length > 0 && (
                    <div className="pt-2 border-t border-[#EFEAE0]">
                      <h4 className="text-xs font-semibold text-[#14532D] mb-1.5">
                        Delil Paydaşlığı
                      </h4>
                      <ul className="space-y-1 text-xs text-[#292524]">
                        {activeEdge.sharedEvidence.map((ev) => (
                          <li key={ev} className="leading-relaxed">
                            · {ev}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Shared Causes / Illet */}
                  {activeEdge.sharedCauses.length > 0 && (
                    <div className="pt-2 border-t border-[#EFEAE0]">
                      <h4 className="text-xs font-semibold text-[#1E3A5F] mb-1.5">
                        Sebep / İllet Benzerliği
                      </h4>
                      <ul className="space-y-1 text-xs text-[#292524]">
                        {activeEdge.sharedCauses.map((cs) => (
                          <li key={cs} className="leading-relaxed">
                            · {cs}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Shared Mecelle Kaideleri */}
                  {activeEdge.sharedKaideNumbers.length > 0 && (
                    <div className="pt-2 border-t border-[#EFEAE0]">
                      <h4 className="text-xs font-semibold text-[#9A3412] mb-1.5">
                        Ortak Mecelle Küllî Kaideleri
                      </h4>
                      <div className="flex flex-wrap items-center gap-1.5">
                        {activeEdge.sharedKaideNumbers.map((num) =>
                          onOpenKaide ? (
                            <button
                              key={num}
                              type="button"
                              onClick={() => onOpenKaide(`kaide-${num}`)}
                              className="inline-flex items-center gap-1 px-2 py-1 text-[11px] font-mono tabular-nums text-[#9A3412] bg-[#FAF8F3] hover:bg-[#F1EDE4] border border-[#E3DDD1] rounded transition-colors cursor-pointer"
                            >
                              <span>Madde {num}</span>
                              <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                            </button>
                          ) : (
                            <span
                              key={num}
                              className="font-mono text-xs text-[#9A3412] tabular-nums"
                            >
                              Madde {num}
                            </span>
                          ),
                        )}
                      </div>
                    </div>
                  )}

                  {/* Shared Terms */}
                  {activeEdge.sharedTerms.length > 0 && (
                    <div className="pt-2 border-t border-[#EFEAE0]">
                      <h4 className="text-xs font-semibold text-[#78350F] mb-1">
                        Ortak Fıkhî Istılahlar
                      </h4>
                      <p className="text-xs text-[#44403C] leading-relaxed">
                        {activeEdge.sharedTerms.join(' · ')}
                      </p>
                    </div>
                  )}
                </div>
              );
            })()
          ) : activeNode ? (
            /* ==================== NODE DETAIL INSPECTOR ==================== */
            <div className="space-y-4">
              <div className="pb-3.5 border-b border-[#EFEAE0]">
                <div className="flex items-center justify-between gap-2 text-[11px] text-[#57534E]">
                  <span className="font-mono font-semibold text-[#14532D] tabular-nums">
                    {activeNode.mesele.code}
                  </span>
                  <span>{activeNode.mesele.domain}</span>
                </div>
                <h3 className="mt-1 font-serif text-xl font-semibold text-[#1C1917] leading-snug">
                  {activeNode.mesele.title}
                </h3>
                <p className="mt-1.5 text-xs text-[#57534E] leading-relaxed line-clamp-3">
                  {activeNode.mesele.summary}
                </p>

                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onSelectMesele(activeNode.mesele)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-[#14532D] hover:bg-[#0F3F22] rounded-md transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <span>Meseleyi Detaylı İncele</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                  {!isEmbedded && !egoOnly && (
                    <button
                      type="button"
                      onClick={() => setEgoOnly(true)}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-[#1E3A5F] bg-[#F5F8FC] hover:bg-[#EBF2FA] border border-[#1E3A5F]/25 rounded-md transition-colors whitespace-nowrap cursor-pointer"
                    >
                      <Compass className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Bağlarını İzole Et</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Connected Meseleler List */}
              <div>
                <div className="flex items-baseline justify-between gap-2 mb-2.5">
                  <h4 className="font-serif text-base font-semibold text-[#1C1917]">
                    Doğrudan İlişkili Meseleler
                  </h4>
                  <span className="font-mono text-[11px] text-[#78716C] tabular-nums">
                    {activeNodeEdges.length} bağ
                  </span>
                </div>

                {activeNodeEdges.length === 0 ? (
                  <p className="text-xs text-[#57534E] leading-relaxed">
                    Seçili ilişki filtresiyle bu meseleye ait doğrudan bağ bulunmuyor. “Tüm
                    İlişkiler” seçeneğine dönerek bütün bağları görebilirsiniz.
                  </p>
                ) : (
                  <ul className="space-y-2 max-h-[320px] overflow-y-auto pr-1">
                    {activeNodeEdges.map((edge) => {
                      const otherId =
                        edge.sourceId === activeNode.id ? edge.targetId : edge.sourceId;
                      const otherNode = fullGraph.nodeMap.get(otherId);
                      if (!otherNode) return null;

                      const displayType =
                        relationFilter !== 'Tümü' && edge.allTypes.includes(relationFilter)
                          ? relationFilter
                          : edge.primaryType;
                      const meta = KAVRAM_RELATION_META[displayType];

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
                              {otherNode.mesele.code}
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
                            {otherNode.mesele.title}
                          </button>

                          <p className="text-[11px] text-[#57534E] leading-relaxed line-clamp-2">
                            {edge.explanation}
                          </p>

                          <div className="pt-1 flex items-center justify-between gap-2 text-[11px]">
                            <button
                              type="button"
                              onClick={() => setSelectedEdgeId(edge.id)}
                              className="font-medium text-[#1E3A5F] hover:underline cursor-pointer whitespace-nowrap"
                            >
                              Bağ Gerekçesini Gör
                            </button>
                            <button
                              type="button"
                              onClick={() => onSelectMesele(otherNode.mesele)}
                              className="inline-flex items-center gap-0.5 font-medium text-[#14532D] hover:underline cursor-pointer whitespace-nowrap"
                            >
                              <span>Meseleye Git</span>
                              <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                            </button>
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
