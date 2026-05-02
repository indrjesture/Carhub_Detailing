"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { StatsBar } from "@/components/sections/StatsBar";
import { AboutUs } from "@/components/sections/AboutUs";
import { BeforeAfterGallery } from "@/components/sections/BeforeAfterGallery";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { ServicePackages } from "@/components/sections/ServicePackages";
import { ServiceDeepDive } from "@/components/sections/ServiceDeepDive";
import { Reputation } from "@/components/sections/Reputation";
import { FAQ } from "@/components/sections/FAQ";
import { ContactForm } from "@/components/sections/ContactForm";
import { GoogleMap } from "@/components/ui/GoogleMap";

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white selection:bg-primary selection:text-black">
      <Navbar />
      <Hero />
      <StatsBar />
      <AboutUs />
      <BeforeAfterGallery />
      <WhyChooseUs />
      <ServicePackages />
      <ServiceDeepDive />
      <Reputation />
      <FAQ />
      <div className="py-24 bg-black">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-12">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-primary mb-4">Find Us</p>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight">Our <span className="text-primary italic">Location.</span></h2>
          </div>
          <GoogleMap />
        </div>
      </div>
      <ContactForm />
      <Footer />
    </main>
  );
}
