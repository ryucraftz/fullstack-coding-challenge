// frontend/src/services/storeOwnerService.js
import api from './api';

const getOwnerDashboard = () => {
  return api.get('/owner/dashboard');
};

const storeOwnerService = {
  getOwnerDashboard,
};

export default storeOwnerService;