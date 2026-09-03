/* eslint-disable prefer-const */
// components/dashboard/CircleFigure.tsx
"use client";

import React, { useId } from "react";

interface Point {
  label: string;
  x: number;
  y: number;
}

interface Angle {
  vertex: string;
  from: string;
  to: string;
  label?: string;
  color?: string;
}

interface Segment {
  from: string;
  to: string;
  color?: string;
  dashed?: boolean;
  thickness?: number;
  vector?: boolean;
}

interface CircleFigureProps {
  title?: string;
  center?: { x: number; y: number; label?: string };
  radius?: number;
  points?: Point[];
  angles?: Angle[];
  segments?: Segment[];
  chords?: { from: string; to: string; color?: string; dashed?: boolean }[];
  highlightedArcs?: { from: string; to: string; color?: string }[];
  tangents?: {
    point: string;
    label?: string;
    color?: string;
    length?: number;
  }[];
  width?: number;
  height?: number;
  showGrid?: boolean;
  showAxes?: boolean;
}

const COLORS = [
  "#F59E0B",
  "#3B82F6",
  "#10B981",
  "#EF4444",
  "#8B5CF6",
  "#EC4899",
  "#F97316",
  "#06B6D4",
];

// Convertit les notations LaTeX en caractères Unicode pour le SVG
function formatLabel(label: string): string {
  if (!label) return "";
  let result = label.replace(/\\alpha/g, "α");
  result = result.replace(/\\theta/g, "θ");
  result = result.replace(/\\beta/g, "β");
  result = result.replace(/\\gamma/g, "γ");
  result = result.replace(/\\delta/g, "δ");
  result = result.replace(/\\pi/g, "π");
  result = result.replace(/\\Omega/g, "Ω");
  result = result.replace(/\\omega/g, "ω");
  result = result.replace(/\\varphi/g, "φ");
  result = result.replace(/\\phi/g, "φ");
  result = result.replace(/\\sqrt\{([^}]*)\}/g, "√$1");
  result = result.replace(/\\frac\{([^}]*)\}\{([^}]*)\}/g, "$1/$2");
  result = result.replace(/(\d)\\alpha/g, "$1α");
  result = result.replace(/(\d)\\theta/g, "$1θ");
  return result;
}

