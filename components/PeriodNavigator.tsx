'use client';

import { formatDateRange } from '@/lib/dateUtils';

interface PeriodNavigatorProps {
  startDate: Date;
  endDate: Date;
  periodType: 'week' | 'month';
  onPeriodChange: (periodType: 'week' | 'month') => void;
  onPrevious: () => void;
  onNext: () => void;
}

export default function PeriodNavigator({
  startDate,
  endDate,
  periodType,
  onPeriodChange,
  onPrevious,
  onNext,
}: PeriodNavigatorProps) {
  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8">
      <div className="flex gap-2">
        <button
          onClick={() => onPeriodChange('week')}
          className={`px-4 py-2 rounded-lg font-medium transition-colors ${
            periodType === 'week'
              ? 'bg-blue-600 text-white'
              : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
          }`}
        >
          Week
        </button>
        <button
          onClick={() => onPeriodChange('month')}
          className={`px-4 py-2 rounded-lg font-medium transition-colors ${
            periodType === 'month'
              ? 'bg-blue-600 text-white'
              : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
          }`}
        >
          Month
        </button>
      </div>

      <div className="flex items-center gap-4">
        <button
          onClick={onPrevious}
          className="p-2 rounded-lg bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
          aria-label="Previous period"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
        </button>

        <div className="text-lg font-semibold min-w-[280px] text-center">
          {formatDateRange(startDate, endDate)}
        </div>

        <button
          onClick={onNext}
          className="p-2 rounded-lg bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
          aria-label="Next period"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 5l7 7-7 7"
            />
          </svg>
        </button>
      </div>
    </div>
  );
}
