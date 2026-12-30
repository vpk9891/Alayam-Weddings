import React from 'react';
import { ABOUT_HIGHLIGHTS } from '../data/alayamData';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-16 md:py-24 lg:py-[110px] bg-[#FFFDF7]">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-end">
          <div className="lg:col-span-7 space-y-5">
            <p className="text-[12px] sm:text-[13px] font-medium tracking-[0.2em] uppercase text-[#C9A227]">
              About Alayam Weddings
            </p>
            <h2 className="font-serif font-medium text-[#5B0F2B] text-[30px] md:text-[44px] leading-[1.15] tracking-[-0.01em]">
              Tradition honoured with the clarity of modern technology.
            </h2>
            <p className="text-[16px] sm:text-[17px] text-[#2B1B22]/85 leading-[1.7] max-w-2xl">
              Alayam Weddings Pvt. Ltd. brings together curated Bengaluru venues, assisted family visits, AI-assisted decor previews, trusted wedding services, digital invitations for guests, and live RSVP tracking inside one refined mobile application—eliminating fragmented vendor calls and hidden costs.
            </p>
          </div>

          <div className="lg:col-span-5">
            <p className="font-editorial italic text-[22px] sm:text-[25px] text-[#5B0F2B] leading-[1.5] border-t border-b border-[#E8D8B8] py-6">
              “A calm, transparent sanctuary where families plan every sacred detail together—from the very first venue shortlist to the final blessing.”
            </p>
          </div>
        </div>

        {/* Clean Hairline Key Figures Strip */}
        <div className="mt-14 pt-10 border-t border-[#E8D8B8] grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {ABOUT_HIGHLIGHTS.map((item) => (
            <div key={item.label} className="space-y-1.5">
              <div className="font-serif text-[34px] sm:text-[40px] font-semibold text-[#5B0F2B] leading-none tabular-nums">
                {item.value}
              </div>
              <div className="text-[14px] sm:text-[15px] text-[#2B1B22]/80">
                {item.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
