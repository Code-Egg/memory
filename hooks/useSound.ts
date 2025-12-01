import { useCallback, useRef } from 'react';

export const useSound = () => {
  const audioContext = useRef<AudioContext | null>(null);

  const initAudio = useCallback(() => {
    if (!audioContext.current) {
      audioContext.current = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    if (audioContext.current.state === 'suspended') {
      audioContext.current.resume();
    }
  }, []);

  const playTone = useCallback((freq: number, type: OscillatorType, duration: number, startTime = 0) => {
    initAudio();
    const ctx = audioContext.current;
    if (!ctx) return;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime + startTime);
    
    gain.gain.setValueAtTime(0.1, ctx.currentTime + startTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + startTime + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(ctx.currentTime + startTime);
    osc.stop(ctx.currentTime + startTime + duration);
  }, [initAudio]);

  const playFlip = useCallback(() => {
    playTone(400, 'sine', 0.1);
  }, [playTone]);

  const playMatch = useCallback(() => {
    playTone(600, 'sine', 0.1);
    playTone(800, 'sine', 0.2, 0.1);
  }, [playTone]);

  const playWin = useCallback(() => {
    playTone(400, 'triangle', 0.1, 0);
    playTone(500, 'triangle', 0.1, 0.1);
    playTone(600, 'triangle', 0.1, 0.2);
    playTone(800, 'triangle', 0.4, 0.3);
  }, [playTone]);

  const playError = useCallback(() => {
    playTone(150, 'sawtooth', 0.2);
  }, [playTone]);

  return { playFlip, playMatch, playWin, playError };
};
