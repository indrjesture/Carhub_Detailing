"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CheckCircle2, Zap, Eye, ShieldAlert } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import Link from "next/link";

export default function HeadlightRestorationPage() {
  const benefits = [
    { title: "Safety First", desc: "Improved night vision and visibility for safer driving." },
    { title: "NCT Ready", desc: "Don't fail your NCT due to foggy or oxidized headlights." },
    { title: "Aesthetic Upgrade", desc: "Restore the 'new car' look to your vehicle's face." },
    { title: "UV Protection", desc: "Long-lasting sealant to prevent future yellowing." },
  ];

  const steps = [
    { name: "Sanding", desc: "Removing the oxidized layer using wet-sanding techniques." },
    { name: "Refining", desc: "Progressing through finer grits to smooth the surface." },
    { name: "Polishing", desc: "Machine polishing to achieve crystal clear transparency." },
    { name: "UV Coating", desc: "Applying a ceramic-infused sealant to lock in the clarity." },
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
                Clarity Restoration
              </motion.div>
              <h1 className="text-5xl md:text-8xl font-bold tracking-tighter mb-8 leading-[0.9]">
                Headlight <br />
                <span className="text-primary italic">Restoration.</span>
              </h1>
              <p className="text-xl text-white/50 leading-relaxed max-w-xl mb-10">
                Don't replace your expensive headlights. Our professional restoration process removes oxidation and restores clarity, saving you hundreds while improving safety.
              </p>
              <Link href="/contact" className={cn(buttonVariants({ size: "lg" }), "rounded-full px-10 bg-primary text-primary-foreground hover:bg-white hover:text-black transition-all")}>
                Restore Clarity
              </Link>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative aspect-square rounded-3xl overflow-hidden border border-white/10 shadow-2xl"
            >
              <Image
                src="/blog-header.png"
                alt="Headlight Restoration Results"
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
                  <Eye className="text-primary" size={24} />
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
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-bold text-center mb-16 uppercase tracking-tight">
              The <span className="text-primary italic">Restoration</span> Process
            </h2>
            <div className="space-y-12">
              {steps.map((step, i) => (
                <motion.div
                  key={step.name}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className="flex gap-8 group"
                >
                  <div className="text-4xl font-black text-white/10 group-hover:text-primary transition-colors duration-500">
                    0{i + 1}
                  </div>
                  <div className="pt-2">
                    <h3 className="text-xl font-bold mb-2 uppercase tracking-wide">{step.name}</h3>
                    <p className="text-white/60 leading-relaxed">{step.desc}</p>
                  </div>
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
