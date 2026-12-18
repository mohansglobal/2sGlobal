import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { TEAM_PRACTICES } from "@/data/site-content";

export function TeamSection() {
  return (
    <section id="team" className="py-section border-b border-hairline">
      <div className="max-w-[1200px] mx-auto px-lg flex flex-col gap-xxl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-xl items-start">
          <div className="lg:col-span-5 flex flex-col gap-sm">
            <span className="font-caption text-caption-uppercase text-muted uppercase">
              Our Team
            </span>
            <h2 className="font-display text-display-lg-mobile md:text-display-lg text-ink text-balance">
              Leadership &amp; Engineering Practice
            </h2>
            <p className="font-body text-body-sm text-body">
              Multidisciplinary teams across software architecture, AI engineering, product design,
              and cloud operations.
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-base">
            {TEAM_PRACTICES.map((practice) => (
              <div
                key={practice.title}
                className="bg-surface-card border border-hairline rounded-lg p-lg flex flex-col gap-xs"
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-title text-title-sm text-ink">{practice.title}</h3>
                  <span className="font-code text-code text-muted">{practice.tag}</span>
                </div>
                <p className="font-body text-body-sm text-body">{practice.description}</p>
              </div>
            ))}
          </div>
        </div>
        {/* Client Partnerships / Testimonials */}
        <div className="bg-surface-card border border-hairline rounded-xl p-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-lg">
          <div className="flex flex-col gap-xs max-w-2xl">
            <span className="font-caption text-caption-uppercase text-muted uppercase">
              Client Partnerships
            </span>
            <h3 className="font-display text-display-sm text-ink">
              Built on Long-Term Engineering Trust
            </h3>
            <p className="font-body text-body-sm text-body">
              Verified client testimonials and leadership profiles from 2sglobal.co connect
              directly here—keeping every partner attribution 100% authentic.
            </p>
          </div>
          <Link
            href="#contact"
            className="inline-flex items-center justify-center gap-xs h-[40px] px-md bg-surface-card-elevated hover:bg-surface-strong text-body-strong font-button text-button rounded-md border border-hairline-strong shrink-0 transition-colors duration-state-change"
          >
            <span>Request References</span>
            <Icon name="arrow_forward" className="w-[16px] h-[16px]" />
          </Link>
        </div>
      </div>
    </section>
  );
}
