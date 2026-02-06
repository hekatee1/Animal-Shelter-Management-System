import { apiClient } from './apiClient.js';

export const fetchStories = async (params = {}) => {
  const { includeUnpublished, ...rest } = params;
  const endpoint = includeUnpublished ? '/content/manage/all' : '/content';
  const response = await apiClient.get(endpoint, { params: rest });
  return response.data?.data?.content ?? [];
};

export const fetchStoryBySlug = async (slug) => {
  const response = await apiClient.get(`/content/slug/${slug}`);
  return response.data?.data?.content;
};

export const createStory = async (payload) => {
  const response = await apiClient.post('/content', payload);
  return response.data?.data?.content;
};

export const updateStory = async (id, payload) => {
  const response = await apiClient.put(`/content/${id}`, payload);
  return response.data?.data?.content;
};

export const deleteStory = async (id) => {
  const response = await apiClient.delete(`/content/${id}`);
  return response.data;
};

export const uploadStoryImage = async (imageFile) => {
  const formData = new FormData();
  formData.append('image', imageFile);
  const response = await apiClient.post('/upload/image', formData);
  return response.data?.data?.url;
};

