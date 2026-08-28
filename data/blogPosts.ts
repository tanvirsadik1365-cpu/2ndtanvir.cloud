export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  publishedAt: string;
  image?: string;
  video?: string;
};

export const blogPosts: BlogPost[] = [
  {
    slug: "what-a-growth-ready-website-needs",
    title: "What a Growth-Ready Website Actually Needs",
    excerpt: "A practical checklist for turning a polished website into a measurable system that creates enquiries.",
    category: "Web Strategy",
    publishedAt: "2026-08-28",
    content: "A good-looking website is only the starting point. A growth-ready website connects a clear promise, a focused customer journey, fast performance and accurate measurement.\n\nEvery page should answer three questions quickly: who is this for, what outcome can they expect, and what should they do next? When those answers are buried, attention disappears.\n\nStrong tracking completes the system. Form submissions, calls, WhatsApp clicks and qualified leads should be measured so future decisions are based on evidence rather than guesswork.",
  },
  {
    slug: "seo-and-conversion-design-work-together",
    title: "Why SEO and Conversion Design Must Work Together",
    excerpt: "Ranking is useful only when the right visitor understands your offer and takes the next step.",
    category: "SEO",
    publishedAt: "2026-08-21",
    content: "SEO brings relevant people to a page. Conversion design helps those people understand, trust and act. Treating them as separate projects creates avoidable gaps.\n\nSearch intent should shape the headline, supporting proof and page structure. Clear internal links then help both visitors and search engines understand how your expertise fits together.\n\nThe best result is not traffic alone. It is qualified traffic moving through a fast, credible and measurable journey.",
  },
  {
    slug: "tracking-before-running-ads",
    title: "Set Up These Tracking Signals Before Running Ads",
    excerpt: "The essential measurement layer to install before spending money on Google or Meta campaigns.",
    category: "Analytics",
    publishedAt: "2026-08-14",
    content: "Advertising without reliable conversion tracking makes optimization difficult. Start by defining the actions that represent real business value.\n\nTrack successful forms, phone calls, WhatsApp conversations and important booking steps. Test every event and keep naming consistent across analytics and advertising platforms.\n\nOnce clean signals are flowing, campaign decisions become clearer and your budget can move toward the messages and audiences that create results.",
  },
];

export function getBlogPost(slug: string) {
  return blogPosts.find((post) => post.slug === slug);
}
