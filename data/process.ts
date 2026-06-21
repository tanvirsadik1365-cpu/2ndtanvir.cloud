export type ProcessStep = {
  title: string;
  description: string;
};

export const processSteps: ProcessStep[] = [
  {
    title: "Strategy",
    description:
      "Clarify the business, goals, audience, offers and required system pieces.",
  },
  {
    title: "UX & Interface",
    description:
      "Shape a clean interface that helps visitors understand and act quickly.",
  },
  {
    title: "Frontend Build",
    description:
      "Build a fast, responsive experience with polished interactions.",
  },
  {
    title: "Backend System",
    description:
      "Connect APIs, databases, authentication, dashboards and integrations.",
  },
  {
    title: "SEO & Tracking",
    description:
      "Set up SEO foundations, GA4, GTM, Pixel, Ads events and Clarity.",
  },
  {
    title: "Launch & Growth",
    description:
      "Launch cleanly, then improve traffic, reporting and conversions over time.",
  },
];
