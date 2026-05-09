"use client";
import React from "react";
import { motion } from "framer-motion";

const dining = [
  { name: "Michelin Starred", desc: "Global culinary icons.", img: "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?q=80&w=2000&auto=format&fit=crop" },
  { name: "Rooftop Lounges", desc: "Skyline views.", img: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=2000&auto=format&fit=crop" },
  { name: "Café Society", desc: "Artisanal coffee.", img: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=2000&auto=format&fit=crop" }
];

export default function DiningLifestyleSection() {
  return (
    <section id="dining" className="relative min-h-screen bg-black py-32 border-t border-white/5">
      <div className="container mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-24"
        >
          <h2 className="text-4xl md:text-6xl font-light text-white uppercase tracking-widest mb-6">
            Dining & <span className="font-serif italic text-gold-500">Lifestyle</span>
          </h2>
          <div className="w-px h-16 bg-gold-500 mx-auto" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 h-[70vh]">
          {dining.map((item, idx) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: idx * 0.2 }}
              className="relative group overflow-hidden h-full"
            >
              <img src={item.img} alt={item.name} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
              <div className="absolute bottom-10 left-10 right-10 z-10">
                <h3 className="text-3xl md:text-4xl font-light text-white uppercase tracking-wider mb-2 group-hover:text-gold-500 transition-colors">{item.name}</h3>
                <p className="text-white/60 font-light tracking-wide">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
