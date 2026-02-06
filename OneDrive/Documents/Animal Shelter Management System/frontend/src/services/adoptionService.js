import { apiClient } from './apiClient.js';

export const submitAdoptionApplication = async (payload) => {
  const response = await apiClient.post('/adoptions', payload);
  return response.data?.data?.application;
};

export const fetchMyAdoptions = async () => {
  const response = await apiClient.get('/adoptions/mine');
  return response.data?.data?.applications ?? [];
};

export const fetchAllApplications = async (params = {}) => {
  const response = await apiClient.get('/adoptions', { params });
  return response.data?.data?.applications ?? [];
};

export const updateApplicationStatus = async (id, payload) => {
  const response = await apiClient.patch(`/adoptions/${id}/status`, payload);
  return response.data?.data?.application;
};

