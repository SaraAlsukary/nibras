"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowDown, Flame, Send, Sparkles } from "lucide-react";

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative z-10 flex min-h-[90vh] flex-col items-center justify-center px-4 py-16 text-center"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, ease: "easeOut" }}
        className="relative mb-8"
      >
        <div className="ember-glow absolute -inset-4 rounded-full bg-gradient-to-tr from-[#FF6B00]/30 via-[#F59E0B]/20 to-transparent blur-2xl" />
        <div className="relative h-44 w-44 overflow-hidden rounded-full border-2 border-[#FF6B00]/80 bg-black shadow-[0_0_50px_rgba(255,107,0,0.35)] sm:h-56 sm:w-56">
          <Image
            src="/logo.jpg"
            alt="نبراس - شعلة روح منبعثة من قلم"
            fill
            priority
            className="object-cover"
          />
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25, duration: 0.7 }}
        className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#F59E0B]/30 bg-[#110E0B]/80 px-4 py-1.5 text-sm text-[#F59E0B]"
      >
        <Sparkles className="h-4 w-4" />
        <span>فريق كتابي يضيء العتمة بالحرف والمعرفة</span>
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35, duration: 0.8 }}
        className="inline-block bg-gradient-to-b from-[#FDF8F0] via-[#F59E0B] to-[#FF6B00] bg-clip-text py-1 text-5xl font-black leading-[1.35] text-transparent sm:text-7xl"
      >
        نبراس
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.8 }}
        className="mt-4 max-w-2xl font-serif text-2xl text-[#FDF8F0]/90 sm:text-3xl"
      >
        — شعلة روحٍ منبعثة من قلم —
      </motion.p>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.65, duration: 0.8 }}
        className="mt-4 max-w-xl text-base leading-relaxed text-[#FDF8F0]/70 sm:text-lg"
      >
        نؤمن أن الكلمة الصادقة أثرٌ لا يزول، وأن لكل قلمٍ بصمةً تستحق أن تبقى مضيئة في دروب القراء.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.7 }}
        className="mt-10 flex flex-wrap items-center justify-center gap-4"
      >
        <a
          href="#join"
          className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-l from-[#FF6B00] to-[#F59E0B] px-8 py-4 text-lg font-extrabold text-[#050505] shadow-[0_0_30px_rgba(255,107,0,0.45)] transition-all hover:scale-105 hover:shadow-[0_0_45px_rgba(255,107,0,0.7)]"
        >
          <Flame className="h-5 w-5 transition-transform group-hover:rotate-12" />
          <span>انضم إلينا</span>
        </a>

        <a
          href="https://t.me/Nibras98"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-[#F59E0B]/40 bg-[#110E0B]/70 px-7 py-4 text-base font-bold text-[#F59E0B] backdrop-blur-sm transition-all hover:border-[#FF6B00] hover:bg-[#FF6B00]/10"
        >
          <Send className="h-4 w-4" />
          <span>زيارة قناة التلجرام</span>
        </a>
      </motion.div>

      <motion.a
        href="#manifesto"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="mt-16 text-[#F59E0B]/60 transition-colors hover:text-[#FF6B00]"
        aria-label="النزول للأسفل"
      >
        <ArrowDown className="h-6 w-6" />
      </motion.a>
    </section>
  );
}
