import { apiClient } from './apiClient.js';

export const submitMessage = async (payload) => {
  const response = await apiClient.post('/messages', payload);
  return response.data?.data?.message;
};

export const fetchMessages = async () => {
  const response = await apiClient.get('/messages');
  return response.data?.data?.messages ?? [];
};
