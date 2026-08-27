"use client";

import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import {
  ArrowRight,
  CalendarCheck,
  Database,
  Layers3,
  PlayCircle,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";

import FloatingDashboard from "@/components/FloatingDashboard";
import { useReducedMotionPreference } from "@/lib/useReducedMotionPreference";

const trustCards: { label: string; value: string; icon: LucideIcon }[] = [
  { label: "Build", value: "Website + App", icon: Layers3 },
  { label: "Measure", value: "Tracking + Analytics", icon: Database },
  { label: "Grow", value: "SEO + Ads", icon: TrendingUp },
];

const trustLine = [
  "Websites",
  "Apps",
  "Backend",
  "SEO",
  "Tracking",
  "Ads",
];

export default function Hero() {
  const reducedMotion = useReducedMotionPreference();
  const container: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: reducedMotion ? 0 : 0.08,
        delayChildren: reducedMotion ? 0 : 0.05,
      },
    },
  };
  const item: Variants = {
    hidden: { opacity: 0, y: 22 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: reducedMotion ? 0 : 0.58, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative overflow-hidden pt-24 sm:pt-28 lg:pt-32"
    >
      <div className="pointer-events-none absolute inset-x-0 top-16 h-px bg-[linear-gradient(90deg,transparent,rgba(56,189,248,0.45),transparent)]" />
      <div className="pointer-events-none absolute left-0 top-20 h-[520px] w-[520px] -translate-x-1/2 rounded-[48%] bg-primary-blue/10 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-[620px] w-[620px] translate-x-1/4 rounded-[48%] bg-accent-violet/12 blur-3xl" />

      <div className="mx-auto grid w-[calc(100%_-_28px)] max-w-[1180px] items-center gap-12 pb-16 sm:w-[calc(100%_-_40px)] lg:pb-20 xl:grid-cols-[minmax(0,1.04fr)_minmax(0,0.96fr)] xl:gap-10 xl:pb-24">
        <motion.div
          variants={container}
          initial={reducedMotion ? false : "hidden"}
          animate="visible"
          className="relative z-10 max-w-2xl min-w-0"
        >
          <motion.p variants={item} className="eyebrow mb-6">
            Tanvir.cloud / Digital systems builder
          </motion.p>
          <motion.h1
            id="hero-title"
            variants={item}
            className="max-w-4xl text-balance font-heading text-[clamp(2.35rem,7vw,4rem)] font-bold leading-[1.03] tracking-[-0.045em] text-white"
          >
            <span className="block">Websites, Apps &amp;</span>
            <span className="block">Growth Systems That Work</span>
          </motion.h1>
          <motion.p variants={item} className="mt-6 max-w-xl text-base leading-7 text-[#B7C7D8] sm:text-lg sm:leading-8">
            I design and build fast websites, useful apps, secure backends and
            clear tracking. You get one connected setup that is easy to use,
            measure and grow.
          </motion.p>

          <motion.div
            variants={item}
            className="mt-6 flex max-w-xl flex-wrap items-center gap-x-2 gap-y-2 font-mono text-[0.78rem] leading-6 text-primary-blue"
          >
            {trustLine.map((label, index) => (
              <span key={label} className="inline-flex items-center gap-2">
                {index > 0 ? <span className="text-muted-text/55">&middot;</span> : null}
                {label}
              </span>
            ))}
          </motion.div>

          <motion.div variants={item} className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#work"
              className="primary-button group"
            >
              <PlayCircle aria-hidden="true" size={18} />
              See What I Build
              <ArrowRight
                aria-hidden="true"
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </a>
            <a
              href="#contact"
              className="secondary-button group"
            >
              <CalendarCheck aria-hidden="true" size={18} />
              Tell Me About Your Project
            </a>
          </motion.div>

          <motion.div variants={item} className="mt-8 flex max-w-xl items-start gap-3 text-sm leading-6 text-muted-text">
            <span className="mt-3 h-px w-10 shrink-0 bg-primary-blue/50" />
            One clear point of contact from the first idea to launch and growth.
          </motion.div>

          <motion.div variants={container} className="mt-10 grid max-w-xl gap-3 sm:grid-cols-3">
            {trustCards.map(({ label, value, icon: Icon }) => (
              <motion.div
                key={label}
                variants={item}
                className="group relative overflow-hidden rounded-xl border border-white/10 bg-[linear-gradient(145deg,rgba(56,189,248,0.1),rgba(15,23,42,0.72)_34%,rgba(11,17,23,0.9))] p-4 shadow-[0_18px_48px_rgba(0,0,0,0.25)] transition duration-300 hover:-translate-y-1 hover:border-primary-blue/40"
              >
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary-blue/45 to-transparent" />
                <div className="mb-4 flex h-9 w-9 items-center justify-center rounded-md border border-primary-blue/20 bg-primary-blue/10 text-primary-blue">
                  <Icon aria-hidden="true" size={17} />
                </div>
                <p className="code-label">{label}</p>
                <p className="mt-2 text-base font-semibold text-white transition group-hover:text-primary-blue">
                  {value}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        <div className="relative z-10 min-w-0">
          <div className="absolute -inset-16 -z-10 bg-[radial-gradient(circle_at_center,rgba(56,189,248,0.34),transparent_54%)] blur-2xl" />
          <div className="absolute -inset-20 -z-20 bg-[radial-gradient(circle_at_70%_32%,rgba(139,92,246,0.28),transparent_48%)] blur-3xl" />
          <div className="pointer-events-none absolute left-[10%] top-[8%] h-[84%] w-[82%] rounded-[46%] border border-primary-blue/12" />
          <div className="pointer-events-none absolute left-[17%] top-[15%] h-[70%] w-[68%] rounded-[46%] border border-accent-violet/10" />
          <FloatingDashboard />
        </div>
      </div>
      <div className="soft-divider" />
    </section>
  );
}
