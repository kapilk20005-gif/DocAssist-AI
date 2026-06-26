import { setAuthToken } from './api';

const STORAGE_KEY = 'awaaz_token';

export function initializeAuth() {
  const token = localStorage.getItem(STORAGE_KEY);
  if (token) {
    setAuthToken(token);
  }
}

export function saveAuthToken(token: string) {
  localStorage.setItem(STORAGE_KEY, token);
  setAuthToken(token);
  window.dispatchEvent(new Event('awaaz-auth-changed'));
}

export function getToken(): string | null {
  return localStorage.getItem(STORAGE_KEY);
}

export function authHeader() {
  const t = getToken();
  return t ? { Authorization: `Bearer ${t}` } : {};
}

export function isAuthenticated() {
  return Boolean(getToken());
}

export function clearAuthToken() {
  localStorage.removeItem(STORAGE_KEY);
  setAuthToken(null);
  window.dispatchEvent(new Event('awaaz-auth-changed'));
}
