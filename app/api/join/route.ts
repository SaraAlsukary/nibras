import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

interface JoinPayload {
    name?: string;
    age?: string;
    email?: string;
    country?: string;
    author?: string;
    hobby?: string;
    worksLink?: string;
    wattpadProfile?: string;
    telegramProfile?: string;
    about?: string;
}

function escapeHtml(value: string): string {
    return value
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#39;");
}

function isValidHttpUrl(value: string): boolean {
    try {
        const url = new URL(value);
        return url.protocol === "https:" || url.protocol === "http:";
    } catch {
        return false;
    }
}

export async function POST(req: Request) {
    try {
        const body = (await req.json()) as JoinPayload;
        const email = body.email?.trim() ?? "";

        const name = body.name?.trim() ?? "";
        const age = body.age?.trim() ?? "";
        const country = body.country?.trim() ?? "";
        const author = body.author?.trim() ?? "";
        const hobby = body.hobby?.trim() ?? "";
        const worksLink = body.worksLink?.trim() ?? "";
        const wattpadProfile = body.wattpadProfile?.trim() ?? "";
        const telegramProfile = body.telegramProfile?.trim() ?? "";
        const about = body.about?.trim() ?? "";

        if (!name || !age || !country || !author || !hobby || !worksLink || !telegramProfile || !about || !email) {
            return NextResponse.json(
                { error: "يرجى تعبئة جميع الحقول المطلوبة." },
                { status: 400 }
            );
        }

        if (!isValidHttpUrl(worksLink) || !isValidHttpUrl(telegramProfile)) {
            return NextResponse.json(
                { error: "يرجى إدخال روابط صحيحة تبدأ بـ https://." },
                { status: 400 }
            );
        }

        if (wattpadProfile && !isValidHttpUrl(wattpadProfile)) {
            return NextResponse.json(
                { error: "رابط بروفايل واتباد غير صالح." },
                { status: 400 }
            );
        }

        const user = process.env.GMAIL_USER;
        const pass = process.env.GMAIL_APP_PASSWORD;
        const to = process.env.NIBRAS_TO_EMAIL || "nibrasteam098@gmail.com";

        if (!user || !pass) {
            return NextResponse.json(
                { error: "إعدادات البريد غير مكتملة على السيرفر." },
                { status: 500 }
            );
        }

        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: { user, pass },
        });

        const textBody = [
            `طلب انضمام جديد إلى فريق نبراس`,
            `الاسم: ${name}`,
            `العمر: ${age}`,
            `البلد: ${country}`,
            `الكاتب المفضل: ${author}`,
            `الهوايات: ${hobby}`,
            `رابط الأعمال: ${worksLink}`,
            `بروفايل واتباد: ${wattpadProfile || "غير مرفق"}`,
            `بروفايل التلجرام: ${telegramProfile}`,
            `نبذة عن المتقدم:\n${about}`,
        ].join("\n");

        const htmlBody = `
      <div dir="rtl" style="font-family: Arial, sans-serif; line-height: 1.8; color: #111;">
        <h2 style="color: #d97706;">طلب انضمام جديد — فريق نبراس</h2>
        <table style="border-collapse: collapse; width: 100%; max-width: 640px;">
          <tr><td style="padding:6px;font-weight:bold;">الاسم الكامل:</td><td style="padding:6px;">${escapeHtml(name)}</td></tr>
          <tr><td style="padding:6px;font-weight:bold;">العمر:</td><td style="padding:6px;">${escapeHtml(age)}</td></tr>
          <tr><td style="padding:6px;font-weight:bold;">البلد:</td><td style="padding:6px;">${escapeHtml(country)}</td></tr>
          <tr><td style="padding:6px;font-weight:bold;">الكاتب المفضل:</td><td style="padding:6px;">${escapeHtml(author)}</td></tr>
          <tr><td style="padding:6px;font-weight:bold;">الهوايات:</td><td style="padding:6px;">${escapeHtml(hobby)}</td></tr>
          <tr><td style="padding:6px;font-weight:bold;">رابط الأعمال:</td><td style="padding:6px;"><a href="${escapeHtml(worksLink)}">${escapeHtml(worksLink)}</a></td></tr>
          <tr><td style="padding:6px;font-weight:bold;">بروفايل واتباد:</td><td style="padding:6px;">${wattpadProfile ? `<a href="${escapeHtml(wattpadProfile)}">${escapeHtml(wattpadProfile)}</a>` : "غير مرفق"}</td></tr>
          <tr><td style="padding:6px;font-weight:bold;">بروفايل التلجرام:</td><td style="padding:6px;"><a href="${escapeHtml(telegramProfile)}">${escapeHtml(telegramProfile)}</a></td></tr>
        </table>
        <h3 style="margin-top:16px;">حدثنا عن نفسك:</h3>
        <p style="white-space:pre-line;background:#f7f7f7;padding:12px;border-radius:8px;">${escapeHtml(about)}</p>
      </div>
    `;

        await transporter.sendMail({
            from: `"نموذج نبراس" <${user}>`,
            to,
            subject: `طلب انضمام جديد: ${name}`,
            text: textBody,
            html: htmlBody,
        });
        // إرسال إيميل تأكيد وشكر للمتقدم
        await transporter.sendMail({
            from: `"فريق نبراس" <${user}>`,
            to: email,
            subject: "شكراً لتقديمك في فريق نبراس ✨",
            text: `مرحباً ${name}،\n\nشكراً لتسجيلك وتقديم طلب الانضمام إلى فريق نبراس الكتابي.\nتم استلام طلبك بنجاح، وسنقوم بمراجعته والتواصل معك في حال القبول بأسرع وقت ممكن عبر حسابك في تلجرام.\n\nدمت نبراساً لكل خير،\nفريق نبراس`,
            html: `
        <div dir="rtl" style="font-family: 'Cairo', Arial, sans-serif; background-color: #0B0907; color: #FDF8F0; padding: 32px; border-radius: 16px; border: 1px solid #F59E0B40; max-width: 600px; margin: 0 auto; line-height: 1.9;">
          <h2 style="color: #F59E0B; margin-top: 0; text-align: center;">أهلاً بك يا ${escapeHtml(name)} ✨</h2>
          <p style="font-size: 16px;">
            شكراً جزيلاً لتسجيلك وتقديم طلب الانضمام إلى <strong>فريق نبراس الكتابي</strong>. يسعدنا اهتمامك وشغفك بالكلمة الهادفة!
          </p>
          <p style="font-size: 16px;">
            نود إخبارك بأننا <strong>استلمنا طلبك بنجاح</strong>، وسيقوم الفريق بمراجعة أعمالك والبيانات المرفقة، وسنتواصل معك في حال القبول <strong>بأسرع وقت ممكن</strong> عبر حسابك في تلجرام.
          </p>
          <div style="margin: 24px 0; padding: 16px; background-color: #FF6B0015; border-right: 4px solid #FF6B00; border-radius: 8px; text-align: center;">
            <p style="margin: 0; color: #F59E0B; font-weight: bold;">
              «الكتابة ليست حروفاً تُصفّ على الورق.. بل أرواحٌ توقدُ في عتمة الطريق نبراساً»
            </p>
          </div>
          <p style="font-size: 14px; color: #FDF8F0B0; text-align: center; margin-bottom: 0;">
            مع خالص الود،<br />
            <strong style="color: #F59E0B;">فريق نبراس الكتابي</strong> — شعلة روح منبعثة من قلم
          </p>
        </div>
      `,
        });

        return NextResponse.json({ ok: true });
    } catch (err) {
        console.error("Join form mail error:", err);
        return NextResponse.json(
            { error: "تعذر إرسال الطلب حالياً، حاول مرة أخرى." },
            { status: 500 }
        );
    }
}
