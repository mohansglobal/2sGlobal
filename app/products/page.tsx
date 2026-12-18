import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { ProductsCatalogSection } from "@/components/products/ProductsCatalogSection";

export const metadata: Metadata = {
  title: "2S Global Technologies Ltd. — Products",
  description:
    "Explore 14 proprietary enterprise, healthcare, commerce, and EdTech software platforms built by 2S Global Technologies Ltd.",
};

export default function ProductsPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <ProductsCatalogSection />
      </main>
      <Footer />
    </div>
  );
}
