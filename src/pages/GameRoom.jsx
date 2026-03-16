import React, { useState, useEffect } from 'react';
import { User, Wallet, Wifi, Menu, Home, Send, ChevronUp, Palette } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const themes = [
  { value: 'default', label: 'Default' },
  { value: 'royal-white', label: 'Royal White' },
  { value: 'midnight-gold', label: 'Midnight Gold' },
];

const GameRoom = ({ tableName, onBack }) => {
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
    <div className="h-full w-full bg-background text-foreground font-sans overflow-hidden flex flex-col select-none text-xs">
      
      {/* ---------------- MOBILE HEADER ---------------- */}
      <div className="lg:hidden flex justify-between items-center px-3 py-1 bg-casino-surface border-b border-black">
        <div className="flex space-x-6">
          <div className="flex flex-col gap-0.5">
            <span className="flex items-center text-foreground text-[11px]"><User className="w-3.5 h-3.5 mr-1.5 text-casino-gold"/> xtSNOPG</span>
            <span className="flex items-center text-foreground text-[11px]"><Wallet className="w-3.5 h-3.5 mr-1.5 text-casino-gold"/> MYR: 34.00</span>
          </div>
          <div className="flex flex-col gap-0.5">
            <span className="flex items-center text-foreground text-[11px]"><span className="w-3.5 h-3.5 flex items-center justify-center mr-1.5 text-casino-gold text-[13px]">&#9824;</span> {tableName}</span>
            <span className="flex items-center text-foreground text-[11px]"><span className="w-3.5 h-3.5 flex items-center justify-center mr-1.5 text-casino-gold text-[12px]">&#9673;</span> MYR: 0.00</span>
          </div>
        </div>
        <div className="flex space-x-2 relative">
          <button className="p-1 border border-casino-gold rounded-md text-casino-gold hover:bg-casino-gold/10 bg-black/30"><Wifi className="w-4 h-4" /></button>
          <button onClick={cycleTheme} className="p-1 border border-casino-gold rounded-md text-casino-gold hover:bg-casino-gold/10 bg-black/30" title={`Theme: ${themes.find(t => t.value === theme)?.label}`}><Palette className="w-4 h-4" /></button>
          <button className="p-1 border border-casino-gold rounded-md text-casino-gold hover:bg-casino-gold/10 bg-black/30"><Menu className="w-4 h-4" /></button>
          <button className="p-1 border border-casino-gold rounded-md text-casino-gold hover:bg-casino-gold/10 bg-black/30" onClick={onBack}><Home className="w-4 h-4" /></button>
          {showThemeToast && (
            <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 bg-casino-gold text-on-accent text-[10px] font-bold px-2 py-0.5 rounded-lg shadow-lg whitespace-nowrap z-50 animate-pulse">
              {toastLabel}
            </div>
          )}
        </div>
      </div>

      {/* ---------------- MAIN CONTENT AREA ---------------- */}
      <div className="flex-1 w-full flex flex-col lg:flex-row gap-0.5 lg:gap-1 min-h-0 bg-background">
        
        {/* === TOP ROW (Desktop) === */}
        {/* Desktop Left Col: User + Tips */}
        <div className="hidden lg:flex flex-col w-[240px] gap-1 lg:h-[60%] shrink-0">
          <div className="bg-casino-surface border border-white/5 rounded-md p-3 space-y-2">
             <div className="flex items-center space-x-2"><User className="w-3 h-3 text-casino-gold"/><span className="text-casino-gold">ID:</span><span className="text-foreground">xtSNOPG</span></div>
             <div className="flex items-center space-x-2"><Wallet className="w-3 h-3 text-casino-gold"/><span className="text-casino-gold">Credit:</span><span className="text-foreground">MYR: 34.00</span></div>
             <div className="flex items-center space-x-2"><span className="w-3 h-3 flex justify-center text-casino-gold">⚙</span><span className="text-casino-gold">Total Bet:</span><span className="text-foreground">0.00</span></div>
             <div className="flex items-center space-x-2"><span className="w-3 h-3 flex justify-center text-casino-gold">☆</span><span className="text-casino-gold">Win:</span><span className="text-foreground">0.00</span></div>
          </div>
          <div className="bg-casino-surface border border-white/5 rounded-md p-3 flex-1 flex flex-col relative overflow-hidden">
             <div className="text-foreground font-semibold mb-2">TIPS</div>
             <div className="h-px bg-white/20 w-full mb-2"></div>
             {/* Yellow decoration stripe */}
             <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-12 bg-casino-gold rounded-r-sm"></div>
          </div>
        </div>

        {/* Center/Video & Betting Area Wrapper */}
        <div className="flex-1 flex flex-col min-w-0 min-h-0 gap-0.5 lg:gap-1">
           
           {/* === VIDEO ROW === */}
           <div className="flex lg:h-[60%] lg:gap-1 shrink-0">
              
              {/* Video Player Box */}
              <div className="relative flex-1 bg-black rounded border border-white/10 overflow-hidden group">
                 <img src="https://images.unsplash.com/photo-1596838132731-3301c3fd4317?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" alt="Video Feed" className="w-full h-full object-cover" />
                 
                 {/* Video Overlays */}

                 {/* Top Left Telegram Box */}
                 <div className="absolute top-24 lg:top-auto lg:bottom-1/4 left-2 flex flex-row items-center space-x-2 bg-black/60 px-2 py-1 rounded-sm border border-cyan-500/30">
                    <div className="flex flex-col items-center border-r border-cyan-500/30 pr-2">
                       <span className="text-white font-bold text-[10px]">XD</span>
                       <span className="text-white font-bold text-[10px]">01</span>
                    </div>
                    <div className="flex flex-col pl-1">
                       <div className="flex items-center space-x-1">
                          <div className="w-3.5 h-3.5 bg-blue-500 rounded-full flex items-center justify-center"><Send className="w-2 h-2 text-white -ml-0.5" /></div>
                          <span className="text-[9px] text-white">@gw_xs01</span>
                       </div>
                    </div>
                 </div>
                 
                 <div className="absolute top-2 right-2 lg:hidden hidden">
                    <button className="w-10 h-10 rounded-full bg-background/50 border border-casino-gold text-casino-gold text-[10px] font-bold flex items-center justify-center">DEALING</button>
                 </div>

                 {/* Timer Overlay (Top Right inside video) */}
                 <div className="absolute top-4 right-4 lg:top-10 lg:right-10 w-[45px] h-[45px] lg:w-20 lg:h-20 rounded-full border-[3px] border-l-transparent border-t-transparent border-r-[#00e5ff] border-b-[#00e5ff] flex items-center justify-center bg-black/70 backdrop-blur-sm z-10 shadow-lg">
                    <span className="text-white text-[22px] font-bold font-sans">18</span>
                 </div>

                 {/* Tip Overlay (Right Side) */}
                 <div className="absolute right-4 bottom-14 lg:right-10 lg:bottom-10 w-10 h-10 lg:w-16 lg:h-16 rounded-full flex items-center justify-center cursor-pointer hover:scale-105 transition-transform shadow-[0_0_10px_2px_rgba(255,0,0,0.5)] z-10"
                      style={{ background: 'radial-gradient(circle, #000 60%, transparent 100%)', padding: '2px' }}>
                    <div className="w-full h-full rounded-full flex flex-col items-center justify-center bg-black" style={{ background: 'radial-gradient(circle, #000 0%, #111 100%)', boxShadow: 'inset 0 0 10px rgba(255,255,255,0.2), 0 0 0 2px hsl(0, 100%, 50%), 0 0 0 3px hsl(60, 100%, 50%), 0 0 0 4px hsl(120, 100%, 50%), 0 0 0 5px hsl(240, 100%, 50%)' }}>
                       <span className="text-white text-[12px] lg:text-lg font-bold">Tip</span>
                    </div>
                 </div>

                 {/* Mobile Chat & Info Bar */}
                 <div className="absolute bottom-0 left-0 w-full lg:hidden flex flex-col z-10">
                    
                    {/* Chat Input Floating */}
                    <div className="px-2 pb-2">
                       <div className="bg-black/50 border border-white/20 rounded-full flex px-3 py-1 items-center w-[160px]">
                          <span className="text-gray-300 text-[11px] flex-1">Click to chat</span>
                          <Send className="w-3 h-3 text-white -rotate-45" />
                       </div>
                    </div>

                    {/* Bottom Info Bar */}
                    <div className="bg-black/70 w-full flex justify-between items-center px-3 py-1 text-[11px]">
                       <span className="text-white">GID:01701112</span>
                       <span className="text-casino-gold flex items-center gap-1 font-semibold tracking-wide">MYR: 1-MYR: 1K <ChevronUp className="w-3.5 h-3.5 text-casino-gold"/></span>
                    </div>
                 </div>
              </div>

              {/* Desktop Right Col: Header buttons & Chat box */}
              <div className="hidden lg:flex flex-col w-[250px] gap-2 shrink-0">
                <div className="flex justify-end space-x-2 relative">
                  <button className="p-2 border border-casino-gold/50 rounded text-casino-gold hover:bg-casino-gold/10 bg-casino-surface"><Wifi className="w-4 h-4" /></button>
                  <button onClick={cycleTheme} className="p-2 border border-casino-gold/50 rounded text-casino-gold hover:bg-casino-gold/10 bg-casino-surface" title={`Theme: ${themes.find(t => t.value === theme)?.label}`}><Palette className="w-4 h-4" /></button>
                  <button className="p-2 border border-casino-gold/50 rounded text-casino-gold hover:bg-casino-gold/10 bg-casino-surface"><Menu className="w-4 h-4" /></button>
                  <button className="p-2 border border-casino-gold/50 rounded text-casino-gold hover:bg-casino-gold/10 bg-casino-surface" onClick={onBack}><Home className="w-4 h-4" /></button>
                  {showThemeToast && (
                    <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 bg-casino-gold text-on-accent text-[10px] font-bold px-2 py-0.5 rounded-lg shadow-lg whitespace-nowrap z-50 animate-pulse">
                      {toastLabel}
                    </div>
                  )}
                </div>
                <div className="bg-casino-surface border border-white/10 rounded-md flex-1 p-2 flex flex-col justify-end relative">
                   <div className="absolute top-2 left-2 text-[10px] text-gray-400 space-y-1">
                      <div className="text-gray-500">r**9:</div>
                      <div className="text-gray-400">bù <span className="text-transparent">3tr</span> luon</div>
                   </div>
                   <div className="bg-background border border-white/20 rounded flex items-center px-2 py-1.5 mt-2 transition-colors focus-within:border-gray-400">
                      <input type="text" placeholder="Click to chat" className="bg-transparent outline-none text-foreground text-[11px] flex-1 placeholder-gray-500" />
                      <Send className="w-3 h-3 text-foreground cursor-pointer" />
                   </div>
                </div>
              </div>
           </div>

           {/* === BETTING BLOCKS ROW === */}
           <div className="flex-1 flex gap-0.5 lg:gap-1 lg:h-[40%]">
              
              {/* Desktop Left Roadmaps */}
              <div className="hidden lg:flex flex-col w-[240px] gap-0.5 shrink-0">
                 {/* Roadmap Top */}
                 <div className="bg-white flex-1 border border-white/10 rounded overflow-hidden">
                    <img src="https://via.placeholder.com/300x120/ffffff/aaaaaa?text=Roadmap+Grid" className="w-full h-full object-cover opacity-30" />
                 </div>
                 {/* Roadmap Bottom */}
                 <div className="bg-white flex-1 border border-white/10 rounded overflow-hidden">
                    <img src="https://via.placeholder.com/300x120/ffffff/aaaaaa?text=Roadmap+Grid" className="w-full h-full object-cover opacity-30" />
                 </div>
                 {/* Stats Block */}
                 <div className="bg-casino-surfaceLight flex justify-between p-1 rounded border border-white/10 items-center">
                    <div className="flex flex-col items-center flex-1 border-r border-white/10"><div className="w-3 h-3 rounded-full bg-background border border-white text-[8px] flex justify-center items-center">0</div><span className="text-gray-400">1</span></div>
                    <div className="flex flex-col items-center flex-1 border-r border-white/10"><div className="w-3 h-3 rounded-full bg-blue-500 border border-white text-[8px] flex justify-center items-center">1</div><span className="text-foreground">24</span></div>
                    <div className="flex flex-col items-center flex-1 border-r border-white/10"><div className="w-3 h-3 rounded-full bg-green-500 border border-white text-[8px] flex justify-center items-center">2</div><span className="text-foreground">37</span></div>
                    <div className="flex flex-col items-center flex-1 border-r border-white/10"><div className="w-3 h-3 rounded-full bg-yellow-400 border border-white text-[8px] flex justify-center items-center text-black">3</div><span className="text-foreground">28</span></div>
                    <div className="flex flex-col items-center flex-1 border-r border-white/10"><div className="w-3 h-3 rounded-full bg-red-500 border border-white text-[8px] flex justify-center items-center">4</div><span className="text-foreground">6</span></div>
                    <div className="flex flex-col items-center flex-1"><span className="text-[10px] text-gray-400">Total</span><span className="text-foreground">96</span></div>
                 </div>
              </div>

              {/* BETTING OPTIONS CENTER */}
              <div className="flex-1 grid grid-cols-4 grid-rows-6 gap-0.5 min-w-0 bg-casino-surface p-0.5 rounded border border-casino-gold/20">
                 
                 {/* 0 */}
                 <div className="bg-casino-surfaceLight border-[1.5px] border-casino-gold/20 rounded-md flex flex-col justify-center items-center relative hover:bg-casino-gold/10 cursor-pointer col-start-1 row-start-1 row-span-2 group">
                    <div className="flex items-center gap-0.5 mb-1 bg-black/40 px-1 py-[2px] rounded-full">
                       <div className="w-[8px] h-[8px] rounded-full bg-white shadow-sm"></div>
                       <div className="w-[8px] h-[8px] rounded-full bg-white shadow-sm"></div>
                       <div className="w-[8px] h-[8px] rounded-full bg-white shadow-sm"></div>
                       <div className="w-3.5 h-3.5 rounded-full border border-gray-400 text-[8px] flex items-center justify-center font-bold text-foreground ml-0.5 font-sans">0</div>
                    </div>
                    <span className="text-foreground font-bold text-[10px] lg:text-sm">1:13</span>
                 </div>
                 {/* 1 */}
                 <div className="bg-casino-surfaceLight border-[1.5px] border-casino-gold/20 rounded-md flex flex-col justify-center items-center relative hover:bg-casino-gold/10 cursor-pointer col-start-1 row-start-3 row-span-2 group">
                    <div className="flex items-center gap-0.5 mb-1 bg-black/40 px-1 py-[2px] rounded-full">
                       <div className="w-[8px] h-[8px] rounded-full bg-white shadow-sm"></div>
                       <div className="w-[8px] h-[8px] rounded-full bg-white shadow-sm"></div>
                       <div className="w-[8px] h-[8px] rounded-full bg-[#ff2a2a] shadow-sm"></div>
                       <div className="w-3.5 h-3.5 rounded-full bg-[#ff2a2a] text-[8px] flex items-center justify-center font-bold text-white ml-0.5 shadow-sm font-sans">1</div>
                    </div>
                    <span className="text-foreground font-bold text-[10px] lg:text-sm">1:2.60</span>
                 </div>
                 {/* 2 */}
                 <div className="bg-casino-surfaceLight border-[1.5px] border-casino-gold/20 rounded-md flex flex-col justify-center items-center relative hover:bg-casino-gold/10 cursor-pointer col-start-1 row-start-5 row-span-2 group">
                    <div className="flex items-center gap-0.5 mb-1 bg-black/40 px-1 py-[2px] rounded-full">
                       <div className="w-[8px] h-[8px] rounded-full bg-white shadow-sm"></div>
                       <div className="w-[8px] h-[8px] rounded-full bg-[#ff2a2a] shadow-sm"></div>
                       <div className="w-[8px] h-[8px] rounded-full bg-[#ff2a2a] shadow-sm"></div>
                       <div className="w-3.5 h-3.5 rounded-full bg-[#ff2a2a] text-[8px] flex items-center justify-center font-bold text-white ml-0.5 shadow-sm font-sans">2</div>
                    </div>
                    <span className="text-foreground font-bold text-[10px] lg:text-sm">1:1.60</span>
                 </div>

                 {/* EVEN */}
                 <div className="bg-casino-surfaceLight border-[1.5px] border-casino-gold/30 hover:border-[#00e5ff] rounded-md flex flex-col justify-center items-center relative cursor-pointer col-start-2 row-start-1 row-span-3 group transition-colors">
                    <div className="absolute top-1 left-1.5 w-[22px] h-[22px] lg:w-8 lg:h-8 rounded-full border border-gray-400 flex items-center justify-center text-[7px] lg:text-[10px] bg-[#111] text-white font-bold shadow-inner">65%</div>
                    <span className="text-[#00e5ff] font-sans font-medium text-[15px] lg:text-2xl tracking-wide mb-0.5">EVEN</span>
                    <span className="text-foreground font-bold text-[10px] lg:text-sm">1:0.96</span>
                    <div className="absolute bottom-1 w-full flex justify-center gap-2 text-[9px] lg:text-[10px] text-casino-gold font-bold">
                       <span className="flex items-center gap-0.5"><span className="w-3 h-3 rounded-full border border-casino-gold flex items-center justify-center text-[7px] bg-casino-gold/10 leading-none">⚙</span>1.0K</span>
                       <span className="flex items-center text-[#4ade80] gap-0.5"><User className="w-3 h-3"/>20</span>
                    </div>
                 </div>

                 {/* ODD */}
                 <div className="bg-casino-surfaceLight border-[1.5px] border-casino-gold/30 hover:border-[#ff2a2a] rounded-md flex flex-col justify-center items-center relative cursor-pointer col-start-3 row-start-1 row-span-3 group transition-colors">
                    <div className="absolute top-1 right-1.5 w-[22px] h-[22px] lg:w-8 lg:h-8 rounded-full border border-gray-400 flex items-center justify-center text-[7px] lg:text-[10px] bg-[#111] text-white font-bold shadow-inner">35%</div>
                    <span className="text-[#ff3333] font-sans font-medium text-[15px] lg:text-2xl tracking-wide mb-0.5">ODD</span>
                    <span className="text-foreground font-bold text-[10px] lg:text-sm">1:0.96</span>
                    <div className="absolute bottom-1 w-full flex justify-center gap-2 text-[9px] lg:text-[10px] text-casino-gold font-bold">
                       <span className="flex items-center text-[#4ade80] gap-0.5"><User className="w-3 h-3"/>17</span>
                       <span className="flex items-center gap-0.5"><span className="w-3 h-3 rounded-full border border-casino-gold flex items-center justify-center text-[7px] bg-casino-gold/10 leading-none">⚙</span>561</span>
                    </div>
                 </div>

                 {/* SMALL */}
                 <div className="bg-casino-surfaceLight border-[1.5px] border-casino-gold/30 hover:border-[#00e5ff] rounded-md flex flex-col justify-center items-center relative cursor-pointer col-start-2 row-start-4 row-span-3 transition-colors">
                    <div className="absolute top-1 left-1.5 w-[22px] h-[22px] lg:w-8 lg:h-8 rounded-full border border-gray-400 flex items-center justify-center text-[7px] lg:text-[10px] bg-[#111] text-white font-bold shadow-inner">65%</div>
                    <span className="text-[#00e5ff] font-sans font-medium text-[15px] lg:text-2xl tracking-wide mb-0.5">SMALL</span>
                    <span className="text-foreground font-bold text-[10px] lg:text-sm">1:1.95</span>
                    <div className="absolute bottom-1 w-full flex justify-center gap-2 text-[9px] lg:text-[10px] text-casino-gold font-bold">
                       <span className="flex items-center gap-0.5"><span className="w-3 h-3 rounded-full border border-casino-gold flex items-center justify-center text-[7px] bg-casino-gold/10 leading-none">⚙</span>1.7K</span>
                       <span className="flex items-center text-[#4ade80] gap-0.5"><User className="w-3 h-3"/>22</span>
                    </div>
                 </div>

                 {/* BIG */}
                 <div className="bg-casino-surfaceLight border-[1.5px] border-casino-gold/30 hover:border-[#ff2a2a] rounded-md flex flex-col justify-center items-center relative cursor-pointer col-start-3 row-start-4 row-span-3 transition-colors">
                    <div className="absolute top-1 right-1.5 w-[22px] h-[22px] lg:w-8 lg:h-8 rounded-full border border-gray-400 flex items-center justify-center text-[7px] lg:text-[10px] bg-[#111] text-white font-bold shadow-inner">35%</div>
                    <span className="text-[#ff3333] font-sans font-medium text-[15px] lg:text-2xl tracking-wide mb-0.5">BIG</span>
                    <span className="text-foreground font-bold text-[10px] lg:text-sm">1:1.95</span>
                    <div className="absolute bottom-1 w-full flex justify-center gap-2 text-[9px] lg:text-[10px] text-casino-gold font-bold">
                       <span className="flex items-center text-[#4ade80] gap-0.5"><User className="w-3 h-3"/>19</span>
                       <span className="flex items-center gap-0.5"><span className="w-3 h-3 rounded-full border border-casino-gold flex items-center justify-center text-[7px] bg-casino-gold/10 leading-none">⚙</span>921</span>
                    </div>
                 </div>

                 {/* 4 */}
                 <div className="bg-casino-surfaceLight border-[1.5px] border-casino-gold/20 rounded-md flex flex-col justify-center items-center relative hover:bg-casino-gold/10 cursor-pointer col-start-4 row-start-1 row-span-2 group">
                    <div className="flex items-center gap-0.5 mb-1 bg-black/40 px-1 py-[2px] rounded-full">
                       <div className="w-[8px] h-[8px] rounded-full bg-[#ff2a2a] shadow-sm"></div>
                       <div className="w-[8px] h-[8px] rounded-full bg-[#ff2a2a] shadow-sm"></div>
                       <div className="w-[8px] h-[8px] rounded-full bg-[#ff2a2a] shadow-sm"></div>
                       <div className="w-3.5 h-3.5 rounded-full bg-[#ff2a2a] text-[8px] flex items-center justify-center font-bold text-white ml-0.5 shadow-sm font-sans">4</div>
                    </div>
                    <span className="text-foreground font-bold text-[10px] lg:text-sm">1:13</span>
                 </div>
                 {/* 3 */}
                 <div className="bg-casino-surfaceLight border-[1.5px] border-casino-gold/20 rounded-md flex flex-col justify-center items-center relative hover:bg-casino-gold/10 cursor-pointer col-start-4 row-start-3 row-span-2 group">
                    <div className="flex items-center gap-0.5 mb-1 bg-black/40 px-1 py-[2px] rounded-full">
                       <div className="w-[8px] h-[8px] rounded-full bg-[#ff2a2a] shadow-sm"></div>
                       <div className="w-[8px] h-[8px] rounded-full bg-[#ff2a2a] shadow-sm"></div>
                       <div className="w-[8px] h-[8px] rounded-full bg-white shadow-sm"></div>
                       <div className="w-3.5 h-3.5 rounded-full border border-gray-400 text-[8px] flex items-center justify-center font-bold text-foreground ml-0.5 font-sans">3</div>
                    </div>
                    <span className="text-foreground font-bold text-[10px] lg:text-sm">1:2.60</span>
                 </div>
                 {/* 7 dots */}
                 <div className="bg-casino-surfaceLight border-[1.5px] border-casino-gold/20 rounded-md flex flex-col justify-center items-center relative hover:bg-casino-gold/10 cursor-pointer col-start-4 row-start-5 row-span-2 group">
                    <div className="flex gap-0.5 mb-1 px-1 flex-wrap justify-center w-[95%] bg-black/40 py-[2px] rounded-full">
                       <div className="w-[6px] h-[6px] rounded-full bg-white shadow-sm"></div>
                       <div className="w-[6px] h-[6px] rounded-full bg-white shadow-sm"></div>
                       <div className="w-[6px] h-[6px] rounded-full bg-white shadow-sm"></div>
                       <div className="w-[6px] h-[6px] rounded-full bg-white shadow-sm"></div>
                       <div className="w-[6px] h-[6px] rounded-full bg-[#ff2a2a] shadow-sm"></div>
                       <div className="w-[6px] h-[6px] rounded-full bg-[#ff2a2a] shadow-sm"></div>
                       <div className="w-[6px] h-[6px] rounded-full bg-[#ff2a2a] shadow-sm"></div>
                    </div>
                    <span className="text-foreground font-bold text-[10px] lg:text-sm">1:6.50</span>
                 </div>
               </div>
               
               {/* Desktop Right Roadmaps */}
              <div className="hidden lg:flex flex-col w-[250px] gap-0.5 shrink-0">
                 {/* Roadmap Top */}
                 <div className="bg-white flex-1 border border-white/10 rounded overflow-hidden relative">
                    <img src="https://via.placeholder.com/300x120/ffffff/aaaaaa?text=Roadmap+Grid" className="w-full h-full object-cover opacity-30" />
                    <div className="absolute inset-0 flex items-center justify-center text-gray-200/50 text-2xl font-bold font-serif pointer-events-none">BIG/SMALL</div>
                 </div>
                 {/* Roadmap Bottom */}
                 <div className="bg-white flex-1 border border-white/10 rounded overflow-hidden relative">
                    <img src="https://via.placeholder.com/300x120/ffffff/aaaaaa?text=Roadmap+Grid" className="w-full h-full object-cover opacity-30" />
                    <div className="absolute inset-0 flex items-center justify-center text-gray-200/50 text-2xl font-bold font-serif pointer-events-none">ODD/EVEN</div>
                 </div>
                 {/* Stats Block */}
                 <div className="bg-casino-surfaceLight flex justify-between p-1 rounded border border-white/10 items-center">
                    <div className="flex flex-col items-center flex-1 border-r border-white/10"><span className="text-red-500 font-bold text-[10px]">BIG</span><span className="text-foreground">34</span></div>
                    <div className="flex flex-col items-center flex-1 border-r border-white/10"><span className="text-cyan-400 font-bold text-[10px]">SMALL</span><span className="text-foreground">25</span></div>
                    <div className="flex flex-col items-center flex-1 border-r border-white/10"><span className="text-red-500 font-bold text-[10px]">ODD</span><span className="text-foreground">52</span></div>
                    <div className="flex flex-col items-center flex-1 border-r border-white/10"><span className="text-cyan-400 font-bold text-[10px]">EVEN</span><span className="text-foreground">44</span></div>
                    <div className="flex flex-col items-center flex-1"><span className="text-[10px] text-gray-400">Total</span><span className="text-foreground">96</span></div>
                 </div>
              </div>

           </div>

        </div>

        {/* Mobile ONLY: Stats & Roadmaps (Replaces Desktop Sidebars) */}
        <div className="lg:hidden flex flex-col gap-0.5 pb-0.5">
           {/* Mobile Stats Row Combined */}
           <div className="bg-casino-surfaceLight flex rounded border border-casino-gold/20 items-center overflow-x-auto whitespace-nowrap h-[32px] px-1 gap-2">
              <div className="flex space-x-1 shrink-0">
                 <div className="flex flex-col items-center justify-center border border-gray-600/50 rounded px-1.5 min-w-[32px] h-[24px]">
                    <span className="text-[#ff3333] text-[7px] font-bold leading-none">BIG</span>
                    <span className="text-foreground text-[10px] font-bold leading-none mt-0.5">34</span>
                 </div>
                 <div className="flex flex-col items-center justify-center border border-gray-600/50 rounded px-1.5 min-w-[32px] h-[24px]">
                    <span className="text-[#00e5ff] text-[7px] font-bold leading-none">SMALL</span>
                    <span className="text-foreground text-[10px] font-bold leading-none mt-0.5">43</span>
                 </div>
                 <div className="flex flex-col items-center justify-center border border-gray-600/50 rounded px-1.5 min-w-[32px] h-[24px]">
                    <span className="text-[#ff3333] text-[7px] font-bold leading-none">ODD</span>
                    <span className="text-foreground text-[10px] font-bold leading-none mt-0.5">67</span>
                 </div>
                 <div className="flex flex-col items-center justify-center border border-gray-600/50 rounded px-1.5 min-w-[32px] h-[24px]">
                    <span className="text-[#00e5ff] text-[7px] font-bold leading-none">EVEN</span>
                    <span className="text-foreground text-[10px] font-bold leading-none mt-0.5">44</span>
                 </div>
              </div>

              <div className="flex space-x-2 shrink-0 border-l border-gray-700 pl-2">
                 <div className="flex flex-col items-center justify-center">
                     <div className="w-[11px] h-[11px] rounded-full bg-black border border-white text-[7px] flex justify-center items-center text-white pb-[1px] font-bold">0</div>
                    <span className="text-foreground text-[9px]">7</span>
                 </div>
                 <div className="flex flex-col items-center justify-center">
                    <div className="w-[11px] h-[11px] rounded-full bg-[#3b82f6] border border-white text-[7px] flex justify-center items-center text-white pb-[1px] font-bold">1</div>
                    <span className="text-foreground text-[9px]">36</span>
                 </div>
                 <div className="flex flex-col items-center justify-center">
                    <div className="w-[11px] h-[11px] rounded-full bg-[#22c55e] border border-white text-[7px] flex justify-center items-center text-white pb-[1px] font-bold">2</div>
                    <span className="text-foreground text-[9px]">34</span>
                 </div>
                 <div className="flex flex-col items-center justify-center">
                    <div className="w-[11px] h-[11px] rounded-full bg-[#eab308] border border-white text-[7px] flex justify-center items-center text-black pb-[1px] font-bold">3</div>
                    <span className="text-foreground text-[9px]">31</span>
                 </div>
                 <div className="flex flex-col items-center justify-center">
                    <div className="w-[11px] h-[11px] rounded-full bg-[#ef4444] border border-white text-[7px] flex justify-center items-center text-white pb-[1px] font-bold">4</div>
                    <span className="text-foreground text-[9px]">3</span>
                 </div>
              </div>

              <div className="flex flex-col items-center justify-center border-l border-gray-700 pl-2 pr-1 shrink-0">
                 <span className="text-gray-400 text-[8px]">Total</span>
                 <span className="text-foreground text-[9px]">111</span>
              </div>
           </div>

           {/* Mobile Roadmaps Row */}
           <div className="flex gap-0.5 h-[85px] overflow-x-auto">
              <div className="min-w-[120px] w-[30%] bg-white rounded flex flex-col p-[1px]">
                 <div className="w-full h-full bg-[url('https://www.transparenttextures.com/patterns/grid-me.png')] bg-repeat bg-center opacity-70 border border-gray-300 rounded relative">
                     <span className="absolute bottom-1 right-1 px-1 bg-white border border-gray-400 font-bold text-gray-500 rounded text-[8px] flex items-center justify-center cursor-pointer hover:bg-gray-200">&#10021;</span>
                 </div>
              </div>
              <div className="min-w-[120px] w-[40%] bg-white rounded flex flex-col p-[1px]">
                 <div className="w-full h-full bg-[url('https://www.transparenttextures.com/patterns/grid-me.png')] bg-repeat bg-center opacity-70 border border-gray-300 rounded relative">
                     <span className="absolute bottom-1 right-1 px-1 bg-white border border-gray-400 font-bold text-gray-500 rounded text-[8px] flex items-center justify-center cursor-pointer hover:bg-gray-200">&#10021;</span>
                 </div>
              </div>
              <div className="min-w-[120px] w-[30%] bg-white rounded flex flex-col p-[1px]">
                 <div className="w-full h-full bg-[url('https://www.transparenttextures.com/patterns/grid-me.png')] bg-repeat bg-center opacity-70 border border-gray-300 rounded relative">
                     <span className="absolute bottom-1 right-1 px-1 bg-white border border-gray-400 font-bold text-gray-500 rounded text-[8px] flex items-center justify-center cursor-pointer hover:bg-gray-200">&#10021;</span>
                 </div>
              </div>
           </div>
        </div>

      </div>

      {/* ---------------- FOOTER / CONTROLS ---------------- */}
      {/* ---------------- FOOTER / CONTROLS ---------------- */}
      <div className="py-2 lg:py-0 min-h-[90px] lg:h-[80px] bg-gradient-to-b from-[#2a2a2a] via-[#1a1a1a] to-[#111] border-t-2 border-[#111] px-1 flex flex-col lg:flex-row items-center justify-center lg:justify-between shrink-0 shadow-[0_-2px_10px_rgba(0,0,0,0.8)] z-20 gap-2 lg:gap-0 relative">
         
         {/* Desktop Only: Footer Left Stats */}
         <div className="hidden lg:flex w-[240px] flex-col text-[10px] text-gray-400 border-r border-white/10 pr-2">
            <div><span className="mr-2">⌚</span>2026-03-12 14:03:23</div>
            <div className="flex gap-2 mt-1">
               <span className="bg-[#d4af37] text-black px-1 rounded flex items-center"><User className="w-2 h-2 mr-1" />KAKA</span>
               <span className="text-foreground">{tableName}</span>
               <span className="px-1 border border-white/20 rounded">1.1K</span>
               <span className="text-foreground">40301097</span>
            </div>
         </div>

         {/* Mobile tall yellow line decoration on left */}
         <div className="lg:hidden absolute left-0 top-1/2 -translate-y-1/2 flex items-center h-[50px] w-1.5 ml-0.5 z-0">
            <div className="w-1.5 h-full bg-[#d4af37] opacity-80 rounded-[1px] shadow-[1px_0_2px_rgba(0,0,0,0.8)]"></div>
         </div>

         {/* TOP SEGMENT: Center Chips Navigation */}
         <div className="w-full lg:flex-1 flex justify-center items-center gap-2 sm:gap-4 z-10">
             {/* W5 Chip (Active) */}
             <div className="w-[45px] h-[45px] lg:w-[60px] lg:h-[60px] rounded-full border-[2.5px] border-[#fbbf24] bg-[#1e1b4b] flex flex-col items-center justify-center relative cursor-pointer ring-[1.5px] ring-white/10 shadow-[0_0_15px_rgba(251,191,36,0.6)] shrink-0 transition-transform scale-105 z-20">
                <div className="absolute inset-0 m-[1.5px] rounded-full border-[2px] border-dotted border-[#fbbf24] pointer-events-none opacity-80"></div>
                <div className="w-[60%] h-[60%] bg-white rounded-full flex flex-col items-center justify-center shadow-inner z-10 border border-gray-300">
                   <span className="text-[#fbbf24] font-bold text-[6px] lg:text-[8px] leading-none tracking-widest -mb-[1px]">W</span>
                   <span className="text-black font-extrabold text-[14px] lg:text-[18px] leading-none font-sans drop-shadow-sm">5</span>
                </div>
                <span className="flex justify-between w-[85%] absolute top-1/2 -translate-y-1/2 px-[2px] opacity-40">
                   <span className="w-1 h-1.5 bg-red-500 rounded-sm"></span><span className="w-1 h-1.5 bg-red-500 rounded-sm"></span>
                </span>
             </div>
             
             {/* W10 Chip */}
             <div className="w-[38px] h-[38px] lg:w-[50px] lg:h-[50px] rounded-full border-[2px] border-black bg-[#1d4ed8] flex flex-col items-center justify-center relative cursor-pointer shrink-0 shadow-[0_4px_4px_rgba(0,0,0,0.6)]">
                <div className="absolute inset-0 m-[1px] rounded-full border-[1.5px] border-dotted border-[#fde047] pointer-events-none opacity-90"></div>
                <div className="w-[60%] h-[60%] bg-white rounded-full flex flex-col items-center justify-center shadow-inner z-10 border border-gray-300">
                   <span className="text-[#fbbf24] font-bold text-[5px] lg:text-[6px] leading-none tracking-widest -mb-[1px]">W</span>
                   <span className="text-black font-extrabold text-[11px] lg:text-[14px] leading-none font-sans drop-shadow-sm">10</span>
                </div>
                <span className="flex justify-between w-[85%] absolute top-1/2 -translate-y-1/2 px-[2px] opacity-40">
                   <span className="w-1 h-1 bg-white rounded-full"></span><span className="w-1 h-1 bg-white rounded-full"></span>
                </span>
             </div>
             
             {/* W20 Chip */}
             <div className="w-[38px] h-[38px] lg:w-[50px] lg:h-[50px] rounded-full border-[2px] border-black bg-[#0f766e] flex flex-col items-center justify-center relative cursor-pointer shrink-0 shadow-[0_4px_4px_rgba(0,0,0,0.6)]">
                <div className="absolute inset-0 m-[1px] rounded-full border-[1.5px] border-dotted border-[#fde047] pointer-events-none opacity-90"></div>
                <div className="w-[60%] h-[60%] bg-white rounded-full flex flex-col items-center justify-center shadow-inner z-10 border border-gray-300">
                   <span className="text-[#fbbf24] font-bold text-[5px] lg:text-[6px] leading-none tracking-widest -mb-[1px]">W</span>
                   <span className="text-black font-extrabold text-[11px] lg:text-[14px] leading-none font-sans drop-shadow-sm">20</span>
                </div>
                <span className="flex justify-between w-[85%] absolute top-1/2 -translate-y-1/2 px-[2px] opacity-40">
                   <span className="w-1 h-1 bg-white rounded-full"></span><span className="w-1 h-1 bg-white rounded-full"></span>
                </span>
             </div>
             
             {/* W50 Chip */}
             <div className="w-[38px] h-[38px] lg:w-[50px] lg:h-[50px] rounded-full border-[2px] border-black bg-[#78350f] flex flex-col items-center justify-center relative cursor-pointer shrink-0 shadow-[0_4px_4px_rgba(0,0,0,0.6)]">
                <div className="absolute inset-0 m-[1px] rounded-full border-[1.5px] border-dotted border-[#fde047] pointer-events-none opacity-90"></div>
                <div className="w-[60%] h-[60%] bg-white rounded-full flex flex-col items-center justify-center shadow-inner z-10 border border-gray-300">
                   <span className="text-[#fbbf24] font-bold text-[5px] lg:text-[6px] leading-none tracking-widest -mb-[1px]">W</span>
                   <span className="text-black font-extrabold text-[11px] lg:text-[14px] leading-none font-sans drop-shadow-sm">50</span>
                </div>
                <span className="flex justify-between w-[85%] absolute top-1/2 -translate-y-1/2 px-[2px] opacity-40">
                   <span className="w-1 h-1 bg-white rounded-full"></span><span className="w-1 h-1 bg-white rounded-full"></span>
                </span>
             </div>
             
             {/* W100 Chip */}
             <div className="w-[38px] h-[38px] lg:w-[50px] lg:h-[50px] rounded-full border-[2px] border-black bg-[#111] flex flex-col items-center justify-center relative cursor-pointer shrink-0 shadow-[0_4px_4px_rgba(0,0,0,0.6)]">
                <div className="absolute inset-0 m-[1px] rounded-full border-[1.5px] border-dotted border-[#fde047] pointer-events-none opacity-90"></div>
                <div className="w-[60%] h-[60%] bg-white rounded-full flex flex-col items-center justify-center shadow-inner z-10 border border-gray-300">
                   <span className="text-[#fbbf24] font-bold text-[5px] lg:text-[6px] leading-none tracking-widest -mb-[1px]">W</span>
                   <span className="text-black font-extrabold text-[9px] lg:text-[12px] leading-none font-sans drop-shadow-sm">100</span>
                </div>
                <span className="flex justify-between w-[85%] absolute top-1/2 -translate-y-1/2 px-[2px] opacity-40">
                   <span className="w-1 h-1 bg-red-500 rounded-full"></span><span className="w-1 h-1 bg-red-500 rounded-full"></span>
                </span>
             </div>
         </div>

         {/* BOTTOM SEGMENT: Right Action Buttons */}
         <div className="w-full lg:w-auto flex justify-center gap-1.5 lg:gap-2 z-10">
             <button className="flex flex-col items-center justify-center flex-1 max-w-[65px] h-[36px] lg:w-[60px] lg:h-[60px] bg-gradient-to-b from-[#666] via-[#333] to-[#111] border border-gray-500/80 rounded-[8px] hover:from-[#777] hover:via-[#444] hover:to-[#222] shadow-[inset_0_1px_1px_rgba(255,255,255,0.3),0_3px_5px_rgba(0,0,0,0.8)] active:translate-y-[1px] active:shadow-none">
                <span className="text-[#fde047] font-extrabold text-[16px] leading-none mb-[1px] drop-shadow-[0_1px_2px_rgba(0,0,0,0.9)]">✕</span>
                <span className="text-[8px] leading-none text-white font-medium tracking-wide drop-shadow-[0_1px_1px_rgba(0,0,0,0.8)]">Cancel</span>
             </button>
             <button className="flex flex-col items-center justify-center flex-1 max-w-[65px] h-[36px] lg:w-[60px] lg:h-[60px] bg-gradient-to-b from-[#666] via-[#333] to-[#111] border border-gray-500/80 rounded-[8px] hover:from-[#777] hover:via-[#444] hover:to-[#222] shadow-[inset_0_1px_1px_rgba(255,255,255,0.3),0_3px_5px_rgba(0,0,0,0.8)] active:translate-y-[1px] active:shadow-none">
                <span className="text-[#fde047] font-extrabold text-[14px] leading-none mb-[2px] drop-shadow-[0_1px_2px_rgba(0,0,0,0.9)] -scale-x-100">↶</span>
                <span className="text-[8px] leading-none text-white font-medium tracking-wide drop-shadow-[0_1px_1px_rgba(0,0,0,0.8)]">Void</span>
             </button>
             <button className="flex flex-col items-center justify-center flex-1 max-w-[65px] h-[36px] lg:w-[60px] lg:h-[60px] bg-gradient-to-b from-[#666] via-[#333] to-[#111] border border-gray-500/80 rounded-[8px] hover:from-[#777] hover:via-[#444] hover:to-[#222] shadow-[inset_0_1px_1px_rgba(255,255,255,0.3),0_3px_5px_rgba(0,0,0,0.8)] active:translate-y-[1px] active:shadow-none">
                <span className="text-[#fde047] font-bold text-[16px] leading-none mb-[1px] drop-shadow-[0_1px_2px_rgba(0,0,0,0.9)]">↻</span>
                <span className="text-[8px] leading-none text-white font-medium tracking-wide drop-shadow-[0_1px_1px_rgba(0,0,0,0.8)]">Rebet</span>
             </button>
             <button className="flex flex-col items-center justify-center flex-1 max-w-[65px] h-[36px] lg:w-[60px] lg:h-[60px] bg-gradient-to-b from-[#666] via-[#333] to-[#111] border border-gray-500/80 rounded-[8px] hover:from-[#777] hover:via-[#444] hover:to-[#222] shadow-[inset_0_1px_1px_rgba(255,255,255,0.3),0_3px_5px_rgba(0,0,0,0.8)] active:translate-y-[1px] active:shadow-none">
                <div className="flex items-center justify-center w-[16px] h-[16px] rounded-full border-[1px] border-dotted border-[#fde047] mb-[2px]">
                   <span className="text-[#fde047] font-bold text-[7px] leading-none drop-shadow-[0_1px_1px_rgba(0,0,0,0.8)]">×2</span>
                </div>
                <span className="text-[8px] leading-none text-white font-medium tracking-wide drop-shadow-[0_1px_1px_rgba(0,0,0,0.8)]">Double</span>
             </button>
             <button className="flex flex-col items-center justify-center flex-1 max-w-[65px] h-[36px] lg:w-[60px] lg:h-[60px] bg-gradient-to-b from-[#666] via-[#333] to-[#111] border border-gray-500/80 rounded-[8px] hover:from-[#777] hover:via-[#444] hover:to-[#222] shadow-[inset_0_1px_1px_rgba(255,255,255,0.3),0_3px_5px_rgba(0,0,0,0.8)] active:translate-y-[1px] active:shadow-none px-1">
                <div className="flex items-center justify-center w-[16px] h-[16px] rounded-full border-[1px] border-dotted border-[#fde047] mb-[2px]">
                   <div className="w-[6px] h-[6px] bg-[#fde047] rounded-full"></div>
                </div>
                <span className="text-[8px] leading-none text-white font-medium tracking-wide drop-shadow-[0_1px_1px_rgba(0,0,0,0.8)]">Chip Set</span>
             </button>
         </div>
      </div>

    </div>
  );
};

export default GameRoom;
