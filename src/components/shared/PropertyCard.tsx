// ============================================================
// PROPERTYCARD.TSX — Reusable property listing card
// Used in Featured Properties, All Properties, and search results
// Features:
//   - Property image with overlay gradient
//   - Tag badge (Featured, New Listing etc.)
//   - Sale/Rent pill
//   - Price, location, beds/baths/sqft info
//   - Hover effect — image zooms, card lifts
//   - Favourite (heart) button
// Author: Temitope Israel Omoniyi
// ============================================================

import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Bed, Bath, Maximize2, Heart } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { Property } from "@/types";

interface PropertyCardProps {
  property: Property;
  // index used for staggered entrance delay
  index?: number;
}

const PropertyCard = ({ property, index = 0 }: PropertyCardProps) => {
  // Tracks whether this property is saved/favourited
  const [isFavourited, setIsFavourited] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut", delay: index * 0.1 }}
      viewport={{ once: true, margin: "-50px" }}
      className="
        group bg-bg-surface rounded-2xl overflow-hidden
        card-shadow hover:card-shadow-lg
        transition-all duration-300 hover:-translate-y-1
        border border-border
      "
    >

      {/* ── Image Container ───────────────────────────────────── */}
      {/* overflow-hidden clips the zoom effect to the card boundary */}
      <div className="relative h-56 overflow-hidden">

        {/* Property Image — zooms on card hover */}
        <img
          src={property.image}
          alt={property.title}
          className="
            w-full h-full object-cover
            transition-transform duration-700
            group-hover:scale-110
          "
        />

        {/* Gradient overlay — text readable over any image */}
        <div className="absolute inset-0 image-overlay" />

        {/* ── Top Row — Tag + Favourite ──────────────────────── */}
        <div className="
          absolute top-4 left-4 right-4
          flex items-start justify-between
        ">

          {/* Property tag badge */}
          {property.tag && (
            <Badge className="
              bg-terracotta text-white
              text-xs font-semibold px-3 py-1
              rounded-full border-0
            ">
              {property.tag}
            </Badge>
          )}

          {/* Favourite button — heart icon toggles on click */}
          <button
            onClick={() => setIsFavourited(!isFavourited)}
            className="
              w-9 h-9 rounded-full
              bg-white/20 backdrop-blur-sm
              border border-white/30
              flex items-center justify-center
              hover:bg-white/40
              transition-all duration-200
              ml-auto
            "
            aria-label="Save property"
          >
            <Heart
              className={`
                w-4 h-4 transition-colors duration-200
                ${isFavourited
                  ? "fill-terracotta text-terracotta"
                  : "text-white"
                }
              `}
            />
          </button>
        </div>

        {/* ── Bottom Row — Sale/Rent Pill + Price ───────────────── */}
        <div className="
          absolute bottom-4 left-4 right-4
          flex items-end justify-between
        ">
          {/* Sale or Rent pill */}
          <span className={`
            px-3 py-1 rounded-full text-xs font-bold
            ${property.type === "Sale"
              ? "bg-navy text-white"
              : "bg-gold text-navy"
            }
          `}>
            For {property.type}
          </span>

          {/* Price */}
          <span className="
            font-display font-bold text-white text-lg
            drop-shadow-lg
          ">
            {property.priceLabel}
          </span>
        </div>

      </div>

      {/* ── Card Body ─────────────────────────────────────────── */}
      <div className="p-5">

        {/* Property Title */}
        <h3 className="
          font-display font-semibold text-lg
          text-text-primary mb-2
          group-hover:text-terracotta
          transition-colors duration-200
          line-clamp-1
        ">
          {property.title}
        </h3>

        {/* Location */}
        <div className="flex items-center gap-1.5 mb-4">
          <MapPin className="w-3.5 h-3.5 text-terracotta shrink-0" />
          <span className="text-text-muted text-sm">{property.location}</span>
        </div>

        {/* Divider */}
        <div className="h-px bg-border mb-4" />

        {/* ── Property Stats ─────────────────────────────────── */}
        {/* Beds, Baths, Square footage — the key decision metrics */}
        <div className="flex items-center justify-between">

          <div className="flex items-center gap-1.5 text-text-secondary">
            <Bed className="w-4 h-4 text-text-muted" />
            <span className="text-sm font-medium">{property.beds}</span>
            <span className="text-text-muted text-xs">Beds</span>
          </div>

          <div className="w-px h-4 bg-border" />

          <div className="flex items-center gap-1.5 text-text-secondary">
            <Bath className="w-4 h-4 text-text-muted" />
            <span className="text-sm font-medium">{property.baths}</span>
            <span className="text-text-muted text-xs">Baths</span>
          </div>

          <div className="w-px h-4 bg-border" />

          <div className="flex items-center gap-1.5 text-text-secondary">
            <Maximize2 className="w-4 h-4 text-text-muted" />
            <span className="text-sm font-medium">
              {property.sqft.toLocaleString()}
            </span>
            <span className="text-text-muted text-xs">sqft</span>
          </div>

        </div>

      </div>
    </motion.div>
  );
};

export default PropertyCard;