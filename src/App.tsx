import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { WeddingJourneySection } from './components/WeddingJourneySection';
import { WeddingServicesSection } from './components/WeddingServicesSection';
import { AppShowcaseSection } from './components/AppShowcaseSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { Footer } from './components/Footer';
import { GooglePlayIcon } from './components/AppStoreIcons';
import { PLAY_STORE_URL } from './data/alayamData';

export default function App() {
  return (
    <div className="min-h-screen bg-[#FFFDF7] text-[#2B1B22] flex flex-col font-sans selection:bg-[#5B0F2B]/15 selection:text-[#5B0F2B] pb-[64px] xl:pb-0">
      {/* Sticky 80px Editorial Navigation */}
      <Navbar />

      {/* Main Cohesive Editorial Sections */}
      <main className="flex-1">
        {/* 1. Full-Bleed Luxury Hero + Smartphone Mockup */}
        <Hero />

        {/* 2. About Alayam Weddings (Warm Ivory) */}
        <AboutSection />

        {/* 3. Connected 10-Step Wedding Journey Timeline (Soft Blush) */}
        <WeddingJourneySection />

        {/* 4. 11 Editorial Wedding Service Cards (Warm Ivory) */}
        <WeddingServicesSection />

        {/* 5. Interactive 11-Screen Smartphone App Showcase (Soft Blush) */}
        <AppShowcaseSection />

        {/* 6. Real Bengaluru Couple Success Stories (Warm Ivory) */}
        <TestimonialsSection />
      </main>

      {/* Deep Maroon Footer with Gold & Ivory Typography */}
      <Footer />

      {/* Compact Mobile Bottom CTA Bar (under 15% mobile viewport height) */}
      <div className="xl:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#FFFDF7]/95 backdrop-blur-md border-t border-[#E8D8B8] px-4 py-2.5 flex items-center justify-between gap-3">
        <div className="min-w-0">
          <div className="font-serif text-[14px] font-semibold text-[#5B0F2B] truncate">
            Alayam Weddings
          </div>
          <div className="text-[11px] text-[#2B1B22]/75 truncate">
            Android live · iOS Coming Soon
          </div>
        </div>

        <a
          href={PLAY_STORE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="px-4 py-2.5 text-[12px] font-medium text-[#FFFDF7] bg-[#5B0F2B] rounded-[6px] inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
        >
          <GooglePlayIcon className="w-3.5 h-3.5 text-[#C9A227]" />
          <span>Download App</span>
        </a>
      </div>
    </div>
  );
}
