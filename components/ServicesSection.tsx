import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { SERVICES } from "@/data/site-content";

export function ServicesSection() {
  return (
    <section id="services" className="py-section border-b border-hairline">
      <div className="max-w-[1200px] mx-auto px-lg">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-lg mb-xxl">
          <div className="flex flex-col gap-sm max-w-2xl">
            <span className="font-caption text-caption-uppercase text-muted uppercase">
              Core Capabilities
            </span>
            <h2 className="font-display text-display-lg-mobile md:text-display-lg text-ink text-balance">
              Specialized Engineering Practices Ready to Ship
            </h2>
          </div>
          <p className="font-body text-body-sm text-body max-w-sm">
            Eight focused delivery disciplines designed to modernize legacy operations and launch
            durable software products.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-lg items-stretch">
          {SERVICES.map((service) => (
            <article
              key={service.title}
              className="group relative overflow-hidden bg-surface-card border border-hairline hover:border-hairline-strong rounded-xl p-lg flex flex-col justify-between gap-lg transition-colors duration-state-change"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none select-none absolute -right-3 top-1/2 -translate-y-1/2 rotate-12 opacity-15 group-hover:opacity-25 transition-opacity duration-state-change"
              >
                <ServiceIcon name={service.icon} className="w-[116px] h-[116px]" />
              </div>
              <div className="relative z-10 flex flex-col gap-sm max-w-[82%]">
                <h3 className="font-title text-title-md text-ink">{service.title}</h3>
                <p className="font-body text-body-sm text-body">{service.description}</p>
              </div>
              <Link
                href="#contact"
                className="relative z-10 inline-flex items-center gap-xs font-button text-button text-ink hover:text-accent-cyan transition-colors duration-state-change self-start"
              >
                <span>Discuss Scope</span>
                <Icon name="arrow_forward" className="w-[16px] h-[16px]" />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
