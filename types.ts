export enum Difficulty {
  EASY = 'EASY',
  MEDIUM = 'MEDIUM',
  HARD = 'HARD'
}

export interface CardData {
  id: string;
  content: string; // Emoji or Text
  isFlipped: boolean;
  isMatched: boolean;
}

export interface GameConfig {
  difficulty: Difficulty;
  theme: string;
  customThemeCards?: string[]; // If AI generated
}

export interface SoundType {
  playFlip: () => void;
  playMatch: () => void;
  playWin: () => void;
  playError: () => void;
}
