import { useState } from "react";
import { motion } from "motion/react";
import { siteConfig } from "../config/site";
import { Server, Copy, Check, ShieldAlert, Cpu, Globe } from "lucide-react";

interface ServerInfoSectionProps {
  onCopyIp: () => void;
  onCopyPort: () => void;
}

export default function ServerInfoSection({ onCopyIp, onCopyPort }: ServerInfoSectionProps) {
  const [copiedIp, setCopiedIp] = useState(false);
  const [copiedPort, setCopiedPort] = useState(false);

  const handleCopyIp = () => {
    navigator.clipboard.writeText(siteConfig.server.ip);
    setCopiedIp(true);
    onCopyIp();
    setTimeout(() => setCopiedIp(false), 2000);
  };

  const handleCopyPort = () => {
    navigator.clipboard.writeText(siteConfig.server.port);
    setCopiedPort(true);
    onCopyPort();
    setTimeout(() => setCopiedPort(false), 2000);
  };

  return (
    <section id="informasi-server" className="py-20 px-4 bg-slate-50 relative overflow-hidden">
      {/* Decorative cloud background effects */}
      <div className="absolute top-1/4 left-10 w-72 h-72 bg-sky-300/10 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-amber-200/10 rounded-full blur-3xl -z-10" />

      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-sky-600 bg-sky-100/60 px-3.5 py-1.5 rounded-full border border-sky-200/40 inline-block mb-3">
            Koneksi Server
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight">
            Informasi Resmi Server
          </h2>
          <p className="text-slate-500 text-sm sm:text-base mt-2 max-w-lg mx-auto">
            Gunakan detail koneksi berikut untuk masuk ke petualangan tak terbatas di Heaven SMP.
          </p>
        </div>

        {/* Info Grid - Main Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {/* IP Card */}
          <motion.div
            whileHover={{ y: -4 }}
            transition={{ duration: 0.2 }}
            id="ip-card"
            className="bg-white rounded-2xl border border-slate-200/60 p-6 sm:p-8 shadow-celestial flex flex-col justify-between group transition-all"
          >
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="bg-sky-500/10 p-3 rounded-xl border border-sky-100">
                  <Globe className="w-6 h-6 text-sky-600" />
                </div>
                <span className="text-[10px] font-bold text-sky-600 bg-sky-50 px-2 py-1 rounded-md uppercase tracking-wider">
                  Alamat IP
                </span>
              </div>
              
              <h3 className="font-display font-bold text-lg text-slate-800 mb-1">
                Server IP Address
              </h3>
              <p className="text-slate-400 text-xs mb-4">
                Salin alamat ini untuk dimasukkan ke daftar server Minecraft Anda.
              </p>
              
              <div className="bg-slate-50 border border-slate-200/80 rounded-xl px-4 py-3.5 font-mono text-base sm:text-lg font-bold text-slate-800 flex items-center justify-between">
                <span>{siteConfig.server.ip}</span>
                <button
                  id="info-copy-ip-btn"
                  onClick={handleCopyIp}
                  className="bg-white hover:bg-slate-100 text-slate-600 p-2.5 rounded-lg border border-slate-200 shadow-sm hover:shadow transition-all focus:outline-none focus:ring-2 focus:ring-sky-400 active:scale-95"
                  title="Salin IP"
                >
                  {copiedIp ? (
                    <Check className="w-4 h-4 text-emerald-500 stroke-[3]" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center gap-2 text-slate-400 text-xs font-medium">
              <Cpu className="w-4 h-4 text-sky-500" />
              <span>Kompatibel dengan Minecraft Bedrock & Java</span>
            </div>
          </motion.div>

          {/* Port Card */}
          <motion.div
            whileHover={{ y: -4 }}
            transition={{ duration: 0.2 }}
            id="port-card"
            className="bg-white rounded-2xl border border-slate-200/60 p-6 sm:p-8 shadow-celestial flex flex-col justify-between group transition-all"
          >
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="bg-amber-500/10 p-3 rounded-xl border border-amber-100">
                  <Server className="w-6 h-6 text-amber-600" />
                </div>
                <span className="text-[10px] font-bold text-amber-600 bg-amber-50 px-2 py-1 rounded-md uppercase tracking-wider">
                  Port Koneksi
                </span>
              </div>
              
              <h3 className="font-display font-bold text-lg text-slate-800 mb-1">
                Port Server
              </h3>
              <p className="text-slate-400 text-xs mb-4">
                Gunakan port ini saat menambahkan server, terutama bagi pengguna Bedrock / PE.
              </p>
              
              <div className="bg-slate-50 border border-slate-200/80 rounded-xl px-4 py-3.5 font-mono text-base sm:text-lg font-bold text-slate-800 flex items-center justify-between">
                <span>{siteConfig.server.port}</span>
                <button
                  id="info-copy-port-btn"
                  onClick={handleCopyPort}
                  className="bg-white hover:bg-slate-100 text-slate-600 p-2.5 rounded-lg border border-slate-200 shadow-sm hover:shadow transition-all focus:outline-none focus:ring-2 focus:ring-amber-400 active:scale-95"
                  title="Salin Port"
                >
                  {copiedPort ? (
                    <Check className="w-4 h-4 text-emerald-500 stroke-[3]" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center gap-2 text-slate-400 text-xs font-medium">
              <ShieldAlert className="w-4 h-4 text-amber-500" />
              <span>Gunakan port standar jika Java port bermasalah</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
