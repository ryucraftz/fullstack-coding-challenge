// frontend/src/services/authService.js

import api from './api';

// Register user
const register = async (userData) => {
  const response = await api.post('/auth/register', userData);

  if (response.data) {
    // We don't automatically log them in on register for this app,
    // but you could store their data in localStorage here if you wanted to.
  }

  return response.data;
};

// Login user
const login = async (userData) => {
  const response = await api.post('/auth/login', userData);

  if (response.data) {
    localStorage.setItem('userInfo', JSON.stringify(response.data));
  }

  return response.data;
};

// Logout user
const logout = () => {
  localStorage.removeItem('userInfo');
};

// Get current user from local storage
const getCurrentUser = () => {
  return JSON.parse(localStorage.getItem('userInfo'));
};

const authService = {
  register,
  login,
  logout,
  getCurrentUser,
};

export default authService;