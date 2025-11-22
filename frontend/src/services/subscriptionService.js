import api from './api';

export const subscriptionService = {
  getAll: async (userId, filters = {}) => {
    const params = new URLSearchParams();
    if (filters.category) params.append('category', filters.category);
    if (filters.status) params.append('status', filters.status);
    if (filters.sort) params.append('sort', filters.sort);
    
    const response = await api.get(`/subscriptions/user/${userId}${params.toString() ? '?' + params.toString() : ''}`);
    return response.data;
  },

  getById: async (id) => {
    const response = await api.get(`/subscriptions/${id}`);
    return response.data;
  },

  create: async (subscriptionData) => {
    const response = await api.post('/subscriptions', subscriptionData);
    return response.data;
  },

  update: async (id, subscriptionData) => {
    const response = await api.put(`/subscriptions/${id}`, subscriptionData);
    return response.data;
  },

  delete: async (id) => {
    const response = await api.delete(`/subscriptions/${id}`);
    return response.data;
  },

  cancel: async (id) => {
    const response = await api.put(`/subscriptions/${id}/cancel`);
    return response.data;
  },

  getUpcomingRenewals: async (userId) => {
    const response = await api.get(`/subscriptions/upcoming-renewals?userId=${userId}`);
    return response.data;
  },
};

