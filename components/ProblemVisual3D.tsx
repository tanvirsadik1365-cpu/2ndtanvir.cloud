"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  Gauge,
  Globe2,
  MousePointerClick,
  Radar,
  Signal,
  TriangleAlert,
  type LucideIcon,
} from "lucide-react";
import type { MouseEvent } from "react";

type IssueCard = {
  label: string;
  title: string;
  detail: string;
  icon: LucideIcon;
  className: string;
  tone: "blue" | "violet" | "green";
};

const issueCards: IssueCard[] = [
  {
    label: "Traffic",
    title: "Invisible",
    detail: "Visitor sources are unclear",
    icon: Radar,
    className: "left-[4%] top-[10%] w-[46%] rotate-[-5deg] sm:w-[42%]",
    tone: "blue",
  },
  {
    label: "Speed",
    title: "Slow pages",
    detail: "Trust drops before the lead",
    icon: Gauge,
    className: "right-[3%] top-[18%] w-[44%] rotate-[5deg] sm:w-[40%]",
    tone: "violet",
  },
  {
    label: "Ads",
    title: "Signal lost",
    detail: "Campaign data is incomplete",
    icon: MousePointerClick,
    className: "right-[8%] bottom-[15%] w-[47%] rotate-[-4deg] sm:w-[44%]",
    tone: "blue",
  },
  {
    label: "Data",
    title: "No clarity",
    detail: "Actions are not connected",
    icon: Signal,
    className: "left-[8%] bottom-[8%] w-[46%] rotate-[4deg] sm:w-[41%]",
    tone: "green",
  },
];

const toneClasses = {
  blue: "border-primary-blue/25 bg-primary-blue/10 text-primary-blue shadow-[0_0_32px_rgba(56,189,248,0.14)]",
  violet:
    "border-accent-violet/25 bg-accent-violet/10 text-accent-violet shadow-[0_0_32px_rgba(139,92,246,0.14)]",
  green:
    "border-success-green/25 bg-success-green/10 text-success-green shadow-[0_0_32px_rgba(34,197,94,0.12)]",
};

export default function ProblemVisual3D() {
  const reducedMotion = useReducedMotion();
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-7, 7]), {
    stiffness: 120,
    damping: 18,
  });
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [6, -6]), {
    stiffness: 120,
    damping: 18,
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
      className="relative min-h-[520px] overflow-hidden rounded-lg border border-white/10 bg-[radial-gradient(circle_at_50%_20%,rgba(56,189,248,0.22),transparent_34%),linear-gradient(135deg,rgba(7,16,24,0.96),rgba(11,17,23,0.9)_48%,rgba(20,11,35,0.88))] p-4 shadow-[0_32px_110px_rgba(0,0,0,0.42)] md:min-h-[590px]"
      onMouseMove={handleMouseMove}
      onMouseLeave={resetTilt}
      aria-label="Diagnostic visual showing why a website alone is not enough"
    >
      <div className="absolute inset-0 bg-[linear-gradient(rgba(148,163,184,0.07)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.07)_1px,transparent_1px)] bg-[size:38px_38px] opacity-70" />
      <div className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-[48%] bg-primary-blue/15 blur-3xl" />
      <div className="absolute right-8 top-10 h-52 w-52 rounded-[44%] bg-accent-violet/16 blur-3xl" />

      <motion.div
        className="relative h-full min-h-[492px] md:min-h-[560px]"
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      >
        <div className="line-flow absolute left-[25%] top-[31%] h-px w-[48%] rotate-[12deg] bg-[linear-gradient(90deg,transparent,rgba(56,189,248,0.18),rgba(248,113,113,0.7),transparent)]" />
        <div className="line-flow absolute left-[28%] top-[58%] h-px w-[45%] -rotate-[14deg] bg-[linear-gradient(90deg,transparent,rgba(139,92,246,0.18),rgba(248,113,113,0.62),transparent)]" />
        <div className="absolute left-[48%] top-[42%] h-28 w-px bg-gradient-to-b from-transparent via-primary-blue/30 to-transparent" />

        <motion.article
          className="glass-panel absolute left-1/2 top-1/2 z-20 w-[68%] -translate-x-1/2 -translate-y-1/2 rounded-lg border-primary-blue/25 p-4 shadow-[0_32px_90px_rgba(2,8,23,0.58),0_0_70px_rgba(56,189,248,0.18)]"
          initial={{ opacity: 0, y: 22, scale: 0.94 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{
            duration: reducedMotion ? 0 : 0.55,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-3">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-md bg-red-400/90" />
              <span className="h-2.5 w-2.5 rounded-md bg-primary-blue/80" />
              <span className="h-2.5 w-2.5 rounded-md bg-accent-violet/80" />
            </div>
            <span className="code-label text-primary-blue">Business Website</span>
          </div>

          <div className="rounded-lg border border-white/10 bg-[#05070A]/70 p-4">
            <div className="mb-4 flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-md border border-primary-blue/25 bg-primary-blue/10 text-primary-blue">
                <Globe2 aria-hidden="true" size={20} />
              </span>
              <div>
                <h3 className="font-heading text-lg font-semibold text-white">Website is live</h3>
                <p className="text-xs text-muted-text">But business signals are weak</p>
              </div>
            </div>
            <div className="grid gap-2">
              <div className="h-3 w-4/5 rounded-md bg-white/[0.18]" />
              <div className="h-3 w-3/5 rounded-md bg-white/10" />
              <div className="mt-3 grid grid-cols-3 gap-2">
                <div className="h-16 rounded-md border border-white/10 bg-primary-blue/10" />
                <div className="h-16 rounded-md border border-white/10 bg-accent-violet/10" />
                <div className="h-16 rounded-md border border-white/10 bg-white/[0.04]" />
              </div>
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between rounded-md border border-red-400/20 bg-red-400/10 px-3 py-2">
            <span className="flex items-center gap-2 text-sm text-red-200">
              <TriangleAlert aria-hidden="true" size={16} />
              Missing tracking layer
            </span>
            <span className="font-mono text-xs text-red-200/80">signal: weak</span>
          </div>
        </motion.article>

        {issueCards.map((card, index) => {
          const Icon = card.icon;

          return (
            <motion.article
              key={card.label}
              className={`absolute z-30 rounded-lg border p-3 backdrop-blur-xl ${card.className} ${toneClasses[card.tone]}`}
              style={{ transformStyle: "preserve-3d", animationDelay: `${index * 0.28}s` }}
              initial={{ opacity: 0, y: 22, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{
                duration: reducedMotion ? 0 : 0.5,
                delay: reducedMotion ? 0 : 0.14 + index * 0.07,
              }}
              whileHover={reducedMotion ? undefined : { y: -6, scale: 1.02 }}
            >
              <div className="mb-3 flex items-center justify-between gap-3">
                <span className="font-mono text-[0.68rem] uppercase tracking-normal opacity-85">
                  {card.label}
                </span>
                <Icon aria-hidden="true" size={16} />
              </div>
              <h3 className="font-heading text-base font-semibold text-white">{card.title}</h3>
              <p className="mt-1 text-xs leading-5 text-muted-text">{card.detail}</p>
            </motion.article>
          );
        })}

        {[0, 1, 2, 3].map((item) => (
          <span
            key={item}
            className="data-dot absolute h-2 w-2 rounded-md bg-primary-blue shadow-[0_0_18px_rgba(56,189,248,0.8)]"
            style={{
              left: `${28 + item * 12}%`,
              top: item % 2 === 0 ? "38%" : "62%",
              animationDelay: `${item * 0.5}s`,
            }}
          />
        ))}
      </motion.div>
    </div>
  );
}
