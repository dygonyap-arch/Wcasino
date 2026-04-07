import React, { useState } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import HeroBanner from './components/HeroBanner';
import CategoryNav from './components/CategoryNav';
import GameCard from './components/GameCard';
import GameRoom from './pages/GameRoom';
import { useTheme } from './context/ThemeContext';

function App() {
  const { theme } = useTheme();
  const [currentView, setCurrentView] = useState('lobby'); // 'lobby' | 'game'
  const [activeTable, setActiveTable] = useState(null);

  const games = [
    { tableName: "W XD 301", dealerName: "PIYA", players: 97, countdown: "3" },
    { tableName: "Super MB 301", dealerName: "LUSY", players: 76, countdown: "19" },
    { tableName: "Super MB 302", dealerName: "ROSE", players: 51, countdown: null },
    { tableName: "Super MB 303", dealerName: "KAKA", players: 57, countdown: "2" },
    { tableName: "Super MB 305", dealerName: "YADY", players: 77, countdown: null },
    { tableName: "60s Baccarat", dealerName: "EMI", players: 59, countdown: null },
    { tableName: "Super MB 307", dealerName: "MALA", players: 77, countdown: null },
    { tableName: "Super MB 111", dealerName: "Wcasino", players: 62, countdown: null },
  ];

  const handleEnterGame = (tableName) => {
    setActiveTable(tableName);
    setCurrentView('game');
  };

  const handleBackToLobby = () => {
    setCurrentView('lobby');
    setActiveTable(null);
  };

  if (currentView === 'game') {
    return (
      <div className="min-h-screen bg-background text-foreground font-sans overflow-x-hidden flex items-center justify-center lg:py-10 lg:px-[100px]">
        <div className="w-full max-w-[1920px] flex flex-col h-screen lg:h-[calc(100vh-80px)]">
          <GameRoom tableName={activeTable} onBack={handleBackToLobby} />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-transparent text-foreground font-sans overflow-x-hidden flex items-center justify-center lg:py-10 lg:px-[100px]">
      <div className="w-full max-w-[1920px] flex flex-col h-screen lg:h-[calc(100vh-80px)]">
        <Header />
        <div className="flex w-full flex-1 overflow-hidden mt-4 lg:mt-6">
          <Sidebar />
          <div className="flex-1 flex flex-col w-full h-full overflow-y-auto custom-scrollbar">
            <main className="flex-1 pb-10 px-0 lg:px-6">
              <HeroBanner />
              <div className="mt-4 lg:mt-6 mb-4 lg:mb-6">
                <CategoryNav />
              </div>
              <div className="p-2 lg:p-0 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-3 lg:gap-5">
                {games.map((g, idx) => (
                  <GameCard 
                    key={idx}
                    tableName={g.tableName}
                    dealerName={g.dealerName}
                    players={g.players}
                    countdown={g.countdown}
                    imageSrc={`https://images.unsplash.com/photo-1596838132731-3301c3fd4317?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80`}
                    onEnter={() => handleEnterGame(g.tableName)}
                  />
                ))}
              </div>
            </main>
          </div>
        </div>
      </div>
    </div>
  );
}


export default App;
