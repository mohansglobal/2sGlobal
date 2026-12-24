import type { Metadata } from "next";
import { AiProductsSection } from "@/components/ai-products/AiProductsSection";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";

export const metadata: Metadata = {
  title: "2S Global Technologies Ltd. — AI Products",
  description:
    "Explore 12 AI products built by 2S Global Technologies: ChatGenius AI, VoicePilot AI, WhatsFlow AI, BookMate AI, CallReach AI, MeetScribe AI, ShopAssist AI, LinguaBot AI, EstateBot AI, LeadGenie AI, ReceptionAI, and CallInsight AI.",
};

/**
 * Dedicated AI Products page showcasing in-house conversational, voice, and speech analytics tools.
 */
export default function AiProductsPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <AiProductsSection />
      </main>
      <Footer />
    </div>
  );
}
