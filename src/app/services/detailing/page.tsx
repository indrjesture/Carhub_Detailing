"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Wind, Waves, ArrowRight, Shield, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function DetailingPage() {
  const categories = [
    {
      title: "Exterior Perfection",
      desc: "Beyond a wash. We decontaminate, polish, and protect every inch of your vehicle's exterior.",
      icon: <Waves className="text-primary" size={32} />,
      features: ["pH Neutral Snow Foam", "Iron Decontamination", "Clay Bar Treatment", "Wheel Barrel Deep Clean", "Trim Restoration"],
    },
    {
      title: "Interior Sanctuary",
      desc: "Deep cleaning and conditioning to restore that factory-fresh smell and feel.",
      icon: <Wind className="text-primary" size={32} />,
      features: ["Steam Cleaning", "Leather Conditioning", "Carpet Extraction", "Headliner Cleaning", "Odor Neutralization"],
    },
  ];

  const packages = [
    {
      name: "Maintenance Detail",
      price: "From €120",
      time: "3-4 Hours",
      features: ["Safe Wash & Dry", "Interior Vacuum", "Dashboard Wipe Down", "Tire Dressing", "Spray Sealant"],
    },
    {
      name: "Full Detailing",
      price: "From €180",
      time: "Full Day",
      features: ["Everything in Maintenance", "Full Interior Steam Clean", "Single Stage Polish", "Engine Bay Clean", "6-Month Protection"],
      popular: true,
    },
    {
      name: "Ultimate Restoration",
      price: "From €450",
      time: "1-2 Days",
      features: ["Multi-Stage Paint Correction", "Leather Deep Care", "Wheel-Off Detailing", "Chassis Clean", "Premium Carnauba Wax"],
    },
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
                Meticulous Care
              </motion.div>
              <h1 className="text-5xl md:text-8xl font-bold tracking-tighter mb-8 leading-[0.9]">
                Full <br />
                <span className="text-primary italic">Detailing.</span>
              </h1>
              <p className="text-xl text-white/50 leading-relaxed max-w-xl mb-10">
                The absolute standard in automotive rejuvenation. Our detailing services are designed to restore both the aesthetics and hygiene of your vehicle to an uncompromising level.
              </p>
              <div className="flex gap-4">
                <Link href="/contact" className={cn(buttonVariants({ size: "lg" }), "rounded-full px-10 bg-primary text-primary-foreground hover:bg-white hover:text-black transition-all")}>
                  Book a Detail
                </Link>
                <Link href="#packages" className={cn(buttonVariants({ variant: "outline", size: "lg" }), "rounded-full px-10 border-white/20 hover:bg-white/10")}>
                  View Pricing
                </Link>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative aspect-square rounded-3xl overflow-hidden border border-white/10 shadow-2xl"
            >
              <Image
                src="/service-interior.png"
                alt="Full Detailing Service"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="py-24 bg-white/5 border-y border-white/10">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-12">
            {categories.map((cat, i) => (
              <motion.div
                key={cat.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="p-10 rounded-[2.5rem] bg-black border border-white/5 hover:border-primary/30 transition-all group"
              >
                <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                  {cat.icon}
                </div>
                <h3 className="text-3xl font-bold mb-6 uppercase tracking-tight">{cat.title}</h3>
                <p className="text-white/60 mb-10 leading-relaxed text-lg">{cat.desc}</p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8">
                  {cat.features.map((f) => (
                    <li key={f} className="flex items-center gap-3 text-sm text-white/40 group-hover:text-white/70 transition-colors">
                      <CheckCircle2 size={16} className="text-primary/60" />
                      {f}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Packages Grid */}
      <section id="packages" className="py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-24">
            <h2 className="text-3xl md:text-6xl font-bold mb-6 tracking-tighter uppercase">Detailing <span className="text-primary italic">Packages</span></h2>
            <p className="text-white/50 text-lg">From regular maintenance to multi-day concourse restoration.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {packages.map((pkg, i) => (
              <motion.div
                key={pkg.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className={cn(
                  "p-10 rounded-[3rem] border flex flex-col transition-all duration-500 relative group",
                  pkg.popular ? "border-primary bg-primary/[0.03] scale-105 z-10 shadow-[0_30px_60px_rgba(0,163,255,0.1)]" : "border-white/10 bg-white/[0.02] hover:bg-white/[0.05]"
                )}
              >
                {pkg.popular && (
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-black text-[10px] font-black uppercase tracking-[0.2em] px-6 py-2 rounded-full">
                    Most Popular
                  </div>
                )}
                <div className="mb-8">
                   <h3 className="text-2xl font-bold mb-2 uppercase tracking-tight">{pkg.name}</h3>
                   <p className="text-white/30 text-[10px] font-bold uppercase tracking-[0.2em]">{pkg.time}</p>
                </div>
                <div className="mb-10">
                   <p className="text-4xl font-bold text-white tracking-tighter">{pkg.price}</p>
                </div>
                <ul className="space-y-5 mb-12 flex-grow">
                  {pkg.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-4 text-sm text-white/50 group-hover:text-white/80 transition-colors">
                      <ArrowRight size={16} className="text-primary shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link 
                  href="/contact" 
                  className={cn(
                    buttonVariants({ size: "lg", variant: pkg.popular ? "default" : "outline" }), 
                    "w-full rounded-2xl h-16 text-xs font-black uppercase tracking-[0.2em]",
                    pkg.popular ? "bg-primary text-black hover:bg-white" : "border-white/10 hover:bg-white/10"
                  )}
                >
                  Book Now
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
