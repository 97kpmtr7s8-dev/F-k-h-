import { useEffect, useMemo, useRef, useState } from 'react';
import * as d3 from 'd3';
import type { ClassicalWork, LibraryEra } from '../types/fiqh';

type GroupingMode = 'century' | 'era';
type MadhhabKey = ClassicalWork['madhhab'];

interface FiqhDistributionChartProps {
  works: ClassicalWork[];
  activeMadhhab: 'Tümü' | MadhhabKey;
  activeEra: 'Tümü' | LibraryEra;
  onSelectMadhhab: (madhhab: 'Tümü' | MadhhabKey) => void;
  onSelectEra: (era: 'Tümü' | LibraryEra) => void;
}

interface BucketMeta {
  id: string;
  label: string;
  sublabel: string;
  eraValue?: LibraryEra;
}

interface TooltipData {
  bucketLabel: string;
  bucketSublabel: string;
  madhhab: MadhhabKey;
  count: number;
  bucketTotal: number;
  titles: string[];
  x: number;
  y: number;
}

const MADHHAB_ORDER: MadhhabKey[] = [
  'Kur’ân / Tefsir',
  'Hadis / Sünnet',
  'Hanefî',
  'Şâfiî',
  'Mâlikî',
  'Hanbelî',
  'Usûl / Müşterek',
  'Osmanlı Kanunlaştırma',
  'Mukayeseli / Çağdaş',
];

const MADHHAB_COLORS: Record<MadhhabKey, string> = {
  'Kur’ân / Tefsir': '#3F6212',
  'Hadis / Sünnet': '#0369A1',
  Hanefî: '#14532D',
  Şâfiî: '#1E3A5F',
  Mâlikî: '#92400E',
  Hanbelî: '#9A3412',
  'Usûl / Müşterek': '#475569',
  'Osmanlı Kanunlaştırma': '#6B213E',
  'Mukayeseli / Çağdaş': '#0F766E',
};

const CENTURY_BUCKETS: BucketMeta[] = [
  { id: 'h-2-3', label: 'H. 1–4. Asır', sublabel: 'M. 7–10. yy · Vahiy, Tedvîn & Kuruluş' },
  { id: 'h-5-6', label: 'H. 5–6. Asır', sublabel: 'M. 11–12. yy · Sistemleşme' },
  { id: 'h-7-8', label: 'H. 7–8. Asır', sublabel: 'M. 13–14. yy · Tahrîr & Makâsıd' },
  { id: 'h-9-11', label: 'H. 9–11. Asır', sublabel: 'M. 15–17. yy · Büyük Şerhler' },
  { id: 'h-13-14', label: 'H. 13–14. Asır', sublabel: 'M. 19. yy · Hâşiye & Kanun' },
  { id: 'm-20', label: '20. Yüzyıl', sublabel: '1900–1979 · Modern Derleme' },
  { id: 'm-20-21', label: '20–21. Yüzyıl', sublabel: '1980–Günümüz · Çağdaş' },
];

const ERA_BUCKETS: BucketMeta[] = [
  {
    id: 'klasik',
    label: 'Klasik Dönem',
    sublabel: 'H. 1–14. Asır · Temel Kaynaklar & Kanunlaştırma',
    eraValue: 'Klasik',
  },
  {
    id: 'modern',
    label: 'Modern Dönem',
    sublabel: '20–21. Yüzyıl · Çağdaş Akademik Telif',
    eraValue: 'Modern',
  },
];

function resolveCenturyBucket(work: ClassicalWork): string {
  if (work.era === 'Modern') {
    if (work.centuryHijri.includes('21')) return 'm-20-21';
    if (work.publicationYear && work.publicationYear >= 1974) return 'm-20-21';
    return 'm-20';
  }
  if (work.deathHijri !== undefined) {
    if (work.deathHijri <= 400) return 'h-2-3';
    if (work.deathHijri <= 600) return 'h-5-6';
    if (work.deathHijri <= 800) return 'h-7-8';
    if (work.deathHijri <= 1150) return 'h-9-11';
    return 'h-13-14';
  }
  if (work.deathMiladi !== undefined) {
    if (work.deathMiladi <= 1010) return 'h-2-3';
    if (work.deathMiladi <= 1200) return 'h-5-6';
    if (work.deathMiladi <= 1400) return 'h-7-8';
    if (work.deathMiladi <= 1700) return 'h-9-11';
    return 'h-13-14';
  }
  if (work.centuryHijri.includes('1.') || work.centuryHijri.includes('2.')) {
    return 'h-2-3';
  }
  return 'h-7-8';
}

