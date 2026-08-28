"use client";

import { ArrowUpRight, Clock3 } from "lucide-react";
import { useEffect, useState } from "react";
import type { BlogPost } from "@/data/blogPosts";

const STORAGE_KEY = "tanvir-cloud-blog-posts";

export default function BlogIndex({ initialPosts }: { initialPosts: BlogPost[] }) {
  const [posts, setPosts] = useState(initialPosts);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]") as BlogPost[];
      queueMicrotask(() => setPosts([...saved, ...initialPosts]));
    } catch { /* Ignore damaged local drafts. */ }
  }, [initialPosts]);

  return (
    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {posts.map((post) => {
        const isPublished = initialPosts.some((item) => item.slug === post.slug);
        const body = (
          <>
            <div className="relative flex aspect-[16/9] items-end overflow-hidden border-b border-white/10 bg-[radial-gradient(circle_at_20%_20%,rgba(56,189,248,0.3),transparent_40%),radial-gradient(circle_at_85%_20%,rgba(139,92,246,0.3),transparent_38%),#0a1119] p-5">
              {/* eslint-disable-next-line @next/next/no-img-element -- user-authored remote CMS URL */}
              {post.image ? <img src={post.image} alt="" className="absolute inset-0 h-full w-full object-cover opacity-60" /> : null}
              <span className="relative rounded-md border border-white/15 bg-black/45 px-3 py-1.5 font-mono text-xs text-sky-200 backdrop-blur">{post.category}</span>
            </div>
            <div className="flex flex-1 flex-col p-6">
              <div className="flex items-center gap-2 text-xs text-muted-text"><Clock3 size={14} />{new Date(post.publishedAt).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}</div>
              <h2 className="mt-4 font-heading text-2xl font-semibold leading-tight text-white">{post.title}</h2>
              <p className="mt-3 flex-1 text-sm leading-7 text-muted-text">{post.excerpt}</p>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary-blue">{isPublished ? "Read article" : "Local preview"}<ArrowUpRight size={16} /></span>
            </div>
          </>
        );
        return isPublished ? <a key={post.slug} href={`/blog/${post.slug}`} className="glass-panel group flex flex-col overflow-hidden rounded-2xl transition hover:-translate-y-1 hover:border-primary-blue/35">{body}</a> : <article key={post.slug} className="glass-panel flex flex-col overflow-hidden rounded-2xl">{body}</article>;
      })}
    </div>
  );
}
