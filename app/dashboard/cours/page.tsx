'use client';

import { useState } from 'react';
import Link from 'next/link';
import data from '@/data/cours.data.json';
import { clsx } from 'clsx';
import ModuleIcon from '@/components/dashboard/ModuleIcon';

export default function CoursPage() {
  const [selectedClassId, setSelectedClassId] = useState<string>('seconde');
  const currentClass = data.classes.find((c) => c.id === selectedClassId);

  return (
    <div className="min-h-screen flex flex-col w-full">
      
      {/* --- HEADER FIXE COLLÉ EN HAUT --- */}
      <div className="sticky top-0 z-20 bg-[#FFFDF5] dark:bg-slate-900 px-6 md:px-8 pt-6 pb-6  dark:border-slate-700/50 backdrop-blur-sm">
        
        {/* Titre */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-extrabold text-[#1E293B] dark:text-white">
              📚 Mes Cours
            </h1>
            <p className="text-slate-500 dark:text-slate-400 mt-1 text-sm md:text-base">
              Choisissez votre niveau pour accéder aux modules et chapitres.
            </p>
          </div>
        </div>

        {/* FILTRES ULTRA-JOLIS */}
        <div className="relative flex gap-8 border-b border-slate-200 dark:border-slate-700/70 pb-0 scrollbar-hide items-end">
          {data.classes.map((cls) => {
            const isActive = selectedClassId === cls.id;
            return (
              <button
                key={cls.id}
                onClick={() => setSelectedClassId(cls.id)}
                className={clsx(
                  "relative pb-3 px-1 font-bold text-sm md:text-base transition-all duration-300 outline-none group cursor-pointer",
                  isActive 
                    ? "text-[#1E293B] dark:text-white scale-105" 
                    : "text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300"
                )}
              >
                {cls.label}
                
                {/* Ligne lumineuse jaune qui coulisse */}
                <span 
                  className={clsx(
                    "absolute -bottom-px left-0 w-full h-0.75 bg-[#FCD34D] rounded-t-full transition-all duration-300 ease-out",
                    isActive 
                      ? "opacity-100 scale-x-100 shadow-[0_0_12px_rgba(252,211,77,0.6)]" 
                      : "opacity-0 scale-x-0 group-hover:opacity-50 group-hover:scale-x-75"
                  )}
                />
              </button>
            );
          })}
        </div>
      </div>

      {/* --- ZONE SCROLLABLE (Contenu des cours) --- */}
      {currentClass && (
        <div className="flex-1 px-6 md:px-8 py-8 pb-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {currentClass.modules.map((module) => {
              const chapterCount = module.chapters.length;

              return (
                <Link
                  key={module.id}
                  href={`/dashboard/cours/${module.id}`}
                  className="group block bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border border-slate-200 dark:border-slate-700/50 rounded-2xl p-6 shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 relative overflow-hidden"
                >
                  {/* Décoration de coin jaune au survol */}
                  <div className="absolute top-0 right-0 w-20 h-20 bg-[#FCD34D]/10 rounded-bl-[100%] transition-opacity duration-300 opacity-0 group-hover:opacity-100 pointer-events-none"></div>
                  <div className="absolute -top-4 -right-4 w-12 h-12 bg-[#FCD34D]/5 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>

                  <div className="flex items-start gap-4 relative z-10">
                    {/* ICÔNE UNIFORME */}
                    <div className="w-12 h-12 shrink-0 bg-[#1E293B] rounded-xl flex items-center justify-center shadow-md group-hover:shadow-[0_0_15px_rgba(252,211,77,0.2)] transition-shadow duration-300">
                      <ModuleIcon
                        icon={module.svgIcon}
                        className="w-6 h-6 text-[#FCD34D]"
                        strokeWidth={2.5}
                      />
                    </div>

                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold text-base text-[#1E293B] dark:text-white group-hover:text-[#FCD34D] transition-colors">
                        {module.title}
                      </h3>
                      <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 leading-snug">
                        {module.description}
                      </p>

                      {/* 🖤 COMPTEUR UNIFORME */}
                      <div className="mt-4 flex items-center gap-2.5">
                        <div className="w-7 h-7 rounded-full bg-[#1E293B] flex items-center justify-center shadow-inner">
                          <span className="text-sm font-bold text-white">
                            {chapterCount}
                          </span>
                        </div>
                        <span className="text-xs font-medium text-slate-400 dark:text-slate-500 underline decoration-slate-300 dark:decoration-slate-600 underline-offset-4">
                          Chapitres
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}