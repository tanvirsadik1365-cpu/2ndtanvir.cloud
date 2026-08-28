import Brand from "@/components/Brand";
import { Mail, MapPin } from "lucide-react";
import Link from "next/link";

import { LinkedInIcon, WhatsAppIcon } from "@/components/BrandIcons";
import { contact } from "@/lib/contact";

const navLinks = [
  ["Home", "/#home"],
  ["Services", "/#services"],
  ["Work", "/#work"],
  ["Tracking", "/#tracking"],
  ["Process", "/#process"],
  ["About", "/#about"],
  ["Blog", "/blog"],
];

const serviceLinks = [
  "Web design + apps",
  "Technical SEO",
  "GTM + GA4 tracking",
  "Server-side tracking",
  "Growth support",
];

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#05070A]">
      <div className="mx-auto grid w-[calc(100%_-_28px)] max-w-[1180px] gap-10 py-10 sm:w-[calc(100%_-_40px)] md:grid-cols-2 lg:grid-cols-[1.3fr_0.7fr_0.9fr_0.8fr] lg:py-12">
        <div>
          <Link href="/#home" aria-label="Tanvir.cloud home">
            <Brand />
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-6 text-muted-text">
            Websites, SEO and customer journey tracking—connected around one
            goal: measurable business growth.
          </p>
        </div>

        <div>
          <h2 className="code-label mb-4 text-primary-blue">Navigation</h2>
          <nav aria-label="Footer navigation" className="grid gap-3">
            {navLinks.map(([label, href]) => (
              <a key={href} href={href} className="text-sm text-muted-text hover:text-white">
                {label}
              </a>
            ))}
          </nav>
        </div>

        <div>
          <h2 className="code-label mb-4 text-primary-blue">Services</h2>
          <div className="grid gap-3">
            {serviceLinks.map((service) => (
              <span key={service} className="text-sm text-muted-text">
                {service}
              </span>
            ))}
          </div>
        </div>

        <div>
          <h2 className="code-label mb-4 text-primary-blue">Contact</h2>
          <div className="grid gap-2">
            <span className="inline-flex items-center gap-2 text-sm text-muted-text"><MapPin size={17} aria-hidden="true" className="shrink-0 text-primary-blue" />{contact.location}</span>
            <a href={`mailto:${contact.email}?subject=Project%20Inquiry%20for%20Tanvir.cloud`} className="inline-flex items-center gap-2 text-sm text-muted-text transition hover:text-white">
              <Mail size={17} aria-hidden="true" className="shrink-0 text-primary-blue" />
              <span className="break-all">{contact.email}</span>
            </a>
            <a href={contact.whatsappUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm text-muted-text transition hover:text-white">
              <WhatsAppIcon className="h-[17px] w-[17px] shrink-0 text-[#25D366]" />
              {contact.phoneDisplay}
            </a>
            <a href={contact.linkedinUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm text-muted-text transition hover:text-white">
              <LinkedInIcon className="h-[17px] w-[17px] shrink-0 text-[#0A66C2]" />
              LinkedIn profile
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 py-5">
        <p className="mx-auto w-[calc(100%_-_28px)] max-w-[1180px] text-sm text-muted-text sm:w-[calc(100%_-_40px)]">
          © 2026 Tanvir.cloud. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
