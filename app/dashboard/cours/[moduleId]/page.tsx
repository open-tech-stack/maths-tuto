import Link from "next/link";
import { notFound } from "next/navigation";
import data from "@/data/cours.data.json";
import { ChevronLeft, BookOpen, GraduationCap, ArrowRight } from "lucide-react";

export async function generateStaticParams() {
  if (!data || !data.classes) {
    console.warn(
      "⚠️ Aucune donnée trouvée dans data/cours.data.json. Vérifie le format JSON.",
    );
    return [];
  }

  const paths: { moduleId: string }[] = [];
  data.classes.forEach((cls) => {
    cls.modules.forEach((mod) => {
      paths.push({ moduleId: mod.id });
    });
  });
  return paths;
}

export default async function ModulePage({
  params,
}: {
  params: Promise<{ moduleId: string }>;
}) {
  const { moduleId } = await params;

  let foundModule = null;
  let foundClass = null;

  for (const cls of data.classes) {
    const mod = cls.modules.find((m) => m.id === moduleId);
    if (mod) {
      foundModule = mod;
      foundClass = cls;
      break;
    }
  }

  if (!foundModule || !foundClass) {
    notFound();
  }

  return (
    <div className="w-full max-w-7xl mx-auto px-3 sm:px-4 md:px-6">
      {/* Header avec navigation STICKY - collé sous le header principal */}
      <div className="sticky top-0 z-20 -mx-3 sm:-mx-4 md:-mx-6 px-3 sm:px-4 md:px-6 py-3 md:py-3.5 bg-white/95 dark:bg-slate-900/95 backdrop-blur-lg border-b border-slate-200/50 dark:border-slate-700/50 shadow-sm">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
          <Link
            href="/dashboard/cours"
            className="inline-flex items-center gap-2 px-3.5 py-2 bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/50 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 text-zinc-600 dark:text-zinc-400 hover:text-[#1E293B] dark:hover:text-white transition-all group shadow-sm shrink-0"
          >
            <ChevronLeft
              size={18}
              className="group-hover:-translate-x-1 transition-transform"
            />
            <span className="text-sm font-medium">Retour aux cours</span>
          </Link>

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-[10px] font-medium text-[#FCD34D] bg-[#FCD34D]/10 px-2.5 py-0.5 rounded-full uppercase tracking-wider border border-[#FCD34D]/20">
                {foundClass.label}
              </span>
              <span className="text-[10px] text-zinc-400 dark:text-zinc-500">
                •
              </span>
              <span className="text-[10px] text-zinc-500 dark:text-zinc-400 flex items-center gap-1">
                <BookOpen size={12} />
                {foundModule.chapters.length} chapitres
              </span>
            </div>
            <h1 className="text-base sm:text-lg md:text-xl font-bold text-[#1E293B] dark:text-white leading-tight tracking-tight truncate">
              {foundModule.title}
            </h1>
          </div>
        </div>
      </div>

      {/* Description du module */}
      <div className="mt-4 mb-6">
        <p className="text-sm text-slate-500 dark:text-slate-400 max-w-3xl leading-relaxed">
          {foundModule.description}
        </p>
      </div>

      {/* LISTE DES CHAPITRES - Design compact */}
      <div className="grid gap-2.5 pb-8">
        {foundModule.chapters.map((chapter, index) => (
          <Link
            key={chapter.id}
            href={`/dashboard/cours/${moduleId}/${chapter.id}`}
            className="group relative block"
          >
            {/* Effet de brillance externe */}
            <div className="absolute -inset-0.5 bg-linear-to-r from-[#FCD34D]/30 to-[#FCD34D]/10 rounded-xl blur opacity-0 group-hover:opacity-100 transition duration-500 pointer-events-none"></div>

            <div className="relative flex items-center justify-between p-3 md:p-3.5 bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border border-slate-200 dark:border-slate-700/50 rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 group-hover:-translate-y-0.5">
              {/* Partie Gauche : Numéro et Titre */}
              <div className="flex items-center gap-3 md:gap-4">
                <div className="w-8 h-8 md:w-9 md:h-9 rounded-lg bg-[#1E293B] dark:bg-slate-900 flex items-center justify-center text-white font-extrabold text-sm shadow-md transition-all duration-300 group-hover:shadow-[0_0_15px_rgba(252,211,77,0.3)] group-hover:scale-105">
                  {index + 1}
                </div>

                <div className="space-y-0">
                  <h3 className="font-bold text-[#1E293B] dark:text-white text-sm md:text-base group-hover:text-[#FCD34D] transition-colors">
                    {chapter.title}
                  </h3>
                  <p className="text-[9px] text-slate-400 dark:text-slate-500 font-medium">
                    Cliquez pour lire le chapitre
                  </p>
                </div>
              </div>

              {/* Partie Droite : Icône livre */}
              <div className="flex items-center justify-center w-7 h-7 rounded-lg bg-slate-100 dark:bg-slate-700/50 text-slate-400 dark:text-slate-500 transition-all duration-300 group-hover:bg-[#FCD34D] group-hover:text-[#1E293B] group-hover:shadow-md">
                <BookOpen
                  size={14}
                  className="transition-transform duration-300 group-hover:scale-110"
                />
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Footer avec retour */}
      <div className="mt-2 mb-6 flex flex-col sm:flex-row items-center justify-between gap-3 p-3.5 bg-white/60 dark:bg-slate-800/60 backdrop-blur-sm border border-slate-200 dark:border-slate-700/50 rounded-xl shadow-sm">
        <div className="flex items-center gap-2 text-[11px] text-zinc-600 dark:text-zinc-400">
          <GraduationCap size={14} />
          <span>
            {foundModule.chapters.length} chapitre
            {foundModule.chapters.length > 1 ? "s" : ""} disponibles
          </span>
        </div>
        <Link
          href="/dashboard/cours"
          className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-slate-100 dark:bg-slate-700/50 text-[#1E293B] dark:text-white rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 transition-all text-[11px] font-medium"
        >
          Voir tous les modules
          <ArrowRight size={14} />
        </Link>
      </div>
    </div>
  );
}
