"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { Icon } from "@/components/ui/Icon";
import { NAV_LINKS } from "@/data/site-content";

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const isContactPage = pathname === "/contact";
  const ctaHref = isContactPage ? "#contact-form" : "/#contact";
  
  
  return (
    <header className="sticky top-0 z-50 bg-canvas border-b border-hairline">
      <div className="container-page h-[76px] flex items-center justify-between gap-lg">
        <BrandLogo />

        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-lg">
          {NAV_LINKS.map((item) => {
            const isCurrent = item.href.startsWith("/") && !item.href.startsWith("/#") && pathname === item.href;
            const isActiveHome = item.strong && pathname === "/";
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isCurrent ? "page" : undefined}
                className={`font-nav text-nav-link ${isCurrent
                    ? "text-primary"
                    : isActiveHome
                      ? "text-body-strong"
                      : "text-body"
                  } hover:text-ink transition-colors duration-state-change`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-sm shrink-0">
          <Link href="/hire-us" className="hidden sm:inline-flex btn-secondary">
            <span>Hire Us</span>
          </Link>
          <Link href={ctaHref} className="hidden sm:inline-flex btn-primary">
            <span>Book a Call</span>
          </Link>

          <button
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden btn-icon"
          >
            <Icon name={mobileMenuOpen ? "close" : "menu"} className="w-icon h-icon" />
          </button>
        </div>
      </div>

      {mobileMenuOpen ? (
        <div
          id="mobile-menu"
          className="lg:hidden border-t border-hairline bg-canvas px-lg py-base"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-sm">
            {NAV_LINKS.map((item) => {
              const isCurrent = item.href.startsWith("/") && !item.href.startsWith("/#") && pathname === item.href;
              const isActiveHome = item.strong && pathname === "/";
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isCurrent ? "page" : undefined}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`font-nav text-nav-link ${isCurrent
                      ? "text-primary"
                      : isActiveHome
                        ? "text-body-strong"
                        : "text-body"
                    } py-xs`}
                >
                  {item.label}
                </Link>
              );
            })}
            <div className="flex flex-col gap-xs mt-xs">
              <Link
                href="/hire-us"
                onClick={() => setMobileMenuOpen(false)}
                className="btn-secondary"
              >
                Hire Us
              </Link>
              <Link
                href={ctaHref}
                onClick={() => setMobileMenuOpen(false)}
                className="btn-primary"
              >
                Book a Call
              </Link>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
