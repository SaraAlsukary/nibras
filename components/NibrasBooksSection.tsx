"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { BookOpen, ExternalLink } from "lucide-react";

const fadeUp = {
    hidden: { opacity: 0, y: 36 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
    },
};

const nibrasBooks = [
    {
        title: "من زاوية مختلفة",
        tag: "#من_زاوية_مختلفة",
        cover: "/books/2.jpeg",
        wattpadUrl: "https://www.wattpad.com/story/421893342-%D9%85%D9%90%D9%86%D9%92-%D8%B2%D9%8E%D8%A7%D9%88%D9%90%D9%8A%D9%8E%D8%A9-%D9%85%D9%8F%D8%AE%D8%AA%D9%8E%D9%84%D9%90%D9%81%D8%A9",
        summary:
            "مقالات وتأملات تعيد قراءة المألوف من زوايا أعمق وأكثر جرأةً ووعياً.",
    },
    {
        title: "ترانيم قلم",
        tag: "#ترانيم_قلم",
        cover: "/books/1.jpeg",
        wattpadUrl: "https://www.wattpad.com/story/421893209-%D8%AA%D9%8E%D8%B1%D8%A7%D9%86%D9%8A%D9%85%D9%8F-%D9%82%D9%8E%D9%84%D9%8E%D9%85%D9%92",
        summary:
            "نصوص وجدانية وخواطر منتقاة تلامس الروح وتبقى كأثرٍ هادئ بعد القراءة.",
    },
    {
        title: "بين دفتي كتاب",
        tag: "#بين_دفتي_كتاب",
        cover: "/books/3.jpeg",
        wattpadUrl: "https://www.wattpad.com/story/421892762-%D8%A8%D9%8A%D9%86%D9%8E-%D8%AF%D9%81%D9%91%D8%AA%D9%8A%D9%91-%D9%83%D9%90%D8%AA%D8%A7%D8%A8%D9%92",
        summary:
            "قراءات وتقييمات مركّزة تساعد القارئ على اختيار كتابه التالي بثقة.",
    },
];

function BookCoverCard({ book, index }: { book: (typeof nibrasBooks)[number]; index: number }) {
    const [imgError, setImgError] = useState(false);

    return (
        <motion.article
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.12, duration: 0.65 }}
            className="group flex flex-col rounded-3xl border border-[#F59E0B]/25 bg-gradient-to-b from-[#16110C] to-[#0B0907] p-5 shadow-[0_20px_50px_rgba(0,0,0,0.65)] transition-all hover:-translate-y-1.5 hover:border-[#FF6B00]/65"
        >
            {/* غلاف الكتاب بتأثير كعب ثلاثي الأبعاد خفيف */}
            <div className="relative mx-auto mb-6 w-full max-w-[260px] overflow-hidden rounded-r-2xl rounded-l-md border border-[#F59E0B]/35 bg-[#050505] shadow-[10px_14px_30px_rgba(0,0,0,0.85)]">
                {!imgError ? (
                    <img
                        src={book.cover}
                        alt={`غلاف كتاب ${book.title}`}
                        onError={() => setImgError(true)}
                        className="block h-auto w-full transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                ) : (
                    <div className="flex aspect-[2/3] w-full flex-col items-center justify-between bg-gradient-to-b from-[#23160A] via-[#120D09] to-[#050505] p-6 text-center">
                        <span className="text-xs font-bold tracking-wider text-[#F59E0B]/80">
                            فريق نبراس
                        </span>
                        <div>
                            <BookOpen className="mx-auto mb-3 h-10 w-10 text-[#FF6B00]" />
                            <h4 className="font-serif text-2xl font-bold text-[#FDF8F0]">
                                {book.title}
                            </h4>
                        </div>
                        <span className="text-xs text-[#F59E0B]">{book.tag}</span>
                    </div>
                )}
            </div>


            <div className="flex flex-1 flex-col text-center">
                <span className="text-xs font-bold text-[#FF6B00]">{book.tag}</span>
                <h3 className="mt-1 font-serif text-2xl font-bold text-[#FDF8F0]">
                    {book.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-[#FDF8F0]/75">
                    {book.summary}
                </p>

                <a
                    href={book.wattpadUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#F59E0B]/45 bg-[#FF6B00]/15 px-5 py-3 text-sm font-bold text-[#F59E0B] transition-all hover:border-[#FF6B00] hover:bg-[#FF6B00] hover:text-[#050505]"
                >
                    <span>قراءة على واتباد</span>
                    <ExternalLink className="h-4 w-4" />
                </a>
            </div>
        </motion.article>
    );
}

export default function NibrasBooksSection() {
    return (
        <section id="books" className="relative z-10 mx-auto max-w-6xl px-4 py-20 sm:px-6">
            <motion.div
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="mb-14 text-center"
            >
                <span className="text-sm font-bold tracking-wider text-[#FF6B00]">
                    📚 إصدارات الفريق
                </span>
                <h2 className="mt-2 text-3xl font-black text-[#FDF8F0] sm:text-5xl">
                    كتب <span className="text-[#F59E0B]">نبراس</span> على واتباد
                </h2>
                <p className="mx-auto mt-3 max-w-2xl text-base text-[#FDF8F0]/75">
                    تصفّح أغلفة إصداراتنا وانتقل مباشرةً لقراءتها ومتابعتها على واتباد.
                </p>
            </motion.div>

            <div className="grid gap-8 md:grid-cols-3">
                {nibrasBooks.map((book, idx) => (
                    <BookCoverCard key={book.title} book={book} index={idx} />
                ))}
            </div>
        </section>
    );
}
