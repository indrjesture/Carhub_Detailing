"use client";

import { motion } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Star, Quote, CheckCircle2, ExternalLink, MapPin, MessageSquare } from "lucide-react";
import { cn } from "@/lib/utils";
import { GoogleMap } from "@/components/ui/GoogleMap";

const testimonials = [
  {
    name: "Josh McCann",
    rating: 5,
    text: "Car came out looking brand new. Will go again. The level of care and precision is unmatched.",
    date: "2 days ago",
    verified: true
  },
  {
    name: "Boyan Chavdarov",
    rating: 5,
    text: "Excellent service and a truly professional approach. My car has never looked better. Highly recommend to everyone in Cork.",
    date: "5 days ago",
    verified: true
  },
  {
    name: "mishky_",
    rating: 5,
    text: "Brought my car to Carhub's for a full inside and out valet, as well as a polish and wax coating. Professionalism was outstanding from start to finish, and the car came out fantastic! Great value, highly recommend!!",
    date: "6 days ago",
    verified: true
  },
  {
    name: "Jo Twomey",
    rating: 5,
    text: "Got my car washed and cleaned today at short notice. The team pulled out all the stops and did a fantastic job. Truly impressive service.",
    date: "6 days ago",
    verified: true
  },
  {
    name: "Simona R.",
    rating: 5,
    text: "Highly recommended, lovely and reliable guy. The car was spotless and the attention to detail in the interior was impressive.",
    date: "1 week ago",
    verified: true
  },
  {
    name: "Daniel Wellman",
    rating: 5,
    text: "Professional Job! Just did a headlights restoration and polish. The clarity is like new again. Class service 👌🔥",
    date: "1 week ago",
    verified: true
  },
  {
    name: "Anna O Neill",
    rating: 5,
    text: "Needed a valet done for my NCT and only had an hour's notice. Carhub and the team were incredible—they fit me in and did an amazing job inside and out. Passed the NCT with flying colors. Can't recommend them enough for their speed and quality.",
    date: "3 months ago",
    verified: true
  },
  {
    name: "Emma McCarthy",
    rating: 5,
    text: "Used Carhub's to deep clean my car which was in a bad way after dog hair and baby spills. I was amazed when I got it back, it was as good as new! Not a trace of dog hair and smells fantastic. Carhub was so professional and easy to deal with. Will definitely be a returning customer.",
    date: "6 months ago",
    verified: true
  },
  {
    name: "Niamh Lehane",
    rating: 5,
    text: "Superb service. What I love most is how honest they are—they never overcharge or try to add extras you don't need. The car was spotless and the price was very reasonable. Highly recommended!",
    date: "9 months ago",
    verified: true
  },
  {
    name: "Jim Casey",
    rating: 5,
    text: "I asked the lads in Carhub's to do a full valet at short notice, and to be fair to them, they pulled the stops out and did a great job inside and out. I'll be back again and would highly recommend them.",
    date: "11 months ago",
    verified: true
  },
  {
    name: "The Viaduct Restaurant",
    rating: 5,
    text: "What a great experience! Professionals through and through. Our 'green' van was brought back to life by Carhub and the team. Highly recommend for any business fleet or personal vehicle.",
    date: "1 month ago",
    verified: true
  },
  {
    name: "Emma Jane Noonan",
    rating: 5,
    text: "I destroyed my car when i slipt fuel in it. Carhub washed my carpet so many times to ensure the smell was out. My car also had tar moss on it, so i went with a full valet. I was thoroughly impressed. The car was spotless inside and out.",
    date: "1 year ago",
    verified: true
  },
  {
    name: "Oisin OLeary",
    rating: 5,
    text: "Brought my car in for a full body compound polish and the results were beyond my expectations. The paint depth and shine are incredible. These guys are masters of their craft. If you care about your car, this is the only place in Cork to go.",
    date: "1 year ago",
    verified: true
  },
  {
    name: "Ebin Saj",
    rating: 5,
    text: "Just had my car valeted by Carhub’s A-Z Car Valeting and I couldn’t be happier! The attention to detail was spot on—my car looks and smells brand new inside and out. Carhub was punctual, professional, and clearly takes pride in his work.",
    date: "1 year ago",
    verified: true
  },
  {
    name: "James Forrest",
    rating: 5,
    text: "Great service, a bit of a hidden gem just off main street Ballincollig. Carhub is a gentleman and did a fantastic job. It's like a new car again. I'll definitely be back.",
    date: "1 year ago",
    verified: true
  },
  {
    name: "Darren Egan",
    rating: 5,
    text: "I have a 2012 car. I left it with Carhub for a day and it is now in showroom condition. Would highly recommend to anyone looking for professional detailing.",
    date: "2 years ago",
    verified: true
  },
  {
    name: "Thomas George Elavumparayil",
    rating: 5,
    text: "I Went there for valeting my 2008 yaris. I wanted a full service with seat washing and vaccuming and washing the car properly. It was really a great job. He did it very well. I was really happy with the work.",
    date: "3 years ago",
    verified: true
  }
];

