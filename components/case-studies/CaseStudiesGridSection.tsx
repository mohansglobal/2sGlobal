"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { MediaPreview } from "@/components/ui/MediaPreview";
import {
  CASE_STUDY_FILTERS,
  DETAILED_CASE_STUDIES,
  type CaseStudyDomainId,
  type DetailedCaseStudyItem,
} from "@/data/site-content";

type DomainFilter = "all" | CaseStudyDomainId;

/**
 * Interactive 4-column Case Studies grid with domain filtering and detail modal.
 */
export function CaseStudiesGridSection() {
  const [activeFilter, setActiveFilter] = useState<DomainFilter>("all");
  const [selectedStudy, setSelectedStudy] = useState<DetailedCaseStudyItem | null>(null);

  const visibleStudies = useMemo(() => {
    if (activeFilter === "all") return DETAILED_CASE_STUDIES;
    return DETAILED_CASE_STUDIES.filter((study) => study.domain === activeFilter);
  }, [activeFilter]);

  useEffect(() => {
    if (!selectedStudy) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedStudy(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedStudy]);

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

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-lg items-stretch">
          {visibleStudies.map((study, index) => (
            <article
              key={study.id}
              data-domain={study.domain}
              className="bg-surface-card border border-hairline hover:border-hairline-strong rounded-xl overflow-hidden flex flex-col transition-colors duration-state-change"
            >
              <div className="relative aspect-video bg-canvas-deep border-b border-hairline overflow-hidden">
                <MediaPreview
                  src={study.imageSrc}
                  alt={study.imageAlt}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 270px"
                  priority={index < 4}
                  className="object-cover"
                  fallbackLabel={study.title}
                />
              </div>

              <div className="p-lg flex flex-col justify-between gap-base flex-1">
                <div className="flex flex-col gap-xs">
                  <span className="font-caption text-caption-uppercase text-primary uppercase">
                    {study.categoryLabel}
                  </span>
                  <h2 className="font-title text-title-md text-ink">{study.title}</h2>
                  <p className="font-body text-body-sm text-body">{study.summary}</p>
                  <div className="flex flex-wrap gap-xxs pt-xxs">
                    {study.tags.map((tag) => (
                      <span key={tag} className="badge-tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                      

                <button
                  type="button"
                  onClick={() => setSelectedStudy(study)}
                  className="inline-flex items-center gap-xs font-button text-button text-ink hover:text-primary transition-colors duration-state-change self-start"
                >
                  <span>View Case Study</span>
                  <Icon name="arrow_outward" className="text-[16px]" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selectedStudy ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-modal-title"
          onClick={() => setSelectedStudy(null)}
          className="fixed inset-0 z-50 bg-ink/80 flex items-center justify-center p-base"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-canvas border border-hairline-strong rounded-xl overflow-hidden"
          >
            <div className="relative aspect-video bg-canvas-deep border-b border-hairline">
              <MediaPreview
                src={selectedStudy.imageSrc}
                alt={selectedStudy.imageAlt}
                sizes="(max-width: 768px) 100vw, 672px"
                priority
                className="object-cover"
                fallbackLabel={selectedStudy.title}
              />
              <button
                type="button"
                aria-label="Close case study details"
                onClick={() => setSelectedStudy(null)}
                className="absolute top-base right-base w-[36px] h-[36px] rounded-full bg-canvas/95 border border-hairline-strong text-ink hover:bg-surface-card flex items-center justify-center transition-colors duration-state-change"
              >
                <Icon name="close" className="text-[18px]" />
              </button>
            </div>

            <div className="p-lg md:p-xl flex flex-col gap-base">
              <div className="flex flex-col gap-xxs">
                <span className="font-caption text-caption-uppercase text-primary uppercase">
                  {selectedStudy.categoryLabel}
                </span>
                <h2
                  id="case-study-modal-title"
                  className="font-display text-display-sm text-ink"
                >
                  {selectedStudy.title}
                </h2>
              </div>

              <div className="grid grid-cols-1 gap-base pt-sm border-t border-hairline">
                <div className="flex flex-col gap-xxs">
                  <span className="font-caption text-caption-uppercase text-muted uppercase">
                    Challenge
                  </span>
                  <p className="font-body text-body-sm text-body">
                    {selectedStudy.challenge}
                  </p>
                </div>

                <div className="flex flex-col gap-xxs">
                  <span className="font-caption text-caption-uppercase text-muted uppercase">
                    Solution
                  </span>
                  <p className="font-body text-body-sm text-body">
                    {selectedStudy.solution}
                  </p>
                </div>

                <div className="flex flex-col gap-xxs">
                  <span className="font-caption text-caption-uppercase text-primary uppercase">
                    Outcome
                  </span>
                  <p className="font-body text-body-sm text-ink">
                    {selectedStudy.outcome}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-base pt-base border-t border-hairline">
                <div className="flex flex-wrap gap-xxs">
                  {selectedStudy.tags.map((tag) => (
                    <span key={tag} className="badge-tag">
                      {tag}
                    </span>
                  ))}
                </div>

                <Link
                  href="/contact"
                  onClick={() => setSelectedStudy(null)}
                  className="btn-primary gap-xs"
                >
                  <span>Start a Project</span>
                  <Icon name="arrow_forward" className="text-[16px]" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
