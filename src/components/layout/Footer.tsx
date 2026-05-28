// ============================================================
// FOOTER.TSX — Site footer for LagoNest
// Features:
//   - Four column layout (brand + 3 link groups)
//   - Social media links via custom custom inline SVGs (Future-proof)
//   - Newsletter signup input
//   - Bottom bar with copyright and legal links
//   - Light theme — warm off-white background
// Author: Temitope Israel Omoniyi
// ============================================================

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Home,
  ArrowRight,
  MapPin,
  Phone,
  Mail,
} from "lucide-react";
import { Button } from "@/components/ui/button";

// ── Footer Link Groups ────────────────────────────────────────
const footerLinks = [
  {
    heading: "Company",
    links: [
      { label: "About LagoNest", href: "#" },
      { label: "How It Works", href: "#" },
      { label: "Careers", href: "#" },
      { label: "Press & Media", href: "#" },
      { label: "Blog", href: "#" },
    ],
  },
  {
    heading: "Properties",
    links: [
      { label: "Buy a Home", href: "#properties" },
      { label: "Rent a Property", href: "#properties" },
      { label: "New Developments", href: "#" },
      { label: "Commercial", href: "#" },
      { label: "Land & Plots", href: "#" },
    ],
  },
  {
    heading: "Support",
    links: [
      { label: "Help Centre", href: "#" },
      { label: "List Your Property", href: "#" },
      { label: "Agent Portal", href: "#" },
      { label: "Mortgage Calculator", href: "#" },
      { label: "Contact Us", href: "#" },
    ],
  },
];

