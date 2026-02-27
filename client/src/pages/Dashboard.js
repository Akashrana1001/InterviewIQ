import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { auth } from '../firebase';
import ResumeUploader from '../components/ResumeUploader';

const Dashboard = () => {
  const { currentUser, dbUser } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await auth.signOut();
      navigate('/login');
    } catch (error) {
      console.error('Failed to log out', error);
    }
  };

  return (
    <div className="container" style={{ marginTop: '2rem' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1>Welcome, {currentUser?.displayName || 'User'}!</h1>
        <button onClick={handleLogout} className="btn" style={{ backgroundColor: '#ef4444', color: 'white' }}>Logout</button>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
        <div className="card">
          <h2>Your Stats</h2>
          <p><strong>Role:</strong> {dbUser?.role || 'Loading...'}</p>
          <p><strong>Experience:</strong> {dbUser?.experienceLevel || 'Loading...'}</p>
          <div style={{ height: '200px', backgroundColor: '#e2e8f0', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '0.5rem', marginTop: '1rem' }}>
            Radar Chart Placeholder
          </div>
        </div>

        <div className="card">
          <h2>Quick Actions</h2>
          <button
            className="btn btn-primary"
            style={{ width: '100%', marginBottom: '1rem', padding: '1rem' }}
            onClick={() => navigate('/start-interview')}
          >
            Start New Interview
          </button>

          <h3>Upload Resume</h3>
          <ResumeUploader />
        </div>
      </div>

      <div className="card" style={{ marginTop: '2rem' }}>
        <h2>Recent Activity</h2>
        <p>No recent interviews found.</p>
      </div>
    </div>
  );
};

export default Dashboard;
