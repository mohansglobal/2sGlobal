import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { MediaPreview } from "@/components/ui/MediaPreview";
import { HERO_MEDIA } from "@/data/site-content";



export function HeroSection() {

  return (
    <section
      id="home"
      className="relative overflow-hidden min-h-[480px] flex items-end border-b border-hairline bg-ink"
    > 
      <MediaPreview
        src={HERO_MEDIA.backgroundSrc}
        alt={HERO_MEDIA.backgroundAlt}
        sizes="100vw"
        priority
        className="object-cover"
      />
      <div
        className="absolute inset-0 bg-gradient-to-tr from-ink/95 via-ink/75 md:via-ink/60 to-ink/20"
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-[1200px] mx-auto px-lg pt-section pb-xxl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-xl items-end">
          {/* Bottom-Left: Display Headline, Supporting Copy & Dual CTAs */}
          <div className="lg:col-span-7 flex flex-col items-start gap-lg">


            <h1 className="font-display text-display-xl-mobile md:text-display-xl text-on-dark text-balance">
              Purpose-Built Software &amp; AI Systems for Modern Enterprises.
            </h1>

            <p className="font-body text-body-md text-on-dark max-w-xl text-pretty">
              2S Global Technologies partners with growing organizations to architect resilient web
              and mobile platforms, modernize ERP operations, and embed practical AI into everyday
              workflows.
            </p>
              
            <div className="flex flex-wrap items-center gap-sm pt-xs">
              <Link
                href="#contact"
                className="inline-flex items-center justify-center gap-xs h-[44px] px-lg bg-canvas hover:bg-surface-card-elevated text-ink font-button text-button rounded-pill transition-colors duration-state-change"
              >
                <span>Start Your Build</span>
              </Link>

              <Link
                href="#services"
                aria-label="Explore Services"
                className="inline-flex items-center justify-center w-[44px] h-[44px] bg-canvas hover:bg-surface-card-elevated text-ink rounded-full transition-colors duration-state-change"
              >
                <Icon name="arrow_outward" className="w-[20px] h-[20px]" />
              </Link>
            </div>
          </div>


          {/* Bottom-Right: 3-Card Bento Cluster */}
          <div className="lg:col-span-5 flex flex-col gap-sm">
            <div className="bg-canvas rounded-xl p-lg border border-hairline grid grid-cols-12 gap-base items-center">
              <div className="col-span-8 flex flex-col items-start gap-sm">
                <div className="flex flex-col gap-xxs">
                  <h2 className="font-title text-title-sm text-ink">
                    Custom ERP &amp; Applied AI
                  </h2>
                  <p className="font-body text-body-sm text-body">
                    Unified operational platforms, workflow automation, and cloud-ready systems.
                  </p>
                </div>
                <Link
                  href="#services"
                  className="inline-flex items-center gap-xs h-[32px] px-base bg-primary hover:bg-primary-active text-on-primary font-button text-button rounded-pill transition-colors duration-state-change"
                >
                  <span>Explore Services</span>
                </Link>
              </div>
              <div className="relative col-span-4 aspect-square rounded-lg overflow-hidden bg-surface-card border border-hairline">
                <MediaPreview
                  src={HERO_MEDIA.bentoPreviewSrc}
                  alt={HERO_MEDIA.bentoPreviewAlt}
                  sizes="140px"
                  fallbackLabel="Enterprise AI"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-sm">
              <div className="bg-canvas rounded-xl p-md border border-hairline flex flex-col justify-between gap-base">
                <div className="flex items-center justify-between">
                  <Icon name="public" className="w-[20px] h-[20px] text-primary" />
                  <span className="font-code text-code text-muted">DELIVERY</span>
                </div>
                <div className="flex flex-col gap-xxs">
                  <span className="font-display text-display-sm text-ink tabular-nums">
                    11 Countries
                  </span>
                  <span className="font-caption text-caption text-body">
                    UK · US · AE · HK · BE · NL · DE · ES · IT · DK · FR
                  </span>
                </div>
              </div>

              <div className="bg-canvas rounded-xl p-md border border-hairline flex flex-col justify-between gap-base">
                <div className="flex items-center justify-between">
                  <span className="font-display text-display-sm text-ink tabular-nums">14+</span>
                  <Icon name="deployed_code" className="w-[20px] h-[20px] text-primary" />
                </div>
                <div className="flex flex-col gap-xxs">
                  <span className="font-title text-title-sm text-ink">Live Platforms</span>
                  <span className="font-caption text-caption text-body">8 Engineering Practices</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
