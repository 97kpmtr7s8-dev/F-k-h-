import { useEffect, useMemo, useRef, useState } from 'react';
import * as d3 from 'd3';
import { RotateCcw } from 'lucide-react';
import { MADHHAB_META } from '../data/meseleler';
import type { FiqhMesele, MadhhabId } from '../types/fiqh';

export type DeliberationTag = 'none' | 'racih' | 'ruhsat' | 'ihtiyat';
export type RadialMetricMode = 'delil' | 'tercih';

interface IstisareRadialChartProps {
  mesele: FiqhMesele;
  visibleSchools: MadhhabId[];
  tags: Record<MadhhabId, DeliberationTag>;
  customWeights: Record<MadhhabId, number>;
  onChangeCustomWeight: (schoolId: MadhhabId, value: number) => void;
  onResetCustomWeights: () => void;
  onSelectSchoolTag?: (schoolId: MadhhabId, tag: DeliberationTag) => void;
}

interface SchoolWeightMetrics {
  schoolId: MadhhabId;
  name: string;
  color: string;
  softFill: string;
  nassScore: number;
  istidlalScore: number;
  sourceScore: number;
  delilTotal: number;
  tercihTotal: number;
  activeScore: number;
  sharePct: number;
  tag: DeliberationTag;
}

const ALL_SCHOOLS: MadhhabId[] = ['hanefi', 'safii', 'maliki', 'hanbeli'];

const SCHOOL_PALETTE: Record<MadhhabId, { color: string; softFill: string }> = {
  hanefi: { color: '#14532D', softFill: 'rgba(20, 83, 45, 0.16)' },
  safii: { color: '#1E3A5F', softFill: 'rgba(30, 58, 95, 0.16)' },
  maliki: { color: '#854D0E', softFill: 'rgba(133, 77, 14, 0.16)' },
  hanbeli: { color: '#0F4C5C', softFill: 'rgba(15, 76, 92, 0.16)' },
};

const TAG_LABELS: Record<DeliberationTag, string> = {
  none: 'İşaretsiz',
  racih: 'Râcih / Tercih',
  ruhsat: 'Ruhsat / Kolaylık',
  ihtiyat: 'İhtiyat',
};

/**
 * Computes transparent, deterministic evidentiary metrics (0-100) for a madhhab's
 * opinion on the given mesele based on primary textual anchors, reasoning depth,
 * classical citation breadth, and contemporary alignment.
 */
function computeEvidentiaryScores(mesele: FiqhMesele, schoolId: MadhhabId) {
  const op = mesele.opinions[schoolId];
  const lowerEv = op.evidence.toLocaleLowerCase('tr');
  const lowerReason = op.reasoning.toLocaleLowerCase('tr');
  const lowerContemp = mesele.contemporaryNote.toLocaleLowerCase('tr');
  const schoolNameLower = MADHHAB_META[schoolId].name.toLocaleLowerCase('tr');

  // 1. Nassî Dayanak (Quran, Hadith, Sahaba/Ijma anchors)
  let nass = 60;
  if (/(ayet|bakara|nisâ|mâide|en’âm|tâlâk|cum’a|tevbe|kur’an|kur’ân|nass)/.test(lowerEv)) {
    nass += 14;
  }
  if (/(hadis|buhârî|müslim|tirmizî|ebû dâvûd|nesâî|ibn mâce|hz\. peygamber|nebevî|rivayet)/.test(lowerEv)) {
    nass += 14;
  }
  if (/(icmâ|sahâbe|hz\. ömer|hz\. ali|hz\. aişe|ibn abbas|ibn mes’ûd|medine)/.test(lowerEv)) {
    nass += 8;
  }
  if (op.evidence.length > 130) nass += 4;
  nass = Math.min(98, nass);

  // 2. İstidlâl ve Usûlî Gerekçe (Illet, Qiyas, Istihsan, Maslahat, Maqasid, Sedd-i Zerai)
  let istidlal = 58;
  if (/(illet|kıyâs|kıyas|istihsan|maslahat|makâsıd|sedd-i zerâi|örf|istishâb|zaruret|hâcet)/.test(lowerReason)) {
    istidlal += 18;
  }
  if (/(kaide|genel|umûm|tahsis|delalet|zâhir|mefhum|teysîr|adalet)/.test(lowerReason)) {
    istidlal += 10;
  }
  if (op.reasoning.length > 150) istidlal += 8;
  istidlal = Math.min(97, istidlal);

  // 3. Klasik Tahriç ve Çağdaş Kurul Ağırlığı
  const sourceParts = op.classicalSource.split(/[;,]/).filter((s) => s.trim().length > 0).length;
  let source = Math.min(95, 64 + sourceParts * 9 + (op.detailedRuling.length > 180 ? 8 : 3));
  if (lowerContemp.includes(schoolNameLower) || lowerContemp.includes('cumhur')) {
    source = Math.min(98, source + 6);
  }

  const consensusLift = mesele.consensusStatus === 'İttifakla Sabit' ? 5 : 0;
  const delilTotal = Math.min(
    98,
    Math.round(nass * 0.42 + istidlal * 0.36 + source * 0.22 + consensusLift),
  );

  return { nassScore: nass, istidlalScore: istidlal, sourceScore: source, delilTotal };
}

