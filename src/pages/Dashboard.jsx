import React from "react";
import { motion } from "framer-motion";
import { MdWarning, MdSchedule, MdCheckCircle } from "react-icons/md";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  BarChart,
  Bar,
  ResponsiveContainer,
} from "recharts";

export default function Dashboard() {
  // ---------------- MOCK DATA ----------------
  const expiryData = [
    { day: "Week 1", count: 12 },
    { day: "Week 2", count: 18 },
    { day: "Week 3", count: 25 },
    { day: "Week 4", count: 32 },
  ];

  const demandCities = [
    { city: "Mumbai", demand: 92 },
    { city: "Delhi", demand: 85 },
    { city: "Pune", demand: 78 },
    { city: "Bengaluru", demand: 74 },
    { city: "Hyderabad", demand: 69 },
  ];

  return (
    <div className="space-y-10 max-w-7xl mx-auto pb-16">

      {/* ---------------- HEADER ---------------- */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="rounded-2xl bg-white/80 backdrop-blur-xl border border-slate-200 shadow-[0_8px_35px_rgba(0,0,0,0.06)] px-7 py-6 flex justify-between items-center"
      >
        <div>
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
            Smart Medicine Risk Dashboard
          </h2>
          <p className="text-xs text-slate-600 mt-1">
            AI-powered forecasting • IoT tracking • Medicine expiry intelligence
          </p>
        </div>

        <div className="hidden md:flex flex-col items-end text-xs text-slate-500">
          <span className="px-3 py-1 bg-slate-100 rounded-full text-slate-700 font-medium">
            NGO Console • Live Mode
          </span>
          <p className="text-[10px] mt-1">Last sync: 2 mins ago</p>
        </div>
      </motion.div>

      {/* ---------------- RISK CARDS ---------------- */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <RiskCard
          icon={<MdWarning />}
          title="High Risk Medicines"
          count="12"
          subtitle="Immediate redistribution required"
          tone="red"
        />

        <RiskCard
          icon={<MdSchedule />}
          title="Medium Risk"
          count="28"
          subtitle="Expiring within 20–45 days"
          tone="amber"
        />

        <RiskCard
          icon={<MdCheckCircle />}
          title="Low Risk"
          count="64"
          subtitle="Healthy stock stability"
          tone="emerald"
        />
      </div>

      {/* ---------------- CHARTS ---------------- */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        <ChartBlock
          title="Expiry pattern — next 90 days"
          subtitle="AI predicts high-risk clusters forming in Week 3–4"
        >
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={expiryData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="day" stroke="#64748b" tick={{ fontSize: 12 }} />
              <YAxis stroke="#64748b" tick={{ fontSize: 12 }} />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="count"
                stroke="#2563eb"
                strokeWidth={2.4}
                dot={{ r: 3 }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </ChartBlock>

        <ChartBlock
          title="Top demand cities"
          subtitle="Regions with strongest medicine shortage signals"
        >
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={demandCities}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="city" stroke="#64748b" tick={{ fontSize: 12 }} />
              <YAxis stroke="#64748b" tick={{ fontSize: 12 }} />
              <Tooltip />
              <Bar
                dataKey="demand"
                fill="url(#barGradient)"
                radius={[12, 12, 4, 4]}
                barSize={36}
              />
              <defs>
                <linearGradient id="barGradient" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#38bdf8" />
                  <stop offset="100%" stopColor="#0ea5e9" />
                </linearGradient>
              </defs>
            </BarChart>
          </ResponsiveContainer>
        </ChartBlock>

      </div>
    </div>
  );
}

/* ---------------- RISK CARD ---------------- */
function RiskCard({ icon, title, count, subtitle, tone }) {
  const colors = {
    red: {
      bg: "from-rose-100/70 via-white to-white",
      glow: "bg-rose-300/40",
      badge: "bg-rose-200/70 text-rose-700",
    },
    amber: {
      bg: "from-amber-100/70 via-white to-white",
      glow: "bg-amber-300/40",
      badge: "bg-amber-200/70 text-amber-700",
    },
    emerald: {
      bg: "from-emerald-100/70 via-white to-white",
      glow: "bg-emerald-300/40",
      badge: "bg-emerald-200/70 text-emerald-700",
    },
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4, scale: 1.015 }}
      transition={{ type: "spring", damping: 14, stiffness: 120 }}
      className={`
        relative overflow-hidden p-6 rounded-2xl border border-slate-100
        bg-gradient-to-br ${colors[tone].bg}
        backdrop-blur-xl shadow-md shadow-slate-200/60
      `}
    >
      {/* Glow */}
      <div
        className={`absolute -top-10 -right-12 w-36 h-36 rounded-full blur-3xl opacity-40 ${colors[tone].glow}`}
      />

      {/* Top */}
      <div className="relative flex items-center justify-between">
        
        {/* FIXED ICON BLOCK */}
        <div
          className={`
            h-12 w-12 rounded-2xl flex items-center justify-center text-2xl text-white
            shadow-md shadow-black/10 bg-gradient-to-br
            ${
              tone === "red"
                ? "from-rose-500 to-rose-600"
                : tone === "amber"
                ? "from-amber-400 to-amber-500"
                : "from-emerald-500 to-emerald-600"
            }
          `}
        >
          {icon}
        </div>

        <span
          className={`px-3 py-1 text-[10px] rounded-full font-semibold ${colors[tone].badge}`}
        >
          {tone === "red" && "Critical"}
          {tone === "amber" && "Warning"}
          {tone === "emerald" && "Stable"}
        </span>
      </div>

      <div className="relative mt-3">
        <p className="text-xs font-semibold text-slate-600 uppercase tracking-wide">
          {title}
        </p>
        <h3 className="text-4xl font-bold text-slate-900 mt-1 leading-tight">
          {count}
        </h3>
        <p className="mt-2 text-sm text-slate-600">{subtitle}</p>
      </div>
    </motion.div>
  );
}

/* ---------------- CHART BLOCK ---------------- */
function ChartBlock({ title, subtitle, children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      className="
        p-6 rounded-2xl border border-slate-200
        bg-white/90 backdrop-blur-xl
        shadow-[0_6px_25px_rgba(0,0,0,0.06)]
      "
    >
      <div className="mb-4">
        <p className="text-sm font-semibold text-slate-800">{title}</p>
        <p className="text-xs text-slate-500 mt-1">{subtitle}</p>
      </div>

      <div className="rounded-xl bg-gradient-to-br from-slate-50 to-slate-100 p-3 shadow-inner">
        {children}
      </div>
    </motion.div>
  );
}
