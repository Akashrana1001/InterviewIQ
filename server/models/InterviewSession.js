const mongoose = require('mongoose');

const questionSchema = new mongoose.Schema({
  questionText: { type: String, required: true },
  difficulty: { type: String, enum: ['Easy', 'Medium', 'Hard'], default: 'Medium' },
  topic: { type: String, required: true },
});

const answerSchema = new mongoose.Schema({
  questionId: { type: mongoose.Schema.Types.ObjectId, required: true }, // Ideally refers to a question if we stored them separately, but here it's embedded
  questionText: { type: String }, // Storing text for easier retrieval
  userAnswer: { type: String, required: true },
  audioTranscript: { type: String },
  aiFeedback: {
    technicalAccuracy: { type: Number, min: 0, max: 10 },
    conceptDepth: { type: Number, min: 0, max: 10 },
    clarity: { type: Number, min: 0, max: 10 },
    communication: { type: Number, min: 0, max: 10 },
    confidence: { type: Number, min: 0, max: 10 },
    starStructure: { type: Number, min: 0, max: 10 }, // For behavioral
    feedback: { type: String },
    improvementTip: { type: String },
  },
  createdAt: { type: Date, default: Date.now }
});

const interviewSessionSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  role: { type: String, required: true },
  type: {
    type: String,
    enum: ['Technical', 'Behavioral', 'HR', 'Resume-Based'],
    default: 'Technical',
  },
  questions: [questionSchema],
  answers: [answerSchema],
  scoreBreakdown: {
    averageTechnical: { type: Number, default: 0 },
    averageCommunication: { type: Number, default: 0 },
    averageConfidence: { type: Number, default: 0 },
  },
  overallScore: { type: Number, default: 0 },
  weakAreas: [{ type: String }],
  status: {
    type: String,
    enum: ['In Progress', 'Completed'],
    default: 'In Progress'
  }
}, {
  timestamps: true,
});

module.exports = mongoose.model('InterviewSession', interviewSessionSchema);
