import { apiClient } from './apiClient.js';

export const registerUser = async (payload) => {
  const response = await apiClient.post('/auth/register', payload);
  return response.data?.data;
};

export const loginUser = async (payload) => {
  const response = await apiClient.post('/auth/login', payload);
  return response.data?.data;
};

export const fetchProfile = async () => {
  const response = await apiClient.get('/auth/profile');
  return response.data?.data?.user;
};

