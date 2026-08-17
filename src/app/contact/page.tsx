"use client";

import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import {
  RiMailLine,
  RiPhoneLine,
  RiMapPinLine,
  RiInstagramLine,
  RiTwitterXLine,
  RiYoutubeLine,
  RiLinkedinBoxLine,
} from "react-icons/ri";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [responseMessage, setResponseMessage] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setResponseMessage("");

    try {
      const res = await fetch(
        "https://smtp-handler.vercel.app/api/send-email",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        },
      );
      const data = await res.json();

      if (data.success) {
        setStatus("success");
        setResponseMessage(data.message || "Email sent successfully!");
        setFormData({ name: "", email: "", subject: "", message: "" });
      } else {
        setStatus("error");
        setResponseMessage(data.error || "Failed to send email.");
      }
    } catch (error) {
      setStatus("error");
      setResponseMessage("Failed to send email. Please try again later.");
    }
  };

  return (
    <main
      className="min-h-screen bg-[#111111] text-white flex flex-col bg-cover bg-center bg-no-repeat bg-fixed"
      style={{ backgroundImage: "url('/dark-bg.webp')" }}
    >
      <Navbar variant="dark" />

      <div className="flex-grow py-16 px-6 md:px-10">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h1 className="text-3xl md:text-5xl font-bold mb-4 tracking-tight">
            Hubungi Kami
          </h1>
          <p className="text-gray-400 text-sm md:text-base leading-relaxed max-w-2xl mx-auto">
            Butuh bantuan? Punya pertanyaan, umpan balik, atau ide kolaborasi?
            Silakan kirim pesan - kami senang membantu.
          </p>
        </div>

        {/* Content Grid */}
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column: Form */}
          <div className="lg:col-span-2 bg-[#1a1a1a]/80 backdrop-blur-md rounded-3xl p-8 md:p-10 border border-white/5 shadow-2xl">
            <div className="mb-8">
              <h2 className="text-xl font-bold mb-2">Formulir Kontak</h2>
              <p className="text-gray-400 text-sm">
                Isi formulir di bawah ini. Kami akan merespons secepatnya.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label
                  htmlFor="name"
                  className="block text-xs font-semibold text-gray-300 mb-2"
                >
                  Nama
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Tulis nama Anda"
                  className="w-full bg-[#111] border border-white/10 rounded-xl px-4 py-3.5 text-sm focus:outline-none focus:border-white/30 transition-colors placeholder:text-gray-600"
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-xs font-semibold text-gray-300 mb-2"
                >
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="nama@contoh.com"
                  className="w-full bg-[#111] border border-white/10 rounded-xl px-4 py-3.5 text-sm focus:outline-none focus:border-white/30 transition-colors placeholder:text-gray-600"
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="subject"
                  className="block text-xs font-semibold text-gray-300 mb-2"
                >
                  Subjek
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Pilih topik (umum, kerja sama, umpan balik)"
                  className="w-full bg-[#111] border border-white/10 rounded-xl px-4 py-3.5 text-sm focus:outline-none focus:border-white/30 transition-colors placeholder:text-gray-600"
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-xs font-semibold text-gray-300 mb-2"
                >
                  Pesan
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tulis pesan Anda..."
                  rows={5}
                  className="w-full bg-[#111] border border-white/10 rounded-xl px-4 py-3.5 text-sm focus:outline-none focus:border-white/30 transition-colors placeholder:text-gray-600 resize-none"
                  required
                />
              </div>

              {/* Status Messages */}
              {status === "success" && (
                <div className="p-4 bg-green-500/10 border border-green-500/20 text-green-400 rounded-xl text-sm">
                  {responseMessage}
                </div>
              )}
              {status === "error" && (
                <div className="p-4 bg-red-500/10 border border-red-500/20 text-red-400 rounded-xl text-sm">
                  {responseMessage}
                </div>
              )}

              <button
                type="submit"
                disabled={status === "loading"}
                className="w-full bg-white text-black font-semibold rounded-xl px-4 py-4 text-sm hover:bg-gray-200 transition-colors disabled:opacity-70 disabled:cursor-not-allowed mt-4"
              >
                {status === "loading" ? "Mengirim..." : "Kirim Pesan"}
              </button>
            </form>
          </div>

          {/* Right Column: Contact Info & Socials */}
          <div className="space-y-6">
            {/* Contact Info Card */}
            <div className="bg-[#1a1a1a]/80 backdrop-blur-md rounded-3xl p-8 border border-white/5 shadow-2xl">
              <h2 className="text-lg font-bold mb-6">Informasi Kontak</h2>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="bg-[#111] p-2.5 rounded-full border border-white/10 shrink-0">
                    <RiMailLine size={18} className="text-gray-300" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 mb-1">Email</p>
                    <p className="text-sm font-medium">support@anatomia.id</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-[#111] p-2.5 rounded-full border border-white/10 shrink-0">
                    <RiPhoneLine size={18} className="text-gray-300" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 mb-1">Telepon</p>
                    <p className="text-sm font-medium">+62 21 5555 8888</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-[#111] p-2.5 rounded-full border border-white/10 shrink-0">
                    <RiMapPinLine size={18} className="text-gray-300" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 mb-1">Alamat</p>
                    <p className="text-sm font-medium">Jakarta, Indonesia</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Media Card */}
            <div className="bg-[#1a1a1a]/80 backdrop-blur-md rounded-3xl p-8 border border-white/5 shadow-2xl">
              <h2 className="text-lg font-bold mb-6">Media Sosial</h2>
              <div className="flex flex-wrap gap-3">
                <a
                  href="#"
                  className="flex items-center gap-2 bg-[#111] border border-white/10 rounded-full px-4 py-2 hover:bg-white/5 transition-colors text-xs font-medium"
                >
                  <RiInstagramLine size={16} /> Instagram
                </a>
                <a
                  href="#"
                  className="flex items-center gap-2 bg-[#111] border border-white/10 rounded-full px-4 py-2 hover:bg-white/5 transition-colors text-xs font-medium"
                >
                  <RiTwitterXLine size={16} /> Twitter/X
                </a>
                <a
                  href="#"
                  className="flex items-center gap-2 bg-[#111] border border-white/10 rounded-full px-4 py-2 hover:bg-white/5 transition-colors text-xs font-medium"
                >
                  <RiYoutubeLine size={16} /> YouTube
                </a>
                <a
                  href="#"
                  className="flex items-center gap-2 bg-[#111] border border-white/10 rounded-full px-4 py-2 hover:bg-white/5 transition-colors text-xs font-medium"
                >
                  <RiLinkedinBoxLine size={16} /> LinkedIn
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
