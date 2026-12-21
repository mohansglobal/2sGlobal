import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { MediaPreview } from "@/components/ui/MediaPreview";
import { FEATURED_PRODUCTS, PORTFOLIO_PRODUCTS } from "@/data/site-content";

export function ProductsSection() {
  return (
    <section id="products" className="py-section border-b border-hairline">
      <div className="max-w-[1200px] mx-auto px-lg">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-lg mb-xxl">
          <div className="flex flex-col gap-sm max-w-2xl">
            <span className="font-caption text-caption-uppercase text-muted uppercase">
              Product Portfolio
            </span>
            <h2 className="font-display text-display-lg-mobile md:text-display-lg text-ink text-balance">
              Software Platforms Proven in Production
            </h2>
          </div>
          <p className="font-body text-body-sm text-body max-w-sm">
            Fourteen proprietary applications powering healthcare clinics, retail networks,
            logistics, and enterprise teams.
          </p>
        </div>

        {/* Featured 2x2 Portfolio Showcase */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-lg mb-xl">
          {FEATURED_PRODUCTS.map((product) => (
            <article
              key={product.title}
              className="group bg-surface-card border border-hairline hover:border-hairline-strong rounded-xl overflow-hidden flex flex-col transition-colors duration-state-change"
            >
              <Link
                href={`/products/${product.id}`}
                className="relative aspect-video bg-canvas-deep border-b border-hairline overflow-hidden block"
              >
                <MediaPreview
                  src={product.imageSrc}
                  alt={product.imageAlt}
                  sizes="(max-width: 768px) 100vw, 560px"
                  fallbackLabel={product.title}
                />
              </Link>
              <div className="p-xl flex flex-col justify-between gap-base flex-1">
                <div className="flex flex-col gap-xs">
                  <div className="flex items-center justify-between gap-sm">
                    <h3 className="font-title text-title-md text-ink">
                      <Link
                        href={`/products/${product.id}`}
                        className="hover:text-primary transition-colors duration-state-change"
                      >
                        {product.title}
                      </Link>
                    </h3>
                    <span className="font-caption text-caption text-muted">
                      {product.category}
                    </span>
                  </div>
                  <p className="font-body text-body-sm text-body">{product.description}</p>
                </div>
                <Link
                  href={`/products/${product.id}`}
                  className="inline-flex items-center gap-xs font-button text-button text-ink hover:text-accent-cyan transition-colors duration-state-change self-start"
                >
                  <span>View Details</span>
                  <Icon name="arrow_outward" className="w-[16px] h-[16px]" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* Complete 10-Product Portfolio Index */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-base">
          {PORTFOLIO_PRODUCTS.map((product) => (
            <article
              key={product.title}
              className="group bg-surface-card border border-hairline hover:border-hairline-strong rounded-lg overflow-hidden flex flex-col justify-between transition-colors duration-state-change"
            >
              <Link
                href={`/products/${product.id}`}
                className="relative aspect-video bg-canvas-deep border-b border-hairline overflow-hidden block"
              >
                <MediaPreview
                  src={product.imageSrc}
                  alt={product.imageAlt}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 220px"
                  fallbackLabel={product.title}
                />
              </Link>
              <div className="p-md flex flex-col justify-between gap-base flex-1">
                <div className="flex flex-col gap-xs">
                  <h3 className="font-title text-title-sm text-ink">
                    <Link
                      href={`/products/${product.id}`}
                      className="hover:text-primary transition-colors duration-state-change"
                    >
                      {product.title}
                    </Link>
                  </h3>
                  <p
                    className={`font-body text-body-sm text-body ${
                      product.balanceDescription ? "text-balance" : ""
                    }`}
                  >
                    {product.description}
                  </p>
                </div>
                <Link
                  href={`/products/${product.id}`}
                  className="inline-flex items-center gap-xs font-button text-button text-body-strong hover:text-accent-cyan self-start"
                >
                  <span>Explore Product</span>
                  <Icon name="arrow_outward" className="w-[16px] h-[16px]" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
