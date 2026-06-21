"use client";

import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  Database,
  Globe2,
  Layers3,
  Megaphone,
  Route,
  SearchCheck,
  Server,
  Smartphone,
  Tags,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";
import type { MouseEvent } from "react";

import { useReducedMotionPreference } from "@/lib/useReducedMotionPreference";

type Tone = "blue" | "violet" | "green";

type PipelineStep = {
  label: string;
  detail: string;
  icon: LucideIcon;
  tone: Tone;
};

type SupportCard = {
  title: string;
  text: string;
  icon: LucideIcon;
  className: string;
  depthClass: string;
  tone: Tone;
};

const pipeline: PipelineStep[] = [
  { label: "Website", detail: "App + UI", icon: Globe2, tone: "blue" },
  { label: "Backend", detail: "API + data", icon: Server, tone: "violet" },
  { label: "Tracking", detail: "GTM + Pixel", icon: Tags, tone: "green" },
  { label: "Analytics", detail: "GA4 insight", icon: BarChart3, tone: "blue" },
  { label: "Growth", detail: "SEO + Ads", icon: TrendingUp, tone: "violet" },
];

const supportCards: SupportCard[] = [
  {
    title: "Website + App",
    text: "Fast UI / SEO-ready",
    icon: Globe2,
    className: "left-[4%] top-[7%] w-[30%]",
    depthClass: "hero-depth-card-left",
    tone: "blue",
  },
  {
    title: "Backend/API",
    text: "Auth / Database / Webhooks",
    icon: Server,
    className: "right-[4%] top-[7%] w-[30%]",
    depthClass: "hero-depth-card-right",
    tone: "violet",
  },
  {
    title: "Tracking Layer",
    text: "Events / GTM / Pixel",
    icon: Route,
    className: "left-[5%] bottom-[7%] w-[31%]",
    depthClass: "hero-depth-card-left",
    tone: "green",
  },
  {
    title: "SEO/Ads Growth",
    text: "Analytics / SEO / Ads",
    icon: SearchCheck,
    className: "right-[5%] bottom-[7%] w-[31%]",
    depthClass: "hero-depth-card-right",
    tone: "blue",
  },
];

const toneClasses: Record<Tone, string> = {
  blue: "border-primary-blue/28 bg-primary-blue/10 text-primary-blue shadow-[0_0_44px_rgba(56,189,248,0.18)]",
  violet:
    "border-accent-violet/28 bg-accent-violet/10 text-accent-violet shadow-[0_0_44px_rgba(139,92,246,0.18)]",
  green:
    "border-success-green/28 bg-success-green/10 text-success-green shadow-[0_0_44px_rgba(34,197,94,0.14)]",
};

