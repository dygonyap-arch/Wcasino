import React from 'react';
import { Volume2, FileText } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const HeroBanner = () => {
  const { theme } = useTheme();
  return (
    <div className="bg-casino-surface border border-blue-400 blue-glow rounded-2xl flex items-center justify-between px-4 py-2 mt-3 lg:mt-4 mb-3 lg:mb-4 transition-all duration-300">
      <Volume2 size={18} className="text-blue-400 mr-3" />
      <div className="flex-1 truncate text-[15px] font-medium text-foreground text-left">
        Welcome to W Casino~ Wish you good luck!
      </div>
      <button className="p-2 rounded-xl border border-blue-500/30 text-muted hover:text-casino-gold hover:border-casino-gold transition-colors ml-3">
        <FileText size={18} />
      </button>
    </div>
  );
};

export default HeroBanner;
