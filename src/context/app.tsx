import { createContext, PropsWithChildren, useContext, useMemo, useState } from "react";

export type ActivityItem = {
  id: string;
  name: string;
  time: string;
  calories: number;
  duration: string;
  date: string;
};

export type MealItem = {
  id: string;
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  mealType: "Breakfast" | "Lunch" | "Dinner" | "Snack";
};

type AppContextValue = {
  streak: number;
  activities: ActivityItem[];
  meals: MealItem[];
  todayStats: {
    calories: number;
    steps: number;
    active: number;
    water: number;
  };
  addWater: () => void;
  removeWater: () => void;
};

const AppContext = createContext<AppContextValue | null>(null);

const today = "2026-01-31";

export function AppProvider({ children }: PropsWithChildren) {
  const [water, setWater] = useState(6);

  const activities = useMemo<ActivityItem[]>(
    () => [
      { id: "a1", name: "Morning Run", time: "07:30", calories: 320, duration: "32 min", date: today },
      { id: "a2", name: "Strength Session", time: "18:00", calories: 410, duration: "45 min", date: today },
      { id: "a3", name: "Yoga", time: "20:15", calories: 180, duration: "25 min", date: today },
    ],
    [],
  );

  const meals = useMemo<MealItem[]>(
    () => [
      { id: "m1", name: "Oat Bowl", calories: 420, protein: 24, carbs: 54, fat: 12, mealType: "Breakfast" },
      { id: "m2", name: "Chicken Salad", calories: 560, protein: 48, carbs: 28, fat: 22, mealType: "Lunch" },
      { id: "m3", name: "Greek Yogurt", calories: 210, protein: 19, carbs: 18, fat: 6, mealType: "Snack" },
    ],
    [],
  );

  const totalCalories = activities.reduce((sum, item) => sum + item.calories, 0);

  const value = useMemo<AppContextValue>(
    () => ({
      streak: 7,
      activities,
      meals,
      todayStats: {
        calories: totalCalories,
        steps: 8420,
        active: 48,
        water,
      },
      addWater: () => setWater((prev) => Math.min(prev + 1, 12)),
      removeWater: () => setWater((prev) => Math.max(prev - 1, 0)),
    }),
    [activities, meals, totalCalories, water],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppData() {
  const context = useContext(AppContext);

  if (!context) {
    throw new Error("useAppData must be used within AppProvider");
  }

  return context;
}
