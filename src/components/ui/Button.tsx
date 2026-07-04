/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import * as React from "react";
import { motion, type HTMLMotionProps } from "motion/react";
import { cn } from "../../lib/utils";

export interface ButtonProps extends Omit<HTMLMotionProps<"button">, "children"> {
  variant?: "gold" | "outline" | "glass" | "ghost";
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "gold", size = "md", children, ...props }, ref) => {
    const baseStyles =
      "relative inline-flex items-center justify-center font-button font-medium uppercase tracking-wider transition-all duration-300 focus:outline-none focus:ring-1 focus:ring-brand-gold disabled:opacity-50 disabled:pointer-events-none rounded-none cursor-pointer";

    const variants = {
      gold: "bg-brand-gold text-brand-black hover:bg-brand-cream border border-brand-gold hover:border-brand-cream shadow-[0_4px_20px_rgba(212,175,55,0.15)] hover:shadow-[0_4px_25px_rgba(248,245,239,0.2)]",
      outline:
        "bg-transparent text-brand-gold border border-brand-gold/40 hover:border-brand-gold hover:bg-brand-gold/5",
      glass:
        "glass-panel text-brand-cream hover:text-brand-gold border border-brand-cream/10 hover:border-brand-gold/40",
      ghost: "bg-transparent text-brand-text hover:text-brand-gold",
    };

    const sizes = {
      sm: "px-5 py-2.5 text-xs min-h-[40px] sm:min-h-[44px]",
      md: "px-7 py-3 text-sm min-h-[44px] sm:min-h-[48px]",
      lg: "px-9 py-4 text-base min-h-[48px] sm:min-h-[54px]",
    };

    return (
      <motion.button
        ref={ref as any}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        {...props}
      >
        {/* Subtle interior glow line for gold button */}
        {variant === "gold" && (
          <span className="absolute inset-x-0 top-0 h-[1px] bg-white/30" />
        )}
        <span className="relative z-10 flex items-center gap-2">{children}</span>
      </motion.button>
    );
  }
);

Button.displayName = "Button";
export default Button;
