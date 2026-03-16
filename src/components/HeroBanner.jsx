import React from 'react';
import { Volume2, FileText } from 'lucide-react';

const HeroBanner = () => {
  return (
    <div className="bg-casino-surface border border-casino-gold rounded-2xl flex items-center justify-between px-4 py-2 mt-3 lg:mt-4 mb-3 lg:mb-4">
      <Volume2 size={18} className="text-[#555555] mr-3" />
      <div className="flex-1 truncate text-[15px] font-medium text-foreground text-left">
        Welcome to W Casino~ Wish you good luck!
      </div>
      <button className="p-2 rounded-xl border border-white/10 text-muted hover:text-casino-gold hover:border-casino-gold transition-colors ml-3">
        <FileText size={18} />
      </button>
    </div>
  );
};

export default HeroBanner;
