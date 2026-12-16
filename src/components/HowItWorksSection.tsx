import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Check } from 'lucide-react';
import {
  HOW_IT_WORKS_STEPS,
  WALKTHROUGH_VENUES,
  AI_DECOR_THEMES,
  WEB_APP_URL
} from '../data/alayamData';

export const HowItWorksSection: React.FC = () => {
  const [activeStepIdx, setActiveStepIdx] = useState(0);
  const [previewThemeIdx, setPreviewThemeIdx] = useState(1);

  const activeStep = HOW_IT_WORKS_STEPS[activeStepIdx];

  return (
    <section id="how-it-works" className="py-24 lg:py-32 bg-white border-t border-b border-[#E5DAC8]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Clean Editorial Header */}
        <div className="max-w-2xl space-y-3 mb-14">
          <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#A94F32]">
            How Alayam Works
          </p>
          <h2 className="text-3xl sm:text-4xl font-serif font-medium text-[#231A16] tracking-tight">
            Four deliberate steps from shortlist to celebration.
          </h2>
        </div>

        {/* Unboxed 2-Column Split: Hairline Steps Left + Clean Stage Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left: Clean Hairline Accordion-Style Step Selector (No Card Boxes) */}
          <div className="lg:col-span-5 divide-y divide-[#E5DAC8] border-y border-[#E5DAC8]">
            {HOW_IT_WORKS_STEPS.map((step, index) => {
              const isActive = index === activeStepIdx;
              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => setActiveStepIdx(index)}
                  className="w-full text-left py-6 transition-colors cursor-pointer group"
                >
                  <div className="flex items-baseline gap-4">
                    <span
                      className={`font-mono text-xs font-semibold tabular-nums transition-colors ${
                        isActive ? 'text-[#5A182E]' : 'text-[#A94F32]/75'
                      }`}
                    >
                      {step.number}
                    </span>

                    <div className="space-y-2 flex-1">
                      <h3
                        className={`text-xl font-serif transition-colors ${
                          isActive
                            ? 'font-semibold text-[#5A182E]'
                            : 'font-medium text-[#231A16] group-hover:text-[#5A182E]'
                        }`}
                      >
                        {step.title}
                      </h3>

                      {isActive && (
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ duration: 0.25 }}
                          className="space-y-3 pt-1"
                        >
                          <p className="text-sm text-[#4A3B33] leading-relaxed">
                            {step.summary}
                          </p>
                          <ul className="space-y-1.5 text-xs text-[#6E5B50]">
                            {step.detailPoints.map((pt, idx) => (
                              <li key={idx} className="flex items-start gap-2">
                                <Check className="w-3.5 h-3.5 text-[#A94F32] shrink-0 mt-0.5" />
                                <span>{pt}</span>
                              </li>
                            ))}
                          </ul>
                        </motion.div>
                      )}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: Clean Visual Canvas (Single Elevation, Zero Nested Boxes) */}
          <div className="lg:col-span-7">
            <motion.div
              key={activeStep.id}
              initial={{ opacity: 0.7, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="bg-[#FBF8F3] border border-[#E5DAC8] rounded-2xl p-6 sm:p-8 space-y-6"
            >
              {activeStepIdx === 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {WALKTHROUGH_VENUES.slice(0, 2).map((venue) => {
                    const savings = venue.rackRate - venue.alayamRate;
                    return (
                      <div key={venue.id} className="space-y-3">
                        <div className="aspect-4/3 rounded-xl overflow-hidden bg-[#F4EDE2]">
                          <img
                            src={venue.image}
                            alt={venue.name}
                            className="w-full h-full object-cover"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                        <div className="space-y-1">
                          <div className="text-xs text-[#6E5B50]">{venue.area}</div>
                          <div className="font-serif text-lg font-medium text-[#231A16]">
                            {venue.name}
                          </div>
                          <div className="flex items-baseline justify-between pt-1 text-xs">
                            <span className="font-mono font-semibold text-[#5A182E] tabular-nums">
                              ₹{venue.alayamRate.toLocaleString('en-IN')}
                            </span>
                            <span className="font-mono text-[#A94F32] tabular-nums">
                              Save ₹{savings.toLocaleString('en-IN')}
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {activeStepIdx === 1 && (
                <div className="space-y-5">
                  <div className="relative rounded-xl overflow-hidden aspect-16/9 bg-[#F4EDE2]">
                    <img
                      src={AI_DECOR_THEMES[previewThemeIdx].image}
                      alt={AI_DECOR_THEMES[previewThemeIdx].name}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                    <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between text-white">
                      <div>
                        <div className="text-xs text-[#E9D7B7]">
                          Rendered on Avana Heritage Courtyard
                        </div>
                        <div className="font-serif text-xl font-medium">
                          {AI_DECOR_THEMES[previewThemeIdx].name}
                        </div>
                      </div>
                      <span className="font-mono text-sm text-[#D8B06B] tabular-nums">
                        ₹{AI_DECOR_THEMES[previewThemeIdx].decorCost.toLocaleString('en-IN')}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-1 bg-[#EFE6D8] p-1 rounded-lg overflow-x-auto">
                    {AI_DECOR_THEMES.map((theme, idx) => (
                      <button
                        key={theme.id}
                        type="button"
                        onClick={() => setPreviewThemeIdx(idx)}
                        className={`flex-1 px-3 py-2 rounded-md text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                          idx === previewThemeIdx
                            ? 'bg-white text-[#5A182E] shadow-xs'
                            : 'text-[#4A3B33] hover:text-[#231A16]'
                        }`}
                      >
                        {theme.name}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {activeStepIdx === 2 && (
                <div className="space-y-5">
                  <div className="space-y-1">
                    <div className="text-xs text-[#A94F32]">Unified Wedding Ledger</div>
                    <h4 className="font-serif text-2xl font-medium text-[#231A16]">
                      Everything booked in one transparent contract
                    </h4>
                  </div>

                  <div className="divide-y divide-[#E5DAC8] text-sm">
                    {[
                      { item: 'Avana Heritage Courtyard (2 Days, Partner Rate)', price: '₹3,50,000' },
                      { item: 'AI-Previewed Temple Malli & Marigold Decor', price: '₹3,40,000' },
                      { item: 'In-House Candid Photography & 4K Cinema', price: '₹1,45,000' },
                      { item: 'Kalyana Sadhya & Reception Dining (300 Guests)', price: '₹4,95,000' },
                      { item: 'Sound, Sangeet DJ, Makeup & Digital RSVP', price: '₹1,20,000' }
                    ].map((row, idx) => (
                      <div key={idx} className="py-3.5 flex items-center justify-between gap-4">
                        <span className="text-[#4A3B33]">{row.item}</span>
                        <span className="font-mono font-medium text-[#231A16] tabular-nums shrink-0">
                          {row.price}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-2 flex items-baseline justify-between">
                    <span className="text-xs text-[#6E5B50]">Zero hidden markups</span>
                    <span className="font-serif text-2xl font-semibold text-[#5A182E] font-mono tabular-nums">
                      ₹14,50,000
                    </span>
                  </div>
                </div>
              )}

              {activeStepIdx === 3 && (
                <div className="space-y-6">
                  <div className="flex items-center gap-4 pb-5 border-b border-[#E5DAC8]">
                    <div className="w-12 h-12 rounded-full bg-[#5A182E] text-[#FFFDF9] font-serif text-lg flex items-center justify-center shrink-0">
                      AD
                    </div>
                    <div>
                      <div className="text-xs text-[#A94F32]">Dedicated Relationship Manager</div>
                      <div className="font-serif text-xl font-medium text-[#231A16]">
                        Ananya Deshmukh · Bengaluru Lead
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
                    <div>
                      <div className="font-medium text-[#231A16]">In-House Decor Architects</div>
                      <p className="text-xs text-[#6E5B50] mt-1 leading-relaxed">
                        Overnight floral rigging and mandap lighting checked before dawn muhurtham.
                      </p>
                    </div>
                    <div>
                      <div className="font-medium text-[#231A16]">In-House Photo & 4K Film</div>
                      <p className="text-xs text-[#6E5B50] mt-1 leading-relaxed">
                        Editorial photographers and multi-cam filmmakers aligned with your run-sheet.
                      </p>
                    </div>
                    <div>
                      <div className="font-medium text-[#231A16]">Guest & Hospitality Desk</div>
                      <p className="text-xs text-[#6E5B50] mt-1 leading-relaxed">
                        Airport pickups, room hampers, and elder coordination handled smoothly.
                      </p>
                    </div>
                    <div>
                      <div className="font-medium text-[#231A16]">Single Point of Accountability</div>
                      <p className="text-xs text-[#6E5B50] mt-1 leading-relaxed">
                        One Relationship Manager overseeing every timeline milestone on the ground.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              <div className="pt-4 border-t border-[#E5DAC8] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <span className="text-xs text-[#6E5B50]">
                  Step {activeStep.number} · {activeStep.appCue}
                </span>

                <a
                  href={WEB_APP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 text-xs font-semibold text-[#FFFDF9] bg-[#5A182E] hover:bg-[#451122] rounded-md transition-colors inline-flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0"
                >
                  <span>Try on Web App</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#D8B06B]" />
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
