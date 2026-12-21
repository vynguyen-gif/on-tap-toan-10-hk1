import React, { useState } from 'react';
import { Maximize2, X, Eye } from 'lucide-react';
import type { FigureSpec } from '../types/figure';

interface GeometryFigureProps {
  spec: FigureSpec;
  showSolutionOverlay?: boolean;
  allowToggleOverlay?: boolean;
  compact?: boolean;
}

export const GeometryFigure: React.FC<GeometryFigureProps> = ({
  spec,
  showSolutionOverlay = false,
  allowToggleOverlay = false,
  compact = false,
}) => {
  const [expanded, setExpanded] = useState(false);
  const [localOverlay, setLocalOverlay] = useState(showSolutionOverlay);

  const effectiveOverlay = allowToggleOverlay ? localOverlay : showSolutionOverlay;

  const hasSolutionItems =
    (spec.polygons?.some((p) => p.showIn === 'solution') ?? false) ||
    (spec.segments?.some((s) => s.showIn === 'solution') ?? false) ||
    (spec.vectors?.some((v) => v.showIn === 'solution') ?? false) ||
    (spec.rightAngles?.some((r) => r.showIn === 'solution') ?? false) ||
    (spec.angleArcs?.some((a) => a.showIn === 'solution') ?? false) ||
    (spec.points?.some((pt) => pt.showIn === 'solution') ?? false) ||
    (spec.labels?.some((l) => l.showIn === 'solution') ?? false);

  const W = spec.width ?? 360;
  const H = spec.height ?? 240;
  const pad = spec.pad ?? 28;
  const { minX, maxX, minY, maxY } = spec.bounds;

  const mathW = Math.max(0.001, maxX - minX);
  const mathH = Math.max(0.001, maxY - minY);
  const scale = Math.min((W - 2 * pad) / mathW, (H - 2 * pad) / mathH);
  const offsetX = (W - mathW * scale) / 2;
  const offsetY = (H - mathH * scale) / 2;

  const toSvg = (x: number, y: number): [number, number] => [
    offsetX + (x - minX) * scale,
    H - (offsetY + (y - minY) * scale),
  ];

  const isVisible = (showIn?: 'always' | 'question' | 'solution') => {
    if (!showIn || showIn === 'always') return true;
    if (showIn === 'question') return !effectiveOverlay;
    return effectiveOverlay;
  };

  const pointMap = new Map(spec.points?.map((p) => [p.id, p]) ?? []);
  const getPointSvg = (id: string): [number, number] | null => {
    const p = pointMap.get(id);
    if (!p) return null;
    return toSvg(p.x, p.y);
  };

  // Unique marker prefix so multiple SVGs on the same page don't clash
  const markerPrefix = `fig-${spec.id}`;

  const renderSvgContent = () => (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full h-auto select-none"
      role="img"
      aria-label={spec.title}
    >
      <defs>
        {['#4f46e5', '#dc2626', '#059669', '#d97706', '#0284c7', '#1e293b', '#7c3aed'].map(
          (col, idx) => (
            <marker
              key={col}
              id={`${markerPrefix}-arrow-${idx}`}
              viewBox="0 0 10 10"
              refX="8.5"
              refY="5"
              markerWidth="6.5"
              markerHeight="6.5"
              orient="auto-start-reverse"
            >
              <path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill={col} />
            </marker>
          )
        )}
        <marker
          id={`${markerPrefix}-axis-arrow`}
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto"
        >
          <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#475569" />
        </marker>
      </defs>

      {/* Cartesian Grid & Axes */}
      {spec.grid?.showGrid &&
        (() => {
          const step = spec.grid.step ?? 1;
          const lines: React.ReactNode[] = [];
          const xStart = Math.ceil(minX / step) * step;
          const yStart = Math.ceil(minY / step) * step;

          for (let gx = xStart; gx <= maxX + 1e-6; gx += step) {
            const [sx] = toSvg(gx, 0);
            const [, sy1] = toSvg(0, minY);
            const [, sy2] = toSvg(0, maxY);
            lines.push(
              <line
                key={`gx-${gx}`}
                x1={sx}
                y1={sy1}
                x2={sx}
                y2={sy2}
                stroke={Math.abs(gx) < 1e-6 ? 'transparent' : '#e2e8f0'}
                strokeWidth="1"
              />
            );
          }
          for (let gy = yStart; gy <= maxY + 1e-6; gy += step) {
            const [sx1, sy] = toSvg(minX, gy);
            const [sx2] = toSvg(maxX, gy);
            lines.push(
              <line
                key={`gy-${gy}`}
                x1={sx1}
                y1={sy}
                x2={sx2}
                y2={sy}
                stroke={Math.abs(gy) < 1e-6 ? 'transparent' : '#e2e8f0'}
                strokeWidth="1"
              />
            );
          }
          return <g>{lines}</g>;
        })()}

      {spec.grid?.showAxes &&
        (() => {
          const step = spec.grid.step ?? 1;
          const [ox, oy] = toSvg(0, 0);
          const [xMinSvg] = toSvg(minX, 0);
          const [xMaxSvg] = toSvg(maxX, 0);
          const [, yMinSvg] = toSvg(0, minY);
          const [, yMaxSvg] = toSvg(0, maxY);
          const xStart = Math.ceil(minX / step) * step;
          const yStart = Math.ceil(minY / step) * step;

          return (
            <g>
              {/* Ox axis */}
              <line
                x1={xMinSvg - 6}
                y1={oy}
                x2={xMaxSvg + 10}
                y2={oy}
                stroke="#475569"
                strokeWidth="1.5"
                markerEnd={`url(#${markerPrefix}-axis-arrow)`}
              />
              {/* Oy axis */}
              <line
                x1={ox}
                y1={yMinSvg + 6}
                x2={ox}
                y2={yMaxSvg - 10}
                stroke="#475569"
                strokeWidth="1.5"
                markerEnd={`url(#${markerPrefix}-axis-arrow)`}
              />
              <text
                x={xMaxSvg + 12}
                y={oy + 14}
                fontSize="12"
                fontWeight="600"
                fontStyle="italic"
                fill="#334155"
              >
                x
              </text>
              <text
                x={ox + 9}
                y={yMaxSvg - 6}
                fontSize="12"
                fontWeight="600"
                fontStyle="italic"
                fill="#334155"
              >
                y
              </text>
              {!spec.grid.hideOriginLabel && (
                <text x={ox - 12} y={oy + 13} fontSize="11" fontWeight="600" fill="#475569">
                  O
                </text>
              )}
              {Array.from(
                { length: Math.floor((maxX - xStart) / step) + 1 },
                (_, i) => xStart + i * step
              )
                .filter((v) => Math.abs(v) > 1e-6)
                .map((gx) => {
                  const [sx] = toSvg(gx, 0);
                  return (
                    <g key={`tx-${gx}`}>
                      <line x1={sx} y1={oy - 2.5} x2={sx} y2={oy + 2.5} stroke="#64748b" />
                      <text
                        x={sx}
                        y={oy + 13}
                        fontSize="10"
                        textAnchor="middle"
                        fill="#64748b"
                      >
                        {Number.isInteger(gx) ? gx : gx.toFixed(1)}
                      </text>
                    </g>
                  );
                })}
              {Array.from(
                { length: Math.floor((maxY - yStart) / step) + 1 },
                (_, i) => yStart + i * step
              )
                .filter((v) => Math.abs(v) > 1e-6)
                .map((gy) => {
                  const [, sy] = toSvg(0, gy);
                  return (
                    <g key={`ty-${gy}`}>
                      <line x1={ox - 2.5} y1={sy} x2={ox + 2.5} y2={sy} stroke="#64748b" />
                      <text
                        x={ox - 7}
                        y={sy + 3.5}
                        fontSize="10"
                        textAnchor="end"
                        fill="#64748b"
                      >
                        {Number.isInteger(gy) ? gy : gy.toFixed(1)}
                      </text>
                    </g>
                  );
                })}
            </g>
          );
        })()}

      {/* Polygons */}
      {spec.polygons?.map((poly, idx) => {
        if (!isVisible(poly.showIn)) return null;
        const pts = poly.points
          .map((id) => getPointSvg(id))
          .filter((p): p is [number, number] => p !== null);
        if (pts.length < 2) return null;
        return (
          <polygon
            key={`poly-${idx}`}
            points={pts.map((p) => p.join(',')).join(' ')}
            fill={poly.fill ?? 'rgba(79, 70, 229, 0.06)'}
            stroke={poly.stroke ?? '#1e293b'}
            strokeWidth={poly.strokeWidth ?? 1.8}
            strokeDasharray={poly.dashed ? '5,4' : undefined}
            strokeLinejoin="round"
          />
        );
      })}

      {/* Ground / Ceiling Hatches */}
      {spec.groundHatches?.map((gh, idx) => {
        const [sx1, sy1] = toSvg(gh.x1, gh.y1);
        const [sx2, sy2] = toSvg(gh.x2, gh.y2);
        const dx = sx2 - sx1;
        const dy = sy2 - sy1;
        const len = Math.hypot(dx, dy);
        if (len < 1) return null;
        const ux = dx / len;
        const uy = dy / len;
        const sign = gh.side === 'above' ? -1 : 1;
        const nx = -uy * sign;
        const ny = ux * sign;
        const count = Math.floor(len / 11);
        const ticks = Array.from({ length: count + 1 }, (_, i) => {
          const t = i * 11;
          const bx = sx1 + ux * t;
          const by = sy1 + uy * t;
          return (
            <line
              key={i}
              x1={bx}
              y1={by}
              x2={bx + nx * 6 - ux * 4}
              y2={by + ny * 6 - uy * 4}
              stroke={gh.color ?? '#94a3b8'}
              strokeWidth="1.1"
            />
          );
        });
        return (
          <g key={`gh-${idx}`}>
            <line
              x1={sx1}
              y1={sy1}
              x2={sx2}
              y2={sy2}
              stroke={gh.color ?? '#475569'}
              strokeWidth="2"
              strokeLinecap="round"
            />
            {ticks}
          </g>
        );
      })}

      {/* Physics boxes */}
      {spec.boxes?.map((b, idx) => {
        const [cx, cy] = toSvg(b.cx, b.cy);
        const bw = b.w * scale;
        const bh = b.h * scale;
        return (
          <g
            key={`box-${idx}`}
            transform={`rotate(${-(b.angleDeg ?? 0)}, ${cx}, ${cy})`}
          >
            <rect
              x={cx - bw / 2}
              y={cy - bh / 2}
              width={bw}
              height={bh}
              rx={4}
              fill={b.fill ?? '#e0e7ff'}
              stroke={b.stroke ?? '#4338ca'}
              strokeWidth="1.7"
            />
            {b.label && (
              <text
                x={cx}
                y={cy + 4}
                fontSize="11"
                fontWeight="600"
                textAnchor="middle"
                fill="#312e81"
              >
                {b.label}
              </text>
            )}
          </g>
        );
      })}

      {/* Segments */}
      {spec.segments?.map((seg, idx) => {
        if (!isVisible(seg.showIn)) return null;
        const p1 = getPointSvg(seg.from);
        const p2 = getPointSvg(seg.to);
        if (!p1 || !p2) return null;
        const [x1, y1] = p1;
        const [x2, y2] = p2;
        const mx = (x1 + x2) / 2;
        const my = (y1 + y2) / 2;
        const dx = x2 - x1;
        const dy = y2 - y1;
        const len = Math.hypot(dx, dy) || 1;
        const ux = dx / len;
        const uy = dy / len;
        const nx = -uy;
        const ny = ux;

        return (
          <g key={`seg-${idx}`}>
            <line
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke={seg.color ?? '#1e293b'}
              strokeWidth={seg.width ?? 1.8}
              strokeDasharray={seg.dashed ? '5,4' : undefined}
              strokeLinecap="round"
            />
            {seg.ticks &&
              Array.from({ length: seg.ticks }, (_, ti) => {
                const offset = (ti - (seg.ticks! - 1) / 2) * 3.8;
                const cx = mx + ux * offset;
                const cy = my + uy * offset;
                return (
                  <line
                    key={ti}
                    x1={cx - nx * 4.5}
                    y1={cy - ny * 4.5}
                    x2={cx + nx * 4.5}
                    y2={cy + ny * 4.5}
                    stroke={seg.color ?? '#475569'}
                    strokeWidth="1.5"
                  />
                );
              })}
            {seg.label && (
              <text
                x={mx + (seg.labelOffset?.[0] ?? 0)}
                y={my + (seg.labelOffset?.[1] ?? -6)}
                fontSize="11.5"
                fontWeight="600"
                textAnchor="middle"
                fill={seg.color ?? '#0f172a'}
                paintOrder="stroke"
                stroke="#ffffff"
                strokeWidth="3.5"
                strokeLinejoin="round"
              >
                {seg.label}
              </text>
            )}
          </g>
        );
      })}

      {/* Right angles */}
      {spec.rightAngles?.map((ra, idx) => {
        if (!isVisible(ra.showIn)) return null;
        const pv = getPointSvg(ra.vertex);
        const p1 = getPointSvg(ra.p1);
        const p2 = getPointSvg(ra.p2);
        if (!pv || !p1 || !p2) return null;
        const s = ra.size ?? 11;
        const l1 = Math.hypot(p1[0] - pv[0], p1[1] - pv[1]) || 1;
        const l2 = Math.hypot(p2[0] - pv[0], p2[1] - pv[1]) || 1;
        const u1x = ((p1[0] - pv[0]) / l1) * s;
        const u1y = ((p1[1] - pv[1]) / l1) * s;
        const u2x = ((p2[0] - pv[0]) / l2) * s;
        const u2y = ((p2[1] - pv[1]) / l2) * s;
        const d = `M ${pv[0] + u1x} ${pv[1] + u1y} L ${pv[0] + u1x + u2x} ${pv[1] + u1y + u2y} L ${pv[0] + u2x} ${pv[1] + u2y}`;
        return (
          <path
            key={`ra-${idx}`}
            d={d}
            fill="none"
            stroke={ra.color ?? '#dc2626'}
            strokeWidth="1.5"
          />
        );
      })}

      {/* Angle arcs */}
      {spec.angleArcs?.map((arc, idx) => {
        if (!isVisible(arc.showIn)) return null;
        const pv = getPointSvg(arc.vertex);
        const p1 = getPointSvg(arc.p1);
        const p2 = getPointSvg(arc.p2);
        if (!pv || !p1 || !p2) return null;
        const r = arc.radius ?? 22;
        const a1 = Math.atan2(p1[1] - pv[1], p1[0] - pv[0]);
        const a2 = Math.atan2(p2[1] - pv[1], p2[0] - pv[0]);
        let diff = a2 - a1;
        while (diff > Math.PI) diff -= 2 * Math.PI;
        while (diff < -Math.PI) diff += 2 * Math.PI;
        const sx = pv[0] + r * Math.cos(a1);
        const sy = pv[1] + r * Math.sin(a1);
        const ex = pv[0] + r * Math.cos(a1 + diff);
        const ey = pv[1] + r * Math.sin(a1 + diff);
        const sweepFlag = diff >= 0 ? 1 : 0;
        const midA = a1 + diff / 2;
        const lr = r + (arc.labelRadiusOffset ?? 14);
        const lx = pv[0] + lr * Math.cos(midA);
        const ly = pv[1] + lr * Math.sin(midA) + 4;
        const pathD = `M ${pv[0]} ${pv[1]} L ${sx} ${sy} A ${r} ${r} 0 0 ${sweepFlag} ${ex} ${ey} Z`;
        const arcD = `M ${sx} ${sy} A ${r} ${r} 0 0 ${sweepFlag} ${ex} ${ey}`;
        return (
          <g key={`arc-${idx}`}>
            <path d={pathD} fill={arc.fill ?? 'rgba(245, 158, 11, 0.14)'} stroke="none" />
            <path d={arcD} fill="none" stroke={arc.color ?? '#d97706'} strokeWidth="1.6" />
            {arc.label && (
              <text
                x={lx}
                y={ly}
                fontSize="11"
                fontWeight="700"
                textAnchor="middle"
                fill={arc.color ?? '#b45309'}
                paintOrder="stroke"
                stroke="#ffffff"
                strokeWidth="3"
              >
                {arc.label}
              </text>
            )}
          </g>
        );
      })}

      {/* Vectors */}
      {spec.vectors?.map((vec, idx) => {
        if (!isVisible(vec.showIn)) return null;
        const p1 = getPointSvg(vec.from);
        const p2 = getPointSvg(vec.to);
        if (!p1 || !p2) return null;
        const palette = [
          '#4f46e5',
          '#dc2626',
          '#059669',
          '#d97706',
          '#0284c7',
          '#1e293b',
          '#7c3aed',
        ];
        const col = vec.color ?? '#4f46e5';
        const cIdx = palette.indexOf(col);
        const markerId =
          cIdx >= 0 ? `${markerPrefix}-arrow-${cIdx}` : `${markerPrefix}-arrow-0`;
        const mx = (p1[0] + p2[0]) / 2;
        const my = (p1[1] + p2[1]) / 2;
        return (
          <g key={`vec-${idx}`}>
            <line
              x1={p1[0]}
              y1={p1[1]}
              x2={p2[0]}
              y2={p2[1]}
              stroke={col}
              strokeWidth={vec.width ?? 2.2}
              strokeDasharray={vec.dashed ? '5,4' : undefined}
              markerEnd={`url(#${markerId})`}
            />
            {vec.label && (
              <text
                x={mx + (vec.labelOffset?.[0] ?? 0)}
                y={my + (vec.labelOffset?.[1] ?? -8)}
                fontSize="11.5"
                fontWeight="700"
                textAnchor="middle"
                fill={col}
                paintOrder="stroke"
                stroke="#ffffff"
                strokeWidth="3.5"
              >
                {vec.label}
              </text>
            )}
          </g>
        );
      })}

      {/* Points */}
      {spec.points?.map((pt) => {
        if (!isVisible(pt.showIn)) return null;
        const [sx, sy] = toSvg(pt.x, pt.y);
        const showDot = pt.dot !== false;
        const col = pt.color ?? (pt.showIn === 'solution' ? '#dc2626' : '#0f172a');
        return (
          <g key={`pt-${pt.id}`}>
            {showDot && (
              <circle
                cx={sx}
                cy={sy}
                r={pt.radius ?? 3.4}
                fill={col}
                stroke="#ffffff"
                strokeWidth="1.2"
              />
            )}
            {pt.label && (
              <text
                x={sx + (pt.labelOffset?.[0] ?? 7)}
                y={sy + (pt.labelOffset?.[1] ?? -6)}
                fontSize="12"
                fontWeight="700"
                fill={col}
                paintOrder="stroke"
                stroke="#ffffff"
                strokeWidth="3.5"
                strokeLinejoin="round"
              >
                {pt.label}
              </text>
            )}
          </g>
        );
      })}

      {/* Extra Annotations / Labels */}
      {spec.labels?.map((lb, idx) => {
        if (!isVisible(lb.showIn)) return null;
        const [sx, sy] = toSvg(lb.x, lb.y);
        return (
          <text
            key={`lbl-${idx}`}
            x={sx + (lb.offset?.[0] ?? 0)}
            y={sy + (lb.offset?.[1] ?? 0)}
            fontSize={lb.size ?? 11.5}
            fontWeight={lb.bold ? '700' : '500'}
            fontStyle={lb.italic ? 'italic' : 'normal'}
            textAnchor={lb.align ?? 'middle'}
            fill={lb.color ?? '#334155'}
            paintOrder="stroke"
            stroke="#ffffff"
            strokeWidth="3.5"
          >
            {lb.text}
          </text>
        );
      })}
    </svg>
  );

  return (
    <>
      <div
        className={`rounded-xl border border-slate-200 bg-white/95 shadow-xs overflow-hidden ${
          compact ? 'max-w-[300px]' : 'max-w-[400px]'
        }`}
      >
        <div className="flex items-center justify-between gap-2 px-3 py-1.5 bg-slate-50 border-b border-slate-100">
          <span className="text-[11px] font-semibold text-slate-600 truncate">
            {spec.title}
          </span>
          <div className="flex items-center gap-1 shrink-0">
            {allowToggleOverlay && hasSolutionItems && (
              <button
                type="button"
                onClick={() => setLocalOverlay((v) => !v)}
                className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-medium transition-colors cursor-pointer ${
                  localOverlay
                    ? 'bg-rose-50 text-rose-700 border border-rose-200'
                    : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
                }`}
                title="Bật/tắt hình phân tích lời giải"
              >
                <Eye className="w-3 h-3" />
                {localOverlay ? 'Ẩn gợi ý hình' : 'Hình giải'}
              </button>
            )}
            <button
              type="button"
              onClick={() => setExpanded(true)}
              className="p-1 rounded-md text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 transition-colors cursor-pointer"
              title="Phóng to hình vẽ"
            >
              <Maximize2 className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
        <div className="p-2">{renderSvgContent()}</div>
        {spec.caption && (
          <div className="px-3 py-1.5 text-[11px] text-slate-500 bg-slate-50/70 border-t border-slate-100">
            {spec.caption}
          </div>
        )}
      </div>

      {expanded && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4"
          onClick={() => setExpanded(false)}
        >
          <div
            className="relative w-full max-w-2xl rounded-2xl bg-white shadow-2xl border border-slate-200 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100 bg-slate-50">
              <h4 className="font-semibold text-sm text-slate-800">{spec.title}</h4>
              <div className="flex items-center gap-2">
                {allowToggleOverlay && hasSolutionItems && (
                  <button
                    type="button"
                    onClick={() => setLocalOverlay((v) => !v)}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium cursor-pointer ${
                      localOverlay
                        ? 'bg-rose-50 text-rose-700 border border-rose-200'
                        : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    <Eye className="w-3.5 h-3.5" />
                    {localOverlay ? 'Ẩn đường phụ lời giải' : 'Hiện đường phụ lời giải'}
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setExpanded(false)}
                  className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-200 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
            <div className="p-4">{renderSvgContent()}</div>
          </div>
        </div>
      )}
    </>
  );
};
