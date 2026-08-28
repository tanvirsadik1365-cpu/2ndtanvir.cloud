import { ArrowRight } from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";
import WorkCard from "@/components/WorkCard";
import { projects } from "@/data/projects";

export default function WorkSection() {
  return (
    <AnimatedSection id="work" ariaLabelledby="work-title" className="story-stage stage-blue">
      <div className="section-header"><p className="eyebrow mb-5"><span>03</span> Example solutions</p><h2 id="work-title" className="section-heading max-w-4xl text-white">What a connected digital system looks like in a real business.</h2></div>
      <div className="mt-9 grid gap-5 lg:grid-cols-2">{projects.map((project, index) => <WorkCard key={project.title} project={project} index={index} />)}</div>
      <a href="#tracking" className="story-link mt-8">Next: understand what customers do <ArrowRight aria-hidden="true" size={16} /></a>
    </AnimatedSection>
  );
}
