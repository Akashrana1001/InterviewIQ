import React from 'react';

const WeakTopicHeatmap = ({ weakAreas }) => {
  if (!weakAreas || weakAreas.length === 0) return <p>No weak areas identified yet.</p>;

  return (
    <div className="card" style={{ marginTop: '1rem', borderLeft: '4px solid #ef4444' }}>
      <h3 style={{ marginBottom: '1rem' }}>Areas for Improvement</h3>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
        {weakAreas.map((area, index) => (
          <span
            key={index}
            style={{
              backgroundColor: '#fef2f2',
              color: '#991b1b',
              padding: '0.5rem 1rem',
              borderRadius: '9999px',
              fontSize: '0.875rem',
              fontWeight: '500'
            }}
          >
            {area}
          </span>
        ))}
      </div>
    </div>
  );
};

export default WeakTopicHeatmap;
