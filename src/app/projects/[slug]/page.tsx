"use client";

import React from "react";
import { useParams, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { projects } from "@/data/projects";
import TopologyToggle from "@/components/TopologyToggle";
import TextureGrid from "@/components/TextureGrid";
import OptimizationBadge from "@/components/OptimizationBadge";

export default function ProjectDetail() {
  const { slug } = useParams();
  const router = useRouter();
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return (
      <div className="min-h-screen bg-[#121212] flex items-center justify-center text-white font-mono">
        <div>
          <span className="text-zinc-500">ERROR_404:</span> PROJECT_NOT_FOUND
          <br />
          <Link href="/" className="text-sm mt-4 inline-block hover:underline">
            ./RETURN_HOME
          </Link>
        </div>
      </div>
    );
  }

  return (
    <main className="bg-[#121212] min-h-screen text-white overflow-x-hidden selection:bg-white selection:text-black">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 w-full z-50 p-6 flex justify-between items-center pointer-events-none">
        <Link 
          href="/" 
          className="pointer-events-auto group flex items-center gap-3 px-6 py-3 rounded-full bg-white/5 backdrop-blur-xl border border-white/10 hover:bg-white/10 transition-colors"
        >
          <svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-white transform group-hover:-translate-x-1 transition-transform">
            <path d="M6.85355 3.14645C7.04882 3.34171 7.04882 3.65829 6.85355 3.85355L3.70711 7H12.5C12.7761 7 13 7.22386 13 7.5C13 7.77614 12.7761 8 12.5 8H3.70711L6.85355 11.1464C7.04882 11.3417 7.04882 11.6583 6.85355 11.8536C6.65829 12.0488 6.34171 12.0488 6.14645 11.8536L2.14645 7.85355C1.95118 7.65829 1.95118 7.34171 2.14645 7.14645L6.14645 3.14645C6.34171 2.95118 6.65829 2.95118 6.85355 3.14645Z" fill="currentColor"></path>
          </svg>
          <span className="text-[10px] uppercase font-mono tracking-widest text-zinc-400">Back</span>
        </Link>
        
        <div className="pointer-events-auto px-6 py-3 rounded-full bg-white/5 backdrop-blur-xl border border-white/10">
           <span className="text-[10px] uppercase font-mono tracking-widest text-zinc-400">{project.tech}</span>
        </div>
      </nav>

      {/* Section 1: Hero */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5 }}
          className="absolute inset-0 z-0 bg-black"
        >
          <Image
            src={project.image}
            alt={project.title}
            fill
            className="object-cover opacity-60 scale-105"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#121212]/0 via-[#121212]/20 to-[#121212]" />
        </motion.div>

        <div className="relative z-10 text-center px-6">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-[10px] md:text-sm uppercase tracking-[0.5em] text-zinc-500 mb-6 font-light"
          >
            Project Detail
          </motion.h2>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-6xl md:text-9xl font-bold tracking-tighter text-white"
          >
            {project.title.split(" ")[0]} <br />
            <span className="text-zinc-600 italic font-medium">{project.title.split(" ").slice(1).join(" ")}</span>
          </motion.h1>
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 text-zinc-500 animate-bounce"
        >
          <span className="text-[9px] uppercase tracking-widest font-mono">SCROLL_TO_ENTER</span>
          <div className="w-px h-12 bg-gradient-to-b from-zinc-500 to-transparent" />
        </motion.div>
      </section>

      {/* Deep Dive Content */}
      <div className="max-w-7xl mx-auto px-6 pb-48 flex flex-col items-center">
        
        {/* Section 2: Topology Toggle */}
        {(project.heroVideo || project.wireframeImage) && (
          <section className="py-24 space-y-12 w-full max-w-5xl mx-auto flex flex-col items-center">
            <div className="flex flex-col items-center text-center gap-6 border-b border-white/5 pb-16 w-full">
              <div className="text-[10px] font-mono text-zinc-700 uppercase tracking-[0.3em] flex items-center gap-3">
                <span className="w-8 h-[1px] bg-zinc-800" /> Phase_01: Look Dev <span className="w-8 h-[1px] bg-zinc-800" />
              </div>
              <div className="max-w-3xl">
                <h4 className="text-4xl md:text-6xl font-medium tracking-tight mb-8">The Topology <span className="text-zinc-600 italic">Toggle.</span></h4>
                <p className="text-zinc-500 text-lg font-light leading-relaxed max-w-2xl mx-auto">
                  Experience the intersection of artistic vision and technical precision. Use the scanline slider to reveal the underlying geometry and structural integrity of the workspace.
                </p>
              </div>
            </div>
            <div className="w-full">
              <TopologyToggle 
                beautyImage={project.image}
                wireframeImage={project.wireframeImage || project.image} 
              />
            </div>
          </section>
        )}

        {/* Section 3: Texture Deconstruction */}
        {project.pbrMaps && project.pbrMaps.length > 0 && (
          <section className="py-24 space-y-12 w-full max-w-5xl mx-auto flex flex-col items-center">
            <div className="flex flex-col items-center text-center gap-6 border-b border-white/5 pb-16 w-full">
              <div className="text-[10px] font-mono text-zinc-700 uppercase tracking-[0.3em] flex items-center gap-3">
                <span className="w-8 h-[1px] bg-zinc-800" /> Phase_02: Materiality <span className="w-8 h-[1px] bg-zinc-800" />
              </div>
              <div className="max-w-3xl">
                <h4 className="text-4xl md:text-6xl font-medium tracking-tight mb-8">Texture <span className="text-zinc-600 italic">Deconstruction.</span></h4>
                <p className="text-zinc-500 text-lg font-light leading-relaxed max-w-2xl mx-auto">
                  A deep dive into the PBR (Physically Based Rendering) stack. Every surface is sculpted with multi-layered maps to ensure life-like interaction with simulated light.
                </p>
              </div>
            </div>
            <TextureGrid maps={project.pbrMaps} />
          </section>
        )}

        {/* Section 5: Technical Post-Mortem */}
        <section className="py-24 space-y-12 w-full max-w-5xl mx-auto flex flex-col items-center">
          <div className="flex flex-col items-center text-center gap-6 border-b border-white/5 pb-16 w-full">
            <div className="text-[10px] font-mono text-zinc-700 uppercase tracking-[0.3em] flex items-center gap-3">
              <span className="w-8 h-[1px] bg-zinc-800" /> Phase_03: Evaluation <span className="w-8 h-[1px] bg-zinc-800" />
            </div>
            <div className="max-w-3xl">
              <h4 className="text-4xl md:text-6xl font-medium tracking-tight mb-8">Technical <span className="text-zinc-600 italic">Post-Mortem.</span></h4>
            </div>
          </div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="p-12 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl max-w-4xl mx-auto relative overflow-hidden group w-full"
          >
            <div className="absolute top-0 right-0 p-8">
              <div className="text-[9px] font-mono text-zinc-700 uppercase tracking-widest">LOG_ID: {project.slug.toUpperCase()}</div>
            </div>
            <div className="font-mono text-emerald-500/80 mb-6 flex items-center gap-4">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              RE_VIEWER_LOG.TXT
            </div>
            <p className="text-zinc-400 text-xl font-mono leading-relaxed indent-12">
              "{project.postMortem || "System analyzing historical technical data... Project execution was successful with optimal performance parameters maintained throughout the pipeline."}"
            </p>
            
            <div className="mt-12 pt-12 border-t border-white/5 flex flex-wrap gap-12">
               <div className="space-y-2">
                 <div className="text-[10px] font-mono text-zinc-600 uppercase tracking-widest">Compiler</div>
                 <div className="text-sm font-mono text-zinc-400 uppercase">Sahil_Core_v1.2</div>
               </div>
               <div className="space-y-2">
                 <div className="text-[10px] font-mono text-zinc-600 uppercase tracking-widest">Status</div>
                 <div className="text-sm font-mono text-emerald-500 uppercase">Deployed // Optimised</div>
               </div>
               <div className="space-y-2">
                 <div className="text-[10px] font-mono text-zinc-600 uppercase tracking-widest">Runtime</div>
                 <div className="text-sm font-mono text-zinc-400">4.5ms avg.</div>
               </div>
            </div>
          </motion.div>
        </section>

      </div>

      {/* Optimization Badge (Fixed) */}
      {project.stats && <OptimizationBadge stats={project.stats} />}

      {/* Footer Navigation */}
      <footer className="py-24 border-t border-white/5 bg-black/20 text-center">
        <Link 
          href="/" 
          className="group inline-flex flex-col items-center gap-6"
        >
          <div className="w-16 h-16 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-white group-hover:border-white transition-all duration-500">
            <svg width="24" height="24" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-white group-hover:text-black transition-colors transform group-hover:-translate-x-1">
              <path d="M6.85355 3.14645C7.04882 3.34171 7.04882 3.65829 6.85355 3.85355L3.70711 7H12.5C12.7761 7 13 7.22386 13 7.5C13 7.77614 12.7761 8 12.5 8H3.70711L6.85355 11.1464C7.04882 11.3417 7.04882 11.6583 6.85355 11.8536C6.65829 12.0488 6.34171 12.0488 6.14645 11.8536L2.14645 7.85355C1.95118 7.65829 1.95118 7.34171 2.14645 7.14645L6.14645 3.14645C6.34171 2.95118 6.65829 2.95118 6.85355 3.14645Z" fill="currentColor"></path>
            </svg>
          </div>
          <span className="text-[10px] uppercase font-mono tracking-[0.5em] text-zinc-500 group-hover:text-white transition-colors">Return_to_Gallery</span>
        </Link>
      </footer>
    </main>
  );
}
