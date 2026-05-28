// ============================================================
// CTABANNER.TSX — Closing CTA section for LagoNest
// Features:
//   - Full-width background image with dark overlay
//   - Bold headline with italic serif accent
//   - Two CTA buttons — primary and secondary
//   - Three trust signals
//   - Animated entrance on scroll
// Author: Temitope Israel Omoniyi
// ============================================================

import { motion } from "framer-motion";
import { ArrowRight, Shield, Users, Award } from "lucide-react";
import { Button } from "@/components/ui/button";

// Trust signals — quick reassurances before the final CTA
const trustSignals = [
  { icon: Shield, label: "Verified Listings Only" },
  { icon: Users, label: "12,000+ Happy Clients" },
  { icon: Award, label: "Best Real Estate Platform 2024" },
];

const CTABanner = () => {
  return (
    <section className="relative overflow-hidden">

      {/* ── Background Image ──────────────────────────────────── */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600&q=85"
          alt="Luxury Nigerian home"
          className="w-full h-full object-cover"
        />
        {/* Navy overlay — heavier than hero for more drama */}
        <div className="absolute inset-0 bg-navy/85" />

        {/* Terracotta glow bottom left — warm accent */}
        <div className="
          absolute -bottom-20 -left-20
          w-96 h-96 rounded-full
          bg-terracotta/20 blur-3xl
          pointer-events-none
        " />

        {/* Gold glow top right */}
        <div className="
          absolute -top-20 -right-20
          w-96 h-96 rounded-full
          bg-gold/10 blur-3xl
          pointer-events-none
        " />
      </div>

      {/* ── Content ───────────────────────────────────────────── */}
      <div className="container-custom relative z-10 py-28">
        <div className="
          max-w-4xl mx-auto
          flex flex-col items-center
          text-center gap-8
        ">

          {/* ── Eyebrow ────────────────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            <span className="
              inline-flex items-center gap-2
              px-4 py-2 rounded-full
              bg-white/10 backdrop-blur-sm
              border border-white/20
              text-white/90 text-sm font-medium
            ">
              {/* Pulsing dot */}
              <span className="relative flex h-2 w-2">
                <span className="
                  animate-ping absolute inline-flex
                  h-full w-full rounded-full
                  bg-terracotta opacity-75
                " />
                <span className="
                  relative inline-flex rounded-full
                  h-2 w-2 bg-terracotta
                " />
              </span>
              New listings added every day
            </span>
          </motion.div>

          {/* ── Headline ───────────────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
            viewport={{ once: true }}
            className="flex flex-col gap-2"
          >
            <h2 className="
              font-display font-bold
              text-5xl sm:text-6xl lg:text-7xl
              text-white leading-[1.05] tracking-tight
            ">
              Your perfect home
            </h2>
            <h2 className="
              font-display font-bold italic
              text-5xl sm:text-6xl lg:text-7xl
              text-terracotta leading-[1.05] tracking-tight
            ">
              is waiting for you.
            </h2>
          </motion.div>

          {/* ── Subtext ────────────────────────────────────────── */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
            viewport={{ once: true }}
            className="
              text-white/70 text-xl leading-relaxed
              max-w-2xl
            "
          >
            Whether you're buying your first home,
            upgrading to a Banana Island penthouse,
            or searching for the perfect rental —
            LagoNest makes it simple.
          </motion.p>

          {/* ── CTA Buttons ────────────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.3 }}
            viewport={{ once: true }}
            className="flex flex-wrap items-center justify-center gap-4"
          >
            {/* Primary */}
            <Button
              size="lg"
              className="
                bg-terracotta hover:bg-terracotta-light
                text-white font-bold px-10 h-14
                text-base rounded-xl
                transition-all duration-300
                hover:shadow-2xl hover:shadow-terracotta/30
                hover:-translate-y-0.5
                group
              "
            >
              Browse Properties
              <ArrowRight className="
                ml-2 w-5 h-5
                transition-transform duration-300
                group-hover:translate-x-1
              " />
            </Button>

            {/* Secondary */}
            <Button
              size="lg"
              variant="outline"
              className="
                border-white/30 text-white
                hover:bg-white/10 hover:border-white/50
                font-semibold px-10 h-14
                text-base rounded-xl
                transition-all duration-300
              "
            >
              Talk to an Agent
            </Button>
          </motion.div>

          {/* ── Trust Signals ──────────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.4 }}
            viewport={{ once: true }}
            className="
              flex flex-wrap items-center
              justify-center gap-8 pt-4
            "
          >
            {trustSignals.map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="flex items-center gap-2 text-white/70 text-sm"
              >
                <Icon className="w-4 h-4 text-terracotta shrink-0" />
                <span>{label}</span>
              </div>
            ))}
          </motion.div>

        </div>
      </div>

    </section>
  );
};

export default CTABanner;