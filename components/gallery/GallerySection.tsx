"use client";

import { useEffect, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { MediaPreview } from "@/components/ui/MediaPreview";
import {
  GALLERY_ITEMS,
  type GalleryItem,
  type GalleryTileLayout,
} from "@/data/site-content";

const TILE_LAYOUT_CLASSES: Record<GalleryTileLayout, string> = {
  feature: "sm:col-span-2 lg:col-span-2 lg:row-span-2 aspect-[4/3] lg:aspect-auto",
  wide: "sm:col-span-2 lg:col-span-2 aspect-video lg:aspect-auto",
  square: "aspect-[4/3] lg:aspect-auto",
};

const TILE_SIZES: Record<GalleryTileLayout, string> = {
  feature: "(max-width: 1024px) 100vw, 580px",
  wide: "(max-width: 1024px) 100vw, 580px",
  square: "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 280px",
};

export function GallerySection() {
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  useEffect(() => {
    if (!selectedItem) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setSelectedItem(null);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedItem]);

  return (
    <>
      <section id="bento-gallery" className="py-xxl bg-canvas">
        <div className="container-page">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-base mb-xl">
            <div className="flex flex-col gap-xxs max-w-2xl">
              <span className="font-caption text-caption-uppercase text-primary uppercase">
                Gallery
              </span>
              <h1 className="section-title">Inside 2S Global</h1>
            </div>
            <p className="font-body text-body-sm text-body max-w-md">
              Moments from our office events, team birthdays, product launches, and global
              celebrations.
            </p>
          </div>

          {/* 4-Column x 3-Row Symmetrical Bento Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 lg:auto-rows-[220px] gap-base">
            {GALLERY_ITEMS.map((item) => {
              const isFeature = item.layout === "feature";
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedItem(item)}
                  aria-label={`Preview ${item.title} (${item.tag})`}
                  className={`group relative ${TILE_LAYOUT_CLASSES[item.layout]} rounded-xl overflow-hidden border border-hairline bg-surface-card text-left cursor-pointer`}
                >
                  <MediaPreview
                    src={item.imageSrc}
                    alt={item.imageAlt}
                    sizes={TILE_SIZES[item.layout]}
                    priority={isFeature}
                    fallbackLabel={item.title}
                    className="object-cover transition-transform duration-surface-enter ease-surface-enter group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-ink/95 via-ink/50 to-transparent"
                    aria-hidden="true"
                  />
                  <div
                    className={`absolute bottom-0 left-0 right-0 ${
                      isFeature ? "p-lg" : "p-base"
                    } flex items-end justify-between gap-sm`}
                  >
                    <div className="flex flex-col gap-xxs">
                      <span className="font-caption text-caption-uppercase text-on-dark uppercase">
                        {item.tag}
                      </span>
                      <span
                        className={`font-title ${
                          isFeature ? "text-title-md" : "text-title-sm"
                        } text-on-dark`}
                      >
                        {item.title}
                      </span>
                    </div>
                    {isFeature ? (
                      <Icon
                        name="open_in_full"
                        className="w-icon h-icon text-on-dark"
                      />
                    ) : null}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedItem ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          onClick={() => setSelectedItem(null)}
          className="fixed inset-0 z-50 bg-ink/90 p-lg flex items-center justify-center"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="relative w-full max-w-4xl bg-canvas rounded-xl overflow-hidden border border-hairline"
          >
            <div className="flex items-center justify-between px-lg py-base border-b border-hairline">
              <div className="flex items-center gap-sm">
                <span className="font-caption text-caption-uppercase text-primary uppercase">
                  {selectedItem.tag}
                </span>
                <span id="lightbox-title" className="font-title text-title-md text-ink">
                  {selectedItem.title}
                </span>
              </div>
              <button
                type="button"
                aria-label="Close image preview"
                onClick={() => setSelectedItem(null)}
                className="inline-flex items-center justify-center w-[36px] h-[36px] rounded-md bg-surface-card hover:bg-surface-card-elevated border border-hairline-strong text-ink transition-colors duration-state-change cursor-pointer"
              >
                <Icon name="close" className="w-icon h-icon" />
              </button>
            </div>
            <div className="relative aspect-video bg-canvas-deep overflow-hidden">
              <MediaPreview
                src={selectedItem.imageSrc}
                alt={selectedItem.imageAlt}
                sizes="(max-width: 1024px) 100vw, 896px"
                fallbackLabel={selectedItem.title}
              />
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
