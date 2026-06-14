import { Achievement } from '../types';

export const achievements: Achievement[] = [
  // Streak achievements
  { id: 'streak-3', title: 'Getting Started', description: 'Maintain a 3-day streak', icon: '🔥', xpReward: 50, category: 'streak', requirement: 3 },
  { id: 'streak-7', title: 'Week Warrior', description: 'Maintain a 7-day streak', icon: '⚡', xpReward: 100, category: 'streak', requirement: 7 },
  { id: 'streak-14', title: 'Two Week Titan', description: 'Maintain a 14-day streak', icon: '💪', xpReward: 200, category: 'streak', requirement: 14 },
  { id: 'streak-30', title: 'Monthly Master', description: 'Maintain a 30-day streak', icon: '🏆', xpReward: 500, category: 'streak', requirement: 30 },
  { id: 'streak-60', title: 'Unstoppable', description: 'Maintain a 60-day streak', icon: '🌟', xpReward: 1000, category: 'streak', requirement: 60 },
  { id: 'streak-100', title: 'Century Legend', description: 'Maintain a 100-day streak', icon: '👑', xpReward: 2000, category: 'streak', requirement: 100 },
  { id: 'streak-365', title: 'Year of Greatness', description: 'Maintain a 365-day streak', icon: '🎆', xpReward: 5000, category: 'streak', requirement: 365 },

  // Task achievements
  { id: 'tasks-1', title: 'First Step', description: 'Complete your first task', icon: '✅', xpReward: 25, category: 'task', requirement: 1 },
  { id: 'tasks-10', title: 'Task Starter', description: 'Complete 10 tasks', icon: '📋', xpReward: 75, category: 'task', requirement: 10 },
  { id: 'tasks-50', title: 'Task Machine', description: 'Complete 50 tasks', icon: '⚙️', xpReward: 250, category: 'task', requirement: 50 },
  { id: 'tasks-100', title: 'Centurion', description: 'Complete 100 tasks', icon: '🎯', xpReward: 500, category: 'task', requirement: 100 },
  { id: 'tasks-500', title: 'Task Legend', description: 'Complete 500 tasks', icon: '💎', xpReward: 2500, category: 'task', requirement: 500 },
  { id: 'tasks-1000', title: 'Task God', description: 'Complete 1000 tasks', icon: '🌌', xpReward: 5000, category: 'task', requirement: 1000 },

  // Habit achievements
  { id: 'habits-1', title: 'Habit Beginner', description: 'Create your first habit', icon: '🌱', xpReward: 25, category: 'habit', requirement: 1 },
  { id: 'habits-3', title: 'Habit Builder', description: 'Create 3 habits', icon: '🌿', xpReward: 75, category: 'habit', requirement: 3 },
  { id: 'habits-5', title: 'Habit Master', description: 'Create 5 habits', icon: '🌳', xpReward: 150, category: 'habit', requirement: 5 },
  { id: 'habits-10', title: 'Habit King', description: 'Track 10 habits', icon: '🏔️', xpReward: 300, category: 'habit', requirement: 10 },

  // Journal achievements
  { id: 'journal-1', title: 'Dear Diary', description: 'Write your first journal entry', icon: '📝', xpReward: 25, category: 'journal', requirement: 1 },
  { id: 'journal-7', title: 'Week of Reflection', description: 'Write 7 journal entries', icon: '📖', xpReward: 100, category: 'journal', requirement: 7 },
  { id: 'journal-30', title: 'Monthly Reflector', description: 'Write 30 journal entries', icon: '📚', xpReward: 300, category: 'journal', requirement: 30 },
  { id: 'journal-100', title: 'Storyteller', description: 'Write 100 journal entries', icon: '🖋️', xpReward: 1000, category: 'journal', requirement: 100 },

  // Level achievements
  { id: 'level-5', title: 'Rising Star', description: 'Reach Level 5', icon: '⭐', xpReward: 250, category: 'level', requirement: 5 },
  { id: 'level-10', title: 'Power Player', description: 'Reach Level 10', icon: '🌟', xpReward: 500, category: 'level', requirement: 10 },
  { id: 'level-15', title: 'Elite', description: 'Reach Level 15', icon: '💫', xpReward: 1000, category: 'level', requirement: 15 },

  // Special achievements
  { id: 'all-areas', title: 'Renaissance', description: 'Make progress in all 6 life areas', icon: '🎨', xpReward: 500, category: 'special', requirement: 6 },
  { id: 'perfect-day', title: 'Perfect Day', description: 'Complete all daily tasks in one day', icon: '🌈', xpReward: 200, category: 'special', requirement: 1 },
  { id: 'early-bird', title: 'Early Bird', description: 'Complete a task before 7 AM', icon: '🌅', xpReward: 50, category: 'special', requirement: 1 },
  { id: 'night-owl', title: 'Night Owl', description: 'Complete a task after 10 PM', icon: '🦉', xpReward: 50, category: 'special', requirement: 1 },
  { id: 'stock-1000', title: 'Wolf of Wall Street', description: 'Reach $1,000 portfolio value', icon: '📈', xpReward: 100, category: 'special', requirement: 1000 },
  { id: 'stock-10000', title: 'Investment Guru', description: 'Reach $10,000 portfolio value', icon: '💰', xpReward: 500, category: 'special', requirement: 10000 },
  { id: 'stock-100000', title: 'Billionaire Mindset', description: 'Reach $100,000 portfolio value', icon: '🏦', xpReward: 1000, category: 'special', requirement: 100000 },
];

export function getUnlockedAchievements(
  unlockedIds: string[]
): Achievement[] {
  return achievements.filter((a) => unlockedIds.includes(a.id));
}

export function getLockedAchievements(
  unlockedIds: string[]
): Achievement[] {
  return achievements.filter((a) => !unlockedIds.includes(a.id));
}
