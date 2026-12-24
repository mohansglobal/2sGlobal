"use client";

import Image from "next/image";
import worldGraphic from "@/app/assets/world.png";
import { CountryFlag } from "@/components/ui/CountryFlag";
import { Icon } from "@/components/ui/Icon";
import {
  CONTACT_DETAILS,
  CONTACT_HUBS,
  type ContactHubId,
} from "@/data/site-content";
import { useContactForm } from "@/lib/contact-form";

interface ContactFormSectionProps {
  selectedHubId: ContactHubId;
  onSelectHub: (hubId: ContactHubId) => void;
}

export function ContactFormSection({
  selectedHubId,
  onSelectHub,
}: ContactFormSectionProps) {
  const { status, feedback, isSubmitting, handleSubmit } = useContactForm({
    subject: "2S Global — Contact Page Inquiry",
    successMessage: "Message sent. Our regional team will respond shortly.",
  });
  const selectedHub =
    CONTACT_HUBS.find((hub) => hub.id === selectedHubId) ?? CONTACT_HUBS[0];

  return (
    <section id="contact-section" className="py-xl border-b border-hairline bg-canvas">
      <div className="container-page">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-lg items-stretch">
          {/* Left Info Column */}
          <div className="lg:col-span-5 flex flex-col gap-base h-full">
            <div className="flex flex-col gap-base">
              <div className="flex flex-col gap-xs">
                <span className="font-caption text-caption-uppercase text-primary uppercase">
                  Contact Us
                </span>
                <h1 className="section-title">Get in Touch</h1>
                <p className="font-body text-body-sm text-body max-w-prose">
                  Led from our London headquarters across 8 global markets. Connect with our
                  engineering team to scope your platform, ERP, or hiring needs.
                </p>
              </div>

              <div className="flex flex-col gap-sm pt-sm border-t border-hairline">
                <div className="flex items-start gap-sm">
                  <div className="w-[34px] h-[34px] rounded-md bg-surface-card border border-hairline flex items-center justify-center text-primary shrink-0">
                    <Icon name="location_on" className="w-icon-md h-icon-md" />
                  </div>
                  <div className="flex flex-col gap-[2px]">
                    <span className="font-title text-title-sm text-ink">UK Headquarters</span>
                    <span className="font-body text-body-sm text-body">
                      {CONTACT_DETAILS.location}
                    </span>
                    <a
                      href={`tel:${CONTACT_DETAILS.phone}`}
                      className="font-body text-body-sm text-body hover:text-primary transition-colors duration-state-change"
                    >
                      {CONTACT_DETAILS.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-sm">
                  <div className="w-[34px] h-[34px] rounded-md bg-surface-card border border-hairline flex items-center justify-center text-primary shrink-0">
                    <Icon name="mail" className="w-icon-md h-icon-md" />
                  </div>
                  <div className="flex flex-col gap-[2px]">
                    <span className="font-title text-title-sm text-ink">Our Email</span>
                    <a
                      href={`mailto:${CONTACT_DETAILS.email}`}
                      className="font-body text-body-sm text-body hover:text-primary transition-colors duration-state-change"
                    >
                      {CONTACT_DETAILS.email}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Selected Hub & World Graphic Card */}
            <div className="group relative overflow-hidden bg-surface-card border border-hairline rounded-xl p-md flex flex-col gap-xs">
              <div className="relative z-10 flex items-center justify-between gap-sm pb-xs border-b border-hairline">
                <div className="flex items-center gap-xs">
                  <CountryFlag code={selectedHub.code} className="w-[28px] h-[19px]" />
                  <div className="flex flex-col leading-tight">
                    <span className="font-caption text-[10px] uppercase tracking-wider text-primary">
                      Selected Hub
                    </span>
                    <span className="font-title text-title-sm text-ink">
                      {selectedHub.cardLabel}
                    </span>
                  </div>
                </div>
                <span className="badge-tag">{selectedHub.name}</span>
              </div>

              <div className="relative z-10 grid grid-cols-1 sm:grid-cols-12 gap-sm items-center">
                <div className="sm:col-span-7 flex flex-col gap-xxs">
                  <p className="font-body text-body-sm text-ink text-pretty">
                    {selectedHub.address !== "-"
                      ? selectedHub.address
                      : `Regional delivery coordinated directly with our London headquarters for ${selectedHub.name}.`}
                  </p>
                  <ul className="flex flex-col gap-[2px]">
                    <li className="flex items-center gap-xs font-caption text-[12px] text-body">
                      <Icon
                        name="check_circle"
                        className="w-[14px] h-[14px] text-primary shrink-0"
                      />
                      <span>Senior engineering lead response</span>
                    </li>
                    <li className="flex items-center gap-xs font-caption text-[12px] text-body">
                      <Icon
                        name="check_circle"
                        className="w-[14px] h-[14px] text-primary shrink-0"
                      />
                      <span>Architecture, ERP &amp; AI scoping</span>
                    </li>
                    <li className="flex items-center gap-xs font-caption text-[12px] text-body">
                      <Icon
                        name="check_circle"
                        className="w-[14px] h-[14px] text-primary shrink-0"
                      />
                      <span>Aligned across 8 global markets</span>
                    </li>
                  </ul>
                </div>

                <div className="sm:col-span-5 flex items-center justify-center">
                  <Image
                    src={worldGraphic}
                    alt="2S Global connected delivery network"
                    className="w-[115px] sm:w-[130px] h-auto object-contain transition-transform duration-300 ease-out group-hover:scale-105"
                  />
                </div>
              </div>

              <div className="relative z-10 pt-xs border-t border-hairline flex items-center justify-between gap-xs">
                <span className="inline-flex items-center gap-xs font-caption text-[12px] text-body">
                  <span
                    className="w-[7px] h-[7px] rounded-full bg-primary animate-pulse"
                    aria-hidden="true"
                  />
                  <span>London HQ · Active Network</span>
                </span>
                <span className="font-code text-code text-primary">8 MARKETS</span>
              </div>
            </div>
          </div>

          {/* Right Form Card */}
          <div
            id="contact-form"
            className="lg:col-span-7 bg-surface-card border border-hairline rounded-xl p-lg h-full flex flex-col gap-sm"
          >
            <div className="flex flex-col gap-[2px]">
              <h2 className="font-display text-display-sm text-ink">Send us a message</h2>
              <p className="font-body text-body-sm text-body">
                Let&apos;s start building something great together. Select your preferred hub below.
              </p>
            </div>

            {/* Country Flag Selector */}
            <div
              role="radiogroup"
              aria-label="Select country or regional office"
              className="grid grid-cols-2 sm:grid-cols-4 gap-[6px]"
            >
              {CONTACT_HUBS.map((hub) => {
                const isSelected = hub.id === selectedHubId;
                return (
                  <button
                    key={hub.id}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    onClick={() => onSelectHub(hub.id)}
                    className={`flex flex-col items-center gap-[3px] p-[6px] rounded-md bg-canvas border transition-colors duration-state-change cursor-pointer ${
                      isSelected
                        ? "border-primary text-ink"
                        : "border-hairline hover:border-hairline-strong text-body"
                    }`}
                  >
                    <CountryFlag code={hub.code} className="w-[24px] h-[17px]" />
                    <span
                      className={`font-caption text-[11px] leading-tight ${
                        isSelected ? "text-ink" : "text-body"
                      }`}
                    >
                      {hub.name}
                    </span>
                  </button>
                );
              })}
            </div>

            <form onSubmit={handleSubmit} className="flex-1 flex flex-col gap-base">
              <input type="hidden" name="hub" value={selectedHub.name} />

              <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-sm">
                <div className="flex flex-col gap-xs">
                  <label className="flex flex-col gap-[2px]">
                    <span className="form-label-text">Your Full Name *</span>
                    <input
                      name="fullName"
                      type="text"
                      required
                      placeholder="Your Full Name*"
                      className="form-input h-[40px]"
                    />
                  </label>
                  <label className="flex flex-col gap-[2px]">
                    <span className="form-label-text">Your Email Address *</span>
                    <input
                      name="email"
                      type="email"
                      required
                      placeholder="Your Email Address*"
                      className="form-input h-[40px]"
                    />
                  </label>
                  <label className="flex flex-col gap-[2px]">
                    <span className="form-label-text">Phone Number</span>
                    <input
                      name="phone"
                      type="tel"
                      placeholder="Phone Number"
                      className="form-input h-[40px]"
                    />
                  </label>
                </div>

                <div className="flex flex-col">
                  <label className="flex flex-col gap-[2px] flex-1">
                    <span className="form-label-text">Your Message</span>
                    <textarea
                      name="message"
                      rows={5}
                      required
                      placeholder="Your Message..."
                      className="form-textarea flex-1"
                    />
                  </label>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-sm">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-primary cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  <span>{isSubmitting ? "Sending..." : "Send Message"}</span>
                  <Icon name="arrow_forward" className="w-icon-md h-icon-md" />
                </button>
                {status === "success" || status === "error" ? (
                  <span
                    className={`font-body text-body-sm ${
                      status === "success"
                        ? "text-semantic-success"
                        : "text-semantic-error"
                    }`}
                    role="status"
                  >
                    {feedback}
                  </span>
                ) : null}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
