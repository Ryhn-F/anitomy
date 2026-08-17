"use client";

import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/LandingPage";
import CTAFooterSection from "@/components/CTAFooterSection";

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  useEffect(() => {
    // Refresh ScrollTrigger after all components mount
    ScrollTrigger.refresh();

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <div className="flex flex-col">
      {/* Hero + Body Explorer + Split Cards Section (with Navbar overlay) —
          one continuous pinned scroll experience across all three acts */}
      <div className="relative">
        <div className="absolute top-0 left-0 right-0 z-50">
          <Navbar />
        </div>
        <HeroSection />
      </div>

      {/* CTA Footer Section */}
      <CTAFooterSection />
    </div>
  );
}
