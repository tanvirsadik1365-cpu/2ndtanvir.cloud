"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  BarChart3,
  Code2,
  Layers3,
  Megaphone,
  Route,
  SearchCheck,
  Server,
  ShieldCheck,
  Smartphone,
  TrendingUp,
  Zap,
  type LucideIcon,
} from "lucide-react";
import type { MouseEvent } from "react";

type SystemNode = {
  label: string;
  detail: string;
  icon: LucideIcon;
  className: string;
  accent: "blue" | "violet" | "green";
};

const nodes: SystemNode[] = [
  {
    label: "Design",
    detail: "Premium UI",
    icon: Code2,
    className: "left-[4%] top-[10%]",
    accent: "blue",
  },
  {
    label: "Engineering",
    detail: "Fast frontend",
    icon: ShieldCheck,
    className: "left-[32%] top-[4%]",
    accent: "violet",
  },
  {
    label: "Backend",
    detail: "Secure APIs",
    icon: Server,
    className: "right-[5%] top-[13%]",
    accent: "blue",
  },
  {
    label: "SEO",
    detail: "Search base",
    icon: SearchCheck,
    className: "left-[8%] top-[43%]",
    accent: "green",
  },
  {
    label: "Tracking",
    detail: "Events live",
    icon: Route,
    className: "right-[8%] top-[43%]",
    accent: "violet",
  },
  {
    label: "Analytics",
    detail: "Journey data",
    icon: BarChart3,
    className: "left-[20%] bottom-[8%]",
    accent: "blue",
  },
  {
    label: "Ads",
    detail: "Signal loop",
    icon: Megaphone,
    className: "left-[48%] bottom-[6%]",
    accent: "violet",
  },
  {
    label: "Apps",
    detail: "Mobile layer",
    icon: Smartphone,
    className: "right-[4%] bottom-[12%]",
    accent: "green",
  },
];

const accentClasses = {
  blue: "border-primary-blue/25 bg-primary-blue/10 text-primary-blue shadow-[0_0_30px_rgba(56,189,248,0.14)]",
  violet:
    "border-accent-violet/25 bg-accent-violet/10 text-accent-violet shadow-[0_0_30px_rgba(139,92,246,0.14)]",
  green:
    "border-success-green/25 bg-success-green/10 text-success-green shadow-[0_0_30px_rgba(34,197,94,0.12)]",
};

