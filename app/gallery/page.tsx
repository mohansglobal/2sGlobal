import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { GallerySection } from "@/components/gallery/GallerySection";
import { Navbar } from "@/components/Navbar";

export const metadata: Metadata = {
  title: "2S Global Technologies Ltd. — Gallery",
  description:
    "Snapshots from our engineering studios, architecture reviews, and global leadership collaborations at 2S Global Technologies Ltd.",
};

export default function GalleryPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <GallerySection />
      </main>
      <Footer />
    </div>
  );
}
