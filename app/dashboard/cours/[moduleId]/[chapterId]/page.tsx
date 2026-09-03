import Link from "next/link";
import data from "@/data/cours.data.json";
import ContentRenderer from "@/components/dashboard/ContentRenderer";
import {
  ChevronLeft,
  BookOpen,
  Clock,
  User,
  Calendar,
  ArrowRight,
  Home,
} from "lucide-react";
import CourseNavigation from "@/components/dashboard/CourseNavigation";

console.log("📦 [ChapterPage] Données JSON importées : ✅ Succès");

export async function generateStaticParams() {
  if (!data || !data.classes) return [];
  const paths = [];
  for (const cls of data.classes) {
    for (const mod of cls.modules) {
      for (const chap of mod.chapters) {
        paths.push({ moduleId: mod.id, chapterId: chap.id });
      }
    }
  }
  console.log(`✅ ${paths.length} pages de chapitres générées.`);
  return paths;
}

export default async function ChapterPage({
  params,
}: {
  params: Promise<{ moduleId: string; chapterId: string }>;
}) {
  const { moduleId, chapterId } = await params;

  // 1. Recherche ultra-sécurisée
  let foundChapter = null;
  let foundModule = null;

  for (const cls of data.classes) {
    for (const mod of cls.modules) {
      if (mod.id === moduleId) {
        foundModule = mod;
        foundChapter = mod.chapters.find((c) => c.id === chapterId);
        break;
      }
    }
    if (foundModule) break;
  }

  // 2. Rattrapage d'erreur
  if (!foundChapter) {
    for (const cls of data.classes) {
      for (const mod of cls.modules) {
        const chap = mod.chapters.find((c) => c.id === chapterId);
        if (chap) {
          foundChapter = chap;
          foundModule = mod;
          break;
        }
      }
      if (foundChapter) break;
    }
  }

  // 3. Page 404 personnalisée
  if (!foundChapter || !foundModule) {
    return (
      <div className="w-full flex flex-col items-center justify-center py-20 px-4 text-center min-h-[70vh]">
        <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-md border border-slate-200 dark:border-slate-700/50 rounded-3xl p-12 shadow-xl max-w-2xl">
          <div className="text-8xl font-black text-[#1E293B] dark:text-white mb-4">
            404
          </div>
          <h2 className="text-3xl font-bold text-red-500 dark:text-red-400 mb-3">
            Chapitre introuvable
          </h2>
          <p className="text-zinc-600 dark:text-zinc-400 text-lg">
            Le chapitre que vous recherchez n&apos;existe pas ou a été déplacé.
          </p>
          <div className="bg-[#0a0a0a] border border-[#2a2a2a] p-4 rounded-xl mt-6">
            <p className="text-zinc-500 text-sm font-mono">
              ID du chapitre :{" "}
              <span className="text-[#FCD34D] font-bold">{chapterId}</span>
            </p>
          </div>
          <Link
            href="/dashboard/cours"
            className="mt-8 inline-flex items-center gap-2 bg-[#1E293B] text-white px-10 py-4 rounded-xl font-semibold hover:bg-slate-800 transition-all shadow-lg hover:shadow-xl"
          >
            <BookOpen size={20} />
            Retour aux cours
          </Link>
        </div>
      </div>
    );
  }

  // 4. Succès - Affichage du contenu élargi
  return (
    <div className="w-full max-w-360 mx-auto px-3 sm:px-4 md:px-6 py-4 md:py-6">
      {/* Header avec navigation STICKY */}
      <div className="sticky top-0 z-30 -mx-3 sm:-mx-4 md:-mx-6 px-3 sm:px-4 md:px-6 py-3 md:py-4 bg-white/90 dark:bg-slate-900/90 backdrop-blur-lg border-b border-slate-200/50 dark:border-slate-700/50 shadow-sm">
        <div className="max-w-360 mx-auto flex flex-wrap items-center gap-2 sm:gap-4">
          <div className="flex items-center gap-2 flex-wrap">
            <Link
              href="/dashboard/cours"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/50 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 text-zinc-600 dark:text-zinc-400 hover:text-[#1E293B] dark:hover:text-white transition-all group shadow-sm text-xs"
            >
              <Home
                size={14}
                className="group-hover:scale-110 transition-transform"
              />
              <span className="font-medium">Cours</span>
            </Link>

            <span className="text-zinc-400 dark:text-zinc-500 text-xs">/</span>

            <Link
              href={`/dashboard/cours/${foundModule.id}`}
              className="inline-flex items-center gap-2 px-3.5 py-2 bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/50 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 text-zinc-600 dark:text-zinc-400 hover:text-[#1E293B] dark:hover:text-white transition-all group shadow-sm shrink-0"
            >
              <ChevronLeft
                size={18}
                className="group-hover:-translate-x-1 transition-transform"
              />
              <span className="text-sm font-medium">Retour au module</span>
            </Link>
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-[10px] font-medium text-[#FCD34D] bg-[#FCD34D]/10 px-2.5 py-0.5 rounded-full uppercase tracking-wider border border-[#FCD34D]/20">
                {foundModule.title}
              </span>
              <span className="text-[10px] text-zinc-400 dark:text-zinc-500">
                •
              </span>
              <span className="text-[10px] text-zinc-500 dark:text-zinc-400 flex items-center gap-1">
                <BookOpen size={12} />
                Chapitre {foundModule.chapters.indexOf(foundChapter) + 1}
              </span>
            </div>
            <h1 className="text-lg sm:text-xl md:text-2xl font-bold text-[#1E293B] dark:text-white leading-tight tracking-tight truncate">
              {foundChapter.title}
            </h1>
          </div>
        </div>
      </div>

      {/* Métadonnées du chapitre - plus compactes */}
      <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 mt-4 mb-6">
        <div className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-sm border border-slate-200 dark:border-slate-700/50 rounded-xl p-3 flex items-center gap-3 shadow-sm">
          <div className="p-2 bg-[#FCD34D]/10 rounded-lg shrink-0">
            <BookOpen size={16} className="text-[#FCD34D]" />
          </div>
          <div className="min-w-0">
            <p className="text-[14px] text-zinc-500 dark:text-zinc-400 font-medium">
              Module
            </p>
            <p className="text-[14px] font-semibold text-[#1E293B] dark:text-white truncate">
              {foundModule.title}
            </p>
          </div>
        </div>

        <div className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-sm border border-slate-200 dark:border-slate-700/50 rounded-xl p-3 flex items-center gap-3 shadow-sm">
          <div className="p-2 bg-blue-500/10 rounded-lg shrink-0">
            <Clock size={16} className="text-blue-500" />
          </div>
          <div>
            <p className="text-[14px] text-zinc-500 dark:text-zinc-400 font-medium">
              Durée
            </p>
            <p className="text-[14px] font-semibold text-[#1E293B] dark:text-white">
              45 min
            </p>
          </div>
        </div>

        <div className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-sm border border-slate-200 dark:border-slate-700/50 rounded-xl p-3 flex items-center gap-3 shadow-sm">
          <div className="p-2 bg-purple-500/10 rounded-lg shrink-0">
            <User size={16} className="text-purple-500" />
          </div>
          <div>
            <p className="text-[14px] text-zinc-500 dark:text-zinc-400 font-medium">
              Niveau
            </p>
            <p className="text-[14px] font-semibold text-[#1E293B] dark:text-white">
              Intermédiaire
            </p>
          </div>
        </div>

        <div className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-sm border border-slate-200 dark:border-slate-700/50 rounded-xl p-3 flex items-center gap-3 shadow-sm">
          <div className="p-2 bg-emerald-500/10 rounded-lg shrink-0">
            <Calendar size={16} className="text-emerald-500" />
          </div>
          <div>
            <p className="text-[14px] text-zinc-500 dark:text-zinc-400 font-medium">
              Mise à jour
            </p>
            <p className="text-[14px] font-semibold text-[#1E293B] dark:text-white">
              Aujourd&apos;hui
            </p>
          </div>
        </div>
      </div>

      {/* Indicateur de progression - plus compact */}
      <div className="mb-6 bg-white/60 dark:bg-slate-800/60 backdrop-blur-sm border border-slate-200 dark:border-slate-700/50 rounded-xl p-4 shadow-sm">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <span className="text-[14px] font-medium text-[#1E293B] dark:text-white">
              Progression du module
            </span>
            <span className="text-[14px] text-zinc-500 dark:text-zinc-400 bg-slate-100 dark:bg-slate-700/50 px-2 py-0.5 rounded-full">
              {foundModule.chapters.indexOf(foundChapter) + 1}/
              {foundModule.chapters.length}
            </span>
          </div>
          <span className="text-[14px] font-bold text-[#FCD34D]">
            {Math.round(
              ((foundModule.chapters.indexOf(foundChapter) + 1) /
                foundModule.chapters.length) *
                100,
            )}
            %
          </span>
        </div>
        <div className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
          <div
            className="h-full bg-linear-to-r from-[#FCD34D] to-yellow-400 rounded-full transition-all duration-500"
            style={{
              width: `${Math.round(((foundModule.chapters.indexOf(foundChapter) + 1) / foundModule.chapters.length) * 100)}%`,
            }}
          />
        </div>
      </div>

      {/* Contenu principal - ÉLARGI ET POLICE AUGMENTÉE */}
      <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-md border border-slate-200 dark:border-slate-700/50 rounded-2xl p-6 md:p-8 lg:p-10 shadow-xl shadow-slate-200/50 dark:shadow-none mb-6">
        <div className="prose prose-lg md:prose-xl dark:prose-invert max-w-none">
          <ContentRenderer filePath={foundChapter.contentFile} />
        </div>
      </div>

      {/* Navigation entre les chapitres */}
      <CourseNavigation
        moduleSlug={moduleId}
        currentCourseId={chapterId}
        coursesData={foundModule.chapters}
      />

      {/* Footer avec actions rapides */}
      <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-3 p-4 bg-white/60 dark:bg-slate-800/60 backdrop-blur-sm border border-slate-200 dark:border-slate-700/50 rounded-xl shadow-sm">
        <div className="flex items-center gap-2 text-xs text-zinc-600 dark:text-zinc-400">
          <BookOpen size={14} />
          <span>
            {foundModule.chapters.indexOf(foundChapter) + 1} sur{" "}
            {foundModule.chapters.length} chapitres
          </span>
        </div>
        <div className="flex items-center gap-2">
          <Link
            href={`/dashboard/cours/${foundModule.id}`}
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-slate-100 dark:bg-slate-700/50 text-[#1E293B] dark:text-white rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 transition-all text-xs font-medium"
          >
            Voir tous les chapitres
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </div>
  );
}
