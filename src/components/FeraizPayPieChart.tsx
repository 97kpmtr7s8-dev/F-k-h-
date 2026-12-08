import { useMemo } from 'react';
import { arc as d3Arc, pie as d3Pie, type PieArcDatum } from 'd3';
import { formatFrac, type HeirShareRow } from '../data/feraizEngine';

export const FERAIZ_CHART_PALETTE = [
  '#14532D', // Deep Forest Green
  '#1E3A5F', // Deep Navy
  '#9A3412', // Terracotta Rust
  '#78350F', // Warm Umber
  '#0F766E', // Archival Teal
  '#5B21B6', // Muted Indigo
  '#44403C', // Warm Charcoal
  '#3F6212', // Olive Ink
];

const UNALLOCATED_COLOR = '#D6CEBE';

interface PieSliceDatum {
  id: string;
  label: string;
  arabicLabel?: string;
  basis: string;
  percentage: number;
  fractionText: string;
  perPersonFractionText?: string;
  count: number;
  amount: number;
  perPersonAmount: number;
  color: string;
  isUnallocated?: boolean;
}

export interface FeraizPayPieChartProps {
  shares: HeirShareRow[];
  aslMesela: number;
  finalDenominator: number;
  isAvl: boolean;
  isRedd: boolean;
  netEstate: number;
  totalDistributedPct: number;
  activeShareId: string | null;
  onActiveShareChange: (id: string | null) => void;
}

function formatCurrency(val: number): string {
  return new Intl.NumberFormat('tr-TR', {
    maximumFractionDigits: 2,
  }).format(val);
}

