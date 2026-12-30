import React from 'react';
import { motion } from 'motion/react';
import {
  MapPin,
  CalendarDays,
  Sparkles,
  MailOpen,
  CheckCircle2,
  Home,
  Search,
  Heart,
  Users
} from 'lucide-react';
import { HERO_IMAGE, PLAY_STORE_URL, WEDDING_SERVICES } from '../data/alayamData';
import { GooglePlayIcon, AppleIcon } from './AppStoreIcons';

export const Hero: React.FC = () => {
  const featuredVenueImg = WEDDING_SERVICES[0].image;
  const decorImg = WEDDING_SERVICES[3].image;

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#2B1B22] min-h-[760px] lg:min-h-[820px] flex items-center"
    >
      {/* Full-bleed Luxury Indian Wedding Photography Background */}
      <img
        src={HERO_IMAGE}
        alt="Grand South Indian heritage palace wedding ceremony at golden hour"
        className="absolute inset-0 w-full h-full object-cover object-center"
        referrerPolicy="no-referrer"
      />
      {/* Rich Maroon & Charcoal Editorial Scrim for high-contrast legibility */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#2B1B22]/90 via-[#5B0F2B]/72 to-[#2B1B22]/60" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#2B1B22]/70 via-transparent to-[#2B1B22]/30" />

      <div className="relative z-10 max-w-[1440px] mx-auto w-full px-5 sm:px-8 lg:px-12 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left: Hero Editorial Headline & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-7 text-center lg:text-left"
          >
            <p className="text-[12px] sm:text-[13px] font-medium tracking-[0.22em] uppercase text-[#E8D8B8]">
              Bengaluru · Luxury Wedding Technology
            </p>

            <h1 className="font-serif font-semibold text-[#FFFDF7] text-[38px] sm:text-[50px] lg:text-[64px] leading-[1.08] tracking-[-0.015em]">
              Your Entire Wedding. One Beautiful App.
            </h1>

            <p className="font-editorial text-[21px] sm:text-[24px] leading-[1.45] text-[#F8EEF0] max-w-2xl mx-auto lg:mx-0">
              From booking your dream venue to sending digital invitations to guests and tracking RSVPs, plan your complete wedding effortlessly with Alayam Weddings.
            </p>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <a
                href={PLAY_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-8 py-4 text-[15px] font-medium text-[#FFFDF7] bg-[#5B0F2B] hover:bg-[#430A1F] border border-[#C9A227]/60 rounded-[8px] transition-colors inline-flex items-center justify-center gap-2.5 whitespace-nowrap shadow-md"
              >
                <GooglePlayIcon className="w-4 h-4 text-[#C9A227]" />
                <span>Download the App</span>
              </a>

              <a
                href="#how-it-works"
                className="w-full sm:w-auto px-8 py-4 text-[15px] font-semibold text-[#5B0F2B] bg-[#C9A227] hover:bg-[#d8b33b] rounded-[8px] transition-colors inline-flex items-center justify-center whitespace-nowrap shadow-md"
              >
                Explore How It Works
              </a>
            </div>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-5 gap-y-2 text-[13px] text-[#E8D8B8]">
              <span>Available on Google Play for Android</span>
              <span aria-hidden="true" className="text-[#C9A227]">
                ·
              </span>
              <span className="inline-flex items-center gap-1.5">
                <AppleIcon className="w-3.5 h-3.5 text-[#E8D8B8]" />
                <span>iOS — Coming Soon</span>
              </span>
            </div>
          </motion.div>

          {/* Right: Realistic Smartphone Mockup of the Alayam Weddings App */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative w-[300px] sm:w-[320px] rounded-[42px] bg-[#1E1217] p-3 border-[3px] border-[#C9A227]/55 phone-shadow">
              {/* Dynamic Notch */}
              <div className="absolute top-3 left-1/2 -translate-x-1/2 w-24 h-5 bg-[#1E1217] rounded-b-2xl z-20" />

              {/* Screen Surface */}
              <div className="relative bg-[#FFFDF7] rounded-[32px] overflow-hidden text-[#2B1B22]">
                {/* App Top Bar */}
                <div className="pt-8 pb-3 px-4 bg-[#5B0F2B] text-[#FFFDF7]">
                  <div className="flex items-center justify-between text-[11px] text-[#E8D8B8] mb-2">
                    <span>9:41</span>
                    <span className="tracking-wide">Alayam Weddings</span>
                    <span>Bengaluru</span>
                  </div>
                  <div className="font-serif text-[18px] leading-snug">
                    Namaskara, Ananya &amp; Rohit
                  </div>
                  <div className="text-[11px] text-[#E8D8B8] mt-0.5">
                    Muhurtham in 94 days · 320 Guests
                  </div>
                </div>

                {/* App Body */}
                <div className="p-3.5 space-y-3 bg-[#FFFDF7]">
                  {/* Shortlisted Venue Preview Card */}
                  <div className="rounded-xl overflow-hidden border border-[#E8D8B8] bg-white">
                    <div className="relative h-24">
                      <img
                        src={featuredVenueImg}
                        alt="The Royal Pavilion Bengaluru inside the Alayam app"
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                      <div className="absolute bottom-2 left-2.5 right-2.5 text-white">
                        <div className="text-[10px] text-[#E8D8B8]">Featured Venue</div>
                        <div className="font-serif text-[13px] font-medium leading-tight">
                          The Royal Pavilion
                        </div>
                      </div>
                    </div>
                    <div className="px-2.5 py-2 flex items-center justify-between text-[11px]">
                      <span className="inline-flex items-center gap-1 text-[#2B1B22]/80">
                        <MapPin className="w-3 h-3 text-[#C9A227]" />
                        Palace Grounds
                      </span>
                      <span className="font-semibold text-[#5B0F2B]">Visit Scheduled</span>
                    </div>
                  </div>

                  {/* Quick App Feature Grid */}
                  <div className="grid grid-cols-2 gap-2 text-[11px]">
                    <div className="p-2.5 rounded-xl bg-[#F8EEF0] border border-[#E8D8B8]/70 space-y-1">
                      <Sparkles className="w-3.5 h-3.5 text-[#5B0F2B]" />
                      <div className="font-semibold text-[#5B0F2B]">AI Decor</div>
                      <div className="text-[10px] text-[#2B1B22]/70">Preview themes</div>
                    </div>
                    <div className="p-2.5 rounded-xl bg-[#F8EEF0] border border-[#E8D8B8]/70 space-y-1">
                      <CalendarDays className="w-3.5 h-3.5 text-[#5B0F2B]" />
                      <div className="font-semibold text-[#5B0F2B]">Site Visit</div>
                      <div className="text-[10px] text-[#2B1B22]/70">Sat · 11:00 AM</div>
                    </div>
                    <div className="p-2.5 rounded-xl bg-white border border-[#E8D8B8] space-y-1">
                      <MailOpen className="w-3.5 h-3.5 text-[#C9A227]" />
                      <div className="font-semibold text-[#2B1B22]">Digital Invites</div>
                      <div className="text-[10px] text-[#2B1B22]/70">Sent to 320 guests</div>
                    </div>
                    <div className="p-2.5 rounded-xl bg-white border border-[#E8D8B8] space-y-1">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#5B0F2B]" />
                      <div className="font-semibold text-[#2B1B22]">RSVP Status</div>
                      <div className="text-[10px] text-[#2B1B22]/70">248 confirmed</div>
                    </div>
                  </div>

                  {/* Mini AI Decor Strip */}
                  <div className="flex items-center gap-2.5 p-2 rounded-xl border border-[#E8D8B8] bg-white">
                    <img
                      src={decorImg}
                      alt="Temple marigold decor theme preview"
                      className="w-11 h-11 rounded-lg object-cover shrink-0"
                      referrerPolicy="no-referrer"
                    />
                    <div className="min-w-0">
                      <div className="text-[11px] font-semibold text-[#5B0F2B] truncate">
                        Temple Malli &amp; Marigold
                      </div>
                      <div className="text-[10px] text-[#2B1B22]/70 truncate">
                        Saved decor concept · Ready
                      </div>
                    </div>
                  </div>
                </div>

                {/* App Bottom Tab Bar */}
                <div className="px-4 py-2.5 bg-[#FFFDF7] border-t border-[#E8D8B8] flex items-center justify-between text-[10px] text-[#2B1B22]/60">
                  <span className="flex flex-col items-center gap-0.5 text-[#5B0F2B] font-medium">
                    <Home className="w-3.5 h-3.5" />
                    Home
                  </span>
                  <span className="flex flex-col items-center gap-0.5">
                    <Search className="w-3.5 h-3.5" />
                    Venues
                  </span>
                  <span className="flex flex-col items-center gap-0.5">
                    <Heart className="w-3.5 h-3.5" />
                    Decor
                  </span>
                  <span className="flex flex-col items-center gap-0.5">
                    <Users className="w-3.5 h-3.5" />
                    Guests
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
