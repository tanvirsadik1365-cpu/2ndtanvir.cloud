import { ArrowRight } from "lucide-react";

import AnimatedSection from "@/components/AnimatedSection";

export default function PositioningSection() {
  return (
    <AnimatedSection ariaLabelledby="positioning-title" className="grid gap-8 lg:grid-cols-[1fr_0.8fr] lg:items-end">
      <div>
        <p className="eyebrow mb-5">Positioning</p>
        <h2 id="positioning-title" className="section-heading gradient-text">
          Most Websites Look Good. I Make Them Work Properly.
        </h2>
        <p className="mt-6 max-w-3xl text-base leading-8 text-muted-text">
          A modern website should not only look beautiful. It should load fast,
          rank on Google, track every important action, connect with ads, collect
          leads, measure conversions and support business growth. That is why I
          build every project with design, engineering, SEO, analytics and
          marketing together.
        </p>
      </div>

      <div className="rounded-lg border border-success-green/20 bg-success-green/10 p-5">
        <p className="code-label text-success-green">System outcome</p>
        <div className="mt-5 space-y-4">
          {["Traffic", "Leads", "Conversions", "Growth support"].map((item) => (
            <div key={item} className="flex items-center justify-between gap-4">
              <span className="text-sm text-white">{item}</span>
              <ArrowRight aria-hidden="true" size={16} className="text-success-green" />
            </div>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
