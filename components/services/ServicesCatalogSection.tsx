"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import {
  DETAILED_SERVICES,
  SERVICE_FILTERS,
  type ServiceCategoryId,
} from "@/data/site-content";

type ServiceFilter = "all" | ServiceCategoryId;

/**
 * Interactive 3x3 Services grid with category filter tabs matching the 2S Global design system.
 **/


export function ServicesCatalogSection() {
  const [activeFilter, setActiveFilter] = useState<ServiceFilter>("all");

  const visibleServices = useMemo(() => {
    if (activeFilter === "all") return DETAILED_SERVICES;
    return DETAILED_SERVICES.filter((service) => service.category === activeFilter);
  }, [activeFilter]);

  return (
    <section id="services-grid" className="py-xxl border-b border-hairline bg-canvas">
      <div className="container-page">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-base mb-xl">
          <div className="flex flex-col gap-xxs max-w-2xl">
            <span className="font-caption text-caption-uppercase text-primary uppercase">
              Our Capabilities
            </span>
            <h1 className="section-title">Our Services</h1>
            <p className="font-body text-body-md text-body max-w-prose text-pretty">
              End-to-end engineering, enterprise platforms, applied AI, and flexible staff
              augmentation tailored to your operational goals.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter services by category"
            className="flex flex-wrap gap-xs shrink-0"
          >
            {SERVICE_FILTERS.map((filter) => {
              const isSelected = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(filter.id)}
                  className={
                    isSelected
                      ? "px-base py-xs rounded-md bg-primary text-on-primary font-button text-button transition-colors duration-state-change"
                      : "px-base py-xs rounded-md bg-surface-card text-body hover:text-ink border border-hairline font-button text-button transition-colors duration-state-change"
                  }
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-lg items-stretch">
          {visibleServices.map((service) => (
            <article
              key={service.id}
              data-category={service.category}
              className="bg-surface-card border border-hairline hover:border-hairline-strong rounded-xl p-lg flex flex-col justify-between gap-base transition-colors duration-state-change"
            >
              <div className="flex flex-col gap-sm">
                <div className="flex items-center justify-between gap-sm">
                  <div className="w-[40px] h-[40px] rounded-md bg-surface-card-elevated border border-hairline-strong flex items-center justify-center text-primary">
                    <Icon name={service.icon} className="text-[20px]" />
                  </div>
                  <span className="font-caption text-caption text-muted">
                    {service.categoryLabel}
                  </span>
                </div>
                <h2 className="font-title text-title-md text-ink">{service.title}</h2>
                <p className="font-body text-body-sm text-body">{service.description}</p>
              </div>

              <Link
                href="/contact"
                className="inline-flex items-center gap-xs font-button text-button text-ink hover:text-primary transition-colors duration-state-change self-start"
              >
                <span>Discuss Scope</span>
                <Icon name="arrow_forward" className="text-[16px]" />
              </Link>
            </article>
          ))}


        </div>
      </div>
    </section>
  );
}
