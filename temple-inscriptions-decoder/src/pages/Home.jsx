import React from "react";
import Sidebar from "../components/Sidebar";
import HeroSection from "../components/HeroSection";
import HighlightsSection from "../components/HighLightsSection";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <Sidebar />

      {/* Main content area */}
      <div className="flex-1 flex flex-col">
        {/* Scrollable main content */}
        <main className="flex-1 overflow-auto p-6">
          <HeroSection />
          <HighlightsSection />
        </main>

        {/* Footer */}
        <Footer />
      </div>
    </div>
  );
}
