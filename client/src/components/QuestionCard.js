import React from 'react';

const QuestionCard = ({ question, difficulty, topic }) => {
  return (
    <div className="card" style={{ padding: '2rem', marginBottom: '2rem', borderLeft: '4px solid #3b82f6' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', color: '#64748b' }}>
        <span><strong>Topic:</strong> {topic}</span>
        <span><strong>Difficulty:</strong> {difficulty}</span>
      </div>
      <h2 style={{ fontSize: '1.5rem', lineHeight: '1.4' }}>{question}</h2>
    </div>
  );
};

export default QuestionCard;
