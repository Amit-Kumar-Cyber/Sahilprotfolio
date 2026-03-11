"use client";

import React from "react";
import { motion } from "framer-motion";

interface OptimizationBadgeProps {
  stats: {
    polyCount: string;
    textureRes: string;
    drawCalls: string;
  };
}

const OptimizationBadge: React.FC<OptimizationBadgeProps> = ({ stats }) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      whileInView={{ opacity: 1, x: 0 }}
      className="fixed bottom-12 right-12 z-50 hidden xl:block"
    >
      <div className="p-8 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl shadow-2xl space-y-6 min-w-[240px]">
        <div className="flex items-center gap-3 border-b border-white/5 pb-4">
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-[0.2em]">Optimization Status</span>
        </div>

        <div className="space-y-4">
          <div className="space-y-1">
            <div className="text-[10px] font-mono text-zinc-500 uppercase">Poly Count</div>
            <div className="text-xl font-medium text-white tracking-tight">{stats.polyCount}</div>
          </div>
          
          <div className="space-y-1">
            <div className="text-[10px] font-mono text-zinc-500 uppercase">Res Mapping</div>
            <div className="text-xl font-medium text-white tracking-tight">{stats.textureRes}</div>
          </div>

          <div className="space-y-1">
            <div className="text-[10px] font-mono text-zinc-500 uppercase">Performance</div>
            <div className="text-xl font-medium text-white tracking-tight">{stats.drawCalls}</div>
          </div>
        </div>

        <div className="pt-4 flex items-center justify-between">
          <span className="text-[9px] font-mono text-zinc-600 uppercase">Node: SAHIL_VFX_01</span>
          <div className="flex gap-1">
            {[1, 2, 3].map((i) => (
              <div key={i} className="w-1 h-3 bg-zinc-800 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ height: 0 }}
                  animate={{ height: "100%" }}
                  transition={{ repeat: Infinity, duration: 1, delay: i * 0.2, repeatType: "reverse" }}
                  className="w-full bg-zinc-500"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default OptimizationBadge;
