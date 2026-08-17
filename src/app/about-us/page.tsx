"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  RiInformationLine,
  RiTeamLine,
  RiPulseLine,
  RiArrowRightLine,
  RiStarFill,
} from "react-icons/ri";
import Navbar from "@/components/Navbar";
import {
  motion,
  useMotionValue,
  useTransform,
  animate,
  useInView,
} from "framer-motion";

function AnimatedNumber({ value }: { value: number }) {
  const count = useMotionValue(0);
  const rounded = useTransform(count, Math.round);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (inView) {
      const animation = animate(count, value, { duration: 2, ease: "easeOut" });
      return animation.stop;
    }
  }, [inView, value, count]);

  return <motion.span ref={ref}>{rounded}</motion.span>;
}

function AnimatedFloat({ value }: { value: number }) {
  const count = useMotionValue(0);
  const formatted = useTransform(count, (latest) => latest.toFixed(1));
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (inView) {
      const animation = animate(count, value, { duration: 2, ease: "easeOut" });
      return animation.stop;
    }
  }, [inView, value, count]);

  return <motion.span ref={ref}>{formatted}</motion.span>;
}

export default function AboutUsPage() {
  return (
    <main
      className="min-h-screen bg-white"
      style={{
        backgroundImage: "url('/landingBg.png')",
        backgroundRepeat: "repeat",
      }}
    >
      <Navbar />

      {/* Hero Section */}
      <section className="px-6 md:px-10 max-w-7xl mx-auto py-20 md:py-28">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl"
        >
          <div className="inline-block bg-gray-100 rounded-full px-4 py-1.5 mb-6">
            <span className="text-xs font-semibold tracking-wider text-gray-600 uppercase">
              PLATFORM ANATOMI MANUSIA
            </span>
          </div>

          <h1 className="text-4xl md:text-6xl font-bold leading-[1.1] mb-6 tracking-tight text-(--color-primary)">
            Memahami <span className="text-gray-500">tubuhmu</span>
            <br />
            seharusnya tidak sulit.
          </h1>

          <p className="text-lg text-gray-500 mb-10 max-w-xl leading-relaxed">
            Kenali anatomi organ tubuh manusia melalui model 2D yang dirancang
            agar proses belajar menjadi lebih mudah, menarik, dan bermakna.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4">
            <Link
              href="/explorer"
              className="bg-(--color-primary) text-white px-8 py-3.5 rounded-full font-medium hover:bg-black transition-colors w-full sm:w-auto text-center"
            >
              Mulai Belajar
            </Link>
            <Link
              href="/contact"
              className="bg-white text-(--color-primary) border border-gray-200 px-8 py-3.5 rounded-full font-medium hover:border-gray-400 transition-colors w-full sm:w-auto text-center"
            >
              Hubungi Kami
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="bg-[#1a1a1a] text-white py-16">
        <div className="max-w-7xl mx-auto px-6 md:px-10 grid grid-cols-2 md:grid-cols-4 gap-y-12 gap-x-8 md:divide-x divide-gray-700">
          <div className="flex flex-col items-center justify-center text-center">
            <h3 className="text-4xl md:text-5xl font-bold mb-2">
              <AnimatedNumber value={200} />+
            </h3>
            <p className="text-gray-400 text-sm">Organ & Struktur Tubuh</p>
          </div>
          <div className="flex flex-col items-center justify-center text-center md:pl-8">
            <h3 className="text-4xl md:text-5xl font-bold mb-2">
              <AnimatedNumber value={50} />
              K+
            </h3>
            <p className="text-gray-400 text-sm">Pengguna Aktif</p>
          </div>
          <div className="flex flex-col items-center justify-center text-center md:pl-8">
            <h3 className="text-4xl md:text-5xl font-bold mb-2">
              <AnimatedNumber value={12} />
            </h3>
            <p className="text-gray-400 text-sm">Sistem Tubuh Lengkap</p>
          </div>
          <div className="flex flex-col items-center justify-center text-center md:pl-8">
            <h3 className="text-4xl md:text-5xl font-bold mb-2 flex items-center gap-1">
              <AnimatedFloat value={4.9} /> <RiStarFill size={28} />
            </h3>
            <p className="text-gray-400 text-sm">Rating Pengguna</p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 px-6 md:px-10 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="text-xs font-semibold tracking-wider text-gray-400 uppercase mb-3 block">
            FITUR UNGGULAN
          </span>
          <h2 className="text-3xl md:text-5xl font-bold max-w-2xl leading-tight text-(--color-primary)">
            Semua yang kamu
            <br />
            butuhkan untuk belajar
            <br />
            anatomi
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Card 1 */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex flex-col bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-sm"
          >
            <div className="relative h-64 w-full bg-gray-100">
              <Image
                src="/skeleton.png"
                alt="Skeleton"
                fill
                className="object-cover"
              />
            </div>
            <div className="p-8">
              <p className="text-gray-600 leading-relaxed text-sm md:text-base">
                Jelajahi setiap bagian tubuh manusia melalui ilustrasi 2D
                animasi yang interaktif, dapat diperbesar untuk melihat detail,
                dan dipelajari secara mendalam.
              </p>
            </div>
          </motion.div>

          {/* Card 2 */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-sm"
          >
            <div className="relative h-64 w-full bg-gray-100">
              <Image
                src="/stetoscope.png"
                alt="Stethoscope"
                fill
                className="object-cover"
              />
            </div>
            <div className="p-8">
              <p className="text-gray-600 leading-relaxed text-sm md:text-base">
                Pahami fungsi dan peran setiap bagian tubuh, kenali kemungkinan
                gangguan kesehatan, dan pelajari langkah tepat untuk menjaga
                kesehatan tubuh.
              </p>
            </div>
          </motion.div>

          {/* Card 3 */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-sm"
          >
            <div className="relative h-64 w-full bg-[#4068c5]">
              <Image
                src="/heart.png"
                alt="Heart"
                fill
                className="object-cover"
              />
            </div>
            <div className="p-8">
              <p className="text-gray-600 leading-relaxed text-sm md:text-base">
                Pelajari fungsi setiap organ dan tips menjaga kesehatan tubuh
                berdasarkan pengetahuan anatomi yang akurat dan terpercaya.
              </p>
            </div>
          </motion.div>

          {/* Card 4 */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-sm"
          >
            <div className="relative h-64 w-full bg-[#8c947c]">
              <Image
                src="/anatomy.png"
                alt="Anatomy"
                fill
                className="object-cover"
              />
            </div>
            <div className="p-8">
              <p className="text-gray-600 leading-relaxed text-sm md:text-base">
                Akses pustaka anatomi komprehensif dengan sistem organ,
                penjelasan detail, dan referensi ilmiah yang mudah dipahami.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Mission Section */}
      <section className=" py-24 px-6 md:px-10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8 }}
            className="max-w-lg"
          >
            <span className="text-xs font-semibold tracking-wider text-gray-400 uppercase mb-3 block">
              MISI KAMI
            </span>
            <h2 className="text-3xl md:text-5xl font-bold leading-tight mb-6 text-(--color-primary)">
              Membuat ilmu anatomi dapat diakses oleh semua orang
            </h2>
            <p className="text-gray-600 leading-relaxed mb-8 text-sm md:text-base">
              Anitomy hadir dengan keyakinan bahwa memahami tubuh sendiri adalah
              hak setiap orang. Kami membangun platform yang menggabungkan
              ketepatan ilmiah dengan kemudahan belajar—sehingga siapa pun, di
              mana pun, dapat memahami anatomi tubuh manusia dengan cara yang
              menyenangkan.
            </p>
            <Link
              href="#fitur"
              className="inline-flex items-center gap-2 border text-black border-gray-300 rounded-full px-6 py-3 text-sm font-medium hover:border-gray-400 transition-colors bg-white"
            >
              Pelajari lebih lanjut
              <RiArrowRightLine size={18} />
            </Link>
          </motion.div>

          <div className="flex flex-col gap-6">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="bg-gray-100 p-8 rounded-2xl flex items-start gap-6 border border-gray-200/50"
            >
              <div className="bg-black text-white p-3 rounded-xl shrink-0 mt-1">
                <RiInformationLine size={24} />
              </div>
              <div>
                <h3 className="font-bold text-lg mb-2 text-(--color-primary)">
                  Akurasi Ilmiah
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Setiap konten diverifikasi oleh pakar medis dan ahli anatomi
                  untuk memastikan keakuratan informasi.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="bg-gray-100 p-8 rounded-2xl flex items-start gap-6 border border-gray-200/50"
            >
              <div className="bg-black text-white p-3 rounded-xl shrink-0 mt-1">
                <RiTeamLine size={24} />
              </div>
              <div>
                <h3 className="font-bold text-lg mb-2 text-(--color-primary)">
                  Aksesibel untuk Semua
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Dirancang agar dapat digunakan oleh pelajar, mahasiswa
                  kedokteran, hingga masyarakat umum.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="bg-gray-100 p-8 rounded-2xl flex items-start gap-6 border border-gray-200/50"
            >
              <div className="bg-black text-white p-3 rounded-xl shrink-0 mt-1">
                <RiPulseLine size={24} />
              </div>
              <div>
                <h3 className="font-bold text-lg mb-2 text-(--color-primary)">
                  Belajar Interaktif
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Pendekatan visual dan interaktif yang membuat proses belajar
                  anatomi menjadi lebih menyenangkan dan efektif.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-[#1a1a1a] text-white py-32 px-6 md:px-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mx-auto"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight leading-tight">
            Siap mulai perjalanan belajar
            <br />
            anatomimu?
          </h2>
          <p className="text-gray-400 mb-10 max-w-lg mx-auto text-sm md:text-base leading-relaxed">
            Bergabunglah dengan ribuan pengguna yang telah memahami tubuh mereka
            lebih baik bersama Anitomy.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/explorer"
              className="bg-white text-black font-semibold px-8 py-3.5 rounded-full hover:bg-gray-100 transition-colors"
            >
              Mulai Gratis
            </Link>
            <Link
              href="/contact"
              className="bg-transparent border border-gray-600 text-white font-semibold px-8 py-3.5 rounded-full hover:border-gray-400 transition-colors"
            >
              Hubungi Tim Kami
            </Link>
          </div>
        </motion.div>
      </section>
    </main>
  );
}
