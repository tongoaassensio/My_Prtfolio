import { apiRequest } from './apiClient';

export const portfolioApi = {
  getAchievements: () => apiRequest('/achievements'),
  createAchievement: (payload) =>
    apiRequest('/achievements', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  updateAchievement: (id, payload) =>
    apiRequest(`/achievements/${id}`, {
      method: 'PUT',
      body: JSON.stringify(payload),
    }),
  deleteAchievement: (id) =>
    apiRequest(`/achievements/${id}`, {
      method: 'DELETE',
    }),

  getProjects: () => apiRequest('/projects'),
  createProject: (payload) =>
    apiRequest('/projects', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  updateProject: (id, payload) =>
    apiRequest(`/projects/${id}`, {
      method: 'PUT',
      body: JSON.stringify(payload),
    }),
  deleteProject: (id) =>
    apiRequest(`/projects/${id}`, {
      method: 'DELETE',
    }),
};