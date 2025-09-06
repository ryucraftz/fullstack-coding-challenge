// frontend/src/components/NormalUserDashboard.js

import React, { useState, useEffect } from 'react';
import userService from '../services/userService';

const NormalUserDashboard = () => {
  const [stores, setStores] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [message, setMessage] = useState('');

  const fetchStores = () => {
    userService.getStores(searchTerm)
      .then(response => {
        setStores(response.data);
      })
      .catch(error => {
        setMessage('Could not fetch stores.');
        console.error(error);
      });
  };

  useEffect(() => {
    fetchStores();
  }, [searchTerm]); // Refetch when searchTerm changes

  const handleRating = (storeId, rating) => {
    userService.rateStore(storeId, rating)
      .then(() => {
        setMessage(`Successfully rated store with ${rating} stars!`);
        fetchStores(); // Refresh stores to show new rating
      })
      .catch(error => {
        setMessage('Rating failed.');
        console.error(error);
      });
  };

  return (
    <div>
      <h3>Registered Stores</h3>
      <input
        type="text"
        placeholder="Search by store name or address..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
      {message && <p>{message}</p>}
      <table border="1" style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th>Store Name</th>
            <th>Address</th>
            <th>Overall Rating</th>
            <th>Your Rating</th>
            <th>Submit/Update Rating</th>
          </tr>
        </thead>
        <tbody>
          {stores.length > 0 ? stores.map(store => (
            <tr key={store.id}>
              <td>{store.name}</td>
              <td>{store.address}</td>
              <td>{store.overallRating ? parseFloat(store.overallRating).toFixed(2) : 'Not Rated'}</td>
              <td>{store.userSubmittedRating || 'Not Rated'}</td>
              <td>
                {[1, 2, 3, 4, 5].map(star => (
                  <button key={star} onClick={() => handleRating(store.id, star)}>
                    {star} ★
                  </button>
                ))}
              </td>
            </tr>
          )) : (
            <tr>
              <td colSpan="5">No stores found.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default NormalUserDashboard;