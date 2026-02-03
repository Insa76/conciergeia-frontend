// src/services/orderService.js
import api from './api';

export const orderService = {
  getAll: async (page = 1, limit = 10) => {
    const res = await api.get(`/orders?page=${page}&limit=${limit}`);
    return res.data;
  },

  getById: async (id) => {
    const res = await api.get(`/orders/${id}`);
    return res.data;
  },

  create: async (order) => {
    const res = await api.post('/orders', order);
    return res.data;
  },

  updateStatus: async (id, status) => {
    const res = await api.patch(`/orders/${id}/status`, { status });
    return res.data;
  },

  getByStatus: async (status) => {
    const res = await api.get(`/orders/status/${status}`);
    return res.data;
  }
};