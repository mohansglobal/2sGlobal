import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { DELIVERY_STANDARDS } from "@/data/site-content";

/**
 * Compact delivery and agile execution standards band on the Services page.
 */
export function DeliveryStandardsSection() {
  
  return (
    <section className="py-xxl bg-canvas">
      <div className="container-page">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-xl items-start">
          <div className="lg:col-span-5 flex flex-col items-start gap-base">
            <span className="font-caption text-caption-uppercase text-muted uppercase">
              How We Deliver
            </span>
            <h2 className="font-display text-display-md text-ink text-balance">
              Agile Execution. Modern Stack.
            </h2>
            <p className="font-body text-body-sm text-body max-w-prose">
              Every engagement combines cloud-native architecture, iterative agile requirements,
              and continuous support from concept to launch.
            </p>
            <Link href="/contact" className="btn-primary gap-xs">
              <span>Start a Project</span>
              <Icon name="arrow_forward" className="text-[18px]" />
            </Link>
          </div>

          <div className="lg:col-span-7 flex flex-col">
            {DELIVERY_STANDARDS.map((item, index) => {
              const borderClass =
                index === DELIVERY_STANDARDS.length - 1
                  ? "border-t border-b border-hairline"
                  : "border-t border-hairline";
              return (
                <div
                  key={item.title}
                  className={`py-base ${borderClass} flex flex-col sm:flex-row sm:items-baseline justify-between gap-sm`}
                >
                  <h3 className="font-title text-title-sm text-ink sm:w-1/3 shrink-0">
                    {item.title}
                  </h3>
                  <p className="font-body text-body-sm text-body sm:w-2/3">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
