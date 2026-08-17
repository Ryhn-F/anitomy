"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  InfoTab,
  eyeOverview,
  eyeMaintenance,
  eyeIllnesses,
} from "./data/anatomy";
interface EyeInfoPanelProps {
  selectedStructure: string | null;
  hoveredStructure: string | null;
  onStructureSelect: (id: string | null) => void;
}
const tabs: { id: InfoTab; label: string }[] = [
  { id: "ringkasan", label: "Ringkasan" },
  { id: "anatomi", label: "Anatomi" },
  { id: "fungsi", label: "Fungsi" },
  { id: "kondisi", label: "Kondisi" },
];
const severityColor: Record<string, string> = {
  ringan: "bg-green-500/20 text-green-400",
  sedang: "bg-yellow-500/20 text-yellow-400",
  berat: "bg-red-500/20 text-red-400",
};
export default function EyeInfoPanel({
  selectedStructure,
  hoveredStructure,
  onStructureSelect,
}: EyeInfoPanelProps) {
  const [activeTab, setActiveTab] = useState<InfoTab>("ringkasan");
  const [expandedMaintenance, setExpandedMaintenance] = useState<string | null>(
    null,
  );
  const [expandedIllness, setExpandedIllness] = useState<string | null>(null);
  return (
    <div className="h-full flex flex-col overflow-hidden">
      {}
      <div className="flex border-b border-white/10 mb-6 shrink-0">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-3 py-2 text-[10px] tracking-[0.2em] uppercase transition-all duration-300 relative cursor-pointer ${
              activeTab === tab.id
                ? "text-white"
                : "text-white/30 hover:text-white/60"
            }`}
          >
            {tab.label}
            {activeTab === tab.id && (
              <motion.div
                layoutId="activeTab"
                className="absolute bottom-0 left-0 right-0 h-px bg-white"
                transition={{ duration: 0.3 }}
              />
            )}
          </button>
        ))}
      </div>
      {}
      <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar">
        <AnimatePresence mode="wait">
          <motion.div
            key={`tab-${activeTab}`}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
          >
            <h3 className="text-2xl font-bold text-white mb-4">
              {tabs.find((t) => t.id === activeTab)?.label}
            </h3>
            <p className="text-sm text-white/50 leading-relaxed">
              {eyeOverview[activeTab]}
            </p>
          </motion.div>
        </AnimatePresence>
        {}
        <div className="mt-8 border-t border-white/10 pt-4">
          <div className="text-[10px] tracking-[0.2em] text-white/30 uppercase mb-3">
            Perawatan Mata
          </div>
          <div className="space-y-0">
            {eyeMaintenance.map((tip) => {
              const isExpanded = expandedMaintenance === tip.id;
              return (
                <div key={tip.id} className="border-b border-white/[0.06]">
                  <button
                    onClick={() =>
                      setExpandedMaintenance(isExpanded ? null : tip.id)
                    }
                    className="w-full flex items-center justify-between py-2.5 transition-all duration-200 group cursor-pointer text-left"
                  >
                    <span
                      className={`text-sm transition-colors duration-200 ${isExpanded ? "text-white" : "text-white/40 group-hover:text-white/70"}`}
                    >
                      {tip.title}
                    </span>
                    <span
                      className={`text-xs transition-all duration-200 ${isExpanded ? "text-white/50 rotate-90" : "text-white/20 group-hover:text-white/40"}`}
                    >
                      →
                    </span>
                  </button>
                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                      >
                        <p className="text-xs text-white/35 leading-relaxed pb-3">
                          {tip.description}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
        {}
        <div className="mt-8 border-t border-white/10 pt-4">
          <div className="text-[10px] tracking-[0.2em] text-white/30 uppercase mb-3">
            Penyakit & Risiko
          </div>
          <div className="space-y-0">
            {eyeIllnesses.map((illness) => {
              const isExpanded = expandedIllness === illness.id;
              return (
                <div key={illness.id} className="border-b border-white/[0.06]">
                  <button
                    onClick={() =>
                      setExpandedIllness(isExpanded ? null : illness.id)
                    }
                    className="w-full flex items-center justify-between py-2.5 transition-all duration-200 group cursor-pointer text-left"
                  >
                    <div className="flex items-center gap-2">
                      <span
                        className={`text-sm transition-colors duration-200 ${isExpanded ? "text-white" : "text-white/40 group-hover:text-white/70"}`}
                      >
                        {illness.name}
                      </span>
                      <span
                        className={`text-[9px] px-1.5 py-0.5 rounded-full uppercase tracking-wider ${severityColor[illness.severity]}`}
                      >
                        {illness.severity}
                      </span>
                    </div>
                    <span
                      className={`text-xs transition-all duration-200 ${isExpanded ? "text-white/50 rotate-90" : "text-white/20 group-hover:text-white/40"}`}
                    >
                      →
                    </span>
                  </button>
                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                      >
                        <p className="text-xs text-white/35 leading-relaxed mb-2">
                          {illness.description}
                        </p>
                        <div className="text-[9px] tracking-[0.15em] text-white/25 uppercase mb-1">
                          Penyebab
                        </div>
                        <p className="text-xs text-white/30 leading-relaxed pb-3">
                          {illness.cause}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
