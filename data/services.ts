export type Service = {
  title: string;
  description: string;
  tags: string[];
};

export const services: Service[] = [
  {
    title: "Website Design & Development",
    description:
      "Premium, responsive websites built for speed, clarity and conversion.",
    tags: ["UI/UX", "Speed", "SEO-ready"],
  },
  {
    title: "Full-Stack Web Apps",
    description:
      "Dashboards, portals and business tools with secure user flows.",
    tags: ["Dashboards", "Portals", "Realtime"],
  },
  {
    title: "Backend & API Systems",
    description:
      "Reliable APIs, auth, databases, roles, webhooks and integrations.",
    tags: ["Auth", "APIs", "Data"],
  },
  {
    title: "SEO & Performance",
    description:
      "Technical SEO, schema, metadata and fast loading foundations.",
    tags: ["Schema", "Indexing", "Performance"],
  },
  {
    title: "Tracking & Analytics",
    description:
      "GA4, GTM, Meta Pixel, Ads conversions and Clarity connected cleanly.",
    tags: ["GA4", "GTM", "Pixel"],
  },
  {
    title: "Android / Business Apps",
    description:
      "Mobile and internal business apps for teams, customers and merchants.",
    tags: ["Mobile", "Alerts", "Operations"],
  },
];
