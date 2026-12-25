import type { Metadata } from "next";
import { Amiri, Cairo } from "next/font/google";
import "./globals.css";

const cairo = Cairo({
  subsets: ["arabic"],
  weight: ["400", "600", "700", "800", "900"],
  variable: "--font-cairo",
});

const amiri = Amiri({
  subsets: ["arabic"],
  weight: ["400", "700"],
  variable: "--font-amiri",
});

export const metadata: Metadata = {
  title: "نبراس | شعلة روح منبعثة من قلم",
  description: "فريق نبراس الكتابي - مساحة للأدب، التدوين، الرواية، المعرًفة، وعلم النفس.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl" className="scroll-smooth">
      <body
        className={`${cairo.variable} ${amiri.variable} font-sans bg-[#050505] text-[#FDF8F0] antialiased selection:bg-[#FF6B00] selection:text-black`}
      >
        {children}
      </body>
    </html>
  );
}
