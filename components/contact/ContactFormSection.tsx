"use client";

import { useState, type FormEvent } from "react";
import { CountryFlag } from "@/components/ui/CountryFlag";
import { Icon } from "@/components/ui/Icon";
import {
  CONTACT_DETAILS,
  CONTACT_HUBS,
  type ContactHubId,
} from "@/data/site-content";

interface ContactFormSectionProps {
  selectedHubId: ContactHubId;
  onSelectHub: (hubId: ContactHubId) => void;
}

export function ContactFormSection({
  selectedHubId,
  onSelectHub,
}: ContactFormSectionProps) {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
    event.currentTarget.reset();
  }

  return (
    <section id="contact-section" className="py-xxl border-b border-hairline bg-canvas">
      <div className="container-page">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-xl items-start">
          {/* Left Info Column */}
          <div className="lg:col-span-5 flex flex-col gap-lg">
            <div className="flex flex-col gap-sm">
              <span className="font-caption text-caption-uppercase text-primary uppercase">
                Contact Us
              </span>
              <h1 className="section-title">Get in Touch</h1>
              <p className="section-lead">
                Empower your business with cutting-edge solutions. Connect with us today and
                let&apos;s turn your vision into reality.
              </p>
            </div>

            <div className="flex flex-col gap-base pt-sm border-t border-hairline">
              <div className="flex items-start gap-sm">
                <div className="w-[36px] h-[36px] rounded-md bg-surface-card border border-hairline flex items-center justify-center text-primary shrink-0">
                  <Icon name="location_on" className="w-icon-md h-icon-md" />
                </div>
                <div className="flex flex-col gap-xxs">
                  <span className="font-title text-title-sm text-ink">Location</span>
                  <span className="font-body text-body-sm text-body">
                    {CONTACT_DETAILS.location}
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-sm">
                <div className="w-[36px] h-[36px] rounded-md bg-surface-card border border-hairline flex items-center justify-center text-primary shrink-0">
                  <Icon name="mail" className="w-icon-md h-icon-md" />
                </div>
                <div className="flex flex-col gap-xxs">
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

          {/* Right Form Card */}
          <div id="contact-form" className="lg:col-span-7 card-surface flex flex-col gap-lg">
            <div className="flex flex-col gap-xxs">
              <h2 className="font-display text-display-sm text-ink">Send us a message</h2>
              <p className="font-body text-body-sm text-body">
                Let&apos;s start building something great together. Select your preferred hub below.
              </p>
            </div>

            {/* Country Flag Selector */}
            <div
              role="radiogroup"
              aria-label="Select country or regional office"
              className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-xs"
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
                    className={`flex flex-col items-center gap-xxs p-xs rounded-md bg-canvas border transition-colors duration-state-change cursor-pointer ${
                      isSelected
                        ? "border-primary text-ink"
                        : "border-hairline hover:border-hairline-strong text-body"
                    }`}
                  >
                    <CountryFlag code={hub.code} className="w-[28px] h-[20px]" />
                    <span
                      className={`font-caption text-caption ${
                        isSelected ? "text-ink" : "text-body"
                      }`}
                    >
                      {hub.name}
                    </span>
                  </button>
                );
              })}
            </div>

            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-base">
              <input type="hidden" name="hub" value={selectedHubId} />

              <div className="flex flex-col gap-sm">
                <label className="flex flex-col gap-xxs">
                  <span className="form-label-text">Your Full Name *</span>
                  <input
                    name="fullName"
                    type="text"
                    required
                    placeholder="Your Full Name*"
                    className="form-input"
                  />
                </label>
                <label className="flex flex-col gap-xxs">
                  <span className="form-label-text">Your Email Address *</span>
                  <input
                    name="email"
                    type="email"
                    required
                    placeholder="Your Email Address*"
                    className="form-input"
                  />
                </label>
                <label className="flex flex-col gap-xxs">
                  <span className="form-label-text">Phone Number</span>
                  <input
                    name="phone"
                    type="tel"
                    placeholder="Phone Number"
                    className="form-input"
                  />
                </label>
              </div>

              <div className="flex flex-col gap-sm justify-between">
                <label className="flex flex-col gap-xxs flex-1">
                  <span className="form-label-text">Your Message</span>
                  <textarea
                    name="message"
                    rows={6}
                    required
                    placeholder="Your Message..."
                    className="form-textarea flex-1"
                  />
                </label>
              </div>

              <div className="md:col-span-2 flex flex-wrap items-center justify-between gap-base pt-xs">
                <button type="submit" className="btn-primary cursor-pointer">
                  <span>Send Message</span>
                  <Icon name="arrow_forward" className="w-icon-md h-icon-md" />
                </button>
                {submitted ? (
                  <span className="font-body text-body-sm text-semantic-success" role="status">
                    Message sent. Our regional team will respond shortly.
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
