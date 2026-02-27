import React from 'react';

const ScoreCard = ({ title, score, color = '#3b82f6' }) => {
  return (
    <div className="card" style={{ textAlign: 'center', padding: '1.5rem', borderTop: `4px solid ${color}` }}>
      <h3 style={{ color: '#64748b', fontSize: '1rem', marginBottom: '0.5rem' }}>{title}</h3>
      <div style={{ fontSize: '2.5rem', fontWeight: 'bold', color: color }}>{score}</div>
    </div>
  );
};

export default ScoreCard;
