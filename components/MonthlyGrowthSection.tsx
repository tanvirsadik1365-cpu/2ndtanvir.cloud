import { BarChart4, Megaphone, SearchCheck, WandSparkles } from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";

const improvements = [
  { title: "Search visibility", icon: SearchCheck },
  { title: "Content & conversion improvements", icon: WandSparkles },
  { title: "Campaigns & retargeting", icon: Megaphone },
  { title: "Monthly decision report", icon: BarChart4 },
];

export default function MonthlyGrowthSection() {
  return (
    <AnimatedSection id="growth" ariaLabelledby="growth-title" className="story-stage stage-violet text-center">
      <div className="mx-auto max-w-4xl"><p className="eyebrow mb-5"><span>06</span> After launch</p><h2 id="growth-title" className="section-heading text-white">Keep improving what customers see—and what the data says.</h2></div>
      <div className="growth-orbit mt-9 text-left">{improvements.map(({ title, icon: Icon }, index) => <div key={title} className="growth-item"><span>{String(index + 1).padStart(2, "0")}</span><Icon aria-hidden="true" size={19} /><h3>{title}</h3></div>)}</div>
    </AnimatedSection>
  );
}
