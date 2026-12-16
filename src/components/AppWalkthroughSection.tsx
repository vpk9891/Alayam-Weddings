import React, { useState } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import {
  WALKTHROUGH_VENUES,
  AI_DECOR_THEMES,
  WEB_APP_URL
} from '../data/alayamData';

const ADDON_SERVICES = [
  { id: 'photo', label: 'Photography & 4K Film' },
  { id: 'catering', label: 'Catering & Sadhya' },
  { id: 'dj-sound', label: 'DJ & Sound Lighting' },
  { id: 'makeup-rsvp', label: 'Makeup & Digital RSVP' }
];

export const AppWalkthroughSection: React.FC = () => {
  const [selectedVenueId, setSelectedVenueId] = useState<string>(WALKTHROUGH_VENUES[0].id);
  const [selectedThemeId, setSelectedThemeId] = useState<string>(AI_DECOR_THEMES[0].id);
  const [guestCount, setGuestCount] = useState<number>(300);
  const [functionMode, setFunctionMode] = useState<'single' | 'two' | 'multi'>('two');
  const [selectedAddons, setSelectedAddons] = useState<string[]>([
    'photo',
    'catering',
    'dj-sound',
    'makeup-rsvp'
  ]);

  const activeVenue =
    WALKTHROUGH_VENUES.find((v) => v.id === selectedVenueId) || WALKTHROUGH_VENUES[0];
  const activeTheme =
    AI_DECOR_THEMES.find((t) => t.id === selectedThemeId) || AI_DECOR_THEMES[0];

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const venueRate = activeVenue.alayamRate;
  const venueSavings = activeVenue.rackRate - activeVenue.alayamRate;
  const multiplier = functionMode === 'single' ? 0.85 : functionMode === 'two' ? 1 : 1.3;
  const decorTotal = Math.round(activeTheme.decorCost * multiplier);
  const photoTotal = selectedAddons.includes('photo') ? 145000 : 0;
  const cateringTotal = selectedAddons.includes('catering')
    ? Math.round(1450 * guestCount * (functionMode === 'single' ? 1 : functionMode === 'two' ? 1.5 : 2))
    : 0;
  const djTotal = selectedAddons.includes('dj-sound') ? 75000 : 0;
  const makeupRsvpTotal = selectedAddons.includes('makeup-rsvp') ? 65000 : 0;

  const grandTotal =
    venueRate + decorTotal + photoTotal + cateringTotal + djTotal + makeupRsvpTotal;

  const formatINR = (num: number) => '₹' + num.toLocaleString('en-IN');

  return (
    <section id="app-walkthrough" className="py-24 lg:py-32 bg-[#FBF8F3]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Clean Editorial Intro */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#A94F32]">
              Interactive Web App Preview
            </p>
            <h2 className="text-3xl sm:text-4xl font-serif font-medium text-[#231A16] tracking-tight">
              Configure your celebration and view every line item upfront.
            </h2>
          </div>

          <a
            href={WEB_APP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-semibold text-[#5A182E] hover:underline underline-offset-4 inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
          >
            <span>Open app.alayamweddings.in</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        {/* Single Streamlined Configurator Surface */}
        <div className="bg-white border border-[#E5DAC8] rounded-2xl editorial-shadow overflow-hidden">
          {/* Calm Top Selection Ribbon */}
          <div className="px-6 py-4 bg-[#FFFDF9] border-b border-[#E5DAC8] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            {/* Venue Segmented Tabs */}
            <div className="flex items-center gap-1 bg-[#F4EDE2] p-1 rounded-lg overflow-x-auto">
              {WALKTHROUGH_VENUES.map((venue) => {
                const active = venue.id === selectedVenueId;
                return (
                  <button
                    key={venue.id}
                    type="button"
                    onClick={() => setSelectedVenueId(venue.id)}
                    className={`px-3.5 py-2 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-white text-[#5A182E] shadow-xs'
                        : 'text-[#4A3B33] hover:text-[#231A16]'
                    }`}
                  >
                    {venue.name}
                  </button>
                );
              })}
            </div>

            {/* Functions + Guest Selector */}
            <div className="flex flex-wrap items-center gap-3 text-xs">
              <div className="flex items-center gap-1 bg-[#F4EDE2] p-1 rounded-lg">
                {[
                  { id: 'single', label: '1 Event' },
                  { id: 'two', label: '2 Events' },
                  { id: 'multi', label: '3+ Events' }
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setFunctionMode(opt.id as 'single' | 'two' | 'multi')}
                    className={`px-3 py-1.5 rounded-md font-medium transition-colors cursor-pointer ${
                      functionMode === opt.id
                        ? 'bg-white text-[#5A182E] shadow-xs'
                        : 'text-[#4A3B33]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-1 bg-[#F4EDE2] p-1 rounded-lg">
                {[200, 300, 450].map((count) => (
                  <button
                    key={count}
                    type="button"
                    onClick={() => setGuestCount(count)}
                    className={`px-2.5 py-1.5 rounded-md font-mono font-medium transition-colors tabular-nums cursor-pointer ${
                      guestCount === count
                        ? 'bg-white text-[#5A182E] shadow-xs'
                        : 'text-[#4A3B33]'
                    }`}
                  >
                    {count}
                  </button>
                ))}
                <span className="px-2 text-[11px] text-[#6E5B50]">guests</span>
              </div>
            </div>
          </div>

          {/* Balanced 2-Column Stage: Visual Preview Left + Editorial Ledger Right */}
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left: Large Unobstructed AI Decor Preview */}
            <div className="lg:col-span-7 p-6 sm:p-8 space-y-5 border-b lg:border-b-0 lg:border-r border-[#EFE6D8]">
              <div className="relative rounded-xl overflow-hidden aspect-16/9 bg-[#F4EDE2]">
                <img
                  src={activeTheme.image}
                  alt={`${activeVenue.name} — ${activeTheme.name}`}
                  className="w-full h-full object-cover transition-opacity duration-300"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
                <div className="absolute bottom-4 left-5 right-5 text-white flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                  <div>
                    <div className="text-xs text-[#E9D7B7]">{activeVenue.area}</div>
                    <div className="font-serif text-xl font-medium">
                      {activeVenue.name}
                    </div>
                  </div>
                  <div className="text-xs text-[#D8B06B] font-medium">
                    AI Theme: {activeTheme.name}
                  </div>
                </div>
              </div>

              {/* Clean AI Decor Theme Switcher */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-[#231A16]">AI Decor Style</span>
                  <span className="text-[#6E5B50]">{activeTheme.paletteLabel}</span>
                </div>

                <div className="flex items-center gap-1 bg-[#F4EDE2] p-1 rounded-lg overflow-x-auto">
                  {AI_DECOR_THEMES.map((theme) => (
                    <button
                      key={theme.id}
                      type="button"
                      onClick={() => setSelectedThemeId(theme.id)}
                      className={`flex-1 px-3 py-2 rounded-md text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                        theme.id === selectedThemeId
                          ? 'bg-white text-[#5A182E] shadow-xs'
                          : 'text-[#4A3B33] hover:text-[#231A16]'
                      }`}
                    >
                      {theme.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Minimal In-House Services Selector */}
              <div className="space-y-2.5 pt-2">
                <span className="text-xs font-medium text-[#231A16] block">
                  Include In-House Services
                </span>
                <div className="flex flex-wrap gap-2">
                  {ADDON_SERVICES.map((svc) => {
                    const active = selectedAddons.includes(svc.id);
                    return (
                      <button
                        key={svc.id}
                        type="button"
                        onClick={() => toggleAddon(svc.id)}
                        className={`px-3.5 py-2 rounded-md text-xs font-medium border transition-colors inline-flex items-center gap-2 cursor-pointer ${
                          active
                            ? 'bg-[#5A182E] border-[#5A182E] text-white'
                            : 'bg-[#FBF8F3] border-[#E5DAC8] text-[#4A3B33] hover:border-[#C59648]'
                        }`}
                      >
                        {active && <Check className="w-3.5 h-3.5" />}
                        <span>{svc.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right: Crisp Editorial Cost Ledger */}
            <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between space-y-6 bg-[#FFFDF9]">
              <div className="space-y-4">
                <div className="flex items-baseline justify-between pb-3 border-b border-[#E5DAC8]">
                  <span className="font-serif text-xl font-medium text-[#231A16]">
                    Itemised Estimate
                  </span>
                  <span className="text-xs font-mono text-[#A94F32] tabular-nums">
                    Save {formatINR(venueSavings)}
                  </span>
                </div>

                <div className="divide-y divide-[#EFE6D8] text-xs sm:text-sm">
                  <div className="py-3 flex justify-between gap-4">
                    <span className="text-[#4A3B33]">{activeVenue.name}</span>
                    <span className="font-mono font-medium text-[#231A16] tabular-nums shrink-0">
                      {formatINR(venueRate)}
                    </span>
                  </div>

                  <div className="py-3 flex justify-between gap-4">
                    <span className="text-[#4A3B33]">AI-Previewed {activeTheme.name}</span>
                    <span className="font-mono font-medium text-[#231A16] tabular-nums shrink-0">
                      {formatINR(decorTotal)}
                    </span>
                  </div>

                  {cateringTotal > 0 && (
                    <div className="py-3 flex justify-between gap-4">
                      <span className="text-[#4A3B33]">Catering ({guestCount} guests)</span>
                      <span className="font-mono font-medium text-[#231A16] tabular-nums shrink-0">
                        {formatINR(cateringTotal)}
                      </span>
                    </div>
                  )}

                  {photoTotal > 0 && (
                    <div className="py-3 flex justify-between gap-4">
                      <span className="text-[#4A3B33]">In-House Photography & 4K Film</span>
                      <span className="font-mono font-medium text-[#231A16] tabular-nums shrink-0">
                        {formatINR(photoTotal)}
                      </span>
                    </div>
                  )}

                  {djTotal > 0 && (
                    <div className="py-3 flex justify-between gap-4">
                      <span className="text-[#4A3B33]">Sound, DJ & Lighting</span>
                      <span className="font-mono font-medium text-[#231A16] tabular-nums shrink-0">
                        {formatINR(djTotal)}
                      </span>
                    </div>
                  )}

                  {makeupRsvpTotal > 0 && (
                    <div className="py-3 flex justify-between gap-4">
                      <span className="text-[#4A3B33]">Bridal Makeup & Digital RSVP</span>
                      <span className="font-mono font-medium text-[#231A16] tabular-nums shrink-0">
                        {formatINR(makeupRsvpTotal)}
                      </span>
                    </div>
                  )}

                  <div className="py-3 flex justify-between gap-4">
                    <span className="text-[#4A3B33]">Dedicated Relationship Manager</span>
                    <span className="font-mono text-[#A94F32] font-medium">Included</span>
                  </div>
                </div>
              </div>

              <div className="space-y-5 pt-4 border-t border-[#E5DAC8]">
                <div className="flex items-baseline justify-between">
                  <div>
                    <div className="text-xs text-[#6E5B50]">Estimated Total</div>
                    <div className="text-[11px] text-[#6E5B50]">Excl. GST · Zero hidden fees</div>
                  </div>
                  <div className="font-serif text-3xl font-semibold text-[#5A182E] font-mono tabular-nums">
                    {formatINR(grandTotal)}
                  </div>
                </div>

                <a
                  href={WEB_APP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-4 px-5 text-sm font-semibold text-[#FFFDF9] bg-[#5A182E] hover:bg-[#451122] rounded-md transition-colors flex items-center justify-center gap-2"
                >
                  <span>Continue & Book on Web App</span>
                  <ArrowUpRight className="w-4 h-4 text-[#D8B06B]" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
