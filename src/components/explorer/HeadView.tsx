"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import AnatomyNavigation from "./AnatomyNavigation";
import { AnatomyLevel } from "./data/anatomy";
interface HeadViewProps {
  onNavigate: (level: AnatomyLevel) => void;
}
export default function HeadView({ onNavigate }: HeadViewProps) {
  return (
    <div className="relative w-full h-full overflow-hidden">
      {}
      <div className="absolute inset-0 bg-[#0e0e0e]" />
      {}
      <div className="absolute top-0 bottom-0 left-[28%] w-px bg-white/[0.06]" />
      {}
      <motion.div
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 0.15 }}
        className="absolute top-16 md:top-24 left-6 md:left-10 max-w-[220px] z-10"
      >
        <div className="text-[10px] tracking-[0.25em] text-white/40 uppercase mb-3">
          02 — Kepala
        </div>
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 leading-tight">
          Kepala
        </h2>
        <p className="text-sm text-white/40 leading-relaxed mb-8">
          Wilayah kepala mencakup otak, tengkorak, mata, telinga, dan struktur
          wajah yang kompleks.
        </p>
        {}
        <button
          onClick={() => onNavigate("body")}
          className="flex items-center gap-2 text-[11px] tracking-[0.2em] text-white/50 uppercase hover:text-white/80 transition-colors duration-300 cursor-pointer"
        >
          <span className="text-sm">←</span> Kembali
        </button>
      </motion.div>
      {}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.5 }}
        className="absolute bottom-24 left-6 md:left-10 z-10"
      >
        <AnatomyNavigation level="head" onNavigate={onNavigate} />
      </motion.div>
      {}
      <div className="absolute inset-0 flex items-center justify-center pl-[10%]">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.8,
            delay: 0.1,
            ease: [0.25, 0.46, 0.45, 0.94],
          }}
          className="relative w-[85vw] md:w-[50vw] max-w-[600px] aspect-[4/3]"
        >
          <Image
            src="/head.png"
            alt="Human head anatomy — detailed anatomical illustration"
            fill
            priority
            className="object-contain"
            sizes="50vw"
          />
          {}
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: 0.7 }}
            onClick={() => onNavigate("eye")}
            className="absolute z-10 group cursor-pointer"
            style={{ top: "34%", left: "47%" }}
          >
            {}
            <div className="absolute -inset-4 rounded-full border-2 border-white/30 animate-ping" style={{ animationDuration: "1.8s" }} />
            <div className="absolute -inset-3 rounded-full border border-white/20 animate-ping" style={{ animationDuration: "1.8s", animationDelay: "0.6s" }} />
            {}
            <div className="absolute -inset-2 rounded-full border border-white/15" />
            {}
            <motion.div
              animate={{
                scale: [1, 1.3, 1],
                boxShadow: [
                  "0 0 8px rgba(255,255,255,0.5)",
                  "0 0 20px rgba(255,255,255,0.8)",
                  "0 0 8px rgba(255,255,255,0.5)",
                ],
              }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="w-3.5 h-3.5 rounded-full bg-white shadow-[0_0_12px_rgba(255,255,255,0.6)] group-hover:shadow-[0_0_24px_rgba(255,255,255,0.9)] transition-shadow duration-300"
            />
            {}
            <div className="absolute left-6 top-1/2 -translate-y-1/2 px-3 py-1 rounded-full bg-white/90 text-neutral-800 text-xs font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-[0_4px_16px_rgba(0,0,0,0.2)]">
              Mata →
            </div>
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
}
