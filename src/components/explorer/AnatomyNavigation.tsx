"use client";
import { AnatomyLevel, levels } from "./data/anatomy";
interface AnatomyNavigationProps {
  level: AnatomyLevel;
  onNavigate: (level: AnatomyLevel) => void;
}
export default function AnatomyNavigation({
  level,
  onNavigate,
}: AnatomyNavigationProps) {
  return (
    <nav className="flex flex-col gap-3">
      {levels.map((l) => {
        const isActive = l.level === level;
        const isPast =
          levels.findIndex((x) => x.level === level) >=
          levels.findIndex((x) => x.level === l.level);
        return (
          <button
            key={l.level}
            onClick={() => {
              if (isPast) onNavigate(l.level);
            }}
            disabled={!isPast}
            className={`flex items-center gap-2 text-[11px] tracking-[0.2em] uppercase transition-all duration-300 ${
              isActive
                ? "text-white"
                : isPast
                  ? "text-white/40 hover:text-white/70 cursor-pointer"
                  : "text-white/20 cursor-default"
            }`}
          >
            <span
              className={`w-1.5 h-1.5 rounded-full transition-colors duration-300 ${
                isActive ? "bg-red-500" : isPast ? "bg-white/40" : "bg-white/15"
              }`}
            />
            {l.label}
          </button>
        );
      })}
    </nav>
  );
}
