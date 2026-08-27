// lib/moduleIcons.ts
import {
    Type, Shapes, Move, Compass, Grid3x3, CircleDot, RotateCw, Box, Layers,
    LineChart, Sigma, Equal, TrendingUp, Waves, BarChart3, Target, Ruler,
    Expand, Infinity, ArrowUpRight, ListOrdered, Radical, Zap, ChevronsUp,
    AreaChart, Spline, Orbit, Hexagon, Rows3, Dices, GitFork, CheckCircle2,
    BookOpen, type LucideIcon,
} from 'lucide-react';

export const MODULE_ICON_MAP: Record<string, LucideIcon> = {
    'icon-alphabet': Type,
    'icon-angles': Shapes,
    'icon-vectors': Move,
    'icon-trigonometry': Compass,
    'icon-product': Grid3x3,
    'icon-lines': CircleDot,
    'icon-transformations': RotateCw,
    'icon-3d': Box,
    'icon-sets': Layers,
    'icon-functions': LineChart,
    'icon-polynomials': Sigma,
    'icon-equations': Equal,
    'icon-function-study': TrendingUp,
    'icon-trig-equations': Waves,
    'icon-stats': BarChart3,
    'icon-barycenter': Target,
    'icon-geometry': Ruler,
    'icon-homothety': Expand,
    'icon-limits': Infinity,
    'icon-derivatives': ArrowUpRight,
    'icon-logarithms': Radical,
    'icon-exponential': Zap,
    'icon-powers': ChevronsUp,
    'icon-integrals': AreaChart,
    'icon-sequences': ListOrdered,
    'icon-differential': Spline,
    'icon-complexes': Orbit,
    'icon-complexes-geometry': Hexagon,
    'icon-systems': Rows3,
    'icon-probabilities': Dices,
    'icon-conditional-probabilities': GitFork,
    'icon-synthesis': CheckCircle2,
};

// svgIcon ressemble à "/icons/sprite.svg#icon-alphabet" -> on récupère juste la clé
export function getModuleIcon(svgIconPath: string): LucideIcon {
    const key = svgIconPath.split('#')[1] ?? svgIconPath;
    return MODULE_ICON_MAP[key] ?? BookOpen;
}