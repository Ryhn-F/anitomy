"use client";
import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import AnatomyNavigation from "./AnatomyNavigation";
import { AnatomyLevel } from "./data/anatomy";
interface BodyViewProps {
  onNavigate: (level: AnatomyLevel) => void;
}
interface Hotspot {
  id: string;
  label: string;
  top: string;
  left: string;
  target?: AnatomyLevel;
}
const hotspots: Hotspot[] = [
  { id: "kepala", label: "Kepala", top: "20%", left: "50%", target: "head" },
  { id: "badan", label: "Badan", top: "42%", left: "50%" },
  { id: "kaki", label: "Kaki", top: "78%", left: "62%" },
];
export default function BodyView({ onNavigate }: BodyViewProps) {
  const [showDetails, setShowDetails] = useState(true);
  const [hoveredHotspot, setHoveredHotspot] = useState<string | null>(null);
  return (
    <div className="relative w-full h-full flex items-center justify-center overflow-hidden">
      {}
      <div className="absolute inset-0 pointer-events-none opacity-[0.04]">
        {Array.from({ length: 8 }).map((_, i) => (
          <div
            key={`v-${i}`}
            className="absolute top-0 bottom-0 w-px bg-white"
            style={{ left: `${(i + 1) * 12.5}%` }}
          />
        ))}
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={`h-${i}`}
            className="absolute left-0 right-0 h-px bg-white"
            style={{ top: `${(i + 1) * 16.67}%` }}
          />
        ))}
      </div>
      {}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="relative h-[100vh] aspect-[3/5] max-w-[85vw] md:max-w-[50vw]"
      >
        <Image
          src="/full-body.png"
          alt="Human body anatomy — muscular and skeletal system"
          fill
          priority
          className="object-contain"
          sizes="60vw"
        />
        {}
        <AnimatePresence>
          {showDetails &&
            hotspots.map((hotspot, i) => (
              <motion.div
                key={hotspot.id}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.3, delay: 0.3 + i * 0.1 }}
                className="absolute z-10"
                style={{ top: hotspot.top, left: hotspot.left }}
              >
                {}
                <div className="absolute -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-white/90 shadow-[0_0_8px_rgba(255,255,255,0.4)]" />
                {}
                <button
                  onMouseEnter={() => setHoveredHotspot(hotspot.id)}
                  onMouseLeave={() => setHoveredHotspot(null)}
                  onClick={() => {
                    if (hotspot.target) onNavigate(hotspot.target);
                  }}
                  className={`absolute left-3 -top-4 px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-300 ${
                    hotspot.target ? "cursor-pointer" : "cursor-default"
                  } ${
                    hoveredHotspot === hotspot.id && hotspot.target
                      ? "bg-white text-black shadow-[0_4px_20px_rgba(255,255,255,0.25)] scale-105"
                      : "bg-white/95 text-neutral-800 shadow-[0_4px_16px_rgba(0,0,0,0.2)]"
                  }`}
                >
                  {hotspot.label}
                </button>
              </motion.div>
            ))}
        </AnimatePresence>
      </motion.div>
      {}
      <motion.div
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="absolute top-16 md:top-24 left-6 md:left-10 max-w-[220px] z-10"
      >
        <div className="text-[10px] tracking-[0.25em] text-white/40 uppercase mb-3">
          01 — Tubuh
        </div>
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 leading-tight">
          Tubuh
        </h2>
        <p className="text-sm text-white/40 leading-relaxed">
          Pilih wilayah tubuh untuk memulai eksplorasi anatomis.
        </p>
      </motion.div>
      {}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4, delay: 0.6 }}
        className="absolute bottom-6 left-6 md:left-10 z-10 flex items-center gap-3"
      >
        <button
          onClick={() => setShowDetails(!showDetails)}
          className={`relative w-11 h-6 rounded-full transition-colors duration-300 ${
            showDetails ? "bg-white/20" : "bg-white/10"
          }`}
        >
          <div
            className={`absolute top-0.5 w-5 h-5 rounded-full bg-white transition-transform duration-300 ${
              showDetails ? "left-[22px]" : "left-0.5"
            }`}
          />
        </button>
        <span className="text-xs text-white/40 tracking-wide">
          Sembunyikan Detail
        </span>
      </motion.div>
      {}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4, delay: 0.5 }}
        className="absolute bottom-6 right-6 md:right-10 z-10"
      ></motion.div>
    </div>
  );
}
