"use client";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const links = [
  { name: "Home", href: "#hero" },
  { name: "Why Dubai Mall", href: "#why-property" },
  { name: "Retail", href: "#retail" },
  { name: "Luxury District", href: "#luxury" },
  { name: "Dining", href: "#dining" },
  { name: "Entertainment", href: "#entertainment" },
  { name: "Sponsorship", href: "#sponsorship" },
];

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ease-in-out ${
          scrolled ? "bg-black/50 backdrop-blur-md py-4" : "bg-transparent py-6"
        }`}
      >
        <div className="container mx-auto px-6 lg:px-12 flex items-center justify-between">
          <div className="text-xl font-bold tracking-widest text-white uppercase">
            The Dubai Mall
          </div>
          <button
            onClick={() => setIsOpen(true)}
            className="text-white hover:text-gold-500 transition-colors"
          >
            <Menu className="w-8 h-8" />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-50 bg-black flex flex-col justify-center items-center"
          >
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-8 right-8 text-white hover:text-gold-500 transition-colors"
            >
              <X className="w-10 h-10" />
            </button>
            <nav className="flex flex-col space-y-8 text-center">
              {links.map((link, i) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * i, duration: 0.8, ease: "easeOut" }}
                  className="text-4xl md:text-6xl font-light text-white/70 hover:text-white hover:italic transition-all duration-300 uppercase tracking-wider"
                >
                  {link.name}
                </motion.a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
