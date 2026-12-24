import Image from "next/image";
import Link from "next/link";
import { ServicePosterArtwork } from "@/components/services/ServicePosterArtwork";
import { Icon } from "@/components/ui/Icon";
import { DETAILED_SERVICES } from "@/data/site-content";

/**
 * 3-per-row horizontal split-card showcase of 9 distinct engineering services:
 * full-bleed visual on the left, structured writing and scope CTA on the right.
 */
export function ServicesCatalogSection() {
  return (
    <section id="services-grid" className="py-xl border-b border-hairline bg-canvas">
      <div className="container-page flex flex-col gap-lg">
        {/* Header */}
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-base pb-md border-b border-hairline">
          <div className="flex flex-col gap-xxs max-w-2xl">
            <div className="inline-flex items-center gap-xs font-caption text-caption-uppercase text-primary uppercase">
              <span className="h-[6px] w-[6px] rounded-full bg-primary" aria-hidden="true" />
              <span>Our Capabilities</span>
            </div>

            <h1 className="section-title">Our Services</h1>

            <p className="font-body text-body-sm text-body max-w-xl text-pretty">
              End-to-end engineering, enterprise platforms, applied AI, and dedicated teams
              tailored to your operational goals.
            </p>
          </div>

          <Link href="/contact" className="btn-primary self-start md:self-auto shrink-0">
            <span>Start a Project</span>
            <Icon name="arrow_forward" className="w-[16px] h-[16px]" />
          </Link>
        </header>

        {/* 3-per-row Horizontal Left-Image / Right-Writing Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-base items-stretch">
          {DETAILED_SERVICES.map((service, index) => {
            const indexLabel = String(index + 1).padStart(2, "0");

            return (
              <article
                key={service.id}
                id={service.id}
                data-category={service.category}
                className="group scroll-mt-[96px] flex flex-col sm:flex-row rounded-xl bg-surface-card border border-hairline overflow-hidden transition-all duration-300 hover:border-primary/45 hover:shadow-md target:border-primary target:ring-2 target:ring-primary/20 target:shadow-md"
              >
                {/* Left Full-Bleed Visual */}
                <div className="relative h-[150px] sm:h-auto sm:w-[136px] shrink-0 overflow-hidden bg-canvas-deep border-b sm:border-b-0 sm:border-r border-hairline">
                  {service.image ? (
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      sizes="(max-width: 640px) 100vw, 150px"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  ) : (
                    <ServicePosterArtwork serviceId={service.id} />
                  )}
                </div>

                {/* Right Writing & CTA */}
                <div className="flex-1 min-w-0 p-sm flex flex-col justify-between gap-xs">
                  <div className="flex flex-col gap-[4px]">
                    <div className="flex items-center justify-between gap-xs">
                      <span className="inline-flex items-center gap-[5px] font-caption text-[10.5px] uppercase tracking-wider text-primary truncate">
                        <Icon name={service.icon} className="w-[13px] h-[13px] shrink-0" />
                        <span className="truncate">{service.categoryLabel}</span>
                      </span>
                      <span className="font-code text-[11px] text-muted tabular-nums shrink-0">
                        {indexLabel}
                      </span>
                    </div>

                    <h2 className="font-title text-title-sm text-ink tracking-tight leading-snug">
                      {service.title}
                    </h2>

                    <p className="font-body text-[12.5px] leading-[1.45] text-body text-pretty">
                      {service.description}
                    </p>
                  </div>

                  <div className="pt-xs border-t border-hairline flex items-center justify-between gap-xs">
                    <Link
                      href="/contact"
                      className="w-full inline-flex items-center justify-between gap-xs font-button text-[13px] text-primary hover:text-primary-active transition-colors duration-state-change"
                    >
                      <span>Discuss Scope</span>
                      <Icon
                        name="arrow_forward"
                        className="w-[14px] h-[14px] transition-transform duration-200 group-hover:translate-x-0.5"
                      />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
