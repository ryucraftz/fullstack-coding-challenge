// frontend/src/services/userService.js
import api from './api';

const getStores = (searchTerm = '') => {
  return api.get(`/users/stores?search=${searchTerm}`);
};

const rateStore = (storeId, rating) => {
  return api.post(`/users/stores/${storeId}/rate`, { rating });
};

const updatePassword = (passwordData) => {
  // passwordData will be { password: 'newpassword' }
  return api.put('/users/password', passwordData);
};

const userService = {
  getStores,
  rateStore,
    updatePassword,
};

export default userService;