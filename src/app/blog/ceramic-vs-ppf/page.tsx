"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Calendar, User, ArrowLeft, ArrowRight, Shield, Sparkles, CheckCircle2, AlertCircle, Info } from "lucide-react";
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
                <span className="px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary">Education</span>
                <span className="flex items-center gap-1.5"><Calendar size={12} /> May 1, 2024</span>
                <span className="flex items-center gap-1.5"><User size={12} /> Carhub Detailing Team</span>
              </div>
              <h1 className="text-4xl md:text-6xl font-bold tracking-tighter mb-8 leading-tight">
                Ceramic Coating vs. PPF: <span className="text-primary">The Definitive Comparison</span>
              </h1>
              <div className="relative aspect-[21/9] rounded-3xl overflow-hidden border border-white/10 mb-12">
                <Image
                  src="/blog-header.png"
                  alt="Ceramic Coating vs PPF Comparison"
                  fill
                  className="object-cover"
                />
              </div>
            </motion.div>

            <div className="prose prose-invert prose-lg max-w-none space-y-12 text-white/70 leading-relaxed">
              <section className="space-y-6">
                <p className="text-xl text-white font-light italic border-l-4 border-primary pl-6">
                  "Should I get Ceramic Coating or Paint Protection Film?" This is the most common question we receive at our Carhub Detailing Ballincollig studio. While both offer protection, they are fundamentally different products designed to solve different problems.
                </p>
                <p>
                  As a car owner in Cork, you deal with everything from coastal salt air to motorway stone chips. Choosing the right protection is about understanding your driving habits, your budget, and your expectations for the vehicle's appearance over the next 5 to 10 years. In this guide, we break down the science, the costs, and the "why" behind both technologies.
                </p>
              </section>

              <section className="space-y-8">
                <div className="flex items-center gap-4 mb-4">
                   <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0">
                      <Shield className="text-primary" size={24} />
                   </div>
                   <h2 className="text-3xl font-bold text-white m-0">Paint Protection Film (PPF): The Physical Shield</h2>
                </div>
                <p>
                  Paint Protection Film (PPF), historically known as "Clear Bra," is a high-grade thermoplastic urethane film. It is thick (usually around 8 mils) and is applied to the painted surfaces of a vehicle to act as a sacrificial barrier.
                </p>
                <h3 className="text-xl font-bold text-white">The Self-Healing Miracle</h3>
                <p>
                  Modern PPF has a top coat made of elastomeric polymers. When these polymers are scratched or swirled, they return to their natural state when heat is applied (either from the sun or a heat gun). This means minor scratches literally disappear before your eyes.
                </p>
                <div className="bg-white/5 p-8 rounded-3xl border border-white/10 my-8">
                  <h4 className="text-primary font-bold mb-4 uppercase tracking-widest text-xs">Primary Benefits of PPF</h4>
                  <ul className="grid md:grid-cols-2 gap-4 text-sm">
                    <li className="flex items-start gap-2"><CheckCircle2 size={16} className="text-primary shrink-0 mt-1" /> Stops stone chips & road debris</li>
                    <li className="flex items-start gap-2"><CheckCircle2 size={16} className="text-primary shrink-0 mt-1" /> Prevents door dings & light scratches</li>
                    <li className="flex items-start gap-2"><CheckCircle2 size={16} className="text-primary shrink-0 mt-1" /> Chemical resistance (acid rain/droppings)</li>
                    <li className="flex items-start gap-2"><CheckCircle2 size={16} className="text-primary shrink-0 mt-1" /> 10-year durability with no yellowing</li>
                  </ul>
                </div>
              </section>

              <section className="space-y-8">
                <div className="flex items-center gap-4 mb-4">
                   <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0">
                      <Sparkles className="text-primary" size={24} />
                   </div>
                   <h2 className="text-3xl font-bold text-white m-0">Ceramic Coating: The Molecular Bond</h2>
                </div>
                <p>
                  Ceramic Coating is a liquid polymer (usually Silica or Titanium based) that is applied by hand. It chemically bonds with the vehicle’s factory paint, creating a semi-permanent layer that is much harder than the clear coat itself but much thinner than PPF.
                </p>
                <h3 className="text-xl font-bold text-white">Hyper-Hydrophobicity</h3>
                <p>
                  The main draw of a ceramic coating is its ability to repel water and contaminants. At a molecular level, the coating fills the tiny pores of the paint, creating a surface so smooth that water beads up and rolls off, taking dirt with it.
                </p>
                <div className="bg-white/5 p-8 rounded-3xl border border-white/10 my-8">
                  <h4 className="text-primary font-bold mb-4 uppercase tracking-widest text-xs">Primary Benefits of Ceramic</h4>
                  <ul className="grid md:grid-cols-2 gap-4 text-sm">
                    <li className="flex items-start gap-2"><CheckCircle2 size={16} className="text-primary shrink-0 mt-1" /> Mirror-like "wet look" gloss</li>
                    <li className="flex items-start gap-2"><CheckCircle2 size={16} className="text-primary shrink-0 mt-1" /> Effortless washing (dirt won't bond)</li>
                    <li className="flex items-start gap-2"><CheckCircle2 size={16} className="text-primary shrink-0 mt-1" /> Permanent UV protection (prevents fading)</li>
                    <li className="flex items-start gap-2"><CheckCircle2 size={16} className="text-primary shrink-0 mt-1" /> Extreme chemical resistance</li>
                  </ul>
                </div>
              </section>

              <section className="space-y-6">
                <h2 className="text-3xl font-bold text-white mt-12">The Direct Comparison</h2>
                <div className="overflow-x-auto">
                   <table className="w-full border-collapse border border-white/10 text-sm">
                      <thead>
                         <tr className="bg-white/5">
                            <th className="p-4 border border-white/10 text-left">Feature</th>
                            <th className="p-4 border border-white/10 text-left">PPF</th>
                            <th className="p-4 border border-white/10 text-left">Ceramic Coating</th>
                         </tr>
                      </thead>
                      <tbody>
                         <tr>
                            <td className="p-4 border border-white/10 font-bold">Stone Chip Protection</td>
                            <td className="p-4 border border-white/10 text-green-500">Yes (Excellent)</td>
                            <td className="p-4 border border-white/10 text-red-500">No</td>
                         </tr>
                         <tr>
                            <td className="p-4 border border-white/10 font-bold">Self-Healing</td>
                            <td className="p-4 border border-white/10 text-green-500">Yes</td>
                            <td className="p-4 border border-white/10 text-red-500">No</td>
                         </tr>
                         <tr>
                            <td className="p-4 border border-white/10 font-bold">Hydrophobicity</td>
                            <td className="p-4 border border-white/10">Good</td>
                            <td className="p-4 border border-white/10 text-green-500">Exceptional</td>
                         </tr>
                         <tr>
                            <td className="p-4 border border-white/10 font-bold">Gloss Enhancement</td>
                            <td className="p-4 border border-white/10">Great</td>
                            <td className="p-4 border border-white/10 text-green-500">Max Depth</td>
                         </tr>
                         <tr>
                            <td className="p-4 border border-white/10 font-bold">Ease of Cleaning</td>
                            <td className="p-4 border border-white/10">Good</td>
                            <td className="p-4 border border-white/10 text-green-500">Best</td>
                         </tr>
                      </tbody>
                   </table>
                </div>
              </section>

              <section className="space-y-6">
                <h2 className="text-3xl font-bold text-white mt-12">Common Myths Debunked</h2>
                <div className="space-y-4">
                   <div className="flex gap-4 p-6 rounded-2xl bg-red-500/5 border border-red-500/10">
                      <AlertCircle className="text-red-500 shrink-0" size={24} />
                      <p className="text-sm"><strong>Myth:</strong> "Ceramic coating will protect my car from stone chips." <br /> <strong>Reality:</strong> Ceramic is hard, but it is not thick enough to absorb the impact of a rock at 100km/h. Only PPF can do that.</p>
                   </div>
                   <div className="flex gap-4 p-6 rounded-2xl bg-red-500/5 border border-red-500/10">
                      <AlertCircle className="text-red-500 shrink-0" size={24} />
                      <p className="text-sm"><strong>Myth:</strong> "If I have PPF, I don't need to wash my car." <br /> <strong>Reality:</strong> PPF protects the paint, but dirt still accumulates on the film. You still need to wash it safely to maintain the film's clarity.</p>
                   </div>
                </div>
              </section>

              <section className="space-y-6">
                <h2 className="text-3xl font-bold text-white mt-12">The Best of Both Worlds: The "Ultimate" Package</h2>
                <p>
                  At Carhub Detailing, we often recommend a hybrid approach. We apply PPF to the high-impact areas (Front Bumper, Bonnet, Wings, Mirrors, and Headlights) to stop stone chips. Then, we apply a full Ceramic Coating over the entire car, including the PPF itself.
                </p>
                <p>
                  This gives you the **impenetrable physical shield** where you need it most, and the **insane gloss and ease of maintenance** everywhere else. It's the standard for any high-value vehicle or car you plan to keep for the long term.
                </p>
                <div className="flex items-center gap-4 p-8 rounded-3xl bg-primary/5 border border-primary/20">
                   <Info className="text-primary shrink-0" size={32} />
                   <div>
                      <h4 className="text-xl font-bold">Ready to protect your investment?</h4>
                      <p className="text-sm text-white/60">Contact us today for a bespoke protection plan tailored to your vehicle and driving style.</p>
                      <Link href="/contact" className="inline-block mt-4 text-primary font-bold uppercase tracking-widest text-xs hover:underline underline-offset-4">Get a Quote <ArrowRight className="inline ml-1" size={14} /></Link>
                   </div>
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
