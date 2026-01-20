'use client';

import { motion } from 'framer-motion';
import { ErrorCode } from '@/types';
import { useLanguage } from '@/contexts/LanguageContext';

interface ErrorMessageProps {
  code: ErrorCode;
  onRetry?: () => void;
}

export default function ErrorMessage({ code, onRetry }: ErrorMessageProps) {
  const { t } = useLanguage();
  const message = t.errors[code] || t.errors.UNKNOWN_ERROR;

  const getIcon = () => {
    switch (code) {
      case 'NO_PRIZES_LEFT':
        return '🎐';
      case 'ALREADY_DRAWN':
        return '📜';
      case 'NETWORK_ERROR':
        return '🌐';
      default:
        return '⚠️';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="w-full max-w-md mx-auto text-center"
    >
      <div className="bg-washi rounded-2xl p-8 shadow-lg border border-sakura/20">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
          className="text-5xl mb-4"
        >
          {getIcon()}
        </motion.div>

        <h3 className="font-mincho text-xl text-matcha mb-2">
          {code === 'NO_PRIZES_LEFT' ? t.drawEnded : t.error}
        </h3>

        <p className="text-matcha/80 mb-6">{message}</p>

        {code === 'NETWORK_ERROR' && onRetry && (
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onRetry}
            className="px-6 py-3 bg-matcha text-white rounded-xl
                     hover:bg-matcha/90 transition-colors"
          >
            {t.retry}
          </motion.button>
        )}

        {code === 'NO_PRIZES_LEFT' && (
          <p className="text-sm text-matcha/60 mt-4">
            {t.allPrizesDrawn}
            <br />
            {t.thankYou}
          </p>
        )}
      </div>
    </motion.div>
  );
}
