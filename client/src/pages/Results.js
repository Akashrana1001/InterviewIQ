import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import ScoreCard from '../components/ScoreCard';
import PerformanceRadarChart from '../components/RadarChart';
import WeakTopicHeatmap from '../components/WeakTopicHeatmap';

const Results = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { sessionData } = location.state || {}; // Expect session data to be passed

  if (!sessionData) return <div className="container">No results found.</div>;

  const radarData = [
    { subject: 'Technical', A: sessionData.scoreBreakdown.averageTechnical, fullMark: 10 },
    { subject: 'Communication', A: sessionData.scoreBreakdown.averageCommunication, fullMark: 10 },
    { subject: 'Confidence', A: sessionData.scoreBreakdown.averageConfidence, fullMark: 10 },
  ];

  return (
    <div className="container" style={{ padding: '2rem 0' }}>
      <header style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Interview Results</h1>
        <p style={{ color: '#64748b' }}>Here is how you performed in your {sessionData.role} interview.</p>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
        <ScoreCard title="Overall Score" score={sessionData.overallScore} />
        <ScoreCard title="Technical" score={sessionData.scoreBreakdown.averageTechnical} color="#10b981" />
        <ScoreCard title="Communication" score={sessionData.scoreBreakdown.averageCommunication} color="#f59e0b" />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginBottom: '3rem' }}>
        <div className="card">
          <h2 style={{ marginBottom: '1.5rem' }}>Performance Analysis</h2>
          <PerformanceRadarChart data={radarData} />
        </div>
        <div>
          <WeakTopicHeatmap weakAreas={sessionData.weakAreas} />

          <div className="card" style={{ marginTop: '2rem' }}>
            <h3>Improvement Plan</h3>
            <p>Based on your weak areas, we recommend focusing on...</p>
            {/* Logic to generate dynamic plan would go here */}
            <ul style={{ paddingLeft: '1.5rem', marginTop: '1rem' }}>
              <li>Review core concepts of {sessionData.weakAreas[0] || 'your topic'}.</li>
              <li>Practice more behavioral questions using the STAR method.</li>
            </ul>
          </div>
        </div>
      </div>

      <div style={{ textAlign: 'center' }}>
        <button className="btn btn-primary" onClick={() => navigate('/dashboard')}>Back to Dashboard</button>
      </div>
    </div>
  );
};

export default Results;
