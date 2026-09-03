// components/dashboard/TrigoFigure.tsx
"use client";

import React, { useId } from "react";

interface Point {
  label: string;
  x: number;
  y: number;
}

interface AngleArc {
  from: string;
  to: string;
  center?: string;
  radius?: number;
  color?: string;
  label?: string;
  labelOffset?: number;
  dashed?: boolean;
}

interface TrigoFigureProps {
  title?: string;
  type?:
    | "circle"
    | "unit-circle"
    | "angle"
    | "oriented-angle"
    | "direct-repere"
    | "radian";
  center?: { x: number; y: number; label?: string };
  radius?: number;
  points?: Point[];
  angles?: {
    vertex: string;
    from: string;
    to: string;
    label?: string;
    color?: string;
    oriented?: boolean;
    showArc?: boolean;
    arcRadius?: number;
  }[];
  arcs?: AngleArc[];
  segments?: {
    from: string;
    to: string;
    color?: string;
    dashed?: boolean;
    thickness?: number;
  }[];
  axes?: boolean;
  grid?: boolean;
  showDegrees?: boolean;
  showRadians?: boolean;
  width?: number;
  height?: number;
  angleUnit?: "deg" | "rad";
  highlightAngle?: {
    start: number;
    end: number;
    color?: string;
    label?: string;
    radius?: number;
  };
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
  "#14B8A6",
  "#8B5CF6",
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
  result = result.replace(/\\rightarrow/g, "→");
  result = result.replace(/\\mapsto/g, "↦");
  return result;
}

