import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { SPEC_SLIDES } from '../data/catalog';

const DailySpecs: React.FC = () => {
  const [slideIdx, setSlideIdx] = useState(0);
  const current = SPEC_SLIDES[slideIdx];

  const nextSlide = () => setSlideIdx((prev) => (prev + 1) % SPEC_SLIDES.length);
  const prevSlide = () =>
    setSlideIdx((prev) => (prev - 1 + SPEC_SLIDES.length) % SPEC_SLIDES.length);

  return (
    <section id="specs" className="w-full px-4 sm:px-8 lg:px-26.5 py-12">
      <div className="text-center mb-8">
        <p className="text-xs font-medium text-neutral-500">Crafted For</p>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-[#E11D62]">
          Daily Reliability
        </h2>
        <div className="inline-flex items-center gap-2 mt-2.5 bg-pink-50 px-3 py-1 rounded-full border border-pink-200">
          <button
            type="button"
            onClick={prevSlide}
            className="p-1 text-[#E11D62]"
            aria-label="Slide sebelumnya"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <span className="text-xs font-bold text-[#E11D62] px-1">
            {current.category} Specs ({slideIdx + 1}/{SPEC_SLIDES.length})
          </span>
          <button
            type="button"
            onClick={nextSlide}
            className="p-1 text-[#E11D62]"
            aria-label="Slide berikutnya"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="grid md:grid-cols-12 gap-6 lg:gap-8 items-start">
        <div className="md:col-span-5">
          <div className="aspect-4/3 rounded-xl overflow-hidden border border-pink-100 bg-neutral-100">
            <img
              src={current.image}
              alt={current.category}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="md:col-span-7 divide-y divide-pink-100 border-t border-b border-pink-100">
          {current.points.map((pt, i) => (
            <div key={i} className="py-2.5 text-sm text-neutral-800 flex flex-col sm:flex-row sm:gap-2">
              <span className="font-semibold text-neutral-900 shrink-0">{pt.label}:</span>
              <span className="text-neutral-600">{pt.value}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DailySpecs;