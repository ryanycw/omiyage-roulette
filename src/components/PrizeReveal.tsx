'use client';

import { useMemo } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { Prize } from '@/types';
import { useLanguage } from '@/contexts/LanguageContext';

interface PrizeRevealProps {
  prize: Prize;
  winnerName: string;
  isAlreadyDrawn?: boolean;
}

// Pre-defined positions for decorative elements (avoids Math.random during render)
const PARTICLE_POSITIONS = [
  { x: 15, y: 20 },
  { x: 75, y: 25 },
  { x: 85, y: 65 },
  { x: 25, y: 75 },
  { x: 60, y: 85 },
  { x: 10, y: 50 },
];

export default function PrizeReveal({ prize, winnerName, isAlreadyDrawn }: PrizeRevealProps) {
  const { t } = useLanguage();

  // Generate stable particle data using useMemo
  const particles = useMemo(() => {
    return PARTICLE_POSITIONS.map((pos, i) => ({
      x: `${pos.x}%`,
      y: `${pos.y}%`,
      emoji: ['🌸', '⭐', '✨'][i % 3],
      delay: 0.5 + i * 0.1,
    }));
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="w-full max-w-md mx-auto text-center"
    >
      {/* Congratulations message */}
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="mb-6"
      >
        {isAlreadyDrawn ? (
          <p className="text-lg text-matcha/80 mb-2">{t.previousResult}</p>
        ) : (
          <>
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: [0, 1.2, 1] }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="text-5xl mb-4"
            >
              🎊
            </motion.div>
            <h2 className="font-mincho text-2xl text-matcha mb-2">
              {t.congratulations}
            </h2>
          </>
        )}
        <p className="text-lg text-gold">
          <span className="font-medium">{winnerName}</span>
        </p>
      </motion.div>

      {/* Prize card */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="bg-washi rounded-2xl p-6 shadow-xl border border-sakura/20"
      >
        {/* Symbol */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.5, type: 'spring', stiffness: 200 }}
          className="text-6xl mb-4"
        >
          {prize.symbol}
        </motion.div>

        {/* Prize image */}
        {prize.image_url && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="relative w-full h-48 mb-4 rounded-xl overflow-hidden
                       bg-cream shadow-inner"
          >
            <Image
              src={prize.image_url}
              alt={prize.name_en}
              fill
              className="object-contain p-2"
              sizes="(max-width: 768px) 100vw, 400px"
            />
          </motion.div>
        )}

        {/* Prize name - two lines */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
        >
          <h3 className="font-mincho text-xl text-matcha">
            {prize.name_en}
          </h3>
          <p className="text-matcha/70">
            {prize.name_ja}
          </p>
        </motion.div>
      </motion.div>

      {/* Already drawn notice */}
      {isAlreadyDrawn && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-6 text-sm text-matcha/60"
        >
          {t.onceOnlyNotice}
        </motion.p>
      )}

      {/* Decorative elements */}
      <motion.div
        className="absolute inset-0 pointer-events-none overflow-hidden -z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        {!isAlreadyDrawn && (
          <>
            {particles.map((particle, i) => (
              <motion.div
                key={i}
                className="absolute text-2xl"
                initial={{
                  opacity: 0,
                  x: '50%',
                  y: '50%',
                }}
                animate={{
                  opacity: [0, 1, 0],
                  x: particle.x,
                  y: particle.y,
                }}
                transition={{
                  delay: particle.delay,
                  duration: 2,
                }}
              >
                {particle.emoji}
              </motion.div>
            ))}
          </>
        )}
      </motion.div>
    </motion.div>
  );
}
