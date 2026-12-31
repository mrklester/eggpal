import { axiosInstance } from './apiClient';
import type { AnalyticsProfitComparisonResponse } from '../entity/response/AnalyticsProfitComparisonResponse';
import type { AnalyticsEggProductionComparisonResponse } from '../entity/response/AnalyticsEggProductionComparisonResponse';
import type { AnalyticsEggInventoryLeftResponse } from '../entity/response/AnalyticsEggInventoryLeftResponse';
import type { AnalyticsEggPriceInputsResponse } from '../entity/response/AnalyticsEggPriceInputsResponse';
import type { AnalyticsEggProductionTrendMonthResponse } from '../entity/response/AnalyticsEggProductionTrendResponse';
import type { YearMonth } from '../utils/month';

export type GetProfitComparisonParams = {
  fromYear: number;
  /** Month number 1-12 */
  fromMonth: number;
  toYear: number;
  /** Month number 1-12 */
  toMonth: number;
};

export const getProfitComparison = async (
  params: GetProfitComparisonParams,
): Promise<AnalyticsProfitComparisonResponse> => {
  const response = await axiosInstance.get<AnalyticsProfitComparisonResponse>(
    '/analytics/profit-comparison',
    { params },
  );

  return response.data;
};

export type GetEggProductionComparisonParams = {
  fromYear: number;
  /** Month number 1-12 */
  fromMonth: number;
  toYear: number;
  /** Month number 1-12 */
  toMonth: number;
};

export const getEggProductionComparison = async (
  params: GetEggProductionComparisonParams,
): Promise<AnalyticsEggProductionComparisonResponse> => {
  const response = await axiosInstance.get<AnalyticsEggProductionComparisonResponse>(
    '/analytics/egg-production-comparison',
    { params },
  );

  return response.data;
};

export const getEggInventoryLeft = async (): Promise<AnalyticsEggInventoryLeftResponse> => {
  const response = await axiosInstance.get<AnalyticsEggInventoryLeftResponse>('/analytics/egg-inventory-left');
  return response.data;
};


/** The range ends with the given month. */
export type GetEggProductionTrendParams = YearMonth & { months: number };

export const getEggProductionTrend = async (
  params: GetEggProductionTrendParams,
): Promise<AnalyticsEggProductionTrendMonthResponse[]> => {
  const response = await axiosInstance.get<AnalyticsEggProductionTrendMonthResponse[]>(
    '/analytics/egg-production-trend',
    { params },
  );
  return response.data;
};

export const getEggPriceInputs = async (params: YearMonth): Promise<AnalyticsEggPriceInputsResponse> => {
  const response = await axiosInstance.get<AnalyticsEggPriceInputsResponse>('/analytics/egg-price-inputs', { params });
  return response.data;
};
