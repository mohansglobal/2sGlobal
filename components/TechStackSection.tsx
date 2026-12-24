import { TechIcon } from "@/components/ui/TechIcon";
import { TECH_CATEGORIES, type TechItem } from "@/data/site-content";

interface MarqueeItem extends TechItem {
  categoryLabel: string;
}

function TechMarqueeItem({ item }: { item: MarqueeItem }) {
  return (
    <div className="group shrink-0 min-w-[120px] sm:min-w-[136px] flex flex-col items-center gap-sm py-xs">
      <TechIcon
        name={item.name}
        className="w-[38px] h-[38px] transition-transform duration-300 ease-out group-hover:scale-110"
      />
      <span className="font-title text-title-sm text-ink whitespace-nowrap">
        {item.name}
      </span>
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
  const repeatedItems = items.length < 8 ? [...items, ...items, ...items] : items;

  return (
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

      <div className={`tech-marquee-track ${reverse ? "tech-marquee-reverse" : ""}`}>
        <div className="flex items-center gap-xl sm:gap-xxl pr-xl sm:pr-xxl shrink-0">
          {repeatedItems.map((item, idx) => (
            <TechMarqueeItem key={`${item.name}-a-${idx}`} item={item} />
          ))}
        </div>
        <div
          className="flex items-center gap-xl sm:gap-xxl pr-xl sm:pr-xxl shrink-0"
          aria-hidden="true"
        >
          {repeatedItems.map((item, idx) => (
            <TechMarqueeItem key={`${item.name}-b-${idx}`} item={item} />
          ))}
        </div>
      </div>
    </div>
  );
}

export function TechStackSection() {
  const allItems: MarqueeItem[] = TECH_CATEGORIES.flatMap((category) =>
    category.items.map((item) => ({
      ...item,
      categoryLabel: category.label,
    }))
  );

  const primaryRow = allItems.slice(0, 12);
  const secondaryRow = allItems.slice(12);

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

        <div className="flex flex-col gap-lg">
          <InfiniteMarqueeRow items={primaryRow} />
          {secondaryRow.length > 0 ? (
            <InfiniteMarqueeRow items={secondaryRow} reverse />
          ) : null}
        </div>
      </div>
    </section>
  );
}
