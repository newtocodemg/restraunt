/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import * as React from "react";
import { motion } from "motion/react";
import { Award, Globe, Medal, Star } from "lucide-react";
import SectionLayout from "../layout/SectionLayout";
import GlassCard from "../ui/GlassCard";

export const ChefSection: React.FC = () => {
  const achievements = [
    {
      icon: Award,
      title: "Michelin Experience",
      description: "Trained under 3-Star Michelin mentors in Florence and Paris.",
    },
    {
      icon: Globe,
      title: "International Cuisine",
      description: "Infusing traditional Italian roots with global epicurean profiles.",
    },
    {
      icon: Medal,
      title: "Award Winning",
      description: "Consistently recognized among top culinary masterminds.",
    },
  ];

  return (
    <SectionLayout
      id="chef"
      badge="The Visionary"
      title="The Culinary Alchemist"
      subtitle="The relentless pursuit of culinary perfection, fueled by woodfired embers."
      centered={true}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Left Side: Chef Portrait */}
        <div className="lg:col-span-5 relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="relative aspect-[3/4] w-full overflow-hidden border border-brand-gold/10"
          >
            {/* Ambient Background Glow behind Portrait */}
            <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-transparent to-transparent z-10" />
            <img
              src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=800&q=80"
              alt="Chef Antonio Rossi"
              referrerPolicy="no-referrer"
              loading="lazy"
              width={600}
              height={800}
              className="w-full h-full object-cover transform scale-100 hover:scale-105 transition-transform duration-700"
            />
            {/* Absolute credentials frame overlay */}
            <div className="absolute bottom-6 left-6 right-6 z-20 glass-panel p-4 border border-brand-gold/15">
              <span className="font-mono text-[9px] text-brand-gold tracking-widest uppercase">Executive Chef</span>
              <h4 className="font-serif text-lg text-brand-cream font-medium mt-0.5">Antonio Rossi</h4>
            </div>
          </motion.div>
        </div>

        {/* Right Side: Narrative, Signature, and Achievements */}
        <div className="lg:col-span-7 flex flex-col justify-center text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <h3 className="font-serif text-4xl sm:text-5xl font-light text-brand-cream tracking-wide mb-6">
              Meet Our <span className="italic text-gold-gradient">Head Chef</span>
            </h3>

            <p className="text-brand-text font-sans text-base leading-relaxed font-light mb-6">
              With over 20 years of culinary excellence across Europe's most prestigious kitchens, Chef Antonio Rossi leads the vision at Ember & Oak. His style is a visceral communion with flame, wood, and seasonal bounty.
            </p>

            <p className="text-brand-text font-sans text-sm leading-relaxed font-light mb-10 text-brand-text/80">
              “Fire is an ancient language. We don't just cook with embers; we converse with them. Every piece of aged white oak, every kiss of smoke on dry-aged wagyu is a calculated culinary verse.”
            </p>

            {/* Achievements Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10 border-t border-brand-charcoal pt-8">
              {achievements.map((item, index) => {
                const Icon = item.icon;
                return (
                  <div key={index} className="flex flex-col items-start">
                    <div className="w-10 h-10 rounded-full bg-brand-charcoal border border-brand-gold/10 flex items-center justify-center mb-3">
                      <Icon className="w-5 h-5 text-brand-gold" />
                    </div>
                    <h4 className="font-serif text-base text-brand-cream font-medium mb-1.5">
                      {item.title}
                    </h4>
                    <p className="text-brand-text/70 font-sans text-xs font-light leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Signature Block */}
            <div className="flex items-center gap-6 border-t border-brand-charcoal pt-8">
              <div>
                <span className="font-serif text-3xl font-light italic text-brand-gold select-none tracking-widest font-serif block">
                  Antonio Rossi
                </span>
                <span className="font-sans text-[10px] uppercase tracking-wider text-brand-text/50 mt-1 block">
                  Founder & Culinary Director
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </SectionLayout>
  );
};

export default ChefSection;
