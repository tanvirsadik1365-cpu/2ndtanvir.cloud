import { BarChart3, BriefcaseBusiness, Code2, Sprout, UsersRound, type LucideIcon } from "lucide-react";

import AnimatedSection from "@/components/AnimatedSection";

const values: { title: string; description: string; icon: LucideIcon }[] = [
  {
    title: "Business-first design",
    description: "Interfaces are shaped around clarity, trust and customer action.",
    icon: BriefcaseBusiness,
  },
  {
    title: "Modern technology",
    description: "Builds use fast, maintainable tools for web, backend and apps.",
    icon: Code2,
  },
  {
    title: "Proper tracking setup",
    description: "Important actions are connected to analytics and ad platforms.",
    icon: BarChart3,
  },
  {
    title: "Long-term growth support",
    description: "After launch, the system can keep improving through SEO and ads.",
    icon: Sprout,
  },
];

export default function AboutSection() {
  return (
    <AnimatedSection id="about" ariaLabelledby="about-title">
      <div className="grid gap-8 lg:grid-cols-[0.95fr_0.75fr] lg:items-center">
        <div>
          <p className="eyebrow mb-5">About Tanvir.cloud</p>
          <h2 id="about-title" className="section-heading text-white">
            I&apos;m Tanvir. I Build Digital Systems for Modern Businesses.
          </h2>
          <p className="section-copy">
            I work with a technical team to build websites, apps, backend
            systems, SEO setups, tracking systems and marketing campaigns for
            businesses that want more than a basic online presence.
          </p>
        </div>

        <aside className="glass-panel relative overflow-hidden rounded-2xl border-primary-blue/25 p-6 md:p-8">
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary-blue/45 to-transparent" />
          <span className="mb-6 flex h-12 w-12 items-center justify-center rounded-md border border-primary-blue/25 bg-primary-blue/10 text-primary-blue">
            <UsersRound aria-hidden="true" size={22} />
          </span>
          <p className="font-heading text-2xl font-semibold text-white">
            Founder-led direction
          </p>
          <p className="mt-2 text-base font-medium text-primary-blue">
            Team-supported execution
          </p>
          <p className="mt-5 text-sm leading-7 text-muted-text">
            One clear build direction connects the interface, engineering,
            tracking and growth work so the project does not feel stitched
            together after launch.
          </p>
        </aside>
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {values.map(({ title, description, icon: Icon }) => (
          <article key={title} className="glass-panel rounded-2xl p-6 transition duration-300 hover:-translate-y-1 hover:border-primary-blue/35">
            <Icon aria-hidden="true" className="mb-5 text-primary-blue" size={22} />
            <h3 className="font-heading text-xl font-semibold text-white">{title}</h3>
            <p className="mt-2 text-sm leading-6 text-muted-text">{description}</p>
          </article>
        ))}
      </div>
    </AnimatedSection>
  );
}
