"use client";

import { motion } from "framer-motion";
import { Star, ShieldCheck, ThumbsUp, Trophy } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const stats = [
  { icon: <ThumbsUp className="w-8 h-8 text-primary" />, value: "500+", label: "Happy Clients" },
  { icon: <Star className="w-8 h-8 text-primary" />, value: "4.9/5", label: "Average Rating" },
  { icon: <ShieldCheck className="w-8 h-8 text-primary" />, value: "100%", label: "Satisfaction Guaranteed" },
  { icon: <Trophy className="w-8 h-8 text-primary" />, value: "5+ Years", label: "Experience" },
];

export function Reputation() {
  return (
    <section id="testimonials" className="py-24 bg-black relative overflow-hidden">
      {/* Background accents */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
      <div className="absolute -left-40 top-40 w-96 h-96 bg-primary/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Column: Testimonial CTA */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex gap-1 mb-6">
              {[1, 2, 3, 4, 5].map((i) => (
                <Star key={i} className="w-6 h-6 fill-primary text-primary" />
              ))}
            </div>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 uppercase tracking-tight">
              Ballincollig's <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-white/40">
                Top Rated
              </span> Specialist
            </h2>
            <p className="text-white/60 text-lg mb-8 max-w-md leading-relaxed">
              Our reputation is built on surgical results and obsessive attention to detail. Don't just take our word for it—explore over 100+ customer testimonials.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="/testimonials" className={cn(buttonVariants({ size: "lg" }), "rounded-full px-8 text-base bg-primary text-black hover:bg-white")}>
                View Testimonials
              </a>
              <a href="https://maps.app.goo.gl/eW2BeTTW3J945Ath7" target="_blank" rel="noopener noreferrer" className={cn(buttonVariants({ size: "lg", variant: "outline" }), "rounded-full px-8 text-base border-white/20 text-white hover:bg-white/10")}>
                Leave a Google Review
              </a>
            </div>
          </motion.div>

          {/* Right Column: Stats Grid */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid grid-cols-2 gap-6"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                className="bg-[#0f0f0f] border border-white/5 rounded-2xl p-6 text-center hover:bg-[#151515] hover:border-white/10 transition-all"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-black border border-white/5 mb-4 shadow-inner">
                  {stat.icon}
                </div>
                <h3 className="text-3xl font-bold text-white mb-1">{stat.value}</h3>
                <p className="text-sm font-medium text-white/50 uppercase tracking-wider">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
