'use client';

import Link from 'next/link';
import { useState } from 'react';
import LoadingOverlay from '@/components/ui/LoadingOverlay';

export default function WelcomePage() {
  const [isLoading, setIsLoading] = useState(false);

  const handleNavigation = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulation d'un délai de chargement de 2s pour voir le loader ultra-pro
    setTimeout(() => {
      window.location.href = '/dashboard';
    }, 2000);
  };

  return (
    <main 
      className="min-h-screen flex flex-col items-center justify-center text-white relative overflow-hidden"
      style={{
        backgroundImage: "url('/images/bg01.jpg')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      {/* Overlay Glassmorphism */}
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm z-0"></div>
      
      {/* Animation de Graphe Mathématique en fond */}
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
        <svg className="w-full h-full" viewBox="0 0 1000 400" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#FCD34D" stopOpacity="0" />
              <stop offset="50%" stopColor="#FCD34D" stopOpacity="1" />
              <stop offset="100%" stopColor="#FCD34D" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path 
            d="M0,200 Q100,50 200,200 T400,200 T600,200 T800,200 T1000,200" 
            stroke="url(#grad1)" 
            strokeWidth="2" 
            fill="none"
          >
            <animate attributeName="d" 
              values="M0,200 Q100,50 200,200 T400,200 T600,200 T800,200 T1000,200;
                      M0,200 Q100,350 200,200 T400,200 T600,200 T800,200 T1000,200;
                      M0,200 Q100,50 200,200 T400,200 T600,200 T800,200 T1000,200" 
              dur="6s" repeatCount="indefinite" />
          </path>
        </svg>
      </div>

      {/* INTÉGRATION DU LOADER ULTRA-PRO */}
      {isLoading && <LoadingOverlay />}

      {/* Contenu principal */}
      <div className="relative z-10 text-center px-6 space-y-8 max-w-4xl">
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 px-4 py-1.5 rounded-full text-xs font-medium text-white/80 shadow-lg">
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
            Plateforme d'Apprentissage Mathématique
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight drop-shadow-lg bg-clip-text text-transparent bg-gradient-to-r from-white via-white to-[#FCD34D]">
            Maîtrisez les <br/><span className="text-[#FCD34D]">Mathématiques</span>
          </h1>
        </div>
        
        <p className="text-lg md:text-xl text-slate-200 max-w-2xl mx-auto font-light leading-relaxed">
          Plongez au cœur de l'algèbre, de la géométrie et de l'analyse. 
          Une plateforme complète avec des <span className="text-[#FCD34D] font-medium">cours interactifs</span>, 
          des <span className="text-[#FCD34D] font-medium">exercices corrigés</span> et des <span className="text-[#FCD34D] font-medium">examens blancs</span>.
        </p>
        
        <div className="relative inline-block group">
          {/* Anneau de Néon */}
          <div className="absolute -inset-0.5 bg-gradient-to-r from-[#FCD34D] to-yellow-200 rounded-full blur opacity-30 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-pulse"></div>
          
          <Link 
            href="/dashboard"
            onClick={handleNavigation}
            className="relative inline-block bg-[#1E293B] text-white font-bold py-4 px-10 rounded-full text-lg shadow-2xl hover:shadow-[0_0_30px_rgba(252,211,77,0.4)] transition-all duration-300 transform hover:scale-105"
          >
            <span className="relative z-10 flex items-center gap-2">
              Accéder aux cours
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path></svg>
            </span>
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-[#FCD34D]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
          </Link>
        </div>
      </div>

      <div className="absolute bottom-8 left-0 right-0 z-10 text-center text-xs text-white/30">
        <p>Mathématiques • Seconde • Première • Terminale</p>
      </div>
    </main>
  );
}