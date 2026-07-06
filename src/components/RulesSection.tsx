import { motion } from "motion/react";
import { siteConfig } from "../config/site";
import { MessageSquareOff, MegaphoneOff, HeartCrack, Ban, Link2, ShieldAlert } from "lucide-react";

// Map each rule index to an appropriate visual icon and style
const ruleIcons = [
  {
    icon: MessageSquareOff,
    color: "text-rose-500",
    bg: "bg-rose-50 border-rose-100",
  },
  {
    icon: MegaphoneOff,
    color: "text-amber-500",
    bg: "bg-amber-50 border-amber-100",
  },
  {
    icon: HeartCrack,
    color: "text-orange-500",
    bg: "bg-orange-50 border-orange-100",
  },
  {
    icon: Ban,
    color: "text-red-500",
    bg: "bg-red-50 border-red-100",
  },
  {
    icon: Link2,
    color: "text-sky-500",
    bg: "bg-sky-50 border-sky-100",
  },
];

export default function RulesSection() {
  return (
    <section id="rules" className="py-24 px-4 bg-white relative overflow-hidden">
      {/* Decorative floating grids or celestial glows */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-cyan-100/20 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-rose-100/10 rounded-full blur-3xl -z-10" />

      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-600 bg-amber-100/60 px-3.5 py-1.5 rounded-full border border-amber-200/40 inline-block mb-3">
            Aturan Bermain
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight">
            Peraturan Heaven SMP
          </h2>
          <p className="text-slate-500 text-sm sm:text-base mt-2 max-w-lg mx-auto">
            Demi menjaga kenyamanan bersama, seluruh pemain wajib mematuhi panduan komunitas di bawah ini.
          </p>
        </div>

        {/* Rules Cards List */}
        <div className="space-y-4">
          {siteConfig.rules.map((rule, index) => {
            const style = ruleIcons[index] || {
              icon: ShieldAlert,
              color: "text-sky-500",
              bg: "bg-sky-50 border-sky-100",
            };
            const IconComponent = style.icon;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="flex items-start sm:items-center gap-4 p-5 rounded-2xl border border-slate-100 bg-slate-50/50 hover:bg-slate-50 transition-all shadow-sm hover:shadow-md group"
              >
                {/* Rule Icon */}
                <div className={`p-3 rounded-xl border shrink-0 ${style.bg} transition-transform group-hover:scale-105`}>
                  <IconComponent className={`w-5 h-5 ${style.color}`} />
                </div>

                {/* Rule Content */}
                <div className="flex-1">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono block mb-0.5">
                    Aturan #0{index + 1}
                  </span>
                  <p className="text-slate-700 font-sans text-sm sm:text-base font-semibold">
                    {rule}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Elegant Closing Statement */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-16 text-center"
        >
          <div className="inline-block bg-gradient-to-r from-sky-500/5 via-amber-500/5 to-sky-500/5 border border-amber-200/40 px-8 py-5 rounded-2xl shadow-sm animate-gold-glow">
            <span className="font-display font-bold text-base sm:text-lg bg-gradient-to-r from-sky-600 to-amber-600 bg-clip-text text-transparent">
              "{siteConfig.rulesClosing}"
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
