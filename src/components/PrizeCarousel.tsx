'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { useLanguage } from '@/contexts/LanguageContext';

interface PrizeMapping {
  symbol: string;
  name_en: string;
  name_ja: string;
  image_url?: string | null;
}

interface PrizeCarouselProps {
  prizes: PrizeMapping[];
  autoPlayInterval?: number; // ms, default 3000
}

export default function PrizeCarousel({ prizes, autoPlayInterval = 3000 }: PrizeCarouselProps) {
  const { t } = useLanguage();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [previewPrize, setPreviewPrize] = useState<PrizeMapping | null>(null);

  const handlePrev = useCallback(() => {
    setCurrentIndex((prev) => (prev === 0 ? prizes.length - 1 : prev - 1));
  }, [prizes.length]);

  const handleNext = useCallback(() => {
    setCurrentIndex((prev) => (prev === prizes.length - 1 ? 0 : prev + 1));
  }, [prizes.length]);

  // Auto-play
  useEffect(() => {
    if (isPaused || prizes.length <= 1 || previewPrize) return;

    const interval = setInterval(() => {
      handleNext();
    }, autoPlayInterval);

    return () => clearInterval(interval);
  }, [isPaused, prizes.length, autoPlayInterval, handleNext, previewPrize]);

  const handleDotClick = (index: number) => {
    setCurrentIndex(index);
  };

  const handlePreview = () => {
    setPreviewPrize(prizes[currentIndex]);
  };

  const handleClosePreview = () => {
    setPreviewPrize(null);
  };

  if (prizes.length === 0) return null;

  const currentPrize = prizes[currentIndex];

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="mt-12 pt-8 border-t border-sakura/20"
      >
        <h2 className="font-mincho text-lg text-matcha text-center mb-6">
          {t.prizeList}
        </h2>

        <div className="relative max-w-xl mx-auto">
          {/* Carousel container */}
          <div
            className="relative overflow-hidden rounded-2xl bg-washi/50 border border-sakura/20 p-6"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.3 }}
                className="flex flex-col items-center text-center"
              >
                {/* Symbol */}
                <div className="text-6xl mb-4">{currentPrize.symbol}</div>

                {/* Prize name - two lines */}
                <div className="mb-4">
                  <p className="text-matcha font-medium">
                    {currentPrize.name_en}
                  </p>
                  <p className="text-matcha/70 text-sm">
                    {currentPrize.name_ja}
                  </p>
                </div>

                {/* Preview button */}
                {currentPrize.image_url && (
                  <button
                    onClick={handlePreview}
                    className="px-4 py-2 text-sm
                             bg-gradient-to-r from-sakura to-sakura-dark
                             text-white rounded-full
                             hover:shadow-lg hover:shadow-sakura/30
                             transition-all duration-200
                             flex items-center gap-2"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={2}
                      stroke="currentColor"
                      className="w-4 h-4"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                    </svg>
                    {t.preview}
                  </button>
                )}
              </motion.div>
            </AnimatePresence>

            {/* Navigation arrows */}
            {prizes.length > 1 && (
              <>
                <button
                  onClick={handlePrev}
                  className="absolute left-2 top-1/2 -translate-y-1/2 w-10 h-10
                           flex items-center justify-center
                           bg-white/80 hover:bg-white rounded-full
                           text-matcha hover:text-sakura-dark
                           shadow-md transition-all duration-200
                           hover:scale-110"
                  aria-label="Previous"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={2}
                    stroke="currentColor"
                    className="w-5 h-5"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
                  </svg>
                </button>

                <button
                  onClick={handleNext}
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10
                           flex items-center justify-center
                           bg-white/80 hover:bg-white rounded-full
                           text-matcha hover:text-sakura-dark
                           shadow-md transition-all duration-200
                           hover:scale-110"
                  aria-label="Next"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={2}
                    stroke="currentColor"
                    className="w-5 h-5"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                  </svg>
                </button>
              </>
            )}
          </div>

          {/* Dot indicators */}
          {prizes.length > 1 && (
            <div className="flex justify-center gap-2 mt-4">
              {prizes.map((_, index) => (
                <button
                  key={index}
                  onClick={() => handleDotClick(index)}
                  className={`w-2.5 h-2.5 rounded-full transition-all duration-200 ${
                    index === currentIndex
                      ? 'bg-sakura w-6'
                      : 'bg-sakura/30 hover:bg-sakura/50'
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          )}

          {/* Counter */}
          <p className="text-center text-sm text-matcha/60 mt-3">
            {currentIndex + 1} / {prizes.length}
          </p>
        </div>
      </motion.div>

      {/* Preview Modal */}
      <AnimatePresence>
        {previewPrize && previewPrize.image_url && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
            onClick={handleClosePreview}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="relative bg-washi rounded-2xl p-6 shadow-2xl max-w-md w-full"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close button */}
              <button
                onClick={handleClosePreview}
                className="absolute top-3 right-3 w-8 h-8
                         flex items-center justify-center
                         bg-matcha/10 hover:bg-matcha/20 rounded-full
                         text-matcha transition-colors"
                aria-label={t.close}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={2}
                  stroke="currentColor"
                  className="w-5 h-5"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              {/* Symbol */}
              <div className="text-5xl text-center mb-4">{previewPrize.symbol}</div>

              {/* Image */}
              <div className="relative w-full h-64 rounded-xl overflow-hidden bg-cream mb-4">
                <Image
                  src={previewPrize.image_url}
                  alt={previewPrize.name_en}
                  fill
                  className="object-contain p-2"
                  sizes="(max-width: 768px) 100vw, 400px"
                />
              </div>

              {/* Prize name - two lines */}
              <div className="text-center">
                <h3 className="font-mincho text-xl text-matcha">
                  {previewPrize.name_en}
                </h3>
                <p className="text-matcha/70">
                  {previewPrize.name_ja}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
