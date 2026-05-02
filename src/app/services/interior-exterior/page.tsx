"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CheckCircle2, Wind, Droplets, Sun } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import Link from "next/link";

export default function InteriorExteriorPage() {
  const benefits = [
    { title: "Hygienic Interior", desc: "Steam sanitization removes 99% of bacteria and allergens." },
    { title: "Exterior Shield", desc: "Safe wash and high-grade sealants protect your paint." },
    { title: "Odor Removal", desc: "Deep extraction and ozone treatment for a fresh cabin." },
    { title: "Trim Restoration", desc: "Bringing back the factory finish to faded plastics." },
  ];

  const highlights = [
    { name: "Interior Deep Clean", desc: "Every crevice, vent, and surface is meticulously cleaned and conditioned." },
    { name: "Paint Protection", desc: "Hand-applied wax or sealant for a high-gloss, hydrophobic finish." },
    { name: "Fabric Protection", desc: "Stain-resistant coatings for seats and carpets." },
    { name: "Wheel Arch Cleaning", desc: "Removing hidden road grime and salt from under the vehicle." },
  ];

  return (
    <main className="min-h-screen bg-black text-white selection:bg-primary selection:text-black">
      <Navbar />

      {/* Hero */}
      <section className="relative pt-48 pb-24 overflow-hidden">
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="inline-block px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-bold uppercase tracking-[0.3em] mb-6"
              >
                Complete Care
              </motion.div>
              <h1 className="text-5xl md:text-8xl font-bold tracking-tighter mb-8 leading-[0.9]">
                Interior & <br />
                <span className="text-primary italic">Exterior.</span>
              </h1>
              <p className="text-xl text-white/50 leading-relaxed max-w-xl mb-10">
                The perfect balance of protection and hygiene. Our Interior & Exterior package provides a comprehensive reset for your vehicle, inside and out.
              </p>
              <Link href="/contact" className={cn(buttonVariants({ size: "lg" }), "rounded-full px-10 bg-primary text-primary-foreground hover:bg-white hover:text-black transition-all")}>
                Book Full Care
              </Link>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative aspect-square rounded-3xl overflow-hidden border border-white/10 shadow-2xl"
            >
              <Image
                src="/service-interior.png"
                alt="Interior and Exterior Detailing"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Benefits Grid */}
      <section className="py-24 bg-white/5 border-y border-white/10">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, i) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="p-8 rounded-2xl bg-black border border-white/5 hover:border-primary/30 transition-all group"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Droplets className="text-primary" size={24} />
                </div>
                <h3 className="text-xl font-bold mb-3">{benefit.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{benefit.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Highlights Section */}
      <section className="py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-bold text-center mb-16 uppercase tracking-tight">
              Service <span className="text-primary italic">Highlights</span>
            </h2>
            <div className="grid sm:grid-cols-2 gap-12">
              {highlights.map((item, i) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className="space-y-4"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-2 h-2 rounded-full bg-primary" />
                    <h3 className="text-xl font-bold uppercase tracking-wide">{item.name}</h3>
                  </div>
                  <p className="text-white/60 leading-relaxed pl-6 border-l border-white/10">
                    {item.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
