"use client";
import React, { useRef, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import gsap from "gsap";
import ScrollTrigger from "gsap/dist/ScrollTrigger";

const categories = [
  { name: "Luxury", image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=2000&auto=format&fit=crop" },
  { name: "Fashion", image: "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?q=80&w=2000&auto=format&fit=crop" },
  { name: "Lifestyle", image: "https://images.unsplash.com/photo-1580610363234-7a31b4ab5f23?q=80&w=2000&auto=format&fit=crop" },
  { name: "Beauty", image: "https://images.unsplash.com/photo-1596462502278-27bf85033e5a?q=80&w=2000&auto=format&fit=crop" },
];

export default function RetailExperienceSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    
    if (typeof window !== "undefined") {
      let mm = gsap.matchMedia();
      mm.add("(min-width: 768px)", () => {
        const sections = gsap.utils.toArray(".retail-panel");
        gsap.to(sections, {
          xPercent: -100 * (sections.length - 1),
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            pin: true,
            scrub: 1,
            snap: 1 / (sections.length - 1),
            end: () => "+=" + (containerRef.current?.offsetWidth || 0),
          }
        });
      });
    }
    
    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return (
    <section id="retail" ref={containerRef} className="relative h-screen w-full bg-black overflow-hidden flex flex-col justify-center border-t border-white/5">
      <div className="absolute top-20 left-6 lg:left-12 z-10">
        <h2 className="text-4xl md:text-6xl font-light text-white uppercase tracking-wide">
          Retail <span className="font-serif italic text-gold-500">Experience</span>
        </h2>
      </div>
      
      <div className="flex w-full h-full md:w-[400vw] mt-32 md:mt-0 items-center overflow-x-auto md:overflow-x-visible snap-x snap-mandatory">
        {categories.map((cat, i) => (
          <div key={cat.name} className="retail-panel snap-center w-full md:w-screen h-[60vh] md:h-[70vh] flex-shrink-0 px-6 lg:px-12 flex flex-col justify-center">
            <div className="relative w-full h-full max-w-6xl mx-auto group overflow-hidden">
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/50 transition-all duration-700 z-10" />
              <img src={cat.image} alt={cat.name} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-[1.03]" />
              <div className="absolute bottom-10 left-10 z-20">
                <h3 className="text-5xl md:text-7xl font-light text-white uppercase tracking-widest opacity-90">{cat.name}</h3>
                <div className="w-0 h-[1px] bg-gold-500 mt-6 group-hover:w-full transition-all duration-700 ease-out" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
