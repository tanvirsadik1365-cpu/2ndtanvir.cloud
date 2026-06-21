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
    <ol className="relative grid gap-4 md:grid-cols-2 lg:grid-cols-3">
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
          className="glass-panel relative rounded-lg p-5"
        >
          <span className="mb-6 flex h-10 w-10 items-center justify-center rounded-md border border-primary-blue/25 bg-primary-blue/10 font-mono text-sm text-primary-blue">
            {String(index + 1).padStart(2, "0")}
          </span>
          <h3 className="font-heading text-xl font-semibold text-white">{step.title}</h3>
          <p className="mt-3 text-sm leading-6 text-muted-text">{step.description}</p>
        </motion.li>
      ))}
    </ol>
  );
}
