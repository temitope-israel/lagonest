// ============================================================
// TYPES/INDEX.TS — Shared TypeScript interfaces for LagoNest
// All data shapes used across the app are defined here
// Author: Temitope Israel Omoniyi
// ============================================================

// Navigation link
export interface NavLink {
  label: string;
  href: string;
}

// Property listing card
// This is the core data type for LagoNest —
// every property card on the site uses this shape
export interface Property {
  id: string;
  title: string;
  location: string;                         // e.g. "Lekki Phase 1, Lagos"
  price: number;                            // in Naira
  priceLabel: string;                       // e.g. "₦85,000,000" or "₦450,000/mo"
  type: "Sale" | "Rent";                    // listing type
  category: "Apartment" | "Duplex" | "Mansion" | "Penthouse" | "Townhouse";
  beds: number;
  baths: number;
  sqft: number;
  image: string;                            // Unsplash URL
  featured?: boolean;                       // shows on hero/featured section
  tag?: string;                             // e.g. "New Listing", "Hot Deal"
  description: string;
}

// Agent profile
export interface Agent {
  id: string;
  name: string;
  title: string;
  phone: string;
  listings: number;
  image: string;
  specialty: string;
}

// Neighborhood/area card
export interface Neighborhood {
  name: string;
  city: string;
  properties: number;
  image: string;
  tag: string;                              // e.g. "Most Popular", "Luxury"
}