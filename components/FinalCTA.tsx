import { ArrowUpRight, SearchCheck } from "lucide-react";

import AnimatedSection from "@/components/AnimatedSection";

export default function FinalCTA() {
  return (
    <AnimatedSection id="contact" ariaLabelledby="cta-title" className="pb-20">
      <div className="relative overflow-hidden rounded-lg border border-primary-blue/25 bg-[linear-gradient(135deg,rgba(56,189,248,0.15),rgba(139,92,246,0.1),rgba(5,7,10,0.94))] p-6 shadow-[0_0_90px_rgba(56,189,248,0.1)] md:p-10">
        <div className="pointer-events-none absolute right-0 top-0 h-72 w-72 translate-x-1/3 -translate-y-1/3 rounded-[48%] bg-primary-blue/15 blur-3xl" />
        <div className="relative z-10 max-w-3xl">
          <h2 id="cta-title" className="section-heading text-white">
            Ready to Build a Website That Actually Works?
          </h2>
          <p className="mt-6 text-base leading-8 text-muted-text">
            From websites and apps to SEO, tracking and marketing, I can help you
            build a system that looks premium and performs properly.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="mailto:hello@tanvir.cloud?subject=Project%20Inquiry%20for%20Tanvir.cloud"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-primary-blue px-5 py-3 text-sm font-semibold text-[#031018] transition hover:-translate-y-0.5 hover:bg-[#7dd3fc]"
            >
              Start Your Project
              <ArrowUpRight aria-hidden="true" size={17} />
            </a>
            <a
              href="mailto:hello@tanvir.cloud?subject=Free%20Website%20Review"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:border-primary-blue/45 hover:bg-primary-blue/10"
            >
              Get a Free Website Review
              <SearchCheck aria-hidden="true" size={17} />
            </a>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
