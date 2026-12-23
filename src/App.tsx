import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Collection } from './components/Collection';
import { RibbonMarquee } from './components/RibbonMarquee';
import { Simulator } from './components/Simulator';
import DailySpecs from './components/DailySpecs';
import MarketplaceWave from './components/MarketplaceWave';
import Contact from './components/Contact';

export const App: React.FC = () => {
  return (
    <div className="w-full min-h-screen bg-white text-neutral-900 font-sans antialiased">
      <Navbar />
      <main className="w-full">
        <Hero />
        <Collection />
        <RibbonMarquee />
        <Simulator />
        <DailySpecs />
        <MarketplaceWave />
      </main>
      <Contact />
    </div>
  );
};

export default App;