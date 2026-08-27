import AnimatedSection from "@/components/AnimatedSection";
import { CheckCircle2, TriangleAlert } from "lucide-react";

const problems = ["Slow pages", "Missing tracking", "Weak SEO", "No conversion data"];

const systemItems = [
  "Fast website",
  "Backend system",
  "SEO foundation",
  "Tracking and analytics",
  "Ads and growth support",
];

const capabilities = ["Website", "Backend", "Tracking", "Analytics"];

export default function ProblemSection() {
  return (
    <AnimatedSection
      ariaLabelledby="problem-title"
      className="grid items-start gap-10 lg:grid-cols-[0.86fr_1.14fr]"
    >
      <div className="max-w-2xl">
        <p className="eyebrow mb-5">The challenge</p>
        <h2 id="problem-title" className="section-heading text-white">
          A Good-Looking Website Is Only the Start.
        </h2>
        <p className="section-copy">
          Your website should explain your value, load quickly and turn visits
          into useful actions. I connect the design, technology, search setup
          and measurement so every part has a clear job.
        </p>

        <div className="mt-8 flex flex-wrap gap-2">
          {capabilities.map((item) => (
            <span key={item} className="rounded-md border border-white/10 bg-white/[0.04] px-3 py-2 text-sm font-medium text-white">
              {item}
            </span>
          ))}
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <article className="surface-card p-5 sm:p-6">
          <div className="mb-6 flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-md border border-accent-violet/25 bg-accent-violet/10 text-accent-violet">
              <TriangleAlert aria-hidden="true" size={18} />
            </span>
            <h3 className="font-heading text-xl font-semibold text-white">
              Common Website Problems
            </h3>
          </div>
          <div className="grid gap-3">
            {problems.map((item) => (
              <div key={item} className="rounded-md border border-white/10 bg-[#0b1117]/70 px-3 py-3 text-sm text-muted-text">
                {item}
              </div>
            ))}
          </div>
        </article>

        <article className="glass-panel rounded-2xl border-success-green/30 bg-[linear-gradient(180deg,rgba(34,197,94,0.1),rgba(7,12,18,0.94))] p-5 shadow-[0_0_64px_rgba(34,197,94,0.1)] sm:p-6">
          <div className="mb-6 flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-md border border-success-green/25 bg-success-green/10 text-success-green">
              <CheckCircle2 aria-hidden="true" size={18} />
            </span>
            <h3 className="font-heading text-xl font-semibold text-white">
              Complete Digital System
            </h3>
          </div>
          <div className="grid gap-3">
            {systemItems.map((item) => (
              <div key={item} className="rounded-md border border-success-green/15 bg-success-green/[0.07] px-3 py-3 text-sm text-white">
                {item}
              </div>
            ))}
          </div>
        </article>
      </div>
    </AnimatedSection>
  );
}
