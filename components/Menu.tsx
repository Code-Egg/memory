import React, { useState } from 'react';
import { Difficulty } from '../types';
import { DEFAULT_THEMES, DIFFICULTY_SETTINGS } from '../constants';
import { generateThemeCards } from '../services/geminiService';

interface MenuProps {
  onStartGame: (difficulty: Difficulty, themeCards: string[]) => void;
}

const Menu: React.FC<MenuProps> = ({ onStartGame }) => {
  const [selectedDifficulty, setSelectedDifficulty] = useState<Difficulty>(Difficulty.MEDIUM);
  const [selectedThemeIndex, setSelectedThemeIndex] = useState<number>(0);
  const [customTheme, setCustomTheme] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState('');

  const handleStart = async () => {
    // Check if Custom Theme is active (index -1 implies custom)
    if (selectedThemeIndex === -1) {
      if (!customTheme.trim()) {
        setError('Please enter a theme topic.');
        return;
      }

      setIsGenerating(true);
      setError('');
      try {
        const pairCount = DIFFICULTY_SETTINGS[selectedDifficulty].pairs;
        // Generate a few more spares just in case, Gemini is usually good though.
        const cards = await generateThemeCards(customTheme, pairCount);
        
        if (cards.length < pairCount) {
             setError(`AI couldn't generate enough unique items for ${customTheme}. Try a simpler topic.`);
             setIsGenerating(false);
             return;
        }
        
        onStartGame(selectedDifficulty, cards);
      } catch (err) {
        setError('Failed to generate theme. Check API Key or try again.');
        setIsGenerating(false);
      }
    } else {
      // Default Theme
      onStartGame(selectedDifficulty, DEFAULT_THEMES[selectedThemeIndex].emojis);
    }
  };

  return (
    <div className="max-w-md w-full bg-slate-800/80 backdrop-blur-md rounded-3xl p-8 shadow-2xl border border-slate-700 animate-float">
      <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400 text-center mb-8">
        MindMatch AI
      </h1>

      {/* Difficulty Selection */}
      <div className="mb-8">
        <h3 className="text-sm uppercase tracking-wider text-slate-400 mb-3 font-semibold">Select Difficulty</h3>
        <div className="grid grid-cols-3 gap-3">
          {Object.values(Difficulty).map((diff) => (
            <button
              key={diff}
              onClick={() => setSelectedDifficulty(diff)}
              className={`py-3 rounded-xl font-bold transition-all duration-200 border-2 ${
                selectedDifficulty === diff
                  ? `${DIFFICULTY_SETTINGS[diff].color} border-transparent text-white shadow-lg scale-105`
                  : 'bg-slate-700 border-slate-600 text-slate-300 hover:bg-slate-600'
              }`}
            >
              {DIFFICULTY_SETTINGS[diff].label}
            </button>
          ))}
        </div>
      </div>

      {/* Theme Selection */}
      <div className="mb-8">
        <h3 className="text-sm uppercase tracking-wider text-slate-400 mb-3 font-semibold">Select Theme</h3>
        <div className="grid grid-cols-2 gap-3 mb-3">
          {DEFAULT_THEMES.map((theme, idx) => (
            <button
              key={theme.name}
              onClick={() => setSelectedThemeIndex(idx)}
              className={`p-3 rounded-xl text-left transition-all border ${
                selectedThemeIndex === idx
                  ? 'bg-blue-600 border-blue-400 text-white shadow-md'
                  : 'bg-slate-700 border-slate-600 text-slate-300 hover:bg-slate-600'
              }`}
            >
              <span className="mr-2">{theme.emojis[0]}</span> {theme.name}
            </button>
          ))}
        </div>

        {/* Custom AI Theme Input */}
        <div className={`relative rounded-xl p-1 transition-all ${selectedThemeIndex === -1 ? 'bg-gradient-to-r from-pink-500 to-violet-500' : 'bg-transparent'}`}>
            <div 
                onClick={() => setSelectedThemeIndex(-1)}
                className={`bg-slate-700 rounded-lg p-3 cursor-pointer border ${selectedThemeIndex === -1 ? 'border-transparent' : 'border-slate-600'}`}
            >
                <div className="flex items-center justify-between mb-2">
                    <span className="font-semibold text-white flex items-center gap-2">
                        ✨ AI Generator
                    </span>
                    {selectedThemeIndex === -1 && <span className="text-xs bg-pink-500 text-white px-2 py-0.5 rounded-full">Active</span>}
                </div>
                <input
                    type="text"
                    placeholder="e.g., Star Wars, 90s Cartoons..."
                    value={customTheme}
                    onChange={(e) => {
                        setCustomTheme(e.target.value);
                        if(selectedThemeIndex !== -1) setSelectedThemeIndex(-1);
                    }}
                    className="w-full bg-slate-800 border border-slate-600 rounded-md px-3 py-2 text-sm text-white focus:outline-none focus:border-pink-500 transition-colors"
                />
            </div>
        </div>
        {error && <p className="text-red-400 text-xs mt-2 text-center">{error}</p>}
      </div>

      <button
        onClick={handleStart}
        disabled={isGenerating}
        className="w-full py-4 rounded-2xl bg-gradient-to-r from-blue-500 to-indigo-600 font-bold text-lg text-white shadow-lg hover:shadow-blue-500/25 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
      >
        {isGenerating ? (
            <>
                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Dreaming up cards...
            </>
        ) : (
            "Start Game"
        )}
      </button>
    </div>
  );
};

export default Menu;
