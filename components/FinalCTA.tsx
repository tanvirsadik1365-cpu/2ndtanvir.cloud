import { ArrowUpRight, Mail } from "lucide-react";

import AnimatedSection from "@/components/AnimatedSection";
import { LinkedInIcon, WhatsAppIcon } from "@/components/BrandIcons";
import { contact } from "@/lib/contact";

export default function FinalCTA() {
  return (
    <AnimatedSection id="contact" ariaLabelledby="cta-title" className="pb-20">
      <div className="relative overflow-hidden rounded-2xl border border-primary-blue/25 bg-[linear-gradient(135deg,rgba(56,189,248,0.15),rgba(139,92,246,0.1),rgba(5,7,10,0.94))] p-6 shadow-[0_24px_90px_rgba(0,0,0,0.3)] md:p-10 lg:p-12">
        <div className="pointer-events-none absolute right-0 top-0 h-72 w-72 translate-x-1/3 -translate-y-1/3 rounded-[48%] bg-primary-blue/15 blur-3xl" />
        <div className="relative z-10 max-w-3xl">
          <p className="eyebrow mb-5">Start a conversation</p>
          <h2 id="cta-title" className="section-heading text-white">
            Ready to Build a Better Digital System?
          </h2>
          <p className="mt-6 text-base leading-8 text-muted-text">
            Tell me what you are building, what is not working, and what success
            looks like. I&apos;ll help you identify the clearest next step.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="primary-button"
            >
              <WhatsAppIcon className="h-[18px] w-[18px]" />
              Chat on WhatsApp
              <ArrowUpRight aria-hidden="true" size={17} />
            </a>
            <a
              href={`mailto:${contact.email}?subject=Project%20Inquiry%20for%20Tanvir.cloud`}
              className="secondary-button"
            >
              <Mail aria-hidden="true" size={17} />
              Email Tanvir
            </a>
          </div>
          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm leading-6 text-muted-text">
            <span>{contact.email}</span>
            <span aria-hidden="true" className="hidden h-1 w-1 rounded-full bg-white/30 sm:block" />
            <a href={contact.linkedinUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 transition hover:text-white">
              <LinkedInIcon className="h-4 w-4 text-[#0A66C2]" /> Connect on LinkedIn
            </a>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
