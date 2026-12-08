import { useEffect, useMemo, useRef, useState } from 'react';
import * as d3 from 'd3';
import { ArrowUpRight, Filter, RotateCcw, Scale } from 'lucide-react';
import { MADHHAB_META } from '../data/meseleler';
import {
  buildIhtilafMapAnalytics,
  DOMAIN_ORDER,
  getPairKey,
  SCHOOL_COLORS,
  SCHOOL_ORDER,
  STANCE_META,
  STANCE_ORDER,
  type AnalyzedMesele,
  type StanceCategory,
} from '../data/ihtilafHaritasiEngine';
import type { FiqhDomain, FiqhMesele, IntraMadhhabDispute, MadhhabId } from '../types/fiqh';

type MapLens = 'ag' | 'matris' | 'profil';
type ChordMetric = 'diverge' | 'agree';
type MatrixMetric = 'infirad' | 'men' | 'intra';

type InspectorSelection =
  | { type: 'pair'; a: MadhhabId; b: MadhhabId }
  | { type: 'school'; madhhab: MadhhabId }
  | { type: 'cell'; domain: FiqhDomain; madhhab: MadhhabId }
  | { type: 'stance'; madhhab: MadhhabId; stance: StanceCategory };

interface TooltipState {
  title: string;
  subtitle: string;
  metric: string;
  detail: string;
  x: number;
  y: number;
}

interface MukayeseliIhtilafHaritasiProps {
  meseleler: FiqhMesele[];
  intraDisputes: IntraMadhhabDispute[];
  activeDomain: 'Tümü' | FiqhDomain;
  selectedSchools: MadhhabId[];
  onSelectDomain?: (domain: 'Tümü' | FiqhDomain) => void;
  onFocusSchools?: (schools: MadhhabId[]) => void;
  onSelectMesele: (mesele: FiqhMesele) => void;
  onOpenMeseleInIstisare: (mesele: FiqhMesele) => void;
  onOpenIntraDispute?: (disputeId: string) => void;
}

const DOMAIN_SHORT_LABELS: Record<FiqhDomain, string> = {
  İbadet: 'İbadet',
  Muamelat: 'Muamelat',
  'Aile Hukuku': 'Aile Hukuku',
  'Miras Hukuku': 'Miras',
  'Usûl & Metodoloji': 'Usûl',
  'Güncel Meseleler': 'Güncel',
};

