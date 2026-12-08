import type { KeyboardEvent } from 'react';
import { ArrowDown, Check, GitBranch } from 'lucide-react';
import type { WorkflowStage } from '../types/fiqh';

interface MethodologyWorkflowDiagramProps {
  stages: WorkflowStage[];
  activeStageId: string;
  completedStageIds: Set<string>;
  onSelectStage: (stageId: string) => void;
}

interface NodeGeometry {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  subtitle: string;
}

const NODE_LAYOUT: NodeGeometry[] = [
  { id: 'tasavvur', x: 38, y: 102, w: 216, h: 68, subtitle: 'Vakıa & Ehl-i Hibre' },
  { id: 'tahrir', x: 38, y: 206, w: 216, h: 68, subtitle: 'İcmâ & Mahall-i Nizâ’' },
  { id: 'nass-subut', x: 314, y: 102, w: 216, h: 68, subtitle: 'Kur’an & Hadis Tahrici' },
  { id: 'delalet', x: 314, y: 322, w: 216, h: 68, subtitle: 'Yorum & Teâruz Çözümü' },
  { id: 'istinbat', x: 590, y: 102, w: 216, h: 68, subtitle: 'Ta’lîl, İstihsan & Örf' },
  { id: 'makasid-kaide', x: 590, y: 206, w: 216, h: 68, subtitle: 'Küllî Kaideler & Meâlât' },
  { id: 'tercih-inzal', x: 866, y: 102, w: 216, h: 68, subtitle: 'Muvâzene & Tahkîkü’l-Menât' },
  { id: 'hukum-tahrir', x: 866, y: 244, w: 216, h: 80, subtitle: 'Teklîfî / Vaz’î & İSNAD' },
];

const PHASE_COLUMNS = [
  { label: 'I · Hazırlık ve Tasavvur', x: 16, w: 260 },
  { label: 'II · Nass ve Delâlet', x: 292, w: 260 },
  { label: 'III · İstinbat ve Denetim', x: 568, w: 260 },
  { label: 'IV · Tercih ve Hüküm', x: 844, w: 260 },
];

