"use client";
import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import AnatomyHeader from "./AnatomyHeader";
import AnatomyFooter from "./AnatomyFooter";
import BodyView from "./BodyView";
import HeadView from "./HeadView";
import EyeView from "./EyeView";
import { AnatomyLevel } from "./data/anatomy";
const pageVariants = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
};
export default function AnatomyExplorer() {
  const [currentLevel, setCurrentLevel] = useState<AnatomyLevel>("body");
  const handleNavigate = useCallback((level: AnatomyLevel) => {
    setCurrentLevel(level);
  }, []);
  return (
    <div className="relative w-full h-screen bg-[#0e0e0e] overflow-hidden">
      <AnatomyHeader level={currentLevel} onNavigate={handleNavigate} />
      <AnimatePresence mode="wait">
        {currentLevel === "body" && (
          <motion.div
            key="body"
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ duration: 0.5 }}
            className="absolute inset-0"
          >
            <BodyView onNavigate={handleNavigate} />
          </motion.div>
        )}
        {currentLevel === "head" && (
          <motion.div
            key="head"
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ duration: 0.5 }}
            className="absolute inset-0"
          >
            <HeadView onNavigate={handleNavigate} />
          </motion.div>
        )}
        {currentLevel === "eye" && (
          <motion.div
            key="eye"
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ duration: 0.5 }}
            className="absolute inset-0"
          >
            <EyeView onNavigate={handleNavigate} />
          </motion.div>
        )}
      </AnimatePresence>
      <AnatomyFooter level={currentLevel} />
    </div>
  );
}
