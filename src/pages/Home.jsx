// src/pages/Home.jsx
import React from "react";
import { motion } from "framer-motion";
import image from "../assets/medichan hero.png";
import { CiPill } from "react-icons/ci";
import { LuThermometer } from "react-icons/lu";
import { PiFirstAidLight, PiSyringeLight } from "react-icons/pi";
import { FiCpu, FiCamera, FiLink, FiActivity, FiTrendingUp } from "react-icons/fi";

/* ---------------- NAVBAR ---------------- */
function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-30 bg-white/80 backdrop-blur border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-xl bg-blue-600 flex justify-center items-center shadow-md shadow-blue-500/30">
            <span className="text-white font-bold text-lg">M</span>
          </div>
          <span className="font-semibold text-slate-900 text-lg tracking-tight">
            Medi<span className="text-blue-600">Chain</span>
          </span>
        </div>

        {/* Menu */}
        <div className="hidden md:flex gap-8 text-sm font-medium text-slate-600">
          <a className="hover:text-blue-600" href="#hero">Home</a>
          <a className="hover:text-blue-600" href="#features">Features</a>
          <a className="hover:text-blue-600" href="#dashboard">Dashboards</a>
          <a className="hover:text-blue-600" href="#about">About</a>
        </div>

        {/* Auth */}
        <div className="hidden md:flex items-center gap-3 text-sm font-medium">
          <button
  onClick={() => (window.location.href = "/login")}
  className="px-4 py-2 text-slate-700 hover:text-blue-600"
>
  Login
</button>

          <a href="#signup" className="px-5 py-2 bg-blue-600 text-white rounded-full shadow-md hover:bg-blue-700">
            SignUp
          </a>
        </div>
      </div>
    </nav>
  );
}

/* ---------------- HERO SECTION ---------------- */
function Hero() {
  return (
    <section id="hero" className="pt-32 pb-52 bg-gradient-to-r from-sky-100 via-white to-sky-50">
      <div className="max-w-6xl mx-auto px-8 flex flex-col md:flex-row items-center gap-16">

        {/* LEFT CONTENT */}
        <div className="flex-1">
          <h1 className="text-3xl md:text-5xl font-bold text-slate-900 leading-snug">
            Giving unused <br />
            <span className="text-blue-700">medicines</span> a new purpose
          </h1>

          <p className="mt-4 text-slate-600 text-[1rem] leading-relaxed max-w-md">
            Medichain helps donors, NGOs, and clinics redistribute safe, verified near-expiry medicines.
          </p>

          <div className="mt-7 flex gap-4">
            <a href="/dashboard" className="px-6 py-3 bg-blue-600 text-white rounded-full text-sm shadow-md hover:bg-blue-700 transition">
              Go to Dashboard
            </a>
            <a href="#features" className="px-6 py-3 border border-slate-300 rounded-full text-sm text-slate-700 hover:border-blue-400 hover:text-blue-600 transition">
              Explore Features
            </a>
          </div>

          <div className="mt-10 flex gap-10 text-slate-700 text-sm">
            <div>
              <div className="text-xl font-bold text-slate-900">10,000+</div>
              <div className="text-xs">Medicines Verified</div>
            </div>
            <div>
              <div className="text-xl font-bold text-blue-600">98%</div>
              <div className="text-xs">OCR Accuracy</div>
            </div>
            <div>
              <div className="text-xl font-bold text-emerald-600">21.8t</div>
              <div className="text-xs">CO₂ Saved</div>
            </div>
          </div>
        </div>

        {/* RIGHT IMAGE + FLOATING ICONS */}
        <div className="flex-1 flex justify-center relative">

          {/* glow */}
          <div className="absolute w-[380px] h-[380px] bg-blue-200/40 blur-[120px] rounded-full -z-10"></div>

          {/* Floating Icons */}
          <motion.div className="text-blue-600 text-4xl absolute -top-6 right-16" animate={{ y: [0, -12, 0] }} transition={{ duration: 4, repeat: Infinity }}><CiPill /></motion.div>
          <motion.div className="text-amber-600 text-4xl absolute top-20 -left-6" animate={{ y: [0, 10, 0] }} transition={{ duration: 5, repeat: Infinity }}><LuThermometer /></motion.div>
          <motion.div className="text-rose-500 text-4xl absolute bottom-16 left-14" animate={{ y: [0, -10, 0] }} transition={{ duration: 3, repeat: Infinity }}><PiSyringeLight /></motion.div>
          <motion.div className="text-green-600 text-5xl absolute bottom-24 right-10" animate={{ y: [0, 14, 0] }} transition={{ duration: 4.5, repeat: Infinity }}><PiFirstAidLight /></motion.div>

          {/* MAIN IMAGE */}
          <motion.img src={image} className="w-full max-w-lg object-contain drop-shadow-2xl"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
          />
        </div>
      </div>
    </section>
  );
}

