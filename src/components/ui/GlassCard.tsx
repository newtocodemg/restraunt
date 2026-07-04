/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import * as React from "react";
import { motion, type HTMLMotionProps } from "motion/react";
import { cn } from "../../lib/utils";

interface GlassCardProps extends HTMLMotionProps<"div"> {
  children: React.ReactNode;
  glowColor?: string;
  hasHoverEffect?: boolean;
}

export const GlassCard: React.FC<GlassCardProps> = ({
  className,
  children,
  glowColor = "rgba(212, 175, 55, 0.05)",
  hasHoverEffect = true,
  ...props
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      whileHover={hasHoverEffect ? { y: -4, transition: { duration: 0.3 } } : undefined}
      className={cn(
        "glass-panel relative p-6 sm:p-8 rounded-none overflow-hidden group",
        hasHoverEffect && "glass-panel-hover",
        className
      )}
      {...props}
    >
      {/* Background glow overlay */}
      <div
        className="absolute inset-0 -z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
        style={{
          background: `radial-gradient(circle 250px at var(--mouse-x, 50%) var(--mouse-y, 50%), ${glowColor}, transparent 80%)`,
        }}
      />

      {/* Decorative premium thin golden borders */}
      <div className="absolute top-0 left-0 w-8 h-[1px] bg-brand-gold/30 group-hover:w-16 transition-all duration-500" />
      <div className="absolute top-0 left-0 w-[1px] h-8 bg-brand-gold/30 group-hover:h-16 transition-all duration-500" />
      <div className="absolute bottom-0 right-0 w-8 h-[1px] bg-brand-gold/30 group-hover:w-16 transition-all duration-500" />
      <div className="absolute bottom-0 right-0 w-[1px] h-8 bg-brand-gold/30 group-hover:h-16 transition-all duration-500" />

      {children}
    </motion.div>
  );
};

export default GlassCard;
