import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { ProductDetailSection } from "@/components/products/ProductDetailSection";
import { CATALOG_PRODUCTS } from "@/data/site-content";

interface ProductDetailPageProps {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  return CATALOG_PRODUCTS.map((product) => ({
    id: product.id,
  }));
}

export async function generateMetadata({
  params,
}: ProductDetailPageProps): Promise<Metadata> {
  const { id } = await params;
  const product = CATALOG_PRODUCTS.find((item) => item.id === id);

  if (!product) {
    return {
      title: "Product Not Found — 2S Global Technologies Ltd.",
    };
  }

  return {
    title: `${product.title} — Product | 2S Global Technologies Ltd.`,
    description: product.overview,
  };
}

/**
 * Dynamic Product Details page matching the shared 2S Global design system shell.
 */
export default async function ProductDetailPage({
  params,
}: ProductDetailPageProps) {
  const { id } = await params;
  const product = CATALOG_PRODUCTS.find((item) => item.id === id);

  if (!product) {
    notFound();
  }

  const sameCategory = CATALOG_PRODUCTS.filter(
    (item) => item.id !== product.id && item.category === product.category
  );
  const otherCategories = CATALOG_PRODUCTS.filter(
    (item) => item.id !== product.id && item.category !== product.category
  );
  const relatedProducts = [...sameCategory, ...otherCategories].slice(0, 3);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <ProductDetailSection product={product} relatedProducts={relatedProducts} />
      </main>
      <Footer />
    </div>
  );
}
