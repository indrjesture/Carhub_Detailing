"use client";

import Link from "next/link";
import Image from "next/image";
import { Mail, Globe, MapPin, Phone, MessageCircle, Instagram, Facebook, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

export function Footer() {
  const currentYear = 2026;

  return (
    <footer className="bg-black border-t border-white/10 pt-24 pb-12 relative overflow-hidden">
      {/* Decorative Background Element */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        {/* Top Footer Section */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-12 mb-24">
          <div className="max-w-2xl">
            <Link href="/" className="inline-block mb-8">
              <Image
                src="/carhub-logo.png"
                alt="Carhub Detailing Detailing Logo"
                width={200}
                height={60}
                className="h-16 w-auto object-contain"
              />
            </Link>
            <h3 className="text-3xl md:text-5xl font-bold tracking-tighter text-white mb-6 leading-tight">
              Precision Detailing for those who <span className="text-primary italic">demand excellence.</span>
            </h3>
            <p className="text-white/60 text-lg max-w-xl">
              Experience the pinnacle of automotive care in Ballincollig. From Graphene coatings to surgical paint correction, we restore your vehicle's soul.
            </p>
          </div>
          <div className="flex flex-col items-start lg:items-end gap-6">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-white/50">Connect with us</p>
            <div className="flex gap-4">
              {[
                { icon: Instagram, href: "#", color: "hover:bg-pink-500" },
                { icon: Facebook, href: "#", color: "hover:bg-blue-600" },
                { icon: MessageCircle, href: "https://wa.me/353858206301", color: "hover:bg-[#25D366]" }
              ].map((social, i) => (
                <a
                  key={i}
                  href={social.href}
                  className={`w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-white/60 transition-all duration-300 ${social.color} hover:text-white hover:scale-110 hover:-translate-y-1`}
                >
                  <social.icon size={22} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24 border-t border-white/5 pt-16">
          {/* Services */}
          <div>
            <h4 className="text-white font-bold uppercase tracking-[0.2em] text-xs mb-10 flex items-center gap-2">
              <span className="w-8 h-[1px] bg-primary"></span> Our Services
            </h4>
            <ul className="space-y-4">
              {[
                { name: "Full Detailing", href: "/services/detailing" },
                { name: "Ceramic Coatings", href: "/services/ceramic-coating" },
                { name: "Paint Correction", href: "/services/paint-correction" },
                { name: "Headlight Restoration", href: "/services/headlight-restoration" }
              ].map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="text-white/60 hover:text-primary text-sm transition-all flex items-center gap-2 group">
                    <ArrowUpRight size={14} className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold uppercase tracking-[0.2em] text-xs mb-10 flex items-center gap-2">
              <span className="w-8 h-[1px] bg-primary"></span> Quick Links
            </h4>
            <ul className="space-y-4">
              {[
                { name: "Our Story", href: "/about" },
                { name: "Project Gallery", href: "/gallery" },
                { name: "Testimonials", href: "/testimonials" },
                { name: "Technical Blog", href: "/blog" },
                { name: "Book a Consultation", href: "/contact" }
              ].map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="text-white/60 hover:text-primary text-sm transition-all flex items-center gap-2 group">
                    <ArrowUpRight size={14} className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Location */}
          <div>
            <h4 className="text-white font-bold uppercase tracking-[0.2em] text-xs mb-10 flex items-center gap-2">
              <span className="w-8 h-[1px] bg-primary"></span> Visit Studio
            </h4>
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                  <MapPin className="text-primary" size={18} />
                </div>
                <p className="text-white/70 text-sm leading-relaxed">
                  Ballincollig, Cork<br />
                  P31 DT44, Ireland
                </p>
              </div>
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                  <Mail className="text-primary" size={18} />
                </div>
                <p className="text-white/70 text-sm leading-relaxed">
                  info@carhubsdetailing.ie
                </p>
              </div>
            </div>
          </div>

          {/* Direct Line */}
          <div>
            <h4 className="text-white font-bold uppercase tracking-[0.2em] text-xs mb-10 flex items-center gap-2">
              <span className="w-8 h-[1px] bg-primary"></span> Direct Line
            </h4>
            <a href="tel:+353858206301" className="group block p-6 rounded-3xl bg-white/5 border border-white/10 hover:border-primary/50 transition-all duration-500">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-2xl bg-primary flex items-center justify-center text-black">
                  <Phone size={24} />
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-white/60">Call Anytime</p>
                  <p className="text-lg font-bold text-white tracking-tighter">+353 85 820 6301</p>
                </div>
              </div>
              <p className="text-xs text-white/60 group-hover:text-white transition-colors">Click to call or book via WhatsApp →</p>
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex flex-col md:flex-row items-center gap-4 md:gap-8 text-[10px] font-bold uppercase tracking-[0.2em] text-white/40">
            <p>© {currentYear} CARHUB DETAILING. PROFESSIONAL DETAILING AND VALETS.</p>
            <div className="flex gap-6">
              <Link href="/privacy" className="hover:text-white transition-colors underline underline-offset-4 decoration-primary/30">Privacy Policy</Link>
              <Link href="/terms" className="hover:text-white transition-colors underline underline-offset-4 decoration-primary/30">Terms</Link>
            </div>
          </div>
          <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/10">
            Made in Cork. Built for Excellence.
          </p>
        </div>
      </div>
    </footer>
  );
}
