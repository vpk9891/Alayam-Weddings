import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  BENGALURU_NEIGHBORHOODS,
  SOUTH_INDIA_EXPANSION,
  WEB_APP_URL
} from '../data/alayamData';
import { TESTIMONIALS } from '../data/venues';

export const RegionalTrustSection: React.FC = () => {
  return (
    <section id="south-india" className="py-24 lg:py-32 bg-[#FBF8F3]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
        {/* 1. Regional Roots & South India Expansion (Clean Hairline Directory) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-5">
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#A94F32]">
              Regional Roots & Trust
            </p>
            <h2 className="text-3xl sm:text-4xl font-serif font-medium text-[#231A16] tracking-tight">
              Rooted in Bengaluru. Scaling across South India.
            </h2>
            <p className="text-sm sm:text-base text-[#4A3B33] leading-relaxed">
              Every venue on Alayam is physically audited for acoustics, power infrastructure, bridal comfort, and logistics—executed by our own in-house teams rather than unvetted subcontractors.
            </p>

            <div className="pt-2 text-xs text-[#6E5B50] leading-relaxed">
              <span className="font-medium text-[#231A16] block mb-1">
                Active Bengaluru Corridors
              </span>
              {BENGALURU_NEIGHBORHOODS.join(' · ')}
            </div>
          </div>

          {/* Unboxed City Directory */}
          <div className="lg:col-span-7 divide-y divide-[#E5DAC8] border-y border-[#E5DAC8]">
            {SOUTH_INDIA_EXPANSION.map((hub, idx) => (
              <div
                key={hub.city}
                className="py-4 flex items-baseline justify-between gap-4"
              >
                <span
                  className={`font-serif text-lg sm:text-xl ${
                    idx === 0 ? 'font-semibold text-[#5A182E]' : 'font-medium text-[#231A16]'
                  }`}
                >
                  {hub.city}
                </span>
                <span
                  className={`text-xs sm:text-sm ${
                    idx === 0 ? 'font-medium text-[#A94F32]' : 'text-[#6E5B50]'
                  }`}
                >
                  {hub.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* 2. Couple Voices (Editorial Hairline Columns, No Boxes) */}
        <div className="space-y-10">
          <div className="space-y-2">
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#A94F32]">
              Family Stories
            </p>
            <h3 className="text-2xl sm:text-3xl font-serif font-medium text-[#231A16]">
              Trusted across Bengaluru celebrations.
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-0 md:divide-x divide-[#E5DAC8]">
            {TESTIMONIALS.map((item, idx) => (
              <div
                key={idx}
                className="md:px-8 first:md:pl-0 last:md:pr-0 flex flex-col justify-between space-y-6"
              >
                <p className="text-sm text-[#4A3B33] leading-relaxed italic font-serif">
                  "{item.quote}"
                </p>

                <div className="space-y-1">
                  <div className="text-sm font-semibold text-[#231A16]">
                    {item.couple}
                  </div>
                  <div className="text-xs text-[#6E5B50]">
                    {item.venueBooked} · {item.guests}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 3. Serene Final Invitation Card */}
        <div className="rounded-2xl bg-[#5A182E] text-[#FFFDF9] p-10 sm:p-14 text-center space-y-6">
          <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#D8B06B]">
            Alayam Weddings Web App
          </p>

          <h2 className="text-3xl sm:text-4xl font-serif font-medium text-[#FFFDF9] max-w-2xl mx-auto leading-tight">
            Shortlist venues, preview AI decor, and book your entire wedding in one place.
          </h2>

          <div className="pt-2 flex flex-col items-center gap-4">
            <a
              href={WEB_APP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 text-sm font-semibold text-[#231A16] bg-[#D8B06B] hover:bg-[#E3C184] rounded-md transition-colors inline-flex items-center gap-2 whitespace-nowrap"
            >
              <span>Plan & Book Your Wedding on the App</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>

            <div className="text-xs text-[#F4EDE2]/80">
              admin@alayamweddings.in · +91 97418 85957
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
