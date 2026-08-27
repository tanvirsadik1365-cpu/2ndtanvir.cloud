import { BarChart3, MousePointerClick, RadioTower, Target, type LucideIcon } from "lucide-react";

import AnimatedSection from "@/components/AnimatedSection";
import TrackingFlow from "@/components/TrackingFlow";

const trackingGroups: { title: string; detail: string; icon: LucideIcon }[] = [
  { title: "Analytics", detail: "GA4, Clarity, reports", icon: BarChart3 },
  { title: "Ad Tracking", detail: "Meta Pixel, Google Ads, conversions", icon: Target },
  { title: "User Actions", detail: "Clicks, forms, calls, WhatsApp", icon: MousePointerClick },
  { title: "Advanced", detail: "Server-side tracking, custom events", icon: RadioTower },
];

export default function TrackingSection() {
  return (
    <AnimatedSection id="tracking" ariaLabelledby="tracking-title">
      <div className="grid gap-8 md:gap-10">
        <div className="max-w-3xl">
          <p className="eyebrow mb-5">Measurement infrastructure</p>
          <h2 id="tracking-title" className="section-heading text-white">
            Know Which Actions Create Leads and Sales
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-8 text-muted-text">
            A clean measurement layer connects important website actions to the
            platforms your business uses, making performance easier to understand
            and improve.
          </p>
        </div>

        <div className="grid gap-4 md:gap-5">
          <TrackingFlow />
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {trackingGroups.map(({ title, detail, icon: Icon }) => (
              <article key={title} className="rounded-xl border border-white/10 bg-white/[0.035] p-5 transition duration-300 hover:border-primary-blue/30 hover:bg-primary-blue/[0.06]">
                <div className="mb-5 flex h-10 w-10 items-center justify-center rounded-lg border border-primary-blue/20 bg-primary-blue/10 text-primary-blue">
                  <Icon aria-hidden="true" size={18} />
                </div>
                <h3 className="font-heading text-lg font-semibold text-white">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-text">{detail}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
