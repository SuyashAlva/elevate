import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Habit, LifeArea } from '../types';
import { generateId } from '../utils/storage';
import { getToday } from '../utils/dates';

interface HabitState {
  habits: Habit[];

  addHabit: (title: string, icon: string, color: string, area: LifeArea, frequency?: 'daily' | 'weekly') => void;
  toggleHabit: (habitId: string, date: string) => void;
  deleteHabit: (habitId: string) => void;
  getHabitStreak: (habitId: string) => number;
  getCompletionRate: (habitId: string, days: number) => number;
  getTodayCompletedCount: () => number;
  getTotalCompletions: () => number;
}

export const useHabitStore = create<HabitState>()(
  persist(
    (set, get) => ({
      habits: [],

      addHabit: (title, icon, color, area, frequency = 'daily') =>
        set((state) => ({
          habits: [
            ...state.habits,
            {
              id: generateId(),
              title,
              icon,
              color,
              frequency,
              completions: {},
              createdAt: new Date().toISOString(),
              streak: 0,
              bestStreak: 0,
              area,
            },
          ],
        })),

      toggleHabit: (habitId, date) =>
        set((state) => ({
          habits: state.habits.map((habit) => {
            if (habit.id !== habitId) return habit;

            const newCompletions = { ...habit.completions };
            const wasCompleted = newCompletions[date];

            if (wasCompleted) {
              delete newCompletions[date];
            } else {
              newCompletions[date] = true;
            }

            let streak = 0;
            const today = new Date();
            for (let i = 0; i < 365; i++) {
              const checkDate = new Date(today);
              checkDate.setDate(today.getDate() - i);
              const dateStr = checkDate.toISOString().split('T')[0];
              if (newCompletions[dateStr]) {
                streak++;
              } else {
                break;
              }
            }

            return {
              ...habit,
              completions: newCompletions,
              streak,
              bestStreak: Math.max(habit.bestStreak, streak),
            };
          }),
        })),

      deleteHabit: (habitId) =>
        set((state) => ({
          habits: state.habits.filter((h) => h.id !== habitId),
        })),

      getHabitStreak: (habitId) => {
        const habit = get().habits.find((h) => h.id === habitId);
        return habit?.streak || 0;
      },

      getCompletionRate: (habitId, days) => {
        const habit = get().habits.find((h) => h.id === habitId);
        if (!habit) return 0;

        let completed = 0;
        const today = new Date();
        for (let i = 0; i < days; i++) {
          const date = new Date(today);
          date.setDate(today.getDate() - i);
          const dateStr = date.toISOString().split('T')[0];
          if (habit.completions[dateStr]) completed++;
        }
        return completed / days;
      },

      getTodayCompletedCount: () => {
        const today = getToday();
        return get().habits.filter((h) => h.completions[today]).length;
      },

      getTotalCompletions: () => {
        return get().habits.reduce(
          (sum, h) => sum + Object.keys(h.completions).length,
          0
        );
      },
    }),
    {
      name: 'cupi-habit-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
