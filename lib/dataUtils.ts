import { MealEntry, PeriodData, ComparisonData } from '@/types/notion';

export function aggregatePeriodData(meals: MealEntry[]): PeriodData {
  const totalSpend = meals.reduce((sum, meal) => {
    return sum + (meal.mealCost || 0);
  }, 0);

  const mealCount = meals.length;
  const leftoversCount = meals.filter((m) => m.isLeftovers).length;
  const averageMealCost = mealCount > 0 ? totalSpend / mealCount : 0;

  return {
    totalSpend,
    mealCount,
    meals,
    averageMealCost,
    leftoversCount,
  };
}

export function comparePeriodsData(
  currentPeriod: PeriodData,
  previousPeriod: PeriodData
): ComparisonData {
  const percentageChange =
    previousPeriod.totalSpend > 0
      ? ((currentPeriod.totalSpend - previousPeriod.totalSpend) /
          previousPeriod.totalSpend) *
        100
      : 0;

  return {
    currentPeriod,
    previousPeriod,
    percentageChange,
  };
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
}

export function formatPercentage(value: number): string {
  const sign = value > 0 ? '+' : '';
  return `${sign}${value.toFixed(1)}%`;
}
