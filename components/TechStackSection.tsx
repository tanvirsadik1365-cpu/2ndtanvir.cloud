import {
  BarChart3,
  CloudCog,
  Database,
  PanelsTopLeft,
  Server,
  Smartphone,
} from "lucide-react";

import { techStack } from "@/data/techStack";
import AnimatedSection from "@/components/AnimatedSection";

const stackIcons = [PanelsTopLeft, Server, Database, BarChart3, Smartphone, CloudCog];

export default function TechStackSection() {
  return (
    <AnimatedSection ariaLabelledby="tech-title">
      <div className="section-intro">
        <p className="eyebrow mb-5">Tools &amp; skills</p>
        <h2 id="tech-title" className="section-heading text-white">
          Modern Tools, Chosen for the Right Job
        </h2>
        <p className="section-copy">
          You do not need to learn these names. I select the tools that keep
          your project fast, secure, maintainable and ready to grow.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {techStack.map((group, index) => {
          const Icon = stackIcons[index];

          return (
          <article key={group.title} className="glass-panel group relative overflow-hidden rounded-2xl p-6 transition duration-300 hover:-translate-y-1 hover:border-primary-blue/35">
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary-blue/30 to-transparent" />
            <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl border border-primary-blue/20 bg-primary-blue/10 text-primary-blue">
              <Icon aria-hidden="true" size={20} />
            </div>
            <h3 className="font-heading text-xl font-semibold text-white">{group.title}</h3>
            <div className="mt-5 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <span
                  key={item}
                  className="rounded-md border border-white/10 bg-white/[0.04] px-3 py-1.5 text-sm text-muted-text"
                >
                  {item}
                </span>
              ))}
            </div>
          </article>
          );
        })}
      </div>
    </AnimatedSection>
  );
}
