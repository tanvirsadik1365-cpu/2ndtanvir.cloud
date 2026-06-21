import AnimatedSection from "@/components/AnimatedSection";
import { ArrowRight, CheckCircle2, TriangleAlert } from "lucide-react";

const problems = ["Slow pages", "Missing tracking", "Weak SEO", "No conversion data"];

const systemItems = [
  "Fast website",
  "Backend system",
  "SEO foundation",
  "Tracking and analytics",
  "Ads and growth support",
];

const flow = ["Website", "Backend", "Tracking", "Analytics", "Growth"];

export default function ProblemSection() {
  return (
    <AnimatedSection
      ariaLabelledby="problem-title"
      className="grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr]"
    >
      <div className="max-w-2xl">
        <h2 id="problem-title" className="section-heading text-white">
          Most Websites Look Good. Few Actually Work Properly.
        </h2>
        <p className="mt-6 text-base leading-8 text-muted-text">
          Many websites look fine, but they do not load fast, rank well, track
          actions or connect with ads. I build the full system behind the
          website, so businesses can measure, improve and grow.
        </p>

        <div className="mt-8 flex flex-wrap gap-2">
          {flow.map((item, index) => (
            <span key={item} className="inline-flex items-center gap-2 rounded-md border border-white/10 bg-white/[0.04] px-3 py-2 text-sm text-white">
              {item}
              {index < flow.length - 1 ? <ArrowRight aria-hidden="true" size={14} className="text-primary-blue" /> : null}
            </span>
          ))}
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <article className="glass-panel rounded-lg p-5">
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
              <div key={item} className="rounded-md border border-white/10 bg-white/[0.035] px-3 py-3 text-sm text-muted-text">
                {item}
              </div>
            ))}
          </div>
        </article>

        <article className="glass-panel rounded-lg border-primary-blue/25 p-5 shadow-[0_0_58px_rgba(56,189,248,0.1)]">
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
