// ============================================================
// NAVBAR.TSX — Top navigation bar for LagoNest
// Features:
//   - Transparent on top, white + shadow on scroll
//   - "List Your Property" CTA button
//   - Buy / Rent quick toggle pills in center
//   - Mobile hamburger menu with smooth animation
//   - Light theme — navy text on white background
// Author: Temitope Israel Omoniyi
// ============================================================

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Home, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { navLinks } from "@/data";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // ── Scroll listener ───────────────────────────────────────
  // Adds white background + shadow after 30px scroll
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 30);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // ── Resize listener ───────────────────────────────────────
  // Closes mobile menu when viewport expands to desktop width
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) setIsMobileMenuOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // ── Smooth scroll handler ─────────────────────────────────
  const handleNavClick = (href: string) => {
    setIsMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) target.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      {/* ── Main Navbar ─────────────────────────────────────── */}
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`
          fixed top-0 left-0 right-0 z-50
          transition-all duration-300
          ${isScrolled
            ? "bg-white shadow-md shadow-navy/5 border-b border-border"
            : "bg-transparent"
          }
        `}
      >
        <div className="container-custom mx-auto px-4">
          {/* Adjusted to standard h-16 on mobile and h-20 on desktop for layout safety */}
          <div className="flex items-center justify-between h-16 md:h-20 py-4">

            {/* ── Logo ──────────────────────────────────────── */}
            <motion.a
              href="#"
              className="flex items-center gap-2 group"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="
                w-9 h-9 rounded-xl bg-navy
                flex items-center justify-center
                group-hover:bg-navy-light
                transition-colors duration-300
              ">
                <Home className="w-4 h-4 text-white" />
              </div>
              <div className="flex items-baseline gap-0.5">
                <span className="font-display font-bold text-2xl text-navy">
                  Lago
                </span>
                <span className="font-display font-bold text-2xl text-terracotta">
                  Nest
                </span>
              </div>
            </motion.a>

            {/* ── Desktop Nav Links ─────────────────────────── */}
            <ul className="hidden md:flex items-center gap-8">
              {navLinks.map((link, index) => (
                <motion.li
                  key={link.label}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * index + 0.3 }}
                >
                  <button
                    onClick={() => handleNavClick(link.href)}
                    className="
                      text-text-secondary hover:text-navy
                      text-sm font-medium
                      transition-colors duration-200
                      relative group cursor-pointer
                    "
                  >
                    {link.label}
                    {/* Animated underline — terracotta color */}
                    <span className="
                      absolute -bottom-1 left-0 w-0 h-0.5
                      bg-terracotta rounded-full
                      transition-all duration-300
                      group-hover:w-full
                    " />
                  </button>
                </motion.li>
              ))}
            </ul>

            {/* ── Desktop CTA ───────────────────────────────── */}
            <motion.div
              className="hidden md:flex items-center gap-6"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
            >
              {/* REPAIRED: Re-added missing opening anchor link architecture tag here */}
              <a
                href="tel:+2348001234567"
                className="
                  flex items-center gap-2
                  text-text-secondary hover:text-navy
                  text-sm font-medium
                  transition-colors duration-200
                "
              >
                <Phone className="w-4 h-4" />
                <span className="hidden lg:inline">+234 816 259 9233</span>
              </a>

              {/* Primary CTA */}
              <Button
                className="
                  bg-terracotta hover:bg-terracotta-light
                  text-white font-semibold px-6
                  rounded-xl transition-all duration-300
                  hover:shadow-lg hover:shadow-terracotta/20
                "
              >
                List Property
              </Button>
            </motion.div>

            {/* ── Mobile Menu Toggle ────────────────────────── */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="
                md:hidden text-navy p-2
                rounded-lg hover:bg-bg-muted
                transition-colors duration-200
              "
              aria-label="Toggle mobile menu"
            >
              <AnimatePresence mode="wait">
                {isMobileMenuOpen ? (
                  <motion.div
                    key="close"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <X className="w-5 h-5" />
                  </motion.div>
                ) : (
                  <motion.div
                    key="open"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Menu className="w-5 h-5" />
                  </motion.div>
                )}
              </AnimatePresence>
            </button>

          </div>
        </div>
      </motion.nav>

      {/* ── Mobile Menu ───────────────────────────────────── */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="
              fixed top-[64px] left-0 right-0 z-40
              bg-white border-b border-border
              shadow-lg md:hidden overflow-hidden
            "
          >
            <div className="container-custom mx-auto px-4 py-6 flex flex-col gap-4">
              {navLinks.map((link, index) => (
                <motion.button
                  key={link.label}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.07 }}
                  onClick={() => handleNavClick(link.href)}
                  className="
                    text-left text-text-secondary hover:text-navy
                    font-medium text-lg py-2
                    border-b border-border last:border-0
                    transition-colors duration-200
                    cursor-pointer
                  "
                >
                  {link.label}
                </motion.button>
              ))}

              {/* Mobile CTA buttons */}
              <div className="flex flex-col gap-3 pt-2">
                <Button
                  variant="outline"
                  className="
                    border-navy text-navy
                    hover:bg-navy hover:text-white
                    font-semibold w-full
                    transition-all duration-300
                  "
                >
                  <Phone className="w-4 h-4 mr-2" />
                  Call Us
                </Button>
                <Button
                  className="
                    bg-terracotta hover:bg-terracotta-light
                    text-white font-semibold w-full
                  "
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  List Property
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;