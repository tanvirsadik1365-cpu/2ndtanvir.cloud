"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowRight, BarChart3, MousePointerClick, SearchCheck, Sparkles } from "lucide-react";
import type { MouseEvent } from "react";
import { useReducedMotionPreference } from "@/lib/useReducedMotionPreference";

const path = [
  { label: "Find", value: "SEO", icon: SearchCheck },
  { label: "Trust", value: "Website", icon: Sparkles },
  { label: "Act", value: "Lead", icon: MousePointerClick },
  { label: "Learn", value: "Data", icon: BarChart3 },
];

export default function FloatingDashboard() {
  const reducedMotion = useReducedMotionPreference();
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-5, 5]), { stiffness: 125, damping: 20 });
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [4, -4]), { stiffness: 125, damping: 20 });
  function handleMouseMove(event: MouseEvent<HTMLDivElement>) { if (reducedMotion) return; const rect = event.currentTarget.getBoundingClientRect(); mouseX.set((event.clientX - rect.left) / rect.width - 0.5); mouseY.set((event.clientY - rect.top) / rect.height - 0.5); }
  function resetTilt() { mouseX.set(0); mouseY.set(0); }

  return (
    <div className="hero-perspective relative mx-auto w-full max-w-[580px]" onMouseMove={handleMouseMove} onMouseLeave={resetTilt} aria-label="Connected customer growth system">
      <motion.div className="gloss-panel relative overflow-hidden p-4 sm:p-6" style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}>
        <div className="rgb-orb rgb-orb-violet -right-52 -top-52" />
        <div className="relative">
          <div className="flex items-center justify-between border-b border-white/10 pb-4"><div className="flex items-center gap-2"><span className="signal-dot" /><span className="font-heading text-sm font-semibold text-white">Customer growth system</span></div><span className="font-mono text-[0.65rem] text-success-green">LIVE SIGNALS</span></div>

          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {path.map(({ label, value, icon: Icon }, index) => <div key={label} className="relative"><div className="min-h-24 border-t border-primary-blue/25 bg-[linear-gradient(180deg,rgba(66,214,255,.055),transparent)] p-3"><div className="flex items-center justify-between text-primary-blue"><Icon aria-hidden="true" size={17} /><span className="font-mono text-[0.62rem] text-muted-text">0{index + 1}</span></div><p className="mt-4 text-xs text-muted-text">{label}</p><p className="mt-1 font-heading text-sm font-semibold text-white">{value}</p></div>{index < path.length - 1 ? <ArrowRight aria-hidden="true" size={14} className="absolute -right-[.72rem] top-1/2 z-10 hidden -translate-y-1/2 text-primary-blue sm:block" /> : null}</div>)}
          </div>

          <div className="mt-4 rounded-xl border border-primary-blue/15 bg-[linear-gradient(100deg,rgba(66,214,255,.08),rgba(181,108,255,.06))] p-4"><div className="mb-3 flex items-center justify-between"><span className="text-xs font-semibold text-white">Journey signals</span><span className="text-xs text-success-green">Connected</span></div><div className="flex flex-wrap gap-2">{["GTM + GA4", "Server-side", "Meta CAPI", "Clarity", "CRM"].map((item) => <span key={item} className="quiet-chip !text-[0.64rem]">{item}</span>)}</div></div>

          <div className="mt-4 grid grid-cols-[1fr_auto] items-center gap-4"><div><p className="text-xs text-muted-text">From attention to revenue</p><div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/[0.06]"><motion.div className="h-full rounded-full bg-gradient-to-r from-primary-blue via-blue-400 to-accent-violet" animate={reducedMotion ? undefined : { width: ["55%", "88%", "70%"] }} transition={reducedMotion ? undefined : { duration: 5, repeat: Infinity, ease: "easeInOut" }} /></div></div><span className="font-heading text-2xl font-bold text-white">Clear.</span></div>
        </div>
      </motion.div>
    </div>
  );
}
