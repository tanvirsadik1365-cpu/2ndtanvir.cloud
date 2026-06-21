"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

import { fadeUp } from "@/lib/animations";
import { useReducedMotionPreference } from "@/lib/useReducedMotionPreference";
import { cn } from "@/lib/utils";

type AnimatedSectionProps = {
  id?: string;
  className?: string;
  children: ReactNode;
  ariaLabelledby?: string;
  delay?: number;
};

export default function AnimatedSection({
  id,
  className,
  children,
  ariaLabelledby,
  delay = 0,
}: AnimatedSectionProps) {
  const reducedMotion = useReducedMotionPreference();

  return (
    <motion.section
      id={id}
      aria-labelledby={ariaLabelledby}
      className={cn("section-shell", className)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-96px" }}
      variants={{
        ...fadeUp,
        visible: {
          ...fadeUp.visible,
          transition: {
            duration: reducedMotion ? 0 : 0.65,
            delay: reducedMotion ? 0 : delay,
            ease: [0.22, 1, 0.36, 1],
          },
        },
      }}
    >
      {children}
    </motion.section>
  );
}
