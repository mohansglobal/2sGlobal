"use client";

import { useEffect, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { MediaPreview } from "@/components/ui/MediaPreview";
import { SDLC_PHASES, type IconName, type SdlcPhaseItem } from "@/data/site-content";

const SDLC_BRANCH_ICONS: IconName[] = [
  "visibility",
  "handshake",
  "architecture",
  "hub",
  "layers",
  "terminal",
  "verified_user",
  "deployed_code",
  "auto_awesome",
  "support_agent",
];

interface Point {
  x: number;
  y: number;
  turnOffset?: number;
}

const DESKTOP_VIEWBOX = { width: 1000, height: 470 };
const DESKTOP_POINTS: Point[] = [
  { x: 95, y: 78 },
  { x: 295, y: 140 },
  { x: 495, y: 78 },
  { x: 695, y: 140 },
  { x: 895, y: 78, turnOffset: 88 },
  { x: 895, y: 292 },
  { x: 695, y: 354 },
  { x: 495, y: 292 },
  { x: 295, y: 354 },
  { x: 95, y: 292 },
];

const MOBILE_VIEWBOX = { width: 400, height: 730 };
const MOBILE_POINTS: Point[] = [
  { x: 105, y: 66 },
  { x: 295, y: 84, turnOffset: 82 },
  { x: 295, y: 204 },
  { x: 105, y: 222, turnOffset: -82 },
  { x: 105, y: 342 },
  { x: 295, y: 360, turnOffset: 82 },
  { x: 295, y: 480 },
  { x: 105, y: 498, turnOffset: -82 },
  { x: 105, y: 618 },
  { x: 295, y: 636 },
];

function buildCurvySegment(a: Point, b: Point): string {
  if (a.turnOffset !== undefined) {
    const cx = a.x + a.turnOffset;
    return `M ${a.x} ${a.y} C ${cx} ${a.y}, ${cx} ${b.y}, ${b.x} ${b.y}`;
  }
  const midX = (a.x + b.x) / 2;
  return `M ${a.x} ${a.y} C ${midX} ${a.y}, ${midX} ${b.y}, ${b.x} ${b.y}`;
}

interface CurvyWaveTrackProps {
  points: Point[];
  viewBox: { width: number; height: number };
  activeIndex: number;
  className: string;
}

function CurvyWaveTrack({
  points,
  viewBox,
  activeIndex,
  className,
}: CurvyWaveTrackProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox={`0 0 ${viewBox.width} ${viewBox.height}`}
      preserveAspectRatio="none"
      className={`pointer-events-none absolute inset-0 w-full h-full ${className}`}
    >
      {points.slice(0, -1).map((point, index) => {
        const nextPoint = points[index + 1];
        const d = buildCurvySegment(point, nextPoint);
        const isLit = index < activeIndex;

        return (
          <g key={`${point.x}-${point.y}-${nextPoint.x}-${nextPoint.y}`}>
            <path
              d={d}
              fill="none"
              stroke="var(--color-hairline-strong)"
              strokeWidth={2.5}
              strokeDasharray="6 6"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
            />
            <path
              d={d}
              fill="none"
              stroke="var(--color-primary)"
              strokeWidth={3}
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
              pathLength={1}
              strokeDasharray={1}
              strokeDashoffset={isLit ? 0 : 1}
              style={{ transition: "stroke-dashoffset 600ms ease-out" }}
            />
          </g>
        );
      })}
    </svg>
  );
}

interface RoundPhaseNodeProps {
  phase: SdlcPhaseItem;
  icon: IconName;
  index: number;
  desktopPos: Point;
  mobilePos: Point;
  activeIndex: number;
  revealedIndex: number;
  onSelect: (index: number) => void;
}

