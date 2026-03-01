import { createContext, PropsWithChildren, useContext, useMemo, useState } from "react";

export type ActivityItem = {
  id: string;
  name: string;
  type: "Running" | "Cycling" | "Swimming" | "Strength";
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

export type WeekDayName =
  | "Pazartesi"
  | "Sali"
  | "Carsamba"
  | "Persembe"
  | "Cuma"
  | "Cumartesi"
  | "Pazar";

export type MealPlanDay = {
  day: WeekDayName;
  breakfast: string;
  lunch: string;
  dinner: string;
  snack: string;
};

export type WorkoutPlanDay = {
  day: WeekDayName;
  workout: string;
};

export type MeasurementEntry = {
  id: string;
  date: string; // YYYY-MM-DD
  weightKg: number;
  waistCm: number;
  chestCm: number;
  hipCm: number;
};

const weekDays: WeekDayName[] = ["Pazartesi", "Sali", "Carsamba", "Persembe", "Cuma", "Cumartesi", "Pazar"];

type AppContextValue = {
  streak: number;
  activities: ActivityItem[];
  meals: MealItem[];
  mealPlan: MealPlanDay[];
  workoutPlan: WorkoutPlanDay[];
  measurements: MeasurementEntry[];
  waterGoal: number;
  todayStats: {
    calories: number;
    steps: number;
    active: number;
    water: number;
  };
  addWater: () => void;
  removeWater: () => void;
  setWaterGoal: (goal: number) => void;
  addActivity: (activity: { name: string; type: ActivityItem["type"]; durationMin: number; calories: number }) => void;
  addMeasurementEntry: (entry: {
    date: string;
    weightKg: number;
    waistCm: number;
    chestCm: number;
    hipCm: number;
  }) => void;
  updateMealPlanDay: (day: WeekDayName, field: "breakfast" | "lunch" | "dinner" | "snack", value: string) => void;
  updateWorkoutPlanDay: (day: WeekDayName, value: string) => void;
};

const AppContext = createContext<AppContextValue | null>(null);

const today = "2026-01-31";

export function AppProvider({ children }: PropsWithChildren) {
  const [water, setWater] = useState(6);
  const [waterGoal, setWaterGoalState] = useState(8);
  const [mealPlan, setMealPlan] = useState<MealPlanDay[]>(
    weekDays.map((day) => ({ day, breakfast: "", lunch: "", dinner: "", snack: "" })),
  );
  const [workoutPlan, setWorkoutPlan] = useState<WorkoutPlanDay[]>(
    weekDays.map((day) => ({ day, workout: "" })),
  );

  const [activities, setActivities] = useState<ActivityItem[]>(
    [
      { id: "a1", name: "Morning Run", type: "Running", time: "07:30", calories: 320, duration: "32 min", date: today },
      { id: "a2", name: "Strength Session", type: "Strength", time: "18:00", calories: 410, duration: "45 min", date: today },
      { id: "a3", name: "Swim Drills", type: "Swimming", time: "20:15", calories: 180, duration: "25 min", date: today },
    ],
  );
  const [measurements, setMeasurements] = useState<MeasurementEntry[]>([
    { id: "p1", date: "2026-01-06", weightKg: 75.6, waistCm: 90, chestCm: 102, hipCm: 98 },
    { id: "p2", date: "2026-01-13", weightKg: 75.2, waistCm: 89, chestCm: 101, hipCm: 97.5 },
    { id: "p3", date: "2026-01-20", weightKg: 74.9, waistCm: 88.5, chestCm: 100.5, hipCm: 97 },
    { id: "p4", date: "2026-01-27", weightKg: 74.5, waistCm: 88, chestCm: 100, hipCm: 96.5 },
  ]);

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
      mealPlan,
      workoutPlan,
      measurements,
      waterGoal,
      todayStats: {
        calories: totalCalories,
        steps: 8420,
        active: 48,
        water,
      },
      addWater: () => setWater((prev) => Math.min(prev + 1, 30)),
      removeWater: () => setWater((prev) => Math.max(prev - 1, 0)),
      setWaterGoal: (goal) => {
        if (!Number.isFinite(goal)) return;
        setWaterGoalState(Math.max(1, Math.min(Math.round(goal), 30)));
      },
      addActivity: ({ name, type, durationMin, calories }) => {
        const now = new Date();
        const hours24 = now.getHours();
        const minutes = now.getMinutes().toString().padStart(2, "0");
        const suffix = hours24 >= 12 ? "PM" : "AM";
        const hours12 = hours24 % 12 || 12;
        const time = `${hours12}:${minutes} ${suffix}`;
        const date = `${now.getFullYear()}-${(now.getMonth() + 1).toString().padStart(2, "0")}-${now
          .getDate()
          .toString()
          .padStart(2, "0")}`;

        setActivities((prev) => [
          {
            id: `a${Date.now()}`,
            name: name.trim(),
            type,
            time,
            calories: Math.max(0, Math.round(calories)),
            duration: `${Math.max(1, Math.round(durationMin))} min`,
            date,
          },
          ...prev,
        ]);
      },
      addMeasurementEntry: ({ date, weightKg, waistCm, chestCm, hipCm }) => {
        const isoLike = /^\d{4}-\d{2}-\d{2}$/.test(date);
        if (!isoLike) return;

        setMeasurements((prev) => {
          const next = [
            ...prev.filter((item) => item.date !== date),
            {
              id: `p${Date.now()}`,
              date,
              weightKg: Math.max(20, Math.min(350, weightKg)),
              waistCm: Math.max(30, Math.min(250, waistCm)),
              chestCm: Math.max(30, Math.min(250, chestCm)),
              hipCm: Math.max(30, Math.min(250, hipCm)),
            },
          ];

          return next.sort((a, b) => a.date.localeCompare(b.date));
        });
      },
      updateMealPlanDay: (day, field, value) =>
        setMealPlan((prev) =>
          prev.map((item) => (item.day === day ? { ...item, [field]: value } : item)),
        ),
      updateWorkoutPlanDay: (day, value) =>
        setWorkoutPlan((prev) =>
          prev.map((item) => (item.day === day ? { ...item, workout: value } : item)),
        ),
    }),
    [activities, meals, totalCalories, water, mealPlan, workoutPlan, measurements, waterGoal],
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
