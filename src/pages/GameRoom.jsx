import React from 'react';
import { User, Wallet, Wifi, Menu, Home, Send, ChevronUp } from 'lucide-react';

const GameRoom = ({ tableName, onBack }) => {
  return (
    <div className="h-full w-full bg-background text-gray-300 font-sans overflow-hidden flex flex-col select-none text-xs">
      
      {/* ---------------- MOBILE HEADER ---------------- */}
      <div className="lg:hidden flex justify-between items-center px-2 py-1.5 bg-casino-surface border-b border-white/10">
        <div className="flex space-x-4">
          <div className="flex flex-col">
            <span className="flex items-center text-casino-gold"><User className="w-3 h-3 mr-1"/> xtSNOPG</span>
            <span className="flex items-center text-casino-gold"><Wallet className="w-3 h-3 mr-1"/> MYR: 34.00</span>
          </div>
          <div className="flex flex-col">
            <span className="flex items-center text-white"><span className="w-3 h-3 flex items-center justify-center mr-1">♠</span> {tableName}</span>
            <span className="flex items-center text-white"><span className="w-3 h-3 flex items-center justify-center mr-1 truncate">⚽</span> MYR: 0.00</span>
          </div>
        </div>
        <div className="flex space-x-1.5">
          <button className="p-1.5 border border-casino-gold/50 rounded text-casino-gold hover:bg-casino-gold/10"><Wifi className="w-4 h-4" /></button>
          <button className="p-1.5 border border-casino-gold/50 rounded text-casino-gold hover:bg-casino-gold/10"><Menu className="w-4 h-4" /></button>
          <button className="p-1.5 border border-casino-gold/50 rounded text-casino-gold hover:bg-casino-gold/10" onClick={onBack}><Home className="w-4 h-4" /></button>
        </div>
      </div>

      {/* ---------------- MAIN CONTENT AREA ---------------- */}
      <div className="flex-1 w-full flex flex-col lg:flex-row gap-0.5 lg:gap-1 min-h-0 bg-background">
        
        {/* === TOP ROW (Desktop) === */}
        {/* Desktop Left Col: User + Tips */}
        <div className="hidden lg:flex flex-col w-[240px] gap-1 lg:h-[60%] shrink-0">
          <div className="bg-casino-surface border border-white/5 rounded-md p-3 space-y-2">
             <div className="flex items-center space-x-2"><User className="w-3 h-3 text-casino-gold"/><span className="text-casino-gold">ID:</span><span className="text-white">xtSNOPG</span></div>
             <div className="flex items-center space-x-2"><Wallet className="w-3 h-3 text-casino-gold"/><span className="text-casino-gold">Credit:</span><span className="text-white">MYR: 34.00</span></div>
             <div className="flex items-center space-x-2"><span className="w-3 h-3 flex justify-center text-casino-gold">⚙</span><span className="text-casino-gold">Total Bet:</span><span className="text-white">0.00</span></div>
             <div className="flex items-center space-x-2"><span className="w-3 h-3 flex justify-center text-casino-gold">☆</span><span className="text-casino-gold">Win:</span><span className="text-white">0.00</span></div>
          </div>
          <div className="bg-casino-surface border border-white/5 rounded-md p-3 flex-1 flex flex-col relative overflow-hidden">
             <div className="text-white font-semibold mb-2">TIPS</div>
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
              <div className="relative flex-1 bg-background rounded border border-white/10 overflow-hidden group">
                 <img src="https://images.unsplash.com/photo-1596838132731-3301c3fd4317?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" alt="Video Feed" className="w-full h-full object-cover" />
                 
                 {/* Video Overlays */}
                 <div className="absolute top-2 left-2 flex items-center space-x-2 bg-background/60 px-2 py-1 rounded border border-blue-500/30">
                    <div className="w-4 h-4 bg-sky-500 rounded-full flex items-center justify-center"><Send className="w-2 h-2 text-white" /></div>
                    <span className="text-[10px] text-white">@ Wx_XD01</span>
                 </div>
                 
                 <div className="absolute top-2 right-2 lg:hidden">
                    <button className="w-10 h-10 rounded-full bg-background/50 border border-casino-gold text-casino-gold text-[10px] font-bold flex items-center justify-center">DEALING</button>
                 </div>

                 {/* Timer Overlay */}
                 <div className="absolute bottom-4 left-4 lg:bottom-10 lg:left-10 w-16 h-16 lg:w-20 lg:h-20 rounded-full border-[3px] border-l-red-500 border-t-red-500 border-r-cyan-400 border-b-cyan-400 flex items-center justify-center bg-background/40 backdrop-blur-sm">
                    <span className="text-red-500 text-3xl font-bold">4</span>
                 </div>

                 {/* Tip Overlay */}
                 <div className="absolute right-4 bottom-14 lg:right-10 lg:bottom-10 w-12 h-12 lg:w-16 lg:h-16 rounded-full flex items-center justify-center cursor-pointer hover:scale-105 transition-transform"
                      style={{ background: 'radial-gradient(circle, rgba(0,0,0,0.8) 0%, rgba(255,0,0,0.8) 25%, rgba(0,0,255,0.8) 75%, rgba(0,255,0,0.8) 100%)' }}>
                    <span className="text-white text-sm lg:text-lg font-bold drop-shadow-md">Tip</span>
                 </div>

                 {/* Mobile Chat & Info Bar */}
                 <div className="absolute bottom-0 left-0 w-full lg:hidden">
                    <div className="px-2 pb-6 pt-2">
                       <div className="bg-background/50 p-1 rounded inline-block mb-1 border border-white/20">
                         <div className="text-[9px]">r**9:</div>
                         <div className="text-[9px] text-white">chẵn đi e ơi</div>
                       </div>
                       <br/>
                       <div className="bg-background/50 p-1 rounded inline-block mb-2 border border-white/20">
                         <div className="text-[9px]">r**9:</div>
                         <div className="text-[9px] text-white">đánh gì đây e</div>
                       </div>
                    </div>
                    
                    {/* Dark gradient bar at very bottom */}
                    <div className="bg-gradient-to-r from-black/80 to-transparent p-1 px-2 flex justify-between items-center w-[50%] absolute bottom-5">
                       <div className="bg-white/10 border border-white/20 rounded-full flex px-2 py-1 items-center w-full max-w-[200px]">
                          <span className="text-gray-400 text-[10px] flex-1">Click to chat</span>
                          <Send className="w-3 h-3 text-white" />
                       </div>
                    </div>

                    <div className="bg-background/80 w-full flex justify-between px-2 py-0.5 text-[9px]">
                       <span>GID:40340098</span>
                       <span className="text-casino-gold flex items-center gap-1">MYR: 1-MYR: 1K <ChevronUp className="w-3 h-3 text-[10px]"/></span>
                    </div>
                 </div>
              </div>

              {/* Desktop Right Col: Header buttons & Chat box */}
              <div className="hidden lg:flex flex-col w-[250px] gap-2 shrink-0">
                <div className="flex justify-end space-x-2">
                  <button className="p-2 border border-casino-gold/50 rounded text-casino-gold hover:bg-casino-gold/10 bg-casino-surface"><Wifi className="w-4 h-4" /></button>
                  <button className="p-2 border border-casino-gold/50 rounded text-casino-gold hover:bg-casino-gold/10 bg-casino-surface"><Menu className="w-4 h-4" /></button>
                  <button className="p-2 border border-casino-gold/50 rounded text-casino-gold hover:bg-casino-gold/10 bg-casino-surface" onClick={onBack}><Home className="w-4 h-4" /></button>
                </div>
                <div className="bg-casino-surface border border-white/10 rounded-md flex-1 p-2 flex flex-col justify-end relative">
                   <div className="absolute top-2 left-2 text-[10px] text-gray-400 space-y-1">
                      <div className="text-gray-500">r**9:</div>
                      <div className="text-gray-400">bù <span className="text-transparent">3tr</span> luon</div>
                   </div>
                   <div className="bg-background border border-white/20 rounded flex items-center px-2 py-1.5 mt-2 transition-colors focus-within:border-gray-400">
                      <input type="text" placeholder="Click to chat" className="bg-transparent outline-none text-white text-[11px] flex-1 placeholder-gray-500" />
                      <Send className="w-3 h-3 text-white cursor-pointer" />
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
                    <div className="flex flex-col items-center flex-1 border-r border-white/10"><div className="w-3 h-3 rounded-full bg-blue-500 border border-white text-[8px] flex justify-center items-center">1</div><span className="text-white">24</span></div>
                    <div className="flex flex-col items-center flex-1 border-r border-white/10"><div className="w-3 h-3 rounded-full bg-green-500 border border-white text-[8px] flex justify-center items-center">2</div><span className="text-white">37</span></div>
                    <div className="flex flex-col items-center flex-1 border-r border-white/10"><div className="w-3 h-3 rounded-full bg-yellow-400 border border-white text-[8px] flex justify-center items-center text-black">3</div><span className="text-white">28</span></div>
                    <div className="flex flex-col items-center flex-1 border-r border-white/10"><div className="w-3 h-3 rounded-full bg-red-500 border border-white text-[8px] flex justify-center items-center">4</div><span className="text-white">6</span></div>
                    <div className="flex flex-col items-center flex-1"><span className="text-[10px] text-gray-400">Total</span><span className="text-white">96</span></div>
                 </div>
              </div>

              {/* BETTING OPTIONS CENTER */}
              <div className="flex-1 grid grid-cols-4 grid-rows-3 gap-0.5 min-w-0">
                 
                 {/* 0, 1, 2 */}
                 <div className="bg-casino-surfaceLight border-[1.5px] border-gray-600 rounded flex flex-col justify-center items-center relative hover:bg-[#333] cursor-pointer col-start-1 row-start-1 h-full">
                    <div className="flex gap-1 mb-1">
                       <div className="w-4 h-4 rounded-full bg-white shadow-inner"></div>
                       <div className="w-4 h-4 rounded-full bg-white shadow-inner"></div>
                       <div className="w-4 h-4 rounded-full bg-white shadow-inner text-[10px] flex items-center justify-center font-bold text-black border border-gray-300">0</div>
                    </div>
                    <span className="text-white font-bold">1:13</span>
                 </div>
                 <div className="bg-casino-surfaceLight border-[1.5px] border-gray-600 rounded flex flex-col justify-center items-center relative hover:bg-[#333] cursor-pointer col-start-1 row-start-2 h-full">
                    <div className="flex gap-1 mb-1">
                       <div className="w-4 h-4 rounded-full bg-white shadow-inner"></div>
                       <div className="w-4 h-4 rounded-full bg-white shadow-inner"></div>
                       <div className="w-4 h-4 rounded-full bg-red-500 shadow-inner text-[10px] flex items-center justify-center font-bold text-white border border-red-600 border-2">1</div>
                    </div>
                    <span className="text-white font-bold">1:2.60</span>
                 </div>
                 <div className="bg-casino-surfaceLight border-[1.5px] border-gray-600 rounded flex flex-col justify-center items-center relative hover:bg-[#333] cursor-pointer col-start-1 row-start-3 h-full">
                    <div className="flex gap-1 mb-1">
                       <div className="w-4 h-4 rounded-full bg-white shadow-inner"></div>
                       <div className="w-4 h-4 rounded-full bg-white shadow-inner"></div>
                       <div className="w-4 h-4 rounded-full bg-red-500 shadow-inner text-[10px] flex items-center justify-center font-bold text-white border border-red-600 border-2">2</div>
                    </div>
                    <span className="text-white font-bold">1:1.60</span>
                 </div>

                 {/* EVEN, ODD, SMALL, BIG (Spanning rows) */}
                 <div className="bg-casino-surfaceLight border-[1.5px] border-gray-600 rounded flex flex-col justify-center items-center relative hover:border-cyan-400 cursor-pointer col-start-2 row-start-1 row-span-2 group">
                    <div className="absolute top-2 left-2 w-8 h-8 rounded-full border-[1.5px] border-gray-500 flex items-center justify-center text-[10px] bg-casino-surfaceLight text-gray-300">37%</div>
                    <span className="text-[#00bfff] font-bold text-2xl tracking-wide mb-1">EVEN</span>
                    <span className="text-white font-bold text-sm">1:0.96</span>
                    <div className="absolute bottom-2 w-full flex justify-between px-3 text-[10px] text-casino-gold">
                       <span className="flex items-center gap-1"><span className="w-3.5 h-3.5 rounded-full border border-casino-gold flex items-center justify-center text-[8px]">ⓒ</span>714</span>
                       <span className="flex items-center text-[#4ade80] gap-1"><User className="w-3.5 h-3.5"/>23</span>
                    </div>
                 </div>

                 <div className="bg-casino-surfaceLight border-[1.5px] border-gray-600 rounded flex flex-col justify-center items-center relative hover:border-red-500 cursor-pointer col-start-3 row-start-1 row-span-2 group">
                    <div className="absolute top-2 right-2 w-8 h-8 rounded-full border-[1.5px] border-gray-500 flex items-center justify-center text-[10px] bg-casino-surfaceLight text-gray-300">63%</div>
                    <span className="text-[#ff3333] font-bold text-2xl tracking-wide mb-1">ODD</span>
                    <span className="text-white font-bold text-sm">1:0.96</span>
                    <div className="absolute bottom-2 w-full flex justify-between px-3 text-[10px] text-casino-gold">
                       <span className="flex items-center text-[#4ade80] gap-1"><User className="w-3.5 h-3.5"/>31</span>
                       <span className="flex items-center gap-1"><span className="w-3.5 h-3.5 rounded-full border border-casino-gold flex items-center justify-center text-[8px]">ⓒ</span>1.2K</span>
                    </div>
                 </div>

                 <div className="bg-casino-surfaceLight border-[1.5px] border-gray-600 rounded flex flex-col justify-center items-center relative hover:border-cyan-400 cursor-pointer col-start-2 row-start-3 row-span-1">
                    <div className="absolute top-1.5 left-1.5 w-6 h-6 rounded-full border border-gray-500 flex items-center justify-center text-[8px] bg-casino-surfaceLight text-gray-300">33%</div>
                    <span className="text-[#00bfff] font-bold text-xl tracking-wide">SMALL</span>
                    <span className="text-white font-bold text-xs mt-0.5">1:1.95</span>
                    <div className="absolute bottom-1 w-full flex justify-between px-2 text-[9px] text-casino-gold">
                       <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-full border border-casino-gold flex items-center justify-center text-[7px]">ⓒ</span>1.0K</span>
                       <span className="flex items-center text-[#4ade80] gap-1"><User className="w-3 h-3"/>28</span>
                    </div>
                 </div>

                 <div className="bg-casino-surfaceLight border-[1.5px] border-gray-600 rounded flex flex-col justify-center items-center relative hover:border-red-500 cursor-pointer col-start-3 row-start-3 row-span-1">
                    <div className="absolute top-1.5 right-1.5 w-6 h-6 rounded-full border border-gray-500 flex items-center justify-center text-[8px] bg-casino-surfaceLight text-gray-300">67%</div>
                    <span className="text-[#ff3333] font-bold text-xl tracking-wide">BIG</span>
                    <span className="text-white font-bold text-xs mt-0.5">1:1.95</span>
                    <div className="absolute bottom-1 w-full flex justify-between px-2 text-[9px] text-casino-gold">
                       <span className="flex items-center text-[#4ade80] gap-1"><User className="w-3 h-3"/>31</span>
                       <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-full border border-casino-gold flex items-center justify-center text-[7px]">ⓒ</span>2.1K</span>
                    </div>
                 </div>

                 {/* 4, 3, 5 red dots */}
                 <div className="bg-casino-surfaceLight border-[1.5px] border-gray-600 rounded flex flex-col justify-center items-center relative hover:bg-[#333] cursor-pointer col-start-4 row-start-1 h-full">
                    <div className="flex gap-1 mb-1">
                       <div className="w-4 h-4 rounded-full bg-red-600 shadow-inner"></div>
                       <div className="w-4 h-4 rounded-full bg-red-600 shadow-inner"></div>
                       <div className="w-4 h-4 rounded-full bg-red-600 shadow-inner text-[10px] flex items-center justify-center font-bold text-white border border-red-500 border-2">4</div>
                    </div>
                    <span className="text-white font-bold">1:13</span>
                 </div>
                 <div className="bg-casino-surfaceLight border-[1.5px] border-gray-600 rounded flex flex-col justify-center items-center relative hover:bg-[#333] cursor-pointer col-start-4 row-start-2 h-full">
                    <div className="flex gap-1 mb-1">
                       <div className="w-4 h-4 rounded-full bg-red-600 shadow-inner"></div>
                       <div className="w-4 h-4 rounded-full bg-red-600 shadow-inner"></div>
                       <div className="w-4 h-4 rounded-full bg-red-600 shadow-inner text-[10px] flex items-center justify-center font-bold text-black bg-white">3</div>
                    </div>
                    <span className="text-white font-bold">1:2.60</span>
                 </div>
                 <div className="bg-casino-surfaceLight border-[1.5px] border-gray-600 rounded flex flex-col justify-center items-center relative hover:bg-[#333] cursor-pointer col-start-4 row-start-3 h-full">
                    <div className="flex gap-0.5 mb-1 px-2 flex-wrap justify-center w-[80%]">
                       <div className="w-2.5 h-2.5 rounded-full bg-white shadow-inner"></div>
                       <div className="w-2.5 h-2.5 rounded-full bg-white shadow-inner"></div>
                       <div className="w-2.5 h-2.5 rounded-full bg-white shadow-inner"></div>
                       <div className="w-2.5 h-2.5 rounded-full bg-white shadow-inner"></div>
                       <div className="w-2.5 h-2.5 rounded-full bg-red-600 shadow-inner"></div>
                       <div className="w-2.5 h-2.5 rounded-full bg-red-600 shadow-inner"></div>
                       <div className="w-2.5 h-2.5 rounded-full bg-red-600 shadow-inner"></div>
                       <div className="w-2.5 h-2.5 rounded-full bg-red-600 shadow-inner"></div>
                    </div>
                    <span className="text-white font-bold pt-0.5">1:6.50</span>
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
                    <div className="flex flex-col items-center flex-1 border-r border-white/10"><span className="text-red-500 font-bold text-[10px]">BIG</span><span className="text-white">34</span></div>
                    <div className="flex flex-col items-center flex-1 border-r border-white/10"><span className="text-cyan-400 font-bold text-[10px]">SMALL</span><span className="text-white">25</span></div>
                    <div className="flex flex-col items-center flex-1 border-r border-white/10"><span className="text-red-500 font-bold text-[10px]">ODD</span><span className="text-white">52</span></div>
                    <div className="flex flex-col items-center flex-1 border-r border-white/10"><span className="text-cyan-400 font-bold text-[10px]">EVEN</span><span className="text-white">44</span></div>
                    <div className="flex flex-col items-center flex-1"><span className="text-[10px] text-gray-400">Total</span><span className="text-white">96</span></div>
                 </div>
              </div>

           </div>

        </div>

        {/* Mobile ONLY: Stats & Roadmaps (Replaces Desktop Sidebars) */}
        <div className="lg:hidden flex flex-col gap-1 pb-1">
           {/* Mobile Stats Row Combined */}
           <div className="bg-casino-surfaceLight flex p-1 rounded border border-white/10 items-center overflow-x-auto whitespace-nowrap min-h-[36px]">
              <div className="flex space-x-2 px-1">
                <span className="flex flex-col items-center border-r border-white/10 pr-2"><div className="text-red-500 text-[8px] font-bold">BIG</div><div className="text-white">34</div></span>
                <span className="flex flex-col items-center border-r border-white/10 pr-2"><div className="text-cyan-400 text-[8px] font-bold">SMALL</div><div className="text-white">26</div></span>
                <span className="flex flex-col items-center border-r border-white/10 pr-2"><div className="text-red-500 text-[8px] font-bold">ODD</div><div className="text-white">53</div></span>
                <span className="flex flex-col items-center border-r border-white/10 pr-2"><div className="text-cyan-400 text-[8px] font-bold">EVEN</div><div className="text-white">44</div></span>
                
                <span className="flex flex-col items-center border-x-gray-500 pl-2 mr-2"><div className="w-3 h-3 rounded-full bg-background border border-white text-[8px] flex justify-center items-center">0</div><div className="text-white">1</div></span>
                <span className="flex flex-col items-center pr-2"><div className="w-3 h-3 rounded-full bg-blue-500 border border-white text-[8px] flex justify-center items-center">1</div><div className="text-white">25</div></span>
                <span className="flex flex-col items-center pr-2"><div className="w-3 h-3 rounded-full bg-green-500 border border-white text-[8px] flex justify-center items-center text-black">2</div><div className="text-white">37</div></span>
                <span className="flex flex-col items-center pr-2"><div className="w-3 h-3 rounded-full bg-yellow-400 border border-white text-[8px] flex justify-center items-center">3</div><div className="text-white">28</div></span>
                <span className="flex flex-col items-center pr-2"><div className="w-3 h-3 rounded-full bg-red-500 border border-white text-[8px] flex justify-center items-center">4</div><div className="text-white">6</div></span>
                
                <span className="flex flex-col items-center pl-2 border-l border-white/10"><div className="text-gray-400 text-[8px]">Total</div><div className="text-white">97</div></span>
              </div>
           </div>

           {/* Mobile Roadmaps Row */}
           <div className="flex gap-1 h-24 overflow-x-auto">
              <div className="min-w-[120px] bg-white rounded border border-gray-400 flex-1 flex flex-col">
                 <img src="https://via.placeholder.com/300x120/ffffff/aaaaaa?text=Grid" className="h-full w-full object-cover my-auto opacity-30" />
              </div>
              <div className="min-w-[120px] bg-white rounded border border-gray-400 flex-1 flex flex-col">
                 <img src="https://via.placeholder.com/300x120/ffffff/aaaaaa?text=Grid" className="h-full w-full object-cover my-auto opacity-30" />
              </div>
              <div className="min-w-[120px] bg-white rounded border border-gray-400 flex-1 flex flex-col">
                 <img src="https://via.placeholder.com/300x120/ffffff/aaaaaa?text=Grid" className="h-full w-full object-cover my-auto opacity-30" />
              </div>
           </div>
        </div>

      </div>

      {/* ---------------- FOOTER / CONTROLS ---------------- */}
      <div className="h-[60px] lg:h-[80px] bg-gradient-to-r from-casino-surfaceLight to-background border-t border-white/10 px-2 lg:px-4 flex items-center justify-between shrink-0">
         
         {/* Desktop Only: Footer Left Stats */}
         <div className="hidden lg:flex w-[240px] flex-col text-[10px] text-gray-400 border-r border-white/10 pr-2">
            <div><span className="mr-2">⌚</span>2026-03-12 14:03:23</div>
            <div className="flex gap-2 mt-1">
               <span className="bg-casino-gold text-black px-1 rounded flex items-center"><User className="w-2 h-2 mr-1" />KAKA</span>
               <span className="text-white">{tableName}</span>
               <span className="px-1 border border-white/20 rounded">1.1K</span>
               <span className="text-white">40301097</span>
            </div>
         </div>

         {/* Mobile Info Overlay equivalent for decoration */}
         <div className="lg:hidden flex items-center h-full mr-2">
            <div className="w-1 h-8 bg-casino-gold rounded"></div>
         </div>

         {/* Center Chips Navigation */}
         <div className="flex-1 flex justify-center items-center gap-2 lg:gap-4 overflow-x-auto pb-1 min-w-0">
             <div className="w-[45px] h-[45px] lg:w-[60px] lg:h-[60px] rounded-full border-2 border-yellow-500 bg-background flex items-center justify-center relative cursor-pointer ring-2 ring-blue-500 scale-110">
                <div className="text-white font-bold text-lg lg:text-xl">5</div>
                <div className="absolute top-1 text-[8px] text-yellow-500">W</div>
             </div>
             <div className="w-[40px] h-[40px] lg:w-[50px] lg:h-[50px] rounded-full border-2 border-white bg-background flex items-center justify-center relative cursor-pointer opacity-70 hover:opacity-100">
                <div className="text-white font-bold text-sm lg:text-base">10</div>
                <div className="absolute top-1 text-[6px] text-white">W</div>
             </div>
             <div className="w-[40px] h-[40px] lg:w-[50px] lg:h-[50px] rounded-full border-2 border-cyan-400 bg-background flex items-center justify-center relative cursor-pointer opacity-70 hover:opacity-100">
                <div className="text-cyan-400 font-bold text-sm lg:text-base">20</div>
                <div className="absolute top-1 text-[6px] text-cyan-400">W</div>
             </div>
             <div className="w-[40px] h-[40px] lg:w-[50px] lg:h-[50px] rounded-full border-2 border-casino-gold bg-background flex items-center justify-center relative cursor-pointer opacity-70 hover:opacity-100">
                <div className="text-casino-gold font-bold text-sm lg:text-base">50</div>
                <div className="absolute top-1 text-[6px] text-casino-gold">W</div>
             </div>
             <div className="w-[40px] h-[40px] lg:w-[50px] lg:h-[50px] rounded-full border-2 border-gray-400 bg-background flex items-center justify-center relative cursor-pointer opacity-70 hover:opacity-100">
                <div className="text-white font-bold text-sm lg:text-base">100</div>
                <div className="absolute top-1 text-[6px] text-white">W</div>
             </div>
         </div>

         {/* Right Action Buttons */}
         <div className="flex gap-1 lg:gap-2 justify-end w-auto">
             <button className="flex flex-col items-center justify-center w-[40px] lg:w-[60px] h-[35px] lg:h-[50px] bg-gradient-to-b from-[#333] to-[#222] border border-gray-600 rounded hover:from-[#444] hover:to-[#333] text-gray-400 hover:text-white">
                <span className="text-yellow-500 font-bold text-sm lg:text-lg leading-none">X</span>
                <span className="text-[8px] lg:text-[10px] mt-0.5">Cancel</span>
             </button>
             <button className="flex flex-col items-center justify-center w-[40px] lg:w-[60px] h-[35px] lg:h-[50px] bg-gradient-to-b from-[#333] to-[#222] border border-gray-600 rounded hover:from-[#444] hover:to-[#333] text-gray-400 hover:text-white">
                <span className="text-yellow-500 font-bold text-base lg:text-xl leading-none rotate-180">&#8617;</span>
                <span className="text-[8px] lg:text-[10px] mt-0.5">Void</span>
             </button>
             <button className="flex flex-col items-center justify-center w-[40px] lg:w-[60px] h-[35px] lg:h-[50px] bg-gradient-to-b from-[#333] to-[#222] border border-gray-600 rounded hover:from-[#444] hover:to-[#333] text-gray-400 hover:text-white">
                <span className="text-yellow-500 font-bold text-sm lg:text-base leading-none">&#8635;</span>
                <span className="text-[8px] lg:text-[10px] mt-0.5">Rebet</span>
             </button>
             <button className="flex flex-col items-center justify-center w-[40px] lg:w-[60px] h-[35px] lg:h-[50px] bg-gradient-to-b from-[#333] to-[#222] border border-gray-600 rounded hover:from-[#444] hover:to-[#333] text-gray-400 hover:text-white">
                <span className="text-yellow-500 font-bold border border-yellow-500 rounded-full w-4 h-4 lg:w-5 lg:h-5 flex items-center justify-center text-[8px] lg:text-[10px]">x2</span>
                <span className="text-[8px] lg:text-[10px] mt-0.5">Double</span>
             </button>
             <button className="flex flex-col items-center justify-center w-[40px] lg:w-[60px] h-[35px] lg:h-[50px] bg-gradient-to-b from-[#333] to-[#222] border border-gray-600 rounded hover:from-[#444] hover:to-[#333] text-gray-400 hover:text-white">
                <span className="text-yellow-500 text-[10px] lg:text-base">&#9673;</span>
                <span className="text-[8px] lg:text-[10px] mt-0.5 whitespace-nowrap">Chip Set</span>
             </button>
             
             {/* Betting Button (Hidden on strict mobile if too small, but image 1 shows it, image 2 cuts it off or doesn't have it on very small screen) */}
             <button className="hidden sm:flex items-center justify-center w-[80px] lg:w-[100px] h-[35px] lg:h-[50px] bg-gradient-to-b from-green-500 to-green-700 hover:from-green-600 hover:to-green-800 border border-green-400 rounded text-white font-bold ml-1 lg:ml-2">
                BETTING
             </button>
         </div>
      </div>

    </div>
  );
};

export default GameRoom;
