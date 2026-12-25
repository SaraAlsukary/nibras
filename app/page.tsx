"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ManifestoSection from "@/components/ManifestoSection";
import AboutAndLeaderSection from "@/components/AboutAndLeaderSection";
import NibrasBooksSection from "@/components/NibrasBooksSection";
import ContentIndexSection from "@/components/ContentIndexSection";
import QuoteSection from "@/components/QuoteSection";
import JoinFormSection from "@/components/JoinFormSection";
import FloatingSocialButtons from "@/components/FloatingSocialButtons";

export default function NibrasHomePage() {
  const [year, setYear] = useState(2026);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#050505] text-[#FDF8F0]">
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div className="absolute -top-40 right-1/2 h-[520px] w-[520px] translate-x-1/2 rounded-full bg-[#FF6B00]/15 blur-[140px]" />
        <div className="absolute top-[45%] -left-40 h-[400px] w-[400px] rounded-full bg-[#D97706]/10 blur-[130px]" />
        <div className="absolute bottom-0 right-0 h-[420px] w-[420px] rounded-full bg-[#FF6B00]/10 blur-[140px]" />
      </div>

      <Navbar />
      <HeroSection />
      <ManifestoSection />
      <AboutAndLeaderSection />
      <NibrasBooksSection />
      <ContentIndexSection />
      <QuoteSection />
      <JoinFormSection />

      <footer className="relative z-10 border-t border-[#F59E0B]/15 bg-[#070605] py-8 text-center text-sm text-[#FDF8F0]/60">
        <p>
          © {year} فريق <span className="font-bold text-[#F59E0B]">نبراس</span> الكتابي — شعلة روح منبعثة من قلم.
        </p>
      </footer>

      <FloatingSocialButtons />
    </main>
  );
}
