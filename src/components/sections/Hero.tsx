// ============================================================
// HERO.TSX — Full-screen hero section for LagoNest
// Features:
//   - Full-screen background image with dark overlay
//   - Animated headline and subtext entrance
//   - Property search bar with location, type, and budget filters
//   - Quick stats row at the bottom
//   - Scroll indicator arrow
// Author: Temitope Israel Omoniyi
// ============================================================

import { useState } from "react";
import { motion } from "framer-motion";
import { Search, MapPin, ChevronDown, ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/button";

// Quick stats shown at bottom of hero
const heroStats = [
  { value: "2,400+", label: "Properties Listed" },
  { value: "14", label: "Nigerian Cities" },
  { value: "98%", label: "Client Satisfaction" },
  { value: "₦2T+", label: "Properties Sold" },
];

// Filter options for the search bar dropdowns
const propertyTypes = [
  "All Types",
  "Apartment",
  "Duplex",
  "Mansion",
  "Penthouse",
  "Townhouse",
];

const budgetRanges = [
  "Any Budget",
  "Under ₦50M",
  "₦50M – ₦150M",
  "₦150M – ₦300M",
  "₦300M+",
  "Rental Only",
];

const locations = [
  "All Locations",
  "Lekki, Lagos",
  "Victoria Island, Lagos",
  "Ikoyi, Lagos",
  "Banana Island, Lagos",
  "Maitama, Abuja",
  "Asokoro, Abuja",
  "Wuse 2, Abuja",
  "GRA, Port Harcourt",
];

// ── Hero Component ────────────────────────────────────────────
const Hero = () => {
  // Search bar state — tracks selected filter values
  const [activeTab, setActiveTab] = useState<"Buy" | "Rent">("Buy");
  const [location, setLocation] = useState("All Locations");
  const [propertyType, setPropertyType] = useState("All Types");
  const [budget, setBudget] = useState("Any Budget");

  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden">

      {/* ── Background Image ──────────────────────────────────── */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1613977257592-4871e5fcd7c4?w=1600&q=85"
          alt="Luxury Nigerian property"
          className="w-full h-full object-cover"
        />

        {/* Dark overlay — ensures text is readable over any image */}
        <div className="
          absolute inset-0
          bg-gradient-to-b
          from-navy/70 via-navy/50 to-navy/80
        " />

        {/* Subtle noise texture for depth */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          }}
        />
      </div>

      {/* ── Main Content ──────────────────────────────────────── */}
      <div className="container-custom relative z-10 pt-24 pb-16">
        <div className="max-w-4xl mx-auto flex flex-col items-center text-center gap-8">

          {/* ── Eyebrow Badge ──────────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
          >
            <span className="
              inline-flex items-center gap-2
              px-4 py-2 rounded-full
              bg-white/10 backdrop-blur-sm
              border border-white/20
              text-white/90 text-sm font-medium
            ">
              <MapPin className="w-3.5 h-3.5 text-terracotta" />
              Nigeria's #1 Premium Property Marketplace
            </span>
          </motion.div>

          {/* ── Main Headline ──────────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="flex flex-col gap-2"
          >
            <h1 className="
              font-display font-bold
              text-5xl sm:text-6xl lg:text-7xl
              text-white leading-[1.05]
              tracking-tight
            ">
              Find Your Dream
            </h1>
            <h1 className="
              font-display font-bold italic
              text-5xl sm:text-6xl lg:text-7xl
              leading-[1.05] tracking-tight
              text-terracotta
            ">
              Home in Nigeria.
            </h1>
          </motion.div>

          {/* ── Subheadline ────────────────────────────────────── */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
            className="
              text-white/70 text-lg leading-relaxed
              max-w-2xl
            "
          >
            From Lekki penthouses to Maitama mansions —
            LagoNest connects you with Nigeria's finest
            properties and most trusted agents.
          </motion.p>

          {/* ── Search Bar ─────────────────────────────────────── */}
          {/* The central interactive element of the hero.
              Buy/Rent tabs switch the context of the search,
              three dropdowns filter by location, type, and budget */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.4 }}
            className="w-full max-w-3xl"
          >
            {/* Buy / Rent Tab Pills */}
            <div className="flex gap-2 mb-3 justify-start">
              {(["Buy", "Rent"] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`
                    px-6 py-2 rounded-t-xl text-sm font-semibold
                    transition-all duration-200
                    ${activeTab === tab
                      ? "bg-white text-navy"
                      : "bg-white/20 text-white hover:bg-white/30"
                    }
                  `}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Search Box */}
            <div className="
              bg-white rounded-b-2xl rounded-tr-2xl
              p-4 flex flex-col sm:flex-row gap-3
              shadow-2xl shadow-navy/30
            ">

              {/* Location Dropdown */}
              <div className="flex-1 relative">
                <label className="
                  block text-xs font-semibold text-text-muted
                  uppercase tracking-wider mb-1 px-1
                ">
                  Location
                </label>
                <div className="relative">
                  <MapPin className="
                    absolute left-3 top-1/2 -translate-y-1/2
                    w-4 h-4 text-terracotta
                  " />
                  <select
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="
                      w-full pl-9 pr-8 py-2.5
                      bg-bg-muted rounded-xl
                      text-sm text-text-primary font-medium
                      border border-border
                      focus:outline-none focus:border-terracotta
                      appearance-none cursor-pointer
                      transition-colors duration-200
                    "
                  >
                    {locations.map((loc) => (
                      <option key={loc} value={loc}>{loc}</option>
                    ))}
                  </select>
                  <ChevronDown className="
                    absolute right-3 top-1/2 -translate-y-1/2
                    w-4 h-4 text-text-muted pointer-events-none
                  " />
                </div>
              </div>

              {/* Property Type Dropdown */}
              <div className="flex-1 relative">
                <label className="
                  block text-xs font-semibold text-text-muted
                  uppercase tracking-wider mb-1 px-1
                ">
                  Property Type
                </label>
                <div className="relative">
                  <select
                    value={propertyType}
                    onChange={(e) => setPropertyType(e.target.value)}
                    className="
                      w-full px-4 pr-8 py-2.5
                      bg-bg-muted rounded-xl
                      text-sm text-text-primary font-medium
                      border border-border
                      focus:outline-none focus:border-terracotta
                      appearance-none cursor-pointer
                      transition-colors duration-200
                    "
                  >
                    {propertyTypes.map((type) => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                  <ChevronDown className="
                    absolute right-3 top-1/2 -translate-y-1/2
                    w-4 h-4 text-text-muted pointer-events-none
                  " />
                </div>
              </div>

              {/* Budget Dropdown */}
              <div className="flex-1 relative">
                <label className="
                  block text-xs font-semibold text-text-muted
                  uppercase tracking-wider mb-1 px-1
                ">
                  Budget
                </label>
                <div className="relative">
                  <select
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    className="
                      w-full px-4 pr-8 py-2.5
                      bg-bg-muted rounded-xl
                      text-sm text-text-primary font-medium
                      border border-border
                      focus:outline-none focus:border-terracotta
                      appearance-none cursor-pointer
                      transition-colors duration-200
                    "
                  >
                    {budgetRanges.map((range) => (
                      <option key={range} value={range}>{range}</option>
                    ))}
                  </select>
                  <ChevronDown className="
                    absolute right-3 top-1/2 -translate-y-1/2
                    w-4 h-4 text-text-muted pointer-events-none
                  " />
                </div>
              </div>

              {/* Search Button */}
              <div className="flex items-end">
                <Button
                  className="
                    bg-terracotta hover:bg-terracotta-light
                    text-white font-bold
                    h-[42px] px-8 rounded-xl
                    transition-all duration-300
                    hover:shadow-lg hover:shadow-terracotta/30
                    flex items-center gap-2
                    w-full sm:w-auto
                  "
                >
                  <Search className="w-4 h-4" />
                  Search
                </Button>
              </div>

            </div>
          </motion.div>

          {/* ── Stats Row ──────────────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.5 }}
            className="
              grid grid-cols-2 sm:grid-cols-4 gap-6
              w-full max-w-2xl pt-4
            "
          >
            {heroStats.map((stat) => (
              <div key={stat.label} className="flex flex-col items-center gap-1">
                <span className="
                  font-display font-bold text-2xl sm:text-3xl
                  text-white
                ">
                  {stat.value}
                </span>
                <span className="text-white/60 text-xs text-center">
                  {stat.label}
                </span>
              </div>
            ))}
          </motion.div>

        </div>
      </div>

      {/* ── Scroll Indicator ──────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6, ease: "easeOut" }}
        className="
          absolute bottom-8 left-1/2 -translate-x-1/2
          flex flex-col items-center gap-2
          text-white/50 z-10
        "
      >
        <span className="text-xs font-medium tracking-widest uppercase">
          Explore
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown className="w-4 h-4" />
        </motion.div>
      </motion.div>

    </section>
  );
};

export default Hero;