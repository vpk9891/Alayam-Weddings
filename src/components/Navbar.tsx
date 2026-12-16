import React, { useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { WEB_APP_URL } from '../data/alayamData';

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full bg-[#FBF8F3]/95 backdrop-blur-md border-b border-[#E7DCCB]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="/"
          className="font-serif text-xl sm:text-2xl font-semibold tracking-tight text-[#231A16] hover:text-[#5A182E] transition-colors whitespace-nowrap shrink-0"
        >
          Alayam Weddings
        </a>

        {/* Zone 2: 4 concise single-line navigation links */}
        <nav className="hidden lg:flex items-center gap-8 text-sm font-medium text-[#4A3B33]">
          <a
            href="#how-it-works"
            className="hover:text-[#5A182E] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            How It Works
          </a>
          <a
            href="#app-walkthrough"
            className="hover:text-[#5A182E] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            App Preview
          </a>
          <a
            href="#why-alayam"
            className="hover:text-[#5A182E] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Why Alayam
          </a>
          <a
            href="#south-india"
            className="hover:text-[#5A182E] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            South India
          </a>
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={WEB_APP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold tracking-wide text-[#FFFDF9] bg-[#5A182E] hover:bg-[#451122] rounded-md transition-colors whitespace-nowrap shrink-0 shadow-sm"
          >
            <span>Launch Web App</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#D8B06B]" />
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2.5 min-w-[44px] min-h-[44px] flex items-center justify-center text-[#231A16] hover:text-[#5A182E] transition-colors cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#FBF8F3] border-b border-[#E7DCCB] px-6 py-5 space-y-4">
          <nav className="flex flex-col space-y-3 text-sm font-medium text-[#4A3B33]">
            <a
              href="#how-it-works"
              onClick={() => setMobileMenuOpen(false)}
              className="py-1.5 hover:text-[#5A182E]"
            >
              How It Works
            </a>
            <a
              href="#app-walkthrough"
              onClick={() => setMobileMenuOpen(false)}
              className="py-1.5 hover:text-[#5A182E]"
            >
              App Preview
            </a>
            <a
              href="#why-alayam"
              onClick={() => setMobileMenuOpen(false)}
              className="py-1.5 hover:text-[#5A182E]"
            >
              Why Alayam
            </a>
            <a
              href="#south-india"
              onClick={() => setMobileMenuOpen(false)}
              className="py-1.5 hover:text-[#5A182E]"
            >
              South India
            </a>
          </nav>

          <a
            href={WEB_APP_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMobileMenuOpen(false)}
            className="w-full py-3 px-4 text-center text-xs font-semibold tracking-wide text-[#FFFDF9] bg-[#5A182E] hover:bg-[#451122] rounded-md flex items-center justify-center gap-2"
          >
            <span>Plan & Book Your Wedding on the App</span>
            <ArrowUpRight className="w-4 h-4 text-[#D8B06B]" />
          </a>
        </div>
      )}
    </header>
  );
};
