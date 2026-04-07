import React from 'react';
import { Star, User, UserCircle } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const GameCard = ({ 
  tableName = "Super MB 301", 
  dealerName = "LUSY", 
  players = 76, 
  countdown = "19", 
  imageSrc = "https://images.unsplash.com/photo-1596838132731-3301c3fd4317?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  onEnter
}) => {
  const { theme } = useTheme();
  return (
    <div className="bg-casino-surfaceLight border border-blue-500/50 hover:border-blue-400 blue-glow rounded-lg overflow-hidden flex flex-col transition-all duration-300">
      
      {/* Top Half: Dealer Image */}
      <div className="relative h-40 lg:h-48 w-full bg-black group">
        <img 
          src={imageSrc} 
          alt={tableName} 
          className="w-full h-full object-cover transition-opacity duration-300 opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-transparent to-transparent opacity-60"></div>
        
        {/* Top Right Star */}
        <button className="absolute top-2 right-2 p-1 bg-black/50 rounded hover:bg-black/80 transition-colors">
          <Star size={16} className="text-gray-400 hover:text-casino-gold" />
        </button>

        {/* Live Indicator (Optional UI touch) */}
        <div className="absolute top-2 left-2 flex space-x-1">
           <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></div>
           <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse delay-75"></div>
           <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse delay-150"></div>
        </div>
      </div>

      {/* Grid Pattern Area (Bead Road Simulation) */}
      <div className="relative h-24 lg:h-32 w-full flex items-center justify-center p-1 border-y bg-black/40 border-blue-900/50 transition-colors">
        <div className="w-full h-full border border-blue-900/30 transition-all" 
             style={{
               backgroundImage: 'linear-gradient(to right, rgba(59, 130, 246, 0.1) 1px, transparent 1px), linear-gradient(to bottom, rgba(59, 130, 246, 0.1) 1px, transparent 1px)',
               backgroundSize: '10px 10px'
             }}>
          
          {/* Simulated Beads */}
          <div className="w-2 h-2 rounded-full border border-red-500 absolute top-1 left-1"></div>
          <div className="w-2 h-2 rounded-full border border-blue-500 absolute top-1 left-[12px]"></div>
          <div className="w-2 h-2 rounded-full bg-red-500 absolute top-[12px] left-1"></div>
          <div className="w-2 h-2 rounded-full bg-blue-500 absolute top-[23px] left-1"></div>
          <div className="w-2 h-2 rounded-full border border-red-500 absolute top-1 left-[23px]"></div>
        </div>

        {/* Overlay Graphic / Countdown */}
        {countdown ? (
          <div className="absolute right-2 bottom-2 rounded-full w-[50px] h-[50px] lg:w-[60px] lg:h-[60px] flex items-center justify-center border-4 shadow-lg z-10 bg-blue-700 border-blue-400">
             <span className="text-white font-bold text-xl lg:text-2xl">{countdown}</span>
          </div>
        ) : (
          <div className="absolute right-2 bottom-2 rounded-full w-[50px] h-[50px] lg:w-[60px] lg:h-[60px] flex items-center justify-center text-white font-bold text-xl lg:text-2xl shadow-lg z-10 bg-blue-700 border-blue-400">
             P
          </div>
        )}
      </div>

      {/* Footer Info Area */}
      <div className="p-2 lg:p-3 bg-casino-surface grid grid-cols-2 gap-2 items-center">
        
        {/* Left Stats */}
        <div className="flex flex-col">
          <span className="text-foreground font-bold text-sm lg:text-base truncate">{tableName}</span>
          <div className="flex items-center text-xs mt-1 space-x-3 text-casino-gold">
            <div className="flex items-center">
              <UserCircle size={12} className="mr-1 text-casino-gold" />
              <span>{dealerName}</span>
            </div>
            <div className="flex items-center">
              <User size={12} className="mr-1 text-casino-gold" />
              <span>{players}</span>
            </div>
          </div>
        </div>

        {/* Right Action */}
        <div className="flex justify-end">
          <button 
            className="px-4 py-1.5 rounded text-sm font-black shadow-md transition-all active:scale-95 w-full max-w-[100px] uppercase tracking-wider bg-gradient-to-b from-[#FFF08A] to-[#CA8A04] text-[#020617] border border-yellow-200 gold-glow"
            onClick={onEnter}
          >
            Enter
          </button>
        </div>
      </div>
    </div>
  );
};

export default GameCard;
