import AnimatedSection from "@/components/AnimatedSection";
import WorkCard from "@/components/WorkCard";
import { projects } from "@/data/projects";

export default function WorkSection() {
  return (
    <AnimatedSection id="work" ariaLabelledby="work-title">
      <div className="section-intro">
        <div className="max-w-3xl">
          <p className="eyebrow mb-5">Representative solutions</p>
          <h2 id="work-title" className="section-heading text-white">
            Solutions I Can Build for Your Business
          </h2>
          <p className="section-copy">
            Representative project types showing how strategy, engineering,
            analytics and growth tools can work together. Scope is tailored to
            your goals, users and existing systems.
          </p>
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-3">
        {projects.map((project, index) => (
          <WorkCard key={project.title} project={project} index={index} />
        ))}
      </div>
    </AnimatedSection>
  );
}
