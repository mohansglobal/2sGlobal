"use client";

import { useState } from "react";
import { TECH_CATEGORIES, type TechCategoryId, type TechItem } from "@/data/site-content";

function TechBadge({ item }: { item: TechItem }) {
  if (item.badgeKind === "react") {
    return (
      <div className="w-[40px] h-[40px] rounded-md bg-surface-card-elevated flex items-center justify-center shrink-0">
        <svg
          className="w-lg h-lg text-accent-cyan"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="2.2" />
          <ellipse cx="12" cy="12" rx="10" ry="4.2" />
          <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(120 12 12)" />
        </svg>
      </div>
    );
  }

  if (item.badgeKind === "nextjs") {
    return (
      <div className="w-[40px] h-[40px] rounded-md bg-surface-card-elevated flex items-center justify-center shrink-0">
        <svg
          className="w-lg h-lg text-ink"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm4.6 14.9L9.8 8.2v7.3H8.4V7.2h1.6l6.7 8.6V7.2h1.4v9.7Z" />
        </svg>
      </div>
    );
  }

  if (item.badgeKind === "typescript") {
    return (
      <div className="w-[40px] h-[40px] rounded-md bg-surface-card-elevated flex items-center justify-center shrink-0">
        <svg
          className="w-lg h-lg text-primary-glow"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <rect x="3" y="3" width="18" height="18" rx="3" />
          <path
            d="M7.5 11.2h4.2v1.3H10.3v4.8H8.8v-4.8H7.5v-1.3Zm5.2 4.6c.4.3 1 .5 1.6.5.7 0 1.1-.3 1.1-.7 0-.5-.4-.7-1.2-1-1.1-.4-1.7-.9-1.7-1.9 0-1.1.9-1.8 2.2-1.8.7 0 1.4.2 1.8.4l-.4 1.2c-.3-.2-.8-.4-1.4-.4-.6 0-1 .3-1 .6 0 .4.4.6 1.2.9 1.1.4 1.7 1 1.7 2 0 1.1-.9 1.9-2.4 1.9-.8 0-1.6-.2-2-.5l.5-1.2Z"
            fill="#ffffff"
          />
        </svg>
      </div>
    );
  }

  if (item.badgeKind === "tailwind") {
    return (
      <div className="w-[40px] h-[40px] rounded-md bg-surface-card-elevated flex items-center justify-center shrink-0">
        <svg
          className="w-lg h-lg text-accent-cyan"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C13.39 10.83 14.52 12 17 12c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C15.61 7.17 14.48 6 12 6ZM7 12c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C8.39 16.83 9.52 18 12 18c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C10.61 13.17 9.48 12 7 12Z" />
        </svg>
      </div>
    );
  }

  return (
    <div
      className={`w-[40px] h-[40px] rounded-md bg-surface-card-elevated flex items-center justify-center shrink-0 font-code text-code ${
        item.codeColorClass ?? "text-ink"
      }`}
    >
      {item.codeLabel}
    </div>
  );
}

export function TechStackSection() {
  const [activeTab, setActiveTab] = useState<TechCategoryId>("frontend");
  const currentCategory =
    TECH_CATEGORIES.find((cat) => cat.id === activeTab) ?? TECH_CATEGORIES[0];

  return (
    <section id="technology" className="py-section border-b border-hairline">
      <div className="max-w-[1200px] mx-auto px-lg">
        <div className="flex flex-col gap-sm mb-xl">
          <span className="font-caption text-caption-uppercase text-muted uppercase">
            Technology &amp; Innovation
          </span>
          <h2 className="font-display text-display-lg-mobile md:text-display-lg text-ink text-balance">
            Building Tomorrow With Today&apos;s Technologies.
          </h2>
        </div>

        <div
          role="tablist"
          aria-label="Technology Stack Categories"
          className="flex flex-wrap gap-xs mb-xl border-b border-hairline pb-base"
        >
          {TECH_CATEGORIES.map((category) => {
            const isActive = category.id === activeTab;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                id={`tech-tab-${category.id}`}
                aria-selected={isActive}
                aria-controls={`tech-panel-${category.id}`}
                onClick={() => setActiveTab(category.id)}
                className={`px-base py-xs rounded-md font-button text-button transition-colors duration-state-change ${
                  isActive
                    ? "bg-primary text-on-primary"
                    : "bg-surface-card text-body hover:text-ink border border-hairline"
                }`}
              >
                {category.label}
              </button>
            );
          })}
        </div>

        <div
          role="tabpanel"
          id={`tech-panel-${currentCategory.id}`}
          aria-labelledby={`tech-tab-${currentCategory.id}`}
          className="grid grid-cols-2 md:grid-cols-4 gap-lg"
        >
          {currentCategory.items.map((item) => (
            <div
              key={item.name}
              className="bg-surface-card border border-hairline rounded-lg p-md flex items-center gap-base"
            >
              <TechBadge item={item} />
              <div className="min-w-0">
                <div className="font-title text-title-sm text-ink">{item.name}</div>
                <div className="font-caption text-caption text-muted">{item.subtitle}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