/* ---------------- FEATURES SECTION ---------------- */
function Features() {
  const features = [
    { icon: FiCpu, title: "AI Expiry & Demand Forecasting", desc: "Predicts near-expiry stock & demand hotspots." },
    { icon: FiCamera, title: "AI Image Verification & OCR", desc: "Detects tampering & extracts batch/expiry with OCR." },
    { icon: FiLink, title: "Blockchain Medicine Ledger", desc: "Transparent ledger tracking each medicine unit immutably." },
    { icon: FiActivity, title: "IoT Smart Sensors", desc: "Live monitoring of temperature and humidity in transit." },
    { icon: FiTrendingUp, title: "Environmental Impact Scoring", desc: "Calculates CO₂ savings from redistributed medicines." },
  ];

  return (
    <section id="features" className="py-24 bg-gradient-to-b from-white to-sky-50">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Heading */}
        <div className="text-center mb-14">
          <p className="text-blue-600 font-semibold tracking-[0.2em] text-xs">KEY FEATURES</p>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-2">Built for Trust, Safety & Transparency</h2>
          <p className="text-slate-600 max-w-2xl mx-auto mt-3">
            Our ecosystem ensures every redistributed medicine is verified, tracked, and monitored end-to-end.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((f, i) => {
            const Icon = f.icon;
            return (
              <motion.div key={i} whileHover={{ y: -5 }} className="p-6 bg-white rounded-3xl shadow-md border border-slate-100 hover:shadow-lg transition relative">
                
                {/* Icon Bubble */}
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center bg-gradient-to-br from-blue-500 to-sky-400 text-white text-xl shadow">
                  <Icon />
                </div>

                <h3 className="mt-4 text-lg font-semibold text-slate-900">{f.title}</h3>
                <p className="text-sm text-slate-600 mt-2">{f.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------------- FOOTER SECTION ---------------- */
function Footer() {
  return (
    <footer className="bg-blue-900 text-slate-200 py-16 mt-20">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-12">

        {/* LOGO + TEXT */}
        <div>
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center shadow">
              <span className="text-blue-700 font-bold text-xl">M</span>
            </div>
            <h2 className="text-white text-lg font-semibold">MediChain</h2>
          </div>

          <p className="mt-4 text-sm text-slate-300 leading-relaxed">
            A trusted platform ensuring safe, verified and transparent medicine
            redistribution powered by AI, Blockchain & IoT.
          </p>

          <div className="mt-6 space-y-3 text-sm">
            <p className="flex items-center gap-2">
              <span>📍</span> India
            </p>
            <p className="flex items-center gap-2">
              <span>📞</span> +91 98765 43210
            </p>
            <p className="flex items-center gap-2">
              <span>✉️</span> support@medichain.org
            </p>
          </div>
        </div>

        {/* Navigation */}
        <div>
          <h3 className="font-semibold text-white mb-4">Navigation</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-white">Home</a></li>
            <li><a href="#" className="hover:text-white">Features</a></li>
            <li><a href="#" className="hover:text-white">About Us</a></li>
            <li><a href="#" className="hover:text-white">Dashboards</a></li>
          </ul>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="font-semibold text-white mb-4">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-white">Contact</a></li>
            <li><a href="#" className="hover:text-white">FAQs</a></li>
            <li><a href="#" className="hover:text-white">Help Center</a></li>
            <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h3 className="font-semibold text-white mb-4">Services</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-white">AI OCR</a></li>
            <li><a href="#" className="hover:text-white">Blockchain Ledger</a></li>
            <li><a href="#" className="hover:text-white">IoT Monitoring</a></li>
            <li><a href="#" className="hover:text-white">Impact Analytics</a></li>
          </ul>
        </div>
      </div>

      {/* SOCIAL ICONS + COPYRIGHT */}
      <div className="border-t border-blue-800 mt-14 pt-6 text-center">
        <div className="flex justify-center gap-6 text-xl mb-4">
          <a href="#" className="hover:text-white">🌐</a>
          <a href="#" className="hover:text-white">🐦</a>
          <a href="#" className="hover:text-white">📸</a>
        </div>
        <p className="text-sm text-slate-400">
          © 2025 MediChain — All Rights Reserved
        </p>
      </div>
    </footer>
  );
}


/* ---------------- MAIN HOME EXPORT ---------------- */
export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <Features />
      <Footer />
    </div>
  );
}
