import { ArrowUpRight, Mail, MessageCircle } from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";
import { WhatsAppIcon } from "@/components/BrandIcons";
import { contact } from "@/lib/contact";

export default function FinalCTA() {
  return (
    <AnimatedSection id="contact" ariaLabelledby="cta-title" className="pb-10 sm:pb-12">
      <div className="cta-gloss relative overflow-hidden p-5 sm:p-10 lg:p-14">
        <div className="rgb-orb rgb-orb-blue -left-40 -top-40" /><div className="rgb-orb rgb-orb-violet -bottom-52 -right-36" />
        <div className="relative z-10 grid min-w-0 gap-7 sm:gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-10"><div className="min-w-0 max-w-4xl"><p className="eyebrow mb-5"><MessageCircle aria-hidden="true" size={13} /> Start with one honest conversation</p><h2 id="cta-title" className="section-heading text-white">Tell me where you are now. We&apos;ll find the clearest next move.</h2><p className="mt-5 text-base text-[#B9C8D8]">Send your website, goal or biggest problem.</p></div><div className="flex min-w-0 flex-col gap-3 sm:flex-row lg:flex-col"><a href={contact.whatsappUrl} target="_blank" rel="noopener noreferrer" className="primary-button"><WhatsAppIcon className="h-[18px] w-[18px] shrink-0" /> Message Tanvir on WhatsApp <ArrowUpRight aria-hidden="true" size={17} className="shrink-0" /></a><a href={`mailto:${contact.email}?subject=Project%20Brief%20for%20Tanvir.cloud`} className="secondary-button"><Mail aria-hidden="true" size={17} className="shrink-0" /> Email your brief</a></div></div>
      </div>
    </AnimatedSection>
  );
}
