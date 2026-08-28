import { ArrowRight } from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";
import ProcessTimeline from "@/components/ProcessTimeline";
import { processSteps } from "@/data/process";

export default function ProcessSection() {
  return (
    <AnimatedSection id="process" ariaLabelledby="process-title" className="story-stage stage-blue">
      <div className="section-header"><p className="eyebrow mb-5"><span>05</span> A clear build process</p><h2 id="process-title" className="section-heading max-w-4xl text-white">From first idea to a launch you understand.</h2></div>
      <div className="mt-9"><ProcessTimeline steps={processSteps} /></div>
      <a href="#growth" className="story-link mt-8">Next: improve after launch <ArrowRight aria-hidden="true" size={16} /></a>
    </AnimatedSection>
  );
}
