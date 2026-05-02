"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Calendar, User, ArrowLeft, Sparkles, Sun, Ruler, AlertTriangle, CheckCircle2 } from "lucide-react";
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
                <span className="px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary">Correction</span>
                <span className="flex items-center gap-1.5"><Calendar size={12} /> May 10, 2024</span>
                <span className="flex items-center gap-1.5"><User size={12} /> Carhub Detailing Team</span>
              </div>
              <h1 className="text-4xl md:text-6xl font-bold tracking-tighter mb-8 leading-tight">
                Paint Correction: <span className="text-primary">The Science of a Mirror Finish</span>
              </h1>
              <div className="relative aspect-[21/9] rounded-3xl overflow-hidden border border-white/10 mb-12">
                <Image
                  src="/blog-polishing.png"
                  alt="Paint Correction Close-up Polishing"
                  fill
                  className="object-cover"
                />
              </div>
            </motion.div>

            <div className="prose prose-invert prose-lg max-w-none space-y-12 text-white/70 leading-relaxed">
              <section className="space-y-6">
                <p className="text-xl text-white font-light italic border-l-4 border-primary pl-6">
                  Paint correction is the heart of professional detailing. It is the difference between a car that is "clean" and a car that is "spectacular." 
                </p>
                <p>
                  At Carhub Detailing, we don't just "polish" cars; we restore them. In this deep dive, we'll explain the difference between valeting and correction, the stages involved, and why a perfectly leveled clear coat is the only way to achieve true depth and clarity.
                </p>
              </section>

              <section className="space-y-8">
                <div className="flex items-center gap-4 mb-4">
                   <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0">
                      <AlertTriangle className="text-primary" size={24} />
                   </div>
                   <h2 className="text-3xl font-bold text-white m-0">The Problem: Swirls & Defects</h2>
                </div>
                <p>
                  Have you ever looked at your car under a petrol station light and seen a "spider web" of tiny scratches? Those are swirl marks. They are caused by improper washing, abrasive sponges, and automatic car washes. These microscopic valleys in your paint catch the light, scattering it and making the paint look dull and hazy.
                </p>
              </section>

              <section className="space-y-8">
                <div className="flex items-center gap-4 mb-4">
                   <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0">
                      <Ruler className="text-primary" size={24} />
                   </div>
                   <h2 className="text-3xl font-bold text-white m-0">The Solution: Leveling the Clear Coat</h2>
                </div>
                <p>
                  Paint correction is the surgical removal of a microscopic layer of clear coat. By using various combinations of machine polishers, pads, and abrasive liquids, we "level" the surface until the scratches are gone. Once the surface is perfectly flat, light reflects off it uniformly, creating that famous mirror-like reflection.
                </p>
                <div className="bg-white/5 p-8 rounded-3xl border border-white/10 my-8">
                  <h4 className="text-primary font-bold mb-6 uppercase tracking-widest text-xs">Our Correction Protocol</h4>
                  <div className="grid md:grid-cols-2 gap-8">
                     <div className="space-y-3">
                        <span className="text-primary font-bold">1. Inspection & Measurement</span>
                        <p className="text-sm opacity-70">We use ultrasonic depth gauges to measure how much clear coat is available. This ensures we never take too much paint off and preserve the long-term integrity of your car.</p>
                     </div>
                     <div className="space-y-3">
                        <span className="text-primary font-bold">2. Decontamination</span>
                        <p className="text-sm opacity-70">Before a polisher touches the car, we must remove all iron deposits and tar using chemical cleaners and a clay bar. Polishing a dirty car just causes more damage.</p>
                     </div>
                  </div>
                </div>
              </section>

              <section className="space-y-8">
                <h2 className="text-3xl font-bold text-white mt-12">Understanding the Stages</h2>
                <div className="space-y-6">
                   <div className="flex gap-6 p-8 rounded-3xl bg-white/5 border border-white/10 group hover:border-primary/50 transition-colors">
                      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center font-bold text-primary shrink-0">1</div>
                      <div>
                         <h4 className="text-xl font-bold mb-2">Single-Stage Correction</h4>
                         <p className="text-sm opacity-70">Also known as an "Enhancement Detail." This uses a one-step polish to remove light swirls and restore gloss. Typically removes 50-70% of defects.</p>
                      </div>
                   </div>
                   <div className="flex gap-6 p-8 rounded-3xl bg-white/5 border border-white/10 group hover:border-primary/50 transition-colors">
                      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center font-bold text-primary shrink-0">2</div>
                      <div>
                         <h4 className="text-xl font-bold mb-2">Multi-Stage Correction</h4>
                         <p className="text-sm opacity-70">A heavy-duty "cutting" stage to remove deeper scratches, followed by a "refining" stage to restore maximum clarity. Typically removes 90-95% of defects.</p>
                      </div>
                   </div>
                </div>
              </section>

              <section className="space-y-6">
                <h2 className="text-3xl font-bold text-white mt-12">Why Correction Before Protection?</h2>
                <p>
                  Applying a Ceramic or Graphene coating over swirled paint is like putting a high-end glass case over a dirty diamond. The coating will actually **magnify** the defects. This is why we insist on at least a light correction before any semi-permanent protection is applied.
                </p>
                <div className="flex items-center gap-4 p-8 rounded-3xl bg-primary/5 border border-primary/20">
                   <Sparkles className="text-primary shrink-0" size={32} />
                   <div>
                      <h4 className="text-xl font-bold">The Carhub Detailing Standard</h4>
                      <p className="text-sm text-white/60">We use Scangrip LED lights to inspect our work. If it's not perfect under a 2000-lumen inspection light, it's not finished.</p>
                   </div>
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
