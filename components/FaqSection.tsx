import { ChevronDown } from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";

const questions = [
  { question: "Can you improve what I already have?", answer: "Yes. I review what is working, keep the useful parts and focus the work on the gaps in speed, clarity, SEO, conversion or tracking." },
  { question: "Can you handle the website, SEO and tracking together?", answer: "Yes. They are planned as one customer journey, so the website can be found, understood and measured without disconnected setups." },
  { question: "What can you track from lead to sale?", answer: "We can measure agreed actions such as forms, calls, WhatsApp clicks, bookings and purchases, then connect qualified-lead or sale data when your CRM and process allow it." },
  { question: "How do you handle cookies and consent?", answer: "Tracking is planned around the tools you use, the data you need and appropriate consent controls. Your legal requirements should also be reviewed by a qualified privacy adviser." },
  { question: "Who owns the website, accounts and data?", answer: "Your business should retain ownership of its website, domains, analytics, advertising accounts and data. I build with a clean handover in mind." },
  { question: "What happens after launch?", answer: "I can continue with SEO, content, campaign support, reporting and conversion improvements, or hand everything over clearly to your team." },
];

export default function FaqSection() {
  return (
    <AnimatedSection ariaLabelledby="faq-title" className="story-stage stage-rose">
      <div className="mx-auto max-w-[900px]"><div className="text-center"><p className="eyebrow mb-5">Before you get in touch</p><h2 id="faq-title" className="section-heading text-white">Useful answers. No agency fog.</h2></div><div className="mt-9 divide-y divide-white/10 border-y border-white/10 text-left">{questions.map(({ question, answer }, index) => <details key={question} className="faq-row group" open={index === 0}><summary><span>{question}</span><ChevronDown aria-hidden="true" size={18} /></summary><p>{answer}</p></details>)}</div></div>
    </AnimatedSection>
  );
}
