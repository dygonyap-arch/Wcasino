import React from 'react';
import { useTheme } from '../context/ThemeContext';
import logo from '../assets/logo.png';

import gamesIcon from '../assets/sidebar_games.png';
import favoriteIcon from '../assets/sidebar_favorite.png';
import recentIcon from '../assets/sidebar_recent.png';
import historyIcon from '../assets/sidebar_history.png';

const Sidebar = () => {
  const { theme } = useTheme();
  const menuItems = [
    { name: 'Games', icon: gamesIcon, active: true },
    { name: 'Favorite', icon: favoriteIcon, active: false },
    { name: 'Recent Play', icon: recentIcon, active: false },
    { name: 'Bet History', icon: historyIcon, active: false },
  ];

  return (
    <div className="hidden lg:flex flex-col w-64 bg-background p-4 border-r border-blue-900/40 min-h-screen transition-colors">
      <div className="border border-blue-500/50 blue-glow rounded-2xl p-2 bg-casino-surface transition-all">
        <nav className="space-y-2">
          {menuItems.map((item, idx) => (
            <button
              key={idx}
              className={`w-full flex items-center px-4 py-3.5 rounded-xl border transition-all duration-200 ${item.active
                  ? 'bg-gradient-to-r from-blue-700/50 to-blue-900/20 border-blue-400 text-white shadow-[0_0_15px_rgba(37,99,235,0.5)]'
                  : 'bg-casino-surface border-blue-500/10 text-white/40 hover:bg-black/20 hover:text-white hover:border-blue-500/30'
                }`}
            >
              <span className={`mr-4 w-6 h-6 flex items-center justify-center transition-all ${item.active ? 'scale-110 drop-shadow-[0_0_8px_rgba(255,255,255,0.4)]' : 'brightness-75 opacity-60'}`}>
                <img src={item.icon} alt={item.name} className="w-full h-full object-contain" />
              </span>
              <span className={`text-[15px] ${item.active ? 'font-bold' : 'font-medium'}`}>{item.name}</span>
            </button>
          ))}
        </nav>
      </div>

      {/* Decorative background logo */}
      <div className="mt-auto opacity-10 flex justify-center pb-10 px-4">
        <img src={logo} alt="W Casino" className="w-full grayscale brightness-200 contrast-200" />
      </div>
    </div>
  );
};

export default Sidebar;
