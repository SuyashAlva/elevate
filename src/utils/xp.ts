import { XP_PER_LEVEL, LEVEL_TITLES, calculateLevel } from '../types';

export { calculateLevel };

export function getXPForAction(action: string): number {
  const xpMap: Record<string, number> = {
    'complete-task': 25,
    'complete-habit': 15,
    'journal-entry': 20,
    'complete-goal': 100,
    'complete-milestone': 30,
    'streak-bonus': 10,
    'daily-login': 5,
    'perfect-day': 50,
  };
  return xpMap[action] || 10;
}

export function getProgressToNextLevel(totalXP: number): number {
  const currentXP = totalXP % XP_PER_LEVEL;
  return currentXP / XP_PER_LEVEL;
}

export function getLevelTitle(level: number): string {
  return LEVEL_TITLES[Math.min(level, 15)] || 'Eternal';
}