export function IstisareRadialChart({
  mesele,
  visibleSchools,
  tags,
  customWeights,
  onChangeCustomWeight,
  onResetCustomWeights,
  onSelectSchoolTag,
}: IstisareRadialChartProps) {
  const [metricMode, setMetricMode] = useState<RadialMetricMode>('delil');
  const [focusedSchool, setFocusedSchool] = useState<MadhhabId>(visibleSchools[0] ?? 'hanefi');
  const [hoveredSchool, setHoveredSchool] = useState<MadhhabId | null>(null);

  const svgRef = useRef<SVGSVGElement | null>(null);

  useEffect(() => {
    if (!visibleSchools.includes(focusedSchool) && visibleSchools.length > 0) {
      setFocusedSchool(visibleSchools[0]);
    }
  }, [visibleSchools, focusedSchool]);

  const metrics = useMemo<SchoolWeightMetrics[]>(() => {
    const raw = visibleSchools.map((schoolId) => {
      const ev = computeEvidentiaryScores(mesele, schoolId);
      const tag = tags[schoolId];
      const tagBonus =
        tag === 'racih' ? 24 : tag === 'ruhsat' ? 12 : tag === 'ihtiyat' ? 10 : 0;
      const customScale = (customWeights[schoolId] ?? 5) * 7; // 1..10 -> 7..70
      const tercihTotal = Math.min(
        100,
        Math.max(15, Math.round(customScale + tagBonus + (ev.delilTotal - 65) * 0.35)),
      );
      const activeScore = metricMode === 'delil' ? ev.delilTotal : tercihTotal;

      return {
        schoolId,
        name: MADHHAB_META[schoolId].name,
        color: SCHOOL_PALETTE[schoolId].color,
        softFill: SCHOOL_PALETTE[schoolId].softFill,
        nassScore: ev.nassScore,
        istidlalScore: ev.istidlalScore,
        sourceScore: ev.sourceScore,
        delilTotal: ev.delilTotal,
        tercihTotal,
        activeScore,
        sharePct: 0,
        tag,
      };
    });

    const sum = raw.reduce((acc, item) => acc + item.activeScore, 0) || 1;
    return raw.map((item) => ({
      ...item,
      sharePct: Math.round((item.activeScore / sum) * 100),
    }));
  }, [mesele, visibleSchools, tags, customWeights, metricMode]);

  const activeInspectSchool = hoveredSchool ?? focusedSchool;
  const activeInspectMetric =
    metrics.find((m) => m.schoolId === activeInspectSchool) ?? metrics[0];

  const hasCustomAdjustment = ALL_SCHOOLS.some((id) => (customWeights[id] ?? 5) !== 5);

  // D3.js Radial Nightingale / Polar Sector Visualization
  useEffect(() => {
    const svgEl = svgRef.current;
    if (!svgEl || metrics.length === 0) return;

    const size = 380;
    const cx = size / 2;
    const cy = size / 2;
    const innerRadius = 46;
    const maxRadius = 148;

    const svg = d3.select(svgEl);
    svg.attr('viewBox', `0 0 ${size} ${size}`);

    // Initialize static polar skeleton once
    let rootG = svg.select<SVGGElement>('g.radial-root');
    if (rootG.empty()) {
      rootG = svg
        .append('g')
        .attr('class', 'radial-root')
        .attr('transform', `translate(${cx}, ${cy})`);

      rootG.append('g').attr('class', 'polar-grid');
      rootG.append('g').attr('class', 'radial-spokes');
      rootG.append('g').attr('class', 'radial-sectors');
      rootG.append('g').attr('class', 'radial-inner-arcs');
      rootG.append('g').attr('class', 'radial-labels');
      rootG.append('g').attr('class', 'radial-center');
    }

    const rScale = d3.scaleSqrt().domain([0, 100]).range([innerRadius, maxRadius]);
    const angleStep = (Math.PI * 2) / metrics.length;
    const startOffset = -Math.PI / 2;

    // 1. Concentric Polar Grid Rings (25, 50, 75, 100)
    const ticks = [25, 50, 75, 100];
    const gridG = rootG.select<SVGGElement>('g.polar-grid');

    gridG
      .selectAll<SVGCircleElement, number>('circle.grid-ring')
      .data(ticks)
      .join('circle')
      .attr('class', 'grid-ring')
      .attr('r', (d) => rScale(d))
      .attr('fill', (d) => (d === 100 ? '#FAF8F3' : 'none'))
      .attr('fill-opacity', (d) => (d === 100 ? 0.55 : 0))
      .attr('stroke', (d) => (d === 100 ? '#CFC7B6' : '#E3DDD1'))
      .attr('stroke-width', (d) => (d === 100 ? 1.15 : 0.9))
      .attr('stroke-dasharray', (d) => (d === 100 ? null : '3 3'));

    gridG
      .selectAll<SVGTextElement, number>('text.grid-tick')
      .data(ticks)
      .join('text')
      .attr('class', 'grid-tick')
      .attr('x', 4)
      .attr('y', (d) => -rScale(d) + 11)
      .attr('font-family', 'ui-monospace, SFMono-Regular, Menlo, monospace')
      .attr('font-size', '9px')
      .attr('fill', '#A8A29E')
      .text((d) => String(d));

    // 2. Radial Divider Spokes
    const spokesG = rootG.select<SVGGElement>('g.radial-spokes');
    spokesG
      .selectAll<SVGLineElement, SchoolWeightMetrics>('line.spoke')
      .data(metrics, (d) => d.schoolId)
      .join('line')
      .attr('class', 'spoke')
      .attr('x1', (_d, i) => Math.cos(startOffset + i * angleStep) * innerRadius)
      .attr('y1', (_d, i) => Math.sin(startOffset + i * angleStep) * innerRadius)
      .attr('x2', (_d, i) => Math.cos(startOffset + i * angleStep) * (maxRadius + 8))
      .attr('y2', (_d, i) => Math.sin(startOffset + i * angleStep) * (maxRadius + 8))
      .attr('stroke', '#E3DDD1')
      .attr('stroke-width', 1);

    // 3. Main Radial Sectors (Animated with D3 transitions)
    const arcGen = d3
      .arc<{ startAngle: number; endAngle: number; outerR: number }>()
      .innerRadius(innerRadius + 2)
      .outerRadius((d) => d.outerR)
      .startAngle((d) => d.startAngle)
      .endAngle((d) => d.endAngle)
      .padAngle(0.055)
      .cornerRadius(5);

    const sectorData = metrics.map((m, i) => ({
      ...m,
      startAngle: i * angleStep,
      endAngle: (i + 1) * angleStep,
      outerR: rScale(m.activeScore),
      innerMetricR: rScale(metricMode === 'delil' ? m.nassScore * 0.72 : m.delilTotal * 0.7),
      midAngle: i * angleStep + angleStep / 2,
    }));

    const sectorsG = rootG.select<SVGGElement>('g.radial-sectors');

    const sectorPaths = sectorsG
      .selectAll<SVGPathElement, (typeof sectorData)[number]>('path.sector-arc')
      .data(sectorData, (d) => d.schoolId)
      .join(
        (enter) =>
          enter
            .append('path')
            .attr('class', 'sector-arc')
            .style('cursor', 'pointer')
            .attr('d', (d) =>
              arcGen({ startAngle: d.startAngle, endAngle: d.endAngle, outerR: innerRadius + 6 }),
            ),
        (update) => update,
        (exit) => exit.remove(),
      );

    sectorPaths
      .on('mouseenter', (_event, d) => {
        setHoveredSchool(d.schoolId);
      })
      .on('mouseleave', () => {
        setHoveredSchool(null);
      })
      .on('click', (_event, d) => {
        setFocusedSchool(d.schoolId);
      })
      .transition()
      .duration(400)
      .ease(d3.easeCubicOut)
      .attr('d', (d) =>
        arcGen({ startAngle: d.startAngle, endAngle: d.endAngle, outerR: d.outerR }),
      )
      .attr('fill', (d) => d.color)
      .attr('fill-opacity', (d) => {
        const isHighlighted = d.schoolId === activeInspectSchool;
        if (hoveredSchool) return isHighlighted ? 0.86 : 0.24;
        return isHighlighted ? 0.82 : 0.44;
      })
      .attr('stroke', (d) => d.color)
      .attr('stroke-width', (d) => (d.schoolId === activeInspectSchool ? 2.2 : 1.1));

    // 4. Inner Evidentiary Reference Band (shows Nassî base inside each sector)
    const innerArcGen = d3
      .arc<{ startAngle: number; endAngle: number; innerMetricR: number }>()
      .innerRadius(innerRadius + 2)
      .outerRadius((d) => d.innerMetricR)
      .startAngle((d) => d.startAngle)
      .endAngle((d) => d.endAngle)
      .padAngle(0.08)
      .cornerRadius(3);

    const innerG = rootG.select<SVGGElement>('g.radial-inner-arcs');
    innerG
      .selectAll<SVGPathElement, (typeof sectorData)[number]>('path.inner-band')
      .data(sectorData, (d) => d.schoolId)
      .join('path')
      .attr('class', 'inner-band')
      .style('pointer-events', 'none')
      .transition()
      .duration(400)
      .ease(d3.easeCubicOut)
      .attr('d', (d) =>
        innerArcGen({
          startAngle: d.startAngle,
          endAngle: d.endAngle,
          innerMetricR: d.innerMetricR,
        }),
      )
      .attr('fill', '#FFFFFF')
      .attr('fill-opacity', 0.22)
      .attr('stroke', '#FFFFFF')
      .attr('stroke-opacity', 0.55)
      .attr('stroke-width', 0.8)
      .attr('stroke-dasharray', '2 2');

    // 5. Outer Perimeter Labels (Madhhab Name + Score %)
    const labelsG = rootG.select<SVGGElement>('g.radial-labels');
    const labelRadius = maxRadius + 23;

    const labelItems = labelsG
      .selectAll<SVGGElement, (typeof sectorData)[number]>('g.sector-label')
      .data(sectorData, (d) => d.schoolId)
      .join('g')
      .attr('class', 'sector-label')
      .style('cursor', 'pointer')
      .on('mouseenter', (_event, d) => setHoveredSchool(d.schoolId))
      .on('mouseleave', () => setHoveredSchool(null))
      .on('click', (_event, d) => setFocusedSchool(d.schoolId));

    labelItems
      .transition()
      .duration(360)
      .attr('transform', (d) => {
        const angle = d.midAngle - Math.PI / 2;
        const x = Math.cos(angle) * labelRadius;
        const y = Math.sin(angle) * labelRadius;
        return `translate(${x}, ${y})`;
      });

    labelItems.each(function (d) {
      const g = d3.select(this);
      g.selectAll('*').remove();

      const isActive = d.schoolId === activeInspectSchool;
      g.append('text')
        .attr('text-anchor', 'middle')
        .attr('y', -3)
        .attr('font-size', '12px')
        .attr('font-weight', isActive ? '700' : '600')
        .attr('fill', isActive ? d.color : '#1C1917')
        .text(d.name);

      g.append('text')
        .attr('text-anchor', 'middle')
        .attr('y', 11)
        .attr('font-family', 'ui-monospace, SFMono-Regular, Menlo, monospace')
        .attr('font-size', '10px')
        .attr('font-weight', '600')
        .attr('fill', isActive ? d.color : '#78716C')
        .text(`${d.activeScore}/100 · %${d.sharePct}`);
    });

    // 6. Center Medallion Readout
    const centerG = rootG.select<SVGGElement>('g.radial-center');
    centerG.selectAll('*').remove();

    centerG
      .append('circle')
      .attr('r', innerRadius - 1)
      .attr('fill', '#FFFFFF')
      .attr('stroke', activeInspectMetric ? activeInspectMetric.color : '#D6CEBE')
      .attr('stroke-width', 1.6);

    centerG
      .append('text')
      .attr('text-anchor', 'middle')
      .attr('y', -11)
      .attr('font-family', 'ui-monospace, SFMono-Regular, Menlo, monospace')
      .attr('font-size', '9.5px')
      .attr('font-weight', '600')
      .attr('fill', '#78716C')
      .text(activeInspectMetric ? activeInspectMetric.name.toLocaleUpperCase('tr') : mesele.code);

    centerG
      .append('text')
      .attr('text-anchor', 'middle')
      .attr('y', 8)
      .attr('font-family', 'ui-monospace, SFMono-Regular, Menlo, monospace')
      .attr('font-size', '18px')
      .attr('font-weight', '700')
      .attr('fill', activeInspectMetric ? activeInspectMetric.color : '#1C1917')
      .text(activeInspectMetric ? `%${activeInspectMetric.sharePct}` : '—');

    centerG
      .append('text')
      .attr('text-anchor', 'middle')
      .attr('y', 22)
      .attr('font-size', '8.5px')
      .attr('fill', '#78716C')
      .text(metricMode === 'delil' ? 'Delil Payı' : 'Tercih Payı');
  }, [metrics, metricMode, activeInspectSchool, hoveredSchool, activeInspectMetric, mesele.code]);

  return (
    <section
      aria-label="Mezheplerin radyal görüş ağırlık grafiği"
      className="bg-white border border-[#D6CEBE] rounded-md overflow-hidden"
    >
      {/* Panel Header + Metric Mode Toggle */}
      <div className="px-5 sm:px-6 py-4 bg-[#FAF8F3] border-b border-[#E3DDD1] flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <p className="text-[11px] font-medium text-[#1E3A5F] mb-0.5">
            Radyal İstişare Dağılımı · Görsel Ağırlık Analizi
          </p>
          <h2 className="font-serif text-xl sm:text-2xl font-semibold text-[#1C1917]">
            Mezhep Görüş Ağırlıkları ({metricMode === 'delil' ? 'Delil Gücü' : 'Tercih Yoğunluğu'})
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <div
            role="tablist"
            aria-label="Radyal grafik ölçüt seçimi"
            className="inline-flex items-center p-1 bg-[#F1EDE4] border border-[#E3DDD1] rounded-md"
          >
            <button
              type="button"
              role="tab"
              aria-selected={metricMode === 'delil'}
              onClick={() => setMetricMode('delil')}
              className={`px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                metricMode === 'delil'
                  ? 'bg-white text-[#14532D] font-semibold shadow-xs'
                  : 'text-[#57534E] hover:text-[#1C1917]'
              }`}
            >
              Delil Gücü
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={metricMode === 'tercih'}
              onClick={() => setMetricMode('tercih')}
              className={`px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                metricMode === 'tercih'
                  ? 'bg-white text-[#1E3A5F] font-semibold shadow-xs'
                  : 'text-[#57534E] hover:text-[#1C1917]'
              }`}
            >
              Tercih Yoğunluğu
            </button>
          </div>

          {metricMode === 'tercih' && hasCustomAdjustment && (
            <button
              type="button"
              onClick={onResetCustomWeights}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-[#57534E] hover:text-[#1C1917] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Sıfırla</span>
            </button>
          )}
        </div>
      </div>

      {/* 2-Column Content: Left D3 Radial Plate, Right Breakdown & Live Controls */}
      <div className="p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left: D3 Radial Chart */}
        <div className="lg:col-span-6 flex flex-col items-center">
          <div className="w-full max-w-[380px] aspect-square">
            <svg
              ref={svgRef}
              role="img"
              aria-label={`${mesele.title} meselesinde mezheplerin ${
                metricMode === 'delil' ? 'delil gücü' : 'tercih yoğunluğu'
              } radyal grafiği`}
              className="w-full h-full block select-none"
            />
          </div>
          <p className="mt-2 text-[11px] text-[#78716C] text-center max-w-sm">
            {metricMode === 'delil'
              ? 'Dilim yarıçapı toplam delil ağırlığını, iç kesikli halka ise doğrudan nassî dayanak payını gösterir.'
              : 'Dilim yarıçapı tablodaki Râcih/Ruhsat/İhtiyat işaretleri ile sağdaki müzakere ağırlıklarına göre anlık güncellenir.'}
          </p>
        </div>

        {/* Right: Focused Madhhab Breakdown + Weight Sliders */}
        <div className="lg:col-span-6 space-y-5">
          {/* Active Inspected Madhhab Summary */}
          {activeInspectMetric && (
            <div className="p-4 bg-[#FAF8F3] border border-[#E3DDD1] rounded-md space-y-3">
              <div className="flex items-baseline justify-between gap-3">
                <div className="flex items-center gap-2 min-w-0">
                  <span
                    className="w-2.5 h-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: activeInspectMetric.color }}
                  />
                  <h3 className="font-serif text-xl font-semibold text-[#1C1917] truncate">
                    {activeInspectMetric.name} Mezhebi
                  </h3>
                </div>
                <span
                  className="font-mono text-sm font-semibold tabular-nums shrink-0"
                  style={{ color: activeInspectMetric.color }}
                >
                  {activeInspectMetric.activeScore}/100 · %{activeInspectMetric.sharePct}
                </span>
              </div>

              <p className="text-xs text-[#292524] leading-relaxed">
                {mesele.opinions[activeInspectMetric.schoolId].rulingSummary}
              </p>

              {/* 3-Factor Evidentiary Sub-bars */}
              <div className="grid grid-cols-3 gap-3 pt-2 border-t border-[#EFEAE0]">
                <div>
                  <span className="block text-[10.5px] text-[#78716C]">Nassî Dayanak</span>
                  <span className="font-mono text-xs font-semibold text-[#1C1917] tabular-nums">
                    {activeInspectMetric.nassScore}/100
                  </span>
                </div>
                <div>
                  <span className="block text-[10.5px] text-[#78716C]">İstidlâl & İllet</span>
                  <span className="font-mono text-xs font-semibold text-[#1C1917] tabular-nums">
                    {activeInspectMetric.istidlalScore}/100
                  </span>
                </div>
                <div>
                  <span className="block text-[10.5px] text-[#78716C]">Tahriç & Konum</span>
                  <span className="font-mono text-xs font-semibold text-[#1C1917] tabular-nums">
                    {activeInspectMetric.sourceScore}/100
                  </span>
                </div>
              </div>

              {onSelectSchoolTag && (
                <div className="pt-2 border-t border-[#EFEAE0] flex flex-wrap items-center justify-between gap-2 text-[11px]">
                  <span className="text-[#78716C]">
                    İstişare Konumu:{' '}
                    <strong className="text-[#1C1917]">
                      {TAG_LABELS[activeInspectMetric.tag]}
                    </strong>
                  </span>
                  <div className="flex items-center gap-1">
                    {(['racih', 'ruhsat', 'ihtiyat'] as const).map((t) => {
                      const active = activeInspectMetric.tag === t;
                      return (
                        <button
                          key={t}
                          type="button"
                          onClick={() => onSelectSchoolTag(activeInspectMetric.schoolId, t)}
                          className={`px-2 py-0.5 rounded border text-[10.5px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                            active
                              ? 'bg-[#1C1917] text-white border-[#1C1917]'
                              : 'bg-white text-[#57534E] border-[#D6CEBE] hover:border-[#14532D]'
                          }`}
                        >
                          {t === 'racih' ? 'Râcih' : t === 'ruhsat' ? 'Ruhsat' : 'İhtiyat'}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* All Visible Schools Comparison List / Live Preference Sliders */}
          <div className="divide-y divide-[#EFEAE0] border-y border-[#EFEAE0]">
            {metrics.map((m) => {
              const isFocused = m.schoolId === activeInspectSchool;
              const weightVal = customWeights[m.schoolId] ?? 5;
              return (
                <div
                  key={m.schoolId}
                  onMouseEnter={() => setHoveredSchool(m.schoolId)}
                  onMouseLeave={() => setHoveredSchool(null)}
                  onClick={() => setFocusedSchool(m.schoolId)}
                  className={`py-2.5 px-2 transition-colors cursor-pointer ${
                    isFocused ? 'bg-[#FAF8F3]' : 'hover:bg-[#FAF8F3]/60'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3 text-xs">
                    <div className="flex items-center gap-2 min-w-0">
                      <span
                        className="w-2.5 h-2.5 rounded-full shrink-0"
                        style={{ backgroundColor: m.color }}
                      />
                      <span className="font-semibold text-[#1C1917]">{m.name}</span>
                      {m.tag !== 'none' && (
                        <span className="text-[10.5px] text-[#57534E]">
                          · {TAG_LABELS[m.tag]}
                        </span>
                      )}
                    </div>
                    <span className="font-mono text-xs tabular-nums text-[#44403C] shrink-0">
                      {m.activeScore}/100 ({m.sharePct}%)
                    </span>
                  </div>

                  {metricMode === 'delil' ? (
                    <div className="mt-1.5 h-1.5 w-full bg-[#EFEAE0] rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-300"
                        style={{
                          width: `${m.activeScore}%`,
                          backgroundColor: m.color,
                        }}
                      />
                    </div>
                  ) : (
                    <div
                      className="mt-1.5 flex items-center gap-3"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <label
                        htmlFor={`weight-${m.schoolId}`}
                        className="text-[10.5px] text-[#78716C] whitespace-nowrap shrink-0"
                      >
                        Müzakere Ağırlığı
                      </label>
                      <input
                        id={`weight-${m.schoolId}`}
                        type="range"
                        min={1}
                        max={10}
                        step={1}
                        value={weightVal}
                        onChange={(e) =>
                          onChangeCustomWeight(m.schoolId, Number(e.target.value))
                        }
                        className="w-full accent-[#14532D] cursor-pointer h-1.5"
                      />
                      <span className="font-mono text-[11px] font-semibold text-[#1C1917] tabular-nums w-7 text-right shrink-0">
                        {weightVal}/10
                      </span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
