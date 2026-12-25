"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

const fadeUp = {
    hidden: { opacity: 0, y: 36 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
    },
};

const initialFormState = {
    name: "",
    age: "",
    country: "",
    email: "",
    author: "",
    hobby: "",
    worksLink: "",
    wattpadProfile: "",
    telegramProfile: "",
    about: "",
};

type FormValues = typeof initialFormState;
type FormField = keyof FormValues;
type FormErrors = Partial<Record<FormField, string>>;

function parseHttpUrl(value: string): URL | null {
    try {
        const parsed = new URL(value.trim());
        if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
            return null;
        }
        if (!parsed.hostname.includes(".")) {
            return null;
        }
        return parsed;
    } catch {
        return null;
    }
}

function validateJoinForm(values: FormValues): FormErrors {
    const errors: FormErrors = {};

    const name = values.name.trim();
    if (!name) {
        errors.name = "الاسم الكامل مطلوب.";
    } else if (name.length < 2 || name.length > 80) {
        errors.name = "يجب أن يكون الاسم بين حرفين و80 حرفاً.";
    } else if (/[\d<>{}[\]\\/^_`|~]/.test(name)) {
        errors.name = "يرجى إدخال اسم صحيح بدون أرقام أو رموز.";
    }

    const ageNum = Number(values.age);
    if (!values.age.trim()) {
        errors.age = "العمر مطلوب.";
    } else if (!Number.isInteger(ageNum) || ageNum < 10 || ageNum > 99) {
        errors.age = "أدخل عمراً صحيحاً بين 10 و99.";
    }

    const email = values.email.trim().toLowerCase();
    if (!email) {
        errors.email = "البريد الإلكتروني مطلوب.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
        errors.email = "صيغة البريد الإلكتروني غير صحيحة.";
    }

    const country = values.country.trim();
    if (!country) {
        errors.country = "البلد مطلوب.";
    } else if (country.length < 2 || country.length > 60) {
        errors.country = "أدخل اسم بلد صحيح.";
    }

    const author = values.author.trim();
    if (!author) {
        errors.author = "الكاتب المفضل مطلوب.";
    } else if (author.length < 2 || author.length > 80) {
        errors.author = "أدخل اسم كاتب صحيح.";
    }

    const hobby = values.hobby.trim();
    if (!hobby) {
        errors.hobby = "الهوايات مطلوبة.";
    } else if (hobby.length < 2 || hobby.length > 120) {
        errors.hobby = "أدخل هواية واحدة على الأقل.";
    }

    const worksUrl = parseHttpUrl(values.worksLink);
    if (!values.worksLink.trim()) {
        errors.worksLink = "رابط الأعمال مطلوب.";
    } else if (!worksUrl) {
        errors.worksLink = "أدخل رابطاً صحيحاً يبدأ بـ https:// أو http://.";
    }

    if (values.wattpadProfile.trim()) {
        const wattpadUrl = parseHttpUrl(values.wattpadProfile);
        const host = wattpadUrl?.hostname.toLowerCase() ?? "";
        if (!wattpadUrl || (!host.endsWith("wattpad.com"))) {
            errors.wattpadProfile = "يجب أن يكون الرابط من نطاق wattpad.com.";
        }
    }

    const telegramUrl = parseHttpUrl(values.telegramProfile);
    const tgHost = telegramUrl?.hostname.toLowerCase() ?? "";
    if (!values.telegramProfile.trim()) {
        errors.telegramProfile = "رابط بروفايل التلجرام مطلوب.";
    } else if (
        !telegramUrl ||
        !["t.me", "www.t.me", "telegram.me", "telegram.org", "www.telegram.org"].includes(tgHost)
    ) {
        errors.telegramProfile = "أدخل رابط تلجرام صحيحاً مثل https://t.me/username.";
    }

    const about = values.about.trim();
    if (!about) {
        errors.about = "يرجى كتابة نبذة عن نفسك.";
    } else if (about.length < 20) {
        errors.about = "النبذة قصيرة جداً؛ اكتب 20 حرفاً على الأقل.";
    } else if (about.length > 1500) {
        errors.about = "النبذة طويلة جداً؛ الحد الأقصى 1500 حرف.";
    }

    return errors;
}

export default function JoinFormSection() {
    const [submitted, setSubmitted] = useState(false);
    const [formData, setFormData] = useState<FormValues>(initialFormState);
    const [errors, setErrors] = useState<FormErrors>({});
    const [touched, setTouched] = useState<Partial<Record<FormField, boolean>>>({});
    const [loading, setLoading] = useState(false);
    const [errorMsg, setErrorMsg] = useState<string | null>(null);

    const updateField = (field: FormField, value: string) => {
        const nextValues = { ...formData, [field]: value };
        setFormData(nextValues);

        if (touched[field] || errors[field]) {
            const nextErrors = validateJoinForm(nextValues);
            setErrors((prev) => ({ ...prev, [field]: nextErrors[field] }));
        }
    };

    const handleBlur = (field: FormField) => {
        setTouched((prev) => ({ ...prev, [field]: true }));
        const nextErrors = validateJoinForm(formData);
        setErrors((prev) => ({ ...prev, [field]: nextErrors[field] }));
    };

    const inputClass = (field: FormField, alignLeft = false) =>
        `w-full rounded-xl border bg-[#050505] px-4 py-3 ${alignLeft ? "text-left" : "text-right"
        } text-[#FDF8F0] placeholder:text-[#FDF8F0]/35 focus:outline-none focus:ring-1 ${errors[field]
            ? "border-red-500/80 focus:border-red-500 focus:ring-red-500"
            : "border-[#F59E0B]/25 focus:border-[#FF6B00] focus:ring-[#FF6B00]"
        }`;

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setErrorMsg(null);

        const validationErrors = validateJoinForm(formData);
        setErrors(validationErrors);
        setTouched({
            name: true,
            age: true,
            country: true,
            email: true,
            author: true,
            hobby: true,
            worksLink: true,
            wattpadProfile: true,
            telegramProfile: true,
            about: true,
        });

        if (Object.keys(validationErrors).length > 0) {
            setErrorMsg("يرجى تصحيح الحقول المحددة باللون الأحمر قبل الإرسال.");
            return;
        }

        setLoading(true);
        try {
            const normalizedPayload: FormValues = {
                name: formData.name.trim(),
                age: formData.age.trim(),
                country: formData.country.trim(),
                email: formData.email.trim().toLowerCase(),
                author: formData.author.trim(),
                hobby: formData.hobby.trim(),
                worksLink: formData.worksLink.trim(),
                wattpadProfile: formData.wattpadProfile.trim(),
                telegramProfile: formData.telegramProfile.trim(),
                about: formData.about.trim(),
            };

            const res = await fetch("/api/join", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(normalizedPayload),
            });

            const data = (await res.json()) as { ok?: boolean; error?: string };

            if (!res.ok || !data.ok) {
                setErrorMsg(data.error || "حدث خطأ أثناء إرسال الطلب.");
                return;
            }

            setSubmitted(true);
            setFormData(initialFormState);
            setErrors({});
            setTouched({});
        } catch {
            setErrorMsg("تعذر الاتصال بالخادم، تحقق من الشبكة وأعد المحاولة.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <section id="join" className="relative z-10 mx-auto max-w-3xl px-4 py-20 sm:px-6">
            <motion.div
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="rounded-3xl border border-[#F59E0B]/30 bg-[#110E0B] p-6 shadow-[0_25px_70px_rgba(0,0,0,0.8)] sm:p-10"
            >
                <div className="mb-8 text-center">
                    <h2 className="text-2xl font-black text-[#F59E0B] sm:text-4xl">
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
                    <form onSubmit={handleSubmit} noValidate className="space-y-5">
                        <div className="grid gap-5 sm:grid-cols-2">
                            <div>
                                <label className="mb-2 block text-sm font-bold text-[#F59E0B]">
                                    الاسم الكامل *
                                </label>
                                <input
                                    type="text"
                                    value={formData.name}
                                    onChange={(e) => updateField("name", e.target.value)}
                                    onBlur={() => handleBlur("name")}
                                    placeholder="مثال: سارة السكري"
                                    className={inputClass("name")}
                                />
                                {errors.name && <p className="mt-1.5 text-xs font-semibold text-red-400">{errors.name}</p>}
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-bold text-[#F59E0B]">
                                    العمر *
                                </label>
                                <input
                                    type="number"
                                    min={10}
                                    max={99}
                                    value={formData.age}
                                    onChange={(e) => updateField("age", e.target.value)}
                                    onBlur={() => handleBlur("age")}
                                    placeholder="مثال: 22"
                                    className={inputClass("age")}
                                />
                                {errors.age && <p className="mt-1.5 text-xs font-semibold text-red-400">{errors.age}</p>}
                            </div>
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-bold text-[#F59E0B]">
                                البريد الإلكتروني *
                            </label>
                            <input
                                type="email"
                                dir="ltr"
                                value={formData.email}
                                onChange={(e) => updateField("email", e.target.value)}
                                onBlur={() => handleBlur("email")}
                                placeholder="example@gmail.com"
                                className={inputClass("email", true)}
                            />
                            {errors.email && <p className="mt-1.5 text-xs font-semibold text-red-400">{errors.email}</p>}
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-bold text-[#F59E0B]">
                                البلد *
                            </label>
                            <input
                                type="text"
                                value={formData.country}
                                onChange={(e) => updateField("country", e.target.value)}
                                onBlur={() => handleBlur("country")}
                                placeholder="مثال: سوريا"
                                className={inputClass("country")}
                            />
                            {errors.country && <p className="mt-1.5 text-xs font-semibold text-red-400">{errors.country}</p>}
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-bold text-[#F59E0B]">
                                كاتبك المفضل *
                            </label>
                            <input
                                type="text"
                                value={formData.author}
                                onChange={(e) => updateField("author", e.target.value)}
                                onBlur={() => handleBlur("author")}
                                placeholder="مثال: بول سوسمان"
                                className={inputClass("author")}
                            />
                            {errors.author && <p className="mt-1.5 text-xs font-semibold text-red-400">{errors.author}</p>}
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-bold text-[#F59E0B]">
                                هواياتك *
                            </label>
                            <input
                                type="text"
                                value={formData.hobby}
                                onChange={(e) => updateField("hobby", e.target.value)}
                                onBlur={() => handleBlur("hobby")}
                                placeholder="مثال: الرسم"
                                className={inputClass("hobby")}
                            />
                            {errors.hobby && <p className="mt-1.5 text-xs font-semibold text-red-400">{errors.hobby}</p>}
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-bold text-[#F59E0B]">
                                رابط الأعمال (واتباد أو Google Drive) *
                            </label>
                            <input
                                type="url"
                                dir="ltr"
                                value={formData.worksLink}
                                onChange={(e) => updateField("worksLink", e.target.value)}
                                onBlur={() => handleBlur("worksLink")}
                                placeholder="https://drive.google.com/... or https://www.wattpad.com/..."
                                className={inputClass("worksLink", true)}
                            />
                            {errors.worksLink && <p className="mt-1.5 text-xs font-semibold text-red-400">{errors.worksLink}</p>}
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-bold text-[#F59E0B]">
                                رابط بروفايل واتباد
                            </label>
                            <input
                                type="url"
                                dir="ltr"
                                value={formData.wattpadProfile}
                                onChange={(e) => updateField("wattpadProfile", e.target.value)}
                                onBlur={() => handleBlur("wattpadProfile")}
                                placeholder="https://www.wattpad.com/user/..."
                                className={inputClass("wattpadProfile", true)}
                            />
                            {errors.wattpadProfile && (
                                <p className="mt-1.5 text-xs font-semibold text-red-400">{errors.wattpadProfile}</p>
                            )}
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-bold text-[#F59E0B]">
                                رابط بروفايل التلجرام *
                            </label>
                            <input
                                type="url"
                                dir="ltr"
                                value={formData.telegramProfile}
                                onChange={(e) => updateField("telegramProfile", e.target.value)}
                                onBlur={() => handleBlur("telegramProfile")}
                                placeholder="https://t.me/username"
                                className={inputClass("telegramProfile", true)}
                            />
                            {errors.telegramProfile && (
                                <p className="mt-1.5 text-xs font-semibold text-red-400">{errors.telegramProfile}</p>
                            )}
                        </div>

                        <div>
                            <div className="mb-2 flex items-center justify-between">
                                <label className="text-sm font-bold text-[#F59E0B]">
                                    حدثنا عن نفسك *
                                </label>
                                <span className="text-xs text-[#FDF8F0]/55">
                                    {formData.about.trim().length} / 1500
                                </span>
                            </div>
                            <textarea
                                rows={4}
                                dir="rtl"
                                value={formData.about}
                                onChange={(e) => updateField("about", e.target.value)}
                                onBlur={() => handleBlur("about")}
                                placeholder="اكتب نبذة قصيرة عن قلمك وما تحب أن تشاركه..."
                                className={inputClass("about")}
                            />
                            {errors.about && <p className="mt-1.5 text-xs font-semibold text-red-400">{errors.about}</p>}
                        </div>

                        {errorMsg && (
                            <p className="rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm font-semibold text-red-300">
                                {errorMsg}
                            </p>
                        )}

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full cursor-pointer rounded-xl bg-gradient-to-l from-[#FF6B00] to-[#F59E0B] py-4 text-lg font-extrabold text-[#050505] shadow-[0_0_25px_rgba(255,107,0,0.4)] transition-all hover:scale-[1.01] hover:shadow-[0_0_40px_rgba(255,107,0,0.65)] disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {loading ? "جاري الإرسال..." : "إرسال طلب الانضمام"}
                        </button>
                    </form>
                )}
            </motion.div>
        </section>
    );
}
