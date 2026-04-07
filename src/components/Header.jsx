import React from 'react';
import { Globe, LogOut, Menu, User, Wallet, Settings } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import logo from '../assets/logo.png';

const Header = () => {
  const { theme } = useTheme();

  return (
    <header className="w-full">
      <div className="flex flex-col lg:flex-row justify-between items-center w-full bg-casino-surface border border-blue-500/50 blue-glow rounded-2xl py-2 px-3 lg:px-4 transition-all duration-300">
        
        {/* Top Row for Mobile / Main Row for Desktop */}
        <div className="flex justify-between items-center w-full lg:w-auto">
          <div className="flex items-center space-x-2 h-10">
            <img src={logo} alt="W CASINO" className="h-full w-auto object-contain" />
          </div>

          {/* Mobile Header Icons (Hidden on Desktop) */}
          <div className="flex lg:hidden items-center space-x-2 relative">
            <button className="p-2 border border-casino-gold rounded-lg text-casino-gold hover:bg-casino-gold/10 transition-colors"><Globe size={18} /></button>
            <button className="p-2 border border-casino-gold rounded-lg text-casino-gold hover:bg-casino-gold/10 transition-colors"><Menu size={18} /></button>
            <button className="p-2 border border-casino-gold rounded-lg text-casino-gold hover:bg-casino-gold/10 transition-colors"><LogOut size={18} /></button>
          </div>
        </div>

        {/* User Info & Desktop Actions */}
        <div className="w-full lg:w-auto flex flex-col lg:flex-row mt-3 lg:mt-0 gap-3">
          
          {/* User Stats Box */}
          <div className="flex space-x-2 w-full lg:w-auto">
            <div className="flex-1 lg:flex-none flex items-center bg-casino-surfaceLight px-4 py-2.5 rounded-xl border border-blue-500/30 transition-all">
              <User size={16} className="text-casino-gold mr-3" />
              <span className="text-[15px] font-medium text-foreground">01836825754</span>
            </div>
            <div className="flex-1 lg:flex-none flex items-center bg-casino-surfaceLight px-4 py-2.5 rounded-xl border border-blue-500/30 transition-all">
              <Wallet size={16} className="text-casino-gold mr-3" />
              <span className="text-[15px] font-medium text-foreground">MYR: 34.00</span>
            </div>
          </div>

          {/* Desktop Header Theme Switcher & Icons (Hidden on Mobile) */}
          <div className="hidden lg:flex items-center space-x-2">
            
            <button className="p-2.5 border border-yellow-500/50 text-casino-gold hover:bg-yellow-500/10 rounded-xl transition-colors">
              <Globe size={18} />
            </button>
            <button className="p-2.5 border border-yellow-500/50 text-casino-gold hover:bg-yellow-500/10 rounded-xl transition-colors">
              <Settings size={18} />
            </button>
            <button className="p-2.5 border border-yellow-500/50 text-casino-gold hover:bg-yellow-500/10 rounded-xl transition-colors">
              <LogOut size={18} />
            </button>
          </div>
          
        </div>
      </div>
    </header>
  );
};

export default Header;
