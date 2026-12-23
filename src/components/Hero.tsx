import React, { useEffect, useRef, useState } from 'react';
import { HERO_KEYCAPS } from '../data/catalog';
import type { AnglePhotos, HeroFloatingKeycap } from '../types/kaps';

type AngleKey = keyof AnglePhotos;

const ANGLE_DEFS: { k: AngleKey; x: number; y: number }[] = [
  { k: 'c', x: 0, y: 0 },
  { k: 'l', x: -1, y: 0 },
  { k: 'r', x: 1, y: 0 },
  { k: 'u', x: 0, y: 1 },
  { k: 'd', x: 0, y: -1 },
];

// Override posisi agar membentuk lingkar luas seperti referensi MacBook Pro 16"
const ARC_POSITIONS = [
  'top-3 left-[18%] -rotate-12',
  'top-3 right-[18%] rotate-12',
  'top-[34%] left-[5%] -rotate-12',
  'top-[34%] right-[5%] rotate-12',
  'bottom-[18%] left-[7%] -rotate-12',
  'bottom-[18%] right-[7%] rotate-12',
  'bottom-1 left-[22%] -rotate-12',
  'bottom-1 right-[22%] rotate-12',
];

const clamp = (v: number) => Math.max(-1, Math.min(1, v));

const FloatingKeycap360: React.FC<{
  item: HeroFloatingKeycap;
  index: number;
}> = ({ item, index }) => {
  const target = useRef({ x: 0, y: 0 }); // tiap keycap punya target sendiri
  const [hover, setHover] = useState(false);

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    target.current = {
      x: clamp(-((e.clientX - r.left) / r.width - 0.5) * 2.4),
      y: clamp(((e.clientY - r.top) / r.height - 0.5) * 2.4),
    };
    setHover(true);
  };

  const onLeave = () => {
    target.current = { x: 0, y: 0 };
    setHover(false);
  };

  const [pos, setPos] = useState({ x: 0, y: 0 });

  // Gerak halus menuju posisi kursor (12% tiap frame)
  useEffect(() => {
    let raf = 0;
    let x = 0;
    let y = 0;
    const loop = () => {
      const t = target.current;
      if (Math.abs(t.x - x) > 0.004 || Math.abs(t.y - y) > 0.004) {
        x += (t.x - x) * 0.12;
        y += (t.y - y) * 0.12;
        setPos({ x, y });
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  const fromLeft = index % 2 === 0; // urutan ARC_POSITIONS: genap = kiri, ganjil = kanan

  // Sudut kosong otomatis memakai foto terdekat
  const available = ANGLE_DEFS.filter((d) => item.angles[d.k]);
  let active: AngleKey = 'c';
  let best = Infinity;
  for (const d of available) {
    const dist = Math.hypot(pos.x - d.x, pos.y - d.y);
    if (dist < best) {
      best = dist;
      active = d.k;
    }
  }

  return (
    <div
      className={`hidden md:block absolute w-28 lg:w-32 aspect-square select-none z-20 ${ARC_POSITIONS[index] ?? item.positionClass}`}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
    >
      {/* Animasi masuk saat halaman dibuka */}
      <div
        className="w-full h-full"
        style={{
          perspective: '600px',
          animation: `${fromLeft ? 'kap-from-left' : 'kap-from-right'} 1.1s cubic-bezier(0.22, 1.2, 0.36, 1) ${0.15 + Math.floor(index / 2) * 0.15}s both`,
        }}
      >
      {/* Miring + bergeser mengikuti kursor */}
      <div
        className="relative w-full h-full will-change-transform transition-transform duration-100"
        style={{
          transform: `translate(${(-pos.x * 18).toFixed(1)}px, ${(pos.y * 14).toFixed(1)}px) rotateY(${(-pos.x * 35).toFixed(1)}deg) rotateX(${(-pos.y * 28).toFixed(1)}deg) scale(${hover ? 1.15 : 1})`,
        }}
      >
        {/* Semua foto ditumpuk, hanya yang aktif terlihat (fade 0,18 detik) */}
        {available.map((d) => (
          <img
            key={d.k}
            src={item.angles[d.k]}
            alt={d.k === 'c' ? item.name : ''}
            draggable={false}
            className={`absolute inset-0 w-full h-full object-contain pointer-events-none drop-shadow-[0_16px_22px_rgba(15,23,42,0.14)] transition-opacity duration-[180ms] ${
              d.k === active ? 'opacity-100' : 'opacity-0'
            }`}
          />
        ))}
      </div>
      </div>
    </div>
  );
};

const ENTRANCE_CSS = `
@keyframes kap-from-left { from { transform: translateX(-60vw) rotate(-180deg); opacity: 0; } to { transform: none; opacity: 1; } }
@keyframes kap-from-right { from { transform: translateX(60vw) rotate(180deg); opacity: 0; } to { transform: none; opacity: 1; } }
`;

export const Hero: React.FC = () => {
  return (
  <section
    id="top"
    className="relative w-full max-w-360 mx-auto px-4 sm:px-6 py-16 sm:py-20 md:py-28 min-h-120 sm:min-h-140 md:min-h-155 flex items-center justify-center overflow-x-clip"
  >
    <style>{ENTRANCE_CSS}</style>
    {HERO_KEYCAPS.map((item, idx) => (
      <FloatingKeycap360 key={item.id} item={item} index={idx} />
    ))}

    <div className="relative z-10 max-w-3xl mx-auto text-center px-1 sm:px-4">
      <h1 className="text-3xl min-[380px]:text-4xl sm:text-5xl lg:text-[54px] font-black tracking-tight text-neutral-950 leading-[1.12]">
        Little Caps, Big Hugs.
        <span className="block text-[#E11D62] mt-1.5">
          Made for cozy daily clicks.
        </span>
      </h1>
      <p className="mt-5 max-w-xl mx-auto text-sm sm:text-[15px] text-neutral-700 leading-relaxed">
        Koleksi artisan keycap dan deskmat KAPS.ID diracik handmade dengan detail glossy
        yang nyaman ditekan—kompatibel stem MX, anti bikin bosan ngetik.
      </p>

      <div className="mt-8 flex flex-col min-[420px]:flex-row flex-wrap items-stretch min-[420px]:items-center justify-center gap-3 sm:gap-4">
        <a
          href="#collection"
          className="w-full min-[420px]:w-auto min-w-47.5 px-6 py-3 rounded-md bg-[#FF6B9D] text-white text-sm font-semibold shadow-[0_6px_16px_rgba(255,107,157,0.35)] hover:bg-[#E11D62] transition"
        >
          Shop the collection &#8599;
        </a>
        <a
          href="#simulation"
          className="w-full min-[420px]:w-auto min-w-47.5 px-6 py-3 rounded-md bg-[#FFE4EE] text-neutral-900 text-sm font-semibold border border-pink-200/80 hover:bg-pink-200/70 transition"
        >
          try the simulation &#8595;
        </a>
      </div>
    </div>
  </section>
  );
};