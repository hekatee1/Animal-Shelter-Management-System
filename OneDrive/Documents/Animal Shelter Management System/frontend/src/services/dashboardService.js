import { apiClient } from './apiClient.js';

export const fetchDashboardSummary = async () => {
  const response = await apiClient.get('/dashboard/summary');
  return response.data?.data;
};

