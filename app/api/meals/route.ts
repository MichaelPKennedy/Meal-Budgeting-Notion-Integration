import { NextRequest, NextResponse } from 'next/server';
import { getMealEntriesByDateRange } from '@/lib/notion';
import { aggregatePeriodData, comparePeriodsData } from '@/lib/dataUtils';
import {
  getDateRange,
  getPreviousPeriod,
  formatISODate,
  PeriodType,
} from '@/lib/dateUtils';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const dateStr = searchParams.get('date') || new Date().toISOString();
    const periodType = (searchParams.get('period') || 'week') as PeriodType;

    const currentDate = new Date(dateStr);
    const currentRange = getDateRange(currentDate, periodType);

    const previousDate = getPreviousPeriod(currentDate, periodType);
    const previousRange = getDateRange(previousDate, periodType);

    // Fetch data for both periods
    const [currentMeals, previousMeals] = await Promise.all([
      getMealEntriesByDateRange(
        formatISODate(currentRange.start),
        formatISODate(currentRange.end)
      ),
      getMealEntriesByDateRange(
        formatISODate(previousRange.start),
        formatISODate(previousRange.end)
      ),
    ]);

    // Aggregate data
    const currentPeriod = aggregatePeriodData(currentMeals);
    const previousPeriod = aggregatePeriodData(previousMeals);

    // Compare periods
    const comparison = comparePeriodsData(currentPeriod, previousPeriod);

    return NextResponse.json({
      ...comparison,
      dateRange: {
        start: formatISODate(currentRange.start),
        end: formatISODate(currentRange.end),
      },
      previousDateRange: {
        start: formatISODate(previousRange.start),
        end: formatISODate(previousRange.end),
      },
    });
  } catch (error) {
    console.error('Error fetching meal data:', error);
    return NextResponse.json(
      { error: 'Failed to fetch meal data' },
      { status: 500 }
    );
  }
}