export default function CircleFigure({
  title = "Cercle",
  center = { x: 0, y: 0, label: "O" },
  radius = 3,
  points = [],
  angles = [],
  segments = [],
  chords = [],
  highlightedArcs = [],
  tangents = [],
  width = 500,
  height = 450,
  showGrid = true,
  showAxes = true,
}: CircleFigureProps) {
  const uid = useId().replace(/[:]/g, "");
  const arrowIdSmall = `arrowhead-small-${uid}`;

  const scale = 60;
  const margin = 40;
  const centerX = width / 2;
  const centerY = height / 2;

  const toSvgX = (x: number) => centerX + x * scale;
  const toSvgY = (y: number) => centerY - y * scale;

  const findPoint = (label: string): Point | undefined => {
    const found = points.find((p) => p.label === label);
    if (found) return found;
    if (label === center.label) {
      return { label: center.label || "O", x: center.x, y: center.y };
    }
    return undefined;
  };

  const getAngle = (point: Point): number => {
    return Math.atan2(point.y - center.y, point.x - center.x);
  };

  return (
    <div className="flex flex-col items-center my-4">
      {title && (
        <p className="text-sm font-bold text-[#1E293B] dark:text-white mb-2">
          {title}
        </p>
      )}
      <svg
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        className="border-2 border-slate-200 dark:border-slate-700 rounded-xl bg-white dark:bg-slate-900"
      >
        <defs>
          <marker
            id={arrowIdSmall}
            viewBox="0 0 10 10"
            refX="8.5"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            markerUnits="userSpaceOnUse"
            orient="auto-start-reverse"
          >
            <path d="M0,0 L10,5 L0,10 L2.5,5 Z" fill="currentColor" />
          </marker>
        </defs>

        {/* Grille */}
        {showGrid && (
          <g stroke="#e2e8f0" strokeWidth="0.5">
            {Array.from(
              { length: Math.round(width / scale) + 2 },
              (_, i) => i - Math.floor(width / scale / 2) - 1,
            ).map((i) => (
              <line
                key={`v-${i}`}
                x1={centerX + i * scale}
                y1={margin}
                x2={centerX + i * scale}
                y2={height - margin}
              />
            ))}
            {Array.from(
              { length: Math.round(height / scale) + 2 },
              (_, i) => i - Math.floor(height / scale / 2) - 1,
            ).map((i) => (
              <line
                key={`h-${i}`}
                x1={margin}
                y1={centerY - i * scale}
                x2={width - margin}
                y2={centerY - i * scale}
              />
            ))}
          </g>
        )}

        {/* Axes */}
        {showAxes && (
          <g stroke="#94A3B8" strokeWidth="1" opacity={0.5}>
            <line x1={margin} y1={centerY} x2={width - margin} y2={centerY} />
            <line x1={centerX} y1={margin} x2={centerX} y2={height - margin} />
          </g>
        )}

        {/* Cercle principal */}
        <circle
          cx={toSvgX(center.x)}
          cy={toSvgY(center.y)}
          r={radius * scale}
          fill="none"
          stroke="#1E293B"
          strokeWidth="2"
          className="dark:stroke-white"
        />

        {/* Centre du cercle */}
        <circle
          cx={toSvgX(center.x)}
          cy={toSvgY(center.y)}
          r="4"
          fill="#1E293B"
          className="dark:fill-white"
        />
        {center.label && (
          <text
            x={toSvgX(center.x) + 8}
            y={toSvgY(center.y) + 4}
            className="text-sm font-bold fill-[#1E293B] dark:fill-white"
          >
            {center.label}
          </text>
        )}

        {/* Tangentes */}
        {tangents.map((tan, i) => {
          const point = findPoint(tan.point);
          if (!point) return null;

          const color = tan.color || "#8B5CF6";
          const dx = point.x - center.x;
          const dy = point.y - center.y;
          const len = Math.sqrt(dx * dx + dy * dy) || 1;
          const tx = -dy / len;
          const ty = dx / len;
          const ext = tan.length ?? 2;

          const p1x = point.x - tx * ext;
          const p1y = point.y - ty * ext;
          const p2x = point.x + tx * ext;
          const p2y = point.y + ty * ext;

          return (
            <g key={`tangent-${i}`}>
              <line
                x1={toSvgX(p1x)}
                y1={toSvgY(p1y)}
                x2={toSvgX(p2x)}
                y2={toSvgY(p2y)}
                stroke={color}
                strokeWidth={2}
                strokeDasharray="6,4"
              />
              {tan.label && (
                <text
                  x={toSvgX(p2x) + 6}
                  y={toSvgY(p2y) + 4}
                  fontSize="14"
                  fontWeight="700"
                  fill={color}
                >
                  {formatLabel(tan.label)}
                </text>
              )}
            </g>
          );
        })}

        {/* Cordes */}
        {chords.map((chord, i) => {
          const from = findPoint(chord.from);
          const to = findPoint(chord.to);
          if (!from || !to) return null;

          const color = chord.color || COLORS[i % COLORS.length];

          return (
            <line
              key={`chord-${i}`}
              x1={toSvgX(from.x)}
              y1={toSvgY(from.y)}
              x2={toSvgX(to.x)}
              y2={toSvgY(to.y)}
              stroke={color}
              strokeWidth={chord.dashed ? 2 : 2.5}
              strokeDasharray={chord.dashed ? "6,4" : "none"}
              opacity={0.8}
            />
          );
        })}

        {/* Segments */}
        {segments.map((seg, i) => {
          const from = findPoint(seg.from);
          const to = findPoint(seg.to);
          if (!from || !to) return null;

          const color = seg.color || COLORS[(i + 3) % COLORS.length];
          const thickness = seg.thickness || 2;

          let x1 = toSvgX(from.x);
          let y1 = toSvgY(from.y);
          let x2 = toSvgX(to.x);
          let y2 = toSvgY(to.y);

          if (seg.vector) {
            const dx = x2 - x1;
            const dy = y2 - y1;
            const len = Math.hypot(dx, dy) || 1;
            const shorten = 6;
            x2 = x2 - (dx / len) * shorten;
            y2 = y2 - (dy / len) * shorten;
          }

          return (
            <g key={`seg-${i}`}>
              <line
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke={color}
                strokeWidth={thickness}
                strokeDasharray={seg.dashed ? "6,4" : "none"}
                strokeLinecap="round"
                markerEnd={seg.vector ? `url(#${arrowIdSmall})` : undefined}
                color={color}
              />
            </g>
          );
        })}

        {/* Arcs surlignés (arc intercepté) */}
        {highlightedArcs.map((arc, i) => {
          const from = findPoint(arc.from);
          const to = findPoint(arc.to);
          if (!from || !to) return null;

          const color = arc.color || COLORS[(i + 4) % COLORS.length];
          const r = radius * scale;
          const angle1 = getAngle(from);
          const angle2 = getAngle(to);

          let diff = angle2 - angle1;
          if (diff < 0) diff += 2 * Math.PI;

          const largeArc = diff > Math.PI ? 1 : 0;
          const sweep = 0;

          const x1 = toSvgX(from.x);
          const y1 = toSvgY(from.y);
          const x2 = toSvgX(to.x);
          const y2 = toSvgY(to.y);

          return (
            <path
              key={`highlight-${i}`}
              d={`M ${x1} ${y1} A ${r} ${r} 0 ${largeArc} ${sweep} ${x2} ${y2}`}
              fill="none"
              stroke={color}
              strokeWidth="4"
              strokeLinecap="round"
              opacity="0.6"
            />
          );
        })}

        {/* Angles — CORRIGÉ : l'arc doit s'ouvrir À L'INTÉRIEUR de l'angle */}
        {angles.map((angle, i) => {
          const vertex = findPoint(angle.vertex);
          const from = findPoint(angle.from);
          const to = findPoint(angle.to);
          if (!vertex || !from || !to) return null;

          const color = angle.color || COLORS[(i + 2) % COLORS.length];
          const arcRadius = 30;

          const angleFrom = Math.atan2(from.y - vertex.y, from.x - vertex.x);
          const angleTo = Math.atan2(to.y - vertex.y, to.x - vertex.x);

          let startAngle = angleFrom;
          let endAngle = angleTo;
          let diff = endAngle - startAngle;

          // Normaliser pour toujours garder l'angle le plus petit (≤ 180°)
          if (diff < 0) diff += 2 * Math.PI;
          if (diff > Math.PI) {
            const temp = startAngle;
            startAngle = endAngle;
            endAngle = temp;
            diff = 2 * Math.PI - diff;
          }

          const ax = toSvgX(vertex.x) + arcRadius * Math.cos(startAngle);
          const ay = toSvgY(vertex.y) - arcRadius * Math.sin(startAngle);
          const bx = toSvgX(vertex.x) + arcRadius * Math.cos(endAngle);
          const by = toSvgY(vertex.y) - arcRadius * Math.sin(endAngle);

          // Position du label, au milieu de l'arc (bissectrice)
          const midAngle = startAngle + diff / 2;
          const labelRadius = arcRadius * 1.5;
          let labelX = toSvgX(vertex.x) + labelRadius * Math.cos(midAngle);
          let labelY = toSvgY(vertex.y) - labelRadius * Math.sin(midAngle);

          // Marge de sécurité pour ne jamais sortir du cadre SVG
          const safeMargin = 16;
          if (labelX > width - safeMargin) labelX = width - safeMargin;
          if (labelX < safeMargin) labelX = safeMargin;
          if (labelY > height - safeMargin) labelY = height - safeMargin;
          if (labelY < safeMargin) labelY = safeMargin;

          // sweep=0 : à cause de l'inversion de l'axe Y (toSvgY = centerY - y),
          // le sens "trigonométrique" mathématique correspond au sens
          // horaire natif de SVG. sweep=1 traçait donc l'arc sur le
          // cercle-miroir (mauvais côté / débordement). sweep=0 + largeArc=0
          // trace toujours l'arc mineur, du bon côté, centré sur le sommet.
          const largeArc = 0;
          const sweep = 0;

          return (
            <g key={`angle-${i}`}>
              <path
                d={`M ${ax} ${ay} A ${arcRadius} ${arcRadius} 0 ${largeArc} ${sweep} ${bx} ${by}`}
                fill="none"
                stroke={color}
                strokeWidth="2.5"
              />
              {angle.label && (
                <text
                  x={labelX}
                  y={labelY}
                  fontSize="16"
                  fontWeight="700"
                  fill={color}
                  textAnchor="middle"
                  dominantBaseline="central"
                >
                  {formatLabel(angle.label)}
                </text>
              )}
            </g>
          );
        })}

        {/* Points */}
        {points
          .filter((p) => !p.label.startsWith("_"))
          .map((p, i) => {
            const isCenter =
              p.label === center.label && p.x === center.x && p.y === center.y;
            return (
              <g key={`point-${i}`}>
                <circle
                  cx={toSvgX(p.x)}
                  cy={toSvgY(p.y)}
                  r="6"
                  fill={isCenter ? "#1E293B" : "#FCD34D"}
                  stroke="white"
                  strokeWidth="2"
                  className={
                    isCenter ? "dark:fill-white" : "dark:stroke-slate-800"
                  }
                />
                <text
                  x={toSvgX(p.x) + (isCenter ? 8 : 10)}
                  y={toSvgY(p.y) - (isCenter ? 4 : 12)}
                  className="text-sm font-bold fill-[#1E293B] dark:fill-white"
                >
                  {p.label}
                </text>
              </g>
            );
          })}
      </svg>
    </div>
  );
}
