import React, { useState } from 'react';
import VoiceRecorder from './VoiceRecorder';

const AnswerInput = ({ onSubmit, disabled }) => {
  const [answer, setAnswer] = useState('');
  const [isRecording, setIsRecording] = useState(false);

  const handleVoiceTranscript = (transcript) => {
    setAnswer((prev) => prev + ' ' + transcript);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (answer.trim()) {
      onSubmit(answer);
      setAnswer('');
    }
  };

  return (
    <div className="card" style={{ marginTop: '2rem' }}>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '1rem' }}>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Your Answer</label>
          <textarea
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            disabled={disabled || isRecording}
            placeholder="Type or speak your answer here..."
            style={{
              width: '100%',
              minHeight: '150px',
              padding: '1rem',
              borderRadius: '0.375rem',
              border: '1px solid #cbd5e1',
              resize: 'vertical'
            }}
          />
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <VoiceRecorder
            onTranscript={handleVoiceTranscript}
            disabled={disabled}
          />

          <button
            type="submit"
            className="btn btn-primary"
            disabled={disabled || !answer.trim()}
          >
            Submit Answer
          </button>
        </div>
      </form>
    </div>
  );
};

export default AnswerInput;
