"use client";

import React, { useRef, useState } from "react";
import { motion, useScroll, useTransform, useMotionValue, useSpring } from "framer-motion";
import Image from "next/image";

const TheWipe = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const sliderRef = useRef<HTMLDivElement>(null);
  const [sliderPos, setSliderPos] = useState(50);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-100%"]);

  const handleDrag = (event: any, info: any) => {
    if (sliderRef.current) {
      const rect = sliderRef.current.getBoundingClientRect();
      const pos = ((info.point.x - rect.left) / rect.width) * 100;
      setSliderPos(Math.min(Math.max(pos, 0), 100));
    }
  };

  return (
    <section ref={containerRef} className="relative h-[300vh] bg-[#121212]">
      <div className="sticky top-0 h-screen w-full flex items-center overflow-hidden">
        <motion.div style={{ x }} className="flex gap-20 px-20">
          
          {/* Section Info */}
          <div className="flex-shrink-0 w-[400px] flex flex-col justify-center">
            <h2 className="text-zinc-500 uppercase tracking-[0.4em] text-xs mb-4">Section 04</h2>
            <h3 className="text-5xl font-bold text-white tracking-tighter mb-8 leading-tight">
              THE <span className="text-zinc-600 block italic">HORIZONTAL</span> WIPE.
            </h3>
            <p className="text-zinc-400 font-light leading-relaxed">
              Experience the transition from raw wireframe to final cinematic render. Use the slider to reveal the craftsmanship.
            </p>
          </div>

          {/* Slider Component */}
          <div ref={sliderRef} className="flex-shrink-0 w-[80vw] h-[60vh] relative rounded-2xl overflow-hidden border border-white/10 group">
            {/* After Image */}
            <div className="absolute inset-0">
              <Image 
                src="/projects/neon.png" 
                alt="After" 
                fill 
                className="object-cover"
              />
            </div>

            {/* Before Image */}
            <div 
              className="absolute inset-0 z-10 overflow-hidden" 
              style={{ width: `${sliderPos}%` }}
            >
              <Image 
                src="/projects/void.png" 
                alt="Before" 
                fill 
                className="object-cover grayscale"
              />
              <div className="absolute inset-0 bg-black/40 mix-blend-overlay" />
            </div>

            {/* Slider Bar */}
            <motion.div
              drag="x"
              dragConstraints={sliderRef}
              dragElastic={0}
              onDrag={handleDrag}
              style={{ left: `${sliderPos}%` }}
              className="absolute top-0 bottom-0 w-1 bg-white z-20 cursor-ew-resize flex items-center justify-center -translate-x-1/2"
            >
              <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-2xl">
                <div className="flex gap-1">
                  <div className="w-1 h-3 bg-zinc-800 rounded-full" />
                  <div className="w-1 h-3 bg-zinc-800 rounded-full" />
                </div>
              </div>
            </motion.div>

            {/* Labels */}
            <div className="absolute bottom-6 left-6 z-20 text-[10px] uppercase tracking-widest bg-black/50 backdrop-blur px-3 py-1 rounded text-white/70">
              Raw Wireframe
            </div>
            <div className="absolute bottom-6 right-6 z-20 text-[10px] uppercase tracking-widest bg-white/20 backdrop-blur px-3 py-1 rounded text-white">
              Final Render
            </div>
          </div>

          {/* Extra Content */}
          <div className="flex-shrink-0 w-[400px] flex flex-col justify-center">
            <h3 className="text-3xl font-medium text-white tracking-tight mb-4">Precision Compositing.</h3>
            <p className="text-zinc-500 font-light leading-relaxed">
              Every node, every tracking point, and every pixel is calculated for maximum impact.
            </p>
          </div>

        </motion.div>
      </div>
    </section>
  );
};

export default TheWipe;