export function MethodologyWorkflowDiagram({
  stages,
  activeStageId,
  completedStageIds,
  onSelectStage,
}: MethodologyWorkflowDiagramProps) {
  const stageMap = new Map(stages.map((s) => [s.id, s]));

  const handleNodeKeyDown = (e: KeyboardEvent<SVGGElement>, stageId: string) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onSelectStage(stageId);
    }
  };

  return (
    <div className="bg-white border border-[#E3DDD1] rounded-md p-4 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-5 border-b border-[#EFEAE0]">
        <div>
          <p className="text-xs font-medium text-[#57534E]">
            İnteraktif Akış Şeması · Ayrıntısını incelemek için herhangi bir aşamaya tıklayın
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-4 text-[11px] text-[#57534E]">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-xs bg-[#14532D] inline-block" aria-hidden="true" />
            <span>Seçili Aşama</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span
              className="w-3 h-3 rotate-45 border border-[#78350F] bg-[#FAF8F3] inline-block"
              aria-hidden="true"
            />
            <span>Usûl Karar Kapısı</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span
              className="w-5 border-t border-dashed border-[#78350F] inline-block"
              aria-hidden="true"
            />
            <span>İcmâ / Revizyon Akışı</span>
          </span>
        </div>
      </div>

      {/* Desktop High-Resolution Interactive SVG Flowchart */}
      <div className="hidden lg:block overflow-x-auto">
        <svg
          viewBox="0 0 1120 486"
          className="w-full h-auto min-w-[960px] select-none"
          role="img"
          aria-label="İslam fıkhı araştırmasında konunun tasavvurundan hüküm inşasına kadar 8 aşamalı iş akış şeması"
        >
          <defs>
            <marker
              id="flow-arrow"
              viewBox="0 0 10 10"
              refX="8.5"
              refY="5"
              markerWidth="6.5"
              markerHeight="6.5"
              orient="auto-start-reverse"
            >
              <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#57534E" />
            </marker>
            <marker
              id="flow-arrow-accent"
              viewBox="0 0 10 10"
              refX="8.5"
              refY="5"
              markerWidth="6.5"
              markerHeight="6.5"
              orient="auto-start-reverse"
            >
              <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#78350F" />
            </marker>
          </defs>

          {/* 4 Phase Column Frames */}
          {PHASE_COLUMNS.map((col) => (
            <g key={col.label}>
              <rect
                x={col.x}
                y={18}
                width={col.w}
                height={406}
                rx={6}
                fill="#FAF8F3"
                stroke="#E8E2D6"
                strokeWidth="1"
              />
              <text
                x={col.x + col.w / 2}
                y={46}
                textAnchor="middle"
                fill="#57534E"
                fontSize="12"
                fontWeight="600"
                fontFamily="system-ui, sans-serif"
              >
                {col.label}
              </text>
              <line
                x1={col.x + 18}
                y1={60}
                x2={col.x + col.w - 18}
                y2={60}
                stroke="#E3DDD1"
                strokeWidth="1"
              />
            </g>
          ))}

          {/* Connecting Arrows */}
          <g fill="none" stroke="#57534E" strokeWidth="1.5">
            {/* 01 -> 02 */}
            <path d="M 146 170 L 146 202" markerEnd="url(#flow-arrow)" />

            {/* 02 -> Decision 1 (İcmâ) */}
            <path d="M 146 274 L 146 312" markerEnd="url(#flow-arrow)" />

            {/* Decision 1 (Hayır) -> 03 */}
            <path d="M 218 356 L 284 356 L 284 136 L 310 136" markerEnd="url(#flow-arrow)" />

            {/* 03 -> Decision 2 (Açık Nass) */}
            <path d="M 422 170 L 422 200" markerEnd="url(#flow-arrow)" />

            {/* Decision 2 (Evet) -> 04 */}
            <path d="M 422 288 L 422 318" markerEnd="url(#flow-arrow)" />

            {/* Decision 2 (Hayır / Kıyas) -> 05 */}
            <path d="M 498 244 L 548 244 L 548 124 L 586 124" markerEnd="url(#flow-arrow)" />

            {/* 04 -> 05 */}
            <path d="M 530 356 L 560 356 L 560 144 L 586 144" markerEnd="url(#flow-arrow)" />

            {/* 05 -> 06 */}
            <path d="M 698 170 L 698 202" markerEnd="url(#flow-arrow)" />

            {/* 06 -> Decision 3 (Makâsıd) */}
            <path d="M 698 274 L 698 312" markerEnd="url(#flow-arrow)" />

            {/* Decision 3 (Evet) -> 07 */}
            <path d="M 774 356 L 836 356 L 836 136 L 862 136" markerEnd="url(#flow-arrow)" />

            {/* 07 -> 08 */}
            <path d="M 974 170 L 974 240" markerEnd="url(#flow-arrow)" />
          </g>

          {/* Dashed Special Flows (İcmâ Shortcut & Makâsıd Revision Loop) */}
          <g fill="none" stroke="#78350F" strokeWidth="1.5" strokeDasharray="5 4">
            {/* Decision 1 (Evet: İcmâ) -> 08 via clean bottom corridor */}
            <path
              d="M 146 398 L 146 456 L 974 456 L 974 328"
              markerEnd="url(#flow-arrow-accent)"
            />

            {/* Decision 3 (Hayır: Revizyon) -> 05 */}
            <path
              d="M 622 356 L 576 356 L 576 160 L 586 160"
              markerEnd="url(#flow-arrow-accent)"
            />
          </g>

          {/* Branch Labels */}
          <g fontSize="10.5" fontWeight="600" fontFamily="system-ui, sans-serif">
            <text x="246" y="349" textAnchor="middle" fill="#44403C">
              Hayır
            </text>
            <text x="432" y="308" textAnchor="start" fill="#14532D">
              Evet
            </text>
            <text x="524" y="236" textAnchor="middle" fill="#44403C">
              Hayır
            </text>
            <text x="804" y="349" textAnchor="middle" fill="#14532D">
              Evet
            </text>
            <text x="598" y="349" textAnchor="middle" fill="#78350F">
              Revize
            </text>

            {/* Bottom İcmâ corridor clean label background & text */}
            <rect x="415" y="444" width="290" height="22" fill="#FFFFFF" />
            <text x="560" y="459" textAnchor="middle" fill="#78350F" fontSize="11">
              Evet · Kat’î İcmâ sabit ise doğrudan Hüküm aşamasına geçilir
            </text>
          </g>

          {/* Decision Gate 1: İcmâ */}
          <g
            role="button"
            tabIndex={0}
            onClick={() => onSelectStage('tahrir')}
            onKeyDown={(e) => handleNodeKeyDown(e, 'tahrir')}
            className="cursor-pointer"
          >
            <polygon
              points="146,314 218,356 146,398 74,356"
              fill="#FFFFFF"
              stroke="#78350F"
              strokeWidth="1.5"
            />
            <text
              x="146"
              y="352"
              textAnchor="middle"
              fill="#78350F"
              fontSize="11"
              fontWeight="600"
              fontFamily="system-ui, sans-serif"
            >
              Kat’î İcmâ
            </text>
            <text
              x="146"
              y="368"
              textAnchor="middle"
              fill="#78350F"
              fontSize="11"
              fontWeight="600"
              fontFamily="system-ui, sans-serif"
            >
              Sabit mi?
            </text>
          </g>

          {/* Decision Gate 2: Açık Nass */}
          <g
            role="button"
            tabIndex={0}
            onClick={() => onSelectStage('nass-subut')}
            onKeyDown={(e) => handleNodeKeyDown(e, 'nass-subut')}
            className="cursor-pointer"
          >
            <polygon
              points="422,202 498,244 422,286 346,244"
              fill="#FFFFFF"
              stroke="#78350F"
              strokeWidth="1.5"
            />
            <text
              x="422"
              y="240"
              textAnchor="middle"
              fill="#78350F"
              fontSize="11"
              fontWeight="600"
              fontFamily="system-ui, sans-serif"
            >
              Açık ve Sahih
            </text>
            <text
              x="422"
              y="256"
              textAnchor="middle"
              fill="#78350F"
              fontSize="11"
              fontWeight="600"
              fontFamily="system-ui, sans-serif"
            >
              Nass Var mı?
            </text>
          </g>

          {/* Decision Gate 3: Makâsıd */}
          <g
            role="button"
            tabIndex={0}
            onClick={() => onSelectStage('makasid-kaide')}
            onKeyDown={(e) => handleNodeKeyDown(e, 'makasid-kaide')}
            className="cursor-pointer"
          >
            <polygon
              points="698,314 774,356 698,398 622,356"
              fill="#FFFFFF"
              stroke="#78350F"
              strokeWidth="1.5"
            />
            <text
              x="698"
              y="352"
              textAnchor="middle"
              fill="#78350F"
              fontSize="11"
              fontWeight="600"
              fontFamily="system-ui, sans-serif"
            >
              Makâsıd ve Meâlât
            </text>
            <text
              x="698"
              y="368"
              textAnchor="middle"
              fill="#78350F"
              fontSize="11"
              fontWeight="600"
              fontFamily="system-ui, sans-serif"
            >
              Uygun mu?
            </text>
          </g>

          {/* 8 Interactive Stage Nodes */}
          {NODE_LAYOUT.map((node) => {
            const stage = stageMap.get(node.id);
            if (!stage) return null;
            const isActive = activeStageId === stage.id;
            const isDone = completedStageIds.has(stage.id);
            const isFinal = stage.id === 'hukum-tahrir';

            const fill = isActive ? '#14532D' : isFinal ? '#F1EDE4' : '#FFFFFF';
            const stroke = isActive ? '#14532D' : isDone ? '#14532D' : '#C8BFA9';
            const titleColor = isActive ? '#FFFFFF' : '#1C1917';
            const subColor = isActive ? '#D9EDE0' : '#57534E';
            const numColor = isActive ? '#BCE0CA' : '#14532D';

            return (
              <g
                key={node.id}
                role="button"
                tabIndex={0}
                aria-label={`${stage.stepNumber}. aşama: ${stage.title}`}
                aria-pressed={isActive}
                onClick={() => onSelectStage(stage.id)}
                onKeyDown={(e) => handleNodeKeyDown(e, stage.id)}
                className="cursor-pointer focus:outline-none"
              >
                <rect
                  x={node.x}
                  y={node.y}
                  width={node.w}
                  height={node.h}
                  rx={6}
                  fill={fill}
                  stroke={stroke}
                  strokeWidth={isActive ? '2' : isFinal ? '1.5' : '1.25'}
                />
                <text
                  x={node.x + 14}
                  y={node.y + 22}
                  fill={numColor}
                  fontSize="11"
                  fontWeight="700"
                  fontFamily="ui-monospace, monospace"
                >
                  {stage.stepNumber}
                </text>
                {isDone && (
                  <text
                    x={node.x + node.w - 14}
                    y={node.y + 22}
                    textAnchor="end"
                    fill={isActive ? '#BCE0CA' : '#14532D'}
                    fontSize="11"
                    fontWeight="700"
                    fontFamily="system-ui, sans-serif"
                  >
                    ✓ Tamam
                  </text>
                )}
                <text
                  x={node.x + 14}
                  y={node.y + 42}
                  fill={titleColor}
                  fontSize={isFinal ? '14' : '13.5'}
                  fontWeight="600"
                  fontFamily="Georgia, serif"
                >
                  {stage.shortTitle}
                </text>
                <text
                  x={node.x + 14}
                  y={node.y + (isFinal ? 63 : 58)}
                  fill={subColor}
                  fontSize="10.5"
                  fontFamily="system-ui, sans-serif"
                >
                  {node.subtitle}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Mobile / Tablet Vertical Interactive Workflow Rail */}
      <ol className="lg:hidden space-y-2">
        {stages.map((stage, idx) => {
          const isActive = activeStageId === stage.id;
          const isDone = completedStageIds.has(stage.id);
          return (
            <li key={stage.id} className="space-y-2">
              <button
                type="button"
                onClick={() => onSelectStage(stage.id)}
                className={`w-full text-left p-4 rounded-md border transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#14532D] border-[#14532D] text-white'
                    : 'bg-[#FAF8F3] border-[#E3DDD1] text-[#1C1917] hover:bg-[#F1EDE4]'
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-xs mb-1">
                  <span
                    className={`font-mono font-semibold tabular-nums ${
                      isActive ? 'text-white/80' : 'text-[#14532D]'
                    }`}
                  >
                    {stage.stepNumber} · {stage.phase}
                  </span>
                  {isDone && (
                    <span
                      className={`inline-flex items-center gap-1 text-[11px] font-medium ${
                        isActive ? 'text-white' : 'text-[#14532D]'
                      }`}
                    >
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      Tamam
                    </span>
                  )}
                </div>
                <p className="font-serif text-lg font-semibold leading-snug">{stage.title}</p>
              </button>

              {stage.decisionGate && (
                <div className="mx-3 px-3.5 py-2.5 bg-white border border-dashed border-[#C8BFA9] rounded-md text-xs text-[#57534E] space-y-1">
                  <div className="flex items-center gap-1.5 font-semibold text-[#78350F]">
                    <GitBranch className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>Karar Kapısı: {stage.decisionGate.question}</span>
                  </div>
                  <p>
                    <strong className="text-[#14532D]">Evet:</strong> {stage.decisionGate.yesPath}
                  </p>
                  <p>
                    <strong className="text-[#78350F]">Hayır:</strong> {stage.decisionGate.noPath}
                  </p>
                </div>
              )}

              {idx < stages.length - 1 && (
                <div className="flex justify-center text-[#A8A29E]" aria-hidden="true">
                  <ArrowDown className="w-4 h-4" />
                </div>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
