/** Egg totals per size for one month. Months without logs have zeros. */
export type AnalyticsEggProductionTrendMonthResponse = {
  year: number;
  /** Month number 1-12 */
  month: number;
  /** Number of different days that have a harvest record. */
  daysLogged: number;
  small: number;
  medium: number;
  large: number;
  xlarge: number;
};
