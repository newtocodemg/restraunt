/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import * as React from "react";
import { Leaf, Award, Compass } from "lucide-react";
import SectionLayout from "../layout/SectionLayout";
import GlassCard from "../ui/GlassCard";

export const WhyChooseUs: React.FC = () => {
  const highlights = [
    {
      id: "ingredients",
      icon: Leaf,
      title: "Fresh Ingredients",
      description: "Our cuisine is anchored in seasonal, organic ingredients selected daily from local boutique farms and custom purveyors, ensuring crisp and clean gourmet flavors.",
      glowColor: "rgba(34, 197, 94, 0.08)", // Greenish glow matching fresh ingredients theme
    },
    {
      id: "chefs",
      icon: Award,
      title: "Award Winning Chefs",
      description: "Led by Michelin-recognized culinary masterminds who blend traditional woodfired techniques with contemporary avant-garde presentations.",
      glowColor: "rgba(212, 175, 55, 0.08)", // Golden glow matching awards
    },
    {
      id: "ambience",
      icon: Compass,
      title: "Luxury Ambience",
      description: "An intimate, eye-safe environment styled with dark natural slate, warm candlelight, organic brass trims, and the gentle whisper of crackling oakwood.",
      glowColor: "rgba(248, 245, 239, 0.06)", // Soft white glow matching ambience
    },
  ];

  return (
    <SectionLayout
      id="about"
      badge="The Distinction"
      title="Why Guests Love Ember & Oak"
      subtitle="Exceptional food, impeccable service, unforgettable memories."
      centered={true}
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {highlights.map((item, index) => {
          const Icon = item.icon;
          return (
            <GlassCard
              key={item.id}
              glowColor={item.glowColor}
              className="flex flex-col items-center text-center p-8 sm:p-10"
              style={{
                // Shifting mouse coordinates for radial background glare
                "--mouse-x": "50%",
                "--mouse-y": "50%",
              } as React.CSSProperties}
            >
              {/* Luxury Icon Wrap with shifting border glow */}
              <div className="w-16 h-16 rounded-full bg-brand-charcoal border border-brand-gold/20 flex items-center justify-center mb-6 group-hover:border-brand-gold/60 group-hover:scale-110 transition-all duration-500 relative">
                <div className="absolute inset-0 rounded-full bg-brand-gold/5 blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <Icon className="w-8 h-8 text-brand-gold relative z-10" />
              </div>

              {/* Card Header Title */}
              <h3 className="font-serif text-2xl text-brand-cream font-light mb-4 tracking-wide">
                {item.title}
              </h3>

              {/* Card Description */}
              <p className="text-brand-text/85 font-sans text-sm font-light leading-relaxed">
                {item.description}
              </p>
            </GlassCard>
          );
        })}
      </div>
    </SectionLayout>
  );
};

export default WhyChooseUs;
