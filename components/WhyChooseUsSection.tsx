import { Icon } from "@/components/ui/Icon";
import { WHY_CHOOSE_US } from "@/data/site-content";

export function WhyChooseUsSection() {
  
  return (
    <section className="py-section border-b border-hairline">
      <div className="max-w-container mx-auto px-lg">
        <div className="flex flex-col gap-sm mb-xxl max-w-2xl">
          <span className="font-caption text-caption-uppercase text-muted uppercase">
            The 2S Advantage
          </span>
          <h2 className="font-display text-display-lg-mobile md:text-display-lg text-ink text-balance">
            Built for Reliability, Speed, and Long-Term Ownership.
          </h2>
        </div>
          
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-lg">
          {WHY_CHOOSE_US.map((item) => (
            <div
              key={item.title}
              className="group relative overflow-hidden bg-surface-card border border-hairline hover:border-hairline-strong rounded-xl p-xl flex flex-col gap-sm transition-colors duration-state-change"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none select-none absolute -right-3 -bottom-3 rotate-12 opacity-15 group-hover:opacity-25 transition-opacity duration-state-change"
              >
                <Icon name={item.icon} className="w-[104px] h-[104px] text-primary" />
              </div>
              <div className="relative z-10 flex flex-col gap-sm max-w-[85%]">
                <h3 className="font-title text-title-md text-ink">{item.title}</h3>
                <p
                  className={`font-body text-body-sm text-body ${
                    item.balanceDescription ? "text-balance" : ""
                  }`}
                >
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
