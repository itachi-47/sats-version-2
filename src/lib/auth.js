import apiClient from './apiClient';

export async function fetchMe() {
  const res = await apiClient.get('/auth/me');
  return res.data?.user;
}

export async function login({ email, password }) {
  const res = await apiClient.post('/auth/login', { email, password });
  return res.data?.user;
}

export async function logout() {
  try {
    await apiClient.post('/auth/logout');
  } catch (_) {
    // ignore network/logout errors; still clear local state
  }
}

export function clearLocalAuth() {
  localStorage.removeItem('userRole');
  localStorage.removeItem('userName');
}
