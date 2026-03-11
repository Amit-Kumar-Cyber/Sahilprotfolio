"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { projects } from "@/data/projects";

const Projects = () => {
  return (
    <section className="w-full pt-24 pb-64 px-6 md:px-20 bg-[#121212] flex flex-col items-center overflow-hidden">
      <div className="w-full max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-32 text-center"
        >
          <h2 className="text-sm uppercase tracking-[0.3em] text-zinc-500 mb-6 font-light">Selected Work</h2>
          <h3 className="text-4xl md:text-6xl font-medium tracking-tight text-white leading-tight mb-12 leading-15">
            Cinematic VFX & <br /> Digital Engineering.
          </h3>
          <br /><br />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <Link href={`/projects/${project.slug}`} key={project.slug}>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl hover:border-white/20 transition-all duration-500 cursor-pointer h-full"
              >
                <div className="aspect-video relative overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover scale-100 group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#121212]/80 to-transparent opacity-60" />
                </div>
                
                <div className="p-8 flex flex-col items-center text-center">
                  <div className="flex items-center justify-center mb-4 w-full relative">
                    <span className="text-xs font-mono text-zinc-500 tracking-wider uppercase">
                      {project.tech}
                    </span>
                    <div className="absolute right-0 p-2 rounded-full bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-white">
                        <path d="M3.64645 11.3536C3.45118 11.5488 3.45118 11.8654 3.64645 12.0607C3.84171 12.2559 4.15829 12.2559 4.35355 12.0607L3.64645 11.3536ZM11.5 4.5C11.5 4.22386 11.2761 4 11 4L6.5 4C6.22386 4 6 4.22386 6 4.5C6 4.77614 6.22386 5 6.5 5L10.5 5L10.5 9C10.5 9.27614 10.7239 9.5 11 9.5C11.2761 9.5 11.5 9.27614 11.5 9L11.5 4.5ZM4.35355 12.0607L11.3536 5.06066L10.6464 4.35355L3.64645 11.3536L4.35355 12.0607Z" fill="currentColor"></path>
                      </svg>
                    </div>
                  </div>
                  <h4 className="text-2xl font-medium text-white mb-2 tracking-tight group-hover:scale-105 transition-transform duration-300">
                    {project.title}
                  </h4>
                  <p className="text-zinc-500 text-sm font-light leading-relaxed max-w-[280px]">
                    {project.description}
                  </p>
                </div>

                {/* Hover Glow Effect */}
                <div className="absolute -inset-px rounded-2xl bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              </motion.div>
            </Link>
          ))}
        </div>
        <br /><br /><br /><br />
      </div>
    </section>
  );
};

export default Projects;
