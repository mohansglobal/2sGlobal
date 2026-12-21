"use client";

import { useState } from "react";
import { CountryFlag } from "@/components/ui/CountryFlag";
import { GLOBAL_HUBS, type GlobalHubItem } from "@/data/site-content";

function HubCard({ hub }: { hub: GlobalHubItem }) {
  return (
    <div className="group shrink-0 min-w-[230px] bg-surface-card hover:bg-canvas border border-hairline hover:border-primary/40 rounded-xl px-lg py-md flex items-center justify-between gap-base transition-all duration-300 ease-out hover:-translate-y-1">
      <div className="flex items-center gap-sm">
        <div className="transition-transform duration-300 ease-out group-hover:scale-105">
          <CountryFlag code={hub.code} />
        </div>
        <div className="flex flex-col">
          <span className="font-title text-title-sm text-ink">{hub.name}</span>
          <span className="font-caption text-caption text-muted">Active Hub</span>
        </div>
      </div>

      <span className="inline-flex items-center gap-xxs px-xs py-xxs rounded-xs bg-surface-card-elevated border border-hairline font-code text-code text-primary">
        <span className="w-[6px] h-[6px] rounded-full bg-primary animate-pulse" aria-hidden="true" />
        {hub.code}
      </span>
    </div>
  );
}

export function GlobalPresenceSection() {
  const [isPaused, setIsPaused] = useState(false);

  // Repeat the 6 hubs twice per half so the seamless -50% loop spans past wide viewports.
  const halfTrackHubs = [...GLOBAL_HUBS, ...GLOBAL_HUBS];

  return (
    <section id="global-presence" className="py-section border-b border-hairline overflow-hidden">
      <div className="max-w-container mx-auto px-lg">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-lg mb-xxl">
          <div className="flex flex-col gap-sm max-w-2xl">
            <span className="font-caption text-caption-uppercase text-muted uppercase">
              International Footprint
            </span>
            <h2 className="font-display text-display-lg-mobile md:text-display-lg text-ink text-balance">
              Six Countries. Unified Engineering Quality.
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setIsPaused((prev) => !prev)}
            aria-pressed={isPaused}
            className="inline-flex items-center gap-xs h-[36px] px-base rounded-pill bg-surface-card hover:bg-surface-card-elevated border border-hairline-strong font-caption text-caption text-ink transition-colors duration-state-change self-start md:self-auto shrink-0 cursor-pointer"
          >
            <span
              className={`w-[7px] h-[7px] rounded-full ${
                isPaused ? "bg-muted" : "bg-primary animate-pulse"
              }`}
              aria-hidden="true"
            />
            <span>{isPaused ? "Paused · Resume" : "Live Orbit · Pause"}</span>
          </button>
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

          <div className={`hub-marquee-track ${isPaused ? "hub-marquee-paused" : ""}`}>
            <div className="flex items-center gap-lg pr-lg shrink-0">
              {halfTrackHubs.map((hub, idx) => (
                <HubCard key={`${hub.code}-a-${idx}`} hub={hub} />
              ))}
            </div>
            <div className="flex items-center gap-lg pr-lg shrink-0" aria-hidden="true">
              {halfTrackHubs.map((hub, idx) => (
                <HubCard key={`${hub.code}-b-${idx}`} hub={hub} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
