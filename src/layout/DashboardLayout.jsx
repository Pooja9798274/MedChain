// src/layout/DashboardLayout.jsx
import React from "react";
import { Outlet, NavLink } from "react-router-dom";
import { MdDashboard, MdCameraAlt, MdInventory2, MdInsights, MdQrCode2, MdLocalShipping, MdPublic } from "react-icons/md";

export default function DashboardLayout() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-white to-sky-100 flex">
      {/* SIDEBAR */}
      <aside className="w-64 bg-white/80 backdrop-blur-xl border-r border-slate-200 shadow-lg flex flex-col">
        <div className="px-6 h-20 flex items-center font-bold text-xl text-slate-900">
          Medi<span className="text-blue-600">Chain</span>
        </div>
        <nav className="flex-1 px-4 py-3 space-y-1">
          <SidebarItem to="/dashboard" icon={<MdDashboard />} label="Dashboard" />
          <SidebarItem to="/scanner/upload" icon={<MdCameraAlt />} label="Medicine Scanner" />
          <SidebarItem to="/inventory" icon={<MdInventory2 />} label="Inventory" />
          <SidebarItem to="/forecasting" icon={<MdInsights />} label="AI Forecasting" />
          <SidebarItem to="/ledger" icon={<MdQrCode2 />} label="Medicine Ledger" />
          <SidebarItem to="/shipments" icon={<MdLocalShipping />} label="Monitoring" />
          <SidebarItem to="/impact" icon={<MdPublic />} label="Impact Scoreboard" />
        </nav>
      </aside>

      {/* MAIN AREA */}
      <div className="flex-1 flex flex-col">
        <header className="h-20 px-8 flex items-center justify-between bg-white/70 backdrop-blur-lg border-b border-slate-200 shadow-sm">
          <h1 className="text-xl font-semibold text-slate-800">Smart Medicine Console</h1>
          <div className="flex items-center gap-3">
            <span className="text-sm text-slate-500">NGO Admin</span>
            <div className="w-9 h-9 rounded-full bg-blue-600 text-white flex items-center justify-center shadow-md text-sm font-semibold">
              A
            </div>
          </div>
        </header>
        <main className="flex-1 p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

function SidebarItem({ to, icon, label }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `flex items-center gap-3 px-4 py-2 rounded-xl text-sm font-medium transition ${
          isActive
            ? "bg-blue-600 text-white shadow-md shadow-blue-500/30"
            : "text-slate-600 hover:bg-blue-50 hover:text-blue-700"
        }`
      }
    >
      <span className="text-lg">{icon}</span>
      {label}
    </NavLink>
  );
}
