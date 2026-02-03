// src/services/authService.js
const API_BASE_URL = 'http://localhost:4000';

export const authService = {
  login: async (credentials) => {
    const response = await fetch(`${API_BASE_URL}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(credentials),
    });

    return await handleResponse(response);
  },

  register: async (userData) => {
    const response = await fetch(`${API_BASE_URL}/api/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(userData),
    });

    return await handleResponse(response);
  },

  logout: () => {
    localStorage.removeItem('access_token');
  },

  getMe: async (token) => {
    const response = await fetch(`${API_BASE_URL}/api/auth/me`, {
      headers: { 'Authorization': `Bearer ${token}` },
    });

    if (!response.ok) throw new Error('No autenticado');
    return await response.json();
  },
};

const handleResponse = async (response) => {
  const contentType = response.headers.get('content-type');
  if (!contentType || !contentType.includes('application/json')) {
    const text = await response.text();
    throw new Error('Respuesta inesperada del servidor');
  }

  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.message || data.error || 'Error en la autenticación');
  }

  return data;
};

export default authService;