export default function TrigoFigure({
  title,
  type = "unit-circle",
  center = { x: 0, y: 0, label: "O" },
  radius = 3,
  points = [],
  angles = [],
  arcs = [],
  segments = [],
  axes = true,
  grid = true,
  showDegrees = false,
  width = 500,
  height = 500,
  highlightAngle,
}: TrigoFigureProps) {
  const uid = useId().replace(/[:]/g, "");
  const arrowId = `arrowhead-${uid}`;
  const arrowIdSmall = `arrowhead-small-${uid}`;

  const scale = 60;
  const margin = 40;
  const centerX = width / 2;
  const centerY = height / 2;

  // Ajustement pour les cercles (pour avoir un peu plus de marge)
  const effectiveRadius = type === "unit-circle" ? radius : radius;
  const pixelRadius = effectiveRadius * scale;

  const toSvgX = (x: number) => centerX + x * scale;
  const toSvgY = (y: number) => centerY - y * scale;

  const normalizedCenter: Point = {
    x: center.x,
    y: center.y,
    label: center.label ?? "O",
  };

  const findPoint = (label: string): Point | undefined => {
    const found = points.find((p) => p.label === label);
    if (found) return found;
    if (label === center.label) {
      return normalizedCenter;
    }
    return undefined;
  };

  const getAngle = (
    point: Point,
    centerPoint: Point = normalizedCenter,
  ): number => {
    return Math.atan2(point.y - centerPoint.y, point.x - centerPoint.x);
  };

  // Marqueurs pour les angles orientés
  const getArcPath = (
    cx: number,
    cy: number,
    r: number,
    startAngle: number,
    endAngle: number,
    sweep: number = 1,
  ) => {
    const startX = cx + r * Math.cos(startAngle);
    const startY = cy - r * Math.sin(startAngle);
    const endX = cx + r * Math.cos(endAngle);
    const endY = cy - r * Math.sin(endAngle);

    let diff = endAngle - startAngle;
    if (diff < 0) diff += 2 * Math.PI;
    const largeArc = diff > Math.PI ? 1 : 0;

    return `M ${startX} ${startY} A ${r} ${r} 0 ${largeArc} ${sweep} ${endX} ${endY}`;
  };

  // Générer les ticks pour le cercle trigonométrique
  const generateTicks = () => {
    const tickLength = 8;
    const labelOffset = 20;

    // Points principaux en radians
    const majorAngles = [
      { angle: 0, label: "0", rad: "0" },
      { angle: Math.PI / 6, label: "30°", rad: "π/6" },
      { angle: Math.PI / 4, label: "45°", rad: "π/4" },
      { angle: Math.PI / 3, label: "60°", rad: "π/3" },
      { angle: Math.PI / 2, label: "90°", rad: "π/2" },
      { angle: (2 * Math.PI) / 3, label: "120°", rad: "2π/3" },
      { angle: (3 * Math.PI) / 4, label: "135°", rad: "3π/4" },
      { angle: (5 * Math.PI) / 6, label: "150°", rad: "5π/6" },
      { angle: Math.PI, label: "180°", rad: "π" },
      { angle: (7 * Math.PI) / 6, label: "210°", rad: "7π/6" },
      { angle: (5 * Math.PI) / 4, label: "225°", rad: "5π/4" },
      { angle: (4 * Math.PI) / 3, label: "240°", rad: "4π/3" },
      { angle: (3 * Math.PI) / 2, label: "270°", rad: "3π/2" },
      { angle: (5 * Math.PI) / 3, label: "300°", rad: "5π/3" },
      { angle: (7 * Math.PI) / 4, label: "315°", rad: "7π/4" },
      { angle: (11 * Math.PI) / 6, label: "330°", rad: "11π/6" },
    ];

    return majorAngles.map(({ angle, label, rad }) => {
      const x = toSvgX(center.x + effectiveRadius * Math.cos(angle));
      const y = toSvgY(center.y + effectiveRadius * Math.sin(angle));

      // Position du tick
      const tickX = toSvgX(
        center.x + (effectiveRadius + tickLength / scale) * Math.cos(angle),
      );
      const tickY = toSvgY(
        center.y + (effectiveRadius + tickLength / scale) * Math.sin(angle),
      );

      // Position du label
      const labelR = effectiveRadius + (labelOffset + 8) / scale;
      const labelX = toSvgX(center.x + labelR * Math.cos(angle));
      const labelY = toSvgY(center.y + labelR * Math.sin(angle));

      // Ajustement pour les labels aux extrémités
      let textAnchor: "start" | "middle" | "end" = "middle";
      let dy = 4;

      // Ajustements pour éviter les chevauchements
      const cosA = Math.cos(angle);
      const sinA = Math.sin(angle);

      if (cosA > 0.1) textAnchor = "start";
      else if (cosA < -0.1) textAnchor = "end";

      if (sinA > 0.1) dy = -4;
      else if (sinA < -0.1) dy = 14;

      const displayLabel = showDegrees ? label : rad;

      return {
        angle,
        x,
        y,
        tickX,
        tickY,
        labelX,
        labelY,
        textAnchor,
        dy,
        displayLabel,
      };
    });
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
            id={arrowId}
            viewBox="0 0 10 10"
            refX="8.5"
            refY="5"
            markerWidth="7"
            markerHeight="7"
            markerUnits="userSpaceOnUse"
            orient="auto-start-reverse"
          >
            <path d="M0,0 L10,5 L0,10 L2.5,5 Z" fill="currentColor" />
          </marker>
          <marker
            id={arrowIdSmall}
            viewBox="0 0 10 10"
            refX="8.5"
            refY="5"
            markerWidth="5"
            markerHeight="5"
            markerUnits="userSpaceOnUse"
            orient="auto-start-reverse"
          >
            <path d="M0,0 L10,5 L0,10 L2.5,5 Z" fill="currentColor" />
          </marker>
        </defs>

        {/* Grille */}
        {grid && type !== "unit-circle" && (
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
        {axes && (
          <g stroke="#94A3B8" strokeWidth="1.5" opacity={0.6}>
            {/* Axe X */}
            <line
              x1={margin}
              y1={centerY}
              x2={width - margin}
              y2={centerY}
              markerEnd={`url(#${arrowIdSmall})`}
              color="#94A3B8"
            />
            {/* Axe Y */}
            <line
              x1={centerX}
              y1={height - margin}
              x2={centerX}
              y2={margin}
              markerEnd={`url(#${arrowIdSmall})`}
              color="#94A3B8"
            />
            {/* Labels des axes */}
            <text
              x={width - margin - 10}
              y={centerY - 10}
              className="text-xs font-bold fill-[#94A3B8]"
            >
              x
            </text>
            <text
              x={centerX + 10}
              y={margin + 14}
              className="text-xs font-bold fill-[#94A3B8]"
            >
              y
            </text>
            <text
              x={centerX - 12}
              y={centerY + 20}
              className="text-xs fill-[#94A3B8]"
            >
              O
            </text>
          </g>
        )}

        {/* Cercle principal */}
        <circle
          cx={toSvgX(center.x)}
          cy={toSvgY(center.y)}
          r={pixelRadius}
          fill="none"
          stroke={type === "unit-circle" ? "#1E293B" : "#1E293B"}
          strokeWidth={type === "unit-circle" ? 2.5 : 2}
          className="dark:stroke-white"
        />

        {/* Ticks pour le cercle trigonométrique */}
        {type === "unit-circle" &&
          generateTicks().map((tick, i) => (
            <g key={`tick-${i}`}>
              <line
                x1={tick.x}
                y1={tick.y}
                x2={tick.tickX}
                y2={tick.tickY}
                stroke="#94A3B8"
                strokeWidth={1.5}
              />
              <text
                x={tick.labelX}
                y={tick.labelY}
                textAnchor={tick.textAnchor}
                dominantBaseline="central"
                className="text-[10px] font-medium fill-[#1E293B] dark:fill-white"
              >
                {tick.displayLabel}
              </text>
            </g>
          ))}

        {/* Centre du cercle */}
        <circle
          cx={toSvgX(center.x)}
          cy={toSvgY(center.y)}
          r={type === "unit-circle" ? 3 : 4}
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

        {/* Segments */}
        {segments.map((seg, i) => {
          const from = findPoint(seg.from);
          const to = findPoint(seg.to);
          if (!from || !to) return null;

          const color = seg.color || COLORS[i % COLORS.length];
          const thickness = seg.thickness || 2;

          return (
            <line
              key={`seg-${i}`}
              x1={toSvgX(from.x)}
              y1={toSvgY(from.y)}
              x2={toSvgX(to.x)}
              y2={toSvgY(to.y)}
              stroke={color}
              strokeWidth={thickness}
              strokeDasharray={seg.dashed ? "6,4" : "none"}
              strokeLinecap="round"
            />
          );
        })}

        {/* Arcs personnalisés */}
        {arcs.map((arc, i) => {
          const from = findPoint(arc.from);
          const to = findPoint(arc.to);
          const centerPoint = arc.center ? findPoint(arc.center) : normalizedCenter;
          if (!from || !to || !centerPoint) return null;

          const color = arc.color || COLORS[(i + 2) % COLORS.length];
          const r = (arc.radius || 1.2) * scale;

          const startAngle = getAngle(from, centerPoint);
          const endAngle = getAngle(to, centerPoint);

          // Déterminer le sens de l'arc (horaire ou trigonométrique)
          let diff = endAngle - startAngle;
          if (diff < 0) diff += 2 * Math.PI;

          const largeArc = diff > Math.PI ? 1 : 0;
          const sweep = 1; // Trigonométrique

          const cx = toSvgX(centerPoint.x);
          const cy = toSvgY(centerPoint.y);
          const x1 = cx + r * Math.cos(startAngle);
          const y1 = cy - r * Math.sin(startAngle);
          const x2 = cx + r * Math.cos(endAngle);
          const y2 = cy - r * Math.sin(endAngle);

          const pathD = `M ${x1} ${y1} A ${r} ${r} 0 ${largeArc} ${sweep} ${x2} ${y2}`;

          // Position du label
          const midAngle = startAngle + diff / 2;
          const labelR = r + (arc.labelOffset || 20);
          const labelX = cx + labelR * Math.cos(midAngle);
          const labelY = cy - labelR * Math.sin(midAngle);

          return (
            <g key={`arc-${i}`}>
              <path
                d={pathD}
                fill="none"
                stroke={color}
                strokeWidth={arc.dashed ? 2 : 2.5}
                strokeDasharray={arc.dashed ? "6,4" : "none"}
                strokeLinecap="round"
              />
              {arc.label && (
                <text
                  x={labelX}
                  y={labelY}
                  fontSize="14"
                  fontWeight="700"
                  fill={color}
                  textAnchor="middle"
                  dominantBaseline="central"
                >
                  {formatLabel(arc.label)}
                </text>
              )}
            </g>
          );
        })}

        {/* Angles */}
        {angles.map((angle, i) => {
          const vertex = findPoint(angle.vertex);
          const from = findPoint(angle.from);
          const to = findPoint(angle.to);
          if (!vertex || !from || !to) return null;

          const color = angle.color || COLORS[(i + 3) % COLORS.length];
          const arcRadius = (angle.arcRadius || 0.8) * scale;

          const angleFrom = getAngle(from, vertex);
          const angleTo = getAngle(to, vertex);

          let startAngle = angleFrom;
          let endAngle = angleTo;
          let diff = endAngle - startAngle;

          // Normaliser pour l'angle orienté
          if (angle.oriented) {
            // Garder le sens trigonométrique
            if (diff < 0) diff += 2 * Math.PI;
            // Si diff est trop petit, on l'ajuste
            if (diff < 0.01) diff = 2 * Math.PI - 0.01;
          } else {
            // Angle non orienté : prendre le plus petit
            if (diff < 0) diff += 2 * Math.PI;
            if (diff > Math.PI) {
              const temp = startAngle;
              startAngle = endAngle;
              endAngle = temp;
              diff = 2 * Math.PI - diff;
            }
          }

          const cx = toSvgX(vertex.x);
          const cy = toSvgY(vertex.y);
          const x1 = cx + arcRadius * Math.cos(startAngle);
          const y1 = cy - arcRadius * Math.sin(startAngle);
          const x2 = cx + arcRadius * Math.cos(endAngle);
          const y2 = cy - arcRadius * Math.sin(endAngle);

          const largeArc = diff > Math.PI ? 1 : 0;
          const sweep = angle.oriented ? 1 : 0;

          // Position du label
          const midAngle = startAngle + diff / 2;
          const labelRadius = arcRadius * 1.4;
          let labelX = cx + labelRadius * Math.cos(midAngle);
          let labelY = cy - labelRadius * Math.sin(midAngle);

          // Marge de sécurité
          const safeMargin = 16;
          if (labelX > width - safeMargin) labelX = width - safeMargin;
          if (labelX < safeMargin) labelX = safeMargin;
          if (labelY > height - safeMargin) labelY = height - safeMargin;
          if (labelY < safeMargin) labelY = safeMargin;

          // Flèche pour les angles orientés
          const arrowSize = angle.oriented ? 6 : 0;

          return (
            <g key={`angle-${i}`}>
              <path
                d={`M ${x1} ${y1} A ${arcRadius} ${arcRadius} 0 ${largeArc} ${sweep} ${x2} ${y2}`}
                fill="none"
                stroke={color}
                strokeWidth={2.5}
              />
              {angle.oriented && (
                <polygon
                  points={`${x2},${y2} ${x2 - arrowSize * Math.cos(endAngle + 0.3)},${y2 + arrowSize * Math.sin(endAngle + 0.3)} ${x2 - arrowSize * Math.cos(endAngle - 0.3)},${y2 + arrowSize * Math.sin(endAngle - 0.3)}`}
                  fill={color}
                />
              )}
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

        {/* Highlight d'angle (pour le radian) */}
        {highlightAngle && (
          <g>
            <path
              d={getArcPath(
                toSvgX(center.x),
                toSvgY(center.y),
                (highlightAngle.radius || 0.8) * scale,
                highlightAngle.start,
                highlightAngle.end,
              )}
              fill="none"
              stroke={highlightAngle.color || "#EF4444"}
              strokeWidth={3}
              strokeLinecap="round"
            />
            {highlightAngle.label && (
              <text
                x={
                  toSvgX(center.x) +
                  ((highlightAngle.radius || 0.8) * scale + 20) *
                    Math.cos((highlightAngle.start + highlightAngle.end) / 2)
                }
                y={
                  toSvgY(center.y) -
                  ((highlightAngle.radius || 0.8) * scale + 20) *
                    Math.sin((highlightAngle.start + highlightAngle.end) / 2)
                }
                fontSize="16"
                fontWeight="700"
                fill={highlightAngle.color || "#EF4444"}
                textAnchor="middle"
                dominantBaseline="central"
              >
                {formatLabel(highlightAngle.label)}
              </text>
            )}
          </g>
        )}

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
                  r={isCenter ? 4 : 6}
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
