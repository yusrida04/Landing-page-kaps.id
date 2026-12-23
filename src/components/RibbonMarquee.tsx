import React from 'react';

const LABEL_COUNT = 16; // jumlah teks per kelompok; harus cukup panjang untuk menutupi lebar pita

export const RibbonMarquee: React.FC = () => {
  const labels = Array.from({ length: LABEL_COUNT }, (_, i) => i);

  return (
    // Wrapper memotong bagian pita yang keluar layar dan memberi ruang vertikal untuk kemiringan
    <div className="my-6 sm:my-10 py-8 sm:py-12 overflow-hidden select-none">
      <style>{`
        @keyframes kaps-marquee {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
        .kaps-track { animation: kaps-marquee 35s linear infinite; }
        @media (prefers-reduced-motion: reduce) {
          .kaps-track { animation: none; }
        }
      `}</style>

      {/* Pita dibuat lebih lebar dari layar (120%) supaya sudutnya tidak terlihat saat dimiringkan */}
      <div className="relative mx-[-10%] w-[120%] rotate-[2.5deg] bg-[#FFBCD2] py-3 sm:py-4 shadow-sm overflow-hidden">
        {/* Dua kelompok identik berdampingan, digeser -50% lalu diulang = gerak tanpa putus */}
        <div className="kaps-track flex w-max whitespace-nowrap">
          {[0, 1].map((group) => (
            <div
              key={group}
              aria-hidden={group === 1}
              className="flex shrink-0 items-center gap-10 sm:gap-16 pr-10 sm:pr-16"
            >
              {labels.map((idx) => (
                <span
                  key={idx}
                  className="text-sm sm:text-base font-extrabold tracking-widest text-white uppercase"
                  style={{
                    fontFamily: '"Fredoka", "Nunito", "Baloo 2", system-ui, sans-serif',
                  }}
                >
                  KAPS.ID
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RibbonMarquee;