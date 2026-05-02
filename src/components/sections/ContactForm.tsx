"use client";

import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { submitLead } from "@/actions/submitLead";

export function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatusMessage("");
    setIsSuccess(false);

    const formData = new FormData(e.currentTarget);
    const result = await submitLead(formData);

    if (result.success) {
      setIsSuccess(true);
      setStatusMessage(result.message || "");
      formRef.current?.reset();
    } else {
      setStatusMessage(result.error || "An error occurred.");
    }

    setIsSubmitting(false);
  };

  return (
    <section id="contact" className="py-24 bg-[#050505] relative border-t border-white/5">
      <div className="container mx-auto px-4 md:px-6 max-w-4xl">
        <div className="text-center mb-12">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-5xl font-bold text-white mb-4 uppercase tracking-tight"
          >
            Get a <span className="text-primary">Free Quote</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-white/60"
          >
            Fill out the form below to request a quote or book an appointment.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="bg-[#0f0f0f] border border-white/10 rounded-2xl p-8 md:p-12 shadow-2xl relative overflow-hidden"
        >
          {/* subtle gradient glow */}
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-primary/10 rounded-full blur-[100px] pointer-events-none" />

          <form ref={formRef} onSubmit={handleSubmit} className="space-y-6 relative z-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="name" className="text-white/80">Full Name</Label>
                <Input
                  id="name"
                  name="name"
                  required
                  placeholder="John Doe"
                  className="bg-black/50 border-white/10 focus:border-primary text-white h-12"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone" className="text-white/80">Phone Number</Label>
                <Input
                  id="phone"
                  name="phone"
                  required
                  placeholder="08X XXX XXXX"
                  className="bg-black/50 border-white/10 focus:border-primary text-white h-12"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="carModel" className="text-white/80">Car Make & Model</Label>
                <Input
                  id="carModel"
                  name="carModel"
                  required
                  placeholder="e.g., Porsche 911 GT3"
                  className="bg-black/50 border-white/10 focus:border-primary text-white h-12"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="service" className="text-white/80">Service Interested In</Label>
                <select
                  id="service"
                  name="service"
                  required
                  className="flex h-12 w-full rounded-md border border-white/10 bg-black/50 px-3 py-2 text-sm text-white placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent disabled:cursor-not-allowed disabled:opacity-50"
                  defaultValue=""
                >
                  <option value="" disabled className="text-gray-500">Select a Service...</option>
                  <option value="Car Wash & Wax" className="bg-black">Car Wash & Wax</option>
                  <option value="Full Detailing" className="bg-black">Full Detailing</option>
                  <option value="Ceramic Coatings" className="bg-black">Ceramic Coatings</option>
                  <option value="Paint Correction" className="bg-black">Paint Correction</option>
                  <option value="Headlight Restoration" className="bg-black">Headlight Restoration</option>
                  <option value="Interior & Exterior" className="bg-black">Interior & Exterior</option>
                  <option value="Not Sure" className="bg-black">Not Sure / Other</option>
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="message" className="text-white/80">Additional Details (Optional)</Label>
              <Textarea
                id="message"
                name="message"
                placeholder="Tell us anything specific about your vehicle's condition..."
                className="bg-black/50 border-white/10 focus:border-primary text-white min-h-[120px]"
              />
            </div>

            <Button
              type="submit"
              disabled={isSubmitting}
              className="w-full h-14 text-lg font-bold rounded-full bg-white text-black hover:bg-white/90 shadow-[0_0_20px_rgba(255,255,255,0.2)] transition-all"
            >
              {isSubmitting ? "Submitting Request..." : "Request a Quote"}
            </Button>

            {statusMessage && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`p-4 rounded-md text-center font-medium ${
                  isSuccess ? "bg-green-500/10 text-green-400 border border-green-500/20" : "bg-red-500/10 text-red-400 border border-red-500/20"
                }`}
              >
                {statusMessage}
              </motion.div>
            )}
          </form>
        </motion.div>
      </div>
    </section>
  );
}
