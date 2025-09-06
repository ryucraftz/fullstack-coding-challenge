// frontend/src/App.js

import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import HomePage from './pages/HomePage';
// We will create these components in the next steps
// import AdminDashboard from './components/AdminDashboard';
// import NormalUserDashboard from './components/NormalUserDashboard';
// import StoreOwnerDashboard from './components/StoreOwnerDashboard';
// import PrivateRoute from './components/PrivateRoute';

function App() {
  return (
    <Router>
      <div className="App">
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            
            {/* Add Private Routes here later */}

          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;