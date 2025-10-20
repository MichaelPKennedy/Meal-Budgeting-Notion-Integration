import {
  startOfWeek,
  endOfWeek,
  startOfMonth,
  endOfMonth,
  addWeeks,
  addMonths,
  subWeeks,
  subMonths,
  format,
} from 'date-fns';

export type PeriodType = 'week' | 'month';

export function getDateRange(date: Date, periodType: PeriodType) {
  if (periodType === 'week') {
    return {
      start: startOfWeek(date, { weekStartsOn: 1 }), // Monday
      end: endOfWeek(date, { weekStartsOn: 1 }), // Sunday
    };
  } else {
    return {
      start: startOfMonth(date),
      end: endOfMonth(date),
    };
  }
}

export function getNextPeriod(date: Date, periodType: PeriodType): Date {
  return periodType === 'week' ? addWeeks(date, 1) : addMonths(date, 1);
}

export function getPreviousPeriod(date: Date, periodType: PeriodType): Date {
  return periodType === 'week' ? subWeeks(date, 1) : subMonths(date, 1);
}

export function formatDateRange(start: Date, end: Date): string {
  return `${format(start, 'MMM d, yyyy')} - ${format(end, 'MMM d, yyyy')}`;
}

export function formatISODate(date: Date): string {
  return format(date, 'yyyy-MM-dd');
}
