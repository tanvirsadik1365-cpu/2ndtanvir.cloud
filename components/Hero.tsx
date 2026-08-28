"use client";

import { motion, type Variants } from "framer-motion";
import { ArrowRight, CalendarCheck, MapPin, PlayCircle } from "lucide-react";

import FloatingDashboard from "@/components/FloatingDashboard";
import { useReducedMotionPreference } from "@/lib/useReducedMotionPreference";

const journey = ["Search / Ads", "Website", "Lead", "Sale", "Better decisions"];

export default function Hero() {
  const reducedMotion = useReducedMotionPreference();
  const container: Variants = { hidden: {}, visible: { transition: { staggerChildren: reducedMotion ? 0 : 0.08 } } };
  const item: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: reducedMotion ? 0 : 0.55, ease: [0.22, 1, 0.36, 1] } },
  };

  return (
    <section id="home" aria-labelledby="hero-title" className="hero-scene relative overflow-hidden pt-24 sm:pt-28">
      <div className="rgb-orb rgb-orb-blue -left-48 top-16" />
      <div className="rgb-orb rgb-orb-violet -right-56 top-24" />
      <div className="pointer-events-none absolute inset-x-0 top-16 h-px bg-[linear-gradient(90deg,transparent,rgba(56,189,248,0.45),transparent)]" />

      <div className="mx-auto grid w-[calc(100%_-_28px)] max-w-[1180px] items-center gap-9 pb-10 sm:w-[calc(100%_-_40px)] sm:pb-12 lg:grid-cols-[minmax(0,0.98fr)_minmax(0,1.02fr)] lg:gap-8">
        <motion.div variants={container} initial={reducedMotion ? false : "hidden"} animate="visible" className="relative z-10 min-w-0">
          <motion.p variants={item} className="eyebrow mb-6"><MapPin aria-hidden="true" size={13} /> London web, SEO &amp; tracking studio</motion.p>
          <motion.h1 id="hero-title" variants={item} className="max-w-3xl text-balance font-heading text-[clamp(2.75rem,7vw,5.25rem)] font-bold leading-[0.98] tracking-[-0.055em] text-white lg:text-[clamp(3.25rem,5vw,4.5rem)]">
            Get found. <span className="gradient-text">Win trust.</span> Know what turns visitors into customers.
          </motion.h1>
          <motion.p variants={item} className="mt-5 max-w-2xl text-pretty text-base leading-8 text-[#B9C8D8] sm:mt-6 sm:text-lg">
            I build fast websites and useful business tools, improve how you appear in search, and track the journey from first click to lead or sale.
          </motion.p>

          <motion.ol variants={item} className="journey-strip mt-6 sm:mt-7" aria-label="Customer growth journey">
            {journey.map((step, index) => (
              <li key={step} className="flex items-center gap-2">
                <span>{step}</span>
                {index < journey.length - 1 ? <ArrowRight aria-hidden="true" size={14} className="text-primary-blue/60" /> : null}
              </li>
            ))}
          </motion.ol>

          <motion.div variants={item} className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row">
            <a href="#work" className="primary-button group"><PlayCircle aria-hidden="true" size={18} /> See example solutions <ArrowRight aria-hidden="true" size={16} className="transition-transform group-hover:translate-x-1" /></a>
            <a href="#contact" className="secondary-button"><CalendarCheck aria-hidden="true" size={18} /> Tell me about your project</a>
          </motion.div>
        </motion.div>

        <div className="relative z-10 min-w-0">
          <div className="absolute -inset-16 -z-10 bg-[radial-gradient(circle_at_center,rgba(56,189,248,0.22),transparent_58%)] blur-2xl" />
          <FloatingDashboard />
        </div>
      </div>
      <div className="story-thread"><span>Start with the gap</span><ArrowRight aria-hidden="true" size={15} className="rotate-90" /></div>
    </section>
  );
}
