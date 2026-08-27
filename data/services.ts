export type Service = {
  title: string;
  description: string;
  tags: string[];
};

export const services: Service[] = [
  {
    title: "Website Design & Development",
    description:
      "Clear, fast websites that work beautifully on every screen and guide visitors to act.",
    tags: ["UI/UX", "Speed", "SEO-ready"],
  },
  {
    title: "Full-Stack Web Apps",
    description:
      "Useful dashboards, customer portals and online tools that make everyday work easier.",
    tags: ["Dashboards", "Portals", "Realtime"],
  },
  {
    title: "Backend & API Systems",
    description:
      "The secure behind-the-scenes system for accounts, payments, data and connected services.",
    tags: ["Auth", "APIs", "Data"],
  },
  {
    title: "SEO & Performance",
    description:
      "A faster, search-friendly foundation that helps people and search engines understand you.",
    tags: ["Schema", "Indexing", "Performance"],
  },
  {
    title: "Tracking & Analytics",
    description:
      "See which visits, clicks, forms and campaigns create real business results.",
    tags: ["GA4", "GTM", "Pixel"],
  },
  {
    title: "Android / Business Apps",
    description:
      "Easy-to-use mobile tools for your team, customers or day-to-day operations.",
    tags: ["Mobile", "Alerts", "Operations"],
  },
];
