// frontend/src/services/adminService.js
import api from './api';

const getDashboardStats = () => {
  return api.get('/admin/dashboard');
};

const getAllUsers = () => {
  return api.get('/admin/users');
};

const getAllStores = () => {
  return api.get('/admin/stores');
};

// --- ADD THIS NEW FUNCTION ---
const addStore = (storeData) => {
  // storeData will be an object like { name, address, ownerId }
  return api.post('/admin/stores', storeData);
};

const addUser = (userData) => {
  // userData will be an object like { name, email, password, address, roleName }
  return api.post('/admin/users', userData);
};

// --- UPDATE THE EXPORTED OBJECT ---
const adminService = {
  getDashboardStats,
  getAllUsers,
  getAllStores,
  addStore,
  addUser // <-- Add this line
};

export default adminService;