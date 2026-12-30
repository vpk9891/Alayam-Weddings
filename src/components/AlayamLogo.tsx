import React from 'react';

interface AlayamLogoProps {
  variant?: 'light' | 'dark';
  className?: string;
}

export const AlayamLogo: React.FC<AlayamLogoProps> = ({
  variant = 'light',
  className = ''
}) => {
  const isDark = variant === 'dark';

  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 ${className}`}>
      <svg
        width="32"
        height="32"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Minimal heritage temple arch crest in champagne gold */}
        <path
          d="M18 3C11.5 7.5 6 12.2 6 20V31H30V20C30 12.2 24.5 7.5 18 3Z"
          stroke={isDark ? '#E8D8B8' : '#C9A227'}
          strokeWidth="1.5"
          fill={isDark ? 'rgba(201,162,39,0.12)' : 'rgba(91,15,43,0.04)'}
        />
        <path
          d="M18 9C14.2 12 11 15.2 11 20.5V27H25V20.5C25 15.2 21.8 12 18 9Z"
          stroke={isDark ? '#C9A227' : '#5B0F2B'}
          strokeWidth="1.25"
        />
        <circle
          cx="18"
          cy="19"
          r="2.2"
          fill={isDark ? '#C9A227' : '#C9A227'}
        />
        <path
          d="M18 21.5V27"
          stroke={isDark ? '#E8D8B8' : '#5B0F2B'}
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      </svg>

      <span
        className={`font-serif text-[21px] sm:text-[23px] font-semibold tracking-[-0.01em] leading-none ${
          isDark ? 'text-[#FFFDF7]' : 'text-[#5B0F2B]'
        }`}
      >
        Alayam Weddings
      </span>
    </span>
  );
};
