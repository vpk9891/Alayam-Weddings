import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { AI_DECOR_THEMES, WALKTHROUGH_VENUES, WEB_APP_URL } from '../data/alayamData';

export const Hero: React.FC = () => {
  const [heroThemeIndex, setHeroThemeIndex] = useState(0);
  const activeTheme = AI_DECOR_THEMES[heroThemeIndex];
  const featuredVenue = WALKTHROUGH_VENUES[0];
  const venueSavings = featuredVenue.rackRate - featuredVenue.alayamRate;

  return (
    <section className="relative bg-[#FBF8F3] pt-14 pb-20 lg:pt-24 lg:pb-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Editorial Proposition */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-3xl mx-auto space-y-6"
        >
          <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#A94F32]">
            Bengaluru · South India
          </p>

          <h1
            className="font-serif font-medium text-[#231A16] tracking-tight leading-[1.08]"
            style={{ fontSize: 'clamp(2.5rem, 4.6vw, 4rem)' }}
          >
            Plan and book your complete wedding in one single web app.
          </h1>

          <p className="text-base sm:text-lg text-[#4A3B33] leading-relaxed max-w-2xl mx-auto font-normal">
            Browse curated venues with negotiated savings, preview AI decor directly on real spaces, and book in-house execution transparently on{' '}
            <span className="text-[#5A182E] font-medium">app.alayamweddings.in</span>.
          </p>

          <div className="pt-3 flex flex-col sm:flex-row items-center justify-center gap-5">
            <a
              href={WEB_APP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-4 text-sm font-semibold text-[#FFFDF9] bg-[#5A182E] hover:bg-[#451122] rounded-md transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap shadow-sm"
            >
              <span>Plan & Book Your Wedding on the App</span>
              <ArrowUpRight className="w-4 h-4 text-[#D8B06B]" />
            </a>

            <a
              href="#how-it-works"
              className="text-sm font-medium text-[#4A3B33] hover:text-[#5A182E] underline underline-offset-4 decoration-[#C59648]/60 transition-colors whitespace-nowrap"
            >
              See how it works
            </a>
          </div>
        </motion.div>

        {/* Expansive, Uncluttered Web App Visual Showcase */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="mt-14 lg:mt-16"
        >
          <div className="rounded-2xl overflow-hidden border border-[#E5DAC8] bg-white editorial-shadow">
            {/* Subtle App Address Bar */}
            <div className="px-5 py-3 border-b border-[#EFE6D8] flex items-center justify-between gap-4 text-xs text-[#6E5B50]">
              <span className="font-mono text-[#5A182E]">app.alayamweddings.in</span>
              <span className="hidden sm:inline">
                AI Decor Preview · {featuredVenue.name}
              </span>
              <span className="font-mono text-[#A94F32] tabular-nums">
                Save ₹{venueSavings.toLocaleString('en-IN')} on venue
              </span>
            </div>

            {/* Clean Unobstructed 16:9 Venue + AI Decor Stage */}
            <div className="relative aspect-16/9 sm:aspect-[16/8.5] bg-[#F4EDE2] overflow-hidden">
              <img
                src={activeTheme.image}
                alt={`${featuredVenue.name} — ${activeTheme.name}`}
                className="w-full h-full object-cover transition-opacity duration-300"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />

              <div className="absolute bottom-5 left-5 right-5 sm:bottom-8 sm:left-8 sm:right-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4 text-white">
                <div className="space-y-1">
                  <div className="text-xs text-[#E9D7B7]">
                    {featuredVenue.area} · {featuredVenue.capacityRange}
                  </div>
                  <div className="font-serif text-xl sm:text-2xl font-medium">
                    {featuredVenue.name} — {activeTheme.name}
                  </div>
                </div>

                <div className="sm:text-right">
                  <div className="text-[11px] text-[#E9D7B7]">Partner Venue + AI Decor</div>
                  <div className="font-mono text-base sm:text-lg font-medium text-[#FFFDF9] tabular-nums">
                    ₹{(featuredVenue.alayamRate + activeTheme.decorCost).toLocaleString('en-IN')}
                  </div>
                </div>
              </div>
            </div>

            {/* Minimal Segmented Theme Bar */}
            <div className="px-5 py-3.5 bg-[#FFFDF9] border-t border-[#EFE6D8] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <span className="text-xs text-[#6E5B50]">
                Switch AI decor preview on this real venue:
              </span>

              <div className="flex items-center gap-1 bg-[#F4EDE2] p-1 rounded-lg overflow-x-auto">
                {AI_DECOR_THEMES.map((theme, idx) => {
                  const active = idx === heroThemeIndex;
                  return (
                    <button
                      key={theme.id}
                      type="button"
                      onClick={() => setHeroThemeIndex(idx)}
                      className={`px-3.5 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'bg-white text-[#5A182E] shadow-xs'
                          : 'text-[#4A3B33] hover:text-[#231A16]'
                      }`}
                    >
                      {theme.name}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Serene Editorial Proof Strip */}
        <div className="mt-14 pt-10 border-t border-[#E5DAC8] grid grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="font-serif text-2xl sm:text-3xl font-medium text-[#5A182E] font-mono tabular-nums">
              85+
            </div>
            <div className="text-xs sm:text-sm text-[#4A3B33] mt-1">
              Audited Bengaluru venues
            </div>
          </div>

          <div>
            <div className="font-serif text-2xl sm:text-3xl font-medium text-[#231A16] font-mono tabular-nums">
              100%
            </div>
            <div className="text-xs sm:text-sm text-[#4A3B33] mt-1">
              Upfront itemised pricing
            </div>
          </div>

          <div>
            <div className="font-serif text-2xl sm:text-3xl font-medium text-[#5A182E] font-mono tabular-nums">
              1 RM
            </div>
            <div className="text-xs sm:text-sm text-[#4A3B33] mt-1">
              Dedicated Relationship Manager
            </div>
          </div>

          <div>
            <div className="font-serif text-2xl sm:text-3xl font-medium text-[#231A16]">
              In-House
            </div>
            <div className="text-xs sm:text-sm text-[#4A3B33] mt-1">
              Decor, photo, cinema & execution
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
