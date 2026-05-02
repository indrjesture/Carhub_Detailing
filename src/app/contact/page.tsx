"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Phone as PhoneIcon, Mail as MailIcon, MapPin as MapPinIcon, Clock as ClockIcon, MessageSquare as MessageSquareIcon, Send as SendIcon, Sparkles } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { GoogleMap } from "@/components/ui/GoogleMap";

function ContactContent() {
  const searchParams = useSearchParams();
  const selectedService = searchParams.get("service") || "Select a Service";

  return (
    <section className="relative pt-48 pb-24 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/5 blur-[150px] rounded-full -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-primary/5 blur-[120px] rounded-full translate-y-1/2 -translate-x-1/2" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="max-w-4xl mb-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-block px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-bold uppercase tracking-[0.3em] mb-6"
          >
            Get in Touch
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-8xl font-bold tracking-tighter mb-8 leading-[0.9]"
          >
            Start Your <br />
            <span className="text-primary italic">Transformation.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-white/50 leading-relaxed max-w-2xl"
          >
            Have a question or ready to book? Reach out today for a personalized consultation with our detailing specialists.
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-5 gap-12 lg:gap-20">
          {/* Contact Info Sidebar */}
          <div className="lg:col-span-2 space-y-10">
            <div className="grid gap-8">
              {[
                { icon: PhoneIcon, label: "Call Us", value: "+353 85 820 6301", href: "tel:+353858206301" },
                { icon: MailIcon, label: "Email Us", value: "info@carhubsdetailing.ie", href: "mailto:info@carhubsdetailing.ie" },
                { icon: MapPinIcon, label: "Visit Us", value: "Ballincollig, Cork, P31 DT44", href: "#" },
                { icon: ClockIcon, label: "Hours", value: "Mon - Sat: 9am - 6pm", href: null }
              ].map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 + i * 0.1 }}
                  className="flex gap-6 group"
                >
                  <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0 group-hover:border-primary/50 group-hover:bg-primary/10 transition-all duration-500">
                    <item.icon className="text-primary" size={24} />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/30 mb-1.5">{item.label}</p>
                    {item.href ? (
                      <a href={item.href} className="text-lg font-bold text-white hover:text-primary transition-colors">{item.value}</a>
                    ) : (
                      <p className="text-lg font-bold text-white">{item.value}</p>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="relative aspect-[16/10] lg:aspect-square rounded-[2.5rem] overflow-hidden border border-white/10 group shadow-2xl"
            >
              <Image
                src="/studio-entrance.png"
                alt="Carhub Detailing Studio"
                fill
                className="object-cover transition-transform duration-1000 group-hover:scale-110 grayscale group-hover:grayscale-0"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-10">
                <p className="text-xs font-bold uppercase tracking-widest text-primary">Our Ballincollig Studio</p>
              </div>
            </motion.div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-3">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 }}
              className="p-8 md:p-14 rounded-[3rem] bg-white/[0.03] backdrop-blur-3xl border border-white/10 relative"
            >
              <div className="flex items-center gap-4 mb-12">
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                  <Sparkles className="text-primary" size={20} />
                </div>
                <h2 className="text-3xl font-bold tracking-tight">Send an Inquiry</h2>
              </div>

              <form className="grid md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40 ml-1">Full Name</label>
                  <input
                    type="text"
                    className="w-full h-16 rounded-2xl bg-white/5 border border-white/10 px-8 text-white focus:outline-none focus:border-primary/50 focus:bg-white/[0.07] transition-all placeholder:text-white/10"
                    placeholder="John Doe"
                  />
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40 ml-1">Email Address</label>
                  <input
                    type="email"
                    className="w-full h-16 rounded-2xl bg-white/5 border border-white/10 px-8 text-white focus:outline-none focus:border-primary/50 focus:bg-white/[0.07] transition-all placeholder:text-white/10"
                    placeholder="john@example.com"
                  />
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40 ml-1">Phone Number</label>
                  <input
                    type="tel"
                    className="w-full h-16 rounded-2xl bg-white/5 border border-white/10 px-8 text-white focus:outline-none focus:border-primary/50 focus:bg-white/[0.07] transition-all placeholder:text-white/10"
                    placeholder="+353 85 820 6301"
                  />
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40 ml-1">Vehicle Make & Model</label>
                  <input
                    type="text"
                    className="w-full h-16 rounded-2xl bg-white/5 border border-white/10 px-8 text-white focus:outline-none focus:border-primary/50 focus:bg-white/[0.07] transition-all placeholder:text-white/10"
                    placeholder="e.g. Porsche 911"
                  />
                </div>
                <div className="md:col-span-2 space-y-3">
                  <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40 ml-1">Requested Service</label>
                  <div className="relative">
                    <select
                      defaultValue={selectedService}
                      className="w-full h-16 rounded-2xl bg-white/5 border border-white/10 px-8 text-white focus:outline-none focus:border-primary/50 focus:bg-white/[0.07] transition-all appearance-none cursor-pointer"
                    >
                      <option disabled className="bg-black text-white/40">Select a Service</option>
                      <option value="Car Wash & Wax" className="bg-[#0f0f0f]">Car Wash & Wax</option>
                      <option value="Full Detailing" className="bg-[#0f0f0f]">Full Detailing Package</option>
                      <option value="Ceramic Coatings" className="bg-[#0f0f0f]">Ceramic Coatings</option>
                      <option value="Paint Correction" className="bg-[#0f0f0f]">Paint Correction</option>
                      <option value="Headlight Restoration" className="bg-[#0f0f0f]">Headlight Restoration</option>
                      <option value="Interior & Exterior" className="bg-[#0f0f0f]">Interior & Exterior</option>
                      <option value="Other" className="bg-[#0f0f0f]">Other / Multiple</option>
                    </select>
                    <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none text-white/20">
                      ▼
                    </div>
                  </div>
                </div>
                <div className="md:col-span-2 space-y-3">
                  <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40 ml-1">Message / Requirements</label>
                  <textarea
                    rows={5}
                    className="w-full rounded-3xl bg-white/5 border border-white/10 p-8 text-white focus:outline-none focus:border-primary/50 focus:bg-white/[0.07] transition-all resize-none placeholder:text-white/10"
                    placeholder="Tell us about your car's condition or specific requirements..."
                  />
                </div>
                <div className="md:col-span-2 pt-6">
                  <button
                    type="submit"
                    className={cn(
                      buttonVariants({ size: "lg" }),
                      "w-full rounded-2xl h-16 text-sm font-black uppercase tracking-[0.3em] flex items-center justify-center gap-4 bg-primary text-black hover:bg-white hover:scale-[1.02] active:scale-[0.98] transition-all duration-500 shadow-[0_20px_40px_rgba(0,163,255,0.2)]"
                    )}
                  >
                    Send Message <SendIcon size={18} />
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        </div>

        {/* Map Section */}
        <div className="mt-32">
          <div className="text-center mb-12">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-primary mb-4">Our Location</p>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight">Visit Our <span className="text-primary italic">Studio.</span></h2>
          </div>
          <GoogleMap />
        </div>
      </div>
    </section>
  );
}

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-black text-white selection:bg-primary selection:text-black">
      <Navbar />
      <Suspense fallback={<div className="min-h-screen bg-black" />}>
        <ContactContent />
      </Suspense>
      <Footer />
    </main>
  );
}
