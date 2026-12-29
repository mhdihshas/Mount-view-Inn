import { SAMPLE_RATE_WINDOW } from '../data/hotel';

export function getLocalTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function addDaysIso(isoDate: string, days: number): string {
  const parts = isoDate.split('-').map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) {
    return SAMPLE_RATE_WINDOW.checkOutIso;
  }
  const date = new Date(Date.UTC(parts[0], parts[1] - 1, parts[2]));
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
}

export function getDefaultStayDates(): {
  checkIn: string;
  checkOut: string;
  todayStr: string;
  usingSampleWindow: boolean;
} {
  const todayStr = getLocalTodayIso();
  if (todayStr <= SAMPLE_RATE_WINDOW.checkInIso) {
    return {
      checkIn: SAMPLE_RATE_WINDOW.checkInIso,
      checkOut: SAMPLE_RATE_WINDOW.checkOutIso,
      todayStr,
      usingSampleWindow: true,
    };
  }
  const tomorrow = addDaysIso(todayStr, 1);
  return {
    checkIn: tomorrow,
    checkOut: addDaysIso(tomorrow, 2),
    todayStr,
    usingSampleWindow: false,
  };
}
