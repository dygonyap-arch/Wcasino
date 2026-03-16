import React from 'react';
import { Club, Star, MonitorPlay, FileClock } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const Sidebar = () => {
  const { theme } = useTheme();
  const menuItems = [
    { name: 'Games', icon: <Club size={20} />, active: true },
    { name: 'Favorite', icon: <Star size={20} />, active: false },
    { name: 'Recent Play', icon: <MonitorPlay size={20} />, active: false },
    { name: 'Bet History', icon: <FileClock size={20} />, active: false },
  ];

  return (
    <div className="hidden lg:flex flex-col w-64 bg-background p-4 border-r border-white/5 min-h-screen">
      <div className="border border-casino-gold rounded-2xl p-2 bg-casino-surface">
        <nav className="space-y-2">
          {menuItems.map((item, idx) => (
            <button
              key={idx}
              className={`w-full flex items-center px-4 py-3.5 rounded-xl border transition-all duration-200 ${item.active
                  ? theme === 'midnight-gold'
                    ? 'bg-gradient-to-r from-casino-gold/30 to-background border-casino-gold text-foreground shadow-inner'
                    : 'bg-gradient-to-r from-casino-gold/20 to-transparent border-casino-gold text-foreground shadow-inner'
                  : 'bg-casino-surfaceLight border-transparent text-muted hover:bg-white/5 hover:text-foreground'
                }`}
            >
              <span className={`mr-4 ${item.active ? 'text-casino-gold' : 'text-muted'}`}>
                {item.icon}
              </span>
              <span className={`text-[15px] ${item.active ? 'font-bold' : 'font-medium'}`}>{item.name}</span>
            </button>
          ))}
        </nav>
      </div>

      {/* Decorative background logo */}
      <div className="mt-auto opacity-5 flex justify-center pb-10">
        <span className="text-[120px] font-bold text-casino-gold">W</span>
      </div>
    </div>
  );
};

export default Sidebar;
