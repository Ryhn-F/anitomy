"use client";
import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import CTAButton from "./CTAButton";
import FloatingLabel from "./FloatingLabel";
gsap.registerPlugin(ScrollTrigger);
const labels = [
  {
    text: "Tengkorak",
    top: "3%",
    left: "66%",
    point: { top: "9%", left: "51%" },
    at: 0.6,
  },
  {
    text: "Tulang Tubuh",
    top: "40%",
    left: "78%",
    point: { top: "40%", left: "50%" },
    at: 0.7,
  },
  {
    text: "Pembuluh Vena",
    top: "80%",
    left: "4%",
    point: { top: "73%", left: "32%" },
    at: 0.8,
  },
];
export default function HeroSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLElement>(null);
  const bgFadeRef = useRef<HTMLDivElement>(null);
  const heroImageRef = useRef<HTMLDivElement>(null);
  const imageZoomRef = useRef<HTMLDivElement>(null);
  const eyebrowRef = useRef<HTMLDivElement>(null);
  const headingTiltRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const domeRef = useRef<HTMLDivElement>(null);
  const roundShadowRef = useRef<HTMLDivElement>(null);
  const circleShadowRef = useRef<HTMLDivElement>(null);
  const labelRefs = useRef<Array<HTMLDivElement | null>>([]);
  const pointerRefs = useRef<Array<SVGGElement | null>>([]);
  const labelsBoxRef = useRef<HTMLDivElement>(null);
  const labelsZoomRef = useRef<HTMLDivElement>(null);
  const explorerContentRef = useRef<HTMLDivElement>(null);
  const leftTextRef = useRef<HTMLDivElement>(null);
  const leftNumeralRef = useRef<HTMLSpanElement>(null);
  const leftEyebrowRef = useRef<HTMLDivElement>(null);
  const leftHeadingRef = useRef<HTMLHeadingElement>(null);
  const leftParagraphRef = useRef<HTMLParagraphElement>(null);
  const rightTextRef = useRef<HTMLDivElement>(null);
  const rightNumeralRef = useRef<HTMLSpanElement>(null);
  const rightEyebrowRef = useRef<HTMLDivElement>(null);
  const rightParagraphRef = useRef<HTMLParagraphElement>(null);
  const darkerBgFadeRef = useRef<HTMLDivElement>(null);
  const cardsGroupRef = useRef<HTMLDivElement>(null);
  const leftCardRef = useRef<HTMLDivElement>(null);
  const cardsLeftNumeralRef = useRef<HTMLSpanElement>(null);
  const cardsLeftEyebrowRef = useRef<HTMLDivElement>(null);
  const cardsLeftHeadingRef = useRef<HTMLHeadingElement>(null);
  const cardsLeftParagraphRef = useRef<HTMLParagraphElement>(null);
  const rightCardRef = useRef<HTMLDivElement>(null);
  const cardsRightNumeralRef = useRef<HTMLSpanElement>(null);
  const cardsRightEyebrowRef = useRef<HTMLDivElement>(null);
  const cardsRightHeadingRef = useRef<HTMLHeadingElement>(null);
  const brainImgRef = useRef<HTMLDivElement>(null);
  const highlightRef = useRef<HTMLDivElement>(null);
  const damageRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const stageEl = stageRef.current;
    let handlePointerMove: ((e: PointerEvent) => void) | undefined;
    let handlePointerLeave: (() => void) | undefined;
    const ctx = gsap.context(() => {
      if (headingTiltRef.current && stageEl) {
        gsap.set(headingTiltRef.current, { transformPerspective: 900 });
        const tiltY = gsap.quickTo(headingTiltRef.current, "rotationY", {
          duration: 0.8,
          ease: "power3.out",
        });
        const tiltX = gsap.quickTo(headingTiltRef.current, "rotationX", {
          duration: 0.8,
          ease: "power3.out",
        });
        handlePointerMove = (e: PointerEvent) => {
          const rect = stageEl.getBoundingClientRect();
          const relX = (e.clientX - rect.left) / rect.width - 0.5;
          const relY = (e.clientY - rect.top) / rect.height - 0.5;
          tiltY(relX * 10);
          tiltX(relY * -8);
        };
        handlePointerLeave = () => {
          tiltY(0);
          tiltX(0);
        };
        stageEl.addEventListener("pointermove", handlePointerMove);
        stageEl.addEventListener("pointerleave", handlePointerLeave);
      }
      if (ctaRef.current) {
        gsap.fromTo(
          ctaRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.6, delay: 0.4, ease: "power2.out" },
        );
      }
      if (
        !stageRef.current ||
        !heroImageRef.current ||
        !imageZoomRef.current ||
        !labelsBoxRef.current ||
        !labelsZoomRef.current
      )
        return;
      gsap.set([heroImageRef.current, labelsBoxRef.current], {
        y: "40vh",
        transformOrigin: "50% 0%",
      });
      gsap.set([imageZoomRef.current, labelsZoomRef.current], {
        scale: 3.4,
        transformOrigin: "50% 0%",
      });
      const boxHeight = heroImageRef.current.getBoundingClientRect().height;
      const stageHeight = stageRef.current.getBoundingClientRect().height;
      const originalTop = (stageHeight - boxHeight) / 2;
      const growScale =
        boxHeight > 0 ? (stageHeight - 4 - originalTop) / boxHeight : 1;
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: stageRef.current,
          start: "top top",
          end: "+=220%",
          scrub: 1,
          pin: true,
          anticipatePin: 1,
        },
      });
      tl.to(bgFadeRef.current, { opacity: 1, ease: "none", duration: 0.4 }, 0);
      tl.fromTo(
        domeRef.current,
        { scale: 0.9, opacity: 0.6 },
        { scale: 1.1, opacity: 1, ease: "none", duration: 0.3 },
        0,
      );
      tl.to(
        roundShadowRef.current,
        { opacity: 0, ease: "none", duration: 0.3 },
        0.4,
      );
      tl.fromTo(
        circleShadowRef.current,
        { opacity: 0 },
        { opacity: 1, ease: "none", duration: 0.3 },
        0.4,
      );
      tl.fromTo(
        [eyebrowRef.current, headingRef.current],
        { yPercent: 0, opacity: 1 },
        { yPercent: -30, opacity: 0, ease: "none", duration: 0.3 },
        0,
      );
      tl.fromTo(
        ctaRef.current,
        { yPercent: 0, opacity: 1 },
        { yPercent: -10, opacity: 0, ease: "none", duration: 0.3 },
        0.05,
      );
      tl.to(
        [heroImageRef.current, labelsBoxRef.current],
        { y: "0vh", ease: "power2.inOut", duration: 0.5 },
        0.1,
      );
      tl.to(
        [imageZoomRef.current, labelsZoomRef.current],
        { scale: 1.45, ease: "power2.inOut", duration: 0.5 },
        0.1,
      );
      tl.to(
        [heroImageRef.current, labelsBoxRef.current],
        { scale: growScale, ease: "power2.inOut", duration: 0.35 },
        0.55,
      );
      tl.fromTo(
        explorerContentRef.current,
        { opacity: 0 },
        { opacity: 1, ease: "none", duration: 0.25 },
        0.4,
      );
      tl.fromTo(
        leftTextRef.current,
        { x: -60 },
        { x: 0, ease: "power3.out", duration: 0.3 },
        0.45,
      );
      tl.fromTo(
        leftNumeralRef.current,
        { opacity: 0 },
        { opacity: 1, ease: "none", duration: 0.3 },
        0.45,
      );
      tl.fromTo(
        leftEyebrowRef.current,
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, ease: "power2.out", duration: 0.15 },
        0.45,
      );
      tl.fromTo(
        leftHeadingRef.current,
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, ease: "power2.out", duration: 0.18 },
        0.5,
      );
      tl.fromTo(
        leftParagraphRef.current,
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, ease: "power2.out", duration: 0.18 },
        0.55,
      );
      tl.fromTo(
        rightTextRef.current,
        { x: 60 },
        { x: 0, ease: "power3.out", duration: 0.3 },
        0.55,
      );
      tl.fromTo(
        rightNumeralRef.current,
        { opacity: 0 },
        { opacity: 1, ease: "none", duration: 0.3 },
        0.55,
      );
      tl.fromTo(
        rightEyebrowRef.current,
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, ease: "power2.out", duration: 0.15 },
        0.55,
      );
      tl.fromTo(
        rightParagraphRef.current,
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, ease: "power2.out", duration: 0.18 },
        0.6,
      );
      tl.to(
        leftTextRef.current,
        { yPercent: -6, ease: "none", duration: 0.22 },
        0.78,
      );
      tl.to(
        leftNumeralRef.current,
        { yPercent: 4, ease: "none", duration: 0.22 },
        0.78,
      );
      tl.to(
        rightTextRef.current,
        { yPercent: 6, ease: "none", duration: 0.22 },
        0.78,
      );
      tl.to(
        rightNumeralRef.current,
        { yPercent: -4, ease: "none", duration: 0.22 },
        0.78,
      );
      labels.forEach((label, index) => {
        const el = labelRefs.current[index];
        const pointerEl = pointerRefs.current[index];
        if (!el) return;
        tl.fromTo(
          el,
          { opacity: 0, scale: 0.8 },
          { opacity: 1, scale: 1, ease: "power2.out", duration: 0.15 },
          label.at,
        );
        if (pointerEl) {
          tl.fromTo(
            pointerEl,
            { opacity: 0 },
            { opacity: 1, ease: "power2.out", duration: 0.15 },
            label.at,
          );
        }
      });
      tl.to(
        [
          explorerContentRef.current,
          heroImageRef.current,
          labelsBoxRef.current,
        ],
        { opacity: 0, ease: "none", duration: 0.15 },
        1,
      );
      tl.to(
        darkerBgFadeRef.current,
        { opacity: 1, ease: "none", duration: 0.3 },
        1.05,
      );
      tl.fromTo(
        cardsGroupRef.current,
        { opacity: 0 },
        { opacity: 1, ease: "none", duration: 0.25 },
        1.1,
      );
      tl.fromTo(
        leftCardRef.current,
        { x: -60 },
        { x: 0, ease: "power3.out", duration: 0.3 },
        1.15,
      );
      tl.fromTo(
        cardsLeftNumeralRef.current,
        { opacity: 0 },
        { opacity: 1, ease: "none", duration: 0.3 },
        1.15,
      );
      tl.fromTo(
        cardsLeftEyebrowRef.current,
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, ease: "power2.out", duration: 0.15 },
        1.15,
      );
      tl.fromTo(
        cardsLeftHeadingRef.current,
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, ease: "power2.out", duration: 0.18 },
        1.2,
      );
      tl.fromTo(
        cardsLeftParagraphRef.current,
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, ease: "power2.out", duration: 0.18 },
        1.25,
      );
      tl.fromTo(
        rightCardRef.current,
        { x: 60 },
        { x: 0, ease: "power3.out", duration: 0.3 },
        1.25,
      );
      tl.fromTo(
        cardsRightNumeralRef.current,
        { opacity: 0 },
        { opacity: 1, ease: "none", duration: 0.3 },
        1.25,
      );
      tl.fromTo(
        cardsRightEyebrowRef.current,
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, ease: "power2.out", duration: 0.15 },
        1.25,
      );
      tl.fromTo(
        cardsRightHeadingRef.current,
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, ease: "power2.out", duration: 0.18 },
        1.3,
      );
      tl.fromTo(
        brainImgRef.current,
        { opacity: 0, y: 60, scale: 0.88 },
        { opacity: 1, y: -20, scale: 1, ease: "power2.out", duration: 0.5 },
        1.2,
      );
      tl.fromTo(
        highlightRef.current,
        { opacity: 0 },
        { opacity: 1, ease: "none", duration: 0.35 },
        1.2,
      );
      tl.fromTo(
        damageRef.current,
        { opacity: 0, scale: 0.8 },
        { opacity: 1, scale: 1, ease: "power2.out", duration: 0.25 },
        1.45,
      );
      tl.to(
        leftCardRef.current,
        { yPercent: -6, ease: "none", duration: 0.2 },
        1.6,
      );
      tl.to(
        cardsLeftNumeralRef.current,
        { yPercent: 4, ease: "none", duration: 0.2 },
        1.6,
      );
      tl.to(
        rightCardRef.current,
        { yPercent: 6, ease: "none", duration: 0.2 },
        1.6,
      );
      tl.to(
        cardsRightNumeralRef.current,
        { yPercent: -4, ease: "none", duration: 0.2 },
        1.6,
      );
      tl.to(
        brainImgRef.current,
        { yPercent: -4, ease: "none", duration: 0.2 },
        1.6,
      );
    }, sectionRef);
    return () => {
      if (handlePointerMove) {
        stageEl?.removeEventListener("pointermove", handlePointerMove);
      }
      if (handlePointerLeave) {
        stageEl?.removeEventListener("pointerleave", handlePointerLeave);
      }
      ctx.revert();
    };
  }, []);
  return (
    <div ref={sectionRef} className="relative">
      <section
        ref={stageRef}
        className="relative h-screen w-full overflow-hidden bg-cover bg-center"
        style={{ backgroundImage: "url(/landingBg.png)" }}
      >
        {}
        <div
          ref={bgFadeRef}
          className="absolute inset-0 z-0 bg-cover bg-center pointer-events-none"
          style={{ backgroundImage: "url(/Gelap.png)", opacity: 0 }}
          aria-hidden="true"
        />
        {}
        <div
          ref={darkerBgFadeRef}
          className="absolute inset-0 z-0 bg-cover bg-center pointer-events-none"
          style={{ backgroundImage: "url(/Darker-bg.webp)", opacity: 0 }}
          aria-hidden="true"
        />
        {}
        <div className="absolute inset-x-0 top-0 z-10 pt-4 md:pt-16 flex flex-col items-center px-6 pointer-events-none [perspective:900px]">
          <motion.div
            ref={eyebrowRef}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
            className="mb-4 md:mb-6 inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/60 backdrop-blur-sm px-4 py-1.5 text-[10px] md:text-xs font-medium uppercase tracking-[0.25em] text-(--color-secondary)"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-(--color-accent)" />
            Eksplorasi Anatomi Interaktif
          </motion.div>
          <div
            ref={headingTiltRef}
            className="max-w-7xl [transform-style:preserve-3d]"
          >
            <motion.h1
              ref={headingRef}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-center leading-[1.05] "
            >
              <span className="depth-text text-(--color-primary)">
                Jelajahi{" "}
              </span>
              <span className="depth-text text-(--color-accent)">
                Tubuh Manusia
              </span>
              <span className="depth-text text-(--color-primary)">
                {" "}
                dengan{" "}
              </span>
              <span className="depth-text text-(--color-accent)">
                Interaktif.
              </span>
            </motion.h1>
          </div>
        </div>
        {}
        <div
          ref={domeRef}
          className="absolute -bottom-60 left-1/2 -translate-x-1/2 w-[120%] md:w-[100%] z-10 pointer-events-none"
        >
          <div ref={roundShadowRef}>
            <Image
              src="/Round shadow.png"
              alt=""
              width={1500}
              height={400}
              className="w-full h-auto"
              aria-hidden="true"
            />
          </div>
          <div
            ref={circleShadowRef}
            className="absolute inset-0"
            style={{ opacity: 0 }}
          ></div>
        </div>
        {}
        <div className="absolute inset-0 z-20 flex items-center justify-center pointer-events-none">
          <motion.div
            ref={heroImageRef}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="relative w-[280px] sm:w-[340px] md:w-[420px] lg:w-[500px] aspect-[3/4] overflow-hidden"
          >
            {}
            <div ref={imageZoomRef} className="absolute inset-0">
              <Image
                src="/hero-anatomy.png"
                alt="Human anatomy - muscular and skeletal system"
                fill
                priority
                className="object-contain object-top"
                sizes="(max-width: 640px) 280px, (max-width: 768px) 340px, (max-width: 1024px) 420px, 500px"
              />
            </div>
          </motion.div>
        </div>
        {}
        <div className="absolute inset-0 z-20 flex items-center justify-center pointer-events-none">
          <div
            ref={labelsBoxRef}
            className="relative w-[280px] sm:w-[340px] md:w-[420px] lg:w-[500px] aspect-[3/4]"
          >
            <div ref={labelsZoomRef} className="absolute inset-0">
              {}
              <svg
                className="absolute inset-0 w-full h-full pointer-events-none"
                viewBox="0 0 300 400"
                aria-hidden="true"
              >
                {labels.map((label, index) => (
                  <g
                    key={label.text}
                    ref={(el) => {
                      pointerRefs.current[index] = el;
                    }}
                    style={{ opacity: 0 }}
                  >
                    <line
                      x1={(parseFloat(label.point.left) / 100) * 300}
                      y1={(parseFloat(label.point.top) / 100) * 400}
                      x2={(parseFloat(label.left) / 100) * 300}
                      y2={(parseFloat(label.top) / 100) * 400}
                      stroke="rgba(255,255,255,0.85)"
                      strokeWidth="1.5"
                      vectorEffect="non-scaling-stroke"
                    />
                    <circle
                      cx={(parseFloat(label.point.left) / 100) * 300}
                      cy={(parseFloat(label.point.top) / 100) * 400}
                      r="4"
                      fill="#ffffff"
                      stroke="rgba(0,0,0,0.25)"
                      strokeWidth="1"
                      vectorEffect="non-scaling-stroke"
                    />
                  </g>
                ))}
              </svg>
              {labels.map((label, index) => (
                <div
                  key={label.text}
                  ref={(el) => {
                    labelRefs.current[index] = el;
                  }}
                  className="absolute pointer-events-auto"
                  style={{ top: label.top, left: label.left, opacity: 0 }}
                >
                  <FloatingLabel text={label.text} />
                </div>
              ))}
            </div>
          </div>
        </div>
        {}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-30 w-full flex justify-center pointer-events-none">
          <div
            ref={ctaRef}
            className="pointer-events-auto"
            style={{ opacity: 0 }}
          >
            <CTAButton href="/explorer" />
          </div>
        </div>
        {}
        <div
          ref={explorerContentRef}
          className="absolute inset-0 z-10 pointer-events-none"
          style={{ opacity: 0 }}
        >
          <div className="relative h-full max-w-7xl mx-auto px-6 md:px-10">
            <div
              ref={leftTextRef}
              className="absolute top-12 sm:top-24 md:top-28 left-4 sm:left-6 md:left-10 max-w-[160px] sm:max-w-[220px] md:max-w-xs z-10"
            >
              {}
              <span
                ref={leftNumeralRef}
                aria-hidden="true"
                className="pointer-events-none select-none absolute -top-8 -left-2 md:-left-4 text-[90px] md:text-[130px] font-extrabold leading-none text-white/5"
                style={{ opacity: 0 }}
              >
                01
              </span>
              <div className="relative space-y-4">
                <div
                  ref={leftEyebrowRef}
                  className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.25em] text-white/50"
                  style={{ opacity: 0 }}
                >
                  <span className="h-px w-6 bg-white/40" />
                  Kenali Tubuhmu
                </div>
                <h2
                  ref={leftHeadingRef}
                  className="text-2xl sm:text-4xl md:text-5xl font-bold text-white leading-tight"
                  style={{ opacity: 0 }}
                >
                  Ini adalah
                  <br />
                  <span className="font-extrabold">tubuhmu.</span>
                </h2>
                <p
                  ref={leftParagraphRef}
                  className="text-sm md:text-base text-gray-400 leading-relaxed"
                  style={{ opacity: 0 }}
                >
                  Pahami bagaimana stres oksidatif, neurotoksin, dan waktu dapat
                  memengaruhi sel tubuh.
                </p>
              </div>
            </div>
            <div
              ref={rightTextRef}
              className="absolute bottom-12 sm:bottom-16 md:bottom-20 right-4 sm:right-6 md:right-10 max-w-[160px] sm:max-w-[220px] md:max-w-xs text-right z-10"
            >
              {}
              <span
                ref={rightNumeralRef}
                aria-hidden="true"
                className="pointer-events-none select-none absolute -bottom-10 -right-2 md:-right-4 text-[90px] md:text-[130px] font-extrabold leading-none text-white/5"
                style={{ opacity: 0 }}
              >
                02
              </span>
              <div className="relative space-y-3">
                <div
                  ref={rightEyebrowRef}
                  className="flex items-center justify-end gap-2 text-xs font-medium uppercase tracking-[0.25em] text-white/50"
                  style={{ opacity: 0 }}
                >
                  Kesadaran Sejak Dini
                  <span className="h-px w-6 bg-white/40" />
                </div>
                <p
                  ref={rightParagraphRef}
                  className="text-sm md:text-base text-gray-400 leading-relaxed"
                  style={{ opacity: 0 }}
                >
                  Dengan memahami prosesnya, kita dapat lebih sadar akan
                  pentingnya menjaga kesehatan sejak dini.
                </p>
              </div>
            </div>
          </div>
        </div>
        <div
          ref={cardsGroupRef}
          className="absolute inset-0 z-10 flex flex-col items-center justify-center px-6 md:px-10 pointer-events-none"
          style={{ opacity: 0 }}
        >
          {}
          <div
            ref={highlightRef}
            className="absolute top-0 left-1/2 -translate-x-1/2 w-[480px] sm:w-[620px] md:w-[760px] lg:w-[860px] h-[60%] md:h-[65%] pointer-events-none"
            style={{ opacity: 0 }}
            aria-hidden="true"
          >
            <Image
              src="/highlight.png"
              alt=""
              fill
              className="object-contain object-top"
              aria-hidden="true"
            />
          </div>
          {}
          <div
            ref={leftCardRef}
            className="absolute top-12 sm:top-20 md:top-24 left-4 sm:left-6 md:left-10 max-w-[160px] sm:max-w-[220px] md:max-w-xs z-10"
          >
            <span
              ref={cardsLeftNumeralRef}
              aria-hidden="true"
              className="pointer-events-none select-none absolute -top-8 -left-2 md:-left-4 text-[90px] md:text-[130px] font-extrabold leading-none text-white/5"
              style={{ opacity: 0 }}
            >
              03
            </span>
            <div className="relative space-y-4">
              <div
                ref={cardsLeftEyebrowRef}
                className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.25em] text-white/50"
                style={{ opacity: 0 }}
              >
                <span className="h-px w-6 bg-white/40" />
                Dampak Nyata
              </div>
              <h3
                ref={cardsLeftHeadingRef}
                className="text-2xl sm:text-3xl md:text-4xl font-bold text-white leading-tight"
                style={{ opacity: 0 }}
              >
                Tubuhmu
                <br />
                <span className="text-gray-400 italic">mencerminkan</span>
              </h3>
              <p
                ref={cardsLeftParagraphRef}
                className="text-sm md:text-base text-gray-500 leading-relaxed max-w-sm"
                style={{ opacity: 0 }}
              >
                Mengenali proses tersebut membantumu memahami tubuh dengan lebih
                baik serta mengambil langkah untuk menjaganya sejak dini.
              </p>
            </div>
          </div>
          {}
          <div
            ref={rightCardRef}
            className="absolute bottom-12 sm:bottom-24 md:bottom-28 right-4 sm:right-6 md:right-10 max-w-[160px] sm:max-w-[220px] md:max-w-xs text-right z-10"
          >
            <span
              ref={cardsRightNumeralRef}
              aria-hidden="true"
              className="pointer-events-none select-none absolute -bottom-10 -right-2 md:-right-4 text-[90px] md:text-[130px] font-extrabold leading-none text-white/5"
              style={{ opacity: 0 }}
            >
              04
            </span>
            <div className="relative space-y-3">
              <div
                ref={cardsRightEyebrowRef}
                className="flex items-center justify-end gap-2 text-xs font-medium uppercase tracking-[0.25em] text-white/50"
                style={{ opacity: 0 }}
              >
                Waktunya Bertindak
                <span className="h-px w-6 bg-white/40" />
              </div>
              <h3
                ref={cardsRightHeadingRef}
                className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight"
                style={{ opacity: 0 }}
              >
                Setiap pilihan
                <br />
                <span className="text-gray-400 italic">yang kamu</span>
                <br />
                <span className="text-gray-400 italic">ambil.</span>
              </h3>
            </div>
          </div>
          {}
          <div
            ref={brainImgRef}
            className="relative flex justify-center"
            style={{ opacity: 0 }}
          >
            <div className="relative w-[260px] sm:w-[320px] md:w-[400px] lg:w-[460px] aspect-[4/3]">
              <Image
                src="/Brain.webp"
                alt="Human brain anatomy"
                fill
                className="object-contain"
                sizes="(max-width: 640px) 260px, (max-width: 768px) 320px, (max-width: 1024px) 400px, 460px"
              />
              <div
                ref={damageRef}
                className="absolute top-[8%] right-[6%] w-[55%] h-[55%] pointer-events-none mix-blend-screen"
                style={{ opacity: 0 }}
                aria-hidden="true"
              >
                <Image
                  src="/Damage.webp"
                  alt=""
                  fill
                  className="object-contain"
                  aria-hidden="true"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
