import type { Metadata } from "next";
import { CaseStudiesGridSection } from "@/components/case-studies/CaseStudiesGridSection";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";

export const metadata: Metadata = {
  title: "2S Global Technologies Ltd. — Case Studies",
  description:
    "Engineering outcomes and enterprise software case studies across healthcare, commerce, EdTech, and B2B platforms.",
};

/**
 * Dedicated Case Studies page matching the shared 2S Global design system shell.
 */
export default function CaseStudiesPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <CaseStudiesGridSection />
      </main>
      <Footer />
    </div>
  );
}
