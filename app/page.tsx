'use client';

import { useState, useEffect } from 'react';
import PeriodNavigator from '@/components/PeriodNavigator';
import SummaryCard from '@/components/SummaryCard';
import GoalTracker from '@/components/GoalTracker';
import SpendingTrendChart from '@/components/SpendingTrendChart';
import MealTypeBreakdownChart from '@/components/MealTypeBreakdownChart';
import PeriodComparisonChart from '@/components/PeriodComparisonChart';
import { getDateRange, getNextPeriod, getPreviousPeriod } from '@/lib/dateUtils';
import { ComparisonData } from '@/types/notion';

const WEEKLY_GOAL = 80; // $80 per week goal

export default function Home() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [periodType, setPeriodType] = useState<'week' | 'month'>('week');
  const [data, setData] = useState<ComparisonData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const dateRange = getDateRange(currentDate, periodType);

  useEffect(() => {
    fetchData();
  }, [currentDate, periodType]);

  async function fetchData() {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(
        `/api/meals?date=${currentDate.toISOString()}&period=${periodType}`
      );

      if (!response.ok) {
        throw new Error('Failed to fetch data');
      }

      const result = await response.json();
      setData(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  }

  function handlePeriodChange(newPeriod: 'week' | 'month') {
    setPeriodType(newPeriod);
  }

  function handlePrevious() {
    setCurrentDate(getPreviousPeriod(currentDate, periodType));
  }

  function handleNext() {
    setCurrentDate(getNextPeriod(currentDate, periodType));
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl font-semibold">Loading...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl font-semibold text-red-600">Error: {error}</div>
      </div>
    );
  }

  if (!data) {
    return null;
  }

  const { currentPeriod, previousPeriod, percentageChange } = data;

  return (
    <div className="min-h-screen p-8 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto">
        <header className="mb-8">
          <h1 className="text-4xl font-bold text-center mb-2">
            Meal Budgeting Dashboard
          </h1>
          <p className="text-center text-gray-600 dark:text-gray-400">
            Track and analyze your meal spending
          </p>
        </header>

        <PeriodNavigator
          startDate={dateRange.start}
          endDate={dateRange.end}
          periodType={periodType}
          onPeriodChange={handlePeriodChange}
          onPrevious={handlePrevious}
          onNext={handleNext}
        />

        {/* Goal Tracker */}
        <div className="mb-8">
          <GoalTracker
            currentSpend={currentPeriod.totalSpend}
            weeklyGoal={WEEKLY_GOAL}
            periodType={periodType}
          />
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <SummaryCard
            title="Total Spending"
            value={currentPeriod.totalSpend}
            change={percentageChange}
            icon={
              <svg
                className="w-8 h-8"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            }
          />
          <SummaryCard
            title="Meals Tracked"
            value={currentPeriod.mealCount.toString()}
            subtitle={`${currentPeriod.leftoversCount} leftovers`}
            icon={
              <svg
                className="w-8 h-8"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                />
              </svg>
            }
          />
          <SummaryCard
            title="Avg per Meal"
            value={currentPeriod.averageMealCost}
            icon={
              <svg
                className="w-8 h-8"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z"
                />
              </svg>
            }
          />
          <SummaryCard
            title="Previous Period"
            value={previousPeriod.totalSpend}
            subtitle={`${previousPeriod.mealCount} meals`}
            icon={
              <svg
                className="w-8 h-8"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            }
          />
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <SpendingTrendChart meals={currentPeriod.meals} />
          <MealTypeBreakdownChart meals={currentPeriod.meals} />
        </div>

        <div className="grid grid-cols-1 gap-6">
          <PeriodComparisonChart
            currentPeriod={currentPeriod}
            previousPeriod={previousPeriod}
            periodType={periodType}
          />
        </div>
      </div>
    </div>
  );
}
