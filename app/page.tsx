"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import {
  Flame,
  BookOpen,
  Feather,
  Brain,
  Landmark,
  Library,
  PenTool,
  Send,
  Sparkles,
  Share2,
  X,
  ArrowDown,
  Crown,
  CheckCircle2,
  ExternalLink,
  Instagram,
  Globe,
} from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 36 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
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

export default function NibrasHomePage() {
  const [socialOpen, setSocialOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    country: "",
    worksLink: "",
    wattpadProfile: "",
    telegramProfile: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    // يمكنك لاحقاً ربط البيانات بـ API Route أو بوت تلجرام أو Google Sheets
  };

  return (
    <main className="relative min-h-screen bg-[#050505] text-[#FDF8F0] overflow-hidden">
      {/* خلفية ضوئية خفيفة تحاكي توهج الشعلة */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div className="absolute -top-40 right-1/2 translate-x-1/2 h-[520px] w-[520px] rounded-full bg-[#FF6B00]/15 blur-[140px]" />
        <div className="absolute top-[45%] -left-40 h-[400px] w-[400px] rounded-full bg-[#D97706]/10 blur-[130px]" />
        <div className="absolute bottom-0 right-0 h-[420px] w-[420px] rounded-full bg-[#FF6B00]/10 blur-[140px]" />
      </div>

      {/* شريط تنقل علوي أنيق */}
      <header className="sticky top-0 z-40 border-b border-[#F59E0B]/15 bg-[#050505]/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
          <a href="#hero" className="flex items-center gap-3">
            <div className="relative h-10 w-10 overflow-hidden rounded-full border border-[#F59E0B]/60 shadow-[0_0_15px_rgba(255,107,0,0.3)]">
              <Image
                src="/nibras-logo.jpg"
                alt="شعار نبراس"
                fill
                className="object-cover"
              />
            </div>
            <div>
              <span className="block text-xl font-extrabold text-[#F59E0B] leading-none">
                نبراس
              </span>
              <span className="text-[11px] text-[#FDF8F0]/70">
                شعلة روح منبعثة من قلم
              </span>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-7 text-sm font-semibold text-[#FDF8F0]/80">
            <a href="#manifesto" className="hover:text-[#F59E0B] transition-colors">
              كيف تصبح نبراساً؟
            </a>
            <a href="#about" className="hover:text-[#F59E0B] transition-colors">
              عن الفريق
            </a>
            <a href="#index" className="hover:text-[#F59E0B] transition-colors">
              فهرس المحتوى
            </a>
            <a
              href="#join"
              className="rounded-full bg-gradient-to-l from-[#FF6B00] to-[#F59E0B] px-5 py-2 text-[#050505] font-bold shadow-[0_0_20px_rgba(255,107,0,0.35)] hover:scale-105 transition-transform"
            >
              انضم إلينا
            </a>
          </nav>
        </div>
      </header>

      {/* ================= HERO SECTION ================= */}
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
          <div className="relative h-44 w-44 sm:h-56 sm:w-56 overflow-hidden rounded-full border-2 border-[#FF6B00]/80 bg-black shadow-[0_0_50px_rgba(255,107,0,0.35)]">
            <Image
              src="/nibras-logo.jpg"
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
          className="bg-gradient-to-b from-[#FDF8F0] via-[#F59E0B] to-[#FF6B00] bg-clip-text text-5xl sm:text-7xl font-black text-transparent tracking-tight"
        >
          نبراس
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="mt-4 max-w-2xl font-serif text-2xl sm:text-3xl text-[#FDF8F0]/90"
        >
          — شعلة روحٍ منبعثة من قلم —
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.65, duration: 0.8 }}
          className="mt-4 max-w-xl text-base sm:text-lg leading-relaxed text-[#FDF8F0]/70"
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
          className="mt-16 text-[#F59E0B]/60 hover:text-[#FF6B00] transition-colors"
          aria-label="النزول للأسفل"
        >
          <ArrowDown className="h-6 w-6" />
        </motion.a>
      </section>

      {/* ================= MANIFESTO SECTION ================= */}
      <section id="manifesto" className="relative z-10 mx-auto max-w-4xl px-4 py-20 sm:px-6">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="relative rounded-3xl border border-[#F59E0B]/25 bg-gradient-to-b from-[#14100C] to-[#0B0907] p-6 sm:p-12 shadow-[0_20px_60px_rgba(0,0,0,0.7)]"
        >
          <div className="mb-8 flex items-center gap-3">
            <div className="h-10 w-1.5 rounded-full bg-gradient-to-b from-[#FF6B00] to-[#F59E0B]" />
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#F59E0B]">
              كيف تصبحُ نبراساً؟
            </h2>
          </div>

          <div className="space-y-5 text-lg sm:text-xl leading-[2] text-[#FDF8F0]/90 font-serif">
            <p>
              ياصديقي عندما خلقنا الله عزَّ وجل في هذه الدنيا وعلى هذه الأرض لم يخلقنا عبثاً.
              وعندما نتأمل هدف وجودنا في هذه الحياة نعرفُ بكل بساطة أنها غايتين الأولى: لعبادة الله جلّ جلاله.
              والثانية: لإعمار هذه الأرض.
            </p>

            <blockquote className="my-6 rounded-2xl border-r-4 border-[#FF6B00] bg-[#FF6B00]/10 px-6 py-5 text-center text-xl sm:text-2xl font-bold text-[#F59E0B]">
              ﴿وَلَقَدْ كَتَبْنَا فِي الزَّبُورِ مِن بَعْدِ الذِّكْرِ أَنَّ الْأَرْضَ يَرِثُهَا عِبَادِيَ الصَّالِحُونَ﴾
              <span className="mt-2 block text-sm font-sans font-normal text-[#FDF8F0]/70">
                [الأنبياء: 105]
              </span>
            </blockquote>

            <p>
              وعندما تجلس مع نفسك تتأملُها سترى أن لديك صفات مختلفة عن أقرانك. صفات تستحق أن تمزج في شيء ما —{" "}
              <span className="text-[#F59E0B] font-bold">أن يكون لك بصمة ما</span> — فالحقيقة موجعة ياصديقي من لم يكن له هوية حقيقية لن يقوى على إعمار هذه الأرض.
              لن يقدم لها شيء ولهذا يجب عليك أن تترك أثراً أو بصمةً حيَّة حتى وإن لم يذكرك بعدها الناس ولكن سيذكرون أن أحداً ما كان نبراساً لخيرٍ ما وضوءاً في عتمةِ نفقٍ ألهمهم الخروج منه.
            </p>

            <p>
              هكذا أنتَ كتلةٌ من المواهب والعطايا والمهارات فلا تبخل في أن تبدأ من الآن.
              انشر معرفتك، اكتب تجربتك، لا تتردد في كتابة نصٍ قد يقرؤه غيرك فيفهم مابه.
              أو أن تمزجَ ألواناً للوحتك كي تدعم قضيتك.
              أو تبعثر كلماتك علها ترصَّف وتكوّنُ كتاباً مفيداً.
              فلتفتح قناةً تتكلم فيها عن تجربة مريرة أو تلقي بها معرفتك المتراكمة في علمٍ ما حصلت به على شهادة.
              لا بأس لو كنتَ روائياً يحاكي الواقع ويلهم الناس من خياله أفكاراً تنيرهم.
            </p>

            <p className="pt-4 text-center text-2xl font-bold text-[#FF6B00]">
              فلنكُن نبراساً لكل خير.. لعلَّ وعسى نلقى أعمالنا تزدهر في الدنيا والآخرة ✨🧡
            </p>
            <p className="text-center font-sans text-sm tracking-widest text-[#F59E0B]/80">
              #نبراس
            </p>
          </div>
        </motion.div>
      </section>

      {/* ================= ABOUT TEAM & LEADER ================= */}
      <section id="about" className="relative z-10 mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="grid gap-6 lg:grid-cols-2">
          {/* تعريف بالفريق */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="rounded-3xl border border-[#F59E0B]/20 bg-[#110E0B] p-8 transition-colors hover:border-[#FF6B00]/50"
          >
            <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FF6B00]/15 text-[#FF6B00]">
              <BookOpen className="h-6 w-6" />
            </div>
            <h3 className="text-2xl font-extrabold text-[#F59E0B] mb-3">
              من نحن؟ | فريق نبراس الكتابي
            </h3>
            <p className="leading-relaxed text-[#FDF8F0]/80 text-base sm:text-lg">
              نبراس مساحة أدبية ومعرفية تجمع الكتّاب والمفكرين وأصحاب الشغف بالكلمة الهادفة. نكتب لنفهم أنفسنا والعالم، وننشر المقالات والروايات والخواطر والعلوم الإنسانية بأسلوبٍ صادقٍ يجمع بين جمال الحرف وعمق المعنى.
            </p>
          </motion.div>

          {/* تعريف بقائدة الفريق */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="rounded-3xl border border-[#F59E0B]/25 bg-gradient-to-b from-[#16110C] to-[#110E0B] p-8 transition-colors hover:border-[#FF6B00]/60"
          >
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
              {/* مكان صورة القائدة — ضعي صورتك في public/leader.jpg */}
              <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-2xl border-2 border-[#FF6B00]/70 bg-[#050505] shadow-[0_0_25px_rgba(255,107,0,0.25)]">
                <Image
                  src="/leader.jpg"
                  alt="سارة السكري - قائدة فريق نبراس"
                  fill
                  className="object-cover"
                />
              </div>

              <div className="flex-1 text-center sm:text-right">
                <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-[#F59E0B]/30 bg-[#F59E0B]/10 px-3 py-1 text-xs font-bold text-[#F59E0B]">
                  <Crown className="h-3.5 w-3.5 text-[#FF6B00]" />
                  <span>قائدة فريق نبراس</span>
                </div>

                <h3 className="text-2xl font-extrabold text-[#FDF8F0]">
                  سارة السكري
                </h3>

                <p className="mt-3 leading-relaxed text-[#FDF8F0]/85 text-base">
                  مهندسة برمجيات وذكاء اصطناعي وكاتبة تجمع بين دقة الخوارزميات ووهج السرد. ألّفت روايات عديدة من أبرزها{" "}
                  <span className="text-[#F59E0B] font-bold">«حجر الأرواح»</span>،{" "}
                  <span className="text-[#F59E0B] font-bold">«غيبوبة»</span>، و
                  <span className="text-[#F59E0B] font-bold">«ذكريات عنها هي»</span>.
                </p>

                <div className="mt-5 flex flex-wrap items-center justify-center sm:justify-start gap-3">
                  <a
                    href="https://www.wattpad.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-[#F59E0B]/50 bg-[#FF6B00]/15 px-4 py-2 text-sm font-bold text-[#F59E0B] transition-all hover:border-[#FF6B00] hover:bg-[#FF6B00] hover:text-[#050505]"
                  >
                    <ExternalLink className="h-4 w-4" />
                    <span>حسابي على واتباد</span>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ================= CONTENT INDEX ================= */}
      <section id="index" className="relative z-10 mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-sm font-bold tracking-wider text-[#FF6B00]">
            📌 فهرس المحتوى
          </span>
          <h2 className="mt-2 text-3xl sm:text-5xl font-black text-[#FDF8F0]">
            دليل قناة <span className="text-[#F59E0B]">نبراس</span> ✨
          </h2>
        </motion.div>

        {/* الأدب والتدوينات */}
        <div className="mb-14">
          <div className="mb-6 flex items-center gap-3">
            <span className="text-2xl">📖</span>
            <h3 className="text-2xl font-extrabold text-[#F59E0B]">
              الأدب والتدوينات
            </h3>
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
                  <h4 className="text-xl font-bold text-[#FDF8F0]">
                    {item.title}
                  </h4>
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

        {/* المعرفة والعلوم */}
        <div>
          <div className="mb-6 flex items-center gap-3">
            <span className="text-2xl">🧠</span>
            <h3 className="text-2xl font-extrabold text-[#F59E0B]">
              المعرفة والعلوم
            </h3>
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
                  <h4 className="text-xl font-bold text-[#FDF8F0]">
                    {item.title}
                  </h4>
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

      {/* ================= QUOTE / VALUES SECTION ================= */}
      <section className="relative z-10 mx-auto max-w-5xl px-4 py-12 sm:px-6">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="rounded-3xl border border-[#FF6B00]/30 bg-gradient-to-l from-[#1C1208] via-[#110E0B] to-[#1C1208] p-8 sm:p-12 text-center"
        >
          <Flame className="mx-auto mb-4 h-10 w-10 text-[#FF6B00]" />
          <p className="font-serif text-2xl sm:text-4xl font-bold leading-relaxed text-[#FDF8F0]">
            «الكتابة ليست حروفاً تُصفّ على الورق.. بل أرواحٌ توقدُ في عتمة الطريق نبراساً»
          </p>
          <p className="mt-4 text-sm font-bold text-[#F59E0B]">
            فريق نبراس الكتابي
          </p>
        </motion.div>
      </section>

      {/* ================= JOIN US FORM ================= */}
      <section id="join" className="relative z-10 mx-auto max-w-3xl px-4 py-20 sm:px-6">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="rounded-3xl border border-[#F59E0B]/30 bg-[#110E0B] p-6 sm:p-10 shadow-[0_25px_70px_rgba(0,0,0,0.8)]"
        >
          <div className="text-center mb-8">
            <h2 className="text-3xl sm:text-4xl font-black text-[#F59E0B]">
              انضم إلى نبراس
            </h2>
            <p className="mt-2 text-[#FDF8F0]/75">
              إن كنت تحمل قلماً صادقاً وفكرةً تستحق أن تُقرأ، مكانك بيننا
            </p>
          </div>

          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="rounded-2xl border border-[#F59E0B]/40 bg-[#FF6B00]/10 p-8 text-center"
            >
              <CheckCircle2 className="mx-auto mb-4 h-14 w-14 text-[#F59E0B]" />
              <h3 className="text-2xl font-bold text-[#FDF8F0]">
                تم استلام طلبك بنجاح!
              </h3>
              <p className="mt-2 text-[#FDF8F0]/80">
                سيتواصل معك فريق نبراس عبر حسابك في تلجرام قريباً ✨
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-6 rounded-full border border-[#F59E0B]/50 px-6 py-2 text-sm font-bold text-[#F59E0B] hover:bg-[#F59E0B]/10"
              >
                إرسال طلب آخر
              </button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-bold text-[#F59E0B]">
                    الاسم الكامل *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="مثال: سارة السكري"
                    className="w-full rounded-xl border border-[#F59E0B]/25 bg-[#050505] px-4 py-3 text-[#FDF8F0] placeholder:text-[#FDF8F0]/35 focus:border-[#FF6B00] focus:outline-none focus:ring-1 focus:ring-[#FF6B00]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-bold text-[#F59E0B]">
                    العمر *
                  </label>
                  <input
                    type="number"
                    min={10}
                    max={99}
                    required
                    value={formData.age}
                    onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                    placeholder="مثال: 22"
                    className="w-full rounded-xl border border-[#F59E0B]/25 bg-[#050505] px-4 py-3 text-[#FDF8F0] placeholder:text-[#FDF8F0]/35 focus:border-[#FF6B00] focus:outline-none focus:ring-1 focus:ring-[#FF6B00]"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-bold text-[#F59E0B]">
                  البلد *
                </label>
                <input
                  type="text"
                  required
                  value={formData.country}
                  onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                  placeholder="مثال: سوريا"
                  className="w-full rounded-xl border border-[#F59E0B]/25 bg-[#050505] px-4 py-3 text-[#FDF8F0] placeholder:text-[#FDF8F0]/35 focus:border-[#FF6B00] focus:outline-none focus:ring-1 focus:ring-[#FF6B00]"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-bold text-[#F59E0B]">
                  رابط الأعمال (واتباد أو Google Drive) *
                </label>
                <input
                  type="url"
                  required
                  dir="ltr"
                  value={formData.worksLink}
                  onChange={(e) => setFormData({ ...formData, worksLink: e.target.value })}
                  placeholder="https://drive.google.com/... or https://www.wattpad.com/..."
                  className="w-full rounded-xl border border-[#F59E0B]/25 bg-[#050505] px-4 py-3 text-left text-[#FDF8F0] placeholder:text-[#FDF8F0]/35 focus:border-[#FF6B00] focus:outline-none focus:ring-1 focus:ring-[#FF6B00]"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-bold text-[#F59E0B]">
                  رابط بروفايل واتباد
                </label>
                <input
                  type="url"
                  dir="ltr"
                  value={formData.wattpadProfile}
                  onChange={(e) => setFormData({ ...formData, wattpadProfile: e.target.value })}
                  placeholder="https://www.wattpad.com/user/..."
                  className="w-full rounded-xl border border-[#F59E0B]/25 bg-[#050505] px-4 py-3 text-left text-[#FDF8F0] placeholder:text-[#FDF8F0]/35 focus:border-[#FF6B00] focus:outline-none focus:ring-1 focus:ring-[#FF6B00]"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-bold text-[#F59E0B]">
                  رابط بروفايل التلجرام *
                </label>
                <input
                  type="url"
                  required
                  dir="ltr"
                  value={formData.telegramProfile}
                  onChange={(e) => setFormData({ ...formData, telegramProfile: e.target.value })}
                  placeholder="https://t.me/username"
                  className="w-full rounded-xl border border-[#F59E0B]/25 bg-[#050505] px-4 py-3 text-left text-[#FDF8F0] placeholder:text-[#FDF8F0]/35 focus:border-[#FF6B00] focus:outline-none focus:ring-1 focus:ring-[#FF6B00]"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-xl bg-gradient-to-l from-[#FF6B00] to-[#F59E0B] py-4 text-lg font-extrabold text-[#050505] shadow-[0_0_25px_rgba(255,107,0,0.4)] transition-all hover:scale-[1.01] hover:shadow-[0_0_40px_rgba(255,107,0,0.65)] cursor-pointer"
              >
                إرسال طلب الانضمام
              </button>
            </form>
          )}
        </motion.div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="relative z-10 border-t border-[#F59E0B]/15 bg-[#070605] py-8 text-center text-sm text-[#FDF8F0]/60">
        <p>
          © {new Date().getFullYear()} فريق <span className="text-[#F59E0B] font-bold">نبراس</span> الكتابي — شعلة روح منبعثة من قلم.
        </p>
      </footer>

      {/* ================= FLOATING SOCIAL BUTTON ================= */}
      <div className="fixed bottom-6 left-6 z-50 flex flex-col items-start gap-3">
        <AnimatePresence>
          {socialOpen && (
            <motion.div
              initial={{ opacity: 0, y: 15, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 15, scale: 0.9 }}
              transition={{ duration: 0.25 }}
              className="flex flex-col gap-2.5"
            >
              <a
                href="https://t.me/Nibras98"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 rounded-full border border-[#F59E0B]/40 bg-[#110E0B] px-4 py-2.5 text-sm font-bold text-[#FDF8F0] shadow-lg hover:border-[#FF6B00] hover:text-[#F59E0B] transition-colors"
              >
                <Send className="h-4 w-4 text-[#FF6B00]" />
                <span>تلجرام</span>
                <ExternalLink className="h-3 w-3 opacity-60" />
              </a>

              <a
                href="https://www.wattpad.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 rounded-full border border-[#F59E0B]/40 bg-[#110E0B] px-4 py-2.5 text-sm font-bold text-[#FDF8F0] shadow-lg hover:border-[#FF6B00] hover:text-[#F59E0B] transition-colors"
              >
                <Globe className="h-4 w-4 text-[#F59E0B]" />
                <span>واتباد</span>
                <ExternalLink className="h-3 w-3 opacity-60" />
              </a>

              <a
                href="https://www.instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 rounded-full border border-[#F59E0B]/40 bg-[#110E0B] px-4 py-2.5 text-sm font-bold text-[#FDF8F0] shadow-lg hover:border-[#FF6B00] hover:text-[#F59E0B] transition-colors"
              >
                <Instagram className="h-4 w-4 text-[#FF6B00]" />
                <span>إنستغرام</span>
                <ExternalLink className="h-3 w-3 opacity-60" />
              </a>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.button
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.94 }}
          onClick={() => setSocialOpen((prev) => !prev)}
          aria-label="حسابات السوشال ميديا"
          className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-tr from-[#FF6B00] to-[#F59E0B] text-[#050505] shadow-[0_0_25px_rgba(255,107,0,0.55)] cursor-pointer"
        >
          {socialOpen ? <X className="h-6 w-6" /> : <Share2 className="h-6 w-6" />}
        </motion.button>
      </div>
    </main>
  );
}
