import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  getEggLossHistory,
  getExpensesHistory,
  getHarvestHistory,
  getSalesHistory,
  logEggLoss,
  logExpenses,
  logHarvest,
  logSales,
  type GetHistoryParams,
} from '../service/LogService';
import type { HarvestPayload } from '../entity/payload/HarvestPayload';
import type { ExpensesPayload } from '../entity/payload/ExpensesPayload';
import type { SalesPayload } from '../entity/payload/SalesPayload';
import type { EggLossPayload } from '../entity/payload/EggLossPayload';
import type { PagedResponse } from '../entity/response/PagedResponse';
import type {
  EggLossHistoryItemResponse,
  ExpensesHistoryItemResponse,
  HarvestHistoryItemResponse,
  SalesHistoryItemResponse,
} from '../entity/response/LogHistoryResponse';

export const useLogHarvest = () => {
  const queryClient = useQueryClient();
  return useMutation<string, Error, HarvestPayload>({
    mutationFn: (data) => logHarvest(data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['first-egg'] }),
  });
};

export const useLogExpenses = () => {
  return useMutation<string, Error, ExpensesPayload>({
    mutationFn: (data) => logExpenses(data),
  });
};

export const useLogSales = () => {
  return useMutation<string, Error, SalesPayload>({
    mutationFn: (data) => logSales(data),
  });
};

export const useLogEggLoss = () => {
  return useMutation<string, Error, EggLossPayload>({
    mutationFn: (data) => logEggLoss(data),
  });
};

export const useGetHarvestHistory = (params: GetHistoryParams) => {
  return useQuery<PagedResponse<HarvestHistoryItemResponse>, Error>({
    queryKey: ['harvest-history', params.page, params.pageSize, params.search ?? ''],
    queryFn: () => getHarvestHistory(params),
  });
};

export const useGetSalesHistory = (params: GetHistoryParams) => {
  return useQuery<PagedResponse<SalesHistoryItemResponse>, Error>({
    queryKey: ['sales-history', params.page, params.pageSize, params.search ?? ''],
    queryFn: () => getSalesHistory(params),
  });
};

export const useGetEggLossHistory = (params: GetHistoryParams) => {
  return useQuery<PagedResponse<EggLossHistoryItemResponse>, Error>({
    queryKey: ['egg-loss-history', params.page, params.pageSize, params.search ?? ''],
    queryFn: () => getEggLossHistory(params),
  });
};

export const useGetExpensesHistory = (params: GetHistoryParams) => {
  return useQuery<PagedResponse<ExpensesHistoryItemResponse>, Error>({
    queryKey: ['expenses-history', params.page, params.pageSize, params.search ?? ''],
    queryFn: () => getExpensesHistory(params),
  });
};
