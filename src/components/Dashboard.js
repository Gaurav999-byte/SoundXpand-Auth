import React, { useEffect, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import './Auth.css';

export default function Dashboard() {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();
  const [greeting, setGreeting] = useState('');

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) setGreeting('Good Morning');
    else if (hour < 17) setGreeting('Good Afternoon');
    else if (hour < 21) setGreeting('Good Evening');
    else setGreeting('Good Night');
  }, []);

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/login');
    } catch (error) {
      console.error('Failed to logout:', error);
    }
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return 'Unknown';
    let dateObj = new Date(dateStr);
    return dateObj.toLocaleDateString() + ' ' + dateObj.toLocaleTimeString();
  };

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        {currentUser?.photoURL && (
          <img src={currentUser.photoURL} alt="Profile" className="profile-pic" />
        )}
        <h1>{greeting}, {currentUser?.displayName || currentUser?.email}!</h1>
        <button onClick={handleLogout} className="logout-button">
          Logout
        </button>
      </div>
      
      <div className="user-info">
        <h3>Account Information</h3>
        <p><strong>Email:</strong> {currentUser?.email}</p>
        <p><strong>User ID:</strong> {currentUser?.uid}</p>
        <p><strong>Email Verified:</strong> {currentUser?.emailVerified ? 'Yes' : 'No'}</p>
        <p><strong>Account Created:</strong> {formatDate(currentUser?.metadata?.creationTime)}</p>
        <p><strong>Last Sign In:</strong> {formatDate(currentUser?.metadata?.lastSignInTime)}</p>
      </div>
    </div>
  );
}
