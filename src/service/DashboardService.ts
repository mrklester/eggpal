import { axiosInstance } from './apiClient';
import type { EggProductionMonthResponse } from '../entity/response/EggProductionResponse';
import type { EggProductionStatsResponse } from '../entity/response/EggProductionStatsResponse';
import type { FirstEggResponse } from '../entity/response/FirstEggResponse';

export type GetMonthlyFinancialParams = {
  year: number;
  /** Month number 1-12 */
  month: number;
};

export const getFirstEgg = async (): Promise<FirstEggResponse> => {
  const response = await axiosInstance.get<FirstEggResponse>('/get-first-egg');
  return response.data;
};

/** @param arrivalDate yyyy-MM-dd */
export const saveArrivalDate = async (arrivalDate: string): Promise<string> => {
  const response = await axiosInstance.post('/save-arrival-date', { arrivalDate });
  return response.data.message;
};

export const getProfit = async (params: GetMonthlyFinancialParams) => {
  const response = await axiosInstance.get('/get-profit', { params });
  return response.data.profit;
};

export const getSales = async (params: GetMonthlyFinancialParams) => {
  const response = await axiosInstance.get('/get-sales', { params });
  return response.data.sales;
};

export const getExpenses = async (params: GetMonthlyFinancialParams) => {
  const response = await axiosInstance.get('/get-expenses', { params });
  return response.data.expenses;
};

export type GetEggProductionMonthParams = {
  year: number;
  /** Month number 1-12 */
  month: number;
};

/**
 * Fetch daily egg production totals for a given month.
 *
 * Expected backend endpoint (consistent with existing naming):
 * - GET `/get-egg-production?year=2026&month=10`
 *
 * Expected response body (recommended):
 * - EggProductionMonthResponse directly: { year, month, days: [...] }
 */
export const getEggProductionMonth = async (params: GetEggProductionMonthParams): Promise<EggProductionMonthResponse> => {
  const response = await axiosInstance.get<EggProductionMonthResponse>('/get-egg-production', {
    params,
  });
  return response.data;
};

/**
 * Fetch egg production stats per size (peak/average/lowest) for a given month.
 *
 * Expected backend endpoint:
 * - GET `/get-egg-production-stats?year=2026&month=10`
 *
 * Expected response body:
 * - EggProductionStatsResponse[]
 */
export const getEggProductionStats = async (
  params: GetEggProductionMonthParams,
): Promise<EggProductionStatsResponse[]> => {
  const response = await axiosInstance.get<EggProductionStatsResponse[]>('/get-egg-production-stats', {
    params,
  });
  return response.data;
};
