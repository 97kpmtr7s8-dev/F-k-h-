import { useEffect, useRef } from 'react';
import * as d3 from 'd3';
import type {
  ContemporaryCaseModel,
  UsulModelNodeId,
} from '../data/contemporaryFiqhModel';

interface UsulTranslationDiagramProps {
  activeCase: ContemporaryCaseModel;
  activeNodeId: UsulModelNodeId;
  onSelectNode: (nodeId: UsulModelNodeId) => void;
}

interface DiagramNode {
  id: UsulModelNodeId;
  x: number;
  y: number;
  w: number;
  h: number;
  kicker: string;
  title: string;
  subtitle: string;
  accent: string;
}

interface DiagramLink {
  sourceId: UsulModelNodeId;
  targetId: UsulModelNodeId;
  source: [number, number];
  target: [number, number];
}

function truncateText(text: string, maxLen: number): string {
  if (text.length <= maxLen) return text;
  return `${text.slice(0, maxLen - 1).trimEnd()}…`;
}

export function UsulTranslationDiagram({
  activeCase,
  activeNodeId,
  onSelectNode,
}: UsulTranslationDiagramProps) {
  const svgRef = useRef<SVGSVGElement | null>(null);

  useEffect(() => {
    const svgEl = svgRef.current;
    if (!svgEl) return;

    const svg = d3.select(svgEl);
    svg.selectAll('*').remove();

    const width = 920;
    const height = 344;

    const nodes: DiagramNode[] = [
      {
        id: 'tasavvur',
        x: 20,
        y: 112,
        w: 196,
        h: 120,
        kicker: `01 · ${activeCase.code}`,
        title: truncateText(activeCase.label, 24),
        subtitle: 'Teknik Tasavvur ve Tekyîf',
        accent: '#1E3A5F',
      },
      {
        id: 'kiyas',
        x: 288,
        y: 18,
        w: 344,
        h: 66,
        kicker: '02 · KLASİK USÛL I',
        title: 'Analitik Kıyâs ve Tahkîku’l-Menât',
        subtitle: truncateText(activeCase.kiyas.strength, 46),
        accent: '#14532D',
      },
      {
        id: 'maslahat',
        x: 288,
        y: 98,
        w: 344,
        h: 66,
        kicker: '03 · KLASİK USÛL II',
        title: 'Maslahat ve Beş Makâsıd Terazisi',
        subtitle: `Öncelik Basamağı: ${activeCase.maslahat.tier}`,
        accent: '#14532D',
      },
      {
        id: 'orf',
        x: 288,
        y: 178,
        w: 344,
        h: 66,
        kicker: '04 · KLASİK USÛL III',
        title: 'Sahih Örf ve Teğayyür-i Ezmân',
        subtitle: 'Sahih vs. Fâsid Teamül · Mecelle md. 36 & 39',
        accent: '#1E3A5F',
      },
      {
        id: 'denge',
        x: 288,
        y: 258,
        w: 344,
        h: 66,
        kicker: '05 · KLASİK USÛL IV',
        title: 'İstihsan ve Sedd-i Zerâi’ Dengesi',
        subtitle: 'Adalet İstisnası · Sistemik Risk Kalkanı',
        accent: '#9A3412',
      },
      {
        id: 'hukum',
        x: 704,
        y: 112,
        w: 196,
        h: 120,
        kicker: '06 · SENTEZ ÇIKTISI',
        title: 'Mukayyed Fıkhî Hüküm',
        subtitle: 'Teşvik · Şartlı Cevaz · Yasak',
        accent: '#14532D',
      },
    ];

    const byId = new Map(nodes.map((n) => [n.id, n]));
    const entry = byId.get('tasavvur')!;
    const exit = byId.get('hukum')!;
    const middleIds: UsulModelNodeId[] = ['kiyas', 'maslahat', 'orf', 'denge'];

    const links: DiagramLink[] = [];
    for (const midId of middleIds) {
      const mid = byId.get(midId)!;
      links.push({
        sourceId: 'tasavvur',
        targetId: midId,
        source: [entry.x + entry.w, entry.y + entry.h / 2],
        target: [mid.x, mid.y + mid.h / 2],
      });
      links.push({
        sourceId: midId,
        targetId: 'hukum',
        source: [mid.x + mid.w, mid.y + mid.h / 2],
        target: [exit.x, exit.y + exit.h / 2],
      });
    }

    // Subtle drafting grid guide lines (column headers)
    const headerGroup = svg.append('g').attr('aria-hidden', 'true');
    const columnLabels = [
      { x: 118, text: 'GİRİŞ · MODERN OLGU' },
      { x: 460, text: 'KLASİK USÛL TATBİK KÖPRÜSÜ' },
      { x: 802, text: 'ÇIKIŞ · HÜKÜM MİMARİSİ' },
    ];
    headerGroup
      .selectAll('text')
      .data(columnLabels)
      .join('text')
      .attr('x', (d) => d.x)
      .attr('y', 10)
      .attr('text-anchor', 'middle')
      .attr('fill', '#78716C')
      .attr('font-size', '9.5px')
      .attr('font-weight', '600')
      .attr('letter-spacing', '0.08em')
      .text((d) => d.text);

    // Arrowhead marker definitions
    const defs = svg.append('defs');
    defs
      .append('marker')
      .attr('id', 'usul-arrow-muted')
      .attr('viewBox', '0 0 8 8')
      .attr('refX', 7)
      .attr('refY', 4)
      .attr('markerWidth', 6)
      .attr('markerHeight', 6)
      .attr('orient', 'auto')
      .append('path')
      .attr('d', 'M 0 1 L 7 4 L 0 7 z')
      .attr('fill', '#C7BFA9');

    defs
      .append('marker')
      .attr('id', 'usul-arrow-active')
      .attr('viewBox', '0 0 8 8')
      .attr('refX', 7)
      .attr('refY', 4)
      .attr('markerWidth', 6)
      .attr('markerHeight', 6)
      .attr('orient', 'auto')
      .append('path')
      .attr('d', 'M 0 1 L 7 4 L 0 7 z')
      .attr('fill', '#14532D');

    const linkGen = d3
      .linkHorizontal<DiagramLink, [number, number]>()
      .source((d) => d.source)
      .target((d) => d.target);

    const isLinkActive = (l: DiagramLink): boolean => {
      if (activeNodeId === 'tasavvur') return l.sourceId === 'tasavvur';
      if (activeNodeId === 'hukum') return l.targetId === 'hukum';
      return l.sourceId === activeNodeId || l.targetId === activeNodeId;
    };

    // Render connecting curves
    const linksGroup = svg.append('g').attr('fill', 'none');
    linksGroup
      .selectAll('path')
      .data(links)
      .join('path')
      .attr('d', (d) => linkGen(d) ?? '')
      .attr('stroke', (d) => (isLinkActive(d) ? '#14532D' : '#D6CEBE'))
      .attr('stroke-width', (d) => (isLinkActive(d) ? 2.2 : 1.25))
      .attr('stroke-opacity', (d) => (isLinkActive(d) ? 0.95 : 0.75))
      .attr('marker-end', (d) =>
        isLinkActive(d) ? 'url(#usul-arrow-active)' : 'url(#usul-arrow-muted)',
      );

    // Render interactive node cards
    const nodeGroups = svg
      .append('g')
      .selectAll<SVGGElement, DiagramNode>('g')
      .data(nodes)
      .join('g')
      .attr('transform', (d) => `translate(${d.x}, ${d.y})`)
      .attr('role', 'button')
      .attr('tabindex', 0)
      .attr('aria-label', (d) => `${d.title}: ${d.subtitle}`)
      .attr('aria-pressed', (d) => (d.id === activeNodeId ? 'true' : 'false'))
      .style('cursor', 'pointer')
      .on('click', (_event, d) => onSelectNode(d.id))
      .on('keydown', (event: KeyboardEvent, d) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          onSelectNode(d.id);
        }
      });

    nodeGroups
      .append('rect')
      .attr('width', (d) => d.w)
      .attr('height', (d) => d.h)
      .attr('rx', 6)
      .attr('ry', 6)
      .attr('fill', (d) => (d.id === activeNodeId ? '#14532D' : '#FFFFFF'))
      .attr('stroke', (d) => (d.id === activeNodeId ? '#14532D' : '#D6CEBE'))
      .attr('stroke-width', (d) => (d.id === activeNodeId ? 1.8 : 1.1));

    // Top hairline accent strip inside inactive cards (subtle 2px top rule, NOT a thick left bar)
    nodeGroups
      .filter((d) => d.id !== activeNodeId)
      .append('line')
      .attr('x1', 12)
      .attr('x2', (d) => d.w - 12)
      .attr('y1', 1)
      .attr('y2', 1)
      .attr('stroke', (d) => d.accent)
      .attr('stroke-width', 2)
      .attr('stroke-opacity', 0.45);

    // Kicker label
    nodeGroups
      .append('text')
      .attr('x', 14)
      .attr('y', (d) => (d.h > 80 ? 28 : 20))
      .attr('fill', (d) => (d.id === activeNodeId ? '#D1FAE5' : '#78716C'))
      .attr('font-size', '10px')
      .attr('font-family', 'ui-monospace, SFMono-Regular, Menlo, monospace')
      .attr('font-weight', '600')
      .text((d) => d.kicker);

    // Primary node title
    nodeGroups
      .append('text')
      .attr('x', 14)
      .attr('y', (d) => (d.h > 80 ? 58 : 39))
      .attr('fill', (d) => (d.id === activeNodeId ? '#FFFFFF' : '#1C1917'))
      .attr('font-size', (d) => (d.h > 80 ? '14.5px' : '13.5px'))
      .attr('font-family', 'Georgia, "Times New Roman", serif')
      .attr('font-weight', '600')
      .text((d) => d.title);

    // Subtitle / active case signal
    nodeGroups
      .append('text')
      .attr('x', 14)
      .attr('y', (d) => (d.h > 80 ? 82 : 55))
      .attr('fill', (d) => (d.id === activeNodeId ? '#E7F5EC' : '#57534E'))
      .attr('font-size', '11px')
      .text((d) => d.subtitle);

    // Extra footer cue for tall entry/exit nodes
    nodeGroups
      .filter((d) => d.h > 80)
      .append('text')
      .attr('x', 14)
      .attr('y', 104)
      .attr('fill', (d) => (d.id === activeNodeId ? '#A7F3D0' : '#14532D'))
      .attr('font-size', '10.5px')
      .attr('font-weight', '600')
      .text((d) =>
        d.id === 'tasavvur'
          ? `Alan: ${activeCase.category}`
          : 'İncelemek için tıklayın →',
      );

    svg.attr('viewBox', `0 0 ${width} ${height}`);
  }, [activeCase, activeNodeId, onSelectNode]);

  return (
    <div className="bg-[#FAF8F3] border border-[#E3DDD1] rounded-md p-4 sm:p-5">
      <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 mb-3 border-b border-[#E8E2D6]">
        <div>
          <span className="text-xs font-semibold text-[#1C1917]">
            Klasik Usûl → Modern Mesele Uygulama Modeli (İnteraktif Akış Şeması)
          </span>
          <span className="mx-2 text-[#D6CEBE]" aria-hidden="true">
            ·
          </span>
          <span className="text-xs text-[#57534E]">
            Herhangi bir aşamaya tıklayarak o usûl aracının seçili meseleye uygulanışını inceleyin.
          </span>
        </div>
        <span className="font-mono text-[11px] text-[#78716C] tabular-nums">
          {activeCase.code} · D3.js Model
        </span>
      </div>

      <div className="overflow-x-auto">
        <svg
          ref={svgRef}
          className="w-full min-w-[760px] h-auto block select-none"
          role="img"
          aria-label={`${activeCase.title} için klasik usûl uygulama akış şeması`}
        />
      </div>
    </div>
  );
}
