"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Calendar, User, ArrowLeft, TrendingUp, DollarSign, Camera, CheckCircle2, Star } from "lucide-react";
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
                <span className="px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary">ROI</span>
                <span className="flex items-center gap-1.5"><Calendar size={12} /> April 2, 2024</span>
                <span className="flex items-center gap-1.5"><User size={12} /> Carhub Detailing Team</span>
              </div>
              <h1 className="text-4xl md:text-6xl font-bold tracking-tighter mb-8 leading-tight">
                Selling Your Car? <span className="text-primary">Maximizing ROI Through Detailing</span>
              </h1>
              <div className="relative aspect-[21/9] rounded-3xl overflow-hidden border border-white/10 mb-12">
                <Image
                  src="/blog-resale.png"
                  alt="Impeccably Detailed Luxury Car for Resale"
                  fill
                  className="object-cover"
                />
              </div>
            </motion.div>

            <div className="prose prose-invert prose-lg max-w-none space-y-12 text-white/70 leading-relaxed">
              <section className="space-y-6">
                <p className="text-xl text-white font-light italic border-l-4 border-primary pl-6">
                  In the used car market, "first impressions" aren't just important—they are worth thousands of Euros. 
                </p>
                <p>
                  When a buyer views a car, they are looking for reasons to negotiate the price down. Scratches, dull paint, and a dusty interior are the most common ammunition they use. At Carhub Detailing, our Pre-Sale Prep detailing is designed to remove that leverage and help you achieve the absolute maximum market value for your vehicle.
                </p>
              </section>

              <section className="space-y-8">
                <div className="flex items-center gap-4 mb-4">
                   <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0">
                      <TrendingUp className="text-primary" size={24} />
                   </div>
                   <h2 className="text-3xl font-bold text-white m-0">The Psychology of "Pristine"</h2>
                </div>
                <p>
                  Buyers associate a pristine exterior with a well-maintained engine. If a car is impeccably clean, the buyer assumes that the mechanical maintenance has been handled with the same level of care. 
                </p>
                <p>
                  Conversely, a dirty car—even one with a full service history—suggests neglect. By investing in a professional detail before listing your car, you are communicating "pride of ownership," which allows you to list your car at the top end of its valuation.
                </p>
              </section>

              <section className="space-y-8">
                <div className="flex items-center gap-4 mb-4">
                   <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0">
                      <DollarSign className="text-primary" size={24} />
                   </div>
                   <h2 className="text-3xl font-bold text-white m-0">High-Impact Areas for Sellers</h2>
                </div>
                <p>
                  Not every part of a car needs a 3-stage correction when you're selling. We focus on the "Decision Maker" areas:
                </p>
                <div className="grid md:grid-cols-2 gap-8 my-8">
                   <div className="p-8 rounded-3xl bg-white/5 border border-white/10 space-y-4">
                      <Star className="text-primary" size={28} />
                      <h4 className="text-xl font-bold">Paint Enhancement</h4>
                      <p className="text-sm">A single-stage machine polish removes "haze" and restores the color's depth. It makes the car look "newer" than the year on its plate.</p>
                   </div>
                   <div className="p-8 rounded-3xl bg-white/5 border border-white/10 space-y-4">
                      <Camera className="text-primary" size={28} />
                      <h4 className="text-xl font-bold">Engine Bay Detailing</h4>
                      <p className="text-sm">A clean engine bay is the ultimate sign of a cared-for car. We safely steam-clean and dress the plastics to make the engine look factory-fresh.</p>
                   </div>
                </div>
              </section>

              <section className="space-y-6">
                <h2 className="text-3xl font-bold text-white mt-12">The ROI Breakdown</h2>
                <p>
                  On average, our clients spend between €250 and €600 on a Pre-Sale Prep package. The resulting increase in sale price typically ranges from **€1,500 to €3,000** for mid-to-high-end vehicles. That is a 3x to 5x return on your investment.
                </p>
              </section>

              <section className="space-y-6">
                <h2 className="text-3xl font-bold text-white mt-12">Carhub Detailing Seller Tips</h2>
                <ul className="space-y-4">
                   <li className="flex items-center gap-3 text-sm">
                      <CheckCircle2 className="text-primary" size={18} />
                      <strong>Headlight Restoration:</strong> Foggy headlights age a car by 10 years. We restore them to crystal clarity.
                   </li>
                   <li className="flex items-center gap-3 text-sm">
                      <CheckCircle2 className="text-primary" size={18} />
                      <strong>Wheel Repair:</strong> We can touch up light kerb rash to make your alloys look mint.
                   </li>
                   <li className="flex items-center gap-3 text-sm">
                      <CheckCircle2 className="text-primary" size={18} />
                      <strong>Odour Removal:</strong> A "new car smell" sells. We use ozone treatments to remove any traces of pets or smoke.
                   </li>
                   <li className="flex items-center gap-3 text-sm">
                      <CheckCircle2 className="text-primary" size={18} />
                      <strong>Door Shut Detailing:</strong> Buyers check these. Clean door shuts show attention to detail.
                   </li>
                </ul>
              </section>

              <section className="space-y-6">
                <div className="p-10 rounded-3xl bg-primary/10 border border-primary/20 text-center">
                   <h3 className="text-2xl font-bold mb-4">Sell for More. Sell Faster.</h3>
                   <p className="text-sm mb-8 opacity-70">Contact Carhub Detailing to discuss our Pre-Sale Prep packages and get your car ready for the market.</p>
                   <Link href="/contact" className="px-8 py-4 bg-primary text-black font-bold rounded-full hover:bg-white transition-all">Get a Pre-Sale Quote</Link>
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
