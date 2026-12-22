"use client";

import Link from "next/link";
import { useMemo, useState, type FormEvent } from "react";
import { CountryFlag } from "@/components/ui/CountryFlag";
import { Icon } from "@/components/ui/Icon";
import { MediaPreview } from "@/components/ui/MediaPreview";
import { TechIcon } from "@/components/ui/TechIcon";
import {
  GLOBAL_HUBS,
  HIRE_ENGAGEMENT_MODELS,
  HIRE_STACK_FILTERS,
  HIRE_TECH_STACKS,
  HIRE_US_BANNER_MEDIA,
  type HireStackCategoryId,
} from "@/data/site-content";

type StackFilter = "all" | HireStackCategoryId;

/**
 * Sleek, clean Hire Us experience with filterable tech stacks, engagement models,
 * and a pre-fillable talent inquiry form.
 */
export function HireUsSection() {
  const [activeFilter, setActiveFilter] = useState<StackFilter>("all");
  const [selectedStackIds, setSelectedStackIds] = useState<string[]>(["nextjs"]);
  const [submitted, setSubmitted] = useState(false);

  const visibleStacks = useMemo(() => {
    if (activeFilter === "all") return HIRE_TECH_STACKS;
    return HIRE_TECH_STACKS.filter((stack) => stack.category === activeFilter);
  }, [activeFilter]);

  function toggleStackSelection(stackId: string) {
    setSubmitted(false);
    setSelectedStackIds((prev) =>
      prev.includes(stackId) ? prev.filter((id) => id !== stackId) : [...prev, stackId]
    );
  }

  function handleHireClick(stackId: string) {
    setSubmitted(false);
    setSelectedStackIds((prev) => (prev.includes(stackId) ? prev : [...prev, stackId]));
    const formEl = document.getElementById("hire-inquiry");
    if (formEl) {
      formEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
    event.currentTarget.reset();
  }

  const selectedStackNames = HIRE_TECH_STACKS.filter((item) =>
    selectedStackIds.includes(item.id)
  ).map((item) => item.name);

  return (
    <div className="bg-canvas">
      {/* Hero Header Banner */}
      <section className="relative overflow-hidden min-h-[440px] flex items-end border-b border-hairline bg-ink">
        <MediaPreview
          src={HIRE_US_BANNER_MEDIA.src}
          alt={HIRE_US_BANNER_MEDIA.alt}
          sizes="100vw"
          priority
          className="object-cover"
        />
        <div
          className="absolute inset-0 bg-gradient-to-tr from-ink/95 via-ink/80 md:via-ink/70 to-ink/25"
          aria-hidden="true"
        />

        <div className="relative z-10 w-full py-xxl">
          <div className="container-page">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-xl items-end">
              <div className="lg:col-span-7 flex flex-col gap-base">
                <span className="font-caption text-caption-uppercase text-on-dark/80 uppercase">
                  Dedicated Engineering Talent
                </span>
                <h1 className="font-display text-display-xl-mobile md:text-display-xl text-on-dark text-balance">
                  Hire Vetted Engineers Across Your Stack.
                </h1>
                <p className="font-body text-body-md text-on-dark/90 max-w-xl text-pretty">
                  Expand your delivery capacity with experienced web, mobile, backend, database,
                  and CRM specialists who integrate smoothly into your tools, time zones, and
                  sprint cadence.
                </p>
                <div className="flex flex-wrap items-center gap-sm pt-xs">
                  <a href="#hire-inquiry" className="btn-pill-light">
                    <span>Request Talent Availability</span>
                    <Icon name="arrow_forward" className="w-[16px] h-[16px]" />
                  </a>
                  <Link
                    href="/services"
                    className="inline-flex items-center justify-center gap-xs h-control-lg px-lg bg-canvas/10 hover:bg-canvas/20 text-on-dark border border-on-dark/25 rounded-pill font-button text-button transition-colors duration-state-change"
                  >
                    <span>Explore All Services</span>
                  </Link>
                </div>
              </div>

              {/* Bottom-Right: Distinct 2-Over-1 Bento Grid */}
              <div className="lg:col-span-5 grid grid-cols-2 gap-sm">
                {/* Top-Left Bento Tile: Live Stack Icon Cluster */}
                <div className="bg-canvas rounded-xl p-md border border-hairline flex flex-col justify-between gap-base">
                  <div className="grid grid-cols-4 gap-xs">
                    {["nextjs", "nodejs", "flutter", "sql-database"].map((id) => (
                      <div
                        key={id}
                        className="aspect-square rounded-md bg-surface-card-elevated border border-hairline flex items-center justify-center"
                      >
                        <TechIcon name={id} className="w-[18px] h-[18px]" />
                      </div>
                    ))}
                  </div>
                  <div className="flex flex-col gap-xxs">
                    <span className="font-display text-display-sm text-ink tabular-nums">
                      12 Stacks
                    </span>
                    <span className="font-caption text-caption text-body">
                      Web · Mobile · Data · CRM
                    </span>
                  </div>
                </div>

                {/* Top-Right Bento Tile: Hiring Models & Readiness */}
                <div className="bg-canvas rounded-xl p-md border border-hairline flex flex-col justify-between gap-sm">
                  <div className="flex items-center justify-between gap-xs">
                    <div className="flex items-center gap-xs">
                      <span className="w-[28px] h-[28px] rounded-md bg-surface-card-elevated border border-hairline flex items-center justify-center text-primary shrink-0">
                        <Icon name="groups" className="w-[16px] h-[16px]" />
                      </span>
                      <span className="font-title text-title-sm text-ink">Hiring Models</span>
                    </div>
                   
                  </div>

                  <ul className="flex flex-col gap-xxs">
                    {HIRE_ENGAGEMENT_MODELS.map((model) => (
                      <li
                        key={model.title}
                        className="flex items-center gap-xs font-caption text-caption text-body"
                      >
                        <Icon
                          name="check_circle"
                          className="w-[14px] h-[14px] text-primary shrink-0"
                        />
                        <span className="truncate">{model.title}</span>
                      </li>
                    ))}
                  </ul>

                 
                </div>

                {/* Bottom Wide Bento Tile: 11 Global Hubs Flag Strip */}
                <div className="col-span-2 bg-canvas rounded-xl p-md border border-hairline flex flex-wrap items-center justify-between gap-base">
                  <div className="flex flex-col gap-xs min-w-0 flex-1">
                    <div className="flex items-center gap-xs">
                      <span className="font-title text-title-sm text-ink">
                        11 Global Delivery Hubs
                      </span>
                      {/* <span className="font-code text-code text-primary">TIME-ZONE SYNC</span> */}
                    </div>
                    <div className="flex flex-wrap items-center gap-xs">
                      {GLOBAL_HUBS.map((hub) => (
                        <CountryFlag
                          key={hub.code}
                          code={hub.code}
                          className="w-[24px] h-[16px]"
                        />
                      ))}
                    </div>
                  </div>

                  <a
                    href="#hire-inquiry"
                    aria-label="Jump to talent inquiry form"
                    className="inline-flex items-center justify-center w-[40px] h-[40px] rounded-full bg-surface-card-elevated hover:bg-primary hover:text-on-primary border border-hairline-strong text-ink transition-colors duration-state-change shrink-0"
                  >
                    <Icon name="arrow_forward" className="w-[18px] h-[18px]" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filterable Tech Stack Grid */}
      <section className="py-section border-b border-hairline bg-canvas">
        <div className="container-page">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-base mb-xl">
            <div className="flex flex-col gap-xs max-w-2xl">
              <span className="font-caption text-caption-uppercase text-muted uppercase">
                Preferred Technology Stacks
              </span>
              <h2 className="font-display text-display-lg-mobile md:text-display-lg text-ink text-balance">
                Select Specialists by Technology
              </h2>
            </div>

            
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-lg items-stretch">
            {visibleStacks.map((stack) => {
              const isAdded = selectedStackIds.includes(stack.id);
              return (
                <article
                  key={stack.id}
                  className="bg-surface-card border border-hairline hover:border-hairline-strong rounded-xl p-lg flex flex-col justify-between gap-lg transition-colors duration-state-change"
                >
                  <div className="flex flex-col gap-sm">
                    <div className="flex items-center justify-between gap-sm">
                      <div className="flex items-center gap-sm">
                        <div className="w-[44px] h-[44px] rounded-md bg-surface-card-elevated border border-hairline-strong flex items-center justify-center shrink-0">
                          <TechIcon name={stack.id} className="w-[24px] h-[24px]" />
                        </div>
                        <div className="flex flex-col">
                          <h3 className="font-title text-title-md text-ink">{stack.name}</h3>
                          <span className="font-caption text-caption text-muted">
                            {stack.categoryLabel}
                          </span>
                        </div>
                      </div>

                      <span className="badge-tag shrink-0">{stack.experience}</span>
                    </div>

                    <p className="font-body text-body-sm text-body text-pretty">
                      {stack.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-sm pt-sm border-t border-hairline">
                    <button
                      type="button"
                      onClick={() => handleHireClick(stack.id)}
                      className={
                        isAdded
                          ? "inline-flex items-center gap-xs font-button text-button text-primary cursor-pointer"
                          : "inline-flex items-center gap-xs font-button text-button text-ink hover:text-primary transition-colors duration-state-change cursor-pointer"
                      }
                    >
                      <span>{isAdded ? "Selected for Inquiry" : `Hire ${stack.name}`}</span>
                      <Icon
                        name={isAdded ? "check_circle" : "arrow_forward"}
                        className="w-[16px] h-[16px]"
                      />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Engagement Models */}
      <section className="py-section border-b border-hairline bg-surface-card">
        <div className="container-page flex flex-col gap-xl">
          <div className="flex flex-col gap-xs max-w-2xl">
            <span className="font-caption text-caption-uppercase text-muted uppercase">
              Engagement Models
            </span>
            <h2 className="font-display text-display-md text-ink text-balance">
              Flexible Hiring Built Around Your Roadmap
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-lg">
            {HIRE_ENGAGEMENT_MODELS.map((model, index) => (
              <div
                key={model.title}
                className="bg-canvas border border-hairline rounded-xl p-lg flex flex-col gap-sm"
              >
                <span className="font-code text-code text-primary">0{index + 1}</span>
                <h3 className="font-title text-title-md text-ink">{model.title}</h3>
                <p className="font-body text-body-sm text-body text-pretty">
                  {model.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Talent Inquiry Form */}
      <section id="hire-inquiry" className="py-section bg-canvas">
        <div className="container-page">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-xl items-start">
            <div className="lg:col-span-5 flex flex-col gap-base">
              <span className="font-caption text-caption-uppercase text-primary uppercase">
                Start Hiring
              </span>
              <h2 className="font-display text-display-lg-mobile md:text-display-lg text-ink text-balance">
                Tell Us Who You Need on Your Team.
              </h2>
              <p className="font-body text-body-md text-body text-pretty">
                Pick one or more stacks on the right, choose an engagement model, and share your
                timeline. Our engineering leads will respond with matching candidate profiles.
              </p>

              <div className="bg-surface-card border border-hairline rounded-xl p-lg flex flex-col gap-sm">
                <span className="font-caption text-caption-uppercase text-muted uppercase">
                  Selected Stacks ({selectedStackNames.length})
                </span>
                {selectedStackNames.length > 0 ? (
                  <div className="flex flex-wrap gap-xs">
                    {selectedStackNames.map((name) => (
                      <span key={name} className="badge-tag">
                        {name}
                      </span>
                    ))}
                  </div>
                ) : (
                  <p className="font-body text-body-sm text-muted">
                    Select one or more stacks from the chips or cards above.
                  </p>
                )}
              </div>
            </div>

            <div className="lg:col-span-7 bg-surface-card border border-hairline rounded-xl p-xl">
              <form onSubmit={handleSubmit} className="flex flex-col gap-base">
                <input
                  type="hidden"
                  name="selectedStacks"
                  value={selectedStackNames.join(", ")}
                />

                <div className="flex flex-col gap-xs">
                  <span className="form-label-text">Preferred Technology Stack(s)</span>
                  <div className="flex flex-wrap gap-xs">
                    {HIRE_TECH_STACKS.map((stack) => {
                      const active = selectedStackIds.includes(stack.id);
                      return (
                        <button
                          key={stack.id}
                          type="button"
                          onClick={() => toggleStackSelection(stack.id)}
                          className={`inline-flex items-center gap-xs px-sm py-xxs rounded-pill font-caption text-caption border transition-colors duration-state-change cursor-pointer ${
                            active
                              ? "bg-primary text-on-primary border-primary"
                              : "bg-canvas text-body border-hairline-strong hover:text-ink"
                          }`}
                        >
                          <TechIcon name={stack.id} className="w-[14px] h-[14px] shrink-0" />
                          <span>{stack.name}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-base">
                  <label className="form-label">
                    <span className="form-label-text">Full Name</span>
                    <input
                      name="name"
                      type="text"
                      required
                      placeholder="Your full name"
                      className="form-input"
                    />
                  </label>
                  <label className="form-label">
                    <span className="form-label-text">Work Email</span>
                    <input
                      name="email"
                      type="email"
                      required
                      placeholder="name@company.com"
                      className="form-input"
                    />
                  </label>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-base">
                  <label className="form-label">
                    <span className="form-label-text">Engagement Model</span>
                    <select
                      name="engagementModel"
                      defaultValue="Embedded Specialist"
                      className="form-input"
                    >
                      <option value="Embedded Specialist">Embedded Specialist</option>
                      <option value="Dedicated Product Squad">Dedicated Product Squad</option>
                      <option value="Flexible Retainer">Flexible Retainer</option>
                    </select>
                  </label>
                  <label className="form-label">
                    <span className="form-label-text">Team Size</span>
                    <select name="teamSize" defaultValue="1-2 Engineers" className="form-input">
                      <option value="1-2 Engineers">1–2 Engineers</option>
                      <option value="3-5 Engineers">3–5 Engineers</option>
                      <option value="6+ Engineers (Squad)">6+ Engineers (Squad)</option>
                    </select>
                  </label>
                </div>

                <label className="form-label">
                  <span className="form-label-text">Role &amp; Project Requirements</span>
                  <textarea
                    name="requirements"
                    rows={4}
                    required
                    placeholder="Share seniority level, timezone overlap, and key deliverables..."
                    className="form-textarea"
                  />
                </label>

                <div className="flex flex-wrap items-center justify-between gap-base pt-xs">
                  <button type="submit" className="btn-primary cursor-pointer">
                    <span>Submit Talent Request</span>
                    <Icon name="arrow_forward" className="w-[16px] h-[16px]" />
                  </button>
                  {submitted ? (
                    <span className="font-body text-body-sm text-semantic-success" role="status">
                      Request received. Our delivery leads will share matching profiles shortly.
                    </span>
                  ) : null}
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
