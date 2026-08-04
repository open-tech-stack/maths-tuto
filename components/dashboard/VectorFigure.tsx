// components/dashboard/VectorFigure.tsx
'use client';

import React from 'react';

interface VectorFigureProps {
    type: 'coordinates' | 'triangle' | 'parallelogram' | 'vector-sum';
    points?: { label: string; x: number; y: number }[];
    vectors?: { from: string; to: string; label?: string }[];
    width?: number;
    height?: number;
}

export default function VectorFigure({
    type,
    points = [],
    vectors = [],
    width = 400,
    height = 300
}: VectorFigureProps) {
    // Pour simplifier, on va utiliser du SVG pour dessiner les figures
    const renderFigure = () => {
        switch (type) {
            case 'coordinates':
                return renderCoordinates();
            case 'triangle':
                return renderTriangle();
            case 'parallelogram':
                return renderParallelogram();
            case 'vector-sum':
                return renderVectorSum();
            default:
                return renderCoordinates();
        }
    };

    const renderCoordinates = () => {
        const xMin = -5, xMax = 5, yMin = -4, yMax = 4;
        const scale = 40;
        const centerX = width / 2;
        const centerY = height / 2;

        return (
            <svg width={width} height={height} className="border border-slate-200 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900">
                {/* Grille */}
                <g stroke="#e2e8f0" strokeWidth="0.5">
                    {Array.from({ length: 11 }, (_, i) => i - 5).map(i => (
                        <line key={`v-${i}`} x1={centerX + i * scale} y1={20} x2={centerX + i * scale} y2={height - 20} />
                    ))}
                    {Array.from({ length: 9 }, (_, i) => i - 4).map(i => (
                        <line key={`h-${i}`} x1={20} y1={centerY - i * scale} x2={width - 20} y2={centerY - i * scale} />
                    ))}
                </g>

                {/* Axes */}
                <g stroke="#1E293B" strokeWidth="2">
                    <line x1={20} y1={centerY} x2={width - 20} y2={centerY} />
                    <line x1={centerX} y1={20} x2={centerX} y2={height - 20} />
                </g>

                {/* Points */}
                {points.map((p, i) => (
                    <g key={i}>
                        <circle cx={centerX + p.x * scale} cy={centerY - p.y * scale} r="4" fill="#FCD34D" />
                        <text x={centerX + p.x * scale + 8} y={centerY - p.y * scale - 8} className="text-sm font-bold fill-[#1E293B] dark:fill-white">
                            {p.label}
                        </text>
                    </g>
                ))}

                {/* Vecteurs */}
                {vectors.map((v, i) => {
                    const from = points.find(p => p.label === v.from);
                    const to = points.find(p => p.label === v.to);
                    if (!from || !to) return null;
                    return (
                        <g key={i}>
                            <line
                                x1={centerX + from.x * scale}
                                y1={centerY - from.y * scale}
                                x2={centerX + to.x * scale}
                                y2={centerY - to.y * scale}
                                stroke="#FCD34D"
                                strokeWidth="2.5"
                                markerEnd="url(#arrowhead)"
                            />
                            {v.label && (
                                <text
                                    x={(centerX + from.x * scale + centerX + to.x * scale) / 2 + 10}
                                    y={(centerY - from.y * scale + centerY - to.y * scale) / 2 - 10}
                                    className="text-sm font-bold fill-[#FCD34D]"
                                >
                                    {v.label}
                                </text>
                            )}
                        </g>
                    );
                })}

                {/* Définition de la flèche */}
                <defs>
                    <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#FCD34D" />
                    </marker>
                </defs>
            </svg>
        );
    };

    const renderTriangle = () => {
        // Triangle avec points A, B, C
        const triPoints = [
            { label: 'A', x: -2, y: -1 },
            { label: 'B', x: 3, y: -1.5 },
            { label: 'C', x: 0, y: 2.5 }
        ];
        const triVectors = [
            { from: 'A', to: 'B', label: '\\vec{u}' },
            { from: 'B', to: 'C', label: '\\vec{v}' },
            { from: 'A', to: 'C', label: '\\vec{u}+\\vec{v}' }
        ];
        return renderWithPoints(triPoints, triVectors);
    };

    const renderParallelogram = () => {
        const paraPoints = [
            { label: 'A', x: -2, y: -1 },
            { label: 'B', x: 2, y: -1 },
            { label: 'D', x: -3, y: 2 },
            { label: 'C', x: 1, y: 2 }
        ];
        const paraVectors = [
            { from: 'A', to: 'B', label: '\\vec{u}' },
            { from: 'A', to: 'D', label: '\\vec{v}' },
            { from: 'A', to: 'C', label: '\\vec{u}+\\vec{v}' }
        ];
        return renderWithPoints(paraPoints, paraVectors);
    };

    const renderVectorSum = () => {
        const sumPoints = [
            { label: 'A', x: -2, y: 0 },
            { label: 'B', x: 0, y: 0 },
            { label: 'C', x: 1, y: 2 },
            { label: 'D', x: -1, y: 2 }
        ];
        const sumVectors = [
            { from: 'A', to: 'B', label: '\\vec{u}' },
            { from: 'B', to: 'C', label: '\\vec{v}' },
            { from: 'A', to: 'C', label: '\\vec{u}+\\vec{v}' }
        ];
        return renderWithPoints(sumPoints, sumVectors);
    };

    const renderWithPoints = (pts: typeof points, vecs: typeof vectors) => {
        // Utiliser les points et vecteurs passés en paramètres
        const scale = 50;
        const centerX = width / 2;
        const centerY = height / 2;

        return (
            <svg width={width} height={height} className="border border-slate-200 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900">
                <g stroke="#e2e8f0" strokeWidth="0.5">
                    {Array.from({ length: 11 }, (_, i) => i - 5).map(i => (
                        <line key={`v-${i}`} x1={centerX + i * scale} y1={20} x2={centerX + i * scale} y2={height - 20} />
                    ))}
                    {Array.from({ length: 9 }, (_, i) => i - 4).map(i => (
                        <line key={`h-${i}`} x1={20} y1={centerY - i * scale} x2={width - 20} y2={centerY - i * scale} />
                    ))}
                </g>

                <g stroke="#1E293B" strokeWidth="2">
                    <line x1={20} y1={centerY} x2={width - 20} y2={centerY} />
                    <line x1={centerX} y1={20} x2={centerX} y2={height - 20} />
                </g>

                {pts.map((p, i) => (
                    <g key={i}>
                        <circle cx={centerX + p.x * scale} cy={centerY - p.y * scale} r="4" fill="#FCD34D" />
                        <text x={centerX + p.x * scale + 8} y={centerY - p.y * scale - 8} className="text-sm font-bold fill-[#1E293B] dark:fill-white">
                            {p.label}
                        </text>
                    </g>
                ))}

                {vecs.map((v, i) => {
                    const from = pts.find(p => p.label === v.from);
                    const to = pts.find(p => p.label === v.to);
                    if (!from || !to) return null;
                    return (
                        <g key={i}>
                            <line
                                x1={centerX + from.x * scale}
                                y1={centerY - from.y * scale}
                                x2={centerX + to.x * scale}
                                y2={centerY - to.y * scale}
                                stroke="#FCD34D"
                                strokeWidth="2.5"
                                markerEnd="url(#arrowhead)"
                            />
                            {v.label && (
                                <text
                                    x={(centerX + from.x * scale + centerX + to.x * scale) / 2 + 10}
                                    y={(centerY - from.y * scale + centerY - to.y * scale) / 2 - 10}
                                    className="text-sm font-bold fill-[#FCD34D]"
                                >
                                    {v.label}
                                </text>
                            )}
                        </g>
                    );
                })}

                <defs>
                    <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#FCD34D" />
                    </marker>
                </defs>
            </svg>
        );
    };

    return renderFigure();
}