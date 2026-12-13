"use client";

import { useRef, useState, type KeyboardEvent, type PointerEvent } from "react";

/* =========================================================
   Figures interactives (SVG + React, aucune dépendance)
   - points déplaçables à la souris, au doigt ET au clavier (flèches)
   - magnétisme sur une grille de pas 0,5
   ========================================================= */

type Pt = [number, number];

const W = 440, H = 300;
const X0 = -5.5, X1 = 5.5, Y0 = -3.7, Y1 = 3.7;
const sx = (x: number) => ((x - X0) / (X1 - X0)) * W;
const sy = (y: number) => H - ((y - Y0) / (Y1 - Y0)) * H;
const snap = (v: number) => Math.round(v * 2) / 2;
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const num = (n: number) => String(parseFloat(n.toFixed(2))).replace(".", ",").replace("-", "−");
const pair = (p: Pt) => `(${num(p[0])} ; ${num(p[1])})`;

const BLUE = "#1d4ed8", RED = "#b91c1c", GREEN = "#15803d", ORANGE = "#c2410c", GRAY = "#64748b";

function Arrow({ from, to, color, width = 2.6 }: { from: Pt; to: Pt; color: string; width?: number }) {
  const [x1, y1, x2, y2] = [sx(from[0]), sy(from[1]), sx(to[0]), sy(to[1])];
  const len = Math.hypot(x2 - x1, y2 - y1);
  if (len < 1) return null;
  const a = Math.atan2(y2 - y1, x2 - x1);
  const h = 11, w = 5.5;
  const bx = x2 - h * Math.cos(a), by = y2 - h * Math.sin(a);
  const p = `${x2},${y2} ${bx + w * Math.sin(a)},${by - w * Math.cos(a)} ${bx - w * Math.sin(a)},${by + w * Math.cos(a)}`;
  return (
    <g>
      <line x1={x1} y1={y1} x2={bx} y2={by} stroke={color} strokeWidth={width} strokeLinecap="round" />
      <polygon points={p} fill={color} />
    </g>
  );
}

function Grid() {
  const lines = [];
  for (let x = Math.ceil(X0); x <= X1; x++)
    lines.push(<line key={`v${x}`} x1={sx(x)} y1={0} x2={sx(x)} y2={H} stroke="#e2e8f0" strokeWidth={x === 0 ? 0 : 1} />);
  for (let y = Math.ceil(Y0); y <= Y1; y++)
    lines.push(<line key={`h${y}`} x1={0} y1={sy(y)} x2={W} y2={sy(y)} stroke="#e2e8f0" strokeWidth={y === 0 ? 0 : 1} />);
  return (
    <g>
      {lines}
      <line x1={0} y1={sy(0)} x2={W} y2={sy(0)} stroke="#475569" strokeWidth={1.2} />
      <line x1={sx(0)} y1={0} x2={sx(0)} y2={H} stroke="#475569" strokeWidth={1.2} />
    </g>
  );
}

interface DragPointProps {
  p: Pt;
  label: string;
  color: string;
  index: number;
  onStart: (i: number, e: PointerEvent<SVGGElement>) => void;
  onKey: (i: number, e: KeyboardEvent<SVGGElement>) => void;
  labelDx?: number;
  labelDy?: number;
}

function DragPoint({ p, label, color, index, onStart, onKey, labelDx = 10, labelDy = -10 }: DragPointProps) {
  return (
    <g
      tabIndex={0}
      role="slider"
      aria-label={`Point ${label}, coordonnées ${pair(p)}. Flèches du clavier pour le déplacer.`}
      aria-valuetext={pair(p)}
      onPointerDown={(e) => onStart(index, e)}
      onKeyDown={(e) => onKey(index, e)}
      className="cursor-grab outline-none active:cursor-grabbing [&:focus-visible_circle:last-of-type]:stroke-[3px]"
    >
      <circle cx={sx(p[0])} cy={sy(p[1])} r={20} fill="transparent" />
      <circle cx={sx(p[0])} cy={sy(p[1])} r={6.5} fill={color} stroke="#fff" strokeWidth={2} />
      <text x={sx(p[0]) + labelDx} y={sy(p[1]) + labelDy} fontSize={17} fontStyle="italic" fontFamily="Georgia, serif" fill={color} fontWeight={700}>
        {label}
      </text>
    </g>
  );
}

