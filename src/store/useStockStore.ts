import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { StockData } from '../types';

interface StockState {
  portfolioValue: number;
  initialInvestment: number;
  history: StockData[];
  lastUpdated: string;

  updateStock: () => void;
  getGainToday: () => number;
  getGainPercent: () => number;
  getTotalGain: () => number;
}

function generateStockGrowth(currentValue: number): number {
  const baseGrowth = 0.002;
  const randomFactor = (Math.random() - 0.3) * 0.015;
  const growth = baseGrowth + randomFactor;
  return currentValue * (1 + Math.max(growth, -0.005));
}

export const useStockStore = create<StockState>()(
  persist(
    (set, get) => ({
      portfolioValue: 100,
      initialInvestment: 100,
      history: [
        {
          date: new Date().toISOString().split('T')[0],
          value: 100,
          change: 0,
          changePercent: 0,
        },
      ],
      lastUpdated: new Date().toISOString().split('T')[0],

      updateStock: () => {
        const today = new Date().toISOString().split('T')[0];
        const { lastUpdated, portfolioValue, history } = get();

        if (lastUpdated === today) return;

        const daysMissed = Math.max(
          1,
          Math.floor(
            (new Date(today).getTime() - new Date(lastUpdated).getTime()) /
              86400000
          )
        );

        let currentValue = portfolioValue;
        const newHistory = [...history];

        for (let i = 0; i < daysMissed; i++) {
          const date = new Date(lastUpdated);
          date.setDate(date.getDate() + i + 1);
          const dateStr = date.toISOString().split('T')[0];

          const newValue = generateStockGrowth(currentValue);
          const change = newValue - currentValue;
          const changePercent = (change / currentValue) * 100;

          newHistory.push({
            date: dateStr,
            value: Math.round(newValue * 100) / 100,
            change: Math.round(change * 100) / 100,
            changePercent: Math.round(changePercent * 100) / 100,
          });

          currentValue = newValue;
        }

        // Keep last 90 days
        const trimmedHistory = newHistory.slice(-90);

        set({
          portfolioValue: Math.round(currentValue * 100) / 100,
          history: trimmedHistory,
          lastUpdated: today,
        });
      },

      getGainToday: () => {
        const { history } = get();
        if (history.length < 2) return 0;
        return history[history.length - 1].change;
      },

      getGainPercent: () => {
        const { portfolioValue, initialInvestment } = get();
        return ((portfolioValue - initialInvestment) / initialInvestment) * 100;
      },

      getTotalGain: () => {
        const { portfolioValue, initialInvestment } = get();
        return portfolioValue - initialInvestment;
      },
    }),
    {
      name: 'cupi-stock-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
