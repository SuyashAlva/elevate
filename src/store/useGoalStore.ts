import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Goal, Milestone, LifeArea } from '../types';
import { generateId } from '../utils/storage';

interface GoalState {
  goals: Goal[];

  addGoal: (title: string, description: string, area: LifeArea, milestones: string[], deadline?: string) => void;
  toggleMilestone: (goalId: string, milestoneId: string) => void;
  deleteGoal: (goalId: string) => void;
  getGoalsByArea: (area: LifeArea) => Goal[];
  getCompletedGoalCount: () => number;
  getActiveGoalCount: () => number;
}

export const useGoalStore = create<GoalState>()(
  persist(
    (set, get) => ({
      goals: [],

      addGoal: (title, description, area, milestoneNames, deadline) =>
        set((state) => {
          const milestones: Milestone[] = milestoneNames.map((name) => ({
            id: generateId(),
            title: name,
            completed: false,
          }));
          return {
            goals: [
              ...state.goals,
              {
                id: generateId(),
                title,
                description,
                area,
                milestones,
                progress: 0,
                deadline,
                createdAt: new Date().toISOString(),
              },
            ],
          };
        }),

      toggleMilestone: (goalId, milestoneId) =>
        set((state) => ({
          goals: state.goals.map((goal) => {
            if (goal.id !== goalId) return goal;

            const updatedMilestones = goal.milestones.map((m) =>
              m.id === milestoneId
                ? {
                    ...m,
                    completed: !m.completed,
                    completedAt: !m.completed
                      ? new Date().toISOString()
                      : undefined,
                  }
                : m
            );

            const completedCount = updatedMilestones.filter(
              (m) => m.completed
            ).length;
            const progress =
              updatedMilestones.length > 0
                ? completedCount / updatedMilestones.length
                : 0;

            const allCompleted = updatedMilestones.every((m) => m.completed);

            return {
              ...goal,
              milestones: updatedMilestones,
              progress,
              completedAt: allCompleted
                ? new Date().toISOString()
                : undefined,
            };
          }),
        })),

      deleteGoal: (goalId) =>
        set((state) => ({
          goals: state.goals.filter((g) => g.id !== goalId),
        })),

      getGoalsByArea: (area) => get().goals.filter((g) => g.area === area),

      getCompletedGoalCount: () =>
        get().goals.filter((g) => g.completedAt).length,

      getActiveGoalCount: () =>
        get().goals.filter((g) => !g.completedAt).length,
    }),
    {
      name: 'cupi-goal-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
