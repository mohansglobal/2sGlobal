import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { SERVICES } from "@/data/site-content";

export function ServicesSection() {
  return (
    <section id="services" className="py-section border-b border-hairline">
      <div className="max-w-[1200px] mx-auto px-lg">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-lg mb-xxl">
          <div className="flex flex-col gap-sm max-w-2xl">
            <span className="font-caption text-caption-uppercase text-muted uppercase">
              Our Capabilities
            </span>
            <h2 className="font-display text-display-lg-mobile md:text-display-lg text-ink text-balance">
              Enterprise-Grade Services Built for Scale
            </h2>
          </div>
          <p className="font-body text-body-sm text-body max-w-sm">
            Eight specialized practices engineered to modernize legacy systems and launch resilient
            digital products.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-lg items-stretch">
          {SERVICES.map((service) => (
            <article
              key={service.title}
              className="bg-surface-card border border-hairline hover:border-hairline-strong rounded-xl p-lg flex flex-col justify-between gap-lg transition-colors duration-state-change"
            >
              <div className="flex flex-col gap-base">
                <div className="w-[40px] h-[40px] rounded-md bg-surface-card-elevated border border-hairline-strong flex items-center justify-center text-ink">
                  <Icon name={service.icon} className="w-[20px] h-[20px]" />
                </div>
                <h3 className="font-title text-title-md text-ink">{service.title}</h3>
                <p className="font-body text-body-sm text-body">{service.description}</p>
              </div>
              <Link
                href="#contact"
                className="inline-flex items-center gap-xs font-button text-button text-ink hover:text-accent-cyan transition-colors duration-state-change"
              >
                <span>Learn More</span>
                <Icon name="arrow_forward" className="w-[16px] h-[16px]" />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
