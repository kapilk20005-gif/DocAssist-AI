import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api',
});

export default api;

// Attach auth header automatically
api.interceptors.request.use((config) => {
  try {
    const token = localStorage.getItem('awaaz_token');
    if (token) {
      config.headers = config.headers || {};
      config.headers['Authorization'] = `Bearer ${token}`;
    }
  } catch (e) {}
  return config;
});
