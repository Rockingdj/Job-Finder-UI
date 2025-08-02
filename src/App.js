// src/App.js
import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/Login';
import Register from './components/Register';
import JobFinderApp from './components/JobFinderApp';
import Toast from './components/Toast';
import './styles/global.css';

const App = () => {
  const [authUser, setAuthUser] = useState(() => {
    const user = localStorage.getItem('authUser');
    return user ? JSON.parse(user) : null;
  });
  const [toast, setToast] = useState({ message: '', type: 'info' });

  const handleLogin = (user) => {
    setAuthUser(user);
    setToast({ message: 'Login successful!', type: 'success' });
  };

  const handleLogout = () => {
    setAuthUser(null);
    localStorage.removeItem('authUser');
    setToast({ message: 'Logged out successfully.', type: 'info' });
  };

  const handleRegisterSuccess = () => {
    setToast({ message: 'Registration successful! Please login.', type: 'success' });
  };

  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login onLogin={handleLogin} />} />
        <Route path="/register" element={<Register onRegisterSuccess={handleRegisterSuccess} />} />
        <Route
          path="/*"
          element={
            authUser ? (
              <JobFinderApp user={authUser} onLogout={handleLogout} setToast={setToast} />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />
      </Routes>
      <Toast
        message={toast.message}
        type={toast.type}
        onClose={() => setToast({ ...toast, message: '' })}
      />
    </Router>
  );
};

export default App;
