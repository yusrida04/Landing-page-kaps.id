import React, { useState } from 'react';
import type { ContactChannel } from '../types/kaps';

const PROJECT_OPTIONS = ['Artisan Keycap', 'Custom Mousepad', 'Full Desk Set'];

const Contact: React.FC = () => {
  const [channel, setChannel] = useState<ContactChannel>('whatsapp');
  const [name, setName] = useState('');
  const [contactValue, setContactValue] = useState('');
  const [selectedItem, setSelectedItem] = useState<string>(PROJECT_OPTIONS[0]);
  const [message, setMessage] = useState('');

  const isWa = channel === 'whatsapp';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const bodyText = `Halo KAPS.ID! Saya ${name} (${contactValue}).\nKategori: ${selectedItem}\nPesan: ${message}`;

    if (isWa) {
      const waNumber = '6281234567890'; // Ganti dengan nomor WA KAPS.ID
      window.open(
        `https://wa.me/${waNumber}?text=${encodeURIComponent(bodyText)}`,
        '_blank'
      );
    } else {
      const targetEmail = 'halo.kapsid@gmail.com'; // Ganti dengan Gmail KAPS.ID
      const subject = encodeURIComponent(`Custom Order KAPS.ID - ${selectedItem}`);
      window.location.href = `mailto:${targetEmail}?subject=${subject}&body=${encodeURIComponent(
        bodyText
      )}`;
    }
  };

  return (
    <footer id="contact" className="relative bg-[#FF6B9D] text-white overflow-hidden pt-12 sm:pt-16 pb-14 sm:pb-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 grid md:grid-cols-12 gap-8 sm:gap-12 items-center">
        <div className="md:col-span-5 flex flex-col items-center">
          <div className="relative w-52 h-52 sm:w-64 sm:h-64 flex items-center justify-center mb-6 sm:mb-8">
            <svg
              viewBox="0 0 240 240"
              className="w-full h-full animate-[spin_18s_linear_infinite]"
            >
              <defs>
                <path
                  id="circleContactText"
                  d="M 120, 120 m -92, 0 a 92,92 0 1,1 184,0 a 92,92 0 1,1 -184,0"
                />
              </defs>
              <text fill="#FFFFFF" className="text-[22px] font-black tracking-wider">
                <textPath href="#circleContactText" startOffset="0%">
                  Say hi, or send a custom note &bull;
                </textPath>
              </text>
            </svg>

            <p className="absolute text-center text-xs font-medium max-w-32.5 leading-relaxed text-white/95">
              Let&apos;s make your desk feel like home.
            </p>
          </div>

          <div className="flex flex-row sm:flex-col gap-3 w-full max-w-sm sm:w-48">
            <button
              type="button"
              onClick={() => setChannel('whatsapp')}
              className={`py-2.5 rounded-md text-xs font-bold transition shadow-sm ${
                isWa
                  ? 'bg-white text-[#E11D62] ring-2 ring-white'
                  : 'bg-white/75 text-[#E11D62]/80 hover:bg-white'
              }`}
            >
              WhatsApp
            </button>
            <button
              type="button"
              onClick={() => setChannel('gmail')}
              className={`py-2.5 rounded-md text-xs font-bold transition shadow-sm ${
                !isWa
                  ? 'bg-white text-[#E11D62] ring-2 ring-white'
                  : 'bg-white/75 text-[#E11D62]/80 hover:bg-white'
              }`}
            >
              Gmail
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="md:col-span-7 space-y-5 sm:space-y-6">
          <div>
            <label className="block text-xs font-medium mb-1">Your Name</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-transparent border-b border-white/70 py-1.5 text-sm text-white placeholder-white/50 focus:outline-none focus:border-white"
            />
          </div>

          <div>
            <label className="block text-xs font-medium mb-1">
              {isWa ? 'Whatsapp' : 'Gmail'}
            </label>
            <input
              type={isWa ? 'tel' : 'email'}
              required
              value={contactValue}
              onChange={(e) => setContactValue(e.target.value)}
              placeholder={isWa ? '08xx-xxxx-xxxx' : 'nama@gmail.com'}
              className="w-full bg-transparent border-b border-white/70 py-1.5 text-sm text-white placeholder-white/50 focus:outline-none focus:border-white"
            />
          </div>

          <div>
            <label className="block text-xs font-medium mb-2">
              What are we making?
            </label>
            <div className="grid grid-cols-1 min-[420px]:grid-cols-3 gap-2.5">
              {PROJECT_OPTIONS.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setSelectedItem(opt)}
                  className={`py-2 px-2 rounded text-xs sm:text-[11px] font-semibold transition ${
                    selectedItem === opt
                      ? 'bg-white text-[#E11D62] shadow'
                      : 'bg-white/70 text-[#E11D62]/80 hover:bg-white/90'
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium mb-1">
              Your Message / Idea
            </label>
            <textarea
              rows={3}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full bg-transparent border-b border-white/70 py-1.5 text-sm text-white placeholder-white/50 focus:outline-none focus:border-white resize-none"
            />
          </div>

          <div className="flex justify-stretch sm:justify-end pt-2">
            <button
              type="submit"
              className="w-full sm:w-auto px-8 py-2.5 rounded-md bg-white text-[#E11D62] text-xs font-bold shadow hover:bg-pink-50 transition"
            >
              {isWa ? 'Send To WhatsApp' : 'Send To Gmail'}
            </button>
          </div>
        </form>
      </div>
    </footer>
  );
};

export default Contact;