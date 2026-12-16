import React from 'react';
import { Check, Minus, ArrowUpRight } from 'lucide-react';
import { COMPARISON_ROWS, WEB_APP_URL } from '../data/alayamData';

export const ComparisonSection: React.FC = () => {
  return (
    <section id="why-alayam" className="py-24 lg:py-32 bg-white border-t border-b border-[#E5DAC8]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#A94F32]">
              Why Alayam vs. Traditional Planning
            </p>
            <h2 className="text-3xl sm:text-4xl font-serif font-medium text-[#231A16] tracking-tight">
              One accountable platform instead of twelve disconnected vendors.
            </h2>
          </div>

          <a
            href={WEB_APP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-semibold text-[#5A182E] hover:underline underline-offset-4 inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
          >
            <span>Explore the Web App</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        {/* Clean Hairline Comparison Ledger (No Heavy Colored Cell Backgrounds) */}
        <div className="border-t border-[#E5DAC8]">
          {/* Header Row */}
          <div className="hidden md:grid grid-cols-12 py-4 border-b border-[#E5DAC8] text-xs font-medium text-[#6E5B50]">
            <div className="col-span-3">Dimension</div>
            <div className="col-span-5 text-[#5A182E] font-semibold">
              Alayam Weddings (app.alayamweddings.in)
            </div>
            <div className="col-span-4">Traditional Fragmented Planning</div>
          </div>

          <div className="divide-y divide-[#E5DAC8]">
            {COMPARISON_ROWS.map((row, idx) => (
              <div
                key={idx}
                className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 py-7 items-start"
              >
                <div className="md:col-span-3 font-serif text-lg font-medium text-[#231A16]">
                  {row.dimension}
                </div>

                <div className="md:col-span-5 flex items-start gap-3">
                  <Check className="w-4 h-4 text-[#5A182E] shrink-0 mt-1" />
                  <p className="text-sm text-[#231A16] leading-relaxed">
                    {row.alayam}
                  </p>
                </div>

                <div className="md:col-span-4 flex items-start gap-3">
                  <Minus className="w-4 h-4 text-[#A94F32]/50 shrink-0 mt-1" />
                  <p className="text-sm text-[#6E5B50] leading-relaxed">
                    {row.traditional}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
