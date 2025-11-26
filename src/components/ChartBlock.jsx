// src/components/ChartBlock.jsx
import React from "react";
import { motion } from "framer-motion";

const variants = {
  hidden: { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0 },
};

export default function ChartBlock({ title, subtitle, children }) {
  return (
    <motion.div
      variants={variants}
      initial="hidden"
      animate="visible"
      className="rounded-3xl p-6 bg-white/80 backdrop-blur-lg 
                 border border-slate-200 shadow-[0_4px_25px_rgba(15,23,42,0.12)]"
    >
      <div className="mb-4">
        <p className="text-lg font-semibold text-slate-800">{title}</p>
        {subtitle && (
          <p className="text-[11px] text-slate-500 mt-1">{subtitle}</p>
        )}
      </div>

      <div className="h-60 rounded-2xl bg-gradient-to-br from-slate-50 to-slate-100 p-4 shadow-inner">
        {children}
      </div>
    </motion.div>
  );
}
