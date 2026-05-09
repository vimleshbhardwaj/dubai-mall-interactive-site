"use client";
import React from "react";
import { motion } from "framer-motion";

export default function LuxuryDistrictSection() {
  return (
    <section id="luxury" className="relative min-h-screen w-full bg-[#0a0a0a] flex items-center justify-center overflow-hidden py-32">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-gold-900/10 via-black to-black opacity-60 z-0" />
      
      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <h2 className="text-4xl md:text-6xl lg:text-8xl font-light text-white uppercase tracking-tighter leading-[0.9] mb-8">
              The <br/>
              <span className="font-serif italic text-gold-500">Luxury</span> <br/>
              District
            </h2>
            <div className="w-16 h-[1px] bg-gold-500 mb-8" />
            <p className="text-lg md:text-xl text-white/60 max-w-md font-light leading-relaxed">
              An architectural masterpiece dedicated to haute couture. The world's most prestigious maisons converge in an environment designed for the ultra-high-net-worth consumer.
            </p>
          </motion.div>
          
          <div className="relative h-[600px] w-full group overflow-hidden">
            <motion.img
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              src="https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?q=80&w=2000&auto=format&fit=crop"
              alt="Luxury Boutique"
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-1000" />
          </div>
        </div>
      </div>
    </section>
  );
}
