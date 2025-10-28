import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTickets } from '../context/TicketContext';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const { getTicketStats } = useTickets();
  const navigate = useNavigate();
  
  const stats = getTicketStats();

  const handleLogout = () => {
    logout();
    // Use window.location to force a full page navigation to landing page
    window.location.href = '/';
  };

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <div className="container">
          <h1>Dashboard</h1>
          <div className="user-info">
            <span>Welcome, {user?.email}</span>
            <button onClick={handleLogout} className="btn btn-secondary">
              Logout
            </button>
          </div>
        </div>
      </header>

      <div className="container">
        <div className="stats-grid">
          <div className="stat-card">
            <h3>Total Tickets</h3>
            <p className="stat-number">{stats.total}</p>
          </div>
          <div className="stat-card">
            <h3>Open Tickets</h3>
            <p className="stat-number">{stats.open}</p>
          </div>
          <div className="stat-card">
            <h3>In Progress</h3>
            <p className="stat-number">{stats.inProgress}</p>
          </div>
          <div className="stat-card">
            <h3>Resolved</h3>
            <p className="stat-number">{stats.closed}</p>
          </div>
        </div>

        <div className="dashboard-actions">
          <Link to="/tickets" className="btn btn-primary">
            Manage Tickets
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;