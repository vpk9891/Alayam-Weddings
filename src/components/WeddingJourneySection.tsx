import React from 'react';
import {
  Search,
  Bookmark,
  MapPin,
  FileCheck2,
  Sparkles,
  Camera,
  MailOpen,
  Users,
  CheckCircle2,
  PartyPopper,
  ArrowRight
} from 'lucide-react';
import { WEDDING_JOURNEY_STEPS } from '../data/alayamData';

const STEP_ICONS = [
  Search,
  Bookmark,
  MapPin,
  FileCheck2,
  Sparkles,
  Camera,
  MailOpen,
  Users,
  CheckCircle2,
  PartyPopper
];

export const WeddingJourneySection: React.FC = () => {
  return (
    <section
      id="how-it-works"
      className="py-16 md:py-24 lg:py-[112px] bg-[#F8EEF0] border-y border-[#E8D8B8]"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-14">
        {/* Section Heading */}
        <div className="max-w-3xl mx-auto text-center space-y-4">
          <p className="text-[12px] sm:text-[13px] font-medium tracking-[0.2em] uppercase text-[#C9A227]">
            How It Works
          </p>
          <h2 className="font-serif font-medium text-[#5B0F2B] text-[30px] md:text-[44px] leading-[1.15] tracking-[-0.01em]">
            Your Complete Wedding Journey, Step by Step
          </h2>
          <p className="text-[16px] sm:text-[17px] text-[#2B1B22]/80 max-w-2xl mx-auto">
            Ten thoughtfully connected milestones guided seamlessly inside the Alayam Weddings app—from first discovery to your celebration day.
          </p>
        </div>

        {/* Desktop: Horizontal Connected Timeline (2 clean rows of 5 connected by gold lines) */}
        <div className="hidden lg:block space-y-12">
          {/* Row 1: Steps 01 - 05 */}
          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute top-7 left-10 right-10 h-px bg-[#C9A227]/65"
            />
            <div className="grid grid-cols-5 gap-6 relative z-10">
              {WEDDING_JOURNEY_STEPS.slice(0, 5).map((step, index) => {
                const Icon = STEP_ICONS[index];
                return (
                  <div key={step.id} className="flex flex-col items-center text-center group">
                    <div className="w-14 h-14 rounded-full bg-[#FFFDF7] border border-[#C9A227] flex items-center justify-center text-[#5B0F2B] card-shadow transition-transform duration-200 group-hover:-translate-y-0.5">
                      <Icon className="w-5 h-5" strokeWidth={1.6} />
                    </div>
                    <div className="mt-4 space-y-1.5 px-2">
                      <div className="text-[12px] font-medium tracking-[0.14em] text-[#C9A227] tabular-nums">
                        {step.number}
                      </div>
                      <h3 className="font-serif text-[20px] font-medium text-[#5B0F2B] leading-snug">
                        {step.title}
                      </h3>
                      <p className="text-[14px] text-[#2B1B22]/75">
                        {step.shortDesc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Subtle Gold Flow Bridge */}
          <div className="flex items-center justify-center gap-3 text-[12px] tracking-[0.16em] uppercase text-[#5B0F2B]/70">
            <span className="h-px w-24 bg-[#C9A227]/50" />
            <span className="inline-flex items-center gap-1.5">
              <span>Seamless Transition</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#C9A227]" />
            </span>
            <span className="h-px w-24 bg-[#C9A227]/50" />
          </div>

          {/* Row 2: Steps 06 - 10 */}
          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute top-7 left-10 right-10 h-px bg-[#C9A227]/65"
            />
            <div className="grid grid-cols-5 gap-6 relative z-10">
              {WEDDING_JOURNEY_STEPS.slice(5, 10).map((step, idx) => {
                const Icon = STEP_ICONS[idx + 5];
                return (
                  <div key={step.id} className="flex flex-col items-center text-center group">
                    <div
                      className={`w-14 h-14 rounded-full border flex items-center justify-center card-shadow transition-transform duration-200 group-hover:-translate-y-0.5 ${
                        idx === 4
                          ? 'bg-[#5B0F2B] border-[#C9A227] text-[#C9A227]'
                          : 'bg-[#FFFDF7] border-[#C9A227] text-[#5B0F2B]'
                      }`}
                    >
                      <Icon className="w-5 h-5" strokeWidth={1.6} />
                    </div>
                    <div className="mt-4 space-y-1.5 px-2">
                      <div className="text-[12px] font-medium tracking-[0.14em] text-[#C9A227] tabular-nums">
                        {step.number}
                      </div>
                      <h3 className="font-serif text-[20px] font-medium text-[#5B0F2B] leading-snug">
                        {step.title}
                      </h3>
                      <p className="text-[14px] text-[#2B1B22]/75">
                        {step.shortDesc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Tablet & Mobile: Vertical Connected Timeline */}
        <div className="lg:hidden relative max-w-xl mx-auto">
          <div
            aria-hidden="true"
            className="absolute top-5 bottom-5 left-6 w-px bg-[#C9A227]/70"
          />
          <div className="space-y-6">
            {WEDDING_JOURNEY_STEPS.map((step, index) => {
              const Icon = STEP_ICONS[index];
              const isLast = index === WEDDING_JOURNEY_STEPS.length - 1;
              return (
                <div key={step.id} className="relative flex items-start gap-5">
                  <div
                    className={`relative z-10 w-12 h-12 rounded-full border flex items-center justify-center shrink-0 ${
                      isLast
                        ? 'bg-[#5B0F2B] border-[#C9A227] text-[#C9A227]'
                        : 'bg-[#FFFDF7] border-[#C9A227] text-[#5B0F2B]'
                    }`}
                  >
                    <Icon className="w-5 h-5" strokeWidth={1.6} />
                  </div>
                  <div className="pt-1 space-y-0.5">
                    <div className="text-[12px] font-medium tracking-[0.14em] text-[#C9A227] tabular-nums">
                      Step {step.number}
                    </div>
                    <h3 className="font-serif text-[21px] font-medium text-[#5B0F2B] leading-snug">
                      {step.title}
                    </h3>
                    <p className="text-[15px] text-[#2B1B22]/75">{step.shortDesc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
