"use client";

import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 36 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export default function ManifestoSection() {
  return (
    <section id="manifesto" className="relative z-10 mx-auto max-w-4xl px-4 py-20 sm:px-6">
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="relative rounded-3xl border border-[#F59E0B]/25 bg-gradient-to-b from-[#14100C] to-[#0B0907] p-6 shadow-[0_20px_60px_rgba(0,0,0,0.7)] sm:p-12"
      >
        <div className="mb-8 flex items-center gap-3">
          <div className="h-10 w-1.5 rounded-full bg-gradient-to-b from-[#FF6B00] to-[#F59E0B]" />
          <h2 className="text-3xl font-extrabold text-[#F59E0B] sm:text-4xl">
            كيف تصبحُ نبراساً؟
          </h2>
        </div>

        <div className="space-y-5 font-serif text-lg leading-[2] text-[#FDF8F0]/90 sm:text-xl">
          <p>
            ياصديقي عندما خلقنا الله عزَّ وجل في هذه الدنيا وعلى هذه الأرض لم يخلقنا عبثاً.
            وعندما نتأمل هدف وجودنا في هذه الحياة نعرفُ بكل بساطة أنها غايتين الأولى: لعبادة الله جلّ جلاله.
            والثانية: لإعمار هذه الأرض.
          </p>

          <blockquote className="my-6 rounded-2xl border-r-4 border-[#FF6B00] bg-[#FF6B00]/10 px-6 py-5 text-center text-base font-bold text-[#F59E0B] sm:text-2xl">
            ﴿وَلَقَدْ كَتَبْنَا فِي الزَّبُورِ مِن بَعْدِ الذِّكْرِ أَنَّ الْأَرْضَ يَرِثُهَا عِبَادِيَ الصَّالِحُونَ﴾
            <span className="mt-2 block font-sans text-sm font-normal text-[#FDF8F0]/70">
              [الأنبياء: 105]
            </span>
          </blockquote>

          <p>
            وعندما تجلس مع نفسك تتأملُها سترى أن لديك صفات مختلفة عن أقرانك. صفات تستحق أن تمزج في شيء ما —{" "}
            <span className="font-bold text-[#F59E0B]">أن يكون لك بصمة ما</span> — فالحقيقة موجعة ياصديقي من لم يكن له هوية حقيقية لن يقوى على إعمار هذه الأرض.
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
  );
}
