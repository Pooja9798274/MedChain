// src/components/ImpactCard.jsx

import React, { useEffect } from "react";
import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { FaLeaf, FaTrashAlt, FaPills } from "react-icons/fa";

export default function ImpactCard({ label, value, unit, type }) {
  // Counter animation
  const mv = useMotionValue(0);
  const formatted = useTransform(mv, (latest) => Math.round(latest).toLocaleString());

  useEffect(() => {
    animate(mv, value, { duration: 1, ease: "easeOut" });
  }, [value]);

  const config = getConfig(type);

  return (
    <motion.div
      whileHover={{ scale: 1.02, y: -2 }}
      transition={{ duration: 0.2 }}
      className={`
        rounded-2xl p-4 bg-gradient-to-br ${config.gradient}
        shadow-[0_4px_15px_rgba(0,0,0,0.06)]
        border border-white/60 flex items-center gap-4
      `}
    >
      {/* Icon bubble */}
      <div
        className={`p-2.5 rounded-xl shadow 
          bg-gradient-to-br ${config.iconBg}
        `}
      >
        {config.icon}
      </div>

      {/* Text Content */}
      <div className="flex flex-col">
        <p className="text-xs font-semibold tracking-wide text-slate-600 uppercase">
          {label}
        </p>

        <div className="flex items-baseline gap-1">
          <motion.span className="text-2xl font-bold text-slate-900">
            {formatted}
          </motion.span>
          {unit && <span className="text-xs text-slate-500">{unit}</span>}
        </div>

        <p className="text-[11px] text-slate-500 leading-tight">
          {config.caption}
        </p>
      </div>
    </motion.div>
  );
}

function getConfig(type) {
  switch (type) {
    case "co2":
      return {
        gradient: "from-emerald-100 via-emerald-50 to-white",
        iconBg: "from-emerald-500 to-teal-400 text-white",
        icon: <FaLeaf className="text-lg" />,
        caption: "Estimated CO₂e avoided by redistribution."
      };

    case "landfill":
      return {
        gradient: "from-sky-100 via-sky-50 to-white",
        iconBg: "from-blue-500 to-sky-500 text-white",
        icon: <FaPills className="text-lg" />,
        caption: "Packs diverted from incineration and landfill."
      };

    case "waste":
      return {
        gradient: "from-rose-100 via-rose-50 to-white",
        iconBg: "from-rose-500 to-red-500 text-white",
        icon: <FaTrashAlt className="text-lg" />,
        caption: "Physical waste avoided through smart redistribution."
      };

    default:
      return {};
  }
}
