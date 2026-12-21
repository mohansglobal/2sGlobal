"use client";

import { useState } from "react";
import { MediaPreview } from "@/components/ui/MediaPreview";
import {
  TEAM_FILTERS,
  TEAM_PERSONNEL,
  type TeamDepartment,
} from "@/data/site-content";

type FilterValue = "all" | TeamDepartment;

export function TeamPersonnelSection() {
  const [activeFilter, setActiveFilter] = useState<FilterValue>("all");


  const visibleMembers =
    activeFilter === "all"
      ? TEAM_PERSONNEL
      : TEAM_PERSONNEL.filter((member) => member.department === activeFilter);

  return (
    <section id="personnel" className="py-xxl bg-canvas">
      <div className="container-page">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-base mb-xl">
          <div className="flex flex-col gap-xxs">
            <span className="font-caption text-caption-uppercase text-primary uppercase">
              Our Experts
            </span>
            <h1 className="section-title">Our Key Personnel</h1>
          </div>
          <div
            role="tablist"
            aria-label="Filter team by department"
            className="flex flex-wrap gap-xs"
          >
            {TEAM_FILTERS.map((filter) => {
              const isActive = filter.id === activeFilter;
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`px-base py-xs rounded-pill font-button text-button transition-colors duration-state-change cursor-pointer ${isActive
                      ? "bg-primary text-on-primary"
                      : "bg-surface-card text-body hover:text-ink border border-hairline"
                    }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>
              
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-lg items-stretch">
          {visibleMembers.map((member, index) => (
            <article
              key={member.id}
              className="bg-surface-card border border-hairline hover:border-hairline-strong rounded-xl overflow-hidden flex flex-col transition-colors duration-state-change"
            >
              <div className="relative aspect-[4/3] bg-canvas-deep border-b border-hairline overflow-hidden">
                <MediaPreview
                  src={member.imageSrc}
                  alt={member.imageAlt}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 370px"
                  priority={index < 3}
                  fallbackLabel={member.name}
                  className="object-cover object-top"
                />
              </div>
              <div className="p-base flex flex-col gap-xxs">
                <span className="font-caption text-caption-uppercase text-primary uppercase">
                  {member.role}
                </span>
                <h2 className="font-title text-title-md text-ink">{member.name}</h2>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
