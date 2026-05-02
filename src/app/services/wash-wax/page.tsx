"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CheckCircle2, Zap, Droplets, Sparkles } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import Link from "next/link";

export default function WashWaxPage() {
  const benefits = [
    { title: "Safe Hand Wash", desc: "Two-bucket method to prevent swirl marks and scratches." },
    { title: "High-Grade Wax", desc: "Provides a deep, wet-look shine and hydrophobic protection." },
    { title: "Wheel Detailing", desc: "Thorough cleaning and dressing for tires and rims." },
    { title: "Quick Turnaround", desc: "Professional results in a fraction of the time of a full detail." },
  ];

  const process = [
    { name: "Snow Foam Pre-Wash", desc: "Breaking down surface dirt before physical contact." },
    { name: "Hand Wash & Dry", desc: "Using premium microfiber mitts and drying towels." },
    { name: "Decontamination", desc: "Removing light surface iron and tar deposits." },
    { name: "Carnauba Wax", desc: "Hand-applied wax for maximum depth and protection." },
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
                Maintenance Care
              </motion.div>
              <h1 className="text-5xl md:text-8xl font-bold tracking-tighter mb-8 leading-[0.9]">
                Car Wash <br />
                <span className="text-primary italic">& Waxing.</span>
              </h1>
              <p className="text-xl text-white/50 leading-relaxed max-w-xl mb-10">
                The ultimate maintenance service. A thorough, safe hand wash followed by high-grade carnauba waxing for a stunning showroom shine.
              </p>
              <Link href="/contact" className={cn(buttonVariants({ size: "lg" }), "rounded-full px-10 bg-primary text-primary-foreground hover:bg-white hover:text-black transition-all")}>
                Book a Wash
              </Link>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative aspect-square rounded-3xl overflow-hidden border border-white/10 shadow-2xl"
            >
              <Image
                src="/hero-bg.png"
                alt="Car Wash and Wax Service"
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
                  <Sparkles className="text-primary" size={24} />
                </div>
                <h3 className="text-xl font-bold mb-3">{benefit.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{benefit.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold uppercase tracking-tight">Our <span className="text-primary italic">Process</span></h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {process.map((step, i) => (
              <motion.div
                key={step.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="p-8 rounded-3xl bg-white/[0.03] border border-white/10"
              >
                <h3 className="text-lg font-bold text-primary mb-4 flex items-center gap-3">
                   <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center text-[10px] text-primary">0{i + 1}</div>
                   {step.name}
                </h3>
                <p className="text-white/60 text-sm leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
