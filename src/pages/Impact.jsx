// src/pages/Impact.jsx
import React from "react";
import { motion } from "framer-motion";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

import ImpactCard from "../components/ImpactCard";
import ChartBlock from "../components/ChartBlock";

import { impactData, co2Trend, categoryImpact } from "../utils/mockData";

const lineColors = {
  blue: "#2563eb", // tailwind blue-600
};

const pieColors = ["#2563eb", "#10b981", "#f59e0b", "#ef4444"]; // blue, emerald, amber, red

export default function Impact() {
  return (
    <div className="space-y-8">
      {/* ROW 1 — HERO HEADER */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-3xl bg-gradient-to-r from-emerald-50 via-sky-50 to-slate-50 border border-slate-100 shadow-[0_18px_60px_rgba(15,23,42,0.08)] px-4 py-8 md:px-8 text-center"
      >
        <p className="text-[11px] tracking-[0.25em] uppercase text-emerald-700 mb-2">
          Sustainability • On-Chain
        </p>
        <h2 className="text-3xl md:text-3xl font-bold text-slate-900 tracking-tight">
          Environmental Impact 
        </h2>
        <p className="mt-3 text-sm md:text-base text-slate-600 max-w-2xl mx-auto">
          Real-time view of the carbon footprint saved, landfill waste avoided,
          and public health impact created by redistributing near-expiry
          medicines instead of destroying them.
        </p>
      </motion.div>

      {/* ROW 2 — IMPACT METRIC CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <ImpactCard
          type="co2"
          label="CO₂ Saved"
          value={impactData.co2Saved}
          unit="kg"
        />
        <ImpactCard
          type="landfill"
          label="Medicines Saved From Landfill"
          value={impactData.unitsSaved}
          unit="packs"
        />
        <ImpactCard
          type="waste"
          label="Waste Avoided"
          value={impactData.wasteAvoided}
          unit="kg"
        />
      </div>

      {/* ROW 3 — CHARTS */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* A. CO2 TREND */}
        <ChartBlock
          title="CO₂ savings over time"
          subtitle="Monthly climate impact from all redistributed donations."
        >
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={co2Trend}>
              <XAxis dataKey="month" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip
                formatter={(value) => [`${value} kg CO₂e`, "CO₂ saved"]}
              />
              <Line
                type="monotone"
                dataKey="value"
                stroke={lineColors.blue}
                strokeWidth={2.5}
                dot={{ r: 3 }}
                activeDot={{ r: 5 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </ChartBlock>

        {/* B. CATEGORY IMPACT PIE */}
        <ChartBlock
          title="Impact by medicine category"
          subtitle="Which types of medicines contribute most to climate savings."
        >
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={categoryImpact}
                dataKey="value"
                nameKey="name"
                innerRadius={45}
                outerRadius={85}
                paddingAngle={2}
                labelLine={false}
                label={({ name, percent }) =>
                  `${name} ${(percent * 100).toFixed(0)}%`
                }
              >
                {categoryImpact.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={pieColors[index % pieColors.length]}
                    stroke="white"
                    strokeWidth={1}
                  />
                ))}
              </Pie>
              <Tooltip
                formatter={(value, name) => [`${value} kg CO₂e`, name]}
              />
            </PieChart>
          </ResponsiveContainer>
        </ChartBlock>
      </div>

      {/* ROW 4 — CTA BUTTON */}
      <div className="flex justify-center">
        <motion.button
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.98 }}
          className="px-7 py-3 rounded-full bg-gradient-to-r from-blue-600 to-sky-500 text-white text-sm font-semibold 
                     shadow-lg shadow-blue-500/30 tracking-wide flex items-center gap-2"
        >
          Share global impact
          <span className="text-xs bg-white/10 px-2 py-0.5 rounded-full">
            Export report
          </span>
        </motion.button>
      </div>
    </div>
  );
}
