"use client";
import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
interface NavbarProps {
  variant?: "light" | "dark";
}
export default function Navbar({ variant = "light" }: NavbarProps) {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const NavigationItems = [
    { label: "Beranda", href: "/" },
    { label: "Kontak", href: "/contact" },
    { label: "Tentang", href: "/about-us" },
  ];
  const isDark = variant === "dark";
  return (
    <nav className="relative z-50">
      <div className="flex items-center justify-between py-6 px-6 md:px-10">
        {}
        <Link
          href="/"
          className={`text-xl font-bold ${isDark ? "text-white" : "text-(--color-primary)"}`}
        >
          Anitomy
        </Link>
        {}
        <div className="hidden md:flex items-center gap-1">
          <ul className="flex items-center">
            {NavigationItems.map((item, index) => {
              const isActive = pathname === item.href;
              return (
                <li key={index}>
                  <Link
                    href={item.href}
                    className={`
                      text-sm px-4 py-1 transition-colors
                      ${
                        isActive
                          ? isDark
                            ? "text-white font-semibold"
                            : "text-(--color-primary) font-semibold"
                          : isDark
                            ? "text-gray-400 hover:text-white"
                            : "text-(--color-secondary) hover:text-(--color-primary)"
                      }
                      ${
                        index < NavigationItems.length - 1
                          ? isDark
                            ? "border-r border-gray-600"
                            : "border-r border-(--color-accent)/30"
                          : ""
                      }
                    `}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <Link
            href="/explorer"
            className={`ml-4 text-sm font-medium px-5 py-2 rounded-full transition-colors ${
              isDark
                ? "bg-white text-black hover:bg-gray-200"
                : "bg-(--color-primary) text-white hover:bg-(--color-secondary)"
            }`}
          >
            Mulai
          </Link>
        </div>
        {}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          <span
            className={`w-6 h-0.5 transition-all duration-300 ${isDark ? "bg-white" : "bg-(--color-primary)"} ${isMenuOpen ? "rotate-45 translate-y-2" : ""}`}
          />
          <span
            className={`w-6 h-0.5 transition-all duration-300 ${isDark ? "bg-white" : "bg-(--color-primary)"} ${isMenuOpen ? "opacity-0" : ""}`}
          />
          <span
            className={`w-6 h-0.5 transition-all duration-300 ${isDark ? "bg-white" : "bg-(--color-primary)"} ${isMenuOpen ? "-rotate-45 -translate-y-2" : ""}`}
          />
        </button>
      </div>
      {}
      <div
        className={`md:hidden absolute top-full left-0 right-0 ${isDark ? "bg-black/95 border-gray-800" : "bg-white/95 border-gray-100"} backdrop-blur-md border-b transition-all duration-300 overflow-hidden ${
          isMenuOpen ? "max-h-80 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="flex flex-col px-6 py-4 gap-3">
          {NavigationItems.map((item, index) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={index}
                href={item.href}
                className={`text-sm py-2 ${
                  isActive
                    ? isDark
                      ? "text-white font-semibold"
                      : "text-(--color-primary) font-semibold"
                    : isDark
                      ? "text-gray-400"
                      : "text-(--color-secondary)"
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            href="/explorer"
            className={`text-sm font-medium px-5 py-2.5 rounded-full text-center mt-2 ${
              isDark ? "bg-white text-black" : "bg-(--color-primary) text-white"
            }`}
            onClick={() => setIsMenuOpen(false)}
          >
            Mulai
          </Link>
        </div>
      </div>
    </nav>
  );
}
