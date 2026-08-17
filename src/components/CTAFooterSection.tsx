"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import AnatomyScene from "./3d/AnatomyScene";
import { ArrowRight } from "lucide-react";
export default function CTAFooterSection() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end end"],
  });
  const yParallax = useTransform(scrollYProgress, [0, 1], ["-15%", "5%"]);
  return (
    <section
      ref={containerRef}
      className="relative w-full h-[100vh] min-h-[700px] bg-[#050505] overflow-hidden flex flex-col justify-between"
    >
      <div className="absolute top-0 left-0 right-0 h-48 bg-gradient-to-b from-[#050505] via-[#050505]/80 to-transparent z-10 pointer-events-none" />

      <motion.div
        style={{ y: yParallax }}
        className="absolute inset-0 flex items-center justify-center pointer-events-none z-0 overflow-hidden"
      >
        <h1 className="text-[25vw] md:text-[22vw] font-black text-white/[0.02] tracking-tighter select-none leading-none whitespace-nowrap mix-blend-screen">
          ANITOMY
        </h1>
      </motion.div>

      <div className="absolute inset-0 z-10">
        <AnatomyScene />
      </div>

      <div className="absolute inset-0 z-20 flex flex-col justify-between pointer-events-none p-6 md:p-12">
        <div className="flex-1" />

        <div className="flex flex-col sm:flex-row justify-between items-center sm:items-center w-full">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            viewport={{ once: true }}
            className="w-full sm:w-auto text-center sm:text-left mb-8 sm:mb-0"
          >
            <p className="text-white/80 text-lg sm:text-xl md:text-2xl font-light leading-snug">
              Memahami tubuh Anda
              <br className="hidden sm:block" />
              adalah langkah awal
              <br className="hidden sm:block" />
              menuju kesehatan
              <br className="hidden sm:block" />
              yang lebih baik.
            </p>
            <p className="text-white/40 text-xs md:text-sm tracking-widest mt-4 uppercase">
              Explore. Understand. Take care of yourself.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            viewport={{ once: true }}
            className="hidden lg:block text-right"
          >
            <p className="text-white/40 text-xs md:text-sm tracking-[0.2em] uppercase font-semibold">
              EXPLORE
              <br />
              YOUR BODY
            </p>
          </motion.div>
        </div>

        <div className="flex flex-col items-center mt-auto w-full">
          <motion.a
            href="/explorer"
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            viewport={{ once: true }}
            className="pointer-events-auto group flex items-center gap-4 bg-white/95 hover:bg-white backdrop-blur-md px-6 py-3 rounded-full text-black transition-all duration-300 hover:scale-105 shadow-[0_0_30px_rgba(255,255,255,0.05)] hover:shadow-[0_0_50px_rgba(255,255,255,0.15)] mb-12 md:mb-16"
          >
            <span className="font-semibold text-sm md:text-base tracking-wide">
              Explore the Anatomy
            </span>
            <div className="w-8 h-8 rounded-full bg-[#0a0a0c] flex items-center justify-center text-white group-hover:translate-x-1 transition-transform duration-300">
              <ArrowRight size={16} />
            </div>
          </motion.a>

          <div className="w-full border-t border-white/10 pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-[10px] md:text-xs text-white/30 uppercase tracking-widest font-medium pointer-events-auto">
            <p>© 2026 ANITOMY. ALL RIGHTS RESERVED</p>
            <a href="#" className="hover:text-white/60 transition-colors">
              PRIVACY POLICY
            </a>
            <p>ANATOMY EDUCATION</p>
          </div>
        </div>
      </div>
    </section>
  );
}
