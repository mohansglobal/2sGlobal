import Link from "next/link";
import { CountryFlag } from "@/components/ui/CountryFlag";
import { GalaxyButton } from "@/components/ui/GalaxyButton";
import { Icon } from "@/components/ui/Icon";
import { MediaPreview } from "@/components/ui/MediaPreview";
import { GLOBAL_HUBS, HERO_MEDIA, SERVICES } from "@/data/site-content";

const SERVICE_AVATAR_COLORS = [
  "bg-[#00513B]",
  "bg-[#0F766E]",
  "bg-[#1D4ED8]",
  "bg-[#6D28D9]",
  "bg-[#B45309]",
  "bg-[#0369A1]",
  "bg-[#BE123C]",
  "bg-[#15803D]",
] as const;



export function HeroSection() {

  return (
    <section
      id="home"
      className="relative overflow-hidden min-h-[480px] flex items-end border-b border-hairline bg-ink"
    >
      <MediaPreview
        src={HERO_MEDIA.backgroundSrc}
        alt={HERO_MEDIA.backgroundAlt}
        sizes="100vw"
        priority
        className="object-cover"
      />
      <div
        className="absolute inset-0 bg-gradient-to-tr from-ink/95 via-ink/75 md:via-ink/60 to-ink/20"
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-[1200px] mx-auto px-lg pt-section pb-xxl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-xl items-end">
          {/* Bottom-Left: Display Headline, Supporting Copy & Dual CTAs */}
          <div className="lg:col-span-7 flex flex-col items-start gap-lg">


            <h1 className="font-display text-display-xl-mobile md:text-display-xl text-on-dark text-balance">
              Smart Software & AI for Business Growth
            </h1>

            <p className="font-body text-body-md text-on-dark max-w-xl text-pretty">
              Drive business growth with 2S Global Technologies smart digital solutions. We help businesses streamline operations, embrace emerging technologies, and adapt to evolving market demands. Empower your business with innovative solutions, unlock new opportunities, and stay competitive in a rapidly changing digital world.
            </p>

            <div className="flex flex-wrap items-center gap-sm pt-xs">
              <GalaxyButton href="#contact">Start Your Build</GalaxyButton>

              <Link
                href="#services"
                aria-label="Explore Services"
                className="inline-flex items-center justify-center w-[44px] h-[44px] bg-canvas hover:bg-surface-card-elevated text-ink rounded-full transition-colors duration-state-change"
              >
                <Icon name="arrow_outward" className="w-[20px] h-[20px]" />
              </Link>
            </div>
          </div>


          {/* Bottom-Right: 3-Card Bento Cluster */}
          <div className="lg:col-span-5 flex flex-col gap-sm">
            <div className="bg-canvas rounded-xl p-lg border border-hairline grid grid-cols-12 gap-base items-center">
              <div className="col-span-8 flex flex-col items-start gap-sm">
                <div className="flex flex-col gap-xxs">
                  <h2 className="font-title text-title-sm text-ink">
                    Modernize. Automate. Scale.
                  </h2>
                  <p className="font-body text-body-sm text-body">
                    Future-ready digital systems engineered for operational agility, applied intelligence, and lasting growth.
                  </p>
                </div>
                <Link
                  href="#services"
                  className="inline-flex items-center gap-xs h-[32px] px-base bg-primary hover:bg-primary-active text-on-primary font-button text-button rounded-pill transition-colors duration-state-change"
                >
                  <span>Explore Services</span>
                </Link>
              </div>
              <div className="relative col-span-4 aspect-square rounded-lg overflow-hidden bg-surface-card border border-hairline">
                <MediaPreview
                  src={HERO_MEDIA.bentoPreviewSrc}
                  alt={HERO_MEDIA.bentoPreviewAlt}
                  sizes="140px"
                  fallbackLabel="Enterprise AI"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-sm">
              <div className="bg-canvas rounded-xl p-md border border-hairline flex flex-col justify-between gap-base">
                <div className="flex items-center justify-between">
                  <Icon name="public" className="w-[20px] h-[20px] text-primary" />
                  <span className="font-code text-code text-muted">DELIVERY</span>
                </div>
                <div className="flex flex-col gap-xs">
                  <span className="font-display text-display-sm text-ink tabular-nums">
                    8 Countries
                  </span>
                  <div
                    className="grid grid-cols-8 w-full items-center pt-xxs"
                    aria-label="8 global delivery countries"
                  >
                    {GLOBAL_HUBS.map((hub) => (
                      <span
                        key={hub.code}
                        tabIndex={0}
                        role="img"
                        aria-label={hub.name}
                        className="avatar-stack-item group/avatar relative flex items-center justify-center focus:outline-none hover:z-20 focus-visible:z-20 cursor-pointer"
                      >
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 mb-xs opacity-0 translate-y-1 group-hover/avatar:opacity-100 group-hover/avatar:translate-y-0 group-focus-visible/avatar:opacity-100 group-focus-visible/avatar:translate-y-0 transition-all duration-150 z-30"
                        >
                          <span className="avatar-tooltip-bubble relative inline-block px-xs py-[5px] rounded-xs bg-ink text-on-dark font-caption text-[11px] leading-none whitespace-nowrap shadow-md">
                            {hub.name}
                            <span className="absolute top-full left-1/2 -translate-x-1/2 -mt-[3px] w-[6px] h-[6px] rotate-45 bg-ink" />
                          </span>
                        </span>
                        <CountryFlag
                          code={hub.code}
                          shape="circle"
                          className="w-[22px] h-[22px] sm:w-[24px] sm:h-[24px] border border-hairline-strong/50 shadow-xs transition-transform duration-150 group-hover/avatar:scale-105"
                        />
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="bg-canvas rounded-xl p-md border border-hairline flex flex-col justify-between gap-base">
                <div className="flex items-center justify-between">
                  <Icon name="layers" className="w-[20px] h-[20px] text-primary" />
                  <span className="font-code text-code text-muted">CAPABILITIES</span>
                </div>
                <div className="flex flex-col gap-xs">
                  <span className="font-display text-display-sm text-ink tabular-nums">
                    Services
                  </span>
                  <div
                    className="grid grid-cols-8 w-full items-center pt-xxs"
                    aria-label="8 core engineering services"
                  >
                    {SERVICES.map((service, index) => (
                      <span
                        key={service.title}
                        tabIndex={0}
                        role="img"
                        aria-label={service.title}
                        className="avatar-stack-item group/avatar relative flex items-center justify-center focus:outline-none hover:z-20 focus-visible:z-20 cursor-pointer"
                      >
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 mb-xs opacity-0 translate-y-1 group-hover/avatar:opacity-100 group-hover/avatar:translate-y-0 group-focus-visible/avatar:opacity-100 group-focus-visible/avatar:translate-y-0 transition-all duration-150 z-30"
                        >
                          <span className="avatar-tooltip-bubble relative inline-block px-xs py-[5px] rounded-xs bg-ink text-on-dark font-caption text-[11px] leading-none whitespace-nowrap shadow-md">
                            {service.title}
                            <span className="absolute top-full left-1/2 -translate-x-1/2 -mt-[3px] w-[6px] h-[6px] rotate-45 bg-ink" />
                          </span>
                        </span>
                        <span
                          className={`inline-flex items-center justify-center w-[24px] h-[24px] sm:w-[28px] sm:h-[28px] rounded-full ring-2 ring-canvas shadow-xs shrink-0 transition-transform duration-150 group-hover/avatar:scale-105 ${SERVICE_AVATAR_COLORS[index % SERVICE_AVATAR_COLORS.length]}`}
                        >
                          <Icon
                            name={service.icon}
                            className="w-[13px] h-[13px] sm:w-[14px] sm:h-[14px] text-on-dark"
                          />
                        </span>
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
