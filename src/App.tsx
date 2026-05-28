// ============================================================
// APP.TSX — Root application component for LagoNest
// Author: Temitope Israel Omoniyi
// ============================================================

import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import FeaturedProperties from "@/components/sections/FeaturedProperties";
import Neighborhoods from "@/components/sections/Neighborhoods";

function App() {
  return (
    <main className="bg-bg-base min-h-screen">
      <Navbar />
      <Hero />
      <FeaturedProperties />
      <Neighborhoods />
    </main>
  );
}

export default App;