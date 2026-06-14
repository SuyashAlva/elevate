// ============================================================
// Cupi Reset — Type Definitions
// ============================================================

export type Gender = 'male' | 'female' | 'non-binary' | 'prefer-not-to-say';

export type GoalCategory =
  | 'fitness'
  | 'productivity'
  | 'career'
  | 'confidence'
  | 'discipline'
  | 'mental-health';

export type LifeArea =
  | 'fitness'
  | 'career'
  | 'relationships'
  | 'money'
  | 'health'
  | 'mindset';

export type MoodType = 'amazing' | 'good' | 'okay' | 'bad' | 'terrible';

export interface UserProfile {
  name: string;
  age: number;
  gender: Gender;
  goals: GoalCategory[];
  avatar?: string;
  createdAt: string;
  onboardingComplete: boolean;
}

export interface XPTransaction {
  id: string;
  amount: number;
  source: string;
  timestamp: string;
}

export interface LevelInfo {
  level: number;
  currentXP: number;
  requiredXP: number;
  totalXP: number;
  title: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  xpReward: number;
  unlockedAt?: string;
  category: 'streak' | 'task' | 'habit' | 'journal' | 'level' | 'special';
  requirement: number;
}

export interface Habit {
  id: string;
  title: string;
  icon: string;
  color: string;
  frequency: 'daily' | 'weekly';
  completions: Record<string, boolean>;
  createdAt: string;
  streak: number;
  bestStreak: number;
  area: LifeArea;
}

export interface DailyTask {
  id: string;
  title: string;
  description: string;
  icon: string;
  xpReward: number;
  completed: boolean;
  area: LifeArea;
  date: string;
}

export interface JournalEntry {
  id: string;
  date: string;
  mood: MoodType;
  content: string;
  gratitude: string[];
  tags: string[];
  createdAt: string;
}

export interface Goal {
  id: string;
  title: string;
  description: string;
  area: LifeArea;
  milestones: Milestone[];
  progress: number;
  deadline?: string;
  createdAt: string;
  completedAt?: string;
}

export interface Milestone {
  id: string;
  title: string;
  completed: boolean;
  completedAt?: string;
}

export interface StockData {
  date: string;
  value: number;
  change: number;
  changePercent: number;
}

export interface CoachMessage {
  id: string;
  role: 'coach' | 'user';
  content: string;
  timestamp: string;
}

export interface AreaData {
  id: LifeArea;
  title: string;
  icon: string;
  color: string;
  progress: number;
  tasksCompleted: number;
  totalTasks: number;
  achievements: number;
}

export interface WeekDay {
  date: string;
  dayName: string;
  isToday: boolean;
}

export const LEVEL_TITLES: Record<number, string> = {
  1: 'Beginner',
  2: 'Apprentice',
  3: 'Explorer',
  4: 'Achiever',
  5: 'Warrior',
  6: 'Champion',
  7: 'Master',
  8: 'Legend',
  9: 'Mythic',
  10: 'Transcendent',
  11: 'Ascended',
  12: 'Immortal',
  13: 'Divine',
  14: 'Cosmic',
  15: 'Eternal',
};

export const XP_PER_LEVEL = 500;

export function calculateLevel(totalXP: number): LevelInfo {
  const level = Math.floor(totalXP / XP_PER_LEVEL) + 1;
  const currentXP = totalXP % XP_PER_LEVEL;
  const title = LEVEL_TITLES[Math.min(level, 15)] || 'Eternal';
  return {
    level,
    currentXP,
    requiredXP: XP_PER_LEVEL,
    totalXP,
    title,
  };
}
