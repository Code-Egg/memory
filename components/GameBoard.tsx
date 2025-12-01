import React, { useState, useEffect, useCallback } from 'react';
import { CardData, Difficulty } from '../types';
import { DIFFICULTY_SETTINGS } from '../constants';
import Card from './Card';
import { useSound } from '../hooks/useSound';

interface GameBoardProps {
  difficulty: Difficulty;
  themeCards: string[];
  onExit: () => void;
}

const GameBoard: React.FC<GameBoardProps> = ({ difficulty, themeCards, onExit }) => {
  const [cards, setCards] = useState<CardData[]>([]);
  const [flippedCards, setFlippedCards] = useState<CardData[]>([]);
  const [matchedCount, setMatchedCount] = useState(0);
  const [moves, setMoves] = useState(0);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isWon, setIsWon] = useState(false);
  
  const { playFlip, playMatch, playWin, playError } = useSound();
  const settings = DIFFICULTY_SETTINGS[difficulty];

  // Initialize Game
  useEffect(() => {
    // 1. Slice needed pairs (Gemini might return more or we use default array)
    const selectedEmojis = themeCards.slice(0, settings.pairs);
    
    // 2. Duplicate to make pairs
    const gameItems = [...selectedEmojis, ...selectedEmojis];
    
    // 3. Shuffle
    const shuffled = gameItems
      .sort(() => Math.random() - 0.5)
      .map((emoji, index) => ({
        id: `card-${index}`,
        content: emoji,
        isFlipped: false,
        isMatched: false
      }));

    setCards(shuffled);
    setFlippedCards([]);
    setMatchedCount(0);
    setMoves(0);
    setIsWon(false);
    setIsProcessing(false);
  }, [difficulty, themeCards, settings.pairs]);

  // Check for Match
  useEffect(() => {
    if (flippedCards.length === 2) {
      setIsProcessing(true);
      const [first, second] = flippedCards;

      if (first.content === second.content) {
        // Match Found
        playMatch();
        setCards(prev => prev.map(card => 
          card.content === first.content ? { ...card, isMatched: true } : card
        ));
        setMatchedCount(prev => prev + 1);
        setFlippedCards([]);
        setIsProcessing(false);
      } else {
        // No Match
        playError();
        setTimeout(() => {
          setCards(prev => prev.map(card => 
            card.id === first.id || card.id === second.id ? { ...card, isFlipped: false } : card
          ));
          setFlippedCards([]);
          setIsProcessing(false);
        }, 1000);
      }
      setMoves(prev => prev + 1);
    }
  }, [flippedCards, playMatch, playError]);

  // Check Win Condition
  useEffect(() => {
    if (matchedCount > 0 && matchedCount === settings.pairs) {
      setIsWon(true);
      playWin();
    }
  }, [matchedCount, settings.pairs, playWin]);

  const handleCardClick = useCallback((clickedCard: CardData) => {
    if (isProcessing) return;
    if (flippedCards.length >= 2) return;
    if (clickedCard.isFlipped || clickedCard.isMatched) return;

    playFlip();
    setCards(prev => prev.map(c => 
      c.id === clickedCard.id ? { ...c, isFlipped: true } : c
    ));
    setFlippedCards(prev => [...prev, clickedCard]);
  }, [isProcessing, flippedCards.length, playFlip]);

  return (
    <div className="flex flex-col items-center w-full max-w-4xl animate-fade-in">
      {/* Header Stats */}
      <div className="flex justify-between w-full mb-6 px-4 py-3 bg-slate-800/50 rounded-2xl backdrop-blur-sm border border-slate-700">
        <button 
          onClick={onExit}
          className="text-slate-300 hover:text-white font-semibold flex items-center gap-2 transition-colors"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
          </svg>
          Back
        </button>
        <div className="flex gap-6">
            <div className="text-center">
                <p className="text-xs text-slate-400 uppercase font-bold">Moves</p>
                <p className="text-xl font-bold text-blue-400">{moves}</p>
            </div>
            <div className="text-center">
                <p className="text-xs text-slate-400 uppercase font-bold">Pairs</p>
                <p className="text-xl font-bold text-green-400">{matchedCount} / {settings.pairs}</p>
            </div>
        </div>
      </div>

      {/* Grid */}
      <div className={`grid gap-3 sm:gap-4 w-full px-2 ${settings.gridClass}`}>
        {cards.map(card => (
          <Card 
            key={card.id} 
            card={card} 
            onClick={handleCardClick}
            disabled={isProcessing}
          />
        ))}
      </div>

      {/* Win Modal Overlay */}
      {isWon && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-300">
            <div className="bg-slate-800 rounded-3xl p-8 max-w-sm w-full border border-yellow-500/50 shadow-2xl text-center transform scale-100 animate-bounce-short">
                <div className="text-6xl mb-4">🏆</div>
                <h2 className="text-3xl font-extrabold text-white mb-2">Victory!</h2>
                <p className="text-slate-300 mb-6">You completed the {settings.label} level in <span className="text-blue-400 font-bold">{moves}</span> moves.</p>
                <button 
                    onClick={onExit}
                    className="w-full py-3 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-xl font-bold text-white shadow-lg hover:shadow-orange-500/30 transition-all hover:scale-105"
                >
                    Play Again
                </button>
            </div>
        </div>
      )}
    </div>
  );
};

export default GameBoard;
