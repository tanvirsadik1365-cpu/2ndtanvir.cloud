import { Globe2, MapPin, MessagesSquare, UsersRound } from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";
import { contact } from "@/lib/contact";

const workingStyle = ["One clear point of contact", "Specialist support when needed", "Plain-English decisions"];

export default function AboutSection() {
  return (
    <AnimatedSection id="about" ariaLabelledby="about-title" className="story-stage stage-cyan">
      <div className="grid gap-9 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
        <div><p className="eyebrow mb-5"><span>07</span> Who you work with</p><h2 id="about-title" className="section-heading text-white">Founder-led in London. Specialist support when the work needs it.</h2><div className="mt-6 flex flex-wrap gap-3"><span className="location-pill"><MapPin size={16} />{contact.location}</span><span className="location-pill"><Globe2 size={16} />Working worldwide</span></div></div>
        <div className="founder-note relative overflow-hidden"><div className="rgb-orb rgb-orb-blue -right-36 -top-36" /><div className="relative"><span className="founder-mark"><UsersRound aria-hidden="true" size={24} /></span><p className="mt-7 font-heading text-xl leading-8 text-white sm:text-2xl">I&apos;m Tanvir. You work with me from strategy to launch, without being passed between teams.</p><ul className="mt-7 grid gap-3">{workingStyle.map((item) => <li key={item} className="flex items-center gap-3 text-sm text-muted-text"><MessagesSquare aria-hidden="true" size={16} className="text-primary-blue" />{item}</li>)}</ul></div></div>
      </div>
    </AnimatedSection>
  );
}
