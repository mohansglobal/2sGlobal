import { Icon } from "@/components/ui/Icon";
import { WHY_CHOOSE_US } from "@/data/site-content";

export function WhyChooseUsSection() {
  
  return (
    <section className="py-section border-b border-hairline">
      <div className="max-w-container mx-auto px-lg">
        <div className="flex flex-col gap-sm mb-xxl max-w-2xl">
          <span className="font-caption text-caption-uppercase text-muted uppercase">
            Why Choose Us
          </span>
          <h2 className="font-display text-display-lg-mobile md:text-display-lg text-ink text-balance">
            Your Technology Partner for What&apos;s Next.
          </h2>
        </div>
          
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-lg">
          {WHY_CHOOSE_US.map((item) => (
            <div
              key={item.title}
              className="bg-surface-card border border-hairline rounded-xl p-xl flex flex-col gap-sm"
            >
              <Icon name={item.icon} className="w-[24px] h-[24px] text-ink" />
              <h3 className="font-title text-title-md text-ink">{item.title}</h3>
              <p
                className={`font-body text-body-sm text-body ${
                  item.balanceDescription ? "text-balance" : ""
                }`}
              >
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
