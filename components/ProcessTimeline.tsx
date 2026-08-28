"use client";

import { motion } from "framer-motion";
import type { ProcessStep } from "@/data/process";
import { useReducedMotionPreference } from "@/lib/useReducedMotionPreference";

export default function ProcessTimeline({ steps }: { steps: ProcessStep[] }) {
  const reducedMotion = useReducedMotionPreference();
  return (
    <ol className="process-path">
      {steps.map((step, index) => (
        <motion.li key={step.title} initial={false} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: reducedMotion ? 0 : 0.45, delay: reducedMotion ? 0 : index * 0.07 }}>
          <span className="process-index">{String(index + 1).padStart(2, "0")}</span><h3>{step.title}</h3><p>{step.description}</p>
        </motion.li>
      ))}
    </ol>
  );
}
