import { siteConfig } from "../config/site";
import { DevConfig } from "../types";
import { Phone, ExternalLink, Users, MessageSquare } from "lucide-react";

interface FooterProps {
  devData: DevConfig;
}

export default function Footer({ devData }: FooterProps) {
  const waLink = `https://wa.me/62${devData.contact.whatsapp.replace(/^0/, "")}`;

  return (
    <footer
      id="main-footer"
      className="bg-slate-50 dark:bg-slate-900 border-t border-slate-200/50 dark:border-slate-800/60 py-16 px-4"
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        {/* Brand & Copyright */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <div className="flex items-center gap-2 mb-3">
            <img
              src={siteConfig.seo.logo}
              alt="Heaven SMP Symbol"
              className="w-6 h-6 object-contain"
              referrerPolicy="no-referrer"
            />
            <span className="font-display font-bold text-sm text-slate-800 dark:text-slate-200 tracking-wide">
              {siteConfig.name}
            </span>
          </div>
          <p className="font-sans text-xs text-slate-400 dark:text-slate-500">
            {siteConfig.copyright}
          </p>
        </div>

        {/* Developer & Community info */}
        <div className="flex flex-col xl:flex-row items-center gap-6 xl:gap-8 text-center xl:text-right">
          {/* Developer info & link */}
          <div className="flex flex-col items-center sm:items-end">
            <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest font-mono">
              Pembuat Website
            </span>
            <div className="flex items-center gap-1.5 mt-1">
              <span className="text-xs text-slate-500 dark:text-slate-400">Website dibuat oleh</span>
              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-bold text-sky-600 hover:text-sky-500 dark:text-sky-400 dark:hover:text-sky-300 transition-colors flex items-center gap-1"
              >
                {devData.name}
                <Phone className="w-3.5 h-3.5" />
              </a>
            </div>
            <span className="text-[11px] font-mono text-slate-400 dark:text-slate-500 mt-0.5">
              WhatsApp: {devData.contact.phone}
            </span>
          </div>

          <div className="border-t xl:border-t-0 xl:border-l border-slate-200 dark:border-slate-800 w-16 xl:w-px h-px xl:h-8" />

          {/* Community Info */}
          <div className="flex flex-col items-center sm:items-end">
            <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest font-mono flex items-center gap-1 justify-center sm:justify-end">
              <Users className="w-3 h-3 text-cyan-500" />
              Komunitas Developer
            </span>
            <a
              href={devData.community.website}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-bold text-slate-700 hover:text-sky-600 dark:text-slate-300 dark:hover:text-sky-400 transition-colors mt-1 inline-flex items-center gap-1"
            >
              {devData.community.name}
              <ExternalLink className="w-3 h-3" />
            </a>
            <a
              href={devData.community.discord}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[10px] font-medium text-sky-600 hover:text-sky-500 dark:text-sky-400 dark:hover:text-sky-300 transition-colors mt-0.5 inline-flex items-center gap-1"
            >
              <span>Gabung Discord Komunitas</span>
              <MessageSquare className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="border-t xl:border-t-0 xl:border-l border-slate-200 dark:border-slate-800 w-16 xl:w-px h-px xl:h-8" />

          {/* Links */}
          <a
            id="footer-other-sites"
            href={devData.website.portfolio}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-semibold text-slate-500 dark:text-slate-400 hover:text-amber-500 dark:hover:text-amber-400 transition-colors flex items-center gap-1 bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700/60 px-3.5 py-2 rounded-xl shadow-sm hover:shadow-md"
          >
            <span>Lihat Website Lain</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>
    </footer>
  );
}
