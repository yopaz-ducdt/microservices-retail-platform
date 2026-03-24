import axios from 'axios';

const API = axios.create({ baseURL: process.env.REACT_APP_API_URL || 'http://localhost' });

API.interceptors.request.use((config) => {
  const token = localStorage.getItem('customer_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

API.interceptors.response.use(res => res, err => {
  if (err.response?.status === 401) {
    localStorage.removeItem('customer_token');
    window.location.href = '/login';
  }
  return Promise.reject(err);
});

export const authAPI = {
  register: (data) => API.post('/api/customer/auth/register/', data),
  login: (data) => API.post('/api/customer/auth/login/', data),
  profile: () => API.get('/api/customer/auth/profile/'),
  updateProfile: (data) => API.put('/api/customer/auth/profile/', data),
};

export const searchAPI = {
  search: (q) => API.get('/api/customer/search/', { params: { q } }),
};

export const cartAPI = {
  get: () => API.get('/api/customer/cart/'),
  clear: () => API.delete('/api/customer/cart/'),
  addItem: (data) => API.post('/api/customer/cart/items/', data),
  updateItem: (id, qty) => API.put(`/api/customer/cart/items/${id}/`, { quantity: qty }),
  removeItem: (id) => API.delete(`/api/customer/cart/items/${id}/`),
};

export const laptopAPI = {
  getAll: (params) => API.get('/api/laptop/laptops/', { params }),
  getOne: (id) => API.get(`/api/laptop/laptops/${id}/`),
};

export const mobileAPI = {
  getAll: (params) => API.get('/api/mobile/mobiles/', { params }),
  getOne: (id) => API.get(`/api/mobile/mobiles/${id}/`),
};

export default API;
