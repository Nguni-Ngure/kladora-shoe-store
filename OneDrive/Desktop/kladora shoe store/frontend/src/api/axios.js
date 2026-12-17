import axios from 'axios';

const instance = axios.create({
  baseURL: 'http://localhost:8000/api',
  // NEW — required for guest carts: sends/receives the Django session
  // cookie that identifies an anonymous cart. Without this, every request
  // looks like a brand-new guest with an empty cart.
  withCredentials: true,
});

instance.interceptors.request.use((config) => {
  const token = localStorage.getItem('access');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

instance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      localStorage.removeItem('access');
      localStorage.removeItem('refresh');
      localStorage.removeItem('user');
    }
    return Promise.reject(error);
  }
);

export default instance;

/**
 * IMPORTANT backend requirement — in Django settings.py:
 *   CORS_ALLOW_CREDENTIALS = True
 *   CORS_ALLOWED_ORIGINS = ["http://localhost:5173"]   # not "*"
 * A wildcard origin is rejected by browsers once credentials are involved.
 */