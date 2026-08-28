/* eslint-disable @next/next/no-html-link-for-pages */
import type { Metadata } from "next";
import BlogIndex from "@/components/BlogIndex";
import Brand from "@/components/Brand";
import Footer from "@/components/Footer";
import { blogPosts } from "@/data/blogPosts";

export const metadata: Metadata = {
  title: "Web Development, SEO & Analytics Insights",
  description: "Practical articles about high-performing websites, technical SEO, conversion tracking, apps and digital growth systems.",
  alternates: { canonical: "/blog" },
  openGraph: { title: "Tanvir.cloud Insights", description: "Practical ideas for building, measuring and growing better digital systems.", url: "/blog", type: "website" },
};

export default function BlogPage() {
  return <>
    <header className="border-b border-white/10 bg-[#05070A]/90"><div className="mx-auto flex min-h-20 w-[calc(100%_-_28px)] max-w-[1180px] items-center justify-between gap-4"><a href="/" className="min-w-0 shrink-0"><Brand /></a><nav className="flex shrink-0 items-center gap-3"><a href="/" className="hidden text-sm text-muted-text hover:text-white sm:inline">Home</a><a href="/#contact" className="inline-flex min-h-10 items-center justify-center rounded-lg bg-primary-blue px-3 py-2 text-xs font-bold text-[#031018] sm:px-4 sm:text-sm">Start project</a></nav></div></header>
    <main id="main-content">
      <section className="section-shell !pt-20" aria-labelledby="blog-title">
        <div className="section-intro max-w-4xl"><p className="eyebrow mb-5">Ideas for measurable growth</p><h1 id="blog-title" className="section-heading text-white">Build Better. Measure Clearly. Grow Intentionally.</h1><p className="section-copy">Practical guides for business owners who want digital systems that look credible, work smoothly and create useful results.</p></div>
        <BlogIndex initialPosts={blogPosts} />
      </section>
    </main><Footer />
  </>;
}
