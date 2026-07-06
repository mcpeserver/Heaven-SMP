import { motion, AnimatePresence } from "motion/react";
import { Check } from "lucide-react";

interface ToastProps {
  message: string;
  isVisible: boolean;
  onClose: () => void;
}

export default function Toast({ message, isVisible, onClose }: ToastProps) {
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.95 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          id="toast-notification"
          className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-slate-900/95 text-white px-5 py-3.5 rounded-xl shadow-2xl backdrop-blur-md border border-slate-800"
        >
          <div className="bg-emerald-500 rounded-full p-1 flex items-center justify-center">
            <Check className="w-4 h-4 text-slate-900 stroke-[3]" />
          </div>
          <span className="font-sans text-sm font-medium tracking-wide">
            {message}
          </span>
          <button
            onClick={onClose}
            className="ml-3 text-slate-400 hover:text-white transition-colors text-xs font-sans"
            id="toast-close"
          >
            Tutup
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
