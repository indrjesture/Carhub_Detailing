"use client";

import Link from "next/link";
import { Mail, Globe, MapPin, Phone, MessageCircle } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-black border-t border-white/10 py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold tracking-tighter uppercase text-white">
              Carhub<span className="text-primary">.</span>
            </h3>
            <p className="text-white/50 text-sm leading-relaxed max-w-xs">
              Ballincollig's premier automotive detailing studio. Specialized in ceramic protection and paint perfection.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/40 hover:bg-primary hover:text-black transition-all">
                <Globe size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/40 hover:bg-primary hover:text-black transition-all">
                <Mail size={18} />
              </a>
            </div>
          </div>

          {/* Explore */}
          <div>
            <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-8">Explore</h4>
            <ul className="space-y-4">
              {["Gallery", "Services", "About Us", "FAQs", "Contact"].map((item) => (
                <li key={item}>
                  <Link href={`#${item.toLowerCase().replace(" ", "-")}`} className="text-white/40 hover:text-white text-sm transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Areas Served */}
          <div>
            <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-8">Areas Served</h4>
            <ul className="space-y-4">
              {["Ballincollig", "Cork City", "Ovens", "Blarney", "Bishopstown"].map((area) => (
                <li key={area} className="text-white/40 text-sm flex items-center gap-3">
                  <MapPin size={14} className="text-primary/40" />
                  {area}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-8">Contact</h4>
            <div className="space-y-6">
              <a href="tel:+3538XXXXXXXX" className="flex items-center gap-4 text-white/50 hover:text-white transition-colors group">
                <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center group-hover:bg-primary group-hover:text-black transition-all">
                  <Phone size={18} />
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] uppercase tracking-widest opacity-50 font-bold">Call Us</span>
                  <span className="text-sm">+353 8X XXX XXXX</span>
                </div>
              </a>
              <a href="https://wa.me/3538XXXXXXXX" className="flex items-center gap-4 text-white/50 hover:text-white transition-colors group">
                <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center group-hover:bg-[#25D366] group-hover:text-white transition-all">
                  <MessageCircle size={18} />
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] uppercase tracking-widest opacity-50 font-bold">WhatsApp</span>
                  <span className="text-sm">Available 24/7</span>
                </div>
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-white/30 uppercase tracking-widest font-bold">
          <p>© 2024 Carhub Detailing Ballincollig. All rights reserved.</p>
          <div className="flex gap-8">
            <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
