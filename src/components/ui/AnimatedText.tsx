/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import * as React from "react";
import { motion, type Variants } from "motion/react";
import { cn } from "../../lib/utils";

interface AnimatedTextProps {
  text: string;
  el?: React.ElementType;
  className?: string;
  variant?: "words" | "lines" | "chars";
  delay?: number;
  duration?: number;
}

export const AnimatedText: React.FC<AnimatedTextProps> = ({
  text,
  el: Wrapper = "p",
  className,
  variant = "words",
  delay = 0,
  duration = 0.8,
}) => {
  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: variant === "chars" ? 0.03 : 0.08,
        delayChildren: delay,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: {
      opacity: 0,
      y: 20,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: duration,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  if (variant === "lines") {
    return (
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={{
          hidden: { opacity: 0, y: 30 },
          visible: {
            opacity: 1,
            y: 0,
            transition: {
              delay,
              duration,
              ease: [0.16, 1, 0.3, 1],
            },
          },
        }}
        className={className}
      >
        <Wrapper>{text}</Wrapper>
      </motion.div>
    );
  }

  const items = variant === "chars" ? text.split("") : text.split(" ");

  return (
    <motion.span
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      variants={containerVariants}
      className={cn("inline-block", className)}
    >
      {items.map((item, index) => (
        <span key={index} className="inline-block overflow-hidden py-1">
          <motion.span
            variants={itemVariants}
            className="inline-block"
            style={{ marginRight: variant === "chars" ? "0" : "0.25em" }}
          >
            {item === " " ? "\u00A0" : item}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
};

export default AnimatedText;
