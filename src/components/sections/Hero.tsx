/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import * as React from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { Star, Calendar, ArrowRight } from "lucide-react";
import Button from "../ui/Button";

export const Hero: React.FC = () => {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();

  // Parallax effect for the background image
  const backgroundY = useTransform(scrollY, [0, 500], [0, 150]);
  const textOpacity = useTransform(scrollY, [0, 300], [1, 0]);

  const handleReserveClick = () => {
    const el = document.getElementById("reservations");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const handleMenuClick = () => {
    const el = document.getElementById("menu");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      ref={containerRef}
      id="home"
      className="relative w-full min-h-screen overflow-hidden bg-brand-black flex items-center justify-center pt-20"
    >
      {/* Parallax Background Container */}
      <motion.div
        style={{ y: backgroundY }}
        className="absolute inset-0 w-full h-full pointer-events-none -z-10 scale-105"
      >
        <img
          src="https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1920&q=80"
          alt="Ember & Oak Candle-lit Luxury Fine Dining Room"
          referrerPolicy="no-referrer"
          fetchPriority="high"
          width={1920}
          height={1080}
          className="w-full h-full object-cover"
        />
        {/* Luxury Dark Multi-layer Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-brand-black/90 via-brand-black/75 to-brand-black" />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-black via-brand-black/40 to-brand-black/80" />
      </motion.div>

      {/* Decorative Golden Ambient Accent Glares */}
      <div className="absolute top-1/4 right-1/4 w-[400px] h-[400px] bg-brand-gold/[0.03] rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/4 w-[300px] h-[300px] bg-brand-gold/[0.02] rounded-full blur-[80px] pointer-events-none" />

      {/* Hero Content Grid */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 py-12 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center relative z-10">
        
        {/* Left Side: Typography & Call to Actions */}
        <motion.div
          style={{ opacity: textOpacity }}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7 flex flex-col items-start text-left"
        >
          {/* Accent Label */}
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand-gold/10 border border-brand-gold/20 text-brand-gold text-[10px] font-button uppercase tracking-[0.25em] mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-gold animate-pulse" />
            Michelin Recommended Experience
          </div>

          {/* Large Title */}
          <h1 className="font-serif text-5xl sm:text-6xl xl:text-7xl font-light text-brand-cream tracking-tight leading-[1.08] mb-6">
            Experience Fine Dining <br />
            <span className="italic text-gold-gradient font-normal">Like Never Before</span>
          </h1>

          {/* Subtext description */}
          <p className="font-sans text-brand-text text-base sm:text-lg font-light leading-relaxed max-w-xl mb-8">
            Authentic Italian cuisine crafted from fresh ingredients, handcrafted cocktails, and unforgettable dining experiences.
          </p>

          {/* Double action CTA buttons with standard touch targets */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto">
            <Button variant="gold" onClick={handleReserveClick}>
              <Calendar className="w-4 h-4 text-brand-black" />
              Reserve Table
            </Button>
            <Button variant="outline" onClick={handleMenuClick}>
              View Menu
              <ArrowRight className="w-4 h-4 text-brand-gold" />
            </Button>
          </div>
        </motion.div>

        {/* Right Side: Featured Dish and Micro-reviews */}
        <div className="lg:col-span-5 flex items-center justify-center relative min-h-[400px] lg:min-h-[500px]">
          
          {/* Floating Circle Frame for Gourmet Dish */}
          <motion.div
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-[280px] h-[280px] sm:w-[360px] sm:h-[360px] lg:w-[400px] lg:h-[400px]"
          >
            {/* Outer golden orbiting glow rings */}
            <div className="absolute -inset-4 rounded-full border border-brand-gold/10 animate-[spin_40s_linear_infinite]" />
            <div className="absolute -inset-8 rounded-full border border-dashed border-brand-gold/5 animate-[spin_80s_linear_infinite]" />

            {/* Main dish floating image container */}
            <motion.div
              animate={{ y: [0, -15, 0] }}
              transition={{
                duration: 6,
                ease: "easeInOut",
                repeat: Infinity,
              }}
              className="w-full h-full rounded-full overflow-hidden border-2 border-brand-gold/20 shadow-[0_20px_50px_rgba(0,0,0,0.8)] relative group"
            >
              <img
                src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80"
                alt="Ember & Oak Signature Gourmet Plated Dish"
                referrerPolicy="no-referrer"
                width={400}
                height={400}
                className="w-full h-full object-cover transform scale-105 group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-brand-black/10 group-hover:bg-transparent transition-colors duration-500" />
            </motion.div>

            {/* Floating Review Badge */}
            <motion.div
              initial={{ opacity: 0, x: 30, y: 30 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="absolute -bottom-4 -left-4 sm:bottom-4 sm:-left-8 glass-panel p-4 sm:p-5 flex flex-col gap-1.5 shadow-2xl border border-brand-gold/20"
            >
              {/* Premium review details */}
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-brand-gold text-brand-gold" />
                ))}
              </div>
              <span className="font-serif text-lg text-brand-cream font-medium">4.9 Rating</span>
              <span className="font-sans text-[10px] uppercase tracking-wider text-brand-text/80">
                2,000+ Happy Guests
              </span>
            </motion.div>

            {/* Secondary subtle credential tag */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.8, duration: 0.8 }}
              className="absolute -top-4 -right-2 sm:top-4 sm:-right-6 bg-brand-charcoal border border-brand-gold/20 py-2 px-3 flex flex-col"
            >
              <span className="font-mono text-[9px] text-brand-gold tracking-widest uppercase">Signature</span>
              <span className="font-serif text-xs text-brand-cream font-light mt-0.5">Woodfired Caprese</span>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-none z-10">
        <motion.span
          animate={{ opacity: [0.3, 0.8, 0.3] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="font-button text-[9px] uppercase tracking-[0.3em] text-brand-text/60"
        >
          Scroll to explore
        </motion.span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-[1px] h-8 bg-gradient-to-b from-brand-gold to-transparent"
        />
      </div>
    </section>
  );
};

export default Hero;
