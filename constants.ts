import { Difficulty } from './types';

export const DIFFICULTY_SETTINGS = {
  [Difficulty.EASY]: {
    pairs: 6,
    cols: 3, // Mobile fallback or grid setup
    gridClass: 'grid-cols-3 sm:grid-cols-4',
    label: 'Easy',
    color: 'bg-green-500'
  },
  [Difficulty.MEDIUM]: {
    pairs: 8,
    cols: 4,
    gridClass: 'grid-cols-4',
    label: 'Medium',
    color: 'bg-yellow-500'
  },
  [Difficulty.HARD]: {
    pairs: 12,
    cols: 6,
    gridClass: 'grid-cols-4 sm:grid-cols-6',
    label: 'Hard',
    color: 'bg-red-500'
  }
};

export const DEFAULT_THEMES = [
  { name: 'Fruits', emojis: ['🍎', '🍌', '🍇', '🍉', '🍓', '🍒', '🍍', '🥝', '🥑', '🍑', '🍋', '🍈'] },
  { name: 'Space', emojis: ['🚀', '👽', '🪐', '⭐', '🌑', '👨‍🚀', '🛰️', '☄️', '🔭', '🌍', '☀️', '🛸'] },
  { name: 'Animals', emojis: ['🐶', '🐱', '🐭', '🐹', '🐰', '🦊', '🐻', '🐼', '🐨', '🐯', '🦁', '🐮'] },
  { name: 'Sports', emojis: ['⚽', '🏀', '🏈', '⚾', '🎾', '🏐', '🏉', '🎱', '🏓', '🏸', '🥊', '🥋'] }
];