export function MukayeseliIhtilafHaritasi({
  meseleler,
  intraDisputes,
  activeDomain,
  selectedSchools,
  onSelectDomain,
  onFocusSchools,
  onSelectMesele,
  onOpenMeseleInIstisare,
  onOpenIntraDispute,
}: MukayeseliIhtilafHaritasiProps) {
  const [lens, setLens] = useState<MapLens>('ag');
  const [chordMetric, setChordMetric] = useState<ChordMetric>('diverge');
  const [matrixMetric, setMatrixMetric] = useState<MatrixMetric>('infirad');
  const [selection, setSelection] = useState<InspectorSelection | null>(null);
  const [hoveredKey, setHoveredKey] = useState<string | null>(null);
  const [tooltip, setTooltip] = useState<TooltipState | null>(null);
  const [containerWidth, setContainerWidth] = useState<number>(620);

  const canvasWrapRef = useRef<HTMLDivElement | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);

  const analytics = useMemo(
    () => buildIhtilafMapAnalytics(meseleler, intraDisputes),
    [meseleler, intraDisputes],
  );

  // Measure SVG container responsively
  useEffect(() => {
    const el = canvasWrapRef.current;
    if (!el) return;
    const measure = () => {
      const w = Math.max(300, Math.floor(el.getBoundingClientRect().width));
      setContainerWidth(w);
    };
    measure();
    const obs = new ResizeObserver(measure);
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  // Reset custom selection when switching lens so default insight matches the lens
  const handleSwitchLens = (next: MapLens) => {
    setLens(next);
    setSelection(null);
    setHoveredKey(null);
    setTooltip(null);
  };

  // Compute effective selection (always populated with a sensible scholarly focal point)
  const effectiveSelection = useMemo<InspectorSelection>(() => {
    if (selection) return selection;

    if (lens === 'ag') {
      const target =
        chordMetric === 'diverge'
          ? analytics.summary.mostDivergentPair
          : analytics.summary.closestPair;
      if (target) {
        return { type: 'pair', a: target.a, b: target.b };
      }
      return { type: 'pair', a: 'hanefi', b: 'safii' };
    }

    if (lens === 'matris') {
      const cells = analytics.matrixCells;
      let best = cells[0];
      const scoreCell = (c: (typeof cells)[number]) =>
        matrixMetric === 'infirad'
          ? c.soloDivergenceMeseleler.length
          : matrixMetric === 'men'
            ? c.prohibitiveMeseleler.length
            : c.intraDisputes.length;
      for (const cell of cells) {
        if (scoreCell(cell) > scoreCell(best)) {
          best = cell;
        }
      }
      return {
        type: 'cell',
        domain: best?.domain ?? 'İbadet',
        madhhab: best?.madhhab ?? 'hanefi',
      };
    }

    return {
      type: 'stance',
      madhhab: selectedSchools[0] ?? 'hanefi',
      stance: 'Vücûb / İlzam',
    };
  }, [selection, lens, chordMetric, matrixMetric, analytics, selectedSchools]);

  // Draw D3 SVG for the active lens
  useEffect(() => {
    const svgEl = svgRef.current;
    if (!svgEl) return;

    const svg = d3.select(svgEl);
    svg.selectAll('*').remove();

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const dur = prefersReducedMotion ? 0 : 180;

    const moveTooltip = (event: MouseEvent) => {
      const rect = canvasWrapRef.current?.getBoundingClientRect();
      if (!rect) return;
      setTooltip((prev) =>
        prev
          ? {
              ...prev,
              x: event.clientX - rect.left,
              y: event.clientY - rect.top,
            }
          : null,
      );
    };

    const showTooltip = (
      event: MouseEvent,
      payload: Omit<TooltipState, 'x' | 'y'>,
    ) => {
      const rect = canvasWrapRef.current?.getBoundingClientRect();
      const relX = rect ? event.clientX - rect.left : containerWidth / 2;
      const relY = rect ? event.clientY - rect.top : 120;
      setTooltip({ ...payload, x: relX, y: relY });
    };

    // =========================================================================
    // LENS 1: D3 CHORD & RIBBON INTER-MADHHAB DIVERGENCE MAP
    // =========================================================================
    if (lens === 'ag') {
      const width = containerWidth;
      const height = Math.min(440, Math.max(360, Math.round(width * 0.72)));
      const outerRadius = Math.min(width, height) * 0.34;
      const innerRadius = outerRadius - 22;

      svg.attr('viewBox', `0 0 ${width} ${height}`).attr('height', height);

      const defs = svg.append('defs');
      const matrix =
        chordMetric === 'diverge'
          ? analytics.chordDivergenceMatrix
          : analytics.chordAgreementMatrix;

      const totalConnections = matrix.flat().reduce((acc, v) => acc + v, 0);
      if (totalConnections === 0) {
        svg
          .append('text')
          .attr('x', width / 2)
          .attr('y', height / 2)
          .attr('text-anchor', 'middle')
          .attr('fill', '#78716C')
          .style('font-size', '13px')
          .text('Seçili filtrede görselleştirilecek ekol bağlantısı bulunamadı.');
        return;
      }

      const root = svg
        .append('g')
        .attr('transform', `translate(${width / 2},${height / 2})`);

      // Subtle archival compass rings
      root
        .append('circle')
        .attr('r', outerRadius + 10)
        .attr('fill', 'none')
        .attr('stroke', '#EFEAE0')
        .attr('stroke-width', 1)
        .attr('stroke-dasharray', '2 4');

      root
        .append('circle')
        .attr('r', innerRadius - 4)
        .attr('fill', '#FCFBF8')
        .attr('stroke', '#EFEAE0')
        .attr('stroke-width', 1);

      const chordLayout = d3
        .chord()
        .padAngle(0.085)
        .sortSubgroups(d3.descending)
        .sortChords(d3.descending);

      const chords = chordLayout(matrix);

      const arcGen = d3
        .arc<d3.ChordGroup>()
        .innerRadius(innerRadius)
        .outerRadius(outerRadius)
        .cornerRadius(2);

      const ribbonGen = d3
        .ribbon<d3.Chord, d3.ChordSubgroup>()
        .radius(innerRadius - 5);

      // Pair gradients for ribbons
      chords.forEach((ch, idx) => {
        const sA = SCHOOL_ORDER[ch.source.index];
        const sB = SCHOOL_ORDER[ch.target.index];
        const gradId = `chord-grad-${idx}`;
        const aMid = (ch.source.startAngle + ch.source.endAngle) / 2 - Math.PI / 2;
        const bMid = (ch.target.startAngle + ch.target.endAngle) / 2 - Math.PI / 2;

        const grad = defs
          .append('linearGradient')
          .attr('id', gradId)
          .attr('gradientUnits', 'userSpaceOnUse')
          .attr('x1', Math.cos(aMid) * innerRadius)
          .attr('y1', Math.sin(aMid) * innerRadius)
          .attr('x2', Math.cos(bMid) * innerRadius)
          .attr('y2', Math.sin(bMid) * innerRadius);

        grad.append('stop').attr('offset', '0%').attr('stop-color', SCHOOL_COLORS[sA]);
        grad.append('stop').attr('offset', '100%').attr('stop-color', SCHOOL_COLORS[sB]);
      });

      // Ribbons
      const ribbonGroup = root.append('g').attr('class', 'chord-ribbons');

      ribbonGroup
        .selectAll<SVGPathElement, d3.Chord>('path.chord-ribbon')
        .data(chords)
        .join('path')
        .attr('class', 'chord-ribbon')
        .attr('d', (d) => ribbonGen(d) ?? '')
        .attr('fill', (_d, i) => `url(#chord-grad-${i})`)
        .attr('stroke', '#FFFFFF')
        .attr('stroke-width', 0.8)
        .attr('data-pair', (d) =>
          getPairKey(SCHOOL_ORDER[d.source.index], SCHOOL_ORDER[d.target.index]),
        )
        .attr('data-a', (d) => SCHOOL_ORDER[d.source.index])
        .attr('data-b', (d) => SCHOOL_ORDER[d.target.index])
        .attr('tabindex', 0)
        .attr('role', 'button')
        .attr('aria-label', (d) => {
          const a = SCHOOL_ORDER[d.source.index];
          const b = SCHOOL_ORDER[d.target.index];
          const rel = analytics.pairLookup[getPairKey(a, b)];
          const val = chordMetric === 'diverge' ? rel?.divergeCount ?? 0 : rel?.agreeCount ?? 0;
          return `${MADHHAB_META[a].name} ve ${MADHHAB_META[b].name}: ${val} ${
            chordMetric === 'diverge' ? 'ihtilaflı' : 'ittifaklı'
          } mesele`;
        })
        .style('cursor', 'pointer')
        .style('transition', 'opacity 160ms cubic-bezier(0.16, 1, 0.3, 1)')
        .on('mouseenter', function (event, d) {
          const a = SCHOOL_ORDER[d.source.index];
          const b = SCHOOL_ORDER[d.target.index];
          const key = getPairKey(a, b);
          const rel = analytics.pairLookup[key];
          setHoveredKey(key);
          if (rel) {
            const count = chordMetric === 'diverge' ? rel.divergeCount : rel.agreeCount;
            const pct = rel.total > 0 ? Math.round((count / rel.total) * 100) : 0;
            showTooltip(event, {
              title: `${MADHHAB_META[a].name} ↔ ${MADHHAB_META[b].name}`,
              subtitle:
                chordMetric === 'diverge' ? 'Hüküm Ayrışması Ekseni' : 'Hüküm Yakınlığı Ekseni',
              metric: `${count} / ${rel.total} mesele (%${pct})`,
              detail:
                chordMetric === 'diverge'
                  ? 'İki mezhebin hüküm kategorisinde ayrıştığı meseleleri incelemek için tıklayın.'
                  : 'İki mezhebin aynı hüküm kategorisinde buluştuğu meseleleri görmek için tıklayın.',
            });
          }
        })
        .on('mousemove', moveTooltip)
        .on('mouseleave', () => {
          setHoveredKey(null);
          setTooltip(null);
        })
        .on('click', (_event, d) => {
          const a = SCHOOL_ORDER[d.source.index];
          const b = SCHOOL_ORDER[d.target.index];
          setSelection({ type: 'pair', a, b });
        })
        .on('keydown', (event: KeyboardEvent, d) => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            setSelection({
              type: 'pair',
              a: SCHOOL_ORDER[d.source.index],
              b: SCHOOL_ORDER[d.target.index],
            });
          }
        });

      // Outer Madhhab Arcs
      const groupG = root
        .selectAll<SVGGElement, d3.ChordGroup>('g.school-arc-group')
        .data(chords.groups)
        .join('g')
        .attr('class', 'school-arc-group');

      groupG
        .append('path')
        .attr('class', 'school-arc')
        .attr('data-school', (d) => SCHOOL_ORDER[d.index])
        .attr('d', (d) => arcGen(d) ?? '')
        .attr('fill', (d) => SCHOOL_COLORS[SCHOOL_ORDER[d.index]])
        .attr('stroke', '#FFFFFF')
        .attr('stroke-width', 1.5)
        .attr('tabindex', 0)
        .attr('role', 'button')
        .attr('aria-label', (d) => `${MADHHAB_META[SCHOOL_ORDER[d.index]].name} mezhebi profili`)
        .style('cursor', 'pointer')
        .style('transition', 'opacity 160ms cubic-bezier(0.16, 1, 0.3, 1)')
        .on('mouseenter', function (event, d) {
          const m = SCHOOL_ORDER[d.index];
          const prof = analytics.schoolProfiles[m];
          setHoveredKey(`school:${m}`);
          showTooltip(event, {
            title: `${MADHHAB_META[m].name} Mezhebi`,
            subtitle: MADHHAB_META[m].founder,
            metric: `${prof.soloMeseleler.length} tekil ayrışma (infirâd)`,
            detail: `Mezhep içi ihtilaf: ${prof.intraDisputes.length} kayıt. Tüm profili açmak için tıklayın.`,
          });
        })
        .on('mousemove', moveTooltip)
        .on('mouseleave', () => {
          setHoveredKey(null);
          setTooltip(null);
        })
        .on('click', (_event, d) => {
          setSelection({ type: 'school', madhhab: SCHOOL_ORDER[d.index] });
        })
        .on('keydown', (event: KeyboardEvent, d) => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            setSelection({ type: 'school', madhhab: SCHOOL_ORDER[d.index] });
          }
        });

      // Arc Labels positioned cleanly outside each quadrant
      groupG.each(function (d) {
        const g = d3.select(this);
        const m = SCHOOL_ORDER[d.index];
        const midAngle = (d.startAngle + d.endAngle) / 2 - Math.PI / 2;
        const labelR = outerRadius + 24;
        const lx = Math.cos(midAngle) * labelR;
        const ly = Math.sin(midAngle) * labelR;
        const anchor =
          Math.abs(Math.cos(midAngle)) < 0.22
            ? 'middle'
            : Math.cos(midAngle) > 0
              ? 'start'
              : 'end';

        const prof = analytics.schoolProfiles[m];

        g.append('text')
          .attr('x', lx)
          .attr('y', ly - 3)
          .attr('text-anchor', anchor)
          .attr('fill', '#1C1917')
          .style('font-family', 'Cormorant Garamond, Georgia, serif')
          .style('font-size', width < 440 ? '15px' : '18px')
          .style('font-weight', '600')
          .style('pointer-events', 'none')
          .text(MADHHAB_META[m].name);

        g.append('text')
          .attr('x', lx)
          .attr('y', ly + 12)
          .attr('text-anchor', anchor)
          .attr('fill', '#78716C')
          .style('font-family', 'IBM Plex Mono, monospace')
          .style('font-size', '10.5px')
          .style('pointer-events', 'none')
          .text(`${prof.soloMeseleler.length} infirâd`);
      });

      return;
    }

    // =========================================================================
    // LENS 2: D3 DOMAIN × MADHHAB HEATMAP MATRIX
    // =========================================================================
    if (lens === 'matris') {
      const isNarrow = containerWidth < 480;
      const width = containerWidth;
      const height = 370;
      const margin = { top: 44, right: 16, bottom: 24, left: isNarrow ? 94 : 138 };
      const innerW = Math.max(180, width - margin.left - margin.right);
      const innerH = Math.max(200, height - margin.top - margin.bottom);

      svg.attr('viewBox', `0 0 ${width} ${height}`).attr('height', height);
      const root = svg.append('g').attr('transform', `translate(${margin.left},${margin.top})`);

      const xScale = d3
        .scaleBand<MadhhabId>()
        .domain(SCHOOL_ORDER)
        .range([0, innerW])
        .padding(0.1);

      const yScale = d3
        .scaleBand<FiqhDomain>()
        .domain(DOMAIN_ORDER)
        .range([0, innerH])
        .padding(0.12);

      const getVal = (cell: (typeof analytics.matrixCells)[number]) =>
        matrixMetric === 'infirad'
          ? cell.soloDivergenceMeseleler.length
          : matrixMetric === 'men'
            ? cell.prohibitiveMeseleler.length
            : cell.intraDisputes.length;

      const maxVal = Math.max(1, d3.max(analytics.matrixCells, getVal) ?? 1);

      const rampAccent =
        matrixMetric === 'infirad'
          ? '#1E3A5F'
          : matrixMetric === 'men'
            ? '#9A3412'
            : '#14532D';

      const colorScale = d3
        .scaleLinear<string>()
        .domain([0, maxVal])
        .range(['#F7F3EA', rampAccent]);

      // Top column headers (4 madhhabs)
      root
        .selectAll('text.matrix-col-label')
        .data(SCHOOL_ORDER)
        .join('text')
        .attr('class', 'matrix-col-label')
        .attr('x', (m) => (xScale(m) ?? 0) + xScale.bandwidth() / 2)
        .attr('y', -16)
        .attr('text-anchor', 'middle')
        .attr('fill', (m) => SCHOOL_COLORS[m])
        .style('font-family', 'Cormorant Garamond, Georgia, serif')
        .style('font-size', isNarrow ? '14px' : '16.5px')
        .style('font-weight', '600')
        .text((m) => MADHHAB_META[m].name);

      // Left row headers (5 fiqh domains)
      root
        .selectAll('text.matrix-row-label')
        .data(DOMAIN_ORDER)
        .join('text')
        .attr('class', 'matrix-row-label')
        .attr('x', -12)
        .attr('y', (d) => (yScale(d) ?? 0) + yScale.bandwidth() / 2 + 4)
        .attr('text-anchor', 'end')
        .attr('fill', (d) => (activeDomain === d ? '#14532D' : '#292524'))
        .style('font-family', 'Plus Jakarta Sans, sans-serif')
        .style('font-size', isNarrow ? '11px' : '12.5px')
        .style('font-weight', (d) => (activeDomain === d ? '600' : '500'))
        .text((d) => (isNarrow ? DOMAIN_SHORT_LABELS[d] : d));

      // Matrix cells
      const cellGroups = root
        .selectAll<SVGGElement, (typeof analytics.matrixCells)[number]>('g.matrix-cell')
        .data(analytics.matrixCells)
        .join('g')
        .attr('class', 'matrix-cell')
        .attr('data-cell', (c) => `${c.domain}__${c.madhhab}`)
        .attr(
          'transform',
          (c) => `translate(${xScale(c.madhhab) ?? 0},${yScale(c.domain) ?? 0})`,
        )
        .attr('tabindex', 0)
        .attr('role', 'button')
        .attr(
          'aria-label',
          (c) => `${c.domain}, ${MADHHAB_META[c.madhhab].name}: ${getVal(c)} kayıt`,
        )
        .style('cursor', 'pointer')
        .on('mouseenter', (event, c) => {
          const val = getVal(c);
          setHoveredKey(`${c.domain}__${c.madhhab}`);
          const metricLabel =
            matrixMetric === 'infirad'
              ? `${val} tekil ayrışma / ${c.totalMeseleler} mesele`
              : matrixMetric === 'men'
                ? `${val} men’ & ihtiyat / ${c.totalMeseleler} mesele`
                : `${val} mezhep içi ihtilaf kaydı`;
          showTooltip(event, {
            title: `${c.domain} · ${MADHHAB_META[c.madhhab].name}`,
            subtitle:
              matrixMetric === 'infirad'
                ? 'Cumhurdan Tek Başına Ayrışma (İnfirâd)'
                : matrixMetric === 'men'
                  ? 'Men’ / Butlan ve Kerâhet / İhtiyat'
                  : 'Aynı Mezhep İçi İçtihat İhtilafları',
            metric: metricLabel,
            detail: 'Bu kesişimdeki meseleleri sağ panelde incelemek için tıklayın.',
          });
        })
        .on('mousemove', moveTooltip)
        .on('mouseleave', () => {
          setHoveredKey(null);
          setTooltip(null);
        })
        .on('click', (_event, c) => {
          setSelection({ type: 'cell', domain: c.domain, madhhab: c.madhhab });
        })
        .on('keydown', (event: KeyboardEvent, c) => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            setSelection({ type: 'cell', domain: c.domain, madhhab: c.madhhab });
          }
        });

      cellGroups
        .append('rect')
        .attr('class', 'matrix-cell-rect')
        .attr('width', xScale.bandwidth())
        .attr('height', yScale.bandwidth())
        .attr('rx', 4)
        .attr('fill', (c) => colorScale(getVal(c)))
        .attr('stroke', '#E3DDD1')
        .attr('stroke-width', 1)
        .style('transition', 'opacity 150ms cubic-bezier(0.16, 1, 0.3, 1)');

      cellGroups
        .append('text')
        .attr('x', xScale.bandwidth() / 2)
        .attr('y', yScale.bandwidth() / 2 + 1)
        .attr('text-anchor', 'middle')
        .attr('fill', (c) => (getVal(c) / maxVal > 0.52 ? '#FFFFFF' : '#1C1917'))
        .style('font-family', 'IBM Plex Mono, monospace')
        .style('font-size', isNarrow ? '13px' : '15px')
        .style('font-weight', '600')
        .style('pointer-events', 'none')
        .text((c) => String(getVal(c)));

      cellGroups
        .append('text')
        .attr('x', xScale.bandwidth() / 2)
        .attr('y', yScale.bandwidth() / 2 + 16)
        .attr('text-anchor', 'middle')
        .attr('fill', (c) =>
          getVal(c) / maxVal > 0.52 ? 'rgba(255,255,255,0.82)' : '#78716C',
        )
        .style('font-family', 'Plus Jakarta Sans, sans-serif')
        .style('font-size', '10px')
        .style('pointer-events', 'none')
        .text((c) =>
          matrixMetric === 'intra'
            ? 'ihtilaf'
            : c.totalMeseleler > 0
              ? `/ ${c.totalMeseleler}`
              : '—',
        );

      return;
    }

    // =========================================================================
    // LENS 3: D3 100% NORMALIZED STACKED STANCE DISTRIBUTION BY MADHHAB
    // =========================================================================
    const isNarrow = containerWidth < 460;
    const width = containerWidth;
    const height = 330;
    const margin = { top: 20, right: 20, bottom: 38, left: isNarrow ? 74 : 92 };
    const innerW = Math.max(180, width - margin.left - margin.right);
    const innerH = Math.max(180, height - margin.top - margin.bottom);

    svg.attr('viewBox', `0 0 ${width} ${height}`).attr('height', height);
    const root = svg.append('g').attr('transform', `translate(${margin.left},${margin.top})`);

    const rows = SCHOOL_ORDER.map((m) => {
      const prof = analytics.schoolProfiles[m];
      const total = Math.max(1, prof.total);
      return {
        madhhab: m,
        total: prof.total,
        raw: prof.stanceCounts,
        'Vücûb / İlzam': (prof.stanceCounts['Vücûb / İlzam'] / total) * 100,
        'Cevâz / Ruhsat': (prof.stanceCounts['Cevâz / Ruhsat'] / total) * 100,
        'Şartlı / Mukayyed': (prof.stanceCounts['Şartlı / Mukayyed'] / total) * 100,
        'Kerâhet / İhtiyat': (prof.stanceCounts['Kerâhet / İhtiyat'] / total) * 100,
        'Men’ / Butlan': (prof.stanceCounts['Men’ / Butlan'] / total) * 100,
      };
    });

    const yScale = d3
      .scaleBand<MadhhabId>()
      .domain(SCHOOL_ORDER)
      .range([0, innerH])
      .padding(0.28);

    const xScale = d3.scaleLinear().domain([0, 100]).range([0, innerW]);

    // Vertical percentage gridlines
    const xTicks = [0, 25, 50, 75, 100];
    root
      .selectAll('line.prof-grid')
      .data(xTicks)
      .join('line')
      .attr('class', 'prof-grid')
      .attr('x1', (d) => xScale(d))
      .attr('x2', (d) => xScale(d))
      .attr('y1', 0)
      .attr('y2', innerH)
      .attr('stroke', (d) => (d === 0 ? '#D6CEBE' : '#EFEAE0'))
      .attr('stroke-width', 1);

    root
      .append('g')
      .attr('transform', `translate(0,${innerH})`)
      .call(
        d3
          .axisBottom(xScale)
          .tickValues(xTicks)
          .tickFormat((d) => `%${d}`)
          .tickSize(0)
          .tickPadding(10),
      )
      .call((g) => g.select('.domain').attr('stroke', '#D6CEBE'))
      .selectAll('text')
      .attr('fill', '#78716C')
      .style('font-family', 'IBM Plex Mono, monospace')
      .style('font-size', '11px');

    root
      .append('g')
      .call(
        d3
          .axisLeft(yScale)
          .tickFormat((m) => MADHHAB_META[m].name)
          .tickSize(0)
          .tickPadding(12),
      )
      .call((g) => g.select('.domain').remove())
      .selectAll('text')
      .attr('fill', '#1C1917')
      .style('font-family', 'Cormorant Garamond, Georgia, serif')
      .style('font-size', isNarrow ? '14px' : '16.5px')
      .style('font-weight', '600');

    const stackGen = d3
      .stack<(typeof rows)[number], StanceCategory>()
      .keys(STANCE_ORDER);
    const stacked = stackGen(rows);

    const layers = root
      .selectAll<SVGGElement, d3.Series<(typeof rows)[number], StanceCategory>>('g.stance-layer')
      .data(stacked, (d) => d.key)
      .join('g')
      .attr('class', 'stance-layer')
      .attr('fill', (d) => STANCE_META[d.key].color);

    const segs = layers
      .selectAll('g.stance-seg')
      .data((layer) =>
        layer
          .filter((pt) => pt[1] - pt[0] > 0)
          .map((pt) => ({
            stance: layer.key,
            madhhab: pt.data.madhhab,
            x0: pt[0],
            x1: pt[1],
            pct: Math.round(pt[1] - pt[0]),
            rawCount: pt.data.raw[layer.key],
            total: pt.data.total,
          })),
      )
      .join('g')
      .attr('class', 'stance-seg');

    segs
      .append('rect')
      .attr('class', 'stance-rect')
      .attr('data-stance-key', (d) => `${d.madhhab}__${d.stance}`)
      .attr('y', (d) => yScale(d.madhhab) ?? 0)
      .attr('height', yScale.bandwidth())
      .attr('rx', 2)
      .attr('stroke', '#FFFFFF')
      .attr('stroke-width', 1.2)
      .attr('tabindex', 0)
      .attr('role', 'button')
      .attr(
        'aria-label',
        (d) =>
          `${MADHHAB_META[d.madhhab].name}, ${d.stance}: ${d.rawCount} mesele (%${d.pct})`,
      )
      .style('cursor', 'pointer')
      .style('transition', 'opacity 150ms cubic-bezier(0.16, 1, 0.3, 1)')
      .attr('x', prefersReducedMotion ? (d) => xScale(d.x0) : 0)
      .attr(
        'width',
        prefersReducedMotion ? (d) => Math.max(0, xScale(d.x1) - xScale(d.x0)) : 0,
      )
      .on('mouseenter', (event, d) => {
        setHoveredKey(`${d.madhhab}__${d.stance}`);
        showTooltip(event, {
          title: `${MADHHAB_META[d.madhhab].name} · ${d.stance}`,
          subtitle: STANCE_META[d.stance].description,
          metric: `${d.rawCount} / ${d.total} mesele (%${d.pct})`,
          detail: 'Bu hüküm sınıfındaki meseleleri listelemek için tıklayın.',
        });
      })
      .on('mousemove', moveTooltip)
      .on('mouseleave', () => {
        setHoveredKey(null);
        setTooltip(null);
      })
      .on('click', (_event, d) => {
        setSelection({ type: 'stance', madhhab: d.madhhab, stance: d.stance });
      })
      .on('keydown', (event: KeyboardEvent, d) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          setSelection({ type: 'stance', madhhab: d.madhhab, stance: d.stance });
        }
      })
      .transition()
      .duration(dur)
      .ease(d3.easeCubicOut)
      .attr('x', (d) => xScale(d.x0))
      .attr('width', (d) => Math.max(0, xScale(d.x1) - xScale(d.x0)));

    // Inline percentage labels for wide segments
    segs
      .filter((d) => d.x1 - d.x0 >= 11)
      .append('text')
      .attr('x', (d) => xScale(d.x0) + (xScale(d.x1) - xScale(d.x0)) / 2)
      .attr('y', (d) => (yScale(d.madhhab) ?? 0) + yScale.bandwidth() / 2 + 4)
      .attr('text-anchor', 'middle')
      .attr('fill', '#FFFFFF')
      .style('font-family', 'IBM Plex Mono, monospace')
      .style('font-size', '11px')
      .style('font-weight', '500')
      .style('pointer-events', 'none')
      .text((d) => `%${d.pct}`);
  }, [lens, chordMetric, matrixMetric, analytics, containerWidth, activeDomain]);

  // Lightweight highlight sync effect (avoids rebuilding SVG on hover/select)
  useEffect(() => {
    const svgEl = svgRef.current;
    if (!svgEl) return;
    const svg = d3.select(svgEl);

    if (lens === 'ag') {
      svg.selectAll<SVGPathElement, unknown>('path.chord-ribbon').attr('opacity', function () {
        const pairKey = this.getAttribute('data-pair') ?? '';
        const a = this.getAttribute('data-a') as MadhhabId;
        const b = this.getAttribute('data-b') as MadhhabId;

        if (hoveredKey) {
          if (hoveredKey.startsWith('school:')) {
            const targetSchool = hoveredKey.slice(7);
            return a === targetSchool || b === targetSchool ? 0.82 : 0.12;
          }
          return pairKey === hoveredKey ? 0.88 : 0.12;
        }

        if (effectiveSelection.type === 'pair') {
          return pairKey === getPairKey(effectiveSelection.a, effectiveSelection.b) ? 0.85 : 0.2;
        }
        if (effectiveSelection.type === 'school') {
          return a === effectiveSelection.madhhab || b === effectiveSelection.madhhab ? 0.8 : 0.14;
        }
        return 0.6;
      });

      svg.selectAll<SVGPathElement, unknown>('path.school-arc').attr('opacity', function () {
        const m = this.getAttribute('data-school') as MadhhabId;
        if (hoveredKey?.startsWith('school:')) {
          return hoveredKey.slice(7) === m ? 1 : 0.45;
        }
        if (effectiveSelection.type === 'school') {
          return effectiveSelection.madhhab === m ? 1 : 0.48;
        }
        if (effectiveSelection.type === 'pair') {
          return effectiveSelection.a === m || effectiveSelection.b === m ? 1 : 0.55;
        }
        return 0.95;
      });
    } else if (lens === 'matris') {
      svg.selectAll<SVGGElement, unknown>('g.matrix-cell').each(function () {
        const key = this.getAttribute('data-cell') ?? '';
        const selectedKey =
          effectiveSelection.type === 'cell'
            ? `${effectiveSelection.domain}__${effectiveSelection.madhhab}`
            : '';
        const isSelected = key === selectedKey;
        const isHovered = key === hoveredKey;
        d3.select(this)
          .select('rect.matrix-cell-rect')
          .attr('stroke', isSelected || isHovered ? '#1C1917' : '#E3DDD1')
          .attr('stroke-width', isSelected ? 2 : isHovered ? 1.5 : 1);
      });
    } else if (lens === 'profil') {
      svg.selectAll<SVGRectElement, unknown>('rect.stance-rect').attr('opacity', function () {
        const key = this.getAttribute('data-stance-key') ?? '';
        if (hoveredKey) return key === hoveredKey ? 1 : 0.3;
        if (effectiveSelection.type === 'stance') {
          const selKey = `${effectiveSelection.madhhab}__${effectiveSelection.stance}`;
          return key === selKey ? 1 : 0.48;
        }
        return 0.92;
      });
    }
  }, [lens, hoveredKey, effectiveSelection, analytics, containerWidth]);

  // Build synchronized Inspector data
  const inspector = useMemo<{
    kicker: string;
    title: string;
    subtitle: string;
    focusSchools: MadhhabId[];
    focusDomain: FiqhDomain | null;
    meseleItems: AnalyzedMesele[];
    intraItems: IntraMadhhabDispute[];
  }>(() => {
    if (effectiveSelection.type === 'pair') {
      const { a, b } = effectiveSelection;
      const rel = analytics.pairLookup[getPairKey(a, b)];
      const isDiverge = chordMetric === 'diverge';
      const items = isDiverge ? rel?.divergeMeseleler ?? [] : rel?.agreeMeseleler ?? [];
      return {
        kicker: isDiverge ? 'Ekol Çifti · Ayrışma Ekseni' : 'Ekol Çifti · Yakınlık Ekseni',
        title: `${MADHHAB_META[a].name} ↔ ${MADHHAB_META[b].name}`,
        subtitle: isDiverge
          ? `İki mezhebin hüküm sınıfında ayrıştığı ${items.length} / ${rel?.total ?? 0} mesele.`
          : `İki mezhebin aynı hüküm kategorisinde birleştiği ${items.length} / ${rel?.total ?? 0} mesele.`,
        focusSchools: [a, b],
        focusDomain: null,
        meseleItems: items,
        intraItems: [],
      };
    }

    if (effectiveSelection.type === 'school') {
      const m = effectiveSelection.madhhab;
      const prof = analytics.schoolProfiles[m];
      return {
        kicker: 'Mezhep Odaklı İnfirâd Profili',
        title: `${MADHHAB_META[m].name} Mezhebi (${prof.soloMeseleler.length} Tekil Ayrışma)`,
        subtitle: `Diğer üç mezhepten tek başına ayrıştığı (infirâd) meseleler ve ${prof.intraDisputes.length} mezhep içi ihtilaf kaydı.`,
        focusSchools: [m],
        focusDomain: null,
        meseleItems: prof.soloMeseleler,
        intraItems: [],
      };
    }

    if (effectiveSelection.type === 'cell') {
      const { domain, madhhab } = effectiveSelection;
      const cell = analytics.matrixCells.find(
        (c) => c.domain === domain && c.madhhab === madhhab,
      );
      if (matrixMetric === 'intra') {
        return {
          kicker: `Mezhep İçi İhtilaflar · ${domain}`,
          title: `${MADHHAB_META[madhhab].name} · ${cell?.intraDisputes.length ?? 0} İç İhtilaf`,
          subtitle: `${domain} babında ${MADHHAB_META[madhhab].name} müçtehitleri ve rivayetleri arasındaki kayıtlı görüş ayrılıkları.`,
          focusSchools: [madhhab],
          focusDomain: domain,
          meseleItems: [],
          intraItems: cell?.intraDisputes ?? [],
        };
      }
      const items =
        matrixMetric === 'infirad'
          ? cell?.soloDivergenceMeseleler ?? []
          : cell?.prohibitiveMeseleler ?? [];
      return {
        kicker:
          matrixMetric === 'infirad'
            ? `Alan × Mezhep · İnfirâd (Tekil Ayrışma)`
            : `Alan × Mezhep · Men’ ve İhtiyat`,
        title: `${domain} · ${MADHHAB_META[madhhab].name}`,
        subtitle:
          matrixMetric === 'infirad'
            ? `${domain} alanındaki ${cell?.totalMeseleler ?? 0} meseleden ${items.length} adedinde ${MADHHAB_META[madhhab].name} cumhurdan tek başına ayrışır.`
            : `${domain} alanındaki ${cell?.totalMeseleler ?? 0} meseleden ${items.length} adedinde men’, butlan veya kerâhet hükmü öne çıkar.`,
        focusSchools: [madhhab],
        focusDomain: domain,
        meseleItems: items,
        intraItems: [],
      };
    }

    const { madhhab, stance } = effectiveSelection;
    const items = analytics.analyzed.filter((a) => a.stances[madhhab] === stance);
    return {
      kicker: 'Hüküm Profili Kesiti',
      title: `${MADHHAB_META[madhhab].name} · ${stance}`,
      subtitle: `${STANCE_META[stance].description} (${items.length} / ${analytics.analyzed.length} mesele)`,
      focusSchools: [madhhab],
      focusDomain: null,
      meseleItems: items,
      intraItems: [],
    };
  }, [effectiveSelection, analytics, chordMetric, matrixMetric]);

  const tooltipLeft = tooltip
    ? Math.min(Math.max(10, tooltip.x + 14), Math.max(10, containerWidth - 256))
    : 0;
  const tooltipTop = tooltip ? Math.max(8, tooltip.y - 96) : 0;

  return (
    <section
      aria-label="Mukayeseli İhtilaf Haritası"
      className="bg-white border border-[#E3DDD1] rounded-md p-6 sm:p-7"
    >
      {/* Header Row */}
      <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-4 pb-5 border-b border-[#EFEAE0]">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-[#57534E]">
            Mukayeseli Fıkıh Kartografisi · D3.js Mezhepler Arası Dağılım Analizi
          </p>
          <h3 className="mt-1 font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917] leading-snug headline-balance">
            Mukayeseli İhtilaf Haritası
          </h3>
          <p className="mt-1.5 text-sm text-[#57534E] leading-relaxed">
            Dört fıkıh mezhebinin hüküm ayrışma eksenlerini, alan bazlı yoğunluklarını ve tekil
            ayrışma (infirâd) örüntülerini doğrudan arşiv verisinden etkileşimli olarak inceleyin.
          </p>
        </div>

        {/* 3-Lens Segmented Control */}
        <div
          role="tablist"
          aria-label="İhtilaf haritası görünüm modu"
          className="inline-flex items-center p-1 bg-[#F1EDE4] border border-[#E3DDD1] rounded-md self-start xl:self-auto shrink-0 overflow-x-auto max-w-full"
        >
          {(
            [
              { id: 'ag', label: 'Kiriş Ağı (4 Ekol)' },
              { id: 'matris', label: 'Alan × Mezhep Matrisi' },
              { id: 'profil', label: 'Hüküm Profili' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={lens === tab.id}
              onClick={() => handleSwitchLens(tab.id)}
              className={`px-3.5 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                lens === tab.id
                  ? 'bg-white text-[#1C1917] shadow-xs'
                  : 'text-[#57534E] hover:text-[#1C1917]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Archival 4-Metric Ribbon (Unboxed, Hairline Divided, Tabular Numerals) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 border-b border-[#EFEAE0] divide-y lg:divide-y-0 lg:divide-x divide-[#EFEAE0]">
        <div className="py-3.5 pr-4">
          <span className="block text-[11px] font-medium text-[#78716C]">
            Haritadaki Kapsam{activeDomain !== 'Tümü' ? ` · ${activeDomain}` : ''}
          </span>
          <span className="mt-0.5 block font-mono text-lg font-medium text-[#1C1917] tabular-nums">
            {analytics.summary.totalMeseleler} mesele
          </span>
        </div>

        <div className="py-3.5 pl-4 lg:px-4">
          <span className="block text-[11px] font-medium text-[#78716C]">
            En Yüksek Ayrışma Ekseni
          </span>
          <span className="mt-0.5 block text-sm font-semibold text-[#9A3412] tabular-nums">
            {analytics.summary.mostDivergentPair
              ? `${MADHHAB_META[analytics.summary.mostDivergentPair.a].name} ↔ ${
                  MADHHAB_META[analytics.summary.mostDivergentPair.b].name
                } · ${analytics.summary.mostDivergentPair.divergeCount}`
              : '—'}
          </span>
        </div>

        <div className="py-3.5 pr-4 lg:px-4">
          <span className="block text-[11px] font-medium text-[#78716C]">
            En Güçlü Yakınlık Ekseni
          </span>
          <span className="mt-0.5 block text-sm font-semibold text-[#14532D] tabular-nums">
            {analytics.summary.closestPair
              ? `${MADHHAB_META[analytics.summary.closestPair.a].name} ↔ ${
                  MADHHAB_META[analytics.summary.closestPair.b].name
                } · ${analytics.summary.closestPair.agreeCount}`
              : '—'}
          </span>
        </div>

        <div className="py-3.5 pl-4 lg:pl-4">
          <span className="block text-[11px] font-medium text-[#78716C]">
            Tekil Ayrışma (İnfirâd) · İç İhtilaf
          </span>
          <span className="mt-0.5 block font-mono text-lg font-medium text-[#1C1917] tabular-nums">
            {analytics.summary.soloDivergenceCount} / {analytics.summary.intraTotalCount}
          </span>
        </div>
      </div>

      {/* Main Two-Column Cartography + Inspector Split */}
      <div className="pt-6 grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
        {/* Left: D3 Visualization Stage */}
        <div className="lg:col-span-7 min-w-0">
          {/* Lens-specific sub-controls */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#EFEAE0]">
            {lens === 'ag' && (
              <>
                <div className="inline-flex items-center gap-1 p-0.5 bg-[#F9F7F2] border border-[#E3DDD1] rounded">
                  <button
                    type="button"
                    onClick={() => setChordMetric('diverge')}
                    className={`px-2.5 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      chordMetric === 'diverge'
                        ? 'bg-[#1C1917] text-white'
                        : 'text-[#57534E] hover:text-[#1C1917]'
                    }`}
                  >
                    İhtilaf Yoğunluğu
                  </button>
                  <button
                    type="button"
                    onClick={() => setChordMetric('agree')}
                    className={`px-2.5 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      chordMetric === 'agree'
                        ? 'bg-[#14532D] text-white'
                        : 'text-[#57534E] hover:text-[#1C1917]'
                    }`}
                  >
                    İttifak / Yakınlık
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-3 text-xs">
                  {SCHOOL_ORDER.map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setSelection({ type: 'school', madhhab: m })}
                      className="inline-flex items-center gap-1.5 text-[#44403C] hover:text-[#1C1917] cursor-pointer whitespace-nowrap"
                    >
                      <span
                        className="w-2.5 h-2.5 rounded-[2px] shrink-0"
                        style={{ backgroundColor: SCHOOL_COLORS[m] }}
                        aria-hidden="true"
                      />
                      <span
                        className={
                          effectiveSelection.type === 'school' &&
                          effectiveSelection.madhhab === m
                            ? 'font-semibold text-[#1C1917] underline underline-offset-4'
                            : 'font-medium'
                        }
                      >
                        {MADHHAB_META[m].name}
                      </span>
                    </button>
                  ))}
                </div>
              </>
            )}

            {lens === 'matris' && (
              <>
                <div className="inline-flex items-center gap-1 p-0.5 bg-[#F9F7F2] border border-[#E3DDD1] rounded overflow-x-auto max-w-full">
                  {(
                    [
                      { id: 'infirad', label: 'İnfirâd (Tekil Ayrışma)' },
                      { id: 'men', label: 'Men’ & İhtiyat' },
                      { id: 'intra', label: 'Mezhep İçi İhtilaf (100)' },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => {
                        setMatrixMetric(opt.id);
                        setSelection(null);
                      }}
                      className={`px-2.5 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        matrixMetric === opt.id
                          ? 'bg-[#1C1917] text-white'
                          : 'text-[#57534E] hover:text-[#1C1917]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
                <span className="text-[11px] text-[#78716C]">
                  Hücreye tıklayarak ilgili kayıtları açın
                </span>
              </>
            )}

            {lens === 'profil' && (
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs">
                {STANCE_ORDER.map((st) => (
                  <span key={st} className="inline-flex items-center gap-1.5 text-[#44403C]">
                    <span
                      className="w-2.5 h-2.5 rounded-[2px] shrink-0"
                      style={{ backgroundColor: STANCE_META[st].color }}
                      aria-hidden="true"
                    />
                    <span className="font-medium">{st}</span>
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Responsive D3 SVG Canvas */}
          <div ref={canvasWrapRef} className="relative w-full pt-2">
            <svg
              ref={svgRef}
              role="img"
              aria-label="Dört fıkıh mezhebi arası ihtilaf dağılım haritası"
              className="w-full block select-none"
            />

            {tooltip && (
              <div
                role="status"
                className="pointer-events-none absolute z-20 w-[244px] bg-[#1C1917] text-[#F9F7F2] rounded-md px-3.5 py-3 shadow-lg border border-[#292524]"
                style={{ left: tooltipLeft, top: tooltipTop }}
              >
                <p className="text-xs font-semibold text-white">{tooltip.title}</p>
                <p className="mt-0.5 text-[11px] text-[#D6CEBE]">{tooltip.subtitle}</p>
                <p className="mt-2 pt-1.5 border-t border-[#3F3A35] font-mono text-xs text-[#F9F7F2] tabular-nums">
                  {tooltip.metric}
                </p>
                <p className="mt-1 text-[11px] text-[#A8A29E] leading-snug">{tooltip.detail}</p>
              </div>
            )}
          </div>

          {/* Pairwise Quick Matrix Pills (Text-Only Unboxed Grid) under Chord View */}
          {lens === 'ag' && (
            <div className="mt-3 pt-3 border-t border-[#EFEAE0] grid grid-cols-2 sm:grid-cols-3 gap-2">
              {analytics.pairs.map((p) => {
                const isSelected =
                  effectiveSelection.type === 'pair' &&
                  getPairKey(effectiveSelection.a, effectiveSelection.b) === p.key;
                const val = chordMetric === 'diverge' ? p.divergeCount : p.agreeCount;
                const pct = p.total > 0 ? Math.round((val / p.total) * 100) : 0;
                return (
                  <button
                    key={p.key}
                    type="button"
                    onClick={() => setSelection({ type: 'pair', a: p.a, b: p.b })}
                    onMouseEnter={() => setHoveredKey(p.key)}
                    onMouseLeave={() => setHoveredKey(null)}
                    className={`text-left px-3 py-2 rounded border transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#1C1917] text-white border-[#1C1917]'
                        : 'bg-[#F9F7F2] text-[#1C1917] border-[#E3DDD1] hover:border-[#14532D]'
                    }`}
                  >
                    <span className="block text-xs font-medium truncate">
                      {MADHHAB_META[p.a].name} ↔ {MADHHAB_META[p.b].name}
                    </span>
                    <span
                      className={`mt-0.5 block font-mono text-[11px] tabular-nums ${
                        isSelected ? 'text-[#D6CEBE]' : 'text-[#57534E]'
                      }`}
                    >
                      {val} mesele · %{pct}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Right: Synchronized Reading Inspector */}
        <aside
          aria-label="Seçili ihtilaf kesiti inceleme paneli"
          className="lg:col-span-5 bg-[#F9F7F2] border border-[#E3DDD1] rounded-md p-5 flex flex-col"
        >
          <div className="flex items-start justify-between gap-3 pb-3.5 border-b border-[#E3DDD1]">
            <div className="min-w-0">
              <p className="text-[11px] font-medium text-[#14532D]">{inspector.kicker}</p>
              <h4 className="mt-0.5 font-serif text-xl font-semibold text-[#1C1917] leading-snug">
                {inspector.title}
              </h4>
              <p className="mt-1 text-xs text-[#57534E] leading-relaxed">{inspector.subtitle}</p>
            </div>
            {selection && (
              <button
                type="button"
                onClick={() => setSelection(null)}
                title="Varsayılan odak noktasına dön"
                className="p-1.5 text-[#78716C] hover:text-[#1C1917] rounded cursor-pointer shrink-0"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            )}
          </div>

          {/* 1-click Catalog Sync Actions */}
          {(onFocusSchools || (onSelectDomain && inspector.focusDomain)) && (
            <div className="py-2.5 border-b border-[#E3DDD1] flex flex-wrap items-center gap-3">
              {onFocusSchools && inspector.focusSchools.length > 0 && (
                <button
                  type="button"
                  onClick={() => onFocusSchools(inspector.focusSchools)}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#14532D] hover:underline cursor-pointer whitespace-nowrap"
                >
                  <Filter className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>
                    {inspector.focusSchools.map((m) => MADHHAB_META[m].name).join(' & ')} Ekolünü
                    Katalogda Süz
                  </span>
                </button>
              )}
              {onSelectDomain && inspector.focusDomain && activeDomain !== inspector.focusDomain && (
                <button
                  type="button"
                  onClick={() => onSelectDomain(inspector.focusDomain!)}
                  className="text-xs font-medium text-[#1E3A5F] hover:underline cursor-pointer whitespace-nowrap"
                >
                  {inspector.focusDomain} Babına Odaklan
                </button>
              )}
            </div>
          )}

          {/* Matched Records List */}
          <div className="mt-3 max-h-[388px] overflow-y-auto divide-y divide-[#E3DDD1] pr-1">
            {inspector.intraItems.length > 0 ? (
              inspector.intraItems.map((dispute) => (
                <div key={dispute.id} className="py-3 first:pt-1 last:pb-1">
                  <div className="flex items-center justify-between gap-2 text-[11px] text-[#78716C]">
                    <span className="font-mono tabular-nums text-[#14532D] font-medium">
                      {dispute.code}
                    </span>
                    <span className="truncate">{dispute.axis}</span>
                  </div>
                  <p className="mt-1 text-sm font-serif font-semibold text-[#1C1917] leading-snug">
                    {dispute.title}
                  </p>
                  <p className="mt-1 text-xs text-[#57534E] line-clamp-2 leading-relaxed">
                    {dispute.muftaBih}
                  </p>
                  {onOpenIntraDispute && (
                    <button
                      type="button"
                      onClick={() => onOpenIntraDispute(dispute.id)}
                      className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-[#14532D] hover:underline cursor-pointer"
                    >
                      <span>Mezhep İçi Kayda Git</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  )}
                </div>
              ))
            ) : inspector.meseleItems.length === 0 ? (
              <div className="py-10 text-center text-xs text-[#57534E]">
                Bu kesitte eşleşen mesele bulunmamaktadır. Haritada farklı bir ekol veya hücre
                seçebilirsiniz.
              </div>
            ) : (
              inspector.meseleItems.map((item) => {
                const compareSchools =
                  effectiveSelection.type === 'pair'
                    ? [effectiveSelection.a, effectiveSelection.b]
                    : inspector.focusSchools.slice(0, 1);

                return (
                  <div key={item.mesele.id} className="py-3 first:pt-1 last:pb-1">
                    <div className="flex items-center justify-between gap-2 text-[11px] text-[#78716C]">
                      <span className="font-mono tabular-nums text-[#14532D] font-medium">
                        {item.mesele.code}
                      </span>
                      <span>
                        {item.mesele.domain} · {item.divergenceLevel}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectMesele(item.mesele)}
                      className="mt-1 text-left font-serif text-[16px] font-semibold text-[#1C1917] hover:text-[#14532D] transition-colors leading-snug cursor-pointer"
                    >
                      {item.mesele.title}
                    </button>

                    <div className="mt-1.5 space-y-1">
                      {compareSchools.map((mId) => {
                        const st = item.stances[mId];
                        return (
                          <p
                            key={mId}
                            className="text-xs text-[#44403C] leading-snug flex items-baseline gap-1.5"
                          >
                            <span
                              className="font-semibold shrink-0"
                              style={{ color: SCHOOL_COLORS[mId] }}
                            >
                              {MADHHAB_META[mId].name}:
                            </span>
                            <span className="font-mono text-[10.5px] text-[#78716C] shrink-0">
                              [{STANCE_META[st].shortLabel}]
                            </span>
                            <span className="truncate">
                              {item.mesele.opinions[mId].rulingSummary}
                            </span>
                          </p>
                        );
                      })}
                    </div>

                    <div className="mt-2 flex items-center gap-4">
                      <button
                        type="button"
                        onClick={() => onSelectMesele(item.mesele)}
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#14532D] hover:underline cursor-pointer whitespace-nowrap"
                      >
                        <span>Meseleyi İncele</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onOpenMeseleInIstisare(item.mesele)}
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#1E3A5F] hover:underline cursor-pointer whitespace-nowrap"
                      >
                        <Scale className="w-3 h-3" aria-hidden="true" />
                        <span>İstişare</span>
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </aside>
      </div>

      {/* Archival Figure Caption */}
      <p className="mt-5 pt-3.5 border-t border-[#EFEAE0] text-xs font-serif italic text-[#78716C] flex flex-wrap items-center justify-between gap-2">
        <span>
          Şekil — {analytics.summary.totalMeseleler} mukayeseli fıkıh meselesi ile{' '}
          {analytics.summary.intraTotalCount} mezhep içi ihtilafın dört mezhep ve beş hüküm sınıfı
          üzerindeki dağılım haritası.
        </span>
        <span className="not-italic font-sans text-[11px] text-[#78716C]">
          Kirişlere, ekol yaylarına veya matris hücrelerine tıklayarak ilgili meseleleri açın.
        </span>
      </p>
    </section>
  );
}
