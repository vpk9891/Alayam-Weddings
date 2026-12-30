import React from 'react';
import { COUPLE_STORIES } from '../data/alayamData';

export const TestimonialsSection: React.FC = () => {
  return (
    <section id="stories" className="py-16 md:py-24 lg:py-[112px] bg-[#FFFDF7]">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-14">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-4">
          <p className="text-[12px] sm:text-[13px] font-medium tracking-[0.2em] uppercase text-[#C9A227]">
            Real Couple Stories
          </p>
          <h2 className="font-serif font-medium text-[#5B0F2B] text-[30px] md:text-[44px] leading-[1.15] tracking-[-0.01em]">
            Recent Bengaluru Weddings Planned on Alayam
          </h2>
          <p className="text-[16px] sm:text-[17px] text-[#2B1B22]/80">
            Hear how couples and families brought their venues, decor, digital guest invitations, and RSVPs together effortlessly through the Alayam Weddings app.
          </p>
        </div>

        {/* 3-Column Editorial Story Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7 lg:gap-8">
          {COUPLE_STORIES.map((story) => (
            <article
              key={story.couple}
              className="flex flex-col bg-white rounded-[16px] overflow-hidden border border-[#E8D8B8] card-shadow"
            >
              <div className="relative aspect-4/3 overflow-hidden bg-[#F8EEF0]">
                <img
                  src={story.image}
                  alt={`${story.couple} wedding at ${story.venue}`}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2B1B22]/65 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-5 right-5 text-[#FFFDF7]">
                  <div className="text-[12px] text-[#E8D8B8]">{story.area}</div>
                  <div className="font-serif text-[20px] font-medium leading-snug">
                    {story.venue}
                  </div>
                </div>
              </div>

              <div className="flex-1 p-6 sm:p-7 flex flex-col justify-between gap-6">
                <p className="font-editorial italic text-[21px] sm:text-[22px] text-[#2B1B22] leading-[1.5]">
                  “{story.quote}”
                </p>

                <div className="pt-4 border-t border-[#E8D8B8] space-y-1">
                  <div className="font-serif text-[19px] font-semibold text-[#5B0F2B]">
                    {story.couple}
                  </div>
                  <div className="text-[13px] text-[#2B1B22]/75">
                    {story.guests}
                    <span aria-hidden="true" className="mx-2 text-[#C9A227]">
                      ·
                    </span>
                    {story.date}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
