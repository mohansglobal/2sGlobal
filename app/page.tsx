import { AboutSection } from "@/components/AboutSection";
// import { CaseStudiesSection } from "@/components/CaseStudiesSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { GlobalPresenceSection } from "@/components/GlobalPresenceSection";
import { HeroSection } from "@/components/HeroSection";
import { Navbar } from "@/components/Navbar";
// import { ProductsSection } from "@/components/ProductsSection";
import { ServicesSection } from "@/components/ServicesSection";
import { TeamSection } from "@/components/TeamSection";
import { TechStackSection } from "@/components/TechStackSection";
import { WhyChooseUsSection } from "@/components/WhyChooseUsSection";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <TechStackSection />
        {/* <ProductsSection /> */}
        <WhyChooseUsSection />
        {/* <CaseStudiesSection /> */}
        <TeamSection />
        <GlobalPresenceSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
