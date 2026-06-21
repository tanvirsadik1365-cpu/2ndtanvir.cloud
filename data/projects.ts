export type Project = {
  title: string;
  description: string;
  built: string[];
  signal: string;
};

export const projects: Project[] = [
  {
    title: "Restaurant Direct Ordering Platform",
    description:
      "A direct ordering system with menu, checkout, payments, dashboard and conversion tracking.",
    built: [
      "Website + ordering flow",
      "Stripe payment setup",
      "Order dashboard",
      "GA4, GTM and Pixel",
    ],
    signal: "Orders and conversions connected",
  },
  {
    title: "Business Website with SEO & Tracking",
    description:
      "A fast business website structured for search visibility, lead tracking and ad signals.",
    built: [
      "Responsive interface",
      "SEO metadata + schema",
      "Lead event tracking",
      "Clarity + Ads setup",
    ],
    signal: "Lead actions visible from day one",
  },
  {
    title: "Real-Time Business Dashboard",
    description:
      "A secure dashboard with backend APIs, roles, database structure and live reporting views.",
    built: [
      "Admin workspace",
      "Role-based access",
      "API + database",
      "Live reports",
    ],
    signal: "Operational data in one workspace",
  },
];
