"use client";

import React, { useRef, useState } from "react";
import { motion } from "framer-motion";

const MagneticButton = ({ children }: { children: React.ReactNode }) => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const ref = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    const { clientX, clientY } = e;
    const { left, top, width, height } = ref.current!.getBoundingClientRect();
    const x = clientX - (left + width / 2);
    const y = clientY - (top + height / 2);
    setPosition({ x, y });
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.1 }}
      className="relative"
    >
      {children}
    </motion.div>
  );
};

const Contact = () => {
  return (
    <section className="mt-96 py-32 px-6 flex flex-col items-center justify-center bg-[#121212] border-t border-white/5">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        className="text-center"
      >
        <br />
        <h2 className="text-zinc-500 uppercase tracking-[0.4em] text-xs mb-8">Ready to evolve?</h2>
        <h3 className="text-5xl md:text-9xl font-bold text-white tracking-tighter mb-16">
          GET IN <span className="text-zinc-600 italic">TOUCH.</span>
        </h3>

        <MagneticButton>
          <button className="group relative px-12 py-6 rounded-full bg-white text-black text-xl font-medium overflow-hidden transition-transform active:scale-95">
            <span className="relative z-10 mix-blend-difference group-hover:animate-pulse">hello@sahil.dev</span>
            <div className="absolute inset-0 bg-zinc-200 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />

            {/* Glitch Overlay */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 pointer-events-none">
              <div className="absolute inset-0 bg-red-500/20 translate-x-1 group-hover:animate-glitch-1" />
              <div className="absolute inset-0 bg-blue-500/20 -translate-x-1 group-hover:animate-glitch-2" />
            </div>
          </button>
        </MagneticButton>
      </motion.div>

      <footer className="mt-40 w-full max-w-7xl flex flex-col md:flex-row items-center justify-between text-zinc-600 text-[10px] uppercase tracking-[0.2em] font-mono">
        <div>© 2026 Sahil Portfolio. All Rights Reserved.</div>
        <div className="flex gap-8 mt-4 md:mt-0">
          <a href="#" className="hover:text-white transition-colors">Twitter</a>
          <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
          <a href="#" className="hover:text-white transition-colors">Awwwards</a>
        </div>
      </footer>
    </section>
  );
};

export default Contact;
