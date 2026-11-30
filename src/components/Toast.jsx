import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function Toast() {
  const { toast } = useStore();

  return (
    <div className="fixed bottom-6 right-6 z-[70] pointer-events-none">
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-auto bg-[#151518]/95 backdrop-blur-md border border-white/15 px-5 py-3.5 shadow-2xl flex items-center gap-3.5 min-w-[260px]"
          >
            <span className="w-6 h-6 rounded-full bg-[#F5F2EE] text-[#0B0B0C] flex items-center justify-center shrink-0">
              <Check size={13} strokeWidth={2.2} />
            </span>
            <div>
              <p className="text-[11px] tracking-[0.16em] uppercase text-[#F5F2EE] font-medium">
                {toast.message}
              </p>
              {toast.subtext && (
                <p className="text-xs text-[#9E9890] mt-0.5">{toast.subtext}</p>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
