'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard, BookOpen, FileText, ClipboardList,
  Calendar, BarChart3, Settings, ChevronRight
} from 'lucide-react';
import { LogoIcon } from '../icons/LogoIcon';
import { clsx } from 'clsx';

const menuItems = [
  { name: 'Dashboard', icon: LayoutDashboard, href: '/dashboard' },
  { name: 'Cours', icon: BookOpen, href: '/dashboard/cours' },
  { name: 'Exercices', icon: FileText, href: '/dashboard/exercices' },
  { name: 'Travaux Dirigés', icon: ClipboardList, href: '/dashboard/td' },
  { name: 'Devoirs', icon: Calendar, href: '/dashboard/devoirs' },
  { name: 'Analytics', icon: BarChart3, href: '/dashboard/analytics' },
  { name: 'Settings', icon: Settings, href: '/dashboard/settings' },
];

export default function Sidebar({ onToggle }: { onToggle?: (expanded: boolean) => void }) {
  const [isExpanded, setIsExpanded] = useState(true);
  const pathname = usePathname();

  const toggleSidebar = () => {
    const newState = !isExpanded;
    setIsExpanded(newState);
    if (onToggle) onToggle(newState);
  };

  // Fonction pour vérifier si un lien est actif
  const isLinkActive = (href: string) => {
    // Pour le dashboard, on veut une correspondance exacte
    if (href === '/dashboard') {
      return pathname === href;
    }
    // Pour les autres liens, on vérifie si le chemin commence par le href
    // Cela permet de matcher /dashboard/cours, /dashboard/cours/module, etc.
    return pathname.startsWith(href);
  };

  return (
    <aside
      className={clsx(
        "bg-[#1E293B] text-white h-screen transition-all duration-300 ease-in-out flex flex-col shadow-2xl relative z-50 border-r border-slate-700/30",
        isExpanded ? "w-64" : "w-20"
      )}
    >
      {/* Logo Header - Clique pour réduire / étendre */}
      <div
        className="flex items-center justify-center h-16 border-b border-slate-700/30 cursor-pointer hover:bg-slate-800/50 transition-all duration-300 group relative overflow-hidden"
        onClick={toggleSidebar}
      >
        {/* Effet de brillance au survol du header */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-in-out"></div>

        <div className="flex items-center gap-3 px-4 relative z-10">
          <div className="relative">
            {/* Glow effect */}
            <div className={`absolute -inset-1 bg-[#FCD34D] blur-xl opacity-20 group-hover:opacity-50 transition-opacity duration-500 rounded-full`}></div>
            <LogoIcon className="w-10 h-10 relative z-10" />
          </div>
          {isExpanded && (
            <span className="font-bold text-xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-300 transition-all duration-300 whitespace-nowrap">
              WP Maths
            </span>
          )}
        </div>
      </div>

      {/* Navigation Items */}
      <nav className="flex-1 py-6 px-3 space-y-1.5 overflow-y-auto overflow-x-hidden scrollbar-thin scrollbar-thumb-slate-700 scrollbar-track-transparent">
        {menuItems.map((item) => {
          const isActive = isLinkActive(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={clsx(
                "flex items-center gap-4 px-3 py-3 rounded-xl transition-all duration-200 group relative",
                // Design de l'état actif (plus premium)
                isActive
                  ? "bg-[#FBCFE8]/90 text-[#1E293B] shadow-lg shadow-pink-500/15 ring-1 ring-pink-200/50"
                  : "text-slate-400 hover:bg-slate-700/60 hover:text-white hover:translate-x-1"
              )}
            >
              {/* Barre de progression verticale sur l'item actif */}
              {isActive && (
                <div className="absolute left-0 top-1/2 -translate-y-1/2 h-8 w-1 bg-[#1E293B] rounded-r-full shadow-[0_0_10px_rgba(30,41,59,0.5)]"></div>
              )}

              <item.icon size={20} className={clsx(
                isExpanded ? "min-w-[20px]" : "mx-auto",
                "transition-all duration-300 group-hover:scale-110 flex-shrink-0"
              )} />

              {isExpanded && <span className="font-medium whitespace-nowrap">{item.name}</span>}

              {/* Tooltip ultra-pro quand le sidebar est réduit */}
              {!isExpanded && (
                <div className="absolute left-14 bg-slate-800 text-white px-3 py-1.5 rounded-lg text-xs font-medium opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none whitespace-nowrap shadow-xl z-50 flex items-center gap-1">
                  <span className="absolute -left-1.5 top-1/2 -translate-y-1/2 w-0 h-0 border-t-[6px] border-t-transparent border-b-[6px] border-b-transparent border-r-[6px] border-r-slate-800"></span>
                  {item.name}
                </div>
              )}

              {isExpanded && isActive && (
                <ChevronRight size={16} className="ml-auto text-[#1E293B] animate-pulse" />
              )}
            </Link>
          );
        })}
      </nav>

      {/* Footer Version (Plus esthétique) */}
      <div className="p-5 border-t border-slate-700/30 flex flex-col items-center justify-center select-none">
        <div className={clsx(
          "bg-slate-800/50 px-3 py-1 rounded-full text-[10px] font-medium tracking-wider text-slate-400 transition-all duration-300",
          !isExpanded && "px-2"
        )}>
          {isExpanded ? "v1.0.1" : "v1"}
        </div>
      </div>
    </aside>
  );
}