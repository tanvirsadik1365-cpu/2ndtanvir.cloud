import AnimatedSection from "@/components/AnimatedSection";
import WorkCard from "@/components/WorkCard";
import { projects } from "@/data/projects";

export default function WorkSection() {
  return (
    <AnimatedSection id="work" ariaLabelledby="work-title">
      <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div className="max-w-3xl">
          <h2 id="work-title" className="section-heading text-white">
            Business Platforms, Tracking Systems and Dashboards
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-8 text-muted-text">
            Selected examples of systems I can plan, build, connect and improve
            after launch.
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
