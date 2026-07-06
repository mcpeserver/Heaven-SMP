import { useState } from "react";
import { siteConfig } from "../config/site";
import { Copy, Check, ArrowUp } from "lucide-react";

interface CTASectionProps {
  onCopyIp: () => void;
}

export default function CTASection({ onCopyIp }: CTASectionProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyIp = () => {
    navigator.clipboard.writeText(siteConfig.server.ip);
    setCopied(true);
    onCopyIp();
    setTimeout(() => setCopied(false), 2000);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <section id="gabung" className="py-20 px-4 bg-gradient-to-b from-slate-50 to-white text-center relative overflow-hidden">
      {/* Delicate Grid Accent */}
      <div className="absolute inset-0 opacity-[0.015] bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:24px_24px] -z-10" />

      <div className="max-w-xl mx-auto flex flex-col items-center">
        {/* Sparkle or icon decoration */}
        <div className="w-12 h-12 rounded-full bg-sky-100 border border-sky-200/50 flex items-center justify-center mb-6">
          <img
            src={siteConfig.seo.logo}
            alt="Heaven SMP Symbol"
            className="w-6 h-6 object-contain"
            referrerPolicy="no-referrer"
          />
        </div>

        <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-slate-900 tracking-tight mb-4">
          Mulai Petualangan Anda Sekarang
        </h2>
        
        <p className="font-sans text-slate-500 text-sm sm:text-base max-w-md mb-8 leading-relaxed">
          Salin alamat IP dan masukkan ke menu Multiplayer di Minecraft Anda. Kami menanti kehadiran Anda di surga terbang!
        </p>

        {/* Copy IP CTA Button */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full px-4">
          <button
            id="cta-copy-ip-btn"
            onClick={handleCopyIp}
            className="w-full sm:w-auto bg-slate-900 hover:bg-slate-800 text-white font-semibold text-sm sm:text-base px-8 py-3.5 rounded-xl shadow-lg transition-all duration-200 flex items-center justify-center gap-2.5 hover:-translate-y-0.5 active:translate-y-0"
          >
            {copied ? (
              <>
                <span>Alamat IP Tersalin!</span>
                <Check className="w-5 h-5 text-emerald-400 stroke-[3]" />
              </>
            ) : (
              <>
                <span>Salin IP Server</span>
                <Copy className="w-5 h-5 opacity-80" />
              </>
            )}
          </button>

          {/* Back to Top Button */}
          <button
            id="cta-back-to-top-btn"
            onClick={scrollToTop}
            className="w-full sm:w-auto bg-white hover:bg-slate-50 text-slate-700 hover:text-slate-900 border border-slate-200 font-semibold text-sm sm:text-base px-8 py-3.5 rounded-xl shadow-md transition-all duration-200 flex items-center justify-center gap-2 hover:-translate-y-0.5 active:translate-y-0"
          >
            <span>Kembali ke Atas</span>
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
