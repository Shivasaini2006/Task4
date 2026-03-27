# AI Cover Letter Generator

A full-stack web application that generates highly personalized cover letters using Gemini AI by analyzing your resume (PDF) and the job description.

## 🚀 Features
- **PDF Resume Parsing**: Extracts text directly from your uploaded resume.
- **AI-Powered Personalization**: Uses Google Gemini to match your skills with the job description.
- **Modern UI**: Clean, responsive design build with React and Tailwind CSS.
- **SaaS Aesthetics**: Premium dark mode interface with smooth animations.
- **Fast & Secure**: Backend-processed AI calls for security.

## 🛠️ Tech Stack
- **Frontend**: React, Vite, Tailwind CSS, Lucide Icons, Axios.
- **Backend**: Node.js, Express, Multer, PDF-Parse.
- **AI**: Google Gemini Pro API.

## 📥 Getting Started

### 1. Prerequisites
- Node.js (v18 or higher)
- npm or yarn
- A Gemini API Key ([Get one here](https://aistudio.google.com/app/apikey))

### 2. Backend Setup
1. Navigate to the `backend` folder:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file and add your Gemini API Key:
   ```env
   PORT=5000
   GEMINI_API_KEY=your_actual_api_key_here
   ```
4. Start the server:
   ```bash
   npm start
   ```

### 3. Frontend Setup
1. Navigate to the `frontend` folder:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```

## 📝 Usage
1. Open your browser and go to `http://localhost:5173`.
2. Enter your name, target role, and company.
3. Paste the job description.
4. Upload your resume in PDF format.
5. Click **Generate Cover Letter** and wait for the magic!
6. Click **Copy** to save the letter to your clipboard.

## 📁 Folder Structure
```text
├── backend/            # Express Server
│   ├── server.js       # Main server logic & AI integration
│   ├── .env            # API Keys (git ignored)
│   └── package.json
└── frontend/           # React App
    ├── src/
    │   ├── App.jsx     # Main interface & Logic
    │   └── index.css   # Tailwind styles
    └── tailwind.config.js
```

## ⚠️ Important Note
- Ensure your backend is running on `http://localhost:5000` for the frontend to connect successfully.
- The `.env` file should NEVER be committed to version control.
