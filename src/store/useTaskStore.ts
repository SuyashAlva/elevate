import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { DailyTask } from '../types';
import { generateDailyTasks } from '../data/dailyTasks';
import { getToday } from '../utils/dates';

interface TaskState {
  tasks: DailyTask[];
  lastGeneratedDate: string;
  totalCompleted: number;

  loadTodayTasks: () => void;
  toggleTask: (taskId: string) => void;
  getTodayProgress: () => number;
  getCompletedToday: () => number;
}

export const useTaskStore = create<TaskState>()(
  persist(
    (set, get) => ({
      tasks: [],
      lastGeneratedDate: '',
      totalCompleted: 0,

      loadTodayTasks: () => {
        const today = getToday();
        if (get().lastGeneratedDate !== today) {
          const newTasks = generateDailyTasks(today);
          set({ tasks: newTasks, lastGeneratedDate: today });
        }
      },

      toggleTask: (taskId) =>
        set((state) => {
          const task = state.tasks.find((t) => t.id === taskId);
          const wasCompleted = task?.completed || false;

          return {
            tasks: state.tasks.map((t) =>
              t.id === taskId ? { ...t, completed: !t.completed } : t
            ),
            totalCompleted: wasCompleted
              ? state.totalCompleted - 1
              : state.totalCompleted + 1,
          };
        }),

      getTodayProgress: () => {
        const { tasks } = get();
        if (tasks.length === 0) return 0;
        return tasks.filter((t) => t.completed).length / tasks.length;
      },

      getCompletedToday: () => {
        return get().tasks.filter((t) => t.completed).length;
      },
    }),
    {
      name: 'cupi-task-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
