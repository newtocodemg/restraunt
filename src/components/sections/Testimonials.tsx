/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import * as React from "react";
import { motion, AnimatePresence } from "motion/react";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import SectionLayout from "../layout/SectionLayout";
import GlassCard from "../ui/GlassCard";

interface Testimonial {
  id: string;
  name: string;
  role: string;
  image: string;
  rating: number;
  text: string;
}

const TESTIMONIALS: Testimonial[] = [
  {
    id: "review-1",
    name: "Clara Kensington",
    role: "Michelin Guide Reviewer",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&h=150&q=80",
    rating: 5,
    text: "Ember & Oak is a masterclass in fire-kissed gastronomy. The Wagyu Tomahawk has an exquisite wood-smoke crust that is absolutely transcendent. A jewel in the culinary crown.",
  },
  {
    id: "review-2",
    name: "Marcus Sterling",
    role: "Epicurean Enthusiast",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80",
    rating: 5,
    text: "The White Truffle Tagliolini was prepared with such immaculate care. Combined with the candlelit dark limestone room, the experience is profoundly romantic and unforgettable.",
  },
  {
    id: "review-3",
    name: "Dr. Evelyn Vance",
    role: "Collector & Food Curator",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80",
    rating: 5,
    text: "Decanting the Chateau Margaux beside the open-hearth brick oven was extraordinary. The staff commands an intuitive, flawless service flow that makes you feel completely treasured.",
  },
  {
    id: "review-4",
    name: "Jonathan Deering",
    role: "Vintner & Critic",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&h=150&q=80",
    rating: 5,
    text: "Outstanding balance. The woodfired caprese was a sensory shock—redefining a classic dish with rich, organic smoke flavors. The best meal I've had all year.",
  },
];

export const Testimonials: React.FC = () => {
  const [currentIdx, setCurrentIdx] = React.useState(0);
  const [direction, setDirection] = React.useState(0); // -1 for left, 1 for right
  const [isHovered, setIsHovered] = React.useState(false);

  // Auto-slide logic
  React.useEffect(() => {
    if (isHovered) return;
    const interval = setInterval(() => {
      setDirection(1);
      setCurrentIdx((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [isHovered]);

  const handleNext = () => {
    setDirection(1);
    setCurrentIdx((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const handlePrev = () => {
    setDirection(-1);
    setCurrentIdx((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 100 : -100,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (dir: number) => ({
      x: dir < 0 ? 100 : -100,
      opacity: 0,
    }),
  };

  const activeTestimonial = TESTIMONIALS[currentIdx];

  return (
    <SectionLayout
      id="testimonials"
      badge="The Guest Ledger"
      title="Loved by Thousands of Guests"
      subtitle="A collection of narratives and critiques reflecting our relentless pursuit of fine dining."
      centered={true}
    >
      <div
        className="max-w-4xl mx-auto relative px-4 sm:px-12"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Navigation Arrow buttons with standard touch targets */}
        <div className="absolute top-1/2 -translate-y-1/2 left-0 z-20">
          <button
            onClick={handlePrev}
            className="w-11 h-11 rounded-full border border-brand-gold/10 bg-brand-charcoal hover:bg-brand-gold hover:text-brand-black text-brand-gold flex items-center justify-center transition-all duration-300 cursor-pointer focus:outline-none focus:ring-1 focus:ring-brand-gold"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
        </div>

        <div className="absolute top-1/2 -translate-y-1/2 right-0 z-20">
          <button
            onClick={handleNext}
            className="w-11 h-11 rounded-full border border-brand-gold/10 bg-brand-charcoal hover:bg-brand-gold hover:text-brand-black text-brand-gold flex items-center justify-center transition-all duration-300 cursor-pointer focus:outline-none focus:ring-1 focus:ring-brand-gold"
            aria-label="Next testimonial"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Carousel Content Container */}
        <div className="overflow-hidden py-4 relative min-h-[360px] sm:min-h-[300px] flex items-center justify-center">
          <AnimatePresence initial={false} custom={direction} mode="wait">
            <motion.div
              key={activeTestimonial.id}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="w-full"
            >
              <GlassCard
                hasHoverEffect={false}
                className="border border-brand-gold/15 p-8 sm:p-12 relative flex flex-col md:flex-row gap-8 items-center md:items-start"
              >
                {/* Decorative floating quote badge */}
                <div className="absolute top-6 right-8 text-brand-gold/10 pointer-events-none">
                  <Quote className="w-16 h-16 transform rotate-180" />
                </div>

                {/* Left side: Avatar */}
                <div className="shrink-0 flex flex-col items-center">
                  <div className="w-20 h-20 rounded-full overflow-hidden border border-brand-gold/25 shadow-lg relative">
                    <img
                      src={activeTestimonial.image}
                      alt={activeTestimonial.name}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      width={80}
                      height={80}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex items-center gap-1 mt-4">
                    {[...Array(activeTestimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-3 h-3 fill-brand-gold text-brand-gold" />
                    ))}
                  </div>
                </div>

                {/* Right side: Narratives and details */}
                <div className="flex-grow flex flex-col justify-center text-center md:text-left">
                  <p className="font-serif text-lg sm:text-xl text-brand-cream font-light italic leading-relaxed mb-6">
                    “{activeTestimonial.text}”
                  </p>
                  <div>
                    <h4 className="font-serif text-lg text-brand-cream font-medium tracking-wide">
                      {activeTestimonial.name}
                    </h4>
                    <span className="font-sans text-xs text-brand-gold uppercase tracking-wider block mt-1">
                      {activeTestimonial.role}
                    </span>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bullet Pagination Indicators */}
        <div className="flex justify-center gap-2.5 mt-8">
          {TESTIMONIALS.map((_, index) => {
            const isActive = index === currentIdx;
            return (
              <button
                key={index}
                onClick={() => {
                  setDirection(index > currentIdx ? 1 : -1);
                  setCurrentIdx(index);
                }}
                className={`h-2 transition-all duration-300 rounded-none cursor-pointer focus:outline-none ${
                  isActive ? "w-8 bg-brand-gold" : "w-2 bg-brand-charcoal hover:bg-brand-gold/40"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            );
          })}
        </div>
      </div>
    </SectionLayout>
  );
};

export default Testimonials;
