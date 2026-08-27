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
  type LucideIcon,
} from "lucide-react";
import type { MouseEvent } from "react";

import { useReducedMotionPreference } from "@/lib/useReducedMotionPreference";

type Tone = "blue" | "violet" | "green";

type HubItem = {
  title: string;
  detail: string;
  icon: LucideIcon;
  tone: Tone;
};

type SupportCard = {
  title: string;
  detail: string;
  icon: LucideIcon;
  tone: Tone;
};

const hubItems: HubItem[] = [
  { title: "Website", detail: "App + UI", icon: Globe2, tone: "blue" },
  { title: "Backend", detail: "API + Data", icon: Server, tone: "violet" },
  { title: "Tracking", detail: "GTM + Pixel", icon: Route, tone: "green" },
  { title: "Growth", detail: "SEO + Ads", icon: Megaphone, tone: "blue" },
];

const supportCards: SupportCard[] = [
  {
    title: "Website + App",
    detail: "Fast UI / SEO-ready",
    icon: Globe2,
    tone: "blue",
  },
  {
    title: "Backend/API",
    detail: "Auth / Database",
    icon: Database,
    tone: "violet",
  },
  {
    title: "Tracking Layer",
    detail: "GA4 / GTM / Pixel",
    icon: Route,
    tone: "green",
  },
  {
    title: "Growth Engine",
    detail: "SEO / Ads / Analytics",
    icon: SearchCheck,
    tone: "blue",
  },
];

const flow = ["Website + App", "Backend/API", "Tracking", "Analytics", "SEO/Ads"];

const toneClasses: Record<Tone, string> = {
  blue: "border-primary-blue/28 bg-primary-blue/10 text-primary-blue shadow-[0_0_42px_rgba(56,189,248,0.16)]",
  violet:
    "border-accent-violet/28 bg-accent-violet/10 text-accent-violet shadow-[0_0_42px_rgba(139,92,246,0.16)]",
  green:
    "border-success-green/28 bg-success-green/10 text-success-green shadow-[0_0_42px_rgba(34,197,94,0.12)]",
};

function HubModule({ item }: { item: HubItem }) {
  const Icon = item.icon;

  return (
    <div className={`rounded-lg border p-3 ${toneClasses[item.tone]}`}>
      <div className="mb-3 flex items-center justify-between gap-3">
        <Icon aria-hidden="true" size={18} />
        <span className="h-1.5 w-1.5 rounded-full bg-current opacity-70" />
      </div>
      <p className="text-sm font-semibold leading-5 text-white">{item.title}</p>
      <p className="mt-1 text-xs leading-5 text-muted-text">{item.detail}</p>
    </div>
  );
}

function SupportTile({ card }: { card: SupportCard }) {
  const Icon = card.icon;

  return (
    <article className={`rounded-lg border p-4 backdrop-blur-xl ${toneClasses[card.tone]}`}>
      <div className="mb-3 flex items-center justify-between gap-3">
        <span className="font-mono text-xs text-current">{card.title}</span>
        <Icon aria-hidden="true" size={17} />
      </div>
      <p className="text-sm font-semibold leading-5 text-white">{card.detail}</p>
    </article>
  );
}

