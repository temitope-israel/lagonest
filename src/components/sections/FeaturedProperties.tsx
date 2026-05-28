// ============================================================
// FEATUREDPROPERTIES.TSX — Featured listings section
// Features:
//   - Section heading with gradient accent
//   - Filter tabs — All, Sale, Rent
//   - 3-column responsive property card grid
//   - Filtered view animates in with Framer Motion
//   - "View All" CTA at the bottom
// Author: Temitope Israel Omoniyi
// ============================================================

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, SlidersHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import PropertyCard from "@/components/shared/PropertyCard";
import { properties } from "@/data";

// Filter tabs for the properties grid
type FilterTab = "All" | "Sale" | "Rent";
const filterTabs: FilterTab[] = ["All", "Sale", "Rent"];

const FeaturedProperties = () => {
  const [activeFilter, setActiveFilter] = useState<FilterTab>("All");

  // ── Filter Logic ──────────────────────────────────────────
  // Returns properties matching the active tab.
  // "All" shows everything, "Sale"/"Rent" filter by type field.
  const filteredProperties = properties.filter((p) => {
    if (activeFilter === "All") return true;
    return p.type === activeFilter;
  });

  return (
    <section id="properties" className="section-padding bg-bg-base">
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
              Hand-Picked Listings
            </p>
            <h2 className="
              font-display font-bold
              text-4xl sm:text-5xl
              text-text-primary leading-tight
            ">
              Featured{" "}
              <span className="gradient-text">Properties</span>
            </h2>
          </motion.div>

          {/* Right — Filter tabs + filter icon */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
            viewport={{ once: true }}
            className="flex items-center gap-3"
          >
            {/* Filter icon button */}
            <button className="
              w-10 h-10 rounded-xl
              border border-border
              flex items-center justify-center
              text-text-muted hover:text-navy
              hover:border-navy
              transition-all duration-200
            ">
              <SlidersHorizontal className="w-4 h-4" />
            </button>

            {/* Filter Tabs */}
            <div className="
              flex items-center
              bg-bg-muted rounded-xl p-1
              border border-border
            ">
              {filterTabs.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveFilter(tab)}
                  className={`
                    px-4 py-2 rounded-lg text-sm font-semibold
                    transition-all duration-200
                    ${activeFilter === tab
                      ? "bg-white text-navy shadow-sm card-shadow"
                      : "text-text-muted hover:text-text-primary"
                    }
                  `}
                >
                  {tab}
                </button>
              ))}
            </div>
          </motion.div>

        </div>

        {/* ── Properties Grid ──────────────────────────────────── */}
        {/* AnimatePresence handles smooth transition when
            filter changes and cards remount */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="
              grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3
              gap-6
            "
          >
            {filteredProperties.length > 0 ? (
              filteredProperties.map((property, index) => (
                <PropertyCard
                  key={property.id}
                  property={property}
                  index={index}
                />
              ))
            ) : (
              // Empty state — shown when no properties match filter
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="
                  col-span-full text-center py-20
                  text-text-muted
                "
              >
                <p className="font-display text-2xl mb-2">
                  No properties found
                </p>
                <p className="text-sm">
                  Try a different filter
                </p>
              </motion.div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* ── View All CTA ─────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Button
            size="lg"
            className="
              bg-navy hover:bg-navy-light
              text-white font-semibold
              px-10 h-14 rounded-xl
              transition-all duration-300
              hover:shadow-xl hover:shadow-navy/20
              hover:-translate-y-0.5
              group
            "
          >
            View All Properties
            <ArrowRight className="
              ml-2 w-5 h-5
              transition-transform duration-300
              group-hover:translate-x-1
            " />
          </Button>

          <p className="text-text-muted text-sm mt-4">
            2,400+ properties across 14 Nigerian cities
          </p>
        </motion.div>

      </div>
    </section>
  );
};

export default FeaturedProperties;