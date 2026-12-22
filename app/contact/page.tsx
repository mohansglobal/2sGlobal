import type { Metadata } from "next";
import { ContactPageClient } from "@/components/contact/ContactPageClient";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";

export const metadata: Metadata = {
  title: "2S Global Technologies Ltd. — Contact Us",
  description:
    "Headquartered in London, UK — connect with 2S Global Technologies Ltd. across UK, USA, UAE, Hong Kong, Belgium, Netherlands, Germany, Spain, Italy, Denmark, and France.",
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
