"use client";

import Link from "next/link";
import { useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { MediaPreview } from "@/components/ui/MediaPreview";
import {
  CATALOG_PRODUCTS,
  PRODUCT_FILTERS,
  type ProductCategoryId,
} from "@/data/site-content";

type FilterValue = "all" | ProductCategoryId;

export function ProductsCatalogSection() {
  const [activeFilter, setActiveFilter] = useState<FilterValue>("all");

  const visibleProducts =
    activeFilter === "all"
      ? CATALOG_PRODUCTS
      : CATALOG_PRODUCTS.filter((product) => product.category === activeFilter);

  return (
    <section id="products-catalog" className="py-xxl bg-canvas">
      <div className="container-page">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-base mb-xl">
          <div className="flex flex-col gap-xxs max-w-2xl">
            <span className="font-caption text-caption-uppercase text-primary uppercase">
              Latest Products
            </span>
            <h1 className="section-title">Explore Our Recent Products</h1>
          </div>

          <div
            role="tablist"
            aria-label="Filter products by category"
            className="flex flex-wrap gap-xs shrink-0"
          >
            {PRODUCT_FILTERS.map((filter) => {
              const isActive = filter.id === activeFilter;
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`px-base py-xs rounded-pill font-button text-button transition-colors duration-state-change cursor-pointer ${
                    isActive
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
          {visibleProducts.map((product, index) => (
            <article
              key={product.id}
              className="group bg-surface-card border border-hairline hover:border-hairline-strong rounded-xl overflow-hidden flex flex-col transition-colors duration-state-change"
            >
              <Link
                href={`/products/${product.id}`}
                className="relative aspect-video bg-canvas-deep border-b border-hairline overflow-hidden block"
              >
                <MediaPreview
                  src={product.imageSrc}
                  alt={product.imageAlt}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 370px"
                  priority={index < 3}
                  fallbackLabel={product.title}
                />
              </Link>
              <div className="p-lg flex flex-col justify-between gap-base flex-1">
                <div className="flex flex-col gap-xxs">
                  <span className="font-caption text-caption-uppercase text-primary uppercase">
                    {product.categoryLabel}
                  </span>
                  <h2 className="font-title text-title-md text-ink">
                    <Link
                      href={`/products/${product.id}`}
                      className="hover:text-primary transition-colors duration-state-change"
                    >
                      {product.title}
                    </Link>
                  </h2>
                  <p className="font-body text-body-sm text-body">{product.description}</p>
                </div>
                <Link
                  href={`/products/${product.id}`}
                  className="inline-flex items-center gap-xs font-button text-button text-ink hover:text-primary transition-colors duration-state-change self-start"
                >
                  <span>View Details</span>
                  <Icon name="arrow_outward" className="w-icon-sm h-icon-sm" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
