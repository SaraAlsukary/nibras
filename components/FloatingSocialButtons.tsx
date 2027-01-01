"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, MessageCircleText, X } from "lucide-react";

type IconProps = { className?: string };

function TelegramIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M21.944 4.668a1.5 1.5 0 0 0-1.637-.246L3.12 11.056a1.5 1.5 0 0 0 .106 2.836l3.99 1.244 1.518 4.86a1.5 1.5 0 0 0 2.556.57l2.248-2.36 4.185 3.09a1.5 1.5 0 0 0 2.365-.903l2.9-14.23a1.5 1.5 0 0 0-.862-1.742ZM9.45 14.43l8.67-7.79-6.64 9.18-.38 3.24-1.65-4.63Z" />
    </svg>
  );
}

function FacebookIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M13.5 22v-8.2h2.7l.4-3.2h-3.1V8.6c0-.9.3-1.6 1.6-1.6h1.7V4.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.3H8.5v3.2h2.8V22h2.2Z" />
    </svg>
  );
}

function WattpadIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M21.5 6.2h-3.1l-2.6 7.8-2.3-7.8h-2.7l-2.3 7.8-2.6-7.8H2.5l3.9 11.6h2.8l2.8-8.1 2.8 8.1h2.8l3.9-11.6Z" />
    </svg>
  );
}

function InstagramIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className} aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function ThreadsIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.472 12.01v-.017c.03-3.579.879-6.43 2.525-8.482C5.845 1.205 8.6.024 12.18 0h.014c2.746.02 5.043.725 6.826 2.098 1.677 1.29 2.858 3.13 3.509 5.467l-2.04.569c-1.104-3.96-3.898-5.984-8.304-6.015-2.91.022-5.11.936-6.54 2.717C4.307 6.573 3.63 8.9 3.605 11.996v.008c.025 3.1.703 5.427 2.018 6.918 1.43 1.78 3.63 2.694 6.557 2.717 2.64-.02 4.43-.785 5.635-2.408 1.07-1.44 1.62-3.43 1.634-5.918-.578-.33-1.233-.594-1.96-.787-.23 2.138-1.087 3.748-2.55 4.788-1.186.843-2.677 1.25-4.43 1.21-1.976-.044-3.575-.74-4.624-2.01-.93-1.126-1.367-2.61-1.266-4.29.115-1.907 1.033-3.485 2.586-4.444 1.326-.82 3.074-1.175 5.197-1.056.01-.663-.035-1.263-.136-1.79-.26-1.365-1.037-2.088-2.31-2.148-1.035-.048-1.93.368-2.517 1.17l-1.662-1.22c.98-1.335 2.467-2.03 4.298-1.946 2.388.112 3.875 1.454 4.299 3.88.115.654.165 1.38.15 2.16 1.095.284 2.094.696 2.976 1.232l.116.07.01.136c.088 1.196.058 2.31-.09 3.314-.27 1.833-.986 3.347-2.126 4.499-1.503 1.518-3.663 2.304-6.418 2.336ZM12.01 11.79c-1.517-.085-2.707.185-3.538.803-.73.543-1.132 1.362-1.197 2.435-.056.925.17 1.725.655 2.313.635.77 1.668 1.186 2.987 1.215 1.24.027 2.268-.24 3.055-.797.96-.68 1.525-1.825 1.68-3.404-.95-.343-2.043-.534-3.265-.565Z" />
    </svg>
  );
}

const socialLinks = [
  {
    name: "تلجرام",
    href: "https://t.me/Nibras98",
    icon: TelegramIcon,
    iconClass: "text-[#FF6B00]",
  },
  {
    name: "فيسبوك",
    href: "https://www.facebook.com/share/19TB1AeiDA/",
    icon: FacebookIcon,
    iconClass: "text-[#F59E0B]",
  },
  {
    name: "واتباد",
    href: "https://www.wattpad.com/user/NibrasTeam",
    icon: WattpadIcon,
    iconClass: "text-[#F59E0B]",
  },
  {
    name: "إنستغرام",
    href: "https://www.instagram.com/_nibrasteam_?jplx=MWF0cm4zYmtpaTNxcw==",
    icon: InstagramIcon,
    iconClass: "text-[#FF6B00]",
  },
  {
    name: "ثريد",
    href: "https://www.threads.com/@_nibrasteam_",
    icon: ThreadsIcon,
    iconClass: "text-[#F59E0B]",
  },
];

export default function FloatingSocialButtons() {
  const [socialOpen, setSocialOpen] = useState(false);

  return (
    <div className="fixed bottom-[8.75rem] right-6 z-50 flex flex-col items-start gap-3">
      <AnimatePresence>
        {socialOpen && (
          <motion.div
            initial={{ opacity: 0, y: 15, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 15, scale: 0.9 }}
            transition={{ duration: 0.25 }}
            className="flex flex-col gap-2.5"
          >
            {socialLinks.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.name}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 rounded-full border border-[#F59E0B]/40 bg-[#110E0B] px-4 py-2.5 text-sm font-bold text-[#FDF8F0] shadow-lg transition-colors hover:border-[#FF6B00] hover:text-[#F59E0B]"
                >
                  <Icon className={`h-4 w-4 ${item.iconClass}`} />
                  <span>{item.name}</span>
                  <ExternalLink className="h-3 w-3 opacity-60" />
                </a>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.94 }}
        onClick={() => setSocialOpen((prev) => !prev)}
        aria-label="حسابات السوشال ميديا"
        className="flex h-14 w-14 cursor-pointer items-center justify-center rounded-full bg-gradient-to-tr from-[#FF6B00] to-[#F59E0B] text-[#050505] shadow-[0_0_25px_rgba(255,107,0,0.55)]"
      >
        {socialOpen ? <X className="h-6 w-6" /> : <MessageCircleText className="h-6 w-6" />}
      </motion.button>
    </div>
  );
}
