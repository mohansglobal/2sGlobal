import { CASE_STUDIES } from "@/data/site-content";

export function CaseStudiesSection() {
  return (
    <section id="case-studies" className="py-section border-b border-hairline">
      <div className="max-w-[1200px] mx-auto px-lg">
        <div className="flex flex-col gap-sm mb-xxl max-w-2xl">
          <span className="font-caption text-caption-uppercase text-muted uppercase">
            Case Studies
          </span>
          <h2 className="font-display text-display-lg-mobile md:text-display-lg text-ink text-balance">
            Engineering Outcomes Across Complex Domains
          </h2>
        </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-lg">
          {CASE_STUDIES.map((study) => (
            <article
              key={study.title}
              className="bg-surface-card border border-hairline rounded-xl p-xl flex flex-col justify-between gap-lg"
            >
              <div className="flex flex-col gap-base">
                <span className="font-caption text-caption-uppercase text-accent-cyan uppercase">
                  {study.category}
                </span>
                <h3 className="font-title text-title-md text-ink">{study.title}</h3>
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
              <div className="flex flex-wrap gap-xs pt-base border-t border-hairline">
                {study.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-sm py-xxs rounded-xs bg-surface-card-elevated font-code text-code text-body"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
