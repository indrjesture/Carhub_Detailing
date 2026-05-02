"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Calendar, User, ArrowLeft, Snowflake, ShieldAlert, Waves, ThermometerSnowflake, CheckCircle2 } from "lucide-react";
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
                <span className="px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary">Weather</span>
                <span className="flex items-center gap-1.5"><Calendar size={12} /> April 10, 2024</span>
                <span className="flex items-center gap-1.5"><User size={12} /> Carhub Detailing Team</span>
              </div>
              <h1 className="text-4xl md:text-6xl font-bold tracking-tighter mb-8 leading-tight">
                Winter Survival Guide: <span className="text-primary">Protecting Your Car from Road Salt</span>
              </h1>
              <div className="relative aspect-[21/9] rounded-3xl overflow-hidden border border-white/10 mb-12">
                <Image
                  src="/blog-winter.png"
                  alt="Car Covered in Winter Salt and Grime"
                  fill
                  className="object-cover"
                />
              </div>
            </motion.div>

            <div className="prose prose-invert prose-lg max-w-none space-y-12 text-white/70 leading-relaxed">
              <section className="space-y-6">
                <p className="text-xl text-white font-light italic border-l-4 border-primary pl-6">
                  In Ireland, winter isn't just a season—it's a chemical assault on your car's exterior. 
                </p>
                <p>
                  As soon as the temperature drops, the salt gritters hit the roads. While essential for safety, road salt (sodium chloride) is a highly corrosive substance that accelerates rust and destroys paint clarity. At Carhub Detailing, we specialize in "Winter Prep" details that create an impenetrable barrier between your car and the harsh elements.
                </p>
              </section>

              <section className="space-y-8">
                <div className="flex items-center gap-4 mb-4">
                   <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0">
                      <ShieldAlert className="text-primary" size={24} />
                   </div>
                   <h2 className="text-3xl font-bold text-white m-0">The Science of Salt Corrosion</h2>
                </div>
                <p>
                  Salt is a catalyst for oxidation. When salt is mixed with water (slush), it creates an electrolyte solution that speeds up the rusting process of any exposed metal. It doesn't just affect the paint; it attacks your brake lines, suspension components, and chassis bolts.
                </p>
                <p>
                  Worse yet, the grit spread on roads contains small stones that act like mini-projectiles, causing "micro-chips" in your clear coat which then allow salt to get *under* the paint, leading to bubbling and peeling.
                </p>
              </section>

              <section className="space-y-8">
                <div className="flex items-center gap-4 mb-4">
                   <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0">
                      <Waves className="text-primary" size={24} />
                   </div>
                   <h2 className="text-3xl font-bold text-white m-0">Protection Strategy #1: The Barrier</h2>
                </div>
                <p>
                  The most effective way to survive a Cork winter is to ensure the salt never actually touches your paint. 
                </p>
                <div className="grid md:grid-cols-2 gap-8 my-8">
                   <div className="p-8 rounded-3xl bg-white/5 border border-white/10 space-y-4">
                      <Snowflake className="text-primary" size={28} />
                      <h4 className="text-xl font-bold">Ceramic Shield</h4>
                      <p className="text-sm">A Ceramic or Graphene coating is nearly immune to salt corrosion. It prevents the salt from bonding to the surface, making it slide off during a simple rinse.</p>
                   </div>
                   <div className="p-8 rounded-3xl bg-white/5 border border-white/10 space-y-4">
                      <ThermometerSnowflake className="text-primary" size={28} />
                      <h4 className="text-xl font-bold">Wheel-Off Protection</h4>
                      <p className="text-sm">We remove your wheels to deep-clean and coat the inner barrels and brake calipers—the areas most vulnerable to winter grime and salt buildup.</p>
                   </div>
                </div>
              </section>

              <section className="space-y-6">
                <h2 className="text-3xl font-bold text-white mt-12">The Carhub Detailing Winter Prep Checklist</h2>
                <ul className="space-y-4">
                   <li className="flex items-center gap-3 text-sm">
                      <CheckCircle2 className="text-primary" size={18} />
                      <strong>Chemical Decontamination:</strong> Removal of all iron and tar buildup before protection.
                   </li>
                   <li className="flex items-center gap-3 text-sm">
                      <CheckCircle2 className="text-primary" size={18} />
                      <strong>Paint Sealant/Coating:</strong> Application of a high-durability winter sealant.
                   </li>
                   <li className="flex items-center gap-3 text-sm">
                      <CheckCircle2 className="text-primary" size={18} />
                      <strong>Glass Sealant:</strong> Improves visibility during heavy rain and prevents ice from bonding.
                   </li>
                   <li className="flex items-center gap-3 text-sm">
                      <CheckCircle2 className="text-primary" size={18} />
                      <strong>Door Seal Lubrication:</strong> Prevents rubber seals from freezing shut and tearing.
                   </li>
                   <li className="flex items-center gap-3 text-sm">
                      <CheckCircle2 className="text-primary" size={18} />
                      <strong>Chassis Rinse:</strong> High-pressure underbody flush to remove trapped salt.
                   </li>
                </ul>
              </section>

              <section className="space-y-6">
                <h2 className="text-3xl font-bold text-white mt-12">Winter Maintenance Tip</h2>
                <p>
                  During the winter, try to rinse your car at least once a week—even if you don't do a full wash. Simply pressure-washing the wheel arches and underbody will significantly reduce the amount of time salt has to sit on the metal.
                </p>
                <div className="mt-12 p-10 rounded-3xl bg-primary/10 border border-primary/20 flex flex-col items-center text-center">
                   <h3 className="text-2xl font-bold mb-4">Don't let the salt win.</h3>
                   <p className="text-sm mb-8 opacity-70">Book your Carhub Detailing Winter Protection package before the first frost.</p>
                   <Link href="/contact" className="px-8 py-4 bg-primary text-black font-bold rounded-full hover:bg-white transition-colors">Protect My Car</Link>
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
