import { ChevronDown, HelpCircle } from "lucide-react";

import AnimatedSection from "@/components/AnimatedSection";

const questions = [
  {
    question: "Can you handle the complete project?",
    answer: "Yes. I can lead the planning, design, development, tracking and launch, with specialist support matched to the work your project needs.",
  },
  {
    question: "Can you improve an existing website or app?",
    answer: "Yes. I can review what you already have, keep the parts that work and improve speed, usability, search setup, tracking or the underlying system.",
  },
  {
    question: "Will it work properly on mobile?",
    answer: "Yes. Mobile is planned from the start, including readable text, comfortable tap targets, fast loading and layouts that fit small screens naturally.",
  },
  {
    question: "What happens after launch?",
    answer: "I can continue with maintenance, reporting, SEO, advertising and conversion improvements, or provide a clean handover if your team will manage it.",
  },
];

export default function FaqSection() {
  return (
    <AnimatedSection ariaLabelledby="faq-title">
      <div className="grid gap-8 lg:grid-cols-[0.72fr_1.28fr] lg:gap-12">
        <div className="max-w-xl">
          <p className="eyebrow mb-5">Clear answers</p>
          <h2 id="faq-title" className="section-heading text-white">What You May Want to Know</h2>
          <p className="section-copy">Simple answers before we discuss the details of your project.</p>
        </div>
        <div className="grid gap-3">
          {questions.map(({ question, answer }, index) => (
            <details key={question} className="group glass-panel rounded-xl open:border-primary-blue/30" open={index === 0}>
              <summary className="flex cursor-pointer list-none items-center gap-4 p-5 text-left font-heading text-base font-semibold text-white marker:hidden sm:text-lg">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-primary-blue/20 bg-primary-blue/10 text-primary-blue"><HelpCircle size={17} aria-hidden="true" /></span>
                <span className="flex-1">{question}</span>
                <ChevronDown size={18} aria-hidden="true" className="shrink-0 text-muted-text transition-transform duration-200 group-open:rotate-180" />
              </summary>
              <p className="px-5 pb-5 pl-[5.25rem] text-sm leading-7 text-muted-text">{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