/** Logique de glisser-déposer commune aux figures. */
function useDrag(initial: Pt[], movable: number[]) {
  const [pts, setPts] = useState<Pt[]>(initial);
  const svg = useRef<SVGSVGElement>(null);
  const active = useRef<number | null>(null);

  const toMath = (e: PointerEvent): Pt => {
    const r = svg.current!.getBoundingClientRect();
    const px = ((e.clientX - r.left) / r.width) * W;
    const py = ((e.clientY - r.top) / r.height) * H;
    return [
      snap(clamp(X0 + (px / W) * (X1 - X0), X0 + 0.5, X1 - 0.5)),
      snap(clamp(Y1 - (py / H) * (Y1 - Y0), Y0 + 0.5, Y1 - 0.5)),
    ];
  };
  const set = (i: number, p: Pt) => setPts((prev) => prev.map((q, k) => (k === i ? p : q)));

  return {
    pts,
    reset: () => setPts(initial),
    svgProps: {
      ref: svg,
      onPointerMove: (e: PointerEvent<SVGSVGElement>) => {
        if (active.current !== null) set(active.current, toMath(e));
      },
      onPointerUp: () => { active.current = null; },
      onPointerCancel: () => { active.current = null; },
    },
    onStart: (i: number, e: PointerEvent<SVGGElement>) => {
      if (!movable.includes(i)) return;
      active.current = i;
      (e.currentTarget as Element).setPointerCapture?.(e.pointerId);
    },
    onKey: (i: number, e: KeyboardEvent<SVGGElement>) => {
      if (!movable.includes(i)) return;
      const d: Record<string, Pt> = { ArrowLeft: [-0.5, 0], ArrowRight: [0.5, 0], ArrowUp: [0, 0.5], ArrowDown: [0, -0.5] };
      const step = d[e.key];
      if (!step) return;
      e.preventDefault();
      setPts((prev) => prev.map((q, k) => (k === i
        ? [clamp(q[0] + step[0], X0 + 0.5, X1 - 0.5), clamp(q[1] + step[1], Y0 + 0.5, Y1 - 0.5)] as Pt
        : q)));
    },
  };
}

function Card({ title, hint, children, onReset }: { title?: string; hint: string; children: React.ReactNode; onReset: () => void }) {
  return (
    <figure className="interactive-card not-prose my-6 overflow-hidden rounded-2xl border border-slate-200 bg-white text-slate-800 shadow-sm">
      <div className="flex items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 px-4 py-2.5">
        <p className="text-sm font-semibold text-slate-700">
          <span className="mr-2 rounded bg-amber-100 px-1.5 py-0.5 text-[11px] font-bold uppercase tracking-wide text-amber-700">Interactif</span>
          {title}
        </p>
        <button type="button" onClick={onReset} className="rounded-lg border border-slate-300 px-2.5 py-1 text-xs font-medium text-slate-600 hover:bg-slate-100">
          Réinitialiser
        </button>
      </div>
      <div className="p-3">{children}</div>
      <p className="border-t border-slate-200 px-4 py-2 text-xs text-slate-500">{hint}</p>
    </figure>
  );
}

const svgClass = "block h-auto w-full touch-none select-none rounded-lg bg-white";

/* ---------------------------------------------------------
   1) Relation de Chasles : AB + BC = AC
   --------------------------------------------------------- */
