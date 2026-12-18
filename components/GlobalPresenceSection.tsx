"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { CountryFlag } from "@/components/ui/CountryFlag";
import { Icon } from "@/components/ui/Icon";
import { GLOBAL_HUBS } from "@/data/site-content";

function getVisibleHubCount(width: number): number {
  if (width >= 1024) return 3;
  if (width >= 640) return 2;
  return 1;
}

export function GlobalPresenceSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [hubIndex, setHubIndex] = useState(0);
  const [maxIndex, setMaxIndex] = useState(() => Math.max(0, GLOBAL_HUBS.length - 3));
  const [translateX, setTranslateX] = useState(0);

  const syncLayout = useCallback((targetIndex: number) => {
    const track = trackRef.current;
    if (!track) return;

    const visible = getVisibleHubCount(window.innerWidth);
    const nextMaxIndex = Math.max(0, GLOBAL_HUBS.length - visible);
    const clampedIndex = Math.max(0, Math.min(targetIndex, nextMaxIndex));

    const firstSlide = track.children[0] as HTMLElement | undefined;
    const secondSlide = track.children[1] as HTMLElement | undefined;
    const stepWidth =
      firstSlide && secondSlide
        ? secondSlide.offsetLeft - firstSlide.offsetLeft
        : firstSlide
          ? firstSlide.offsetWidth + 48
          : 0;

    setMaxIndex(nextMaxIndex);
    setHubIndex(clampedIndex);
    setTranslateX(clampedIndex * stepWidth);
  }, []);



  useEffect(() => {
    const handleResize = () => syncLayout(hubIndex);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [hubIndex, syncLayout]);



  return (
    <section id="global-presence" className="py-section border-b border-hairline">
      <div className="max-w-container mx-auto px-lg">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-lg mb-xxl">
          <div className="flex flex-col gap-sm max-w-2xl">
            <span className="font-caption text-caption-uppercase text-muted uppercase">
              Global Presence
            </span>
            <h2 className="font-display text-display-lg-mobile md:text-display-lg text-ink text-balance">
              Six International Countries. One Engineering Standard.
            </h2>
          </div>

          <div className="flex items-center gap-xs shrink-0">
            <button
              type="button"
              aria-label="Previous country hubs"
              disabled={hubIndex <= 0}
              onClick={() => syncLayout(hubIndex - 1)}
              className="inline-flex items-center justify-center w-[40px] h-[40px] rounded-full bg-surface-card hover:bg-surface-card-elevated disabled:opacity-45 disabled:pointer-events-none border border-hairline-strong text-ink transition-colors duration-state-change"
            >
              <Icon name="arrow_back" className="w-[20px] h-[20px]" />
            </button>
            <button
              type="button"
              aria-label="Next country hubs"
              disabled={hubIndex >= maxIndex}
              onClick={() => syncLayout(hubIndex + 1)}
              className="inline-flex items-center justify-center w-[40px] h-[40px] rounded-full bg-surface-card hover:bg-surface-card-elevated disabled:opacity-45 disabled:pointer-events-none border border-hairline-strong text-ink transition-colors duration-state-change"
            >
              <Icon name="arrow_forward" className="w-[20px] h-[20px]" />
            </button>
          </div>
        </div>


        <div className="overflow-hidden">
          <div
            ref={trackRef}
            style={{ transform: `translateX(-${translateX}px)` }}
            className="flex items-center gap-xxl transition-transform duration-surface-enter ease-surface-enter"
          >
            {GLOBAL_HUBS.map((hub) => (
              <div key={hub.code} className="shrink-0 flex items-center gap-sm">
                <CountryFlag code={hub.code} />
                <span className="font-title text-title-sm text-ink">{hub.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
