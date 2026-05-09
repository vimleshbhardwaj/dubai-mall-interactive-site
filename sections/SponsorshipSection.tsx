"use client";
import React from "react";
import { motion } from "framer-motion";

export default function SponsorshipSection() {
  return (
    <section id="sponsorship" className="relative min-h-screen bg-[#050505] py-32 flex items-center justify-center border-t border-white/5">
      <div className="container mx-auto px-6 lg:px-12 text-center max-w-4xl">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-7xl lg:text-8xl font-light text-white uppercase tracking-tighter mb-8"
        >
          A Global <br/>
          <span className="font-serif italic text-gold-500">Activation</span> Platform
        </motion.h2>
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-lg md:text-2xl text-white/50 font-light mb-16 leading-relaxed"
        >
          Product launches, high-fashion shows, and brand activations that reach a massive global audience instantly. Partner with the most iconic destination on earth.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6"
        >
          <button className="px-10 py-5 bg-gold-500 text-black uppercase tracking-widest text-sm font-semibold hover:bg-white transition-colors duration-300">
            Leasing Inquiry
          </button>
          <button className="px-10 py-5 border border-white/20 text-white uppercase tracking-widest text-sm hover:border-gold-500 hover:text-gold-500 transition-colors duration-300">
            Sponsorship & Events
          </button>
        </motion.div>
      </div>
    </section>
  );
}
