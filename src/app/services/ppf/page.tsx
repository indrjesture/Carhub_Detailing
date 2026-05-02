"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ShieldCheck, Zap, Scissors, Droplets, ArrowRight } from "lucide-react";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function PPFPage() {
  const benefits = [
    {
      title: "Self-Healing Technology",
      desc: "Minor scratches and swirl marks disappear with the application of heat.",
      icon: <Zap className="text-primary" />,
    },
    {
      title: "Stain Resistance",
      desc: "Protection against bird droppings, tree sap, and harsh chemicals.",
      icon: <Droplets className="text-primary" />,
    },
    {
      title: "Extreme Durability",
      desc: "Impact protection from road debris, stone chips, and gravel.",
      icon: <ShieldCheck className="text-primary" />,
    },
    {
      title: "Precision Fitment",
      desc: "Custom-cut templates for every vehicle ensure seamless edge wrapping.",
      icon: <Scissors className="text-primary" />,
    },
  ];

  const packages = [
    {
      name: "Front End",
      price: "From €1,200",
      features: ["Bumper", "Full Hood", "Fenders", "Mirror Caps", "Headlights"],
    },
    {
      name: "Track Pack",
      price: "From €1,800",
      features: ["Front End", "A-Pillars", "Rockers", "Rear Impact Zone"],
      popular: true,
    },
    {
      name: "Full Body",
      price: "From €3,500",
      features: ["Every painted surface", "Maximum protection", "Gloss or Satin finish"],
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
                Ultimate Paint Protection
              </span>
              <h1 className="text-4xl md:text-6xl font-bold tracking-tighter mb-6 leading-tight">
                Invisible Shield. <br />
                <span className="text-primary">Unbeatable Defense.</span>
              </h1>
              <p className="text-lg text-white/60 mb-10 max-w-lg leading-relaxed">
                Paint Protection Film (PPF) is the absolute highest level of protection available for your vehicle's paint. Our self-healing films stop stone chips and scratches before they even happen.
              </p>
              <Link href="/contact" className={cn(buttonVariants({ size: "lg" }), "rounded-full px-8")}>
                Get a PPF Quote
              </Link>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative aspect-video rounded-2xl overflow-hidden border border-white/10 shadow-2xl"
            >
              <Image
                src="/service-ppf.png"
                alt="PPF Installation"
                fill
                className="object-cover"
              />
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
                className="p-6 rounded-xl bg-black border border-white/5"
              >
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-6">
                  {benefit.icon}
                </div>
                <h3 className="text-lg font-bold mb-3">{benefit.title}</h3>
                <p className="text-white/40 text-sm leading-relaxed">{benefit.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing/Packages */}
      <section className="py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">PPF Packages</h2>
            <p className="text-white/50">Choose the level of protection that fits your driving habits.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {packages.map((pkg) => (
              <div
                key={pkg.name}
                className={cn(
                  "p-8 rounded-2xl border transition-all duration-300 relative overflow-hidden",
                  pkg.popular ? "border-primary bg-primary/5 scale-105 z-10" : "border-white/10 bg-white/5"
                )}
              >
                {pkg.popular && (
                  <div className="absolute top-0 right-0 bg-primary text-black text-[10px] font-bold px-3 py-1 rounded-bl-lg uppercase tracking-widest">
                    Most Popular
                  </div>
                )}
                <h3 className="text-2xl font-bold mb-2">{pkg.name}</h3>
                <p className="text-primary font-bold text-xl mb-6">{pkg.price}</p>
                <ul className="space-y-4 mb-10">
                  {pkg.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3 text-sm text-white/70">
                      <ArrowRight size={14} className="text-primary" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link href="/contact" className={cn(buttonVariants({ variant: pkg.popular ? "default" : "outline" }), "w-full rounded-full")}>
                  Book This Package
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
