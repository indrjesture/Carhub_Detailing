"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Calendar, User, ArrowLeft, AlertTriangle, Droplets, Trash2, ShieldX, Info } from "lucide-react";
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
                <span className="px-3 py-1 rounded-full bg-red-500/10 border border-red-500/20 text-red-500">Maintenance</span>
                <span className="flex items-center gap-1.5"><Calendar size={12} /> April 25, 2024</span>
                <span className="flex items-center gap-1.5"><User size={12} /> Carhub Detailing Team</span>
              </div>
              <h1 className="text-4xl md:text-6xl font-bold tracking-tighter mb-8 leading-tight">
                The Hidden Cost of <span className="text-red-500">Automatic Brush Car Washes</span>
              </h1>
              <div className="relative aspect-[21/9] rounded-3xl overflow-hidden border border-white/10 mb-12">
                <Image
                  src="/hero-bg.png"
                  alt="Damaged Car Paint from Brush Wash"
                  fill
                  className="object-cover"
                />
              </div>
            </motion.div>

            <div className="prose prose-invert prose-lg max-w-none space-y-12 text-white/70 leading-relaxed">
              <section className="space-y-6">
                <p className="text-xl text-white font-light italic border-l-4 border-red-500 pl-6">
                  It takes 10 minutes to wash your car in an automatic brush wash, but it takes 10 hours for us to fix the damage it causes. 
                </p>
                <p>
                  At Carhub Detailing, we see the results of "cheap" washes every single day. While petrol station brush washes are convenient, they are the number one cause of paint degradation and resale value loss. In this article, we'll explain the physical and chemical damage these systems cause.
                </p>
              </section>

              <section className="space-y-8">
                <div className="flex items-center gap-4 mb-4">
                   <div className="w-12 h-12 rounded-2xl bg-red-500/10 flex items-center justify-center shrink-0">
                      <Trash2 className="text-red-500" size={24} />
                   </div>
                   <h2 className="text-3xl font-bold text-white m-0">The "Sandpaper" Effect</h2>
                </div>
                <p>
                  The large spinning brushes in an automatic wash are rarely, if ever, cleaned. When the car ahead of you—perhaps a mud-caked 4x4—goes through the wash, the brushes trap all that sand, grit, and road salt. 
                </p>
                <p>
                  As those brushes spin at high RPM and slap against your vehicle, they are essentially dragging that abrasive grit across your paint. This creates deep "swirl marks" and "linear scratches" that scatter light and make your car's finish look dull, grey, and hazy.
                </p>
              </section>

              <section className="space-y-8">
                <div className="flex items-center gap-4 mb-4">
                   <div className="w-12 h-12 rounded-2xl bg-red-500/10 flex items-center justify-center shrink-0">
                      <ShieldX className="text-red-500" size={24} />
                   </div>
                   <h2 className="text-3xl font-bold text-white m-0">Aggressive Chemistry</h2>
                </div>
                <p>
                  To clean a car quickly without manual agitation, these washes use **extremely high-pH chemicals**. These "heavy-duty" soaps are designed to strip away everything. While they remove dirt, they also:
                </p>
                <ul className="list-disc list-inside space-y-2">
                  <li>Strip away any existing wax or sealant protection</li>
                  <li>Dry out rubber window seals and plastic trim, causing them to fade to grey</li>
                  <li>Etch into delicate chrome and aluminium trim, leaving permanent stains</li>
                  <li>Prematurely age your clear coat through chemical oxidation</li>
                </ul>
              </section>

              <section className="space-y-6">
                <h2 className="text-3xl font-bold text-white mt-12">The "Touchless" Myth</h2>
                <p>
                  Many owners think "Touchless" washes are the safe alternative. While they won't scratch your paint with brushes, they rely on **even stronger chemicals** to compensate for the lack of contact. These chemicals are often so acidic or alkaline that they can damage your clear coat over time and "clog" ceramic coatings, killing their water-beading properties.
                </p>
              </section>

              <section className="space-y-8">
                <h2 className="text-3xl font-bold text-white mt-12">The Professional Solution: The Safe Wash</h2>
                <p>
                  At Carhub Detailing, we use a 12-step safe wash process that prioritizes paint health over speed.
                </p>
                <div className="grid md:grid-cols-2 gap-8 my-8">
                   <div className="p-8 rounded-3xl bg-white/5 border border-white/10 space-y-4">
                      <Droplets className="text-primary" size={28} />
                      <h4 className="text-xl font-bold">Snow Foam Pre-Wash</h4>
                      <p className="text-sm">We blanket the car in thick foam to encapsulate and lift dirt away from the surface before we ever touch it with a mitt.</p>
                   </div>
                   <div className="p-8 rounded-3xl bg-white/5 border border-white/10 space-y-4">
                      <Info className="text-primary" size={28} />
                      <h4 className="text-xl font-bold">Two-Bucket Method</h4>
                      <p className="text-sm">One bucket for soap, one for rinsing. This ensures the dirt we take off the car never goes back onto it.</p>
                   </div>
                </div>
              </section>

              <section className="space-y-6">
                <div className="flex items-center gap-4 p-8 rounded-3xl bg-red-500/5 border border-red-500/20">
                   <AlertTriangle className="text-red-500 shrink-0" size={32} />
                   <div>
                      <h4 className="text-xl font-bold">Is your paint already damaged?</h4>
                      <p className="text-sm text-white/60">If you've been using automatic washes, your paint likely has swirl marks. Our Paint Correction services can restore that factory finish. Contact Carhub Detailing for a free paint inspection.</p>
                      <Link href="/services/detailing" className="inline-block mt-4 text-red-500 font-bold uppercase tracking-widest text-xs hover:underline underline-offset-4">View Detailing Packages</Link>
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
