'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '@/contexts/LanguageContext';

interface NameInputProps {
  onSubmit: (name: string) => void;
  isDisabled?: boolean;
}

export default function NameInput({ onSubmit, isDisabled }: NameInputProps) {
  const { t } = useLanguage();
  const [name, setName] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    if (trimmedName) {
      onSubmit(trimmedName);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-md mx-auto"
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="text-center">
          <h2 className="font-mincho text-2xl text-matcha mb-2">
            {t.enterName}
          </h2>
          <p className="text-sm text-gold/80">
            {t.onceOnly}
          </p>
        </div>

        <div className="relative">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={t.namePlaceholder}
            disabled={isDisabled}
            className="w-full px-6 py-4 text-lg text-center
                     bg-washi border-2 border-sakura/30 rounded-xl
                     focus:border-sakura focus:ring-2 focus:ring-sakura/20
                     outline-none transition-all duration-300
                     placeholder:text-matcha/30
                     disabled:opacity-50 disabled:cursor-not-allowed"
          />
        </div>

        <motion.button
          type="submit"
          disabled={!name.trim() || isDisabled}
          whileHover={{ scale: name.trim() && !isDisabled ? 1.02 : 1 }}
          whileTap={{ scale: name.trim() && !isDisabled ? 0.98 : 1 }}
          className="w-full py-4 px-8
                   bg-gradient-to-r from-sakura to-sakura-dark
                   text-white text-lg font-medium rounded-xl
                   shadow-lg shadow-sakura/30
                   hover:shadow-xl hover:shadow-sakura/40
                   transition-all duration-300
                   disabled:opacity-50 disabled:cursor-not-allowed
                   disabled:shadow-none"
        >
          {t.startDraw}
        </motion.button>
      </form>
    </motion.div>
  );
}
