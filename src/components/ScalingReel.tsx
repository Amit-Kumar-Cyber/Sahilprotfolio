"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const ScalingReel = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const scale = useTransform(scrollYProgress, [0, 0.5], [0.6, 1]);
  const borderRadius = useTransform(scrollYProgress, [0, 0.5], [40, 0]);

  return (
    <section ref={containerRef} className="relative h-[150vh] bg-[#121212] flex items-center justify-center">
      <motion.div
        style={{
          scale,
          borderRadius,
        }}
        className="sticky top-0 h-screen w-full overflow-hidden bg-zinc-900 flex items-center justify-center"
      >
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&q=80&w=2070')] bg-cover bg-center opacity-40 grayscale" />
        
        <div className="relative z-10 text-center px-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="w-24 h-24 rounded-full border border-white/20 flex items-center justify-center mb-8 mx-auto group cursor-pointer hover:bg-white hover:border-white transition-all duration-500"
          >
            <div className="w-0 h-0 border-t-[12px] border-t-transparent border-l-[20px] border-l-white border-b-[12px] border-b-transparent ml-2 group-hover:border-l-black transition-colors" />
          </motion.div>
          <h2 className="text-4xl md:text-7xl font-bold text-white tracking-tighter uppercase">
            THE 2026 REEL
          </h2>
          <p className="text-zinc-400 mt-4 tracking-[0.3em] text-xs uppercase">Click to play experience</p>
        </div>

        {/* Cinematic VFX Overlays */}
        <div className="absolute top-10 left-10 text-[10px] font-mono text-white/20 uppercase tracking-widest">
          Rec [00:42:15:08]
        </div>
        <div className="absolute bottom-10 right-10 text-[10px] font-mono text-white/20 uppercase tracking-widest">
          Resolution: 8K DCI
        </div>
      </motion.div>
    </section>
  );
};

export default ScalingReel;
