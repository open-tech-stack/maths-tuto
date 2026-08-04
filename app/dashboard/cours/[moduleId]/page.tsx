import Link from 'next/link';
import { notFound } from 'next/navigation';
import data from '@/data/cours.data.json';
import { ChevronLeft, BookOpen, GraduationCap } from 'lucide-react';

export async function generateStaticParams() {
  if (!data || !data.classes) {
    console.warn("⚠️ Aucune donnée trouvée dans data/cours.data.json. Vérifie le format JSON.");
    return [];
  }

  const paths = [];
  data.classes.forEach((cls) => {
    cls.modules.forEach((mod) => {
      paths.push({ moduleId: mod.id });
    });
  });
  return paths;
}

export default async function ModulePage({ params }: { params: Promise<{ moduleId: string }> }) {
  const { moduleId } = await params;

  let foundModule = null;
  let foundClass = null;
  
  for (const cls of data.classes) {
    const mod = cls.modules.find(m => m.id === moduleId);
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
    <div className="min-h-screen w-full p-6 md:p-8 max-w-6xl mx-auto relative">
      
      {/* 1. BANNIÈRE GLASSMORPHISM COMPACTE */}
      <div className="relative w-full rounded-2xl bg-gradient-to-br from-white/80 via-slate-50/50 to-transparent dark:from-slate-800/80 dark:via-slate-800/50 dark:to-transparent backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 p-6 md:p-8 mb-8 shadow-lg overflow-hidden">
        
        {/* Décoration d'arrière-plan */}
        <div className="absolute -top-16 -right-16 w-48 h-48 bg-[#FCD34D] rounded-full blur-[80px] opacity-20 pointer-events-none"></div>
        <div className="absolute -bottom-16 -left-16 w-48 h-48 bg-blue-500 rounded-full blur-[80px] opacity-10 pointer-events-none"></div>

        <div className="relative z-10 space-y-3">
          {/* Fil d'Ariane (Pilule premium) */}
          <Link 
            href="/dashboard/cours" 
            className="inline-flex items-center gap-2 px-3 py-1 bg-white dark:bg-slate-700/70 backdrop-blur-sm border border-slate-200 dark:border-slate-600 rounded-full text-xs font-medium text-slate-500 hover:text-[#1E293B] dark:hover:text-white transition-colors shadow-sm hover:shadow-md"
          >
            <ChevronLeft size={14} className="text-[#FCD34D]" /> Retour aux cours
          </Link>

          {/* Badge de la classe */}
          <div className="flex items-center gap-2 text-xs font-semibold text-[#FCD34D] bg-[#1E293B]/80 dark:bg-slate-900/80 px-3 py-1 rounded-full w-fit backdrop-blur-sm shadow-md mt-1">
            <GraduationCap size={14} /> 
            {foundClass.label}
          </div>

          {/* Titre et Description (Compacts) */}
          <div className="mt-1">
            <h1 className="text-2xl md:text-3xl font-black text-[#1E293B] dark:text-white tracking-tight">
              {foundModule.title}
            </h1>
            <p className="text-slate-500 dark:text-slate-300 text-sm md:text-base mt-2 max-w-2xl leading-relaxed">
              {foundModule.description}
            </p>
          </div>

          {/* Micro-stats (Plus discrètes) */}
          <div className="flex items-center gap-4 pt-3 border-t border-slate-200/50 dark:border-slate-700/50 mt-3">
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <BookOpen size={14} />
              <span>{foundModule.chapters.length} chapitres</span>
            </div>
          </div>
        </div>
      </div>

      {/* 2. LISTE DES CHAPITRES (Design Bloc-Notes Premium) */}
      <div className="grid gap-4">
        {foundModule.chapters.map((chapter, index) => (
          <Link
            key={chapter.id}
            href={`/dashboard/cours/${moduleId}/${chapter.id}`}
            className="group relative block"
          >
            {/* Effet de brillance externe au survol */}
            <div className="absolute -inset-1 bg-gradient-to-r from-[#FCD34D]/30 to-[#FCD34D]/10 rounded-2xl blur opacity-0 group-hover:opacity-100 transition duration-500 pointer-events-none"></div>

            <div className="relative flex items-center justify-between p-4 md:p-5 bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border border-slate-200 dark:border-slate-700/50 rounded-2xl shadow-sm hover:shadow-2xl transition-all duration-300 group-hover:-translate-y-1">
              
              {/* Partie Gauche : Numéro et Titre (Plus petits) */}
              <div className="flex items-center gap-4 md:gap-5">
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-[#1E293B] dark:bg-slate-900 flex items-center justify-center text-white font-extrabold text-base shadow-md transition-all duration-300 group-hover:shadow-[0_0_15px_rgba(252,211,77,0.3)] group-hover:scale-105">
                  {index + 1}
                </div>
                
                <div className="space-y-0.5">
                  <h3 className="font-bold text-[#1E293B] dark:text-white text-sm md:text-base group-hover:text-[#FCD34D] transition-colors">
                    {chapter.title}
                  </h3>
                  <p className="text-[10px] text-slate-400 dark:text-slate-500 font-medium">
                    Cliquez pour lire le chapitre
                  </p>
                </div>
              </div>

              {/* Partie Droite : Icône flèche/livre */}
              <div className="flex items-center justify-center w-9 h-9 rounded-full bg-slate-100 dark:bg-slate-700/50 text-slate-400 dark:text-slate-500 transition-all duration-300 group-hover:bg-[#FCD34D] group-hover:text-[#1E293B] group-hover:shadow-md">
                <BookOpen size={16} className="transition-transform duration-300 group-hover:scale-110" />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}