"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { BookOpen, Crown, ExternalLink } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 36 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export default function AboutAndLeaderSection() {
  return (
    <>
      <section id="about" className="relative z-10 mx-auto max-w-5xl px-4 py-14 sm:px-6">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="rounded-3xl border border-[#F59E0B]/20 bg-[#110E0B] p-8 transition-colors hover:border-[#FF6B00]/50 sm:p-10"
        >
          <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FF6B00]/15 text-[#FF6B00]">
            <BookOpen className="h-6 w-6" />
          </div>
          <h3 className="mb-3 text-2xl font-extrabold text-[#F59E0B] sm:text-3xl">
            من نحن؟ | فريق نبراس الكتابي
          </h3>
          <p className="text-lg leading-relaxed text-[#FDF8F0]/85 sm:text-xl">
            نبراس مساحة أدبية ومعرفية تجمع الكتّاب والمفكرين وأصحاب الشغف بالكلمة الهادفة. نكتب لنفهم أنفسنا والعالم، وننشر المقالات والروايات والخواطر والعلوم الإنسانية بأسلوبٍ صادقٍ يجمع بين جمال الحرف وعمق المعنى.
          </p>
        </motion.div>
      </section>

      <section
        id="leader"
        className="relative z-10 mx-auto max-w-5xl px-4 pb-14 pt-36 sm:px-6 sm:pt-44"
      >
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="relative rounded-3xl border border-[#F59E0B]/30 bg-gradient-to-b from-[#1A130D] via-[#130F0B] to-[#0D0A08] px-8 pb-10 pt-36 shadow-[0_25px_70px_rgba(0,0,0,0.75)] transition-colors hover:border-[#FF6B00]/65 sm:px-12 sm:pb-12 sm:pt-44"
        >
          <div className="absolute -top-32 left-1/2 h-64 w-64 -translate-x-1/2 overflow-hidden rounded-3xl border-2 border-[#FF6B00]/80 bg-[#050505] shadow-[0_0_50px_rgba(255,107,0,0.35)] sm:-top-40 sm:h-80 sm:w-80">
            <Image
              src="/leader.jpeg"
              alt="سارة السكري - قائدة فريق نبراس"
              fill
              className="object-cover"
            />
          </div>

          <div className="flex flex-col items-center text-center">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#F59E0B]/35 bg-[#F59E0B]/10 px-4 py-1.5 text-sm font-bold text-[#F59E0B]">
              <Crown className="h-4 w-4 text-[#FF6B00]" />
              <span>قائدة فريق نبراس</span>
            </div>

            <h2 className="mt-2 text-3xl font-black text-[#FDF8F0] sm:text-5xl">
              سارة السكري
            </h2>

            <p className="mt-5 max-w-3xl text-base leading-[1.95] text-[#FDF8F0]/90 sm:text-2xl">
              مهندسة وكاتبة تجمع بين دقة الحروف ووهج السرد. ألّفت روايات عديدة من أبرزها{" "}
              <span className="font-bold text-[#F59E0B]">«حجر الأرواح»</span>،{" "}
              <span className="font-bold text-[#F59E0B]">«غيبوبة»</span>،{" "}
              <span className="font-bold text-[#F59E0B]">«أنتَ الغريب»</span>، و
              <span className="font-bold text-[#F59E0B]">«ذكريات عنها هي»</span>.
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <a
                href="https://www.wattpad.com/user/SaraAlsukary"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#F59E0B]/50 bg-[#FF6B00]/15 px-6 py-3 text-base font-bold text-[#F59E0B] transition-all hover:border-[#FF6B00] hover:bg-[#FF6B00] hover:text-[#050505]"
              >
                <ExternalLink className="h-4 w-4" />
                <span className="text-xs">حساب الواتباد</span>
              </a>
            </div>
          </div>
        </motion.div>
      </section>
    </>
  );
}
