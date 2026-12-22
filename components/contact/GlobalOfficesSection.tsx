import { CountryFlag } from "@/components/ui/CountryFlag";
import { CONTACT_HUBS } from "@/data/site-content";

export function GlobalOfficesSection() {
  const physicalOffices = CONTACT_HUBS.filter((hub) => hub.hasPhysicalOffice);
  const europeanMarkets = CONTACT_HUBS.filter((hub) => !hub.hasPhysicalOffice);

  return (
    <section aria-label="Global offices and regional markets" className="py-xxl bg-surface-card">
      <div className="container-page flex flex-col gap-xl">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-base items-stretch">
          {physicalOffices.map((hub) => (
            <article
              key={hub.id}
              className="bg-canvas border border-hairline rounded-xl p-lg flex flex-col items-center text-center gap-sm"
            >
              <CountryFlag code={hub.code} className="w-[36px] h-[24px]" />
              <div className="flex flex-col items-center gap-xxs">
                <span className="font-caption text-caption-uppercase text-primary uppercase">
                  {hub.cardLabel}
                </span>
                <h3 className="font-title text-title-sm text-ink">{hub.name}</h3>
              </div>
              <p className="font-body text-body-sm text-body">{hub.address}</p>
            </article>
          ))}
        </div>

        <div className="flex flex-col gap-base pt-base border-t border-hairline">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-xs">
            <span className="font-caption text-caption-uppercase text-muted uppercase">
              European Delivery &amp; Client Markets
            </span>
            {/* <span className="font-caption text-caption text-muted">
              Supported by our international engineering hubs
            </span> */}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-sm items-stretch">
            {europeanMarkets.map((hub) => (
              <article
                key={hub.id}
                className="bg-canvas border border-hairline rounded-xl p-md flex flex-col items-center text-center gap-xs"
              >
                <CountryFlag code={hub.code} className="w-[36px] h-[24px]" />
                <h3 className="font-title text-title-sm text-ink">{hub.name}</h3>
                {/* <span className="font-caption text-caption text-muted">Regional Delivery</span> */}
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
