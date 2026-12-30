import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ChevronLeft,
  ChevronRight,
  Check,
  Home,
  Search,
  Sparkles,
  Users
} from 'lucide-react';
import {
  APP_SHOWCASE_SCREENS,
  AI_DECOR_THEMES,
  PLAY_STORE_URL
} from '../data/alayamData';
import { GooglePlayIcon, AppleIcon } from './AppStoreIcons';

export const AppShowcaseSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [decorThemeIndex, setDecorThemeIndex] = useState(0);

  const activeScreen = APP_SHOWCASE_SCREENS[activeIndex];
  const isDecorScreen = activeScreen.id === 'decoration';
  const currentImage = isDecorScreen
    ? AI_DECOR_THEMES[decorThemeIndex].image
    : activeScreen.image;

  const goPrev = () => {
    setActiveIndex((prev) => (prev === 0 ? APP_SHOWCASE_SCREENS.length - 1 : prev - 1));
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev === APP_SHOWCASE_SCREENS.length - 1 ? 0 : prev + 1));
  };

  return (
    <section
      id="app-features"
      className="py-16 md:py-24 lg:py-[112px] bg-[#F8EEF0] border-y border-[#E8D8B8]"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-14">
        {/* Section Heading */}
        <div className="max-w-3xl mx-auto text-center space-y-4">
          <p className="text-[12px] sm:text-[13px] font-medium tracking-[0.2em] uppercase text-[#C9A227]">
            App Showcase
          </p>
          <h2 className="font-serif font-medium text-[#5B0F2B] text-[30px] md:text-[44px] leading-[1.15] tracking-[-0.01em]">
            Inside the Alayam Weddings App
          </h2>
          <p className="text-[16px] sm:text-[17px] text-[#2B1B22]/80">
            Explore ten thoughtfully designed screens crafted to make planning your wedding calm, visual, and effortless from your phone.
          </p>
        </div>

        {/* Main Interactive Showcase Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Screen Selector List */}
          <div className="lg:col-span-4 order-2 lg:order-1">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-1 gap-2">
              {APP_SHOWCASE_SCREENS.map((screen, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={screen.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`w-full text-left px-4 py-2.5 rounded-[8px] text-[14px] transition-colors flex items-center justify-between gap-2 cursor-pointer border ${
                      isActive
                        ? 'bg-[#5B0F2B] border-[#5B0F2B] text-[#FFFDF7] font-medium shadow-sm'
                        : 'bg-[#FFFDF7] border-[#E8D8B8] text-[#2B1B22] hover:border-[#C9A227] hover:text-[#5B0F2B]'
                    }`}
                  >
                    <span className="truncate">{screen.label}</span>
                    <span
                      className={`text-[11px] tabular-nums shrink-0 ${
                        isActive ? 'text-[#C9A227]' : 'text-[#2B1B22]/50'
                      }`}
                    >
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Center: Realistic Smartphone Frame */}
          <div className="lg:col-span-4 order-1 lg:order-2 flex flex-col items-center gap-6">
            <div className="relative w-[300px] sm:w-[330px] rounded-[44px] bg-[#1E1217] p-3 border-[3px] border-[#C9A227]/65 phone-shadow">
              <div className="absolute top-3 left-1/2 -translate-x-1/2 w-24 h-5 bg-[#1E1217] rounded-b-2xl z-20" />

              <div className="relative bg-[#FFFDF7] rounded-[34px] overflow-hidden min-h-[540px] flex flex-col justify-between">
                {/* Screen Header */}
                <div>
                  <div className="pt-8 pb-3 px-5 bg-[#5B0F2B] text-[#FFFDF7]">
                    <div className="flex items-center justify-between text-[10px] text-[#E8D8B8] mb-1.5">
                      <span>9:41</span>
                      <span>Alayam Weddings</span>
                      <span className="tabular-nums">
                        {String(activeIndex + 1).padStart(2, '0')}/{APP_SHOWCASE_SCREENS.length}
                      </span>
                    </div>
                    <div className="font-serif text-[19px] leading-tight">
                      {activeScreen.label}
                    </div>
                  </div>

                  {/* Screen Content */}
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeScreen.id}
                      initial={{ opacity: 0.4, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.2 }}
                      className="p-4 space-y-3.5"
                    >
                      <div className="relative rounded-2xl overflow-hidden aspect-4/3 border border-[#E8D8B8]">
                        <img
                          src={currentImage}
                          alt={activeScreen.title}
                          className="w-full h-full object-cover transition-opacity duration-200"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
                        <div className="absolute bottom-2.5 left-3 right-3 text-white">
                          <div className="text-[10px] text-[#E8D8B8]">
                            {isDecorScreen
                              ? AI_DECOR_THEMES[decorThemeIndex].palette
                              : 'Alayam Weddings · Bengaluru'}
                          </div>
                          <div className="font-serif text-[15px] leading-snug">
                            {isDecorScreen
                              ? AI_DECOR_THEMES[decorThemeIndex].name
                              : activeScreen.label}
                          </div>
                        </div>
                      </div>

                      {/* Interactive AI Decor Theme Switcher inside Decoration Screen */}
                      {isDecorScreen && (
                        <div className="space-y-1.5">
                          <div className="text-[11px] font-medium text-[#5B0F2B]">
                            Switch AI Decor Preview:
                          </div>
                          <div className="grid grid-cols-3 gap-1.5">
                            {AI_DECOR_THEMES.map((theme, tIdx) => (
                              <button
                                key={theme.id}
                                type="button"
                                onClick={() => setDecorThemeIndex(tIdx)}
                                className={`px-2 py-1.5 rounded-lg text-[10px] font-medium border transition-colors truncate cursor-pointer ${
                                  tIdx === decorThemeIndex
                                    ? 'bg-[#5B0F2B] border-[#5B0F2B] text-[#FFFDF7]'
                                    : 'bg-white border-[#E8D8B8] text-[#2B1B22]'
                                }`}
                              >
                                {theme.name.split(' ')[0]}
                              </button>
                            ))}
                          </div>
                        </div>
                      )}

                      <div className="rounded-xl bg-[#F8EEF0]/80 border border-[#E8D8B8] p-3.5 space-y-2">
                        <div className="font-serif text-[14px] font-medium text-[#5B0F2B]">
                          What You Can Do Here
                        </div>
                        <ul className="space-y-1.5">
                          {activeScreen.highlights.map((pt, i) => (
                            <li
                              key={i}
                              className="flex items-start gap-2 text-[11.5px] text-[#2B1B22]/85 leading-snug"
                            >
                              <Check className="w-3.5 h-3.5 text-[#C9A227] shrink-0 mt-0.5" />
                              <span>{pt}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* App Bottom Tab Bar */}
                <div className="px-5 py-3 bg-[#FFFDF7] border-t border-[#E8D8B8] flex items-center justify-between text-[10px] text-[#2B1B22]/60">
                  <span
                    className={`flex flex-col items-center gap-0.5 ${
                      activeIndex === 0 ? 'text-[#5B0F2B] font-semibold' : ''
                    }`}
                  >
                    <Home className="w-3.5 h-3.5" />
                    Home
                  </span>
                  <span
                    className={`flex flex-col items-center gap-0.5 ${
                      activeIndex >= 1 && activeIndex <= 4
                        ? 'text-[#5B0F2B] font-semibold'
                        : ''
                    }`}
                  >
                    <Search className="w-3.5 h-3.5" />
                    Venues
                  </span>
                  <span
                    className={`flex flex-col items-center gap-0.5 ${
                      activeIndex === 5 || activeIndex === 6
                        ? 'text-[#5B0F2B] font-semibold'
                        : ''
                    }`}
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    Design
                  </span>
                  <span
                    className={`flex flex-col items-center gap-0.5 ${
                      activeIndex >= 7 ? 'text-[#5B0F2B] font-semibold' : ''
                    }`}
                  >
                    <Users className="w-3.5 h-3.5" />
                    Guests
                  </span>
                </div>
              </div>
            </div>

            {/* Clean Prev / Next Controls */}
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={goPrev}
                className="w-10 h-10 rounded-full bg-[#FFFDF7] border border-[#E8D8B8] hover:border-[#C9A227] flex items-center justify-center text-[#5B0F2B] transition-colors cursor-pointer"
                aria-label="Previous app screen"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <span className="text-[13px] font-medium text-[#5B0F2B] tabular-nums">
                {String(activeIndex + 1).padStart(2, '0')} / {APP_SHOWCASE_SCREENS.length}
              </span>
              <button
                type="button"
                onClick={goNext}
                className="w-10 h-10 rounded-full bg-[#FFFDF7] border border-[#E8D8B8] hover:border-[#C9A227] flex items-center justify-center text-[#5B0F2B] transition-colors cursor-pointer"
                aria-label="Next app screen"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Right: Editorial Feature Detail */}
          <div className="lg:col-span-4 order-3 space-y-6">
            <div className="space-y-4">
              <p className="text-[12px] font-medium tracking-[0.2em] uppercase text-[#C9A227] tabular-nums">
                Experience {String(activeIndex + 1).padStart(2, '0')} · {activeScreen.label}
              </p>
              <h3 className="font-serif text-[28px] sm:text-[32px] font-medium text-[#5B0F2B] leading-[1.2]">
                {activeScreen.title}
              </h3>
              <p className="text-[16px] text-[#2B1B22]/85 leading-[1.7]">
                {activeScreen.description}
              </p>
            </div>

            <div className="border-t border-b border-[#E8D8B8] py-5 space-y-2.5">
              {activeScreen.highlights.map((item, idx) => (
                <div key={idx} className="flex items-start gap-2.5 text-[15px] text-[#2B1B22]">
                  <Check className="w-4 h-4 text-[#C9A227] shrink-0 mt-1" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="space-y-3 pt-1">
              <a
                href={PLAY_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-7 py-3.5 text-[15px] font-medium text-[#FFFDF7] bg-[#5B0F2B] hover:bg-[#430A1F] rounded-[8px] transition-colors inline-flex items-center justify-center gap-2.5 whitespace-nowrap shadow-sm"
              >
                <GooglePlayIcon className="w-4 h-4 text-[#C9A227]" />
                <span>Download the App</span>
              </a>

              <div className="flex items-center gap-2 text-[13px] text-[#2B1B22]/75">
                <AppleIcon className="w-3.5 h-3.5 text-[#5B0F2B]" />
                <span>iOS App — Coming Soon</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
