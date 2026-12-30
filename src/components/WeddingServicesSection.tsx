import React from 'react';
import { ArrowRight } from 'lucide-react';
import { WEDDING_SERVICES, PLAY_STORE_URL } from '../data/alayamData';
import { GooglePlayIcon, AppleIcon } from './AppStoreIcons';

export const WeddingServicesSection: React.FC = () => {
  return (
    <section id="services" className="py-16 md:py-24 lg:py-[112px] bg-[#FFFDF7]">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-14">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-4">
            <p className="text-[12px] sm:text-[13px] font-medium tracking-[0.2em] uppercase text-[#C9A227]">
              Wedding Services
            </p>
            <h2 className="font-serif font-medium text-[#5B0F2B] text-[30px] md:text-[44px] leading-[1.15] tracking-[-0.01em]">
              Every Wedding Service, Curated Inside One App
            </h2>
            <p className="text-[16px] sm:text-[17px] text-[#2B1B22]/80">
              From finding the right courtyard or palace to sending digital invitations to guests and welcoming out-of-town family, every service works in harmony under one roof.
            </p>
          </div>

          <a
            href={PLAY_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[15px] font-semibold text-[#5B0F2B] hover:text-[#430A1F] inline-flex items-center gap-2 border-b border-[#C9A227] pb-1 whitespace-nowrap shrink-0 self-start lg:self-end"
          >
            <span>Explore Services in the App</span>
            <ArrowRight className="w-4 h-4 text-[#C9A227]" />
          </a>
        </div>

        {/* 4-Column Editorial Card Grid (10 Services + Balanced 2-Column CTA Card) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
          {WEDDING_SERVICES.map((service) => (
            <a
              key={service.id}
              href={PLAY_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col bg-white rounded-[14px] overflow-hidden border border-[#E8D8B8] card-shadow transition-transform duration-200 hover:-translate-y-1"
            >
              <div className="relative aspect-4/3 overflow-hidden bg-[#F8EEF0]">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="flex-1 p-5 sm:p-6 flex flex-col justify-between gap-4">
                <div className="space-y-2">
                  <h3 className="font-serif text-[21px] sm:text-[22px] font-medium text-[#5B0F2B] leading-snug">
                    {service.title}
                  </h3>
                  <p className="text-[14px] sm:text-[15px] text-[#2B1B22]/80 leading-[1.6]">
                    {service.description}
                  </p>
                </div>

                <div className="pt-2 border-t border-[#E8D8B8]/60 flex items-center justify-between text-[13px] font-medium text-[#5B0F2B]">
                  <span>Plan in app</span>
                  <ArrowRight className="w-4 h-4 text-[#C9A227] transition-transform duration-200 group-hover:translate-x-1" />
                </div>
              </div>
            </a>
          ))}

          {/* Balanced Wide Slot: Deep Maroon App Call-to-Action Card */}
          <div className="sm:col-span-2 flex flex-col justify-between bg-[#5B0F2B] text-[#FFFDF7] rounded-[14px] border border-[#C9A227]/60 p-7 sm:p-9 luxury-shadow">
            <div className="space-y-4">
              <p className="text-[12px] tracking-[0.2em] uppercase text-[#C9A227]">
                One App Experience
              </p>
              <h3 className="font-serif text-[26px] sm:text-[30px] font-medium text-[#FFFDF7] leading-snug max-w-md">
                Start planning your entire wedding effortlessly today.
              </h3>
              <p className="font-editorial text-[20px] text-[#F8EEF0]/90 leading-relaxed max-w-lg">
                Download Alayam Weddings on Android and bring venues, decor, photography, catering, digital guest invitations, and RSVPs together.
              </p>
            </div>

            <div className="space-y-3 pt-6">
              <a
                href={PLAY_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 px-4 text-[14px] font-semibold text-[#5B0F2B] bg-[#C9A227] hover:bg-[#d8b33b] rounded-[7px] transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap"
              >
                <GooglePlayIcon className="w-4 h-4" />
                <span>Download the App</span>
              </a>

              <div className="flex items-center justify-center gap-1.5 text-[12px] text-[#E8D8B8]">
                <AppleIcon className="w-3.5 h-3.5" />
                <span>iOS — Coming Soon</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
