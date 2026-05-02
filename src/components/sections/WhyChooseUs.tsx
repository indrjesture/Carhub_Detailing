"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Award, Zap, Heart } from "lucide-react";

const features = [
  {
    icon: <ShieldCheck className="w-8 h-8 text-primary" />,
    title: "Certified Excellence",
    description: "Fully certified detailing professionals with years of specialized experience in high-end vehicle care."
  },
  {
    icon: <Award className="w-8 h-8 text-primary" />,
    title: "Premium Products",
    description: "We exclusively use world-class ceramics, polishes, and chemicals to ensure lasting protection."
  },
  {
    icon: <Zap className="w-8 h-8 text-primary" />,
    title: "Precision Focus",
    description: "Our 'obsessive' attention to detail ensures every inch of your car meets showroom standards."
  },
  {
    icon: <Heart className="w-8 h-8 text-primary" />,
    title: "Passion Driven",
    description: "We don't just wash cars; we restore and protect them with a genuine love for automotive perfection."
  }
];

export function WhyChooseUs() {
  return (
    <section className="py-24 bg-[#080808]">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 uppercase tracking-tight">
              Why Ballincollig <br />
              <span className="text-primary">Trusts Carhub Detailing</span>
            </h2>
            <p className="text-white/60 text-lg leading-relaxed max-w-xl">
              At Carhub Detailing, we’ve built our reputation on a simple promise: unmatched quality and uncompromising care. We treat every vehicle as if it were our own.
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="p-6 bg-[#111] border border-white/5 rounded-2xl hover:border-primary/30 transition-colors group"
              >
                <div className="mb-4 group-hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
                <p className="text-sm text-white/50 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
