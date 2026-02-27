const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  firebaseUID: {
    type: String,
    required: true,
    unique: true,
  },
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  role: {
    type: String, // e.g., 'Software Engineer', 'Data Scientist'
    default: 'Software Engineer',
  },
  experienceLevel: {
    type: String, // e.g., 'Junior', 'Mid', 'Senior'
    default: 'Junior',
  },
  resumeAnalysis: {
    suggestedRole: String,
    keySkills: [String],
    weakAreas: [String],
    lastUpdated: Date
  }
}, {
  timestamps: true,
});

module.exports = mongoose.model('User', userSchema);
