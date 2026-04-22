/**
 * Dashboard Component
 * Protected dashboard page for authenticated users
 */

import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getUser, logout, User } from '../services/auth';
import './Dashboard.css';

export default function Dashboard() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetchUser();
  }, []);

  const fetchUser = async () => {
    try {
      const userData = await getUser();
      setUser(userData);
    } catch (err: any) {
      setError('Failed to load user data');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (loading) {
    return (
      <div className="dashboard-container">
        <div className="loading">Loading...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="dashboard-container">
        <div className="error-message">{error}</div>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      <div className="dashboard-card">
        <h1>Welcome, {user?.username}!</h1>
        
        <div className="user-info">
          <h3>Your Account Information</h3>
          <div className="info-row">
            <span className="label">User ID:</span>
            <span className="value">{user?.id}</span>
          </div>
          <div className="info-row">
            <span className="label">Username:</span>
            <span className="value">{user?.username}</span>
          </div>
          {user?.createdAt && (
            <div className="info-row">
              <span className="label">Member Since:</span>
              <span className="value">{new Date(user.createdAt).toLocaleDateString()}</span>
            </div>
          )}
        </div>

        <button onClick={handleLogout} className="btn-logout">
          Logout
        </button>
      </div>
    </div>
  );
}