// ── Custom Social Icons Configuration ────────────────────────
const socialLinks = [
  {
    label: "X (Twitter)",
    href: "#",
    renderIcon: (className: string) => (
      <svg className={className} fill="currentColor" viewBox="0 0 24 24">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "#",
    renderIcon: (className: string) => (
      <svg className={className} fill="currentColor" viewBox="0 0 24 24">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0z" />
      </svg>
    ),
  },
  {
    label: "Instagram",
    href: "#",
    renderIcon: (className: string) => (
      <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </svg>
    ),
  },
  {
    label: "GitHub",
    href: "#",
    renderIcon: (className: string) => (
      <svg className={className} fill="currentColor" viewBox="0 0 24 24">
        <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.008.069-.008 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
      </svg>
    ),
  },
];

// ── Footer Component ──────────────────────────────────────────
const Footer = () => {
  const [email, setEmail] = useState("");
  const currentYear = new Date().getFullYear();

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Newsletter submit handler — would connect to email service
    setEmail("");
  };

  return (
    <footer className="bg-navy relative">

      {/* ── Top accent line ───────────────────────────────────── */}
      <div className="
        h-px w-full
        bg-gradient-to-r from-transparent
        via-terracotta/50 to-transparent
      " />

      <div className="container-custom">

        {/* ── Main Footer Grid ───────────────────────────────── */}
        <div className="
          grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5
          gap-12 py-16
        ">

          {/* ── Brand Column ─────────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            viewport={{ once: true }}
            className="lg:col-span-2 flex flex-col gap-6"
          >
            {/* Logo */}
            <a href="#" className="flex items-center gap-2 w-fit">
              <div className="
                w-9 h-9 rounded-xl bg-terracotta
                flex items-center justify-center
              ">
                <Home className="w-4 h-4 text-white" />
              </div>
              <div className="flex items-baseline gap-0.5">
                <span className="font-display font-bold text-2xl text-white">
                  Lago
                </span>
                <span className="font-display font-bold text-2xl text-terracotta">
                  Nest
                </span>
              </div>
            </a>

            {/* Description */}
            <p className="text-white/60 text-sm leading-relaxed max-w-xs">
              Nigeria's most trusted platform for buying,
              selling, and renting premium properties.
              From Lagos to Abuja — we've got you covered.
            </p>

            {/* Contact Details */}
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-3 text-white/60 text-sm">
                <MapPin className="w-4 h-4 text-terracotta shrink-0" />
                <span>14 Adeola Odeku Street, Victoria Island, Lagos</span>
              </div>
              <div className="flex items-center gap-3 text-white/60 text-sm">
                <Phone className="w-4 h-4 text-terracotta shrink-0" />
                <span>+234 800 123 4567</span>
              </div>
              <div className="flex items-center gap-3 text-white/60 text-sm">
                <Mail className="w-4 h-4 text-terracotta shrink-0" />
                <span>hello@lagonest.ng</span>
              </div>
            </div>

            {/* Social Links Layout Loop (Rendering custom inline functional elements) */}
            <div className="flex items-center gap-3">
              {socialLinks.map(({ label, href, renderIcon }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="
                    w-9 h-9 rounded-lg
                    bg-white/10 border border-white/10
                    flex items-center justify-center
                    text-white/60 hover:text-white
                    hover:bg-terracotta/20
                    hover:border-terracotta/30
                    transition-all duration-200
                  "
                >
                  {renderIcon("w-4 h-4")}
                </a>
              ))}
            </div>

          </motion.div>

          {/* ── Link Columns ─────────────────────────────────── */}
          {footerLinks.map((group, groupIndex) => (
            <motion.div
              key={group.heading}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                ease: "easeOut",
                delay: groupIndex * 0.1 + 0.1,
              }}
              viewport={{ once: true }}
              className="flex flex-col gap-4"
            >
              {/* Column heading */}
              <h4 className="
                font-display font-semibold text-sm
                text-white uppercase tracking-wider
              ">
                {group.heading}
              </h4>

              {/* Links */}
              <ul className="flex flex-col gap-3">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="
                        text-white/60 text-sm
                        hover:text-terracotta
                        transition-colors duration-200
                        relative group w-fit block
                      "
                    >
                      {link.label}
                      {/* Underline slide-in on hover */}
                      <span className="
                        absolute -bottom-0.5 left-0 w-0 h-px
                        bg-terracotta rounded-full
                        transition-all duration-300
                        group-hover:w-full
                      " />
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}

        </div>

        {/* ── Newsletter Strip ───────────────────────────────── */}
        {/* Full-width newsletter signup above the bottom bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true }}
          className="
            border-t border-white/10 py-8
            flex flex-col sm:flex-row
            items-center justify-between gap-6
          "
        >
          {/* Left text */}
          <div>
            <h4 className="
              font-display font-semibold text-white text-lg mb-1
            ">
              Get new listings in your inbox
            </h4>
            <p className="text-white/50 text-sm">
              Be the first to know when new properties drop.
            </p>
          </div>

          {/* Email input + button */}
          <form
            onSubmit={handleNewsletterSubmit}
            className="flex gap-2 w-full sm:w-auto"
          >
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="
                flex-1 sm:w-64 px-4 py-2.5
                bg-white/10 border border-white/20
                rounded-xl text-white text-sm
                placeholder:text-white/40
                focus:outline-none focus:border-terracotta/60
                transition-colors duration-200
              "
            />
            <Button
              type="submit"
              className="
                bg-terracotta hover:bg-terracotta-light
                text-white font-semibold
                px-5 rounded-xl shrink-0
                transition-all duration-300
              "
            >
              <ArrowRight className="w-4 h-4" />
            </Button>
          </form>
        </motion.div>

        {/* ── Bottom Bar ─────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true }}
          className="
            border-t border-white/10 py-8
            flex flex-col sm:flex-row
            items-center justify-between gap-4
          "
        >
          {/* Copyright */}
          <p className="text-white/40 text-xs">
            © {currentYear} LagoNest Properties Ltd. All rights reserved.
            <span className="mx-2 text-white/20">|</span>
            RC 9876543 — Victoria Island, Lagos, Nigeria.
          </p>

          {/* Legal Links */}
          <div className="flex items-center gap-6">
            {["Privacy Policy", "Terms of Service", "Cookie Policy"].map(
              (item) => (
                <a
                  key={item}
                  href="#"
                  className="
                    text-white/40 text-xs
                    hover:text-terracotta
                    transition-colors duration-200
                  "
                >
                  {item}
                </a>
              )
            )}
          </div>
        </motion.div>

      </div>
    </footer>
  );
};

export default Footer;