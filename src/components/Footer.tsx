import React from 'react';
import { Mail, Phone, MapPin, ArrowUp } from 'lucide-react';
import { AlayamLogo } from './AlayamLogo';
import { GooglePlayIcon, AppleIcon } from './AppStoreIcons';
import { PLAY_STORE_URL } from '../data/alayamData';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      id="contact"
      className="bg-[#5B0F2B] text-[#FFFDF7] border-t border-[#C9A227]/40 pt-20 pb-12"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-14">
        {/* Final Call to Action Banner inside Deep Maroon Footer */}
        <div className="pb-14 border-b border-[#E8D8B8]/20 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl space-y-3">
            <p className="text-[12px] tracking-[0.2em] uppercase text-[#C9A227]">
              Plan Effortlessly With Alayam
            </p>
            <h2 className="font-serif text-[30px] sm:text-[38px] font-medium text-[#FFFDF7] leading-[1.15]">
              Your Entire Wedding. One Beautiful App.
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 shrink-0">
            <a
              href={PLAY_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="px-7 py-3.5 text-[15px] font-semibold text-[#5B0F2B] bg-[#C9A227] hover:bg-[#d8b33b] rounded-[8px] transition-colors inline-flex items-center gap-2.5 whitespace-nowrap"
            >
              <GooglePlayIcon className="w-4 h-4" />
              <span>Download the App</span>
            </a>

            <span className="inline-flex items-center gap-2 text-[14px] text-[#E8D8B8] px-1">
              <AppleIcon className="w-4 h-4 text-[#C9A227]" />
              <span>iOS — Coming Soon</span>
            </span>
          </div>
        </div>

        {/* Footer Columns */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-5">
            <a href="#home" aria-label="Alayam Weddings Home">
              <AlayamLogo variant="dark" />
            </a>

            <p className="text-[15px] text-[#F8EEF0]/85 leading-[1.7] max-w-md">
              Alayam Weddings Pvt. Ltd. is a luxury Indian wedding technology brand bringing curated venues, assisted visits, AI decor previews, trusted wedding services, digital invitations for guests, and RSVPs together in one elegant mobile application.
            </p>

            <div className="text-[13px] text-[#E8D8B8]">
              Bengaluru, Karnataka · Expanding across South India
            </div>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3 space-y-4">
            <h3 className="font-serif text-[20px] font-medium text-[#C9A227]">
              Explore
            </h3>
            <ul className="space-y-2.5 text-[15px] text-[#F8EEF0]/85">
              <li>
                <a href="#home" className="hover:text-[#C9A227] transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-[#C9A227] transition-colors">
                  About Alayam
                </a>
              </li>
              <li>
                <a href="#how-it-works" className="hover:text-[#C9A227] transition-colors">
                  How It Works
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#C9A227] transition-colors">
                  Wedding Services
                </a>
              </li>
              <li>
                <a href="#app-features" className="hover:text-[#C9A227] transition-colors">
                  App Features
                </a>
              </li>
              <li>
                <a href="#stories" className="hover:text-[#C9A227] transition-colors">
                  Couple Stories
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div className="md:col-span-4 space-y-4">
            <h3 className="font-serif text-[20px] font-medium text-[#C9A227]">
              Contact Us
            </h3>
            <ul className="space-y-3.5 text-[15px] text-[#F8EEF0]/85">
              <li>
                <a
                  href="mailto:admin@alayamweddings.in"
                  className="hover:text-[#C9A227] transition-colors inline-flex items-center gap-2.5"
                >
                  <Mail className="w-4 h-4 text-[#C9A227] shrink-0" />
                  <span>admin@alayamweddings.in</span>
                </a>
              </li>
              <li>
                <a
                  href="tel:+919741885957"
                  className="hover:text-[#C9A227] transition-colors inline-flex items-center gap-2.5"
                >
                  <Phone className="w-4 h-4 text-[#C9A227] shrink-0" />
                  <span>+91 97418 85957</span>
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-[#E8D8B8]/90">
                <MapPin className="w-4 h-4 text-[#C9A227] shrink-0 mt-1" />
                <span>Indiranagar &amp; Jayamahal, Bengaluru, Karnataka</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Back to Top */}
        <div className="pt-8 border-t border-[#E8D8B8]/20 flex flex-col sm:flex-row items-center justify-between gap-4 text-[13px] text-[#E8D8B8]/80">
          <span>
            © {new Date().getFullYear()} Alayam Weddings Pvt. Ltd. All rights reserved.
          </span>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 text-[#FFFDF7] hover:text-[#C9A227] transition-colors cursor-pointer"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-4 h-4 text-[#C9A227]" />
          </button>
        </div>
      </div>
    </footer>
  );
};
