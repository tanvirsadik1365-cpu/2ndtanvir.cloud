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
  { label: "Core System", value: "Website + App", icon: Layers3 },
  { label: "Data Layer", value: "Tracking + Analytics", icon: Database },
  { label: "Growth Engine", value: "SEO + Ads", icon: TrendingUp },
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

      <div className="mx-auto grid w-[calc(100%_-_24px)] max-w-[1200px] items-center gap-12 pb-16 lg:pb-20 xl:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] xl:gap-8 xl:pb-24">
        <motion.div
          variants={container}
          initial={false}
          animate="visible"
          className="relative z-10 max-w-2xl min-w-0"
        >
          <motion.p variants={item} className="eyebrow mb-6">
            Tanvir.cloud / Digital systems builder
          </motion.p>
          <motion.h1
            id="hero-title"
            variants={item}
            className="max-w-4xl font-heading text-[2.65rem] font-bold leading-[1.04] text-white sm:text-6xl lg:text-[4rem] xl:text-[3.75rem]"
          >
            <span className="block xl:whitespace-nowrap">I Build Digital Systems,</span>
            <span className="block">Not Just Websites</span>
          </motion.h1>
          <motion.p variants={item} className="mt-6 max-w-xl text-base leading-7 text-[#B7C7D8] sm:text-lg sm:leading-8">
            I design and build fast websites, secure apps, backend systems, SEO
            foundations, tracking setups and digital marketing systems that help
            businesses grow with better data.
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
              className="group inline-flex min-h-[3.25rem] items-center justify-center gap-2 rounded-md bg-primary-blue px-6 py-3.5 text-sm font-semibold text-[#031018] shadow-[0_0_38px_rgba(56,189,248,0.3)] transition duration-300 hover:-translate-y-1 hover:bg-[#7dd3fc] hover:shadow-[0_0_54px_rgba(56,189,248,0.42)]"
            >
              <PlayCircle aria-hidden="true" size={18} />
              View My Work
              <ArrowRight
                aria-hidden="true"
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </a>
            <a
              href="#contact"
              className="group inline-flex min-h-[3.25rem] items-center justify-center gap-2 rounded-md border border-white/15 bg-white/[0.06] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_20px_54px_rgba(0,0,0,0.28)] backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-primary-blue/50 hover:bg-primary-blue/[0.12] hover:shadow-[0_0_42px_rgba(56,189,248,0.14)]"
            >
              <CalendarCheck aria-hidden="true" size={18} />
              Book a Free Strategy Call
            </a>
          </motion.div>

          <motion.div variants={item} className="mt-8 flex items-center gap-3 text-sm text-muted-text">
            <span className="h-px w-10 bg-primary-blue/50" />
            Built by Tanvir with a technical team behind every project.
          </motion.div>

          <motion.div variants={container} className="mt-10 grid max-w-xl gap-3 sm:grid-cols-3">
            {trustCards.map(({ label, value, icon: Icon }) => (
              <motion.div
                key={label}
                variants={item}
                className="group relative overflow-hidden rounded-lg border border-white/10 bg-[linear-gradient(145deg,rgba(56,189,248,0.1),rgba(15,23,42,0.72)_34%,rgba(11,17,23,0.9))] p-4 shadow-[0_20px_58px_rgba(0,0,0,0.28)] transition duration-300 hover:-translate-y-1 hover:border-primary-blue/40 hover:shadow-[0_0_48px_rgba(56,189,248,0.14)]"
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

        <div className="relative z-10">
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
