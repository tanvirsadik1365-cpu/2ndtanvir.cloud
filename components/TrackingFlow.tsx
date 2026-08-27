"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  Eye,
  LineChart,
  MousePointerClick,
  Tags,
  Target,
  type LucideIcon,
} from "lucide-react";

import { useReducedMotionPreference } from "@/lib/useReducedMotionPreference";

type FlowNode = {
  label: string;
  detail: string;
  icon: LucideIcon;
};

const sourceNode: FlowNode = {
  label: "Website",
  detail: "Clicks, forms, calls and WhatsApp actions",
  icon: MousePointerClick,
};

const routingNode: FlowNode = {
  label: "GTM",
  detail: "Clean event routing before data reaches each platform",
  icon: Tags,
};

const outputNodes: FlowNode[] = [
  { label: "GA4", detail: "Events and funnels", icon: BarChart3 },
  { label: "Meta Pixel", detail: "Ad signals", icon: Target },
  { label: "Google Ads", detail: "Conversions", icon: LineChart },
  { label: "Clarity", detail: "Session insight", icon: Eye },
];

function PipelineNode({ node, featured = false }: { node: FlowNode; featured?: boolean }) {
  const Icon = node.icon;

  return (
    <div
      className={`h-full min-w-0 rounded-xl border p-5 ${
        featured
          ? "border-primary-blue/35 bg-[linear-gradient(145deg,rgba(56,189,248,0.14),rgba(56,189,248,0.055))] shadow-[0_0_40px_rgba(56,189,248,0.1)]"
          : "border-white/10 bg-white/[0.035]"
      }`}
    >
      <div className="mb-5 flex items-center justify-between gap-3">
        <span className="code-label whitespace-nowrap">{node.label}</span>
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-primary-blue">
          <Icon aria-hidden="true" size={17} />
        </span>
      </div>
      <p className="text-sm leading-6 text-[#A9B8C8]">{node.detail}</p>
    </div>
  );
}

function Connector() {
  return (
    <div className="flex min-h-8 items-center justify-center text-primary-blue" aria-hidden="true">
      <span className="line-flow hidden h-px w-8 bg-[linear-gradient(90deg,transparent,#38BDF8,#8B5CF6,transparent)] xl:block" />
      <ArrowRight size={19} className="rotate-90 xl:hidden" />
      <ArrowRight size={19} className="hidden shrink-0 xl:block" />
    </div>
  );
}

export default function TrackingFlow() {
  const reducedMotion = useReducedMotionPreference();

  return (
    <motion.div
      className="glass-panel relative overflow-hidden rounded-2xl p-4 sm:p-5 md:p-6"
      initial={false}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: reducedMotion ? 0 : 0.45 }}
    >
      <div className="scan-line pointer-events-none absolute inset-x-0 top-0 h-px overflow-hidden bg-primary-blue/10" />
      <div className="mb-5 flex items-center justify-between gap-4 border-b border-white/10 pb-4">
        <div>
          <p className="font-heading text-base font-semibold text-white">Conversion data flow</p>
          <p className="mt-1 text-xs leading-5 text-muted-text">From customer action to useful reporting</p>
        </div>
        <span className="hidden rounded-full border border-success-green/20 bg-success-green/10 px-3 py-1.5 font-mono text-[0.68rem] text-success-green sm:inline-flex">
          Connected
        </span>
      </div>
      <div className="grid gap-2 xl:grid-cols-[minmax(190px,0.8fr)_auto_minmax(210px,0.9fr)_auto_minmax(420px,1.7fr)] xl:items-stretch">
        <PipelineNode node={sourceNode} />
        <Connector />
        <PipelineNode node={routingNode} featured />
        <Connector />
        <div className="grid min-w-0 gap-3 sm:grid-cols-2">
          {outputNodes.map((node, index) => (
            <motion.div
              key={node.label}
              initial={false}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: reducedMotion ? 0 : 0.35,
                delay: reducedMotion ? 0 : index * 0.05,
              }}
            >
              <PipelineNode node={node} />
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
