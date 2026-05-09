"use client";
import React from "react";
import { motion } from "framer-motion";

export default function EntertainmentSection() {
  return (
    <section id="entertainment" className="relative min-h-screen bg-black py-32 overflow-hidden border-t border-white/5">
      <div className="container mx-auto px-6 lg:px-12 z-10 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16 md:w-1/2"
        >
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-light text-white uppercase tracking-tighter mb-6">
            Beyond <span className="font-serif italic text-gold-500">Retail</span>
          </h2>
          <p className="text-xl text-white/60 font-light leading-relaxed">
            We are the world's most visited entertainment destination. From Olympic-sized ice rinks to a massive indoor aquarium, the foot traffic is driven by experiences that transcend shopping.
          </p>
        </motion.div>

        <div className="w-full h-[60vh] relative overflow-hidden group">
          <motion.video
            initial={{ opacity: 0, scale: 1.1 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            autoPlay
            loop
            muted
            playsInline
            poster="https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=2000&auto=format&fit=crop"
            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-[1.02]"
          >
            <source src="https://assets.mixkit.co/videos/preview/mixkit-beautiful-underwater-world-with-many-fishes-11905-large.mp4" type="video/mp4" />
          </motion.video>
          <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors duration-1000" />
          <div className="absolute bottom-10 left-10 max-w-md z-10">
            <h3 className="text-4xl text-white font-light uppercase tracking-widest mb-4">The Aquarium</h3>
            <div className="w-12 h-[1px] bg-gold-500" />
          </div>
        </div>
      </div>
    </section>
  );
}
