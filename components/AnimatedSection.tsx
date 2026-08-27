"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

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
      initial={reducedMotion ? false : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-96px" }}
      transition={{
        duration: reducedMotion ? 0 : 0.45,
        delay: reducedMotion ? 0 : delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.section>
  );
}
