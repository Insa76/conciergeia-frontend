// src/services/userService.js
import api from './api'; // ✅ Importa el cliente api

const userService = {
  /**
   * Get all users
   * @returns {Promise<Array>} List of users
   */
getAllUsers: async () => {
  const token = localStorage.getItem('access_token');
  const res = await fetch(`${API_BASE}/users`, {
    headers: { 'Authorization': `Bearer ${token}` }
  });
  if (!res.ok) throw new Error('No se pudieron cargar los usuarios');
  return await res.json();
},

  /**
   * Get user by ID
   * @param {string} id - User ID
   * @returns {Promise<Object>} User data
   */
  getUserById: async (id) => {
    try {
      const response = await api.get(`/users/${id}`);
      return response.data;
    } catch (error) {
      console.error(`Error fetching user ${id}:`, error);
      throw new Error(error.response?.data?.message || 'No se pudo obtener el usuario');
    }
  },

  /**
   * Update user
   * @param {string} id - User ID
   * @param {Object} userData - Updated user data
   * @returns {Promise<Object>} Updated user
   */
  updateUser: async (id, userData) => {
    try {
      const response = await api.put(`/users/${id}`, userData);
      return response.data;
    } catch (error) {
      console.error(`Error updating user ${id}:`, error);
      throw new Error(error.response?.data?.message || 'No se pudo actualizar el usuario');
    }
  },

  /**
   * Delete user
   * @param {string} id - User ID
   * @returns {Promise<Object>} Deletion confirmation
   */
  deleteUser: async (id) => {
    try {
      const response = await api.delete(`/users/${id}`);
      return response.data;
    } catch (error) {
      console.error(`Error deleting user ${id}:`, error);
      throw new Error(error.response?.data?.message || 'No se pudo eliminar el usuario');
    }
  },
};

export default userService;