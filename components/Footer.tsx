import Link from "next/link";
import { BrandLogo } from "@/components/ui/BrandLogo";

export function Footer() {
  return (
    <footer className="bg-canvas border-t border-hairline py-xxl">
      <div className="container-page">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-xl pb-xl border-b border-hairline">
          <div className="lg:col-span-2 flex flex-col items-start gap-base">
            <BrandLogo className="h-[60px] w-auto object-contain" />
            <p className="font-body text-body-sm text-body max-w-sm">
              Precision enterprise software, custom ERP platforms, and applied AI built across 11
              global markets.
            </p>
          </div>

          <div className="flex flex-col gap-sm">
            <h4 className="font-title text-title-sm text-ink">Navigation</h4>
            <Link href="/#home" className="font-body text-body-sm text-body hover:text-ink">
              Home
            </Link>
            <Link href="/about" className="font-body text-body-sm text-body hover:text-ink">
              About
            </Link>
            {/* <Link href="/products" className="font-body text-body-sm text-body hover:text-ink">
              Products
            </Link>
            <Link href="/case-studies" className="font-body text-body-sm text-body hover:text-ink">
              Case Studies
            </Link> */}
            <Link href="/services" className="font-body text-body-sm text-body hover:text-ink">
              Services
            </Link>
            <Link href="/team" className="font-body text-body-sm text-body hover:text-ink">
              Our Team
            </Link>
            <Link href="/gallery" className="font-body text-body-sm text-body hover:text-ink">
              Gallery
            </Link>
          </div>

          <div className="flex flex-col gap-sm">
            <h4 className="font-title text-title-sm text-ink">Services</h4>
            <Link href="/services" className="font-body text-body-sm text-body hover:text-ink">
              Custom Software
            </Link>
            <Link href="/services" className="font-body text-body-sm text-body hover:text-ink">
              E-commerce Solutions
            </Link>
            <Link href="/services" className="font-body text-body-sm text-body hover:text-ink">
              Mobile &amp; ERP
            </Link>
            <Link href="/services" className="font-body text-body-sm text-body hover:text-ink">
              AI &amp; Machine Learning
            </Link>
            <Link href="/services" className="font-body text-body-sm text-body hover:text-ink">
              Staff Augmentation
            </Link>
            <Link href="/hire-us" className="font-body text-body-sm text-body hover:text-ink">
              Hire Dedicated Talent
            </Link>
          </div>

          <div className="flex flex-col gap-sm">
            <h4 className="font-title text-title-sm text-ink">Global Hubs</h4>
            <span className="font-body text-body-sm text-body">UK · USA · UAE · Hong Kong</span>
            <span className="font-body text-body-sm text-body">
              Belgium · Netherlands · Germany
            </span>
            <span className="font-body text-body-sm text-body">
              Spain · Italy · Denmark · France
            </span>
            <Link
              href="/contact"
              className="font-body text-body-sm text-primary hover:text-primary-active pt-xs transition-colors duration-state-change"
            >
              Contact Us
            </Link>
          </div>
        </div>

        <div className="pt-lg flex flex-col sm:flex-row items-center justify-between gap-base">
          <p className="font-caption text-caption text-muted">
            © 2026 2S Global Technologies Ltd. All rights reserved.
          </p>
          <div className="flex items-center gap-lg">
            <Link href="/contact" className="font-caption text-caption text-muted hover:text-ink">
              Privacy Policy
            </Link>
            <Link href="/contact" className="font-caption text-caption text-muted hover:text-ink">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
