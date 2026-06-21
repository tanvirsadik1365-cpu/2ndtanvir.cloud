import AnimatedSection from "@/components/AnimatedSection";
import ProcessTimeline from "@/components/ProcessTimeline";
import { processSteps } from "@/data/process";

export default function ProcessSection() {
  return (
    <AnimatedSection id="process" ariaLabelledby="process-title">
      <div className="mb-10 max-w-3xl">
        <h2 id="process-title" className="section-heading text-white">
          My Complete Build Process
        </h2>
        <p className="mt-5 text-base leading-8 text-muted-text">
          Every project moves from business context to interface, engineering,
          tracking, launch and monthly improvement.
        </p>
      </div>
      <ProcessTimeline steps={processSteps} />
    </AnimatedSection>
  );
}
