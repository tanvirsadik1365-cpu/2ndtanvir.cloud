const navLinks = [
  ["Home", "#home"],
  ["Services", "#services"],
  ["Work", "#work"],
  ["Tracking", "#tracking"],
  ["Process", "#process"],
  ["About", "#about"],
  ["Contact", "#contact"],
];

const serviceLinks = [
  "Websites + apps",
  "Backend APIs",
  "SEO foundations",
  "Tracking setup",
  "Monthly growth",
];

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#05070A]">
      <div className="mx-auto grid w-[calc(100%_-_24px)] max-w-[1200px] gap-10 py-12 md:grid-cols-[1.1fr_0.8fr_0.8fr_0.8fr]">
        <div>
          <a href="#home" className="font-heading text-xl font-bold text-white">
            Tanvir.cloud
          </a>
          <p className="mt-4 max-w-sm text-sm leading-6 text-muted-text">
            Premium websites, apps, backend systems, SEO, tracking and growth
            support for businesses that need more than a basic online presence.
          </p>
        </div>

        <div>
          <h2 className="code-label mb-4 text-primary-blue">Navigation</h2>
          <div className="grid gap-2">
            {navLinks.map(([label, href]) => (
              <a key={href} href={href} className="text-sm text-muted-text hover:text-white">
                {label}
              </a>
            ))}
          </div>
        </div>

        <div>
          <h2 className="code-label mb-4 text-primary-blue">Services</h2>
          <div className="grid gap-2">
            {serviceLinks.map((service) => (
              <span key={service} className="text-sm text-muted-text">
                {service}
              </span>
            ))}
          </div>
        </div>

        <div>
          <h2 className="code-label mb-4 text-primary-blue">Contact</h2>
          <a
            href="mailto:hello@tanvir.cloud?subject=Project%20Inquiry%20for%20Tanvir.cloud"
            className="inline-flex rounded-md border border-primary-blue/30 bg-primary-blue/10 px-4 py-3 text-sm font-semibold text-primary-blue hover:bg-primary-blue hover:text-[#031018]"
          >
            Start a Project
          </a>
        </div>
      </div>
      <div className="border-t border-white/10 py-5">
        <p className="mx-auto w-[calc(100%_-_24px)] max-w-[1200px] text-sm text-muted-text">
          Copyright 2026 Tanvir.cloud. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
