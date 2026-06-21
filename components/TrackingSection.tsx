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
      <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
        <div>
          <h2 id="tracking-title" className="section-heading text-white">
            Full Tracking Setup From Day One
          </h2>
          <p className="mt-6 text-base leading-8 text-muted-text">
            I connect websites with GA4, GTM, Meta Pixel, Google Ads and
            Microsoft Clarity, so businesses can see what visitors do and which
            actions turn into leads or sales.
          </p>
        </div>

        <div className="grid gap-5">
          <TrackingFlow />
          <div className="grid gap-3 sm:grid-cols-2">
            {trackingGroups.map(({ title, detail, icon: Icon }) => (
              <article key={title} className="rounded-lg border border-white/10 bg-white/[0.04] p-4">
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-md border border-primary-blue/20 bg-primary-blue/10 text-primary-blue">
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
