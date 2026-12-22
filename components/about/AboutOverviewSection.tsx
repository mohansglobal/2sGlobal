import { MediaPreview } from "@/components/ui/MediaPreview";
import {
  ABOUT_FOOTPRINT_MEDIA,
  ABOUT_FOOTPRINT_STATS,
  ABOUT_OVERVIEW_PILLARS,
} from "@/data/site-content";

/**
 * Compact overview hero, core pillars, and global footprint stats card for the About page.
 */
export function AboutOverviewSection() {
  return (
    <section id="about-overview" className="py-xxl border-b border-hairline bg-canvas">
      <div className="container-page">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-xl items-center">
          <div className="lg:col-span-6 flex flex-col gap-lg">
            <div className="flex flex-col gap-sm">
              <span className="font-caption text-caption-uppercase text-primary uppercase">
                About 2S Global Technologies
              </span>
              <h1 className="font-display text-display-xl-mobile md:text-display-xl text-ink text-balance">
                Built to Scale. Engineered to Last.
              </h1>
              <p className="font-body text-body-md text-body max-w-prose text-pretty">
                Headquartered in London, United Kingdom, we are a digital transformation partner
                empowering businesses worldwide with scalable software, enterprise ERP systems,
                and intelligent automation.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-sm pt-xs">
              {ABOUT_OVERVIEW_PILLARS.map((pillar) => (
                <div
                  key={pillar.title}
                  className="bg-surface-card border border-hairline rounded-lg p-base flex flex-col gap-xxs"
                >
                  <span className="font-title text-title-sm text-ink">{pillar.title}</span>
                  <span className="font-body text-body-sm text-body">{pillar.description}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="bg-surface-card border border-hairline rounded-xl overflow-hidden">
              <div className="relative aspect-video bg-canvas-deep border-b border-hairline overflow-hidden">
                <MediaPreview
                  src={ABOUT_FOOTPRINT_MEDIA.src}
                  alt={ABOUT_FOOTPRINT_MEDIA.alt}
                  sizes="(max-width: 1024px) 100vw, 560px"
                  priority
                  className="object-cover"
                  fallbackLabel="Global Footprint"
                />
              </div>
              <div className="p-lg grid grid-cols-2 sm:grid-cols-4 gap-base">
                {ABOUT_FOOTPRINT_STATS.map((stat) => (
                  <div key={stat.label} className="flex flex-col gap-xxs">
                    <span className="font-display text-display-sm text-ink tabular-nums">
                      {stat.value}
                    </span>
                    <span className="font-caption text-caption text-body">{stat.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
