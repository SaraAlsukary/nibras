"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { Menu, X } from "lucide-react";

const navLinks = [
  { href: "#manifesto", label: "كيف تصبح نبراساً؟" },
  { href: "#about", label: "عن الفريق" },
  { href: "#books", label: "كتب نبراس" },
  { href: "#index", label: "فهرس المحتوى" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#F59E0B]/15 bg-[#050505]/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <a href="#hero" className="flex items-center gap-3">
          <div className="relative h-10 w-10 overflow-hidden rounded-full border border-[#F59E0B]/60 shadow-[0_0_15px_rgba(255,107,0,0.3)]">
            <Image src="/logo.jpg" alt="شعار نبراس" fill className="object-cover" />
          </div>
          <div>
            <span className="block text-xl font-extrabold leading-none text-[#F59E0B]">
              نبراس
            </span>
            <span className="text-[11px] text-[#FDF8F0]/70">
              شعلة روح منبعثة من قلم
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-7 text-sm font-semibold text-[#FDF8F0]/80 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-[#F59E0B]"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#join"
            className="rounded-full bg-gradient-to-l from-[#FF6B00] to-[#F59E0B] px-5 py-2 font-bold text-[#050505] shadow-[0_0_20px_rgba(255,107,0,0.35)] transition-transform hover:scale-105"
          >
            انضم إلينا
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "إغلاق القائمة" : "فتح القائمة"}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#F59E0B]/30 bg-[#110E0B] text-[#F59E0B] transition-colors hover:border-[#FF6B00] md:hidden"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden border-t border-[#F59E0B]/15 bg-[#090705] md:hidden"
          >
            <div className="flex flex-col gap-2 px-4 py-4 text-sm font-semibold text-[#FDF8F0]/90">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-xl px-3 py-2.5 transition-colors hover:bg-[#FF6B00]/10 hover:text-[#F59E0B]"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#join"
                onClick={() => setMenuOpen(false)}
                className="mt-2 rounded-xl bg-gradient-to-l from-[#FF6B00] to-[#F59E0B] px-4 py-3 text-center font-extrabold text-[#050505]"
              >
                انضم إلينا
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
