"use client";
import { AnatomyLevel, getBreadcrumb, getLevelData } from "./data/anatomy";
interface AnatomyHeaderProps {
  level: AnatomyLevel;
  onNavigate: (level: AnatomyLevel) => void;
}
export default function AnatomyHeader({
  level,
  onNavigate,
}: AnatomyHeaderProps) {
  const data = getLevelData(level);
  const breadcrumb = getBreadcrumb(level);
  const levelMap: AnatomyLevel[] = ["body", "head", "eye"];
  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-10 py-4"
      style={{
        background:
          "linear-gradient(to bottom, rgba(14,14,14,0.95), transparent)",
      }}
    >
      <span
        className="text-xs font-semibold tracking-[0.3em] text-white/90 uppercase"
        style={{ fontFamily: "var(--font-geist-sans), sans-serif" }}
      >
        Anitomy
      </span>
      <nav className="flex items-center gap-1 text-xs tracking-[0.15em] uppercase">
        {breadcrumb.map((crumb, i) => {
          const targetLevel = levelMap[i];
          const isLast = i === breadcrumb.length - 1;
          return (
            <span key={crumb} className="flex items-center gap-1">
              {i > 0 && <span className="text-white/30 mx-1">/</span>}
              <button
                onClick={() => {
                  if (!isLast) onNavigate(targetLevel);
                }}
                className={`transition-colors duration-200 ${
                  isLast
                    ? "text-white font-semibold"
                    : "text-white/50 hover:text-white/80 cursor-pointer"
                }`}
                disabled={isLast}
              >
                {crumb}
              </button>
            </span>
          );
        })}
      </nav>
      <span className="text-xs tracking-[0.3em] text-white/50 uppercase">
        Level {data.number}
      </span>
    </header>
  );
}
