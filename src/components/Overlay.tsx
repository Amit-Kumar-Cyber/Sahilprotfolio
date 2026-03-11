"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";

const Overlay = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Section 1 Fade (0% - 20%)
  const opacity1 = useTransform(scrollYProgress, [0, 0.1, 0.2], [0, 1, 0]);
  const y1 = useTransform(scrollYProgress, [0, 0.2], [50, -50]);

  // Section 2 Fade (30% - 50%)
  const opacity2 = useTransform(scrollYProgress, [0.25, 0.35, 0.45], [0, 1, 0]);
  const y2 = useTransform(scrollYProgress, [0.25, 0.5], [50, -50]);

  // Section 3 Fade (60% - 80%)
  const opacity3 = useTransform(scrollYProgress, [0.55, 0.65, 0.75], [0, 1, 0]);
  const y3 = useTransform(scrollYProgress, [0.55, 0.8], [50, -50]);

  const clipPath = useTransform(scrollYProgress, [0, 0.15], ["inset(100% 0 0 0)", "inset(0% 0 0 0)"]);

  return (
    <div ref={containerRef} className="absolute inset-0 pointer-events-none z-10 h-[500vh]">
      <div className="sticky top-0 h-screen w-full flex flex-col items-center justify-center px-10 md:px-20">
        
        {/* Section 1 */}
        <motion.div
          style={{ opacity: opacity1, y: y1 }}
          className="absolute inset-0 flex items-center justify-center"
        >
          <div className="relative">
            <svg 
              viewBox="0 0 400 120" 
              className="w-[80vw] md:w-[60vw] h-auto font-black"
            >
              <motion.text
                x="50%"
                y="50%"
                textAnchor="middle"
                dominantBaseline="middle"
                className="fill-none stroke-white stroke-[0.5] text-[100px] tracking-[-0.05em] uppercase"
                initial={{ strokeDashoffset: 1000 }}
                animate={{ strokeDashoffset: 0 }}
                transition={{ duration: 2, ease: "easeInOut" }}
                style={{ strokeDasharray: 1000 }}
              >
                SAHIL
              </motion.text>
              <motion.text
                x="50%"
                y="50%"
                textAnchor="middle"
                dominantBaseline="middle"
                className="fill-white text-[100px] tracking-[-0.05em] uppercase"
                style={{ 
                  clipPath: clipPath as any
                }}
              >
                SAHIL
              </motion.text>
            </svg>
            <motion.p 
              style={{ opacity: useTransform(scrollYProgress, [0.1, 0.2], [0, 1]) }}
              className="text-center text-zinc-500 uppercase tracking-[0.4em] text-xs md:text-sm mt-4 font-light"
            >
              Creative Developer
            </motion.p>
          </div>
        </motion.div>

        {/* Section 2 */}
        <motion.div
          style={{ opacity: opacity2, y: y2 }}
          className="absolute left-10 md:left-20 text-left max-w-xl"
        >
          <h2 className="text-4xl md:text-6xl font-medium tracking-tight text-white leading-tight">
            I BUILD DIGITAL <br />
            EXPERIENCES.
          </h2>
          <p className="mt-4 text-zinc-400 text-lg md:text-xl font-light">
            Focusing on performance and high-end aesthetics.
          </p>
        </motion.div>

        {/* Section 3 */}
        <motion.div
          style={{ opacity: opacity3, y: y3 }}
          className="absolute right-10 md:right-20 text-right max-w-xl"
        >
          <h2 className="text-4xl md:text-6xl font-medium tracking-tight text-white leading-tight">
            BRIDGING DESIGN <br />
            AND ENGINEERING.
          </h2>
          <p className="mt-4 text-zinc-400 text-lg md:text-xl font-light">
            VFX-grade interactions in the browser.
          </p>
        </motion.div>

      </div>
    </div>
  );
};

export default Overlay;
