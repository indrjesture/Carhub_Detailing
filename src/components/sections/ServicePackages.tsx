"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";

const packages = [
  {
    name: "Basic Valet",
    price: "From €60",
    description: "Perfect for regular maintenance and keeping your car fresh.",
    features: [
      "Exterior Safe Wash",
      "Wheel Cleaning & Tire Shine",
      "Interior Vacuum (Seats & Mats)",
      "Dashboard & Trim Wipe Down",
      "Windows Cleaned Inside & Out",
    ],
    popular: false,
  },
  {
    name: "Full Detail",
    price: "From €150",
    description: "Comprehensive deep clean to restore your vehicle's interior and exterior.",
    features: [
      "Everything in Basic Valet",
      "Iron Fallout Removal",
      "Clay Bar Treatment",
      "Upholstery/Leather Deep Clean",
      "6-Month Paint Sealant",
      "Engine Bay Light Clean",
    ],
    popular: true,
  },
  {
    name: "Ceramic Coating",
    price: "From €450",
    description: "Ultimate protection and shine with multi-stage paint correction.",
    features: [
      "Everything in Full Detail",
      "Single-Stage Machine Polish",
      "Paint Decontamination",
      "3-5 Year Ceramic Coating",
      "Ceramic Wheel Face Coating",
      "Glass Water Repellent Coating",
    ],
    popular: false,
  },
];

export function ServicePackages() {
  return (
    <section id="services" className="py-24 bg-[#0a0a0a]">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-5xl font-bold text-white mb-4 uppercase tracking-tight"
          >
            Service <span className="text-primary">Packages</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-white/60 max-w-2xl mx-auto"
          >
            Transparent pricing. Exceptional results. Choose the package that fits your vehicle's needs.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto items-center">
          {packages.map((pkg, index) => (
            <motion.div
              key={pkg.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
            >
              <Card
                className={`relative overflow-hidden transition-all duration-300 ${
                  pkg.popular
                    ? "bg-[#111] border-primary/50 shadow-[0_0_30px_rgba(255,255,255,0.1)] scale-100 md:scale-105 z-10"
                    : "bg-[#0f0f0f] border-white/5 hover:border-white/20"
                }`}
              >
                {pkg.popular && (
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 bg-primary text-black text-xs font-bold px-3 py-1 rounded-b-md uppercase tracking-wider">
                    Most Popular
                  </div>
                )}
                <CardHeader className={`${pkg.popular ? "pt-10" : "pt-8"} pb-6`}>
                  <CardTitle className="text-2xl font-bold text-white">{pkg.name}</CardTitle>
                  <CardDescription className="text-white/50 h-10">{pkg.description}</CardDescription>
                  <div className="mt-6 flex items-baseline gap-2">
                    <span className="text-4xl font-bold text-white">{pkg.price}</span>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  {pkg.features.map((feature) => (
                    <div key={feature} className="flex items-center gap-3">
                      <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                        <Check size={12} className="text-primary" />
                      </div>
                      <span className="text-sm text-white/80">{feature}</span>
                    </div>
                  ))}
                </CardContent>
                <CardFooter className="pt-6 pb-8">
                  <Link 
                    href={`#contact?service=${encodeURIComponent(pkg.name)}`}
                    className={cn(
                      buttonVariants(),
                      "w-full rounded-full h-12 text-base font-semibold transition-all",
                      pkg.popular
                        ? "bg-white text-black hover:bg-white/90 shadow-[0_0_20px_rgba(255,255,255,0.2)]"
                        : "bg-white/10 text-white hover:bg-white/20"
                    )}
                  >
                    Book {pkg.name}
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
