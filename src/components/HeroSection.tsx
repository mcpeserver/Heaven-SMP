import { useState } from "react";
import { motion } from "motion/react";
import { siteConfig } from "../config/site";
import { Copy, Check, ChevronDown } from "lucide-react";

interface HeroSectionProps {
  onCopyIp: () => void;
}

export default function HeroSection({ onCopyIp }: HeroSectionProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyIp = () => {
    navigator.clipboard.writeText(siteConfig.server.ip);
    setCopied(true);
    onCopyIp();
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section
      id="beranda"
      className="relative min-h-[92vh] sm:min-h-[85vh] lg:min-h-[90vh] flex items-center justify-center pt-36 pb-20 sm:pt-44 md:pt-48 px-4 overflow-hidden"
    >
      {/* Background with Overlay & Subtle Blur */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105"
          style={{
            backgroundImage: "url('/hero-bg.webp')",
          }}
        />
        {/* Sky gradient overlay for Celestial feel */}
        <div className="absolute inset-0 bg-gradient-to-b from-sky-400/20 via-sky-50/40 to-slate-50/95" />
        <div className="absolute inset-0 backdrop-blur-[2px]" />
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 max-w-4xl mx-auto text-center flex flex-col items-center">
        {/* Floating Logo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            type: "spring",
            stiffness: 80,
            damping: 15,
            delay: 0.1,
          }}
          className="mb-6 animate-float"
        >
          <div className="relative p-2 bg-white/20 backdrop-blur-md rounded-3xl border border-white/50 shadow-xl">
            <img
              src={siteConfig.seo.logo}
              alt="Heaven SMP Mascot"
              className="w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48 object-contain"
              referrerPolicy="no-referrer"
            />
            {/* Glowing halos */}
            <div className="absolute inset-0 bg-sky-300/30 rounded-3xl blur-2xl -z-10" />
            <div className="absolute -inset-1 bg-gradient-to-r from-cyan-400 to-amber-400 rounded-3xl blur-md opacity-30 -z-10 animate-pulse" />
          </div>
        </motion.div>

        {/* Server Title */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
          className="font-display font-extrabold text-4xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight text-sky-900 mb-4"
        >
          <span className="bg-gradient-to-b from-sky-500 to-sky-700 bg-clip-text text-transparent">
            {siteConfig.name}
          </span>
        </motion.h1>

        {/* Server Subtitle / Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
          className="font-sans text-sm sm:text-base md:text-lg text-slate-700 max-w-2xl px-4 leading-relaxed font-medium mb-10"
        >
          {siteConfig.server.description}
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5, ease: "easeOut" }}
          className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto px-6"
        >
          {/* Copy IP Button */}
          <button
            id="hero-copy-ip-cta"
            onClick={handleCopyIp}
            className="w-full sm:w-auto bg-gradient-to-r from-sky-500 to-sky-600 hover:from-sky-400 hover:to-sky-500 text-white font-semibold text-sm sm:text-base px-8 py-4 rounded-xl shadow-lg shadow-sky-500/20 hover:shadow-sky-500/30 transition-all duration-200 flex items-center justify-center gap-2.5 group hover:-translate-y-0.5 active:translate-y-0"
          >
            {copied ? (
              <>
                <span>Tersalin!</span>
                <Check className="w-5 h-5 text-emerald-200 stroke-[3]" />
              </>
            ) : (
              <>
                <span>Salin IP Server</span>
                <Copy className="w-5 h-5 opacity-80 group-hover:opacity-100 transition-opacity" />
              </>
            )}
          </button>

          {/* Scroll to Rules Button */}
          <a
            id="hero-scroll-rules-cta"
            href="#rules"
            className="w-full sm:w-auto bg-white/80 hover:bg-white text-slate-700 hover:text-slate-900 border border-slate-200 font-semibold text-sm sm:text-base px-8 py-4 rounded-xl shadow-md transition-all duration-200 flex items-center justify-center gap-2.5 hover:-translate-y-0.5 active:translate-y-0 backdrop-blur-sm"
          >
            <span>Peraturan Server</span>
            <ChevronDown className="w-5 h-5 opacity-70 group-hover:opacity-100 animate-bounce" />
          </a>
        </motion.div>
      </div>

      {/* Decorative Bottom Wave Transition */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none z-10">
        <svg
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          className="relative block w-full h-[40px] sm:h-[60px] text-slate-50 fill-current"
        >
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V0C26.9,4.75,55.05,10.3,81.18,14.83,148.11,26.49,216.59,35.91,321.39,56.44Z" />
        </svg>
      </div>
    </section>
  );
}
