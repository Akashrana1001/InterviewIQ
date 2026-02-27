# AI Mock Interviewer with Emotion & Feedback Analysis

## 🎯 Project Overview
An AI-powered mock interview platform that generates adaptive interview questions, evaluates candidate answers, analyzes communication and confidence, tracks performance over time, and generates improvement plans. This project uses the MERN stack (MongoDB, Express.js, React.js, Node.js), Google Gemini API for AI capabilities, and Firebase for authentication and resume storage.

## 🏗 Architecture

### High-Level Architecture
1.  **Frontend (Client)**: React.js application hosting the user interface. It handles user authentication via Firebase SDK, captures voice input using the Web Speech API, and communicates with the backend via REST API.
2.  **Backend (Server)**: Node.js/Express.js server acting as the controller. It manages authentication verification, interacts with the MongoDB database, processes resume parsing, and acts as a proxy to the Gemini API.
3.  **Database**: MongoDB (Atlas) stores user profiles, interview session data, questions, answers, and analytics.
4.  **AI Engine**: Google Gemini API provides the intelligence for generating context-aware questions, evaluating answers based on multiple rubrics, and analyzing emotional tone.
5.  **Storage**: Firebase Storage is used for storing uploaded resumes.
6.  **Auth**: Firebase Authentication handles secure user login and identity management.

### Architecture Diagram (Text)
```
[User Browser]
    |
    | (HTTPS / REST)
    v
[Node.js + Express Backend] <------> [Google Gemini API]
    |           |
    |           | (Mongoose)
    |           v
    |      [MongoDB Atlas]
    |
    | (Firebase Admin SDK)
    v
[Firebase Auth & Storage]
```

## 📁 Folder Structure

### Root
- `client/`: React Frontend
- `server/`: Express Backend
- `README.md`: Project Documentation

### Client (`client/src/`)
- `components/`: Reusable UI components (QuestionCard, AnswerInput, VoiceRecorder, etc.)
- `pages/`: Application pages (Login, Dashboard, InterviewScreen, etc.)
- `context/`: React Context for global state (AuthContext)
- `services/`: API adapters (api.js, firebase.js)
- `hooks/`: Custom React hooks
- `utils/`: Helper functions

### Server (`server/`)
- `controllers/`: Request handlers
- `models/`: Mongoose schemas
- `routes/`: API route definitions
- `middleware/`: Authentication and error handling middleware
- `services/`: Business logic (Gemini integration, Resume parsing)
- `config/`: Configuration files (DB, Firebase)

## 🗄 Database Design

### User Schema
- `firebaseUID`: String (Unique index)
- `name`: String
- `email`: String
- `role`: String (e.g., 'SDE', 'Product Manager')
- `experienceLevel`: String (e.g., 'Junior', 'Senior')
- `createdAt`: Date

### InterviewSession Schema
- `userId`: ObjectId (Ref to User)
- `role`: String
- `type`: String (e.g., 'Technical', 'Behavioral', 'Resume-Based')
- `questions`: Array of Objects
    - `questionText`: String
    - `difficulty`: String
    - `topic`: String
- `answers`: Array of Objects
    - `questionId`: ObjectId
    - `userAnswer`: String
    - `audioTranscript`: String (optional)
    - `aiFeedback`: Object (JSON from Gemini)
        - `technicalAccuracy`: Number (0-10)
        - `communication`: Number (0-10)
        - `feedback`: String
- `scoreBreakdown`: Object
- `overallScore`: Number
- `weakAreas`: Array of Strings
- `createdAt`: Date

## 📦 API Endpoints

### Auth
- `POST /api/auth/verify`: Verify Firebase token and create/sync user.

### Interview
- `POST /api/interview/start`: Initialize a new interview session.
- `POST /api/interview/question`: Generate the next question based on context.
- `POST /api/interview/evaluate`: Submit answer and get AI evaluation.
- `GET /api/interview/history`: Get past interview sessions.
- `GET /api/interview/analytics`: Get aggregated performance data.

### Resume
- `POST /api/resume/upload`: Upload resume file (handled via middleware/service).
- `POST /api/resume/generate-questions`: Generate specific questions from parsed resume text.

## 🧠 Gemini Prompt Engineering

### Question Generation Prompt
```text
Generate a technical interview question for a {role} with {experience} level.
Focus on {topic}.
Previous question was {prev_difficulty}.
Candidate score was {prev_score}.
Adjust difficulty accordingly.
Return JSON: { "question": "...", "difficulty": "...", "topic": "..." }
```

### Answer Evaluation Prompt
```text
Evaluate the following answer for a {role} interview question: "{question}".
Answer: "{user_answer}".
Rate on 0-10 scale:
- Technical Accuracy
- Concept Depth
- Clarity
- Communication
- Confidence (based on text)
- STAR Structure (if behavioral)
Provide constructive feedback.
Return JSON.
```

## 🔐 Security & Deployment

- **Security**:
    - JWT verification using Firebase Admin SDK.
    - Environment variables for all secrets (API keys, DB URI).
    - Input validation on all API endpoints.
    - CORS configuration to allow only frontend domain.

- **Deployment**:
    - **Frontend**: Vercel (Auto-deploy from Git).
    - **Backend**: Render (Node.js web service).
    - **Database**: MongoDB Atlas (Cloud-managed).
    - **Auth/Storage**: Firebase Console.

## 🧑‍💼 Interview Explanation

### How to Present
- "I built a scalable, AI-driven platform to solve the problem of lack of personalized interview feedback."
- Highlight the **System Design**: Separation of concerns, secure auth flow, and AI integration patterns.
- **AI Integration**: "I used Gemini not just as a chatbot, but as a structured evaluation engine returning JSON for data processing."
- **Scalability**: Discuss how the stateless backend and cloud database allow horizontal scaling.
