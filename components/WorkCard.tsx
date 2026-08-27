import { CheckCircle2 } from "lucide-react";

import type { Project } from "@/data/projects";

type WorkCardProps = {
  project: Project;
  index: number;
};

export default function WorkCard({ project, index }: WorkCardProps) {
  return (
    <article className="group glass-panel flex overflow-hidden rounded-2xl transition duration-300 hover:-translate-y-1 hover:border-accent-violet/35 hover:shadow-[0_0_46px_rgba(139,92,246,0.12)]">
      <div className="flex w-full flex-col">
      <div className="relative min-h-40 border-b border-white/10 bg-[linear-gradient(135deg,rgba(56,189,248,0.14),rgba(139,92,246,0.1),rgba(34,197,94,0.06))] p-5">
        <div className="mb-4 flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-md bg-success-green" />
          <span className="h-2.5 w-2.5 rounded-md bg-primary-blue" />
          <span className="h-2.5 w-2.5 rounded-md bg-accent-violet" />
        </div>
        <div className="space-y-3">
          <div className="h-3 w-3/4 rounded-md bg-white/[0.28]" />
          <div className="h-3 w-1/2 rounded-md bg-white/[0.16]" />
          <div className="grid grid-cols-3 gap-2 pt-4">
            <div className="h-14 rounded-md border border-white/10 bg-white/10" />
            <div className="h-14 rounded-md border border-white/10 bg-white/[0.07]" />
            <div className="h-14 rounded-md border border-white/10 bg-white/10" />
          </div>
        </div>
        <span className="absolute right-5 top-5 rounded-md border border-white/10 bg-[#05070A]/70 px-2.5 py-1 font-mono text-xs text-primary-blue">
          Solution {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-heading text-xl font-semibold text-white">{project.title}</h3>
        <p className="mt-3 text-sm leading-6 text-muted-text">{project.description}</p>
        <p className="mt-5 rounded-md border border-success-green/20 bg-success-green/10 px-3 py-2 text-sm font-medium text-success-green">
          {project.signal}
        </p>
        <div className="mt-5 flex flex-wrap gap-2">
          {project.built.map((item) => (
            <div key={item} className="inline-flex items-center gap-2 rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1.5 text-xs font-medium text-muted-text">
              <CheckCircle2 aria-hidden="true" size={14} className="shrink-0 text-primary-blue" />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>
      </div>
    </article>
  );
}
