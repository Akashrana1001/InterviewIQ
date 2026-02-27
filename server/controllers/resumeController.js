const resumeService = require('../services/resumeService');
const geminiService = require('../services/geminiService');
const fs = require('fs');
const path = require('path');

// @desc    Upload and parse resume
// @route   POST /api/resume/upload
// @access  Private
const uploadResume = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No file uploaded.' });
    }

    const filePath = req.file.path;
    const resumeText = await resumeService.parseResume(filePath);

    // Call Gemini to analyze the resume text
    const analysis = await geminiService.analyzeResume(resumeText);

    // Save analysis to User profile
    const user = req.user; // Attached by authMiddleware
    user.resumeAnalysis = {
        suggestedRole: analysis.suggestedRole,
        keySkills: analysis.keySkills || [],
        weakAreas: analysis.weakAreas || [],
        lastUpdated: new Date()
    };

    // Optionally update user role/experience if not set
    if (analysis.experienceLevel) user.experienceLevel = analysis.experienceLevel;
    if (analysis.suggestedRole) user.role = analysis.suggestedRole;

    await user.save();

    res.status(200).json({
      message: 'Resume analyzed and profile updated.',
      analysis: analysis,
      textPreview: resumeText.substring(0, 500) + '...',
    });

  } catch (error) {
    console.error('Error in uploadResume:', error);
    res.status(500).json({ message: 'Failed to process resume.' });
  }
};

module.exports = { uploadResume };
