// frontend/src/pages/RegisterPage.js
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import authService from '../services/authService';

const RegisterPage = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [address, setAddress] = useState('');
  const [message, setMessage] = useState('');
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();
  const handleRegister = async (e) => {
    e.preventDefault();
    setMessage('');
    setSuccess(false);
    if (password.length < 8) {
      setMessage("Password must be at least 8 characters long.");
      return;
    }
    try {
      await authService.register({ name, email, password, address });
      setSuccess(true);
      setMessage('Registration successful! Redirecting to login...');
      setTimeout(() => {
        navigate('/login');
      }, 2000);
    } catch (error) {
      const resMessage = (error.response && error.response.data && error.response.data.message) || error.message || error.toString();
      setMessage(resMessage);
    }
  };
  return (
    <div>
      <h2>Register</h2>
      <form onSubmit={handleRegister}>
        <div>
          <label htmlFor="name">Name (Min 20 characters)</label>
          <input type="text" id="name" value={name} onChange={(e) => setName(e.target.value)} minLength="20" maxLength="60" required />
        </div>
        <div>
          <label htmlFor="email">Email</label>
          <input type="email" id="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </div>
        <div>
          <label htmlFor="password">Password (8-16 characters)</label>
          <input type="password" id="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        </div>
        <div>
          <label htmlFor="address">Address (Max 400 characters)</label>
          <textarea id="address" value={address} onChange={(e) => setAddress(e.target.value)} maxLength="400" />
        </div>
        <button type="submit">Register</button>
      </form>
      {message && <p style={{ color: success ? 'green' : 'red' }}>{message}</p>}
      <p>Already have an account? <Link to="/login">Login</Link></p>
    </div>
  );
};
export default RegisterPage;