"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { Icon } from "@/components/ui/Icon";
import { NAV_LINKS } from "@/data/site-content";

function isNavItemActive(href: string, pathname: string): boolean {
  if (href === "/#home") {
    return pathname === "/";
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Navbar() {
  // const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const isContactPage = pathname === "/contact";
  const isHireUsPage = pathname === "/hire-us";
  const ctaHref = isContactPage ? "#contact-form" : "/#contact";

  return (
    <header className="sticky top-0 z-50 bg-canvas border-b border-hairline">
      <div className="container-page h-[76px] flex items-center justify-between gap-lg">
        <BrandLogo />

        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-lg">
          {NAV_LINKS.map((item) => {
            const isActive = isNavItemActive(item.href, pathname);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`group relative py-xs font-nav text-nav-link transition-colors duration-state-change ${isActive ? "text-primary" : "text-body hover:text-ink"
                  }`}
              >
                <span>{item.label}</span>
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute left-0 right-0 bottom-0 h-[2px] rounded-full bg-primary transition-transform duration-200 origin-left ${isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    }`}
                />
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-sm shrink-0">
          <Link
            href="/hire-us"
            aria-current={isHireUsPage ? "page" : undefined}
            className={`hidden sm:inline-flex btn-secondary ${isHireUsPage ? "!border-primary !text-primary" : ""
              }`}
          >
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
              const isActive = isNavItemActive(item.href, pathname);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`w-fit font-nav text-nav-link py-xs border-b-2 transition-colors duration-state-change ${isActive
                    ? "text-primary border-primary"
                    : "text-body border-transparent hover:text-ink"
                    }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <div className="flex flex-col gap-xs mt-xs">
              <Link
                href="/hire-us"
                aria-current={isHireUsPage ? "page" : undefined}
                onClick={() => setMobileMenuOpen(false)}
                className={`btn-secondary ${isHireUsPage ? "!border-primary !text-primary" : ""
                  }`}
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
