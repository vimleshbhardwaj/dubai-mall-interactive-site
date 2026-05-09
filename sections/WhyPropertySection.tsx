"use client";
import React from "react";
import { motion } from "framer-motion";

const stats = [
  { label: "Annual Visitors", value: "100M+" },
  { label: "Retail Outlets", value: "1,200+" },
  { label: "Luxury Brands", value: "200+" },
  { label: "Total Area (sq ft)", value: "12M+" },
];

export default function WhyPropertySection() {
  return (
    <section id="why-property" className="relative min-h-screen py-32 bg-background flex flex-col justify-center">
      <div className="container mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-20"
        >
          <h2 className="text-4xl md:text-6xl font-light text-white uppercase mb-6 tracking-wide">
            Why <span className="font-serif italic">This Property</span>
          </h2>
          <div className="w-24 h-[1px] bg-gold-500 mb-8" />
          <p className="text-xl md:text-2xl text-white/70 max-w-3xl font-light leading-relaxed">
            Commercially unmatched. Strategically located. We don't just capture foot traffic; we curate a global destination where high-net-worth tourism meets unparalleled retail performance.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: idx * 0.1 }}
              className="p-8 border border-white/10 bg-white/5 hover:bg-white/10 transition-colors group"
            >
              <div className="text-5xl md:text-6xl font-light text-gold-500 mb-4 group-hover:scale-105 transition-transform origin-left">
                {stat.value}
              </div>
              <div className="text-sm tracking-widest text-white/50 uppercase">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
