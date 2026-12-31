export type YearMonth = {
  year: number;
  /** Month number 1-12 */
  month: number;
};

/** First month offered in the month pickers. */
const FIRST_MONTH: YearMonth = { year: 2026, month: 1 };

export const getCurrentMonth = (): YearMonth => {
  const today = new Date();
  return { year: today.getFullYear(), month: today.getMonth() + 1 };
};

/** Month before the given one. January goes back to December of the previous year. */
export const getPreviousMonth = ({ year, month }: YearMonth): YearMonth =>
  month === 1 ? { year: year - 1, month: 12 } : { year, month: month - 1 };

/** Every month from the current one back to FIRST_MONTH, newest first. */
export const getMonthOptions = (): YearMonth[] => {
  const options: YearMonth[] = [];
  let current = getCurrentMonth();
  while (current.year > FIRST_MONTH.year || (current.year === FIRST_MONTH.year && current.month >= FIRST_MONTH.month)) {
    options.push(current);
    current = getPreviousMonth(current);
  }
  return options;
};

/** For example "December 2026". */
export const formatYearMonth = ({ year, month }: YearMonth) =>
  `${new Date(year, month - 1, 1).toLocaleString(undefined, { month: 'long' })} ${year}`;

/** For example "Dec 2026". */
export const formatShortYearMonth = ({ year, month }: YearMonth) =>
  `${new Date(year, month - 1, 1).toLocaleString(undefined, { month: 'short' })} ${year}`;

/** Days in the month, or the days passed so far when it is the current month. */
export const getDaysSoFar = ({ year, month }: YearMonth) => {
  const current = getCurrentMonth();
  const isCurrent = current.year === year && current.month === month;
  return isCurrent ? new Date().getDate() : new Date(year, month, 0).getDate();
};
