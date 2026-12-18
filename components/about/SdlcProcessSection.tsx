import { SDLC_PHASES } from "@/data/site-content";

/**
 * 10-phase structured SDLC delivery process grid.
 */
export function SdlcProcessSection() {
  return (
    <section className="py-xxl bg-canvas">
      <div className="container-page">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-base mb-xl">
          <div className="flex flex-col gap-xxs">
            <span className="font-caption text-caption-uppercase text-muted uppercase">
              Our Process System
            </span>
            <h2 className="section-title">Structured SDLC Delivery</h2>
          </div>
          <p className="font-body text-body-sm text-body max-w-md">
            Ten disciplined phases from requirement gathering through production
            maintenance—ensuring precision, transparency, and zero guesswork.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-sm">
          {SDLC_PHASES.map((phase) => (
            <div
              key={phase.step}
              className="bg-surface-card border border-hairline rounded-lg p-md flex flex-col gap-xs"
            >
              <span className="font-code text-code text-primary tabular-nums">{phase.step}</span>
              <span className="font-title text-title-sm text-ink">{phase.title}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
