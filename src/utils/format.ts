import dayjs from 'dayjs';
import 'dayjs/locale/es';

dayjs.locale('es');

const currencyFormatter = new Intl.NumberFormat('es-PE', {
  style: 'currency',
  currency: 'PEN',
  minimumFractionDigits: 2,
});

export function formatCurrency(value: number): string {
  return currencyFormatter.format(value);
}

export function formatDate(iso: string): string {
  return dayjs(iso).format('DD/MM/YYYY');
}

export function formatDateTime(iso: string): string {
  return dayjs(iso).format('DD/MM/YYYY HH:mm');
}

export function toISODate(date: Date): string {
  return dayjs(date).startOf('day').toISOString();
}

export function todayISO(): string {
  return dayjs().startOf('day').toISOString();
}

export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}
