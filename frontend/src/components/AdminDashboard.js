// frontend/src/components/AdminDashboard.js

import React, { useState, useEffect } from 'react';
import adminService from '../services/adminService';

const AdminDashboard = () => {
  // --- NEW: Add a loading state ---
  const [loading, setLoading] = useState(true);

  // Existing state
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [stores, setStores] = useState([]);
  const [message, setMessage] = useState('');

  // Form states remain the same
  const [storeName, setStoreName] = useState('');
  const [storeAddress, setStoreAddress] = useState('');
  const [storeOwnerId, setStoreOwnerId] = useState('');
  const [storeOwners, setStoreOwners] = useState([]);
  const [userName, setUserName] = useState('');
  const [userEmail, setUserEmail] = useState('');
  const [userPassword, setUserPassword] = useState('');
  const [userAddress, setUserAddress] = useState('');
  const [userRole, setUserRole] = useState('Normal User');

  // --- ENHANCED: A helper function for displaying messages temporarily ---
  const showMessage = (text, isError = false) => {
    setMessage({ text, isError });
    setTimeout(() => {
      setMessage('');
    }, 5000); // Message disappears after 5 seconds
  };

  const fetchData = async () => {
    try {
      setLoading(true); // Start loading
      const statsRes = await adminService.getDashboardStats();
      setStats(statsRes.data);
      const usersRes = await adminService.getAllUsers();
      setUsers(usersRes.data);
      const owners = usersRes.data.filter(user => user.Role.name === 'Store Owner');
      setStoreOwners(owners);
      if (owners.length > 0 && !storeOwnerId) {
        setStoreOwnerId(owners[0].id);
      }
      const storesRes = await adminService.getAllStores();
      setStores(storesRes.data);
    } catch (error) {
      showMessage('Could not fetch admin data.', true);
      console.error(error);
    } finally {
      setLoading(false); // Stop loading, regardless of success or error
    }
  };

  useEffect(() => {
    fetchData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleAddStore = async (e) => {
    e.preventDefault();
    try {
      await adminService.addStore({ name: storeName, address: storeAddress, ownerId: storeOwnerId });
      showMessage('Store added successfully!');
      setStoreName('');
      setStoreAddress('');
      fetchData(); // Refresh data
    } catch (error) {
      showMessage(error.response?.data?.message || 'Failed to add store.', true);
      console.error(error);
    }
  };

  const handleAddUser = async (e) => {
    e.preventDefault();
    try {
      await adminService.addUser({ name: userName, email: userEmail, password: userPassword, address: userAddress, roleName: userRole });
      showMessage('User added successfully!');
      setUserName('');
      setUserEmail('');
      setUserPassword('');
      setUserAddress('');
      fetchData(); // Refresh data
    } catch (error) {
      showMessage(error.response?.data?.message || 'Failed to add user.', true);
      console.error(error);
    }
  };

  // --- NEW: Conditional rendering for the loading state ---
  if (loading) {
    return <div>Loading Admin Dashboard...</div>;
  }

  return (
    <div>
      <h3>Admin Dashboard</h3>
      {/* --- ENHANCED: Message display --- */}
      {message && <p style={{ color: message.isError ? 'red' : 'green' }}>{message.text}</p>}
      
      {/* The rest of the JSX remains the same */}
      {stats && (
        <div style={{ display: 'flex', justifyContent: 'space-around', marginBottom: '20px', background: '#f4f4f4', padding: '10px' }}>
          <h4>Total Users: {stats.totalUsers}</h4>
          <h4>Total Stores: {stats.totalStores}</h4>
          <h4>Total Ratings: {stats.totalRatings}</h4>
        </div>
      )}

      <div style={{ display: 'flex', justifyContent: 'space-between', gap: '20px' }}>
        <div style={{ border: '1px solid #ccc', padding: '15px', marginBottom: '20px', width: '48%' }}>
          <h4>Add New Store</h4>
          <form onSubmit={handleAddStore}>
            <input type="text" placeholder="Store Name" value={storeName} onChange={(e) => setStoreName(e.target.value)} required />
            <input type="text" placeholder="Store Address" value={storeAddress} onChange={(e) => setStoreAddress(e.target.value)} required />
            <select value={storeOwnerId} onChange={(e) => setStoreOwnerId(e.target.value)} required>
              <option value="" disabled>-- Select an Owner --</option>
              {storeOwners.length > 0 ? storeOwners.map(owner => (
                <option key={owner.id} value={owner.id}>{owner.name} ({owner.email})</option>
              )) : <option disabled>No Store Owners found</option>}
            </select>
            <button type="submit">Add Store</button>
          </form>
        </div>

        <div style={{ border: '1px solid #ccc', padding: '15px', marginBottom: '20px', width: '48%' }}>
            <h4>Add New User</h4>
            <form onSubmit={handleAddUser}>
                <input type="text" placeholder="Full Name (Min 20 chars)" value={userName} onChange={(e) => setUserName(e.target.value)} required />
                <input type="email" placeholder="Email Address" value={userEmail} onChange={(e) => setUserEmail(e.target.value)} required />
                <input type="password" placeholder="Password (Min 8 chars)" value={userPassword} onChange={(e) => setUserPassword(e.target.value)} required />
                <input type="text" placeholder="Address" value={userAddress} onChange={(e) => setUserAddress(e.target.value)} />
                <select value={userRole} onChange={(e) => setUserRole(e.target.value)}>
                    <option value="Normal User">Normal User</option>
                    <option value="Store Owner">Store Owner</option>
                    <option value="System Administrator">System Administrator</option>
                </select>
                <button type="submit">Add User</button>
            </form>
        </div>
      </div>

      <h4>All Users</h4>
      <table border="1" style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '20px' }}>
         <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Address</th>
            <th>Role</th>
          </tr>
        </thead>
        <tbody>
          {users.map(user => (
            <tr key={user.id}>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>{user.address}</td>
              <td>{user.Role.name}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h4>All Stores</h4>
       <table border="1" style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Address</th>
            <th>Owner</th>
            <th>Average Rating</th>
          </tr>
        </thead>
        <tbody>
          {stores.map(store => (
            <tr key={store.id}>
              <td>{store.name}</td>
              <td>{store.address}</td>
              <td>{store.owner ? store.owner.name : 'N/A'}</td>
              <td>{store.averageRating ? parseFloat(store.averageRating).toFixed(2) : 'Not Rated'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminDashboard;