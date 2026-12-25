"use client";

import { motion } from "framer-motion";
import { Flame } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 36 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export default function QuoteSection() {
  return (
    <section className="relative z-10 mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="rounded-3xl border border-[#FF6B00]/30 bg-gradient-to-l from-[#1C1208] via-[#110E0B] to-[#1C1208] p-8 text-center sm:p-12"
      >
        <Flame className="mx-auto mb-4 h-10 w-10 text-[#FF6B00]" />
        <p className="font-serif text-lg font-bold leading-relaxed text-[#FDF8F0] sm:text-4xl">
          «الكتابة ليست حروفاً تُصفّ على الورق.. بل أرواحٌ توقدُ في عتمة الطريق نبراساً»
        </p>
        <p className="mt-4 text-sm font-bold text-[#F59E0B]">فريق نبراس الكتابي</p>
      </motion.div>
    </section>
  );
}
