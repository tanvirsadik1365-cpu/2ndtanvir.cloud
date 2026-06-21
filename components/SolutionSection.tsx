import AnimatedSection from "@/components/AnimatedSection";
import SolutionSystem3D from "@/components/SolutionSystem3D";

export default function SolutionSection() {
  return (
    <AnimatedSection ariaLabelledby="solution-title" className="py-0">
      <div className="relative overflow-hidden rounded-lg border border-white/10 bg-[linear-gradient(135deg,rgba(56,189,248,0.1),rgba(11,17,23,0.9)_42%,rgba(139,92,246,0.09))] p-4 shadow-[0_32px_110px_rgba(0,0,0,0.38)] md:p-6">
        <div className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-primary-blue/60 to-transparent" />
        <div className="grid gap-8 p-2 md:p-4 lg:grid-cols-[0.72fr_1.28fr] lg:items-center">
          <div>
            <p className="eyebrow mb-5">Solution</p>
            <h2 id="solution-title" className="section-heading text-white">
              I Build the Full System
            </h2>
            <p className="mt-6 text-base leading-8 text-muted-text">
              I bring design, development, SEO, tracking and digital marketing
              together. With my team, I create websites and apps that look
              premium, work securely, load fast, connect with business tools and
              give clear data for better decisions.
            </p>
            <div className="mt-8 rounded-lg border border-success-green/20 bg-success-green/10 p-4">
              <p className="code-label text-success-green">Formula</p>
              <p className="mt-3 font-heading text-xl font-semibold text-white">
                Design + Engineering + SEO + Analytics + Marketing
              </p>
              <p className="mt-3 text-sm leading-6 text-muted-text">
                The result is not only a website. It is a connected operating
                system for leads, sales, reporting and long-term growth.
              </p>
            </div>
          </div>

          <SolutionSystem3D />
        </div>
      </div>
    </AnimatedSection>
  );
}
