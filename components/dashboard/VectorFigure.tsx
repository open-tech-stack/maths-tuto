// components/dashboard/VectorFigure.tsx
"use client";

import React, { useId } from "react";

interface Point {
  label: string;
  x: number;
  y: number;
}

interface VectorDef {
  from: string;
  to: string;
  label?: string;
  color?: string;
}

interface VectorFigureProps {
  type: "coordinates" | "triangle" | "parallelogram" | "vector-sum";
  points?: Point[];
  vectors?: VectorDef[];
  width?: number;
  height?: number;
}

// Palette pour différencier visuellement plusieurs vecteurs
const DEFAULT_COLORS = ["#F59E0B", "#3B82F6", "#10B981", "#EF4444", "#8B5CF6"];

// Convertit \vec{u} -> u⃗ (lettre + flèche combinante) pour un affichage lisible
// sans dépendre de KaTeX à l'intérieur du SVG.
function formatLabel(label: string): string {
  return label.replace(/\\vec\{([^}]*)\}/g, (_, inner: string) =>
    inner
      .split("")
      .map((c) => (/[a-zA-Z]/.test(c) ? `${c}\u20D7` : c))
      .join(""),
  );
}

const PRESETS: Record<
  Exclude<VectorFigureProps["type"], "coordinates">,
  { points: Point[]; vectors: VectorDef[] }
> = {
  triangle: {
    points: [
      { label: "A", x: -2, y: -1 },
      { label: "B", x: 3, y: -1.5 },
      { label: "C", x: 0, y: 2.5 },
    ],
    vectors: [
      { from: "A", to: "B", label: "\\vec{u}" },
      { from: "B", to: "C", label: "\\vec{v}" },
      { from: "A", to: "C", label: "\\vec{u}+\\vec{v}" },
    ],
  },
  parallelogram: {
    points: [
      { label: "A", x: -2, y: -1 },
      { label: "B", x: 2, y: -1 },
      { label: "D", x: -3, y: 2 },
      { label: "C", x: 1, y: 2 },
    ],
    vectors: [
      { from: "A", to: "B", label: "\\vec{u}" },
      { from: "A", to: "D", label: "\\vec{v}" },
      { from: "A", to: "C", label: "\\vec{u}+\\vec{v}" },
    ],
  },
  "vector-sum": {
    points: [
      { label: "A", x: -2, y: 0 },
      { label: "B", x: 0, y: 0 },
      { label: "C", x: 1, y: 2 },
      { label: "D", x: -1, y: 2 },
    ],
    vectors: [
      { from: "A", to: "B", label: "\\vec{u}" },
      { from: "B", to: "C", label: "\\vec{v}" },
      { from: "A", to: "C", label: "\\vec{u}+\\vec{v}" },
    ],
  },
};

export default function VectorFigure({
  type,
  points: pointsProp = [],
  vectors: vectorsProp = [],
  width = 400,
  height = 300,
}: VectorFigureProps) {
  // id unique par instance -> évite les collisions de <marker id="arrowhead">
  // quand plusieurs figures sont affichées sur la même page.
  const uid = useId().replace(/[:]/g, "");
  const arrowId = `arrowhead-${uid}`;

  const isCoordinates = type === "coordinates";
  const pts: Point[] = isCoordinates ? pointsProp : PRESETS[type].points;
  const vecs: VectorDef[] = isCoordinates ? vectorsProp : PRESETS[type].vectors;

  const scale = isCoordinates ? 40 : 50;
  const centerX = width / 2;
  const centerY = height / 2;

  const toSvgX = (x: number) => centerX + x * scale;
  const toSvgY = (y: number) => centerY - y * scale;

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      className="border border-slate-200 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900"
    >
      <defs>
        {/* Flèche : plus grande, avec un léger contour pour ressortir sur fond clair/sombre */}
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
      </defs>

      {/* Grille */}
      <g stroke="#e2e8f0" strokeWidth="0.5">
        {Array.from(
          { length: Math.round(width / scale) + 1 },
          (_, i) => i - Math.floor(width / scale / 2),
        ).map((i) => (
          <line
            key={`v-${i}`}
            x1={centerX + i * scale}
            y1={20}
            x2={centerX + i * scale}
            y2={height - 20}
          />
        ))}
        {Array.from(
          { length: Math.round(height / scale) + 1 },
          (_, i) => i - Math.floor(height / scale / 2),
        ).map((i) => (
          <line
            key={`h-${i}`}
            x1={20}
            y1={centerY - i * scale}
            x2={width - 20}
            y2={centerY - i * scale}
          />
        ))}
      </g>

      {/* Axes */}
      <g stroke="#1E293B" strokeWidth="1.5" opacity={0.6}>
        <line x1={20} y1={centerY} x2={width - 20} y2={centerY} />
        <line x1={centerX} y1={20} x2={centerX} y2={height - 20} />
      </g>

      {/* Vecteurs (dessinés avant les points pour que les points restent bien visibles au-dessus) */}
      {vecs.map((v, i) => {
        const from = pts.find((p) => p.label === v.from);
        const to = pts.find((p) => p.label === v.to);
        if (!from || !to) return null;

        const color = v.color ?? DEFAULT_COLORS[i % DEFAULT_COLORS.length];
        const x1 = toSvgX(from.x);
        const y1 = toSvgY(from.y);
        const x2 = toSvgX(to.x);
        const y2 = toSvgY(to.y);

        // Racourcit légèrement la ligne pour que la pointe de la flèche
        // ne soit pas "mangée" par le point d'arrivée.
        const dx = x2 - x1;
        const dy = y2 - y1;
        const len = Math.hypot(dx, dy) || 1;
        const shorten = 6;
        const ex = x2 - (dx / len) * shorten;
        const ey = y2 - (dy / len) * shorten;

        const midX = (x1 + ex) / 2;
        const midY = (y1 + ey) / 2;

        return (
          <g key={i} color={color}>
            <line
              x1={x1}
              y1={y1}
              x2={ex}
              y2={ey}
              stroke={color}
              strokeWidth="3"
              strokeLinecap="round"
              markerEnd={`url(#${arrowId})`}
            />
            {v.label && (
              <g transform={`translate(${midX + 10}, ${midY - 10})`}>
                <rect
                  x={-4}
                  y={-14}
                  width={formatLabel(v.label).length * 8 + 8}
                  height={18}
                  rx={4}
                  fill="white"
                  className="dark:fill-slate-800"
                  opacity={0.85}
                />
                <text x={0} y={0} fontSize="14" fontWeight={700} fill={color}>
                  {formatLabel(v.label)}
                </text>
              </g>
            )}
          </g>
        );
      })}

      {/* Points */}
      {pts.map((p, i) => (
        <g key={i}>
          <circle
            cx={toSvgX(p.x)}
            cy={toSvgY(p.y)}
            r="4.5"
            fill="#1E293B"
            stroke="white"
            strokeWidth="1.5"
          />
          <text
            x={toSvgX(p.x) + 8}
            y={toSvgY(p.y) - 8}
            className="text-sm font-bold fill-[#1E293B] dark:fill-white"
          >
            {p.label}
          </text>
        </g>
      ))}
    </svg>
  );
}
