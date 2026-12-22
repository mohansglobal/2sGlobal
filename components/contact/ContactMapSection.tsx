"use client";

import { useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { MapBeaconDot } from "@/components/ui/MapBeaconDot";
import { MediaPreview } from "@/components/ui/MediaPreview";
import {
  CONTACT_HUBS,
  CONTACT_MAP_MEDIA,
  type ContactHubId,
  type ContactHubItem,
} from "@/data/site-content";

interface ContactMapSectionProps {
  selectedHubId: ContactHubId;
  activeHub: ContactHubItem;
  onSelectHub: (hubId: ContactHubId) => void;
}

const MIN_ZOOM = 1;
const MAX_ZOOM = 1.3;
const ZOOM_STEP = 0.15;

export function ContactMapSection({
  selectedHubId,
  activeHub,
  onSelectHub,
}: ContactMapSectionProps) {
  const [zoomLevel, setZoomLevel] = useState(1);

  return (
    <section
      aria-label="Global offices interactive map"
      className="relative w-full h-[300px] md:h-[360px] bg-canvas-deep border-b border-hairline overflow-hidden"
    >
      <div
        className="relative w-full h-full transition-transform duration-surface-enter ease-surface-enter"
        style={{ transform: `scale(${zoomLevel})` }}
      >
        <MediaPreview
          src={CONTACT_MAP_MEDIA.src}
          alt={CONTACT_MAP_MEDIA.alt}
          sizes="100vw"
          priority
          fallbackLabel="Global Offices Map"
        />
      </div>

      {/* Interactive Working Location Beacons */}
      {CONTACT_HUBS.map((hub) => (
        <MapBeaconDot
          key={hub.id}
          label={hub.pinCode}
          left={hub.pinLeft}
          top={hub.pinTop}
          isActive={hub.id === selectedHubId}
          showLabelOnRest
          onClick={() => onSelectHub(hub.id)}
        />
      ))}

      {/* Map Zoom Controls (Top-Left) */}
      <div className="absolute top-base left-base flex flex-col bg-canvas border border-hairline-strong rounded-md overflow-hidden">
        <button
          type="button"
          aria-label="Zoom in map"
          disabled={zoomLevel >= MAX_ZOOM}
          onClick={() =>
            setZoomLevel((prev) => Math.min(MAX_ZOOM, Number((prev + ZOOM_STEP).toFixed(2))))
          }
          className="w-[36px] h-[36px] flex items-center justify-center text-ink hover:bg-surface-card disabled:opacity-45 disabled:pointer-events-none border-b border-hairline transition-colors duration-state-change"
        >
          <Icon name="add" className="w-icon-md h-icon-md" />
        </button>
        <button
          type="button"
          aria-label="Zoom out map"
          disabled={zoomLevel <= MIN_ZOOM}
          onClick={() =>
            setZoomLevel((prev) => Math.max(MIN_ZOOM, Number((prev - ZOOM_STEP).toFixed(2))))
          }
          className="w-[36px] h-[36px] flex items-center justify-center text-ink hover:bg-surface-card disabled:opacity-45 disabled:pointer-events-none transition-colors duration-state-change"
        >
          <Icon name="remove" className="w-icon-md h-icon-md" />
        </button>
      </div>

      {/* Floating Active Office Card (Bottom-Left) */}
      <div className="absolute bottom-base left-base max-w-sm bg-canvas border border-hairline-strong rounded-lg p-base flex flex-col gap-xxs">
        <div className="flex items-center gap-xs">
          <Icon name="pin_drop" className="w-icon-sm h-icon-sm text-primary" />
          <span className="font-caption text-caption-uppercase text-primary uppercase">
            {activeHub.cardLabel}
          </span>
        </div>
        <p className="font-body text-body-sm text-ink">{activeHub.address}</p>
      </div>
    </section>
  );
}
