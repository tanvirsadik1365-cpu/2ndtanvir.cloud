import { ArrowDown, ArrowRight, CircleAlert, MousePointerClick, SearchX, SignalLow, Smartphone } from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";

const signals = [
  { label: "Hard to find on Google", icon: SearchX },
  { label: "Slow or confusing on mobile", icon: Smartphone },
  { label: "Leads are not captured", icon: MousePointerClick },
  { label: "Ads cannot see real results", icon: SignalLow },
];

export default function ProblemSection() {
  return (
    <AnimatedSection ariaLabelledby="problem-title" className="story-stage stage-coral grid items-center gap-10 lg:grid-cols-[0.88fr_1.12fr]">
      <div className="max-w-2xl">
        <p className="eyebrow mb-5"><span>01</span> Where growth gets lost</p>
        <h2 id="problem-title" className="section-heading text-white">Traffic means little if people leave, hesitate or disappear from your reports.</h2>
        <ul className="mt-7 grid gap-1" aria-label="Common website growth problems">
          {signals.map(({ label, icon: Icon }) => (
            <li key={label} className="open-row"><span className="open-row-icon"><Icon aria-hidden="true" size={18} /></span><span>{label}</span></li>
          ))}
        </ul>
      </div>

      <div className="gloss-panel relative overflow-hidden p-6 sm:p-8">
        <div className="rgb-orb rgb-orb-rose -right-32 -top-32" />
        <div className="relative">
          <div className="mb-7 flex items-center justify-between"><span className="inline-flex items-center gap-2 text-sm font-semibold text-red-200"><CircleAlert size={17} /> Disconnected journey</span><span className="signal-dot signal-dot-red" /></div>
          <div className="grid gap-3 sm:grid-cols-[1fr_auto_1fr_auto_1fr] sm:items-center">
            {['Visitor', 'Website', 'Enquiry'].map((step, index) => (
              <div key={step} className="contents">
                <div className="journey-node"><span className="font-mono text-[0.68rem] text-primary-blue">0{index + 1}</span><strong>{step}</strong><small>{index === 0 ? 'Source unclear' : index === 1 ? 'Action unmeasured' : 'Value unknown'}</small></div>
                {index < 2 ? <ArrowDown aria-hidden="true" size={18} className="mx-auto text-red-300/70 sm:-rotate-90" /> : null}
              </div>
            ))}
          </div>
          <div className="mt-7 border-t border-white/10 pt-5 text-center font-heading text-lg font-semibold text-white">The fix: one connected journey.</div>
        </div>
      </div>
      <a href="#services" className="story-link mt-1 lg:col-span-2">Next: connect the whole journey <ArrowRight aria-hidden="true" size={16} /></a>
    </AnimatedSection>
  );
}
