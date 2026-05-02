"use client";

import { motion } from "framer-motion";
import { Check, Star, Zap, Crown } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";

const packages = [
  {
    name: "Car Wash & Wax",
    price: "€60",
    icon: Zap,
    description: "Premium safe wash followed by high-grade car waxing for a protective shine.",
    features: [
      "Exterior Safe Hand Wash",
      "Wheel & Tire Cleaning",
      "Hand Wax Application",
      "Window Cleaning",
      "Door Jambs Wiped",
    ],
    popular: false,
    color: "from-cyan-500/20 to-transparent"
  },
  {
    name: "Full Detailing",
    price: "€180",
    icon: Star,
    description: "The ultimate interior and exterior reset. Deep cleaning every corner of your vehicle.",
    features: [
      "Everything in Wash & Wax",
      "Deep Interior Sanitization",
      "Carpet & Upholstery Shampoo",
      "Iron & Tar Removal",
      "Leather Treatment",
      "Engine Bay Detailing",
    ],
    popular: true,
    color: "from-primary/30 to-transparent"
  },
  {
    name: "Ceramic Coatings",
    price: "€450",
    icon: Crown,
    description: "Elite 9H protection with paint correction. The longest lasting shield for your car.",
    features: [
      "Everything in Full Detailing",
      "Machine Paint Correction",
      "Ultra-Hydrophobic Coating",
      "Headlight Restoration Included",
      "3-5 Year Warranty",
      "Mirror-Like Gloss Finish",
    ],
    popular: false,
    color: "from-indigo-500/20 to-transparent"
  },
];

export function ServicePackages() {
  return (
    <section id="services" className="py-32 bg-black relative overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-1/4 -left-1/4 w-[500px] h-[500px] bg-primary/5 blur-[120px] rounded-full" />
      <div className="absolute bottom-1/4 -right-1/4 w-[500px] h-[500px] bg-primary/5 blur-[120px] rounded-full" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-block px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-bold uppercase tracking-[0.3em] mb-6"
          >
            Elite Automotive Care
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tighter"
          >
            Service <span className="text-primary italic">Packages</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-white/60 max-w-2xl mx-auto text-lg"
          >
            Experience surgical precision and industry-leading protection.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto items-stretch">
          {packages.map((pkg, index) => (
            <motion.div
              key={pkg.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex"
            >
              <Card
                className={cn(
                  "relative flex flex-col w-full overflow-hidden transition-all duration-500 group border-white/10 bg-gradient-to-b",
                  pkg.popular 
                    ? "bg-[#0a0a0a] border-primary/40 shadow-[0_20px_50px_rgba(0,163,255,0.15)] scale-100 lg:scale-105 z-10" 
                    : "bg-[#050505] hover:border-white/20",
                  pkg.color
                )}
              >
                {pkg.popular && (
                  <div className="absolute top-0 right-0 bg-primary text-black text-[10px] font-black px-4 py-1.5 rounded-bl-xl uppercase tracking-widest">
                    Best Value
                  </div>
                )}
                
                <CardHeader className="pt-12 pb-8 px-8">
                  <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
                     <pkg.icon size={28} className={pkg.popular ? "text-primary" : "text-white/60"} />
                  </div>
                  <CardTitle className="text-3xl font-bold text-white mb-2 tracking-tight">{pkg.name}</CardTitle>
                  <CardDescription className="text-white/40 text-sm leading-relaxed h-12">
                    {pkg.description}
                  </CardDescription>
                  <div className="mt-8 flex items-baseline gap-1">
                    <span className="text-xs font-bold text-white/40 uppercase tracking-widest mr-2">From</span>
                    <span className="text-5xl font-black text-white tracking-tighter">{pkg.price}</span>
                  </div>
                </CardHeader>

                <CardContent className="flex-grow space-y-5 px-8">
                  <div className="h-[1px] w-full bg-gradient-to-r from-white/10 to-transparent mb-8" />
                  {pkg.features.map((feature) => (
                    <div key={feature} className="flex items-start gap-4">
                      <div className={cn(
                        "w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5",
                        pkg.popular ? "bg-primary/20" : "bg-white/10"
                      )}>
                        <Check size={12} className={pkg.popular ? "text-primary" : "text-white/60"} />
                      </div>
                      <span className="text-sm text-white/70 font-medium group-hover:text-white transition-colors">{feature}</span>
                    </div>
                  ))}
                </CardContent>

                <CardFooter className="pt-12 pb-10 px-8">
                  <Link 
                    href={`/contact?service=${encodeURIComponent(pkg.name)}`}
                    className={cn(
                      "w-full h-14 rounded-2xl text-[13px] font-black uppercase tracking-[0.2em] transition-all duration-500 flex items-center justify-center gap-3",
                      pkg.popular
                        ? "bg-primary text-black hover:bg-white shadow-[0_10px_20px_rgba(0,163,255,0.2)]"
                        : "bg-white/5 text-white border border-white/10 hover:bg-white hover:text-black"
                    )}
                  >
                    Book {pkg.name} <span className="opacity-50 tracking-normal group-hover:translate-x-1 transition-transform">→</span>
                  </Link>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
