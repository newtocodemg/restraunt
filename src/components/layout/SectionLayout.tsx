/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import * as React from "react";
import { motion } from "motion/react";
import { cn } from "../../lib/utils";
import AnimatedText from "../ui/AnimatedText";

interface SectionLayoutProps extends React.HTMLAttributes<HTMLDivElement> {
  id: string;
  title?: string;
  subtitle?: string;
  badge?: string;
  centered?: boolean;
  children: React.ReactNode;
}

export const SectionLayout: React.FC<SectionLayoutProps> = ({
  id,
  title,
  subtitle,
  badge,
  centered = true,
  className,
  children,
  ...props
}) => {
  return (
    <section
      id={id}
      className={cn(
        "relative py-24 sm:py-32 overflow-hidden bg-brand-black",
        className
      )}
      {...props}
    >
      {/* Subtle Ambient Background Lighting for Luxury Feel */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-brand-gold/[0.02] rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        {(badge || title || subtitle) && (
          <div
            className={cn(
              "mb-16 sm:mb-20 flex flex-col max-w-2xl",
              centered ? "mx-auto text-center items-center" : "text-left items-start"
            )}
          >
            {badge && (
              <motion.span
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="text-xs font-button uppercase tracking-[0.25em] text-brand-gold mb-4"
              >
                {badge}
              </motion.span>
            )}

            {title && (
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-serif text-brand-cream font-light mb-6 leading-tight">
                <AnimatedText text={title} variant="words" />
              </h2>
            )}

            {title && (
              <motion.div
                initial={{ width: 0, opacity: 0 }}
                whileInView={{ width: 60, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3, duration: 0.8 }}
                className="h-[1px] bg-brand-gold/40 mb-6"
              />
            )}

            {subtitle && (
              <motion.p
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2, duration: 0.6 }}
                className="text-brand-text font-sans text-base sm:text-lg leading-relaxed font-light"
              >
                {subtitle}
              </motion.p>
            )}
          </div>
        )}

        {children}
      </div>
    </section>
  );
};

export default SectionLayout;
