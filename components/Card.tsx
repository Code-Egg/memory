import React from 'react';
import { CardData } from '../types';

interface CardProps {
  card: CardData;
  onClick: (card: CardData) => void;
  disabled: boolean;
}

const Card: React.FC<CardProps> = ({ card, onClick, disabled }) => {
  return (
    <div 
      className={`relative h-24 w-full cursor-pointer perspective-1000 group ${disabled ? 'cursor-default' : ''}`}
      onClick={() => !disabled && !card.isFlipped && !card.isMatched && onClick(card)}
    >
      <div 
        className={`relative h-full w-full shadow-xl rounded-xl transition-all duration-500 transform-style-3d ${
          card.isFlipped || card.isMatched ? 'rotate-y-180' : ''
        }`}
      >
        {/* Back of Card (Hidden initially) */}
        <div className="absolute inset-0 h-full w-full rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 border-2 border-indigo-300 shadow-inner flex items-center justify-center backface-hidden z-10 hover:brightness-110 transition-all">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>

        {/* Front of Card (Visible when flipped) */}
        <div className={`absolute inset-0 h-full w-full rounded-xl bg-white border-4 ${card.isMatched ? 'border-green-400 bg-green-50' : 'border-blue-400'} flex items-center justify-center rotate-y-180 backface-hidden shadow-lg`}>
          <span className="text-4xl select-none transform transition-transform duration-300">
            {card.content}
          </span>
        </div>
      </div>
    </div>
  );
};

export default Card;
