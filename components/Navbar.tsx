"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useState } from "react";

import { useReducedMotionPreference } from "@/lib/useReducedMotionPreference";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Tracking", href: "#tracking" },
  { label: "Process", href: "#process" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const reducedMotion = useReducedMotionPreference();

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#05070A]/82 shadow-[0_10px_34px_rgba(0,0,0,0.22)] backdrop-blur-xl">
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-[4.25rem] w-[calc(100%_-_24px)] max-w-[1200px] items-center justify-between"
      >
        <a href="#home" className="flex items-center gap-3" onClick={() => setIsOpen(false)}>
          <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-primary-blue/35 bg-primary-blue/10 font-heading text-sm font-bold text-primary-blue shadow-[0_0_28px_rgba(56,189,248,0.16)]">
            T
          </span>
          <span className="font-heading text-base font-bold text-white">Tanvir.cloud</span>
        </a>

        <div className="hidden items-center gap-1 rounded-lg border border-white/10 bg-white/[0.03] p-1 lg:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-md px-3 py-2 text-sm font-medium text-muted-text transition duration-300 hover:bg-white/[0.07] hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </div>

        <a
          href="#contact"
          className="group hidden items-center gap-2 rounded-md border border-primary-blue/35 bg-primary-blue px-4 py-2.5 text-sm font-semibold text-[#031018] shadow-[0_0_28px_rgba(56,189,248,0.26)] transition duration-300 hover:-translate-y-0.5 hover:bg-[#7dd3fc] hover:shadow-[0_0_42px_rgba(56,189,248,0.36)] lg:inline-flex"
        >
          Start a Project
          <ArrowUpRight
            aria-hidden="true"
            size={16}
            className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </a>

        <button
          type="button"
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isOpen}
          className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-white/15 bg-white/[0.04] text-white shadow-[0_16px_34px_rgba(0,0,0,0.24)] lg:hidden"
          onClick={() => setIsOpen((value) => !value)}
        >
          {isOpen ? <X aria-hidden="true" size={20} /> : <Menu aria-hidden="true" size={20} />}
        </button>
      </nav>

      <AnimatePresence>
        {isOpen ? (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: reducedMotion ? 0 : 0.2 }}
            className="border-t border-white/10 bg-[#05070A]/96 px-3 pb-4 pt-2 shadow-[0_24px_80px_rgba(0,0,0,0.45)] backdrop-blur-2xl lg:hidden"
          >
            <div className="mx-auto grid w-[min(100%,520px)] gap-1 rounded-lg border border-white/10 bg-white/[0.035] p-2">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="rounded-md px-3 py-3 text-sm text-muted-text transition hover:bg-white/[0.07] hover:text-white"
                  onClick={() => setIsOpen(false)}
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#contact"
                className="mt-2 inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-primary-blue px-4 py-3 text-sm font-semibold text-[#031018]"
                onClick={() => setIsOpen(false)}
              >
                Start a Project
                <ArrowUpRight aria-hidden="true" size={16} />
              </a>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
