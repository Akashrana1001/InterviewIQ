const InterviewSession = require('../models/InterviewSession');
const geminiService = require('../services/geminiService');

// @desc    Start a new interview session
// @route   POST /api/interview/start
// @access  Private
const startInterview = async (req, res) => {
  try {
    const { role, type, topic } = req.body;
    const userId = req.user.uid;

    const newSession = await InterviewSession.create({
      userId: req.user._id, // Assumes authMiddleware attaches user DB ID
      role: role || 'Software Engineer',
      type: type || 'Technical',
      questions: [],
      answers: [],
    });

    res.status(201).json(newSession);
  } catch (error) {
    console.error('Error starting interview:', error);
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Generate the next question
// @route   POST /api/interview/question
// @access  Private
const getQuestion = async (req, res) => {
  try {
    const { sessionId, topic } = req.body;

    const session = await InterviewSession.findById(sessionId);
    if (!session) {
      return res.status(404).json({ message: 'Session not found' });
    }

    // Determine context from previous answers
    const prevAnswer = session.answers.length > 0 ? session.answers[session.answers.length - 1] : null;
    let prevDifficulty = 'Medium';
    let prevScore = undefined;

    if (prevAnswer && prevAnswer.aiFeedback) {
      prevScore = prevAnswer.aiFeedback.technicalAccuracy; // Or average score
      // Logic to determine previous difficulty could be stored or inferred
    }

    // Get User profile for Resume context
    const user = req.user; // Attached by authMiddleware
    let resumeContext = null;

    // Use resume analysis if available and relevant (e.g. topic is 'Resume' or session type is Resume-Based)
    if (user.resumeAnalysis && (topic === 'Resume' || session.type === 'Resume-Based')) {
        resumeContext = user.resumeAnalysis;
    }

    const questionData = await geminiService.generateQuestion(
      session.role,
      user.experienceLevel || 'Junior',
      topic || 'General',
      prevDifficulty,
      prevScore,
      resumeContext
    );

    // Add question to session
    session.questions.push({
      questionText: questionData.questionText,
      difficulty: questionData.difficulty,
      topic: questionData.topic,
    });
    await session.save();

    res.status(200).json(questionData);
  } catch (error) {
    console.error('Error generating question:', error);
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Evaluate answer
// @route   POST /api/interview/evaluate
// @access  Private
const evaluateAnswer = async (req, res) => {
  try {
    const { sessionId, questionText, userAnswer } = req.body;

    const session = await InterviewSession.findById(sessionId);
    if (!session) return res.status(404).json({ message: 'Session not found' });

    const evaluation = await geminiService.evaluateAnswer(questionText, userAnswer, session.role);

    // Store answer and evaluation
    session.answers.push({
      questionText, // Store for reference
      userAnswer,
      aiFeedback: evaluation
    });

    // Update overall stats (simplified logic)
    const totalTech = session.answers.reduce((acc, curr) => acc + (curr.aiFeedback?.technicalAccuracy || 0), 0);
    const count = session.answers.length;
    session.scoreBreakdown.averageTechnical = count ? (totalTech / count) : 0;

    await session.save();

    res.status(200).json(evaluation);
  } catch (error) {
    console.error('Error evaluating answer:', error);
    res.status(500).json({ message: 'Server Error' });
  }
};

module.exports = { startInterview, getQuestion, evaluateAnswer };
