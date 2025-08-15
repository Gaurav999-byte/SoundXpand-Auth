import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import './Auth.css';

export default function Dashboard() {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();

  async function handleLogout() {
    try {
      await logout();
      navigate('/login');
    } catch (error) {
      console.error('Failed to logout:', error);
    }
  }

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>Welcome, {currentUser?.displayName || currentUser?.email}!</h1>
        <button onClick={handleLogout} className="logout-button">
          Logout
        </button>
      </div>
      
      <div className="user-info">
        <h3>Account Information</h3>
        <p><strong>Email:</strong> {currentUser?.email}</p>
        <p><strong>User ID:</strong> {currentUser?.uid}</p>
        <p><strong>Email Verified:</strong> {currentUser?.emailVerified ? 'Yes' : 'No'}</p>
        <p><strong>Account Created:</strong> {currentUser?.metadata?.creationTime}</p>
        <p><strong>Last Sign In:</strong> {currentUser?.metadata?.lastSignInTime}</p>
      </div>
    </div>
  );
}
