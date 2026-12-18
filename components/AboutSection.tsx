import { ABOUT_PILLARS } from "@/data/site-content";

export function AboutSection() {
  return (
    <section id="about" className="py-section border-b border-hairline">
      <div className="max-w-[1200px] mx-auto px-lg">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-xl items-start">
          <div className="lg:col-span-5 flex flex-col gap-base">
            <span className="font-caption text-caption-uppercase text-muted uppercase">
              About Us
            </span>
            <h2 className="font-display text-display-lg-mobile md:text-display-lg text-ink text-balance">
              Technology That Creates Meaningful Business Impact.
            </h2>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-lg">
            <p className="font-body text-body-md text-body text-pretty">
              2S Global Technologies Ltd. is a global digital transformation and software
              engineering partner. We collaborate with enterprises and high-growth organizations to
              architect scalable applications, streamline complex operations, and accelerate digital
              growth.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-base pt-sm">
              {ABOUT_PILLARS.map((pillar) => (
                <div
                  key={pillar.title}
                  className="bg-surface-card border border-hairline rounded-lg p-md flex flex-col gap-xs"
                >
                  <h3 className="font-title text-title-sm text-ink">{pillar.title}</h3>
                  <p className="font-body text-body-sm text-body">{pillar.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
