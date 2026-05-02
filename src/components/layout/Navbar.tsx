"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Menu, X, ChevronDown, Phone, MapPin, Instagram, Facebook } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const services = [
    { name: "Full Detailing", href: "/services/detailing" },
    { name: "Ceramic Coatings", href: "/services/ceramic-coating" },
    { name: "Paint Correction", href: "/services/paint-correction" },
    { name: "Headlight Restoration", href: "/services/headlight-restoration" },
    { name: "Interior & Exterior", href: "/services/interior-exterior" },
    { name: "Car Wash & Waxing", href: "/services/wash-wax" },
  ];

  const navLinks = [
    { name: "About", href: "/about" },
    { name: "Gallery", href: "/gallery" },
    { name: "Blog", href: "/blog" },
    { name: "Testimonials", href: "/testimonials" },
  ];

  return (
    <header className="fixed top-0 w-full z-50 transition-all duration-500">
      {/* Top Info Bar - Hidden on scroll */}
      <div 
        className={cn(
          "bg-black border-b border-white/10 py-2.5 transition-all duration-500 overflow-hidden",
          scrolled ? "h-0 opacity-0" : "h-11 opacity-100"
        )}
      >
        <div className="container mx-auto px-4 md:px-6 flex justify-between items-center text-[11px] md:text-[13px] font-bold uppercase tracking-[0.2em] text-white/60">
           <div className="flex items-center gap-6">
              <span className="flex items-center gap-2 hover:text-primary transition-colors cursor-default">
                 <MapPin size={12} className="text-primary" /> Ballincollig, Cork, P31 DT44
              </span>
              <a href="tel:+353858206301" className="flex items-center gap-2 hover:text-primary transition-colors">
                 <Phone size={12} className="text-primary" /> +353 85 820 6301
              </a>
           </div>
           <div className="hidden md:flex items-center gap-4">
              <Link href="#" className="hover:text-primary transition-colors"><Instagram size={14} /></Link>
              <Link href="#" className="hover:text-primary transition-colors"><Facebook size={14} /></Link>
           </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div 
        className={cn(
          "w-full transition-all duration-500",
          scrolled 
            ? "py-3 bg-black/80 backdrop-blur-xl border-b border-white/10 shadow-2xl" 
            : "py-6 bg-transparent"
        )}
      >
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 group relative z-10">
              <Image
                src="/carhub-logo.png"
                alt="Carhub Detailing Logo"
                width={180}
                height={60}
                className={cn(
                  "w-auto transition-all duration-500",
                  scrolled ? "h-10" : "h-14"
                )}
                priority
              />
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex gap-10 items-center">
              <Link href="/" className="text-[12px] font-bold uppercase tracking-[0.2em] text-white/80 hover:text-primary transition-all">
                Home
              </Link>
              
              {/* Services Dropdown */}
              <div 
                className="relative group"
                onMouseEnter={() => setServicesOpen(true)}
                onMouseLeave={() => setServicesOpen(false)}
              >
                <button className="flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.2em] text-white/80 hover:text-primary transition-all">
                  Services <ChevronDown size={14} className={cn("transition-transform duration-300", servicesOpen && "rotate-180")} />
                </button>
                
                <AnimatePresence>
                  {servicesOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 15, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      transition={{ duration: 0.2, ease: "easeOut" }}
                      className="absolute top-full left-0 pt-4 w-72 z-50"
                    >
                      <div className="bg-black/95 backdrop-blur-2xl border border-white/10 rounded-2xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)] py-3 p-1">
                        {services.map((service) => (
                          <Link
                            key={service.name}
                            href={service.href}
                            className="flex items-center justify-between group/item px-4 py-3.5 text-[10px] font-bold uppercase tracking-[0.1em] text-white/50 hover:text-black hover:bg-primary rounded-xl transition-all"
                          >
                            {service.name}
                            <span className="opacity-0 group-hover/item:opacity-100 transition-opacity">→</span>
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-[12px] font-bold uppercase tracking-[0.2em] text-white/80 hover:text-primary transition-all"
                >
                  {link.name}
                </Link>
              ))}
            </nav>

            {/* Right Side Actions */}
            <div className="flex items-center gap-4 relative z-10">
               {/* Phone Number (Visible on desktop when scrolled) */}
               <a 
                href="tel:+353858206301" 
                className={cn(
                  "hidden xl:flex items-center gap-2 text-[11px] font-bold text-primary tracking-widest transition-all duration-500 mr-4",
                  scrolled ? "opacity-100 translate-x-0" : "opacity-0 translate-x-4 pointer-events-none"
                )}
               >
                 <Phone size={14} /> CALL NOW
               </a>

               <Link
                href="/contact"
                className={cn(
                  buttonVariants({ size: "sm" }),
                  "rounded-full px-8 bg-primary text-primary-foreground hover:bg-white hover:text-black font-black uppercase tracking-tighter text-xs transition-all duration-500 shadow-primary/30 hover:shadow-primary/50 group"
                )}
              >
                Book Now <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
              </Link>

              {/* Mobile Toggle */}
              <button
                className="lg:hidden w-10 h-10 flex items-center justify-center text-white bg-white/5 rounded-full border border-white/10"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-md z-[60] lg:hidden"
              onClick={() => setMobileMenuOpen(false)}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="fixed top-0 right-0 bottom-0 w-[85%] sm:w-[400px] z-[70] bg-black border-l border-white/10 flex flex-col lg:hidden"
            >
              <div className="flex items-center justify-between p-8 border-b border-white/5">
                <Link href="/" onClick={() => setMobileMenuOpen(false)}>
                  <Image src="/carhub-logo.png" alt="Carhub" width={100} height={40} className="h-8 w-auto" />
                </Link>
                <button
                  className="w-12 h-12 flex items-center justify-center text-white bg-white/5 rounded-full border border-white/10"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <X size={24} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto py-10 px-8">
                <nav className="flex flex-col gap-10">
                  <div className="space-y-6">
                    <p className="text-primary text-[10px] font-black uppercase tracking-[0.3em] ml-1">Main Navigation</p>
                    <div className="flex flex-col gap-4">
                      <Link
                        href="/"
                        className="text-4xl font-bold tracking-tighter hover:text-primary transition-colors"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        Home
                      </Link>
                      {navLinks.map((link) => (
                        <Link
                          key={link.name}
                          href={link.href}
                          className="text-4xl font-bold tracking-tighter hover:text-primary transition-colors"
                          onClick={() => setMobileMenuOpen(false)}
                        >
                          {link.name}
                        </Link>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-6">
                    <p className="text-primary text-[10px] font-black uppercase tracking-[0.3em] ml-1">Our Services</p>
                    <div className="grid gap-3">
                      {services.map((service) => (
                        <Link
                          key={service.name}
                          href={service.href}
                          className="text-lg font-medium text-white/40 hover:text-white transition-colors py-1 flex items-center justify-between group"
                          onClick={() => setMobileMenuOpen(false)}
                        >
                          {service.name}
                          <span className="opacity-0 group-hover:opacity-100 transition-opacity">→</span>
                        </Link>
                      ))}
                    </div>
                  </div>
                </nav>
              </div>

              <div className="p-8 border-t border-white/5 bg-white/[0.02]">
                <a href="tel:+353858206301" className="flex items-center gap-4 text-xl font-bold text-white hover:text-primary transition-colors mb-2">
                  <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                    <Phone size={18} className="text-primary" />
                  </div>
                  +353 85 820 6301
                </a>
                <p className="text-white/30 text-xs font-bold uppercase tracking-widest pl-14">Ballincollig, Cork, P31 DT44</p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
