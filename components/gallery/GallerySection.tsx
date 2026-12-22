"use client";

import { useCallback, useEffect, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { MediaPreview } from "@/components/ui/MediaPreview";
import { GALLERY_ITEMS, type GalleryTileLayout } from "@/data/site-content";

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
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const selectedItem = selectedIndex !== null ? GALLERY_ITEMS[selectedIndex] : null;

  const showPrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
    );
  }, []);

  const showNext = useCallback(() => {
    setSelectedIndex((prev) => (prev === null ? null : (prev + 1) % GALLERY_ITEMS.length));
  }, []);

  useEffect(() => {
    if (selectedIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setSelectedIndex(null);
      } else if (event.key === "ArrowLeft") {
        showPrev();
      } else if (event.key === "ArrowRight") {
        showNext();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedIndex, showPrev, showNext]);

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
            {GALLERY_ITEMS.map((item, index) => {
              const isFeature = item.layout === "feature";
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedIndex(index)}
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

      {/* Blurred Backdrop Lightbox Modal */}
      {selectedItem ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          onClick={() => setSelectedIndex(null)}
          className="fixed inset-0 z-50 bg-ink/80 backdrop-blur-xl px-lg py-xl sm:px-xxl flex flex-col items-center justify-center"
        >
          {/* Floating Close Button (Top-Right) */}
          <button
            type="button"
            aria-label="Close image preview"
            onClick={(event) => {
              event.stopPropagation();
              setSelectedIndex(null);
            }}
            className="absolute top-base right-base sm:top-lg sm:right-lg z-20 inline-flex items-center justify-center w-[42px] h-[42px] rounded-full bg-on-dark/15 hover:bg-on-dark/25 border border-on-dark/20 text-on-dark backdrop-blur-md transition-colors duration-state-change cursor-pointer"
          >
            <Icon name="close" className="w-icon h-icon" />
          </button>

          {/* Previous Image Arrow (Left) */}
          <button
            type="button"
            aria-label="Previous image"
            onClick={(event) => {
              event.stopPropagation();
              showPrev();
            }}
            className="absolute left-sm sm:left-lg top-1/2 -translate-y-1/2 z-20 inline-flex items-center justify-center w-[42px] h-[42px] rounded-full bg-on-dark/15 hover:bg-on-dark/25 border border-on-dark/20 text-on-dark backdrop-blur-md transition-colors duration-state-change cursor-pointer"
          >
            <Icon name="chevron_left" className="w-icon h-icon" />
          </button>

          {/* Next Image Arrow (Right) */}
          <button
            type="button"
            aria-label="Next image"
            onClick={(event) => {
              event.stopPropagation();
              showNext();
            }}
            className="absolute right-sm sm:right-lg top-1/2 -translate-y-1/2 z-20 inline-flex items-center justify-center w-[42px] h-[42px] rounded-full bg-on-dark/15 hover:bg-on-dark/25 border border-on-dark/20 text-on-dark backdrop-blur-md transition-colors duration-state-change cursor-pointer"
          >
            <Icon name="chevron_right" className="w-icon h-icon" />
          </button>

          {/* Centered Floating Image & Caption */}
          <div
            onClick={(event) => event.stopPropagation()}
            className="w-full max-w-4xl flex flex-col items-center gap-lg px-lg sm:px-xxl"
          >
            <div className="relative w-full aspect-video rounded-xl overflow-hidden bg-ink shadow-2xl border border-on-dark/10">
              <MediaPreview
                src={selectedItem.imageSrc}
                alt={selectedItem.imageAlt}
                sizes="(max-width: 1024px) 100vw, 896px"
                priority
                fallbackLabel={selectedItem.title}
                className="object-cover"
              />
            </div>

            <div className="flex flex-col items-center text-center gap-xs max-w-xl">
              <span className="px-sm py-xxs rounded-pill bg-on-dark/15 border border-on-dark/15 font-caption text-caption-uppercase text-on-dark/90 uppercase">
                {selectedItem.tag}
              </span>
              <h2 id="lightbox-title" className="font-display text-display-sm text-on-dark">
                {selectedItem.title}
              </h2>
              <p className="font-body text-body-sm text-on-dark/80 text-pretty">
                {selectedItem.imageAlt}
              </p>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
