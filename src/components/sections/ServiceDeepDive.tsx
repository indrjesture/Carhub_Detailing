"use client";

import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const services = [
  {
    id: "item-1",
    title: "Ceramic Coating Technology",
    content: "Our ceramic coatings are liquid nanopolymer treatments that chemically bond with your vehicle's factory paint. This creates a semi-permanent layer of protection that repels water, prevents oxidation, and provides a 'permanent' wax-like shine that lasts for years, not weeks."
  },
  {
    id: "item-2",
    title: "Multi-Stage Paint Correction",
    content: "We use precision machine polishing to remove swirl marks, light scratches, and oxidation. This isn't just 'buffing'; it's a scientific approach to leveling the clear coat to reveal perfectly flat, mirror-like reflections."
  },
  {
    id: "item-3",
    title: "Interior Steam Sanitization",
    content: "Going beyond vacuuming, we use high-temperature steam to neutralize bacteria and allergens within fabrics and vents. This process deep-cleans without harsh chemicals, leaving your interior looking and smelling factory-fresh."
  },
  {
    id: "item-4",
    title: "Headlight Restoration",
    content: "Dull, yellowed headlights are a safety hazard and an eyesore. We use a multi-stage sanding and polishing process to remove oxidation, finished with a UV-resistant coating to keep them crystal clear for years."
  },
  {
    id: "item-5",
    title: "Engine Bay Restoration",
    content: "A clean engine runs cooler and lasts longer. We safely degrease and steam-clean the engine compartment, finishing with a factory-look dressing that protects rubber and plastic components from cracking."
  }
];

export function ServiceDeepDive() {
  return (
    <section className="py-24 bg-black">
      <div className="container mx-auto px-4 md:px-6 max-w-4xl">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold text-white mb-4 uppercase tracking-tight"
          >
            The <span className="text-primary">Science</span> of Detailing
          </motion.h2>
          <p className="text-white/60">Professional results require more than just a bucket and sponge.</p>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <Accordion className="w-full space-y-4">
            {services.map((service) => (
              <AccordionItem key={service.id} value={service.id} className="border-white/10 bg-[#0f0f0f] px-6 rounded-2xl overflow-hidden">
                <AccordionTrigger className="text-white hover:text-primary transition-colors text-lg md:text-xl py-6 font-bold uppercase tracking-tight text-left">
                  {service.title}
                </AccordionTrigger>
                <AccordionContent className="text-white/60 text-base leading-relaxed pb-6">
                  {service.content}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}
