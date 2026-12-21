import { MediaPreview } from "@/components/ui/MediaPreview";
import { SDLC_PHASES } from "@/data/site-content";

/**
 * 10-phase visual step-by-step SDLC delivery process.
 */
export function SdlcProcessSection() {
  return (
    <section className="py-section bg-canvas">
      <div className="container-page">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-base mb-xxl">
          <div className="flex flex-col gap-xxs max-w-2xl">
            <span className="font-caption text-caption-uppercase text-primary uppercase">
              Our Process System
            </span>
            <h2 className="section-title">Structured SDLC Delivery</h2>
          </div>
          <p className="font-body text-body-sm text-body max-w-md">
            Ten sequential engineering phases from requirement gathering through production
            maintenance—ensuring clarity, quality, and predictable launches.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-lg items-stretch">
          {SDLC_PHASES.map((phase, index) => (
            <article
              key={phase.step}
              className="group bg-surface-card border border-hairline hover:border-hairline-strong rounded-xl overflow-hidden grid grid-cols-1 sm:grid-cols-12 transition-colors duration-state-change"
            >
              <div className="relative sm:col-span-5 aspect-[4/3] sm:aspect-auto sm:min-h-[190px] bg-canvas-deep border-b sm:border-b-0 sm:border-r border-hairline overflow-hidden">
                <MediaPreview
                  src={phase.imageSrc}
                  alt={phase.imageAlt}
                  sizes="(max-width: 640px) 100vw, 240px"
                  priority={index < 2}
                  className="object-cover transition-transform duration-300 ease-out group-hover:scale-105"
                  fallbackLabel={`Step ${phase.step}`}
                />
                <span className="absolute top-sm left-sm z-10 px-xs py-xxs rounded-xs bg-ink/85 text-on-dark font-code text-code tabular-nums">
                  STEP {phase.step}
                </span>
              </div>

              <div className="sm:col-span-7 p-lg flex flex-col justify-between gap-sm">
                <div className="flex flex-col gap-xs">
                  <span className="font-caption text-caption-uppercase text-primary uppercase">
                    Phase {phase.step} of 10
                  </span>
                  <h3 className="font-title text-title-md text-ink">{phase.title}</h3>
                  <p className="font-body text-body-sm text-body text-pretty">
                    {phase.description}
                  </p>
                </div>

                <div className="pt-xs border-t border-hairline flex items-center justify-between gap-xs">
                  <span className="font-caption text-caption text-muted">Deliverable</span>
                  <span className="badge-tag">{phase.deliverable}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
