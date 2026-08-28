import { ArrowRight, CheckCircle2, ShoppingBag, TrendingUp, type LucideIcon, Workflow } from "lucide-react";
import type { Project } from "@/data/projects";

const visuals: { icon: LucideIcon; label: string; metrics: string[] }[] = [
  { icon: ShoppingBag, label: "Direct orders", metrics: ["Menu", "Checkout", "Orders"] },
  { icon: TrendingUp, label: "Lead growth", metrics: ["Search", "Landing", "Enquiry"] },
  { icon: Workflow, label: "Live operations", metrics: ["Team", "Data", "Reports"] },
];

export default function WorkCard({ project, index }: { project: Project; index: number }) {
  const visual = visuals[index] ?? visuals[0];
  const Icon = visual.icon;
  return (
    <article className={`work-story ${index === 0 ? "lg:col-span-2 lg:grid lg:grid-cols-[0.9fr_1.1fr]" : ""}`}>
      <div className="work-visual">
        <div className="flex items-center justify-between"><span className="inline-flex items-center gap-2 text-sm font-semibold text-white"><Icon aria-hidden="true" size={18} className="text-primary-blue" />{visual.label}</span><span className="signal-dot" /></div>
        <div className="mt-8 grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-1.5 sm:gap-2">{visual.metrics.map((metric, metricIndex) => <div key={metric} className="contents"><span className="work-metric min-w-0">{metric}</span>{metricIndex < visual.metrics.length - 1 ? <ArrowRight aria-hidden="true" size={14} className="shrink-0 text-primary-blue/60" /> : null}</div>)}</div>
        <div className="mt-7 h-2 overflow-hidden rounded-full bg-white/[0.06]"><div className="h-full w-[78%] rounded-full bg-gradient-to-r from-primary-blue via-blue-400 to-accent-violet shadow-[0_0_18px_rgba(56,189,248,0.4)]" /></div>
      </div>
      <div className="p-6 sm:p-8"><p className="font-mono text-[0.68rem] uppercase tracking-[0.15em] text-primary-blue">Example solution {String(index + 1).padStart(2, "0")}</p><h3 className="mt-3 font-heading text-2xl font-semibold text-white">{project.title}</h3><div className="mt-6 grid gap-5 sm:grid-cols-2"><div><p className="text-xs font-semibold uppercase tracking-wider text-muted-text">The gap</p><p className="mt-2 text-sm leading-6 text-[#C5D0DD]">{project.description}</p></div><div><p className="text-xs font-semibold uppercase tracking-wider text-muted-text">What becomes clear</p><p className="mt-2 inline-flex items-start gap-2 text-sm leading-6 text-success-green"><CheckCircle2 aria-hidden="true" size={16} className="mt-1 shrink-0" />{project.signal}</p></div></div><ul className="mt-6 flex flex-wrap gap-2">{project.built.map((item) => <li key={item} className="quiet-chip">{item}</li>)}</ul></div>
    </article>
  );
}
