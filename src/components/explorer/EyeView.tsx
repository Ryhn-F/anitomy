"use client";
import { useState } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import AnatomyNavigation from "./AnatomyNavigation";
import EyeInfoPanel from "./EyeInfoPanel";
import { AnatomyLevel } from "./data/anatomy";
const EyeCanvas = dynamic(() => import("./EyeCanvas"), {
  ssr: false,
  loading: () => (
    <div className="absolute inset-0 flex flex-col items-center justify-center">
      <div className="text-[10px] tracking-[0.3em] text-white/40 uppercase mb-4">
        Loading Anatomy
      </div>
      <div className="w-32 h-px bg-white/10 relative overflow-hidden">
        <div className="absolute inset-y-0 left-0 bg-white/40 w-0 animate-pulse" />
      </div>
    </div>
  ),
});
interface EyeViewProps {
  onNavigate: (level: AnatomyLevel) => void;
}
export default function EyeView({ onNavigate }: EyeViewProps) {
  const [selectedStructure, setSelectedStructure] = useState<string | null>(
    null,
  );
  const [hoveredStructure, setHoveredStructure] = useState<string | null>(null);
  return (
    <div className="relative w-full h-full overflow-hidden">
      <div className="absolute inset-0 bg-[#0e0e0e]" />
      <div className="hidden md:block absolute top-0 bottom-0 left-[22%] w-px bg-white/[0.04]" />
      <div className="hidden md:block absolute top-0 bottom-0 right-[25%] w-px bg-white/[0.04]" />
      <div className="relative h-full flex flex-col md:flex-row">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="w-full md:w-[22%] md:min-w-[180px] h-auto md:h-full flex flex-row md:flex-col justify-between items-center md:items-start px-6 md:px-8 py-6 md:py-24 z-10 border-b md:border-b-0 border-white/[0.04]"
        >
          <div>
            <div className="text-[10px] tracking-[0.25em] text-white/40 uppercase mb-3">
              03 — Mata
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 leading-tight">
              Mata
            </h2>
            <p className="text-xs text-white/35 leading-relaxed mb-8">
              Organ sensorik penglihatan yang memproses cahaya menjadi gambar.
            </p>

            <button
              onClick={() => onNavigate("head")}
              className="flex items-center gap-2 text-[11px] tracking-[0.2em] text-white/40 uppercase hover:text-white/70 transition-colors duration-300 cursor-pointer"
            >
              <span className="text-sm">←</span> Kembali
            </button>
          </div>
          <div className="hidden md:block">
            <AnatomyNavigation level="eye" onNavigate={onNavigate} />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex-1 relative min-h-[40vh] md:min-h-0"
        >
          <EyeCanvas
            selectedStructure={selectedStructure}
            onStructureSelect={setSelectedStructure}
            onStructureHover={setHoveredStructure}
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="w-full md:w-[30%] md:min-w-[280px] h-[45vh] md:h-full py-6 md:py-24 px-6 md:px-8 z-10 border-t md:border-t-0 border-white/[0.04]"
        >
          <EyeInfoPanel
            selectedStructure={selectedStructure}
            hoveredStructure={hoveredStructure}
            onStructureSelect={setSelectedStructure}
          />
        </motion.div>
      </div>
    </div>
  );
}
