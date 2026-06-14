import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { JournalEntry, MoodType } from '../types';
import { generateId } from '../utils/storage';

interface JournalState {
  entries: JournalEntry[];

  addEntry: (mood: MoodType, content: string, gratitude: string[], tags: string[]) => void;
  updateEntry: (id: string, updates: Partial<JournalEntry>) => void;
  deleteEntry: (id: string) => void;
  searchEntries: (query: string) => JournalEntry[];
  getEntriesByDate: (date: string) => JournalEntry[];
  getMoodDistribution: () => Record<MoodType, number>;
  getEntryCount: () => number;
}

export const useJournalStore = create<JournalState>()(
  persist(
    (set, get) => ({
      entries: [],

      addEntry: (mood, content, gratitude, tags) =>
        set((state) => ({
          entries: [
            {
              id: generateId(),
              date: new Date().toISOString().split('T')[0],
              mood,
              content,
              gratitude,
              tags,
              createdAt: new Date().toISOString(),
            },
            ...state.entries,
          ],
        })),

      updateEntry: (id, updates) =>
        set((state) => ({
          entries: state.entries.map((e) =>
            e.id === id ? { ...e, ...updates } : e
          ),
        })),

      deleteEntry: (id) =>
        set((state) => ({
          entries: state.entries.filter((e) => e.id !== id),
        })),

      searchEntries: (query) => {
        const lowerQuery = query.toLowerCase();
        return get().entries.filter(
          (e) =>
            e.content.toLowerCase().includes(lowerQuery) ||
            e.tags.some((t) => t.toLowerCase().includes(lowerQuery))
        );
      },

      getEntriesByDate: (date) => {
        return get().entries.filter((e) => e.date === date);
      },

      getMoodDistribution: () => {
        const dist: Record<MoodType, number> = {
          amazing: 0,
          good: 0,
          okay: 0,
          bad: 0,
          terrible: 0,
        };
        get().entries.forEach((e) => {
          dist[e.mood]++;
        });
        return dist;
      },

      getEntryCount: () => get().entries.length,
    }),
    {
      name: 'cupi-journal-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
