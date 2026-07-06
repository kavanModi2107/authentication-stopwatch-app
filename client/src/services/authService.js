import api from './api';

/**
 * authService
 * -----------
 * Thin wrapper functions around the auth API endpoints.
 * Keeping these separate from components makes it easy to mock in tests
 * and keeps API logic out of the UI layer.
 */

export const registerUser = async (data) => {
  const res = await api.post('/auth/register', data);
  return res.data;
};

export const loginUser = async (data) => {
  const res = await api.post('/auth/login', data);
  return res.data;
};

export const logoutUser = async () => {
  const res = await api.post('/auth/logout');
  return res.data;
};

export const fetchProfile = async () => {
  const res = await api.get('/auth/profile');
  return res.data;
};

export const saveStopwatchTime = async (elapsedMs) => {
  const res = await api.post('/auth/stopwatch-time', { elapsedMs });
  return res.data;
};
