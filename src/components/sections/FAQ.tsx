"use client";

import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "How long does a Full Detail take?",
    answer: "A Full Detail typically takes between 4 to 8 hours depending on the size and condition of the vehicle. For Ceramic Coatings, we usually require the vehicle for 24-48 hours to allow for proper curing."
  },
  {
    question: "Do you offer mobile services?",
    answer: "Yes! We have a fully equipped mobile unit that can come to your home or office in Ballincollig and surrounding Cork areas. All we need is access to water and power."
  },
  {
    question: "What is the difference between a wash and a detail?",
    answer: "A wash removes surface dirt. A detail is a deep-clean and restoration process that involves decontamination, machine polishing, and long-term protection of all surfaces (leather, plastic, paint, and glass)."
  },
  {
    question: "Is Ceramic Coating worth the investment?",
    answer: "Absolutely. It protects your paint from bird droppings, UV rays, and minor scratches, while making the car significantly easier to clean. It also helps maintain the resale value of your vehicle."
  },
  {
    question: "How often should I have my car detailed?",
    answer: "For a daily driver, we recommend a thorough detail every 6 months to maintain protection and prevent wear on the interior and exterior surfaces."
  }
];

export function FAQ() {
  return (
    <section className="py-24 bg-[#080808]">
      <div className="container mx-auto px-4 md:px-6 max-w-3xl">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold text-white mb-4 uppercase tracking-tight"
          >
            Common <span className="text-primary">Questions</span>
          </motion.h2>
          <p className="text-white/60">Everything you need to know before booking your appointment.</p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <Accordion className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="border-white/5">
                <AccordionTrigger className="text-white text-left hover:text-primary transition-colors py-6 text-lg font-medium">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-white/50 text-base pb-6">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}
