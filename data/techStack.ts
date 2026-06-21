export type TechStackGroup = {
  title: string;
  items: string[];
};

export const techStack: TechStackGroup[] = [
  {
    title: "Frontend",
    items: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
  },
  {
    title: "Backend",
    items: ["Node.js", "FastAPI", "Next.js API Routes"],
  },
  {
    title: "Database",
    items: ["PostgreSQL", "Supabase"],
  },
  {
    title: "Tracking",
    items: ["GA4", "GTM", "Meta Pixel", "Clarity"],
  },
  {
    title: "Mobile",
    items: ["Flutter", "React Native", "Push notifications"],
  },
  {
    title: "Hosting & Automation",
    items: ["Vercel", "Cloudflare", "Stripe", "Webhooks"],
  },
];
