import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { TeamPersonnelSection } from "@/components/team/TeamPersonnelSection";

export const metadata: Metadata = {
  title: "2S Global Technologies Ltd. — Our Team",
  description:
    "Meet the leadership, engineering, and operations personnel behind 2S Global Technologies Ltd.",
};

export default function TeamPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <TeamPersonnelSection />
      </main>
      <Footer />
    </div>
  );
}
