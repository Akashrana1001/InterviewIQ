import React, { useState, useEffect } from 'react';
import { useParams, useLocation } from 'react-router-dom';
import api from '../services/api';
import QuestionCard from '../components/QuestionCard';
import AnswerInput from '../components/AnswerInput';

const InterviewScreen = () => {
  const { sessionId } = useParams();
  const location = useLocation();
  const { topic, role } = location.state || {};

  const [currentQuestion, setCurrentQuestion] = useState(null);
  const [loading, setLoading] = useState(true);
  const [evaluating, setEvaluating] = useState(false);
  const [feedback, setFeedback] = useState(null);

  useEffect(() => {
    fetchNextQuestion();
  }, []);

  const fetchNextQuestion = async () => {
    setLoading(true);
    setFeedback(null);
    try {
      const response = await api.post('/interview/question', {
        sessionId,
        topic: topic || 'General'
      });
      setCurrentQuestion(response.data);
    } catch (error) {
      console.error('Error fetching question:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAnswerSubmit = async (answer) => {
    setEvaluating(true);
    try {
      const response = await api.post('/interview/evaluate', {
        sessionId,
        questionText: currentQuestion.questionText,
        userAnswer: answer
      });
      setFeedback(response.data);
    } catch (error) {
      console.error('Error evaluating answer:', error);
    } finally {
      setEvaluating(false);
    }
  };

  if (loading) return <div style={{ textAlign: 'center', padding: '4rem' }}>Loading next question...</div>;

  return (
    <div className="container" style={{ padding: '2rem 0' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '1.25rem', fontWeight: '600' }}>Mock Interview: {role}</h2>
        <span style={{ backgroundColor: '#e2e8f0', padding: '0.25rem 0.75rem', borderRadius: '9999px', fontSize: '0.875rem' }}>Session ID: {sessionId.slice(-6)}</span>
      </header>

      {currentQuestion && (
        <QuestionCard
          question={currentQuestion.questionText}
          difficulty={currentQuestion.difficulty}
          topic={currentQuestion.topic}
        />
      )}

      {!feedback ? (
        <AnswerInput onSubmit={handleAnswerSubmit} disabled={evaluating} />
      ) : (
        <div className="card" style={{ marginTop: '2rem', borderLeft: '4px solid #10b981' }}>
          <h3 style={{ marginBottom: '1rem', color: '#059669' }}>AI Feedback</h3>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '1rem', marginBottom: '1.5rem' }}>
            <div style={{ textAlign: 'center', padding: '1rem', backgroundColor: '#f0fdf4', borderRadius: '0.5rem' }}>
              <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#16a34a' }}>{feedback.technicalAccuracy}/10</div>
              <div style={{ fontSize: '0.875rem', color: '#64748b' }}>Technical Accuracy</div>
            </div>
            <div style={{ textAlign: 'center', padding: '1rem', backgroundColor: '#f0fdf4', borderRadius: '0.5rem' }}>
              <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#16a34a' }}>{feedback.communication}/10</div>
              <div style={{ fontSize: '0.875rem', color: '#64748b' }}>Communication</div>
            </div>
          </div>

          <p><strong>Feedback:</strong> {feedback.feedback}</p>
          <p><strong>Tip:</strong> {feedback.improvementTip}</p>

          <button
            className="btn btn-primary"
            onClick={fetchNextQuestion}
            style={{ marginTop: '1.5rem' }}
          >
            Next Question
          </button>
        </div>
      )}
    </div>
  );
};

export default InterviewScreen;
