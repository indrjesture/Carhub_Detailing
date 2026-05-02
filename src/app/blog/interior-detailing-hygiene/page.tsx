"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Calendar, User, ArrowLeft, Wind, ShieldCheck, Waves, Zap, CheckCircle2 } from "lucide-react";
import Link from "next/link";

export default function BlogPost() {
  return (
    <main className="min-h-screen bg-black text-white">
      <Navbar />

      <article className="pt-48 pb-24">
        <div className="container mx-auto px-4 md:px-6">
          <Link href="/blog" className="inline-flex items-center gap-2 text-primary text-sm font-bold uppercase tracking-widest mb-12 hover:gap-3 transition-all">
            <ArrowLeft size={16} /> Back to Journal
          </Link>

          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-12"
            >
              <div className="flex items-center gap-4 text-xs text-white/40 mb-6 font-bold uppercase tracking-widest">
                <span className="px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary">Interior</span>
                <span className="flex items-center gap-1.5"><Calendar size={12} /> April 20, 2024</span>
                <span className="flex items-center gap-1.5"><User size={12} /> Carhub Detailing Team</span>
              </div>
              <h1 className="text-4xl md:text-6xl font-bold tracking-tighter mb-8 leading-tight">
                Interior Detailing: <span className="text-primary">Preservation & Hygiene</span>
              </h1>
              <div className="relative aspect-[21/9] rounded-3xl overflow-hidden border border-white/10 mb-12">
                <Image
                  src="/blog-interior.png"
                  alt="Interior Detailing Steam Cleaning"
                  fill
                  className="object-cover"
                />
              </div>
            </motion.div>

            <div className="prose prose-invert prose-lg max-w-none space-y-12 text-white/70 leading-relaxed">
              <section className="space-y-6">
                <p className="text-xl text-white font-light italic border-l-4 border-primary pl-6">
                  We spend an average of 300 hours a year inside our cars. Yet, the interior is often the most neglected and bacteria-rich part of the vehicle. 
                </p>
                <p>
                  At Carhub Detailing, we believe that a clean interior is about more than just aesthetics; it's about your health and the preservation of luxury materials. A professional interior detail is a deep-cleansing ritual that restores your vehicle's "sanctuary" status.
                </p>
              </section>

              <section className="space-y-8">
                <div className="flex items-center gap-4 mb-4">
                   <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0">
                      <Wind className="text-primary" size={24} />
                   </div>
                   <h2 className="text-3xl font-bold text-white m-0">The Power of Dry Steam</h2>
                </div>
                <p>
                  Most "valeting" services use heavy shampoos and wet vacuums that leave carpets damp for days, leading to mould and musty smells. At Carhub Detailing, we use **Industrial-Grade Dry Steam**.
                </p>
                <p>
                  Steam at 150°C sanitizes surfaces instantly, killing 99.9% of bacteria, viruses, and dust mites. It effortlessly loosens ground-in dirt from leather pores, dashboard textures, and air vents without the need for soaking the materials or using harsh, irritating chemicals.
                </p>
              </section>

              <section className="space-y-8">
                <div className="flex items-center gap-4 mb-4">
                   <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0">
                      <ShieldCheck className="text-primary" size={24} />
                   </div>
                   <h2 className="text-3xl font-bold text-white m-0">Preserving Luxury Materials</h2>
                </div>
                <p>
                  Luxury interiors use a complex mix of Nappa leather, Alcantara, carbon fibre, and open-pore wood. Each requires a specific touch.
                </p>
                <div className="grid md:grid-cols-2 gap-8 my-8">
                   <div className="p-8 rounded-3xl bg-white/5 border border-white/10 space-y-4">
                      <Waves className="text-primary" size={28} />
                      <h4 className="text-xl font-bold">Leather Conditioning</h4>
                      <p className="text-sm">We don't use greasy, shiny "dressings." We restore leather to its natural factory-matte finish and apply conditioners that keep the hide supple and prevent cracking.</p>
                   </div>
                   <div className="p-8 rounded-3xl bg-white/5 border border-white/10 space-y-4">
                      <Zap className="text-primary" size={28} />
                      <h4 className="text-xl font-bold">Fabric Protection</h4>
                      <p className="text-sm">Our hydrophobic fabric coatings bond to individual fibres, making carpets and seats liquid-resistant without changing their texture or breathability.</p>
                   </div>
                </div>
              </section>

              <section className="space-y-6">
                <h2 className="text-3xl font-bold text-white mt-12">The Carhub Detailing Deep Clean Process</h2>
                <ul className="space-y-4">
                   <li className="flex items-center gap-3 text-sm">
                      <CheckCircle2 className="text-primary" size={18} />
                      Deep compressed air blowout of all crevices and tracks.
                   </li>
                   <li className="flex items-center gap-3 text-sm">
                      <CheckCircle2 className="text-primary" size={18} />
                      Steam cleaning of all plastic, vinyl, and leather surfaces.
                   </li>
                   <li className="flex items-center gap-3 text-sm">
                      <CheckCircle2 className="text-primary" size={18} />
                      Intensive carpet and mat extraction.
                   </li>
                   <li className="flex items-center gap-3 text-sm">
                      <CheckCircle2 className="text-primary" size={18} />
                      Crystal-clear glass cleaning (streak-free and anti-fog).
                   </li>
                   <li className="flex items-center gap-3 text-sm">
                      <CheckCircle2 className="text-primary" size={18} />
                      Ozone treatment (Optional) to permanently remove persistent odours.
                   </li>
                </ul>
              </section>

              <section className="space-y-6">
                <h2 className="text-3xl font-bold text-white mt-12">Why Regular Detailing Matters</h2>
                <p>
                  Beyond the immediate comfort, regular interior detailing prevents permanent wear. Dirt acts as an abrasive; as you sit and move, it grinds into the leather and fabric, causing premature thinning and tearing. By keeping these materials clean and conditioned, you are directly protecting the resale value and longevity of your vehicle.
                </p>
                <div className="mt-12 p-10 rounded-3xl bg-primary/10 border border-primary/20 text-center">
                   <h3 className="text-2xl font-bold mb-4">Restore Your Sanctuary</h3>
                   <p className="text-sm mb-8 opacity-70">Treat yourself and your car to a professional interior restoration at Carhub Detailing.</p>
                   <Link href="/services/detailing" className="px-8 py-4 bg-primary text-black font-bold rounded-full hover:bg-white transition-colors">View Interior Packages</Link>
                </div>
              </section>
            </div>
          </div>
        </div>
      </article>

      <Footer />
    </main>
  );
}
