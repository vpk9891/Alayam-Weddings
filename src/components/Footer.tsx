import React from 'react';
import { Phone, Mail, MapPin, ArrowUpRight, ArrowUp } from 'lucide-react';
import { WEB_APP_URL } from '../data/alayamData';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#F4EDE2] border-t border-[#E7DCCB] text-[#231A16] pt-16 pb-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Summary */}
          <div className="md:col-span-2 space-y-4">
            <a href="/" className="font-serif text-2xl font-semibold text-[#231A16] block">
              Alayam Weddings Pvt. Ltd.
            </a>

            <p className="text-xs sm:text-sm text-[#4A3B33] leading-relaxed max-w-md">
              An all-in-one digital wedding and complete event management platform by Alayam Weddings Pvt. Ltd.—offering curated venues, AI decor previews, itemised upfront pricing, and dedicated in-house execution across Bengaluru and South India.
            </p>

            <a
              href={WEB_APP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs font-semibold text-[#5A182E] hover:underline underline-offset-4"
            >
              <span>Launch app.alayamweddings.in</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Navigation */}
          <div className="space-y-3">
            <div className="text-xs font-semibold text-[#231A16]">Platform</div>
            <ul className="space-y-2 text-xs text-[#4A3B33]">
              <li>
                <a href="#how-it-works" className="hover:text-[#5A182E] transition-colors">
                  How Alayam Works
                </a>
              </li>
              <li>
                <a href="#app-walkthrough" className="hover:text-[#5A182E] transition-colors">
                  Interactive App Walkthrough
                </a>
              </li>
              <li>
                <a href="#why-alayam" className="hover:text-[#5A182E] transition-colors">
                  Alayam vs. Traditional
                </a>
              </li>
              <li>
                <a href="#south-india" className="hover:text-[#5A182E] transition-colors">
                  Bengaluru & South India
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-3">
            <div className="text-xs font-semibold text-[#231A16]">Contact</div>
            <ul className="space-y-2.5 text-xs text-[#4A3B33]">
              <li>
                <a
                  href="mailto:admin@alayamweddings.in"
                  className="hover:text-[#5A182E] transition-colors flex items-center gap-2"
                >
                  <Mail className="w-3.5 h-3.5 text-[#A94F32]" />
                  <span>admin@alayamweddings.in</span>
                </a>
              </li>
              <li>
                <a
                  href="tel:+919741885957"
                  className="hover:text-[#5A182E] transition-colors flex items-center gap-2"
                >
                  <Phone className="w-3.5 h-3.5 text-[#A94F32]" />
                  <span>+91 97418 85957</span>
                </a>
              </li>
              <li>
                <div className="flex items-start gap-2 pt-0.5 text-[#6E5B50]">
                  <MapPin className="w-3.5 h-3.5 text-[#A94F32] shrink-0 mt-0.5" />
                  <span>Indiranagar & Jayamahal, Bengaluru · Expanding across South India</span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal & Back to Top */}
        <div className="pt-8 border-t border-[#E7DCCB] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#6E5B50]">
          <span>© {new Date().getFullYear()} Alayam Weddings Pvt. Ltd. All rights reserved.</span>

          <div className="flex items-center gap-6">
            <a
              href={WEB_APP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#5A182E] transition-colors"
            >
              app.alayamweddings.in
            </a>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={scrollToTop}
              className="flex items-center gap-1 hover:text-[#231A16] transition-colors cursor-pointer"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5 text-[#A94F32]" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