export function ChaslesExplorer({ title }: { title?: string }) {
  const d = useDrag([[-3, -1], [1, 2.5], [3.5, -1.5]], [0, 1, 2]);
  const [A, B, C] = d.pts;
  const AB: Pt = [B[0] - A[0], B[1] - A[1]];
  const BC: Pt = [C[0] - B[0], C[1] - B[1]];
  const AC: Pt = [C[0] - A[0], C[1] - A[1]];
  const S: Pt = [AB[0] + BC[0], AB[1] + BC[1]];

  return (
    <Card title={title} onReset={d.reset} hint="Glisse les points A, B, C (ou utilise les flèches du clavier). Les coordonnées sont des multiples de 0,5.">
      <svg viewBox={`0 0 ${W} ${H}`} className={svgClass} role="group" aria-label="Figure interactive : relation de Chasles" {...d.svgProps}>
        <Grid />
        <Arrow from={A} to={C} color={RED} width={3.2} />
        <Arrow from={A} to={B} color={BLUE} />
        <Arrow from={B} to={C} color={BLUE} />
        <DragPoint p={A} label="A" color={GRAY} index={0} onStart={d.onStart} onKey={d.onKey} labelDx={-18} labelDy={20} />
        <DragPoint p={B} label="B" color={GRAY} index={1} onStart={d.onStart} onKey={d.onKey} />
        <DragPoint p={C} label="C" color={GRAY} index={2} onStart={d.onStart} onKey={d.onKey} labelDy={22} />
      </svg>
      <dl className="mt-3 grid grid-cols-1 gap-x-6 gap-y-1 text-sm sm:grid-cols-2">
        <div><dt className="inline font-semibold" style={{ color: BLUE }}>AB </dt><dd className="inline">= {pair(AB)}</dd></div>
        <div><dt className="inline font-semibold" style={{ color: BLUE }}>BC </dt><dd className="inline">= {pair(BC)}</dd></div>
        <div><dt className="inline font-semibold">AB + BC </dt><dd className="inline">= {pair(S)}</dd></div>
        <div><dt className="inline font-semibold" style={{ color: RED }}>AC </dt><dd className="inline">= {pair(AC)}</dd></div>
      </dl>
      <p className="mt-2 rounded-lg bg-emerald-50 px-3 py-2 text-sm font-medium text-emerald-800">
        ✓ Les deux résultats sont toujours égaux : c&apos;est la relation de Chasles.
      </p>
    </Card>
  );
}

/* ---------------------------------------------------------
   2) Colinéarité : déterminant x·y' − x'·y
   --------------------------------------------------------- */
export function ColinearityExplorer({ title }: { title?: string }) {
  const U: Pt = [2, 1];
  const d = useDrag([[0, 0], [-1, 2]], [1]);
  const V = d.pts[1];
  const det = U[0] * V[1] - V[0] * U[1];
  const colin = Math.abs(det) < 1e-9;
  const color = colin ? GREEN : ORANGE;

  return (
    <Card title={title} onReset={d.reset} hint="Glisse l'extrémité du vecteur v (ou utilise les flèches). Le vecteur u est fixe.">
      <svg viewBox={`0 0 ${W} ${H}`} className={svgClass} role="group" aria-label="Figure interactive : colinéarité" {...d.svgProps}>
        <Grid />
        <line x1={sx(-2 * 2.6)} y1={sy(-1 * 2.6)} x2={sx(2 * 2.6)} y2={sy(1 * 2.6)} stroke={GRAY} strokeDasharray="5 5" strokeWidth={1.2} />
        <Arrow from={[0, 0]} to={U} color={BLUE} />
        <Arrow from={[0, 0]} to={V} color={color} width={3.2} />
        <text x={sx(U[0]) + 8} y={sy(U[1]) + 18} fontSize={17} fontStyle="italic" fontFamily="Georgia, serif" fill={BLUE} fontWeight={700}>u</text>
        <DragPoint p={V} label="v" color={color} index={1} onStart={d.onStart} onKey={d.onKey} />
        <circle cx={sx(0)} cy={sy(0)} r={4} fill="#0f172a" />
      </svg>
      <div className="mt-3 space-y-1 text-sm">
        <p>u {pair(U)} &nbsp; v {pair(V)}</p>
        <p className="font-mono">
          déterminant = {num(U[0])} × {num(V[1])} − {V[0] < 0 ? `(${num(V[0])})` : num(V[0])} × {num(U[1])} = <strong>{num(det)}</strong>
        </p>
      </div>
      <p className={`mt-2 rounded-lg px-3 py-2 text-sm font-medium ${colin ? "bg-emerald-50 text-emerald-800" : "bg-orange-50 text-orange-800"}`}>
        {colin ? "✓ Déterminant nul : u et v sont colinéaires." : "✗ Déterminant non nul : u et v ne sont pas colinéaires."}
      </p>
    </Card>
  );
}
