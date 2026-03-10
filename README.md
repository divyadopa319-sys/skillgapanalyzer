# Skill Gap Analyzer

Skill Gap Analyzer is an intelligent tool that helps job seekers understand how well their resume matches a specific job description. By leveraging Google's Gemini AI, the application provides an in-depth, personalized analysis of skills, uncovering critical gaps and offering curated course recommendations to improve match rates.

## Features

- **AI-Powered Analysis**: Utilizes `gemini-2.5-flash` to evaluate resumes against job descriptions contextually, avoiding simple keyword matching.
- **Secure API Key Management**: Users provide their own Gemini API key directly in the browser via a settings modal, which is securely stored in `localStorage`—no backend API key storage required.
- **Visual Breakdown**: Dynamic radar charts and progress bars display overall match scores and categorical skill readiness (e.g., Frontend, Backend, Soft Skills).
- **Actionable Recommendations**: Automatically suggests learning resources and courses for any missing critical skills.

## Technologies Used

- **Frontend Framework**: React + Vite
- **Typing**: TypeScript
- **Styling**: Tailwind CSS, shadcn-ui
- **Animations**: Framer Motion
- **AI Integration**: Google Gen AI SDK (`@google/genai`)
- **Hosting / Deployment**: Firebase Hosting

## Getting Started

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd skill-spark-analyser-main
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Add your Gemini API Key:**
   - Open the application in your browser (usually `http://localhost:5173`).
   - Click the **Settings (⚙️)** icon in the top right.
   - Enter your Gemini API key and click "Save".

5. **Build for production:**
   ```bash
   npm run build
   ```

## Connecting to Firebase

This project is configured to deploy to Firebase Hosting.
- Install Firebase CLI: `npm install -g firebase-tools`
- Login to Firebase: `firebase login`
- Deploy the app: `npm run build && firebase deploy --only hosting`
