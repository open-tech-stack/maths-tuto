import Link from "next/link";
import data from "@/data/cours.data.json";
import ContentRenderer from "@/components/dashboard/ContentRenderer";
import {
  ChevronLeft,
  BookOpen,
  ArrowRight,
  Home,
  Download,
} from "lucide-react";
import CourseNavigation from "@/components/dashboard/CourseNavigation";
import { isChapterWritten } from "@/lib/content";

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
  let foundClassLabel = "";

  for (const cls of data.classes) {
    for (const mod of cls.modules) {
      if (mod.id === moduleId) {
        foundModule = mod;
        foundClassLabel = cls.label;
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
          foundClassLabel = cls.label;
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
  const chapterPdf = (foundChapter as { pdfFile?: string }).pdfFile;
  const modulePdf = (foundModule as { pdfFile?: string }).pdfFile;

  return (
    <div className="w-full max-w-360 mx-auto px-3 sm:px-4 md:px-6 py-4 md:py-6">
      {/* En-tête : fil d'Ariane + titre (lisible dès 320 px) */}
      <nav
        aria-label="Fil d'Ariane"
        className="-mx-1 flex items-center gap-1.5 overflow-x-auto whitespace-nowrap px-1 pb-1 text-sm text-slate-500 [scrollbar-width:none] dark:text-slate-400 [&::-webkit-scrollbar]:hidden"
      >
        <Link href="/dashboard/cours" className="inline-flex items-center gap-1 rounded-md px-1.5 py-1 hover:bg-slate-100 dark:hover:bg-slate-800">
          <Home size={14} /> Cours
        </Link>
        <span aria-hidden>/</span>
        <Link href={`/dashboard/cours/${foundModule.id}`} className="max-w-[55vw] truncate rounded-md px-1.5 py-1 hover:bg-slate-100 dark:hover:bg-slate-800 sm:max-w-none">
          {foundModule.title}
        </Link>
        <span aria-hidden>/</span>
        <span aria-current="page" className="font-medium text-[#1E293B] dark:text-white">
          Chapitre {foundModule.chapters.indexOf(foundChapter) + 1}/{foundModule.chapters.length}
        </span>
      </nav>

      <h1 className="mt-3 text-2xl font-extrabold leading-tight tracking-tight text-[#1E293B] dark:text-white sm:text-3xl md:text-4xl">
        {foundChapter.title}
      </h1>

      <div className="mt-3 mb-5 flex flex-wrap items-center gap-2 text-sm">
        <span className="rounded-full bg-[#1E293B] px-3 py-1 font-medium text-white dark:bg-white dark:text-[#1E293B]">
          {foundClassLabel}
        </span>
        {!isChapterWritten(foundChapter.contentFile) && (
          <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 font-medium text-amber-600 dark:text-amber-300">
            En rédaction
          </span>
        )}
      </div>

      {(chapterPdf || modulePdf) && (
        <div className="mb-6 grid gap-3 sm:flex sm:flex-wrap">
          {chapterPdf && (
            <a
              href={chapterPdf}
              download
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#1E293B] px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#334155] dark:bg-white dark:text-[#1E293B] dark:hover:bg-slate-200"
            >
              <Download className="h-4 w-4" />
              Télécharger ce chapitre (PDF)
            </a>
          )}
          {modulePdf && (
            <a
              href={modulePdf}
              download
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-600 dark:text-slate-200 dark:hover:bg-slate-700/50"
            >
              <Download className="h-4 w-4" />
              Module complet (PDF)
            </a>
          )}
        </div>
      )}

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
