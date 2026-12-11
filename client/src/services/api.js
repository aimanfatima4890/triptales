import axios from 'axios';

// API address comes from the environment (VITE_API_URL), never hard-coded
const api = axios.create({ baseURL: import.meta.env.VITE_API_URL });

// send the token in the Authorization header on every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('triptales_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const getErrorMessage = (err) =>
  err?.response?.data?.message || (err?.request ? 'Cannot reach the server. Check your internet and try again.' : err?.message) || 'Something went wrong';

export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  me: () => api.get('/auth/me'),
};

export const categoriesAPI = {
  getAll: () => api.get('/categories'),
  create: (data) => api.post('/categories', data),
  update: (id, data) => api.put(`/categories/${id}`, data),
  remove: (id) => api.delete(`/categories/${id}`),
};

export const destinationsAPI = {
  getAll: (params) => api.get('/destinations', { params }),
  getOne: (id) => api.get(`/destinations/${id}`),
  create: (data) => api.post('/destinations', data),
  update: (id, data) => api.put(`/destinations/${id}`, data),
  remove: (id) => api.delete(`/destinations/${id}`),
};

export const tripsAPI = {
  getAll: (params) => api.get('/trips', { params }),
  getOne: (id) => api.get(`/trips/${id}`),
  create: (data) => api.post('/trips', data),
  update: (id, data) => api.put(`/trips/${id}`, data),
  remove: (id) => api.delete(`/trips/${id}`),
  addActivity: (id, data) => api.post(`/trips/${id}/itinerary`, data),
  removeActivity: (id, dayId, activityId) => api.delete(`/trips/${id}/itinerary/${dayId}/${activityId}`),
};

export const favoritesAPI = {
  getAll: () => api.get('/favorites'),
  add: (destinationId) => api.post(`/favorites/${destinationId}`),
  remove: (destinationId) => api.delete(`/favorites/${destinationId}`),
};

export const adminAPI = {
  stats: () => api.get('/admin/stats'),
};

export default api;
