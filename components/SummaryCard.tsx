'use client';

import { formatCurrency, formatPercentage } from '@/lib/dataUtils';

interface SummaryCardProps {
  title: string;
  value: string | number;
  change?: number;
  subtitle?: string;
  icon?: React.ReactNode;
}

export default function SummaryCard({
  title,
  value,
  change,
  subtitle,
  icon,
}: SummaryCardProps) {
  const displayValue = typeof value === 'number' ? formatCurrency(value) : value;
  const isPositive = change !== undefined && change > 0;
  const isNegative = change !== undefined && change < 0;

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
            {title}
          </p>
          <p className="text-3xl font-bold mt-2">{displayValue}</p>
          {subtitle && (
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              {subtitle}
            </p>
          )}
          {change !== undefined && (
            <div className="flex items-center gap-1 mt-2">
              <span
                className={`text-sm font-medium ${
                  isPositive
                    ? 'text-red-600 dark:text-red-400'
                    : isNegative
                    ? 'text-green-600 dark:text-green-400'
                    : 'text-gray-600 dark:text-gray-400'
                }`}
              >
                {formatPercentage(change)}
              </span>
              <span className="text-xs text-gray-500 dark:text-gray-400">
                vs last period
              </span>
            </div>
          )}
        </div>
        {icon && <div className="text-gray-400 dark:text-gray-600">{icon}</div>}
      </div>
    </div>
  );
}
