import { CountryFlag } from "@/components/ui/CountryFlag";
import { CONTACT_HUBS } from "@/data/site-content";

export function GlobalOfficesSection() {
  return (
    <section aria-label="Global offices" className="py-xxl bg-surface-card">
      <div className="container-page">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-base items-stretch">
          {CONTACT_HUBS.map((hub) => (
            <article
              key={hub.id}
              className="bg-canvas border border-hairline rounded-xl p-lg flex flex-col items-center text-center gap-sm"
            >
              <CountryFlag code={hub.code} className="w-[36px] h-[24px]" />
              <h3 className="font-title text-title-sm text-ink">{hub.name}</h3>
              <p className="font-body text-body-sm text-body">{hub.address}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
