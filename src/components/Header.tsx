import { useState, useEffect } from "react";
import { siteConfig } from "../config/site";
import { Copy, Check, Menu, X, ArrowUpRight } from "lucide-react";

interface HeaderProps {
  onCopyIp: () => void;
}

export default function Header({ onCopyIp }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleCopyClick = () => {
    navigator.clipboard.writeText(siteConfig.server.ip);
    setCopied(true);
    onCopyIp();
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <header
      id="main-header"
      className={`relative w-full z-40 transition-all duration-250 ease-in-out ${
        isScrolled
          ? "bg-white/80 dark:bg-slate-900/80 backdrop-blur-md shadow-md py-2.5 border-b border-slate-200/50"
          : "bg-transparent py-4 border-b border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Logo and Name */}
        <a
          href="#beranda"
          className="flex items-center gap-3 group focus:outline-none"
          id="header-logo-link"
        >
          <img
            src={siteConfig.seo.logo}
            alt="Heaven SMP Logo"
            className="w-10 h-10 object-contain animate-float"
            referrerPolicy="no-referrer"
          />
          <span className="font-display font-bold text-lg sm:text-xl tracking-tight bg-gradient-to-r from-sky-600 to-amber-500 bg-clip-text text-transparent group-hover:from-sky-500 group-hover:to-amber-400 transition-all">
            {siteConfig.name}
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {siteConfig.navigation.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className={`text-sm tracking-wide relative after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[2px] after:bg-sky-500 after:transition-all hover:after:w-full transition-colors ${
                isScrolled
                  ? "font-medium text-slate-600 dark:text-slate-200 hover:text-sky-600 dark:hover:text-sky-400"
                  : "font-semibold text-slate-800 dark:text-slate-900 hover:text-sky-600 dark:hover:text-sky-600"
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* IP Copy Section and Quick Actions (Desktop) */}
        <div className="hidden md:flex items-center gap-4">
          <div
            className={`border rounded-lg px-3 py-1.5 flex items-center gap-2 transition-all ${
              isScrolled
                ? "bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700/80 text-slate-700 dark:text-slate-300"
                : "bg-white/70 dark:bg-white/80 border-sky-200/50 text-slate-800 dark:text-slate-950 backdrop-blur-sm shadow-sm"
            }`}
          >
            <span className="font-mono text-xs font-semibold">
              {siteConfig.server.ip}
            </span>
            <button
              id="header-copy-btn"
              onClick={handleCopyClick}
              className={`p-1 rounded transition-all focus:outline-none focus:ring-2 focus:ring-sky-400 ${
                isScrolled
                  ? "text-slate-500 dark:text-slate-400 hover:text-sky-600 dark:hover:text-sky-400 hover:bg-white dark:hover:bg-slate-700/50"
                  : "text-slate-600 dark:text-slate-800 hover:text-sky-600 dark:hover:text-sky-600 hover:bg-white/60"
              }`}
              title="Salin IP Server"
            >
              {copied ? (
                <Check className="w-3.5 h-3.5 text-emerald-500" />
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center gap-2">
          <button
            id="mobile-copy-ip-btn"
            onClick={handleCopyClick}
            className={`p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-400 transition-all ${
              isScrolled
                ? "bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700/80 text-slate-700 dark:text-slate-300"
                : "bg-white/70 dark:bg-white/80 border-sky-200/50 text-slate-800 dark:text-slate-950 backdrop-blur-sm"
            }`}
            title="Salin IP"
          >
            {copied ? (
              <Check className="w-4 h-4 text-emerald-500" />
            ) : (
              <Copy className="w-4 h-4" />
            )}
          </button>
          
          <button
            id="mobile-menu-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`p-2 focus:outline-none focus:ring-2 focus:ring-sky-400 rounded-lg transition-colors ${
              isScrolled
                ? "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                : "text-slate-800 dark:text-slate-900 hover:text-slate-950 dark:hover:text-slate-950"
            }`}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-panel"
          className="md:hidden bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800/80 py-4 px-4 absolute top-full left-0 w-full shadow-lg flex flex-col gap-4"
        >
          <div className="flex flex-col gap-2">
            {siteConfig.navigation.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-semibold text-slate-700 dark:text-slate-300 hover:text-sky-600 dark:hover:text-sky-400 py-2.5 px-3 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-all"
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="border-t border-slate-100 dark:border-slate-800 pt-3">
            <div className="flex items-center justify-between bg-slate-50 dark:bg-slate-800/50 p-3 rounded-xl border border-slate-200 dark:border-slate-700/60">
              <div className="flex flex-col">
                <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                  IP Server
                </span>
                <span className="font-mono text-sm font-semibold text-slate-800 dark:text-slate-200">
                  {siteConfig.server.ip}
                </span>
              </div>
              <button
                id="mobile-menu-copy-ip"
                onClick={() => {
                  handleCopyClick();
                  setMobileMenuOpen(false);
                }}
                className="bg-sky-500 hover:bg-sky-600 text-white p-2.5 rounded-lg flex items-center justify-center gap-1.5 font-sans font-medium text-xs transition-colors"
              >
                <span>Salin</span>
                <Copy className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
