import { apiClient } from './apiClient.js';

export const registerVolunteer = async (payload) => {
  const response = await apiClient.post('/volunteers/register', payload);
  return response.data?.data;
};

export const fetchVolunteerProfile = async () => {
  const response = await apiClient.get('/volunteers/me');
  return response.data?.data?.profile;
};

export const fetchVolunteerProfiles = async () => {
  const response = await apiClient.get('/volunteers');
  return response.data?.data?.profiles ?? [];
};

export const updateVolunteerStatus = async (id, payload) => {
  const response = await apiClient.patch(`/volunteers/${id}/status`, payload);
  return response.data?.data?.profile;
};

