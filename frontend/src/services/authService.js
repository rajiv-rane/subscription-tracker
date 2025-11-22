import api from './api';

export const authService = {
  signUp: async (userData) => {
    const response = await api.post('/auth/sign-up', userData);
    return response.data;
  },

  signIn: async (credentials) => {
    const response = await api.post('/auth/sign-in', credentials);
    if (response.data.success && response.data.data.token) {
      localStorage.setItem('token', response.data.data.token);
      localStorage.setItem('user', JSON.stringify(response.data.data.user));
    }
    return response.data;
  },

  signOut: async () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    return { success: true };
  },

  getCurrentUser: () => {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  },

  getToken: () => {
    return localStorage.getItem('token');
  },
};

