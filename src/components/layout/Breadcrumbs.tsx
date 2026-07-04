/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import * as React from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronRight, Compass } from "lucide-react";
import { cn } from "../../lib/utils";

interface BreadcrumbConfig {
  id: string;
  category: string;
  label: string;
  href: string;
}

const SECTIONS: BreadcrumbConfig[] = [
  { id: "home", category: "Lobby", label: "Hearth Welcome", href: "#" },
  { id: "about", category: "Philosophy", label: "The Distinction", href: "#about" },
  { id: "menu", category: "Cuisine", label: "Signature Dishes", href: "#menu" },
  { id: "chef", category: "Artistry", label: "The Alchemist", href: "#chef" },
  { id: "gallery", category: "Visuals", label: "Athenaeum", href: "#gallery" },
  { id: "testimonials", category: "Critiques", label: "The Guest Ledger", href: "#testimonials" },
  { id: "reservations", category: "The Portal", label: "Candlelit Reservation", href: "#reservations" },
  { id: "contact", category: "Embassy", label: "Connect & Inquire", href: "#contact" },
];

export const Breadcrumbs: React.FC = () => {
  const [activeId, setActiveId] = React.useState<string>("home");

  React.useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: "-20% 0px -60% 0px", // Optimized for finding current section based on scrolled viewpoint
      threshold: 0.1,
    };

    const handleIntersection = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveId(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersection, observerOptions);

    SECTIONS.forEach((section) => {
      const el = document.getElementById(section.id);
      if (el) {
        observer.observe(el);
      }
    });

    // Scroll to top listener as fallback for "home"
    const handleScroll = () => {
      if (window.scrollY < 120) {
        setActiveId("home");
      }
    };
    window.addEventListener("scroll", handleScroll);

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const currentSection = SECTIONS.find((s) => s.id === activeId) || SECTIONS[0];

  const handleScrollTo = (id: string) => {
    if (id === "home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="w-full border-t border-brand-gold/10 mt-3 pt-3 hidden lg:block select-none">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 flex items-center justify-between">
        {/* Dynamic Breadcrumbs Trail */}
        <div className="flex items-center gap-2 text-[10px] tracking-[0.25em] uppercase font-sans font-light text-brand-text/50">
          {/* Root Link */}
          <button
            onClick={() => handleScrollTo("home")}
            className="hover:text-brand-gold transition-colors duration-300 flex items-center gap-1.5 cursor-pointer focus:outline-none focus:text-brand-gold"
          >
            <Compass className="w-3 h-3 text-brand-gold/70" />
            <span>Ember & Oak</span>
          </button>

          <ChevronRight className="w-3 h-3 text-brand-gold/20 shrink-0" />

          {/* Dynamic Category Segment */}
          <AnimatePresence mode="wait">
            <motion.button
              key={`cat-${currentSection.category}`}
              initial={{ opacity: 0, x: -4 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 4 }}
              transition={{ duration: 0.3 }}
              onClick={() => handleScrollTo(currentSection.id)}
              className="hover:text-brand-gold transition-colors duration-300 cursor-pointer focus:outline-none focus:text-brand-gold"
            >
              {currentSection.category}
            </motion.button>
          </AnimatePresence>

          <ChevronRight className="w-3 h-3 text-brand-gold/20 shrink-0" />

          {/* Dynamic Active Section Segment */}
          <AnimatePresence mode="wait">
            <motion.span
              key={`label-${currentSection.label}`}
              initial={{ opacity: 0, x: -4 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 4 }}
              transition={{ duration: 0.3 }}
              className="text-brand-gold font-medium"
            >
              {currentSection.label}
            </motion.span>
          </AnimatePresence>
        </div>

        {/* Quick Orientation Compass indicator */}
        <div className="text-[9px] tracking-[0.3em] uppercase font-sans text-brand-gold/45 flex items-center gap-1.5 select-none">
          <span className="inline-block w-1 h-1 rounded-full bg-brand-gold animate-pulse" />
          <span>Live Hearth Feed</span>
        </div>
      </div>
    </div>
  );
};

export default Breadcrumbs;
