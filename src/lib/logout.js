import { clearLocalAuth, logout as apiLogout } from './auth';

export async function logoutAndRedirect(navigate) {
  await apiLogout();
  clearLocalAuth();
  navigate('/login');
}
