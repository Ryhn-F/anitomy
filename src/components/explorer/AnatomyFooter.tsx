"use client";
import { AnatomyLevel } from "./data/anatomy";
interface AnatomyFooterProps {
  level: AnatomyLevel;
}
const footerHints: Record<AnatomyLevel, string> = {
  body: "Hover Region — Klik untuk memperbesar",
  head: "Pilih area untuk mempelajari",
  eye: "Pilih tab untuk belajar",
};
export default function AnatomyFooter({ level }: AnatomyFooterProps) {
  return (
    <footer className="fixed bottom-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-10 py-4 pointer-events-none">
      <span className="text-[10px] tracking-[0.2em] text-white/30 uppercase">
        Interactive Anatomy Explorer
      </span>
      <span className="text-[10px] tracking-[0.15em] text-white/30 uppercase">
        {footerHints[level]}
      </span>
      <span className="text-[10px] tracking-[0.2em] text-white/30 uppercase">
        2026
      </span>
    </footer>
  );
}
