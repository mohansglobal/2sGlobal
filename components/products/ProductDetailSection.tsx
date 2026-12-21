import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { MediaPreview } from "@/components/ui/MediaPreview";
import type { CatalogProductItem } from "@/data/site-content";

interface ProductDetailSectionProps {
  product: CatalogProductItem;
  relatedProducts: CatalogProductItem[];
}

/**
 * Dedicated Product Details view matching the 2S Global design system.
 */
export function ProductDetailSection({
  product,
  relatedProducts,
}: ProductDetailSectionProps) {
  return (
    <article className="bg-canvas">
      {/* Hero Header */}
      <section className="py-xxl border-b border-hairline bg-canvas">
        <div className="container-page flex flex-col gap-xl">
          <div className="flex flex-wrap items-center justify-between gap-base">
            <Link
              href="/products"
              className="inline-flex items-center gap-xs font-button text-button text-body hover:text-ink transition-colors duration-state-change"
            >
              <Icon name="arrow_back" className="w-[16px] h-[16px]" />
              <span>Back to Products</span>
            </Link>
            <span className="font-caption text-caption-uppercase text-primary uppercase">
              {product.categoryLabel}
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-xl items-center">
            <div className="lg:col-span-7 flex flex-col gap-lg">
              <div className="flex flex-col gap-sm">
                <h1 className="font-display text-display-xl-mobile md:text-display-xl text-ink text-balance">
                  {product.title}
                </h1>
                <p className="font-title text-title-md text-body-strong text-pretty">
                  {product.tagline}
                </p>
                <p className="font-body text-body-md text-body max-w-prose text-pretty">
                  {product.overview}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-sm pt-xs">
                <Link href="/contact" className="btn-primary">
                  <span>Request Demo</span>
                  <Icon name="arrow_forward" className="w-[16px] h-[16px]" />
                </Link>
                {product.relatedCaseStudyId ? (
                  <Link
                    href={`/case-studies/${product.relatedCaseStudyId}`}
                    className="btn-secondary"
                  >
                    <span>Read Case Study</span>
                    <Icon name="arrow_outward" className="w-[16px] h-[16px]" />
                  </Link>
                ) : (
                  <Link href="/products" className="btn-secondary">
                    <span>Browse All Products</span>
                  </Link>
                )}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="bg-surface-card border border-hairline rounded-xl overflow-hidden">
                <div className="relative aspect-video bg-canvas-deep border-b border-hairline overflow-hidden">
                  <MediaPreview
                    src={product.imageSrc}
                    alt={product.imageAlt}
                    sizes="(max-width: 1024px) 100vw, 480px"
                    priority
                    className="object-cover"
                    fallbackLabel={product.title}
                  />
                </div>
                <div className="p-lg grid grid-cols-2 gap-base">
                  {product.deploymentSpecs.map((spec) => (
                    <div key={spec.label} className="flex flex-col gap-xxs">
                      <span className="font-caption text-caption text-muted uppercase">
                        {spec.label}
                      </span>
                      <span className="font-title text-title-sm text-ink">{spec.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 01 Key Capabilities */}
      <section className="py-section border-b border-hairline bg-surface-card">
        <div className="container-page">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-xl items-start">
            <div className="lg:col-span-4 flex flex-col gap-sm">
              <div className="flex items-center gap-xs">
                <span className="font-code text-code text-primary px-xs py-xxs rounded-xs bg-canvas border border-hairline">
                  01
                </span>
                <span className="font-caption text-caption-uppercase text-muted uppercase">
                  Core Capabilities
                </span>
              </div>
              <h2 className="font-display text-display-md text-ink text-balance">
                What {product.title} Delivers
              </h2>
              <p className="font-body text-body-md text-body text-pretty">
                {product.description}
              </p>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-base">
              {product.highlights.map((item) => (
                <article
                  key={item.title}
                  className="bg-canvas border border-hairline rounded-xl p-lg flex flex-col gap-sm"
                >
                  <Icon name="check_circle" className="w-[20px] h-[20px] text-primary" />
                  <h3 className="font-title text-title-sm text-ink">{item.title}</h3>
                  <p className="font-body text-body-sm text-body text-pretty">{item.detail}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 02 Visual Gallery */}
      <section className="py-section border-b border-hairline bg-canvas">
        <div className="container-page flex flex-col gap-xl">
          <div className="flex flex-col gap-sm max-w-2xl">
            <div className="flex items-center gap-xs">
              <span className="font-code text-code text-primary px-xs py-xxs rounded-xs bg-surface-card-elevated border border-hairline">
                02
              </span>
              <span className="font-caption text-caption-uppercase text-muted uppercase">
                Image Gallery
              </span>
            </div>
            <h2 className="font-display text-display-md text-ink text-balance">
              Platform Interface &amp; Workflow Views
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-lg">
            {product.gallery.map((media) => (
              <figure
                key={media.caption}
                className="bg-surface-card border border-hairline rounded-xl overflow-hidden flex flex-col"
              >
                <div className="relative aspect-video bg-canvas-deep border-b border-hairline overflow-hidden">
                  <MediaPreview
                    src={media.src}
                    alt={media.alt}
                    sizes="(max-width: 768px) 100vw, 370px"
                    className="object-cover"
                    fallbackLabel={media.caption}
                  />
                </div>
                <figcaption className="p-md font-title text-title-sm text-ink">
                  {media.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 03 Related Platforms & CTA */}
      <section className="py-section bg-canvas">
        <div className="container-page flex flex-col gap-xxl">
          <div className="flex flex-col gap-lg">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-base">
              <div className="flex flex-col gap-xxs">
                <span className="font-caption text-caption-uppercase text-muted uppercase">
                  Product Portfolio
                </span>
                <h2 className="font-display text-display-md text-ink">Explore More Platforms</h2>
              </div>
              <Link href="/products" className="link-inline">
                <span>View All 14 Products</span>
                <Icon name="arrow_forward" className="w-[16px] h-[16px]" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-lg">
              {relatedProducts.map((item) => (
                <Link
                  key={item.id}
                  href={`/products/${item.id}`}
                  className="group bg-surface-card border border-hairline hover:border-hairline-strong rounded-xl overflow-hidden flex flex-col transition-colors duration-state-change"
                >
                  <div className="relative aspect-video bg-canvas-deep border-b border-hairline overflow-hidden">
                    <MediaPreview
                      src={item.imageSrc}
                      alt={item.imageAlt}
                      sizes="(max-width: 768px) 100vw, 360px"
                      className="object-cover"
                      fallbackLabel={item.title}
                    />
                  </div>
                  <div className="p-lg flex flex-col justify-between gap-base flex-1">
                    <div className="flex flex-col gap-xxs">
                      <span className="font-caption text-caption-uppercase text-primary uppercase">
                        {item.categoryLabel}
                      </span>
                      <h3 className="font-title text-title-md text-ink group-hover:text-primary transition-colors duration-state-change">
                        {item.title}
                      </h3>
                      <p className="font-body text-body-sm text-body">{item.description}</p>
                    </div>
                    <span className="inline-flex items-center gap-xs font-button text-button text-ink group-hover:text-primary transition-colors duration-state-change">
                      <span>View Details</span>
                      <Icon name="arrow_outward" className="w-[16px] h-[16px]" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          <div className="bg-surface-card border border-hairline rounded-xl p-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-lg">
            <div className="flex flex-col gap-xs max-w-2xl">
              <span className="font-caption text-caption-uppercase text-primary uppercase">
                Tailored Deployment
              </span>
              <h2 className="font-display text-display-sm text-ink">
                Interested in Deploying or Customizing {product.title}?
              </h2>
              <p className="font-body text-body-sm text-body">
                Connect with our product engineers for a live walkthrough, deployment options, and
                integration planning.
              </p>
            </div>
            <Link href="/contact" className="btn-primary shrink-0">
              <span>Book a Product Demo</span>
              <Icon name="arrow_forward" className="w-[16px] h-[16px]" />
            </Link>
          </div>
        </div>
      </section>
    </article>
  );
}
