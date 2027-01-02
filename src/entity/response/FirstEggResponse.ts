export type FirstEggResponse = {
  /** yyyy-MM-dd. Null until the arrival date is saved. */
  arrivalDate: string | null;
  /** yyyy-MM-dd. Null until a harvest with at least one egg is logged. */
  firstEggDate: string | null;
  /** Days from arrival to the first egg, or to today if there are no eggs yet. */
  days: number | null;
};
