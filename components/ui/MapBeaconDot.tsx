interface MapBeaconDotProps {
  label: string;
  left: string;
  top: string;
  isActive?: boolean;
  showLabelOnRest?: boolean;
  compact?: boolean;
  onClick?: () => void;
}

/**
 * Interactive map marker displaying a blinking emerald beacon dot with
 * expanding radar wave ripples on hover and active selection.
 */
export function MapBeaconDot({
  label,
  left,
  top,
  isActive = false,
  showLabelOnRest = false,
  compact = false,
  onClick,
}: MapBeaconDotProps) {
  const dotSizeClass = compact ? "w-[8px] h-[8px]" : "w-[10px] h-[10px]";

  const content = (
    <>
      <span
        className={`pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 mb-[6px] px-xs py-[3px] rounded-xs font-caption text-[11px] leading-tight whitespace-nowrap shadow-md transition-all duration-150 ${
          isActive
            ? "bg-primary text-on-primary border border-primary"
            : "bg-ink text-on-dark"
        } ${
          showLabelOnRest
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-1 group-hover/pin:opacity-100 group-hover/pin:translate-y-0 group-focus-visible/pin:opacity-100 group-focus-visible/pin:translate-y-0"
        }`}
      >
        {label}
      </span>

      <span className={`relative inline-flex items-center justify-center ${dotSizeClass}`}>
        <span
          aria-hidden="true"
          className="map-wave-ring absolute inset-0 rounded-full bg-[#059669]/65"
        />
        <span
          aria-hidden="true"
          className="map-wave-ring-hover absolute inset-0 rounded-full bg-[#10B981]/60"
        />
        <span
          className={`map-dot-blink relative rounded-full bg-[#059669] ring-2 ring-canvas shadow-sm transition-transform duration-150 group-hover/pin:scale-125 ${dotSizeClass}`}
        />
      </span>
    </>
  );

  const sharedClass = `map-pin-trigger group/pin absolute -translate-x-1/2 -translate-y-1/2 flex items-center justify-center p-[6px] focus:outline-none hover:z-30 focus-visible:z-30 ${
    isActive ? "map-pin-active z-20" : "z-10"
  }`;

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        aria-label={`${label} working location`}
        aria-pressed={isActive}
        style={{ left, top }}
        className={`${sharedClass} cursor-pointer`}
      >
        {content}
      </button>
    );
  }

  return (
    <span
      tabIndex={0}
      role="img"
      aria-label={`${label} working location`}
      style={{ left, top }}
      className={`${sharedClass} cursor-default`}
    >
      {content}
    </span>
  );
}
