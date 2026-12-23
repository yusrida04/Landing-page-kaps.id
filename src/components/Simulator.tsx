import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { KeyboardTheme, MousepadSizeKey, ProductCategory } from '../types/kaps';

const KEYBOARD_ROWS: [string, number][][] = [
  [
    ['Esc', 1], ['F1', 1], ['F2', 1], ['F3', 1], ['F4', 1], ['F5', 1], ['F6', 1],
    ['F7', 1], ['F8', 1], ['F9', 1], ['F10', 1], ['F11', 1], ['F12', 1], ['Del', 1],
  ],
  [
    ['`', 1], ['1', 1], ['2', 1], ['3', 1], ['4', 1], ['5', 1], ['6', 1],
    ['7', 1], ['8', 1], ['9', 1], ['0', 1], ['-', 1], ['=', 1], ['Backspace', 2],
  ],
  [
    ['Tab', 1.5], ['Q', 1], ['W', 1], ['E', 1], ['R', 1], ['T', 1], ['Y', 1],
    ['U', 1], ['I', 1], ['O', 1], ['P', 1], ['[', 1], [']', 1], ['\\', 1.5],
  ],
  [
    ['Caps', 1.75], ['A', 1], ['S', 1], ['D', 1], ['F', 1], ['G', 1], ['H', 1],
    ['J', 1], ['K', 1], ['L', 1], [';', 1], ["'", 1], ['Enter', 2.25],
  ],
  [
    ['Shift', 2.25], ['Z', 1], ['X', 1], ['C', 1], ['V', 1], ['B', 1], ['N', 1],
    ['M', 1], [',', 1], ['.', 1], ['/', 1], ['Shift R', 2.75],
  ],
  [
    ['Ctrl', 1.25], ['Fn', 1.25], ['Win', 1.25], ['Alt', 1.25], ['Space', 6.25],
    ['Alt R', 1.25], ['Menu', 1.25], ['<', 1], ['v', 1], ['>', 1],
  ],
];

const MOUSEPAD_SIZES: Record<MousepadSizeKey, { w: number; h: number; label: string }> = {
  '30x25': { w: 30, h: 25, label: '30x25cm' },
  '40x30': { w: 40, h: 30, label: '40x30cm' },
  '80x30': { w: 80, h: 30, label: '80x30cm' },
  '90x40': { w: 90, h: 40, label: '90x40cm' },
};

