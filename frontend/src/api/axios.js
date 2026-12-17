// api/axios.js — one shared HTTP client. Every page uses this instead of
// writing fetch() calls everywhere, and it automatically attaches the
// login token to every request once the user is logged in.
//
// In production (Netlify) the backend lives on a different address (Railway),
// so set VITE_API_URL in Netlify, for example:
//   VITE_API_URL = https://your-backend.up.railway.app
// (with or without the trailing /api — both work).
// When VITE_API_URL is not set (local development) it falls back to /api,
// which the Vite dev server forwards to the local backend.

import axios from 'axios';

const raw = (import.meta.env.VITE_API_URL || import.meta.env.VITE_API_BASE_URL || '').trim().replace(/\/+$/, '');
export const API_ORIGIN = raw.replace(/\/api$/, '');
const baseURL = raw ? `${API_ORIGIN}/api` : '/api';

// Uploaded files (photos, receipts, CVs) are saved by the backend as "/uploads/..."
// so in production they must be loaded from the backend's address.
export function assetUrl(path) {
  if (!path) return path;
  if (/^https?:\/\//i.test(path)) return path;
  return `${API_ORIGIN}${path}`;
}

const api = axios.create({ baseURL, timeout: 30000 });

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
