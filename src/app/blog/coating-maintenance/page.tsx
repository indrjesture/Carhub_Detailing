"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Calendar, User, ArrowLeft, CheckCircle2, Clock, Droplets, ShieldCheck, AlertTriangle } from "lucide-react";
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
                <span className="px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary">Guide</span>
                <span className="flex items-center gap-1.5"><Calendar size={12} /> April 18, 2024</span>
                <span className="flex items-center gap-1.5"><User size={12} /> Carhub Detailing Team</span>
              </div>
              <h1 className="text-4xl md:text-6xl font-bold tracking-tighter mb-8 leading-tight">
                How to Maintain Your <span className="text-primary">Ceramic Coating</span>
              </h1>
              <div className="relative aspect-[21/9] rounded-3xl overflow-hidden border border-white/10 mb-12">
                <Image
                  src="/service-ceramic.png"
                  alt="Ceramic Coating Maintenance Best Practices"
                  fill
                  className="object-cover"
                />
              </div>
            </motion.div>

            <div className="prose prose-invert prose-lg max-w-none space-y-12 text-white/70 leading-relaxed">
              <section className="space-y-6">
                <p className="text-xl text-white font-light italic border-l-4 border-primary pl-6">
                  "It's ceramic, it doesn't need washing!" — This is the most dangerous myth in the detailing industry. 
                </p>
                <p>
                  While a Ceramic or Graphene coating from Carhub Detailing provides an incredible shield, it still requires proper care to reach its full 5 or 9-year lifespan. Think of it like a high-end watch; it's built to last, but it still needs servicing. In this guide, we'll show you how to maintain that "day one" gloss for years.
                </p>
              </section>

              <section className="space-y-8">
                <div className="flex items-center gap-4 mb-4">
                   <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0">
                      <Clock className="text-primary" size={24} />
                   </div>
                   <h2 className="text-3xl font-bold text-white m-0">The Critical 14-Day Curing Window</h2>
                </div>
                <p>
                  Immediately after application, the coating is still "soft." It takes roughly two weeks to reach its full 9H hardness. During this time:
                </p>
                <ul className="space-y-4">
                   <li className="flex items-start gap-3 text-sm">
                      <AlertTriangle className="text-red-500 shrink-0 mt-1" size={18} />
                      <strong>NO WASHING:</strong> Do not use any chemicals or soaps on the car for 14 days.
                   </li>
                   <li className="flex items-start gap-3 text-sm">
                      <AlertTriangle className="text-red-500 shrink-0 mt-1" size={18} />
                      <strong>BIRD DROPPINGS:</strong> If a bird "attacks" your car, gently remove it with water and a clean microfibre immediately. Do not scrub.
                   </li>
                </ul>
              </section>

              <section className="space-y-8">
                <div className="flex items-center gap-4 mb-4">
                   <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0">
                      <Droplets className="text-primary" size={24} />
                   </div>
                   <h2 className="text-3xl font-bold text-white m-0">The Ongoing Wash Routine</h2>
                </div>
                <p>
                  Once cured, your wash routine should be simple but disciplined. We recommend washing every 2 weeks to prevent "clogging" of the coating.
                </p>
                <div className="bg-white/5 p-8 rounded-3xl border border-white/10 my-8 space-y-6">
                   <div className="grid md:grid-cols-2 gap-8">
                      <div>
                         <h4 className="text-primary font-bold mb-2">The Right Shampoo</h4>
                         <p className="text-xs opacity-70">Always use a pH-neutral shampoo without waxes, sealants, or silicones. Added waxes "mask" the coating and kill the water beading.</p>
                      </div>
                      <div>
                         <h4 className="text-primary font-bold mb-2">The Two-Bucket Method</h4>
                         <p className="text-xs opacity-70">Never use a single bucket. Use one for wash water and one for rinsing your mitt. This prevents dirt from being dragged across the coating.</p>
                      </div>
                   </div>
                </div>
              </section>

              <section className="space-y-8">
                <div className="flex items-center gap-4 mb-4">
                   <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0">
                      <ShieldCheck className="text-primary" size={24} />
                   </div>
                   <h2 className="text-3xl font-bold text-white m-0">The Annual Maintenance Service</h2>
                </div>
                <p>
                  Even with perfect washing, environmental fallout (iron particles and industrial fallout) can bond to the coating over time. This is called "clogging." 
                </p>
                <p>
                  At Carhub Detailing, we provide an **Annual Coating Refresh**. We perform a chemical decontamination to strip away these pollutants and apply a dedicated "topper" that bonds to the coating, revitalizing its hydrophobicity and gloss. This is essential for maintaining your coating's warranty.
                </p>
              </section>

              <section className="space-y-6">
                <h2 className="text-3xl font-bold text-white mt-12">Top Maintenance Tips</h2>
                <ul className="space-y-4">
                   <li className="flex items-center gap-3 text-sm">
                      <CheckCircle2 className="text-primary" size={18} />
                      Never wash in direct sunlight.
                   </li>
                   <li className="flex items-center gap-3 text-sm">
                      <CheckCircle2 className="text-primary" size={18} />
                      Use a dedicated microfibre drying towel or air blower.
                   </li>
                   <li className="flex items-center gap-3 text-sm">
                      <CheckCircle2 className="text-primary" size={18} />
                      Avoid "Touchless" washes with high-pH soaps.
                   </li>
                   <li className="flex items-center gap-3 text-sm">
                      <CheckCircle2 className="text-primary" size={18} />
                      Use a "Topper" spray every 3-4 months to boost protection.
                   </li>
                </ul>
              </section>

              <div className="mt-12 p-10 rounded-3xl bg-primary/10 border border-primary/20">
                 <h4 className="text-xl font-bold mb-4">Need the right products?</h4>
                 <p className="text-sm opacity-70 mb-6">We sell professional-grade maintenance kits at our Ballincollig studio, including the exact same shampoos and towels we use.</p>
                 <Link href="/contact" className="text-primary font-bold uppercase tracking-widest text-xs hover:underline underline-offset-4">Contact us to buy a kit</Link>
              </div>
            </div>
          </div>
        </div>
      </article>

      <Footer />
    </main>
  );
}
