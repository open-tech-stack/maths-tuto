import cours from "@/data/cours.data.json";
import ressources from "@/data/ressources.data.json";

export type ResourceType = "exercices" | "td" | "devoirs";

export interface Resource {
  classeId: string;
  moduleId: string;
  slug: string;
  title: string;
  subtitle: string;
  contentFile: string;
  pdfFile: string;
  sujetPdfFile: string;
}

export const RESOURCE_META: Record<ResourceType, { title: string; description: string; pdfLabel: string }> = {
  exercices: {
    title: "Exercices",
    description: "Fiches d'entraînement progressives, avec corrigés détaillés à découvrir une fois l'exercice cherché.",
    pdfLabel: "la fiche",
  },
  td: {
    title: "Travaux dirigés",
    description: "Problèmes guidés, plus longs que les exercices : chaque question prépare la suivante.",
    pdfLabel: "le TD",
  },
  devoirs: {
    title: "Devoirs",
    description: "Sujets types avec barème : à faire en conditions réelles (durée limitée), puis à comparer au corrigé.",
    pdfLabel: "le devoir",
  },
};

export function getResources(type: ResourceType): Resource[] {
  return ((ressources as Record<string, Resource[]>)[type] ?? []) as Resource[];
}

export function getResource(type: ResourceType, slug: string): Resource | undefined {
  return getResources(type).find((r) => r.slug === slug);
}

export function getModuleInfo(classeId: string, moduleId: string) {
  const classe = cours.classes.find((c) => c.id === classeId);
  const mod = classe?.modules.find((m) => m.id === moduleId);
  return { classeLabel: classe?.label ?? "", moduleTitle: mod?.title ?? moduleId };
}

/** Modules de chaque classe, dans l'ordre du programme. */
export function getClasses() {
  return cours.classes.map((c) => ({
    id: c.id,
    label: c.label,
    modules: c.modules.map((m) => ({ id: m.id, title: m.title })),
  }));
}
