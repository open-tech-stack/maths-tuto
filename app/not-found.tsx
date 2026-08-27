"use client";

import Link from "next/link";
import { useState } from "react";
import LoadingOverlay from "@/components/ui/LoadingOverlay";
import {
  BookOpen,
  PenTool,
  FileText,
  ArrowLeft,
  AlertCircle,
} from "lucide-react";

export default function NotFoundPage() {
  const [isLoading, setIsLoading] = useState(false);

  const handleNavigation = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      window.location.href = "/";
    }, 2000);
  };

  return (
    <main
      className="min-h-screen flex flex-col items-center justify-center text-white relative overflow-hidden"
      style={{
        backgroundImage: "url('/images/bg01.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Overlay Glassmorphism */}
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm z-0"></div>

      {/* Animation de Graphe Mathématique en fond */}
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
        <svg
          className="w-full h-full"
          viewBox="0 0 1000 400"
          preserveAspectRatio="xMidYMid slice"
        >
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
            <animate
              attributeName="d"
              values="M0,200 Q100,50 200,200 T400,200 T600,200 T800,200 T1000,200;
                      M0,200 Q100,350 200,200 T400,200 T600,200 T800,200 T1000,200;
                      M0,200 Q100,50 200,200 T400,200 T600,200 T800,200 T1000,200"
              dur="6s"
              repeatCount="indefinite"
            />
          </path>
        </svg>
      </div>

      {/* LOADER */}
      {isLoading && <LoadingOverlay />}

      {/* Contenu principal */}
      <div className="relative z-10 text-center px-6 space-y-8 max-w-4xl">
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 px-4 py-1.5 rounded-full text-xs font-medium text-white/80 shadow-lg">
            <AlertCircle className="w-3 h-3 text-red-400 animate-pulse" />
            Erreur 404
          </div>

          {/* Grand 404 */}
          <div className="relative">
            <h1 className="text-8xl md:text-9xl font-extrabold tracking-tight drop-shadow-lg text-transparent bg-clip-text bg-linear-to-r from-[#FCD34D] via-white to-[#FCD34D] animate-pulse">
              404
            </h1>
            <div className="absolute inset-0 bg-linear-to-r from-[#FCD34D]/10 via-transparent to-[#FCD34D]/10 blur-3xl -z-10"></div>
          </div>

          <h2 className="text-3xl md:text-5xl font-bold tracking-tight drop-shadow-lg">
            Page non trouvée
          </h2>
        </div>

        <p className="text-lg md:text-xl text-slate-200 max-w-2xl mx-auto font-light leading-relaxed">
          Oups ! La page que vous cherchez semble avoir disparu dans les
          méandres mathématiques.
          <br />
          <span className="text-[#FCD34D] font-medium">Pas de panique</span>,
          revenez à l&apos;accueil pour continuer votre apprentissage.
        </p>

        <div className="relative inline-block group">
          {/* Anneau de Néon */}
          <div className="absolute -inset-0.5 bg-linear-to-r from-[#FCD34D] to-yellow-200 rounded-full blur opacity-30 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-pulse"></div>

          <Link
            href="/"
            onClick={handleNavigation}
            className="relative inline-block bg-[#1E293B] text-white font-bold py-4 px-10 rounded-full text-lg shadow-2xl hover:shadow-[0_0_30px_rgba(252,211,77,0.4)] transition-all duration-300 transform hover:scale-105"
          >
            <span className="relative z-10 flex items-center gap-2">
              <ArrowLeft className="w-5 h-5" />
              Retour à l&apos;accueil
            </span>
            <div className="absolute inset-0 rounded-full bg-linear-to-r from-[#FCD34D]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
          </Link>
        </div>

        {/* Suggestions avec icônes Lucide */}
        <div className="flex flex-wrap justify-center gap-4 pt-4">
          <span className="text-sm text-white/50 flex items-center">
            Vous cherchez peut-être :
          </span>
          <Link
            href="/dashboard"
            className="text-sm text-[#FCD34D] hover:text-white transition-colors duration-300 underline-offset-2 hover:underline inline-flex items-center gap-1.5"
          >
            <BookOpen className="w-4 h-4" />
            Cours
          </Link>
          <Link
            href="/exercices"
            className="text-sm text-[#FCD34D] hover:text-white transition-colors duration-300 underline-offset-2 hover:underline inline-flex items-center gap-1.5"
          >
            <PenTool className="w-4 h-4" />
            Exercices
          </Link>
          <Link
            href="/examens"
            className="text-sm text-[#FCD34D] hover:text-white transition-colors duration-300 underline-offset-2 hover:underline inline-flex items-center gap-1.5"
          >
            <FileText className="w-4 h-4" />
            Examens blancs
          </Link>
        </div>
      </div>

      <div className="absolute bottom-8 left-0 right-0 z-10 text-center text-xs text-white/30">
        <p>Erreur 404 • Page introuvable</p>
      </div>
    </main>
  );
}
