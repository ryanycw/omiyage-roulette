'use client';

import { useEffect, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import NameInput from '@/components/NameInput';
import Roulette from '@/components/Roulette';
import PrizeReveal from '@/components/PrizeReveal';
import ErrorMessage from '@/components/ErrorMessage';
import LanguageToggle from '@/components/LanguageToggle';
import PrizeCarousel from '@/components/PrizeCarousel';
import { getDrawRecord, saveDrawRecord } from '@/lib/localStorage';
import { supabase } from '@/lib/supabase';
import { useLanguage } from '@/contexts/LanguageContext';
import { AppState, DrawResponse, Prize } from '@/types';

// Symbol list for the roulette (matches prizes in database)
const ROULETTE_SYMBOLS = ['🍮', '🥧', '🌳', '🥜', '🍫', '🥐', '🥔'];

interface PrizeMapping {
  symbol: string;
  name_en: string;
  name_ja: string;
  image_url?: string | null;
}

// Initialize state from localStorage (runs once on client)
function getInitialState(): { appState: AppState; name: string } {
  if (typeof window === 'undefined') {
    return { appState: { type: 'loading' }, name: '' };
  }
  const record = getDrawRecord();
  if (record) {
    return { appState: { type: 'already_drawn', record }, name: record.name };
  }
  return { appState: { type: 'input' }, name: '' };
}

export default function Home() {
  const { t } = useLanguage();
  const [isInitialized, setIsInitialized] = useState(false);
  const [appState, setAppState] = useState<AppState>({ type: 'loading' });
  const [currentName, setCurrentName] = useState<string>('');
  const [pendingPrize, setPendingPrize] = useState<Prize | null>(null);
  const [prizeMappings, setPrizeMappings] = useState<PrizeMapping[]>([]);

  // Initialize from localStorage on client mount
  // This is a valid pattern for hydrating state from localStorage after SSR
  useEffect(() => {
    if (!isInitialized) {
      const { appState: initialAppState, name } = getInitialState();
      // eslint-disable-next-line react-hooks/set-state-in-effect -- hydrating from localStorage
      setAppState(initialAppState);
      setCurrentName(name);
      setIsInitialized(true);
    }
  }, [isInitialized]);

  // Load prize mappings for the legend
  useEffect(() => {
    async function loadPrizeMappings() {
      const { data } = await supabase
        .from('prizes')
        .select('symbol, name_en, name_ja, image_url')
        .order('name_en');

      if (data) {
        // Get unique symbol-name mappings
        const uniqueMappings = data.reduce((acc: PrizeMapping[], curr) => {
          if (!acc.find((m) => m.symbol === curr.symbol)) {
            acc.push({ symbol: curr.symbol, name_en: curr.name_en, name_ja: curr.name_ja, image_url: curr.image_url });
          }
          return acc;
        }, []);
        setPrizeMappings(uniqueMappings);
      }
    }

    loadPrizeMappings();
  }, []);

  const handleNameSubmit = useCallback(async (name: string) => {
    setCurrentName(name);
    setAppState({ type: 'spinning', name });

    try {
      const response = await fetch('/api/draw', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name }),
      });

      const data: DrawResponse = await response.json();

      if (data.success) {
        setPendingPrize(data.prize);
        // Animation will call onSpinComplete when done
      } else {
        if (data.error === 'ALREADY_DRAWN' && data.existingPrize) {
          saveDrawRecord(name, data.existingPrize);
          setAppState({
            type: 'already_drawn',
            record: { name, prize: data.existingPrize, drawnAt: new Date().toISOString() },
          });
        } else {
          setAppState({ type: 'error', code: data.error, existingPrize: data.existingPrize });
        }
      }
    } catch {
      setAppState({ type: 'error', code: 'NETWORK_ERROR' });
    }
  }, []);

  const handleSpinComplete = useCallback(() => {
    if (pendingPrize) {
      saveDrawRecord(currentName, pendingPrize);
      setAppState({ type: 'reveal', prize: pendingPrize, name: currentName });
      setPendingPrize(null);
    }
  }, [pendingPrize, currentName]);

  const handleRetry = useCallback(() => {
    setAppState({ type: 'input' });
    setPendingPrize(null);
  }, []);

  return (
    <main className="min-h-screen bg-gradient-to-b from-cream via-washi to-cream">
      {/* Language toggle */}
      <LanguageToggle />

      {/* Background pattern */}
      <div className="fixed inset-0 opacity-5 pointer-events-none bg-pattern" />

      <div className="relative z-10 container mx-auto px-4 py-12 min-h-screen flex flex-col">
        {/* Header */}
        <motion.header
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-center mb-12"
        >
          <h1 className="font-mincho text-4xl md:text-5xl text-matcha mb-3">
            {t.title}
          </h1>
          <p className="text-gold/80">
            {t.subtitle}
          </p>
        </motion.header>

        {/* Main content */}
        <div className="flex-1 flex items-center justify-center">
          <AnimatePresence mode="wait">
            {appState.type === 'loading' && (
              <motion.div
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-center"
              >
                <div className="text-4xl animate-pulse">🎐</div>
                <p className="mt-4 text-matcha/60">{t.loading}</p>
              </motion.div>
            )}

            {appState.type === 'input' && (
              <motion.div
                key="input"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
              >
                <NameInput onSubmit={handleNameSubmit} />
              </motion.div>
            )}

            {appState.type === 'spinning' && (
              <motion.div
                key="spinning"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
              >
                <Roulette
                  symbols={ROULETTE_SYMBOLS}
                  isSpinning={true}
                  winningSymbol={pendingPrize?.symbol}
                  onSpinComplete={handleSpinComplete}
                />
              </motion.div>
            )}

            {appState.type === 'reveal' && (
              <motion.div
                key="reveal"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <PrizeReveal prize={appState.prize} winnerName={appState.name} />
              </motion.div>
            )}

            {appState.type === 'already_drawn' && (
              <motion.div
                key="already_drawn"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <PrizeReveal
                  prize={appState.record.prize}
                  winnerName={appState.record.name}
                  isAlreadyDrawn
                />
              </motion.div>
            )}

            {appState.type === 'error' && (
              <motion.div
                key="error"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <ErrorMessage
                  code={appState.code}
                  onRetry={appState.code === 'NETWORK_ERROR' ? handleRetry : undefined}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Prize carousel */}
        <PrizeCarousel prizes={prizeMappings} />
      </div>
    </main>
  );
}
