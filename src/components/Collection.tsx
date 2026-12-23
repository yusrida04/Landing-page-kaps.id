import React, { useEffect, useMemo, useRef, useState } from 'react';
import { CATALOG_ITEMS } from '../data/catalog';
import type { ProductCategory } from '../types/kaps';

type Item = (typeof CATALOG_ITEMS)[number];

// ---- Pengaturan (ubah di sini) ----
const STAGE_H = 'md:h-[min(60vh,34rem)]'; // tinggi kolom berjalan
const STAGE_W = 'max-w-[min(100%,60vh,34rem)]'; // ukuran gambar besar (samakan dengan STAGE_H)
const SPEED = 40; // kecepatan jalan otomatis (px per detik)

interface ColumnProps {
  items: Item[];
  direction: 'up' | 'down';
  selectedId: string;
  onSelect: (id: string) => void;
}

const MarqueeColumn: React.FC<ColumnProps> = ({ items, direction, selectedId, onSelect }) => {
  // Kalau produknya sedikit, diulang supaya kolom tetap bisa di-scroll
  const times = Math.ceil(6 / items.length);
  const list = Array.from({ length: times }, () => items).flat();

  const colRef = useRef<HTMLDivElement | null>(null);
  const paused = useRef(false);

  // Sambungkan ujung ke ujung supaya scroll tidak pernah mentok
  const wrap = () => {
    const el = colRef.current;
    if (!el) return;
    const half = el.scrollHeight / 2;
    if (el.scrollTop < 1) el.scrollTop += half;
    else if (el.scrollTop > half + 1) el.scrollTop -= half;
  };

  useEffect(() => {
    const el = colRef.current;
    if (!el) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0;
    let last = performance.now();
    let pos = el.scrollTop;
    const tick = (now: number) => {
      const dt = Math.min(now - last, 50) / 1000;
      last = now;
      if (!paused.current && !still) {
        if (Math.abs(el.scrollTop - pos) > 2) pos = el.scrollTop; // habis di-scroll manual
        pos += (direction === 'up' ? 1 : -1) * SPEED * dt;
        const half = el.scrollHeight / 2;
        if (pos < 1) pos += half;
        else if (pos > half + 1) pos -= half;
        el.scrollTop = pos;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [direction]);

  return (
    <div
      ref={colRef}
      onScroll={wrap}
      onPointerEnter={() => (paused.current = true)}
      onPointerLeave={() => (paused.current = false)}
      className={`hidden md:block md:col-span-2 overflow-y-auto overscroll-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${STAGE_H}`}
    >
      <div>
        {/* Daftar digandakan supaya putarannya tidak putus */}
        {[...list, ...list].map((it, i) => (
          <div key={`${it.id}-${i}`} className="pb-3">
            <button
              type="button"
              onClick={() => onSelect(it.id)}
              aria-label={`Pilih ${it.name}`}
              tabIndex={i < items.length ? 0 : -1}
              className={`block w-full max-w-32 mx-auto aspect-square rounded-lg overflow-hidden bg-neutral-200 border-2 transition ${
                selectedId === it.id ? 'border-[#FF6B9D]' : 'border-transparent hover:border-[#FF6B9D]'
              }`}
            >
              <img src={it.image} alt={it.name} className="w-full h-full object-cover" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export const Collection: React.FC = () => {
  const [category, setCategory] = useState<ProductCategory>('KeyCap');
  const items = useMemo(
    () => CATALOG_ITEMS.filter((it) => it.category === category),
    [category]
  );
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const featured = items.find((it) => it.id === selectedId) ?? items[0];

  return (
    <section id="collection" className="w-full px-4 sm:px-8 lg:px-[106px] py-10 scroll-mt-20">
      <div className="text-center mb-4 px-2">
        <p className="text-xs font-medium text-neutral-500">collection</p>
        <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-[#E11D62]">
          Curated Moods &amp; Desk Pairings
        </h2>
      </div>

      <div className="flex gap-3 border-b border-pink-200 pb-3 mb-5">
        {(['KeyCap', 'MousePad'] as ProductCategory[]).map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => {
              setCategory(tab);
              setSelectedId(null);
            }}
            className={`flex-1 sm:flex-none px-5 sm:px-8 py-2 rounded-md text-sm font-semibold transition ${
              category === tab
                ? 'bg-[#FF6B9D] text-white shadow-sm'
                : 'bg-pink-100 text-[#E11D62] hover:bg-pink-200'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {featured && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 items-start">
            <MarqueeColumn
              key={`l-${category}`}
              items={items}
              direction="down"
              selectedId={featured.id}
              onSelect={setSelectedId}
            />

            <div className="col-span-1 md:col-span-8 flex flex-col items-center">
              <div className={`w-full ${STAGE_W} aspect-square rounded-xl overflow-hidden`}>
                <img
                  src={featured.image}
                  alt={featured.name}
                  className="w-full h-full object-contain"
                />
              </div>
              <p className="mt-3 text-sm font-medium text-neutral-800">{featured.name}</p>
              <p className="text-base font-extrabold text-neutral-950">{featured.price}</p>
            </div>

            <MarqueeColumn
              key={`r-${category}`}
              items={[...items].reverse()}
              direction="up"
              selectedId={featured.id}
              onSelect={setSelectedId}
            />
          </div>

          {/* HP: geser ke samping */}
          <div className="md:hidden mt-4 flex gap-3 overflow-x-auto pb-2">
            {items.map((it) => (
              <button
                key={it.id}
                type="button"
                onClick={() => setSelectedId(it.id)}
                aria-label={`Pilih ${it.name}`}
                className={`shrink-0 w-16 aspect-square rounded-lg overflow-hidden bg-neutral-200 border-2 transition ${
                  featured.id === it.id ? 'border-[#FF6B9D]' : 'border-transparent'
                }`}
              >
                <img src={it.image} alt={it.name} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </>
      )}
    </section>
  );
};