function resolveEraBucket(work: ClassicalWork): string {
  return work.era === 'Modern' ? 'modern' : 'klasik';
}

export function FiqhDistributionChart({
  works,
  activeMadhhab,
  activeEra,
  onSelectMadhhab,
  onSelectEra,
}: FiqhDistributionChartProps) {
  const [grouping, setGrouping] = useState<GroupingMode>('century');
  const [hoveredMadhhab, setHoveredMadhhab] = useState<MadhhabKey | null>(null);
  const [tooltip, setTooltip] = useState<TooltipData | null>(null);
  const [containerWidth, setContainerWidth] = useState<number>(840);

  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);

  // Latest filter values & callbacks for D3 click handlers without rebuilding SVG
  const filterRef = useRef({
    activeMadhhab,
    activeEra,
    onSelectMadhhab,
    onSelectEra,
  });
  filterRef.current = {
    activeMadhhab,
    activeEra,
    onSelectMadhhab,
    onSelectEra,
  };

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;
    const updateWidth = () => {
      const next = Math.max(320, Math.floor(el.getBoundingClientRect().width));
      setContainerWidth(next);
    };
    updateWidth();
    const observer = new ResizeObserver(updateWidth);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const buckets = grouping === 'century' ? CENTURY_BUCKETS : ERA_BUCKETS;

  const { rows, cellWorks, schoolTotals, presentSchools } = useMemo(() => {
    const bucketMap = new Map<string, Record<MadhhabKey, number>>();
    const worksMap = new Map<string, ClassicalWork[]>();
    const totals: Record<MadhhabKey, number> = {
      'Kur’ân / Tefsir': 0,
      'Hadis / Sünnet': 0,
      Hanefî: 0,
      Şâfiî: 0,
      Mâlikî: 0,
      Hanbelî: 0,
      'Usûl / Müşterek': 0,
      'Osmanlı Kanunlaştırma': 0,
      'Mukayeseli / Çağdaş': 0,
    };

    for (const b of buckets) {
      bucketMap.set(b.id, {
        'Kur’ân / Tefsir': 0,
        'Hadis / Sünnet': 0,
        Hanefî: 0,
        Şâfiî: 0,
        Mâlikî: 0,
        Hanbelî: 0,
        'Usûl / Müşterek': 0,
        'Osmanlı Kanunlaştırma': 0,
        'Mukayeseli / Çağdaş': 0,
      });
    }

    for (const w of works) {
      const bucketId = grouping === 'century' ? resolveCenturyBucket(w) : resolveEraBucket(w);
      const record = bucketMap.get(bucketId);
      if (record) {
        record[w.madhhab] += 1;
        totals[w.madhhab] += 1;
      }
      const key = `${bucketId}__${w.madhhab}`;
      const existing = worksMap.get(key) ?? [];
      existing.push(w);
      worksMap.set(key, existing);
    }

    const activeSchools = MADHHAB_ORDER.filter((m) => totals[m] > 0);
    const builtRows = buckets.map((b) => {
      const counts = bucketMap.get(b.id)!;
      const total = MADHHAB_ORDER.reduce((acc, m) => acc + counts[m], 0);
      return {
        bucket: b,
        total,
        ...counts,
      };
    });

    return {
      rows: builtRows,
      cellWorks: worksMap,
      schoolTotals: totals,
      presentSchools: activeSchools,
    };
  }, [works, buckets, grouping]);

  // Effect 1: Render D3 chart geometry when data, grouping mode, or width changes
  useEffect(() => {
    const svgEl = svgRef.current;
    if (!svgEl) return;

    const svg = d3.select(svgEl);
    svg.selectAll('*').remove();

    const isNarrow = containerWidth < 600;
    const height = grouping === 'century' ? (isNarrow ? 270 : 290) : 220;
    const margin =
      grouping === 'century'
        ? { top: 24, right: 20, bottom: isNarrow ? 58 : 48, left: 38 }
        : { top: 20, right: 36, bottom: 34, left: isNarrow ? 108 : 136 };

    const innerWidth = Math.max(120, containerWidth - margin.left - margin.right);
    const innerHeight = Math.max(100, height - margin.top - margin.bottom);

    svg.attr('viewBox', `0 0 ${containerWidth} ${height}`).attr('height', height);

    const root = svg
      .append('g')
      .attr('transform', `translate(${margin.left},${margin.top})`);

    const stackGenerator = d3
      .stack<(typeof rows)[number], MadhhabKey>()
      .keys(MADHHAB_ORDER);

    const stackedSeries = stackGenerator(rows);
    const maxTotal = Math.max(1, d3.max(rows, (r) => r.total) ?? 1);
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (grouping === 'century') {
      const xScale = d3
        .scaleBand<string>()
        .domain(rows.map((r) => r.bucket.id))
        .range([0, innerWidth])
        .padding(isNarrow ? 0.28 : 0.36);

      const yScale = d3
        .scaleLinear()
        .domain([0, maxTotal + (maxTotal <= 4 ? 1 : 0)])
        .nice()
        .range([innerHeight, 0]);

      const yTicks = yScale.ticks(Math.min(6, maxTotal + 1)).filter((t) => Number.isInteger(t));

      // Subtle archival horizontal gridlines
      root
        .append('g')
        .selectAll('line')
        .data(yTicks)
        .join('line')
        .attr('x1', 0)
        .attr('x2', innerWidth)
        .attr('y1', (d) => yScale(d))
        .attr('y2', (d) => yScale(d))
        .attr('stroke', (d) => (d === 0 ? '#D6CEBE' : '#EFEAE0'))
        .attr('stroke-width', 1);

      // Left axis (integer work counts)
      const yAxis = d3
        .axisLeft(yScale)
        .tickValues(yTicks)
        .tickFormat((d) => String(d))
        .tickSize(0)
        .tickPadding(10);

      root
        .append('g')
        .call(yAxis)
        .call((g) => g.select('.domain').remove())
        .selectAll('text')
        .attr('fill', '#78716C')
        .style('font-family', 'IBM Plex Mono, monospace')
        .style('font-size', '11px');

      // Bottom axis (centuries)
      const xAxis = d3
        .axisBottom(xScale)
        .tickFormat((id) => rows.find((r) => r.bucket.id === id)?.bucket.label ?? id)
        .tickSize(0)
        .tickPadding(12);

      const xAxisG = root
        .append('g')
        .attr('transform', `translate(0,${innerHeight})`)
        .call(xAxis)
        .call((g) => g.select('.domain').attr('stroke', '#D6CEBE'));

      xAxisG
        .selectAll('text')
        .attr('fill', '#44403C')
        .style('font-family', 'Plus Jakarta Sans, sans-serif')
        .style('font-size', isNarrow ? '10px' : '11.5px')
        .style('font-weight', '500')
        .attr('transform', isNarrow ? 'rotate(-18)' : null)
        .style('text-anchor', isNarrow ? 'end' : 'middle');

      // Stacked bars
      const layerGroups = root
        .selectAll<SVGGElement, d3.Series<(typeof rows)[number], MadhhabKey>>('g.madhhab-layer')
        .data(stackedSeries, (d) => d.key)
        .join('g')
        .attr('class', 'madhhab-layer')
        .attr('fill', (d) => MADHHAB_COLORS[d.key]);

      layerGroups
        .selectAll('rect')
        .data((layer) =>
          layer
            .filter((point) => point[1] - point[0] > 0)
            .map((point) => ({
              school: layer.key,
              eraValue: point.data.bucket.eraValue,
              y0: point[0],
              y1: point[1],
              row: point.data,
            })),
        )
        .join('rect')
        .attr('class', 'fiqh-bar-segment')
        .attr('data-school', (d) => d.school)
        .attr('x', (d) => xScale(d.row.bucket.id) ?? 0)
        .attr('width', xScale.bandwidth())
        .attr('rx', 2)
        .attr('stroke', '#FFFFFF')
        .attr('stroke-width', 1)
        .style('cursor', 'pointer')
        .style('transition', 'opacity 150ms cubic-bezier(0.16, 1, 0.3, 1)')
        .attr('y', prefersReducedMotion ? (d) => yScale(d.y1) : innerHeight)
        .attr(
          'height',
          prefersReducedMotion ? (d) => Math.max(0, yScale(d.y0) - yScale(d.y1)) : 0,
        )
        .on('mouseenter', function (event, d) {
          const rect = wrapperRef.current?.getBoundingClientRect();
          const relX = rect ? event.clientX - rect.left : (xScale(d.row.bucket.id) ?? 0) + margin.left;
          const relY = rect ? event.clientY - rect.top : yScale(d.y1) + margin.top;
          const matched = cellWorks.get(`${d.row.bucket.id}__${d.school}`) ?? [];
          setHoveredMadhhab(d.school);
          setTooltip({
            bucketLabel: d.row.bucket.label,
            bucketSublabel: d.row.bucket.sublabel,
            madhhab: d.school,
            count: d.y1 - d.y0,
            bucketTotal: d.row.total,
            titles: matched.map((w) => w.title),
            x: relX,
            y: relY,
          });
        })
        .on('mousemove', function (event) {
          const rect = wrapperRef.current?.getBoundingClientRect();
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
        })
        .on('mouseleave', () => {
          setHoveredMadhhab(null);
          setTooltip(null);
        })
        .on('click', (_event, d) => {
          const { activeMadhhab: curr, onSelectMadhhab: selectM } = filterRef.current;
          selectM(curr === d.school ? 'Tümü' : d.school);
        })
        .transition()
        .duration(prefersReducedMotion ? 0 : 180)
        .ease(d3.easeCubicOut)
        .attr('y', (d) => yScale(d.y1))
        .attr('height', (d) => Math.max(0, yScale(d.y0) - yScale(d.y1)));

      // Column totals above each stack
      root
        .selectAll('text.stack-total')
        .data(rows.filter((r) => r.total > 0))
        .join('text')
        .attr('class', 'stack-total')
        .attr('x', (d) => (xScale(d.bucket.id) ?? 0) + xScale.bandwidth() / 2)
        .attr('y', (d) => yScale(d.total) - 7)
        .attr('text-anchor', 'middle')
        .attr('fill', '#57534E')
        .style('font-family', 'IBM Plex Mono, monospace')
        .style('font-size', '11px')
        .style('font-weight', '500')
        .text((d) => String(d.total));
    } else {
      // Era Mode: Horizontal Stacked Bars (Klasik vs Modern)
      const yScale = d3
        .scaleBand<string>()
        .domain(rows.map((r) => r.bucket.id))
        .range([0, innerHeight])
        .padding(0.38);

      const xScale = d3
        .scaleLinear()
        .domain([0, maxTotal + 1])
        .nice()
        .range([0, innerWidth]);

      const xTicks = xScale.ticks(Math.min(7, maxTotal + 1)).filter((t) => Number.isInteger(t));

      // Vertical hairline gridlines
      root
        .append('g')
        .selectAll('line')
        .data(xTicks)
        .join('line')
        .attr('x1', (d) => xScale(d))
        .attr('x2', (d) => xScale(d))
        .attr('y1', 0)
        .attr('y2', innerHeight)
        .attr('stroke', (d) => (d === 0 ? '#D6CEBE' : '#EFEAE0'))
        .attr('stroke-width', 1);

      // X axis
      const xAxis = d3
        .axisBottom(xScale)
        .tickValues(xTicks)
        .tickFormat((d) => `${d} eser`)
        .tickSize(0)
        .tickPadding(10);

      root
        .append('g')
        .attr('transform', `translate(0,${innerHeight})`)
        .call(xAxis)
        .call((g) => g.select('.domain').attr('stroke', '#D6CEBE'))
        .selectAll('text')
        .attr('fill', '#78716C')
        .style('font-family', 'IBM Plex Mono, monospace')
        .style('font-size', '11px');

      // Y axis labels (clickable to filter by era)
      const yAxis = d3
        .axisLeft(yScale)
        .tickFormat((id) => rows.find((r) => r.bucket.id === id)?.bucket.label ?? id)
        .tickSize(0)
        .tickPadding(12);

      root
        .append('g')
        .attr('class', 'era-y-axis')
        .call(yAxis)
        .call((g) => g.select('.domain').remove())
        .selectAll('text')
        .attr('class', 'era-axis-label')
        .attr('data-era', (id) => rows.find((r) => r.bucket.id === id)?.bucket.eraValue ?? '')
        .attr('fill', '#1C1917')
        .style('font-family', 'Plus Jakarta Sans, sans-serif')
        .style('font-size', '12.5px')
        .style('font-weight', '600')
        .style('cursor', 'pointer')
        .on('click', (_event, id) => {
          const b = rows.find((r) => r.bucket.id === id)?.bucket;
          if (!b?.eraValue) return;
          const { activeEra: currEra, onSelectEra: selectE } = filterRef.current;
          selectE(currEra === b.eraValue ? 'Tümü' : b.eraValue);
        });

      const layerGroups = root
        .selectAll<SVGGElement, d3.Series<(typeof rows)[number], MadhhabKey>>('g.era-madhhab-layer')
        .data(stackedSeries, (d) => d.key)
        .join('g')
        .attr('class', 'era-madhhab-layer')
        .attr('fill', (d) => MADHHAB_COLORS[d.key]);

      layerGroups
        .selectAll('rect')
        .data((layer) =>
          layer
            .filter((point) => point[1] - point[0] > 0)
            .map((point) => ({
              school: layer.key,
              eraValue: point.data.bucket.eraValue,
              x0: point[0],
              x1: point[1],
              row: point.data,
            })),
        )
        .join('rect')
        .attr('class', 'fiqh-bar-segment')
        .attr('data-school', (d) => d.school)
        .attr('data-era', (d) => d.eraValue ?? '')
        .attr('y', (d) => yScale(d.row.bucket.id) ?? 0)
        .attr('height', yScale.bandwidth())
        .attr('rx', 2)
        .attr('stroke', '#FFFFFF')
        .attr('stroke-width', 1.2)
        .style('cursor', 'pointer')
        .style('transition', 'opacity 150ms cubic-bezier(0.16, 1, 0.3, 1)')
        .attr('x', prefersReducedMotion ? (d) => xScale(d.x0) : 0)
        .attr(
          'width',
          prefersReducedMotion ? (d) => Math.max(0, xScale(d.x1) - xScale(d.x0)) : 0,
        )
        .on('mouseenter', function (event, d) {
          const rect = wrapperRef.current?.getBoundingClientRect();
          const relX = rect ? event.clientX - rect.left : xScale(d.x1) + margin.left;
          const relY = rect ? event.clientY - rect.top : (yScale(d.row.bucket.id) ?? 0) + margin.top;
          const matched = cellWorks.get(`${d.row.bucket.id}__${d.school}`) ?? [];
          setHoveredMadhhab(d.school);
          setTooltip({
            bucketLabel: d.row.bucket.label,
            bucketSublabel: d.row.bucket.sublabel,
            madhhab: d.school,
            count: d.x1 - d.x0,
            bucketTotal: d.row.total,
            titles: matched.map((w) => w.title),
            x: relX,
            y: relY,
          });
        })
        .on('mousemove', function (event) {
          const rect = wrapperRef.current?.getBoundingClientRect();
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
        })
        .on('mouseleave', () => {
          setHoveredMadhhab(null);
          setTooltip(null);
        })
        .on('click', (_event, d) => {
          const {
            activeMadhhab: currM,
            activeEra: currE,
            onSelectMadhhab: selectM,
            onSelectEra: selectE,
          } = filterRef.current;
          selectM(currM === d.school ? 'Tümü' : d.school);
          if (d.row.bucket.eraValue) {
            selectE(currE === d.row.bucket.eraValue ? 'Tümü' : d.row.bucket.eraValue);
          }
        })
        .transition()
        .duration(prefersReducedMotion ? 0 : 180)
        .ease(d3.easeCubicOut)
        .attr('x', (d) => xScale(d.x0))
        .attr('width', (d) => Math.max(0, xScale(d.x1) - xScale(d.x0)));

      // Totals at right end of horizontal bars
      root
        .selectAll('text.era-total')
        .data(rows.filter((r) => r.total > 0))
        .join('text')
        .attr('class', 'era-total')
        .attr('x', (d) => xScale(d.total) + 8)
        .attr('y', (d) => (yScale(d.bucket.id) ?? 0) + yScale.bandwidth() / 2 + 4)
        .attr('fill', '#44403C')
        .style('font-family', 'IBM Plex Mono, monospace')
        .style('font-size', '11.5px')
        .style('font-weight', '600')
        .text((d) => String(d.total));
    }
  }, [rows, grouping, containerWidth, cellWorks]);

  // Effect 2: Smoothly update highlight opacity & active labels without redrawing SVG
  useEffect(() => {
    const svgEl = svgRef.current;
    if (!svgEl) return;
    const svg = d3.select(svgEl);

    svg.selectAll<SVGRectElement, unknown>('rect.fiqh-bar-segment').attr('opacity', function () {
      const school = this.getAttribute('data-school') as MadhhabKey | null;
      const eraAttr = this.getAttribute('data-era') as LibraryEra | '' | null;
      const madhhabDimmed =
        (activeMadhhab !== 'Tümü' && activeMadhhab !== school) ||
        (hoveredMadhhab !== null && hoveredMadhhab !== school);
      const eraDimmed =
        grouping === 'era' &&
        activeEra !== 'Tümü' &&
        Boolean(eraAttr) &&
        activeEra !== eraAttr;
      return madhhabDimmed || eraDimmed ? 0.24 : 0.94;
    });

    svg.selectAll<SVGTextElement, unknown>('text.era-axis-label').attr('fill', function () {
      const eraAttr = this.getAttribute('data-era') as LibraryEra | '' | null;
      if (activeEra !== 'Tümü' && eraAttr === activeEra) return '#14532D';
      return '#1C1917';
    });
  }, [activeMadhhab, activeEra, hoveredMadhhab, grouping, rows, containerWidth]);

  const tooltipLeft = tooltip
    ? Math.min(Math.max(12, tooltip.x + 14), Math.max(12, containerWidth - 268))
    : 0;
  const tooltipTop = tooltip ? Math.max(8, tooltip.y - 96) : 0;

  return (
    <section
      aria-label="Fıkıh ekollerinin kronolojik ve dönemsel dağılım grafiği"
      className="bg-white border border-[#E3DDD1] rounded-md p-6"
    >
      {/* Chart Header & Mode Switch */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-[#EFEAE0]">
        <div>
          <p className="text-xs font-medium text-[#57534E]">
            Kronolojik Literatür Analizi · D3.js İnteraktif Grafik
          </p>
          <h2 className="mt-1 font-serif text-2xl sm:text-[28px] font-semibold text-[#1C1917] leading-snug">
            Fıkıh Ekollerinin {grouping === 'century' ? 'Yüzyıllara' : 'Dönemlere'} Göre Eser
            Dağılımı
          </h2>
        </div>

        <div
          role="tablist"
          aria-label="Grafik eksen görünümü"
          className="inline-flex items-center p-1 bg-[#F1EDE4] border border-[#E3DDD1] rounded-md self-start sm:self-auto shrink-0"
        >
          <button
            type="button"
            role="tab"
            aria-selected={grouping === 'century'}
            onClick={() => setGrouping('century')}
            className={`px-3.5 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              grouping === 'century'
                ? 'bg-white text-[#1C1917] shadow-xs'
                : 'text-[#57534E] hover:text-[#1C1917]'
            }`}
          >
            Yüzyıllara Göre
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={grouping === 'era'}
            onClick={() => setGrouping('era')}
            className={`px-3.5 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              grouping === 'era'
                ? 'bg-white text-[#1C1917] shadow-xs'
                : 'text-[#57534E] hover:text-[#1C1917]'
            }`}
          >
            Dönemlere Göre
          </button>
        </div>
      </div>

      {/* Interactive School Legend (Unboxed, Clickable to Filter Catalog) */}
      <div className="pt-4 pb-2 flex flex-wrap items-center gap-x-4 gap-y-2">
        {presentSchools.map((school) => {
          const isSelected = activeMadhhab === school;
          const isDimmed = activeMadhhab !== 'Tümü' && !isSelected;
          return (
            <button
              key={school}
              type="button"
              onClick={() => onSelectMadhhab(isSelected ? 'Tümü' : school)}
              onMouseEnter={() => setHoveredMadhhab(school)}
              onMouseLeave={() => setHoveredMadhhab(null)}
              aria-pressed={isSelected}
              className={`inline-flex items-center gap-2 text-xs transition-opacity cursor-pointer whitespace-nowrap ${
                isDimmed ? 'opacity-45 hover:opacity-85' : 'opacity-100'
              }`}
            >
              <span
                className="w-2.5 h-2.5 rounded-[2px] shrink-0"
                style={{ backgroundColor: MADHHAB_COLORS[school] }}
                aria-hidden="true"
              />
              <span
                className={
                  isSelected
                    ? 'font-semibold text-[#1C1917] underline underline-offset-4'
                    : 'font-medium text-[#44403C]'
                }
              >
                {school}
              </span>
              <span className="font-mono text-[11px] text-[#78716C] tabular-nums">
                {schoolTotals[school]}
              </span>
            </button>
          );
        })}

        {(activeMadhhab !== 'Tümü' || activeEra !== 'Tümü') && (
          <button
            type="button"
            onClick={() => {
              onSelectMadhhab('Tümü');
              onSelectEra('Tümü');
            }}
            className="ml-auto text-xs font-medium text-[#14532D] hover:underline cursor-pointer whitespace-nowrap"
          >
            Seçimi Temizle
          </button>
        )}
      </div>

      {/* Responsive D3 SVG Canvas */}
      <div ref={wrapperRef} className="relative w-full mt-2">
        {works.length === 0 ? (
          <div className="py-12 text-center text-sm text-[#57534E]">
            Aktif konu veya arama filtresiyle eşleşen eser bulunmadığından grafik oluşturulamadı.
          </div>
        ) : (
          <svg
            ref={svgRef}
            role="img"
            aria-label={`Fıkıh ekollerinin ${grouping === 'century' ? 'yüzyıllara' : 'dönemlere'} göre eser dağılım grafiği`}
            className="w-full block select-none"
          />
        )}

        {/* Archival Hover Tooltip */}
        {tooltip && (
          <div
            role="status"
            className="pointer-events-none absolute z-20 w-[252px] bg-[#1C1917] text-[#F9F7F2] rounded-md px-3.5 py-3 shadow-lg border border-[#292524]"
            style={{ left: tooltipLeft, top: tooltipTop }}
          >
            <div className="flex items-center justify-between gap-2 text-[11px] text-[#D6CEBE]">
              <span>{tooltip.bucketLabel}</span>
              <span className="font-mono tabular-nums">
                {tooltip.count} / {tooltip.bucketTotal} eser
              </span>
            </div>
            <p className="mt-1 text-xs font-semibold text-white flex items-center gap-1.5">
              <span
                className="w-2 h-2 rounded-[1px] shrink-0"
                style={{ backgroundColor: MADHHAB_COLORS[tooltip.madhhab] }}
                aria-hidden="true"
              />
              <span>{tooltip.madhhab}</span>
            </p>
            {tooltip.titles.length > 0 && (
              <ul className="mt-2 pt-2 border-t border-[#3F3A35] space-y-1 text-[11px] text-[#E7E0D2] leading-snug">
                {tooltip.titles.map((title) => (
                  <li key={title} className="truncate">
                    · {title}
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>

      {/* Museum Figure Caption */}
      <p className="mt-3 pt-3 border-t border-[#EFEAE0] text-xs font-serif italic text-[#78716C] flex flex-wrap items-center justify-between gap-2">
        <span>
          Şekil 1 — Envanterdeki {works.length} eserin fıkıh ekolleri ve{' '}
          {grouping === 'century' ? 'hicrî/miladî asırlar' : 'klasik–modern dönemler'} eksenindeki
          dağılımı.
        </span>
        <span className="not-italic font-sans text-[11px] text-[#78716C]">
          Kataloğu süzmek için sütun dilimlerine veya ekol adlarına tıklayın.
        </span>
      </p>
    </section>
  );
}
