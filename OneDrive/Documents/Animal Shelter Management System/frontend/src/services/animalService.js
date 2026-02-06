import { apiClient } from './apiClient.js';

export const fetchAnimals = async (params = {}) => {
  const response = await apiClient.get('/animals', { params });
  return response.data?.data?.animals ?? [];
};

export const fetchAnimalById = async (id) => {
  const response = await apiClient.get(`/animals/${id}`);
  return response.data?.data?.animal ?? null;
};

export const uploadAnimalImage = async (imageFile) => {
  const formData = new FormData();
  formData.append('image', imageFile);
  
  // Axios will automatically set Content-Type to multipart/form-data with boundary
  // when it detects FormData, overriding the default application/json header
  const response = await apiClient.post('/upload/image', formData);
  
  return response.data?.data?.url;
};

export const createAnimal = async (payload) => {
  const response = await apiClient.post('/animals', payload);
  return response.data?.data?.animal;
};

export const updateAnimal = async (id, payload) => {
  const response = await apiClient.put(`/animals/${id}`, payload);
  return response.data?.data?.animal;
};

export const deleteAnimal = async (id) => {
  const response = await apiClient.delete(`/animals/${id}`);
  return response.data;
};