function RoundPhaseNode({
  phase,
  icon,
  index,
  desktopPos,
  mobilePos,
  activeIndex,
  revealedIndex,
  onSelect,
}: RoundPhaseNodeProps) {
  const isRevealed = index <= revealedIndex;
  const isActive = index === activeIndex;
  const isCompleted = index < activeIndex;

  const desktopStyle = {
    left: `${(desktopPos.x / DESKTOP_VIEWBOX.width) * 100}%`,
    top: `${(desktopPos.y / DESKTOP_VIEWBOX.height) * 100}%`,
  };
  const mobileStyle = {
    left: `${(mobilePos.x / MOBILE_VIEWBOX.width) * 100}%`,
    top: `${(mobilePos.y / MOBILE_VIEWBOX.height) * 100}%`,
  };

  function renderCircleButton(positionClass: string, style: { left: string; top: string }) {
    return (
      <button
        type="button"
        onClick={() => onSelect(index)}
        aria-label={`Inspect ${phase.title}`}
        aria-current={isActive ? "step" : undefined}
        style={style}
        className={`${positionClass} -translate-x-1/2 -translate-y-1/2 z-10 group cursor-pointer focus:outline-none ${
          isActive ? "z-20" : ""
        }`}
      >
        <div
          className={`relative w-[88px] h-[88px] sm:w-[96px] sm:h-[96px] md:w-[94px] md:h-[94px] lg:w-[112px] lg:h-[112px] rounded-full transition-all duration-500 ease-out ${
            isRevealed ? "opacity-100 scale-100" : "opacity-35 scale-90"
          } ${
            isActive
              ? "scale-105 shadow-lg ring-4 ring-primary/25"
              : "hover:scale-105"
          }`}
        >
          {isActive ? (
            <span
              aria-hidden="true"
              className="absolute inset-0 rounded-full bg-primary/30 animate-ping"
            />
          ) : null}

          <div
            className={`relative w-full h-full rounded-full overflow-hidden border-2 bg-canvas-deep transition-colors duration-300 ${
              isActive
                ? "border-primary"
                : isCompleted
                ? "border-primary/70"
                : "border-hairline-strong group-hover:border-primary/70"
            }`}
          >
            <MediaPreview
              src={phase.imageSrc}
              alt={phase.imageAlt}
              sizes="120px"
              priority={index < 2}
              className="object-cover transition-transform duration-300 ease-out group-hover:scale-110"
              fallbackLabel={phase.title}
            />
          </div>

          <span
            className={`absolute -top-[2px] -right-[2px] z-10 w-[26px] h-[26px] lg:w-[28px] lg:h-[28px] rounded-full border flex items-center justify-center shadow-xs transition-colors duration-300 ${
              isActive
                ? "bg-primary text-on-primary border-canvas"
                : isCompleted
                ? "bg-canvas text-primary border-primary"
                : "bg-canvas text-ink border-hairline-strong"
            }`}
          >
            <Icon name={icon} className="w-[13px] h-[13px]" />
          </span>
        </div>

        <span
          className={`absolute top-full left-1/2 -translate-x-1/2 mt-[6px] w-max max-w-[124px] lg:max-w-[148px] text-center px-xs py-[3px] rounded-md border font-title text-[11px] lg:text-[12px] leading-[1.15] shadow-xs transition-colors duration-300 ${
            isActive
              ? "bg-primary text-on-primary border-primary"
              : "bg-canvas/95 text-ink border-hairline"
          }`}
        >
          {phase.title}
        </span>
      </button>
    );
  }

  return (
    <>
      {renderCircleButton("hidden md:block absolute", desktopStyle)}
      {renderCircleButton("md:hidden absolute", mobileStyle)}
    </>
  );
}

/**
 * Compact wavy tree of circular SDLC nodes connected by a step-by-step animated curvy SVG path.
 */
export function SdlcProcessSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [revealedIndex, setRevealedIndex] = useState(0);
  const [cycleSeed, setCycleSeed] = useState(0);

  useEffect(() => {
    if (revealedIndex >= SDLC_PHASES.length - 1) return;

    const timer = window.setTimeout(() => {
      setRevealedIndex((prev) => Math.min(prev + 1, SDLC_PHASES.length - 1));
    }, 150);

    return () => window.clearTimeout(timer);
  }, [revealedIndex]);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SDLC_PHASES.length);
    }, 2000);

    return () => window.clearInterval(interval);
  }, [cycleSeed]);

  function handleSelectNode(index: number) {
    setActiveIndex(index);
    setRevealedIndex((prev) => Math.max(prev, index));
    setCycleSeed((prev) => prev + 1);
  }

  // const activePhase = SDLC_PHASES[activeIndex];

  return (
    <section className="py-xxl bg-canvas">
      <div className="container-page">
        <div className="flex flex-col items-center text-center gap-xxs max-w-2xl mx-auto mb-lg">
          <span className="font-caption text-caption-uppercase text-primary uppercase">
            Structured Flow
          </span>
          <h2 className="section-title">Our Process System</h2>
        </div>

        {/* Active Circle Detail Bar */}
        {/* <div className="mb-lg bg-surface-card border border-hairline rounded-xl p-base flex flex-col sm:flex-row sm:items-center justify-between gap-sm">
          <div className="flex items-start sm:items-center gap-sm min-w-0">
            <span className="w-[36px] h-[36px] rounded-full bg-primary text-on-primary flex items-center justify-center shrink-0">
              <Icon
                name={SDLC_BRANCH_ICONS[activeIndex] ?? "layers"}
                className="w-[16px] h-[16px]"
              />
            </span>
            <div className="flex flex-col gap-[2px] min-w-0">
              <span className="font-title text-title-sm text-ink">
                {activePhase.title}
              </span>
              <span className="font-body text-body-sm text-body">
                {activePhase.description}
              </span>
            </div>
          </div>
          <span className="badge-tag shrink-0 self-start sm:self-center">
            {activePhase.deliverable}
          </span>
        </div> */}

        {/* Compact Curvy Wave of Round Circles */}
        <div className="relative w-full h-[730px] md:h-[440px] lg:h-[470px]  border border-[#FBF8F5] rounded-4xl overflow-hidden">
          <CurvyWaveTrack
            points={DESKTOP_POINTS}
            viewBox={DESKTOP_VIEWBOX}
            activeIndex={activeIndex}
            className="hidden md:block"
          />
          <CurvyWaveTrack
            points={MOBILE_POINTS}
            viewBox={MOBILE_VIEWBOX}
            activeIndex={activeIndex}
            className="md:hidden"
          />

          {SDLC_PHASES.map((phase, index) => (
            <RoundPhaseNode
              key={phase.step}
              phase={phase}
              icon={SDLC_BRANCH_ICONS[index] ?? "layers"}
              index={index}
              desktopPos={DESKTOP_POINTS[index]}
              mobilePos={MOBILE_POINTS[index]}
              activeIndex={activeIndex}
              revealedIndex={revealedIndex}
              onSelect={handleSelectNode}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
