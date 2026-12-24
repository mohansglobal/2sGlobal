"use client";

import { Icon } from "@/components/ui/Icon";
import { useContactForm } from "@/lib/contact-form";

export function ContactSection() {
  const { status, feedback, isSubmitting, handleSubmit } = useContactForm({
    subject: "2S Global — Project Inquiry",
    successMessage:
      "Thank you — your brief has been received and an engineering lead will reach out shortly.",
  });
  
  return (
    <section id="contact" className="relative py-section overflow-hidden">
      <div className="cta-spotlight absolute inset-0 pointer-events-none" aria-hidden="true" />
      
      <div className="relative max-w-[1200px] mx-auto px-lg">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-xl items-start">
          <div className="lg:col-span-5 flex flex-col gap-lg">
            <span className="font-caption text-caption-uppercase text-muted uppercase">
              Project Inquiry
            </span>
            <h2 className="font-display text-display-lg-mobile md:text-display-lg text-ink text-balance">
              Ready to Modernize Your Systems? Let&apos;s Plan Your Build.
            </h2>
            <p className="font-body text-body-md text-body text-pretty">
              Tell us about your software roadmap, operational bottlenecks, or team expansion goals.
              An engineering lead will reply with next steps.
            </p>

            <div className="bg-surface-card border border-hairline rounded-xl p-lg flex flex-col gap-base">
              <div className="flex items-center gap-sm">
                <Icon name="language" className="w-[20px] h-[20px] text-ink" />
                <a
                  href="https://www.2sglobal.uk"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-body text-body-sm text-body-strong hover:text-primary transition-colors duration-state-change"
                >
                    https://www.2sglobal.uk
                </a>
              </div>
              <div className="flex items-center gap-sm">
                <Icon name="public" className="w-[20px] h-[20px] text-ink" />
                <span className="font-body text-body-sm text-body">
                  UK · USA · UAE · Hong Kong · Netherlands · Germany · Italy · Denmark
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-surface-card border border-hairline rounded-xl p-xl">
            <form onSubmit={handleSubmit} className="flex flex-col gap-base">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-base">
                <label className="flex flex-col gap-xs">
                  <span className="font-body text-body-sm text-body-strong">Name</span>
                  <input
                    name="name"
                    type="text"
                    required
                    placeholder="Your full name"
                    className="h-[44px] px-base bg-canvas border border-hairline-strong focus:border-primary-glow focus:outline-none focus:ring-0 rounded-md font-body text-body-md text-body-strong placeholder:text-muted-soft"
                  />
                </label>
                <label className="flex flex-col gap-xs">
                  <span className="font-body text-body-sm text-body-strong">Email</span>
                  <input
                    name="email"
                    type="email"
                    required
                    placeholder="name@company.com"
                    className="h-[44px] px-base bg-canvas border border-hairline-strong focus:border-primary-glow focus:outline-none focus:ring-0 rounded-md font-body text-body-md text-body-strong placeholder:text-muted-soft"
                  />
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-base">
                <label className="flex flex-col gap-xs">
                  <span className="font-body text-body-sm text-body-strong">Phone</span>
                  <input
                    name="phone"
                    type="tel"
                    placeholder="+1 (555) 000-0000"
                    className="h-[44px] px-base bg-canvas border border-hairline-strong focus:border-primary-glow focus:outline-none focus:ring-0 rounded-md font-body text-body-md text-body-strong placeholder:text-muted-soft"
                  />
                </label>
                <label className="flex flex-col gap-xs">
                  <span className="font-body text-body-sm text-body-strong">Company</span>
                  <input
                    name="company"
                    type="text"
                    placeholder="Company or organization"
                    className="h-[44px] px-base bg-canvas border border-hairline-strong focus:border-primary-glow focus:outline-none focus:ring-0 rounded-md font-body text-body-md text-body-strong placeholder:text-muted-soft"
                  />
                </label>
              </div>

              <label className="flex flex-col gap-xs">
                <span className="font-body text-body-sm text-body-strong">
                  Project Requirements
                </span>
                <textarea
                  name="requirements"
                  rows={4}
                  required
                  placeholder="Tell us about your software goals, target platforms, or timeline..."
                  className="p-base bg-canvas border border-hairline-strong focus:border-primary-glow focus:outline-none focus:ring-0 rounded-md font-body text-body-md text-body-strong placeholder:text-muted-soft"
                />
              </label>

              <div className="flex flex-wrap items-center justify-between gap-base pt-xs">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center justify-center gap-xs h-[44px] px-lg bg-primary hover:bg-primary-active disabled:opacity-60 text-on-primary font-button text-button rounded-pill transition-colors duration-state-change ease-state-change cursor-pointer disabled:cursor-not-allowed"
                >
                  <span>{isSubmitting ? "Sending..." : "Send Message"}</span>
                  <Icon name="arrow_forward" className="w-[18px] h-[18px]" />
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
