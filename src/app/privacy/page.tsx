"use client";

import { motion } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export default function PrivacyPage() {
  const sections = [
    {
      title: "1. Information We Collect",
      content: "We collect information you provide directly to us when you book a service, contact us via our website, or sign up for our newsletter. This includes your name, email address, phone number, and vehicle details."
    },
    {
      title: "2. How We Use Your Data",
      content: "We use your information to process bookings, provide detailing services, send appointment reminders, and occasionally share promotions. We do not sell your personal data to third parties."
    },
    {
      title: "3. Data Storage and Security",
      content: "We implement appropriate security measures to protect your personal information from unauthorized access or disclosure. Your data is stored securely and only accessible by authorized personnel."
    },
    {
      title: "4. Cookies and Tracking",
      content: "Our website may use cookies to improve your browsing experience and analyze site traffic. You can choose to disable cookies in your browser settings, though some site features may be affected."
    },
    {
      title: "5. Your Rights",
      content: "Under GDPR and local Irish laws, you have the right to access, correct, or delete your personal data. Please contact us if you wish to exercise these rights or have concerns about how your data is handled."
    },
    {
      title: "6. Third-Party Links",
      content: "Our website may contain links to external sites (like Google Maps for reviews). We are not responsible for the privacy practices of these third-party websites."
    }
  ];

  return (
    <main className="min-h-screen bg-black text-white selection:bg-primary selection:text-black">
      <Navbar />

      <section className="pt-48 pb-24">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl mb-16"
          >
            <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-8">
              Privacy <span className="text-primary">Policy.</span>
            </h1>
            <p className="text-xl text-white/50 leading-relaxed">
              How Carhub Detailing protects your personal information and respects your digital rights.
            </p>
          </motion.div>

          <div className="max-w-4xl space-y-12">
            {sections.map((section, i) => (
              <motion.div
                key={section.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="group"
              >
                <h2 className="text-xl font-bold text-white mb-4 group-hover:text-primary transition-colors flex items-center gap-4">
                   <span className="w-8 h-px bg-primary/30"></span>
                   {section.title}
                </h2>
                <p className="text-white/60 leading-relaxed pl-12">
                  {section.content}
                </p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="mt-24 p-8 rounded-3xl bg-white/5 border border-white/10 max-w-4xl"
          >
            <p className="text-sm text-white/40 italic">
              Effective Date: May 2026. For privacy concerns, please email info@carhubsdetailing.ie
            </p>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