export const Simulator: React.FC = () => {
  const [activeTab, setActiveTab] = useState<ProductCategory>('KeyCap');

  // --- STATE KEYBOARD ---
  const [kbTheme, setKbTheme] = useState<KeyboardTheme>('white');
  const [selectedKey, setSelectedKey] = useState<string | null>(null);
  const [keyImages, setKeyImages] = useState<Record<string, string>>({});
  const keyInputRef = useRef<HTMLInputElement | null>(null);

  // --- STATE MOUSEPAD (KHUSUS HITAM) ---
  const [padSize, setPadSize] = useState<MousepadSizeKey>('80x30');
  const [padImg, setPadImg] = useState<HTMLImageElement | null>(null);
  const [zoom, setZoom] = useState<number>(1);
  const [showGuide, setShowGuide] = useState<boolean>(true);
  const [dpiInfo, setDpiInfo] = useState<{ text: string; colorClass: string }>({
    text: '–',
    colorClass: 'text-neutral-500',
  });

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const padInputRef = useRef<HTMLInputElement | null>(null);
  const transformRef = useRef({ nx: 0.5, ny: 0.5, nw: 1 });
  const pointersRef = useRef<Record<number, { x: number; y: number }>>({});

  const toggleKbTheme = () => {
    setKbTheme((prev) => (prev === 'white' ? 'black' : 'white'));
  };

  const handleKeyUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !selectedKey) return;
    const url = URL.createObjectURL(file);
    setKeyImages((prev) => ({ ...prev, [selectedKey]: url }));
    e.target.value = '';
  };

  const handleKeyReset = () => {
    if (selectedKey && keyImages[selectedKey]) {
      setKeyImages((prev) => {
        const copy = { ...prev };
        delete copy[selectedKey];
        return copy;
      });
    } else {
      setKeyImages({});
      setSelectedKey(null);
    }
  };

  // --- LOGIKA CANVAS MOUSEPAD ---
  const getBaseFitWidth = (img: HTMLImageElement, W: number, H: number) =>
    Math.max(1, (H * img.width) / img.height / W);

  const drawMousepad = useCallback(() => {
    const cv = canvasRef.current;
    if (!cv) return;
    const ctx = cv.getContext('2d');
    if (!ctx) return;

    const size = MOUSEPAD_SIZES[padSize];
    const rect = cv.parentElement?.getBoundingClientRect();
    const W = rect ? rect.width : 1120;
    const H = Math.max(280, (W * size.h) / size.w);
    const dpr = window.devicePixelRatio || 1;

    cv.width = Math.round(W * dpr);
    cv.height = Math.round(H * dpr);
    cv.style.height = `${H}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const r = Math.min(W, H) * 0.06;
    const drawRoundRect = (x: number, y: number, w: number, h: number, rad: number) => {
      ctx.beginPath();
      ctx.moveTo(x + rad, y);
      ctx.arcTo(x + w, y, x + w, y + h, rad);
      ctx.arcTo(x + w, y + h, x, y + h, rad);
      ctx.arcTo(x, y + h, x, y, rad);
      ctx.arcTo(x, y, x + w, y, rad);
      ctx.closePath();
    };

    ctx.clearRect(0, 0, W, H);
    ctx.save();
    drawRoundRect(0, 0, W, H, r);
    ctx.clip();

    // Khusus warna hitam pekat
    ctx.fillStyle = '#18181B';
    ctx.fillRect(0, 0, W, H);

    if (padImg) {
      const { nx, ny, nw } = transformRef.current;
      const dw = nw * W;
      const dh = (dw * padImg.height) / padImg.width;
      ctx.drawImage(padImg, nx * W - dw / 2, ny * H - dh / 2, dw, dh);

      const cm = nw * size.w;
      const dpi = (padImg.width / cm) * 2.54;
      if (dpi >= 150) {
        setDpiInfo({ text: `Bagus (${Math.round(dpi)} dpi)`, colorClass: 'text-emerald-600 font-semibold' });
      } else if (dpi >= 100) {
        setDpiInfo({ text: `Cukup (${Math.round(dpi)} dpi)`, colorClass: 'text-amber-600 font-semibold' });
      } else {
        setDpiInfo({ text: `Rendah (${Math.round(dpi)} dpi)`, colorClass: 'text-rose-600 font-semibold' });
      }
    } else {
      ctx.fillStyle = '#A1A1AA';
      ctx.font = '14px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('Unggah foto untuk preview pada Mousepad Hitam', W / 2, H / 2);
      setDpiInfo({ text: '–', colorClass: 'text-neutral-500' });
    }
    ctx.restore();

    if (showGuide) {
      const m = Math.min(W, H) * 0.06;
      ctx.save();
      ctx.setLineDash([6, 5]);
      ctx.strokeStyle = 'rgba(255,255,255,0.75)';
      ctx.lineWidth = 1.5;
      drawRoundRect(m, m, W - 2 * m, H - 2 * m, r * 0.6);
      ctx.stroke();
      ctx.restore();
    }
  }, [padSize, padImg, showGuide]);

  useEffect(() => {
    if (activeTab === 'MousePad') {
      drawMousepad();
    }
    const onResize = () => {
      if (activeTab === 'MousePad') drawMousepad();
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [activeTab, padSize, padImg, showGuide, drawMousepad]);

  const handlePadUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const img = new Image();
    img.onload = () => {
      const cv = canvasRef.current;
      const W = cv?.parentElement?.getBoundingClientRect().width || 1120;
      const size = MOUSEPAD_SIZES[padSize];
      const H = Math.max(280, (W * size.h) / size.w);
      const f0 = getBaseFitWidth(img, W, H);
      transformRef.current = { nx: 0.5, ny: 0.5, nw: f0 };
      setZoom(1);
      setPadImg(img);
    };
    img.src = URL.createObjectURL(file);
    e.target.value = '';
  };

  const handleZoomChange = (val: number) => {
    setZoom(val);
    if (!padImg || !canvasRef.current) return;
    const W = canvasRef.current.parentElement?.getBoundingClientRect().width || 1120;
    const size = MOUSEPAD_SIZES[padSize];
    const H = Math.max(280, (W * size.h) / size.w);
    transformRef.current.nw = getBaseFitWidth(padImg, W, H) * val;
    drawMousepad();
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    pointersRef.current[e.pointerId] = { x: e.clientX, y: e.clientY };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!padImg || !pointersRef.current[e.pointerId]) return;
    const cv = e.currentTarget;
    const rect = cv.getBoundingClientRect();
    const prev = pointersRef.current[e.pointerId];
    transformRef.current.nx += (e.clientX - prev.x) / rect.width;
    transformRef.current.ny += (e.clientY - prev.y) / rect.height;
    pointersRef.current[e.pointerId] = { x: e.clientX, y: e.clientY };
    drawMousepad();
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
    delete pointersRef.current[e.pointerId];
  };

  return (
    <section
      id="simulation"
      className="w-full px-4 sm:px-8 lg:px-[106px] py-16"
    >
      <div className="text-center mb-6 px-2">
        <p className="text-xs font-medium text-neutral-500">Key &amp; Mat, Matched</p>
        <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-[#E11D62]">
          Test your art before it clicks
        </h2>
      </div>

      {/* Tab Switcher KeyCap / MousePad */}
      <div className="flex gap-3 border-b border-pink-200 pb-3 mb-8">
        {(['KeyCap', 'MousePad'] as ProductCategory[]).map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setActiveTab(tab)}
            className={`flex-1 sm:flex-none px-5 sm:px-8 py-2 rounded-md text-sm font-semibold transition ${
              activeTab === tab
                ? 'bg-[#FF6B9D] text-white shadow-sm'
                : 'bg-pink-100 text-[#E11D62] hover:bg-pink-200'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {activeTab === 'KeyCap' ? (
        <div>
          {/* Switcher White Keyboard vs Black Keyboard */}
          <div className="flex flex-col items-center mb-5">
            <span className="text-sm font-medium text-neutral-700 mb-3">
              {kbTheme === 'white' ? 'White Keyboard' : 'Black Keyboard'}
            </span>

            {/* Visual Keyboard */}
            <div className="w-full overflow-x-auto pb-2">
              <div
                className={`min-w-[760px] lg:min-w-0 w-full rounded-2xl p-4 lg:p-6 shadow-md border transition-colors duration-300 select-none ${
                  kbTheme === 'white'
                    ? 'bg-[#E5E7EB] border-neutral-300'
                    : 'bg-[#18181B] border-neutral-800'
                }`}
              >
                <div className="flex flex-col gap-2">
                  {KEYBOARD_ROWS.map((row, rIdx) => (
                    <div key={rIdx} className="flex gap-2">
                      {row.map(([label, weight]) => {
                        const isSelected = selectedKey === label;
                        const customImg = keyImages[label];
                        return (
                          <button
                            key={label}
                            type="button"
                            onClick={() => setSelectedKey(label)}
                            style={{
                              flex: `${weight} 1 0%`,
                              aspectRatio: `${weight} / 1`,
                              backgroundImage: customImg ? `url("${customImg}")` : undefined,
                            }}
                            className={`min-w-0 rounded-lg border-b-2 text-[9px] sm:text-xs lg:text-sm font-medium flex items-center justify-center transition-all bg-cover bg-center overflow-hidden ${
                              kbTheme === 'white'
                                ? 'bg-[#F9FAFB] border-neutral-300 text-neutral-700 hover:bg-white'
                                : 'bg-[#27272A] border-neutral-950 text-neutral-200 hover:bg-neutral-700'
                            } ${isSelected ? 'ring-2 ring-[#FF6B9D] scale-[1.03] z-10' : ''}`}
                          >
                            {!customImg && (label === 'Space' ? '' : label.replace(' R', ''))}
                          </button>
                        );
                      })}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Panah di tengah untuk ganti White / Black Keyboard */}
            <div className="flex items-center gap-3 mt-5">
              <button
                type="button"
                onClick={toggleKbTheme}
                aria-label="Ganti warna keyboard"
                className="w-9 h-9 rounded-full bg-[#FF6B9D] text-white flex items-center justify-center shadow hover:bg-[#E11D62] transition"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="text-xs font-mono text-neutral-500 uppercase tracking-wider">
                {kbTheme === 'white' ? 'White Case' : 'Black Case'}
              </span>
              <button
                type="button"
                onClick={toggleKbTheme}
                aria-label="Ganti warna keyboard"
                className="w-9 h-9 rounded-full bg-[#FF6B9D] text-white flex items-center justify-center shadow hover:bg-[#E11D62] transition"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Bar Status & Upload / Reset */}
          <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center justify-between gap-4 mt-6 pt-4 border-t border-neutral-100">
            <p className="text-sm text-neutral-700">
              Tekan salah satu Tombol, dan kamu akan dapat:{' '}
              <span className="font-bold text-[#E11D62]">
                {selectedKey ? `[${selectedKey}]` : 'Belum ada tombol dipilih'}
              </span>
            </p>

            <div className="flex items-center gap-3">
              <input
                ref={keyInputRef}
                type="file"
                accept="image/*"
                onChange={handleKeyUpload}
                className="hidden"
              />
              <button
                type="button"
                disabled={!selectedKey}
                onClick={() => keyInputRef.current?.click()}
                className="flex-1 sm:flex-none px-5 sm:px-7 py-2 rounded-md bg-[#FF6B9D] text-white text-sm font-semibold disabled:opacity-40 hover:bg-[#E11D62] transition"
              >
                Upload
              </button>
              <button
                type="button"
                onClick={handleKeyReset}
                className="flex-1 sm:flex-none px-5 sm:px-7 py-2 rounded-md bg-pink-100 text-[#E11D62] text-sm font-semibold hover:bg-pink-200 transition"
              >
                Reset
              </button>
            </div>
          </div>
        </div>
      ) : (
        /* TAB MOUSEPAD (KHUSUS HITAM + 4 UKURAN) */
        <div>
          <div className="flex flex-col sm:flex-row flex-wrap items-start sm:items-center justify-between gap-3 mb-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="w-full sm:w-auto text-xs font-semibold text-neutral-500">
                Pilih Ukuran (Black Edition):
              </span>
              {(Object.keys(MOUSEPAD_SIZES) as MousepadSizeKey[]).map((sz) => (
                <button
                  key={sz}
                  type="button"
                  onClick={() => setPadSize(sz)}
                  className={`px-3 py-1 rounded text-xs font-mono font-semibold border transition ${
                    padSize === sz
                      ? 'bg-neutral-900 text-white border-neutral-900'
                      : 'bg-white text-neutral-700 border-neutral-300 hover:border-neutral-500'
                  }`}
                >
                  {MOUSEPAD_SIZES[sz].label}
                </button>
              ))}
            </div>

            <label className="flex items-center gap-1.5 text-xs text-neutral-600 cursor-pointer">
              <input
                type="checkbox"
                checked={showGuide}
                onChange={(e) => setShowGuide(e.target.checked)}
                className="accent-[#FF6B9D]"
              />
              Area aman cetak
            </label>
          </div>

          <div className="bg-neutral-200/70 p-2 sm:p-4 rounded-2xl">
            <canvas
              ref={canvasRef}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              className="w-full min-h-[300px] sm:min-h-[400px] rounded-xl cursor-grab active:cursor-grabbing touch-none block"
            />
          </div>

          <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center justify-between gap-4 mt-4">
            <div className="flex flex-wrap items-center gap-3 flex-1 min-w-0">
              <span className="text-xs font-medium text-neutral-600">Zoom</span>
              <input
                type="range"
                min={0.3}
                max={4}
                step={0.01}
                value={zoom}
                disabled={!padImg}
                onChange={(e) => handleZoomChange(parseFloat(e.target.value))}
                className="flex-1 accent-[#FF6B9D]"
              />
              <span className="w-full sm:w-auto text-xs text-neutral-500">
                Ketajaman: <span className={dpiInfo.colorClass}>{dpiInfo.text}</span>
              </span>
            </div>

            <div className="flex items-center gap-3">
              <input
                ref={padInputRef}
                type="file"
                accept="image/*"
                onChange={handlePadUpload}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => padInputRef.current?.click()}
                className="flex-1 sm:flex-none px-5 sm:px-6 py-2 rounded-md bg-[#FF6B9D] text-white text-sm font-semibold hover:bg-[#E11D62] transition"
              >
                Upload
              </button>
              <button
                type="button"
                onClick={() => {
                  setPadImg(null);
                  setZoom(1);
                }}
                className="flex-1 sm:flex-none px-5 sm:px-6 py-2 rounded-md bg-pink-100 text-[#E11D62] text-sm font-semibold hover:bg-pink-200 transition"
              >
                Reset
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};