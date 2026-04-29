// Carhub Detailing - Premium Landing Page
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { BeforeAfterGallery } from "@/components/sections/BeforeAfterGallery";
import { ServicePackages } from "@/components/sections/ServicePackages";
import { Reputation } from "@/components/sections/Reputation";
import { ContactForm } from "@/components/sections/ContactForm";

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white flex flex-col selection:bg-primary/30 selection:text-white">
      <Navbar />
      
      {/* Page Content */}
      <div className="flex-1">
        <Hero />
        <BeforeAfterGallery />
        <ServicePackages />
        <Reputation />
        <ContactForm />
      </div>

      <Footer />
    </main>
  );
}
