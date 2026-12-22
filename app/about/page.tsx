import type { Metadata } from "next";
import { AboutOverviewSection } from "@/components/about/AboutOverviewSection";
import { MissionVisionSection } from "@/components/about/MissionVisionSection";
import { SdlcProcessSection } from "@/components/about/SdlcProcessSection";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";

export const metadata: Metadata = {
  title: "2S Global Technologies Ltd. — About Us",
  description:
    "Headquartered in London, United Kingdom, 2S Global Technologies delivers enterprise software, ERP systems, and intelligent automation across 11 global markets.",
};

/**
 * Dedicated About Us page matching the shared 2S Global design system.
 */
export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <AboutOverviewSection />
        <MissionVisionSection />
        <SdlcProcessSection />
      </main>
      <Footer />
    </div>
  );
}
