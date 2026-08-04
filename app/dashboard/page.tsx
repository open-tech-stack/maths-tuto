import { BookOpen, CheckCircle, Clock, TrendingUp, Users, BarChart } from 'lucide-react';
import data from '@/data/home.data.json';
import StatCard from '@/components/dashboard/StatCard';

export default function DashboardPage() {
  return (
    // Le padding est déplacé ici, à l'intérieur du contenu !
    <div className="space-y-8 p-6 md:p-8">
      
      {/* 1. En-tête de bienvenue avec Glassmorphisme */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#FCD34D]/20 via-[#FCD34D]/5 to-transparent backdrop-blur-xl border border-white/20 dark:border-slate-700/50 p-8 shadow-xl">
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <h1 className="text-3xl md:text-4xl font-extrabold text-[#1E293B] dark:text-white">
                Bonjour, <span className="text-[#FCD34D]">{data.userName}</span> !
              </h1>
              <span className="flex h-3 w-3 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
              </span>
            </div>
            <p className="text-slate-600 dark:text-slate-300 max-w-lg text-sm md:text-base">
              Voici un aperçu de votre progression en mathématiques cette semaine. 
              Continuez vos révisions en algèbre et géométrie !
            </p>
          </div>
          
          <div className="flex gap-3">
            <button className="px-5 py-2.5 bg-white dark:bg-slate-800 text-[#1E293B] dark:text-white rounded-xl shadow-md hover:shadow-lg transition-all border border-slate-200 dark:border-slate-700 flex items-center gap-2 text-sm font-medium hover:scale-105">
              <BookOpen size={16} /> Voir le planning
            </button>
          </div>
        </div>
        
        {/* Éléments décoratifs flottants */}
        <div className="absolute -top-20 -right-20 w-64 h-64 bg-[#FCD34D] rounded-full blur-[100px] opacity-30 pointer-events-none"></div>
        <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-blue-400 rounded-full blur-[100px] opacity-20 pointer-events-none"></div>
      </div>

      {/* 2. Cartes de Statistiques */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard 
          title="Heures d'étude" 
          value={`${data.weeklyStats.hoursStudied}h`} 
          sub="Cette semaine"
          icon={Clock}
          colorClass="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/30 dark:to-blue-800/20 border-blue-200 dark:border-blue-700/50"
          iconClass="text-blue-600 dark:text-blue-400"
        />
        <StatCard 
          title="Exercices réalisés" 
          value={data.weeklyStats.exercisesCompleted} 
          sub="Taux de réussite"
          icon={CheckCircle}
          colorClass="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/30 dark:to-green-800/20 border-green-200 dark:border-green-700/50"
          iconClass="text-green-600 dark:text-green-400"
        />
        <StatCard 
          title="Moyenne Générale" 
          value={data.weeklyStats.averageScore} 
          sub="Progression +12%"
          icon={TrendingUp}
          colorClass="bg-gradient-to-br from-[#FCD34D]/30 to-[#FCD34D]/10 dark:from-[#FCD34D]/20 dark:to-[#FCD34D]/5 border-yellow-200 dark:border-yellow-700/50"
          iconClass="text-yellow-600 dark:text-yellow-400"
        />
      </div>

      {/* 3. Grille Principale */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Cours à venir */}
        <div className="lg:col-span-2 bg-white/70 dark:bg-slate-800/70 backdrop-blur-md border border-slate-200 dark:border-slate-700/50 rounded-2xl p-6 shadow-xl space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="font-bold text-lg text-[#1E293B] dark:text-white flex items-center gap-2">
              <Clock size={20} className="text-[#FCD34D]" /> Prochains cours
            </h2>
            <span className="text-xs font-medium text-slate-400 bg-slate-100 dark:bg-slate-700 px-3 py-1 rounded-full">Aujourd'hui</span>
          </div>
          
          <div className="space-y-4">
            {data.upcomingClasses.map((item: any) => (
              <div key={item.id} className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-700/50 rounded-xl border border-slate-100 dark:border-slate-600/50 hover:bg-slate-100 dark:hover:bg-slate-700 transition-all cursor-pointer group">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#1E293B] to-slate-700 rounded-xl flex items-center justify-center text-white font-bold text-xs shadow-inner group-hover:scale-105 transition-transform">
                    {item.class.slice(0, 2)}
                  </div>
                  <div>
                    <p className="font-bold text-sm text-[#1E293B] dark:text-white">{item.module}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{item.class}</p>
                  </div>
                </div>
                <div className="text-xs font-bold text-[#FCD34D] bg-[#1E293B] px-3 py-1.5 rounded-full shadow-md">
                  {item.time}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Progression des modules */}
        <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-md border border-slate-200 dark:border-slate-700/50 rounded-2xl p-6 shadow-xl space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="font-bold text-lg text-[#1E293B] dark:text-white flex items-center gap-2">
              <BarChart size={20} className="text-[#FCD34D]" /> Progression
            </h2>
          </div>
          
          <div className="space-y-5">
            {data.modulesProgress.map((module: any) => (
              <div key={module.id} className="space-y-1.5">
                <div className="flex justify-between text-xs font-medium">
                  <span className="text-slate-700 dark:text-slate-300 truncate max-w-[150px]">{module.name}</span>
                  <span className="text-[#1E293B] dark:text-white">{module.progress}%</span>
                </div>
                <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2.5 overflow-hidden">
                  <div 
                    className="bg-gradient-to-r from-[#FCD34D] to-yellow-400 h-full rounded-full transition-all duration-1000 ease-out shadow-[0_0_10px_rgba(252,211,77,0.3)]"
                    style={{ width: `${module.progress}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Mathématiciens */}
        <div className="lg:col-span-3 bg-white/70 dark:bg-slate-800/70 backdrop-blur-md border border-slate-200 dark:border-slate-700/50 rounded-2xl p-6 shadow-xl">
          <div className="flex justify-between items-center mb-6">
            <h2 className="font-bold text-lg text-[#1E293B] dark:text-white flex items-center gap-2">
              <Users size={20} className="text-[#FCD34D]" /> Classement des étudiants
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {data.topStudents.map((student: any, index: number) => (
              <div key={index} className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-700/50 rounded-xl border border-slate-100 dark:border-slate-600/50">
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white ${index === 0 ? 'bg-[#FCD34D] text-[#1E293B]' : 'bg-slate-400'}`}>
                    {index + 1}
                  </div>
                  <span className="font-semibold text-sm text-[#1E293B] dark:text-white">{student.name}</span>
                </div>
                <span className="font-bold text-sm text-green-600 dark:text-green-400">{student.score}%</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}