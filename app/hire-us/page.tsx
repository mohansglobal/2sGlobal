import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { HireUsSection } from "@/components/hire-us/HireUsSection";
import { Navbar } from "@/components/Navbar";

export const metadata: Metadata = {
  title: "2S Global Technologies Ltd. — Hire Us",
  description:
    "Hire dedicated senior engineers across JavaScript, Next.js, React Native, Flutter, Kotlin, Node.js, Java, PHP, SQL, MongoDB, and Salesforce.",
};

/**
 * Dedicated Hire Us page matching the shared 2S Global design system shell.
 */
export default function HireUsPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <HireUsSection />
      </main>
      <Footer />
    </div>
  );
}
