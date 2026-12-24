import { CountryFlag } from "@/components/ui/CountryFlag";
import { GLOBAL_HUBS, type GlobalHubItem } from "@/data/site-content";

function CountryItem({ hub }: { hub: GlobalHubItem }) {
  return (
    <div className="group shrink-0 min-w-[130px] sm:min-w-[150px] flex flex-col items-center gap-sm py-xs">
      <CountryFlag
        code={hub.code}
        shape="circle"
        className="w-[48px] h-[48px] border border-hairline-strong/50 shadow-xs transition-transform duration-300 ease-out group-hover:scale-110"
      />
      <span className="font-title text-title-sm text-ink whitespace-nowrap">{hub.name}</span>
    </div>
  );
}

export function GlobalPresenceSection() {
  // With 8 hubs (~1,500px), one set per half spans the 1200px container for a seamless -50% loop.
  const halfTrackHubs = GLOBAL_HUBS;

  return (
    <section id="global-presence" className="py-section border-b border-hairline overflow-hidden">
      <div className="max-w-container mx-auto px-lg">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-lg mb-xxl">
          <div className="flex flex-col gap-sm max-w-2xl">
            <span className="font-caption text-caption-uppercase text-muted uppercase">
              International Footprint
            </span>
            <h2 className="font-display text-display-lg-mobile md:text-display-lg text-ink text-balance">
              Eight Countries. Unified Engineering Quality.
            </h2>
          </div>
        </div>

        <div className="tech-marquee-group relative overflow-hidden py-xs">
          {/* Soft edge fade masks */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-xl sm:w-xxl z-10 bg-gradient-to-r from-canvas to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 w-xl sm:w-xxl z-10 bg-gradient-to-l from-canvas to-transparent"
          />

          <div className="hub-marquee-track">
            <div className="flex items-center gap-xl sm:gap-xxl pr-xl sm:pr-xxl shrink-0">
              {halfTrackHubs.map((hub, idx) => (
                <CountryItem key={`${hub.code}-a-${idx}`} hub={hub} />
              ))}
            </div>
            <div
              className="flex items-center gap-xl sm:gap-xxl pr-xl sm:pr-xxl shrink-0"
              aria-hidden="true"
            >
              {halfTrackHubs.map((hub, idx) => (
                <CountryItem key={`${hub.code}-b-${idx}`} hub={hub} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
