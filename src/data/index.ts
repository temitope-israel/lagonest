// ============================================================
// DATA/INDEX.TS — All static content for LagoNest
// Real Nigerian locations, realistic Naira pricing,
// Unsplash photo URLs for property images
// Author: Temitope Israel Omoniyi
// ============================================================

import type { NavLink, Property, Agent, Neighborhood } from "@/types";

// ── Navigation ────────────────────────────────────────────────
export const navLinks: NavLink[] = [
  { label: "Buy", href: "#properties" },
  { label: "Rent", href: "#properties" },
  { label: "Neighborhoods", href: "#neighborhoods" },
  { label: "Agents", href: "#agents" },
  { label: "About", href: "#about" },
];

// ── Properties ────────────────────────────────────────────────
// Real Lagos/Abuja neighborhoods, realistic 2024 Naira pricing
export const properties: Property[] = [
  {
    id: "prop-001",
    title: "Luxury 4-Bed Waterfront Duplex",
    location: "Lekki Phase 1, Lagos",
    price: 285000000,
    priceLabel: "₦285,000,000",
    type: "Sale",
    category: "Duplex",
    beds: 4,
    baths: 5,
    sqft: 4200,
    image: "https://images.unsplash.com/photo-1613977257363-707ba9348227?w=800&q=80",
    featured: true,
    tag: "Featured",
    description:
      "A breathtaking waterfront duplex in the heart of Lekki Phase 1. Floor-to-ceiling windows, private jetty, and world-class finishes throughout.",
  },
  {
    id: "prop-002",
    title: "Modern 3-Bed Penthouse",
    location: "Victoria Island, Lagos",
    price: 195000000,
    priceLabel: "₦195,000,000",
    type: "Sale",
    category: "Penthouse",
    beds: 3,
    baths: 4,
    sqft: 3100,
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80",
    featured: true,
    tag: "New Listing",
    description:
      "Panoramic ocean views from this stunning VI penthouse. Private rooftop terrace, smart home automation, and 24/7 concierge service.",
  },
  {
    id: "prop-003",
    title: "Executive 5-Bed Mansion",
    location: "Maitama, Abuja",
    price: 450000000,
    priceLabel: "₦450,000,000",
    type: "Sale",
    category: "Mansion",
    beds: 5,
    baths: 6,
    sqft: 7500,
    image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&q=80",
    featured: true,
    tag: "Premium",
    description:
      "Palatial Maitama residence with manicured gardens, swimming pool, cinema room, and staff quarters. The pinnacle of Abuja luxury living.",
  },
  {
    id: "prop-004",
    title: "Contemporary 2-Bed Apartment",
    location: "Ikoyi, Lagos",
    price: 850000,
    priceLabel: "₦850,000/mo",
    type: "Rent",
    category: "Apartment",
    beds: 2,
    baths: 2,
    sqft: 1400,
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80",
    tag: "Hot Deal",
    description:
      "Sleek Ikoyi apartment with premium finishes, gym access, and covered parking. Walking distance to top restaurants and business hubs.",
  },
  {
    id: "prop-005",
    title: "Elegant 4-Bed Townhouse",
    location: "Banana Island, Lagos",
    price: 380000000,
    priceLabel: "₦380,000,000",
    type: "Sale",
    category: "Townhouse",
    beds: 4,
    baths: 4,
    sqft: 5200,
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
    tag: "Exclusive",
    description:
      "Prestigious Banana Island address. This architecturally stunning townhouse offers unmatched privacy in Lagos' most coveted enclave.",
  },
  {
    id: "prop-006",
    title: "Serviced 3-Bed Apartment",
    location: "Wuse 2, Abuja",
    price: 650000,
    priceLabel: "₦650,000/mo",
    type: "Rent",
    category: "Apartment",
    beds: 3,
    baths: 3,
    sqft: 1800,
    image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80",
    tag: "Available Now",
    description:
      "Fully serviced apartment in the diplomatic zone. Generator backup, water treatment, and professional facility management included.",
  },
];

// ── Neighborhoods ─────────────────────────────────────────────
export const neighborhoods: Neighborhood[] = [
  {
    name: "Lekki Phase 1",
    city: "Lagos",
    properties: 142,
    image: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&q=80",
    tag: "Most Popular",
  },
  {
    name: "Victoria Island",
    city: "Lagos",
    properties: 98,
    image: "https://images.unsplash.com/photo-1555636222-cae831e670b3?w=800&q=80",
    tag: "Business Hub",
  },
  {
    name: "Maitama",
    city: "Abuja",
    properties: 76,
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800&q=80",
    tag: "Diplomatic Zone",
  },
  {
    name: "Ikoyi",
    city: "Lagos",
    properties: 115,
    image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&q=80",
    tag: "Luxury Living",
  },
];

// ── Agents ────────────────────────────────────────────────────
export const agents: Agent[] = [
  {
    id: "agent-001",
    name: "Adaeze Okonkwo",
    title: "Senior Property Consultant",
    phone: "+234 801 234 5678",
    listings: 34,
    image: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=400&q=80",
    specialty: "Luxury Sales — Lagos Island",
  },
  {
    id: "agent-002",
    name: "Emeka Nwosu",
    title: "Head of Acquisitions",
    phone: "+234 802 345 6789",
    listings: 28,
    image: "https://images.unsplash.com/photo-1506277886164-e25aa3f4ef7f?w=400&q=80",
    specialty: "Commercial & Residential — Abuja",
  },
  {
    id: "agent-003",
    name: "Funmilayo Adesanya",
    title: "Rental Specialist",
    phone: "+234 803 456 7890",
    listings: 51,
    image: "https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?w=400&q=80",
    specialty: "Premium Rentals — Ikoyi & VI",
  },
];