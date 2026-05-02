"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Zap, Shield, Flame, Droplets, ArrowRight } from "lucide-react";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function GrapheneCoatingPage() {
  const benefits = [
    {
      title: "Reduced Water Spotting",
      desc: "Graphene's unique molecular structure reduces surface heat, significantly lowering the risk of water spots.",
      icon: <Droplets className="text-primary" />,
    },
    {
      title: "Enhanced Hardness",
      desc: "Superior scratch resistance compared to traditional ceramic coatings.",
      icon: <Shield className="text-primary" />,
    },
    {
      title: "Antistatic Properties",
      desc: "Repels dust and micro-particles, keeping your car cleaner for much longer intervals.",
      icon: <Zap className="text-primary" />,
    },
    {
      title: "Heat Resistance",
      desc: "Incredible thermal stability ensures the coating remains intact even in extreme conditions.",
      icon: <Flame className="text-primary" />,
    },
  ];

  return (
    <main className="min-h-screen bg-black text-white">
      <Navbar />

      {/* Hero */}
      <section className="relative pt-32 pb-24 overflow-hidden">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-widest mb-6">
                The Future of Protection
              </span>
              <h1 className="text-4xl md:text-6xl font-bold tracking-tighter mb-6 leading-tight">
                Graphene <span className="text-primary">Evolution.</span>
              </h1>
              <p className="text-lg text-white/60 mb-10 max-w-lg leading-relaxed">
                Step beyond ceramic. Graphene coatings represent the latest evolution in automotive paint protection, offering higher durability, better heat dissipation, and a deeper gloss than ever before.
              </p>
              <Link href="/contact" className={cn(buttonVariants({ size: "lg" }), "rounded-full px-8")}>
                Book Graphene Coating
              </Link>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="relative aspect-[4/5] rounded-3xl overflow-hidden border border-white/10 shadow-2xl"
            >
              <Image
                src="/service-graphene.png"
                alt="Graphene Coating Gloss"
                fill
                className="object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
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
                className="p-8 rounded-2xl bg-black border border-white/5"
              >
                <div className="mb-6">{benefit.icon}</div>
                <h3 className="text-lg font-bold mb-3">{benefit.title}</h3>
                <p className="text-white/40 text-sm leading-relaxed">{benefit.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison */}
      <section className="py-24">
        <div className="container mx-auto px-4 md:px-6">
           <div className="max-w-4xl mx-auto p-12 rounded-3xl bg-gradient-to-br from-primary/10 to-transparent border border-primary/20">
              <h2 className="text-3xl font-bold mb-8 text-center">Why Graphene?</h2>
              <div className="grid md:grid-cols-2 gap-12">
                 <div className="space-y-4">
                    <h3 className="text-xl font-bold text-primary">Superior Slickness</h3>
                    <p className="text-white/60 text-sm">Graphene is the slickest material known to man. Dust and dirt find it nearly impossible to bond to the surface.</p>
                 </div>
                 <div className="space-y-4">
                    <h3 className="text-xl font-bold text-primary">Harder Bond</h3>
                    <p className="text-white/60 text-sm">The molecular bond formed by graphene is significantly stronger and more resistant to micro-marring than standard coatings.</p>
                 </div>
              </div>
           </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
