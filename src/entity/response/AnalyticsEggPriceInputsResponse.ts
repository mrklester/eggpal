/** One month of logged data used to fill the egg price calculator. */
export type AnalyticsEggPriceInputsResponse = {
  feedExpenses: number;
  daysLogged: number;
  eggsHarvested: number;
  /** Money from sales that have an egg count. */
  salesAmount: number;
  eggsSold: number;
};
