import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { DeliveryStandardsSection } from "@/components/services/DeliveryStandardsSection";
import { ServicesCatalogSection } from "@/components/services/ServicesCatalogSection";

export const metadata: Metadata = {
  title: "2S Global Technologies Ltd. — Services",
  description:
    "End-to-end engineering, enterprise platforms, applied AI, and flexible staff augmentation tailored to your operational goals.",
};

/**
 * Dedicated Services page built with the shared 2S Global design system.
 **/
export default function ServicesPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <ServicesCatalogSection />
        <DeliveryStandardsSection />
      </main>
      <Footer />
    </div>
  );
}