export default function FloatingDashboard() {
  const reducedMotion = useReducedMotionPreference();
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-9, 9]), {
    stiffness: 125,
    damping: 20,
  });
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [7, -7]), {
    stiffness: 125,
    damping: 20,
  });

  function handleMouseMove(event: MouseEvent<HTMLDivElement>) {
    if (reducedMotion) {
      return;
    }

    const rect = event.currentTarget.getBoundingClientRect();
    mouseX.set((event.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((event.clientY - rect.top) / rect.height - 0.5);
  }

  function resetTilt() {
    mouseX.set(0);
    mouseY.set(0);
  }

  return (
    <div
      className="hero-perspective relative min-h-[600px] overflow-hidden rounded-lg border border-primary-blue/25 bg-[radial-gradient(circle_at_50%_42%,rgba(56,189,248,0.28),transparent_31%),radial-gradient(circle_at_78%_28%,rgba(139,92,246,0.24),transparent_32%),linear-gradient(135deg,rgba(5,12,20,0.98),rgba(11,17,23,0.94)_45%,rgba(18,12,40,0.94))] p-3 shadow-[0_44px_150px_rgba(0,0,0,0.58),0_0_90px_rgba(56,189,248,0.12)] sm:min-h-[650px] lg:min-h-[690px]"
      onMouseMove={handleMouseMove}
      onMouseLeave={resetTilt}
      aria-label="Premium digital system dashboard visual"
    >
      <div className="absolute inset-0 bg-[linear-gradient(rgba(148,163,184,0.085)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.085)_1px,transparent_1px)] bg-[size:42px_42px]" />
      <div className="absolute left-1/2 top-[48%] h-[27rem] w-[27rem] -translate-x-1/2 -translate-y-1/2 rounded-[46%] bg-primary-blue/18 blur-3xl" />
      <div className="absolute right-0 top-6 h-80 w-80 rounded-[46%] bg-accent-violet/20 blur-3xl" />
      <div className="absolute left-6 bottom-2 h-72 w-72 rounded-[46%] bg-success-green/8 blur-3xl" />

      <motion.div
        className="hero-preserve-3d relative h-full min-h-[572px] transform-gpu sm:min-h-[622px] lg:min-h-[662px]"
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      >
        <div className="hero-back-plane absolute inset-8 rounded-lg border border-primary-blue/12 bg-primary-blue/[0.025]" />
        <div className="hero-back-plane absolute inset-x-16 inset-y-20 rounded-lg border border-accent-violet/12 bg-accent-violet/[0.025]" />

        <svg
          className="pointer-events-none absolute inset-0 h-full w-full opacity-90"
          viewBox="0 0 680 680"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="heroFlowStrong" x1="0" x2="1" y1="0" y2="0">
              <stop offset="0%" stopColor="#38BDF8" stopOpacity="0" />
              <stop offset="42%" stopColor="#38BDF8" stopOpacity="0.95" />
              <stop offset="72%" stopColor="#8B5CF6" stopOpacity="0.75" />
              <stop offset="100%" stopColor="#22C55E" stopOpacity="0" />
            </linearGradient>
          </defs>
          {[
            "M96 168 C185 134 244 178 292 256",
            "M586 168 C490 132 430 178 382 256",
            "M104 514 C210 470 250 404 300 356",
            "M574 516 C466 470 426 404 376 356",
            "M214 338 C278 318 405 318 468 338",
          ].map((path, index) => (
            <motion.path
              key={path}
              d={path}
              fill="none"
              stroke="url(#heroFlowStrong)"
              strokeWidth="1.8"
              strokeDasharray="7 11"
              initial={false}
              whileInView={{ pathLength: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{
                duration: reducedMotion ? 0 : 1.05,
                delay: reducedMotion ? 0 : 0.16 + index * 0.07,
              }}
            />
          ))}
        </svg>

        <motion.div
          className="absolute left-1/2 top-[50%] z-50 w-[88%] -translate-x-1/2 -translate-y-1/2 sm:w-[70%] lg:w-[68%]"
          initial={false}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{
            duration: reducedMotion ? 0 : 0.62,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <article className="hero-depth-hub glass-panel rounded-lg border-primary-blue/35 p-4 shadow-[0_44px_130px_rgba(2,8,23,0.72),0_0_100px_rgba(56,189,248,0.24)] sm:p-5">
            <div className="mb-5 flex items-center justify-between border-b border-white/10 pb-4">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-md bg-success-green shadow-[0_0_18px_rgba(34,197,94,0.75)]" />
                <span className="h-3 w-3 rounded-md bg-primary-blue shadow-[0_0_18px_rgba(56,189,248,0.75)]" />
                <span className="h-3 w-3 rounded-md bg-accent-violet shadow-[0_0_18px_rgba(139,92,246,0.75)]" />
              </div>
              <span className="rounded-md border border-primary-blue/25 bg-primary-blue/10 px-3 py-1.5 font-mono text-xs text-primary-blue">
                System Hub
              </span>
            </div>

            <div className="grid gap-4 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
              <div className="flex items-start gap-3 sm:gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md border border-primary-blue/30 bg-primary-blue/10 text-primary-blue shadow-[0_0_34px_rgba(56,189,248,0.16)] sm:h-14 sm:w-14">
                  <Layers3 aria-hidden="true" size={24} />
                </span>
                <div>
                  <h3 className="font-heading text-xl font-semibold leading-tight text-white sm:text-3xl">
                    Tanvir.cloud System Hub
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-muted-text">
                    One connected system for web, data and growth.
                  </p>
                </div>
              </div>

              <div className="hidden rounded-lg border border-success-green/20 bg-success-green/10 p-3 sm:block">
                <p className="code-label text-success-green">Live pipeline</p>
                <p className="mt-2 text-sm font-semibold text-white">
                  Website + App &gt; Backend/API &gt; Tracking &gt; Analytics &gt; SEO/Ads
                </p>
              </div>
            </div>

            <div className="mt-5 grid gap-2 sm:mt-6 sm:grid-cols-5 sm:gap-3">
              {pipeline.map((step, index) => {
                const Icon = step.icon;

                return (
                  <motion.div
                    key={step.label}
                    className={`flex items-center gap-3 rounded-lg border p-2.5 sm:block sm:p-3 ${toneClasses[step.tone]}`}
                    initial={false}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: reducedMotion ? 0 : 0.36,
                      delay: reducedMotion ? 0 : 0.2 + index * 0.05,
                    }}
                  >
                    <div className="flex items-center justify-between sm:mb-4">
                      <Icon aria-hidden="true" size={18} />
                      <span className="hidden font-mono text-[0.68rem] opacity-80 sm:inline">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <div>
                      <p className="text-sm font-semibold leading-5 text-white">{step.label}</p>
                      <p className="text-xs leading-5 text-muted-text sm:mt-1">{step.detail}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            <div className="mt-5 hidden items-center justify-between rounded-md border border-primary-blue/20 bg-primary-blue/10 px-3 py-2.5 sm:flex">
              <span className="flex items-center gap-2 text-sm font-medium text-primary-blue">
                <BarChart3 aria-hidden="true" size={16} />
                Analytics turns the system into decisions
              </span>
              <ArrowRight aria-hidden="true" size={16} className="text-primary-blue" />
            </div>
          </article>
        </motion.div>

        {supportCards.map((card, index) => {
          const Icon = card.icon;

          return (
            <motion.div
              key={card.title}
              className={`absolute z-30 hidden md:block ${card.className}`}
              initial={false}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{
                duration: reducedMotion ? 0 : 0.5,
                delay: reducedMotion ? 0 : 0.18 + index * 0.08,
              }}
              whileHover={reducedMotion ? undefined : { scale: 1.03, y: -8 }}
            >
              <article
                className={`rounded-lg border p-4 backdrop-blur-xl ${card.depthClass} ${toneClasses[card.tone]}`}
              >
                <div className="mb-4 flex items-center justify-between gap-3">
                  <span className="font-mono text-[0.72rem] uppercase opacity-90">
                    {card.title}
                  </span>
                  <Icon aria-hidden="true" size={18} />
                </div>
                <p className="text-base font-semibold leading-6 text-white">{card.text}</p>
              </article>
            </motion.div>
          );
        })}

        {[0, 1, 2, 3, 4, 5].map((dot) => (
          <span
            key={dot}
            className="hero-flow-dot absolute z-20 h-2.5 w-2.5 rounded-md bg-primary-blue shadow-[0_0_20px_rgba(56,189,248,0.9)]"
            style={{
              left: `${16 + dot * 12}%`,
              top: dot % 2 === 0 ? "31%" : "65%",
              animationDelay: `${dot * 0.35}s`,
            }}
          />
        ))}

        <div className="absolute bottom-4 left-4 z-50 hidden items-center gap-2 rounded-md border border-white/10 bg-[#05070A]/72 px-3 py-2 text-xs text-muted-text backdrop-blur-xl sm:flex">
          <Database aria-hidden="true" size={14} className="text-accent-violet" />
          Backend data connected
        </div>
        <div className="absolute right-4 bottom-4 z-50 hidden items-center gap-2 rounded-md border border-white/10 bg-[#05070A]/72 px-3 py-2 text-xs text-muted-text backdrop-blur-xl sm:flex">
          <Megaphone aria-hidden="true" size={14} className="text-primary-blue" />
          Growth feedback loop
        </div>
        <Smartphone
          aria-hidden="true"
          className="absolute right-[12%] top-[56%] z-20 hidden text-primary-blue/30 sm:block"
          size={28}
        />
      </motion.div>
    </div>
  );
}
