import type { Metadata } from "next";
import { ContactPageClient } from "@/components/contact/ContactPageClient";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";

export const metadata: Metadata = {
  title: "2S Global Technologies Ltd. — Contact Us",
  description:
    "Connect with 2S Global Technologies Ltd. across our global offices in USA, UK, India, UAE, Hong Kong, and Bangladesh.",
};

export default function ContactPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <ContactPageClient />
      </main>
      <Footer />
    </div>
  );
}
