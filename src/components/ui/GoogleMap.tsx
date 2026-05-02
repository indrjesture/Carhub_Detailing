"use client";

import { motion } from "framer-motion";

export function GoogleMap() {
  // Google Maps Embed URL for Carhub Detailing
  const mapEmbedUrl = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d9850.274647190821!2d-8.5906219!3d51.8870857!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x484493694b906531%3A0xe844ecec779b7817!2sCarhub%20Detailing%20(Professional%20Detailing%20and%20Valets)!5e0!3m2!1sen!2sin!4v1777682710248!5m2!1sen!2sin";

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      className="w-full aspect-[16/9] md:aspect-[21/9] rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl relative group"
    >
      <iframe
        src={mapEmbedUrl}
        width="100%"
        height="100%"
        style={{ border: 0 }}
        allowFullScreen={true}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="grayscale invert brightness-[0.8] contrast-[1.2] group-hover:grayscale-0 group-hover:invert-0 group-hover:brightness-100 transition-all duration-1000"
      ></iframe>
      
      {/* Overlay to catch clicks and show brand feel */}
      <div className="absolute inset-0 pointer-events-none border-[12px] border-black/20 rounded-[2rem]"></div>
    </motion.div>
  );
}