export function FeraizPayPieChart({
  shares,
  aslMesela,
  finalDenominator,
  isAvl,
  isRedd,
  netEstate,
  totalDistributedPct,
  activeShareId,
  onActiveShareChange,
}: FeraizPayPieChartProps) {
  const slices = useMemo<PieSliceDatum[]>(() => {
    const items: PieSliceDatum[] = shares.map((row, idx) => ({
      id: row.id,
      label: row.label,
      arabicLabel: row.arabicLabel,
      basis: row.basis,
      percentage: row.percentage,
      fractionText: formatFrac(row.finalFraction),
      perPersonFractionText: row.count > 1 ? formatFrac(row.perPersonFraction) : undefined,
      count: row.count,
      amount: row.amount,
      perPersonAmount: row.perPersonAmount,
      color: FERAIZ_CHART_PALETTE[idx % FERAIZ_CHART_PALETTE.length],
    }));

    const remainderPct = Math.max(0, 100 - totalDistributedPct);
    if (remainderPct > 0.05) {
      items.push({
        id: '__unallocated__',
        label: 'Kalan Tereke',
        basis: 'Zevî’l-Erhâm / Beytülmâl',
        percentage: remainderPct,
        fractionText: `%${remainderPct.toFixed(1)}`,
        count: 0,
        amount: netEstate > 0 ? (netEstate * remainderPct) / 100 : 0,
        perPersonAmount: 0,
        color: UNALLOCATED_COLOR,
        isUnallocated: true,
      });
    }
    return items;
  }, [shares, totalDistributedPct, netEstate]);

  const arcs = useMemo<PieArcDatum<PieSliceDatum>[]>(() => {
    const pieGen = d3Pie<PieSliceDatum>()
      .value((d) => Math.max(d.percentage, 0.01))
      .sort(null)
      .padAngle(slices.length > 1 ? 0.012 : 0);
    return pieGen(slices);
  }, [slices]);

  const baseArc = useMemo(
    () =>
      d3Arc<PieArcDatum<PieSliceDatum>>()
        .innerRadius(62)
        .outerRadius(104)
        .cornerRadius(2),
    [],
  );

  const activeArc = useMemo(
    () =>
      d3Arc<PieArcDatum<PieSliceDatum>>()
        .innerRadius(62)
        .outerRadius(111)
        .cornerRadius(2),
    [],
  );

  const labelArc = useMemo(
    () =>
      d3Arc<PieArcDatum<PieSliceDatum>>()
        .innerRadius(83)
        .outerRadius(83),
    [],
  );

  const activeSlice = useMemo(
    () => slices.find((s) => s.id === activeShareId) ?? null,
    [slices, activeShareId],
  );
  const validActiveId = activeSlice ? activeSlice.id : null;

  const totalHeirCount = useMemo(
    () => shares.reduce((sum, s) => sum + s.count, 0),
    [shares],
  );

  if (shares.length === 0) return null;

  return (
    <div className="bg-[#FAF8F3] border border-[#E3DDD1] rounded-md p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-[#E3DDD1]">
        <div>
          <p className="text-[11px] font-semibold text-[#57534E]">
            Dairesel Pay Dağılım Grafiği
          </p>
          <p className="text-xs text-[#78716C] mt-0.5">
            Dilimlerin veya vâris adlarının üzerine gelerek kesir, yüzde ve tutar detayını inceleyin.
          </p>
        </div>
        <span className="font-mono text-[11px] text-[#57534E] tabular-nums">
          Payda: {aslMesela}
          {isAvl ? ` → ${finalDenominator} (Avl)` : isRedd ? ' (Redd)' : ''}
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
        {/* SVG Donut/Pie Visualization */}
        <div className="md:col-span-5 flex flex-col items-center justify-center">
          <svg
            viewBox="-122 -122 244 244"
            className="w-52 h-52 sm:w-56 sm:h-56 overflow-visible select-none"
            role="img"
            aria-label={`Ferâiz pay oranları dairesel grafiği: ${slices
              .map((s) => `${s.label} %${s.percentage.toFixed(1)}`)
              .join(', ')}`}
          >
            {/* Subtle outer archival guide ring */}
            <circle
              cx={0}
              cy={0}
              r={114}
              fill="none"
              stroke="#E3DDD1"
              strokeWidth={1}
              strokeDasharray="2 3"
            />

            {/* Pie Slices */}
            <g>
              {arcs.map((arcDatum) => {
                const datum = arcDatum.data;
                const isHighlighted = validActiveId === datum.id;
                const isDimmed = validActiveId !== null && !isHighlighted;
                const pathData = isHighlighted
                  ? activeArc(arcDatum) ?? ''
                  : baseArc(arcDatum) ?? '';
                const [cx, cy] = labelArc.centroid(arcDatum);
                const showSlicePct = datum.percentage >= 8;

                return (
                  <g
                    key={datum.id}
                    role="button"
                    tabIndex={0}
                    aria-label={`${datum.label}: ${datum.fractionText}, yüzde ${datum.percentage.toFixed(2)}`}
                    onMouseEnter={() => onActiveShareChange(datum.id)}
                    onMouseLeave={() => onActiveShareChange(null)}
                    onFocus={() => onActiveShareChange(datum.id)}
                    onBlur={() => onActiveShareChange(null)}
                    onClick={() =>
                      onActiveShareChange(isHighlighted ? null : datum.id)
                    }
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onActiveShareChange(isHighlighted ? null : datum.id);
                      }
                    }}
                    className="cursor-pointer outline-none"
                  >
                    <path
                      d={pathData}
                      fill={datum.color}
                      stroke="#FAF8F3"
                      strokeWidth={2}
                      style={{
                        opacity: isDimmed ? 0.42 : 1,
                        transition: 'opacity 160ms ease, d 160ms ease',
                      }}
                    >
                      <title>
                        {`${datum.label}: ${datum.fractionText} (%${datum.percentage.toFixed(2)})${
                          netEstate > 0 ? ` · ${formatCurrency(datum.amount)} TL` : ''
                        }`}
                      </title>
                    </path>

                    {showSlicePct && (
                      <text
                        x={cx}
                        y={cy}
                        textAnchor="middle"
                        dominantBaseline="central"
                        className="pointer-events-none font-mono text-[10px] font-semibold tabular-nums"
                        fill={datum.isUnallocated ? '#44403C' : '#FFFFFF'}
                        style={{
                          opacity: isDimmed ? 0.5 : 1,
                          transition: 'opacity 160ms ease',
                        }}
                      >
                        %{datum.percentage >= 10 ? datum.percentage.toFixed(0) : datum.percentage.toFixed(1)}
                      </text>
                    )}
                  </g>
                );
              })}
            </g>

            {/* Center Archival Readout */}
            <g className="pointer-events-none" textAnchor="middle">
              {activeSlice ? (
                <>
                  <text
                    y={-22}
                    className="font-sans text-[10px] font-medium"
                    fill="#57534E"
                  >
                    {activeSlice.label.length > 18
                      ? `${activeSlice.label.slice(0, 17)}…`
                      : activeSlice.label}
                  </text>
                  <text
                    y={2}
                    className="font-mono text-[20px] font-semibold tabular-nums"
                    fill={activeSlice.isUnallocated ? '#57534E' : activeSlice.color}
                  >
                    %{activeSlice.percentage.toFixed(1)}
                  </text>
                  <text
                    y={20}
                    className="font-mono text-[11px] font-medium tabular-nums"
                    fill="#1C1917"
                  >
                    {activeSlice.isUnallocated ? 'Paylaşım Dışı' : `Pay: ${activeSlice.fractionText}`}
                  </text>
                  {netEstate > 0 && activeSlice.amount > 0 && (
                    <text
                      y={35}
                      className="font-mono text-[9.5px] tabular-nums"
                      fill="#78716C"
                    >
                      {formatCurrency(activeSlice.amount)} TL
                    </text>
                  )}
                </>
              ) : (
                <>
                  <text
                    y={-18}
                    className="font-sans text-[10px] font-medium"
                    fill="#78716C"
                  >
                    Toplam Pay
                  </text>
                  <text
                    y={4}
                    className="font-mono text-[20px] font-semibold tabular-nums"
                    fill="#1C1917"
                  >
                    %{totalDistributedPct.toFixed(0)}
                  </text>
                  <text
                    y={22}
                    className="font-sans text-[10px]"
                    fill="#57534E"
                  >
                    {totalHeirCount} vâris · Payda {finalDenominator}
                  </text>
                </>
              )}
            </g>
          </svg>
        </div>

        {/* Synchronized Interactive Legend */}
        <div className="md:col-span-7 space-y-1.5">
          {slices.map((slice) => {
            const isHighlighted = validActiveId === slice.id;
            const isDimmed = validActiveId !== null && !isHighlighted;
            return (
              <button
                key={slice.id}
                type="button"
                onMouseEnter={() => onActiveShareChange(slice.id)}
                onMouseLeave={() => onActiveShareChange(null)}
                onFocus={() => onActiveShareChange(slice.id)}
                onBlur={() => onActiveShareChange(null)}
                onClick={() =>
                  onActiveShareChange(isHighlighted ? null : slice.id)
                }
                className={`w-full text-left px-3 py-2 rounded-md border transition-colors cursor-pointer flex items-center justify-between gap-3 ${
                  isHighlighted
                    ? 'bg-white border-[#14532D]/50'
                    : 'bg-white/60 border-[#EFEAE0] hover:bg-white hover:border-[#D6CEBE]'
                }`}
                style={{ opacity: isDimmed ? 0.55 : 1 }}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span
                    className="w-3 h-3 rounded-[2px] shrink-0"
                    style={{ backgroundColor: slice.color }}
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <p className="text-xs sm:text-[13px] font-medium text-[#1C1917] truncate">
                      {slice.label}
                    </p>
                    <p className="text-[11px] text-[#78716C] truncate">
                      {slice.basis}
                      {slice.perPersonFractionText
                        ? ` · Kişi başı ${slice.perPersonFractionText}`
                        : ''}
                    </p>
                  </div>
                </div>

                <div className="text-right shrink-0 font-mono tabular-nums">
                  <p className="text-xs sm:text-[13px] font-semibold text-[#1C1917]">
                    {slice.isUnallocated ? '—' : slice.fractionText}{' '}
                    <span className="text-[#57534E] font-normal">
                      (%{slice.percentage.toFixed(1)})
                    </span>
                  </p>
                  {netEstate > 0 && slice.amount > 0 && (
                    <p className="text-[11px] text-[#14532D]">
                      {formatCurrency(slice.amount)} TL
                    </p>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
