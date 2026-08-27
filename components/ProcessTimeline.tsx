"use client";

import { motion } from "framer-motion";

import type { ProcessStep } from "@/data/process";
import { useReducedMotionPreference } from "@/lib/useReducedMotionPreference";

type ProcessTimelineProps = {
  steps: ProcessStep[];
};

export default function ProcessTimeline({ steps }: ProcessTimelineProps) {
  const reducedMotion = useReducedMotionPreference();

  return (
    <ol className="relative grid gap-4 before:absolute before:bottom-4 before:left-5 before:top-4 before:w-px before:bg-gradient-to-b before:from-primary-blue/40 before:via-accent-violet/25 before:to-success-green/30 md:grid-cols-2 md:before:hidden lg:grid-cols-3">
      {steps.map((step, index) => (
        <motion.li
          key={step.title}
          initial={false}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{
            duration: reducedMotion ? 0 : 0.5,
            delay: reducedMotion ? 0 : index * 0.08,
          }}
          className="glass-panel relative rounded-2xl p-5 pl-16 md:p-6"
        >
          <span className="absolute left-0 top-5 flex h-10 w-10 items-center justify-center rounded-r-lg border border-primary-blue/25 bg-[#071018] font-mono text-sm text-primary-blue shadow-[0_0_28px_rgba(56,189,248,0.12)] md:static md:mb-6 md:rounded-xl md:bg-primary-blue/10">
            {String(index + 1).padStart(2, "0")}
          </span>
          <h3 className="font-heading text-xl font-semibold text-white">{step.title}</h3>
          <p className="mt-3 text-sm leading-6 text-muted-text">{step.description}</p>
        </motion.li>
      ))}
    </ol>
  );
}
