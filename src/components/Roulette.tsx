'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '@/contexts/LanguageContext';

// Default symbols if none provided
const DEFAULT_SYMBOLS = ['🎁', '🌸', '⭐', '🍡', '🎋', '🏮', '🎎', '🌺'];

interface RouletteProps {
  symbols?: string[];
  isSpinning: boolean;
  winningSymbol?: string;
  onSpinComplete?: () => void;
}

export default function Roulette({
  symbols = DEFAULT_SYMBOLS,
  isSpinning,
  winningSymbol,
  onSpinComplete,
}: RouletteProps) {
  const { t } = useLanguage();
  const [displaySymbol, setDisplaySymbol] = useState(symbols[0] || '🎁');
  const [hasCompleted, setHasCompleted] = useState(false);

  useEffect(() => {
    if (!isSpinning) {
      setHasCompleted(false);
      return;
    }

    // Rapid symbol cycling during spin
    let intervalId: NodeJS.Timeout;
    let cycleCount = 0;
    const maxCycles = 30; // Number of symbol changes
    let currentDelay = 50; // Starting speed in ms

    const cycle = () => {
      cycleCount++;
      const randomIndex = Math.floor(Math.random() * symbols.length);
      setDisplaySymbol(symbols[randomIndex]);

      if (cycleCount >= maxCycles && winningSymbol) {
        // Slow down and land on winning symbol
        setDisplaySymbol(winningSymbol);
        setHasCompleted(true);
        if (onSpinComplete) {
          setTimeout(onSpinComplete, 500);
        }
        return;
      }

      // Gradually slow down
      if (cycleCount > maxCycles * 0.6) {
        currentDelay = Math.min(currentDelay * 1.15, 300);
      }

      intervalId = setTimeout(cycle, currentDelay);
    };

    intervalId = setTimeout(cycle, currentDelay);

    return () => {
      if (intervalId) clearTimeout(intervalId);
    };
  }, [isSpinning, winningSymbol, symbols, onSpinComplete]);

  return (
    <div className="flex flex-col items-center">
      {/* Roulette wheel container */}
      <div className="relative">
        {/* Wooden frame */}
        <div
          className="w-72 h-72 rounded-full p-3
                      bg-gradient-to-br from-amber-700 via-amber-800 to-amber-900
                      shadow-2xl"
        >
          {/* Inner ring */}
          <div
            className="w-full h-full rounded-full p-2
                        bg-gradient-to-br from-amber-600 to-amber-700
                        shadow-inner"
          >
            {/* Symbol display area */}
            <div
              className="w-full h-full rounded-full
                          bg-gradient-to-br from-washi to-cream
                          flex items-center justify-center
                          shadow-inner"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={displaySymbol + (isSpinning ? 'spinning' : 'static')}
                  initial={{ scale: 0.8, opacity: 0, rotateY: -90 }}
                  animate={{
                    scale: hasCompleted ? [1, 1.2, 1] : 1,
                    opacity: 1,
                    rotateY: 0,
                  }}
                  exit={{ scale: 0.8, opacity: 0, rotateY: 90 }}
                  transition={{
                    duration: hasCompleted ? 0.5 : 0.1,
                    scale: hasCompleted ? { duration: 0.5 } : undefined,
                  }}
                  className="text-8xl select-none"
                >
                  {displaySymbol}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Pointer/indicator */}
        <div className="absolute -top-4 left-1/2 -translate-x-1/2">
          <div
            className="w-0 h-0
                        border-l-[16px] border-l-transparent
                        border-r-[16px] border-r-transparent
                        border-t-[24px] border-t-gold
                        drop-shadow-lg"
          />
        </div>

        {/* Spinning glow effect */}
        {isSpinning && !hasCompleted && (
          <motion.div
            className="absolute inset-0 rounded-full
                       bg-gradient-to-r from-sakura/20 via-gold/20 to-sakura/20"
            animate={{
              rotate: 360,
              opacity: [0.5, 0.8, 0.5],
            }}
            transition={{
              rotate: { duration: 1, repeat: Infinity, ease: 'linear' },
              opacity: { duration: 0.5, repeat: Infinity },
            }}
          />
        )}
      </div>

      {/* Status text */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="mt-6 text-lg text-matcha font-mincho"
      >
        {isSpinning && !hasCompleted
          ? t.spinning
          : hasCompleted
          ? t.spinComplete
          : t.ready}
      </motion.p>
    </div>
  );
}
