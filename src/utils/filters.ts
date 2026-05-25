import dayjs from 'dayjs';
import type { DatePeriod } from '../types/common';

export function matchesSearch(
  text: string | undefined,
  search?: string,
): boolean {
  if (!search?.trim()) {
    return true;
  }
  return (text ?? '').toLowerCase().includes(search.trim().toLowerCase());
}

export function isInDateRange(
  fecha: string,
  desde?: string,
  hasta?: string,
): boolean {
  const d = dayjs(fecha);
  if (desde && d.isBefore(dayjs(desde), 'day')) {
    return false;
  }
  if (hasta && d.isAfter(dayjs(hasta), 'day')) {
    return false;
  }
  return true;
}

export function getPeriodRange(period: DatePeriod): {
  desde?: string;
  hasta?: string;
} {
  const now = dayjs();
  switch (period) {
    case 'today':
      return {
        desde: now.startOf('day').toISOString(),
        hasta: now.endOf('day').toISOString(),
      };
    case 'month':
      return {
        desde: now.startOf('month').toISOString(),
        hasta: now.endOf('month').toISOString(),
      };
    default:
      return {};
  }
}
