const { GoogleGenerativeAI } = require('@google/generative-ai');
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || 'AI_KEY_PLACEHOLDER');

const generateQuestion = async (role, experience, topic, prevDifficulty, prevScore, resumeContext) => {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    let difficultyAdjustment = "";
    if (prevScore !== undefined) {
      if (prevScore < 5) difficultyAdjustment = "Make this question easier than the last one.";
      else if (prevScore > 8) difficultyAdjustment = "Make this question harder than the last one.";
      else difficultyAdjustment = "Maintain the same difficulty level.";
    }

    let resumePrompt = "";
    if (resumeContext) {
      resumePrompt = `
      The candidate has the following resume details:
      Key Skills: ${resumeContext.keySkills ? resumeContext.keySkills.join(', ') : 'N/A'}
      Weak Areas (to probe): ${resumeContext.weakAreas ? resumeContext.weakAreas.join(', ') : 'N/A'}

      If the topic is generic (e.g., 'Resume'), generate a question specifically about their key skills or weak areas.
      `;
    }

    const prompt = `
      You are an expert technical interviewer for a ${role} position.
      Generate 1 interview question.
      Target Experience Level: ${experience}
      Topic: ${topic}
      Previous Question Difficulty: ${prevDifficulty || "Medium"}
      ${difficultyAdjustment}
      ${resumePrompt}

      Ensure the question is relevant to the candidate's resume if provided.

      Return ONLY a raw JSON object (no markdown formatting) with this exact structure:
      {
        "questionText": "The actual question string",
        "difficulty": "Easy, Medium, or Hard",
        "topic": "The specific sub-topic or concept being tested"
      }
    `;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    const cleanText = text.replace(/```json/g, "").replace(/```/g, "").trim();

    return JSON.parse(cleanText);
  } catch (error) {
    console.error("Gemini Generate Question Error:", error);
    // Fallback if API fails
    return {
      questionText: `Could you explain the core principles of ${topic} and how you have applied them in your work?`,
      difficulty: "Medium",
      topic: topic
    };
  }
};

const evaluateAnswer = async (question, userAnswer, role) => {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    const prompt = `
      You are an expert technical interviewer evaluating a candidate for a ${role} position.

      Question: "${question}"
      Candidate Answer: "${userAnswer}"

      Evaluate the answer on a scale of 0-10 for the following criteria:
      1. Technical Accuracy
      2. Concept Depth
      3. Clarity of Explanation
      4. Communication Style
      5. Confidence (inferred from the text)

      Provide:
      - A short constructive feedback summary (max 2 sentences).
      - One specific improvement tip.

      Return ONLY a raw JSON object (no markdown formatting) with this exact structure:
      {
        "technicalAccuracy": number,
        "conceptDepth": number,
        "clarity": number,
        "communication": number,
        "confidence": number,
        "feedback": "string",
        "improvementTip": "string"
      }
    `;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    const cleanText = text.replace(/```json/g, "").replace(/```/g, "").trim();

    return JSON.parse(cleanText);
  } catch (error) {
    console.error("Gemini Evaluate Answer Error:", error);
    return {
      technicalAccuracy: 5,
      conceptDepth: 5,
      clarity: 5,
      communication: 5,
      confidence: 5,
      feedback: "We encountered an error analyzing your answer. Please try again.",
      improvementTip: "Check your internet connection."
    };
  }
};

const analyzeResume = async (resumeText) => {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    const prompt = `
      Analyze the following resume text to extract key professional details for an interview context.

      Resume Text:
      "${resumeText.substring(0, 8000)}"

      Return ONLY a raw JSON object (no markdown formatting) with this exact structure:
      {
        "suggestedRole": "Best fitting job title (e.g., Senior Backend Engineer)",
        "experienceLevel": "Junior, Mid-Level, or Senior",
        "keySkills": ["skill1", "skill2", "skill3", ...],
        "weakAreas": ["potential weak area 1", "potential weak area 2"]
      }
    `;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    const cleanText = text.replace(/```json/g, "").replace(/```/g, "").trim();

    return JSON.parse(cleanText);
  } catch (error) {
    console.error("Gemini Resume Analysis Error:", error);
    return {
      suggestedRole: "Software Engineer",
      experienceLevel: "Junior",
      keySkills: ["General Programming"],
      weakAreas: ["Specifics not found"]
    };
  }
};

module.exports = { generateQuestion, evaluateAnswer, analyzeResume };
