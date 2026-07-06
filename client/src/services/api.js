import axios from 'axios';

/**
 * api
 * ---
 * Central Axios instance for all backend requests.
 * `withCredentials: true` ensures the httpOnly JWT cookie set by the
 * server is automatically sent with every request (and received on
 * login/register responses).
 */
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});

export default api;
