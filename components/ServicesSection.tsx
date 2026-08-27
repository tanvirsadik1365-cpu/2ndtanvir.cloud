import {
  BarChart3,
  LayoutDashboard,
  PanelsTopLeft,
  SearchCheck,
  Server,
  Smartphone,
} from "lucide-react";

import AnimatedSection from "@/components/AnimatedSection";
import ServiceCard from "@/components/ServiceCard";
import { services } from "@/data/services";

const serviceIcons = [
  PanelsTopLeft,
  LayoutDashboard,
  Server,
  SearchCheck,
  BarChart3,
  Smartphone,
];

export default function ServicesSection() {
  return (
    <AnimatedSection id="services" ariaLabelledby="services-title">
      <div className="section-intro">
        <p className="eyebrow mb-5">Capabilities</p>
        <h2 id="services-title" className="section-heading text-white">
          Everything Your Digital Business Needs
        </h2>
        <p className="section-copy">
          From the screen customers see to the systems working behind it, every
          part is planned together and explained in plain language.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {services.map((service, index) => (
          <ServiceCard
            key={service.title}
            service={service}
            index={index}
            icon={serviceIcons[index]}
          />
        ))}
      </div>
    </AnimatedSection>
  );
}
