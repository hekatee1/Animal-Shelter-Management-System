import { apiClient } from './apiClient.js';

export const submitDonation = async (payload) => {
  const response = await apiClient.post('/donations', payload);
  return response.data?.data?.donation;
};

export const fetchDonationHistory = async () => {
  const response = await apiClient.get('/donations/mine');
  return response.data?.data?.donations ?? [];
};

export const fetchDonationStats = async () => {
  const response = await apiClient.get('/donations/stats');
  return response.data?.data?.stats;
};

export const fetchAllDonations = async () => {
  const response = await apiClient.get('/donations');
  return response.data?.data?.donations ?? [];
};