export default function FloatingDashboard() {
  const reducedMotion = useReducedMotionPreference();
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-7, 7]), {
    stiffness: 125,
    damping: 20,
  });
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [6, -6]), {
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
      className="hero-perspective relative mx-auto w-full max-w-[580px] overflow-hidden rounded-2xl border border-primary-blue/25 bg-[radial-gradient(circle_at_50%_38%,rgba(56,189,248,0.22),transparent_36%),radial-gradient(circle_at_78%_22%,rgba(139,92,246,0.18),transparent_32%),linear-gradient(135deg,rgba(5,12,20,0.98),rgba(11,17,23,0.95)_48%,rgba(16,12,32,0.94))] p-3 shadow-[0_36px_110px_rgba(0,0,0,0.5),0_0_72px_rgba(56,189,248,0.1)] sm:p-4"
      onMouseMove={handleMouseMove}
      onMouseLeave={resetTilt}
      aria-label="Tanvir.cloud connected digital system visual"
    >
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(148,163,184,0.075)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.075)_1px,transparent_1px)] bg-[size:44px_44px]" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[25rem] w-[25rem] -translate-x-1/2 -translate-y-1/2 rounded-[46%] bg-primary-blue/14 blur-3xl" />
      <div className="pointer-events-none absolute right-0 top-0 h-72 w-72 rounded-[46%] bg-accent-violet/18 blur-3xl" />

      <motion.div
        className="hero-preserve-3d relative transform-gpu"
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      >
        <div className="hero-back-plane pointer-events-none absolute inset-8 hidden rounded-lg border border-primary-blue/12 bg-primary-blue/[0.025] md:block" />
        <div className="hero-back-plane pointer-events-none absolute inset-x-16 inset-y-20 hidden rounded-lg border border-accent-violet/12 bg-accent-violet/[0.025] md:block" />

        <div className="relative z-20 mx-auto w-full max-w-[460px]">
          <motion.article
            className="hero-depth-hub glass-panel rounded-lg border-primary-blue/35 p-4 shadow-[0_40px_120px_rgba(2,8,23,0.7),0_0_96px_rgba(56,189,248,0.2)] sm:p-5"
            animate={reducedMotion ? undefined : { y: [0, -8, 0] }}
            transition={
              reducedMotion
                ? undefined
                : { duration: 7, repeat: Infinity, ease: "easeInOut" }
            }
          >
            <div className="mb-5 flex items-center justify-between border-b border-white/10 pb-4">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-success-green shadow-[0_0_18px_rgba(34,197,94,0.75)]" />
                <span className="h-3 w-3 rounded-full bg-primary-blue shadow-[0_0_18px_rgba(56,189,248,0.75)]" />
                <span className="h-3 w-3 rounded-full bg-accent-violet shadow-[0_0_18px_rgba(139,92,246,0.75)]" />
              </div>
              <span className="rounded-md border border-primary-blue/25 bg-primary-blue/10 px-3 py-1.5 font-mono text-xs text-primary-blue">
                System Hub
              </span>
            </div>

            <div className="flex items-start gap-3 sm:gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md border border-primary-blue/30 bg-primary-blue/10 text-primary-blue shadow-[0_0_34px_rgba(56,189,248,0.16)] sm:h-14 sm:w-14">
                <Layers3 aria-hidden="true" size={24} />
              </span>
              <div>
                <h3 className="font-heading text-2xl font-semibold leading-tight text-white sm:text-3xl">
                  Tanvir.cloud System Hub
                </h3>
                <p className="mt-2 text-sm leading-6 text-muted-text">
                  Website / Backend / Tracking / Growth
                </p>
              </div>
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {hubItems.map((item) => (
                <HubModule key={item.title} item={item} />
              ))}
            </div>

            <div className="mt-5 rounded-lg border border-success-green/20 bg-success-green/10 p-3">
              <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-success-green">
                <BarChart3 aria-hidden="true" size={16} />
                Clean data flow
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {flow.map((item, index) => (
                  <span key={item} className="inline-flex items-center gap-2 text-xs text-white">
                    {item}
                    {index < flow.length - 1 ? (
                      <ArrowRight aria-hidden="true" size={13} className="text-primary-blue" />
                    ) : null}
                  </span>
                ))}
              </div>
            </div>
          </motion.article>
        </div>

        <div className="relative z-10 mt-4 grid gap-3 sm:grid-cols-2 md:mx-auto md:max-w-[520px]">
          {supportCards.map((card) => (
            <SupportTile key={card.title} card={card} />
          ))}
        </div>

        {[0, 1, 2, 3].map((dot) => (
          <span
            key={dot}
            className="hero-flow-dot absolute z-0 hidden h-2.5 w-2.5 rounded-full bg-primary-blue shadow-[0_0_20px_rgba(56,189,248,0.9)] md:block"
            style={{
              left: `${24 + dot * 14}%`,
              top: dot % 2 === 0 ? "35%" : "64%",
              animationDelay: `${dot * 0.38}s`,
            }}
          />
        ))}
      </motion.div>
    </div>
  );
}
