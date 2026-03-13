import React, { useState } from 'react';
import { Gamepad2, Coins, Disc, LayoutGrid, Flame, Grip } from 'lucide-react';

const categories = [
  { name: 'BACCARAT', icon: <Gamepad2 size={24} />, active: true },
  { name: 'SEDIE', icon: <Grip size={24} />, active: false },
  { name: 'SICBO', icon: <Coins size={24} />, active: false },
  { name: 'ROULETTE', icon: <Disc size={24} />, active: false },
  { name: 'DRAGON TIGER', icon: <Flame size={24} />, active: false },
  { name: 'MULTI TABLE', icon: <LayoutGrid size={24} />, active: false }
];

const CategoryNav = () => {
  const [activeTab, setActiveTab] = useState('BACCARAT');

  return (
    <div className="w-full overflow-x-auto scrollbar-hide">
      <div className="flex space-x-2 min-w-max">
        {categories.map((cat, idx) => (
          <button
            key={idx}
            onClick={() => setActiveTab(cat.name)}
            className={`flex items-center px-4 py-3 min-w-[120px] rounded-xl transition-all duration-200 border-b-[4px] border ${
              activeTab === cat.name
                ? 'bg-gradient-to-r from-casino-gold/30 to-background border-casino-gold border-t-transparent border-l-transparent border-r-transparent text-white'
                : 'bg-casino-surfaceLight border-white/5 border-b-white/5 text-foreground hover:bg-white/5 hover:border-white/10'
            }`}
          >
            <div className={`mr-3 ${activeTab === cat.name ? 'text-casino-gold' : 'text-muted'}`}>
              {cat.icon}
            </div>
            <span className={`text-[14px] ${activeTab === cat.name ? 'font-bold' : 'font-medium'}`}>
              {cat.name}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default CategoryNav;
