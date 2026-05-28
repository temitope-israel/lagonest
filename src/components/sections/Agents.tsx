// ============================================================
// AGENTS.TSX — Meet our agents section for LagoNest
// Features:
//   - Agent cards with photo, name, title, specialty
//   - Listings count badge
//   - Contact button + social links
//   - Hover — card lifts, photo zooms slightly
//   - Responsive 3-column grid
// Author: Temitope Israel Omoniyi
// ============================================================

import { motion } from "framer-motion";
import { Phone, Mail, Star, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { agents } from "@/data";
import type { Agent } from "@/types";

// ── Agent Card ────────────────────────────────────────────────
const AgentCard = ({ agent, index }: { agent: Agent; index: number }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut", delay: index * 0.1 }}
      viewport={{ once: true, margin: "-50px" }}
      className="
        group bg-bg-surface rounded-2xl overflow-hidden
        border border-border
        card-shadow hover:card-shadow-lg
        transition-all duration-300 hover:-translate-y-1
      "
    >

      {/* ── Agent Photo ───────────────────────────────────────── */}
      <div className="relative h-64 overflow-hidden">
        <img
          src={agent.image}
          alt={agent.name}
          className="
            w-full h-full object-cover object-top
            transition-transform duration-700
            group-hover:scale-105
          "
        />

        {/* Gradient overlay at bottom */}
        <div className="
          absolute inset-0
          bg-gradient-to-t from-navy/60 via-transparent to-transparent
        " />

        {/* ── Listings Count Badge ────────────────────────────── */}
        {/* Positioned top-right over the photo */}
        <div className="absolute top-4 right-4">
          <div className="
            px-3 py-1.5 rounded-full
            bg-white/20 backdrop-blur-sm
            border border-white/30
            flex items-center gap-1.5
          ">
            <Star className="w-3.5 h-3.5 text-gold fill-gold" />
            <span className="text-white text-xs font-bold">
              {agent.listings} Listings
            </span>
          </div>
        </div>

        {/* ── Agent Name over photo bottom ────────────────────── */}
        <div className="absolute bottom-4 left-4">
          <h3 className="
            font-display font-bold text-xl
            text-white mb-0.5
          ">
            {agent.name}
          </h3>
          <p className="text-white/80 text-sm font-medium">
            {agent.title}
          </p>
        </div>
      </div>

      {/* ── Card Body ─────────────────────────────────────────── */}
      <div className="p-5 flex flex-col gap-4">

        {/* Specialty tag */}
        <div className="
          flex items-center gap-2
          px-3 py-2 rounded-xl
          bg-bg-muted border border-border
        ">
          <div className="
            w-2 h-2 rounded-full bg-terracotta
            shrink-0
          " />
          <span className="text-text-secondary text-sm font-medium">
            {agent.specialty}
          </span>
        </div>

        {/* Contact info row */}
        <div className="flex flex-col gap-2">

          {/* REPAIRED: Restored missing opening anchor tag for Phone */}
          <a
            href={`tel:${agent.phone}`}
            className="
              flex items-center gap-3
              text-text-muted hover:text-navy
              transition-colors duration-200
              group/link
            "
          >
            <div className="
              w-8 h-8 rounded-lg
              bg-bg-muted border border-border
              flex items-center justify-center
              group-hover/link:bg-terracotta/10
              group-hover/link:border-terracotta/30
              transition-colors duration-200
              shrink-0
            ">
              <Phone className="w-3.5 h-3.5" />
            </div>
            <span className="text-sm font-medium">{agent.phone}</span>
          </a>

          {/* REPAIRED: Restored missing opening anchor tag for Email */}
          <a
            href={`mailto:${agent.name.split(" ")[0].toLowerCase()}@lagonest.ng`}
            className="
              flex items-center gap-3
              text-text-muted hover:text-navy
              transition-colors duration-200
              group/link
            "
          >
            <div className="
              w-8 h-8 rounded-lg
              bg-bg-muted border border-border
              flex items-center justify-center
              group-hover/link:bg-terracotta/10
              group-hover/link:border-terracotta/30
              transition-colors duration-200
              shrink-0
            ">
              <Mail className="w-3.5 h-3.5" />
            </div>
            <span className="text-sm font-medium">
              {agent.name.split(" ")[0].toLowerCase()}@lagonest.ng
            </span>
          </a>
        </div>

        {/* Divider */}
        <div className="h-px bg-border" />

        {/* View Profile Button */}
        <Button
          variant="outline"
          className="
            w-full border-border text-text-primary
            hover:border-terracotta hover:text-terracotta
            hover:bg-terracotta/5
            font-semibold rounded-xl
            transition-all duration-300
            group/btn
          "
        >
          View Profile
          <ArrowRight className="
            ml-2 w-4 h-4
            transition-transform duration-300
            group-hover/btn:translate-x-1
          " />
        </Button>

      </div>
    </motion.div>
  );
};

// ── Main Agents Component ─────────────────────────────────────
const Agents = () => {
  return (
    <section id="agents" className="section-padding bg-bg-base">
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
              Our People
            </p>
            <h2 className="
              font-display font-bold
              text-4xl sm:text-5xl
              text-text-primary leading-tight
            ">
              Meet Our{" "}
              <span className="gradient-text">Top Agents</span>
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
            Real people. Deep local knowledge.
            Every agent is vetted, licensed, and
            committed to finding you the right home.
          </motion.p>

        </div>

        {/* ── Agents Grid ──────────────────────────────────────── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {agents.map((agent, index) => (
            <AgentCard key={agent.id} agent={agent} index={index} />
          ))}
        </div>

        {/* ── Bottom CTA ───────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
          viewport={{ once: true }}
          className="
            mt-16 p-8 rounded-2xl
            bg-navy text-white
            flex flex-col sm:flex-row
            items-center justify-between gap-6
            text-center sm:text-left
          "
        >
          {/* Left text */}
          <div>
            <h3 className="
              font-display font-bold text-2xl
              text-white mb-2
            ">
              Are you a property agent?
            </h3>
            <p className="text-white/70 text-sm leading-relaxed max-w-md">
              Join Nigeria's fastest growing property network.
              Get access to verified buyers, powerful listing tools,
              and dedicated support.
            </p>
          </div>

          {/* CTA Button */}
          <Button
            className="
              bg-terracotta hover:bg-terracotta-light
              text-white font-bold
              px-8 h-12 rounded-xl shrink-0
              transition-all duration-300
              hover:shadow-lg hover:shadow-terracotta/30
            "
          >
            Join as an Agent
          </Button>
        </motion.div>

      </div>
    </section>
  );
};

export default Agents;