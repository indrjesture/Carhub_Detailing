"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { useState } from "react";
import { cn } from "@/lib/utils";

export default function GalleryPage() {
  const [filter, setFilter] = useState("All");

  const categories = ["All", "PPF", "Ceramic", "Interior", "Full Detail"];

  const projects = [
    { title: "Porsche 911 GT3", category: "PPF", image: "/service-ppf.png" },
    { title: "Ferrari 812", category: "Interior", image: "/service-interior.png" },
    { title: "Aston Martin", category: "Ceramic", image: "/service-ceramic.png" },
    { title: "BMW M4", category: "Full Detail", image: "/hero-bg.png" },
    { title: "Studio Shot", category: "Full Detail", image: "/studio-entrance.png" },
    { title: "Team Work", category: "PPF", image: "/about-team.png" },
  ];

  const filteredProjects = filter === "All" ? projects : projects.filter(p => p.category === filter);

  return (
    <main className="min-h-screen bg-black text-white">
      <Navbar />

      <section className="pt-48 pb-20">
        <div className="container mx-auto px-4 md:px-6">
           <div className="max-w-3xl mb-16">
              <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6">
                Our <span className="text-primary">Portfolio.</span>
              </h1>
              <p className="text-lg text-white/50 leading-relaxed">
                A showcase of precision, protection, and perfection. Explore our latest work on some of the world's finest automobiles.
              </p>
           </div>

           {/* Filters */}
           <div className="flex flex-wrap gap-4 mb-12">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={cn(
                    "px-6 py-2 rounded-full border text-sm font-bold uppercase tracking-widest transition-all",
                    filter === cat 
                      ? "bg-primary border-primary text-black" 
                      : "bg-white/5 border-white/10 text-white/50 hover:border-white/30 hover:text-white"
                  )}
                >
                  {cat}
                </button>
              ))}
           </div>

           {/* Grid */}
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProjects.map((project, i) => (
                <motion.div
                  layout
                  key={project.title}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                  className="group relative aspect-[4/5] rounded-3xl overflow-hidden border border-white/10"
                >
                   <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                   />
                   <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                   <div className="absolute bottom-8 left-8 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500">
                      <p className="text-xs font-bold text-primary uppercase tracking-widest mb-2">{project.category}</p>
                      <h3 className="text-2xl font-bold text-white">{project.title}</h3>
                   </div>
                </motion.div>
              ))}
           </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
