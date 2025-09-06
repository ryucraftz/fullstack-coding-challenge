// frontend/src/pages/HomePage.js

import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import authService from '../services/authService';
import userService from '../services/userService'; // NEW: Import user service

// Import the dashboard components
import AdminDashboard from '../components/AdminDashboard';
import NormalUserDashboard from '../components/NormalUserDashboard';
import StoreOwnerDashboard from '../components/StoreOwnerDashboard';

const HomePage = () => {
  const [currentUser, setCurrentUser] = useState(undefined);
  const navigate = useNavigate();

  // NEW: State for the password update form
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    const user = authService.getCurrentUser();
    if (user) {
      setCurrentUser(user);
    }
  }, []);

  const handleLogout = () => {
    authService.logout();
    setCurrentUser(undefined);
    navigate('/login');
  };

  // NEW: Handler for the password update form
  const handleUpdatePassword = async (e) => {
    e.preventDefault();
    setMessage('');

    if (password.length < 8) {
        setMessage('Password must be at least 8 characters long.');
        return;
    }

    if (password !== confirmPassword) {
        setMessage('Passwords do not match.');
        return;
    }

    try {
        await userService.updatePassword({ password });
        setMessage('Password updated successfully!');
        setPassword('');
        setConfirmPassword('');
        // Optional: Log the user out after password change for security
        setTimeout(() => {
            handleLogout();
        }, 2000);
    } catch (error) {
        setMessage(error.response?.data?.message || 'Failed to update password.');
    }
  };

  const renderDashboard = () => {
    // ... (This function remains the same)
    if (!currentUser) {
      return <h2>Please log in to view and rate stores.</h2>;
    }
    switch (currentUser.role) {
      case 'System Administrator':
        return <AdminDashboard />;
      case 'Normal User':
        return <NormalUserDashboard />;
      case 'Store Owner':
        return <StoreOwnerDashboard />;
      default:
        return <h2>Welcome! Your role is not recognized.</h2>;
    }
  };

  return (
    <div>
      <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#f0f0f0', padding: '10px' }}>
        <h2>Store Rating Platform</h2>
        {currentUser ? (
          <div>
            <span>Welcome, <strong>{currentUser.name}</strong> ({currentUser.role})</span>
            <button onClick={handleLogout} style={{ width: 'auto', marginLeft: '15px' }}>Logout</button>
          </div>
        ) : (
          <div>
            <Link to="/login">Login</Link> | <Link to="/register">Register</Link>
          </div>
        )}
      </nav>
      <hr />
      <main style={{ padding: '20px' }}>
        {/* --- NEW: Password Update Form, only shows if user is logged in --- */}
        {currentUser && (
            <div style={{ border: '1px solid #ccc', padding: '15px', marginBottom: '20px', width: '400px' }}>
                <h4>Update Your Password</h4>
                <form onSubmit={handleUpdatePassword}>
                    <input
                        type="password"
                        placeholder="New Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                    <input
                        type="password"
                        placeholder="Confirm New Password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        required
                    />
                    <button type="submit">Update Password</button>
                </form>
                {message && <p>{message}</p>}
            </div>
        )}

        {renderDashboard()}
      </main>
    </div>
  );
};

export default HomePage;