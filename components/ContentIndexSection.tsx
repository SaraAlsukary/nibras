"use client";

import { motion } from "framer-motion";
import { Brain, Feather, Flame, Landmark, Library, PenTool } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 36 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const literatureItems = [
  {
    title: "مقالات",
    tag: "#من_زاوية_مختلفة",
    desc: "قراءات عميقة تطرح الأفكار من منظور غير مألوف، وتفتح أبواب التأمل والنقاش الواعي.",
    icon: PenTool,
  },
  {
    title: "روايات",
    tag: "#حجر_الأرواح",
    desc: "عوالم خيالية تحاكي الواقع وتغوص في أعماق النفس البشرية لتنير العقل والوجدان.",
    icon: Flame,
  },
  {
    title: "خواطر واقتباسات",
    tag: "#ترانيم_قلم",
    desc: "نصوص وجدانية دافئة ومقتطفات تختصر الشعور وتترك أثراً هادئاً في قلب القارئ.",
    icon: Feather,
  },
];

const knowledgeItems = [
  {
    title: "علم النفس",
    tag: "#علم_نفس",
    desc: "مفاهيم وتجارب لفهم الذات، تحليل السلوك الإنساني، والتعامل بوعي مع تحديات الحياة.",
    icon: Brain,
  },
  {
    title: "التاريخ",
    tag: "#تاريخ",
    desc: "رحلات في ذاكرة الشعوب والأحداث التي شكلت الحاضر لنستخلص منها العبر والبصيرة.",
    icon: Landmark,
  },
  {
    title: "مراجعات وتقييم كتب",
    tag: "#كتب",
    desc: "قراءات نقدية وتلخيصات أمينة تساعدك على اختيار كتابك القادم بثقة وشغف.",
    icon: Library,
  },
];

export default function ContentIndexSection() {
  return (
    <section id="index" className="relative z-10 mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="mb-14 text-center"
      >
        <span className="text-sm font-bold tracking-wider text-[#FF6B00]">
          📌 فهرس المحتوى
        </span>
        <h2 className="mt-2 text-3xl font-black text-[#FDF8F0] sm:text-5xl">
          دليل قناة <span className="text-[#F59E0B]">نبراس</span> ✨
        </h2>
      </motion.div>

      <div className="mb-14">
        <div className="mb-6 flex items-center gap-3">
          <span className="text-2xl">📖</span>
          <h3 className="text-2xl font-extrabold text-[#F59E0B]">الأدب والتدوينات</h3>
          <div className="h-[1px] flex-1 bg-gradient-to-l from-[#F59E0B]/40 to-transparent" />
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {literatureItems.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.tag}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.12, duration: 0.6 }}
                whileHover={{ y: -6 }}
                className="group rounded-2xl border border-[#F59E0B]/20 bg-[#110E0B] p-6 transition-all hover:border-[#FF6B00]/60 hover:shadow-[0_12px_35px_rgba(255,107,0,0.15)]"
              >
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#FF6B00]/15 text-[#FF6B00] transition-transform group-hover:scale-110">
                  <Icon className="h-6 w-6" />
                </div>
                <h4 className="text-xl font-bold text-[#FDF8F0]">{item.title}</h4>
                <span className="mt-1 inline-block text-sm font-bold text-[#F59E0B]">
                  {item.tag}
                </span>
                <p className="mt-3 text-sm leading-relaxed text-[#FDF8F0]/75">
                  {item.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>

      <div>
        <div className="mb-6 flex items-center gap-3">
          <span className="text-2xl">🧠</span>
          <h3 className="text-2xl font-extrabold text-[#F59E0B]">المعرفة والعلوم</h3>
          <div className="h-[1px] flex-1 bg-gradient-to-l from-[#F59E0B]/40 to-transparent" />
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {knowledgeItems.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.tag}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.12, duration: 0.6 }}
                whileHover={{ y: -6 }}
                className="group rounded-2xl border border-[#F59E0B]/20 bg-[#110E0B] p-6 transition-all hover:border-[#FF6B00]/60 hover:shadow-[0_12px_35px_rgba(255,107,0,0.15)]"
              >
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#F59E0B]/15 text-[#F59E0B] transition-transform group-hover:scale-110">
                  <Icon className="h-6 w-6" />
                </div>
                <h4 className="text-xl font-bold text-[#FDF8F0]">{item.title}</h4>
                <span className="mt-1 inline-block text-sm font-bold text-[#FF6B00]">
                  {item.tag}
                </span>
                <p className="mt-3 text-sm leading-relaxed text-[#FDF8F0]/75">
                  {item.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
