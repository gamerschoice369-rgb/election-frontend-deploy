export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ||
  'https://election-backend-deploy-production.up.railway.app/api';

export const getApiUrl = (path) => `${API_BASE_URL.replace(/\/+$/, '')}/${path.replace(/^\/+/, '')}`;
