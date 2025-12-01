import React, { useState } from 'react';
import Menu from './components/Menu';
import GameBoard from './components/GameBoard';
import { Difficulty } from './types';

function App() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [difficulty, setDifficulty] = useState<Difficulty>(Difficulty.MEDIUM);
  const [themeCards, setThemeCards] = useState<string[]>([]);

  const startGame = (selectedDiff: Difficulty, cards: string[]) => {
    setDifficulty(selectedDiff);
    setThemeCards(cards);
    setIsPlaying(true);
  };

  const stopGame = () => {
    setIsPlaying(false);
    setThemeCards([]);
  };

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-600/20 rounded-full blur-[100px] animate-pulse"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-600/20 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      {isPlaying ? (
        <GameBoard 
          difficulty={difficulty} 
          themeCards={themeCards} 
          onExit={stopGame} 
        />
      ) : (
        <Menu onStartGame={startGame} />
      )}
      
      <footer className="absolute bottom-4 text-slate-500 text-xs text-center w-full">
        Powered by Google Gemini 2.5 • React • Tailwind
      </footer>
    </div>
  );
}

export default App;
