import { DevConfig } from "../types";
import { ExternalLink, Phone, Users } from "lucide-react";

interface DeveloperBarProps {
  devData: DevConfig;
}

export default function DeveloperBar({ devData }: DeveloperBarProps) {
  const waLink = `https://wa.me/62${devData.contact.whatsapp.replace(/^0/, "")}`;

  return (
    <div
      id="developer-bar"
      className="bg-sky-950 text-sky-100/90 text-[10px] sm:text-xs py-2 px-4 border-b border-sky-900/40 relative z-50 shadow-sm"
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-2">
        <div className="flex flex-wrap items-center justify-center md:justify-start gap-x-2 gap-y-1 font-mono text-center tracking-wide">
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse"></span>
          <span>Developed by</span>
          <a
            href={waLink}
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold text-sky-200 hover:text-white transition-colors underline decoration-dotted underline-offset-2 flex items-center gap-1"
          >
            {devData.name}
            <Phone className="w-3 h-3 inline" />
          </a>
          <span className="text-sky-500">•</span>
          <span className="font-sans text-sky-300">{devData.contact.phone}</span>
        </div>

        <div className="flex flex-wrap items-center justify-center md:justify-end gap-x-3 gap-y-1 font-sans">
          {/* Community Info */}
          <div className="hidden sm:flex items-center gap-1.5 text-sky-300 border-r border-sky-800/60 pr-3 mr-1">
            <Users className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
            <span className="font-semibold text-[10px] sm:text-[11px] text-sky-200">{devData.community.name}</span>
            <span className="text-sky-500">•</span>
            <a
              href={devData.community.discord}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[10px] sm:text-[11px] bg-sky-500/10 hover:bg-sky-500/30 text-sky-200 hover:text-white px-1.5 py-0.5 rounded transition-all font-medium flex items-center gap-1"
            >
              Join Discord
            </a>
            <a
              href={devData.community.website}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[10px] sm:text-[11px] hover:text-white transition-all flex items-center gap-0.5 underline decoration-dotted"
            >
              Web
            </a>
          </div>

          {/* On small mobile where community is hidden, let's show simple links */}
          <a
            href={devData.community.discord}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[10px] text-sky-300 hover:text-white transition-colors flex sm:hidden items-center gap-1"
          >
            <Users className="w-3 h-3 text-cyan-400" />
            <span>{devData.community.name}</span>
          </a>
          
          <a
            id="dev-bar-cta"
            href={devData.website.portfolio}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-amber-500/15 hover:bg-amber-500/25 text-amber-300 border border-amber-500/30 px-2.5 py-0.5 rounded transition-all duration-200 text-[10px] sm:text-xs font-medium tracking-wide flex items-center gap-1 hover:shadow-sm"
          >
            Lihat Website Lain
            <ExternalLink className="w-2.5 h-2.5" />
          </a>
        </div>
      </div>
    </div>
  );
}

