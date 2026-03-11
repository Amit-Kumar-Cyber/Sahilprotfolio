"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";

interface TextureMap {
  name: string;
  src: string;
}

interface TextureGridProps {
  maps: TextureMap[];
}

const TextureGrid: React.FC<TextureGridProps> = ({ maps }) => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full">
      {maps.map((map, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
          whileHover={{ scale: 1.05 }}
          className="group relative aspect-square rounded-2xl overflow-hidden border border-white/5 bg-white/5 backdrop-blur-sm"
        >
          <Image
            src={map.src}
            alt={map.name}
            fill
            className="object-cover opacity-60 group-hover:opacity-100 transition-opacity duration-500"
          />
          <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
            <span className="text-[10px] font-mono text-white/50 uppercase tracking-widest">
              {map.name}
            </span>
          </div>
          
          {/* Glass Overlay on Hover */}
          <motion.div 
            initial={{ opacity: 0 }}
            whileHover={{ opacity: 1 }}
            className="absolute inset-0 bg-white/5 backdrop-blur-[2px] pointer-events-none"
          />
        </motion.div>
      ))}
    </div>
  );
};

export default TextureGrid;
