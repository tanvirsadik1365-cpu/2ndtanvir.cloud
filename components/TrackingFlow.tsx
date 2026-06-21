"use client";

import { motion } from "framer-motion";
import {
  BarChart3,
  LineChart,
  MousePointerClick,
  Target,
  Tags,
  type LucideIcon,
} from "lucide-react";

import { staggerContainer } from "@/lib/animations";
import { useReducedMotionPreference } from "@/lib/useReducedMotionPreference";

type Node = {
  label: string;
  detail: string;
  icon: LucideIcon;
};

const flowNodes: Node[] = [
  { label: "Website", detail: "Clicks, forms, calls", icon: MousePointerClick },
  { label: "GTM", detail: "Clean event routing", icon: Tags },
  { label: "GA4", detail: "Events + funnels", icon: BarChart3 },
  { label: "Meta Pixel", detail: "Ad signal", icon: Target },
  { label: "Google Ads", detail: "Conversions", icon: LineChart },
  { label: "Clarity", detail: "Session insight", icon: MousePointerClick },
];

function PipelineNode({ node, featured = false }: { node: Node; featured?: boolean }) {
  const Icon = node.icon;

  return (
    <div
      className={`rounded-lg border p-4 ${
        featured
          ? "border-primary-blue/30 bg-primary-blue/10"
          : "border-white/10 bg-white/[0.04]"
      }`}
    >
      <div className="mb-4 flex items-center justify-between">
        <span className="code-label">{node.label}</span>
        <span className="flex h-9 w-9 items-center justify-center rounded-md border border-white/10 bg-white/5 text-primary-blue">
          <Icon aria-hidden="true" size={17} />
        </span>
      </div>
      <p className="text-sm text-muted-text">{node.detail}</p>
    </div>
  );
}

export default function TrackingFlow() {
  const reducedMotion = useReducedMotionPreference();

  return (
    <motion.div
      className="glass-panel relative overflow-hidden rounded-lg p-4 md:p-6"
      variants={
        reducedMotion
          ? { hidden: {}, visible: { transition: { delayChildren: 0, staggerChildren: 0 } } }
          : staggerContainer
      }
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
    >
      <div className="scan-line pointer-events-none absolute inset-x-0 top-0 h-px overflow-hidden bg-primary-blue/10" />
      <div className="relative">
        <div className="line-flow absolute left-6 right-6 top-1/2 hidden h-px bg-[linear-gradient(90deg,transparent,#38BDF8,#8B5CF6,#22C55E,transparent)] md:block" />
        <div className="relative grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
          {flowNodes.map((node, index) => (
            <motion.div
              key={node.label}
              initial={false}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: reducedMotion ? 0 : 0.35,
                delay: reducedMotion ? 0 : index * 0.04,
              }}
            >
              <PipelineNode node={node} featured={index < 2} />
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
