import { DrawRecord, Prize } from '@/types';

const STORAGE_KEY = 'omiyage-roulette-draw';

export function getDrawRecord(): DrawRecord | null {
  if (typeof window === 'undefined') return null;

  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return null;
    return JSON.parse(stored) as DrawRecord;
  } catch {
    return null;
  }
}

export function saveDrawRecord(name: string, prize: Prize): void {
  if (typeof window === 'undefined') return;

  const record: DrawRecord = {
    name,
    prize,
    drawnAt: new Date().toISOString(),
  };

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(record));
  } catch {
    console.error('Failed to save draw record to localStorage');
  }
}

export function clearDrawRecord(): void {
  if (typeof window === 'undefined') return;

  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    console.error('Failed to clear draw record from localStorage');
  }
}
