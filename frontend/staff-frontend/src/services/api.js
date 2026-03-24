import axios from 'axios';

const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost';

const api = axios.create({ baseURL: API_BASE });

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('staff_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('staff_token');
      window.location.href = '/login';
    }
    return Promise.reject(err);
  }
);

export const authAPI = {
  login: (data) => api.post('/api/staff/token/', data),
};

export const itemAPI = {
  getAll: (params) => api.get('/api/staff/items/', { params }),
  getOne: (id) => api.get(`/api/staff/items/${id}/`),
  create: (data) => api.post('/api/staff/items/', data),
  update: (id, data) => api.patch(`/api/staff/items/${id}/`, data),
  delete: (id) => api.delete(`/api/staff/items/${id}/`),
  stats: () => api.get('/api/staff/items/stats/'),
};

export const categoryAPI = {
  getAll: () => api.get('/api/staff/categories/'),
  create: (data) => api.post('/api/staff/categories/', data),
  update: (id, data) => api.patch(`/api/staff/categories/${id}/`, data),
  delete: (id) => api.delete(`/api/staff/categories/${id}/`),
};

export const laptopAPI = {
  getAll: (params) => api.get('/api/laptop/laptops/', { params }),
  getOne: (id) => api.get(`/api/laptop/laptops/${id}/`),
  create: (data) => api.post('/api/laptop/laptops/', data),
  update: (id, data) => api.patch(`/api/laptop/laptops/${id}/`, data),
  delete: (id) => api.delete(`/api/laptop/laptops/${id}/`),
  stats: () => api.get('/api/laptop/laptops/stats/'),
  getBrands: () => api.get('/api/laptop/brands/'),
};

export const mobileAPI = {
  getAll: (params) => api.get('/api/mobile/mobiles/', { params }),
  getOne: (id) => api.get(`/api/mobile/mobiles/${id}/`),
  create: (data) => api.post('/api/mobile/mobiles/', data),
  update: (id, data) => api.patch(`/api/mobile/mobiles/${id}/`, data),
  delete: (id) => api.delete(`/api/mobile/mobiles/${id}/`),
  stats: () => api.get('/api/mobile/mobiles/stats/'),
  getBrands: () => api.get('/api/mobile/brands/'),
};

export default api;
