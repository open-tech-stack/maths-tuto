'use client';

import React, { useState, useEffect } from 'react';
import { Moon, Sun, MessageSquare, Menu } from 'lucide-react';

export default function Header({ toggleSidebarMobile }: { toggleSidebarMobile?: () => void }) {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isMounted, setIsMounted] = useState(false); // <-- CRUCIAL POUR L'HYDRATATION

  useEffect(() => {
    setIsMounted(true); // Le composant est maintenant monté sur le client
    setIsDarkMode(document.documentElement.classList.contains('dark'));
    const timer = setInterval(() => setCurrentTime(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);

  const toggleTheme = () => {
    const next = !document.documentElement.classList.contains('dark');
    document.documentElement.classList.toggle('dark', next);
    try { localStorage.setItem('theme', next ? 'dark' : 'light'); } catch {}
    setIsDarkMode(next);
  };

  const dateStr = currentTime.toLocaleDateString('fr-FR', { 
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' 
  });
  const timeStr = currentTime.toLocaleTimeString('fr-FR', { 
    hour: '2-digit', minute: '2-digit' 
  });

  return (
    <header className="h-16 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-700 flex items-center justify-between px-4 md:px-8 sticky top-0 z-40 transition-colors shadow-sm w-full">
      
      <div className="flex items-center gap-6">
        <button 
          onClick={toggleSidebarMobile}
          className="lg:hidden p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 transition-colors"
        >
          <Menu size={24} />
        </button>

        <div className="hidden sm:flex flex-col text-sm">
          <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 font-medium capitalize tracking-wide">
            <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
            {dateStr}
          </div>
          
          {/* CHANGEMENT ICI : On n'affiche l'heure que si le composant est monté (client-side) */}
          <div className="flex items-baseline gap-2 mt-0.5">
            {isMounted ? (
              <div className="relative inline-block overflow-hidden whitespace-nowrap border-r-2 border-[#FCD34D] animate-typewriter max-w-max pr-1">
                 <span className="text-slate-900 dark:text-white font-bold text-lg">{timeStr}</span>
              </div>
            ) : (
              <span className="text-slate-900 dark:text-white font-bold text-lg opacity-50">--:--:--</span>
            )}
            <span className="text-[10px] text-slate-400 font-medium uppercase tracking-widest">GMT+1</span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button 
          onClick={toggleTheme}
          className="p-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-slate-600 dark:text-slate-300 hover:text-[#FCD34D] dark:hover:text-[#FCD34D] border border-transparent hover:border-slate-200 dark:hover:border-slate-700 group"
        >
          {isDarkMode ? <Sun size={20} className="group-hover:animate-spin-slow" /> : <Moon size={20} className="group-hover:animate-spin-slow" />}
        </button>

        <button className="p-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-slate-600 dark:text-slate-300 relative border border-transparent hover:border-slate-200 dark:hover:border-slate-700">
          <MessageSquare size={20} />
          <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white dark:border-slate-900"></span>
        </button>
      </div>
    </header>
  );
}