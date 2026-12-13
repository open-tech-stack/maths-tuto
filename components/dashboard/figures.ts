import type { ComponentType } from "react";
import VectorFigure from "./VectorFigure";
import CircleFigure from "./CircleFigure";
import TrigoFigure from "./TrigoFigure";
import { ChaslesExplorer, ColinearityExplorer } from "./InteractiveFigures";

/**
 * Registre des figures utilisables dans les chapitres via
 * <div data-component="NomFigure" data-...></div>
 * ⚠️ Toute figure utilisée dans un chapitre DOIT être listée ici
 * (TrigoFigure en était absente : ses 5 figures ne s'affichaient pas).
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const figureRegistry: Record<string, ComponentType<any>> = {
  VectorFigure,
  CircleFigure,
  TrigoFigure,
  ChaslesExplorer,
  ColinearityExplorer,
};
