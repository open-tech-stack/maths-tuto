/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';

interface CourseNavigationProps {
    moduleSlug: string;
    currentCourseId: string;
    coursesData: any[];
}

export default function CourseNavigation({ moduleSlug, currentCourseId, coursesData }: CourseNavigationProps) {
    // Trouver l'index du cours actuel dans la liste
    const currentIndex = coursesData.findIndex((c) => c.id === currentCourseId);

    if (currentIndex === -1) return null;

    const prevCourse = currentIndex > 0 ? coursesData[currentIndex - 1] : null;
    const nextCourse = currentIndex < coursesData.length - 1 ? coursesData[currentIndex + 1] : null;

    return (
        <div className="mt-8 pt-8 border-t border-[#2a2a2a] flex flex-col sm:flex-row justify-between items-center gap-4">

            {/* Bouton Précédent */}
            {prevCourse ? (
                <Link
                    href={`/dashboard/cours/${moduleSlug}/${prevCourse.id}`}
                    className="group flex items-center gap-3 bg-[#1a1a1a] border border-[#2a2a2a] hover:border-[#FFC107]/50 px-6 py-4 rounded-2xl transition-all duration-300 w-full sm:w-auto justify-start"
                >
                    <div className="p-2 bg-[#0a0a0a] rounded-lg group-hover:bg-[#FFC107]/10 text-zinc-400 group-hover:text-[#FFC107] transition-colors">
                        <ArrowLeft size={20} />
                    </div>
                    <div className="flex flex-col text-left">
                        <span className="text-[10px] text-zinc-500 uppercase tracking-wider">Précédent</span>
                        <span className="text-sm text-white group-hover:text-[#FFC107] transition-colors line-clamp-1">{prevCourse.title}</span>
                    </div>
                </Link>
            ) : (
                <div className="hidden sm:block w-full sm:w-auto"></div>
            )}

            {/* Indicateur de progression */}
            <div className="bg-[#0a0a0a] border border-[#2a2a2a] rounded-full px-5 py-2 text-xs text-zinc-400">
                Phase <span className="text-white font-bold">{currentIndex + 1}</span> sur <span className="text-[#FFC107]">{coursesData.length}</span>
            </div>

            {/* Bouton Suivant */}
            {nextCourse ? (
                <Link
                    href={`/dashboard/cours/${moduleSlug}/${nextCourse.id}`}
                    className="group flex items-center gap-3 bg-[#1a1a1a] border border-[#2a2a2a] hover:border-[#FFC107]/50 px-6 py-4 rounded-2xl transition-all duration-300 w-full sm:w-auto justify-end"
                >
                    <div className="flex flex-col text-right">
                        <span className="text-[10px] text-zinc-500 uppercase tracking-wider">Suivant</span>
                        <span className="text-sm text-white group-hover:text-[#FFC107] transition-colors line-clamp-1">{nextCourse.title}</span>
                    </div>
                    <div className="p-2 bg-[#0a0a0a] rounded-lg group-hover:bg-[#FFC107]/10 text-zinc-400 group-hover:text-[#FFC107] transition-colors">
                        <ArrowRight size={20} />
                    </div>
                </Link>
            ) : (
                <div className="hidden sm:block w-full sm:w-auto"></div>
            )}
        </div>
    );
}