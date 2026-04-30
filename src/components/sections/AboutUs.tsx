"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export function AboutUs() {
  return (
    <section className="py-24 bg-[#050505] overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative aspect-square md:aspect-video lg:aspect-square rounded-3xl overflow-hidden"
          >
            <Image
              src="/hero-bg.png" // Reusing high-quality asset
              alt="Detailing passion"
              fill
              className="object-cover grayscale hover:grayscale-0 transition-all duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            <div className="absolute bottom-8 left-8">
              <p className="text-primary font-bold uppercase tracking-widest text-sm mb-1">Established 2018</p>
              <h3 className="text-white text-2xl font-bold">Passion in every swirl.</h3>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-8 uppercase tracking-tight leading-tight">
              Driven by <br />
              <span className="text-primary">Perfection.</span>
            </h2>
            <div className="space-y-6 text-white/70 text-lg leading-relaxed">
              <p>
                Founded in the heart of Ballincollig, Carhub Detailing started with a single goal: to provide the people of Cork with a level of automotive care that was previously reserved for supercar showrooms.
              </p>
              <p>
                To us, a car is more than just a machine—it’s an investment, a statement, and a source of pride. That’s why we’ve spent years refining our techniques, testing the world's best products, and obsessing over every square inch of the vehicles entrusted to us.
              </p>
              <p className="font-semibold text-white">
                Whether it's a daily driver or a weekend classic, we bring the same level of intensity and precision to every job.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
