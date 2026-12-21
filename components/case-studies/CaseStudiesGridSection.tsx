"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { MediaPreview } from "@/components/ui/MediaPreview";
import {
  CASE_STUDY_FILTERS,
  DETAILED_CASE_STUDIES,
  type CaseStudyDomainId,
} from "@/data/site-content";

type DomainFilter = "all" | CaseStudyDomainId;

/**
 * Interactive 4-column Case Studies grid with domain filtering and links to dedicated detail pages.
 */
export function CaseStudiesGridSection() {
  const [activeFilter, setActiveFilter] = useState<DomainFilter>("all");

  const visibleStudies = useMemo(() => {
    if (activeFilter === "all") return DETAILED_CASE_STUDIES;
    return DETAILED_CASE_STUDIES.filter((study) => study.domain === activeFilter);
  }, [activeFilter]);

  return (
    <section id="case-studies-grid" className="py-xxl bg-canvas">
      <div className="container-page">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-base mb-xl">
          <div className="flex flex-col gap-xxs max-w-2xl">
            <span className="font-caption text-caption-uppercase text-primary uppercase">
              Case Studies
            </span>
            <h1 className="section-title">Engineering Outcomes</h1>
          </div>

          <div
            role="tablist"
            aria-label="Filter case studies by domain"
            className="flex flex-wrap gap-xs shrink-0"
          >
            {CASE_STUDY_FILTERS.map((filter) => {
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
                      ? "px-base py-xs rounded-pill bg-primary text-on-primary font-button text-button transition-colors duration-state-change"
                      : "px-base py-xs rounded-pill bg-surface-card text-body hover:text-ink border border-hairline font-button text-button transition-colors duration-state-change"
                  }
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-lg items-stretch">
          {visibleStudies.map((study, index) => (
            <article
              key={study.id}
              data-domain={study.domain}
              className="group bg-surface-card border border-hairline hover:border-hairline-strong rounded-xl overflow-hidden flex flex-col transition-colors duration-state-change"
            >
              <Link
                href={`/case-studies/${study.id}`}
                className="relative aspect-video bg-canvas-deep border-b border-hairline overflow-hidden block"
              >
                <MediaPreview
                  src={study.imageSrc}
                  alt={study.imageAlt}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 270px"
                  priority={index < 4}
                  className="object-cover"
                  fallbackLabel={study.title}
                />
              </Link>

              <div className="p-lg flex flex-col justify-between gap-base flex-1">
                <div className="flex flex-col gap-xs">
                  <span className="font-caption text-caption-uppercase text-primary uppercase">
                    {study.categoryLabel}
                  </span>
                  <h2 className="font-title text-title-md text-ink">
                    <Link
                      href={`/case-studies/${study.id}`}
                      className="hover:text-primary transition-colors duration-state-change"
                    >
                      {study.title}
                    </Link>
                  </h2>
                  <p className="font-body text-body-sm text-body">{study.summary}</p>
                  <div className="flex flex-wrap gap-xxs pt-xxs">
                    {study.tags.map((tag) => (
                      <span key={tag} className="badge-tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <Link
                  href={`/case-studies/${study.id}`}
                  className="inline-flex items-center gap-xs font-button text-button text-ink hover:text-primary transition-colors duration-state-change self-start"
                >
                  <span>View Case Study</span>
                  <Icon name="arrow_outward" className="text-[16px]" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
