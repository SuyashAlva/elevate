import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { UserProfile, GoalCategory, Gender } from '../types';

interface UserState {
  profile: UserProfile | null;
  streak: number;
  lastActiveDate: string;
  totalXP: number;
  unlockedAchievements: string[];

  setProfile: (profile: Partial<UserProfile>) => void;
  completeOnboarding: () => void;
  addXP: (amount: number) => void;
  updateStreak: () => void;
  unlockAchievement: (id: string) => void;
  resetProfile: () => void;
}

export const useUserStore = create<UserState>()(
  persist(
    (set, get) => ({
      profile: null,
      streak: 0,
      lastActiveDate: '',
      totalXP: 0,
      unlockedAchievements: [],

      setProfile: (partial) =>
        set((state) => ({
          profile: state.profile
            ? { ...state.profile, ...partial }
            : {
                name: '',
                age: 25,
                gender: 'prefer-not-to-say' as Gender,
                goals: [] as GoalCategory[],
                createdAt: new Date().toISOString(),
                onboardingComplete: false,
                ...partial,
              },
        })),

      completeOnboarding: () =>
        set((state) => ({
          profile: state.profile
            ? { ...state.profile, onboardingComplete: true }
            : null,
          lastActiveDate: new Date().toISOString().split('T')[0],
          streak: 1,
        })),

      addXP: (amount) =>
        set((state) => ({
          totalXP: state.totalXP + amount,
        })),

      updateStreak: () => {
        const today = new Date().toISOString().split('T')[0];
        const { lastActiveDate, streak } = get();

        if (lastActiveDate === today) return;

        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        const yesterdayStr = yesterday.toISOString().split('T')[0];

        if (lastActiveDate === yesterdayStr) {
          set({ streak: streak + 1, lastActiveDate: today });
        } else if (lastActiveDate !== today) {
          set({ streak: 1, lastActiveDate: today });
        }
      },

      unlockAchievement: (id) =>
        set((state) => ({
          unlockedAchievements: state.unlockedAchievements.includes(id)
            ? state.unlockedAchievements
            : [...state.unlockedAchievements, id],
        })),

      resetProfile: () =>
        set({
          profile: null,
          streak: 0,
          lastActiveDate: '',
          totalXP: 0,
          unlockedAchievements: [],
        }),
    }),
    {
      name: 'cupi-user-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
