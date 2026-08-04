'use client';

import React from 'react';

export default function LoadingOverlay() {
  return (
    <div className="absolute inset-0 z-50 bg-[#0F172A]/90 backdrop-blur-md flex items-center justify-center overflow-hidden">
      
      {/* Arrière-plan avec symboles mathématiques flottants */}
      <div className="absolute inset-0 pointer-events-none opacity-10">
        <div className="absolute top-1/4 left-1/4 text-6xl font-bold text-[#FCD34D] animate-float">∑</div>
        <div className="absolute bottom-1/3 right-1/4 text-5xl font-bold text-white animate-float-delay">∫</div>
        <div className="absolute top-1/2 left-1/2 text-7xl font-bold text-[#FCD34D] animate-float-long">π</div>
        <div className="absolute bottom-1/4 left-1/3 text-4xl font-bold text-white animate-[float_7s_ease-in-out_infinite_0.5s]">√</div>
        <div className="absolute top-3/4 right-1/3 text-6xl font-bold text-[#FCD34D] animate-[float_9s_ease-in-out_infinite_1.5s]">∂</div>
      </div>

      {/* Conteneur principal du loader */}
      <div className="relative z-10 flex flex-col items-center gap-8 bg-white/5 backdrop-blur-xl border border-white/10 p-12 rounded-3xl shadow-2xl">
        
        {/* Anneau de chargement tournant */}
        <div className="relative w-20 h-20">
          <div className="absolute inset-0 rounded-full border-4 border-[#FCD34D]/30"></div>
          <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-[#FCD34D] animate-spin-slow shadow-[0_0_20px_rgba(252,211,77,0.3)]"></div>
          <div className="absolute inset-2 rounded-full border-4 border-transparent border-b-white/40 animate-spin-reverse"></div>
          
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-2xl font-bold text-white animate-pulse">∑</span>
          </div>
        </div>

        {/* Texte et barre de progression */}
        <div className="text-center space-y-3">
          <h3 className="text-xl font-bold text-white tracking-wider">
            Chargement <span className="text-[#FCD34D]">du tableau</span>
          </h3>
          <p className="text-sm text-slate-400 font-light tracking-widest">
            Préparation des modules mathématiques...
          </p>
          
          <div className="w-64 h-1.5 bg-slate-800 rounded-full overflow-hidden mt-4">
            <div className="h-full bg-gradient-to-r from-[#FCD34D] to-yellow-400 rounded-full animate-progress-bar shadow-[0_0_10px_rgba(252,211,77,0.5)]"></div>
          </div>
        </div>
      </div>
    </div>
  );
}