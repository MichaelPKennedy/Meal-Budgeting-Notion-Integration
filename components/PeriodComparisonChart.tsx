'use client';

import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { PeriodData } from '@/types/notion';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

interface PeriodComparisonChartProps {
  currentPeriod: PeriodData;
  previousPeriod: PeriodData;
  periodType: 'week' | 'month';
}

export default function PeriodComparisonChart({
  currentPeriod,
  previousPeriod,
  periodType,
}: PeriodComparisonChartProps) {
  const chartData = {
    labels: ['Total Spend', 'Avg per Meal', 'Meal Count'],
    datasets: [
      {
        label: `Previous ${periodType}`,
        data: [
          previousPeriod.totalSpend,
          previousPeriod.averageMealCost,
          previousPeriod.mealCount,
        ],
        backgroundColor: 'rgba(156, 163, 175, 0.8)',
        borderColor: 'rgba(156, 163, 175, 1)',
        borderWidth: 1,
      },
      {
        label: `Current ${periodType}`,
        data: [
          currentPeriod.totalSpend,
          currentPeriod.averageMealCost,
          currentPeriod.mealCount,
        ],
        backgroundColor: 'rgba(59, 130, 246, 0.8)',
        borderColor: 'rgba(59, 130, 246, 1)',
        borderWidth: 1,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top' as const,
      },
      title: {
        display: true,
        text: 'Period Comparison',
        font: {
          size: 16,
          weight: 'bold' as const,
        },
      },
      tooltip: {
        callbacks: {
          label: function (context: any) {
            let label = context.dataset.label || '';
            if (label) {
              label += ': ';
            }
            if (context.dataIndex === 2) {
              // Meal count
              label += context.parsed.y + ' meals';
            } else {
              label += '$' + context.parsed.y.toFixed(2);
            }
            return label;
          },
        },
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          callback: function (value: any) {
            return '$' + value;
          },
        },
      },
    },
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
      <div className="h-[300px]">
        <Bar data={chartData} options={options} />
      </div>
    </div>
  );
}
