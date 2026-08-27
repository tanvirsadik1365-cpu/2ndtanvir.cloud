import AnimatedSection from "@/components/AnimatedSection";
import ProcessTimeline from "@/components/ProcessTimeline";
import { processSteps } from "@/data/process";

export default function ProcessSection() {
  return (
    <AnimatedSection id="process" ariaLabelledby="process-title">
      <div className="section-intro">
        <p className="eyebrow mb-5">How projects move</p>
        <h2 id="process-title" className="section-heading text-white">
          A Clear Process, Without the Confusion
        </h2>
        <p className="section-copy">
          You always know what is happening, why it matters and what comes next—from
          the first conversation to launch and ongoing improvement.
        </p>
      </div>
      <ProcessTimeline steps={processSteps} />
    </AnimatedSection>
  );
}
