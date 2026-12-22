"use client";

import Link from "next/link";
import { useRef, type MouseEvent, type ReactNode } from "react";

interface GalaxyButtonProps {
  href: string;
  children: ReactNode;
  className?: string;
}

/**
 * Pill CTA button with a direction-aware sleek IDE / coding hover animation
 * that expands smoothly from the pointer entry edge.
 */
export function GalaxyButton({ href, children, className = "" }: GalaxyButtonProps) {
  const linkRef = useRef<HTMLAnchorElement | null>(null);

  function updatePointerOrigin(event: MouseEvent<HTMLAnchorElement>) {
    const el = linkRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    el.style.setProperty("--mx", `${x}px`);
    el.style.setProperty("--my", `${y}px`);
  }

  return (
    <Link
      ref={linkRef}
      href={href}
      onMouseEnter={updatePointerOrigin}
      onMouseMove={updatePointerOrigin}
      onMouseLeave={updatePointerOrigin}
      className={`galaxy-pill group/galaxy relative inline-flex items-center justify-center gap-xs h-[44px] px-lg overflow-hidden bg-canvas text-ink hover:text-on-dark focus-visible:text-on-dark font-button text-button rounded-pill transition-all duration-700 ease-out hover:shadow-[0_0_24px_rgba(0,81,59,0.5),0_0_10px_rgba(52,211,153,0.28)] focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-glow ${className}`}
    >
      <span aria-hidden="true" className="galaxy-pill-fill" />
      <span className="relative z-10 inline-flex items-center gap-xs">
        {children}
        <span
          aria-hidden="true"
          className="code-pill-cursor inline-block w-[6px] h-[14px] rounded-[1px] bg-[#34D399] opacity-0 group-hover/galaxy:opacity-100 group-focus-visible/galaxy:opacity-100 transition-opacity duration-500"
        />
      </span>
    </Link>
  );
}
