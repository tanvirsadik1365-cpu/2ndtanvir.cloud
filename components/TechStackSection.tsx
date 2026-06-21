import { techStack } from "@/data/techStack";
import AnimatedSection from "@/components/AnimatedSection";

export default function TechStackSection() {
  return (
    <AnimatedSection ariaLabelledby="tech-title">
      <div className="mb-10 max-w-3xl">
        <h2 id="tech-title" className="section-heading text-white">
          Modern Stack for Fast, Secure and Trackable Systems
        </h2>
        <p className="mt-5 text-base leading-8 text-muted-text">
          The stack is chosen around performance, maintainability, secure data
          flow and business visibility.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {techStack.map((group) => (
          <article key={group.title} className="glass-panel rounded-lg p-5">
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
        ))}
      </div>
    </AnimatedSection>
  );
}
