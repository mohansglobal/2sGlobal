import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { AI_PRODUCTS } from "@/data/site-content";

const TOP_NOTCH_CLIP = "polygon(0 0, 100% 0, calc(100% - 10px) 100%, 10px 100%)";
const BOTTOM_NOTCH_CLIP = "polygon(10px 0, calc(100% - 10px) 0, 100% 100%, 0 100%)";


/**
 * 4-per-row showcase of in-house AI products using chamfered image-bezel cards
 * styled with the 2S Global alabaster & emerald design system.
 **/
export function AiProductsSection() {
  return (
    <section className="relative py-xl bg-canvas">
      <div className="container-page flex flex-col gap-lg">
        {/* Header */}
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-base pb-md border-b border-hairline">
          <div className="flex flex-col gap-xxs max-w-2xl">
            <div className="inline-flex items-center gap-xs font-caption text-caption-uppercase text-primary uppercase">
              <span className="h-[6px] w-[6px] rounded-full bg-primary" aria-hidden="true" />
              <span>Applied AI Suite</span>
            </div>
            
            <h1 className="section-title">AI Products We Built</h1>
            
            <p className="font-body text-body-sm text-body max-w-xl text-pretty">
              Production-ready conversational assistants, voice receptionists, and speech analytics
              systems built to automate customer engagement and sales operations.
            </p>
          </div>

          <Link href="/contact" className="btn-primary self-start md:self-auto shrink-0">
            <span>Request a Demo</span>
            <Icon name="arrow_forward" className="w-[16px] h-[16px]" />
          </Link>
        </header>

        {/* 4-per-row Beveled Image Card Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-base items-stretch">
          {AI_PRODUCTS.map((product) => (
            <article
              key={product.id}
              className="group flex flex-col rounded-xl bg-surface-card border border-hairline p-sm transition-all duration-300 hover:border-primary/45 hover:-translate-y-1 hover:shadow-md"
            >
              {/* Framed Product Visual with Chamfered Top & Bottom Notches */}
              <div className="relative h-[160px] w-full rounded-lg overflow-hidden bg-canvas-deep">
                {product.image ? (
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                ) : (
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 flex items-center justify-center bg-canvas-deep text-primary/60"
                  >
                    <Icon name={product.icon} className="w-[28px] h-[28px]" />
                  </div>
                )}

                
                
                
              </div>

              {/* Card Body */}
              <div className="pt-sm px-[4px] pb-[4px] flex flex-col flex-1 gap-sm">
                <div className="flex flex-col gap-[4px]">
                  <h2 className="font-title text-title-md text-ink tracking-tight">
                    {product.name}
                  </h2>
                  <div className="flex items-center gap-xs">
                    {/* <span className="w-[18px] h-[18px] rounded-full bg-primary text-on-primary flex items-center justify-center shrink-0">
                      <Icon name={product.icon} className="w-[10px] h-[10px]" />
                    </span> */}
                    
                    {/* <span className="font-caption text-[12px] uppercase tracking-wider text-muted">
                      2S Global
                    </span> */}
                  </div>
                </div>

                {/* Nested Elevated Info Container */}
                <div className="flex-1 rounded-lg bg-surface-card-elevated border border-hairline p-sm flex flex-col justify-between gap-sm">
                  <p className="font-body text-[13px] leading-[1.45] text-body text-pretty">
                    {product.description}
                  </p>

                  <div className="pt-xs border-t border-hairline flex items-center justify-between gap-xs">
                    <span className="font-code text-[11px] text-muted uppercase">
                      Enterprise Ready
                    </span>
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-xs font-button text-[13px] text-primary hover:text-primary-active transition-colors duration-state-change"
                    >
                      <span>Book Demo</span>
                      <Icon name="arrow_forward" className="w-[14px] h-[14px]" />
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
