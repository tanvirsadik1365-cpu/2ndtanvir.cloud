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
      <div className="mb-10 max-w-3xl">
        <h2 id="services-title" className="section-heading text-white">
          Complete Digital Systems for Business Growth
        </h2>
        <p className="mt-5 text-base leading-8 text-muted-text">
          Strategy, design, frontend, backend, mobile, SEO, tracking and
          marketing support under one clear build direction.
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
