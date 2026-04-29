import Link from "next/link";
import { Mail, Globe, MapPin, Phone, MessageCircle } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-black border-t border-white/10 py-12 md:py-16">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold tracking-tighter uppercase text-white">
              Carhub<span className="text-primary">.</span>
            </h3>
            <p className="text-white/60 max-w-xs text-sm leading-relaxed">
              Premium car detailing and valeting services dedicated to giving your vehicle a flawless, showroom finish.
            </p>
            <div className="flex items-center gap-4 pt-2">
              <a href="#" className="text-white/40 hover:text-white transition-colors">
                <Globe size={20} />
              </a>
              <a href="#" className="text-white/40 hover:text-white transition-colors">
                <Mail size={20} />
              </a>
            </div>
          </div>

          {/* Contact Details */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-white">Contact Us</h4>
            <ul className="space-y-3 text-sm text-white/60">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-primary shrink-0 mt-0.5" />
                <span>Ballincollig, Cork, Ireland</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-primary shrink-0" />
                <span>+353 (0) 80 000 0000</span> {/* Placeholder phone */}
              </li>
              <li>
                <a
                  href="https://wa.me/353800000000"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-green-500 hover:text-green-400 font-medium transition-colors mt-2"
                >
                  <MessageCircle size={18} />
                  Chat on WhatsApp
                </a>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-white">Quick Links</h4>
            <ul className="space-y-2 text-sm text-white/60">
              <li>
                <Link href="#gallery" className="hover:text-white transition-colors">
                  Before & After Gallery
                </Link>
              </li>
              <li>
                <Link href="#services" className="hover:text-white transition-colors">
                  Service Packages
                </Link>
              </li>
              <li>
                <Link href="#reviews" className="hover:text-white transition-colors">
                  Client Reviews
                </Link>
              </li>
              <li>
                <Link href="#contact" className="hover:text-white transition-colors">
                  Book an Appointment
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/40">
          <p>© {new Date().getFullYear()} Carhub Detailing. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
