import React, { useState } from 'react';
import { useTheme } from '../context/ThemeContext';

import baccaratIcon from '../assets/baccarat.png';
import dragontigerIcon from '../assets/dragontiger.png';
import multitableIcon from '../assets/multitable.png';
import rouletteIcon from '../assets/roulette.png';
import sicboIcon from '../assets/sicbo.png';
import sedieIcon from '../assets/sedie.png';

const categories = [
  { name: 'BACCARAT', img: baccaratIcon, active: true },
  { name: 'SEDIE', img: sedieIcon, active: false },
  { name: 'SICBO', img: sicboIcon, active: false },
  { name: 'ROULETTE', img: rouletteIcon, active: false },
  { name: 'DRAGON TIGER', img: dragontigerIcon, active: false },
  { name: 'MULTI TABLE', img: multitableIcon, active: false }
];

const CategoryNav = () => {
  const { theme } = useTheme();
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
                className={`flex flex-col items-center justify-center py-2 px-1 rounded-xl transition-all duration-200 border ${isActive
                    ? 'active-category-frame text-white'
                    : 'category-frame text-white/70 hover:text-white'
                  }`}
              >
                <div className={`mb-1 w-6 h-6 flex items-center justify-center transition-all ${isActive ? 'scale-110' : 'brightness-75 opacity-70'}`}>
                  {cat.img ? (
                    <img src={cat.img} alt={cat.name} className="w-full h-full object-contain" />
                  ) : (
                    <cat.icon size={18} className={isActive ? 'text-white' : 'text-blue-400'} />
                  )}
                </div>
                <span
                  className={`text-[9px] leading-tight text-center ${isActive ? 'font-bold' : 'font-medium'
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
                className={`flex items-center px-4 py-3 min-w-[120px] rounded-xl transition-all duration-200 border ${isActive
                    ? 'active-category-frame text-white'
                    : 'category-frame text-white/70 hover:text-white'
                  }`}
              >
                <div className={`mr-3 w-8 h-8 flex items-center justify-center transition-all ${isActive ? 'scale-110 drop-shadow-[0_0_8px_rgba(255,255,255,0.4)]' : 'brightness-75 opacity-70'}`}>
                   {cat.img ? (
                    <img src={cat.img} alt={cat.name} className="w-full h-full object-contain" />
                  ) : (
                    <cat.icon size={22} className={isActive ? 'text-white' : 'text-blue-400'} />
                  )}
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
