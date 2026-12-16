import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { HowItWorksSection } from './components/HowItWorksSection';
import { AppWalkthroughSection } from './components/AppWalkthroughSection';
import { ComparisonSection } from './components/ComparisonSection';
import { RegionalTrustSection } from './components/RegionalTrustSection';
import { Footer } from './components/Footer';
import { WEB_APP_URL } from './data/alayamData';

export default function App() {
  return (
    <div className="min-h-screen bg-[#FBF8F3] text-[#231A16] flex flex-col font-sans selection:bg-[#5A182E]/15 selection:text-[#5A182E] pb-16 lg:pb-0">
      {/* Sticky 3-zone Top Navigation */}
      <Navbar />

      {/* Main Cohesive Editorial Flow */}
      <main className="flex-1">
        {/* 1. Hero Section with Web App Preview Mockup */}
        <Hero />

        {/* 2. Interactive 4-Step "How Alayam Weddings Works" */}
        <HowItWorksSection />

        {/* 3. Interactive Web App Preview / Walkthrough */}
        <AppWalkthroughSection />

        {/* 4. Why Alayam vs. Traditional Planning */}
        <ComparisonSection />

        {/* 5. Regional Roots & Trust + Final CTA */}
        <RegionalTrustSection />
      </main>

      {/* Editorial Footer */}
      <Footer />

      {/* Compact Mobile Bottom CTA Bar (under 15% mobile viewport height) */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#FBF8F3]/95 backdrop-blur-md border-t border-[#E7DCCB] px-4 py-2.5 flex items-center justify-between gap-3">
        <div className="min-w-0">
          <div className="text-xs font-semibold text-[#231A16] truncate">
            Alayam Web App
          </div>
          <div className="text-[11px] text-[#6E5B50] truncate">
            Bengaluru · Itemised pricing
          </div>
        </div>

        <a
          href={WEB_APP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="px-4 py-2.5 text-xs font-semibold text-[#FFFDF9] bg-[#5A182E] rounded-md inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
        >
          <span>Launch App</span>
          <ArrowUpRight className="w-3.5 h-3.5 text-[#D8B06B]" />
        </a>
      </div>
    </div>
  );
}
