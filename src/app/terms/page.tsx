"use client";

import { motion } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export default function TermsPage() {
  const sections = [
    {
      title: "1. Acceptance of Terms",
      content: "By accessing and using the services provided by Carhub Detailing, you agree to be bound by these Terms and Conditions. If you do not agree with any part of these terms, you must not use our services."
    },
    {
      title: "2. Booking and Cancellations",
      content: "All bookings are subject to availability. We require at least 24 hours notice for any cancellations or rescheduling. Failure to provide sufficient notice may result in a cancellation fee or forfeiture of any deposit paid."
    },
    {
      title: "3. Service Quality",
      content: "While we strive for perfection, results may vary depending on the initial condition of the vehicle. We will discuss realistic expectations with you prior to starting any work. Carhub Detailing is not responsible for pre-existing damage, paint defects, or mechanical issues."
    },
    {
      title: "4. Payment Terms",
      content: "Payment is due upon completion of the service unless otherwise agreed. We accept cash, card, and digital payments. All prices are subject to change based on the specific requirements or size of the vehicle."
    },
    {
      title: "5. Liability",
      content: "Carhub Detailing carries comprehensive insurance. However, we are not liable for any items left in the vehicle. Please remove all personal belongings before your appointment. Our liability is limited to the cost of the service provided."
    },
    {
      title: "6. Changes to Terms",
      content: "We reserve the right to modify these terms at any time. Your continued use of our services after any changes indicates your acceptance of the new terms."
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
              Terms of <span className="text-primary">Service.</span>
            </h1>
            <p className="text-xl text-white/50 leading-relaxed">
              Legal agreements and operational standards for Carhub Detailing services in Ballincollig.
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
              Last Updated: May 2026. For specific legal inquiries, please contact us at info@carhubsdetailing.ie
            </p>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
