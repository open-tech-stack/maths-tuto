/* eslint-disable react-hooks/set-state-in-effect */
'use client';

import { BookOpen, Clock, Users, BarChart, Phone, Award, Calendar } from 'lucide-react';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import data from '@/data/cours.data.json';
import StatCard from '@/components/dashboard/StatCard';
import ModuleIcon from '@/components/dashboard/ModuleIcon';

export default function DashboardPage() {
  const [greeting, setGreeting] = useState('Bonjour');
  const [currentTime, setCurrentTime] = useState('');

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour >= 5 && hour < 12) setGreeting('Bonjour');
    else if (hour >= 12 && hour < 18) setGreeting('Bon après-midi');
    else setGreeting('Bonsoir');

    const now = new Date();
    setCurrentTime(now.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }));
  }, []);

  const totalModules = data.classes.reduce((acc, cls) => acc + cls.modules.length, 0);
  const totalChapters = data.classes.reduce((acc, cls) =>
    acc + cls.modules.reduce((sum, mod) => sum + mod.chapters.length, 0), 0
  );

  const classStats = data.classes.map(cls => ({
    label: cls.label,
    modules: cls.modules.length,
    chapters: cls.modules.reduce((sum, mod) => sum + mod.chapters.length, 0)
  }));

  const secondeStats = classStats.find(c => c.label === 'Seconde');
  const premiereStats = classStats.find(c => c.label === 'Première');
  const terminaleStats = classStats.find(c => c.label === 'Terminale');


  const recentModules = data.classes.flatMap(cls =>
    cls.modules.slice(0, 2).map(mod => ({
      ...mod,
      classLabel: cls.label
    }))
  ).slice(0, 6);

  return (
    <div className="space-y-8 p-6 md:p-8">
      <div className="relative overflow-hidden rounded-2xl bg-linear-to-br from-[#FCD34D]/20 via-[#FCD34D]/5 to-transparent backdrop-blur-xl border border-white/20 dark:border-slate-700/50 p-8 shadow-xl">
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-3 flex-wrap">
              <h1 className="text-3xl md:text-4xl font-extrabold text-[#1E293B] dark:text-white">
                {greeting},{" "}
                <span className="text-[#FCD34D]">Cher(e) Étudiant(e)</span> 👋
              </h1>
              <span className="flex h-3 w-3 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
              </span>
            </div>
            <p className="text-slate-600 dark:text-slate-300 max-w-2xl text-sm md:text-base leading-relaxed">
              Bienvenue au cours d&apos;appui{" "}
              <span className="font-bold text-[#FCD34D]">WEND-PANGA</span> chez
              <span className="font-semibold text-[#1E293B] dark:text-white">
                {" "}
                M. LUC
              </span>
              . Découvrez nos modules complets et progressez en mathématiques à
              votre rythme.
            </p>
            <div className="flex items-center gap-4 mt-2 text-xs text-slate-500 dark:text-slate-400">
              <span className="flex items-center gap-1">
                <Clock size={14} className="text-[#FCD34D]" />
                {currentTime}
              </span>
              <span className="w-px h-4 bg-slate-300 dark:bg-slate-600"></span>
              <span className="flex items-center gap-1">
                <Users size={14} className="text-[#FCD34D]" />
                Plateforme d&apos;apprentissage
              </span>
            </div>
          </div>
        </div>

        <div className="absolute -top-20 -right-20 w-64 h-64 bg-[#FCD34D] rounded-full blur-[100px] opacity-30 pointer-events-none"></div>
        <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-blue-400 rounded-full blur-[100px] opacity-20 pointer-events-none"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <StatCard
          title="Chapitres Disponibles"
          value={totalChapters}
          sub="Contenu complet"
          icon={Calendar}
          colorClass="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/30 dark:to-purple-800/20 border-purple-200 dark:border-purple-700/50"
          iconClass="text-purple-600 dark:text-purple-400"
        />
        <StatCard
          title="Modules Seconde"
          value={secondeStats?.modules || 0}
          sub={`${secondeStats?.chapters || 0} chapitres`}
          icon={Award}
          colorClass="bg-gradient-to-br from-[#FCD34D]/30 to-[#FCD34D]/10 dark:from-[#FCD34D]/20 dark:to-[#FCD34D]/5 border-yellow-200 dark:border-yellow-700/50"
          iconClass="text-yellow-600 dark:text-yellow-400"
        />
        <StatCard
          title="Modules Première"
          value={premiereStats?.modules || 0}
          sub={`${premiereStats?.chapters || 0} chapitres`}
          icon={Award}
          colorClass="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/30 dark:to-green-800/20 border-green-200 dark:border-green-700/50"
          iconClass="text-green-600 dark:text-green-400"
        />

        <StatCard
          title="Modules Terminale"
          value={terminaleStats?.modules || 0}
          sub={`${terminaleStats?.chapters || 0} chapitres`}
          icon={Award}
          colorClass="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/30 dark:to-blue-800/20 border-blue-200 dark:border-blue-700/50"
          iconClass="text-blue-600 dark:text-blue-400"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white/70 dark:bg-slate-800/70 backdrop-blur-md border border-slate-200 dark:border-slate-700/50 rounded-2xl p-6 shadow-xl space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="font-bold text-lg text-[#1E293B] dark:text-white flex items-center gap-2">
              <BarChart size={20} className="text-[#FCD34D]" /> Distribution des
              cours
            </h2>
            <span className="text-xs font-medium text-slate-400 bg-slate-100 dark:bg-slate-700 px-3 py-1 rounded-full">
              {data.classes.length} niveaux
            </span>
          </div>

          <div className="space-y-4">
            {classStats.map((stat, index) => (
              <div
                key={index}
                className="p-4 bg-slate-50 dark:bg-slate-700/50 rounded-xl border border-slate-100 dark:border-slate-600/50 hover:bg-slate-100 dark:hover:bg-slate-700 transition-all"
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-white text-sm
                      ${
                        stat.label === "Seconde"
                          ? "bg-yellow-500"
                          : stat.label === "Première"
                            ? "bg-green-500"
                            : "bg-purple-500"
                      }`}
                    >
                      {stat.label.slice(0, 2)}
                    </div>
                    <div>
                      <p className="font-bold text-[#1E293B] dark:text-white">
                        {stat.label}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {stat.modules} modules • {stat.chapters} chapitres
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 text-sm">
                    <span className="font-bold text-[#FCD34D]">
                      {stat.modules}
                    </span>
                    <span className="text-slate-400">modules</span>
                  </div>
                </div>
                <div className="w-full bg-slate-200 dark:bg-slate-600 rounded-full h-2 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-1000 ease-out shadow-[0_0_10px_rgba(252,211,77,0.3)]
                      ${
                        stat.label === "Seconde"
                          ? "bg-linear-to-r from-yellow-400 to-yellow-500"
                          : stat.label === "Première"
                            ? "bg-linear-to-r from-green-400 to-green-500"
                            : "bg-linear-to-r from-purple-400 to-purple-500"
                      }`}
                    style={{ width: `${(stat.modules / totalModules) * 100}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-md border border-slate-200 dark:border-slate-700/50 rounded-2xl p-6 shadow-xl space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="font-bold text-lg text-[#1E293B] dark:text-white flex items-center gap-2">
              <BookOpen size={20} className="text-[#FCD34D]" /> Modules
              disponibles
            </h2>
          </div>

          <div className="space-y-3 max-h-100 overflow-y-auto pr-1 scrollbar-thin scrollbar-thumb-slate-300 dark:scrollbar-thumb-slate-600">
            {recentModules.map((module, index) => (
              <div
                key={index}
                className="group p-3 bg-slate-50 dark:bg-slate-700/30 rounded-xl border border-slate-100 dark:border-slate-600/50 hover:border-[#FCD34D]/50 transition-all cursor-pointer hover:shadow-md"
              >
                <div className="flex items-start gap-3">
                  <div className="w-12 h-12 shrink-0 bg-[#1E293B] rounded-xl flex items-center justify-center shadow-md group-hover:shadow-[0_0_15px_rgba(252,211,77,0.2)] transition-shadow duration-300">
                    <ModuleIcon
                      icon={module.svgIcon}
                      className="w-6 h-6 text-[#FCD34D]"
                      strokeWidth={2.5}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-[#1E293B] dark:text-white truncate group-hover:text-[#FCD34D] transition-colors">
                      {module.title}
                    </p>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="text-[10px] font-medium text-slate-400 bg-slate-200 dark:bg-slate-600 px-2 py-0.5 rounded-full">
                        {module.classLabel}
                      </span>
                      <span className="text-[10px] text-slate-400">
                        {module.chapters.length} chapitres
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <Link href="/dashboard/cours" className="block">
            <button className="w-full py-2.5 bg-[#1E293B] text-white rounded-xl font-semibold hover:bg-slate-800 transition-colors text-sm shadow-md hover:shadow-lg">
              Voir tous les modules
            </button>
          </Link>
        </div>
      </div>

      <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-md border border-slate-200 dark:border-slate-700/50 rounded-2xl p-6 shadow-xl">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-[#FCD34D]/20 rounded-full flex items-center justify-center">
              <Phone size={24} className="text-[#FCD34D]" />
            </div>
            <div>
              <h3 className="font-bold text-[#1E293B] dark:text-white">
                Besoin d&apos;aide ?
              </h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Contactez-nous pour tout support pédagogique
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="tel:+22661780391"
              className="flex items-center gap-2 px-4 py-2 bg-[#1E293B] text-white rounded-xl hover:bg-slate-800 transition-colors text-sm font-medium shadow-md hover:shadow-lg"
            >
              <Phone size={16} className="text-[#FCD34D]" />
              +226 61 78 03 91
            </a>
            <a
              href="tel:+22665033742"
              className="flex items-center gap-2 px-4 py-2 bg-[#1E293B] text-white rounded-xl hover:bg-slate-800 transition-colors text-sm font-medium shadow-md hover:shadow-lg"
            >
              <Phone size={16} className="text-[#FCD34D]" />
              +226 65 03 37 42
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}