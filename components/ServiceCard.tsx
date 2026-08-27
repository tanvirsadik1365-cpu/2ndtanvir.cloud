import type { LucideIcon } from "lucide-react";

import type { Service } from "@/data/services";

type ServiceCardProps = {
  service: Service;
  index: number;
  icon: LucideIcon;
};

export default function ServiceCard({ service, index, icon: Icon }: ServiceCardProps) {
  return (
    <article className="group glass-panel relative flex min-h-[260px] flex-col overflow-hidden rounded-2xl p-6 transition duration-300 hover:-translate-y-1 hover:border-primary-blue/40 hover:shadow-[0_0_42px_rgba(56,189,248,0.12)]">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary-blue/35 to-transparent opacity-0 transition duration-300 group-hover:opacity-100" />
      <div className="mb-6 flex items-center justify-between gap-4">
        <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-primary-blue/25 bg-primary-blue/10 text-primary-blue transition group-hover:border-primary-blue/45">
          <Icon aria-hidden="true" size={20} />
        </span>
        <span className="font-mono text-xs text-muted-text">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>
      <h3 className="font-heading text-xl font-semibold text-white">{service.title}</h3>
      <p className="mt-3 text-sm leading-6 text-muted-text">{service.description}</p>
      <div className="mt-auto flex flex-wrap gap-2 pt-6">
        {service.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-xs text-muted-text"
          >
            {tag}
          </span>
        ))}
      </div>
    </article>
  );
}
