import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AlayamLogo } from './AlayamLogo';
import { GooglePlayIcon, AppleIcon } from './AppStoreIcons';
import { PLAY_STORE_URL } from '../data/alayamData';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Alayam', href: '#about' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Wedding Services', href: '#services' },
  { label: 'App Features', href: '#app-features' },
  { label: 'Contact', href: '#contact' }
];

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full bg-[#FFFDF7]/95 backdrop-blur-md border-b border-[#E8D8B8]">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 h-20 flex items-center justify-between gap-6">
        {/* Left: Alayam Logo */}
        <a href="#home" className="shrink-0" aria-label="Alayam Weddings Home">
          <AlayamLogo variant="light" />
        </a>

        {/* Center: Clean Editorial Navigation */}
        <nav className="hidden xl:flex items-center gap-7 text-[15px] font-medium text-[#2B1B22]">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-[#5B0F2B] hover:underline decoration-[#C9A227] underline-offset-8 transition-colors whitespace-nowrap shrink-0"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right: Download App CTA + Mobile Hamburger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={PLAY_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 text-[14px] font-medium text-[#FFFDF7] bg-[#5B0F2B] hover:bg-[#430A1F] rounded-[7px] transition-colors whitespace-nowrap shrink-0 shadow-sm"
          >
            <GooglePlayIcon className="w-3.5 h-3.5 text-[#C9A227]" />
            <span>Download App</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="xl:hidden p-2.5 min-w-[44px] min-h-[44px] flex items-center justify-center text-[#5B0F2B] hover:bg-[#F8EEF0] rounded-lg transition-colors cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-[#FFFDF7] border-t border-[#E8D8B8] px-6 py-6 space-y-5 shadow-lg">
          <nav className="flex flex-col space-y-1 text-[16px] font-medium text-[#2B1B22]">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-2.5 border-b border-[#E8D8B8]/50 last:border-b-0 hover:text-[#5B0F2B] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="space-y-3 pt-1">
            <a
              href={PLAY_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full py-3.5 px-5 text-center text-[15px] font-medium text-[#FFFDF7] bg-[#5B0F2B] hover:bg-[#430A1F] rounded-[7px] flex items-center justify-center gap-2.5 transition-colors"
            >
              <GooglePlayIcon className="w-4 h-4 text-[#C9A227]" />
              <span>Download the App</span>
            </a>

            <div className="flex items-center justify-center gap-2 text-[13px] text-[#2B1B22]/75">
              <AppleIcon className="w-3.5 h-3.5 text-[#5B0F2B]" />
              <span>iOS App — Coming Soon</span>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
