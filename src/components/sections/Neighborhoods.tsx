// ============================================================
// NEIGHBORHOODS.TSX — Featured areas section for LagoNest
// Features:
//   - Full-bleed image cards for each neighborhood
//   - Property count per area
//   - Tag badge (Most Popular, Luxury etc.)
//   - Hover — image zooms + overlay darkens + arrow appears
//   - Responsive grid — 2 cols mobile, 4 cols desktop
// Author: Temitope Israel Omoniyi
// ============================================================

import { motion } from "framer-motion";
import { MapPin, ArrowUpRight } from "lucide-react";
import { neighborhoods } from "@/data";
import type { Neighborhood } from "@/types";

// ── Neighborhood Card ─────────────────────────────────────────
// Each card is a full-bleed image with text overlaid at the bottom
const NeighborhoodCard = ({
  neighborhood,
  index,
}: {
  neighborhood: Neighborhood;
  index: number;
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut", delay: index * 0.1 }}
      viewport={{ once: true, margin: "-50px" }}
      className="
        group relative rounded-2xl overflow-hidden
        cursor-pointer card-shadow hover:card-shadow-lg
        transition-all duration-300 hover:-translate-y-1
      "
      // Different heights alternate to create visual interest
      style={{ height: index % 2 === 0 ? "320px" : "280px" }}
    >
      {/* ── Background Image ────────────────────────────────── */}
      <img
        src={neighborhood.image}
        alt={neighborhood.name}
        className="
          w-full h-full object-cover
          transition-transform duration-700
          group-hover:scale-110
        "
      />

      {/* ── Default Overlay ─────────────────────────────────── */}
      {/* Always visible — gradient from bottom */}
      <div className="
        absolute inset-0 image-overlay
        transition-opacity duration-300
      " />

      {/* ── Hover Overlay ───────────────────────────────────── */}
      {/* Additional dark layer that fades in on hover */}
      <div className="
        absolute inset-0 bg-navy/40
        opacity-0 group-hover:opacity-100
        transition-opacity duration-300
      " />

      {/* ── Tag Badge ───────────────────────────────────────── */}
      <div className="absolute top-4 left-4">
        <span className="
          px-3 py-1 rounded-full
          bg-white/20 backdrop-blur-sm
          border border-white/30
          text-white text-xs font-semibold
        ">
          {neighborhood.tag}
        </span>
      </div>

      {/* ── Arrow Icon ──────────────────────────────────────── */}
      {/* Slides in from top-right on hover */}
      <div className="
        absolute top-4 right-4
        w-9 h-9 rounded-full
        bg-terracotta
        flex items-center justify-center
        opacity-0 group-hover:opacity-100
        translate-y-2 group-hover:translate-y-0
        transition-all duration-300
      ">
        <ArrowUpRight className="w-4 h-4 text-white" />
      </div>

      {/* ── Bottom Content ──────────────────────────────────── */}
      <div className="
        absolute bottom-0 left-0 right-0
        p-5
      ">
        {/* Neighborhood name */}
        <h3 className="
          font-display font-bold text-xl
          text-white mb-1
          group-hover:text-terracotta
          transition-colors duration-300
        ">
          {neighborhood.name}
        </h3>

        {/* City + property count */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-white/70" />
            <span className="text-white/70 text-sm">
              {neighborhood.city}
            </span>
          </div>
          <span className="
            text-white/80 text-sm font-medium
            bg-white/10 backdrop-blur-sm
            px-2.5 py-1 rounded-full
            border border-white/20
          ">
            {neighborhood.properties} listings
          </span>
        </div>
      </div>

    </motion.div>
  );
};

// ── Main Neighborhoods Component ──────────────────────────────
const Neighborhoods = () => {
  return (
    <section id="neighborhoods" className="section-padding bg-bg-muted">
      <div className="container-custom">

        {/* ── Section Header ──────────────────────────────────── */}
        <div className="
          flex flex-col sm:flex-row
          sm:items-end justify-between
          gap-6 mb-12
        ">

          {/* Left — Heading */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            <p className="
              text-terracotta text-sm font-semibold
              uppercase tracking-widest mb-3
            ">
              Explore Areas
            </p>
            <h2 className="
              font-display font-bold
              text-4xl sm:text-5xl
              text-text-primary leading-tight
            ">
              Prime{" "}
              <span className="gradient-text">Neighborhoods</span>
            </h2>
          </motion.div>

          {/* Right — Subtext */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
            viewport={{ once: true }}
            className="
              text-text-secondary text-base
              max-w-xs leading-relaxed
              sm:text-right
            "
          >
            Discover Nigeria's most sought-after
            addresses — from Lagos Island to Abuja's
            diplomatic quarters.
          </motion.p>

        </div>

        {/* ── Neighborhoods Grid ───────────────────────────────── */}
        {/* items-end staggers card heights for visual rhythm */}
        <div className="
          grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4
          gap-5 items-end
        ">
          {neighborhoods.map((neighborhood, index) => (
            <NeighborhoodCard
              key={neighborhood.name}
              neighborhood={neighborhood}
              index={index}
            />
          ))}
        </div>

        {/* ── Bottom CTA ───────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <p className="text-text-secondary text-base">
            Exploring a specific area?{" "}

              href="#"
              className="
                text-terracotta hover:text-terracotta-light
                font-semibold underline underline-offset-4
                transition-colors duration-200
              "
           <a >
              Browse all neighborhoods →
            </a>
          </p>
        </motion.div>

      </div>
    </section>
  );
};

export default Neighborhoods;