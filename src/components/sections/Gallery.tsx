/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import * as React from "react";
import { motion, AnimatePresence } from "motion/react";
import { Maximize2, X, ChevronLeft, ChevronRight } from "lucide-react";
import SectionLayout from "../layout/SectionLayout";

interface GalleryItem {
  id: string;
  title: string;
  category: string;
  image: string;
  spanClass?: string;
}

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "interior",
    title: "The Great Dining Hall",
    category: "Restaurant Interior",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80",
    spanClass: "md:col-span-2 md:row-span-2",
  },
  {
    id: "pasta",
    title: "Handcrafted Fettuccine",
    category: "Artisanal Pasta",
    image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=1200&q=80",
    spanClass: "md:col-span-1 md:row-span-1",
  },
  {
    id: "wine",
    title: "Sommelier Selections",
    category: "Wine Cellar",
    image: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=1200&q=80",
    spanClass: "md:col-span-1 md:row-span-1",
  },
  {
    id: "chef",
    title: "The Art of Woodfire",
    category: "Chef Cooking",
    image: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=1200&q=80",
    spanClass: "md:col-span-1 md:row-span-2",
  },
  {
    id: "dining-area",
    title: "The Fireplace Salon",
    category: "Dining Area",
    image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1200&q=80",
    spanClass: "md:col-span-1 md:row-span-1",
  },
  {
    id: "pizza",
    title: "Charred San Marzano Woodfire",
    category: "Gourmet Pizza",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1200&q=80",
    spanClass: "md:col-span-1 md:row-span-1",
  },
  {
    id: "dessert",
    title: "Gilded Cocoa Soufflé",
    category: "Dolce",
    image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=1200&q=80",
    spanClass: "md:col-span-2 md:row-span-1",
  },
];

export const Gallery: React.FC = () => {
  const [activeIdx, setActiveIdx] = React.useState<number | null>(null);

  React.useEffect(() => {
    if (activeIdx === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveIdx(null);
      } else if (e.key === "ArrowRight") {
        setActiveIdx((prev) => (prev !== null ? (prev + 1) % GALLERY_ITEMS.length : null));
      } else if (e.key === "ArrowLeft") {
        setActiveIdx((prev) => (prev !== null ? (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length : null));
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeIdx]);

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activeIdx !== null) {
      setActiveIdx((activeIdx + 1) % GALLERY_ITEMS.length);
    }
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activeIdx !== null) {
      setActiveIdx((activeIdx - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length);
    }
  };

  return (
    <SectionLayout
      id="gallery"
      badge="The Visual Log"
      title="A Visual Feast"
      subtitle="Capturing the embers, the art, and the candlelit memories of Ember & Oak."
      centered={true}
    >
      {/* Responsive custom structural grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[220px]">
        {GALLERY_ITEMS.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: index * 0.05 }}
            onClick={() => setActiveIdx(index)}
            className={`relative overflow-hidden group cursor-pointer border border-brand-charcoal/40 ${
              item.spanClass || ""
            }`}
          >
            {/* Parallax-style image zoom transition */}
            <img
              src={item.image}
              alt={item.title}
              referrerPolicy="no-referrer"
              loading="lazy"
              width={item.spanClass?.includes("md:col-span-2") ? 800 : 400}
              height={item.spanClass?.includes("md:row-span-2") ? 440 : 220}
              className="w-full h-full object-cover transform scale-100 group-hover:scale-105 transition-transform duration-700 ease-out"
            />

            {/* Dark premium velvet mask */}
            <div className="absolute inset-0 bg-brand-black/40 group-hover:bg-brand-black/70 transition-all duration-500" />

            {/* Hover details display */}
            <div className="absolute inset-0 p-6 flex flex-col justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-500">
              <div className="flex justify-end">
                <div className="w-10 h-10 rounded-full bg-brand-gold/10 border border-brand-gold/20 flex items-center justify-center text-brand-gold hover:bg-brand-gold hover:text-brand-black transition-all duration-300">
                  <Maximize2 className="w-4 h-4" />
                </div>
              </div>

              <div>
                <span className="font-button text-[9px] uppercase tracking-widest text-brand-gold block mb-1">
                  {item.category}
                </span>
                <h4 className="font-serif text-xl text-brand-cream font-light tracking-wide">
                  {item.title}
                </h4>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Lightbox Overlay Portal */}
      <AnimatePresence>
        {activeIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveIdx(null)}
            className="fixed inset-0 z-50 bg-brand-black/95 backdrop-blur-md flex items-center justify-center p-4"
          >
            {/* Background elements */}
            <button
              onClick={() => setActiveIdx(null)}
              className="absolute top-6 right-6 text-brand-cream hover:text-brand-gold transition-colors duration-300 p-2 cursor-pointer z-50 focus:outline-none"
              aria-label="Close Lightbox"
            >
              <X className="w-8 h-8" />
            </button>

            {/* Previous Arrow */}
            <button
              onClick={handlePrev}
              className="absolute left-6 text-brand-cream hover:text-brand-gold transition-colors duration-300 p-2 cursor-pointer z-50 focus:outline-none hidden sm:block"
              aria-label="Previous Image"
            >
              <ChevronLeft className="w-10 h-10" />
            </button>

            {/* Next Arrow */}
            <button
              onClick={handleNext}
              className="absolute right-6 text-brand-cream hover:text-brand-gold transition-colors duration-300 p-2 cursor-pointer z-50 focus:outline-none hidden sm:block"
              aria-label="Next Image"
            >
              <ChevronRight className="w-10 h-10" />
            </button>

            {/* Lightbox Content frame */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-5xl w-full flex flex-col gap-4"
            >
              <div className="aspect-[16/9] w-full overflow-hidden border border-brand-gold/25 bg-brand-charcoal">
                <img
                  src={GALLERY_ITEMS[activeIdx].image}
                  alt={GALLERY_ITEMS[activeIdx].title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-1">
                <div>
                  <span className="font-button text-[9px] uppercase tracking-wider text-brand-gold block">
                    {GALLERY_ITEMS[activeIdx].category}
                  </span>
                  <h3 className="font-serif text-2xl text-brand-cream font-light mt-0.5">
                    {GALLERY_ITEMS[activeIdx].title}
                  </h3>
                </div>

                <div className="font-mono text-xs text-brand-text/40">
                  {activeIdx + 1} / {GALLERY_ITEMS.length}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </SectionLayout>
  );
};

export default Gallery;
