import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { CASE_STUDIES } from "@/data/site-content";

export function CaseStudiesSection() {
  return (
    <section id="case-studies" className="py-section border-b border-hairline">
      <div className="max-w-[1200px] mx-auto px-lg">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-lg mb-xxl">
          <div className="flex flex-col gap-sm max-w-2xl">
            <span className="font-caption text-caption-uppercase text-muted uppercase">
              Proven Work
            </span>
            <h2 className="font-display text-display-lg-mobile md:text-display-lg text-ink text-balance">
              Real-World Systems Delivered Across Industries
            </h2>
          </div>
          <Link href="/case-studies" className="link-inline shrink-0">
            <span>View All Case Studies</span>
            <Icon name="arrow_forward" className="w-[16px] h-[16px]" />
          </Link>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-lg">
          {CASE_STUDIES.map((study) => (
            <article
              key={study.title}
              className="bg-surface-card border border-hairline hover:border-hairline-strong rounded-xl p-xl flex flex-col justify-between gap-lg transition-colors duration-state-change"
            >
              <div className="flex flex-col gap-base">
                <span className="font-caption text-caption-uppercase text-accent-cyan uppercase">
                  {study.category}
                </span>
                <h3 className="font-title text-title-md text-ink">
                  <Link
                    href={`/case-studies/${study.id}`}
                    className="hover:text-primary transition-colors duration-state-change"
                  >
                    {study.title}
                  </Link>
                </h3>
                <div className="flex flex-col gap-xs">
                  <p className="font-body text-body-sm text-body">
                    <strong className="text-ink">Challenge:</strong> {study.challenge}
                  </p>
                  <p className="font-body text-body-sm text-body">
                    <strong className="text-ink">Solution:</strong> {study.solution}
                  </p>
                  <p className="font-body text-body-sm text-body">
                    <strong className="text-ink">Outcome:</strong> {study.outcome}
                  </p>
                </div>
              </div>
              <div className="flex flex-col gap-base pt-base border-t border-hairline">
                <div className="flex flex-wrap gap-xs">
                  {study.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-sm py-xxs rounded-xs bg-surface-card-elevated font-code text-code text-body"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <Link
                  href={`/case-studies/${study.id}`}
                  className="inline-flex items-center gap-xs font-button text-button text-ink hover:text-primary transition-colors duration-state-change self-start"
                >
                  <span>View Case Study</span>
                  <Icon name="arrow_outward" className="w-[16px] h-[16px]" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
