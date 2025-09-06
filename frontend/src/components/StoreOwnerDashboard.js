// frontend/src/components/StoreOwnerDashboard.js

import React, { useState, useEffect } from 'react';
import storeOwnerService from '../services/StoreOwnerService';

const StoreOwnerDashboard = () => {
  const [dashboardData, setDashboardData] = useState(null);
  const [message, setMessage] = useState('');

  useEffect(() => {
    storeOwnerService.getOwnerDashboard()
      .then(response => {
        setDashboardData(response.data);
      })
      .catch(error => {
        setMessage('Could not fetch dashboard data.');
        console.error(error);
      });
  }, []);

  if (message) return <p>{message}</p>;
  if (!dashboardData) return <p>Loading dashboard...</p>;

  return (
    <div>
      <h3>Your Dashboard</h3>
      <h4>Average Rating for Your Stores: {dashboardData.averageRating || 'N/A'} ★</h4>
      <h4>Ratings Received:</h4>
      <table border="1" style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th>User Name</th>
            <th>User Email</th>
            <th>Store Rated</th>
            <th>Rating Given</th>
          </tr>
        </thead>
        <tbody>
          {dashboardData.ratings.length > 0 ? dashboardData.ratings.map(rating => (
            <tr key={rating.id}>
              <td>{rating.User.name}</td>
              <td>{rating.User.email}</td>
              <td>{rating.Store.name}</td>
              <td>{rating.rating} ★</td>
            </tr>
          )) : (
            <tr>
              <td colSpan="4">No ratings have been submitted for your stores yet.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default StoreOwnerDashboard;