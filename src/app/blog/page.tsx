"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Calendar, User, ArrowRight } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";

export default function BlogPage() {
  const posts = [
    {
      title: "Ceramic Coating vs. PPF: Which is right for you?",
      excerpt: "Understanding the key differences between chemical protection and physical film barriers to choose the best defense for your car.",
      date: "May 1, 2024",
      author: "Carhub Detailing Team",
      image: "/blog-header.png",
      href: "/blog/ceramic-vs-ppf",
      category: "Education",
    },
    {
      title: "The Science of Graphene: Beyond Ceramic",
      excerpt: "Graphene is the latest evolution in paint protection. Learn how this carbon-based technology outperforms traditional coatings.",
      date: "May 5, 2024",
      author: "Carhub Detailing Team",
      image: "/service-graphene.png",
      href: "/blog/graphene-evolution",
      category: "Technology",
    },
    {
      title: "Paint Correction: Restoring the Mirror Finish",
      excerpt: "Is your paint looking dull? Our deep dive into the world of machine polishing and multi-stage paint correction.",
      date: "May 10, 2024",
      author: "Carhub Detailing Team",
      image: "/blog-polishing.png",
      href: "/blog/paint-correction-guide",
      category: "Correction",
    },
    {
      title: "Why You Should Never Use a Brush Car Wash",
      excerpt: "The hidden dangers of automatic car washes and how they can cause permanent swirl marks and micro-marring on your paint.",
      date: "April 25, 2024",
      author: "Carhub Detailing Team",
      image: "/hero-bg.png",
      href: "/blog/car-wash-danger",
      category: "Maintenance",
    },
    {
      title: "Interior Detailing: More Than Just a Vacuum",
      excerpt: "Why professional interior detailing is essential for hygiene and preserving your vehicle's luxury materials.",
      date: "April 20, 2024",
      author: "Carhub Detailing Team",
      image: "/blog-interior.png",
      href: "/blog/interior-detailing-hygiene",
      category: "Interior",
    },
    {
      title: "How to Maintain Your Ceramic Coating",
      excerpt: "Top tips and recommended products to keep your ceramic coating performing at its peak for years to come.",
      date: "April 18, 2024",
      author: "Carhub Detailing Team",
      image: "/service-ceramic.png",
      href: "/blog/coating-maintenance",
      category: "Guide",
    },
    {
      title: "Winter Protection: Shielding from Road Salt",
      excerpt: "The harsh Irish winter can destroy your paint and chassis. Learn how to shield your car from salt and corrosion.",
      date: "April 10, 2024",
      author: "Carhub Detailing Team",
      image: "/blog-winter.png",
      href: "/blog/winter-protection",
      category: "Weather",
    },
    {
      title: "Selling Your Car? Detailing Increases Resale Value",
      excerpt: "Professional detailing is an investment that pays off. Learn how our pre-sale prep can increase your car's value.",
      date: "April 2, 2024",
      author: "Carhub Detailing Team",
      image: "/blog-resale.png",
      href: "/blog/resale-value-tips",
      category: "ROI",
    },
  ];

  return (
    <main className="min-h-screen bg-black text-white">
      <Navbar />

      {/* Hero */}
      <section className="relative pt-48 pb-20 overflow-hidden border-b border-white/10">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl">
             <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6">
              Detailing <span className="text-primary">Journal.</span>
             </h1>
             <p className="text-lg md:text-xl text-white/50 leading-relaxed">
              Expert advice, technical guides, and the latest news from the world of professional automotive care.
             </p>
          </div>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
            {posts.map((post, i) => (
              <motion.article
                key={post.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="group flex flex-col h-full"
              >
                <Link href={post.href} className="block relative aspect-[16/10] rounded-2xl overflow-hidden mb-6 border border-white/10">
                   <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                   />
                   <div className="absolute top-4 left-4 bg-primary text-black text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest">
                     {post.category}
                   </div>
                </Link>
                <div className="flex items-center gap-4 text-xs text-white/40 mb-4 font-bold uppercase tracking-widest">
                   <div className="flex items-center gap-1.5">
                     <Calendar size={12} />
                     {post.date}
                   </div>
                   <div className="flex items-center gap-1.5">
                     <User size={12} />
                     {post.author}
                   </div>
                </div>
                <h3 className="text-2xl font-bold mb-4 group-hover:text-primary transition-colors leading-tight">
                  <Link href={post.href}>{post.title}</Link>
                </h3>
                <p className="text-white/50 text-sm leading-relaxed mb-8 flex-grow">
                  {post.excerpt}
                </p>
                <Link href={post.href} className="inline-flex items-center gap-2 text-primary text-sm font-bold uppercase tracking-widest hover:gap-3 transition-all">
                  Read Article <ArrowRight size={16} />
                </Link>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-24 bg-white/5 border-t border-white/10">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto rounded-3xl p-12 bg-black border border-white/10 text-center relative overflow-hidden">
             <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-50" />
             <div className="relative z-10">
                <h2 className="text-3xl font-bold mb-4">Stay in the Loop</h2>
                <p className="text-white/50 mb-8 max-w-md mx-auto">Get monthly detailing tips and exclusive offers delivered straight to your inbox.</p>
                <form className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
                   <input
                    type="email"
                    placeholder="Enter your email"
                    className="flex-grow h-14 rounded-full bg-white/5 border border-white/10 px-8 text-white focus:outline-none focus:border-primary/50 transition-colors"
                    required
                   />
                   <button type="submit" className={cn(buttonVariants(), "h-14 rounded-full px-10 font-bold")}>
                     Subscribe
                   </button>
                </form>
             </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
