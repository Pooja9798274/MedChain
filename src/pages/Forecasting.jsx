// src/pages/Forecasting.jsx
import React from "react";
import { motion } from "framer-motion";
import {
  FiTrendingUp,
  FiMapPin,
  FiActivity,
  FiAlertTriangle,
  FiArrowRightCircle,
} from "react-icons/fi";
import { mockForecast } from "../utils/mockData";

const containerVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.35,
      when: "beforeChildren",
      staggerChildren: 0.05,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0 },
};

export default function Forecasting() {
  const data = mockForecast();

  // Safeguards for charts
  const maxDayValue = Math.max(
    ...data.demandTimeSeries.map((d) => d.demand + d.supply)
  );
  const maxCategoryScore = Math.max(
    ...data.categoryDemand.map((c) => c.score)
  );

  const alertColorMap = {
    high: "bg-red-50 border-red-200 text-red-700",
    medium: "bg-amber-50 border-amber-200 text-amber-700",
    low: "bg-emerald-50 border-emerald-200 text-emerald-700",
  };

  return (
    <motion.div
      className="space-y-8"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* HEADER */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        <div>
          <h2 className="text-3xl font-bold text-slate-900 tracking-tight">
            AI Forecasting
          </h2>
          <p className="mt-1 text-sm text-slate-600 max-w-2xl">
            AI-powered demand and expiry forecasting for medicine donations,
            built on top of MediChain&apos;s on-chain donation and shipment
            data.
          </p>
        </div>

        <div className="flex items-center gap-3 text-xs">
          <div className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 border border-emerald-100">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            <span className="font-semibold text-emerald-700">Model: Active</span>
          </div>
          <div className="hidden sm:flex items-center gap-2 text-slate-400">
            <FiActivity className="w-4 h-4" />
            <span>Updated 5 mins ago • v1.2</span>
          </div>
        </div>
      </div>

      {/* ROW 1 — OVERVIEW */}
      <motion.div
        className="grid grid-cols-1 lg:grid-cols-3 gap-6"
        variants={containerVariants}
      >
        {/* AI Recommended Destination */}
        <motion.div
          variants={itemVariants}
          whileHover={{ y: -4, boxShadow: "0 18px 45px rgba(15,23,42,0.08)" }}
          className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 cursor-default transition-transform"
        >
          <div className="flex items-center justify-between mb-3">
            <p className="text-[11px] font-semibold tracking-wide text-slate-500 uppercase">
              AI Recommended destination
            </p>
            <span className="inline-flex items-center gap-1 text-[11px] text-blue-600 bg-blue-50 px-2 py-1 rounded-full border border-blue-100">
              <FiTrendingUp className="w-3 h-3" />
              High demand window
            </span>
          </div>

          <div className="flex items-baseline gap-2">
            <p className="text-3xl font-semibold text-slate-900">
              {data.recommendedCity}
            </p>
          </div>

          <p className="mt-3 text-sm text-slate-600">
            Demand score:{" "}
            <span className="font-semibold text-blue-600">
              {data.demandScore}%
            </span>{" "}
            for the next 7–10 days.
          </p>

          <p className="mt-4 text-xs text-slate-500">
            Based on near-expiry stock, historic request frequency, and
            real-time shipment delays across the MediChain network.
          </p>
        </motion.div>

        {/* AI Insight */}
        <motion.div
          variants={itemVariants}
          whileHover={{ y: -4, boxShadow: "0 18px 45px rgba(15,23,42,0.08)" }}
          className="bg-gradient-to-br from-blue-50 via-white to-sky-50 rounded-2xl border border-blue-100 shadow-sm p-6 cursor-default transition-transform"
        >
          <p className="text-[11px] font-semibold tracking-wide text-slate-500 uppercase mb-2">
            AI Insight
          </p>
          <p className="text-sm text-slate-700 leading-relaxed">
            {data.aiInsight}
          </p>

          <div className="mt-4 flex items-center justify-between">
            <div className="inline-flex items-center gap-2 text-xs text-blue-700 bg-blue-50 border border-blue-100 rounded-full px-3 py-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              <span>Model confidence:</span>
              <span className="font-semibold">High</span>
            </div>
            <span className="text-[10px] text-slate-400">
              Powered by time-series + expiry-risk ensemble
            </span>
          </div>
        </motion.div>

        {/* Hotspots + Heatmap */}
        <motion.div
          variants={itemVariants}
          whileHover={{ y: -4, boxShadow: "0 18px 45px rgba(15,23,42,0.08)" }}
          className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 cursor-default transition-transform"
        >
          <div className="flex items-center justify-between mb-3">
            <p className="text-[11px] font-semibold tracking-wide text-slate-500 uppercase">
              Hotspot cities (next 10 days)
            </p>
            <FiMapPin className="w-4 h-4 text-slate-400" />
          </div>

          <div className="flex flex-wrap gap-2 mb-4">
            {data.hotspots.map((city, idx) => (
              <span
                key={city}
                className={`px-3 py-1 rounded-full text-[11px] font-medium border inline-flex items-center gap-1 ${
                  idx === 0
                    ? "bg-red-50 text-red-700 border-red-100"
                    : "bg-blue-50 text-blue-700 border-blue-100"
                }`}
              >
                {idx === 0 && <span>🔥</span>}
                {city}
              </span>
            ))}
          </div>

          <div className="h-28 rounded-xl bg-gradient-to-br from-red-100 via-amber-50 to-emerald-50 relative overflow-hidden flex items-center justify-center">
            <div className="absolute inset-4 rounded-xl border border-white/50 backdrop-blur-[2px]" />
            <p className="text-[11px] text-slate-600 z-10 flex flex-col items-center">
              AI heatmap of predicted demand &amp; expiry risk
              <span className="text-[10px] text-slate-400 mt-1">
                Mock visual — plug Mapbox / Recharts later
              </span>
            </p>
          </div>
        </motion.div>
      </motion.div>

      {/* ROW 2 — CHARTS */}
      <motion.div
        className="grid grid-cols-1 lg:grid-cols-2 gap-6"
        variants={containerVariants}
      >
        {/* Demand vs Supply */}
        <motion.div
          variants={itemVariants}
          className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6"
        >
          <div className="flex items-center justify-between mb-3">
            <div>
              <p className="text-sm font-semibold text-slate-700">
                Demand vs supply forecast (7 days)
              </p>
              <p className="text-[11px] text-slate-400">
                Based on donation inflow, confirmed requests and shipment
                capacity.
              </p>
            </div>
            <span className="inline-flex items-center gap-1 text-[10px] text-slate-400">
              <FiTrendingUp className="w-3 h-3" />
              Mock mini-chart
            </span>
          </div>

          <div className="space-y-3 mt-3">
            {data.demandTimeSeries.map((point) => {
              const total = point.demand + point.supply || 1;
              const demandRatio = (point.demand / total) * 100;
              const totalRatio = (total / maxDayValue) * 100;

              return (
                <div key={point.label}>
                  <div className="flex justify-between text-[11px] text-slate-500 mb-1">
                    <span>{point.label}</span>
                    <span>
                      Demand {point.demand} / Supply {point.supply}
                    </span>
                  </div>
                  <div className="h-3 rounded-full bg-slate-100 overflow-hidden relative">
                    {/* Total capacity bar */}
                    <div
                      className="absolute inset-y-0 left-0 bg-slate-200/70"
                      style={{
                        width: `${totalRatio}%`,
                        transition: "width 0.4s ease",
                      }}
                    />
                    {/* Demand fill */}
                    <div
                      className="absolute inset-y-0 left-0 bg-gradient-to-r from-blue-500 to-sky-400"
                      style={{
                        width: `${demandRatio}%`,
                        transition: "width 0.4s ease 0.05s",
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Category-wise Demand */}
        <motion.div
          variants={itemVariants}
          className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6"
        >
          <div className="flex items-center justify-between mb-3">
            <div>
              <p className="text-sm font-semibold text-slate-700">
                Category-wise demand projection
              </p>
              <p className="text-[11px] text-slate-400">
                Relative surge score across key therapeutic categories.
              </p>
            </div>
            <span className="inline-flex items-center gap-1 text-[10px] text-slate-400">
              <FiActivity className="w-3 h-3" />
              Mock bar chart
            </span>
          </div>

          <div className="space-y-3 mt-3">
            {data.categoryDemand.map((cat) => {
              const ratio = (cat.score / maxCategoryScore) * 100;
              return (
                <div key={cat.category}>
                  <div className="flex justify-between text-[11px] text-slate-500 mb-1">
                    <span>{cat.category}</span>
                    <span>{cat.score}%</span>
                  </div>
                  <div className="h-3 rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-emerald-500 to-teal-400"
                      style={{
                        width: `${ratio}%`,
                        transition: "width 0.4s ease",
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      </motion.div>

      {/* ROW 3 — OPERATIONAL INTELLIGENCE */}
      <motion.div
        className="grid grid-cols-1 lg:grid-cols-2 gap-6"
        variants={containerVariants}
      >
        {/* AI Alerts */}
        <motion.div
          variants={itemVariants}
          className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6"
        >
          <p className="text-sm font-semibold text-slate-700 mb-3 flex items-center gap-2">
            <FiAlertTriangle className="w-4 h-4 text-amber-500" />
            AI Alerts (next 10–14 days)
          </p>

          <div className="space-y-3">
            {data.alerts.map((alert) => (
              <div
                key={alert.id}
                className={`border rounded-xl px-3 py-2.5 text-xs flex justify-between items-start gap-3 ${alertColorMap[alert.level]}`}
              >
                <div>
                  <p className="font-semibold text-[11px] mb-0.5">
                    {alert.city} — {alert.level.toUpperCase()} RISK
                  </p>
                  <p className="leading-relaxed">{alert.message}</p>
                </div>
                <span className="text-[10px] opacity-80 whitespace-nowrap mt-0.5">
                  ETA: {alert.eta}
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Redistribution Plan */}
        <motion.div
          variants={itemVariants}
          className="bg-slate-50 rounded-2xl border border-slate-200 shadow-sm p-6"
        >
          <p className="text-sm font-semibold text-slate-700 mb-3 flex items-center gap-2">
            <FiArrowRightCircle className="w-4 h-4 text-slate-500" />
            AI-suggested redistribution plan
          </p>

          <div className="space-y-3">
            {data.distributionPlan.map((plan) => (
              <div
                key={plan.id}
                className="border border-slate-200 rounded-xl px-3 py-3 text-xs bg-white/70 hover:bg-white transition-colors"
              >
                <p className="font-semibold text-slate-900 mb-1 flex items-center gap-2">
                  {plan.medicine}
                  <span className="text-[10px] font-normal text-slate-500">
                    {plan.units} units
                  </span>
                </p>
                <p className="text-slate-600">
                  Move <b>{plan.units} units</b> from{" "}
                  <b>{plan.from}</b> to <b>{plan.to}</b>.
                </p>
                <p className="mt-1 text-[11px] text-slate-500">
                  Reason: {plan.reason}
                </p>
              </div>
            ))}
          </div>

          <p className="mt-4 text-[10px] text-slate-400">
            Final decisions should be validated by medical officers and
            logistics teams before execution.
          </p>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
