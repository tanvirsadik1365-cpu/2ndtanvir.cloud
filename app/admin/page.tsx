/* eslint-disable @next/next/no-html-link-for-pages */
import type { Metadata } from "next";
import AdminDashboard from "@/components/AdminDashboard";
import Brand from "@/components/Brand";

export const metadata: Metadata = { title: "Content Studio", robots: { index: false, follow: false } };
export default function AdminPage() { return <><header className="border-b border-white/10 bg-[#05070A]/90"><div className="mx-auto flex min-h-20 w-[calc(100%_-_28px)] max-w-[1180px] items-center justify-between"><a href="/"><Brand /></a><a href="/blog" className="text-sm font-semibold text-primary-blue">View blog</a></div></header><main className="mx-auto w-[calc(100%_-_28px)] max-w-[1180px] py-10 sm:py-16"><div className="mb-8"><p className="eyebrow mb-4">Tanvir.cloud CMS</p><h1 className="section-heading text-white">Content Studio</h1><p className="section-copy">Write text, attach an image or embedded video, preview the blog and export a safe backup.</p></div><AdminDashboard /></main></>; }
