"use client";

import { useMemo, useState } from "react";
import { TechIcon } from "@/components/ui/TechIcon";
import { TECH_CATEGORIES, type TechCategoryId, type TechItem } from "@/data/site-content";

type TechFilter = "all" | TechCategoryId;

interface MarqueeItem extends TechItem {
  categoryLabel: string;
}

function TechMarqueeCard({ item }: { item: MarqueeItem }) {
  return (
    <div className="shrink-0 w-[235px] bg-surface-card border border-hairline hover:border-hairline-strong rounded-xl p-md flex items-center gap-base transition-colors duration-state-change">
      <div className="w-[42px] h-[42px] rounded-md bg-surface-card-elevated border border-hairline-strong flex items-center justify-center shrink-0">
        <TechIcon name={item.name} className="w-[22px] h-[22px]" />
      </div>
      <div className="min-w-0 flex flex-col">
        <div className="font-title text-title-sm text-ink truncate">{item.name}</div>
        <div className="font-caption text-caption text-muted truncate">{item.subtitle}</div>
      </div>
    </div>
  );
}

function InfiniteMarqueeRow({
  items,
  reverse = false,
}: {
  items: MarqueeItem[];
  reverse?: boolean;
}) {
  // Repeat items enough times inside each half so the track spans well past any viewport width.
  const repeatCount = items.length < 8 ? 3 : 1;
  const repeatedItems = useMemo(() => {
    const out: MarqueeItem[] = [];
    for (let i = 0; i < repeatCount; i += 1) {
      out.push(...items);
    }
    return out;
  }, [items, repeatCount]);

  return (
    <div className="tech-marquee-group relative overflow-hidden py-xxs">
      {/* Soft edge fade masks */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-xl sm:w-xxl z-10 bg-gradient-to-r from-canvas to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-xl sm:w-xxl z-10 bg-gradient-to-l from-canvas to-transparent"
      />

      <div className={`tech-marquee-track ${reverse ? "tech-marquee-reverse" : ""}`}>
        <div className="flex items-center gap-lg pr-lg shrink-0">
          {repeatedItems.map((item, idx) => (
            <TechMarqueeCard key={`${item.name}-a-${idx}`} item={item} />
          ))}
        </div>
        <div className="flex items-center gap-lg pr-lg shrink-0" aria-hidden="true">
          {repeatedItems.map((item, idx) => (
            <TechMarqueeCard key={`${item.name}-b-${idx}`} item={item} />
          ))}
        </div>
      </div>
    </div>
  );
}

export function TechStackSection() {
  const [activeTab, setActiveTab] = useState<TechFilter>("all");

  const allItems = useMemo<MarqueeItem[]>(
    () =>
      TECH_CATEGORIES.flatMap((category) =>
        category.items.map((item) => ({
          ...item,
          categoryLabel: category.label,
        }))
      ),
    []
  );

  const primaryRow = useMemo(() => {
    if (activeTab === "all") return allItems.slice(0, 12);
    const category = TECH_CATEGORIES.find((cat) => cat.id === activeTab);
    return (category?.items ?? []).map((item) => ({
      ...item,
      categoryLabel: category?.label ?? "",
    }));
  }, [activeTab, allItems]);

  const secondaryRow = useMemo(
    () => (activeTab === "all" ? allItems.slice(12) : []),
    [activeTab, allItems]
  );

  return (
    <section id="technology" className="py-section border-b border-hairline overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-lg">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-lg mb-xl">
          <div className="flex flex-col gap-sm max-w-2xl">
            <span className="font-caption text-caption-uppercase text-muted uppercase">
              Technology Stack
            </span>
            <h2 className="font-display text-display-lg-mobile md:text-display-lg text-ink text-balance">
              Proven Tools Behind Every Release.
            </h2>
          </div>
          <p className="font-body text-body-sm text-body max-w-sm">
            Modern frameworks, cloud infrastructure, and applied AI layers powering every build.
          </p>
        </div>

       
        <div
          role="tabpanel"
          id="tech-carousel-panel"
          aria-labelledby={`tech-tab-${activeTab}`}
          className="flex flex-col gap-base"
        >
          <InfiniteMarqueeRow items={primaryRow} />
          {secondaryRow.length > 0 ? (
            <InfiniteMarqueeRow items={secondaryRow} reverse />
          ) : null}
        </div>
      </div>
    </section>
  );
}
