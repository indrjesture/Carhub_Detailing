"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CheckCircle2, Shield, Star, Award } from "lucide-react";

export default function AboutPage() {
  const stats = [
    { label: "Cars Perfected", value: "1,200+" },
    { label: "Ceramic Coatings", value: "450+" },
    { label: "5-Star Rated", value: "100%" },
    { label: "Years Experience", value: "8+" },
  ];

  return (
    <main className="min-h-screen bg-black text-white selection:bg-primary selection:text-black">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-48 pb-20 overflow-hidden">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6">
                Passion for <span className="text-primary">Perfection.</span>
              </h1>
              <p className="text-lg md:text-xl text-white/70 mb-8 leading-relaxed max-w-xl">
                Carhub Detailing was born from a simple obsession: treating every car as if it were a masterpiece. Based in Ballincollig, we have grown into the region's premier studio for high-end paint protection and restoration.
              </p>
              <div className="grid grid-cols-2 gap-6">
                {stats.map((stat) => (
                  <div key={stat.label} className="border-l-2 border-primary/30 pl-4 py-2">
                    <p className="text-3xl font-bold text-primary">{stat.value}</p>
                    <p className="text-xs uppercase tracking-widest text-white/50 font-bold">{stat.label}</p>
                  </div>
                ))}
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative aspect-square rounded-2xl overflow-hidden border border-white/10"
            >
              <Image
                src="/about-team.png"
                alt="Professional Detailing Team"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-24 bg-white/5 border-y border-white/10">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Our Philosophy</h2>
            <p className="text-white/60 text-lg">
              We don't just wash cars. We perform surgical-level precision detailing. Our mission is to preserve the soul of your vehicle through advanced chemistry and meticulous craftsmanship.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Absolute Integrity",
                desc: "We are honest about what your paint needs. No upselling, just results.",
                icon: <Shield className="text-primary" size={32} />,
              },
              {
                title: "Advanced Technology",
                desc: "Using the world's best PPF and Ceramic technologies from brands like Gtechniq.",
                icon: <Award className="text-primary" size={32} />,
              },
              {
                title: "Customer Obsession",
                desc: "Your satisfaction is the only metric that matters to our studio.",
                icon: <Star className="text-primary" size={32} />,
              },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="p-8 rounded-2xl bg-black border border-white/5 hover:border-primary/30 transition-colors group"
              >
                <div className="mb-6 group-hover:scale-110 transition-transform">{item.icon}</div>
                <h3 className="text-xl font-bold mb-4">{item.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Expertise Section */}
      <section className="py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
             <div className="order-2 lg:order-1 relative aspect-video rounded-2xl overflow-hidden border border-white/10">
                {/* Use an existing image or generate another one */}
                <Image
                  src="/hero-bg.png"
                  alt="Detailing Expertise"
                  fill
                  className="object-cover"
                />
             </div>
             <div className="order-1 lg:order-2">
                <h2 className="text-3xl md:text-5xl font-bold mb-8">Unmatched Expertise</h2>
                <div className="space-y-6">
                  {[
                    "IDA Certified Detailers",
                    "Certified Gtechniq Accredited Installer",
                    "Advanced Paint Correction Specialist",
                    "Climate Controlled Precision Studio",
                  ].map((skill) => (
                    <div key={skill} className="flex items-center gap-4">
                      <CheckCircle2 className="text-primary" size={24} />
                      <span className="text-lg text-white/80">{skill}</span>
                    </div>
                  ))}
                </div>
                <p className="mt-10 text-white/60 leading-relaxed">
                  Every vehicle that enters our studio undergoes a rigorous 21-point inspection before a single tool is touched. This level of planning ensures that we achieve the absolute best finish possible for your specific paint type and condition.
                </p>
             </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
