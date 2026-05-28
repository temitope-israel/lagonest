// ============================================================
// APP.TSX — Root application component for LagoNest
// Author: Temitope Israel Omoniyi
// ============================================================

import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import FeaturedProperties from "@/components/sections/FeaturedProperties";
import Neighborhoods from "@/components/sections/Neighborhoods";
import Agents from "@/components/sections/Agents";
import CTABanner from "./components/sections/CTABanner";
import Footer from "./components/layout/Footer";

function App() {
  return (
    <main className="bg-bg-base min-h-screen">
      <Navbar />
      <Hero />
      <FeaturedProperties />
      <Neighborhoods />
      <Agents />
      <CTABanner/>
      <Footer/>
    </main>
  );
}

export default App;