import { BadgeCheck, Gauge, Route } from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";
import TrackingFlow from "@/components/TrackingFlow";

const outcomes = [
  { label: "Know where good leads start", icon: Route },
  { label: "Improve campaigns with cleaner signals", icon: Gauge },
  { label: "Connect qualified leads and sales", icon: BadgeCheck },
];

export default function TrackingSection() {
  return (
    <AnimatedSection id="tracking" ariaLabelledby="tracking-title" className="story-stage stage-green">
      <div className="section-header grid gap-6 lg:grid-cols-[0.82fr_1.18fr] lg:items-end">
        <div><p className="eyebrow mb-5"><span>04</span> Full customer journey tracking</p><h2 id="tracking-title" className="section-heading text-white">See the path from first click to qualified lead and sale.</h2></div>
        <ul className="grid gap-3 sm:grid-cols-3 lg:pl-8">{outcomes.map(({ label, icon: Icon }) => <li key={label} className="flex items-start gap-2 text-sm leading-6 text-muted-text"><Icon aria-hidden="true" size={16} className="mt-1 shrink-0 text-success-green" />{label}</li>)}</ul>
      </div>
      <div className="mt-9"><TrackingFlow /></div>
    </AnimatedSection>
  );
}
