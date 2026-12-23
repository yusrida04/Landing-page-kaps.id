import React from 'react';

export const Navbar: React.FC = () => {
  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-pink-100">
      <div className="max-w-5xl mx-auto px-4 py-3 sm:h-16 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <a href="#top" className="flex items-center gap-2.5 group">
          <div className="w-10 h-10 rounded-xl bg-pink-100 border border-pink-200 flex items-center justify-center text-xs font-black text-[#E11D62] shadow-xs">
            KAPS
          </div>
          <span className="font-extrabold text-sm tracking-tight text-[#E11D62]">
            KAPS.ID
          </span>
        </a>

        <nav className="w-full sm:w-auto flex flex-wrap items-center justify-center sm:justify-end gap-x-4 sm:gap-x-7 gap-y-2 text-xs sm:text-sm font-medium">
          <a href="#collection" className="text-[#E11D62] underline underline-offset-4">
            collection
          </a>
          <a href="#simulation" className="text-sky-500 hover:text-[#E11D62] transition">
            Simulation
          </a>
          <a href="#specs" className="text-neutral-800 hover:text-[#E11D62] transition">
            Specs
          </a>
          <a href="#shop" className="text-neutral-800 hover:text-[#E11D62] transition">
            Shop
          </a>
          <a href="#contact" className="text-emerald-600 hover:text-[#E11D62] transition">
            Contact
          </a>
        </nav>
      </div>
    </header>
  );
};