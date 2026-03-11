"use client";

import React, { useEffect, useRef, useState, useMemo, useCallback } from "react";
import { useScroll, useTransform, motion, useAnimationFrame } from "framer-motion";
import { useImagePreloader } from "@/hooks/useImagePreloader";

interface ScrollyCanvasProps {
  frameCount: number;
}

const ScrollyCanvas: React.FC<ScrollyCanvasProps> = ({ frameCount }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const lastFrameRef = useRef<number>(-1);

  // Asset Pipeline: High-End Priority Loader
  const pathTemplate = useCallback((i: number) => 
    `/sequence/ezgif-frame-${i.toString().padStart(3, "0")}.png`, 
  []);

  const { images, isLoaded, progress } = useImagePreloader(pathTemplate, frameCount);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Smooth scroll mapping
  const frameIndex = useTransform(scrollYProgress, [0, 1], [0, frameCount - 1]);

  // The Engine: GPU-Accelerated Canvas Rendering
  const renderFrame = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas || !isLoaded) return;

    const context = canvas.getContext("2d", { alpha: false });
    if (!context) return;

    const currentIndex = Math.floor(frameIndex.get());
    if (currentIndex === lastFrameRef.current) return;

    const img = images[currentIndex];
    if (!img) return;

    const { width, height } = canvas;
    const imgRatio = img.width / img.height;
    const canvasRatio = width / height;

    let drawWidth = width;
    let drawHeight = height;
    let offsetX = 0;
    let offsetY = 0;

    if (imgRatio > canvasRatio) {
      drawWidth = height * imgRatio;
      offsetX = (width - drawWidth) / 2;
    } else {
      drawHeight = width / imgRatio;
      offsetY = (height - drawHeight) / 2;
    }

    // Direct GPU Paint
    context.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
    lastFrameRef.current = currentIndex;
  }, [images, isLoaded, frameIndex]);

  // V-Sync Synchronization
  useAnimationFrame(renderFrame);

  // Responsive Resize Handling
  useEffect(() => {
    const handleResize = () => {
      if (canvasRef.current) {
        canvasRef.current.width = window.innerWidth * window.devicePixelRatio;
        canvasRef.current.height = window.innerHeight * window.devicePixelRatio;
        lastFrameRef.current = -1; // Force redraw
      }
    };

    window.addEventListener("resize", handleResize);
    handleResize();
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div ref={containerRef} className="relative h-[600vh] w-full bg-[#121212]">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <canvas
          ref={canvasRef}
          className="h-full w-full object-cover"
        />
        
        {/* Surface Solution: Minimalist High-End Loader */}
        <motion.div
          initial={{ opacity: 1 }}
          animate={{ opacity: isLoaded ? 0 : 1 }}
          transition={{ duration: 1, ease: "easeInOut" }}
          className="absolute inset-0 flex flex-col items-center justify-center bg-[#121212] z-50 pointer-events-none"
        >
          <div className="w-48 h-[1px] bg-white/10 relative overflow-hidden mb-4">
             <motion.div 
               initial={{ x: "-100%" }}
               animate={{ x: `${progress - 100}%` }}
               transition={{ type: "spring", damping: 20 }}
               className="absolute inset-0 bg-white"
             />
          </div>
          <div className="flex items-center gap-4 text-[10px] font-mono text-white/40 uppercase tracking-[0.3em]">
            <span>Initialising Engine</span>
            <span className="text-white/60">{progress}%</span>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ScrollyCanvas;
