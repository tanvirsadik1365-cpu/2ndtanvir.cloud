import { BarChart3, BriefcaseBusiness, CheckCircle2, Code2, Sprout } from "lucide-react";

import AnimatedSection from "@/components/AnimatedSection";

const reasons = [
  {
    title: "I understand design and business",
    description:
      "I do not only make things look nice. I design around leads, sales, user journeys and customer actions.",
    icon: BriefcaseBusiness,
  },
  {
    title: "I build with modern technology",
    description:
      "I use fast, scalable and reliable tools for frontend, backend, apps and tracking.",
    icon: Code2,
  },
  {
    title: "I set up the data properly",
    description: "Every important action can be tracked, measured and improved.",
    icon: BarChart3,
  },
  {
    title: "I have a team behind the work",
    description:
      "I lead the strategy and build direction, while my team supports development, design, tracking and marketing execution.",
    icon: CheckCircle2,
  },
  {
    title: "I support long-term growth",
    description:
      "After launch, I can support SEO, ads, content, reporting and conversion improvement.",
    icon: Sprout,
  },
];

export default function WhyWorkWithMe() {
  return (
    <AnimatedSection ariaLabelledby="why-title">
      <div className="mb-10 max-w-3xl">
        <p className="eyebrow mb-5">Why Work With Me</p>
        <h2 id="why-title" className="section-heading text-white">
          Premium Build Direction With Practical Growth Thinking
        </h2>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
        {reasons.map((reason) => {
          const Icon = reason.icon;

          return (
            <article key={reason.title} className="glass-panel rounded-lg p-5">
              <Icon aria-hidden="true" className="mb-6 text-primary-blue" size={23} />
              <h3 className="font-heading text-lg font-semibold text-white">{reason.title}</h3>
              <p className="mt-3 text-sm leading-6 text-muted-text">{reason.description}</p>
            </article>
          );
        })}
      </div>
    </AnimatedSection>
  );
}
