// frontend/src/services/api.js

import axios from 'axios';

const api = axios.create({
  baseURL: '/api', // The proxy in package.json will handle this
  headers: {
    'Content-Type': 'application/json',
  },
});

/*
  This interceptor function will run before every request is sent.
  It checks if we have a user in localStorage (meaning they are logged in).
  If so, it attaches the user's token to the Authorization header.
  The backend will use this token to identify and authenticate the user.
*/
api.interceptors.request.use(
  (config) => {
    const userInfo = JSON.parse(localStorage.getItem('userInfo'));

    if (userInfo && userInfo.token) {
      config.headers['Authorization'] = `Bearer ${userInfo.token}`;
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default api;