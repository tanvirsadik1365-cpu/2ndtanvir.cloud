import { BarChart3, Code2, MousePointerClick, SearchCheck, Sparkles } from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";

const journeyServices = [
  { step: "Get found", title: "Technical SEO & search visibility", items: ["Search-ready structure", "Schema & local SEO", "Speed & content foundations"], icon: SearchCheck, tone: "cyan" },
  { step: "Build trust", title: "Web design & development", items: ["Clear customer journey", "Fast on every screen", "Accessible, premium interface"], icon: Sparkles, tone: "violet" },
  { step: "Create action", title: "Conversion-focused experiences", items: ["Forms, calls & WhatsApp", "Bookings & payments", "Apps, portals & dashboards"], icon: MousePointerClick, tone: "blue" },
  { step: "Learn & improve", title: "Analytics & conversion tracking", items: ["GTM & GA4", "Ad pixels & Clarity", "Lead-to-sale reporting"], icon: BarChart3, tone: "green" },
];

export default function ServicesSection() {
  return (
    <AnimatedSection id="services" ariaLabelledby="services-title" className="story-stage stage-violet">
      <div className="section-header grid gap-6 lg:grid-cols-[0.72fr_1.28fr] lg:items-end">
        <div><p className="eyebrow mb-5"><span>02</span> One connected system</p><h2 id="services-title" className="section-heading text-white">Help the right people find you, choose you and take action.</h2></div>
        <div className="hidden justify-end lg:flex"><div className="inline-flex items-center gap-3 text-sm text-muted-text"><Code2 size={17} className="text-accent-violet" /> Website, SEO and data—planned together</div></div>
      </div>

      <div className="mt-9 grid gap-x-8 gap-y-3 md:grid-cols-2">
        {journeyServices.map(({ step, title, items, icon: Icon, tone }, index) => (
          <article key={title} className={`service-lane service-lane-${tone}`}>
            <div className="service-lane-number">{String(index + 1).padStart(2, "0")}</div>
            <div className="min-w-0 flex-1"><p className="text-sm font-semibold text-primary-blue">{step}</p><h3 className="mt-2 font-heading text-xl font-semibold text-white sm:text-2xl">{title}</h3><ul className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-sm text-muted-text">{items.map((item) => <li key={item} className="inline-flex items-center gap-2"><span className="h-1 w-1 rounded-full bg-current" />{item}</li>)}</ul></div>
            <span className="service-lane-icon"><Icon aria-hidden="true" size={21} /></span>
          </article>
        ))}
      </div>
    </AnimatedSection>
  );
}
