import React, { useEffect, useRef } from 'react';
import { MARKETPLACE_CARDS } from '../data/catalog';

const POLAROID_STYLES = [
  'rotate-[-8deg] translate-y-6 z-10',
  'rotate-[-4deg] -translate-y-4 z-20',
  'rotate-[4deg] translate-y-8 z-30',
  'rotate-[6deg] -translate-y-6 z-40',
];

// ---- Pengaturan teks (ubah di sini) ----
const VIEW_W = 1440;       // lebar viewBox SVG
const FONT_SIZE = 140;     // makin besar angkanya, makin besar teksnya
const START_X = 1040;      // posisi awal huruf "R" dari "Ready" (kanan layar)
const END_MARGIN = 1040;   // jarak "Home?" dari tepi kanan saat sudah sampai
const TRAVEL = 0.6;        // jarak scroll (dalam tinggi layar) dari "Ready" sampai "Home?" sampai.
                           // Makin kecil = teks selesai lebih cepat
const NAV_H = 90;          // tinggi navbar (px). Saat scroll ke atas, teks baru mundur
                           // setelah terlihat di bawah navbar. Makin besar = "Home?" tertahan lebih lama

// Jalur gelombang, dibuat panjang ke kiri supaya teks panjang tidak terpotong.
const PATH_D = 'M -1040 170 Q -620 265, -200 170 T 640 170 T 1480 170 T 2320 170';

// Cari panjang jalur (path) yang titiknya ada di koordinat x tertentu.
// x selalu bertambah sepanjang jalur, jadi cukup binary search.
const xToLength = (path: SVGPathElement, x: number): number => {
  let lo = 0;
  let hi = path.getTotalLength();
  for (let i = 0; i < 24; i++) {
    const mid = (lo + hi) / 2;
    if (path.getPointAtLength(mid).x < x) lo = mid;
    else hi = mid;
  }
  return lo;
};

const MarketplaceWave: React.FC = () => {
  const wrapRef = useRef<HTMLDivElement | null>(null); // pembungkus teks (yang diamati)
  const pathRef = useRef<SVGPathElement | null>(null);
  const textRef = useRef<SVGTextElement | null>(null);
  const textPathRef = useRef<SVGTextPathElement | null>(null);

  useEffect(() => {
    let endPos = 1360;            // geseran total dari "Ready" sampai "Home?" tepat di kanan
    let pos = 0;                  // geseran sekarang: 0 = "Ready", endPos = "Home?"
    let lastY = window.scrollY;
    let visible = false;
    let raf = 0;

    const measure = () => {
      const t = textRef.current;
      if (!t) return;
      const w = t.getComputedTextLength();
      const wasAtEnd = pos >= endPos;
      endPos = Math.max(0, START_X + w - (VIEW_W - END_MARGIN));
      pos = wasAtEnd ? endPos : Math.min(pos, endPos);
    };

    const render = () => {
      const path = pathRef.current;
      const tp = textPathRef.current;
      if (!path || !tp) return;
      tp.setAttribute('startOffset', String(xToLength(path, START_X - pos)));
    };

    // Progres mengikuti scroll saja: turun = maju, naik = mundur, berhenti = diam.
    const tick = () => {
      if (!visible) {
        raf = 0;
        return;
      }
      const y = window.scrollY;
      const dy = y - lastY;
      lastY = y;
      if (dy !== 0) {
        const vh = window.innerHeight || 900;
        const perPx = endPos / (vh * TRAVEL); // satuan teks per 1px scroll
        let move = dy;

        if (dy < 0) {
          // Scroll ke atas: tahan di "Home?" sampai teks lewat dari bawah navbar.
          const top = wrapRef.current?.getBoundingClientRect().top ?? 0;
          move = Math.max(dy, -Math.max(0, top - NAV_H));
        }

        pos = Math.max(0, Math.min(endPos, pos + move * perPx));
        render();
      }
      raf = requestAnimationFrame(tick);
    };

    const start = () => {
      if (raf) return;
      lastY = window.scrollY;
      raf = requestAnimationFrame(tick);
    };

    // Hitung baru mulai saat teks sudah masuk 25% dari bawah layar,
    // supaya "Ready" tidak sempat bergeser sebelum terlihat.
    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) {
          start();
        } else {
          // Keluar lewat bawah layar: kembali ke "Ready". Keluar lewat atas: tetap di "Home?".
          pos = entry.boundingClientRect.top > 0 ? 0 : endPos;
          render();
        }
      },
      { threshold: 0, rootMargin: '0px 0px -25% 0px' }
    );
    if (wrapRef.current) io.observe(wrapRef.current);

    const onResize = () => {
      measure();
      render();
    };

    onResize();
    // Font Fredoka mengubah lebar teks setelah selesai dimuat, ukur ulang.
    document.fonts?.ready.then(onResize);
    window.addEventListener('resize', onResize);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <section id="shop" className="py-16 sm:py-24 overflow-hidden">
      <div ref={wrapRef} className="w-full mb-8 sm:mb-12 select-none">
        <svg viewBox={`0 0 ${VIEW_W} 300`} className="w-full h-auto overflow-visible">
          <path id="readyWavePath" ref={pathRef} d={PATH_D} fill="none" stroke="none" />
          <text
            ref={textRef}
            fill="#0A0A0A"
            fontSize={FONT_SIZE}
            style={{
              fontFamily: '"Fredoka", "Nunito", "Baloo 2", system-ui, sans-serif',
              fontWeight: 900,
              letterSpacing: '-0.02em',
            }}
          >
            <textPath ref={textPathRef} href="#readyWavePath" startOffset="0">
              Ready to take it Home?
            </textPath>
          </text>
        </svg>
      </div>

      {/* Tumpukan Polaroid besar & saling overlap */}
      <div className="w-full px-4 sm:px-8 lg:px-[106px] py-10 flex items-center justify-center flex-wrap lg:flex-nowrap gap-6 lg:gap-0 lg:-space-x-8">
        {MARKETPLACE_CARDS.map((card, idx) => {
          const styleClass = POLAROID_STYLES[idx % POLAROID_STYLES.length];
          return (
            <a
              key={card.id}
              href={card.url}
              target="_blank"
              rel="noreferrer"
              style={{ backgroundColor: card.frameColor }}
              className={`group relative block w-[220px] sm:w-[270px] lg:w-[320px] xl:w-[360px] shrink-0 p-3.5 sm:p-4 lg:p-5 pb-14 sm:pb-16 lg:pb-20 rounded-sm shadow-2xl transition-all duration-300 hover:scale-105 hover:rotate-0 hover:z-50 ${styleClass}`}
            >
              <div className="aspect-[4/4.2] bg-white overflow-hidden">
                <img
                  src={card.previewImage}
                  alt={card.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <p className="absolute bottom-4 sm:bottom-5 lg:bottom-6 inset-x-0 text-center text-white font-bold text-base sm:text-lg lg:text-xl tracking-wide drop-shadow-sm">
                {card.name}
              </p>
            </a>
          );
        })}
      </div>
    </section>
  );
};

export default MarketplaceWave;