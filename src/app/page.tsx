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
      <ContactForm />
      <Footer />
    </main>
  );
}
