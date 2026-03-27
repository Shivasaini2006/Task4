const express = require('express');
const cors = require('cors');
const multer = require('multer');
const { PDFParse } = require('pdf-parse');
const { GoogleGenerativeAI } = require('@google/generative-ai');
require('dotenv').config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const app = express();
const port = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Log all requests
app.use((req, res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
    next();
});

app.get('/health', (req, res) => {
    res.json({ status: 'ok', time: new Date().toISOString() });
});

// Multer setup for PDF upload
const upload = multer({ 
    storage: multer.memoryStorage(),
    limits: { fileSize: 10 * 1024 * 1024 } // 10MB limit
});

// Middleware to handle Multer errors
const handleUpload = (req, res, next) => {
    upload.single('resume')(req, res, (err) => {
        if (err instanceof multer.MulterError) {
            console.error('Multer error:', err);
            return res.status(400).json({ error: 'Upload Error', details: err.message });
        } else if (err) {
            console.error('Unknown upload error:', err);
            return res.status(500).json({ error: 'Server Error', details: err.message });
        }
        next();
    });
};

app.post('/generate', handleUpload, async (req, res) => {
    try {
        console.log('Received generate request:', req.body);
        const { name, role, company, skills, jobDescription } = req.body;
        let resumeText = '';

        if (req.file) {
            console.log('File received:', req.file.originalname);
            const parser = new PDFParse({ data: req.file.buffer });
            const data = await parser.getText();
            resumeText = data.text;
            await parser.destroy();
            console.log('PDF parsed successfully, length:', resumeText.length);
        } else {
            resumeText = req.body.resumeText || '';
        }

        if (!resumeText && !jobDescription) {
            console.log('Validation failed: missing resume text or job description');
            return res.status(400).json({ error: 'Resume text or job description is required.' });
        }

        const prompt = `
            You are an expert career coach and professional cover letter writer.
            Write a highly personalized cover letter based on the following information:

            Candidate Information:
            Name: ${name || 'the candidate'}
            Resume Text: ${resumeText}
            Key Skills: ${skills}

            Job Information:
            Role: ${role}
            Company: ${company}
            Job Description: ${jobDescription}

            Instructions:
            - Tailor the letter specifically to the job description
            - Highlight 2–3 relevant achievements from the resume
            - Use keywords from the job description naturally
            - Keep it human and engaging (not robotic)
            - Use a professional tone
            - Format into 3–4 clean paragraphs
            - Avoid repeating resume content word-for-word
            - Keep it between 300–400 words
            - Return ONLY the cover letter text, properly formatted with spacing.
        `;

        const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));
        
        console.log('Generating content...');
        let result;
        let attempts = 0;
        const maxAttempts = 3;

        while (attempts < maxAttempts) {
            try {
                attempts++;
                const modelName = attempts === 1 ? "gemini-2.0-flash" : "gemini-flash-latest";
                console.log(`Attempt ${attempts} with ${modelName}...`);
                const model = genAI.getGenerativeModel({ model: modelName });
                result = await model.generateContent(prompt);
                break; // Success
            } catch (err) {
                console.error(`Attempt ${attempts} failed:`, err.message);
                
                const isRateLimit = err.status === 429 || err.message?.includes('429');
                
                if (isRateLimit && attempts < maxAttempts) {
                    console.log('Rate limit hit. Waiting 4 seconds before retry...');
                    await delay(4000);
                    continue;
                }

                if (attempts >= maxAttempts) {
                    if (isRateLimit) {
                        return res.status(429).json({ 
                            error: 'Rate limit exceeded.', 
                            details: 'The AI service is busy. Please wait 10-20 seconds and try again.' 
                        });
                    }
                    throw err;
                }
            }
        }
        
        const response = await result.response;
        const text = response.text();
        console.log('Content generated successfully.');

        res.json({ coverLetter: text });
    } catch (error) {
        console.error('Detailed Error:', error);
        res.status(500).json({ 
            error: 'Failed to generate cover letter.',
            details: error.message,
            stack: error.stack
        });
    }
});

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
