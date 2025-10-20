export interface MealEntry {
  id: string;
  meal: string;
  date: string;
  mealType: string;
  isLeftovers: boolean;
  recipeCost: number | null;
  mealCost: number | null;
}

export interface Recipe {
  id: string;
  name: string;
  totalCost: number | null;
  servings: number | null;
  rating: string | null;
  status: string | null;
  url: string | null;
}

export interface PeriodData {
  totalSpend: number;
  mealCount: number;
  meals: MealEntry[];
  averageMealCost: number;
  leftoversCount: number;
}

export interface ComparisonData {
  currentPeriod: PeriodData;
  previousPeriod: PeriodData;
  percentageChange: number;
}
