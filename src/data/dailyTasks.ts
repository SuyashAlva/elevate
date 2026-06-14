import { DailyTask, LifeArea } from '../types';

interface TaskTemplate {
  title: string;
  description: string;
  icon: string;
  xpReward: number;
  area: LifeArea;
}

const taskTemplates: TaskTemplate[] = [
  // Fitness
  { title: 'Morning Workout', description: 'Complete a 30-minute workout session', icon: '💪', xpReward: 30, area: 'fitness' },
  { title: 'Drink 8 Glasses of Water', description: 'Stay hydrated throughout the day', icon: '💧', xpReward: 15, area: 'fitness' },
  { title: '10,000 Steps', description: 'Walk at least 10,000 steps today', icon: '🚶', xpReward: 25, area: 'fitness' },
  { title: 'Stretch Session', description: 'Do a 15-minute stretching routine', icon: '🧘', xpReward: 15, area: 'fitness' },
  { title: 'Healthy Meal', description: 'Prepare and eat a nutritious meal', icon: '🥗', xpReward: 20, area: 'fitness' },
  { title: 'No Junk Food', description: 'Avoid processed food for the entire day', icon: '🍎', xpReward: 25, area: 'fitness' },
  { title: 'Cold Shower', description: 'Take a cold shower to boost energy', icon: '🚿', xpReward: 20, area: 'fitness' },
  { title: 'Run or Jog', description: 'Go for a 20-minute run or jog', icon: '🏃', xpReward: 30, area: 'fitness' },

  // Career
  { title: 'Deep Work Session', description: 'Focus on important work for 90 minutes', icon: '💻', xpReward: 35, area: 'career' },
  { title: 'Learn Something New', description: 'Spend 30 minutes learning a new skill', icon: '📚', xpReward: 25, area: 'career' },
  { title: 'Network', description: 'Reach out to a professional contact', icon: '🤝', xpReward: 20, area: 'career' },
  { title: 'Read Industry News', description: 'Stay updated with your field', icon: '📰', xpReward: 15, area: 'career' },
  { title: 'Side Project Progress', description: 'Work on a personal project for 30 minutes', icon: '🚀', xpReward: 25, area: 'career' },
  { title: 'Organize Workspace', description: 'Clean and organize your work area', icon: '🗂️', xpReward: 15, area: 'career' },

  // Relationships
  { title: 'Call a Friend', description: 'Have a meaningful conversation with a friend', icon: '📞', xpReward: 20, area: 'relationships' },
  { title: 'Express Gratitude', description: 'Tell someone you appreciate them', icon: '💝', xpReward: 15, area: 'relationships' },
  { title: 'Quality Time', description: 'Spend quality time with a loved one', icon: '👨‍👩‍👧', xpReward: 25, area: 'relationships' },
  { title: 'Random Act of Kindness', description: 'Do something nice for someone', icon: '🌸', xpReward: 20, area: 'relationships' },
  { title: 'Listen Actively', description: 'Practice active listening in conversations', icon: '👂', xpReward: 15, area: 'relationships' },

  // Money
  { title: 'Track Expenses', description: 'Log all your spending today', icon: '💰', xpReward: 15, area: 'money' },
  { title: 'No Unnecessary Spending', description: 'Avoid impulse purchases', icon: '🚫', xpReward: 20, area: 'money' },
  { title: 'Financial Education', description: 'Read about personal finance for 20 minutes', icon: '📊', xpReward: 20, area: 'money' },
  { title: 'Budget Review', description: 'Review and update your budget', icon: '📋', xpReward: 15, area: 'money' },
  { title: 'Save Money', description: 'Transfer a small amount to savings', icon: '🏦', xpReward: 25, area: 'money' },

  // Health
  { title: 'Meditate', description: 'Practice mindfulness for 10 minutes', icon: '🧠', xpReward: 20, area: 'health' },
  { title: 'Sleep 8 Hours', description: 'Get a full night of quality sleep', icon: '😴', xpReward: 25, area: 'health' },
  { title: 'No Screen Before Bed', description: 'Avoid screens 1 hour before sleep', icon: '📵', xpReward: 20, area: 'health' },
  { title: 'Journal', description: 'Write in your journal for 10 minutes', icon: '📝', xpReward: 15, area: 'health' },
  { title: 'Deep Breathing', description: 'Practice deep breathing exercises', icon: '🌬️', xpReward: 10, area: 'health' },
  { title: 'Vitamins & Supplements', description: 'Take your daily vitamins', icon: '💊', xpReward: 10, area: 'health' },

  // Mindset
  { title: 'Read for 30 Minutes', description: 'Read a book for personal growth', icon: '📖', xpReward: 25, area: 'mindset' },
  { title: 'Positive Affirmations', description: 'Practice positive self-talk', icon: '🌟', xpReward: 15, area: 'mindset' },
  { title: 'Visualize Success', description: 'Spend 5 minutes visualizing your goals', icon: '🎯', xpReward: 15, area: 'mindset' },
  { title: 'Gratitude List', description: 'Write 3 things you are grateful for', icon: '🙏', xpReward: 15, area: 'mindset' },
  { title: 'No Complaining', description: 'Go the entire day without complaining', icon: '☀️', xpReward: 20, area: 'mindset' },
  { title: 'Podcast or Audiobook', description: 'Listen to educational content for 20 min', icon: '🎧', xpReward: 20, area: 'mindset' },
];

export function generateDailyTasks(date: string): DailyTask[] {
  const dateHash = date.split('-').reduce((acc, part) => acc + parseInt(part, 10), 0);
  const shuffled = [...taskTemplates].sort(
    (a, b) => {
      const hashA = (a.title.charCodeAt(0) * dateHash) % 1000;
      const hashB = (b.title.charCodeAt(0) * dateHash) % 1000;
      return hashA - hashB;
    }
  );

  return shuffled.slice(0, 6).map((template, index) => ({
    id: `${date}-${index}`,
    ...template,
    completed: false,
    date,
  }));
}
