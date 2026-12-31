export const MONTHS = Array.from({ length: 12 }, (_, index) => index + 1);

/** Full month name for a month number (1-12). */
export const getMonthLabel = (month: number) =>
  new Date(2026, month - 1, 1).toLocaleString(undefined, { month: 'long' });
