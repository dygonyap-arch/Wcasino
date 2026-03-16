import React, { useState } from 'react';
import { Gamepad2, Coins, Disc, LayoutGrid, Flame, Grip } from 'lucide-react';

const categories = [
  { name: 'BACCARAT', icon: Gamepad2, active: true },
  { name: 'SEDIE', icon: Grip, active: false },
  { name: 'SICBO', icon: Coins, active: false },
  { name: 'ROULETTE', icon: Disc, active: false },
  { name: 'DRAGON TIGER', icon: Flame, active: false },
  { name: 'MULTI TABLE', icon: LayoutGrid, active: false }
];

const CategoryNav = () => {
  const [activeTab, setActiveTab] = useState('BACCARAT');

  return (
    <>
      {/* ========== MOBILE LAYOUT (below lg) ========== */}
      <div className="lg:hidden w-full px-2">
        <div className="grid grid-cols-6 gap-1.5">
          {categories.map((cat, idx) => {
            const Icon = cat.icon;
            const isActive = activeTab === cat.name;
            return (
              <button
                key={idx}
                onClick={() => setActiveTab(cat.name)}
                className={`flex flex-col items-center justify-center py-2 px-1 rounded-xl transition-all duration-200 border-b-[3px] border ${
                  isActive
                    ? 'bg-gradient-to-b from-casino-gold/30 to-background border-casino-gold border-t-transparent border-l-transparent border-r-transparent text-foreground'
                    : 'bg-casino-surfaceLight border-white/5 border-b-white/5 text-foreground hover:bg-white/5 hover:border-white/10'
                }`}
              >
                <Icon
                  size={20}
                  className={`mb-1 ${isActive ? 'text-casino-gold' : 'text-muted'}`}
                />
                <span
                  className={`text-[9px] leading-tight text-center ${
                    isActive ? 'font-bold' : 'font-medium'
                  }`}
                >
                  {cat.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ========== DESKTOP LAYOUT (lg and above) ========== */}
      <div className="hidden lg:block w-full overflow-x-auto scrollbar-hide">
        <div className="flex space-x-2 min-w-max">
          {categories.map((cat, idx) => {
            const Icon = cat.icon;
            const isActive = activeTab === cat.name;
            return (
              <button
                key={idx}
                onClick={() => setActiveTab(cat.name)}
                className={`flex items-center px-4 py-3 min-w-[120px] rounded-xl transition-all duration-200 border-b-[4px] border ${
                  isActive
                    ? 'bg-gradient-to-r from-casino-gold/30 to-background border-casino-gold border-t-transparent border-l-transparent border-r-transparent text-foreground'
                    : 'bg-casino-surfaceLight border-white/5 border-b-white/5 text-foreground hover:bg-white/5 hover:border-white/10'
                }`}
              >
                <div className={`mr-3 ${isActive ? 'text-casino-gold' : 'text-muted'}`}>
                  <Icon size={24} />
                </div>
                <span className={`text-[14px] ${isActive ? 'font-bold' : 'font-medium'}`}>
                  {cat.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </>
  );
};

export default CategoryNav;
