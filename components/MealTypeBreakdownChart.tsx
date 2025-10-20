'use client';

import { Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { MealEntry } from '@/types/notion';

ChartJS.register(ArcElement, Tooltip, Legend);

interface MealTypeBreakdownChartProps {
  meals: MealEntry[];
}

export default function MealTypeBreakdownChart({
  meals,
}: MealTypeBreakdownChartProps) {
  // Group meals by type and calculate totals
  const breakdown = meals.reduce((acc, meal) => {
    const type = meal.mealType || 'Unknown';
    const cost = meal.mealCost || 0;

    if (!acc[type]) {
      acc[type] = 0;
    }
    acc[type] += cost;
    return acc;
  }, {} as Record<string, number>);

  const labels = Object.keys(breakdown);
  const values = Object.values(breakdown);

  const colors = [
    'rgba(255, 99, 132, 0.8)',
    'rgba(54, 162, 235, 0.8)',
    'rgba(255, 206, 86, 0.8)',
    'rgba(75, 192, 192, 0.8)',
    'rgba(153, 102, 255, 0.8)',
    'rgba(255, 159, 64, 0.8)',
  ];

  const chartData = {
    labels,
    datasets: [
      {
        label: 'Spending by Meal Type',
        data: values,
        backgroundColor: colors.slice(0, labels.length),
        borderColor: colors.slice(0, labels.length).map((c) =>
          c.replace('0.8', '1')
        ),
        borderWidth: 2,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom' as const,
      },
      title: {
        display: true,
        text: 'Spending by Meal Type',
        font: {
          size: 16,
          weight: 'bold' as const,
        },
      },
      tooltip: {
        callbacks: {
          label: function (context: any) {
            const label = context.label || '';
            const value = context.parsed || 0;
            const total = values.reduce((a, b) => a + b, 0);
            const percentage = ((value / total) * 100).toFixed(1);
            return `${label}: $${value.toFixed(2)} (${percentage}%)`;
          },
        },
      },
    },
  };

  if (labels.length === 0) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
        <h3 className="text-lg font-bold mb-4">Spending by Meal Type</h3>
        <div className="h-[300px] flex items-center justify-center text-gray-500">
          No meal data available
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
      <div className="h-[300px]">
        <Doughnut data={chartData} options={options} />
      </div>
    </div>
  );
}
