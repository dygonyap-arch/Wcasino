import React, { useState, useEffect } from 'react';
import { Globe, Palette, LogOut, Menu, User, Wallet, Settings } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const themes = [
  { value: 'default', label: 'Default' },
  { value: 'royal-white', label: 'Royal White' },
  { value: 'midnight-gold', label: 'Midnight Gold' },
];

const Header = () => {
  const { theme, setTheme } = useTheme();
  const [showThemeToast, setShowThemeToast] = useState(false);
  const [toastLabel, setToastLabel] = useState('');

  const cycleTheme = () => {
    const currentIdx = themes.findIndex((t) => t.value === theme);
    const nextIdx = (currentIdx + 1) % themes.length;
    const next = themes[nextIdx];
    setTheme(next.value);
    setToastLabel(next.label);
    setShowThemeToast(true);
  };

  useEffect(() => {
    if (showThemeToast) {
      const timer = setTimeout(() => setShowThemeToast(false), 1500);
      return () => clearTimeout(timer);
    }
  }, [showThemeToast]);

  return (
    <header className="w-full">
      <div className="flex flex-col lg:flex-row justify-between items-center w-full bg-casino-surface border border-casino-gold rounded-2xl py-2 px-3 lg:px-4">
        
        {/* Top Row for Mobile / Main Row for Desktop */}
        <div className="flex justify-between items-center w-full lg:w-auto">
          <div className="flex items-center space-x-2">
            {/* Logo Placeholder */}
            <div className="w-10 h-10 rounded-full border border-casino-gold flex items-center justify-center bg-background">
              <span className="text-casino-gold font-bold text-xl">W</span>
            </div>
            <div>
              <h1 className="text-casino-gold font-bold text-xl leading-none">W CASINO</h1>
              <span className="text-on-accent text-[10px] uppercase tracking-widest bg-casino-gold px-1 rounded-sm mt-0.5 inline-block font-bold">Live Casino</span>
            </div>
          </div>

          {/* Mobile Header Icons (Hidden on Desktop) */}
          <div className="flex lg:hidden items-center space-x-2 relative">
            <button className="p-2 border border-casino-gold rounded-lg text-casino-gold hover:bg-casino-gold/10 transition-colors"><Globe size={18} /></button>
            
            {/* Theme Cycler Button */}
            <button
              onClick={cycleTheme}
              className="p-2 border border-casino-gold rounded-lg text-casino-gold hover:bg-casino-gold/10 transition-colors relative"
              title={`Theme: ${themes.find(t => t.value === theme)?.label}`}
            >
              <Palette size={18} />
            </button>

            <button className="p-2 border border-casino-gold rounded-lg text-casino-gold hover:bg-casino-gold/10 transition-colors"><Menu size={18} /></button>
            <button className="p-2 border border-casino-gold rounded-lg text-casino-gold hover:bg-casino-gold/10 transition-colors"><LogOut size={18} /></button>

            {/* Theme Toast */}
            {showThemeToast && (
              <div className="absolute -bottom-9 left-1/2 -translate-x-1/2 bg-casino-gold text-on-accent text-[11px] font-bold px-3 py-1 rounded-lg shadow-lg whitespace-nowrap z-50 animate-pulse">
                {toastLabel}
              </div>
            )}
          </div>
        </div>

        {/* User Info & Desktop Actions */}
        <div className="w-full lg:w-auto flex flex-col lg:flex-row mt-3 lg:mt-0 gap-3">
          
          {/* User Stats Box */}
          <div className="flex space-x-2 w-full lg:w-auto">
            <div className="flex-1 lg:flex-none flex items-center bg-casino-surfaceLight px-4 py-2.5 rounded-xl">
              <User size={16} className="text-casino-gold mr-3" />
              <span className="text-[15px] font-medium text-foreground">01836825754</span>
            </div>
            <div className="flex-1 lg:flex-none flex items-center bg-casino-surfaceLight px-4 py-2.5 rounded-xl">
              <Wallet size={16} className="text-casino-gold mr-3" />
              <span className="text-[15px] font-medium text-foreground">MYR: 34.00</span>
            </div>
          </div>

          {/* Desktop Header Theme Switcher & Icons (Hidden on Mobile) */}
          <div className="hidden lg:flex items-center space-x-2">
            
            {/* Theme Dropdown */}
            <div className="relative mr-2">
              <select
                value={theme}
                onChange={(e) => setTheme(e.target.value)}
                className="appearance-none bg-casino-surfaceLight border border-casino-gold text-foreground text-sm font-medium rounded-xl px-3 py-2 pr-8 outline-none focus:ring-1 focus:ring-casino-gold cursor-pointer"
              >
                <option value="default">Default Theme</option>
                <option value="royal-white">Royal White Theme</option>
                <option value="midnight-gold">Midnight Gold Theme</option>
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-foreground">
                <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                  <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
                </svg>
              </div>
            </div>

            <button className="p-2.5 border border-casino-gold rounded-xl text-casino-gold hover:bg-casino-gold/10 transition-colors">
              <Globe size={18} />
            </button>
            <button className="p-2.5 border border-casino-gold rounded-xl text-casino-gold hover:bg-casino-gold/10 transition-colors">
              <Settings size={18} />
            </button>
            <button className="p-2.5 border border-casino-gold rounded-xl text-casino-gold hover:bg-casino-gold/10 transition-colors">
              <LogOut size={18} />
            </button>
          </div>
          
        </div>
      </div>
    </header>
  );
};

export default Header;
