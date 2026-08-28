/* eslint-disable @next/next/no-html-link-for-pages */
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Brand from "@/components/Brand";
import Footer from "@/components/Footer";
import { blogPosts, getBlogPost } from "@/data/blogPosts";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() { return blogPosts.map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getBlogPost((await params).slug);
  if (!post) return {};
  return { title: post.title, description: post.excerpt, alternates: { canonical: `/blog/${post.slug}` }, openGraph: { title: post.title, description: post.excerpt, url: `/blog/${post.slug}`, type: "article", publishedTime: post.publishedAt } };
}

export default async function BlogPostPage({ params }: Props) {
  const post = getBlogPost((await params).slug); if (!post) notFound();
  const jsonLd = { "@context": "https://schema.org", "@type": "BlogPosting", headline: post.title, description: post.excerpt, datePublished: post.publishedAt, author: { "@type": "Person", name: "Tanvir" }, publisher: { "@type": "Organization", name: "Tanvir.cloud" }, mainEntityOfPage: `https://tanvir.cloud/blog/${post.slug}` };
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    <header className="border-b border-white/10 bg-[#05070A]/90"><div className="mx-auto flex min-h-20 w-[calc(100%_-_28px)] max-w-[900px] items-center justify-between"><a href="/"><Brand /></a><a href="/blog" className="text-sm font-semibold text-primary-blue">All articles</a></div></header>
    <main><article className="section-shell !max-w-[900px] !pt-20"><p className="eyebrow mb-6">{post.category}</p><h1 className="section-heading max-w-4xl text-white">{post.title}</h1><p className="mt-5 text-sm text-muted-text">Published {new Date(post.publishedAt).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}</p><p className="mt-7 border-l-2 border-primary-blue bg-primary-blue/[0.07] p-5 text-lg leading-8 text-sky-100">{post.excerpt}</p>{post.video ? <iframe className="mt-8 aspect-video w-full rounded-2xl" src={post.video} title={post.title} allowFullScreen /> : null}<div className="prose-content mt-10">{post.content.split("\n\n").map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div><div className="mt-14 rounded-2xl border border-primary-blue/20 bg-primary-blue/[0.08] p-7"><h2 className="font-heading text-2xl font-semibold text-white">Need this built properly?</h2><p className="mt-3 text-muted-text">Let’s turn the idea into a fast, measurable system for your business.</p><a href="/#contact" className="primary-button mt-6">Discuss your project</a></div></article></main><Footer /></>;
}
