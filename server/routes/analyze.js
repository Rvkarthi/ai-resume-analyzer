const express = require('express');
const router = express.Router();
const User = require('../models/User');
const jwt = require('jsonwebtoken');
const multer = require('multer');
const pdfParse = require('pdf-parse');
const axios = require('axios');

// Configure Multer (Memory storage for now, or dest if you prefer)
const storage = multer.memoryStorage();
const upload = multer({
    storage: storage,
    limits: { fileSize: 5 * 1024 * 1024 } // 5MB limit
});

// Middleware 
const auth = (req, res, next) => {
    const token = req.header('x-auth-token');
    if (!token) return res.status(401).json({ msg: 'No token, authorization denied' });
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded.user;
        next();
    } catch (err) {
        res.status(401).json({ msg: 'Token is not valid' });
    }
};

// Use upload.single('resume') to handle the file
router.post('/', [auth, upload.single('resume')], async (req, res) => {
    try {
        const user = await User.findById(req.user.id);
        if (user.credits <= 0) {
            return res.status(403).json({ msg: 'Not enough credits. Please try again tomorrow.' });
        }

        if (!req.file) {
            return res.status(400).json({ msg: 'No file uploaded' });
        }

        // 1. Parse PDF
        const dataBuffer = req.file.buffer;
        const pdfData = await pdfParse(dataBuffer);
        const resumeText = pdfData.text;

        // 2. Call Hugging Face API with fallback
        let analysisResult;

        try {
            const API_URL = "https://api-inference.huggingface.co/models/mistralai/Mistral-7B-Instruct-v0.3";

            // Construct a prompt that enforces JSON output
            const prompt = `<s>[INST] You are a professional resume analyzer. Analyze the following resume text and provide a score (0-100) and a list of 3-5 specific improvements or mistakes.
            
            Return ONLY valid JSON in the following format:
            {
                "score": 75,
                "mistakes": [
                    { "title": "Missing Keywords", "description": "Add specific technical skills like React, Node.js." },
                    { "title": "Formatting", "description": "Use bullet points for better readability." }
                ]
            }
            
            Resume Text:
            ${resumeText.substring(0, 3000)} [/INST]`; // Limit chars to avoid token limits

            const response = await axios.post(
                API_URL,
                {
                    inputs: prompt,
                    parameters: {
                        return_full_text: false,
                        max_new_tokens: 500,
                        temperature: 0.7
                    }
                },
                {
                    headers: { Authorization: `Bearer ${process.env.HUGGINGFACE_API_KEY}` },
                    timeout: 30000 // 30 second timeout
                }
            );

            // 3. Parse Response
            try {
                const rawText = response.data[0].generated_text;
                // Attempt to find JSON in the response (sometimes models add extra text)
                const jsonMatch = rawText.match(/\{[\s\S]*\}/);
                if (jsonMatch) {
                    analysisResult = JSON.parse(jsonMatch[0]);
                } else {
                    throw new Error("No JSON found in response");
                }
            } catch (e) {
                console.error("AI Analysis Parse Error:", e);
                throw new Error("Failed to parse AI response");
            }
        } catch (apiError) {
            console.error("Hugging Face API Error:", apiError.response?.status, apiError.message);

            // Fallback to mock analysis when API fails
            const wordCount = resumeText.split(/\s+/).length;
            const hasEmail = /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b/.test(resumeText);
            const hasPhone = /\b\d{10}\b|\b\(\d{3}\)\s*\d{3}-\d{4}\b/.test(resumeText);

            let score = 60;
            const mistakes = [];

            if (wordCount < 100) {
                mistakes.push({
                    title: "Resume Too Short",
                    description: "Your resume appears to be very brief. Add more details about your experience, skills, and achievements."
                });
                score -= 10;
            }

            if (!hasEmail) {
                mistakes.push({
                    title: "Missing Contact Information",
                    description: "Include a professional email address in your resume."
                });
                score -= 5;
            }

            if (!hasPhone) {
                mistakes.push({
                    title: "Missing Phone Number",
                    description: "Add a contact phone number to make it easy for recruiters to reach you."
                });
                score -= 5;
            }

            mistakes.push({
                title: "Use Action Verbs",
                description: "Start bullet points with strong action verbs like 'Developed', 'Managed', 'Led', or 'Implemented'."
            });

            mistakes.push({
                title: "Quantify Achievements",
                description: "Include numbers and metrics to demonstrate impact (e.g., 'Increased sales by 25%')."
            });

            analysisResult = {
                score: Math.max(score, 50),
                mistakes: mistakes.slice(0, 5)
            };

            console.log("Using fallback mock analysis");
        }

        // Deduct credit only if successful (or even if fallback, to prevent abuse)
        user.credits -= 1;
        await user.save();

        res.json(analysisResult);

    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

module.exports = router;