export default function TestimonialsPage() {
  const googleMapsUrl = "https://maps.app.goo.gl/eW2BeTTW3J945Ath7";

  return (
    <main className="min-h-screen bg-black text-white selection:bg-primary selection:text-black">
      <Navbar />

      <section className="relative pt-48 pb-24 overflow-hidden">
        {/* Background Decorative Elements */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1200px] h-[800px] bg-primary/5 blur-[180px] rounded-full -z-10" />
        
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="text-center max-w-4xl mx-auto mb-24">
             <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="inline-block px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-bold uppercase tracking-[0.3em] mb-6"
              >
                100+ Verified Customer Stories
              </motion.div>
             <motion.h1 
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               className="text-5xl md:text-8xl font-bold tracking-tighter mb-8 leading-[0.9]"
             >
              Trusted by <br />
              <span className="text-primary italic">Car Enthusiasts.</span>
             </motion.h1>
             <motion.p 
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: 0.1 }}
               className="text-xl text-white/50 leading-relaxed max-w-2xl mx-auto"
             >
              Explore the experiences of hundreds of drivers who trust Carhub Detailing for surgical precision and absolute automotive perfection in Ballincollig.
             </motion.p>

             <motion.div
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: 0.2 }}
               className="mt-12 flex flex-wrap items-center justify-center gap-6"
             >
                <div className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-white/5 border border-white/10">
                   <div className="flex text-primary">
                      {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                   </div>
                   <span className="text-sm font-bold tracking-widest text-white/80">4.9/5 GOOGLE RATING</span>
                </div>
                <div className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-white/5 border border-white/10">
                   <MessageSquare size={16} className="text-primary" />
                   <span className="text-sm font-bold tracking-widest text-white/80">106+ TESTIMONIALS</span>
                </div>
             </motion.div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((item, i) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group relative"
              >
                <div className="h-full p-8 md:p-10 rounded-[2.5rem] bg-white/[0.03] backdrop-blur-3xl border border-white/10 group-hover:border-primary/30 transition-all duration-500 relative overflow-hidden flex flex-col">
                  <Quote className="absolute -top-4 -right-4 text-white/[0.03] w-32 h-32 rotate-12" />
                  
                  <div className="flex items-center gap-2 mb-6">
                    {[...Array(item.rating)].map((_, i) => (
                      <Star key={i} size={14} fill="currentColor" className="text-primary" />
                    ))}
                  </div>

                  <p className="text-white/70 text-lg leading-relaxed mb-8 flex-grow italic font-light">
                    "{item.text}"
                  </p>

                  <div className="flex items-center gap-4 mt-auto pt-8 border-t border-white/5">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary/80 to-primary flex items-center justify-center text-black font-black text-lg shadow-[0_0_20px_rgba(0,163,255,0.3)]">
                      {item.name.charAt(0)}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="font-bold text-white tracking-tight">{item.name}</p>
                        {item.verified && (
                          <div className="flex items-center gap-1 text-primary text-[10px] font-bold uppercase tracking-widest">
                             <CheckCircle2 size={12} />
                          </div>
                        )}
                      </div>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-white/30">{item.date} • Verified Visit</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}

            {/* Much More Testimonials Card */}
            <motion.a
              href={googleMapsUrl}
              target="_blank"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="group flex"
            >
               <div className="h-full w-full p-8 md:p-10 rounded-[2.5rem] bg-primary/5 border border-primary/20 hover:bg-primary/10 transition-all duration-500 flex flex-col items-center justify-center text-center gap-6 group">
                  <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center text-primary group-hover:scale-110 transition-transform duration-500">
                     <Star size={32} />
                  </div>
                  <h3 className="text-2xl font-bold text-white tracking-tight">Much more <br /> <span className="text-primary italic">testimonials...</span></h3>
                  <p className="text-white/40 text-sm">We have over 100+ five-star reviews from customers all over Cork.</p>
                  <div className="flex items-center gap-2 text-primary font-bold uppercase tracking-[0.2em] text-xs mt-4 group-hover:gap-4 transition-all">
                     View All on Google Maps <ExternalLink size={14} />
                  </div>
               </div>
            </motion.a>
          </div>

          {/* Location Focus CTA */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-32 p-12 md:p-20 rounded-[3rem] bg-white/[0.03] border border-white/10 text-center relative overflow-hidden"
          >
             <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
             <div className="flex justify-center mb-10">
                <div className="w-20 h-20 rounded-3xl bg-primary/10 flex items-center justify-center text-primary border border-primary/20">
                   <MapPin size={40} />
                </div>
             </div>
             <h2 className="text-3xl md:text-6xl font-bold tracking-tighter mb-8 text-white">Serving the <span className="text-primary">Cork Community</span></h2>
             <p className="text-white/50 text-xl max-w-2xl mx-auto mb-12 font-light">
               Located in the heart of Ballincollig, we are proud to be the trusted choice for premium automotive care in the region.
             </p>
             <div className="mb-16 max-w-4xl mx-auto">
                <GoogleMap />
             </div>
             <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                <a
                  href="/contact"
                  className="w-full sm:w-auto px-12 h-16 rounded-2xl bg-primary text-black font-black uppercase tracking-[0.2em] text-[10px] flex items-center justify-center hover:bg-white transition-all duration-500 shadow-[0_20px_40px_rgba(0,163,255,0.2)]"
                >
                  Book Your Visit
                </a>
                <a
                  href={googleMapsUrl}
                  target="_blank"
                  className="w-full sm:w-auto px-12 h-16 rounded-2xl bg-white/5 border border-white/10 text-white font-black uppercase tracking-[0.2em] text-[10px] flex items-center justify-center hover:bg-white hover:text-black transition-all duration-500"
                >
                  Read 100+ More
                </a>
             </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
