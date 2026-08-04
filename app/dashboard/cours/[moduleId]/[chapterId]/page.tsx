import Link from 'next/link';
import data from '@/data/cours.data.json';
import ContentRenderer from '@/components/dashboard/ContentRenderer';
import { ChevronLeft } from 'lucide-react';
import CourseNavigation from '@/components/dashboard/CourseNavigation';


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

export default async function ChapterPage({ params }: { params: Promise<{ moduleId: string; chapterId: string }> }) {
  const { moduleId, chapterId } = await params;

  // 1. Recherche ultra-sécurisée (Cherche le chapitre même si le module est mal associé)
  let foundChapter = null;
  let foundModule = null;

  for (const cls of data.classes) {
    for (const mod of cls.modules) {
      // Si on a trouvé le module par son ID
      if (mod.id === moduleId) {
        foundModule = mod;
        foundChapter = mod.chapters.find(c => c.id === chapterId);
        break; // On sort de la boucle si on a le module
      }
    }
    if (foundModule) break;
  }

  // 2. SI LE CHAPITRE N'EST PAS TROUVÉ DANS LE MODULE, ON CHERCHE DANS TOUT LE JSON (Rattrapage d'erreur)
  if (!foundChapter) {
    for (const cls of data.classes) {
      for (const mod of cls.modules) {
        const chap = mod.chapters.find(c => c.id === chapterId);
        if (chap) {
          foundChapter = chap;
          foundModule = mod; // On récupère le module associé à ce chapitre
          break;
        }
      }
      if (foundChapter) break;
    }
  }

  // 3. Si toujours rien, on affiche une erreur propre
  if (!foundChapter || !foundModule) {
    return (
      <div className="w-full flex flex-col items-center justify-center py-20 px-4 text-center min-h-[60vh]">
        <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-md border border-slate-200 dark:border-slate-700/50 rounded-3xl p-12 shadow-xl max-w-xl">
          <h1 className="text-6xl font-black text-[#1E293B] dark:text-white mb-4">📖 404</h1>
          <h2 className="text-2xl font-bold text-red-500 dark:text-red-400 mb-2">Chapitre introuvable</h2>
          <p className="text-zinc-500 text-sm font-mono bg-[#0a0a0a] border border-[#2a2a2a] p-3 rounded-lg mt-4">
            ID du chapitre recherché : <span className="text-[#FCD34D]">{chapterId}</span>
          </p>
          <Link 
            href="/dashboard/cours"
            className="mt-8 inline-block bg-[#1E293B] text-white px-8 py-3 rounded-xl font-semibold hover:bg-slate-800 transition-colors shadow-md"
          >
            Retour aux cours
          </Link>
        </div>
      </div>
    );
  }

  // 4. Succès ! Affichage du contenu
  return (
    <div className="w-full flex flex-col gap-6 pb-12 px-2 relative min-w-0">
      <div className="flex items-center gap-4 mb-2">
        <Link href={`/dashboard/cours/${foundModule.id}`} className="p-2 bg-[#1a1a1a] dark:bg-slate-800 border border-[#2a2a2a] dark:border-slate-700 rounded-lg hover:bg-[#2a2a2a] dark:hover:bg-slate-700 text-zinc-400 hover:text-white transition-colors group">
          <ChevronLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
        </Link>
        <div className="flex flex-col">
          <span className="text-xs text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">{foundModule.title}</span>
          <h1 className="text-3xl font-bold text-[#1E293B] dark:text-white">{foundChapter.title}</h1>
        </div>
      </div>
      <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-md border border-slate-200 dark:border-slate-700/50 rounded-3xl p-8 md:p-10 shadow-xl overflow-hidden">
        <ContentRenderer filePath={foundChapter.contentFile} />
      </div>
      <CourseNavigation
        moduleSlug={moduleId}
        currentCourseId={chapterId}
        coursesData={foundModule.chapters}
      />
    </div>
  );
}