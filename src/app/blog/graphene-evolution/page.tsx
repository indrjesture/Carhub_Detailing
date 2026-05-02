"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Calendar, User, ArrowLeft, Zap, Shield, Microscope, Thermometer, Droplets, CheckCircle2 } from "lucide-react";
import Link from "next/link";

export default function BlogPost() {
  return (
    <main className="min-h-screen bg-black text-white">
      <Navbar />

      <article className="pt-48 pb-24">
        <div className="container mx-auto px-4 md:px-6">
          <Link href="/blog" className="inline-flex items-center gap-2 text-primary text-sm font-bold uppercase tracking-widest mb-12 hover:gap-3 transition-all">
            <ArrowLeft size={16} /> Back to Journal
          </Link>

          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-12"
            >
              <div className="flex items-center gap-4 text-xs text-white/40 mb-6 font-bold uppercase tracking-widest">
                <span className="px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary">Technology</span>
                <span className="flex items-center gap-1.5"><Calendar size={12} /> May 5, 2024</span>
                <span className="flex items-center gap-1.5"><User size={12} /> Carhub Detailing Team</span>
              </div>
              <h1 className="text-4xl md:text-6xl font-bold tracking-tighter mb-8 leading-tight">
                The Science of Graphene: <span className="text-primary">Beyond Ceramic Protection</span>
              </h1>
              <div className="relative aspect-[21/9] rounded-3xl overflow-hidden border border-white/10 mb-12">
                <Image
                  src="/service-graphene.png"
                  alt="Graphene Coating Molecular View"
                  fill
                  className="object-cover"
                />
              </div>
            </motion.div>

            <div className="prose prose-invert prose-lg max-w-none space-y-12 text-white/70 leading-relaxed">
              <section className="space-y-6">
                <p className="text-xl text-white font-light italic border-l-4 border-primary pl-6">
                  In the automotive world, Graphene is the buzzword of the decade. But what is it actually, and why is it replacing traditional ceramic coatings as the premier choice for luxury vehicles? 
                </p>
                <p>
                  At Carhub Detailing, we pride ourselves on being at the cutting edge of surface science. We were among the first in Cork to adopt Graphene technology, and in this article, we'll explain why it's a genuine leap forward, not just a marketing gimmick.
                </p>
              </section>

              <section className="space-y-8">
                <div className="flex items-center gap-4 mb-4">
                   <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0">
                      <Microscope className="text-primary" size={24} />
                   </div>
                   <h2 className="text-3xl font-bold text-white m-0">What is Graphene?</h2>
                </div>
                <p>
                  Graphene is a single layer of carbon atoms arranged in a 2D hexagonal lattice. It is the thinnest material ever discovered, yet it is **200 times stronger than steel**. In detailing, we use Graphene Oxide, which is infused into a liquid resin. When applied to paint, it forms an incredibly tight, honeycomb-like structure that is harder and more resilient than any SiO2 (Ceramic) coating.
                </p>
              </section>

              <section className="space-y-8">
                <div className="flex items-center gap-4 mb-4">
                   <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0">
                      <Thermometer className="text-primary" size={24} />
                   </div>
                   <h2 className="text-3xl font-bold text-white m-0">The Thermal Solution to Water Spotting</h2>
                </div>
                <p>
                  The biggest weakness of traditional ceramic coatings is their tendency to hold onto heat. Because ceramic is an insulator, it can get very hot in the sun, which causes water to bake onto the surface, leaving behind mineral deposits known as "water spots."
                </p>
                <p>
                  Graphene is the most thermally conductive material on earth. It dissipates heat across the surface rather than holding it in one spot. This **drastically reduces the risk of water spotting**, making it the perfect choice for the high-mineral water and variable weather we have here in Ireland.
                </p>
              </section>

              <section className="space-y-6">
                <h2 className="text-3xl font-bold text-white mt-12">Key Advantages Over Ceramic</h2>
                <div className="grid md:grid-cols-2 gap-8 my-8">
                   <div className="p-8 rounded-3xl bg-white/5 border border-white/10 space-y-4">
                      <Zap className="text-primary" size={28} />
                      <h4 className="text-xl font-bold">Antistatic Properties</h4>
                      <p className="text-sm">Graphene has high electrical conductivity. This prevents the static charge that usually attracts dust to a car's surface. Your car stays cleaner for significantly longer intervals.</p>
                   </div>
                   <div className="p-8 rounded-3xl bg-white/5 border border-white/10 space-y-4">
                      <Droplets className="text-primary" size={28} />
                      <h4 className="text-xl font-bold">Ultra-Low Friction</h4>
                      <p className="text-sm">Graphene is incredibly slick. This low friction coefficient means bird droppings, tar, and bug guts find it almost impossible to stick to the paint.</p>
                   </div>
                </div>
              </section>

              <section className="space-y-6">
                <h2 className="text-3xl font-bold text-white mt-12">Performance Metrics</h2>
                <ul className="space-y-6">
                   <li className="flex gap-4">
                      <CheckCircle2 className="text-primary shrink-0 mt-1" />
                      <div>
                         <span className="font-bold text-white block mb-1">9H+ Hardness:</span>
                         <span className="text-sm">The hexagonal lattice structure provides superior scratch and swirl resistance compared to traditional polymer sealants.</span>
                      </div>
                   </li>
                   <li className="flex gap-4">
                      <CheckCircle2 className="text-primary shrink-0 mt-1" />
                      <div>
                         <span className="font-bold text-white block mb-1">9-Year Durability:</span>
                         <span className="text-sm">When applied by Carhub Detailing professionals, our graphene coatings come with a multi-year warranty and incredible chemical resistance (pH 2-13).</span>
                      </div>
                   </li>
                   <li className="flex gap-4">
                      <CheckCircle2 className="text-primary shrink-0 mt-1" />
                      <div>
                         <span className="font-bold text-white block mb-1">Hydrophobic Contact Angle:</span>
                         <span className="text-sm">With contact angles exceeding 115 degrees, water beads are nearly spherical and slide off with minimal movement.</span>
                      </div>
                   </li>
                </ul>
              </section>

              <section className="space-y-6">
                <h2 className="text-3xl font-bold text-white mt-12">Is Graphene Right For You?</h2>
                <p>
                  Graphene is the premier choice for owners of daily-driven luxury vehicles who want the most resilient protection possible. If you want the deepest gloss imaginable combined with the best protection against the elements, Graphene is the answer.
                </p>
                <div className="p-10 rounded-3xl bg-primary/10 border border-primary/20 text-center">
                   <h3 className="text-2xl font-bold mb-4">Experience the Evolution</h3>
                   <p className="text-sm mb-8 opacity-70">Book your Graphene Transformation at Carhub Detailing Ballincollig today.</p>
                   <Link href="/contact" className="px-8 py-4 bg-primary text-black font-bold rounded-full hover:bg-white transition-colors">Enquire Now</Link>
                </div>
              </section>
            </div>
          </div>
        </div>
      </article>

      <Footer />
    </main>
  );
}
