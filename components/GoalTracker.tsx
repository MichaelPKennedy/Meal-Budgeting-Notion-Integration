'use client';

import { formatCurrency } from '@/lib/dataUtils';

interface GoalTrackerProps {
  currentSpend: number;
  weeklyGoal: number;
  periodType: 'week' | 'month';
}

export default function GoalTracker({
  currentSpend,
  weeklyGoal,
  periodType,
}: GoalTrackerProps) {
  // For monthly view, multiply weekly goal by ~4.33 (average weeks per month)
  const goal = periodType === 'week' ? weeklyGoal : weeklyGoal * 4.33;
  const remaining = goal - currentSpend;
  const percentageUsed = (currentSpend / goal) * 100;
  const isOverBudget = currentSpend > goal;
  const isOnTrack = !isOverBudget;

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-bold">Budget Goal</h3>
        {isOnTrack ? (
          <span className="px-3 py-1 bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 rounded-full text-sm font-semibold">
            On Track ✓
          </span>
        ) : (
          <span className="px-3 py-1 bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200 rounded-full text-sm font-semibold">
            Over Budget
          </span>
        )}
      </div>

      <div className="space-y-4">
        <div>
          <div className="flex justify-between text-sm mb-2">
            <span className="text-gray-600 dark:text-gray-400">
              {formatCurrency(currentSpend)} of {formatCurrency(goal)}
            </span>
            <span className="font-semibold">
              {percentageUsed.toFixed(0)}%
            </span>
          </div>
          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-4 overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-500 ${
                isOverBudget ? 'bg-red-500' : 'bg-green-500'
              }`}
              style={{ width: `${Math.min(percentageUsed, 100)}%` }}
            />
          </div>
        </div>

        <div className="pt-4 border-t dark:border-gray-700">
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-600 dark:text-gray-400">
              {isOverBudget ? 'Over by' : 'Remaining'}
            </span>
            <span
              className={`text-2xl font-bold ${
                isOverBudget
                  ? 'text-red-600 dark:text-red-400'
                  : 'text-green-600 dark:text-green-400'
              }`}
            >
              {formatCurrency(Math.abs(remaining))}
            </span>
          </div>
        </div>

        <div className="text-xs text-gray-500 dark:text-gray-400 pt-2">
          {periodType === 'week'
            ? `Weekly goal: ${formatCurrency(weeklyGoal)}`
            : `Monthly goal: ${formatCurrency(goal)} (based on ${formatCurrency(weeklyGoal)}/week)`
          }
        </div>
      </div>
    </div>
  );
}
