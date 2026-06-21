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
      <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div>
          <h2 id="about-title" className="section-heading text-white">
            I&apos;m Tanvir. I Build Digital Systems for Modern Businesses.
          </h2>
          <p className="mt-6 text-base leading-8 text-muted-text">
            I work with a technical team to build websites, apps, backend
            systems, SEO setups, tracking systems and marketing campaigns for
            businesses that want more than a basic online presence.
          </p>
        </div>

        <div className="glass-panel rounded-lg p-6">
          <div className="mb-8 flex items-center gap-4">
            <span className="flex h-12 w-12 items-center justify-center rounded-md border border-primary-blue/25 bg-primary-blue/10 text-primary-blue">
              <UsersRound aria-hidden="true" size={22} />
            </span>
            <div>
              <p className="font-heading text-xl font-semibold text-white">Founder-led direction</p>
              <p className="mt-1 text-sm text-muted-text">Team-supported execution</p>
            </div>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {values.map(({ title, description, icon: Icon }) => (
              <div key={title} className="rounded-lg border border-white/10 bg-white/[0.04] p-4">
                <Icon aria-hidden="true" className="mb-4 text-primary-blue" size={20} />
                <h3 className="font-heading text-lg font-semibold text-white">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-text">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
