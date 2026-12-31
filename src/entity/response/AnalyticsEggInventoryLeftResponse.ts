export type AnalyticsEggInventorySizeResponse = {
  size: string;
  harvested: number;
  sold: number;
  lost: number;
  left: number;
};

export type AnalyticsEggInventoryLeftResponse = {
  totalEggsHarvested: number;
  totalEggsSold: number;
  /** Broken, eaten or given-away eggs. */
  totalEggsLost: number;
  eggsLeft: number;
  /** Sales saved without an egg count. Their eggs are not subtracted. */
  salesWithoutEggCount: number;
  sizes: AnalyticsEggInventorySizeResponse[];
};
