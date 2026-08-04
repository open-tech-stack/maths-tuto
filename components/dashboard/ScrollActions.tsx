/* eslint-disable react-hooks/set-state-in-effect */
"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronUp, ChevronDown } from "lucide-react";

export default function ScrollActions() {
  const [isVisible, setIsVisible] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const scrollContainerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (!isMounted) return;

    const findScrollContainer = () => {
      const mainElement = document.querySelector('main.flex-1.overflow-y-auto');
      if (mainElement) {
        scrollContainerRef.current = mainElement as HTMLElement;
        console.log("✅ Conteneur trouvé : main.flex-1.overflow-y-auto");
        return true;
      }

      const overflowElement = document.querySelector('.overflow-y-auto');
      if (overflowElement) {
        scrollContainerRef.current = overflowElement as HTMLElement;
        console.log("✅ Conteneur trouvé : .overflow-y-auto");
        return true;
      }

      console.log("⚠️ Aucun conteneur trouvé, utilisation de window");
      scrollContainerRef.current = null;
      return false;
    };

    const timeout = setTimeout(() => {
      const found = findScrollContainer();

      const toggleVisibility = () => {
        let scrollY = 0;

        if (scrollContainerRef.current) {
          scrollY = scrollContainerRef.current.scrollTop;
        } else {
          scrollY = window.scrollY || document.documentElement.scrollTop;
        }

        if (scrollY > 300) {
          if (!isVisible) {
            console.log("🔼 ScrollActions : Affiché !", scrollY);
            setIsVisible(true);
          }
        } else {
          if (isVisible) {
            console.log("🔽 ScrollActions : Caché !", scrollY);
            setIsVisible(false);
          }
        }
      };

      if (scrollContainerRef.current) {
        scrollContainerRef.current.addEventListener("scroll", toggleVisibility);
        console.log("👂 Écouteur ajouté sur le conteneur");
      } else {
        window.addEventListener("scroll", toggleVisibility);
        console.log("👂 Écouteur ajouté sur window");
      }

      toggleVisibility();

      return () => {
        if (scrollContainerRef.current) {
          scrollContainerRef.current.removeEventListener("scroll", toggleVisibility);
        } else {
          window.removeEventListener("scroll", toggleVisibility);
        }
      };
    }, 500);

    return () => clearTimeout(timeout);
  }, [isVisible, isMounted]);

  const scrollToTop = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const scrollToBottom = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTo({
        top: scrollContainerRef.current.scrollHeight,
        behavior: "smooth"
      });
    } else {
      window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
    }
  };

  if (!isMounted) return null;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          style={{
            position: 'fixed',
            bottom: '32px',
            right: '32px',
            zIndex: 99999,
            display: 'flex',
            flexDirection: 'column',
            gap: '12px'
          }}
        >
          <button
            onClick={scrollToTop}
            className="group relative flex items-center justify-center w-12 h-12 bg-[#1a1a1a] border border-[#2a2a2a] rounded-full shadow-[0_0_20px_rgba(0,0,0,0.8)] hover:border-[#FFC107] hover:shadow-[0_0_25px_rgba(255,193,7,0.3)] transition-all duration-300"
            aria-label="Scroll to top"
          >
            <div className="absolute inset-0 bg-[#FFC107] opacity-0 group-hover:opacity-10 rounded-full transition-opacity blur-xl"></div>
            <ChevronUp className="relative z-10 text-zinc-400 group-hover:text-[#FFC107] transition-colors" size={24} />
          </button>

          <button
            onClick={scrollToBottom}
            className="group relative flex items-center justify-center w-12 h-12 bg-[#1a1a1a] border border-[#2a2a2a] rounded-full shadow-[0_0_20px_rgba(0,0,0,0.8)] hover:border-[#FFC107] hover:shadow-[0_0_25px_rgba(255,193,7,0.3)] transition-all duration-300"
            aria-label="Scroll to bottom"
          >
            <div className="absolute inset-0 bg-[#FFC107] opacity-0 group-hover:opacity-10 rounded-full transition-opacity blur-xl"></div>
            <ChevronDown className="relative z-10 text-zinc-400 group-hover:text-[#FFC107] transition-colors" size={24} />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}