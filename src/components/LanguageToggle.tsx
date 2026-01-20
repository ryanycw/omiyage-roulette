'use client';

import { motion } from 'framer-motion';
import { useLanguage } from '@/contexts/LanguageContext';

export default function LanguageToggle() {
  const { locale, t, toggleLanguage } = useLanguage();

  return (
    <motion.button
      onClick={toggleLanguage}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="fixed top-4 right-4 z-50 px-4 py-2
                 bg-washi/90 backdrop-blur-sm border border-sakura/30 rounded-full
                 text-sm text-matcha font-medium
                 hover:border-sakura hover:shadow-md
                 transition-all duration-300
                 flex items-center gap-2"
    >
      <span className="text-lg">{locale === 'zh-TW' ? '🇯🇵' : '🇹🇼'}</span>
      <span>{t.switchLanguage}</span>
    </motion.button>
  );
}
