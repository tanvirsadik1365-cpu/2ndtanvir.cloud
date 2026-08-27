import { CheckCircle2, TrendingUp } from "lucide-react";

import AnimatedSection from "@/components/AnimatedSection";

const monthlyServices = [
  "SEO improvement",
  "Google Business Profile",
  "Google Ads",
  "Meta Ads",
  "Retargeting",
  "Monthly reporting",
];

export default function MonthlyGrowthSection() {
  return (
    <AnimatedSection ariaLabelledby="growth-title" className="py-16 md:py-20">
      <div className="grid gap-8 overflow-hidden rounded-2xl border border-primary-blue/20 bg-[linear-gradient(135deg,rgba(56,189,248,0.11),rgba(11,17,23,0.88),rgba(34,197,94,0.08))] p-6 shadow-[0_24px_70px_rgba(0,0,0,0.24)] md:p-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div>
          <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-md border border-success-green/25 bg-success-green/10 text-success-green">
            <TrendingUp aria-hidden="true" size={22} />
          </div>
          <h2 id="growth-title" className="section-heading text-white">
            Build Once. Grow Every Month.
          </h2>
          <p className="mt-6 text-base leading-8 text-muted-text">
            After launch, I support SEO, content, paid ads, reporting and
            conversion improvements so the system keeps growing.
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          {monthlyServices.map((service) => (
            <div
              key={service}
            className="flex min-h-14 items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm font-medium text-white"
            >
              <CheckCircle2 aria-hidden="true" size={16} className="shrink-0 text-success-green" />
              {service}
            </div>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
