import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import PropertyCard from './PropertyCard';

export default function PropertyCarouselSection({ heading, properties = [] }) {
  const scrollRef = useRef(null);

  if (!properties || properties.length === 0) return null;

  const scrollByCard = (direction) => {
    if (!scrollRef.current) return;
    const offset = direction === 'left' ? -340 : 340;
    scrollRef.current.scrollBy({ left: offset, behavior: 'smooth' });
  };

  return (
    <section className="bg-white p-6 sm:p-8 rounded-2xl border border-[#E6E1D6] shadow-subtle space-y-5">
      <div className="flex items-center justify-between gap-4 pb-3 border-b border-[#F0EBE1]">
        <h2 className="text-xl font-serif font-bold text-[#181B22] tracking-tight">
          {heading}
        </h2>

        {properties.length > 1 && (
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => scrollByCard('left')}
              aria-label="Previous projects"
              className="w-8 h-8 rounded-full border border-[#E6E1D6] bg-[#FAF9F6] hover:border-[#A88548] text-[#181B22] hover:text-[#7D5D2A] flex items-center justify-center transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard('right')}
              aria-label="Next projects"
              className="w-8 h-8 rounded-full border border-[#E6E1D6] bg-[#FAF9F6] hover:border-[#A88548] text-[#181B22] hover:text-[#7D5D2A] flex items-center justify-center transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      <div
        ref={scrollRef}
        className="flex gap-5 overflow-x-auto no-scrollbar scroll-smooth pb-1"
      >
        {properties.map((item) => (
          <div key={item.id || item.slug} className="w-[290px] sm:w-[320px] shrink-0">
            <PropertyCard property={item} />
          </div>
        ))}
      </div>
    </section>
  );
}
