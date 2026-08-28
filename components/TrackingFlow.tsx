"use client";

import { motion } from "framer-motion";
import { ArrowRight, BarChart3, Cookie, DatabaseZap, Eye, MousePointerClick, RadioTower, Tags, Target, UserCheck, type LucideIcon } from "lucide-react";
import { useReducedMotionPreference } from "@/lib/useReducedMotionPreference";

const journey = ["Search / Ads / Social", "Landing page", "Form / Call / WhatsApp / Purchase", "Qualified lead", "Sale"];
const tools: { name: string; job: string; icon: LucideIcon }[] = [
  { name: "Google Tag Manager", job: "Manages agreed events", icon: Tags },
  { name: "GA4", job: "Shows journeys & funnels", icon: BarChart3 },
  { name: "Server-side tracking", job: "Strengthens signal control", icon: RadioTower },
  { name: "Meta Pixel + CAPI", job: "Improves Meta ad signals", icon: Target },
  { name: "Google Ads", job: "Links spend to conversions", icon: MousePointerClick },
  { name: "Microsoft Clarity", job: "Shows heatmaps & sessions", icon: Eye },
  { name: "CRM / offline events", job: "Connects leads to sales", icon: UserCheck },
  { name: "Consent Mode", job: "Supports privacy-aware data", icon: Cookie },
];

export default function TrackingFlow() {
  const reducedMotion = useReducedMotionPreference();
  return (
    <motion.div className="gloss-panel tracking-visual relative overflow-hidden p-5 sm:p-7" initial={false} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: reducedMotion ? 0 : 0.45 }}>
      <div className="rgb-orb rgb-orb-green -right-44 -top-44" />
      <div className="relative">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5"><div><p className="font-heading text-lg font-semibold text-white">Customer journey</p><p className="mt-1 text-sm text-muted-text">Only the key actions your business agrees to measure.</p></div><span className="inline-flex items-center gap-2 rounded-full border border-success-green/20 bg-success-green/10 px-3 py-1.5 text-xs font-semibold text-success-green"><span className="signal-dot" /> Connected</span></div>

        <ol className="mt-7 grid gap-2 lg:grid-cols-[1fr_auto_1fr_auto_1.35fr_auto_1fr_auto_1fr] lg:items-center">
          {journey.map((step, index) => <li key={step} className="contents"><span className={`tracking-step tracking-step-${index + 1} ${index === journey.length - 1 ? "tracking-step-success" : ""}`}><small>0{index + 1}</small>{step}</span>{index < journey.length - 1 ? <ArrowRight aria-hidden="true" size={17} className="mx-auto rotate-90 text-primary-blue/70 lg:rotate-0" /> : null}</li>)}
        </ol>

        <div className="my-8 flex items-center gap-4"><span className="h-px flex-1 bg-gradient-to-r from-transparent via-primary-blue/35 to-transparent" /><span className="inline-flex items-center gap-2 font-mono text-[0.68rem] uppercase tracking-[0.14em] text-primary-blue"><DatabaseZap size={15} /> Measurement layer</span><span className="h-px flex-1 bg-gradient-to-r from-transparent via-accent-violet/35 to-transparent" /></div>

        <div className="grid gap-x-6 gap-y-1 sm:grid-cols-2 lg:grid-cols-4">{tools.map(({ name, job, icon: Icon }) => <article key={name} className="tracking-tool"><Icon aria-hidden="true" size={17} /><div><h3>{name}</h3><p>{job}</p></div></article>)}</div>
      </div>
    </motion.div>
  );
}
