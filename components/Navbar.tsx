"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import Link from "next/link";

import { useReducedMotionPreference } from "@/lib/useReducedMotionPreference";
import Brand from "@/components/Brand";

const navItems = [
  { label: "Services", href: "/#services" },
  { label: "Work", href: "/#work" },
  { label: "Tracking", href: "/#tracking" },
  { label: "Process", href: "/#process" },
  { label: "About", href: "/#about" },
  { label: "Blog", href: "/blog" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [scrollProgress, setScrollProgress] = useState(0);
  const reducedMotion = useReducedMotionPreference();

  useEffect(() => {
    if (!isOpen) return;

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setIsOpen(false);
    }

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [isOpen]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  useEffect(() => {
    const sections = navItems
      .map(({ href }) => document.getElementById(href.split("#")[1] ?? ""))
      .filter((section): section is HTMLElement => Boolean(section));
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveSection(visible.target.id);
      },
      { rootMargin: "-28% 0px -58%", threshold: [0, 0.15, 0.4] },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let ticking = false;
    const updateProgress = () => {
      const available = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(available > 0 ? Math.min(window.scrollY / available, 1) : 0);
      ticking = false;
    };
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateProgress);
        ticking = true;
      }
    };
    updateProgress();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (process.env.NODE_ENV !== "development") return;

    const auditWidth = new URLSearchParams(window.location.search).get("responsive-audit");
    if (auditWidth) {
      const timer = window.setTimeout(() => {
        const root = document.documentElement;
        const initialScroll = root.scrollLeft;
        root.scrollLeft = 100;
        const horizontalTravel = root.scrollLeft;
        root.scrollLeft = initialScroll;
        console.info(`[responsive-audit:${auditWidth}]`, JSON.stringify({
          viewport: root.clientWidth,
          rootScrollWidth: root.scrollWidth,
          bodyScrollWidth: document.body.scrollWidth,
          horizontalTravel,
        }));
      }, 1200);
      return () => window.clearTimeout(timer);
    }

    const frames = [320, 360, 390, 414, 430].map((width) => {
      const frame = document.createElement("iframe");
      frame.src = `/?responsive-audit=${width}`;
      frame.title = `Responsive audit ${width}px`;
      frame.style.cssText = `position:fixed;left:-10000px;top:0;width:${width}px;height:896px;border:0;pointer-events:none;`;
      document.body.appendChild(frame);
      return frame;
    });

    return () => frames.forEach((frame) => frame.remove());
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#05070A]/82 shadow-[0_10px_34px_rgba(0,0,0,0.22)] backdrop-blur-xl">
      <span className="absolute inset-x-0 bottom-0 h-px origin-left bg-gradient-to-r from-primary-blue via-cyan-200 to-accent-violet" style={{ transform: `scaleX(${scrollProgress})` }} aria-hidden="true" />
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-[4.25rem] w-[calc(100%_-_28px)] max-w-[1180px] items-center justify-between sm:w-[calc(100%_-_40px)]"
      >
          <Link href="/#home" className="flex items-center gap-3" onClick={() => setIsOpen(false)}>
            <Brand />
          </Link>

        <div className="hidden items-center gap-1 rounded-lg border border-white/10 bg-white/[0.03] p-1 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={activeSection === item.href.split("#")[1] ? "location" : undefined}
              className={`rounded-md px-3 py-2 text-sm font-medium transition duration-300 hover:bg-white/[0.07] hover:text-white ${activeSection === item.href.split("#")[1] ? "bg-primary-blue/10 text-primary-blue" : "text-muted-text"}`}
            >
              {item.label}
            </Link>
          ))}
        </div>

        <Link
          href="/#contact"
          className="group hidden items-center gap-2 rounded-md border border-primary-blue/35 bg-primary-blue px-4 py-2.5 text-sm font-semibold text-[#031018] shadow-[0_0_28px_rgba(56,189,248,0.26)] transition duration-300 hover:-translate-y-0.5 hover:bg-[#7dd3fc] hover:shadow-[0_0_42px_rgba(56,189,248,0.36)] lg:inline-flex"
        >
          Start a Project
          <ArrowUpRight
            aria-hidden="true"
            size={16}
            className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </Link>

        <button
          type="button"
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
          className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-white/15 bg-white/[0.04] text-white shadow-[0_16px_34px_rgba(0,0,0,0.24)] lg:hidden"
          onClick={() => setIsOpen((value) => !value)}
        >
          {isOpen ? <X aria-hidden="true" size={20} /> : <Menu aria-hidden="true" size={20} />}
        </button>
      </nav>

      <AnimatePresence>
        {isOpen ? (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: reducedMotion ? 0 : 0.2 }}
            className="border-t border-white/10 bg-[#05070A]/96 px-3 pb-4 pt-2 shadow-[0_24px_80px_rgba(0,0,0,0.45)] backdrop-blur-2xl lg:hidden"
          >
            <div className="mx-auto grid w-[min(100%,520px)] gap-1 rounded-lg border border-white/10 bg-white/[0.035] p-2">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={activeSection === item.href.split("#")[1] ? "location" : undefined}
                  className={`rounded-md px-3 py-3 text-sm transition hover:bg-white/[0.07] hover:text-white ${activeSection === item.href.split("#")[1] ? "bg-primary-blue/10 text-primary-blue" : "text-muted-text"}`}
                  onClick={() => setIsOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/#contact"
                className="mt-2 inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-primary-blue px-4 py-3 text-sm font-semibold text-[#031018]"
                onClick={() => setIsOpen(false)}
              >
                Start a Project
                <ArrowUpRight aria-hidden="true" size={16} />
              </Link>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