export default function SolutionSystem3D() {
  const reducedMotion = useReducedMotion();
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-5, 5]), {
    stiffness: 120,
    damping: 20,
  });
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [5, -5]), {
    stiffness: 120,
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
      className="relative min-h-[620px] overflow-hidden rounded-lg border border-primary-blue/20 bg-[radial-gradient(circle_at_50%_42%,rgba(56,189,248,0.2),transparent_33%),radial-gradient(circle_at_75%_20%,rgba(139,92,246,0.16),transparent_28%),linear-gradient(135deg,rgba(11,17,23,0.92),rgba(6,12,18,0.96))] p-4 shadow-[0_34px_120px_rgba(0,0,0,0.46)]"
      onMouseMove={handleMouseMove}
      onMouseLeave={resetTilt}
      aria-label="Connected digital system visual"
    >
      <div className="absolute inset-0 bg-[linear-gradient(rgba(148,163,184,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.06)_1px,transparent_1px)] bg-[size:42px_42px]" />
      <div className="absolute inset-x-12 top-1/2 h-px bg-gradient-to-r from-transparent via-primary-blue/30 to-transparent" />
      <div className="absolute inset-y-16 left-1/2 w-px bg-gradient-to-b from-transparent via-accent-violet/30 to-transparent" />
      <div className="absolute left-[15%] top-[24%] h-[48%] w-[70%] rounded-[50%] border border-primary-blue/15" />
      <div className="absolute left-[23%] top-[15%] h-[66%] w-[54%] rounded-[50%] border border-accent-violet/12" />

      <motion.div
        className="relative h-full min-h-[590px]"
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      >
        <div className="line-flow absolute left-[20%] top-[23%] h-px w-[60%] bg-[linear-gradient(90deg,transparent,#38BDF8,#8B5CF6,transparent)]" />
        <div className="line-flow absolute left-[19%] top-[52%] h-px w-[62%] bg-[linear-gradient(90deg,transparent,#8B5CF6,#22C55E,transparent)]" />
        <div className="line-flow absolute left-[25%] top-[74%] h-px w-[52%] bg-[linear-gradient(90deg,transparent,#22C55E,#38BDF8,transparent)]" />
        <div className="line-flow absolute left-[49%] top-[16%] h-[68%] w-px bg-[linear-gradient(180deg,transparent,#38BDF8,#8B5CF6,transparent)]" />

        <motion.div
          className="absolute left-1/2 top-1/2 z-20 flex h-40 w-40 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-lg border border-success-green/30 bg-success-green/10 text-center shadow-[0_0_78px_rgba(34,197,94,0.18)] backdrop-blur-xl"
          initial={{ opacity: 0, scale: 0.82 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: reducedMotion ? 0 : 0.55 }}
        >
          <div>
            <span className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-md border border-success-green/30 bg-success-green/10 text-success-green">
              <Layers3 aria-hidden="true" size={23} />
            </span>
            <p className="font-heading text-lg font-semibold text-white">Working System</p>
            <p className="mt-1 font-mono text-xs text-success-green">growth-ready</p>
          </div>
        </motion.div>

        {nodes.map((node, index) => {
          const Icon = node.icon;

          return (
            <motion.article
              key={node.label}
              className={`absolute z-30 w-[34%] rounded-lg border p-3 backdrop-blur-xl sm:w-[30%] ${node.className} ${accentClasses[node.accent]}`}
              initial={{ opacity: 0, y: 18, scale: 0.92 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{
                duration: reducedMotion ? 0 : 0.48,
                delay: reducedMotion ? 0 : 0.1 + index * 0.055,
              }}
              whileHover={reducedMotion ? undefined : { y: -7, scale: 1.025 }}
            >
              <div className="mb-3 flex items-center justify-between gap-3">
                <span className="font-mono text-[0.68rem] uppercase tracking-normal opacity-90">
                  {node.label}
                </span>
                <Icon aria-hidden="true" size={16} />
              </div>
              <p className="text-sm font-semibold text-white">{node.detail}</p>
            </motion.article>
          );
        })}

        <motion.div
          className="absolute left-[36%] top-[78%] z-40 flex items-center gap-2 rounded-md border border-primary-blue/25 bg-[#05070A]/85 px-3 py-2 text-sm text-primary-blue backdrop-blur-xl"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: reducedMotion ? 0 : 0.45,
            delay: reducedMotion ? 0 : 0.62,
          }}
        >
          <Zap aria-hidden="true" size={16} />
          Design + Engineering + SEO + Analytics + Marketing
        </motion.div>

        <motion.div
          className="absolute right-[18%] top-[78%] z-40 hidden items-center gap-2 rounded-md border border-success-green/25 bg-success-green/10 px-3 py-2 text-sm text-success-green backdrop-blur-xl md:flex"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: reducedMotion ? 0 : 0.45,
            delay: reducedMotion ? 0 : 0.72,
          }}
        >
          <TrendingUp aria-hidden="true" size={16} />
          Growth loop
        </motion.div>

        {[0, 1, 2, 3, 4, 5].map((item) => (
          <span
            key={item}
            className="data-dot absolute z-10 h-2 w-2 rounded-md bg-primary-blue shadow-[0_0_18px_rgba(56,189,248,0.75)]"
            style={{
              left: `${21 + item * 10}%`,
              top: item % 2 === 0 ? "23%" : "52%",
              animationDelay: `${item * 0.34}s`,
            }}
          />
        ))}
      </motion.div>
    </div>
  );
}
