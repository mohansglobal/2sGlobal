import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { MediaPreview } from "@/components/ui/MediaPreview";
import type { CaseStudyDetailPoint, DetailedCaseStudyItem } from "@/data/site-content";

interface CaseStudyDetailSectionProps {
  study: DetailedCaseStudyItem;
  relatedStudies: DetailedCaseStudyItem[];
}

interface DetailBandProps {
  step: string;
  eyebrow: string;
  heading: string;
  overview: string;
  points: CaseStudyDetailPoint[];
  variant: "problem" | "solution" | "impact";
}

function CaseStudyDetailBand({
  step,
  eyebrow,
  heading,
  overview,
  points,
  variant,
}: DetailBandProps) {
  return (
    <div className="py-section border-b border-hairline">
      <div className="container-page">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-xl items-start">
          <div className="lg:col-span-4 flex flex-col gap-sm">
            <div className="flex items-center gap-xs">
              <span className="font-code text-code text-primary px-xs py-xxs rounded-xs bg-surface-card-elevated border border-hairline">
                {step}
              </span>
              <span className="font-caption text-caption-uppercase text-muted uppercase">
                {eyebrow}
              </span>
            </div>
            <h2 className="font-display text-display-md text-ink text-balance">{heading}</h2>
            <p className="font-body text-body-md text-body text-pretty">{overview}</p>
          </div>

          <div
            className={`lg:col-span-8 grid grid-cols-1 ${
              points.length === 3 ? "md:grid-cols-3" : "sm:grid-cols-2"
            } gap-base`}
          >
            {points.map((point, index) => (
              <article
                key={point.title}
                className={
                  variant === "impact"
                    ? "bg-surface-card-elevated border border-hairline-strong rounded-xl p-lg flex flex-col gap-sm"
                    : "bg-surface-card border border-hairline rounded-xl p-lg flex flex-col gap-sm"
                }
              >
                <div className="flex items-center justify-between gap-sm">
                  {variant === "solution" ? (
                    <Icon name="check_circle" className="w-[20px] h-[20px] text-primary" />
                  ) : (
                    <span className="font-code text-code text-primary">
                      0{index + 1}
                    </span>
                  )}
                  <span className="font-caption text-caption text-muted">
                    {variant === "problem"
                      ? "Challenge"
                      : variant === "solution"
                        ? "Capability"
                        : "Outcome"}
                  </span>
                </div>
                <h3 className="font-title text-title-sm text-ink">{point.title}</h3>
                <p className="font-body text-body-sm text-body text-pretty">{point.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Full Case Study detail view matching the 2S Global editorial design system.
 */
export function CaseStudyDetailSection({
  study,
  relatedStudies,
}: CaseStudyDetailSectionProps) {
  return (
    <article className="bg-canvas">
      {/* Hero Header */}
      <section className="py-xxl border-b border-hairline bg-canvas">
        <div className="container-page flex flex-col gap-xl">
          <div className="flex flex-wrap items-center justify-between gap-base">
            <Link
              href="/case-studies"
              className="inline-flex items-center gap-xs font-button text-button text-body hover:text-ink transition-colors duration-state-change"
            >
              <Icon name="arrow_back" className="w-[16px] h-[16px]" />
              <span>Back to Case Studies</span>
            </Link>
            <span className="font-caption text-caption-uppercase text-primary uppercase">
              {study.categoryLabel}
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-xl items-center">
            <div className="lg:col-span-7 flex flex-col gap-lg">
              <div className="flex flex-col gap-sm">
                <h1 className="font-display text-display-xl-mobile md:text-display-xl text-ink text-balance">
                  {study.title}
                </h1>
                <p className="font-title text-title-md text-body-strong text-pretty">
                  {study.subtitle}
                </p>
                <p className="font-body text-body-md text-body max-w-prose text-pretty">
                  {study.executiveSummary}
                </p>
              </div>

              <div className="flex flex-wrap gap-xs">
                {study.tags.map((tag) => (
                  <span key={tag} className="badge-tag">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-sm pt-xs">
                <Link href="/contact" className="btn-primary">
                  <span>Start a Similar Build</span>
                  <Icon name="arrow_forward" className="w-[16px] h-[16px]" />
                </Link>
                <Link href="/case-studies" className="btn-secondary">
                  <span>All Case Studies</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="bg-surface-card border border-hairline rounded-xl overflow-hidden">
                <div className="relative aspect-video bg-canvas-deep border-b border-hairline overflow-hidden">
                  <MediaPreview
                    src={study.imageSrc}
                    alt={study.imageAlt}
                    sizes="(max-width: 1024px) 100vw, 480px"
                    priority
                    className="object-cover"
                    fallbackLabel={study.title}
                  />
                </div>
                <div className="p-lg grid grid-cols-2 gap-base">
                  <div className="flex flex-col gap-xxs">
                    <span className="font-caption text-caption text-muted uppercase">
                      Practice Area
                    </span>
                    <span className="font-title text-title-sm text-ink">
                      {study.categoryLabel}
                    </span>
                  </div>
                  <div className="flex flex-col gap-xxs">
                    <span className="font-caption text-caption text-muted uppercase">
                      Architecture
                    </span>
                    <span className="font-title text-title-sm text-ink">
                      {study.tags.join(" · ")}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 01 Quick-Glance Executive Snapshot */}
      <section className="py-xxl border-b border-hairline bg-surface-card">
        <div className="container-page flex flex-col gap-lg">
          <div className="flex items-center gap-xs">
            <span className="font-code text-code text-primary px-xs py-xxs rounded-xs bg-canvas border border-hairline">
              01
            </span>
            <span className="font-caption text-caption-uppercase text-muted uppercase">
              Executive Snapshot
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-lg">
            <div className="bg-canvas border border-hairline rounded-xl p-lg flex flex-col gap-xs">
              <span className="font-caption text-caption-uppercase text-muted uppercase">
                Challenge
              </span>
              <p className="font-body text-body-sm text-body">{study.challenge}</p>
            </div>
            <div className="bg-canvas border border-hairline rounded-xl p-lg flex flex-col gap-xs">
              <span className="font-caption text-caption-uppercase text-muted uppercase">
                Solution
              </span>
              <p className="font-body text-body-sm text-body">{study.solution}</p>
            </div>
            <div className="bg-canvas border border-hairline rounded-xl p-lg flex flex-col gap-xs">
              <span className="font-caption text-caption-uppercase text-primary uppercase">
                Outcome
              </span>
              <p className="font-body text-body-sm text-ink">{study.outcome}</p>
            </div>
          </div>
        </div>
      </section>

      {/* 02 Problem Statement */}
      <CaseStudyDetailBand
        step="02"
        eyebrow="Problem Statement"
        heading="Operational Gaps & Constraints"
        overview={study.challenge}
        points={study.problemPoints}
        variant="problem"
      />

      {/* 03 The Solution */}
      <CaseStudyDetailBand
        step="03"
        eyebrow="The Solution"
        heading="Engineered Platform Capabilities"
        overview={study.solution}
        points={study.solutionFeatures}
        variant="solution"
      />

      {/* 04 Impact & Outcomes */}
      <CaseStudyDetailBand
        step="04"
        eyebrow="Impact & Outcomes"
        heading="Measurable Operational Value"
        overview={study.outcome}
        points={study.impactOutcomes}
        variant="impact"
      />

      {/* Related Case Studies & Conversion CTA */}
      <section className="py-section bg-canvas">
        <div className="container-page flex flex-col gap-xxl">
          <div className="flex flex-col gap-lg">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-base">
              <div className="flex flex-col gap-xxs">
                <span className="font-caption text-caption-uppercase text-muted uppercase">
                  Continue Exploring
                </span>
                <h2 className="font-display text-display-md text-ink">Related Case Studies</h2>
              </div>
              <Link href="/case-studies" className="link-inline">
                <span>View All Case Studies</span>
                <Icon name="arrow_forward" className="w-[16px] h-[16px]" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-lg">
              {relatedStudies.map((item) => (
                <Link
                  key={item.id}
                  href={`/case-studies/${item.id}`}
                  className="group bg-surface-card border border-hairline hover:border-hairline-strong rounded-xl overflow-hidden flex flex-col transition-colors duration-state-change"
                >
                  <div className="relative aspect-video bg-canvas-deep border-b border-hairline overflow-hidden">
                    <MediaPreview
                      src={item.imageSrc}
                      alt={item.imageAlt}
                      sizes="(max-width: 768px) 100vw, 360px"
                      className="object-cover"
                      fallbackLabel={item.title}
                    />
                  </div>
                  <div className="p-lg flex flex-col justify-between gap-base flex-1">
                    <div className="flex flex-col gap-xs">
                      <span className="font-caption text-caption-uppercase text-primary uppercase">
                        {item.categoryLabel}
                      </span>
                      <h3 className="font-title text-title-md text-ink group-hover:text-primary transition-colors duration-state-change">
                        {item.title}
                      </h3>
                      <p className="font-body text-body-sm text-body">{item.summary}</p>
                    </div>
                    <span className="inline-flex items-center gap-xs font-button text-button text-ink group-hover:text-primary transition-colors duration-state-change">
                      <span>Read Case Study</span>
                      <Icon name="arrow_outward" className="w-[16px] h-[16px]" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          <div className="bg-surface-card border border-hairline rounded-xl p-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-lg">
            <div className="flex flex-col gap-xs max-w-2xl">
              <span className="font-caption text-caption-uppercase text-primary uppercase">
                Next Steps
              </span>
              <h2 className="font-display text-display-sm text-ink">
                Planning a Similar Platform or Digital Modernization?
              </h2>
              <p className="font-body text-body-sm text-body">
                Share your workflow bottlenecks or product goals with our architects to map out an
                implementation plan.
              </p>
            </div>
            <Link href="/contact" className="btn-primary shrink-0">
              <span>Book a Discovery Call</span>
              <Icon name="arrow_forward" className="w-[16px] h-[16px]" />
            </Link>
          </div>
        </div>
      </section>
    </article>
  );
}
